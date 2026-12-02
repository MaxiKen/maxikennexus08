// Runs explainroo's voice and verify steps with word alignment provided by
// faster-whisper (tools/align.py) instead of explainroo's onnx whisper model,
// because huggingface.co is blocked in this sandbox.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const PKG = '/home/user/.npm/_npx/788bab6eb17a938d/node_modules/explainroo';
const { loadProject } = await import(path.join(PKG, 'src/project.js'));
const { prepare } = await import(path.join(PKG, 'src/pipeline.js'));
const { verify } = await import(path.join(PKG, 'src/qa.js'));

const PY = '/home/user/venv/bin/python';
const ALIGN = '/home/user/maxikennexus08/tools/align.py';

const proc = spawn(PY, [ALIGN], { stdio: ['pipe', 'pipe', 'pipe'] });
let buf = '';
const accumulate = (d) => {
  buf += d;
};
proc.stdout.on('data', accumulate);
proc.stderr.on('data', (d) => process.stderr.write('[align] ' + d));
proc.on('exit', (c) => console.log('align server exited', c));

// Wait for the ready line.
await new Promise((resolve, reject) => {
  const t = setTimeout(() => reject(new Error('align server did not start')), 120000);
  const check = () => {
    const nl = buf.indexOf('\n');
    if (nl >= 0) {
      const line = buf.slice(0, nl);
      buf = buf.slice(nl + 1);
      const msg = JSON.parse(line);
      if (msg.ready) { clearTimeout(t); proc.stdout.removeListener('data', accumulate); resolve(); }
      else { clearTimeout(t); reject(new Error('align server: ' + line)); }
    } else setTimeout(check, 200);
  };
  check();
});

let calls = 0;
let chain = Promise.resolve();
function ask(wav, language) {
  const p = chain.then(() => new Promise((resolve, reject) => {
    const onData = (d) => {
      buf += d;
      const nl = buf.indexOf('\n');
      if (nl >= 0) {
        const line = buf.slice(0, nl);
        buf = buf.slice(nl + 1);
        proc.stdout.removeListener('data', onData);
        try { resolve(JSON.parse(line)); } catch (e) { reject(e); }
      }
    };
    proc.stdout.on('data', onData);
    proc.stdin.write(JSON.stringify({ wav, language }) + '\n');
  }));
  chain = p.then(() => {}, () => {});
  return p;
}

async function transcribe(samples, { language = 'en' } = {}) {
  calls++;
  const dir = '/home/user/maxikennexus08/videos/forms-of-government/build';
  fs.mkdirSync(dir, { recursive: true });
  const wav = path.join(dir, `align-tmp-${calls}.wav`);
  const n = samples.length;
  const data = Buffer.alloc(n * 2);
  for (let i = 0; i < n; i++) {
    const v = Math.max(-1, Math.min(1, samples[i]));
    data.writeInt16LE(v < 0 ? v * 0x8000 : v * 0x7fff, i * 2);
  }
  const header = Buffer.alloc(44);
  header.write('RIFF', 0); header.writeUInt32LE(36 + n * 2, 4); header.write('WAVE', 8);
  header.write('fmt ', 12); header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22); header.writeUInt32LE(16000, 24); header.writeUInt32LE(32000, 28);
  header.writeUInt16LE(2, 32); header.writeUInt16LE(16, 34);
  header.write('data', 36); header.writeUInt32LE(n * 2, 40);
  fs.writeFileSync(wav, Buffer.concat([header, data]));
  const out = await ask(wav, language);
  if (!process.env.KEEP_ALIGN_WAV) fs.rmSync(wav, { force: true });
  if (out.error) throw new Error('align: ' + out.error);
  console.log(`[transcribe#${calls}] ${(n / 16000).toFixed(2)}s -> ${String(out.text).slice(0, 70)}`);
  return { text: out.text, words: out.words };
}

const mode = process.argv[2] || 'voice';
const dir = process.argv[3] || 'videos/forms-of-government';

// Pre-build the Kokoro TTS instance directly (explainroo's loadTTS wrapper hits
// an environment-specific file lookup bug here; a direct load works reliably).
const RUNTIME_DIR = '/home/user/.cache/explainroo/runtime/linux-x64-bd0aa85fe750';
const rt = await import(RUNTIME_DIR + '/index.mjs');
rt.transformers.env.cacheDir = '/home/user/.cache/explainroo/models';
rt.transformers.env.allowRemoteModels = false;
if (mode === 'voice') {
  let tts = null;
  for (let attempt = 1; attempt <= 3 && !tts; attempt++) {
    try {
      tts = await rt.KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONX', { dtype: 'fp32', device: 'cpu' });
      console.log(`kokoro tts ready (attempt ${attempt})`);
    } catch (e) {
      console.log(`kokoro tts attempt ${attempt} failed: ${String(e.message).slice(0, 80)}`);
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  if (!tts) throw new Error('could not load the kokoro tts model');
  globalThis.__explainrooTTS = tts;
}

const project = loadProject(dir);
const log = (m) => console.log(m);

if (mode === 'voice') {
  const { voices, timeline } = await prepare(project, { log, transcribe });
  for (const [id, v] of Object.entries(voices)) {
    console.log(`scene ${id}: ${v.duration.toFixed(1)}s, ${Math.round(v.matchRate * 100)}% confirmed`);
  }
  console.log(`total ${timeline.duration.toFixed(1)}s (target ${project.config.targetSeconds ?? 'none'})`);
} else if (mode === 'verify') {
  const r = await verify(project, { log, transcribe });
  const errors = r.issues.filter((i) => i.level === 'error');
  for (const i of r.issues) console.log(`${i.level.toUpperCase()} ${i.scene ?? ''}: ${i.message}`);
  console.log(`verify: ${errors.length} error(s), ${r.issues.length - errors.length} other finding(s)`);
  process.exitCode = errors.length ? 1 : 0;
}

proc.stdin.end();
await new Promise((r) => setTimeout(r, 300));
process.exit(process.exitCode || 0);

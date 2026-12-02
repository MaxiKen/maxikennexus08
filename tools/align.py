# Persistent faster-whisper server: one JSON request per stdin line,
# one JSON response per stdout line. Request: {"wav": path, "language": "en"}.
# Response: {"text": "...", "words": [{"text","start","end"}, ...]}
import json
import sys

from faster_whisper import WhisperModel

MODEL_DIR = "/home/user/models/whisper-model"


def main():
    model = WhisperModel(MODEL_DIR, device="cpu", compute_type="int8", num_workers=1)
    print(json.dumps({"ready": True}), flush=True)
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        try:
            req = json.loads(line)
            lang = req.get("language") or "en"
            if lang == "pt-br":
                lang = "pt"
            segments, info = model.transcribe(
                req["wav"],
                word_timestamps=True,
                language=lang,
                task="transcribe",
                beam_size=1,
                vad_filter=False,
            )
            words = []
            for seg in segments:
                for w in seg.words:
                    t = (w.word or "").strip()
                    if not t:
                        continue
                    words.append({"text": t, "start": round(float(w.start), 3), "end": round(float(w.end), 3)})
            text = " ".join(w["text"] for w in words)
            print(json.dumps({"text": text, "words": words}), flush=True)
        except Exception as e:  # keep the server alive
            print(json.dumps({"error": str(e)}), flush=True)


if __name__ == "__main__":
    main()

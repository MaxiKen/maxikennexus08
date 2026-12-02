// PowerPoint-style slides: a header bar with an accent underline, then content
// that animates in on the spoken words. 4:5 portrait, so everything stacks.

export default {
  title(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.title('FORMS OF\nGOVERNMENT', { y: top + h * 0.32, size: u * 11, at: -1 });
    s.subtitle('Across the World & History', { y: top + h * 0.55, size: u * 5, at: 0.6 });
    s.text('Every system of power, explained', { y: top + h * 0.65, size: u * 4, color: 'accent', at: 'system' });
    const card = s.box('Made by Abdulrahaman Kehinde', { y: top + h * 0.84, size: u * 4.6, icon: 'user', color: 'accent', at: '#credit' });
    s.burst({ x: s.cx, y: card.y, at: '#credit', count: 36, colors: ['accent', 'yellow', 'blue', 'pink'] });
  },

  what(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    header(s, 'What is a government?', u);
    s.list([
      { text: 'makes the rules', at: 'rules' },
      { text: 'enforces them', at: 'enforce' },
      { text: 'organizes shared power', at: 'organize' },
    ], { x: left + u * 4, y: top + h * 0.3, size: u * 5.2, gap: u * 4.5, at: 'rules' });
    s.text('Every form answers *two questions*', { y: top + h * 0.62, size: u * 5, at: 'questions' });
    s.box('WHO RULES?', { y: top + h * 0.76, size: u * 4.6, color: 'blue', icon: 'user', at: 'questions' });
    s.box('HOW MUCH DO THEY ANSWER TO THE PEOPLE?', { y: top + h * 0.9, size: u * 4.2, color: 'purple', icon: 'scale', at: 'questions', maxWidth: w * 0.92 });
  },

  democracy(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    header(s, 'Democracy', u);
    s.text('rule by the people', { y: top + h * 0.24, size: u * 5, color: 'muted', at: 'rule' });
    s.note('demos = people \u00b7 kratos = power', { y: top + h * 0.31, size: u * 3.6, at: 0.8 });
    s.box('DIRECT — citizens vote on every decision', { y: top + h * 0.43, size: u * 4.4, color: 'green', icon: 'vote', at: '#direct', maxWidth: w * 0.92 });
    s.note('ancient Athens', { y: top + h * 0.505, size: u * 3.6, at: '#direct' });
    s.box('REPRESENTATIVE — we elect leaders to decide', { y: top + h * 0.65, size: u * 4.4, color: 'teal', icon: 'users', at: '#represent', maxWidth: w * 0.92 });
    s.text('*the most common system today*', { y: top + h * 0.83, size: u * 4.6, at: 'common' });
  },

  republic(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    header(s, 'Republic', u);
    s.box('elected representatives', { y: top + h * 0.3, size: u * 4.4, color: 'blue', icon: 'landmark', at: 'elected' });
    s.box('bound by a constitution', { y: top + h * 0.42, size: u * 4.4, color: 'purple', icon: 'scroll-text', at: 'constitution' });
    s.text('United States · France · India', { y: top + h * 0.56, size: u * 4.6, at: 'United States' });
    s.text('usually *both* a republic and a democracy', { y: top + h * 0.7, size: u * 4.6, at: '#both' });
    s.text('— but neither one always means the other', { y: top + h * 0.8, size: u * 4.2, color: 'muted', at: 'neither' });
  },

  monarchy(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    header(s, 'Monarchy', u);
    s.icon('crown', { x: s.cx, y: top + h * 0.26, size: u * 9, color: 'yellow', at: 'inherited' });
    s.box('ABSOLUTE — Louis XIV of France', { y: top + h * 0.44, size: u * 4.4, color: 'red', at: '#absolute', maxWidth: w * 0.92 });
    s.note('the ruler holds real power', { y: top + h * 0.515, size: u * 3.6, at: '#absolute' });
    s.box('CONSTITUTIONAL — United Kingdom · Japan', { y: top + h * 0.64, size: u * 4.4, color: 'blue', at: '#constitutional', maxWidth: w * 0.92 });
    s.note('the crown is a symbol, elected governments rule', { y: top + h * 0.715, size: u * 3.6, at: '#constitutional' });
  },

  theocracy(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    header(s, 'Theocracy', u);
    s.text('rule by God, through holy law', { y: top + h * 0.24, size: u * 5, color: 'muted', at: 'rule' });
    s.box('Iran — the supreme leader is a cleric', { y: top + h * 0.42, size: u * 4.4, color: 'green', icon: 'church', at: '#iran', maxWidth: w * 0.92 });
    s.box('Vatican — led by the Pope', { y: top + h * 0.58, size: u * 4.4, color: 'yellow', icon: 'church', at: '#vatican', maxWidth: w * 0.92 });
    s.text('religious law *becomes* the law of the state', { y: top + h * 0.76, size: u * 4.6, at: '#vatican' });
  },

  oligarchy(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    header(s, 'Oligarchy', u);
    s.text('rule by *the few*', { y: top + h * 0.24, size: u * 5.5, at: 'few' });
    s.list([
      { text: 'nobles', at: 'nobles', icon: 'crown' },
      { text: 'generals', at: 'generals', icon: 'swords' },
      { text: 'the very rich', at: 'rich', icon: 'banknote' },
    ], { x: left + u * 6, y: top + h * 0.34, size: u * 5, gap: u * 4.5 });
    s.box('PLUTOCRACY — rule by wealth alone', { y: top + h * 0.78, size: u * 4.6, color: 'orange', icon: 'banknote', at: '#money', maxWidth: w * 0.92 });
  },

  dictatorship(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    header(s, 'Dictatorship', u);
    s.text('power seized by one', { y: top + h * 0.24, size: u * 5, color: 'muted', at: 'seized' });
    s.list([
      { text: 'no free press', at: 'press' },
      { text: 'no real elections', at: 'elections' },
      { text: 'no opposition', at: 'opposition' },
    ], { x: left + u * 6, y: top + h * 0.34, size: u * 5, gap: u * 4.5, bulletColor: 'red' });
    s.box('JUNTA — army officers in charge', { y: top + h * 0.78, size: u * 4.6, color: 'red', icon: 'swords', at: '#junta', maxWidth: w * 0.92 });
  },

  totalitarian(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    header(s, 'Totalitarianism', u);
    s.text('the state tries to control *everything*', { y: top + h * 0.24, size: u * 5, at: 'control' });
    s.list([
      { text: 'work', at: 'work' },
      { text: 'school', at: 'school' },
      { text: 'the news', at: 'news' },
      { text: 'even thought', at: 'thought' },
    ], { x: left + u * 6, y: top + h * 0.34, size: u * 4.8, gap: u * 3.6, bulletColor: 'red' });
    s.text('Nazi Germany · Stalin\u2019s Soviet Union', { y: top + h * 0.72, size: u * 4.6, at: '#nazi' });
    s.text('North Korea — *still one today*', { y: top + h * 0.83, size: u * 4.6, color: 'red', at: '#north' });
  },

  feudalism(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    header(s, 'Feudalism', u);
    s.text('power flows down a chain of loyalty', { y: top + h * 0.2, size: u * 4.4, color: 'muted', at: 'order' });
    const steps = [
      { text: 'KING — owns the land', at: '#king', icon: 'crown' },
      { text: 'NOBLES — hold it', at: '#nobles', icon: 'landmark' },
      { text: 'KNIGHTS — protect it', at: '#knights', icon: 'swords' },
      { text: 'PEASANTS — work it', at: '#peasants', icon: 'wheat' },
    ];
    const y0 = top + h * 0.28, step = h * 0.115;
    steps.forEach((st, i) => {
      s.box(st.text, { y: y0 + i * step, size: u * 4, color: ['yellow', 'purple', 'teal', 'green'][i], icon: st.icon, at: st.at, maxWidth: w * 0.9 });
      if (i) s.arrow([s.cx, y0 + (i - 1) * step + u * 2.6], [s.cx, y0 + i * step - u * 2.6], { head: 'end', label: i === 1 ? 'loyalty' : '', at: st.at, labelSize: u * 3.4 });
    });
    s.note('Japan: the samurai ran a similar ladder', { y: top + h * 0.82, size: u * 3.8, at: '#japan' });
  },

  communism(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    header(s, 'Communism', u);
    s.box('Marx\u2019s idea — a classless world, workers own everything', { y: top + h * 0.32, size: u * 4.4, color: 'teal', icon: 'users', at: '#marx', maxWidth: w * 0.92 });
    s.box('In practice — one party runs the economy and the state', { y: top + h * 0.52, size: u * 4.4, color: 'red', icon: 'factory', at: '#party', maxWidth: w * 0.92 });
    s.text('Soviet Union · China', { y: top + h * 0.7, size: u * 5, at: 'Soviet Union' });
  },

  variants(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    header(s, 'Rulers by skill or wealth', u);
    s.box('TECHNOCRACY — engineers & scientists decide', { y: top + h * 0.3, size: u * 4.2, color: 'blue', icon: 'cpu', at: '#techno', maxWidth: w * 0.92 });
    s.box('MERITOCRACY — the most able rise', { y: top + h * 0.46, size: u * 4.2, color: 'green', icon: 'medal', at: '#merito', maxWidth: w * 0.92 });
    s.box('PLUTOCRACY — power goes to money', { y: top + h * 0.62, size: u * 4.2, color: 'orange', icon: 'banknote', at: '#plutocracy', maxWidth: w * 0.92 });
    s.text('most governments *blend* pieces of each', { y: top + h * 0.8, size: u * 4.6, at: 'blend' });
  },

  anarchy(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    header(s, 'Anarchism', u);
    s.text('society needs *no state at all*', { y: top + h * 0.3, size: u * 6, at: 'idea' });
    s.text('only voluntary cooperation', { y: top + h * 0.44, size: u * 4.8, color: 'muted', at: 'cooperation' });
    s.text('it has never held a nation for long', { y: top + h * 0.62, size: u * 4.6, at: 'never' });
    s.text('*but it shaped* labor movements & protest worldwide', { y: top + h * 0.76, size: u * 4.4, color: 'accent', at: '#world', maxWidth: w * 0.92 });
  },

  structure(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    header(s, 'How power is spread', u);
    s.box('NATION', { x: s.cx, y: top + h * 0.32, size: u * 4.4, color: 'blue', icon: 'landmark', at: '#federal' });
    s.box('STATE', { x: left + w * 0.28, y: top + h * 0.48, size: u * 4.2, color: 'teal', at: '#federal' });
    s.box('STATE', { x: left + w * 0.72, y: top + h * 0.48, size: u * 4.2, color: 'teal', at: '#federal' });
    s.arrow([s.cx, top + h * 0.35], [left + w * 0.28, top + h * 0.45], { head: 'both', at: '#federal', camera: false });
    s.arrow([s.cx, top + h * 0.35], [left + w * 0.72, top + h * 0.45], { head: 'both', at: '#federal', camera: false });
    s.note('federal — USA · Germany · Nigeria', { y: top + h * 0.58, size: u * 3.6, at: '#federal' });
    s.box('UNITARY — one central government · France', { y: top + h * 0.68, size: u * 4.2, color: 'purple', at: '#unitary', maxWidth: w * 0.92 });
    s.box('PARLIAMENT — lawmaking fused with a prime minister', { y: top + h * 0.8, size: u * 4.2, color: 'green', icon: 'scroll-text', at: '#parliament', maxWidth: w * 0.92 });
    s.box('PRESIDENCY — the two are separated', { y: top + h * 0.92, size: u * 4.2, color: 'orange', icon: 'user', at: 'separates', maxWidth: w * 0.92 });
  },

  today(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    header(s, 'The world today', u);
    s.number(195, { y: top + h * 0.32, size: u * 13, suffix: ' countries', at: 'Nearly' });
    s.text('most of today\u2019s democracies are *younger than your grandparents*', { y: top + h * 0.52, size: u * 4.6, at: 'younger', maxWidth: w * 0.92 });
    s.text('some democratize \u2191 · some slide back \u2193', { y: top + h * 0.68, size: u * 4.8, at: '#shift' });
    s.text('no form lasts forever', { y: top + h * 0.82, size: u * 5, color: 'accent', at: 'forever' });
  },

  outro(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.title('WHO RULES?\nHOW?\nFOR WHOM?', { y: top + h * 0.28, size: u * 9, at: 0.2 });
    s.text('every system answers the same three questions', { y: top + h * 0.56, size: u * 4.8, color: 'muted', at: 'answers' });
    const card = s.box('Made by Abdulrahaman Kehinde', { y: top + h * 0.78, size: u * 4.8, icon: 'user', color: 'accent', at: '#credit' });
    s.burst({ x: s.cx, y: card.y, at: '#credit', count: 40, colors: ['accent', 'yellow', 'blue', 'pink', 'green'] });
  },
};

// One look for every slide: a small header line with an accent underline.
function header(s, txt, u) {
  const { left, top } = s.safe;
  const ttl = s.text(txt, { x: left + u * 2, y: top + u * 7, size: u * 8, align: 'left', valign: 'top', font: 'display', at: 0, id: 'h' });
  s.annotate('h', { type: 'underline', color: 'accent', at: 0.2 });
  return ttl;
}

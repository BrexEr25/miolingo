/* MioLingo · lógica de la app (sin dependencias). */
{
const LV = ["A1", "A2", "B1", "B2", "C1"];
const CEFR = {
  A1: "Entiendes y usas frases muy básicas: presentarte, saludar, preguntar datos sencillos.",
  A2: "Te comunicas en tareas sencillas y habituales: compras, familia, trabajo, el pasado reciente.",
  B1: "Te desenvuelves en viajes y hablas de experiencias, planes y opiniones de forma sencilla.",
  B2: "Entiendes textos complejos y hablas con soltura con nativos sin mucho esfuerzo por ninguna parte.",
  C1: "Usas el idioma con flexibilidad en contextos académicos y profesionales, con textos largos y exigentes."
};
const LVCOL = { A1: "#a8431b", A2: "#8a6200", B1: "#2b7349", B2: "#1c677f", C1: "#5b3f9b" };
const ORDER = ["en", "zh", "hi", "ar", "fr", "bn", "pt", "ru", "ur", "de", "it", "pl", "ro", "nl", "el", "ja"];
const CO = ML.courses;
const KEY = "miolingo", VER = 1, REG = 20 * 60 * 1000, MAXH = 5;

/* ───────── utilidades ───────── */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ymd = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const today = () => ymd(new Date());
const yday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return ymd(d); };
const week = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return ymd(d); };

/* ───────── iconos ───────── */
const IC = {
  fire: '<svg viewBox="0 0 24 24"><path fill="#ff6a00" d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-4-1-6 1-9.5Z"/><path fill="#ffd23f" d="M12 12c1.5 1.5 2.5 2.5 2.5 4a2.5 2.5 0 0 1-5 0c0-1.5 1-2.5 2.5-4Z"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path fill="#ff4f5e" d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11Z"/></svg>',
  xp: '<svg viewBox="0 0 24 24"><path fill="#0fa88f" d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg>',
  spk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  slow: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 17c0-4 3-8 8-8 4 0 7 3 7 6h2a2 2 0 0 1 0 4H5a2 2 0 0 1-2-2Z"/><circle cx="11" cy="14" r="2.4" fill="none" stroke="var(--ink)" stroke-width="1.6"/></svg>',
  x: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 3h10v3h3v2a5 5 0 0 1-4.3 5A5 5 0 0 1 13 15.9V18h3v3H8v-3h3v-2.1A5 5 0 0 1 8.3 13 5 5 0 0 1 4 8V6h3Zm0 5V8H6a3 3 0 0 0 1 2.2Zm10 0v2.2A3 3 0 0 0 18 8Z"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v16H6.5a.5.5 0 0 0 0 1H20v3H6.5A2.5 2.5 0 0 1 4 19.5Z"/></svg>',
  learn: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 1 9l11 6 9-4.9V17h2V9Z"/><path d="M5 13.2V17c0 1.7 3.1 3 7 3s7-1.3 7-3v-3.8l-7 3.8Z"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
  medal: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 2h4l2 5-3 2Zm6 0h4l-3 7-3-2Z"/><circle cx="12" cy="15" r="6"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4.5"/><path d="M3 21c1-5 4.5-7 9-7s8 2 9 7Z"/></svg>',
  tick: '<svg viewBox="0 0 24 24"><path fill="#ffb000" d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2.5a2.5 2.5 0 0 0 0 5V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2.5a2.5 2.5 0 0 0 0-5Z"/><path fill="#fff" d="m12 8 1.2 2.5 2.8.3-2 1.9.5 2.8L12 14.2 9.5 15.5l.5-2.8-2-1.9 2.8-.3Z"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v10H5V11a1 1 0 0 1 1-1Zm2 0h6V7a3 3 0 0 0-6 0Z"/></svg>'
};
function fox(mood) {
  const eyes = mood === "happy"
    ? '<path d="M38 64q6-7 12 0M70 64q6-7 12 0" stroke="#1d1a33" stroke-width="4" fill="none" stroke-linecap="round"/>'
    : mood === "sad"
      ? '<circle cx="44" cy="66" r="6" fill="#1d1a33"/><circle cx="76" cy="66" r="6" fill="#1d1a33"/><path d="M36 56l14 4M84 56l-14 4" stroke="#1d1a33" stroke-width="3.5" stroke-linecap="round"/>'
      : '<circle cx="44" cy="64" r="6.5" fill="#1d1a33"/><circle cx="76" cy="64" r="6.5" fill="#1d1a33"/><circle cx="46" cy="62" r="2" fill="#fff"/><circle cx="78" cy="62" r="2" fill="#fff"/>';
  const mouth = mood === "sad" ? '<path d="M54 101q6-5 12 0" stroke="#1d1a33" stroke-width="3" fill="none" stroke-linecap="round"/>' : '<path d="M53 98q7 7 14 0" stroke="#1d1a33" stroke-width="3" fill="none" stroke-linecap="round"/>';
  return '<svg class="fox" viewBox="0 0 120 124" aria-hidden="true">' +
    '<ellipse cx="60" cy="118" rx="36" ry="5" fill="#1d1a33" opacity=".15"/>' +
    '<path d="M20 14 50 42 24 60Z" fill="#ff7a2f"/><path d="M100 14 70 42 96 60Z" fill="#e8611a"/>' +
    '<path d="M26 26 42 42 29 51Z" fill="#7a2a0c"/><path d="M94 26 78 42 91 51Z" fill="#7a2a0c"/>' +
    '<path d="M60 30c28 0 44 18 44 38 0 22-22 40-44 42-22-2-44-20-44-42 0-20 16-38 44-38Z" fill="#ff7a2f"/>' +
    '<path d="M60 30c28 0 44 18 44 38 0 22-22 40-44 42 14-8 26-22 26-42 0-18-10-32-26-38Z" fill="#e8611a"/>' +
    '<path d="M16 70c16 0 32 8 44 40 12-32 28-40 44-40-2 22-22 38-44 40-22-2-42-18-44-40Z" fill="#fff4e6"/>' +
    eyes + '<g fill="none" stroke="#1d1a33" stroke-width="3"><circle cx="44" cy="64" r="12.5"/><circle cx="76" cy="64" r="12.5"/><path d="M56.5 62q3.5-3 7 0"/></g>' + '<ellipse cx="60" cy="90" rx="6" ry="4.5" fill="#1d1a33"/>' + mouth +
    '<path d="M30 40q10-8 22-8" stroke="#ffb27d" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></svg>';
}

/* ───────── guardado (versión + copia de seguridad) ───────── */
const fresh = () => ({ version: VER, langs: [], cur: null, c: {}, xp: 0, streak: 0, best: 0, last: "", hearts: MAXH, hT: 0, goal: 30,
  day: { d: "", xp: 0, lessons: 0, perfect: 0, listen: 0, review: 0, combo: 0, write: 0, got: [] }, wk: { w: "", xp: 0 },
  ach: [], lessonsN: 0, perfectN: 0, acc: "en-GB", snd: true, fb: "now", skin: "academia", look: 1, mode: "auto", tries: {}, name: "", sched: { days: [], from: "", pa: 0, pt: 0 }, att: {} });
const blank = () => ({ u: {}, cert: {}, test: null, open: -1, mist: [], mini: {}, hw: [], sk: {}, seen: {}, wr: {} }); /* hw: deberes, sk: aciertos por destreza, seen: explicaciones vistas */
const MIG = {}; /* MIG[1] = d => {...; return d} cuando cambie el formato */
let canSave = true, saveMsg = "";
function valid(d) {
  if (!d || typeof d !== "object" || typeof d.xp !== "number" || !isFinite(d.xp) || !Array.isArray(d.langs) || typeof d.c !== "object") return false;
  return true;
}
function repair(d) {
  const f = fresh();
  if (d.look === undefined && d.skin === "sol") d.skin = "academia"; /* estreno del aspecto de academia; quien eligió otro color lo conserva */
  for (const k in f) if (f[k] !== null && (d[k] === undefined || typeof d[k] !== typeof f[k])) d[k] = f[k];
  if (typeof d.cur !== "string") d.cur = null;
  if (!d.cur && d.langs.length) d.cur = d.langs[0];
  d.langs = d.langs.filter(l => CO[l]);
  if (d.cur && !CO[d.cur]) d.cur = d.langs[0] || null;
  for (const k in f.day) if (d.day[k] === undefined) d.day[k] = f.day[k];
  if (!Array.isArray(d.sched.days)) d.sched = f.sched;
  d.sched.days = d.sched.days.filter(x => x >= 0 && x < 7);
  d.hearts = Math.max(0, Math.min(MAXH, d.hearts | 0));
  for (const l in d.c) { if (!CO[l]) { delete d.c[l]; continue; } const c = d.c[l]; c.u = c.u || {}; c.cert = c.cert || {}; c.mist = Array.isArray(c.mist) ? c.mist : []; if (!c.mini || typeof c.mini !== "object") c.mini = {}; if (typeof c.open !== "number") c.open = -1; if (!Array.isArray(c.hw)) c.hw = []; for (const k of ["sk", "seen", "wr"]) if (!c[k] || typeof c[k] !== "object") c[k] = {}; }
  return d;
}
function parse(raw) {
  let d = JSON.parse(raw);
  if (typeof d.version !== "number") return null;
  if (d.version > VER) throw new Error("newer");
  while (d.version < VER) { d = MIG[d.version + 1] ? MIG[d.version + 1](d) : d; d.version++; }
  return valid(d) ? repair(d) : null;
}
function load() {
  let raw = null, bak = null;
  try { raw = localStorage.getItem(KEY); bak = localStorage.getItem(KEY + ".bak"); }
  catch (e) { canSave = false; saveMsg = "Tu navegador no deja guardar el progreso aquí (modo privado). Puedes practicar, pero se perderá al cerrar."; return fresh(); }
  if (!raw) return fresh();
  try { const d = parse(raw); if (d) return d; } catch (e) { if (e.message === "newer") { saveMsg = "Este progreso es de una versión más nueva de MioLingo. Actualiza la página."; canSave = false; return fresh(); } }
  try { const d = bak && parse(bak); if (d) { saveMsg = "Recuperamos tu progreso desde la copia de seguridad."; return d; } } catch (e) {}
  saveMsg = "No pudimos leer tu progreso guardado; empezamos de cero.";
  return fresh();
}
let S = window.claude?.hot?.data?.version ? repair(window.claude.hot.data) : load();
function save() {
  if (!canSave) return;
  try { const prev = localStorage.getItem(KEY); if (prev) localStorage.setItem(KEY + ".bak", prev); localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { canSave = false; toast("No se pudo guardar el progreso en este navegador."); }
}
try { window.claude?.hot?.snapshot?.(() => S); } catch (e) {}

/* ───────── sonido y voz ───────── */
let AC = null;
function beep(ok) {
  if (!S.snd) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const notes = ok ? [660, 880] : [220, 180], t = AC.currentTime;
    notes.forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = ok ? "triangle" : "sawtooth"; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t + i * .11); g.gain.exponentialRampToValueAtTime(ok ? .18 : .07, t + i * .11 + .02); g.gain.exponentialRampToValueAtTime(0.0001, t + i * .11 + .16); o.connect(g).connect(AC.destination); o.start(t + i * .11); o.stop(t + i * .11 + .18); });
  } catch (e) {}
}
let VO = [];
const hasTTS = "speechSynthesis" in window;
function loadV() { try { VO = speechSynthesis.getVoices() || []; } catch (e) {} }
if (hasTTS) { loadV(); try { speechSynthesis.onvoiceschanged = loadV; } catch (e) {} }
const vlang = c => c.id === "en" ? S.acc : c.voice;
function findV(code) { if (!code) return null; const lc = code.toLowerCase(); return VO.find(v => v.lang.replace("_", "-").toLowerCase() === lc) || VO.find(v => v.lang.toLowerCase().startsWith(lc.slice(0, 2))) || null; }
function voiceOk(c) { return hasTTS && (VO.length === 0 || !!(findV(vlang(c)) || findV(c.voice2))); }
function say(t, slow, c) {
  c = c || course();
  if (!hasTTS) return;
  try { const u = new SpeechSynthesisUtterance(t); u.lang = vlang(c); const v = findV(vlang(c)) || findV(c.voice2); if (v) u.voice = v; u.rate = slow ? .6 : .92; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {}
}

/* ───────── comparación de respuestas ───────── */
const CON = { "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are", "isn't": "is not", "aren't": "are not", "wasn't": "was not", "weren't": "were not", "don't": "do not", "doesn't": "does not", "didn't": "did not", "haven't": "have not", "hasn't": "has not", "hadn't": "had not", "won't": "will not", "wouldn't": "would not", "can't": "cannot", "couldn't": "could not", "shouldn't": "should not", "mustn't": "must not", "i've": "i have", "you've": "you have", "we've": "we have", "they've": "they have", "i'll": "i will", "you'll": "you will", "he'll": "he will", "she'll": "she will", "it'll": "it will", "we'll": "we will", "they'll": "they will", "let's": "let us", "needn't": "need not" };
const NUM = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
function base(s) { return s.normalize("NFC").toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.,!?¿¡;:"“”«»。，！？、؟،۔।()]/g, " ").replace(/\s+/g, " ").trim(); }
function variants(s, lang) {
  s = base(s);
  if (lang !== "en") return [s];
  let out = [[]];
  for (const w0 of s.split(" ")) {
    let opts;
    if (CON[w0]) opts = [CON[w0]];
    else if (/^\d+$/.test(w0) && +w0 <= 12) opts = [NUM[+w0]];
    else if (/^(he|she|it|that|there|what|who|where|how)'s$/.test(w0)) { const p = w0.slice(0, -2); opts = [p + " is", p + " has"]; }
    else if (/^(i|you|he|she|it|we|they)'d$/.test(w0)) { const p = w0.slice(0, -2); opts = [p + " would", p + " had"]; }
    else opts = [w0];
    const next = []; for (const o of out) for (const x of opts) if (next.length < 64) next.push(o.concat(x)); out = next;
  }
  return out.map(a => a.join(" ").replace(/\bcan not\b/g, "cannot"));
}
const deacc = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss");
function match(user, answers, lang) {
  const U = variants(user, lang), A = new Set(answers.flatMap(a => variants(a, lang)));
  if (U.some(u => A.has(u))) return "ok";
  const Ad = new Set([...A].map(deacc));
  if (U.some(u => Ad.has(deacc(u)))) return "accent";
  return false;
}

/* ───────── modelo de curso ───────── */
const course = () => CO[S.cur];
const cs = id => (S.c[id] = S.c[id] || blank());
function levelsOf(c) { return LV.filter(l => c.units.some(u => u.lv === l)); }
function nodes(c) {
  const out = [];
  levelsOf(c).forEach(lv => {
    const li = LV.indexOf(lv), us = [];
    c.units.forEach((u, ui) => { if (u.lv === lv) us.push({ k: "u", u, ui, lv, li }); });
    /* orden: alfabeto (script), primeras palabras con imagen y después las unidades con frases */
    us.filter(n => n.u.intro === "script").concat(us.filter(n => n.u.intro && n.u.intro !== "script")).forEach(n => out.push(n));
    /* clases de conversación repartidas entre las de gramática */
    const G = us.filter(n => !n.u.intro && !n.u.topic), T = us.filter(n => n.u.topic);
    G.forEach((n, i) => { out.push(n); T.slice(Math.round(i * T.length / G.length), Math.round((i + 1) * T.length / G.length)).forEach(x => out.push(x)); });
    if (ML.topics && ML.topics.writing[lv] && ML.topics.lang[c.id]) out.push({ k: "w", lv, li });
    miniCats(c, lv).forEach(cat => out.push({ k: "m", lv, li, cat }));
    out.push({ k: "c", lv, li });
  });
  return out;
}
/* ── Mini pruebas: una por cada destreza del examen oficial (audición, lectura, gramática), antes del examen final ── */
const CATN = { L: "comprensión oral", R: "comprensión lectora", G: "gramática y vocabulario" };
const catName = (c, k) => k === "G" && c.id === "en" ? "Use of English" : CATN[k];
function catOf(ex) { return ex.cat ? ex.cat : ex.t === "conv" ? "" : ex.t === "dict" ? "L" : ex.t === "lmc" || ex.t === "listen" ? "L" : ex.t === "read" || (ex.t === "mc" && ex.s && !ex.img) ? "R" : ex.t === "pairs" || ex.t === "write" ? "" : "G"; }
function partCat(p) { const k = p.items.map(catOf); return k.includes("L") ? "L" : k.includes("R") || /lect|read|écrit|text|lesen|lettur|leitura|чтен|czyt|citi|lezen|ανάγν|阅读|読解|पढ़|پڑھ|পড়া|قراء/i.test(p.name) ? "R" : "G"; }
function miniCats(c, lv) { const E = c.exam && c.exam[lv]; if (!E) return []; const o = []; E.parts.forEach(p => { const k = partCat(p); if (!o.includes(k)) o.push(k); }); return o; }
function miniPool(c, lv, cat) {
  const li = LV.indexOf(lv), pool = [];
  const add = (l, intro) => c.units.forEach((u, ui) => { if (u.lv === l && !!u.intro === !!intro) u.ex.forEach((ex, i) => { if (catOf(ex) === cat) pool.push({ ex, ref: c.id + "|" + ui + "|" + i }); }); });
  add(lv);
  if (c.test && c.test[lv]) c.test[lv].forEach((ex, i) => { if (catOf(ex) === cat) pool.push({ ex, ref: c.id + "|T|" + lv + "|" + i }); });
  if (pool.length < 4) li > 0 ? add(LV[li - 1]) : add(lv, true); /* en A1, si faltan preguntas, se usan las palabras con imagen */
  return pool;
}
const MINI_N = { L: 5, R: 4, G: 8 };
const nodeName = (c, n) => n.k === "u" ? n.u.t : n.k === "w" ? "Taller de escritura: " + ML.topics.writing[n.lv].t.toLowerCase() : n.k === "m" ? "Mini prueba: " + catName(c, n.cat) : (c.exam ? "Examen final " : "Prueba final ") + n.lv;
/* ── Unidades de inicio con imagen (data-words.js): palabras sueltas antes de las frases ── */
function buildIntro() {
  const W = ML.words; if (!W) return;
  for (const id in W.lang) {
    const c = CO[id]; if (!c || c.units.some(u => u.intro)) continue;
    const L = W.lang[id], C = W.concepts;
    const lab = k => L.w[k][0] + (L.w[k][1] ? " (" + L.w[k][1] + ")" : ""), pic = k => C[k][0] + " " + C[k][1];
    W.units.forEach((U, n) => {
      const ks = []; for (let k = U.from; k < U.to; k++) ks.push(k);
      const oth = (k, f) => { const i = ks.indexOf(k); return [1, 3, 5].map(d => f(ks[(i + d) % ks.length])); };
      const ex = [];
      ks.forEach(k => {
        const e = lab(k) + " = " + C[k][1] + ".";
        ex.push({ t: "mc", img: C[k][0], q: "¿Cómo se dice «" + C[k][1] + "»?", o: [lab(k)].concat(oth(k, lab)), e });
        ex.push({ t: "lmc", say: L.w[k][0], q: "Escucha. ¿Qué palabra es?", o: [pic(k)].concat(oth(k, pic)), e });
        ex.push({ t: "mc", s: L.w[k][0], q: "¿Qué significa?" + (L.w[k][1] ? " (se lee «" + L.w[k][1] + "»)" : ""), o: [pic(k)].concat(oth(k, pic)), e });
      });
      for (let j = 0; j + 4 < ks.length; j += 4) ex.push({ t: "pairs", p: ks.slice(j, j + 5).map(k => [lab(k), pic(k)]) });
      const tip = "<p>" + (n === 0 ? "Antes de formar frases, aprende cada palabra por separado. " : "") + "Mira la imagen, pulsa el altavoz y repite cada palabra en voz alta.</p>" +
        (n === 0 && L.note ? "<p>" + esc(L.note) + "</p>" : "") + (L.art && n === 0 ? "<p>Los sustantivos se aprenden siempre con su artículo.</p>" : "") +
        "<div class='wgrid'>" + ks.map(k => "<div class='wcard'><span class='em' aria-hidden='true'>" + C[k][0] + "</span><b lang='" + id + "' dir='" + c.dir + "'>" + esc(L.w[k][0]) + "</b>" + (L.w[k][1] ? "<small>" + esc(L.w[k][1]) + "</small>" : "") + "<small class='muted'>" + esc(C[k][1]) + "</small>" + spk(L.w[k][0], 1) + "</div>").join("") + "</div>";
      c.units.push({ id: id + "-p0-" + (n + 1), lv: "A1", t: U.t, tip, ex, intro: true });
    });
  }
}
/* ── Alfabeto antes de las palabras (data-script.js): para idiomas que no usan el alfabeto latino ── */
function buildScript() {
  const SC = ML.script; if (!SC) return;
  for (const id in SC) {
    const c = CO[id]; if (!c || c.units.some(u => u.intro === "script")) continue;
    const D = SC[id];
    D.units.forEach((U, n) => {
      const L = U.l, rd = k => L[k][1], ch = k => L[k][0], ex = [];
      const oth = (k, f) => { const o = []; for (let d = 1; o.length < 3 && d < L.length * 2; d++) { const j = (k + d * 2) % L.length, v = f(j); if (rd(j) !== rd(k) && ch(j) !== ch(k) && !o.includes(v)) o.push(v); } return o; };
      L.forEach((x, k) => {
        const e = ch(k) + " se lee «" + rd(k) + "»" + (x[2] ? " (" + x[2] + ")" : "") + ".";
        ex.push({ t: "mc", s: ch(k), q: "¿Cómo se lee?", o: [rd(k)].concat(oth(k, rd)), e });
        ex.push({ t: "mc", q: "¿Cuál se lee «" + rd(k) + "»?", o: [ch(k)].concat(oth(k, ch)), e });
        if (D.sayLetters) ex.push({ t: "lmc", say: x[3] || ch(k), q: "Escucha. ¿Cuál es?", o: [ch(k)].concat(oth(k, ch)), e });
      });
      for (let j = 0; j < L.length; j += 5) { const p = L.slice(j, j + 5).filter((x, i, q) => q.findIndex(y => y[1] === x[1]) === i); if (p.length >= 3) ex.push({ t: "pairs", p: p.map(x => [x[0], x[1]]) }); }
      const W = U.w || [], wl = k => W[k][0] + " (" + W[k][1] + ")";
      W.forEach((x, k) => {
        const e = x[0] + " se lee «" + x[1] + "» y significa «" + x[2] + "».";
        const ow = f => { const o = []; for (let d = 1; o.length < 3 && d < W.length; d++) o.push(f(W[(k + d) % W.length])); return o; };
        ex.push({ t: "mc", s: x[0], q: "Lee la palabra. ¿Cómo suena?", o: [x[1]].concat(ow(y => y[1])), e });
        ex.push({ t: "lmc", say: x[0], q: "Escucha. ¿Qué palabra es?", o: [x[0]].concat(ow(y => y[0])), e });
        ex.push({ t: "mc", q: "¿Qué significa " + wl(k) + "?", o: [x[2]].concat(ow(y => y[2])), e });
      });
      const tip = (n === 0 && D.note ? "<p>" + D.note + "</p>" : "") + (U.tip ? "<p>" + U.tip + "</p>" : "") +
        "<div class='wgrid'>" + L.map(x => "<div class='wcard'><b class='big' lang='" + id + "' dir='" + c.dir + "'>" + esc(x[0]) + "</b><small><b>" + esc(x[1]) + "</b></small>" + (x[2] ? "<small class='muted'>" + esc(x[2]) + "</small>" : "") + (D.sayLetters ? spk(x[3] || x[0], 1) : "") + "</div>").join("") + "</div>" +
        (W.length ? "<p style='margin-top:12px'><b>Lee estas palabras con lo que acabas de aprender:</b></p><div class='wgrid'>" + W.map(x => "<div class='wcard'><b lang='" + id + "' dir='" + c.dir + "'>" + esc(x[0]) + "</b><small>" + esc(x[1]) + "</small><small class='muted'>" + esc(x[2]) + "</small>" + spk(x[0], 1) + "</div>").join("") + "</div>" : "");
      c.units.push({ id: id + "-abc-" + (n + 1), lv: "A1", t: U.t, tip, ex, intro: "script", len: 14 }); /* lecciones de alfabeto algo más largas para ver más letras */
    });
  }
}
/* ── Clases de conversación por situaciones (data-topics.js) ── */
const LATIN = ["en", "fr", "de", "it", "pt", "pl", "ro", "nl"];
const joined = id => id === "ja" || id === "zh";
const toks = s => s.replace(/[.,!?¿¡;:。，！？、؟،۔।]/g, " ").split(/\s+/).filter(Boolean);
function buildTopics() {
  const T = ML.topics; if (!T) return;
  for (const id in T.lang) {
    const c = CO[id]; if (!c || c.units.some(u => u.topic)) continue;
    const show = s => joined(id) ? s.replace(/ /g, "") : s;
    T.topics.forEach((P, n) => {
      const L = T.lang[id].t[n], W = L[0].split("|"), D = L[1].split("~"), WR = L[2] ? L[2].split("|") : [], DR = L[3] ? L[3].split("~") : [];
      const voc = W.map((w, k) => [w, WR[k] || "", P.w[k][1]]), dlg = D.map((d, k) => ({ t: show(d), tr: DR[k] || "", es: P.d[k], tk: toks(d) }));
      const lab = k => voc[k][0] + (voc[k][1] ? " (" + voc[k][1] + ")" : ""), ex = [], N = W.length, M = D.length;
      const add = (g, e) => ex.push(Object.assign(e, { g1: g }));
      P.w.forEach((w, k) => {
        if (w[0]) add("v", { t: "mc", img: w[0], q: "¿Cómo se dice «" + w[1] + "»?", o: [1, 3, 5].map(d => lab((k + d) % N)).reduce((a, x) => a.concat(x), [lab(k)]), e: lab(k) + " = " + w[1] + "." });
        add("v", { t: "lmc", say: voc[k][0].replace(/\s*\(.*\)$/, ""), q: "Escucha. ¿Qué significa?", o: [w[1]].concat([2, 4, 7].map(d => P.w[(k + d) % N][1])), e: lab(k) + " = " + w[1] + "." });
      });
      dlg.forEach((x, k) => {
        const oth = f => [2, 4, 1, 3].map(d => f(dlg[(k + d) % M])).filter((v, i, a) => v !== f(x) && a.indexOf(v) === i).slice(0, 3);
        add("l", { t: "lmc", say: x.t, q: "Escucha. ¿Qué te dicen?", o: [x.es].concat(oth(y => y.es)), e: x.t + " = " + x.es });
        if (k % 2) add("c", { t: "conv", a: dlg[k - 1].t, atr: dlg[k - 1].tr, aes: dlg[k - 1].es, es: x.es, o: [x.t].concat(dlg.filter((y, j) => j % 2 && j !== k).map(y => y.t).slice(0, 3)), e: x.t + " = " + x.es });
        if (x.tk.length >= 3 && x.tk.length <= 10) {
          const xs = [...new Set(dlg[(k + 1) % M].tk.concat(dlg[(k + 2) % M].tk))].filter(w => !x.tk.includes(w) && !x.tk.includes(w.toLowerCase())).slice(0, 3);
          add("b", { t: "build", h: "Reconstruye la frase del diálogo", es: x.es, w: x.tk, x: xs, e: x.t });
          add("b", { t: "listen", say: x.t, w: x.tk, x: xs, e: x.es });
        }
        if (LATIN.includes(id) && x.tk.length <= 7) add("d", { t: "dict", say: x.t, ac: [x.t], e: x.es });
      });
      const full = dlg.map(x => "— " + x.t).join("\n");
      P.q.forEach((q, k) => { add("q", { t: "read", p: full, tr: dlg.every(x => x.tr) ? dlg.map(x => x.tr).join(" — ") : "", q: q[0], o: q.slice(1) }); add("q", { t: "lmc", say: dlg.map(x => x.t).join(" "), q: "Escucha el diálogo. " + q[0], o: q.slice(1) }); });
      const rp = []; for (let k = 0; k < M; k += 2) rp.push([dlg[k].t, dlg[k + 1].t]);
      add("r", { t: "pairs", h: "Une cada frase con su respuesta", p: rp });
      c.units.push({ id: id + "-t-" + P.id, lv: P.lv, t: P.t, tip: "", voc, ex, topic: P, dlg, len: 10 });
    });
  }
}
const QUOTA = { v: 2, p: 1, c: 2, l: 1, b: 1, d: 1, q: 1, r: 1 };
/* una clase de conversación siempre mezcla vocabulario, escucha, dictado, diálogo y comprensión */
function pickTopic(list, n) {
  const got = [], left = Object.assign({}, QUOTA);
  list.forEach(x => { const g = x.ex.g1 || "p"; if (left[g] > 0 && got.length < n) { left[g]--; got.push(x); } });
  list.forEach(x => { if (got.length < n && !got.includes(x)) got.push(x); });
  return got;
}
/* Más variedad en las unidades de gramática: detectar errores (a partir de los huecos) y dictado (a partir de los audios). Siempre al final, para no mover los índices guardados. */
function buildExtra() {
  for (const id in CO) CO[id].units.forEach(u => {
    if (u.intro || u.topic || u._ext) return; u._ext = 1;
    u.ex.slice().forEach((ex, i) => {
      if (ex.t === "gap" && ex.o[1]) {
        const [s0, es] = ex.s.split(" = "), good = s0.replace("___", ex.o[0]).trim(), ok = i % 2 === 0;
        const yes = "Sí, es correcta", no = "No, tiene un error";
        u.ex.push({ t: "mc", cat: "G", q: "¿Es correcta esta frase?" + (es ? " («" + es.trim() + "»)" : ""), s: ok ? good : s0.replace("___", ex.o[1]).trim(), o: ok ? [yes, no] : [no, yes], e: (ok ? "" : "Lo correcto es: " + good + " ") + (ex.e || ""), _lv: u.lv, _u: 1 });
      }
      if (ex.t === "listen" && LATIN.includes(id)) { const s = ex.say || ex.en; if (toks(s).length <= 8) u.ex.push({ t: "dict", say: s, ac: [s], e: ex.e, _lv: u.lv, _u: 1 }); }
    });
  });
}
/* ── Ayudas de lectura: vocabulario nuevo de cada unidad (voc) y transliteración (tr) ── */
function buildHelp() {
  for (const id in CO) {
    const c = CO[id], gl = new Map();
    const addG = (w, r, m) => { if (w && m && !gl.has(w)) gl.set(w, [r || "", m]); };
    c.units.forEach(u => {
      u.ex.forEach(ex => { ex._lv = ex._lv || u.lv; ex._u = 1; });
      if (!u.voc || u._voc) return;
      u._voc = 1;
      u.voc.forEach(v => addG(v[0], v[1], v[2]));
      u.tip = "<p><b>Palabras nuevas de esta unidad</b> (apréndelas antes de empezar):</p><div class='wgrid'>" + u.voc.map(v => "<div class='wcard'><b lang='" + id + "' dir='" + c.dir + "'>" + esc(v[0]) + "</b>" + (v[1] ? "<small>" + esc(v[1]) + "</small>" : "") + "<small class='muted'>" + esc(v[2]) + "</small>" + spk(v[0], 1) + "</div>").join("") + "</div>" + u.tip;
      const lab = v => v[0] + (v[1] ? " (" + v[1] + ")" : "");
      for (let j = 0; j < u.voc.length; j += 5) { const p = u.voc.slice(j, j + 5); if (p.length >= 3) u.ex.push({ t: "pairs", p: p.map(v => [lab(v), v[2]]), _lv: u.lv, _u: 1 }); }
      u.voc.forEach((v, k) => { const o = [1, 2, 3].map(d => u.voc[(k + d) % u.voc.length][2]).filter(x => x !== v[2]); u.ex.push({ t: "mc", q: "¿Qué significa " + lab(v) + "?", o: [v[2]].concat([...new Set(o)]), e: lab(v) + " = " + v[2] + ".", _lv: u.lv, _u: 1 }); });
    });
    const W = ML.words && ML.words.lang[id];
    if (W) W.w.forEach((w, k) => addG(w[0], w[1], ML.words.concepts[k][1]));
    const S2 = ML.script && ML.script[id];
    if (S2) S2.units.forEach(U => (U.w || []).forEach(x => addG(x[0], x[1], x[2])));
    for (const lv in c.test || {}) c.test[lv].forEach(ex => ex._lv = ex._lv || lv);
    for (const lv in c.exam || {}) c.exam[lv].parts.forEach(p => p.items.forEach(ex => ex._lv = ex._lv || lv));
    c._gl = gl;
  }
}
/* Transliteración visible en las unidades A1; en el resto, plegada tras «Ver cómo se lee». Glosario plegado en las lecturas A1–A2. */
function helpHTML(ex, c, text) {
  let h = "";
  if (ex.tr) h += ex._lv === "A1" && ex._u ? "<p class='tr' dir='ltr' lang='" + c.id + "-Latn'>" + esc(ex.tr) + "</p>" : "<details class='hlp' dir='ltr'><summary>Ver cómo se lee</summary><p class='tr' lang='" + c.id + "-Latn'>" + esc(ex.tr) + "</p></details>";
  if (text && c._gl && (ex._lv === "A1" || ex._lv === "A2")) {
    const hit = [...c._gl].filter(([w]) => [...w].length >= 2 && text.includes(w)).filter(([w], i, a) => !a.some(([v]) => v !== w && v.includes(w) && text.includes(v)));
    if (hit.length) h += "<details class='hlp' dir='ltr'><summary>Palabras que ya has visto</summary><ul class='gl'>" + hit.map(([w, v]) => "<li><b lang='" + c.id + "' dir='" + c.dir + "'>" + esc(w) + "</b>" + (v[0] ? " (" + esc(v[0]) + ")" : "") + " = " + esc(v[1]) + "</li>").join("") + "</ul></details>";
  }
  return h;
}
function isDone(c, n) { const st = cs(c.id); return n.k === "u" ? !!(st.u[n.u.id] && st.u[n.u.id].n > 0) : n.k === "w" ? !!st.wr[n.lv] || !!st.cert[n.lv] : n.k === "m" ? !!(st.mini && st.mini[n.lv + n.cat]) || !!st.cert[n.lv] : !!st.cert[n.lv]; }
function isOpen(c, ns, i) {
  if (i === 0 || isDone(c, ns[i])) return true;
  const st = cs(c.id), n = ns[i], p = ns[i - 1];
  return isDone(c, p) || n.li <= st.open || (p.k === "c" && p.li <= st.open && n.li === st.open + 1);
}
function nextNode(c) { const ns = nodes(c), op = cs(c.id).open; for (let i = 0; i < ns.length; i++) if (ns[i].li > op && isOpen(c, ns, i) && !isDone(c, ns[i])) return i; for (let i = 0; i < ns.length; i++) if (isOpen(c, ns, i) && !isDone(c, ns[i])) return i; return -1; }
function certLevel(c) { const st = cs(c.id); let k = -1; for (let i = 0; i < LV.length; i++) { if (st.cert[LV[i]]) k = i; else break; } return k; }
function estLevel(c) { const st = cs(c.id); return Math.max(certLevel(c), st.test ? st.test.p : -1); }
function resolve(ref) {
  const [cid, a, b, i, k] = ref.split("|"); const c = CO[cid]; if (!c) return null;
  if (a === "E") { const it = c.exam && c.exam[b] && c.exam[b].parts[+i] && c.exam[b].parts[+i].items[+k]; return it ? { ex: it, ref } : null; }
  if (a === "T") return c.test && c.test[b] && c.test[b][+i] ? { ex: c.test[b][+i], ref } : null;
  const u = c.units[+a]; return u && u.ex[+b] ? { ex: u.ex[+b], ref } : null;
}

/* ───────── vidas, XP, rachas, retos ───────── */
function regen() {
  if (S.hearts >= MAXH) { S.hT = Date.now(); return; }
  const n = Math.floor((Date.now() - S.hT) / REG);
  if (n > 0) { S.hearts = Math.min(MAXH, S.hearts + n); S.hT += n * REG; }
}
const TRIES = 3;
function triesLeft(cid) { S.tries = S.tries || {}; const t = S.tries[cid]; return t && t.d === today() ? t.left : TRIES; }
function useTry(cid) { S.tries = S.tries || {}; S.tries[cid] = { d: today(), left: Math.max(0, triesLeft(cid) - 1) }; }
const nota = x => (Math.round(x * 10) / 10).toLocaleString("es-ES");
/* Escala de nota según el examen oficial de cada idioma (c.grade). Por defecto: porcentaje, aprobado 60 %. */
const gradeOf = c => c.grade || { max: 100, pass: 60, pct: true, src: "" };
/* g.maxBy permite una escala distinta por nivel (p. ej. HSK 2 sobre 200 y HSK 3–5 sobre 300). */
const maxOf = (c, lv) => { const g = gradeOf(c); return (g.maxBy && lv && g.maxBy[lv]) || g.max; };
const passOf = (c, lv) => { const g = gradeOf(c); return typeof g.pass === "object" ? (g.pass[lv] ?? 60 * maxOf(c, lv) / 100) : g.pass; };
const passPct = (c, lv) => passOf(c, lv) / maxOf(c, lv) * 100;
function fmt(c, f, lv) { const g = gradeOf(c), m = maxOf(c, lv); return g.pct ? Math.round(f * 100) + " %" : nota(f * m) + " / " + m; }
const passTxt = (c, lv) => { const g = gradeOf(c), p = passOf(c, lv); return g.pct ? p + " %" : p + " / " + maxOf(c, lv); };
function dayFix() {
  const t = today();
  if (S.day.d !== t) S.day = { d: t, xp: 0, lessons: 0, perfect: 0, listen: 0, review: 0, combo: 0, write: 0, got: [] };
  if (S.wk.w !== week()) S.wk = { w: week(), xp: 0 };
  if (S.last && S.last !== t && S.last !== yday()) S.streak = 0;
}
function addXP(n) {
  dayFix();
  const t = today();
  if (S.last !== t) { S.streak = S.last === yday() ? S.streak + 1 : 1; S.last = t; S.best = Math.max(S.best, S.streak); }
  S.xp += n; S.day.xp += n; S.wk.xp += n;
}
const QPOOL = [
  { id: "xp", t: g => "Gana " + g + " XP", g: () => S.goal, k: "xp" },
  { id: "les", t: () => "Completa 2 clases", g: () => 2, k: "lessons" },
  { id: "per", t: () => "Aprueba una clase sin fallos", g: () => 1, k: "perfect" },
  { id: "lis", t: () => "Acierta 5 ejercicios de escucha", g: () => 5, k: "listen" },
  { id: "com", t: () => "Encadena 8 aciertos seguidos", g: () => 8, k: "combo" },
  { id: "wri", t: () => "Escribe 3 respuestas correctas", g: () => 3, k: "write" },
  { id: "rev", t: () => "Haz un repaso de tus errores", g: () => 1, k: "review" }
];
function quests() {
  dayFix();
  const t = S.day.d; let h = 0; for (const ch of t) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const rest = QPOOL.slice(1), pick = [QPOOL[0]];
  while (pick.length < 3) { h = (h * 1103515245 + 12345) >>> 0; const q = rest.splice(h % rest.length, 1)[0]; pick.push(q); }
  return pick.map(q => ({ ...q, goal: q.g(), title: q.t(q.g()), val: Math.min(S.day[q.k] || 0, q.g()) }));
}
function claimQuests() {
  const done = [];
  for (const q of quests()) if (q.val >= q.goal && !S.day.got.includes(q.id)) { S.day.got.push(q.id); S.xp += 10; S.day.xp += 10; S.wk.xp += 10; done.push(q.title); }
  return done;
}
const ACH = [
  { id: "first", t: "Primera clase", d: "Aprueba tu primera clase", ok: () => S.lessonsN >= 1 },
  { id: "s3", t: "Racha de 3", d: "Aprende 3 días seguidos", ok: () => S.best >= 3 },
  { id: "s7", t: "Semana de fuego", d: "Racha de 7 días", ok: () => S.best >= 7 },
  { id: "s30", t: "Mes imparable", d: "Racha de 30 días", ok: () => S.best >= 30 },
  { id: "x100", t: "100 XP", d: "Consigue 100 XP", ok: () => S.xp >= 100 },
  { id: "x1000", t: "1000 XP", d: "Consigue 1000 XP", ok: () => S.xp >= 1000 },
  { id: "perf5", t: "Precisión", d: "5 clases sin fallos", ok: () => S.perfectN >= 5 },
  { id: "test", t: "Me conozco", d: "Haz un test de nivel", ok: () => Object.values(S.c).some(c => c.test) },
  { id: "lvl", t: "Nivel superado", d: "Aprueba una prueba de nivel", ok: () => Object.values(S.c).some(c => Object.keys(c.cert).length) },
  { id: "poly", t: "Políglota", d: "Estudia 3 idiomas", ok: () => S.langs.length >= 3 }
];
function checkAch() { const n = []; for (const a of ACH) if (!S.ach.includes(a.id) && a.ok()) { S.ach.push(a.id); n.push(a.t); } return n; }

/* ───────── temas ───────── */
const SKINS = [["academia", "Academia", "#7a1230", "#e0762f"], ["sol", "Sol", "#ffd23f", "#ff4f5e"], ["oceano", "Océano", "#8fd8f7", "#0b5fff"], ["lavanda", "Lavanda", "#dccbff", "#7b3fe4"], ["bosque", "Bosque", "#c4eaa9", "#1f7a3a"], ["rosa", "Frambuesa", "#ffc6d7", "#d6336c"], ["noche", "Noche", "#2a2450", "#ff4f5e"]];
let themeSet = false;
function applyTheme() {
  const r = document.documentElement;
  r.dataset.skin = S.skin;
  if (S.mode !== "auto") { r.dataset.theme = S.mode; themeSet = true; } else if (themeSet) { delete r.dataset.theme; themeSet = false; }
  const m = document.querySelector('meta[name=theme-color]'); const sk = SKINS.find(x => x[0] === S.skin); if (m && sk) m.content = sk[2];
}

/* ───────── interfaz general ───────── */
let view = "home", tab = "learn", sess = null;
let toastT = 0;
function toast(m) { let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t); } t.textContent = m; clearTimeout(toastT); toastT = setTimeout(() => t.remove(), 2600); }
function sheet(html) {
  const s = document.createElement("div"); s.className = "sheet"; s.innerHTML = "<div role='dialog' aria-modal='true'>" + html + "</div>";
  s.addEventListener("click", e => { if (e.target === s || e.target.closest("[data-close]")) s.remove(); });
  document.body.append(s); s.querySelector("button")?.focus(); return s;
}
const dot = c => '<span class="dot" style="background:' + c.color + '">' + c.id.toUpperCase() + "</span>";
function topbar() {
  const c = course(); regen();
  const st = S.last === today() || S.last === yday() ? S.streak : 0;
  return '<header class="top"><div class="wrap"><span class="logo">MioLingo</span>' +
    (c ? '<button class="langbtn" id="lang" aria-label="Cambiar de idioma">' + dot(c) + "<span>" + esc(c.name) + "</span></button>" : "") +
    '<span class="stat" title="Racha de días">' + IC.fire + st + '</span>' + (c ? '<span class="stat" title="Intentos de hoy en ' + esc(c.name.toLowerCase()) + '">' + IC.tick + triesLeft(c.id) + "</span>" : "") + "</div></header>";
}
function navbar() {
  const b = (id, ic, t) => '<button data-tab="' + id + '"' + (tab === id ? ' aria-current="page"' : "") + ">" + ic + t + "</button>";
  return '<nav class="nav"><div class="wrap">' + b("learn", IC.learn, "Curso") + b("quests", IC.book, "Deberes") + b("certs", IC.medal, "Expediente") + b("me", IC.user, "Perfil") + "</div></nav>";
}
function render() {
  dayFix(); regen(); applyTheme();
  const app = $("#app");
  if (!S.langs.length || !S.cur) { view = "pick"; }
  if (view === "pick") return renderPick(app);
  if (view === "self") return renderSelf(app);
  if (view === "wr") return renderWriting(app);
  if (view === "sched") return renderSched(app);
  if (view === "cls" && kl) return renderClass(app);
  if (view === "les") return renderLesson(app);
  const body = tab === "learn" ? learnTab() : tab === "quests" ? questTab() : tab === "certs" ? certTab() : meTab();
  app.innerHTML = topbar() + body + navbar();
  bindHome(app);
  if (saveMsg) { toast(saveMsg); saveMsg = ""; }
}

/* ───────── elegir idiomas ───────── */
let picked = [];
function renderPick(app) {
  if (!picked.length) picked = S.langs.slice();
  const first = !S.langs.length;
  app.innerHTML = '<section class="hero"><div class="wrap"><div><h1>' + (first ? "Matrícula abierta" : "Tus idiomas") + "</h1><p>" +
    (first ? "Elige uno o varios idiomas. Haremos una prueba de acceso, te colocaré en tu curso y prepararás el examen oficial." : "Añade o quita idiomas. Tu progreso de cada idioma se guarda.") +
    '</p></div><div class="bob">' + fox() + "</div></div></section>" +
    '<main class="tab"><div class="wrap"><h2 style="font-size:28px;margin-bottom:12px">¿En qué idiomas te matriculas?</h2><div class="langs">' +
    ORDER.map(id => { const c = CO[id]; return '<button class="lang" data-l="' + id + '" aria-pressed="' + picked.includes(id) + '">' + dot(c) + "<span><b>" + esc(c.name) + "</b><small>" + esc(c.native) + "</small></span></button>"; }).join("") +
    '<button class="lang" disabled>' + '<span class="dot" style="background:#888">ES</span><span><b>Español</b><small>Tu idioma: la app ya está en español</small></span></button>' +
    '</div><p class="muted" style="margin-top:14px">Lista: los 10 idiomas más hablados del mundo (Ethnologue) y los 10 más hablados de la Unión Europea, sin repetir. El inglés llega hasta C1 y el resto, hasta B2.</p>' +
    '<p style="margin-top:18px"><button class="btn wide" id="go"' + (picked.length ? "" : " disabled") + ">Continuar</button></p></div></main>";
  app.querySelectorAll(".lang[data-l]").forEach(b => b.onclick = () => {
    const l = b.dataset.l; picked = picked.includes(l) ? picked.filter(x => x !== l) : picked.concat(l);
    b.setAttribute("aria-pressed", picked.includes(l)); $("#go").disabled = !picked.length;
  });
  $("#go").onclick = () => {
    const added = picked.filter(l => !S.langs.includes(l));
    S.langs = ORDER.filter(l => picked.includes(l));
    if (!S.langs.includes(S.cur)) S.cur = S.langs[0];
    save();
    if (added.length) { S.cur = added[0]; selfQueue = added.slice(1); view = "self"; } else view = "home";
    render();
  };
}

/* ───────── ¿cuánto sabes? ───────── */
let selfQueue = [];
const SELF = [["Nada, empiezo de cero", -1], ["Lo básico: saludar y presentarme", 0], ["Me defiendo en situaciones sencillas", 1], ["Puedo mantener una conversación", 2], ["Hablo con soltura", 3], ["Nivel avanzado", 4]];
function renderSelf(app) {
  const c = course();
  app.innerHTML = '<section class="hero"><div class="wrap"><div><h1>' + esc(c.name) + "</h1><p>¿Cuánto crees que sabes? Según tu respuesta te haré una prueba corta y te colocaré en tu nivel, como en la prueba de acceso de una academia.</p></div><div>" + fox() + "</div></div></section>" +
    '<main class="tab"><div class="wrap"><div class="opts">' + SELF.map((s, i) => '<button class="opt" data-s="' + i + '">' + esc(s[0]) + "</button>").join("") + "</div></div></main>";
  app.querySelectorAll("[data-s]").forEach(b => b.onclick = () => {
    const lvl = SELF[+b.dataset.s][1];
    const st = cs(c.id);
    if (lvl < 0) { afterSelf("Empiezas en el curso A1, desde lo básico."); return; }
    if (c.test) { startTest(c, lvl); return; }
    st.open = Math.max(st.open, 0); save();
    sheet("<h2>Prueba de nivel de " + esc(c.name) + "</h2><p>De momento, " + esc(c.name.toLowerCase()) + " tiene la primera unidad (A1). El test de nivel completo llegará con las siguientes unidades.</p><p>Te he desbloqueado la <b>prueba A1</b> para que la hagas ya si quieres saltarte lo básico.</p><button class='btn wide' data-close>Entendido</button>");
    afterSelf();
  });
}
function afterSelf(msg) {
  save();
  if (selfQueue.length) { S.cur = selfQueue.shift(); view = "self"; } else goHome();
  render(); if (msg) toast(msg);
}

/* ───────── academia: programa, horario, asistencia y deberes ───────── */
const DAYS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];
const dow = d => (d.getDay() + 6) % 7;
const addD = (d, n) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); return x; };
const toD = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const tomorrow = () => ymd(addD(new Date(), 1));
function goals(c, u) {
  const A = ML.academy; if (!A) return [];
  if (u.topic) return u.topic.g;
  if (u.intro) return u.intro === "script" ? A.script : A.intro;
  const k = c.units.filter(x => !x.intro && !x.topic).indexOf(u), t = A.plan[c.id] && A.plan[c.id][k];
  return A.topics[t] || [];
}
/* Asistencia: días de clase del horario ya pasados (hoy cuenta solo si ya has venido). Al cambiar de horario se arrastra lo anterior (pa, pt). */
function attendance() {
  const h = S.sched; let a = h.pa || 0, t = h.pt || 0;
  if (h.from) for (let d = toD(h.from), e = today(), i = 0; ymd(d) <= e && i < 4000; d = addD(d, 1), i++) {
    const k = ymd(d); if (!h.days.includes(dow(d)) || (k === e && !S.att[k])) continue;
    t++; if (S.att[k]) a++;
  }
  return { a, t };
}
function setSched(days) {
  const h = S.sched, k = today(), had = S.att[k]; delete S.att[k];
  const r = attendance(); if (had) S.att[k] = had;
  S.sched = { days: days.slice().sort(), from: k, pa: r.a, pt: r.t };
}
function nextClassDay() {
  if (!S.sched.days.length) return null;
  for (let i = 0; i < 8; i++) { const d = addD(new Date(), i); if (S.sched.days.includes(dow(d)) && !(i === 0 && S.att[today()])) return { i, d }; }
  return null;
}
const dayName = (i, d) => i === 0 ? "hoy" : i === 1 ? "mañana" : "el " + DAYS[dow(d)] + " " + d.getDate();
const pendHw = c => cs(c.id).hw.filter(h => !h.done && c.units.some(u => u.id === h.u));
const hwDue = h => h.d < today() ? "Con retraso" : h.d === today() ? "Para hoy" : h.d === tomorrow() ? "Para mañana" : "Para el " + toD(h.d).getDate();
const calif = f => f >= .9 ? "Sobresaliente" : f >= .75 ? "Notable" : "Aprobado";
function weekStrip() {
  const mon = toD(week()), t = today();
  return '<div class="week" role="list" aria-label="Tu semana de clases">' + DAYS.map((n, i) => {
    const d = addD(mon, i), k = ymd(d), on = S.sched.days.includes(i), at = S.att[k], miss = on && !at && k < t && S.sched.from && k >= S.sched.from;
    return '<div role="listitem" class="' + (at ? "at" : miss ? "miss" : on ? "on" : "") + (k === t ? " td" : "") + '" aria-label="' + n + " " + d.getDate() + (at ? ", asististe" : miss ? ", falta" : on ? ", día de clase" : "") + '"><small>' + n[0].toUpperCase() + "</small><b>" + d.getDate() + "</b><i>" + (at ? "✓" : miss ? "–" : on ? "•" : "") + "</i></div>";
  }).join("") + "</div>";
}
let schedBack = "home";
function renderSched(app) {
  let sel = S.sched.days.length ? S.sched.days.slice() : [0, 2, 4];
  app.innerHTML = '<section class="hero"><div class="wrap"><div><h1>Tu horario de clases</h1><p>Elige los días que vas a venir a clase. Así llevamos tu asistencia, como en una academia.</p></div><div>' + fox() + "</div></div></section>" +
    '<main class="tab"><div class="wrap"><div class="opts days">' + DAYS.map((d, i) => '<button class="opt" data-d="' + i + '" aria-pressed="' + sel.includes(i) + '">' + d[0].toUpperCase() + d.slice(1) + "</button>").join("") +
    '</div><p class="muted" id="sn" style="margin:14px 0"></p><button class="btn wide" id="go">Guardar horario</button></div></main>';
  const upd = () => { $("#sn").textContent = sel.length ? sel.length + (sel.length === 1 ? " clase" : " clases") + " por semana. Puedes venir también otros días y cambiar el horario en tu perfil." : "Elige al menos un día."; $("#go").disabled = !sel.length; };
  app.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { const i = +b.dataset.d; sel = sel.includes(i) ? sel.filter(x => x !== i) : sel.concat(i); b.setAttribute("aria-pressed", sel.includes(i)); upd(); });
  $("#go").onclick = () => { setSched(sel); save(); view = "home"; tab = schedBack === "me" ? "me" : "learn"; schedBack = "home"; render(); scrollTo(0, 0); toast("Horario guardado."); };
  upd();
}
const goHome = () => { view = S.sched.from ? "home" : "sched"; tab = "learn"; };

/* ───────── pestaña Curso ───────── */
function learnTab() {
  const c = course(), ns = nodes(c), st = cs(c.id), nx = nextNode(c), n = ns[nx], nd = nextClassDay(), hw = pendHw(c), came = S.att[today()], tl = triesLeft(c.id);
  const W = ML.words && ML.words.lang[c.id], hi = W ? W.w[0][0] : c.native;
  const title = !n ? "Curso completado" : came ? "Clase de hoy, hecha" : nd && nd.i === 0 ? "Hoy tienes clase" : nd ? "Próxima clase, " + dayName(nd.i, nd.d) : "Tu próxima clase";
  let h = '<section class="hero"><div class="wrap"><div><h1>' + title + "</h1><p>" + (n ? "Curso " + n.lv + " · " + esc(nodeName(c, n)) : "Has aprobado todos los niveles de " + esc(c.name.toLowerCase()) + ".") + '</p><div class="row">' +
    (n ? '<button class="btn" id="cont">' + (n.k === "u" ? (came ? "Adelantar clase" : "Entrar en clase") : n.k === "w" ? "Ir al taller" : n.k === "m" ? "Hacer la mini prueba" : "Ir al examen") + "</button>" : "") +
    '</div></div><div class="desk" aria-hidden="true"><div class="chalk" lang="' + c.id + '" dir="' + c.dir + '">' + esc(hi) + "</div>" + fox(came ? "happy" : "") + "</div></div>" + '<div class="wrap one">' + weekStrip() + "</div></section>";
  h += '<main class="tab"><div class="wrap">';
  if (!canSave) h += '<p class="note">Tu navegador no permite guardar el progreso aquí.</p>';
  if (!S.sched.from) h += '<div class="card line"><div><h3>Organiza tu horario</h3><p>Elige qué días vienes a clase para llevar tu asistencia.</p></div><button class="btn alt" data-act="sched">Elegir días</button></div>';
  if (hw.length) h += '<div class="card line"><div><h3>' + (hw.length === 1 ? "Tienes 1 tarea" : "Tienes " + hw.length + " tareas") + " de deberes</h3><p>" + hwDue(hw[0]) + ": " + esc(c.units.find(u => u.id === hw[0].u).t) + '</p></div><button class="btn alt" data-hw="' + esc(hw[0].u) + '">Hacer deberes</button></div>';
  h += '<div class="ttl"><h2>Programa del curso</h2><span class="muted">' + tl + " de " + TRIES + " intentos evaluables hoy</span></div>";
  levelsOf(c).forEach(lv => {
    const L = ns.map((x, i) => ({ x, i })).filter(o => o.x.lv === lv), dn = L.filter(o => isDone(c, o.x)).length, li = LV.indexOf(lv), pass = st.cert[lv];
    let k = 0;
    h += '<details class="lvl"' + (n ? (n.lv === lv ? " open" : "") : "") + '><summary><span class="lv" style="background:' + LVCOL[lv] + '">' + lv + '</span><span class="lt"><b>Curso ' + lv + "</b><small>" + (pass ? "Aprobado con " + fmt(c, pass / 100, lv) : dn ? dn + " de " + L.length + " completadas" : li <= st.open ? "Convalidado por tu prueba de acceso" : L.length + " sesiones") + '</small><span class="goal"><i style="width:' + Math.round((pass ? 1 : dn / L.length) * 100) + '%"></i></span></span></summary><p class="muted ld">' + esc(CEFR[lv]) + "</p><ol>" +
      L.map(({ x, i }) => {
        const open = isOpen(c, ns, i), done = isDone(c, x), su = x.k === "u" && st.u[x.u.id], mv = x.k === "m" && st.mini[x.lv + x.cat];
        if (x.k === "u") k++;
        const g = done && su && su.f ? fmt(c, su.f, lv) : mv ? fmt(c, mv / 100, lv) : x.k === "c" && pass ? fmt(c, pass / 100, lv) : x.k === "w" && st.wr[lv] ? st.wr[lv].f + " / 5" : done ? "Hecha" : "";
        const sub = x.k === "u" ? (goals(c, x.u)[0] || "") : x.k === "w" ? "Redacta un texto y compáralo con un modelo" : x.k === "m" ? "Entrena esta parte del examen por separado" : "Todas las partes, con tiempo límite";
        return '<li><button class="cl' + (open ? "" : " lock") + (i === nx ? " now" : "") + (done ? " done" : "") + '" data-n="' + i + '"><span class="no">' + (!open ? IC.lock : x.k === "u" ? k : x.k === "w" ? IC.book : x.k === "m" ? IC.target : IC.medal) + "</span><span class='ct'><b>" + esc(nodeName(c, x)) + "</b><small>" + esc(sub) + '</small></span><span class="gr">' + (g || (i === nx ? "Siguiente" : "")) + "</span>" + (open ? "" : '<span class="sr">Bloqueada</span>') + "</button></li>";
      }).join("") + "</ol></details>";
  });
  return h + "</div></main>";
}
function bindHome(app) {
  app.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { tab = b.dataset.tab; render(); scrollTo(0, 0); });
  $("#lang") && ($("#lang").onclick = langSheet);
  $("#cont") && ($("#cont").onclick = () => openNode(nextNode(course())));
  $("#rev2") && ($("#rev2").onclick = () => cs(S.cur).mist.length ? startReview() : startPractice());
  $("#nm") && ($("#nm").onchange = e => { S.name = e.target.value.trim().slice(0, 40); save(); toast("Nombre guardado."); });
  app.querySelectorAll("[data-hw]").forEach(b => b.onclick = () => startHw(course(), b.dataset.hw));
  app.querySelectorAll("[data-n]").forEach(b => b.onclick = () => openNode(+b.dataset.n));
  app.querySelectorAll("[data-act]").forEach(b => b.onclick = () => ACT[b.dataset.act](b));
}
function langSheet() {
  const s = sheet("<h2>Tus idiomas</h2><div class='langs'>" + S.langs.map(id => { const c = CO[id], e = estLevel(c); return "<button class='lang' data-sw='" + id + "' aria-pressed='" + (id === S.cur) + "'>" + dot(c) + "<span><b>" + esc(c.name) + "</b><small>" + (e >= 0 ? "Nivel " + LV[e] : "Principiante") + "</small></span></button>"; }).join("") +
    "</div><p style='margin-top:16px'><button class='btn alt wide' id='addl'>Añadir o quitar idiomas</button></p>");
  s.querySelectorAll("[data-sw]").forEach(b => b.onclick = () => { S.cur = b.dataset.sw; save(); s.remove(); render(); });
  s.querySelector("#addl").onclick = () => { s.remove(); picked = S.langs.slice(); view = "pick"; render(); };
}
function openNode(i) {
  const c = course(), ns = nodes(c), n = ns[i];
  if (!n) return;
  if (!isOpen(c, ns, i)) { toast("Completa la clase anterior o haz el test de nivel para abrirla."); return; }
  if (n.k === "w") { wrLv = n.lv; view = "wr"; render(); scrollTo(0, 0); return; }
  if (n.k === "m") {
    const pool = miniPool(c, n.lv, n.cat), N = Math.min(MINI_N[n.cat], pool.length), v = cs(c.id).mini[n.lv + n.cat];
    const s = sheet("<h2>Mini prueba: " + esc(catName(c, n.cat)) + "</h2><p>Una versión corta de la parte de <b>" + esc(catName(c, n.cat)) + "</b> del examen oficial (" + esc(c.exams[n.lv]) + "), para entrenarla por separado antes del examen final.</p><p>" + N + " preguntas · se corrige al final, como en el examen · apruebas con <b>" + passTxt(c, n.lv) + "</b>" + (v ? " · tu mejor nota: " + fmt(c, v / 100, n.lv) : "") + ". Si suspendes, gastas un intento (hoy te quedan " + triesLeft(c.id) + ") y la próxima vez saldrán preguntas distintas.</p><button class='btn wide' id='go'>Empezar mini prueba</button>");
    s.querySelector("#go").onclick = () => { s.remove(); startMini(c, n.lv, n.cat); };
    return;
  }
  if (n.k === "c") {
    const E = c.exam && c.exam[n.lv];
    const s = sheet(E
      ? "<h2>Examen de nivel " + n.lv + "</h2><p><b>" + esc(E.model) + "</b>.</p><ul>" + E.parts.map(p => "<li>" + esc(p.name) + "</li>").join("") + "</ul><p>Es el examen final del nivel: todas las partes seguidas, con preguntas extra de tus unidades. <b>Tiempo límite: " + E.time + " minutos</b>; si se acaba, lo que no hayas respondido cuenta como fallo. Se corrige al final, como un examen oficial, con tus fallos explicados. Aprobado: <b>" + passTxt(c, n.lv) + "</b>" + (E.minPart ? " y al menos un " + E.minPart + " % en cada parte" : "") + ", como en el examen oficial. Si suspendes, gastas uno de tus intentos del día.</p><p class='muted'>Exámenes oficiales de este nivel: " + esc(c.exams[n.lv]) + "</p><button class='btn wide' id='go'>Empezar examen</button>"
      : "<h2>Prueba de nivel " + n.lv + "</h2><p>" + esc(CEFR[n.lv]) + "</p><p>Necesitas un <b>80 %</b> de aciertos. No gasta intentos. Si apruebas, te diré a qué examen oficial podrías presentarte.</p><p class='muted'>Exámenes de este nivel: " + esc(c.exams[n.lv]) + "</p><button class='btn wide' id='go'>Empezar prueba</button>");
    s.querySelector("#go").onclick = () => { s.remove(); startCheck(c, n.lv); };
    return;
  }
  const cst = cs(c.id), st = cst.u[n.u.id], seen = cst.seen[n.u.id] || (st && st.n), num = Math.min(n.u.len || LESSON_N, n.u.ex.length), left = triesLeft(c.id);
  const s = sheet("<p class='muted' style='margin:0'>Curso " + n.lv + (st && st.f ? " · tu mejor nota: " + fmt(c, st.f, n.lv) : "") + "</p><h2>" + esc(n.u.t) + "</h2><p><b>Al terminar sabrás:</b></p><ul>" + goals(c, n.u).map(g => "<li>" + esc(g) + "</li>").join("") + "</ul><p><b>Desarrollo de la clase:</b></p><ol><li>Explicación en la pizarra y pronunciación</li><li>Práctica guiada, sin nota</li><li>" + num + " ejercicios evaluados. Apruebas con " + passTxt(c, n.lv) + "</li><li>Deberes para el día siguiente</li></ol><button class='btn wide' id='go'>" + (seen ? "Repetir la clase completa" : "Entrar en clase") + "</button>" +
    (seen ? "<p><button class='btn alt wide' id='ev'>Ir a los ejercicios evaluados</button></p>" : "") + "<p class='muted'>Hoy te " + (left === 1 ? "queda 1 intento evaluable" : "quedan " + left + " intentos evaluables") + ".</p>");
  s.querySelector("#go").onclick = () => { s.remove(); startClass(c, n.ui); };
  const ev = s.querySelector("#ev"); if (ev) ev.onclick = () => { s.remove(); startUnit(c, n.ui); };
}

/* ───────── pestaña Deberes ───────── */
function questTab() {
  const c = course(), st = cs(c.id), hw = pendHw(c), dn = st.hw.filter(h => h.done).slice(-3).reverse(), q = quests(), wkPct = Math.min(100, Math.round(S.wk.xp / 150 * 100)), ut = id => { const u = c.units.find(x => x.id === id); return u ? u.t : ""; };
  return '<section class="hero slim"><div class="wrap"><div><h1>' + (hw.length ? "Deberes pendientes: " + hw.length : "Deberes al día") + "</h1><p>Después de cada clase tienes una tarea para el día siguiente. Repasar al día siguiente ayuda a fijar lo aprendido.</p></div><div>" + fox(hw.length ? "" : "happy") + "</div></div></section>" +
    '<main class="tab"><div class="wrap">' +
    (hw.length ? '<div class="card">' + hw.map(h => '<div class="line"><div><b>' + esc(ut(h.u)) + '</b><p class="' + (h.d < today() ? "bad" : "") + '">' + hwDue(h) + '</p></div><button class="btn alt" data-hw="' + esc(h.u) + '">Hacer</button></div>').join("") + "</div>" : '<p class="note">No tienes tareas. Aprueba una clase y aquí aparecerá la siguiente.</p>') +
    (dn.length ? '<p class="muted">Últimas entregadas: ' + dn.map(h => esc(ut(h.u)) + " (" + Math.round((h.f || 0) * 100) + " %)").join(" · ") + "</p>" : "") +
    '<div class="card line"><div><h3>Repaso de fallos</h3><p>' + (st.mist.length ? st.mist.length + " ejercicios guardados. Sin nota y sin gastar intentos." : "Aquí irán los ejercicios que falles. Mientras, puedes repasar lo aprendido.") + '</p></div><button class="btn alt" id="rev2">' + (st.mist.length ? "Repasar fallos" : "Repasar") + "</button></div>" +
    '<div class="card line"><div><h3>Conversación</h3><p>Repite los diálogos de tus clases, hablando por turnos.</p></div><button class="btn alt" data-act="talk">Practicar</button></div>' +
    '<h2 class="sec">Retos de hoy</h2><div class="card">' + q.map(x => '<div class="quest"><b>' + esc(x.title) + "</b><span>" + (S.day.got.includes(x.id) ? '<span class="pill ok">Hecho</span>' : x.val + " / " + x.goal) + '</span><div class="goal"><i style="width:' + Math.round(x.val / x.goal * 100) + '%"></i></div></div>').join("") + "</div>" +
    '<div class="cards"><div class="card"><h3>Meta semanal</h3><p>' + S.wk.xp + ' de 150 XP esta semana</p><div class="goal"><i style="width:' + wkPct + '%"></i></div></div>' +
    '<div class="card"><h3>Meta diaria</h3><p>¿Cuánto quieres practicar cada día?</p><div class="row">' + [[10, "Suave"], [30, "Normal"], [50, "Serio"], [80, "Intenso"]].map(g => '<button class="opt sm" data-act="goal" data-g="' + g[0] + '" aria-pressed="' + (S.goal === g[0]) + '">' + g[1] + " · " + g[0] + "</button>").join("") + "</div></div>" +
    '<div class="card"><h3>Racha</h3><p>Actual: <b>' + (S.last === today() || S.last === yday() ? S.streak : 0) + " días</b> · mejor: " + S.best + " días.</p></div></div>" +
    '<h2 class="sec">Logros</h2><div class="badges">' + ACH.map(a => '<div class="badge' + (S.ach.includes(a.id) ? "" : " off") + '" style="color:' + (S.ach.includes(a.id) ? "var(--sunk)" : "var(--soft)") + '">' + IC.medal + '<span style="color:var(--ink)">' + esc(a.t) + '</span><br><small class="muted">' + esc(a.d) + "</small></div>").join("") + "</div></div></main>";
}

/* ───────── pestaña Expediente: boletín de notas y certificados ───────── */
const SKN = { L: "Comprensión oral", R: "Comprensión lectora", G: "Gramática y vocabulario", W: "Escritura", S: "Conversación" };
const skillOf = ex => ex.t === "conv" ? "S" : ex.t === "write" ? "W" : ex.t === "pairs" ? "" : catOf(ex) || "";
function report(c) {
  const st = cs(c.id), gr = nodes(c).filter(n => n.k === "u" && isDone(c, n) && st.u[n.u.id].f), at = attendance();
  const avg = gr.length ? gr.reduce((a, n) => a + st.u[n.u.id].f, 0) / gr.length : null;
  const sk = Object.keys(SKN).filter(k => st.sk[k] && st.sk[k][1] >= 3).map(k => ({ k, f: st.sk[k][0] / st.sk[k][1] }));
  const enough = sk.filter(x => st.sk[x.k][1] >= 8), weak = enough.length > 1 ? enough.slice().sort((a, b) => a.f - b.f)[0] : null;
  const hd = st.hw.filter(h => h.done).length, ht = st.hw.filter(h => h.done || h.d < today()).length;
  let say = !gr.length ? "Todavía no hay notas. Haz tu primera clase y aquí verás tu evolución." :
    weak && weak.f < .8 ? "Tu punto a reforzar es la " + SKN[weak.k].toLowerCase() + ": aciertas el " + Math.round(weak.f * 100) + " %. Dedícale una sesión antes de la próxima clase." :
      ht && hd / ht < .6 ? "Vas bien en clase, pero tienes deberes sin entregar. Hacerlos al día siguiente es lo que fija lo aprendido." :
        "Buen trabajo. Mantén el ritmo de clases y sigue con el programa.";
  return '<div class="card bol"><h2>Boletín de ' + esc(c.name.toLowerCase()) + "</h2>" + (S.name ? '<p class="muted">' + esc(S.name) + "</p>" : "") +
    '<div class="kpis"><div class="kpi"><b>' + (avg === null ? "–" : gradeOf(c).pct || gradeOf(c).maxBy ? Math.round(avg * 100) + " %" : fmt(c, avg)) + "</b><span>" + (avg === null ? "Nota media" : "Nota media · " + calif(avg)) + '</span></div><div class="kpi"><b>' + (at.t ? Math.round(at.a / at.t * 100) + " %" : "–") + "</b><span>Asistencia" + (at.t ? " · " + at.a + " de " + at.t : "") + '</span></div><div class="kpi"><b>' + (ht ? hd + " / " + ht : "–") + "</b><span>Deberes entregados</span></div></div>" +
    (sk.length ? '<h3>Por destrezas</h3><div class="bars sk">' + sk.map(x => "<div><small>" + SKN[x.k] + "</small><span><i style='width:" + Math.round(x.f * 100) + "%'></i></span>" + Math.round(x.f * 100) + " %</div>").join("") + "</div>" : "") +
    '<div class="teach">' + fox() + "<p><b>Comentario del profesor.</b> " + say + "</p></div>" + (weak && weak.f < .8 ? '<button class="btn alt" data-act="skill" data-k="' + weak.k + '">Reforzar ' + SKN[weak.k].toLowerCase() + "</button>" : "") +
    (gr.length ? "<details><summary>Notas de cada clase (" + gr.length + ")</summary><ul class='notes'>" + gr.map(n => "<li><span>" + n.lv + " · " + esc(n.u.t) + "</span><b>" + fmt(c, st.u[n.u.id].f, n.lv) + "</b></li>").join("") + "</ul></details>" : "") + "</div>";
}

/* ───────── pestaña Certificados ───────── */
function certTab() {
  const c = course(), st = cs(c.id), e = estLevel(c), cl = certLevel(c);
  let h = '<section class="hero"><div class="wrap"><div><h1>' + (e >= 0 ? "Nivel estimado: " + LV[e] : "Tu expediente") + "</h1><p>" +
    (cl >= 1 ? "Según tus pruebas, podrías intentar: <b>" + esc(c.exams[LV[cl]]) + "</b>" : e >= 0 ? "Aprueba la prueba de nivel " + LV[Math.max(e, 0)] + " de tu curso para confirmar tu nivel." : "Avanza por las unidades y aprueba las pruebas de nivel.") +
    "</p></div><div>" + fox(cl >= 1 ? "happy" : "") + "</div></div></section>";
  h += '<main class="tab"><div class="wrap">' + report(c) + '<h2 class="sec">Certificados oficiales</h2><div class="ladder">' + LV.map((lv, i) => {
    const done = st.cert[lv], next = !done && i === cl + 1;
    return '<div class="step' + (done ? " done" : next ? " next" : "") + '"><div class="lv" style="color:' + LVCOL[lv] + '">' + lv + "</div><div><p>" +
      (done ? '<span class="pill ok">Superado en MioLingo · ' + done + " %</span>" : next ? '<span class="pill go">Tu siguiente objetivo</span>' : '<span class="pill">Pendiente</span>') +
      "</p><p><b>" + esc(c.exams[lv]) + "</b></p><p class='muted'>" + esc(CEFR[lv]) + "</p>" +
      (done && i >= 1 ? "<p>Estimación: tienes base para preparar este examen. Antes de inscribirte, haz un examen modelo oficial y practica la parte oral y escrita.</p>" : "") + "</div></div>";
  }).join("") + "</div>";
  if (st.test) h += '<div class="card" style="margin-top:14px"><h3>Tu último test de nivel</h3><p>' + esc(st.test.d) + " · resultado: <b>" + (st.test.p >= 0 ? LV[st.test.p] : "pre-A1") + "</b></p>" + (c.test ? '<button class="btn alt" data-act="retest">Repetir test de nivel</button>' : "") + "</div>";
  else if (c.test) h += '<div class="card" style="margin-top:14px"><h3>Test de nivel</h3><p>25 preguntas como máximo, de A1 a C1. Se adapta: sube si aciertas y se para cuando encuentra tu nivel.</p><button class="btn" data-act="retest">Hacer el test</button></div>';
  h += '<p class="note" style="margin-top:16px"><b>Importante:</b> MioLingo sigue el Marco Común Europeo (MCER) y el formato de los exámenes oficiales, pero no emite certificados. Las estimaciones son orientativas: miden gramática, vocabulario, lectura y comprensión oral. Los exámenes oficiales también evalúan expresión escrita y oral, así que practícalas con un profesor o en una academia.</p>' +
    '<p class="muted">Webs oficiales: ' + c.links.map(l => '<a href="' + l[1] + '" target="_blank" rel="noopener">' + esc(l[0]) + "</a>").join(" · ") + "</p></div></main>";
  return h;
}

/* ───────── pestaña Perfil ───────── */
function meTab() {
  const c = course();
  return '<section class="hero"><div class="wrap"><div><h1>Tu perfil</h1><p>' + S.xp + " XP en total · " + S.langs.length + (S.langs.length === 1 ? " idioma" : " idiomas") + "</p></div><div>" + fox() + "</div></div></section>" +
    '<main class="tab"><div class="wrap"><div class="cards">' +
    '<div class="card"><h3>Ficha del alumno</h3><label for="nm">Nombre para tu boletín (opcional). Solo se guarda en este dispositivo.</label><input id="nm" maxlength="40" autocomplete="name" value="' + esc(S.name) + '"></div>' +
    '<div class="card"><h3>Horario</h3><p>' + (S.sched.days.length ? "Clases: " + S.sched.days.map(d => DAYS[d]).join(", ") + "." : "Aún no has elegido tus días de clase.") + '</p><button class="btn alt" data-act="sched">' + (S.sched.days.length ? "Cambiar horario" : "Elegir días") + '</button></div>' +
    '<div class="card"><h3>Idiomas</h3><p>' + S.langs.map(id => esc(CO[id].name) + " (" + (estLevel(CO[id]) >= 0 ? LV[estLevel(CO[id])] : "inicio") + ")").join(", ") + '</p><button class="btn alt" data-act="langs">Añadir o quitar</button></div>' +
    (c.id === "en" ? '<div class="card"><h3>Acento del inglés</h3><p>Voz de los ejercicios de escucha.</p><div class="row"><button class="opt" data-act="acc" data-v="en-GB" aria-pressed="' + (S.acc === "en-GB") + '" style="min-height:44px">Británico</button><button class="opt" data-act="acc" data-v="en-US" aria-pressed="' + (S.acc === "en-US") + '" style="min-height:44px">Americano</button></div></div>' : "") +
    '<div class="card"><h3>Corrección de errores</h3><p>¿Cuándo quieres ver si aciertas y por qué?</p><div class="row"><button class="opt" data-act="fb" data-v="now" aria-pressed="' + (S.fb === "now") + '" style="min-height:44px">Al momento</button><button class="opt" data-act="fb" data-v="end" aria-pressed="' + (S.fb === "end") + '" style="min-height:44px">Al final</button></div><p class="muted" style="margin-top:10px">Los exámenes de nivel siempre se corrigen al final, como los oficiales.</p></div>' +
    '<div class="card"><h3>Tema de color</h3><div class="row">' + SKINS.map(k => '<button class="opt swatch" data-act="skin" data-v="' + k[0] + '" aria-pressed="' + (S.skin === k[0]) + '"><i style="background:' + k[2] + '"></i><i style="background:' + k[3] + '"></i>' + k[1] + "</button>").join("") + '</div><p style="margin:12px 0 6px">Modo</p><div class="row">' + [["auto", "Automático"], ["light", "Claro"], ["dark", "Oscuro"]].map(m => '<button class="opt" data-act="mode" data-v="' + m[0] + '" aria-pressed="' + (S.mode === m[0]) + '" style="min-height:44px">' + m[1] + "</button>").join("") + "</div></div>" +
    '<div class="card"><h3>Sonidos</h3><p>Efectos al acertar y fallar.</p><button class="opt" data-act="snd" aria-pressed="' + S.snd + '" style="min-height:44px">' + (S.snd ? "Activados" : "Desactivados") + "</button></div>" +
    '<div class="card"><h3>Voz del dispositivo</h3><p>' + (voiceOk(c) ? "Tu dispositivo tiene voz para " + esc(c.name.toLowerCase()) + "." : "No encuentro una voz de " + esc(c.name.toLowerCase()) + " en tu dispositivo. Puedes instalarla en los ajustes de voz/texto a voz del sistema; mientras, los audios mostrarán el texto.") + "</p></div>" +
    '<div class="card"><h3>Reiniciar ' + esc(c.name.toLowerCase()) + '</h3><p>Borra el progreso de este idioma.</p><button class="btn alt" data-act="reset">Reiniciar</button></div>' +
    '<div class="card"><h3>Instalar en el móvil</h3><p>Abre MioLingo en el navegador del móvil y usa «Añadir a pantalla de inicio» (Safari: botón Compartir; Chrome: menú ⋮). Se abrirá como una app.</p></div>' +
    "</div></div></main>";
}
const ACT = {
  sched: () => { schedBack = tab; view = "sched"; render(); scrollTo(0, 0); },
  talk: () => roleSheet(),
  skill: b => startSkill(course(), b.dataset.k),
  goal: b => { S.goal = +b.dataset.g; save(); render(); },
  acc: b => { S.acc = b.dataset.v; save(); render(); say("Hello! Nice to meet you."); },
  snd: () => { S.snd = !S.snd; save(); render(); },
  fb: b => { S.fb = b.dataset.v; save(); render(); },
  skin: b => { S.skin = b.dataset.v; save(); render(); },
  mode: b => { S.mode = b.dataset.v; save(); render(); },
  langs: () => { picked = S.langs.slice(); view = "pick"; render(); },
  retest: () => { const c = course(); const s = sheet("<h2>Test de nivel</h2><p>¿Por dónde empezamos?</p><div class='opts'>" + SELF.slice(1).map((x, i) => "<button class='opt' data-r='" + i + "'>" + esc(x[0]) + "</button>").join("") + "</div>"); s.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { s.remove(); startTest(c, +b.dataset.r); }); },
  reset: b => {
    if (b.dataset.sure) { const c = course(); S.c[c.id] = blank(); save(); toast("Progreso de " + c.name.toLowerCase() + " reiniciado."); render(); return; }
    b.dataset.sure = "1"; b.textContent = "Pulsa otra vez para confirmar"; b.classList.remove("alt");
  }
};

/* ───────── sesiones: lección, repaso, prueba de nivel, test ───────── */
const LESSON_N = 10;
function startUnit(c, ui, avoid) {
  if (triesLeft(c.id) <= 0) return noTries();
  const u = c.units[ui], last = ((cs(c.id).u[u.id] || {}).last || []).concat(avoid || []);
  const all = u.ex.map((ex, i) => ({ ex, ref: c.id + "|" + ui + "|" + i }));
  /* primero los ejercicios que no salieron en el último intento */
  const fresh = shuf(all.filter(x => !last.includes(x.ref))), seen = shuf(all.filter(x => last.includes(x.ref)));
  const n = Math.min(u.len || LESSON_N, all.length), q = shuf(u.topic ? pickTopic(fresh.concat(seen), n) : fresh.concat(seen).slice(0, n));
  sess = newSess({ mode: "unit", c, ui, q });
  go();
}
function startReview() {
  const c = course(), st = cs(c.id);
  let q = st.mist.map(resolve).filter(Boolean);
  if (!q.length) { toast("No tienes errores pendientes."); return; }
  q = shuf(q).slice(0, 8);
  sess = newSess({ mode: "review", c, q });
  go();
}
function startCheck(c, lv) {
  if (triesLeft(c.id) <= 0) return noTries();
  if (c.exam && c.exam[lv]) return startExam(c, lv);
  const pool = [];
  c.units.forEach((u, ui) => { if (u.lv === lv) u.ex.forEach((ex, i) => { if (ex.t !== "pairs") pool.push({ ex, ref: c.id + "|" + ui + "|" + i }); }); });
  let q = shuf(pool);
  if (c.test && c.test[lv]) q = shuf(c.test[lv].map((ex, i) => ({ ex, ref: c.id + "|T|" + lv + "|" + i })).concat(q.slice(0, 5)));
  else q = q.slice(0, 8);
  sess = newSess({ mode: "check", c, lv, q });
  go();
}
function newSess(o) { return Object.assign({ i: 0, n: o.q ? o.q.length : 0, good: 0, errs: 0, combo: 0, maxCombo: 0, score: 0, max: 0, log: [] }, o); }
function startMini(c, lv, cat) {
  if (triesLeft(c.id) <= 0) return noTries();
  const q = shuf(miniPool(c, lv, cat)).slice(0, MINI_N[cat]);
  if (!q.length) { toast("Esta mini prueba aún no tiene preguntas."); return; }
  sess = newSess({ mode: "mini", c, lv, cat, q });
  go();
}
function itemMax(ex) { return ex.t === "cloze" || ex.t === "open" || ex.t === "wf" ? ex.g.length : ex.t === "kwt" ? 2 : ex.pts || 1; }
function timeUp() {
  const s = sess; if (!s || s.mode !== "exam") return;
  clearInterval(timerI);
  for (let j = s.i; j < s.q.length; j++) { const it = s.q[j], m = itemMax(it.ex); s.max += m; s.parts[it.pi].max += m; s.errs++; }
  s.timeout = true; s.i = s.q.length; finish();
}
function startExam(c, lv) {
  const E = c.exam[lv], per = E.parts.map(() => []);
  E.parts.forEach((p, pi) => p.items.forEach((ex, k) => per[pi].push({ ex, pi, ref: c.id + "|E|" + lv + "|" + pi + "|" + k })));
  /* examen final más exigente: una pregunta extra de las unidades por cada destreza, distinta en cada intento */
  miniCats(c, lv).forEach(cat => { const pi = E.parts.findIndex(p => partCat(p) === cat), x = shuf(miniPool(c, lv, cat))[0]; if (pi >= 0 && x) per[pi].push(Object.assign({ pi }, x)); });
  const q = [].concat(...per);
  sess = newSess({ mode: "exam", c, lv, q, E, parts: E.parts.map(p => ({ name: p.name, score: 0, max: 0 })), t0: Date.now() });
  go();
}
function startTest(c, startIdx) {
  sess = newSess({ mode: "test", c, li: Math.max(0, Math.min(startIdx, (c.levels || LV).length - 1)), res: {}, passed: [], q: [], blockGood: 0 });
  loadBlock();
  go();
}
function loadBlock() {
  const lv = LV[sess.li];
  sess.q = shuf(sess.c.test[lv].map((ex, i) => ({ ex, ref: sess.c.id + "|T|" + lv + "|" + i })));
  sess.i = 0; sess.blockGood = 0;
}
function go() { view = "les"; render(); scrollTo(0, 0); }
function quit() {
  if (sess && (sess.mode === "test" || sess.mode === "exam" || sess.mode === "mini") && !confirmQuit) { confirmQuit = true; toast("Pulsa otra vez la X para salir (no se guardará)."); return; }
  confirmQuit = false; clearInterval(timerI); sess = null; view = "home"; render();
}
let confirmQuit = false, timerI = 0;
function noTries() {
  const c = course(), has = cs(c.id).mist.length, others = S.langs.filter(l => l !== c.id && triesLeft(l) > 0);
  const s = sheet("<h2>Sin intentos por hoy</h2><div style='width:110px'>" + fox("sad") + "</div><p>Has gastado tus " + TRIES + " intentos de hoy en " + esc(c.name.toLowerCase()) + ". Mañana tendrás otros " + TRIES + ".</p><p>Mientras tanto puedes hacer un <b>repaso</b> (no tiene nota ni gasta intentos)" + (others.length ? " o practicar otro idioma" : "") + ".</p>" +
    "<button class='btn wide' id='rv'>" + (has ? "Repasar mis fallos (" + has + ")" : "Repasar lo aprendido") + "</button>" +
    (others.length ? "<p><button class='btn alt wide' id='ol'>Cambiar a " + esc(CO[others[0]].name.toLowerCase()) + "</button></p>" : "") + "<p><button class='btn alt wide' data-close>Cerrar</button></p>");
  s.querySelector("#rv").onclick = () => { s.remove(); has ? startReview() : startPractice(); };
  const ol = s.querySelector("#ol"); if (ol) ol.onclick = () => { s.remove(); S.cur = others[0]; save(); render(); };
}
function noHearts() {
  regen();
  const mins = Math.ceil((REG - (Date.now() - S.hT)) / 60000);
  const has = cs(S.cur).mist.length;
  const s = sheet("<h2>Te has quedado sin vidas</h2><div style='width:110px'>" + fox("sad") + "</div><p>Recuperas una vida cada 20 minutos (la próxima en unos " + mins + " min). También puedes ganar una vida haciendo un repaso, que no gasta vidas.</p>" +
    (has ? "<button class='btn wide' id='rv'>Repasar errores (+1 vida)</button>" : "<button class='btn wide' id='pr'>Practicar lo aprendido (+1 vida)</button>") + "<p><button class='btn alt wide' data-close>Esperar</button></p>");
  const rv = s.querySelector("#rv"), pr = s.querySelector("#pr");
  if (rv) rv.onclick = () => { s.remove(); startReview(); };
  if (pr) pr.onclick = () => { s.remove(); startPractice(); };
}
function startPractice() {
  const c = course(), st = cs(c.id), pool = [];
  c.units.forEach((u, ui) => { if (st.u[u.id] || ui === 0) u.ex.forEach((ex, i) => pool.push({ ex, ref: c.id + "|" + ui + "|" + i })); });
  sess = newSess({ mode: "review", c, q: shuf(pool).slice(0, 8) });
  go();
}

/* ───────── la clase: objetivos → explicación en la pizarra → pronunciación → práctica guiada → ejercicios evaluados ───────── */
let kl = null;
function phrases(c, u) {
  const out = [], seen = new Set(), add = (t, m) => { if (t && !seen.has(t) && out.length < 4) { seen.add(t); out.push([t, m || ""]); } };
  const sp = ex => ex.say || (ex.w ? ex.w.join(c.id === "ja" || c.id === "zh" ? "" : " ") : ex.en);
  if (u.intro) u.ex.filter(e => e.t === "lmc").forEach(e => add(e.say, e.e));
  else { u.ex.forEach(e => { if (e.t === "build") add(sp(e), e.es); if (e.t === "write") add(e.ac[0], e.es); }); u.ex.forEach(e => { if (e.t === "listen") add(sp(e), e.e); }); }
  return out;
}
function slidesOf(c, u) {
  const t = document.createElement("template"); t.innerHTML = u.tip;
  const out = [{ k: "goals", t: "Objetivos de la clase" }]; let buf = [];
  const flush = () => { if (buf.length) out.push({ k: "board", t: "Explicación", h: buf.join("") }); buf = []; };
  [...t.content.children].forEach(el => {
    if (el.classList.contains("wgrid")) {
      const cards = [...el.children], head = buf.join(""); buf = [];
      for (let j = 0; j < cards.length; j += 6) out.push({ k: "board", t: u.intro === "script" && cards[j].querySelector(".big") ? "Signos nuevos" : "Vocabulario", h: (j ? "" : head) + "<div class='wgrid'>" + cards.slice(j, j + 6).map(x => x.outerHTML).join("") + "</div>" });
    } else { buf.push(el.outerHTML); if (buf.length === 2) flush(); }
  });
  flush();
  if (u.topic) out.push({ k: "dlg", t: "Diálogo" }, { k: "role", t: "Conversación" });
  else if (phrases(c, u).length) out.push({ k: "say", t: "Pronunciación" });
  return out;
}
function startClass(c, ui) { kl = { c, ui, i: 0, sl: slidesOf(c, c.units[ui]) }; view = "cls"; render(); scrollTo(0, 0); }
const PHASES = ["Explicación", "Práctica guiada", "Ejercicios evaluados"];
const phases = k => '<ol class="phs">' + PHASES.map((p, i) => '<li' + (i === k ? ' aria-current="step"' : i < k ? ' class="ok"' : "") + ">" + p + "</li>").join("") + "</ol>";
function renderClass(app) {
  const { c, ui, i, sl } = kl, u = c.units[ui], s = sl[i], last = i === sl.length - 1;
  const lead = i === 0 && !kl.solo ? "Empezamos la clase" + (S.name ? ", " + S.name : "") + ". Esto es lo que vamos a trabajar hoy." : s.k === "dlg" ? "Escucha el diálogo línea a línea y repite cada frase." : s.k === "role" ? "Ahora hablas tú. No pasa nada si te equivocas." : s.k === "say" ? "Escucha cada frase y repítela en voz alta. Márcala cuando te salga con soltura." : s.t === "Explicación" ? "Lee con calma. Puedes volver atrás cuando quieras." : "Escucha, repite en voz alta y fíjate en cómo se escribe.";
  let body;
  if (s.k === "dlg") body = dlgHTML(c, u); else if (s.k === "role") body = "<div id='role'></div>"; else
  if (s.k === "goals") body = "<div class='board'><h2>" + esc(u.t) + "</h2><p>Al terminar esta clase sabrás:</p><ul>" + goals(c, u).map(g => "<li>" + esc(g) + "</li>").join("") + "</ul></div>";
  else if (s.k === "say") body = "<div class='rep'>" + (voiceOk(c) ? "" : "<p class='note'>Tu dispositivo no tiene voz de " + esc(c.name.toLowerCase()) + ". Puedes instalarla en los ajustes del sistema.</p>") + phrases(c, u).map((p, k) => "<div class='rp'>" + spk(p[0], 1) + "<div><b lang='" + c.id + "' dir='" + c.dir + "'>" + esc(p[0]) + "</b><small>" + esc(p[1]) + "</small></div><button class='opt' data-rp='" + k + "' aria-pressed='false'>Repetida</button></div>").join("") + "</div>";
  else body = "<div class='board'><h2>" + s.t + "</h2>" + s.h + "</div>";
  app.innerHTML = '<div class="les"><div class="wrap lhead"><button class="x" id="quit" aria-label="Salir de clase">' + IC.x + '</button><div class="prog" role="progressbar" aria-label="Avance de la explicación" aria-valuenow="' + (i + 1) + '" aria-valuemin="1" aria-valuemax="' + sl.length + '"><i style="width:' + Math.round((i + 1) / sl.length * 100) + '%"></i></div><span class="pill">' + (i + 1) + " / " + sl.length + '</span></div><div class="wrap">' + (kl.solo ? "" : phases(0)) + '</div><div class="wrap exw"><div class="teach">' + fox() + "<p>" + esc(lead) + "</p></div>" + body + '</div><div class="foot"><div class="wrap two">' + (i ? '<button class="btn alt" id="bk">Atrás</button>' : "") + '<button class="btn" id="nx">' + (last ? (kl.solo ? "Terminar" : "Pasar a la práctica") : "Seguir") + "</button></div></div></div>";
  bindSay(app, c);
  if (s.k === "role") roleUI($("#role"), c, u);
  app.querySelectorAll("[data-rp]").forEach(b => b.onclick = () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"));
  $("#quit").onclick = () => { kl = null; view = "home"; render(); };
  if (i) $("#bk").onclick = () => { kl.i--; render(); scrollTo(0, 0); };
  $("#nx").onclick = () => { if (last && kl.solo) { kl = null; view = "home"; render(); scrollTo(0, 0); } else if (last) { cs(c.id).seen[u.id] = 1; save(); kl = null; startGuide(c, ui); } else { kl.i++; render(); scrollTo(0, 0); } };
}
const GUIDE_N = 3, EASY = { pairs: 0, mc: 1, lmc: 1, gap: 1, conv: 2, read: 2, listen: 2, build: 2, write: 3, dict: 3 };
function startGuide(c, ui) {
  const all = shuf(c.units[ui].ex.map((ex, i) => ({ ex, ref: c.id + "|" + ui + "|" + i }))).sort((a, b) => EASY[a.ex.t] - EASY[b.ex.t]);
  const pr = all.find(x => x.ex.t === "pairs"), q = (pr ? [pr] : []).concat(all.filter(x => x.ex.t !== "pairs")).slice(0, GUIDE_N);
  sess = newSess({ mode: "guide", c, ui, q });
  go();
}
function guideDone() {
  const s = sess, c = s.c, u = c.units[s.ui], n = Math.min(u.len || LESSON_N, u.ex.length), left = triesLeft(c.id);
  sess = null; view = "res"; save();
  $("#app").innerHTML = '<main class="wrap center">' + phases(2) + '<div style="width:120px">' + fox("happy") + "</div><h1>Práctica guiada terminada</h1><p>" + (s.errs ? "Has fallado " + s.errs + " de " + s.q.length + ". Es normal: para eso es la práctica. Los tienes guardados en Repaso." : "Todo correcto. Ya puedes pasar a los ejercicios evaluados.") + "</p>" +
    (left ? "<p>Ahora vienen <b>" + n + " ejercicios con nota</b>. Apruebas con " + passTxt(c, u.lv) + ".</p><button class='btn wide' id='ev'>Empezar ejercicios evaluados</button>" : "<p>Hoy ya no te quedan intentos evaluables en " + esc(c.name.toLowerCase()) + ". Mañana puedes entrar directamente a los ejercicios.</p>") +
    "<button class='btn alt wide' id='ok'>" + (left ? "Dejarlo para luego" : "Volver al curso") + "</button></main>";
  const ev = $("#ev"); if (ev) ev.onclick = () => startUnit(c, s.ui, s.q.map(x => x.ref));
  $("#ok").onclick = () => { view = "home"; tab = "learn"; render(); scrollTo(0, 0); };
  scrollTo(0, 0);
}
function startHw(c, uid) {
  const ui = c.units.findIndex(u => u.id === uid), u = c.units[ui]; if (!u) return;
  const st = cs(c.id), last = (st.u[uid] || {}).last || [], w = x => st.mist.includes(x.ref) ? 0 : last.includes(x.ref) ? 2 : 1;
  const q = shuf(u.ex.map((ex, i) => ({ ex, ref: c.id + "|" + ui + "|" + i }))).sort((a, b) => w(a) - w(b)).slice(0, 6);
  sess = newSess({ mode: "hw", c, ui, q });
  go();
}
function startSkill(c, k) {
  const st = cs(c.id), pool = [];
  c.units.forEach((u, ui) => { if (st.u[u.id]) u.ex.forEach((ex, i) => { if (skillOf(ex) === k) pool.push({ ex, ref: c.id + "|" + ui + "|" + i }); }); });
  if (!pool.length) return toast("Completa antes alguna clase para practicar esta destreza.");
  sess = newSess({ mode: "review", c, q: shuf(pool).slice(0, 8) });
  go();
}

/* ───────── conversación por turnos y taller de escritura ───────── */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const embedded = /claude\.ai$|claudeusercontent/.test(location.hostname); /* en la vista previa de Claude no hay micrófono */
const canMic = c => !!SR && !embedded && c.id !== "ja"; /* en japonés el reconocimiento devuelve kanji y no se puede comparar con el hiragana del curso */
let recog = null;
function heard(c, exp, got) {
  const cut = s => { s = deacc(base(s)); return joined(c.id) ? [...s.replace(/ /g, "")] : s.replace(/['-]/g, " ").split(" ").filter(Boolean); };
  const a = cut(exp), b = cut(got); let n = 0; a.forEach(w => { const i = b.indexOf(w); if (i >= 0) { n++; b.splice(i, 1); } });
  return a.length ? n / a.length : 0;
}
function dlgHTML(c, u) {
  return "<p class='muted'>" + esc(u.topic.sc) + "</p><div class='chat'>" + u.dlg.map((x, k) => "<div class='msg" + (k % 2 ? " me" : "") + "'>" + spk(x.t, 1) + "<div><b lang='" + c.id + "' dir='" + c.dir + "'>" + esc(x.t) + "</b>" + (x.tr ? "<i>" + esc(x.tr) + "</i>" : "") + "<small>" + esc(x.es) + "</small></div></div>").join("") + "</div>";
}
function roleUI(w, c, u) {
  let k = 0, open = false;
  const D = u.dlg;
  const draw = () => {
    const end = k >= D.length;
    w.innerHTML = "<p class='muted'>" + esc(u.topic.sc) + ". Te hablan y tú respondes en voz alta. Intenta decirlo antes de mirar la frase.</p><div class='chat'>" +
      D.slice(0, k + 1).map((x, j) => "<div class='msg'>" + spk(x.t, 1) + "<div><b lang='" + c.id + "' dir='" + c.dir + "'>" + esc(x.t) + "</b><small>" + esc(x.es) + "</small></div></div>").map((h, j) => j % 2 ? "" : h + (j + 1 < k || end ? "<div class='msg me'>" + spk(D[j + 1].t, 1) + "<div><b lang='" + c.id + "' dir='" + c.dir + "'>" + esc(D[j + 1].t) + "</b></div></div>" : "")).join("") + "</div>" +
      (end ? "<p class='good'>Conversación completada. Repítela otro día sin mirar las frases.</p>" : "<div class='turn'><small>Tu turno. Di en " + esc(c.name.toLowerCase()) + ":</small><b>" + esc(D[k + 1].es) + "</b>" +
        (open ? "<p class='sol' lang='" + c.id + "' dir='" + c.dir + "'>" + esc(D[k + 1].t) + "</p>" + (D[k + 1].tr ? "<i>" + esc(D[k + 1].tr) + "</i>" : "") : "") + "<p id='hr' role='status'></p><div class='row'>" + (canMic(c) ? "<button class='btn' id='mic'>Hablar</button>" : "") +
        (open ? spk(D[k + 1].t, 1) : "<button class='btn alt' id='rev'>Ver la frase</button>") + "<button class='btn alt' id='nt'>Ya lo he dicho</button></div>" + (canMic(c) ? "<small class='muted'>El reconocimiento de voz lo hace tu navegador. MioLingo no graba ni guarda tu voz.</small>" : "") + "</div>");
    bindSay(w, c);
    if (end) return;
    $("#rev") && ($("#rev").onclick = () => { open = true; draw(); say(D[k + 1].t, 0, c); });
    $("#nt").onclick = () => { k += 2; open = false; draw(); if (D[k]) say(D[k].t, 0, c); const t = w.querySelector(".turn"); t && t.scrollIntoView({ block: "end" }); };
    const m = $("#mic"); if (m) m.onclick = () => {
      try { recog && recog.abort(); } catch (e) {}
      const hr = $("#hr"), set = (t, cl) => { if (hr.isConnected) { hr.textContent = t; hr.className = cl || ""; } };
      try {
        const r = recog = new SR(), exp = D[k + 1].t; r.lang = vlang(c); r.maxAlternatives = 3;
        r.onresult = e => { const alt = [...e.results[0]].map(x => x.transcript), best = alt.sort((a, b) => heard(c, exp, b) - heard(c, exp, a))[0], f = heard(c, exp, best); set((f >= .75 ? "Muy bien. " : f >= .45 ? "Casi. Escucha la frase y repítela. " : "No coincide todavía. Mira la frase y vuelve a intentarlo. ") + "He entendido: «" + best + "»", f >= .75 ? "good" : f >= .45 ? "" : "bad"); };
        r.onerror = e => set(e.error === "not-allowed" ? "No hay permiso para usar el micrófono. Puedes practicar en voz alta igualmente." : "No te he oído bien. Inténtalo otra vez.");
        speechSynthesis && speechSynthesis.cancel(); r.start(); set("Te escucho…");
      } catch (e) { set("El micrófono no está disponible aquí. Practica en voz alta igualmente."); }
    };
  };
  draw(); say(D[0].t, 0, c);
}
function startRole(c, ui) { kl = { c, ui, i: 0, solo: true, sl: [{ k: "dlg", t: "Diálogo" }, { k: "role", t: "Tu turno" }] }; view = "cls"; render(); scrollTo(0, 0); }
function roleSheet() {
  const c = course(), st = cs(c.id), L = c.units.map((u, ui) => ({ u, ui })).filter(x => x.u.topic && (st.seen[x.u.id] || st.u[x.u.id]));
  if (!L.length) return toast("Aquí aparecerán los diálogos de las clases de conversación que hagas.");
  const s = sheet("<h2>Practicar conversación</h2><p>Elige una situación. No tiene nota.</p><div class='opts'>" + L.map(x => "<button class='opt' data-r='" + x.ui + "'>" + esc(x.u.lv + " · " + x.u.t) + "</button>").join("") + "</div>");
  s.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { s.remove(); startRole(c, +b.dataset.r); });
}
const CRIT = ["He respondido a todo lo que pide el enunciado", "Se entiende sin ayuda", "He usado los tiempos verbales correctos", "He revisado la ortografía y los signos de puntuación", "He enlazado las frases, no son una lista suelta"];
let wrLv = "A1";
function renderWriting(app) {
  const c = course(), st = cs(c.id), lv = wrLv, T = ML.topics.writing[lv], model = ML.topics.lang[c.id].wr[lv === "A1" ? 0 : 1], prev = st.wr[lv];
  const cnt = s => joined(c.id) ? Math.round([...s.replace(/[\s。，！？、]/g, "")].length / 2) : toks(s).length;
  app.innerHTML = '<div class="les"><div class="wrap lhead"><button class="x" id="quit" aria-label="Salir">' + IC.x + '</button><b>Taller de escritura ' + lv + '</b></div><div class="wrap exw"><h2>' + esc(T.t) + "</h2><p>" + esc(T.q) + "</p><p class='muted'>Escribe unas " + T.n + " palabras en " + esc(c.name.toLowerCase()) + ".</p><textarea id='wt' style='min-height:190px' lang='" + c.id + "' dir='" + c.dir + "' spellcheck='false' aria-label='Tu texto'></textarea><p class='muted' id='wc'></p><div id='wm'></div></div><div class='foot'><div class='wrap'><button class='btn wide' id='wb'>Comparar con el modelo</button></div></div></div>";
  const ta = $("#wt"), b = $("#wb"), min = Math.round(T.n * .6);
  ta.value = prev ? prev.t : "";
  const upd = () => { const n = cnt(ta.value); $("#wc").textContent = n + (n === 1 ? " palabra" : " palabras") + (n < min ? " · mínimo " + min + " para corregir" : ""); b.disabled = n < min; };
  ta.oninput = upd; upd();
  $("#quit").onclick = () => { if (ta.value.trim() && (!prev || prev.t !== ta.value) && !confirmQuit) { confirmQuit = true; toast("Pulsa otra vez la X para salir sin guardar."); return; } confirmQuit = false; view = "home"; render(); };
  b.onclick = () => {
    let ok = [];
    ta.readOnly = true;
    $("#wm").innerHTML = "<div class='card'><h3>Texto modelo</h3><p lang='" + c.id + "' dir='" + c.dir + "' style='color:var(--ink);font-size:18px'>" + esc(model) + "</p>" + spk(model, 1) + "<p>" + esc(T.es) + "</p></div><h3>Revisa tu texto</h3><p class='muted'>La app no puede corregir un texto libre. Compáralo con el modelo y marca lo que cumples. Si puedes, enséñaselo a un profesor.</p><div class='opts'>" + CRIT.map((x, i) => "<button class='opt' data-c='" + i + "' aria-pressed='false'>" + x + "</button>").join("") + "</div>";
    bindSay($("#wm"), c);
    b.textContent = "Guardar";
    $("#wm").querySelectorAll("[data-c]").forEach(x => x.onclick = () => { const i = x.dataset.c; ok = ok.includes(i) ? ok.filter(y => y !== i) : ok.concat(i); x.setAttribute("aria-pressed", ok.includes(i)); });
    $("#wm").scrollIntoView({ block: "start" });
    b.onclick = () => {
      if (ok.length < 3) { ta.readOnly = false; ta.focus(); b.textContent = "Comparar con el modelo"; $("#wm").innerHTML = ""; toast("Corrige tu texto y vuelve a compararlo."); renderWritingKeep(ta.value); return; }
      st.wr[lv] = { f: ok.length, t: ta.value, d: today() }; S.att[today()] = 1; addXP(15); claimQuests(); checkAch(); save(); view = "home"; tab = "learn"; render(); toast("Redacción guardada: cumples " + ok.length + " de 5 criterios.");
    };
  };
}
function renderWritingKeep(t) { renderWriting($("#app")); const ta = $("#wt"); ta.value = t; ta.oninput(); }

/* ───────── pantalla de ejercicio ───────── */
let cur = null; /* {ready(), get(), mark(r)} */
const quietEnd = s => S.fb === "end" && s.mode !== "guide";
const quiet = () => sess && (sess.mode === "test" || sess.mode === "exam" || sess.mode === "mini" || (S.fb === "end" && sess.mode !== "guide"));
const mmss = ms => { const s = Math.floor(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
function renderLesson(app) {
  const s = sess, c = s.c;
  if (!s.q[s.i]) return finish();
  const it = s.q[s.i], ex = it.ex;
  const pct = s.mode === "test" ? Math.round((Object.keys(s.res).length * 5 + s.i) / 25 * 100) : Math.round(s.i / s.q.length * 100);
  const right = s.mode === "unit" || s.mode === "guide" || s.mode === "hw" || s.mode === "check" || s.mode === "mini" ? '<span class="pill">' + (s.i + 1) + " / " + s.q.length + "</span>" : s.mode === "test" ? '<span class="pill">' + LV[s.li] + "</span>" : s.mode === "exam" ? '<span class="pill" id="tmr">' + mmss(Math.max(0, s.E.time * 60000 - (Date.now() - s.t0))) + "</span>" : "";
  app.innerHTML = '<div class="les"><div class="wrap lhead"><button class="x" id="quit" aria-label="Salir">' + IC.x + '</button><div class="prog" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + pct + '%"></i></div>' + right +
    '<span class="combo" id="combo">' + (!quiet() && s.combo >= 3 ? s.combo + " seguidas" : "") + '</span></div>' +
    (s.mode === "guide" || s.mode === "unit" ? '<div class="wrap">' + phases(s.mode === "guide" ? 1 : 2) + "</div>" : s.mode === "hw" ? '<div class="wrap"><p class="part">Deberes · ' + esc(c.units[s.ui].t) + "</p></div>" : "") +
    (s.mode === "exam" ? '<div class="wrap"><p class="part">' + esc(s.E.parts[it.pi].name) + "</p></div>" : s.mode === "mini" ? '<div class="wrap"><p class="part">Mini prueba ' + s.lv + " · " + esc(catName(c, s.cat)) + "</p></div>" : "") +
    '<div class="wrap exw" id="exw" dir="ltr"></div><div class="foot" id="foot"><div class="wrap" id="fw"></div></div></div>';
  $("#quit").onclick = quit;
  clearInterval(timerI);
  if (s.mode === "exam") timerI = setInterval(() => { const left = s.E.time * 60000 - (Date.now() - s.t0), t = $("#tmr"); if (left <= 0) return timeUp(); if (t) { t.textContent = mmss(left); t.classList.toggle("warn", left < 60000); } }, 1000);
  cur = R[ex.t]($("#exw"), ex, c);
  footCheck();
}
function footCheck() {
  $("#foot").className = "foot";
  $("#fw").innerHTML = '<button class="btn wide" id="chk" disabled>' + (quiet() ? "Siguiente" : "Comprobar") + "</button>";
  $("#chk").onclick = check;
  readyUpd();
}
function readyUpd() { const b = $("#chk"); if (b) b.disabled = !cur.ready(); }
const spk = (t, sm) => '<button class="spk' + (sm ? " sm" : "") + '" data-say="' + esc(t) + '" aria-label="Escuchar">' + IC.spk + "</button>";
function bindSay(w, c) { w.querySelectorAll("[data-say]").forEach(b => b.onclick = () => say(b.dataset.say, b.dataset.slow, c)); }
function optsUI(w, opts, onSel) {
  const box = document.createElement("div"); box.className = "opts";
  box.innerHTML = opts.map((o, i) => '<button class="opt" data-i="' + i + '" aria-pressed="false">' + esc(o) + "</button>").join("");
  box.querySelectorAll(".opt").forEach(b => b.onclick = () => { box.querySelectorAll(".opt").forEach(x => x.setAttribute("aria-pressed", x === b)); onSel(opts[+b.dataset.i]); readyUpd(); });
  w.append(box);
  return box;
}
function markOpts(box, r, right) {
  box.querySelectorAll(".opt,.tile").forEach(b => {
    if (b.getAttribute("aria-pressed") === "true") b.classList.add(r.ok ? "right" : "wrong");
    if (!r.ok && b.textContent === right) b.classList.add("right");
  });
}
function choice(w, ex, c, head) {
  let sel = null; const o = shuf(ex.o);
  w.innerHTML = head;
  bindSay(w, c);
  const box = optsUI(w, o, v => sel = v);
  return { ready: () => sel !== null, get: () => ({ ok: sel === ex.o[0], sol: ex.o[0], your: sel }), mark: r => markOpts(box, r, ex.o[0]) };
}
const R = {
  mc(w, ex, c) { return choice(w, ex, c, (ex.img ? '<div class="pic" aria-hidden="true">' + ex.img + "</div>" : "") + "<h2>" + esc(ex.q) + "</h2>" + (ex.s ? '<div class="say">' + spk(ex.s) + '<div class="bubble" lang="' + c.id + '" dir="' + c.dir + '">' + esc(ex.s) + "</div></div>" + helpHTML(ex, c) : "")); },
  read(w, ex, c) { return choice(w, ex, c, "<h2>Lee y responde</h2><div class='passage' lang='" + c.id + "' dir='" + c.dir + "'>" + esc(ex.p) + "<div style='margin-top:10px'>" + spk(ex.p, 1) + "</div>" + helpHTML(ex, c, ex.p) + "</div><p style='font-weight:800;font-size:18px'>" + esc(ex.q) + "</p>"); },
  lmc(w, ex, c) { const r = choice(w, ex, c, "<h2>" + esc(ex.q) + "</h2>" + plays(ex.say, c, quiet())); autoSay(ex.say, c); const g = r.get; r.get = () => Object.assign(g(), { sol: ex.o[0] + " — «" + ex.say + "»" }); return r; },
  gap(w, ex, c) {
    let sel = null; const o = shuf(ex.o);
    const parts = ex.s.split("___");
    w.innerHTML = "<h2>Completa la frase</h2><p class='sent' lang='" + c.id + "' dir='" + c.dir + "'>" + esc(parts[0]) + '<span class="blank" id="bl">&nbsp;</span>' + esc(parts[1] || "") + "</p>" + helpHTML(ex, c);
    const box = document.createElement("div"); box.className = "chips";
    box.innerHTML = o.map((x, i) => '<button class="tile" data-i="' + i + '" aria-pressed="false">' + esc(x) + "</button>").join("");
    box.querySelectorAll(".tile").forEach(b => b.onclick = () => { sel = o[+b.dataset.i]; $("#bl").textContent = sel; box.querySelectorAll(".tile").forEach(x => { x.classList.toggle("sel", x === b); x.setAttribute("aria-pressed", x === b); }); readyUpd(); });
    w.append(box);
    return { ready: () => sel !== null, get: () => ({ ok: sel === ex.o[0], sol: ex.s.replace("___", ex.o[0]), sayIt: ex.s.replace("___", ex.o[0]), your: ex.s.replace("___", sel) }),
      mark: r => { $("#bl").classList.add(r.ok ? "right" : "wrong"); markOpts(box, r, ex.o[0]); } };
  },
  build(w, ex, c) { return tiles(w, ex, c, false); },
  listen(w, ex, c) { return tiles(w, ex, c, true); },
  write(w, ex, c) {
    w.innerHTML = "<h2>Escribe en " + esc(c.name.toLowerCase()) + "</h2><div class='say'><div class='bubble'>" + esc(ex.es) + "</div></div><textarea id='ta' class='pick' lang='" + c.id + "' dir='" + c.dir + "' autocomplete='off' autocapitalize='sentences' spellcheck='false' placeholder='Escribe aquí tu traducción'></textarea>";
    const ta = $("#ta"); ta.oninput = readyUpd;
    ta.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); if (cur.ready()) check(); } };
    setTimeout(() => ta.focus(), 50);
    return { ready: () => ta.value.trim().length > 0, get: () => { const m = match(ta.value, ex.ac, c.id); return { ok: !!m, accent: m === "accent", sol: ex.ac[0], sayIt: ex.ac[0], kind: "write", your: ta.value.trim() }; },
      mark: r => ta.classList.add(r.ok ? "right" : "wrong") };
  },
  conv(w, ex, c) { const r = choice(w, ex, c, "<h2>Responde en la conversación</h2><div class='say'>" + spk(ex.a) + "<div class='bubble' lang='" + c.id + "' dir='" + c.dir + "'>" + esc(ex.a) + (ex.atr && ex._lv === "A1" ? "<br><i class='tr'>" + esc(ex.atr) + "</i>" : "") + "</div></div><p>Quieres decir: <b>«" + esc(ex.es) + "»</b></p>"); w.querySelectorAll(".opt").forEach(b => { b.lang = c.id; b.dir = c.dir; }); autoSay(ex.a, c); return r; },
  dict(w, ex, c) {
    w.innerHTML = "<h2>Dictado: escribe la frase que oyes</h2>" + plays(ex.say, c, true) + (voiceOk(c) ? "" : "<p class='bubble'>" + esc(ex.e || "") + "</p>") + "<textarea id='ta' class='pick' lang='" + c.id + "' autocomplete='off' spellcheck='false' aria-label='Tu dictado' placeholder='Escribe lo que oyes'></textarea>";
    bindSay(w, c); autoSay(ex.say, c);
    const ta = $("#ta"); ta.oninput = readyUpd;
    ta.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); if (cur.ready()) check(); } };
    return { ready: () => ta.value.trim().length > 0, get: () => { const m = match(ta.value, ex.ac, c.id); return { ok: !!m, accent: m === "accent", sol: ex.ac[0], sayIt: ex.say, kind: "listen", your: ta.value.trim() }; }, mark: r => ta.classList.add(r.ok ? "right" : "wrong") };
  },
  pairs(w, ex, c) {
    const L = shuf(ex.p.map((p, i) => [p[0], i])), Rr = shuf(ex.p.map((p, i) => [p[1], i]));
    let a = null, left = ex.p.length, miss = 0;
    w.innerHTML = "<h2>" + (ex.h || "Une las parejas") + "</h2><div class='pairs'><div class='col' lang='" + c.id + "'>" + L.map(x => "<button class='tile' data-s='L' data-i='" + x[1] + "'>" + esc(x[0]) + "</button>").join("") + "</div><div class='col'>" + Rr.map(x => "<button class='tile' data-s='R' data-i='" + x[1] + "'>" + esc(x[0]) + "</button>").join("") + "</div></div>";
    w.querySelectorAll(".tile").forEach(b => b.onclick = () => {
      if (b.classList.contains("ok")) return;
      if (b.dataset.s === "L") say(ex.p[+b.dataset.i][0].replace(/\s*\(.*\)$/, ""), 0, c);
      if (!a || a.dataset.s === b.dataset.s) { if (a) a.classList.remove("sel"); a = b; b.classList.add("sel"); return; }
      if (a.dataset.i === b.dataset.i) { [a, b].forEach(x => { x.classList.remove("sel"); x.classList.add("ok"); x.disabled = true; }); left--; beep(true); }
      else { miss++; const pa = a; [pa, b].forEach(x => x.classList.add("bad")); setTimeout(() => [pa, b].forEach(x => x.classList.remove("bad", "sel")), 450); beep(false); }
      a = null; readyUpd();
    });
    return { ready: () => left === 0, get: () => ({ ok: true, sol: "", pairs: miss, your: "" }), mark: () => {} };
  },
  /* ── tipos de examen con varios huecos ── */
  cloze(w, ex, c) {
    const sel = ex.g.map(() => null), opts = ex.g.map(g => shuf(g.o));
    w.innerHTML = "<h2>" + esc(ex.title || "Elige la opción correcta") + "</h2><div class='passage' lang='" + c.id + "'>" + gapText(ex.text, n => "<b class='gn'>" + n + "</b> <span class='blank' id='g" + n + "'>&nbsp;</span>") + "</div>" +
      opts.map((o, k) => "<div class='grow'><b class='gn'>" + (k + 1) + "</b><div class='chips' data-g='" + k + "'>" + o.map((x, i) => "<button class='tile' data-i='" + i + "' aria-pressed='false'>" + esc(x) + "</button>").join("") + "</div></div>").join("");
    w.querySelectorAll("[data-g]").forEach(box => box.querySelectorAll(".tile").forEach(b => b.onclick = () => {
      const k = +box.dataset.g; sel[k] = opts[k][+b.dataset.i]; $("#g" + (k + 1)).textContent = sel[k];
      box.querySelectorAll(".tile").forEach(x => { x.classList.toggle("sel", x === b); x.setAttribute("aria-pressed", x === b); }); readyUpd();
    }));
    const det = () => ex.g.map((g, k) => ({ n: k + 1, your: sel[k] || "—", right: g.o[0], ok: sel[k] === g.o[0], e: g.e }));
    return { ready: () => sel.every(x => x !== null) || quiet(), get: () => { const d = det(), sc = d.filter(x => x.ok).length; return { ok: sc === d.length, score: sc, max: d.length, detail: d }; },
      mark: r => r.detail.forEach((d, k) => { $("#g" + d.n).classList.add(d.ok ? "right" : "wrong"); markOpts(w.querySelector("[data-g='" + k + "']"), d, d.right); }) };
  },
  open(w, ex, c) { return typed(w, ex, c, "Escribe UNA palabra en cada hueco"); },
  wf(w, ex, c) { return typed(w, ex, c, "Forma la palabra adecuada a partir de la que está en mayúsculas"); },
  kwt(w, ex, c) {
    const [a, b] = ex.s2.split("___");
    w.innerHTML = "<h2>Completa la segunda frase para que signifique lo mismo</h2><p class='muted'>Usa la palabra en mayúsculas sin cambiarla y escribe entre dos y cinco palabras.</p><div class='passage' lang='" + c.id + "'><p style='margin:0 0 10px'>" + esc(ex.s1) + "</p><p class='key'>" + esc(ex.key) + "</p><p style='margin:10px 0 0'>" + esc(a) + " <input id='kw' class='gapin pick' style='width:16ch' autocomplete='off' autocapitalize='off' spellcheck='false' aria-label='Respuesta'> " + esc(b || "") + "</p></div>";
    const inp = $("#kw"); inp.oninput = readyUpd; setTimeout(() => inp.focus(), 50);
    return { ready: () => inp.value.trim().length > 0 || quiet(), get: () => { const ok = !!match(inp.value, ex.a, c.id); return { ok, score: ok ? 2 : 0, max: 2, sol: ex.s2.replace("___", ex.a[0]), your: inp.value.trim() || "—" }; },
      mark: r => inp.classList.add(r.ok ? "right" : "wrong") };
  }
};
function gapText(text, f) { return esc(text).replace(/\[(\d+)\]/g, (_, n) => f(+n)); }
function typed(w, ex, c, head) {
  w.innerHTML = "<h2>" + esc(ex.title || "") + "</h2><p class='muted'>" + head + ".</p><div class='passage' lang='" + c.id + "'>" +
    gapText(ex.text, n => "<b class='gn'>" + n + "</b> <input class='gapin pick' id='g" + n + "' autocomplete='off' autocapitalize='off' spellcheck='false' aria-label='Hueco " + n + "'>" + (ex.g[n - 1].stem ? " <b class='stem'>(" + esc(ex.g[n - 1].stem) + ")</b>" : "")) + "</div>";
  const ins = ex.g.map((g, k) => $("#g" + (k + 1)));
  ins.forEach(i => i.oninput = readyUpd);
  const det = () => ex.g.map((g, k) => { const v = ins[k].value.trim(); return { n: k + 1, your: v || "—", right: g.a[0], ok: !!v && !!match(v, g.a, c.id), e: g.e }; });
  return { ready: () => ins.every(i => i.value.trim()) || quiet(), get: () => { const d = det(), sc = d.filter(x => x.ok).length; return { ok: sc === d.length, score: sc, max: d.length, detail: d }; },
    mark: r => r.detail.forEach((d, k) => ins[k].classList.add(d.ok ? "right" : "wrong")) };
}
function plays(t, c, noPeek) {
  const warn = voiceOk(c) ? "" : "<p class='note'>Tu dispositivo no tiene voz de " + esc(c.name.toLowerCase()) + "." + (noPeek ? "" : " Pulsa «Ver texto».") + "</p>";
  return warn + "<div class='plays'><button class='spk' data-say='" + esc(t) + "' aria-label='Escuchar'>" + IC.spk + "</button><button class='spk slow' data-say='" + esc(t) + "' data-slow='1' aria-label='Escuchar despacio'>" + IC.slow + "</button></div>";
}
function autoSay(t, c) { setTimeout(() => say(t, 0, c), 350); }
function tiles(w, ex, c, listen) {
  const words = ex.w || ex.en.split(" ");
  const bank = shuf(words.concat(ex.x || []).map((t, i) => ({ t, i })));
  const chosen = [];
  const rom = c.rom || {};
  const spoken = ex.say || (ex.w ? ex.w.join(" ") : ex.en);
  w.innerHTML = (listen ? "<h2>Escribe lo que oyes</h2>" + plays(spoken, c) + "<p style='text-align:center'><button class='opt' id='peek' style='min-height:44px;padding:6px 14px'>Ver texto</button></p><p id='pk' class='bubble' hidden lang='" + c.id + "'></p>"
    : "<h2>" + (ex.h || "Traduce esta frase") + "</h2><div class='say'><div class='bubble'>" + esc(ex.es) + "</div></div>") +
    "<div class='chips ans' id='ans' dir='" + c.dir + "' lang='" + c.id + "' aria-label='Tu respuesta'></div><div class='chips' id='bank' dir='" + c.dir + "' lang='" + c.id + "'></div>";
  bindSay(w, c);
  if (listen) { autoSay(spoken, c); $("#peek").onclick = () => { $("#pk").hidden = false; $("#pk").textContent = spoken; }; }
  const tile = (o, where) => '<button class="tile' + (where === "bank" && chosen.includes(o) ? " used" : where === "ans" ? " pick" : "") + '" data-k="' + o.i + '">' + esc(o.t) + (rom[o.t] ? "<small>" + esc(rom[o.t]) + "</small>" : "") + "</button>";
  function draw() {
    $("#ans").innerHTML = chosen.map(o => tile(o, "ans")).join("");
    $("#bank").innerHTML = bank.map(o => tile(o, "bank")).join("");
    $("#ans").querySelectorAll(".tile").forEach(b => b.onclick = () => { const k = +b.dataset.k; chosen.splice(chosen.findIndex(o => o.i === k), 1); draw(); });
    $("#bank").querySelectorAll(".tile").forEach(b => b.onclick = () => { const o = bank.find(o => o.i === +b.dataset.k); if (chosen.includes(o)) return; chosen.push(o); if (!listen && c.id !== "en") say(o.t, 0, c); draw(); });
    readyUpd();
  }
  draw();
  const sol = ex.w ? ex.w.join(" ") : ex.en;
  return { ready: () => chosen.length > 0, get: () => { const your = chosen.map(o => o.t).join(" "); const m = match(your, [sol].concat(ex.al || []), c.id); return { ok: !!m, sol, sayIt: spoken, kind: listen ? "listen" : "build", your }; },
    mark: r => $("#ans").querySelectorAll(".tile").forEach(t => t.classList.add(r.ok ? "right" : "wrong")) };
}

/* ───────── comprobar y avanzar ───────── */
function promptOf(ex) { return ex.q || ex.s || ex.es || ex.title || ex.s1 || (ex.say ? "Audio: «" + ex.say + "»" : "") || (ex.en ? "Audio: «" + ex.en + "»" : ""); }
function check() {
  const s = sess, it = s.q[s.i], ex = it.ex, r = cur.get(), st = cs(s.c.id);
  r.max = r.max || ex.pts || 1; if (r.score === undefined) r.score = r.ok ? r.max : 0;
  $("#exw").querySelectorAll("button,textarea,input").forEach(b => b.disabled = true);
  if (s.mode === "test") {
    if (r.ok) { s.good++; s.blockGood++; }
    s.i++;
    if (s.i >= s.q.length) testBlockDone(); else render();
    return;
  }
  s.score += r.score; s.max += r.max;
  const sk = skillOf(ex); if (sk) { const a = st.sk[sk] = st.sk[sk] || [0, 0]; a[0] += r.score; a[1] += r.max; }
  if (!r.ok) { s.log.push({ ex, r }); if (s.mode !== "review" && !st.mist.includes(it.ref)) { st.mist.push(it.ref); if (st.mist.length > 80) st.mist.shift(); } }
  if (s.mode === "exam" || s.mode === "mini") {
    if (s.mode === "exam") { const p = s.parts[it.pi]; p.score += r.score; p.max += r.max; }
    if (r.ok) s.good++; else s.errs++;
    s.i++; render(); return;
  }
  dayFix();
  if (r.ok) {
    s.good++; s.combo++; s.maxCombo = Math.max(s.maxCombo, s.combo);
    S.day.combo = Math.max(S.day.combo, s.combo);
    if (r.kind === "listen" || ex.t === "lmc") S.day.listen++;
    if (r.kind === "write") S.day.write++;
    if (s.mode === "review") st.mist = st.mist.filter(x => x !== it.ref);
  } else {
    s.errs++; s.combo = 0;
    if (!st.mist.includes(it.ref)) { st.mist.push(it.ref); if (st.mist.length > 60) st.mist.shift(); }
  }
  save();
  if (quiet()) {
    s.i++; render(); return;
  }
  beep(r.ok);
  cur.mark && cur.mark(r);
  const praise = ["Correcto", "Muy bien", "Exacto", "Bien resuelto", "Eso es"][Math.floor(Math.random() * 5)];
  const cb = $("#combo"); if (cb) cb.textContent = s.combo >= 3 ? s.combo + " seguidas" : "";
  const fo = $("#foot"); fo.className = "foot " + (r.ok ? "ok" : "bad");
  const showSol = (!r.ok || r.accent) && r.sol;
  $("#fw").innerHTML = '<div class="fb"><div style="width:64px;flex:none">' + fox(r.ok ? "happy" : "sad") + "</div><div><h3>" + (r.ok ? (r.accent ? "Casi perfecto" : praise) : r.detail ? r.score + " de " + r.max + " bien" : "No es correcto") + "</h3>" +
    (r.accent ? "<p>Ojo con los acentos y las letras especiales.</p>" : "") +
    (showSol ? '<p>Respuesta correcta: <span class="sol good" lang="' + s.c.id + '">' + esc(r.sol) + "</span></p>" : "") +
    (r.detail ? r.detail.filter(d => !d.ok).map(d => "<p>" + d.n + ": <span class='good sol'>" + esc(d.right) + "</span>" + (d.e ? " · " + esc(d.e) : "") + "</p>").join("") : ex.e ? "<p>" + esc(ex.e) + "</p>" : "") +
    (r.pairs ? "<p>" + r.pairs + (r.pairs === 1 ? " intento fallido" : " intentos fallidos") + " al unir.</p>" : "") +
    (r.sayIt ? '<p style="margin-top:8px">' + spk(r.sayIt, 1) + "</p>" : "") +
    '</div></div><button class="btn wide ' + (r.ok ? "teal" : "red") + '" id="next">Continuar</button>';
  bindSay(fo, s.c);
  const pr = document.querySelector(".prog i"); if (pr) pr.style.width = Math.round((s.i + 1) / s.q.length * 100) + "%";
  const nb = $("#next"); nb.focus();
  nb.onclick = () => {
    s.i++;
    if (s.i >= s.q.length) finish(); else render();
  };
}
function testBlockDone() {
  const s = sess, last = s.c.levels ? s.c.levels.length - 1 : 4;
  s.res[LV[s.li]] = s.blockGood;
  if (s.blockGood >= 4) {
    s.passed.push(s.li);
    if (s.li < last && s.res[LV[s.li + 1]] === undefined) { s.li++; loadBlock(); render(); return; }
  } else if (!s.passed.length && s.li > 0 && s.res[LV[s.li - 1]] === undefined) { s.li--; loadBlock(); render(); return; }
  testResult();
}
function testResult() {
  const s = sess, c = s.c, st = cs(c.id);
  const p = s.passed.length ? Math.max(...s.passed) : -1;
  const failedNext = LV[p + 1] && s.res[LV[p + 1]] !== undefined ? s.res[LV[p + 1]] : null;
  st.test = { p, d: new Date().toLocaleDateString("es-ES"), res: s.res };
  st.open = Math.max(st.open, p);
  addXP(15); claimQuests(); const nA = checkAch(); save();
  const lvName = p >= 0 ? LV[p] : "Principiante";
  view = "res"; sess = null;
  $("#app").innerHTML = '<main class="wrap center"><div style="width:140px">' + fox("happy") + '</div><p style="margin:0;font-weight:800">Tu nivel estimado de ' + esc(c.name.toLowerCase()) + '</p><div class="big">' + lvName + "</div>" +
    "<p>" + (p >= 0 ? esc(CEFR[LV[p]]) : "Empezaremos desde lo básico y avanzarás rápido.") + (failedNext === 3 ? " Estás cerca del " + LV[p + 1] + "." : "") + "</p>" +
    '<div class="bars">' + LV.filter(l => s.res[l] !== undefined).map(l => "<div>" + l + "<span><i style='width:" + s.res[l] * 20 + "%'></i></span>" + s.res[l] + "/5</div>").join("") + "</div>" +
    (p >= 1 ? '<div class="card" style="text-align:start;width:100%"><h3>Exámenes oficiales de tu nivel</h3><p style="color:var(--ink)">' + esc(c.exams[LV[p]]) + '</p><p>Para confirmarlo, haz el examen de nivel ' + LV[p] + ' de tu curso. Si lo apruebas, te recomendaré presentarte.</p></div>' : "") +
    '<p class="note" style="text-align:start">Es una estimación orientativa: no sustituye a un examen oficial ni a la prueba de una academia.</p>' +
    (p >= 0 ? "<p>Puedes entrar en los cursos hasta el nivel " + LV[Math.min(p + 1, 4)] + ".</p>" : "") +
    '<button class="btn wide" id="ok">Ir a mi curso</button></main>';
  $("#ok").onclick = () => { if (selfQueue.length) { S.cur = selfQueue.shift(); view = "self"; } else goHome(); render(); scrollTo(0, 0); };
  nA.forEach((a, i) => setTimeout(() => toast("Logro: " + a), 600 + i * 2800));
}
function reviewList(log) {
  if (!log.length) return "";
  return '<div class="card review" style="text-align:start;width:100%"><h3>Tus fallos explicados</h3>' + log.map(({ ex, r }) =>
    '<div class="rv"><p class="muted">' + esc(promptOf(ex)) + "</p>" +
    (r.detail ? r.detail.filter(d => !d.ok).map(d => "<p><b>" + d.n + ".</b> <span class='bad'>" + esc(d.your) + "</span> → <span class='good'>" + esc(d.right) + "</span>" + (d.e ? "<br><small>" + esc(d.e) + "</small>" : "") + "</p>").join("")
      : "<p><span class='bad'>" + esc(r.your || "—") + "</span> → <span class='good'>" + esc(r.sol || "") + "</span></p>" + (ex.e ? "<p><small>" + esc(ex.e) + "</small></p>" : "")) + "</div>").join("") + "</div>";
}
function finish() {
  clearInterval(timerI);
  if (sess.mode === "guide") return guideDone();
  const s = sess, c = s.c, st = cs(c.id);
  if (s.mode !== "review") S.att[today()] = 1; /* asistencia */
  let xp = 0, title = "", extra = "";
  dayFix();
  let failed = false;
  if (s.mode === "unit") {
    const u = c.units[s.ui], f = s.score / Math.max(1, s.max), pass = f * 100 >= passPct(c, u.lv), perfect = s.errs === 0;
    const stars = f >= .9 ? 3 : f >= .75 ? 2 : 1;
    const prev = st.u[u.id] || { n: 0, s: 0, f: 0 };
    st.u[u.id] = { n: prev.n + (pass ? 1 : 0), s: pass ? Math.max(prev.s, stars) : prev.s, f: Math.max(prev.f || 0, f), last: s.q.map(x => x.ref) };
    if (pass) { xp = 10 + (perfect ? 5 : 0) + Math.min(5, Math.floor(s.maxCombo / 4)); S.lessonsN++; S.day.lessons++; if (perfect) { S.perfectN++; S.day.perfect++; } }
    else { useTry(c.id); failed = true; xp = 2; }
    if (pass && !st.hw.some(h => h.u === u.id && !h.done)) { st.hw.push({ u: u.id, d: tomorrow() }); if (st.hw.length > 120) st.hw.shift(); }
    const left = triesLeft(c.id);
    title = pass ? calif(f) : "No aprobado";
    extra = '<div class="big" style="font-size:72px;color:' + (pass ? "var(--good)" : "var(--bad)") + '">' + fmt(c, f, u.lv) + '</div><p class="muted">' + s.score + " de " + s.max + " puntos" + (gradeOf(c).src ? " · escala " + esc(gradeOf(c).src) : "") + "</p>" +
      (pass ? "<p>Clase aprobada (se aprueba con " + passTxt(c, u.lv) + "). Tienes <b>deberes para mañana</b>: 6 ejercicios de esta clase.</p>"
        : "<p>Necesitas " + passTxt(c, u.lv) + " para aprobar. Tus fallos han pasado al <b>Repaso</b>. " + (left ? "Te quedan <b>" + left + "</b> " + (left === 1 ? "intento" : "intentos") + " hoy en " + esc(c.name.toLowerCase()) + "; al repetir saldrán ejercicios distintos." : "Has gastado tus intentos de hoy: repasa tus fallos, prueba otro idioma o vuelve mañana.") + "</p>");
  } else if (s.mode === "hw") {
    const f = s.score / Math.max(1, s.max), h = st.hw.find(h => !h.done && h.u === c.units[s.ui].id);
    if (h) { h.done = today(); h.f = f; xp = 10; } else xp = 3;
    title = h && h.d < h.done ? "Deberes entregados con retraso" : "Deberes entregados";
    extra = "<p>" + s.good + " de " + s.q.length + " bien" + (s.errs ? ". Los fallos están guardados en Repaso y puedes hacerlos cuando quieras." : ". No has fallado ninguno.") + "</p>";
  } else if (s.mode === "review") {
    xp = 5; S.day.review++;
    title = "Repaso terminado"; extra = "<p>" + s.good + " de " + s.q.length + " bien. Los que aciertes salen del repaso.</p>";
  } else if (s.mode === "mini") {
    const f = s.score / Math.max(1, s.max), pass = f * 100 >= passPct(c, s.lv) - 1e-9, key = s.lv + s.cat;
    st.mini = st.mini || {};
    if (pass) { st.mini[key] = Math.max(st.mini[key] || 0, Math.round(f * 100)); xp = 15; } else { useTry(c.id); failed = true; xp = 3; }
    const left = triesLeft(c.id), rest = miniCats(c, s.lv).filter(k => !st.mini[s.lv + k]);
    title = pass ? "Mini prueba superada" : "Mini prueba no superada";
    extra = '<div class="big" style="font-size:64px;color:' + (pass ? "var(--good)" : "var(--bad)") + '">' + fmt(c, f, s.lv) + '</div><p class="muted">Mini prueba ' + s.lv + " de " + esc(catName(c, s.cat)) + " · " + s.score + " de " + s.max + " puntos · aprobado a partir de " + passTxt(c, s.lv) + "</p>" +
      (pass ? "<p>" + (rest.length ? "Te " + (rest.length > 1 ? "quedan " + rest.length + " mini pruebas" : "queda 1 mini prueba") + " (" + esc(rest.map(k => catName(c, k)).join(", ")) + ") antes del examen final." : "Has superado todas las mini pruebas del " + s.lv + ". Ya puedes hacer el <b>examen final</b>: todas las partes juntas y con tiempo límite.") + "</p>"
        : "<p>Tus fallos han pasado al <b>Repaso</b>. " + (left ? "Te quedan <b>" + left + "</b> " + (left === 1 ? "intento" : "intentos") + " hoy; la próxima vez saldrán preguntas distintas." : "Has gastado tus intentos de hoy: repasa tus fallos, prueba otro idioma o vuelve mañana.") + "</p>");
  } else if (s.mode === "check" || s.mode === "exam") {
    const exam = s.mode === "exam", pct = Math.round(s.score / Math.max(1, s.max) * 100), need = exam ? (s.E.pass || passPct(c, s.lv)) : 80;
    const weak = exam && s.E.minPart ? s.parts.filter(p => p.max && p.score / p.max * 100 < s.E.minPart) : [];
    const pass = s.score / Math.max(1, s.max) * 100 >= need - 1e-9 && !weak.length;
    if (!pass) { useTry(c.id); failed = true; }
    if (pass) { st.cert[s.lv] = Math.max(st.cert[s.lv] || 0, pct); st.open = Math.max(st.open, LV.indexOf(s.lv)); xp = exam ? 30 : 20; }
    else xp = 5;
    title = pass ? (exam ? "Examen " + s.lv + " aprobado" : "Nivel " + s.lv + " superado") : exam ? "Aún no lo has aprobado" : "Aún no: " + pct + " %";
    const li = LV.indexOf(s.lv);
    extra = (exam ? '<div class="big" style="font-size:64px">' + fmt(c, s.score / Math.max(1, s.max), s.lv) + '</div><p>' + s.score + " de " + s.max + " puntos · aprobado a partir de " + passTxt(c, s.lv) + (s.E.minPart ? " y un " + s.E.minPart + " % en cada parte" : "") + " · tiempo: " + mmss(Math.min(Date.now() - s.t0, s.E.time * 60000)) + " de " + s.E.time + ":00</p>" + (s.timeout ? "<p><b>Se acabó el tiempo.</b> Las preguntas sin responder cuentan como fallo.</p>" : "") +
        '<div class="bars">' + s.parts.map(p => "<div><small>" + esc(p.name.split("·")[0].trim()) + "</small><span><i style='width:" + Math.round(p.score / Math.max(1, p.max) * 100) + "%'></i></span>" + p.score + "/" + p.max + "</div>").join("") + "</div>" : "") +
      (pass
        ? (li >= 1 ? '<div class="card" style="text-align:start;width:100%"><h3>' + (pct >= 80 ? "Muy buen resultado. Podrías intentar" : "Podrías intentar") + '</h3><p style="color:var(--ink);font-weight:800">' + esc(c.exams[s.lv]) + "</p><p>Estimación orientativa: tienes base para preparar este examen. Antes de inscribirte, haz un examen modelo completo en la web oficial (con Writing y Speaking) y practica la expresión oral y escrita, por ejemplo en una academia.</p></div>"
          : "<p>Has dominado lo básico. Siguiente objetivo: " + esc(c.exams.A2 || "") + "</p>")
        : "<p>Necesitas un " + need + " %" + (weak.length ? " y no bajar del " + s.E.minPart + " % en ninguna parte (" + esc(weak.map(p => p.name.split("·")[0].trim()).join(", ")) + ")" : "") + ". Tus fallos han pasado al Repaso. " + (triesLeft(c.id) ? "Te " + (triesLeft(c.id) === 1 ? "queda 1 intento" : "quedan " + triesLeft(c.id) + " intentos") + " hoy." : "Has gastado tus intentos de hoy.") + "</p>") +
      (exam ? "<p class='muted'>" + esc(s.E.model) + ". Las preguntas son originales de MioLingo; el formato sigue el publicado por el organismo oficial.</p>" : "");
  }
  addXP(xp);
  const qd = claimQuests(), nA = checkAch();
  save();
  const good = !failed;
  sess = null; view = "res";
  $("#app").innerHTML = '<main class="wrap center"><div style="width:150px" class="bob">' + fox(good ? "happy" : "sad") + "</div><h1 style='font-size:clamp(32px,7vw,46px)'>" + title + "</h1>" + extra +
    (s.mode !== "exam" ? '<div class="kpis"><div class="kpi"><b>+' + xp + '</b><span>XP</span></div><div class="kpi"><b>' + Math.round(s.good / Math.max(1, s.good + s.errs) * 100) + '%</b><span>precisión</span></div><div class="kpi"><b>' + s.maxCombo + "</b><span>mejor serie</span></div></div>" : "<p><b>+" + xp + " XP</b></p>") +
    (qd.length ? "<p><b>Retos cumplidos:</b> " + esc(qd.join(" · ")) + " (+10 XP cada uno)</p>" : "") +
    (nA.length ? "<p><b>Nuevo logro:</b> " + esc(nA.join(" · ")) + "</p>" : "") +
    (quietEnd(s) || s.mode === "exam" || s.mode === "mini" || failed ? reviewList(s.log) : "") +
    '<button class="btn wide" id="ok">Continuar</button></main>';
  $("#ok").onclick = () => { view = "home"; tab = "learn"; render(); scrollTo(0, 0); };
  scrollTo(0, 0);
}


/* ───────── arranque ───────── */
function start() {
  buildIntro();
  buildScript(); /* después de buildIntro: así no cambian los índices de unidades ya guardados en el Repaso */
  buildTopics();
  buildHelp();
  buildExtra();
  if (S.cur && !CO[S.cur]) S.cur = S.langs[0] || null;
  view = S.langs.length ? "home" : "pick";
  try { history.scrollRestoration = "manual"; } catch (e) {}
  render();
  scrollTo(0, 0);

}
document.addEventListener("keydown", e => { if (e.key === "Enter" && view === "les" && !e.target.matches("textarea,button")) { const n = $("#next") || $("#chk"); if (n && !n.disabled) n.click(); } });
if ("serviceWorker" in navigator && location.protocol === "https:" && !location.hostname.endsWith("claude.ai") && !location.hostname.includes("claudeusercontent")) {
  try { navigator.serviceWorker.register("sw.js").catch(() => {}); } catch (e) {}
}
try { window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(); } catch (e) { start(); }
}

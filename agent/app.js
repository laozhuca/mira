import { Avatar } from './avatar.js?v=95';

const $ = (id) => document.getElementById(id);
const log = $('log'), statusEl = $('status'), micBtn = $('mic'), interimEl = $('interim');
// ---------------------------------------------------------------- session
// Each visitor's chat with Mira is kept in their own browser, so she remembers
// them next time: the recent turns, plus short notes about them that the server
// condenses from older turns (/remember) and gets back with every reply.
// Nothing is stored on the server. "Forget me" clears it.
const SESSION_KEY = 'mira-agent-session', KEEP_TURNS = 200, WINDOW = 12;
const session = (() => {
  try {
    const s = JSON.parse(localStorage.getItem(SESSION_KEY));
    if (s && Array.isArray(s.history)) return { history: s.history, memory: String(s.memory || ''), remembered: s.remembered | 0 };
  } catch { /* none yet, or unreadable */ }
  return { history: [], memory: '', remembered: 0 };
})();
const history = session.history;
let trimmed = 0; // turns dropped from the front so far this visit
let account = null; // the signed-in Google user (Firebase), or null
function saveSession() {
  if (account) return; // signed in: the server keeps the chat
  const extra = history.length - KEEP_TURNS;
  if (extra > 0) { history.splice(0, extra); trimmed += extra; session.remembered = Math.max(0, session.remembered - extra); }
  try { localStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch { /* storage full or blocked */ }
}

let state = 'idle';

const avatar = new Avatar($('avatar'));
window.mira = { avatar };
// A turning circle for whatever takes more than a moment: on the page, and in front of the visitor in VR.
// Returns the function that ends it; a newer wait of the same kind takes its place.
const waits = new Map();
function showWaits() {
  const now = [...waits.values()].filter((w) => w.shown), page = now.filter((w) => !w.vrOnly).at(-1);
  $('busy').hidden = !page;
  if (page) $('busytext').textContent = page.label;
  if (avatar.rig) avatar.rig.view.busy = now.at(-1)?.label || '';
}
function waiting(kind, label, vrOnly = false) {
  const wait = { label, vrOnly, shown: false };
  clearTimeout(waits.get(kind)?.timer);
  waits.delete(kind); waits.set(kind, wait);
  wait.timer = setTimeout(() => { wait.shown = true; showWaits(); }, 250);
  return () => { clearTimeout(wait.timer); if (waits.get(kind) === wait) { waits.delete(kind); showWaits(); } };
}
// Wardrobe is local to this browser. Let speech and animation run during loading.
const outfits = {sage:'Sage Étoile',riviera:'Riviera Stripes',amber:'Honey Linen',vamp:'Vamp Noir',cocoa:'Cocoa Crochet',gingham:'Cherry Gingham',ivory:'Ivory Tide',lounge:'Cloud Lounge'};
const wardrobeKey = 'mira-agent-outfit', choices = new Map();
let wearing = 'sage', selection = 0;
async function dress(key) {
  const request = ++selection;
  $('look-state').textContent = 'Fitting ' + outfits[key] + '…';
  const done = waiting('look', 'Fitting ' + outfits[key] + '…', !$('looks').hidden);
  for (const [id, b] of choices) b.setAttribute('aria-busy', String(id === key));
  try {
    if (!await avatar.rig.wear(key) || selection !== request) return;
    wearing = key;
    for (const [id, b] of choices) b.setAttribute('aria-pressed', String(id === key));
    $('look-state').textContent = '';
    $('wardrobe').title = 'Wardrobe · ' + outfits[key];
    try { localStorage.setItem(wardrobeKey, key); } catch {}
  } catch (e) {
    if (selection === request) $('look-state').textContent = 'Couldn’t load this look. Tap to retry.';
    console.error(e);
  } finally {
    done();
    if (selection === request) for (const b of choices.values()) b.removeAttribute('aria-busy');
  }
}
for (const [key,label] of Object.entries(outfits)) {
  const b=document.createElement('button'), img=document.createElement('img');
  b.type='button';b.dataset.outfit=key;b.setAttribute('aria-pressed',String(key===wearing));
  img.alt='';img.src='wardrobe/'+key+'.webp';b.append(img,document.createTextNode(label));
  b.onclick=()=>dress(key);choices.set(key,b);$('look-list').append(b);
}
// Yoga and dancing: she does it in whatever she is wearing. Again to stop.
async function perform(clip) {
  const id = clip.toLowerCase(), b = $(id), name = { Dance: 'Dance 1', Sway: 'Dance 2', Groove: 'Dance 3', Cheer: 'Dance 4' }[clip] || clip;
  if (b.getAttribute('aria-pressed') === 'true') { showMoves(false); avatar.stopShow(); return; }
  if (b.disabled || !avatar.arrived) return;
  const done = waiting(id, clip === 'Yoga' ? 'Getting ready for yoga…' : 'Getting ready to dance…');
  b.disabled = true;
  try {
    if (!$('looks').hidden) showLooks(false);
    showMoves(false);
    await avatar.rig.learn[clip]();
    done(); b.disabled = false;
    b.setAttribute('aria-pressed', 'true'); b.title = clip === 'Yoga' ? 'Stop yoga' : 'Stop dancing';
    await avatar.perform(clip);
  } catch (e) { console.error(e); addMsg('error', 'Mira couldn’t get ready for that. Please try again.'); }
  finally { done(); b.disabled = false; b.setAttribute('aria-pressed', 'false'); b.title = name; }
}
const yoga = () => perform('Yoga'), dance = () => perform('Dance'), sway = () => perform('Sway'), groove = () => perform('Groove'), cheer = () => perform('Cheer');
$('yoga').onclick = yoga; $('dance').onclick = dance; $('sway').onclick = sway; $('groove').onclick = groove; $('cheer').onclick = cheer;
// The four dances open out of one button.
function showMoves(open) {
  if (open === !$('moves').hidden) return;
  if (!open && $('moves').contains(document.activeElement)) $('dances').focus({ preventScroll: true });
  $('moves').hidden = !open;
  $('dances').setAttribute('aria-expanded', String(open));
}
$('dances').onclick = () => showMoves($('moves').hidden);
function showLooks(open) {
  $('looks').hidden=!open;
  $('wardrobe').setAttribute('aria-expanded',String(open));
  avatar.tryOn=open;
  if (open) {
    avatar.takeCamera();avatar.home=true;
    choices.get(wearing).focus({preventScroll:true});
  } else $('wardrobe').focus({preventScroll:true});
}
$('wardrobe').onclick=()=>showLooks($('looks').hidden);
$('close-looks').onclick=()=>showLooks(false);
document.addEventListener('pointerdown', e=>{
  if (!$('looks').hidden && !e.target.closest('#looks,#wardrobe,#avatar')) showLooks(false);
  if (!e.target.closest('#moves,#dances')) showMoves(false);
});
document.addEventListener('keydown',e=>{
  if (e.key==='Escape' && !$('looks').hidden) showLooks(false);
  if (e.key==='Escape') showMoves(false);
});
// ---------------------------------------------------------------- loading bar
// Her model is the download; her voice comes from her server.
const loadState = { avatar: 0, avatarDone: false, voiceDone: false };
function showLoad() {
  if (!$('loader')) return;
  const pct = Math.round(loadState.avatar * 100);
  $('loadbar').style.width = `${pct}%`;
  $('loader').setAttribute('aria-valuenow', pct);
  $('loadtext').textContent = loadState.avatarDone ? 'Connecting to Mira…' : `Loading Mira… ${pct}%`;
  if (loadState.avatarDone && loadState.voiceDone) {
    $('loadbar').style.width = '100%';
    $('loader').classList.add('done');
    showWelcome();
    if (!avatar.entered && !welcome.open && !signingIn) avatar.enter();
    setTimeout(() => $('loader')?.remove(), 700);
  }
}
// Lighting, as in Mira's studio: studio, warm or night, kept in this browser.
const LIGHTS = ['studio', 'warm', 'night'];
let light = Math.max(0, LIGHTS.indexOf(localStorage.getItem('mira-agent-light')));
function setLight(n) {
  light = n;
  document.documentElement.dataset.light = n;
  if (avatar.rig) avatar.rig.view.light = n;
  const name = LIGHTS[n];
  $('light').title = `Lighting: ${name}`;
  $('light').setAttribute('aria-label', `Change lighting (${name})`);
  localStorage.setItem('mira-agent-light', name);
}
$('light').onclick = () => setLight((light + 1) % LIGHTS.length);
setLight(light);

// The 3D place Mira is in: her room, kitchen, bedroom, gym or backyard (kept in this browser),
// lit for the morning, day, twilight or night version for the time in Los Angeles right now.
const SCENES = ['room', 'kitchen', 'bedroom', 'gym', 'backyard'];
// Rough LA sunrise and sunset by month, in local clock hours (daylight saving included).
const SUNRISE = [6.95, 6.75, 7.1, 6.5, 6.0, 5.7, 5.85, 6.25, 6.65, 7.0, 6.45, 6.85];
const SUNSET = [17.15, 17.65, 19.05, 19.5, 19.9, 20.1, 20.1, 19.7, 19.1, 18.45, 16.95, 16.75];
function laTime() {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', month: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
    .formatToParts(new Date());
  const get = (t) => Number(parts.find((p) => p.type === t).value);
  const month = get('month') - 1, hour = get('hour') + get('minute') / 60;
  const rise = SUNRISE[month], set = SUNSET[month];
  if (hour >= rise - 0.5 && hour < rise + 2.5) return 'morning';
  if (hour >= rise + 2.5 && hour < set - 0.5) return 'day';
  if (hour >= set - 0.5 && hour < set + 1) return 'twilight';
  return 'night';
}
let shownRoom = '';
const hidePicture = () => { $('bg').hidden = true; $('bg').removeAttribute('src'); }; // its memory goes too
let scene = Math.max(0, SCENES.indexOf(localStorage.getItem('mira-agent-scene')));
function showBackground() {
  const name = SCENES[scene], when = laTime(), src = `bg/${name}-${when}.jpg`;
  const bg = $('bg');
  const picture = () => { if (!bg.src.endsWith(src)) bg.src = src; bg.hidden = false; };
  // The flat picture only shows if a 3D room can't load.
  if (avatar.rig && shownRoom !== src) {
    shownRoom = src;
    const done = waiting('room', { room: 'Loading her living room…' }[name] || `Loading the ${name}…`);
    avatar.setRoom(name, when).then(hidePicture, (e) => { console.error(e); shownRoom = ''; if (!bg.hidden) picture(); }).finally(done);
  }
  $('scene').title = `Background: ${name} (${when} in LA)`;
  $('scene').setAttribute('aria-label', `Change background (${name}, ${when})`);
}
function setScene(n) {
  scene = n;
  localStorage.setItem('mira-agent-scene', SCENES[n]);
  showBackground();
}
$('scene').onclick = () => setScene((scene + 1) % SCENES.length);
setScene(scene);
setInterval(showBackground, 60000);

// VR on Meta Quest (WebXR): the visitor stands in Mira's room, at her height even when seated.
// Either stick walks, and the right one turns when pushed sideways; hold a grip to point at the floor
// and let go to step there. A trigger talks. With bare hands the right pinch talks and the left one
// points where to go. A or B (X or Y) shows and hides the menu above that hand; with bare hands it
// shows while the hand tilts up. Point at a button and pull the trigger or pinch, or touch it with the
// other hand's fingertip.
const vrMenu = [
  { label: 'Room', icon: '🏠', items: SCENES.map((name, n) => ({ label: { room: 'Living room' }[name] || name[0].toUpperCase() + name.slice(1), image: `bg/small/${name}.jpg`, pick: () => setScene(n), on: () => scene === n })) },
  { label: 'Clothes', icon: '👗', items: Object.entries(outfits).map(([key, label]) => ({ label, image: `wardrobe/${key}.webp`, pick: () => dress(key), on: () => wearing === key })) },
  { label: 'Yoga', icon: '🧘', pick: yoga, on: () => avatar.inYoga },
  { label: 'Dances', icon: '💃', on: () => avatar.inShow && !avatar.inYoga, items: [
    { label: 'Dance 1', icon: '💃', pick: dance, on: () => avatar.inDance },
    { label: 'Dance 2', icon: '🎶', pick: sway, on: () => avatar.inSway },
    { label: 'Dance 3', icon: '🎵', pick: groove, on: () => avatar.inGroove },
    { label: 'Dance 4', icon: '🎉', pick: cheer, on: () => avatar.inCheer },
  ] },
];
async function showVR() {
  if (!avatar.canVR()) return;
  try { if (await navigator.xr.isSessionSupported('immersive-vr')) $('vr').hidden = false; } catch { /* no VR here */ }
}
$('vr').onclick = async () => {
  if (avatar.inVR()) { avatar.exitVR(); return; }
  try {
    $('vr').setAttribute('aria-busy', 'true');
    const session = await avatar.enterVR(() => { $('vr').textContent = 'VR'; }, vrMenu);
    $('vr').textContent = 'Exit';
    warnVR(offline ? NO_AI : null);
    session.addEventListener('select', (e) => { if (!avatar.tookVR(e.inputSource)) micBtn.click(); });
  } catch (e) { addMsg('error', `Couldn't start VR: ${e.message || e}`); }
  finally { $('vr').removeAttribute('aria-busy'); }
};

avatar.load((f) => { loadState.avatar = f; showLoad(); })
  .then(async () => {
    setLight(light);
    $('wardrobe').disabled=false;
    const savedLook = localStorage.getItem(wardrobeKey);
    if (choices.has(savedLook) && savedLook!=='sage') dress(savedLook);
    const name = SCENES[scene], when = laTime();
    await avatar.setRoom(name, when).then(() => { shownRoom = `bg/${name}-${when}.jpg`; hidePicture(); }, (e) => { console.error(e); shownRoom = ''; });
    loadState.avatar = 1; loadState.avatarDone = true; showLoad(); showVR();
    // Her other rooms and outfits go to this browser's disk once she has arrived; only the ones in use are in memory.
    if (!navigator.connection?.saveData) setTimeout(() => avatar.rig.keep(when), 12000); })
  .catch((e) => {
    console.error(e);
    $('loadtext').textContent = "Mira's avatar couldn't load. Please reload the page.";
  });

let doneThinking = () => {};
function setState(s) {
  state = s;
  doneThinking();
  if (s === 'thinking') doneThinking = waiting('reply', 'Mira is thinking…', true); // on the page the chat shows it
  statusEl.textContent = s;
  statusEl.className = `status ${s}`;
  micBtn.classList.toggle('on', s === 'listening');
  avatar.setMood(s);
}

function addMsg(role, text = '') {
  const el = document.createElement('div');
  el.className = `msg ${role}`;
  el.textContent = text;
  log.append(el);
  log.scrollTop = log.scrollHeight;
  return el;
}
// Where she left off: the last messages from this visitor's earlier visits.
for (const t of history.slice(-30)) addMsg(t.role, t.content);
if (history.length) addMsg('note', 'Earlier chats — Mira remembers you.');
// The panel's button goes round three sizes: the whole conversation, only the input (voice and text),
// and only the microphone. The choice is kept. An error is still shown in the small ones.
const PANELS = ['full', 'input', 'voice'], NEXT = ['Hide the history', 'Voice only', 'Show the whole conversation'];
let panel = 0;
function setPanel(n) {
  panel = PANELS[n] ? n : 0;
  document.body.dataset.panel = PANELS[panel];
  const b = $('fold');
  b.title = NEXT[panel]; b.setAttribute('aria-label', NEXT[panel]);
  if (!panel) log.scrollTop = log.scrollHeight;
}
$('fold').onclick = () => {
  setPanel((panel + 1) % PANELS.length);
  try { localStorage.setItem('mira-agent-panel', panel); } catch {}
};
try { setPanel(+localStorage.getItem('mira-agent-panel')); } catch { setPanel(0); }

$('forget').onclick = async () => {
  if (!confirm(account ? 'Delete the shared chat and memory for both Mira and Joi?' : 'Forget your chats? Mira won\'t remember you after this.')) return;
  if (account) {
    const server = await serverCheck;
    const r = server && await fetch(server + '/forget', { method: 'POST', body: JSON.stringify({ token: await account.getIdToken() }) }).catch(() => null);
    if (!r?.ok) { addMsg('error', "Couldn't reach the server to forget your chats. Try again in a moment."); return; }
  }
  localStorage.removeItem(SESSION_KEY);
  history.length = 0; session.memory = ''; session.remembered = 0; personal = null;
  log.replaceChildren();
};

// ---------------------------------------------------------------- voice out
// Mira speaks with Fish Audio through her reply server; phones and headsets can also use the
// voice built into the device. No voice or language model is ever loaded into the browser:
// they need up to 2 GB. If a sentence can't be voiced, it stays as text and she says so.

// iPhones only let a page play sound once the visitor has touched it, and only
// if the audio is started (or at least unlocked) inside that touch. So the
// audio context is created and woken by the first tap or key press, with a
// moment of silence played to unlock it. Asking for 'playback' while she
// speaks also lets her be heard when the phone's ring/silent switch is on
// silent; it goes back to 'auto' while the microphone listens.
let audioCtx = null;
function audioContext() {
  audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}
function audioSession(type) {
  try { if (navigator.audioSession) navigator.audioSession.type = type; } catch {}
}
function unlockAudio() {
  const ctx = audioContext();
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
  const src = ctx.createBufferSource();
  src.buffer = ctx.createBuffer(1, 1, 22050);
  src.connect(ctx.destination);
  src.start(0);
}
for (const type of ['pointerdown', 'touchend', 'keydown', 'click']) {
  addEventListener(type, unlockAudio, { capture: true, passive: true });
}

const APPLE = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const HEADSET = /OculusBrowser|Quest/.test(navigator.userAgent);
const PHONE_VOICE = (APPLE || HEADSET) && 'speechSynthesis' in window;
// Which voice Mira speaks with, chosen once her reply server has answered:
// 'fish'   Fish Audio through her reply server (POST /speak), with word timings;
// 'phone'  the device's own voice (phones, tablets and headsets, when Fish isn't available);
// 'text'   none: she answers in text.
let voiceMode = null;

// Fish Audio voices a visitor can choose for Mira (young female voices from
// Fish Audio's public library); the first is hers by default. The choice is
// kept in this browser.
const FISH_VOICES = [
  ['df5c6c19dca944918dcbd6f1368fd02f', 'Soft and playful: breathy, gentle'],
  ['98655a12fa944e26b274c535e5e03842', 'E-girl: cute and chatty'],
  ['1df12c4bb692423283fde2bdc7f84093', 'Cute anime girl: young and conversational'],
  ['133a046721784ebca050f078296087dd', 'Anime girl: soft, warm and playful'],
  ['d8f3b4c1199f4568a767ec54112d2b17', 'Anime girl: classic'],
  ['f88f4a28bb1d4cd7b34bc191b2202eb5', 'Lively anime girl: bright and expressive'],
  ['9b4e0135d3ca479bb4f7c919c947d073', 'Soft e-girl: soft and warm'],
  ['381b75513ffd4616a96f8a7fca6e3d5f', 'Soft girl: very soft and breathy'],
  ['3b3698528082474791f9dd22f024fd3c', 'Relaxed girl: casual and friendly'],
  ['2a9605eeafe84974b5b20628d42c0060', 'Calm young woman: smooth and thoughtful'],
  ['57d4a7fa3d944ca5b2407f916ce5f4d5', 'Warm young woman: gentle and sincere'],
  ['b545c585f631496c914815291da4e893', 'Friendly woman: bright and clear'],
];
let fishVoice = localStorage.getItem('mira-agent-voice') || FISH_VOICES[0][0];
if (!FISH_VOICES.some(([id]) => id === fishVoice)) fishVoice = FISH_VOICES[0][0];

// The device's voice: a natural-sounding female English voice when there is one.
let nativeVoice = null;
function pickVoice() {
  const all = speechSynthesis.getVoices().filter((v) => /^en[-_]/i.test(v.lang));
  const names = ['Ava', 'Samantha', 'Allison', 'Susan', 'Zoe', 'Nicky', 'Serena', 'Karen', 'Moira', 'Tessa', 'Kate'];
  const score = (v) => {
    const i = names.findIndex((n) => v.name.includes(n));
    return (i < 0 ? 0 : 100 - i) + (/premium/i.test(v.name) ? 40 : /enhanced/i.test(v.name) ? 20 : 0) + (/en[-_]US/i.test(v.lang) ? 5 : 0);
  };
  nativeVoice = all.sort((a, b) => score(b) - score(a))[0] || null;
}
if (PHONE_VOICE) { pickVoice(); speechSynthesis.addEventListener?.('voiceschanged', pickVoice); }
// iOS speaks only after a touch has started speech once: say nothing on the first touch.
let nativeUnlocked = false;
function unlockNative() {
  if (!PHONE_VOICE || nativeUnlocked) return;
  nativeUnlocked = true;
  const u = new SpeechSynthesisUtterance(' ');
  u.volume = 0;
  speechSynthesis.speak(u);
}
for (const type of ['pointerdown', 'touchend', 'keydown', 'click']) {
  addEventListener(type, unlockNative, { capture: true, passive: true });
}

// Lip sync from text, for the device voice (which gives no sound to measure):
// each letter becomes a mouth shape, spread over the word as it is spoken.
const LETTER = { a: 'aa', e: 'e', i: 'i', y: 'i', o: 'o', u: 'u', w: 'u', m: 'mbp', b: 'mbp', p: 'mbp', f: 'fv', v: 'fv',
  t: 'tdn', d: 'tdn', n: 'tdn', l: 'tdn', s: 's', z: 's', c: 's', x: 's', j: 'sh', k: 'k', g: 'k', q: 'k', h: 'k', r: 'er' };
const PAIRS = { th: 'th', sh: 'sh', ch: 'sh', ee: 'i', oo: 'u', ou: 'o', ow: 'o', ai: 'e', ay: 'e', ea: 'i', ph: 'fv', ng: 'k' };
function wordShapes(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, ''), out = [];
  for (let i = 0; i < w.length; i++) {
    const pair = PAIRS[w.slice(i, i + 2)];
    if (pair) { out.push(pair); i++; } else if (LETTER[w[i]]) out.push(LETTER[w[i]]);
  }
  // A silent final e.
  if (w.length > 2 && w.endsWith('e') && out.at(-1) === 'e') out.pop();
  return out;
}
// Fish Audio's word timings: [[word, start, end], ...] in seconds.
function wordKeys(words) {
  const keys = [{ t: 0, shape: 'rest', w: 1 }];
  words.forEach(([word, start, end], n) => {
    const shapes = wordShapes(word);
    if (!shapes.length || !(end > start)) return;
    const step = (end - start) / shapes.length;
    shapes.forEach((shape, i) => keys.push({ t: start + step * (i + 0.5), shape, w: shape === 'tdn' || shape === 'k' ? 0.7 : 1 }));
    const next = words[n + 1];
    if (!next || next[1] - end > 0.15) keys.push({ t: end + 0.06, shape: 'rest', w: 1 });
  });
  return keys.sort((a, b) => a.t - b.t);
}
const SECS_PER_SHAPE = 0.072;  // at the voice's normal rate
function textKeys(words, from, t0) {
  const keys = [{ t: t0, shape: 'rest', w: 1 }];
  let t = t0 + 0.03;
  for (const word of words.slice(from)) {
    for (const shape of wordShapes(word)) { keys.push({ t, shape, w: shape === 'tdn' || shape === 'k' ? 0.7 : 1 }); t += SECS_PER_SHAPE; }
    if (/[,.;:!?]$/.test(word)) { keys.push({ t: t + 0.05, shape: 'rest', w: 1 }); t += 0.25; } else t += 0.03;
  }
  keys.push({ t: t + 0.1, shape: 'rest', w: 1 });
  return keys;
}

// Split text into pieces of at most max characters, at commas or other pauses
// when possible, else between words.
function splitForVoice(text, max) {
  const out = [];
  let rest = text.trim();
  while (rest.length > max) {
    const head = rest.slice(0, max + 1);
    let cut = Math.max(head.lastIndexOf(', '), head.lastIndexOf('; '), head.lastIndexOf(': '), head.lastIndexOf(' - '));
    if (cut < max * 0.4) cut = head.lastIndexOf(' ');
    if (cut <= 0) cut = max;
    out.push(rest.slice(0, cut + 1).trim());
    rest = rest.slice(cut + 1).trim();
  }
  if (rest) out.push(rest);
  return out;
}

class Speaker {
  constructor() {
    this.queue = [];
    this.busy = false;
    this.useServerTTS = false;
    this.ctx = null;
    this.onIdle = () => {};
    this.gen = 0;
    // After the page's other code has run (serverCheck is defined below).
    setTimeout(() => this.chooseVoice(), 0);
  }

  async chooseVoice() {
    const server = await serverCheck;
    if (server && serverSpeech.has(server)) { voiceMode = 'fish'; this.server = server; }
    else if (PHONE_VOICE) voiceMode = 'phone';
    else voiceMode = 'text';
    if (server && voiceMode === 'text') this.showVoiceStatus("Can't connect to Mira's voice, so she'll answer in text.");
    loadState.voiceDone = true; showLoad();
    if (voiceMode === 'fish') showVoicePicker();
  }

  // Fish Audio, from her reply server: the sentence's audio and the time of
  // each word. Her lips follow the words, with the shapes inside each word
  // spread over its length.
  async fishAudio(text) {
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 110000);
    try {
      const user = account;
      const r = await fetch(this.server + '/speak', { method: 'POST', body: JSON.stringify({
        text, voice: fishVoice, client: 'mira',
        token: user ? await user.getIdToken() : undefined
      }), signal: stop.signal });
      const data = await r.json();
      if (!r.ok || !data.audio) throw new Error(data.error || `voice ${r.status}`);
      if (user && user === account && data.model) {
        const pro = data.model === 's3-pro';
        $('voiceLabel').textContent = pro ? 'Voice · Pro' : 'Voice';
        $('voiceLabel').title = pro ? 'Fish Audio S3 Pro · low latency' : 'Free voice active. Sign in again for faster speech.';
      }
      const bytes = Uint8Array.from(atob(data.audio), (c) => c.charCodeAt(0));
      this.ctx ||= audioContext();
      const buf = await this.ctx.decodeAudioData(bytes.buffer);
      buf.lipKeys = wordKeys(data.words || []);
      return buf;
    } finally {
      clearTimeout(timer);
    }
  }

  showVoiceStatus(text) {
    if (!text) return;
    const el = document.createElement('div');
    el.className = 'msg error';
    el.textContent = text;
    log.append(el);
  }

  async elevenLabsAudio(text) {
    const r = await fetch('api/tts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) });
    if (!r.ok) throw new Error(`tts ${r.status}`);
    this.ctx ||= audioContext();
    return this.ctx.decodeAudioData(await r.arrayBuffer());
  }

  // Audio is made a few sentences ahead (prepare), so the next one is ready
  // while the current one plays.
  // moves: gestures to make as the sentence starts (see avatar.gesture).
  say(text, moves = []) {
    // Long sentences go in shorter pieces (see splitForVoice), each played as
    // soon as it is ready.
    splitForVoice(text, APPLE ? 70 : 180).forEach((part, i) => this.sayPart(part, i ? null : moves));
  }

  // A cue after the last words: played once she has said them.
  cue(moves) {
    if (!this.busy) moves.forEach((m) => avatar.gesture(m));
    else this.queue.push({ text: '', audio: null, moves });
  }

  sayPart(text, moves) {
    this.queue.push({ text, audio: null, moves, native: voiceMode === 'phone', start: () => this.makeAudio(text) });
    if (!this.busy) this.next(); else this.prepare();
  }

  // Audio for the next few sentences only: asking for a whole story at once
  // would run into the voice service's limits, and sentences would go silent.
  prepare() {
    for (const item of this.queue.slice(0, 3)) { item.audio ||= item.start?.(); item.start = null; }
  }

  makeAudio(text) {
    let audio = null;
    if (this.useServerTTS) audio = this.elevenLabsAudio(text);
    else if (voiceMode === 'fish') {
      // If Fish fails for a sentence, fall back to the device's voice, where there is one.
      const gen = this.gen, asked = performance.now();
      audio = this.fishAudio(text).catch(async (e) => {
        // A quick refusal is usually a momentary limit: ask once more.
        if (performance.now() - asked > 15000) throw e;
        await new Promise((r) => setTimeout(r, 2500));
        if (gen !== this.gen) throw e;
        return this.fishAudio(text);
      }).catch((e) => {
        console.warn('Fish Audio failed for this sentence:', e);
        if (PHONE_VOICE) return 'native';
        throw e;
      });
    }
    audio?.catch(() => {}); // handled when played
    return audio;
  }

  stop() {
    this.gen++;
    this.queue = [];
    try { this.source?.stop(); } catch {}
    if (PHONE_VOICE) { speechSynthesis.cancel(); avatar.speak(null); }
    this.busy = false;
    avatar.setLevel(0);
  }

  async next() {
    const item = this.queue.shift();
    if (!item) { this.busy = false; avatar.setLevel(0); this.onIdle(); return; }
    this.busy = true;
    if (item.start) { item.audio = item.start(); item.start = null; }
    this.prepare();
    setState('speaking');
    const gen = this.gen;
    if (item.audio && voiceMode === 'fish') {
      statusEl.textContent = 'Preparing voice…';
      statusEl.className = 'status thinking';
      doneThinking = waiting('reply', 'Mira is about to speak…', true);
      avatar.setMood('idle');
    }
    let moved = false;
    // moves is null for the later pieces of a long sentence, which keep its expression.
    const move = async () => {
      if (moved || gen !== this.gen) return;
      moved = true;
      if (item.moves && !item.moves.length) avatar.relax();
      item.moves?.forEach((m) => avatar.gesture(m));
      // She laughs first, then talks.
      if (item.moves?.includes('laugh')) await new Promise((r) => setTimeout(r, 1100));
    };
    try {
      if (item.native) {
        await move();
        if (gen === this.gen) await this.speakNative(item.text);
      } else if (item.audio) {
        const buf = await item.audio;
        if (gen === this.gen) setState('speaking');
        await move();
        if (gen === this.gen) await (buf === 'native' ? this.speakNative(item.text) : this.playBuffer(buf));
      }
      await move();
    } catch (e) {
      await move();
      if (gen !== this.gen) return;
      console.warn('this sentence could not be voiced; it stays as text', e);
      // Say so once, with the reason, rather than going quiet.
      if (!this.toldVoiceError) {
        this.toldVoiceError = true;
        this.showVoiceStatus(`Mira couldn't speak that sentence (${e?.message || e}), so it stays as text.`);
      }
    }
    if (gen === this.gen) this.next();
  }

  // The device's own voice. Her lips follow the text; each word the voice
  // reaches re-times the rest, so they stay together.
  speakNative(text) {
    return new Promise((resolve) => {
      const u = new SpeechSynthesisUtterance(text);
      if (nativeVoice) { u.voice = nativeVoice; u.lang = nativeVoice.lang; } else u.lang = 'en-US';
      u.rate = 1; u.pitch = 1.08;
      const words = text.split(/\s+/).filter(Boolean);
      // Character offset of each word, to match the voice's word events.
      const starts = [];
      let at = 0;
      for (const w of words) { at = text.indexOf(w, at); starts.push(at); at += w.length; }
      const now = () => performance.now() / 1000;
      let keys = [];
      const clock = () => now();
      const retime = (from) => { keys = textKeys(words, from, now()); avatar.speak(keys, clock); };
      let done = false;
      const finish = () => { if (done) return; done = true; clearTimeout(guard); avatar.speak(null); resolve(); };
      u.onstart = () => retime(0);
      u.onboundary = (e) => {
        if (e.name && e.name !== 'word') return;
        let i = starts.findIndex((s) => s >= e.charIndex);
        if (i < 0) i = words.length - 1;
        if (i > 0) retime(i);
      };
      u.onend = finish;
      u.onerror = finish;
      // If the voice never reports the end, don't wait forever.
      const guard = setTimeout(finish, 4000 + text.length * 120);
      audioSession('playback');
      speechSynthesis.speak(u);
    });
  }

  // Real audio: drive the mouth from the measured loudness.
  async playBuffer(audio) {
    this.ctx ||= audioContext();
    audioSession('playback');
    // iOS can also suspend or interrupt it (after the microphone was used, a
    // call, the app going to the background): wake it, but don't wait forever.
    if (this.ctx.state !== 'running') {
      await Promise.race([this.ctx.resume().catch(() => {}), new Promise((r) => setTimeout(r, 800))]);
    }
    const src = this.ctx.createBufferSource();
    const an = this.ctx.createAnalyser();
    an.fftSize = 512;
    src.buffer = audio;
    src.connect(an); an.connect(this.ctx.destination);
    this.source = src;
    const data = new Uint8Array(an.fftSize);
    let raf;
    const meter = () => {
      an.getByteTimeDomainData(data);
      let sum = 0;
      for (const v of data) { const x = (v - 128) / 128; sum += x * x; }
      avatar.setLevel(Math.sqrt(sum / data.length) * 4.5);
      raf = requestAnimationFrame(meter);
    };
    meter();
    const t0 = this.ctx.currentTime;
    // Lips follow the sounds as heard: the context's clock minus the time audio
    // takes to reach the speakers, a little early so the shapes (which ease in
    // over ~30 ms) land with the sound.
    if (audio.lipKeys) avatar.speak(audio.lipKeys, () => this.ctx.currentTime - (this.ctx.outputLatency || 0) - t0 + 0.035);
    await new Promise((res) => { src.onended = res; src.start(t0); });
    cancelAnimationFrame(raf);
    if (this.source === src) this.source = null; // the sound can go
    src.disconnect(); an.disconnect();
    avatar.speak(null);
    avatar.setLevel(0);
  }
}
const speaker = new Speaker();

// The voice menu, shown when Mira speaks with Fish Audio.
function showVoicePicker() {
  const pick = $('voice');
  if (pick.options.length) return; // connected again
  for (const [id, name] of FISH_VOICES) pick.add(new Option(name, id, false, id === fishVoice));
  $('voicerow').hidden = false;
  const sample = () => { speaker.stop(); speaker.say("Hi, I'm Mira! This is how I sound. Do you like it?", ['smile']); };
  pick.onchange = () => { fishVoice = pick.value; localStorage.setItem('mira-agent-voice', fishVoice); sample(); };
  $('hearvoice').onclick = sample;
}
window.mira.speaker = speaker;

// ---------------------------------------------------------------- voice in
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null;
if (SR) {
  rec = new SR();
  rec.lang = navigator.language || 'en-US';
  rec.interimResults = true;
  rec.continuous = false;
  let finalText = '';
  rec.onstart = () => { finalText = ''; setState('listening'); };
  rec.onresult = (ev) => {
    let interim = '';
    for (let i = ev.resultIndex; i < ev.results.length; i++) {
      const r = ev.results[i];
      if (r.isFinal) finalText += r[0].transcript; else interim += r[0].transcript;
    }
    interimEl.textContent = interim || finalText;
  };
  rec.onerror = (ev) => {
    if (ev.error === 'not-allowed') addMsg('error', 'Microphone permission denied.');
    else if (ev.error !== 'no-speech' && ev.error !== 'aborted') addMsg('error', `Speech recognition: ${ev.error}`);
  };
  rec.onend = () => {
    interimEl.textContent = '';
    if (finalText.trim()) send(finalText.trim());
    else if (state === 'listening') setState('idle');
  };
} else {
  micBtn.disabled = true;
  micBtn.title = 'Speech recognition is not supported in this browser — try Chrome or Edge.';
}

function listen() {
  if (!rec) return;
  skipGreeting();
  speaker.stop();
  audioSession('auto');
  try { rec.start(); } catch { /* already started */ }
}

micBtn.onclick = () => (state === 'listening' ? rec?.stop() : listen());
addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]')) return;
  if (e.code === 'Space' && !e.target.closest('#text,#looks,#wardrobe,#moves,#dances')) { e.preventDefault(); micBtn.click(); }
});
speaker.onIdle = () => {
  if (state !== 'speaking') return;
  setState('idle');
  // After her hello the microphone waits for the visitor's first tap.
  if (greeting) endGreeting();
  else if ($('handsfree').checked) listen();
};

// ---------------------------------------------------------------- hello
// Mira greets each visitor as the opening shot comes round to her face. It is
// only spoken: never added to the chat, its history or her memory.
// Someone signed in is greeted by name, and someone who has talked with her before
// is asked about something they told her: her reply server writes that line, and the
// set ones below are used when it can't in time.
let greeting = null; // the lines being said, or waiting for the first tap
let personal = null, helloAsked = Promise.resolve(); // the lines written for this visitor, and the wait for them
let knowVisitor; // called once it is known whether they are signed in
const visitorKnown = new Promise((done) => { knowVisitor = done; });
const within = (ms, promise) => Promise.race([promise, new Promise((r) => setTimeout(r, ms))]);
function firstName() {
  const name = (account?.displayName || '').trim().split(/\s+/)[0];
  return /^[\p{L}\p{M}'’-]{1,24}$/u.test(name) ? name : '';
}
function helloLines() {
  const name = firstName(), you = name && `, ${name}`;
  if (history.length) return [name ? `Hey ${name}, welcome back!` : 'Hey, welcome back!', "It's so good to see you again. What's on your mind today?"];
  const h = new Date().getHours();
  return [`Good ${h >= 4 && h < 12 ? 'morning' : h >= 12 && h < 18 ? 'afternoon' : 'evening'}${you}! I'm Mira.`, "I'm so happy you're here. What would you like to talk about?"];
}
// Asked without the sign-in token, so the server doesn't add it to their saved chat.
async function writeHello() {
  personal = null;
  if (chatted || !history.length) return;
  const who = account, name = firstName(), server = await serverCheck;
  if (!server) return;
  const ask = `[Not a message from them: ${name ? `${name} is` : 'they are'} back, and you speak first. In two short spoken sentences, 25 words at most, in the language they used above, welcome them back${name && ' by name'}, then ask how one cheerful thing THEY said in the messages above is going. Use only what is written there and never make up a memory: if nothing fits, just ask what is on their mind. Nothing sad or private.]`;
  try {
    const r = await fetch(server + '/reply', { method: 'POST', body: JSON.stringify({
      messages: [...history.slice(1 - WINDOW), { role: 'user', content: ask }],
      memory: who ? '' : session.memory,
      zone: Intl.DateTimeFormat().resolvedOptions().timeZone || '',
      offset: -new Date().getTimezoneOffset(),
    }) });
    const { answer } = await r.json();
    const lines = r.ok && answer ? answer.replace(/\bJoi\b/g, 'Mira').match(/[^.!?…。！？]+[.!?…。！？]*["'”’)]*(?:\s*\[[a-z ]+\])?/g) || [] : [];
    const said = lines.map((l) => l.trim()).filter((l) => /\p{L}/u.test(takeCues(l).text));
    if (who === account && said.length && said.length <= 4 && answer.length < 260) personal = said;
  } catch { /* the set lines will do */ }
}
function visitorChanged() { helloAsked = writeHello(); knowVisitor(); }
function endGreeting() {
  greeting = null;
}
// Her voice is made during the shot, so she speaks on cue.
avatar.onEnter = () => {
  if (chatted) return;
  const mine = greeting = [];
  mine.ready = within(4500, visitorKnown.then(() => helloAsked)).then(() => {
    if (greeting !== mine) return;
    for (const line of personal || helloLines()) {
      const { text, moves } = takeCues(line);
      if (!mine.length && !moves.length) moves.push('smile');
      mine.push({ text, audio: speaker.makeAudio(text), moves: moves.length ? moves : null, native: voiceMode === 'phone' });
    }
  });
};
avatar.onHello = async () => {
  if (!greeting) return;
  const lines = greeting;
  await lines.ready;
  if (greeting !== lines) return;
  if (state !== 'idle' || speaker.busy) { greeting = null; return; }
  const say = () => {
    if (greeting !== lines || state !== 'idle' || speaker.busy) return;
    speaker.queue.push(...lines);
    speaker.next();
  };
  // Browsers keep a page silent until it is touched: then she smiles, and says it at the first touch.
  const ctx = audioContext();
  if (ctx.state !== 'running') await Promise.race([ctx.resume().catch(() => {}), new Promise((r) => setTimeout(r, 400))]);
  if (ctx.state === 'running') { say(); return; }
  avatar.gesture('smile');
  const touched = () => {
    removeEventListener('pointerup', touched); removeEventListener('keydown', touched);
    setTimeout(say, 200); // after whatever was touched: a message or the microphone comes first
  };
  addEventListener('pointerup', touched); addEventListener('keydown', touched);
};

$('textform').onsubmit = (e) => {
  e.preventDefault();
  const t = $('text').value.trim();
  if (t) { $('text').value = ''; send(t); }
};

// ---------------------------------------------------------------- gestures
// Mira's replies may carry gesture cues, e.g. "Who knows? [shrug]" (see
// server/voice.txt). They are taken out of the text and played as the sentence
// they are in is spoken.
const CUES = [[/^shak/, 'shake'], [/^nod/, 'nod'], [/^tilt/, 'tilt'], [/^wink/, 'wink'], [/^shrug/, 'shrug'], [/^(eye|roll)/, 'eyeroll'],
  [/^smil/, 'smile'], [/^(grin|smirk|beam)/, 'grin'], [/^(laugh|giggl|chuckl)/, 'laugh'], [/^(surpris|gasp)/, 'surprise'], [/^pout/, 'pout'], [/^ooh/, 'ooh']];
// The cue may carry a description: *laughs softly*, [smiling warmly], (grins at you).
const CUE = new RegExp(String.raw`\s*[\[*(]\s*(?:[a-z]+ly\s+)?(nod(?:s|ding)?|shak(?:es?|ing)(?: (?:her |my )?head)?|tilt(?:s|ing)?(?: (?:her |my )?head)?|wink(?:s|ing)?|shrug(?:s|ging)?|eye ?roll|roll(?:s|ing)? (?:her |my )?eyes`
  + String.raw`|smil(?:es?|ing)|grin(?:s|ning)?|smirk(?:s|ing)?|beam(?:s|ing)|laugh(?:s|ing)?|giggl(?:es?|ing)|chuckl(?:es?|ing)|surprised?|gasps?|pout(?:s|ing)?|ooh)`
  + String.raw`(?:,?\s+(?:[a-z]+ly|a (?:little|bit)|(?:at|with|to) [a-z ]{1,24}))*\s*[\])*]`, 'gi');
function takeCues(text) {
  const moves = [];
  const clean = text.replace(CUE, (_, cue) => { moves.push(CUES.find(([re]) => re.test(cue.toLowerCase()))[1]); return ''; });
  return { text: clean.replace(/\s{2,}/g, ' ').trim(), moves };
}
// Without cues: a gesture the visitor asked for, or one the words call for.
function guessMove(asked, answer) {
  const ask = [[/\bwink/i, 'wink'], [/\bshrug/i, 'shrug'], [/roll(ing)? (your )?eyes|eye ?roll/i, 'eyeroll'],
    [/shake (your )?head|shaking (your )?head/i, 'shake'], [/\bnod/i, 'nod'], [/tilt (your )?head|move (your )?head/i, 'tilt'],
    [/\blaugh/i, 'laugh'], [/\bgrin/i, 'grin'], [/\bsmile/i, 'smile'], [/\bpout/i, 'pout'], [/surprised|look shocked/i, 'surprise']];
  for (const [re, m] of ask) if (re.test(asked)) return m;
  const say = [[/\b(i don'?t know|not sure|no idea|who knows|beats me|hard to say|i guess)\b/i, 'shrug'],
    [/^(yes|yeah|yep|sure|of course|absolutely|definitely|exactly)\b/i, 'nod'], [/^(no|nope|nah)\b/i, 'shake'],
    [/;\)|\bjust kidding\b|\bteasing\b/i, 'wink'], [/\b(ugh|oh please|seriously\?)/i, 'eyeroll'],
    [/\b(haha+|hahaha|lol|hehe+)\b/i, 'laugh'], [/^(wow|whoa|what\?!|no way)\b/i, 'surprise'], [/^(aww+|hmph)\b/i, 'pout'],
    [/:\)|\b(glad|happy|love that|aww that's sweet|thank you|thanks)\b/i, 'smile']];
  for (const [re, m] of say) if (re.test(answer)) return m;
  return null;
}

// ---------------------------------------------------------------- chat
let chatted = false;
function skipGreeting() {
  chatted = true;
  greeting = null;
}
async function send(text) {
  skipGreeting();
  speaker.stop();
  addMsg('user', text);
  history.push({ role: 'user', content: text });
  setState('thinking');
  const el = addMsg('assistant');
  let full = '', pending = '', guessed = null;

  const flush = (force) => {
    // Speak sentence by sentence (short utterances avoid browser TTS cut-offs).
    const re = /^(.+?[.!?…]+["')\]]?)(\s+|$)/s;
    let m;
    const say = (sentence) => {
      const { text: words, moves } = takeCues(sentence);
      if (guessed) { moves.push(guessed); guessed = null; }
      if (words) speaker.say(words, moves); else if (moves.length) speaker.cue(moves);
    };
    while ((m = pending.match(re)) && (m[2] || force)) {
      say(m[1].trim());
      pending = pending.slice(m[0].length);
    }
    if (force && pending.trim()) { say(pending.trim()); pending = ''; }
  };

  try {
    const answer = await getAnswer();
    full = takeCues(answer).text; pending = answer;
    if (!takeCues(answer).moves.length) guessed = guessMove(text, full);
    el.textContent = full; log.scrollTop = log.scrollHeight;
    if (full) avatar.faceVisitor();
    flush(true);
    history.push({ role: 'assistant', content: full || '…' });
    saveSession();
    rememberOlder();
    if (!full) { el.remove(); setState('idle'); }
  } catch (e) {
    el.remove();
    history.pop();
    addMsg('error', e.message);
    if (!offline) warnVR(e.message, 8000);
    setState('idle');
  }
}

// ---------------------------------------------------------------- brain
// Mira's reply server (server/joi.py, on Cloud Run) holds the OpenRouter key and
// answers with DeepSeek V4 Flash, so visitors need no key. When it can't be
// reached, the page says so and keeps trying.
// The same pattern as laozhuca/navigator.
const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const servers = [
  ...(local ? ['http://localhost:8080'] : []),
  'https://joi-oracle-14883962202.us-central1.run.app',
];

// Servers that offer Mira's Fish Audio voice (their /health says speech: true).
const serverSpeech = new Set();
async function healthy(server) {
  const stop = new AbortController();
  // Long enough for a sleeping server to start.
  const timer = setTimeout(() => stop.abort(), 8000);
  try {
    const r = await fetch(server + '/health', { cache: 'no-store', signal: stop.signal });
    if (r.ok && (await r.json().catch(() => ({}))).speech) serverSpeech.add(server);
    return r.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

// The first server that answers, or null. Checking also wakes it from sleep.
async function findServer() {
  const answers = await Promise.all(servers.map(healthy));
  return servers[answers.indexOf(true)] ?? null;
}

async function askServer(server) {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), 45000);
  try {
    // Sent as text/plain so the browser needn't ask permission first (no CORS preflight).
    const body = JSON.stringify({
      messages: history.slice(-WINDOW),
      memory: account ? '' : session.memory,
      token: account ? await account.getIdToken() : undefined,
      zone: Intl.DateTimeFormat().resolvedOptions().timeZone || '',
      offset: -new Date().getTimezoneOffset(),
    });
    const response = await fetch(server + '/reply', { method: 'POST', body, signal: stop.signal });
    const data = await response.json();
    if (response.ok && data.answer) {
      if (data.remember && account) rememberOnServer(server);
      return data.answer.replace(/\b(I'm|I’m|I am|my name is|call me|this is)\s+Joi\b/gi,'$1 Mira');
    }
    if (response.status === 401) return "You've been signed out. Please sign in again so I can remember our chat.";
    if (response.status === 429 || response.status === 413) return data.error;
  } catch {
  } finally {
    clearTimeout(timer);
  }
  return null;
}

// The warning while Mira's AI can't be reached: on the page, and in front of the visitor in VR.
const NO_AI = "Can't connect to Mira's AI. She can't answer right now.";
let offline = false, retry = 0, signInOn = false;
function warnVR(text, ms) { if (avatar.rig) avatar.rig.view.notice = text && { text, until: ms ? performance.now() + ms : Infinity }; }
function setOffline(on) {
  offline = on;
  $('offline').hidden = !on;
  $('offlinetext').textContent = NO_AI + ' Trying again…';
  warnVR(on ? NO_AI : null);
  clearTimeout(retry);
  if (on) retry = setTimeout(reconnect, 10000);
}
let connecting = null;
function reconnect() {
  return connecting ||= findServer().then((server) => {
    connecting = null;
    if (!server) { setOffline(true); return null; }
    serverCheck = Promise.resolve(server);
    if (offline) {
      setOffline(false);
      speaker.chooseVoice();
      if (!signInOn) startSignIn().then((on) => { signInOn = !!on; }, () => {});
    }
    return server;
  });
}
$('offlineretry').onclick = () => { $('offlinetext').textContent = 'Connecting to Mira…'; clearTimeout(retry); reconnect(); };

// Wake the server on open (it sleeps when idle).
let serverCheck = findServer();
serverCheck.then((server) => { if (!server) setOffline(true); });

// Turns about to leave the reply window are condensed into Mira's notes, a batch at a time.
let remembering = false;
async function rememberOlder() {
  if (account) return; // signed in: the server says when (rememberOnServer)
  const upto = history.length - WINDOW;
  if (remembering || upto - session.remembered < 8) return;
  const server = await serverCheck;
  if (!server) return;
  remembering = true;
  try {
    const older = history.slice(session.remembered, upto).slice(-40), before = trimmed;
    const r = await fetch(server + '/remember', { method: 'POST', body: JSON.stringify({ memory: session.memory, messages: older }) });
    const data = await r.json();
    if (r.ok && typeof data.memory === 'string') {
      session.memory = data.memory;
      // Turns dropped from the front while waiting move the index back.
      session.remembered = Math.max(session.remembered, upto - (trimmed - before));
      saveSession();
    }
  } catch { /* an older server without /remember: try again later */ }
  finally { remembering = false; }
}

// Signed in, the server condenses older turns itself; the page only starts it.
function rememberOnServer(server) {
  account.getIdToken().then((token) => fetch(server + '/remember', { method: 'POST', body: JSON.stringify({ token }) })).catch(() => {});
}

// ---------------------------------------------------------------- sign-in
// Google sign-in (Firebase Auth) keeps the chat in the visitor's account on the
// server (Firestore), so Mira remembers them on every device. Signed out, it
// stays in this browser as before. The first sign-in takes this browser's chat along.
const signBtn = $('signin');
const welcome = $('welcome');
const welcomeKey = 'mira-agent-welcome-v1';
let firstVisitPending = false;
function showWelcome() {
  if (!firstVisitPending || !loadState.avatarDone || !loadState.voiceDone) return;
  firstVisitPending = false;
  if (account || state !== 'idle' || document.querySelector('dialog[open]')) return;
  try { if (localStorage.getItem(welcomeKey)) return; } catch {}
  welcome.showModal();
  try { localStorage.setItem(welcomeKey, 'seen'); } catch {}
}
let signingIn = false, chatLoaded = () => {}; // she waits to walk on, so she can greet them by name
function enterWhenReady() {
  if (!avatar.entered && !signingIn && loadState.avatarDone && loadState.voiceDone) avatar.enter();
}
welcome.addEventListener('close', enterWhenReady);
$('welcomeGuest').onclick = () => welcome.close();
$('privacylink').onclick = () => $('privacy').showModal();
function showChat(turns) {
  log.replaceChildren();
  for (const t of turns.slice(-30)) addMsg(t.role, t.content);
  if (turns.length) addMsg('note', 'Earlier chats — Mira remembers you.');
}
async function startSignIn() {
  const { firebaseConfig } = await import('/joi2/firebase-config.js?v=2');
  if (!firebaseConfig.apiKey) return;
  const server = await serverCheck;
  if (!server || !(await fetch(server + '/health').then((r) => r.json()).catch(() => ({}))).accounts) return;
  const V = 'https://www.gstatic.com/firebasejs/11.0.2/';
  const { initializeApp } = await import(V + 'firebase-app.js');
  const { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } = await import(V + 'firebase-auth.js');
  const auth = getAuth(initializeApp(firebaseConfig,'mira-agent'));
  const googleSignIn = async () => {
    signingIn = true; signBtn.setAttribute('aria-busy', 'true');
    const loaded = new Promise((done) => { chatLoaded = done; });
    try { await signInWithPopup(auth, new GoogleAuthProvider()); await within(8000, loaded); }
    catch (e) { if (e?.code !== 'auth/popup-closed-by-user') addMsg('error', `Couldn't sign in: ${e?.message || e}`); }
    finally { signingIn = false; signBtn.removeAttribute('aria-busy'); enterWhenReady(); }
  };
  $('welcomeGoogle').onclick = () => {
    welcome.close();
    googleSignIn();
  };
  signBtn.onclick = async () => {
    if (account) { if (confirm('Sign out? Mira will remember you when you sign in again.')) await signOut(auth); return; }
    welcome.showModal();
  };
  let initialAuth = true;
  onAuthStateChanged(auth, async (u) => {
    firstVisitPending = initialAuth && !u;
    initialAuth = false;
    if (u) {
      welcome.close();
      try {
        const local = history.length ? { history: history.slice(), memory: session.memory } : undefined;
        const r = await fetch(server + '/session', { method: 'POST', body: JSON.stringify({ token: await u.getIdToken(), import: local }) });
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || r.status);
        account = u;
        $('voiceLabel').textContent = 'Voice · Pro';
        $('voiceLabel').title = 'Fish Audio S3 Pro · low latency';
        history.splice(0, history.length, ...data.history);
        showChat(history);
        signBtn.textContent = (u.displayName || 'Signed in').split(' ')[0];
        signBtn.title = `Signed in as ${u.email || u.displayName}. Tap to sign out.`;
        visitorChanged();
        chatLoaded();
      } catch (e) {
        addMsg('error', `Couldn't load your saved chats: ${e.message}`);
        await signOut(auth);
      }
    } else {
      account = null;
      $('voiceLabel').textContent = 'Voice';
      $('voiceLabel').title = 'Sign in with Google for faster speech';
      // Back to this browser's own chat.
      let s = {};
      try { s = JSON.parse(localStorage.getItem(SESSION_KEY)) || {}; } catch { /* none */ }
      history.splice(0, history.length, ...(Array.isArray(s.history) ? s.history : []));
      session.memory = String(s.memory || ''); session.remembered = s.remembered | 0;
      showChat(history);
      visitorChanged();
      signBtn.textContent = 'Sign in';
      signBtn.title = 'Sign in with Google so Mira remembers you on every device';
      showWelcome();
    }
    signBtn.hidden = false;
  });
  return true;
}
startSignIn().then((on) => { signInOn = !!on; if (!on) visitorChanged(); }, visitorChanged); // no sign-in here: greet from this browser's chat

async function getAnswer() {
  const server = await serverCheck ?? await reconnect();
  if (server) {
    const answer = await askServer(server);
    if (answer) return answer;
    reconnect(); // is the whole server gone, or did only this answer fail?
  }
  throw new Error(NO_AI + ' Please try again in a moment.');
}

// Mira: Mira's rigged 3D model, body and head (rig.js, rig.bin), driven
// by Mira's voice. The rig takes a face pose (named blend shape weights, head
// turn/nod/roll) and a body pose from the model's clips, and draws it with WebGL2.
// She walks on when the page is ready, then stands; she talks with her hands
// while speaking. Drag to go all the way round her; pinch, scroll or double-click to zoom.
//
// The page drives it with the same calls as Mira's first avatar:
//   load(onProgress)        download and set up the model
//   setMood(state)          idle / listening / thinking / speaking
//   speak(keys, clock)      lip sync from Kokoro's timed sounds (lipsync.js)
//   setLevel(v)             loudness, for speech without timing
//   onEnter, onHello        called as she walks on, and when she should greet
//   gesture(name)           nod, shake, tilt, wink, shrug, eyeroll, smile,
//                           grin, laugh, surprise, pout, ooh
import { loadRig } from './rig.js?v=92';

const unit = (x) => Math.max(0, Math.min(1, x));
// Camera framings: all of her, her upper body for talking, or her face.
const FULL = { target: 1.0, height: 2.4 }, CLOSE = { target: 1.6, height: 0.8 }, FACE = { target: 1.74, height: 0.5 };
const ENTRANCE = 'Elegant', YOGA = 'Yoga', DANCE = 'Dance', SWAY = 'Sway', GROOVE = 'Groove', CHEER = 'Cheer', FADE = 0.6;
// Her yoga: when she sits with her eyes closed, in seconds from its start.
const MEDITATE = [18.2, 23.3];
const ease = (x) => x * x * (3 - 2 * x);
// As she walks on, the camera circles her: seconds, and when in it she says hello.
const CIRCLE = 10, HELLO = 0.7;

// Mira's mouth shapes (lipsync.js) as Mira's fitted speech poses
// (Mira-Visemes.json). Jaw Open is in rig units: 1 = 12 degrees.
const V = (ah = 0, ee = 0, oh = 0, fv = 0, jawDeg = 0) => ({ 'Pose Ah': ah, 'Pose Ee': ee, 'Pose Oh': oh, 'Pose F V': fv, 'Jaw Open': jawDeg / 12 });
const VISEMES = {
  rest: V(), mbp: V(),
  aa: V(1, 0, 0, 0, 7.5),
  e: V(0.4, 0.54, 0, 0, 3.1),
  i: V(0, 1, 0, 0, 0.2),
  o: V(0, 0, 1, 0, 3.8),
  u: V(0, 0, 0.87, 0, 3.3),
  er: V(0.22, 0, 0.57, 0, 3.8),
  schwa: V(0.45, 0.15, 0, 0, 3),
  fv: V(0, 0, 0, 1, 0.55),
  th: V(0.24, 0.32, 0, 0, 1.9),
  tdn: V(0.23, 0.43, 0, 0, 1.8),
  s: V(0, 0.68, 0, 0.25, 0.27),
  sh: V(0, 0, 0.42, 0.42, 1.8),
  k: V(0.51, 0.19, 0, 0, 3.9),
};
const SPEECH = Object.keys(VISEMES.aa);

// Facial expressions (Mira's fitted poses, from poses.json).
const EXPRESSIONS = {
  smile: { 'Pose Smile': 1 },
  grin: { 'Pose Grin': 1, 'Jaw Open': 0.18 },
  laugh: { 'Pose Laugh': 1, 'Jaw Open': 0.52 },
  amused: { 'Pose Smile': 0.75, 'Pose Grin': 0.4 },   // what a laugh settles into as she talks
  wink: { 'Pose Wink': 1 },
  surprise: { 'Pose Surprise': 1, 'Jaw Open': 0.7 },
  pout: { 'Pose Pout': 1 },
  ooh: { 'Pose Oh': 1, 'Jaw Open': 0.32 },
};
// Seconds each lasts; those in STAY also last until the end of the sentence.
const STAY = ['smile', 'grin', 'laugh', 'amused', 'pout'];
const HOLD = { smile: 3.5, grin: 3, laugh: 2.2, wink: 1.2, surprise: 2, pout: 2.5, ooh: 1.6 };

// Expressions come on quickly and leave slowly: seconds to fade back to rest.
const APPEAR = 0.45, LEAVE = { smile: 3.6, grin: 3.8, amused: 3.6, pout: 2.4, surprise: 1.4, ooh: 0.8, wink: 0.4 };

// Head gestures: a function of time since the start (s) returning offsets,
// and how long they last.
const GESTURES = {
  nod: [1.3, (t) => ({ nod: 0.11 * Math.sin(t * 2 * Math.PI * 1.6) * (1 - t / 1.3) })],
  shake: [1.4, (t) => ({ turn: 0.16 * Math.sin(t * 2 * Math.PI * 1.8) * (1 - t / 1.4) })],
  tilt: [2, (t) => ({ roll: 0.13 * Math.sin(Math.PI * t / 2), 'Brow L': 0.4 * Math.sin(Math.PI * t / 2) })],
  shrug: [1.6, (t) => { const k = Math.sin(Math.PI * t / 1.6); return { roll: -0.07 * k, 'Brow L': 0.8 * k, 'Brow R': 0.8 * k, 'Pose Pout': 0.35 * k }; }],
  eyeroll: [1.5, (t) => { const a = Math.PI * t / 1.5; return { 'Gaze Up': Math.sin(a), 'Gaze Left': Math.max(0, Math.cos(a * 2)) * Math.sin(a), nod: -0.04 * Math.sin(a) }; }],
};

export class Avatar {
  constructor(canvas) {
    this.canvas = canvas;
    this.rig = null;
    this.mood = 'idle';
    this.level = 0;
    this.keys = null; this.clock = null;
    this.expr = null;        // {name, until}
    this.moves = [];         // [{fn, start, length}]
    this.current = {};
    this.speechMix = 0;
    this.nextBlink = 2.5;
    this.start = performance.now();
    this.last = this.start;
    this.cover = 0;
    this.roomy = 0;
    this.act = null;         // {clip, start} : the body clip being played
    this.from = null;        // the body pose being faded out of
    this.shown = null;       // the body pose on screen
    this.entered = false;
    this.close = null;       // null: follow the scene; 0 all of her .. 1 .. 2 her face: chosen by the visitor
    this.framing = 0;
    this.talkTurn = 0;
    this.idleQueue = [];
    this.idleAction = null;
    this.idleAfter = null;
    this.reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    this.restAmount = this.restFrom = 1;
    this.circle = null;      // {start}: the camera's opening circle, while it lasts
    this.onEnter = this.onHello = () => {};
  }

  // Called once the page is ready: she walks on from the back left.
  enter() {
    const now = (performance.now() - this.start) / 1000;
    this.entered = true;
    this.play(ENTRANCE, now);
    this.from = null;
    if (!this.rig.inXR() && !matchMedia('(prefers-reduced-motion: reduce)').matches) this.circle = { start: now };
    this.onEnter();
  }

  play(clip, t) {
    this.restFrom = this.restAmount;
    this.from = this.shown;
    this.showDone?.();
    this.act = clip ? { clip, start: t } : null;
    this.changed = t;
  }

  // Her yoga sequence (yoga.bin) or one of her dances (dance.bin, sway.bin, groove.bin, cheer.bin), seen in full. She can talk meanwhile, without
  // leaving it. Resolves when she has finished, or stopped.
  async perform(clip) {
    await this.rig.learn[clip]();
    if (!this.arrived || this.act?.clip === clip) return;
    this.takeCamera();
    this.closeBefore ??= this.close ?? 1;
    this.idleAction = null;
    this.play(clip, (performance.now() - this.start) / 1000);
    this.close = 0; this.home = true;
    await new Promise((done) => { this.showDone = () => { this.showDone = null; done(); }; });
    if (this.act?.clip !== clip) this.rig.forget(clip); // it stays on disk
    if (this.inShow) return; // straight on to the other one
    if (this.close === 0) this.close = this.closeBefore;
    this.closeBefore = null;
  }
  get inYoga() { return this.act?.clip === YOGA; }
  get inDance() { return this.act?.clip === DANCE; }
  get inSway() { return this.act?.clip === SWAY; }
  get inGroove() { return this.act?.clip === GROOVE; }
  get inCheer() { return this.act?.clip === CHEER; }
  get inShow() { return this.inYoga || this.inDance || this.inSway || this.inGroove || this.inCheer; }
  stopShow() { if (this.inShow) this.play(null, (performance.now() - this.start) / 1000); }

  // The opening shot: once around her, dipping low and then rising, while closing in.
  // Any drag, zoom or reply ends it; whoever takes the camera leaves it where it is.
  opening(t, view) {
    const u = (t - this.circle.start) / CIRCLE;
    if (u >= HELLO) this.hello();
    if (u >= 1) { this.circle = null; view.yaw = view.tilt = 0; this.framing = 1; return; }
    const wave = Math.sin(2 * Math.PI * u) ** 2;
    view.yaw = 2 * Math.PI * ease(u);
    view.tilt = (u < 0.5 ? -0.17 : 0.3) * wave;
    this.framing = u;
  }
  hello() { if (this.landed && !this.greeted) { this.greeted = true; this.onHello(); } }
  takeCamera() {
    if (!this.circle) return;
    this.circle = null;
    this.close = this.framing;
    this.hello();
  }

  // The four speech clips already animate wrists and fingertips. Fade the
  // resting motion with the same envelope as the body, even on interruption.
  restHands(t, idleWeight) {
    const target = !this.act || this.act.clip === ENTRANCE ? 1 - idleWeight : 0;
    const w = this.from ? ease(unit((t - this.changed) / FADE)) : 1;
    return this.restAmount = this.restFrom * (1 - w) + target * w;
  }

  // Idle actions share the planted pose at both ends. Alternate small
  // adjustments with longer gestures, with a quiet interval between them.
  idleAt(t, pose) {
    const ready = this.entered && !this.act && !this.circle && this.mood === 'idle'
      && !this.tryOn && !this.reducedMotion.matches && !document.hidden;
    if (!ready) this.idleAfter = null;
    if (this.idleAction && !ready) {
      // bodyAt already captured the last displayed pose on speech onset.
      if (!this.act) this.play(null, t);
      this.idleAction = null;
    }
    if (!ready) return;
    if (this.idleAfter === null) this.idleAfter = t + 2 + Math.random();
    if (!this.idleAction && t >= this.idleAfter) {
      if (!this.idleQueue.length) {
        // All of them in a new order each time, never the same one twice in a row.
        const clips = ['Nails', 'Hair', 'Shift', 'Hip', 'Shoulder', 'Neck', 'Behind', 'Tuck', 'Sweep', 'Twirl', 'Fringe'];
        do this.idleQueue = clips.map((c) => [Math.random(), c]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
        while (this.idleQueue[0] === this.lastIdle);
      }
      this.lastIdle = this.idleQueue[0];
      this.idleAction = {clip:this.idleQueue.shift(), start:t};
    }
    if (!this.idleAction) return;
    const {clip,start} = this.idleAction, age = t - start;
    if (age >= this.rig.clips[clip].duration) {
      this.idleAction = null;
      this.idleAfter = t + 1.8 + Math.random() * 3;
      return;
    }
    const length = this.rig.clips[clip].duration;
    const pulse = (a,b,c,d) => ease(unit((age-a)/(b-a))) * ease(unit((d-age)/(d-c)));
    pose.idleWeight = pulse(0, .6, length - .75, length);
    // Her hand is at her head, so that may not turn away from it.
    if (['Hair', 'Neck', 'Tuck', 'Sweep', 'Twirl', 'Fringe'].includes(clip)) pose.stillHead = pose.idleWeight;
    // She looks at what she is doing: the eyes go first, and come back before the head.
    // Gaze names are screen-relative in the head GLB: right is her left.
    const look = { Nails: [.4, .75, 3.25, 3.7, 'Right', .95, 1.25], Hip: [.15, .5, 3.35, 3.75, 'Left', .55, 1.4], Shoulder: [.35, .65, 3.1, 3.55, 'Left', .9, 1.1], Behind: [.25, .6, 3.2, 3.65, 'Left', .1, 1.2],
      Tuck: [.25, .6, 1.5, 1.95, 'Left', .1, 1], Fringe: [1.5, 1.85, 3, 3.4, 'Right', .3, -.9] }[clip];
    if (look) {
      const [a, b, c, d, side, across, down] = look, w = pose.ownLook = pulse(a, b, c, d);
      pose['Gaze ' + side] = across * w; pose[down < 0 ? 'Gaze Up' : 'Gaze Down'] = Math.abs(down) * w;
    }
    const smile = { Nails: .7 * pulse(1.5, 2.3, 3.2, 4.4), Behind: .55 * pulse(.3, 1, 3, 4.4), Twirl: .7 * pulse(1.4, 2.2, 3, 4.2) }[clip];
    if (smile && !this.expr) pose['Pose Smile'] = Math.max(pose['Pose Smile'] || 0, smile);
    return this.rig.sample(clip, age);
  }

  // Which body clip should be playing, and the pose it gives.
  bodyAt(t, speaking, face) {
    const rig = this.rig;
    if (!this.entered) return rig.sample(ENTRANCE, 0);
    const act = this.act, age = act ? t - act.start : 0;
    const talking = act && act.clip !== ENTRANCE && !this.inShow;
    // Let the landing finish even if voice playback starts during approach.
    if (speaking) this.lastVoice = t;
    const active = speaking || (talking && t - this.lastVoice < .22);
    if (!act || age >= rig.clips[act.clip].duration) {
      if (active) this.play(['34','37','35','36'][this.talkTurn++ % 4], t);
      else if (act) this.play(null, t);
    } else if (talking && !active) this.play(null, t);
    const idle = this.idleAt(t, face);
    if (idle) return (this.shown = idle);
    let pose = this.act ? rig.sample(this.act.clip, t - this.act.start) : rig.sample('Idle', 0);
    const w = (t - this.changed) / FADE;
    if (this.from && w < 1) pose = rig.mix(this.from, pose, ease(unit(w)));
    return (this.shown = pose);
  }

  async load(onProgress) {
    this.rig = await loadRig(this.canvas, onProgress);
    this.names = [...new Set(['Jaw Open', 'Lip Part', ...this.rig.names])];
    // In VR the headset drives the frames instead (enterVR).
    const tick = (ms) => { requestAnimationFrame(tick); if (!this.rig.inXR()) this.tick(ms); };
    requestAnimationFrame(tick);
    // Drag to go all the way around her; pinch or scroll to zoom. The view stays where it is left;
    // double-click steps through all of her, half and her face, seen from the front again.
    const c = this.canvas, view = this.rig.view, fingers = new Map();
    const zoom = (v) => { this.close = Math.max(0, Math.min(2, v)); };
    const spread = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
    c.addEventListener('pointerdown', (e) => { c.setPointerCapture(e.pointerId); fingers.set(e.pointerId, [e.clientX, e.clientY]); this.home = false; this.takeCamera(); });
    c.addEventListener('pointermove', (e) => {
      const was = fingers.get(e.pointerId);
      if (!was) return;
      const before = fingers.size === 2 ? spread() : 0;
      fingers.set(e.pointerId, [e.clientX, e.clientY]);
      if (fingers.size === 2) { zoom((this.close ?? this.framing) + Math.log2(Math.max(spread(), 1) / Math.max(before, 1)) * 1.1); return; }
      if (fingers.size > 2) return;
      view.yaw += (e.clientX - was[0]) * 0.008;
      view.tilt = Math.max(-0.5, Math.min(0.5, view.tilt + (e.clientY - was[1]) * 0.006));
    });
    c.addEventListener('lostpointercapture', (e) => { fingers.delete(e.pointerId); });
    c.addEventListener('wheel', (e) => { e.preventDefault(); this.takeCamera(); zoom((this.close ?? this.framing) - e.deltaY * 0.0012); }, { passive: false });
    c.addEventListener('dblclick', () => { this.close = (Math.round(this.close ?? this.framing) + 1) % 3; this.home = true; });
  }

  // Meta Quest and other headsets: stereo 3D, one view per eye.
  canVR() { return !!this.rig?.enterXR; }
  inVR() { return !!this.rig?.inXR(); }
  // menu: buttons that float at both hands (src/vr-buttons.js).
  enterVR(onEnd, menu) { return this.rig.enterXR((ms) => this.tick(ms), onEnd, menu); }
  // This press was for a floating button or for walking, not for talking.
  tookVR(source) { return this.rig.tookXR(source); }
  exitVR() { this.rig?.exitXR(); }

  // The 3D room around her: its name and the time of day.
  setRoom(name, when) { return this.rig ? this.rig.room(name, when) : Promise.resolve(); }
  setCover(f) { this.cover = f; }
  setMood(m) { this.mood = m; }
  // A reply begins: come round to her front and frame her upper body.
  // During her entrance the scene does this itself once she has arrived.
  faceVisitor() { if (this.inShow) return; this.circle = null; this.close = this.arrived ? 1 : null; this.home = true; }
  setLevel(v) { this.level = v; }
  speak(keys, clock) { this.keys = keys; this.clock = clock; }

  gesture(name) {
    const now = (performance.now() - this.start) / 1000;
    if (EXPRESSIONS[name]) { this.expr = { name, until: now + HOLD[name], stay: STAY.includes(name) }; return; }
    const g = GESTURES[name];
    if (g) this.moves.push({ fn: g[1], start: now, length: g[0] });
  }

  // A new sentence without a cue: the last expression may fade.
  relax() { if (this.expr) this.expr.stay = false; }

  // The expression at time t, on its way from the last one to this one (or to rest).
  faceAt(t, ex) {
    const rest = this.mood === 'listening' ? { 'Pose Smile': 0.35, Squint: 0.08 }   // relaxed and attentive
      : this.mood === 'speaking' || this.mood === 'idle' ? { 'Pose Smile': 0.18 } : {};
    const name = this.expr?.name ?? 'rest';
    if (name !== this.faceName) {
      this.turn = { from: this.face || {}, start: t, length: ex ? APPEAR : LEAVE[this.faceName] ?? APPEAR };
      // People tend to blink as a smile lets go.
      if (!ex && this.turn.length > 2) this.nextBlink = t + 0.5;
      this.faceName = name;
    }
    const to = ex || rest, { from, start, length } = this.turn, u = (t - start) / length, face = {};
    for (const n of new Set([...Object.keys(from), ...Object.keys(to)])) {
      // Lips close over the teeth first; the smile itself lingers.
      const k = ease(unit(n === 'Pose Grin' && !ex ? u / 0.6 : u));
      face[n] = (from[n] || 0) * (1 - k) + (to[n] || 0) * k;
    }
    if (!ex && from['Pose Grin']) {
      const k = ease(unit(u));
      face['Pose Smile'] = Math.min(1, face['Pose Smile'] + 1.6 * from['Pose Grin'] * k * (1 - k));
    }
    return (this.face = face);
  }

  // The speech pose at time t, from Kokoro's keyframes: neighbouring sounds
  // blend from the middle of one to the middle of the next.
  visemeAt(t) {
    const keys = this.keys;
    let i = 0;
    while (i < keys.length - 1 && keys[i + 1].t <= t) i++;
    const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
    const f = b.t > a.t ? ease(unit((t - a.t) / (b.t - a.t))) : 0;
    const A = VISEMES[a.shape] || VISEMES.rest, B = VISEMES[b.shape] || VISEMES.rest, out = {};
    for (const n of SPEECH) out[n] = (A[n] * a.w) * (1 - f) + (B[n] * b.w) * f;
    return out;
  }

  tick(ms) {
    if (!this.rig) return;
    const t = (ms - this.start) / 1000;
    // Never backwards: a headset's frames and the page's can disagree about the time, and a
    // negative step would blow her face up.
    const dt = Math.max(0, Math.min(0.1, (ms - this.last) / 1000 || 0));
    this.last = ms;
    const goal = {};
    for (const n of this.names) goal[n] = 0;

    // Expression: held for a while, then she relaxes to a soft smile.
    const voiced = (this.keys && this.clock) || this.level > 0.02;
    if (this.expr?.stay && (voiced || this.mood === 'speaking')) this.expr.until = Math.max(this.expr.until, t + 1.2);
    // A laugh settles into an amused smile, as she talks or once it is over.
    if (this.expr?.name === 'laugh' && (voiced || t > this.expr.until)) this.expr = { ...this.expr, name: 'amused', until: Math.max(this.expr.until, t + 1.5) };
    if (this.expr && t > this.expr.until) this.expr = null;
    const ex = this.expr ? EXPRESSIONS[this.expr.name] : null;
    Object.assign(goal, this.faceAt(t, ex));
    if (this.mood === 'thinking' && !ex) { goal['Gaze Up'] = 0.55; goal['Gaze Left'] = 0.35; goal['Brows Knit'] = 0.25; }

    // Speech.
    let talking = false;
    if (this.keys && this.clock) {
      const s = this.visemeAt(this.clock());
      talking = true;
      for (const n of SPEECH) goal[n] = n === 'Jaw Open' ? s[n] + (goal[n] || 0) * 0.3 : s[n];
    } else if (this.level > 0.02) {
      const l = unit(this.level);
      talking = true;
      goal['Pose Ah'] = 0.7 * l; goal['Pose Ee'] = 0.25 * l; goal['Jaw Open'] = 0.5 * l;
    }

    const body = this.bodyAt(t, this.mood === "speaking" || talking, goal);
    if (this.inYoga) {
      const s = t - this.act.start, shut = ease(unit((s - MEDITATE[0]) / 0.9)) * ease(unit((MEDITATE[1] - s) / 0.9));
      goal['Blink L'] = goal['Blink R'] = shut * (talking ? 0.4 : 1);
    }
    // She enjoys dancing.
    if ((this.inShow && !this.inYoga) && !ex) goal['Pose Smile'] = Math.max(goal['Pose Smile'] || 0, talking ? 0.15 : 0.45);
    // Ease toward the goal (fast for speech, slower for expressions).
    const pose = {};
    for (const n of this.names) {
      const rate = n.startsWith('Gaze ') ? 24 : talking && SPEECH.includes(n) ? 38 : 7;
      const c = this.current[n] || 0;
      this.current[n] = goal[n] + (c - goal[n]) * Math.exp(-dt * rate);
      pose[n] = this.current[n];
    }
    this.speechMix = (talking ? 1 : 0) + (this.speechMix - (talking ? 1 : 0)) * Math.exp(-dt * (talking ? 30 : 8));
    pose.speechMix = this.speechMix;
    // The fitted speech poses move the eyes too; keep a quarter of that.
    pose.speechEyes = Object.fromEntries(SPEECH.filter((n) => n.startsWith('Pose')).map((n) => [n, 0.25 * pose[n]]));

    // Idle life: breathing, small head drift, hair sway, glances, ear twitches.
    const say = talking ? 1 : 0;
    pose.breath = 0.78 * Math.sin(t * 1.97);
    pose.turn = 0.018 * Math.sin(t * 0.7) + say * 0.012 * Math.sin(t * 1.3);
    pose.nod = 0.007 * Math.cos(t * 0.9) + say * 0.008 * Math.cos(t * 2.1);
    pose.roll = 0.008 * Math.sin(t * 0.6) + (this.mood === 'listening' ? 0.035 : 0);
    pose['Hair Sway'] += 0.14 * (1 + Math.sin(t * 1.5));
    // She looks at the camera, unless she has something else to look at: her nails, the room, a thought.
    // Her head stays nearly still while she brushes her hair, and follows its own course in yoga.
    const own = Math.max(goal.ownLook || 0, this.mood === 'thinking' && !ex ? .7 : 0);
    pose.watch = 1 - own;
    pose.watchHead = this.inYoga ? 0 : 45 - 37 * (goal.stillHead || 0);
    // Short fixations beside it, with pauses between them.
    const glance = (1 - (goal.idleWeight || 0)) * (say ? .1 : .18);
    const phase = t * .94 + .65 * Math.sin(t * .53);
    pose['Gaze Left'] += glance * ease(unit((Math.sin(phase) - .67) * 4));
    pose['Gaze Right'] += glance * ease(unit((-Math.sin(phase) - .72) * 5));
    const ear = this.mood === 'listening' ? 0.6 : 0;
    pose['Ear R'] += ear + 0.29 * Math.pow(Math.max(0, Math.cos(t * 1.12 + 2)), 55);
    pose['Ear L'] += ear + 0.25 * Math.pow(Math.max(0, Math.cos(t * 0.83)), 60);

    // Gestures.
    this.moves = this.moves.filter((m) => t - m.start < m.length);
    for (const m of this.moves) for (const [k, v] of Object.entries(m.fn(t - m.start))) pose[k] = (pose[k] || 0) + v;

    // Blinks (none during a wink).
    if (t > this.nextBlink + 0.22) this.nextBlink = t + 2.8 + Math.random() * 3;
    const blink = this.expr?.name === 'wink' ? 0 : Math.max(0, 1 - Math.abs(t - this.nextBlink) / (t < this.nextBlink ? 0.097 : 0.149));
    if (blink > 0) {
      pose.Squint *= 1 - blink; pose['Eyes Wide'] *= 1 - blink;
      for (const n of ['Blink L', 'Blink R']) pose[n] += (1 - pose[n]) * blink;
    }

    // After a double-click the camera swings back to her front, the short way round.
    const view = this.rig.view;
    view.yaw -= Math.round(view.yaw / (2 * Math.PI)) * 2 * Math.PI;
    if (this.home) { view.yaw *= Math.exp(-dt * 3); view.tilt *= Math.exp(-dt * 3); }
    const rest = this.restHands(t, goal.idleWeight || 0);
    pose.frameDelta = dt;
    pose.fingerLife = this.reducedMotion.matches ? 0 : 1;
    pose.followAmount = 1 - rest;
    if (rest > 0) {
      pose.restAmount = rest;
      pose.wrists = [0, 2.1].map(p => [
        rest * .035 * Math.sin(.7 * t + p),
        rest * .025 * Math.sin(.53 * t + p + 1),
        rest * .06 * Math.sin(.41 * t + p + 2)
      ]);
    }
    // All of her while she walks on, then closer for the conversation.
    const arrived = this.arrived = this.entered && (!this.act || this.act.clip !== ENTRANCE || t - this.act.start > this.rig.clips[ENTRANCE].duration - .55);
    if (arrived && !this.landed) {
      this.landed = true;
      if (!this.circle) this.hello();
    }
    if (this.circle) this.opening(t, view);
    else this.framing += ((this.tryOn ? 0 : this.close ?? (arrived ? 1 : 0)) - this.framing) * (1 - Math.exp(-dt * 2.2));
    const [far, near] = this.framing < 1 ? [FULL, CLOSE] : [CLOSE, FACE], k = ease(unit(this.framing < 1 ? this.framing : this.framing - 1));
    view.target = far.target + (near.target - far.target) * k;
    view.height = far.height * Math.pow(near.height / far.height, k);
    // Room for her hands over her head.
    this.roomy += ((this.inShow ? 1 : 0) - this.roomy) * (1 - Math.exp(-dt * 1.6));
    const wide = this.roomy * (1 - Math.min(1, this.framing));
    view.target += 0.08 * wide; view.height += 0.25 * wide;
    // On a narrow screen the camera steps back until her outstretched arms fit.
    view.width += ((this.inShow && this.framing < 0.5 ? 1.75 : 0.61) - view.width) * (1 - Math.exp(-dt * 1.6));
    this.rig.render(pose, body, this.cover);
  }
}

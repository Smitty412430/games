// Contrail (copied from Snow Park): game controller support through the browser Gamepad API (adapted from Street
// Heat's gamepad.js, no libraries).
//
// An Xbox controller in Chrome reports the "standard" mapping:
//   buttons: 0 A, 1 B, 2 X, 3 Y, 4 LB, 5 RB, 6 LT (analog), 7 RT (analog), 8 View / Back,
//            9 Menu / Start, 10 left stick click, 11 right stick click, 12-15 d-pad up, down, left, right
//   axes:    0 / 1 left stick (x right +, y down +), 2 / 3 right stick
// Only a pad with the standard mapping is read. Chrome only reveals a pad after its first button
// press on the page. pollPad() runs once per rendered frame without allocating (apart from the
// list navigator.getGamepads() returns).

export const BTN = {
  A: 0, B: 1, X: 2, Y: 3, LB: 4, RB: 5, LT: 6, RT: 7, VIEW: 8, START: 9,
  LS: 10, RS: 11, UP: 12, DOWN: 13, LEFT: 14, RIGHT: 15,
};
const NB = 16;
const PAD_DEAD = 0.15;               // radial stick dead zone, with a smooth ramp beyond it
const TRIG_DEAD = 0.06;              // triggers often rest a little above 0
const TRIG_ON = 0.5, TRIG_OFF = 0.3; // a trigger counts as "pressed" above 0.5, released below 0.3
const RUMBLE_GAP = 250;              // ms between rumbles

const held = new Uint8Array(NB);
const prevHeld = new Uint8Array(NB);
const edge = new Uint8Array(NB);

export const pad = {
  rumble: true,      // the Vibration setting
  known: 0,
  active: false,
  seen: false,
  index: -1,
  id: '',
  mapping: '',
  gp: null,
  lx: 0, ly: 0, rx: 0, ry: 0,
  rawLx: 0, rawLy: 0,  // the left stick without the dead zone / curve (round 4: spins and flips)
  rawRx: 0, rawRy: 0,  // the right stick, the same (tricks, 9 Dec 2026: flicks)
  lt: 0, rt: 0,
  usingPad: false,
  onEvent: null,     // set by main.js: (kind, id), kind 'connected' | 'nonstandard' | 'disconnected'
  onDevice: null,    // set by main.js: (usingPad) when the last-used device changes
};

let scanT = 0;
let resync = false;
let lastRumble = -1e9;

function clearState() {
  held.fill(0); prevHeld.fill(0); edge.fill(0);
  pad.lx = 0; pad.ly = 0; pad.rx = 0; pad.ry = 0; pad.lt = 0; pad.rt = 0;
  pad.rawLx = 0; pad.rawLy = 0; pad.rawRx = 0; pad.rawRy = 0;
  pad.active = false;
  pad.gp = null;
}

// a menu was worked with the controller (padnav.js): it is the device in use
export function padUsed() { setDevice(true); }
function setDevice(usePad) {
  if (pad.usingPad === usePad) return;
  pad.usingPad = usePad;
  if (pad.onDevice) pad.onDevice(usePad);
}

window.addEventListener('keydown', () => setDevice(false));
window.addEventListener('mousedown', () => setDevice(false));

window.addEventListener('gamepadconnected', (e) => {
  const g = e.gamepad;
  pad.known++;
  pad.seen = true;
  scanT = 0;
  if (g && g.mapping !== 'standard') { pad.id = g.id || '?'; pad.mapping = g.mapping || '(none)'; }
  if (pad.onEvent) pad.onEvent(g && g.mapping === 'standard' ? 'connected' : 'nonstandard', g ? g.id : '');
});
window.addEventListener('gamepaddisconnected', (e) => {
  const g = e.gamepad;
  pad.known = Math.max(0, pad.known - 1);
  if (g && g.index === pad.index) {
    pad.index = -1;
    pad.id = ''; pad.mapping = '';
    clearState();
  }
  if (pad.onEvent) pad.onEvent('disconnected', g ? g.id : '');
  setDevice(false);
});

function stickScale(x, y) {
  const m = Math.sqrt(x * x + y * y);
  if (!(m > PAD_DEAD)) return 0;
  const t = Math.min(1, (m - PAD_DEAD) / (1 - PAD_DEAD));
  return t * (0.55 + 0.45 * t) / m;
}
function trigger(v) {
  if (!(v > TRIG_DEAD)) return 0;
  return Math.min(1, (v - TRIG_DEAD) / (0.98 - TRIG_DEAD));
}

export function pollPad(dt) {
  for (let i = 0; i < NB; i++) edge[i] = 0;
  if (typeof navigator === 'undefined' || !navigator.getGamepads) return;
  if (pad.known <= 0 && pad.index < 0) {
    scanT -= dt;
    if (scanT > 0) return;
    scanT = 1;
  }
  let list = null;
  try { list = navigator.getGamepads(); } catch (e) { return; }
  if (!list) return;
  let g = pad.index >= 0 ? list[pad.index] : null;
  if (!g || !g.connected || g.mapping !== 'standard') {
    g = null;
    pad.index = -1;
    let other = null;
    for (let i = 0; i < list.length; i++) {
      const c = list[i];
      if (!c || !c.connected) continue;
      if (c.mapping === 'standard') { g = c; pad.index = i; break; }
      if (!other) other = c;
    }
    if (!g) {
      if (pad.active) clearState();
      if (other) { pad.seen = true; pad.id = other.id || '?'; pad.mapping = other.mapping || '(none)'; }
      else { pad.id = ''; pad.mapping = ''; }
      return;
    }
    pad.id = g.id || 'controller';
    pad.mapping = 'standard';
    pad.seen = true;
  }
  pad.gp = g;
  pad.active = true;
  const b = g.buttons;
  const nb = Math.min(NB, b.length);
  let any = false;
  for (let i = 0; i < NB; i++) {
    prevHeld[i] = held[i];
    let h = 0;
    if (i < nb) {
      const bt = b[i];
      if (i === BTN.LT || i === BTN.RT) {
        const v = bt.value;
        h = prevHeld[i] ? (v > TRIG_OFF ? 1 : 0) : (v > TRIG_ON ? 1 : 0);
      } else h = bt.pressed ? 1 : 0;
    }
    held[i] = h;
    if (h && !prevHeld[i] && !resync) {
      edge[i] = 1;
      any = true;
    }
  }
  const a = g.axes;
  const lx = a.length > 0 ? a[0] : 0, ly = a.length > 1 ? a[1] : 0;
  const rx = a.length > 2 ? a[2] : 0, ry = a.length > 3 ? a[3] : 0;
  const kl = stickScale(lx, ly);
  pad.lx = lx * kl; pad.ly = ly * kl;
  pad.rawLx = Math.max(-1, Math.min(1, lx || 0)); pad.rawLy = Math.max(-1, Math.min(1, ly || 0));
  pad.rawRx = Math.max(-1, Math.min(1, rx || 0)); pad.rawRy = Math.max(-1, Math.min(1, ry || 0));
  const kr = stickScale(rx, ry);
  pad.rx = rx * kr; pad.ry = ry * kr;
  pad.lt = nb > BTN.LT ? trigger(b[BTN.LT].value) : 0;
  pad.rt = nb > BTN.RT ? trigger(b[BTN.RT].value) : 0;
  if (resync) { resync = false; return; }
  if (any || Math.abs(pad.lx) + Math.abs(pad.ly) + Math.abs(pad.rx) + Math.abs(pad.ry) > 0.5 ||
      pad.lt > 0.4 || pad.rt > 0.4) setDevice(true);
}

export function padDown(i) { return held[i] === 1; }
export function padPressed(i) { return edge[i] === 1; }
// After the focus pause: buttons still held from before do not count as new presses.
export function padResync() { resync = true; }

// strong / weak 0..1, ms long. force: skip the 250 ms gap (the second buzz of a double buzz).
// Fails silently without a vibration actuator.
export function padRumble(strong, weak, ms, force) {
  if (!pad.rumble || !pad.usingPad || !pad.gp) return;
  const now = performance.now();
  if (!force && now - lastRumble < RUMBLE_GAP) return;
  lastRumble = now;
  try {
    const act = pad.gp.vibrationActuator;
    if (!act || typeof act.playEffect !== 'function') return;
    const p = act.playEffect('dual-rumble', { startDelay: 0, duration: ms, strongMagnitude: strong, weakMagnitude: weak });
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch (e) { /* no rumble on this pad or browser */ }
}

// two short buzzes (the wipeout)
export function padBuzz2(strong, weak, ms) {
  padRumble(strong, weak, ms, true);
  setTimeout(() => padRumble(strong, weak, ms, true), ms + 110);
}

export function padStatus() {
  if (pad.active) return pad.id.slice(0, 40) + ' (standard)';
  if (pad.id) return pad.id.slice(0, 40) + ' (mapping "' + pad.mapping + '", not standard)';
  return 'none';
}

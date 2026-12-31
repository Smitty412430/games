// Menus by controller (31 Dec 2026). The same file is in every game: change it in "Pad menus" and copy it with sync.sh.
// Left stick or d-pad moves a highlight, left / right changes a value, A selects, B goes back, Menu (Start) carries on.
//
// While a menu is up the game itself is shown a controller with nothing pressed, so one press can never do two things. When the menu
// closes, a button that is still down stays hidden from the game until it is let go, so a menu press never becomes a jump or a shot.
// Riding, driving and shooting are untouched: with no menu up and nothing held over, the game gets the browser's own reading.
const MENU = [0, 1, 2, 3, 8, 9, 12, 13, 14, 15], ALL = 17, A = 0, B = 1, X = 2, START = 9;
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';   // room codes: no I, L, O, 0 or 1
const REST = Object.freeze({ pressed: false, touched: false, value: 0 }), NO_BTN = Array(ALL).fill(REST), NO_AX = [0, 0, 0, 0];
const real = navigator.getGamepads ? navigator.getGamepads.bind(navigator) : () => [];
const kept = new WeakMap();   // where the highlight was on a screen that something else covered
const seen = new Map();   // controller number -> { held, prev, ignore, mute }
let o = null, box = null, wasMenu = false, wasOwn = false, resync = false, going = '', goAt = 0;
let shown = false, ticks = 0, lastRoot = null, key = '', at = -1, quietTill = 0, centre = true, dirWas = '', rep = 0, lastTick = 0, again = false;

const list = () => { try { return Array.from(real() || []); } catch { return []; } };
const usable = (g) => g && g.connected && g.mapping === 'standard';
const root = () => (box ? box.el : o && o.root ? o.root() : null);
const copy = (g, buttons, axes) => ({ id: g.id, index: g.index, connected: true, mapping: g.mapping, timestamp: g.timestamp, vibrationActuator: g.vibrationActuator, axes, buttons });

function read() {   // what is held, and what the game must not be shown
  const L = list(), menu = !!root(), own = !!(o && o.own && o.own()), hide = menu || (wasMenu && !menu) || (wasOwn && !own);
  for (const k of seen.keys()) if (k >= L.length) seen.delete(k);   // unplugged, and the browser's list got shorter
  for (let k = 0; k < L.length; k++) {
    const g = L[k]; if (!usable(g)) { seen.delete(k); continue; }
    let s = seen.get(k); const fresh = !s; if (fresh) seen.set(k, s = { held: new Uint8Array(ALL), prev: new Uint8Array(ALL), ignore: new Uint8Array(ALL), mute: new Uint8Array(ALL) });
    // a button already down as the page opens is left over from the page before
    const old = resync || (fresh && (ticks < 3 || performance.now() < 800));
    for (let i = 0; i < ALL; i++) { const b = g.buttons[i], h = b && (i === 6 || i === 7 ? b.value > 0.5 : b.pressed) ? 1 : 0; s.held[i] = h; if (!h) s.ignore[i] = s.mute[i] = 0; else if (old) s.ignore[i] = s.mute[i] = 1; }
    if (hide) for (const i of MENU) if (s.held[i]) s.mute[i] = 1;
  }
  resync = false; wasMenu = menu; wasOwn = own; return L;
}
function forGame() {
  const L = read(), menu = wasMenu; let out = L;
  for (let k = 0; k < L.length; k++) {
    const g = L[k], s = seen.get(k); if (!usable(g) || !s) continue;
    if (menu || going) { if (out === L) out = L.slice(); out[k] = copy(g, NO_BTN, NO_AX); }
    else if (s.mute.some((v) => v)) { if (out === L) out = L.slice(); out[k] = copy(g, Array.from(g.buttons, (b, i) => (s.mute[i] ? REST : b)), g.axes); }
  }
  return out;
}

// ---------------------------------------------------------------- what can be chosen on this screen
const PICK = 'button,select,input,a[href]:not([target]),[data-pad]';
const spot = (e) => ((e.type === 'radio' || e.type === 'checkbox') && e.closest('label') || e).getBoundingClientRect();
const items = (R) => [...R.querySelectorAll(PICK), ...(R.matches('[data-pad]') ? [R] : [])].filter((e) => !e.disabled && !e.closest('[data-nopad]') && e.type !== 'hidden' && (e.type !== 'radio' || e.checked) && (e.offsetParent || e === R) && spot(e).width > 0 && getComputedStyle(e).visibility !== 'hidden');
const cls = (R) => (box ? 'padsel' : o.cls && o.cls(R)) || 'padsel';
const nameOf = (e) => e.dataset.k || e.id || (e.dataset.id || '') + (e.dataset.slot || '');
function current(R, L) {
  const c = cls(R); let e = null;
  if (o.domFocus && !box && L.includes(document.activeElement)) e = document.activeElement;
  e = e || L.find((x) => x.classList.contains(c)) || (R === lastRoot && key && L.find((x) => nameOf(x) === key)) || (R === lastRoot && !key && at >= 0 && L[Math.min(at, L.length - 1)]) || L.find((x) => x.hasAttribute('data-first')) || L[0];
  return e || null;
}
function choose(R, e, scroll) {
  const c = cls(R); for (const x of R.querySelectorAll('.' + c)) if (x !== e) x.classList.remove(c); if (!e) return;
  if (shown || c !== 'padsel') e.classList.add(c); key = nameOf(e); at = items(R).indexOf(e);
  if (o.domFocus && !box && !/^(text|)$/.test(e.tagName === 'INPUT' ? e.type : 'x') && document.activeElement !== e) e.focus({ preventScroll: true });
  if (scroll) (e.closest('label') || e).scrollIntoView({ block: o.centre ? 'center' : 'nearest', behavior: 'auto' });
}
function beside(L, e, dx, dy) {   // the nearest one in that direction
  const c = spot(e), v = !!dy, d = dx || dy; let best = null, bd = 1e9;
  const lo = (r) => (v ? r.top : r.left), hi = (r) => (v ? r.bottom : r.right), clo = (r) => (v ? r.left : r.top), chi = (r) => (v ? r.right : r.bottom);
  for (const x of L) {
    if (x === e) continue; const r = spot(x), mid = (lo(r) + hi(r)) / 2, me = (lo(c) + hi(c)) / 2; if ((mid - me) * d < 4) continue;
    if (v && Math.min(hi(r), hi(c)) - Math.max(lo(r), lo(c)) > 0.7 * Math.max(hi(r) - lo(r), hi(c) - lo(c))) continue;   // side by side, even if the lit one is lifted a little
    const along = Math.max(0, d > 0 ? lo(r) - hi(c) : lo(c) - hi(r)), gap = Math.max(0, clo(r) - chi(c), clo(c) - chi(r)); if (!v && gap > 0) continue; if (v && (d > 0 ? hi(r) <= hi(c) + 2 && lo(r) <= lo(c) + 2 : lo(r) >= lo(c) - 2 && hi(r) >= hi(c) - 2)) continue;
    const s = along + gap * 3 + Math.abs(clo(r) + chi(r) - clo(c) - chi(c)) * 0.04; if (s < bd) { bd = s; best = x; }
  }
  return best;
}
const scroller = (R) => [R, ...R.querySelectorAll('*')].find((e) => e.scrollHeight > e.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(e).overflowY)) || null;
function step(R, dx, dy) {
  const L = items(R), e = current(R, L); if (!e) { const s = scroller(R); if (s) s.scrollTop += dy * 120; return; }
  if (dx) {
    if (e.type === 'range') { dx > 0 ? e.stepUp(2) : e.stepDown(2); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); choose(R, e); return; }
    if (e.type === 'radio') { const G = [...R.querySelectorAll('input[type=radio]')].filter((x) => x.name === e.name && !x.disabled), n = G[G.indexOf(e) + dx]; if (n) { n.click(); if (n.isConnected) choose(R, n); return; } }
    else if (e.tagName === 'SELECT') { const n = e.selectedIndex + dx; if (n >= 0 && n < e.options.length) { e.selectedIndex = n; e.dispatchEvent(new Event('change', { bubbles: true })); } return; }
    else if (!box && o.change && o.change(e, dx, R)) return;
    else if (e.type === 'checkbox') { e.click(); return; }
  }
  let n = beside(L, e, dx, dy);
  if (!n && dy) {   // past the last one: the rest of the page first, then round to the other end
    const s = scroller(R), y = s && s.scrollTop; if (s) { s.scrollTop += dy * 120; if (Math.abs(s.scrollTop - y) > 1) return; }
    let far = e, x; while ((x = beside(L, far, 0, -dy)) && x !== e) far = x; if (far !== e) n = far;
  }
  if (n) { if (o.tick) o.tick(); choose(R, n, true); }
}
function press(R) {
  const e = current(R, items(R)); if (!e) return; choose(R, e);
  if (e.tagName === 'INPUT' && /^(text|)$/.test(e.type)) { if (o.edit) o.edit(e); return; }
  if (e.tagName === 'SELECT') { e.selectedIndex = (e.selectedIndex + 1) % e.options.length; e.dispatchEvent(new Event('change', { bubbles: true })); return; }
  if (e.tagName === 'A') { if (o.open) o.open(e); leave(e.href); return; } e.click();
}

const unType = () => { const f = document.activeElement; if (f && f.tagName === 'INPUT' && /^(text|)$/.test(f.type)) f.blur(); };   // a code box with the cursor in it must not hold the controller up

// ---------------------------------------------------------------- once a picture
function tick() {
  requestAnimationFrame(tick); ticks++; const L = read(), R = root(), now = performance.now(), dt = Math.min(50, now - lastTick), E = new Uint8Array(ALL); let any = false, x = 0, y = 0, ry = 0, held = false;
  for (const [k, s] of seen) {
    for (let i = 0; i < ALL; i++) { if (s.held[i]) held = true; if (s.held[i] && !s.prev[i] && !s.ignore[i]) { E[i] = 1; any = true; } s.prev[i] = s.held[i]; }
    const g = L[k], a = g.axes, on = (i) => (s.held[i] && !s.ignore[i] ? 1 : 0); let sx = on(15) - on(14), sy = on(13) - on(12);
    if (!sx && !sy) { const lim = dirWas ? 0.35 : 0.55, ax = a[0] || 0, ay = a[1] || 0; if (Math.abs(ay) >= Math.abs(ax)) sy = Math.abs(ay) > lim ? Math.sign(ay) : 0; else sx = Math.abs(ax) > lim ? Math.sign(ax) : 0; }
    if (sx || sy) { x = sx; y = sy; } if (Math.abs(a[3] || 0) > 0.25) ry = a[3];
  }
  lastTick = now;
  if (going) { if (!held || now > goAt) { const u = going; going = ''; location.href = u; } return; }
  if (any && o.sound) o.sound();   // sound the browser held back: ask again at every press
  if (!R) { if (any || x || y) shown = true; lastRoot = null; centre = true; dirWas = ''; if (o.own && o.own() && (any || x || y)) { if (o.used) o.used(); unType(); } return; }
  if (R !== lastRoot) { const from = lastRoot, back = from && kept.get(R); if (from) kept.set(from, [key, at]); for (const e of document.querySelectorAll('.padsel')) e.classList.remove('padsel'); [key, at] = back || ['', -1]; centre = true; if (!from) { quietTill = now + (box ? 0 : 300); lastRoot = R; choose(R, current(R, items(R)), false); return; } lastRoot = R; }
  if (now < quietTill) { E.fill(0); any = false; }
  const c = cls(R), dir = x || y ? `${x},${y}` : ''; if (centre) { if (!dir) centre = false; } let go = 0;   // (the wait for a repeat is counted in pictures, so a slow change, such as the graphics, is not taken for a held stick)
  if (!centre) { if (!dir) { rep = 0; again = false; } else if (dir !== dirWas) { go = 1; rep = 400; again = true; } else if (again && (rep -= dt) <= 0) { go = 1; rep = 130; } } dirWas = dir;
  const use = any || go; if (use) { if (o.used) o.used(); unType(); }
  if (use && !shown) { shown = true; if (c === 'padsel' && (go || E[A])) { choose(R, current(R, items(R)), true); return; } }   // the first press only lights the highlight up
  if (E[A]) press(R); else if (E[B]) { if (box) box.close(); else if (o.back) o.back(R); } else if (E[START]) { if (!box && !(o.start && o.start(R))) press(R); } else if (E[X] && (box || o.del)) { if (box) box.del(); else o.del(R); } else if (go) step(R, x, y);
  if (ry && !box) { const s = scroller(R); if (s) s.scrollTop += ry * 14; }
  const R2 = root(); if (R2 && R2 === lastRoot && shown) { const I = items(R2), e = current(R2, I); if (e && !e.classList.contains(cls(R2))) choose(R2, e); }
}
const hide = () => { if (!shown) return; shown = false; for (const e of document.querySelectorAll('.padsel')) e.classList.remove('padsel'); };

// ---------------------------------------------------------------- a room code, picked letter by letter
function codePad({ value = '', title = 'Room code', done }) {
  if (box) box.close(); const el = document.createElement('div'), mk = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; if (t === 'button') e.type = 'button'; return e; };
  el.id = 'padcode'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', title); let v = value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  const card = mk('div', 'pc'), out = mk('p', 'pcCode'), grid = mk('div', 'pcGrid'), row = mk('div', 'pcRow'), join = mk('button', 'pcGo', 'Join'), back = mk('button', '', 'Back');
  const paint = () => { out.textContent = v.padEnd(6, '\u00b7'); join.disabled = v.length < 6; };
  const add = (c) => { if (v.length < 6) v += c; paint(); if (v.length === 6) { choose(el, join); } }, del = () => { v = v.slice(0, -1); paint(); };
  for (const c of LETTERS) { const b = mk('button', '', c); b.dataset.k = c; b.onclick = () => add(c); grid.append(b); }
  const d = mk('button', 'pcDel', 'Del'); d.dataset.k = 'del'; d.onclick = del; grid.append(d); join.dataset.k = 'join'; back.dataset.k = 'back';
  const keys = (e) => { if (e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key.toUpperCase(); e.stopImmediatePropagation(); if (k === 'TAB') return; e.preventDefault(); if (k === 'ESCAPE') close(); else if (k === 'BACKSPACE') del(); else if (k === 'ENTER') { if (v.length === 6) join.click(); } else if (k.length === 1 && LETTERS.includes(k)) add(k); };
  const close = () => { removeEventListener('keydown', keys, true); el.remove(); box = null; };
  join.onclick = () => { const c = v; close(); done(c); }; back.onclick = close; row.append(join, back); card.append(mk('h2', '', title), out, grid, row, mk('p', 'pcHint', 'A picks a letter. X deletes. B goes back.')); el.append(card); document.body.append(el);
  addEventListener('keydown', keys, true); paint(); box = { el, close, del }; if (v.length === 6) join.setAttribute('data-first', ''); return box;
}

// ---------------------------------------------------------------- to another page: once every button is up, so the next page does not get the press
function leave(url) { going = new URL(url, location.href).href; goAt = performance.now() + 1500; }
// the games page. Only on the web: a copy running at home has no games page beside it
const HUB = /\.github\.io$/i.test(location.hostname) ? '/games/' : '';
function hubButton(b) { b.hidden = !HUB; b.onclick = () => leave(HUB); return b; }
const padShown = () => shown;
const padFocus = (e) => { const R = root(); if (R && e) choose(R, e, true); };

// opt: root() the menu that is up, or null; start(R) returns true if it did something, otherwise Menu (Start) is the same as A; own() true while the game's own menu code reads the controller; back(R);
//   change(e, d, R) left / right on a value; edit(input); used() the controller was used; sound() wake the sound; cls(R) the
//   highlight's class; domFocus: the page's own focus follows
function padNav(opt) {
  o = opt; if (navigator.getGamepads) { try { navigator.getGamepads = forGame; } catch { Object.defineProperty(navigator, 'getGamepads', { value: forGame, configurable: true }); } }
  addEventListener('mousedown', hide, true); addEventListener('mousemove', (e) => { if (Math.abs(e.movementX) + Math.abs(e.movementY) > 3) hide(); }); addEventListener('keydown', () => { if (!box) hide(); }, true);
  for (const t of ['pointerup', 'keydown', 'touchend', 'click']) addEventListener(t, () => { if (o.sound) o.sound(); }, true);
  addEventListener('focus', () => { resync = true; }); document.addEventListener('visibilitychange', () => { resync = true; }); addEventListener('pageshow', (e) => { if (e.persisted) { going = ''; resync = true; } });
  requestAnimationFrame(tick);
}

// ---------------------------------------------------------------- the games page itself: choose a card, A opens it
const cards = [...document.querySelectorAll('.card')], LAST = 'hub.last';
try { const u = sessionStorage.getItem(LAST), c = cards.find((x) => x.href === u); if (c) c.setAttribute('data-first', ''); } catch { /* no matter */ }
for (const c of cards) c.addEventListener('click', () => { try { sessionStorage.setItem(LAST, c.href); } catch { /* no matter */ } });
padNav({ root: () => document.querySelector('.cards'), centre: true, open: (e) => { try { sessionStorage.setItem(LAST, e.href); } catch { /* no matter */ } } });

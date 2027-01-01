// Everything missions 2 and 3 add to the fight: rocks that drift at the ship, Drovers that steer them, the Grindstone and its knots,
// the supply shuttles, and the Toll: Jackals, tugs, mines and the Bailiff. Rules only, no drawing. b is always the Battle.
// Numbers that set how hard each is are in the specs here. pays: counts as a shot-down enemy. solid: you bump into it. big: gets a full bracket.
import { Vector3, Quaternion, Euler } from './three.js';
import { Ship, lead } from './ship.js';
import { LARK, RAIDER } from './specs.js';
import { hullDist, hullNormal, BAY } from './hull.js';
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), _a = V(), _b = V(), _c = V(), _l = V(), _n = V(), _q = new Quaternion(), UP = V(0, 1, 0), F = V(0, 0, -1);
// In mission 2 everything that sits on or behind a rock goes down to two short bursts (6 bolts of 6.2 each) or one lance (190), so one pass is enough. radius is how near a shot must come, not what you bump into.
export const ROCK = { kind: 'rock', name: 'Rock', hp: 70, speed: 0, turn: 0, radius: 50, points: 40, solid: 1, stone: 1, col: 'gold' };
export const FIRE = { kind: 'fire', name: 'Fuel rock', hp: 36, speed: 0, turn: 0, radius: 42, points: 120, solid: 1, stone: 1, col: 'fuel', big: 1 };
export const BOULDER = { kind: 'boulder', name: 'Boulder', hp: 1, speed: 0, turn: 0, radius: 78, points: 0, solid: 1, stone: 1, armour: 1 };
export const DROVER = { kind: 'drover', name: 'Drover', hp: 74, speed: 36, turn: 0.5, radius: 26, points: 400, big: 1, pays: 1, alien: 1, boom: 3.2 };
export const KNOT = { kind: 'knot', name: 'Knot', hp: 72, speed: 0, turn: 0, radius: 38, points: 250, big: 1, alien: 1, boom: 2.6, still: 1 };
export const JACKAL = { kind: 'jackal', name: 'Jackal', hp: 58, speed: 165, turn: 1.3, radius: 10, points: 150, pays: 1, wing: 1, fires: 1 };
export const TUG = { kind: 'hook', name: 'Tug', hp: 430, speed: 105, turn: 0.8, radius: 15, points: 400, big: 1, pays: 1, boom: 2.6 };
export const MINE = { kind: 'mine', name: 'Mine', hp: 14, speed: 0, turn: 0, radius: 13, points: 30, boom: 1.8 };
export const GUN = { kind: 'gun', name: 'Gun', hp: 190, speed: 0, turn: 0, radius: 13, points: 250, big: 1, boom: 2 };
export const ENGINE = { kind: 'engine', name: 'Engine', hp: 130, speed: 0, turn: 0, radius: 8, points: 200, big: 1, boom: 1.6 };
export const SHUTTLE = { kind: 'shuttle', name: 'Shuttle', hp: 320, speed: 50, turn: 0.55, radius: 15 };
export const GUNS_AT = [[-31, 17, -52], [31, 17, -52], [-31, 19, 30], [31, 19, 30]];   // on the Bailiff. Same numbers as GUNS in blender/ships2.py
const away = (p, n) => hullNormal(p, n);
// ---------------------------------------------------------------- what you bump into: the same model, place, turn and size as the picture (main.js, spawn). See solid.js
const LOOKS = { fire: ['fire', 1], drover: ['drover', 1.6], knot: ['knot', 1.3], rake: ['rake', 1], hook: ['hook', 1], shuttle: ['shuttle', 1], bailiff: ['bailiff', 1] }, _e = new Euler(), _q2 = new Quaternion();
/** the solid of a ship or a rock that can be shot, or null for the small ones */
export function solidOf(s) { if (s.skin) { s.skin.q.copy(s.q); if (s.bank || s.nod) s.skin.q.multiply(_q2.setFromEuler(_e.set(s.nod, 0, s.bank))); return s.skin; } const K = s.spec.kind, L = K === 'rock' || K === 'boulder' ? ['rock' + s.look, s.spec.radius * 0.95] : LOOKS[K] && (K === 'fire' ? ['fire', s.spec.radius] : LOOKS[K]); if (!L) return null; s.skin = { form: L[0], p: s.pos, q: s.q.clone(), size: L[1], stone: !!s.spec.stone, v: s.vel }; return solidOf(s); }
/** a big rock keeps turning slowly, and the picture turns with it */
const roll = (r, dt) => { r.turn[1] += dt * r.spin; r.q.setFromEuler(_e.set(...r.turn)); };
/** the great hollow rock: Old Tom in mission 1, the Anvil in mission 2 */
export const greatRock = (p, r, size, spin) => ({ p, r, form: 'rock0', size, q: new Quaternion(), turn: [0, 0, 0], spin, stone: true, great: true });
// ---------------------------------------------------------------- the belt
/** will this rock, going as it goes now, strike the ship? */
export const hits = (e) => { if (e.vel.z <= 0) return false; const t = (-640 - e.pos.z) / e.vel.z; if (t < 0) return hullDist(e.pos) < e.spec.radius + 40; return Math.hypot(e.pos.x + e.vel.x * t, e.pos.y + e.vel.y * t) < 118 + e.spec.radius; };
export function rock(b, kind, at, r, o = {}) { return b.spawn(kind, at, F, { spec: { radius: r, hp: kind.hp * (kind === ROCK ? Math.min(1, r / 50) : 1) }, drift: V(), look: 1 + ((r * 7) | 0) % 3, axis: V(b.rnd() - 0.5, b.rnd() - 0.5, b.rnd() - 0.5).normalize(), spin: 0.05 + b.rnd() * 0.12, ...o }); }
function drift(b, e, dt) {
  e.prev.copy(e.pos); e.age += dt; e.vel.copy(e.drift); if (!e.by) e.vel.z += b.flow; e.pos.addScaledVector(e.vel, dt); if (e.axis) e.q.premultiply(_q.setFromAxisAngle(e.axis, e.spin * dt)); if (e.spec.armour) return;
  e.stray = !hits(e); const d = hullDist(e.pos);
  if (d < e.spec.radius * 0.7) { b.harm(e.chip ? 10 : 30 + e.spec.radius * 0.7, 'rock', e); b.on('strike', e); b.on('crumble', { p: e.pos, r: e.spec.radius, v: V() }); b.drop(e); } else if (e.pos.z > 1500 || e.pos.length() > 6500) b.drop(e);
}
/** a broken rock: big ones split into three that fly apart; fuel goes up and takes its neighbours with it */
export function broken(b, e) {
  const R = e.spec.radius; if (e.spec.kind === 'fire') { b.blast(e.pos, 400, 320, 150, 34); return; } if (R < 30) return;
  const a0 = b.rnd() * 6.28; for (let i = 0; i < 3; i++) { const a = a0 + i * 2.09, d = V(Math.cos(a), Math.sin(a), (b.rnd() - 0.5) * 0.6); rock(b, ROCK, e.pos.clone().addScaledVector(d, R * 0.5), R * 0.36, { chip: 1, drift: d.clone().multiplyScalar(26 + b.rnd() * 30), spin: 0.6 + b.rnd() }); }
}
/** a Drover with its boulder. aim: the place on the ship it is heading for */
export function drover(b, at, aim, k = 1) { const dir = aim.clone().sub(at).normalize(), L = rock(b, BOULDER, at.clone(), 78, { drift: V(), spin: 0.08, mute: true }), e = b.spawn(DROVER, at.clone().addScaledVector(dir, -104), dir, { load: L, aim, k, shotT: 3 + b.rnd() * 2 }); L.by = e; return e; }
function drove(b, e, dt) {
  const L = e.load, P = b.player; if (!L) { _a.copy(e.want).addScaledVector(away(e.pos, _n), 0.4); e.steer(_a, dt, 190, 0.9); e.goneT += dt; if (e.goneT > 9) b.drop(e); return; }
  _a.copy(e.aim).sub(L.pos).normalize(); const sp = e.spec.speed * e.k; L.drift.lerp(_b.copy(_a).multiplyScalar(sp), 1 - Math.exp(-dt * 1.2)); e.prev.copy(e.pos); _b.copy(L.pos).addScaledVector(_a, -(L.spec.radius + 27 + Math.sin(b.t * 1.3 + e.k * 9) * 1.5)); e.vel.copy(_b).sub(e.pos).divideScalar(Math.max(dt, 1e-3)); if (e.vel.length() > 300) e.vel.copy(L.drift); e.pos.copy(_b); _q.setFromUnitVectors(F, _a); e.q.slerp(_q, 1 - Math.exp(-dt * 2)); e.axes();
  for (const r of b.rocks) if (r.v) { const k = L.pos.distanceTo(r.p) - r.r - L.spec.radius - 30; if (k < 0) r.p.addScaledVector(_c.copy(r.p).sub(L.pos).setZ(0).normalize(), Math.min(-k, 90 * dt)); }   // other rocks are nudged out of its way
  if (hullDist(L.pos) < L.spec.radius * 0.75) { b.harm(150, 'rock', L); b.on('strike', L); b.on('crumble', { p: L.pos, r: L.spec.radius, v: V() }); b.drop(L); e.load = null; e.want.copy(_a).negate(); e.goneT = 0; e.st = 'flee'; e.stray = true; return; }
  e.shotT -= dt; if (e.shotT < 0 && b.mode === 'fly' && !b.truce) { const d = e.pos.distanceTo(P.pos); if (d < 950 && _c.copy(P.pos).sub(e.pos).normalize().dot(e.fwd) < 0.72) { spit(b, e, P, 300, 5, 0.03, -1); e.n = (e.n || 0) + 1; e.shotT = e.n % 3 ? 0.28 : 3.2; } else e.shotT = 0.8; }
}
/** one bolt at someone, aimed ahead of them */
function spit(b, e, t, speed, dmg, spread, side, from) { lead(from || e.pos, _n.set(0, 0, 0), speed, t, _l).sub(from || e.pos).normalize(); _l.x += (b.rnd() - 0.5) * spread; _l.y += (b.rnd() - 0.5) * spread; _l.z += (b.rnd() - 0.5) * spread; const k = b.shoot(e, _l.normalize(), speed, dmg, side, 2.4); if (from) { k.p.copy(from); k.o.copy(from); } k.life = 1500 / speed; return k; }
/** the Grindstone: rocks for the collisions in a ring, and knots that turn with it */
export class Wheel {
  constructor(b, z) { this.p = V(330, 40, z); this.a = 0; this.open = 0; this.v = 0; this.broke = false; this.n = 18; this.balls = Array.from({ length: this.n }, (_, i) => ({ p: V(), r: 212, half: 0, u: (i + 0.5) / this.n * 6.283, wheel: true }));   // the balls stop shots and steer the others round; you bump into the two halves
    this.halves = ['grinda', 'grindb'].map((form) => ({ form, p: V(), q: new Quaternion(), size: 100, stone: true, v: V(), was: V() })); b.rocks.push(...this.balls); this.knots = []; this.q = new Quaternion(); this.place(); }
  add(b, ang, R, z, out) { const e = b.spawn(KNOT, V(), F, { wheel: this, at: V(Math.cos(ang) * R, Math.sin(ang) * R, z), out: out === 'in' ? V(-Math.cos(ang), -Math.sin(ang), 0) : V(-Math.cos(ang) * 0.5, -Math.sin(ang) * 0.5, out).normalize(), shotT: 2 + b.rnd() * 3, inside: out === 'in' }); this.knots.push(e); return e; }
  place() { this.q.setFromAxisAngle(_a.set(0, 0, 1), this.a); for (const s of this.balls) { s.p.set(Math.cos(s.u) * 450, Math.sin(s.u) * 450, 0); const h = s.p.x > 0 ? 1 : -1; s.p.applyQuaternion(this.q).add(this.p); s.p.addScaledVector(_a.set(h, 0, 0).applyQuaternion(this.q), this.open); } this.halves.forEach((s, i) => { s.p.set(i ? -this.open : this.open, 0, 0).applyQuaternion(this.q).add(this.p); s.q.copy(this.q); if (this.broke) s.q.multiply(_q.setFromAxisAngle(UP, (i ? 1 : -1) * Math.min(0.5, this.open * 0.0006))); }); }
  step(b, dt) { if (!this.broke) this.a += dt * 0.012; else if (this.go) { this.v = Math.min(95, this.v + dt * 34); this.open += this.v * dt; if (this.open > 620) this.v = Math.max(0, this.v - dt * 80); } this.p.z += b.flow * dt; for (const s of this.halves) s.was.copy(s.p); this.place(); if (dt > 0) for (const s of this.halves) s.v.copy(s.p).sub(s.was).divideScalar(dt); }
}
function knot(b, e, dt) { const W = e.wheel, P = b.player; e.prev.copy(e.pos); e.pos.copy(e.at).applyQuaternion(W.q).add(W.p); e.vel.set(0, 0, b.flow); _q.setFromUnitVectors(F, _a.copy(e.out).applyQuaternion(W.q)); e.q.copy(_q); e.axes(); if (e.age === 0) e.prev.copy(e.pos); e.age += dt; e.shotT -= dt; if (e.shotT < 0 && b.mode === 'fly') { const d = e.pos.distanceTo(P.pos); if (d < 800 && _c.copy(P.pos).sub(e.pos).normalize().dot(e.fwd) > 0) spit(b, e, P, 280, 5, 0.03, -1); e.shotT = 1.5 + b.rnd() * 2; } }
// ---------------------------------------------------------------- the shuttles
export function shuttle(b, n, at, dir, route) { const s = new Ship({ ...SHUTTLE }); s.n = n; s.name = `Shuttle ${n}`; s.place(at.x, at.y, at.z, dir); s.route = route; s.leg = 0; s.st = 'dock'; s.hitT = -9; b.friends.push(s); b.on('friend', s); return s; }
export const DOCK = V(0, BAY.y, 60);
function convoy(b, s, dt) {
  if (s.st === 'dock') { s.prev.copy(s.pos); s.vel.set(0, 0, 0); return; } if (s.st === 'held') return; if (s.st === 'dead') { s.prev.copy(s.pos); s.vel.multiplyScalar(1 - dt * 0.6); s.pos.addScaledVector(s.vel, dt); s.turn(F, dt * 0.06); s.axes(); return; }
  const to = s.route[s.leg]; if (!to) { b.friends.splice(b.friends.indexOf(s), 1); b.safeHome++; s.st = 'home'; b.on('shuttlehome', s); b.on('unfriend', s); return; }
  _a.copy(to).sub(s.pos); const d = _a.length(), last = s.leg === s.route.length - 1; if (d < (last ? 26 : 60)) { s.leg++; return; }
  let sp = s.spec.speed * (s.fast || 1); s.wait = false; if (s.st === 'go') { for (const m of b.foes) if (m.spec.kind === 'mine' && m.pos.distanceTo(s.pos) < 430) { sp = 0; s.wait = true; break; } for (const o of b.friends) if (o !== s && o.st !== 'dead' && o.n < s.n && o.leg === s.leg && o.pos.distanceTo(s.pos) < 110 && _b.copy(o.pos).sub(s.pos).dot(s.fwd) > 0) sp = Math.min(sp, 22); if (s.leg >= s.route.length - 2) sp = Math.min(sp, 40); }
  s.steer(_a, dt, sp, s.spec.turn); if (s.st === 'ram' && hullDist(s.pos) < 20) { b.friends.splice(b.friends.indexOf(s), 1); b.stolen++; b.harm(190, 'ram', s); b.on('boom', { p: s.pos, size: 5, v: V() }); b.on('crash', s); b.on('unfriend', s); for (const e of [...b.foes]) if (e.on === s) b.drop(e); }
}
export function hurtShuttle(b, s, d, mine) { s.hitT = b.t; if (s.done) return; if (mine) { s.hp = Math.max(40, s.hp - d * 0.5); b.on('careful', s); return; } s.hp -= d * (s.st === 'held' || s.st === 'ram' || s.st === 'dead' ? 0 : b.hard ? 1.2 : 0.8); b.on('shuttlehit', s); if (s.hp > 0) return; b.friends.splice(b.friends.indexOf(s), 1); b.stolen++; b.on('boom', { p: s.pos, size: 3.4, v: s.vel }); b.on('shuttlelost', s); b.on('unfriend', s); for (const e of b.foes) if (e.prey === s) { e.prey = null; } }
// ---------------------------------------------------------------- the Toll
function jackal(b, e, dt) {
  const P = b.player, H = b.harker; e.cool -= dt; e.stT += dt; e.jinkT = (e.jinkT || 0) - dt; if (e.st === 'parade') { _a.copy(e.post).sub(e.pos); const d = _a.length(); e.steer(d > 150 ? _a : _b.copy(e.fwd).addScaledVector(e.right, 0.7), dt, 46, 0.6); return; }
  // the roll: when your guns are on it, it throws itself sideways, then flies straight for a while
  if (e.jinkT < 0 && b.mode === 'fly' && P.firing && _a.copy(e.pos).sub(P.pos).length() < 750 && _a.normalize().angleTo(P.fwd) < 0.13) { e.jinkT = b.hard ? 2.3 : 3.1; e.roll = 0.62; e.side = b.rnd() < 0.5 ? -1 : 1; b.on('jink', e); }
  let t = e.goal === 'player' && b.mode === 'fly' ? P : e.goal === 'harker' ? H : null; if (e.goal === 'shuttle') { if (!e.prey || !b.friends.includes(e.prey) || ['ram', 'dead', 'dock'].includes(e.prey.st)) e.prey = b.friends.filter((s) => s.st === 'go' || s.st === 'held').sort((p, q) => p.pos.distanceTo(e.pos) - q.pos.distanceTo(e.pos))[0] || null; t = e.prey; if (!t) e.goal = 'player'; }
  if (e.st === 'run') {
    if (!t && (!e.point || e.pointT < b.t)) { const a = b.rnd() * 6.28; e.point = V(Math.cos(a) * 100, Math.sin(a) * 90, [-500, -150, 120, 430][(b.rnd() * 4) | 0]); e.pointT = b.t + 18; } lead(e.pos, e.vel, RAIDER.bolt + e.speed, t || { pos: e.point, vel: _n.set(0, 0, 0) }, _l); const at = t ? t.pos : e.point, d = e.pos.distanceTo(at); _a.copy(_l).sub(e.pos).normalize(); const off = _a.angleTo(e.fwd); _b.copy(_a).addScaledVector(e.off, d > 500 ? 0.35 : 0); e.steer(b.avoid(e, _b, 80), dt, t === P && d < 500 ? 145 : e.spec.speed, e.spec.turn);
    if (off < 0.18 && d < 700 && e.cool < 0 && !b.truce) { e.burst = (e.burst || 0) + 1; e.cool = 0.12; if (e.burst > 3) { e.burst = 0; e.cool = 1.5 + b.rnd() * 1.5; } const sp = t === P ? 0.024 : 0.03; _a.x += (b.rnd() - 0.5) * sp; _a.y += (b.rnd() - 0.5) * sp; _a.z += (b.rnd() - 0.5) * sp; b.shoot(e, _a.normalize(), RAIDER.bolt + e.speed, t && t.route ? 7 : RAIDER.dmg, -2, 2.6); }
    e.seekT -= dt; if (e.seekT < 0) { e.seekT = 3; if (t === P && b.mode === 'fly' && !b.truce && d > 350 && d < 1100 && off < 0.5 && !b.seekers.some((m) => m.on)) { e.seekT = 15 + b.rnd() * 8; const m = b.launch(e, P); if (m) b.on('incoming', m); } }
    if (d < 130 || e.stT > 13) { e.st = 'break'; e.stT = 0; e.len = 1.8 + b.rnd() * 1.6; e.want.copy(e.fwd).multiplyScalar(0.5).addScaledVector(e.right, b.rnd() < 0.5 ? -1 : 1).addScaledVector(e.up, b.rnd() * 1.2 - 0.4); }
  } else { _b.copy(e.want); e.steer(b.avoid(e, _b, 130), dt, e.spec.speed * 1.1); if (e.stT > e.len) { e.st = 'run'; e.stT = 0; e.off.set(b.rnd() - 0.5, b.rnd() - 0.5, b.rnd() - 0.5); } }
  if (e.roll > 0) { e.roll -= dt; const k = 1 - Math.max(0, e.roll) / 0.62; e.pos.addScaledVector(e.right, e.side * 150 * Math.sin(k * 3.14) * dt); e.vel.addScaledVector(e.right, e.side * 150 * Math.sin(k * 3.14)); e.bank = -e.side * 6.283 * k; if (e.roll <= 0) e.bank = 0; }
}
function tug(b, e, dt) {
  e.stT += dt; const s = e.prey; if (e.hold) { e.steer(_a.copy(e.fwd), dt, 30, 0.2); return; } if (e.st === 'parade') { e.prev.copy(e.pos); e.vel.set(0, 0, 0); return; }
  if (e.st === 'tow') {
    if (!s || !b.friends.includes(s)) { e.st = 'run'; e.prey = null; return; } _a.copy(e.lair).sub(e.pos).normalize(); e.steer(b.avoid(e, _a, 90), dt, 38, 0.4); s.prev.copy(s.pos); s.pos.copy(e.pos).addScaledVector(e.fwd, 33); s.q.slerp(_q.copy(e.q), 1 - Math.exp(-dt * 2)); s.axes(); s.vel.copy(e.vel);
    if (e.stT > (b.hard ? 30 : 38)) { b.friends.splice(b.friends.indexOf(s), 1); b.stolen++; b.on('stolen', s); b.on('unfriend', s); e.st = 'gone'; e.stT = 0; e.stray = true; } return;
  }
  if (e.st === 'gone') { e.steer(_a.copy(e.fwd), dt, 400, 0.5); if (e.stT > 7) b.drop(e); return; }
  if (!s || !b.friends.includes(s) || s.st !== 'go') { e.prey = b.friends.filter((x) => x.st === 'go' && x.leg < x.route.length - 2 && !b.foes.some((o) => o !== e && o.prey === x && o.spec.kind === 'hook')).sort((p, q) => p.pos.distanceTo(e.pos) - q.pos.distanceTo(e.pos))[0] || null; if (!e.prey) { _a.set(Math.cos(b.t * 0.2) * 900, 500, Math.sin(b.t * 0.2) * 900 - 500).sub(e.pos); e.steer(b.avoid(e, _a.normalize(), 120), dt, 80); } return; }
  _a.copy(s.pos).addScaledVector(s.vel, 0.5).sub(e.pos); const d = _a.length(); e.steer(_a, dt, clamp(d * 0.6, 62, e.spec.speed), d < 220 ? 2 : e.spec.turn); if (d < 44) { e.st = 'tow'; e.stT = 0; s.st = 'held'; b.on('hooked', { e, s }); }
}
function mine(b, e, dt) {
  const P = b.player; e.prev.copy(e.pos); e.turn(UP, dt * 0.5); e.vel.set(0, 0, 0); const d = e.pos.distanceTo(P.pos); if (e.st !== 'wake' && d < 150 && b.mode === 'fly') { e.st = 'wake'; e.stT = 0; b.on('wake', e); }
  if (e.st === 'wake') { e.stT += dt; _a.copy(P.pos).sub(e.pos).normalize(); e.vel.copy(_a).multiplyScalar(95); e.pos.addScaledVector(e.vel, dt); if (d < 26 || e.stT > 5) b.hurt(e, 999, 0); }
}
/** parts bolted to something bigger: the Bailiff's guns and engines, a shuttle's engines */
function part(b, e, dt) {
  const S = e.on; e.prev.copy(e.pos); e.pos.copy(e.at).applyQuaternion(S.q).add(S.pos); e.vel.copy(S.vel); if (e.age === 0) e.prev.copy(e.pos); e.age += dt; if (e.spec.kind !== 'gun') return;
  const P = b.player, d = e.pos.distanceTo(P.pos); e.up.set(0, 1, 0).applyQuaternion(S.q); _a.copy(P.pos).sub(e.pos).normalize(); const near = b.mode === 'fly' && d < 1000 && _a.dot(e.up) > -0.25; let t = near ? P : null;
  e.aimAt = e.aimAt || V(0, 0, -1).applyQuaternion(S.q); if (near) lead(e.pos, _n.set(0, 0, 0), 430, P, _l).sub(e.pos).normalize(); else _l.set(0, 0, e.pos.z * 0.4).sub(e.pos).normalize(); e.aimAt.lerp(_l, 1 - Math.exp(-dt * 2.4)).normalize(); e.cool -= dt; const reach = near ? true : hullDist(e.pos) < 1200;
  if (e.cool < 0 && reach && !b.truce && e.aimAt.dot(_l) > 0.985) { e.n = (e.n || 0) + 1; e.cool = e.n % 6 ? 0.17 : 1.7 + b.rnd() * 1.6; const k = b.shoot(e, _l.copy(e.aimAt), 430, near ? 6 : 5, -2, 2.6); k.p.copy(e.pos).addScaledVector(e.up, 6).addScaledVector(e.aimAt, 18); k.o.copy(k.p); k.life = 1500 / 430; }
}
/** the Bailiff itself. It cannot be hurt as a whole: only its guns and engines can */
export class Bailiff extends Ship {
  constructor(b, at, dir) { super({ kind: 'bailiff', name: 'Bailiff', hp: 1, turn: 0.28, radius: 40 }); this.place(at.x, at.y, at.z, dir); this.st = 'parade'; this.stT = 0; this.balls = [-78, -40, 0, 40, 78].map((z) => ({ p: V(), r: 27, z, metal: true })); b.rocks.push(...this.balls); b.boss = this; b.on('friend', this); this.follow(); }
  follow() { for (const s of this.balls) s.p.set(0, 0, s.z).applyQuaternion(this.q).add(this.pos); }
  arm(b) { this.guns = GUNS_AT.map((g) => b.spawn(GUN, this.pos, F, { on: this, at: V(...g), cool: 2 + b.rnd() * 3 })); }
  motors(b) { this.eng = [-1, 1].map((s) => b.spawn(ENGINE, this.pos, F, { on: this, at: V(s * 34, -4, 88), spec: { radius: 17, hp: 300, boom: 3.4 } })); }
  step(b, dt) {
    this.stT += dt; const st = this.st; if (st === 'parade' || st === 'dead') { this.prev.copy(this.pos); this.vel.multiplyScalar(1 - dt * 0.5); if (st === 'parade') this.vel.set(0, 0, 0); this.pos.addScaledVector(this.vel, dt); this.speed = this.vel.length(); }
    else if (st === 'leave') this.steer(_a.copy(this.away), dt, 520, 0.6);
    else if (st === 'press') { const to = this.path[this.leg % this.path.length]; _a.copy(to).sub(this.pos); if (_a.length() < 150) this.leg++; this.steer(_a, dt, 70, this.spec.turn); }   // up and down beside the ship, guns to the side
    else if (st === 'run') this.steer(_a.copy(this.away), dt, 92, 0.3); this.follow();
  }
  off(b) { b.rocks.splice(0, b.rocks.length, ...b.rocks.filter((r) => !this.balls.includes(r))); b.on('unfriend', this); b.boss = null; for (const e of [...b.foes]) if (e.on === this) b.drop(e); }
}
export const ACT = { rock: drift, fire: drift, boulder: drift, drover: drove, knot, jackal, hook: tug, mine, gun: part, engine: part };
export function friendsStep(b, dt) { for (const s of [...b.friends]) convoy(b, s, dt); if (b.boss) b.boss.step(b, dt); if (b.wheel) b.wheel.step(b, dt); if (b.anvil) b.anvil.p.z += b.flow * dt; for (const r of b.loose) if (r.belt) { r.p.z += b.flow * dt; if (r.p.z > BELT * 0.38) r.p.z -= BELT; } for (const r of b.rocks) if (r.spin) roll(r, dt); for (const r of b.rocks) if (r.v) { r.p.addScaledVector(r.v, dt * (b.flow / 30)); if (r.p.z > r.wrap[1]) r.p.z -= r.wrap[1] - r.wrap[0]; } }
/** ---- looking, not shooting: hold your nose on a ship until the ring fills */
export function scan(b, dt) { const P = b.player; b.scanOn = null; if (b.mode !== 'fly') return; let best = 0.2; for (const s of b.scans) if (!s.done) { const d = s.ship.pos.distanceTo(P.pos); if (d > 1150) continue; const off = _a.copy(s.ship.pos).sub(P.pos).normalize().angleTo(P.fwd); if (off < best + s.ship.spec.radius / d) { best = off; b.scanOn = s; } } for (const s of b.scans) if (!s.done) { if (s === b.scanOn) { s.k += dt / 1.2; if (s.k >= 1) { s.done = true; b.on('scanned', s); } } } }
// ---------------------------------------------------------------- what is scattered about in each mission: { p, r, v (drifts), wrap, look, shape, turn } . Same list for the picture and for the collisions
export const DEPOT = { p: V(2350, 130, -2150), yaw: 0.9 };
export function scenery(n) {
  let seed = 11 * n + 4; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, L = [];
  if (n === 2) for (let i = 0; i < 64; i++) { const a = rnd() * 6.283, r = 34 + rnd() ** 2 * 150, R = 440 + r * 1.3 + rnd() ** 0.8 * 1500; L.push({ p: V(Math.cos(a) * R, Math.sin(a) * R * 0.8, -5200 + (i + rnd()) / 64 * 7800), r, v: V(0, 0, 30), wrap: [-5200, 2600], form: 'rock' + (1 + (i % 3)), size: V(1, 0.8 + rnd() * 0.3, 0.85 + rnd() * 0.35).multiplyScalar(r * 0.93), turn: [rnd() * 6, rnd() * 6, rnd() * 6], spin: 0.02, q: new Quaternion(), stone: true }); for (const r of L) roll(r, 0); }
  if (n === 3) {   // the old depot, as a row of balls: five tanks, the truss, the ring and the landing stage
    const q = new Quaternion().setFromAxisAngle(UP, DEPOT.yaw), at = (x, y, z, r) => L.push({ p: V(x, y, z).applyQuaternion(q).add(DEPOT.p), r, soft: true }); for (const [s, y, r] of [[1, 190, 46], [-1, 190, 46], [1, 88, 46], [-1, 88, 40], [-1, -10, 46]]) at(s * (r + 16), 0, -y, r); for (let y = -240; y <= 240; y += 40) at(0, 0, -y, 21); at(0, 30, -42, 30); for (let k = 0; k < 20; k++) { const a = -0.5 + 4.5 * k / 19; at(Math.cos(a) * 150, Math.sin(a) * 150, 120, 20); } for (let x = -60; x <= 60; x += 30) at(x, -32, 215, 24);
  L.push({ form: 'depot', p: DEPOT.p, q, r: 0, size: 1 }); } return L;
}
// ---- the small drifting stones and boxes. They are only scenery to everyone else, but you can bump into them. [which shape, how many]. rnd: the same run of chance as the picture
export const BELT = 9600; const E3 = (o, rnd) => o.q.setFromEuler(_e.set(rnd() * 6, rnd() * 6, rnd() * 6));
export function pebbles(n, count, rnd) {
  const L = []; if (n === 1) for (let k = 0; k < 3; k++) for (let i = 0; i < ((count / 3) | 0); i++) { const a = rnd() * 6.283, R = 1500 + rnd() * 3800, p = V(Math.cos(a) * R + 400, (rnd() + rnd() + rnd() - 1.5) * 620 - 90, Math.sin(a) * R - 500), s = 2.2 + rnd() ** 4 * 20; if (Math.hypot(p.x, p.y) < 420 && Math.abs(p.z) < 2600) p.x += 900; const o = { form: 'rock' + (k + 4), p, size: V(s, s * (0.7 + rnd() * 0.5), s * (0.8 + rnd() * 0.5)), q: new Quaternion(), stone: true }; E3(o, rnd); L.push(o); }
  if (n === 2) { const N = Math.round(count * 2.2); for (let k = 0; k < 3; k++) for (let i = 0; i < ((N / 3) | 0); i++) { const a = rnd() * 6.283, s = 2 + rnd() ** 5 * 34, R = 300 + s * 2 + rnd() ** 0.7 * 3300, p = V(Math.cos(a) * R, Math.sin(a) * R * 0.42 + (rnd() - 0.5) * 300, rnd() * BELT - BELT * 0.62); if (Math.hypot(p.x, p.y) < 250 + s) p.y += (p.y < 0 ? -1 : 1) * (260 + s); const o = { form: 'rock' + (k + 4), p, size: V(s, s * (0.7 + rnd() * 0.5), s * (0.8 + rnd() * 0.5)), q: new Quaternion(), stone: true, belt: true }; E3(o, rnd); L.push(o); } }
  if (n === 3) for (const [part, form, m, lo, hi, far] of [[0, 'box', 26, 0.9, 1.3, 900], [1, 'box', 22, 0.9, 1.3, 900], [2, 'rock5', 420, 1.5, 9, 4200], [3, 'rock6', 300, 1.5, 7, 4200]]) for (let i = 0; i < m; i++) { const box = form === 'box', a = rnd() * 6.283, R = box ? 190 + rnd() * far : 700 + rnd() * far, p = V(Math.cos(a) * R, (rnd() + rnd() - 1) * (box ? 260 : 700), Math.sin(a) * R); if (box) p.add(DEPOT.p); if (Math.hypot(p.x, p.y) < 420) p.y -= 800; const o = { form, part, p, q: new Quaternion(), stone: !box }; E3(o, rnd); o.size = lo + rnd() ** 3 * (hi - lo); L.push(o); } return L;
}

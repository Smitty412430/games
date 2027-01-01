// The fight: laser guns, the lance, flares, damage, the Gleaners, Harker, the big ship, launching, landing and ejecting.
// Rules only, no drawing. What happens goes out through on(name, data).
import { Vector3, Quaternion } from './three.js';
import { Ship, lead } from './ship.js';
import { LARK, GUNS, LANCE, FLARE, DART, RAKE, DRONE, MARIGOLD, AIM_CONE, FIELD } from './specs.js';
import { hullDist, hullNormal, hullRay, GRIPS, TURRETS, TUBE, BAY } from './hull.js';
import { ACT, friendsStep, hurtShuttle, broken, scan, solidOf } from './kinds.js';
import { solidDist, reach } from './solid.js';
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), _a = new Vector3(), _b = new Vector3(), _c = new Vector3(), _d = new Vector3(), _l = new Vector3(), _n = new Vector3(), _q = new Quaternion(), UP = new Vector3(0, 1, 0), _n2 = new Vector3(), _from = new Vector3(), _to = new Vector3(), _hitN = new Vector3();
const SHIP = [{ form: 'marigold', p: new Vector3(), q: new Quaternion(), size: 1, hull: true }, ...TURRETS.map((t) => ({ form: 'ball', p: t.p.clone().addScaledVector(t.n, 3), q: new Quaternion(), size: 8 }))];   // the Marigold as drawn, fins and guns and all
export const OLD_TOM = { p: new Vector3(980, 70, 930), r: 250 };            // the rock off the engines
const GATES = [1380, 1150, 940, 750, 580, 420, 280, 150].map((z, i) => ({ p: new Vector3(0, BAY.y, z), r: 74 - i * 5.5, hit: 0 }));
export class Battle {
  constructor({ on = () => {}, rnd = Math.random, set = {}, rocks = [], loose = [] } = {}) {
    this.on = on; this.rnd = rnd; this.set = set; this.t = 0; this.foes = []; this.kills = 0; this.score = 0; this.shots = 0; this.hits = 0; this.rocks = rocks; this.loose = loose; this.hull = MARIGOLD.hull; this.hurtK = 1; this.downs = 0; this.shipT = -99; this.lead = new Vector3(); this.leadOn = false; this.wild = false;
    this.flow = 0; this.friends = []; this.boss = this.wheel = null; this.safeHome = this.stolen = this.broken = 0; this.hard = false; this.peace = this.lanceOff = false; this.scans = []; this.scanOn = null; this.soon = []; this.hunts = ['dart', 'jackal'];   // flow: how fast the belt slides past; peace: weapons cold
    this.bolts = Array.from({ length: 420 }, () => ({ on: false, p: new Vector3(), o: new Vector3(), v: new Vector3(), life: 0, dmg: 0, side: 0 })); this.bi = 0;
    this.seekers = Array.from({ length: 14 }, () => ({ on: false, p: new Vector3(), v: new Vector3(), life: 0, target: null, decoy: null }));
    this.flares = Array.from({ length: 40 }, () => ({ on: false, p: new Vector3(), v: new Vector3(), life: 0 }));
    const P = this.player = new Ship(LARK); P.mine = true; this.repair(); this.power(); P.cool = 0; P.lock = 0; P.gun = 0; P.target = null; this.mode = 'wait'; this.modeT = 0;   // wait, tube, fly, trap (being brought in), deck, pod
    const H = this.harker = new Ship({ ...LARK, turn: 1.5, hull: 100 }); H.name = 'Harker'; H.hurt = false; H.job = 'wait'; H.cool = 0; H.slot = new Vector3(26, 4, -34); H.place(30, 20, -1100, new Vector3(0, 0, -1)); this.home = false; this.gates = GATES.map((g) => ({ ...g })); this.gi = 0; this.pod = null; this.tom = { open: false, crack: 0 };
  }
  repair() { const P = this.player; P.hp = LARK.hull; P.shield = LARK.shield; P.alive = true; P.hurtT = 9; P.boostE = 1; P.beam = null; }
  power() { const P = this.player; P.charge = P.lance = P.decoy = 1; P.left = 0; P.rest = 9; P.low = false; P.beam = null; }   // a fresh launch starts full
  /** worth a mark and a shot: alive, and not a rock that will miss or a boulder that cannot be broken */
  hot(e) { return e.alive && !e.stray && !e.mute; }
  get live() { return this.foes.filter((e) => this.hot(e)); }
  count(...kinds) { let n = 0; for (const e of this.foes) if (this.hot(e) && kinds.includes(e.spec.kind)) n++; return n; }
  after(s, f) { this.soon.push({ s, f }); }
  drop(e) { const i = this.foes.indexOf(e); if (i < 0) return; e.alive = false; this.foes.splice(i, 1); if (this.player.target === e) { this.player.target = null; this.player.lock = 0; } this.on('remove', e); }
  /** a big bang: everything near is hurt a moment later, so one sets off the next */
  blast(p, R, dmg, mine, me) { const at = p.clone(), P = this.player; for (const e of [...this.foes]) if (e.alive && !e.spec.armour) { const d = e.pos.distanceTo(at) - e.spec.radius; if (d < R) this.after(0.12 + d / R * 0.45, () => e.alive && this.hurt(e, dmg * (1 - 0.5 * Math.max(0, d) / R), 1)); } if (this.mode === 'fly' && P.pos.distanceTo(at) < mine) this.hit(me, this.player.vel); }
  // ---------------------------------------------------------------- launch
  inTube() { const P = this.player; P.q.identity(); P.speed = 0; P.w.set(0, 0, 0); P.bank = P.nod = 0; P.in.pitch = P.in.yaw = P.in.roll = 0; P.place(0, 0, TUBE.z0); P.vel.set(0, 0, 0); P.target = null; P.lock = 0; this.power(); this.home = false; this.mode = 'wait'; this.modeT = 0; this.ready = false; P.cap = undefined; }
  onDeck() { const P = this.player; this.mode = 'deck'; this.modeT = 0; P.q.identity(); P.speed = P.bank = P.nod = 0; P.place(BAY.stop.x, BAY.stop.y, BAY.stop.z); P.vel.set(0, 0, 0); }
  fire() { if (this.mode !== 'wait') return; this.mode = 'tube'; this.modeT = 0; this.on('launch'); }
  tube(dt) { const P = this.player; P.prev.copy(P.pos); P.speed = Math.min(620, P.speed + 205 * dt); P.pos.z -= P.speed * dt; P.vel.set(0, 0, -P.speed); if (P.pos.z < TUBE.z1 - 4) { this.mode = 'fly'; this.modeT = 0; this.on('out'); } }
  // ---------------------------------------------------------------- landing
  goHome(v = !this.home) { if (this.mode !== 'fly' || v === this.home) return; this.home = v; this.gi = 0; this.staged = false; for (const g of this.gates) g.hit = 0; this.player.cap = undefined; this.on('home', v); }
  landing(dt) {
    const P = this.player, g = this.gates[this.gi]; if (!g) return; const last = this.gates.length, lined = this.gi > 0;
    // the blue marker: first a point well behind the ship, so there is room to turn, then the first square
    if (!lined) { const H = this.homeMark || (this.homeMark = new Vector3()), side = Math.hypot(P.pos.x, P.pos.y - BAY.y); if (!this.staged) { const low = P.pos.z < 820 && Math.abs(P.pos.x) < 420; H.set(low ? (P.pos.x < 0 ? -560 : 560) : 0, low ? P.pos.y * 0.5 : BAY.y, g.p.z + 620); if (P.pos.z > g.p.z + 380 || (side < 200 && P.pos.z > g.p.z + 150 && P.fwd.z < -0.5)) this.staged = true; } else { H.copy(g.p); if (P.pos.z < g.p.z - 60 || (P.pos.z < g.p.z + 90 && side > 200)) this.staged = false; } }
    P.cap = lined ? clamp(70 + (P.pos.z - 60) * 0.09, 78, 175) : undefined;
    if (lined && this.set.help !== false) {   // landing help: the nose is drawn gently towards the next square
      _a.copy(g.p).sub(P.pos); _a.z -= 60; _a.normalize(); const k = 0.9; P.in.yaw = clamp(P.in.yaw + clamp(_a.dot(P.right) * 3.2, -k, k), -1, 1); P.in.pitch = clamp(P.in.pitch + clamp(_a.dot(P.up) * 3.2, -k, k), -1, 1);
    }
    const into = P.vel.z < -20;
    if (P.prev.z > g.p.z && P.pos.z <= g.p.z && into) {
      const ok = Math.max(Math.abs(P.pos.x - g.p.x), Math.abs(P.pos.y - g.p.y)) < g.r * 1.1;
      if (ok || lined) { g.hit = ok ? 1 : -1; this.gi++; this.on('gate', { ok, n: this.gi }); if (this.gi === last) { if (Math.hypot(P.pos.x, P.pos.y - BAY.y) < 62) return this.trap(); this.around(); } }
    }
    if (lined && (Math.hypot(P.pos.x, P.pos.y - BAY.y) > 330 || P.pos.z > 2300 || (P.fwd.z > 0.35 && P.pos.z < 1500))) this.around();
  }
  around() { this.gi = 0; this.staged = false; for (const g of this.gates) g.hit = 0; this.player.cap = undefined; this.on('around'); }
  trap() { const P = this.player; this.mode = 'trap'; this.modeT = 0; this.from = { p: P.pos.clone(), q: P.q.clone(), v: Math.max(60, P.speed) }; P.in.pitch = P.in.yaw = P.in.roll = 0; P.target = null; P.lock = 0; P.beam = null; this.on('trap'); }
  trapStep(dt) {   // the deck takes hold and sets you down
    const P = this.player, F = this.from, D = 4.4, t = Math.min(1, this.modeT / D); P.prev.copy(P.pos); const e = 1 - (1 - t) ** 2.1, s = t * t * (3 - 2 * t), lo = clamp((t - 0.45) / 0.5, 0, 1), L = lo * lo * (3 - 2 * lo);
    P.pos.set(F.p.x * (1 - s), F.p.y + (BAY.y + 2 - F.p.y) * clamp(t * 2.2, 0, 1) + (BAY.stop.y - BAY.y - 2) * L, F.p.z + (BAY.stop.z - F.p.z) * e); P.q.copy(F.q).slerp(_q.identity(), clamp(t * 1.8, 0, 1)); P.axes(); P.vel.copy(P.pos).sub(P.prev).divideScalar(Math.max(dt, 1e-3)); P.speed = P.vel.length(); P.bank *= 0.9; P.nod *= 0.9;
    if (!F.touch && t > 0.9) { F.touch = true; this.on('touch'); } if (t >= 1) { this.mode = 'deck'; this.modeT = 0; P.speed = 0; P.vel.set(0, 0, 0); this.home = false; P.cap = undefined; this.repair(); this.on('landed'); }
  }
  // ---------------------------------------------------------------- shot down
  bail(why) {
    const P = this.player; if (this.mode !== 'fly') return; P.alive = false; P.beam = null; this.downs++; this.home = false; P.cap = undefined; this.on('boom', { p: P.pos, size: 1.5, v: P.vel }); this.mode = 'pod'; this.modeT = 0; P.trigger = false;
    hullNormal(P.pos, _n); const v = P.up.clone().multiplyScalar(22).addScaledVector(P.vel, 0.16).addScaledVector(_n, 12); this.pod = { p: P.pos.clone().addScaledVector(P.up, 4), v, q: P.q.clone(), r: new Ship({ hp: 1, turn: 2.4 }), stage: 0, t: 0 };
    const R = this.pod.r, out = _a.copy(P.pos).sub(_b.set(0, 0, 0)).normalize(); R.speed = 190; _c.copy(P.pos).addScaledVector(P.right, 260).addScaledVector(P.up, 90).addScaledVector(out, 380); if (hullDist(_c) < 60) _c.addScaledVector(out, 300); R.place(_c.x, _c.y, _c.z, _b.copy(P.pos).sub(_c)); for (const m of this.seekers) m.on = false; this.on('down', { why });
  }
  podStep(dt) {
    const O = this.pod, R = O.r; O.t += dt; O.v.multiplyScalar(1 - 0.35 * dt); O.p.addScaledVector(O.v, dt); if (hullDist(O.p) < 12) { hullNormal(O.p, _n); O.p.addScaledVector(_n, 12 - hullDist(O.p)); }
    O.q.multiply(_q.setFromAxisAngle(_a.set(0.5, 0.8, 0.2).normalize(), dt * 0.5)); _a.copy(O.p).sub(R.pos); const d = _a.length();
    if (O.stage === 0) { if (O.t > 2) { R.seen = true; R.steer(_a, dt, clamp(d * 0.75, 14, 190), 3); if (d < 17) { O.stage = 1; O.st = O.t; this.on('grab'); } } }
    else { R.steer(_b.set(0, -0.2, 1).add(_c.copy(R.pos).normalize()), dt, 70, 0.8); O.p.copy(R.pos).addScaledVector(R.fwd, 12.5).addScaledVector(R.up, -1.6); if (O.t - O.st > 2.6) return this.picked(); }
    if (O.t > 15) this.picked();
  }
  picked() { if (!this.pod) return; this.pod = null; this.repair(); this.on('rescued'); }
  // ---------------------------------------------------------------- who is out there
  spawn(spec, p, dir, o = {}) { const e = new Ship({ ...spec, ...(o.spec || {}) }); e.speed = spec.speed; e.place(p.x, p.y, p.z, dir); Object.assign(e, { st: 'run', stT: 0, goal: 'ship', cool: 1 + this.rnd() * 2, off: new Vector3(), want: new Vector3(), seekT: 5 + this.rnd() * 4, hitT: -9 }, o, { spec: e.spec }); this.foes.push(e); this.on('spawn', e); return e; }
  avoid(e, dir, near) {   // keep off the big ship, the rocks and each other
    const d = hullDist(e.pos); if (d < near) { hullNormal(e.pos, _n); dir.addScaledVector(_n, 2.2 * (1 - d / near)); } for (const r of this.rocks) { const k = e.pos.distanceTo(r.p) - r.r; if (k < near) dir.addScaledVector(_n.copy(e.pos).sub(r.p).normalize(), 2 * (1 - Math.max(-0.5, k / near))); } for (const o of this.foes) if (o.spec.solid && o !== e) { const k = e.pos.distanceTo(o.pos) - o.spec.radius; if (k < near) dir.addScaledVector(_n.copy(e.pos).sub(o.pos).normalize(), 2 * (1 - Math.max(-0.5, k / near))); }
    for (const o of this.foes) if (o !== e && o.alive) { const k = o.pos.distanceToSquared(e.pos); if (k < 2500) dir.addScaledVector(_n.copy(e.pos).sub(o.pos).normalize(), 0.5); } return dir;
  }
  dart(e, dt) {
    const P = this.player, H = this.harker; let t = e.goal === 'player' && this.mode === 'fly' ? P : e.goal === 'harker' ? H : null; e.stT += dt; e.cool -= dt;
    if (e.st === 'run') {
      if (!t && (!e.point || e.pointT < this.t)) { const z = [-500, -150, 120, 430, 600][(this.rnd() * 5) | 0], a = this.rnd() * 6.28; e.point = new Vector3(Math.cos(a) * 90, Math.sin(a) * 80, z); e.pointT = this.t + 20; }
      const to = t ? lead(e.pos, e.vel, DART.bolt + e.speed, t, _l) : _l.copy(e.point), dist = e.pos.distanceTo(t ? t.pos : e.point); _a.copy(to).sub(e.pos).normalize(); const off = _a.angleTo(e.fwd); _b.copy(_a).addScaledVector(e.off, dist > 500 ? 0.35 : 0); e.steer(this.avoid(e, _b, t ? 90 : 60), dt, t === P && dist < 500 ? 138 : e.spec.speed, e.spec.turn * (t === H ? 1.1 : 1));
      if (off < 0.2 && dist < (t ? 680 : 760) && e.cool < 0 && !this.truce) { e.cool = 0.16; e.burst = (e.burst || 0) + 1; if (e.burst > 5) { e.burst = 0; e.cool = 1.5 + this.rnd() * 1.4; } const sp = t === P ? 0.022 : 0.035; _a.x += (this.rnd() - 0.5) * sp; _a.y += (this.rnd() - 0.5) * sp; _a.z += (this.rnd() - 0.5) * sp; this.shoot(e, _a.normalize(), DART.bolt + e.speed, DART.dmg, -1, 2); }
      if (dist < (t ? 110 : 210) || e.stT > 14 || (this.t - e.hitT < 0.1 && this.rnd() < 0.05)) { e.st = 'break'; e.stT = 0; e.len = 2 + this.rnd() * 1.8; e.want.copy(e.fwd).multiplyScalar(0.5).addScaledVector(e.right, this.rnd() < 0.5 ? -1 : 1).addScaledVector(e.up, this.rnd() * 1.2 - 0.3); }
    } else { _b.copy(e.want); e.steer(this.avoid(e, _b, 130), dt, e.spec.speed * 1.12); if (e.stT > e.len) { e.st = 'run'; e.stT = 0; e.off.set(this.rnd() - 0.5, this.rnd() - 0.5, this.rnd() - 0.5); } }
  }
  rake(e, dt) {   // ignores you and goes for the ship
    const g = e.grip, P = this.player; e.stT += dt;
    if (e.st === 'run') {
      _a.copy(g.p).addScaledVector(g.n, 300); const d = e.pos.distanceTo(_a), near = e.near || d < 90; e.near = near; if (near) _a.copy(g.p).addScaledVector(g.n, 46); _b.copy(_a).sub(e.pos); const dist = _b.length(); if (!near) this.avoid(e, _b.normalize(), 170); e.steer(_b, dt, near ? clamp(dist * 0.5, 10, 48) : e.spec.speed, near ? 1.1 : e.spec.turn);
      if (near && dist < 9) { e.st = 'hold'; e.stT = 0; this.on('latched', e); }
    } else { _b.copy(g.n).negate(); e.prev.copy(e.pos); e.vel.set(0, 0, 0); e.speed = 0; _q.setFromUnitVectors(_a.set(0, 0, -1), _b); e.q.slerp(_q, 1 - Math.exp(-dt * 2)); e.axes(); _a.copy(g.p).addScaledVector(g.n, 50 + Math.sin(this.t * 1.7) * 2.5); e.pos.lerp(_a, 1 - Math.exp(-dt * 1.5)); this.harm(MARIGOLD.gnaw * dt, 'rake', e); }
    e.seekT -= dt; if (e.seekT < 0 && this.mode === 'fly' && !this.truce) { const d = e.pos.distanceTo(P.pos); e.seekT = 2; if (d < 1500 && d > 160 && !this.seekers.some((m) => m.on)) { e.seekT = 11 + this.rnd() * 5; const m = this.launch(e, P); if (m) this.on('incoming', m); } }
  }
  wing(dt) {   // Harker
    const H = this.harker, P = this.player; H.cool -= dt; if (H.job === 'wait') { H.prev.copy(H.pos); return; }
    if (H.job === 'form') { _a.copy(H.slot).applyQuaternion(P.q).add(P.pos); _b.copy(_a).sub(H.pos); const d = _b.length(), al = _b.dot(P.fwd); _b.addScaledVector(P.fwd, 160); H.steer(this.avoid(H, _b.normalize(), 70), dt, clamp(P.speed + al * 0.9, 40, 420), 1.8); return; }
    if (H.job === 'lead') { _b.copy(H.spot).sub(H.pos); const d = _b.length(), gap = P.pos.distanceTo(H.pos); H.steer(this.avoid(H, _b.normalize(), 70), dt, d < 60 ? 20 : clamp(190 - (gap - 120) * 0.5, 55, 230), 1.6); return; }
    let t = H.prey; if (!t || !t.alive) { t = null; let best = 1e9; for (const e of this.foes) if (this.hot(e) && !this.peace && this.hunts.includes(e.spec.kind)) { const d = e.pos.distanceTo(H.pos) + (e === P.target ? 900 : 0) + (e.goal === 'harker' ? -400 : 0); if (d < best) { best = d; t = e; } } H.prey = t; H.preyT = 0; }
    if (!t) { _b.copy(P.pos).addScaledVector(P.right, 70).addScaledVector(P.fwd, 60).sub(H.pos); const d = _b.length(); H.steer(this.avoid(H, _b.normalize(), 120), dt, clamp(d * 0.8, 60, 300), 1.3); return; }
    H.preyT += dt; if (H.hurt) { _b.set(Math.cos(this.t * 0.35) * 620, 260 + Math.sin(this.t * 0.5) * 120, Math.sin(this.t * 0.35) * 800).sub(H.pos); H.steer(this.avoid(H, _b.normalize(), 120), dt, 170, 1.3); return; }
    lead(H.pos, H.vel, LARK.bolt, t, _l); _b.copy(_l).sub(H.pos); const d = _b.length(); _b.normalize(); const off = _b.angleTo(H.fwd); _c.copy(_b); H.steer(this.avoid(H, _c, 80), dt, d > 500 ? 240 : 150, 1.45);
    if (off < 0.16 && d < 800 && H.cool < 0) { H.n = (H.n || 0) + 1; H.cool = H.n % GUNS.burst ? 1 / GUNS.rate : 0.42; _b.x += (this.rnd() - 0.5) * 0.05; _b.y += (this.rnd() - 0.5) * 0.05; this.shoot(H, _b.normalize(), LARK.bolt, H.preyT > 7 ? 5 : 1.2, 2, 1.55); } if (d < 90) H.prey = null;
  }
  // ---------------------------------------------------------------- guns
  shoot(s, dir, speed, dmg, side, x = 1.55) { const b = this.bolts[this.bi++ % this.bolts.length]; s.gun = (s.gun || 0) + 1; b.p.copy(s.pos).addScaledVector(s.fwd, 5).addScaledVector(s.right, s.gun % 2 ? x : -x).addScaledVector(s.up, -0.35); b.o.copy(b.p); b.v.copy(dir).multiplyScalar(speed); b.life = 1300 / speed; b.dmg = dmg; b.side = side; b.on = true; this.on('shot', { s, side }); return b; }
  findLead() {
    const P = this.player; this.leadOn = false; this.leadOff = 9; let best = 0.6;
    if (this.peace) return; for (const e of this.foes) { if (!this.hot(e)) continue; const d = e.pos.distanceTo(P.pos) - (e.spec.solid ? e.spec.radius : 0); if (d > LARK.range * 1.15) continue; lead(P.pos, P.vel, LARK.bolt, e, _l); const off = _a.copy(_l).sub(P.pos).normalize().angleTo(P.fwd); if (off - (e === P.target ? 0.05 : 0) < best) { best = off; this.lead.copy(_l); this.leadOn = true; this.leadOff = off; this.leadFoe = e; } }
  }
  guns(dt) {
    const P = this.player, G = GUNS; if (this.peace && P.trigger && this.mode === 'fly' && this.modeT > 1) this.on('earlyshot'); const want = P.trigger && this.mode === 'fly' && !this.peace; P.cool -= dt; P.rest += dt; P.charge = Math.min(1, P.charge + (P.rest < 0.3 ? G.busy : G.rest) * dt); P.firing = want;
    if (!P.left && want && P.cool <= 0) { if (P.charge >= G.cost) { P.charge -= G.cost; P.left = G.burst; P.cool = 0; } else if (!P.low) { P.low = true; this.on('low'); } } if (P.charge > 0.4) P.low = false; if (want) P.rest = Math.min(P.rest, P.left ? 0 : 0.2);
    if (!P.left) return;   // a burst, once begun, is always finished: one tap is one burst
    while (P.left && P.cool <= 0) { P.left--; P.rest = 0; P.cool += P.left ? 1 / G.rate : G.gap; this.shots++; _a.copy(P.pos).addScaledVector(P.fwd, 700); const x = P.gun % 2 ? -G.wide : G.wide; _b.copy(P.pos).addScaledVector(P.right, x); _a.sub(_b).normalize(); if (this.set.aim !== false && this.leadOn && this.leadOff < AIM_CONE) _a.lerp(_c.copy(this.lead).sub(_b).normalize(), 0.9 - 0.3 * this.leadOff / AIM_CONE).normalize(); const b = this.shoot(P, _a, LARK.bolt, LARK.dmg, 1, G.wide); b.v.add(P.vel); }
  }
  turrets(dt) {   // the ship's own guns help, a bit
    for (const T of TURRETS) {
      T.cool -= dt; let t = null, best = 950; for (const e of this.foes) if (this.hot(e) && !e.on && e.spec.kind !== 'drone' && e.spec.kind !== 'knot' && _a.copy(e.pos).sub(T.p).dot(T.n) > 0) { const d = _a.length(); if (d < best) { best = d; t = e; } } T.on = !!t; if (!t) continue; lead(T.p, _b.set(0, 0, 0), 700, t, _l).sub(T.p).normalize(); T.aim.lerp(_l, 1 - Math.exp(-dt * 4)).normalize();
      if (T.cool < 0 && !this.truce) { T.n2 = (T.n2 || 0) + 1; T.cool = T.n2 % 6 ? 0.13 : 2 + this.rnd() * 1.5; const b = this.bolts[this.bi++ % this.bolts.length]; b.p.copy(T.p).addScaledVector(T.n, 4).addScaledVector(T.aim, 14); b.o.copy(b.p); b.v.copy(T.aim); b.v.x += (this.rnd() - 0.5) * 0.035; b.v.y += (this.rnd() - 0.5) * 0.035; b.v.z += (this.rnd() - 0.5) * 0.035; b.v.normalize().multiplyScalar(700); b.life = 1.5; b.dmg = 1.6; b.side = 3; b.on = true; this.on('shot', { side: 3, p: T.p }); }
    }
  }
  pass(b, t, r) { _c.copy(b.o).sub(t.prev); _d.copy(b.p).sub(t.pos).sub(_c); const L = _d.lengthSq(), k = L > 0 ? clamp(-_c.dot(_d) / L, 0, 1) : 0; return _c.addScaledVector(_d, k).lengthSq() < r * r; }
  moveBolts(dt) {
    const P = this.player, H = this.harker;
    for (const b of this.bolts) {
      if (!b.on) continue; b.life -= dt; if (b.life <= 0) { b.on = false; continue; } b.o.copy(b.p); b.p.addScaledVector(b.v, dt);
      if (b.side > 0) { for (const e of this.foes) if (e.alive && this.pass(b, e, e.spec.radius)) { b.on = false; if (e.spec.armour) { this.on('spark', { p: b.p, rock: true }); if (b.side === 1) this.on('ping', e); break; } if (b.side === 1) this.hits++; this.on('hit', { p: _a.copy(e.pos).addScaledVector(_c, 0.75), mine: b.side === 1, e }); this.hurt(e, b.dmg, b.side); break; } for (const s of this.friends) if (b.on && b.side === 1 && s.st === 'ram' && this.pass(b, s, 11)) { b.on = false; this.on('spark', { p: b.p }); hurtShuttle(this, s, b.dmg, true); } if (b.on && b.side === 1 && H.job !== 'wait' && this.pass(b, H, 5)) { b.on = false; this.on('hit', { p: b.p.clone(), e: H }); this.on('friendly'); } }
      else { for (const s of this.friends) if (s.st !== 'dock' && this.pass(b, s, s.spec.radius)) { b.on = false; this.on('spark', { p: b.p }); hurtShuttle(this, s, b.dmg); break; } if (!b.on) continue; if (this.mode === 'fly' && this.pass(b, P, 4.6)) { b.on = false; this.hit(b.dmg, b.v); } else if (b.on && H.job !== 'wait' && this.pass(b, H, 5)) { b.on = false; this.on('hit', { p: b.p.clone(), e: H }); } }
      if (b.on && b.p.lengthSq() < 9e5) { if (b.side !== 3 && hullDist(b.p) < 0) { b.on = false; this.on('spark', { p: b.p }); if (b.side < 0) this.harm(MARIGOLD.dart, 'dart'); } }
      if (b.on) for (const r of this.rocks) if (r.form && r.r ? b.p.distanceToSquared(r.p) < r.r * r.r * 2.6 && solidDist(r, b.p, _n) < 0 : b.p.distanceToSquared(r.p) < r.r * r.r * 0.94) { b.on = false; this.on('spark', { p: b.p, rock: true }); break; }
    }
  }
  // ---------------------------------------------------------------- damage
  harm(d, by, e) { if (this.hull <= 0 || this.safe) return; this.by = by; d *= this.hurtK * (this.mode === 'pod' || this.mode === 'deck' || this.mode === 'wait' || this.mode === 'tube' ? 0.35 : 1); const left = this.hull / MARIGOLD.hull; d *= left < 0.2 ? 0.35 : left < 0.45 ? 0.6 : 1;   // the worse it gets, the longer she holds
    const was = this.hull; this.hull = Math.max(0, this.hull - d); this.shipT = this.t; for (const k of [750, 500, 250, 100]) if (was > k && this.hull <= k) this.on('shipAt', k / 10); this.on('shiphit', { by, e }); if (this.hull <= 0) this.on('lost'); }
  hit(d, from) { const P = this.player; if (this.mode !== 'fly' || this.god) return; d *= this.set.easy ? 0.6 : 1; P.hurtT = 0; const s = Math.min(P.shield, d); P.shield -= s; d -= s; const was = P.hp; P.hp -= d; this.on('ouch', { d, s, from }); if (was > 50 && P.hp <= 50) this.on('half'); if (was > 25 && P.hp <= 25 && P.hp > 0) this.on('critical'); if (P.hp <= 0) { P.hp = 0; this.bail('shot'); } }
  hurt(e, d, side) {
    if (!e.alive) return; e.hp -= d; e.hitT = this.t; if (side === 1) e.byMe = (e.byMe || 0) + d; if (e.spec.kind === 'dart' && side === 1 && e.goal === 'ship' && this.rnd() < 0.12) e.goal = 'player'; if (e.hp > 0) return;
    e.alive = false; e.hp = 0; const mine = side === 1 || (e.byMe || 0) > e.spec.hp * 0.5; if (mine) { this.kills += e.spec.pays || ['dart', 'rake'].includes(e.spec.kind) ? 1 : 0; this.score += e.spec.points; } if (e.spec.stone) { if (!e.chip) this.broken++; this.on('crumble', { p: e.pos, r: e.spec.radius, v: e.vel, fire: e.spec.kind === 'fire' }); } else this.on('boom', { p: e.pos, size: e.spec.boom || (e.spec.kind === 'rake' ? 5 : 1.3), v: e.vel, alien: e.spec.alien || ['dart', 'rake'].includes(e.spec.kind) }); this.on('kill', { e, mine, by: side }); this.on('remove', e); if (this.player.target === e) { this.player.target = null; this.player.lock = 0; } this.foes.splice(this.foes.indexOf(e), 1);
    if (e.spec.stone) broken(this, e); if (e.spec.kind === 'mine') { this.blast(e.pos, 130, 60, 62, 26); for (const s of [...this.friends]) if (s.pos.distanceTo(e.pos) < 90) hurtShuttle(this, s, 90); }
    if (e.load) { const L = e.load; L.mute = true; L.by = null; _a.copy(L.pos).setZ(0); if (_a.lengthSq() < 1e4) _a.set(this.rnd() < 0.5 ? -1 : 1, 0.3, 0); L.drift.multiplyScalar(0.3).addScaledVector(_a.normalize(), 62); L.spin = 0.5; L.loose = true; this.on('loose', L); this.after(26, () => this.drop(L)); }   // the boulder rolls away from the ship
    if (e.spec.kind === 'hook' && e.prey && e.prey.st === 'held') { e.prey.st = 'go'; e.prey.speed = 20; this.on('freed', e.prey); }
  }
  // ---------------------------------------------------------------- the lance, flares, and the Gleaners' seekers
  nextTarget() { const P = this.player, L = this.peace ? [] : this.live.filter((e) => e.pos.distanceTo(P.pos) < 6000); if (!L.length) { P.target = null; P.lock = 0; return; } const off = (e) => _a.copy(e.pos).sub(P.pos).normalize().angleTo(P.fwd); L.sort((a, b) => off(a) - off(b)); const i = L.indexOf(P.target); P.target = L[(i + 1) % L.length]; P.lock = 0; P.picked = this.t; }
  lockOn(dt) {
    const P = this.player; if (!P.beam && P.lance < 1) { P.lance = Math.min(1, P.lance + dt / LANCE.fill); if (P.lance === 1) this.on('lanceready'); } P.decoy = Math.min(1, P.decoy + dt / FLARE.fill); if (P.beam) return; if (this.peace || this.lanceOff) { P.lock = 0; if (this.peace) P.target = null; else if (!P.target || !P.target.alive) this.nextTarget(); return; }
    if (!P.target || !this.hot(P.target)) { P.target = null; this.nextTarget(); } const off = (e) => _a.copy(e.pos).sub(P.pos).normalize().angleTo(P.fwd), near = (e) => e.pos.distanceTo(P.pos);
    if (P.target && P.lock === 0 && off(P.target) > LARK.lockCone && !(this.t - (P.picked || -99) < 4)) { let b = LARK.lockCone; for (const e of this.foes) if (this.hot(e) && off(e) < b && near(e) < LARK.lockRange) { b = off(e); P.target = e; } }
    const t = P.target, ok = t && off(t) < LARK.lockCone * (P.lock > 0 ? 1.6 : 1) && near(t) < LARK.lockRange; if (P.lock >= 1) { if (!t || off(t) > 1.1 || near(t) > LARK.lockRange * 1.2) P.lock = 0; return; } P.lock = clamp(P.lock + (ok ? dt / LARK.lockTime : -dt * 1.5), 0, 1); if (P.lock >= 1) this.on('locked', t);
  }
  fireLance() { const P = this.player; if (this.mode !== 'fly' || P.beam) return; if (this.peace || this.lanceOff) return this.on('lancesafe'); if (P.lance < 1) return this.on('notready'); if (P.lock < 1 || !P.target) return this.on('nolock'); P.lance = 0; P.beam = { t: 0, e: P.target, on: false, a: new Vector3(), b: P.target.pos.clone(), hit: false, off: 0, dealt: 0 }; this.on('spool'); }
  /** winds up, then burns. It follows the target by itself; rock and hull stop it; turning right away from the target breaks it */
  burn(dt) {
    const P = this.player, B = P.beam; if (!B) return; B.t += dt; B.a.copy(P.pos).addScaledVector(P.fwd, 7).addScaledVector(P.up, -0.9); const e = B.e, seen = e.alive && _a.copy(e.pos).sub(P.pos).normalize().angleTo(P.fwd) < 1.25;
    if (!B.on) { if (!seen) { P.beam = null; P.lance = 0.8; P.lock = 0; return this.on('broke'); } B.b.copy(e.pos); if (B.t < LANCE.spool) return; B.on = true; this.on('lance', B); }
    if (e.alive && seen) { _b.copy(e.pos).sub(B.a); const d = _b.length(); _b.divideScalar(d); let far = hullRay(B.a, _b, d - e.spec.radius); for (const r of this.rocks) { _c.copy(r.p).sub(B.a); const k = _c.dot(_b), h = _c.lengthSq() - k * k, R = r.r * 0.94; if (k > 0 && h < R * R) far = Math.min(far, k - Math.sqrt(R * R - h)); } for (const r of this.foes) if (r.spec.solid && r !== e) { _c.copy(r.pos).sub(B.a); const k = _c.dot(_b), h = _c.lengthSq() - k * k, R = r.spec.radius; if (k > 0 && h < R * R) { const at = k - Math.sqrt(R * R - h); if (at < d - 20) far = Math.min(far, at); } } B.hit = far >= d - e.spec.radius * 0.8; B.b.copy(B.a).addScaledVector(_b, Math.min(far, d - e.spec.radius * 0.35)); if (B.hit) { B.dealt += dt; this.hurt(e, LANCE.dmg * dt / LANCE.burn, 1); } this.on('burn', B); } else B.off += dt;
    if (B.t > LANCE.spool + LANCE.burn || B.off > 0.16) { P.beam = null; P.lock = 0; this.on('lanceoff', B); }
  }
  launch(s, t) { const m = this.seekers.find((x) => !x.on); if (!m) return null; m.on = true; m.target = t; m.decoy = null; m.life = 10; m.p.copy(s.pos).addScaledVector(s.fwd, 30).addScaledVector(s.up, 4); m.v.copy(t.pos).sub(s.pos).normalize().multiplyScalar(130); m.sp = 130; this.on('seeker', m); return m; }
  dropFlares() { const P = this.player; if (this.mode !== 'fly') return; if (P.decoy < FLARE.cost) return this.on('noflare'); P.decoy -= FLARE.cost; for (let i = 0; i < 8; i++) { const f = this.flares.find((x) => !x.on); if (!f) break; f.on = true; f.life = 2.4 + this.rnd(); f.p.copy(P.pos).addScaledVector(P.fwd, -6); f.v.copy(P.vel).multiplyScalar(0.35).addScaledVector(P.right, (i % 2 ? 1 : -1) * (24 + 12 * i)).addScaledVector(P.up, (this.rnd() - 0.3) * 60); } for (const m of this.seekers) if (m.on && m.p.distanceTo(P.pos) < 1100) m.decoy = this.flares.find((f) => f.on && f.life > 2.2) || this.flares.find((f) => f.on); this.on('flares'); }
  moveSeekers(dt) {
    const P = this.player; let inc = false;
    for (const m of this.seekers) {
      if (!m.on) continue; m.life -= dt; const t = m.decoy || m.target, gone = m.decoy ? false : !t || !t.alive || this.mode !== 'fly'; if (m.life <= 0) { m.on = false; this.on('boom', { p: m.p, size: 0.35 }); continue; }
      m.sp += clamp(255 - m.sp, -400 * dt, 320 * dt); if (!gone) { const at = m.decoy ? m.decoy.p : t.pos; _a.copy(at).sub(m.p); const d = _a.length(); if (!m.decoy && t.vel) _a.addScaledVector(t.vel, Math.min(1.5, d / m.sp)); _a.normalize(); _b.copy(m.v).normalize(); const ang = _b.angleTo(_a); if (ang > 1e-3) { _c.crossVectors(_b, _a).normalize(); m.v.applyQuaternion(_q.setFromAxisAngle(_c, Math.min(ang, 1.25 * dt))); }
        if (!m.decoy) inc = true; const r = m.decoy ? 14 : (t.spec.radius || 6) + 7; if (d < r + m.sp * dt) { m.on = false; this.on('boom', { p: m.p, size: 0.8 }); if (m.decoy) continue; this.hit(48, m.v); continue; } if (m.decoy && m.decoy.life <= 0) m.decoy = null; }
      m.v.setLength(m.sp); m.p.addScaledVector(m.v, dt); for (const b of this.bolts) if (b.on && b.side === 1 && b.p.distanceToSquared(m.p) < 200) { b.on = false; m.on = false; this.on('boom', { p: m.p, size: 0.6 }); break; } if (m.on && hullDist(m.p) < 0) { m.on = false; this.on('boom', { p: m.p, size: 0.6 }); }
    } this.incoming = inc;
  }
  /** every solid thing with any of it within this distance of a point: rocks, stones, ships, wreckage. big: leave out the small stones */
  solidsNear(p, far, big) {
    const L = [], add = (s) => { if (s && p.distanceToSquared(s.p) < (far + (s.R ?? (s.R = reach(s)))) ** 2 && !(big && s.R < 14)) L.push(s); }; for (const r of this.rocks) if (r.form) add(r); for (const r of this.loose) add(r); if (this.wheel) for (const r of this.wheel.halves) add(r);
    for (const e of this.foes) if (e.alive) { if (e.spec.kind === 'gun') add(e.skin || (e.skin = { form: 'ball', p: e.pos, q: e.q, size: 9 })); else if (!e.on && !e.chip) add(solidOf(e)); } for (const s of this.friends) add(solidOf(s)); if (this.boss) add(solidOf(this.boss)); for (const s of SHIP) add(s); return L;
  }
  /** how far a point is from the nearest of these, n: the way out, this.at: which one. ship: how much further to keep from the big ship */
  clear(p, L, n, ship = 0) { let d = 1e9; this.at = null; for (const s of L) { let k = solidDist(s, p, _n2); if (s.hull) k -= ship; if (k < d) { d = k; n.copy(_n2); this.at = s; } } return d; }
  bumps(dt) {
    const P = this.player; if (this.mode !== 'fly' || this.modeT < 1) return; this.bumpT = (this.bumpT || 0) - dt; this.warnT = (this.warnT || 0) - dt; const inBay = this.home && this.gi > 4 && Math.abs(P.pos.x) < 60 && Math.abs(P.pos.y - BAY.y) < 40, K = 7;
    for (const e of this.foes) if (e.alive && e.chip) { if (P.pos.distanceTo(e.pos) < e.spec.radius + 6) { this.hurt(e, 999, 1); this.hit(12, e.vel); this.on('crunch', 1); return; } } else if (e.alive && !e.on && !e.spec.solid && !['rake', 'drover', 'knot', 'hook'].includes(e.spec.kind) && e.pos.distanceToSquared(P.pos) < 150) { this.hurt(e, 999, 1); this.hit(40, e.vel); this.on('crunch', 1); return; }
    // the whole way from where you were to where you are is checked, three metres at a time, so no speed can carry you through
    const go = _from.copy(P.pos).sub(P.prev).length(), L = this.solidsNear(P.pos, go + 40).filter((s) => !(inBay && s.hull)), steps = Math.max(1, Math.ceil(go / 3)), n = _n; _from.copy(P.prev); _to.copy(P.pos); let hit = null;
    for (let i = 1; i <= steps; i++) { P.pos.copy(_from).lerp(_to, i / steps); let d = this.clear(P.pos, L, n, 2); if (d >= K) continue; hit = this.at; _hitN.copy(n); for (let j = 0; j < 6 && d < K; j++) { P.pos.addScaledVector(n, K - d + 0.05); d = this.clear(P.pos, L, n, 2); } break; }
    if (hit) {
      n.copy(_hitN); _a.copy(P.vel); if (hit.v && hit.v.isVector3) _a.sub(hit.v); const into = -_a.dot(n), stone = hit.stone;
      if (stone) { if (into > 0) { P.vel.addScaledVector(n, into * 1.2); P.speed *= 0.9; } P.shove = { n: n.clone(), t: 0.7 }; }   // off a rock you glance: a push away, and the nose is eased round (see ease)
      else if (into > 0) { P.vel.addScaledVector(n, into * 1.5); _a.copy(P.fwd).addScaledVector(n, 0.5 * clamp(-P.fwd.dot(n) * 2, 0, 1) + 0.12).normalize(); _q.setFromUnitVectors(P.fwd, _a); P.q.premultiply(_q); P.axes(); P.speed *= 0.75; }
      if (this.bumpT <= 0) { this.bumpT = 0.9; this.hit(stone ? clamp(into * 0.05, 2, 8) : clamp(into * 0.16, 4, 26), P.vel); this.on('crunch', into); } return;
    }
    if (hullDist(P.pos) < 90 && P.speed > 120 && this.bumpT <= 0) { const t = hullDist(_a.copy(P.pos).addScaledVector(P.vel, 0.9)); if (t < 0 && !this.home) { this.bumpT = 3; this.on('near'); } }
    if (this.warnT <= 0 && P.speed > 100) { const B = this.solidsNear(P.pos, P.speed * 1.3, true).filter((s) => s.stone); if (B.length) for (let t = 0.2; t < 1.3; t += 0.12) if (this.clear(_a.copy(P.pos).addScaledVector(P.vel, t), B, n) < K) { this.warnT = 2.5; this.on('near', { rock: true }); break; } }
  }
  /** after touching a rock: the nose is turned along it and a little away, quickly but not in a jump */
  ease(dt) { const P = this.player, S = P.shove; if (!S) return; if ((S.t -= dt) <= 0 || P.fwd.dot(S.n) > 0.3) { P.shove = null; return; } _a.copy(P.fwd).addScaledVector(S.n, -P.fwd.dot(S.n)); if (_a.lengthSq() < 0.05) _a.copy(P.up).addScaledVector(S.n, -P.up.dot(S.n)); _a.normalize().addScaledVector(S.n, 0.4).normalize(); const g = P.fwd.angleTo(_a); if (g < 1e-3) return; _b.crossVectors(P.fwd, _a).normalize(); P.q.premultiply(_q.setFromAxisAngle(_b, Math.min(g, 3.2 * dt))); P.axes(); }
  // ---------------------------------------------------------------- once a step
  step(dt) {
    if (dt <= 0) return; this.t += dt; this.modeT += dt; const P = this.player; if (this.mode === 'tube') this.tube(dt); else if (this.mode === 'trap') this.trapStep(dt); else if (this.mode === 'pod') { if (this.pod) this.podStep(dt); }
    else if (this.mode === 'fly') {
      if (this.home) this.landing(dt); const D = P.pos.length(); if (D > FIELD) { if (!this.farT || this.t - this.farT > 9) { this.farT = this.t; this.on('far'); } if (D > FIELD * 1.18) { _a.copy(P.pos).negate().normalize(); P.in.yaw = clamp(_a.dot(P.right) * 3 + (_a.dot(P.fwd) < -0.9 ? 1 : 0), -1, 1); P.in.pitch = clamp(_a.dot(P.up) * 3, -1, 1); } }
      if (this.modeT < 1.6) { const k = this.modeT / 1.6; P.in.yaw *= k; P.in.pitch *= k; } if (P.shove) P.wantBoost = false; P.fly(dt); this.ease(dt); if (this.mode !== 'fly') return; P.hurtT += dt; if (P.hurtT > 4) P.shield = Math.min(LARK.shield, P.shield + 14 * dt); this.bumps(dt); if (this.mode === 'fly') { this.findLead(); this.guns(dt); this.lockOn(dt); this.burn(dt); }
    }
    for (let i = this.soon.length - 1; i >= 0; i--) if ((this.soon[i].s -= dt) <= 0) this.soon.splice(i, 1)[0].f(); friendsStep(this, dt); if (this.scans.length) scan(this, dt);
    this.wing(dt); for (const e of [...this.foes]) { if (!e.alive) continue; if (ACT[e.spec.kind]) ACT[e.spec.kind](this, e, dt); else if (e.spec.kind === 'dart') this.dart(e, dt); else if (e.spec.kind === 'rake') this.rake(e, dt); else { e.prev.copy(e.pos); e.vel.copy(e.drift || _a.set(0, 0, 0)); e.pos.addScaledVector(e.vel, dt); e.turn(UP, dt * 0.4); } }
    this.turrets(dt); this.moveBolts(dt); this.moveSeekers(dt); for (const f of this.flares) if (f.on) { f.life -= dt; f.v.multiplyScalar(1 - 1.1 * dt); f.p.addScaledVector(f.v, dt); if (f.life <= 0) f.on = false; }
  }
}
export { DART, RAKE, DRONE, GRIPS };

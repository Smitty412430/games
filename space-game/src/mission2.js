// Mission 2, The Grindstone. The belt slides past the ship (b.flow, metres a second), and you keep her lane open:
// break rocks, set off frozen fuel, mine the Anvil, chase off the Drovers that steer boulders, and take the Grindstone apart.
import { Vector3 } from './three.js';
import { Mission } from './mission.js';
import { rock, drover, greatRock, Wheel, ROCK, FIRE } from './kinds.js';
const V = (x, y, z) => new Vector3(x, y, z), CHARGES = [V(-0.75, 0.15, 0.64), V(0.1, 0.97, 0.2), V(0.8, 0.1, -0.59), V(0.05, -0.85, -0.52)].map((d) => d.normalize()), OUT = 112;   // OUT: how far beyond the Anvil's middle size the rings stand, so that no part of a ring is inside the rock
export class Mission2 extends Mission {
  static n = 2; brief = 'm2b'; alarm = ['m2alarm', 'clear', 'me:ready'];
  talk = [['m2chief'], ['m2sorry', 'm2tip', 'm2joke'], ['m2hark'], ['m2fight', 'm2wonder', 'm2food'], ['m2go']];
  lane(z, r, x = (this.b.rnd() - 0.5) * 150, y = (this.b.rnd() - 0.5) * 130) { return rock(this.b, ROCK, V(x, y, z), r); }
  cluster(z, n, x = 0, y = 0) { const { b } = this; rock(b, FIRE, V(x, y, z), 42); for (let i = 0; i < n; i++) { const a = i / n * 6.283 + 0.4, R = 125 + (i % 2) * 55; this.lane(z + ((i * 53) % 7 - 3) * 34, 36 + (i * 17) % 22, x + Math.cos(a) * R * 0.8, y + Math.sin(a) * R * 0.7); } }
  swarm(n, at, goals) { this.darts(n, at, V(0, 0, 0).sub(at), goals); }
  step(dt) { super.step(dt); const A = this.b.anvil, M = this.mark; if (A && M && M.d) M.p.copy(M.d).multiplyScalar(A.r + OUT).add(A.p); }
  *script(from) {
    const { b, r, ui } = this, P = b.player, H = b.harker, hard = b.hard ? 1 : 0; b.hunts = ['dart', 'rock'];
    if (from === 'briefing') { b.flow = 7; this.lane(-1300, 52, -40, 10); this.lane(-1640, 60, 70, -40); this.lane(-1950, 48, -20, 50); this.cluster(-2500, 5, 120, 30); yield* this.briefing(); }
    for (const e of [...b.foes]) b.drop(e); b.flow = 20; if (from === 'briefing' || from === 'deck') yield* this.deck();
    const at = { anvil: 1, drovers: 2, wheel: 3 }[from] || 0; H.place(34, 12, -1250, V(0, 0, -1)); H.speed = 150; H.hurt = false; yield* this.launch(!at); H.job = 'fight'; this.stage = 'fight'; this.fight = true; if (at) { ui.music(2); ui.alarm(3); }
    if (at < 1) {   // ---- 1. the lane
      b.flow = 34; for (const [z, k] of [[-2450, 52], [-2760, 58], [-3000, 46], [-3330, 62], [-3600, 50], ...(hard ? [[-3850, 60], [-4100, 54]] : [])]) this.lane(z, k); this.aim('Clear the gold lane'); ui.music(1); yield 1.2; r.tell('m2out', 'm2lane'); this.tip('rocks'); yield () => b.count('rock') === 0; yield 0.8;
      this.cluster(-3000, 6); this.aim('Shoot the purple rock, from far away'); this.tip('fuel'); r.tell('m2purple'); yield () => b.count('fire') === 0; yield 1; r.tell('me:m2boom'); this.aim('Clear the gold lane'); yield 1.5; this.cluster(-3500, 6, -50, 20); this.cluster(-3950, 5 + hard * 2, 60, -20); yield () => b.count('rock', 'fire') === 0; this.tip(null); yield 0.6; r.tell('m2lanedone'); yield this.quiet(); yield 1;
    }
    if (at < 2) {   // ---- 2. the Anvil: four charges, flying round it close in
      ui.checkpoint('anvil'); b.flow = 14; const A = b.anvil = greatRock(V(-30, -20, -2600), 300, 290, 0); b.rocks.push(A); r.tell('m2anvil', 'm2charge'); this.aim('Drop four charges on the Anvil'); ui.anvil('show'); this.tip('charge'); ui.music(1); let hit = false;
      for (let i = 0; i < 4; i++) { const d = CHARGES[i], n = CHARGES[(i + 1) % 4]; this.mark = { p: d.clone().multiplyScalar(A.r + OUT).add(A.p), d, r: 80, n: i + 1, kind: 'charge', name: 'Charge', face: n.clone().sub(d).projectOnPlane(d).normalize() }; const m = this.mark; yield () => (b.mode === 'fly' && P.pos.distanceTo(m.p) < m.r + 24) || (hit = A.p.z > -1060); if (hit) break; ui.charge(i, d); if (i < 3) r.tell(['m2planted', i]); else r.tell('me:m2planted'); this.aim(i < 3 ? `Charges set: ${i + 1} of 4` : 'Get clear of the Anvil'); }
      this.mark = null; this.tip(null); if (hit) { b.harm(260, 'rock'); r.call('m2rockhit', 8, 1); } else { this.tip('boost'); r.tell('m2clear'); ui.fuse(8.4); yield 3; r.tell('m2count'); yield 5.4; } ui.anvil('crack'); yield 0.35; const near = P.pos.distanceTo(A.p); ui.anvil('open'); b.rocks.splice(b.rocks.indexOf(A), 1); b.anvil = null; if (!hit && near < 760 && b.mode === 'fly') b.hit(58, P.vel); this.tip(null); this.aim('Form up on Harker'); yield 2.2; if (!hit) r.tell('m2bang'); yield this.quiet(); yield 1.6;
    }
    if (at < 3) {   // ---- 3. the surprise: somebody is pushing them
      ui.checkpoint('drovers'); b.flow = 22; const k = hard ? 1.2 : 1, D = (x, y, z, ay = 0) => drover(b, V(x, y, z), V(0, ay, -560), k); D(1250, 330, -2500, 20); D(-1500, -260, -2350, -20); ui.alarm(4); ui.music(3); if (!at) { r.tell('m2turn', 'm2dont', 'm2correct'); yield () => r.now?.k === 'm2correct' || !r.busy; } r.tell('m2drover', 'm2behind'); this.aim('Stop the Drovers. Get behind the boulders'); this.tip('drover'); this.swarm(3, V(1900, 500, -3000), ['harker', 'player', 'harker']);
      let t0 = b.t; yield () => b.count('drover') < 2 || b.t - t0 > 40; D(250, 900, -2900, 30); t0 = b.t; yield () => b.count('drover') <= 1 || b.t - t0 > 35; r.tell('m2more'); this.swarm(4, V(-2100, 300, -2600), ['player', 'harker', 'ship', 'harker']); D(1700, -350, -1900, 0); D(-1650, 420, -1950, 10); if (hard) D(0, -900, -2600, -20); yield () => b.count('drover') === 0; if (b.count('dart')) { this.aim('Clear up the Darts'); for (const e of b.foes) if (e.spec.kind === 'dart') e.goal = 'player'; } t0 = b.t; yield () => { if (b.t - t0 > 25) for (const e of b.foes) if (e.spec.kind === 'dart') e.hp = Math.min(e.hp, 8); return b.count('dart') === 0; }; this.tip(null); yield 1.5;
    }
    // ---- 4. the Grindstone
    ui.checkpoint('wheel'); b.flow = hard ? 24 : 20; const W = b.wheel = new Wheel(b, -3750); for (let i = 0; i < 3; i++) { W.add(b, 2.6 + i * 2.09, 318, 196, 1); W.add(b, 1.5 + i * 2.09, 226, 20, 'in'); } ui.wheel('show'); ui.alarm(4); ui.music(2); this.aim('Burn the red knots'); r.tell('m2wheel', 'm2wheel2', 'm2wheel3', 'me:m2wheel'); this.tip('knots'); let n = 6, told = false; const grind = () => { if (W.p.z > -1010) b.harm(4, 'rock'); };
    while (n) { yield () => { grind(); return b.count('knot') < n; }; n = b.count('knot'); if (n) ui.wheel('shake'); if (n && !told && !b.foes.some((e) => e.spec.kind === 'knot' && !e.inside)) { told = true; r.tell('m2inside'); this.tip('inside'); } else if (n === 1) r.tell('m2last'); else if (n) r.call('m2knot', 5, 4); this.aim(n > 1 ? `Burn the red knots: ${n} left` : n ? 'Burn the last knot' : 'Get clear'); if (n === 3) this.swarm(4 + hard, V(900, 600, W.p.z + 600), ['player', 'harker', 'player', 'harker']); }
    this.tip('boost'); W.broke = true; r.tell('m2break'); ui.wheel('crack'); b.safe = true; yield 2.8; W.go = true; ui.wheel('open'); this.aim('The Grindstone is broken'); yield 3.5; b.flow = 62; r.tell('m2through', 'm2ahead', 'me:m2done'); for (const e of b.foes) if (e.spec.kind === 'dart') { e.goal = 'player'; e.hp = Math.min(e.hp, 20); } const t1 = b.t; yield () => { if (b.t - t1 > 22) for (const e of [...b.foes]) b.hurt(e, 999, 2); return b.count('dart') === 0 && b.t - t1 > 5; };
    yield* this.home(['m2home', 'follow'], ['m2end1', 'm2end2', 'm2end3'], ['m2end4', 'me:m2eat']);
  }
  rows() { return [['Rocks broken', this.b.broken], ['Gleaners shot down', this.b.kills]]; }
}

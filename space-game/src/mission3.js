// Mission 3, The Toll. Look before you shoot, then bring three shuttles home past raiders, a tug that steals them, mines, and a shuttle that turns on the ship.
import { Vector3, Quaternion } from './three.js';
import { Mission } from './mission.js';
import { shuttle, Bailiff, JACKAL, TUG, MINE, ENGINE, DOCK, DEPOT } from './kinds.js';
const V = (x, y, z) => new Vector3(x, y, z), F = V(0, 0, -1), Q = new Quaternion().setFromAxisAngle(V(0, 1, 0), DEPOT.yaw), LAIR = V(4300, 1000, -500);
export const ROUTE = [V(1500, 0, -1500), V(720, -110, 350), V(300, -150, 1020), V(0, -150, 760), DOCK], MEET = V(1250, 170, -1180), FIELD_AT = V(1110, -55, -575);
export class Mission3 extends Mission {
  static n = 3; brief = 'm3b'; alarm = ['m3alarm', 'clear', 'me:ready'];
  talk = [['m3chief'], ['m3promise', 'm3who', 'm3paint'], ['m3hark'], ['m3talk', 'm3shoot', 'm3unsure'], ['m3go']];
  jackals(n, at, goals) { const dir = V(0, 0, 0).sub(at); return Array.from({ length: n }, (_, i) => this.b.spawn(JACKAL, V(at.x + (i - (n - 1) / 2) * 90, at.y + (i * 37) % 5 * 24, at.z + (i * 53) % 7 * 20), dir, { goal: goals[i % goals.length], seekT: 6 + i * 4 })); }
  tug(at, st = 'run') { return this.b.spawn(TUG, at, V(0, 0, 0).sub(at), { lair: LAIR, prey: null, st }); }
  load() { const { b } = this; return [-62, 0, 62].map((x, i) => shuttle(b, i + 1, V(x, -6, 292).applyQuaternion(Q).add(DEPOT.p), ROUTE[0].clone().sub(DEPOT.p), ROUTE)); }
  parade() { const { b } = this, at = DEPOT.p.clone().add(V(-430, 130, 470)), B = new Bailiff(b, at, V(-0.55, 0, 0.83)); const J = this.jackals(2, at, ['shuttle', 'player']); J.forEach((e, i) => { e.st = 'parade'; e.post = at.clone().add(V(i ? 190 : -260, i ? 110 : -40, i ? 230 : 60)); e.pos.copy(e.post); }); const T = this.tug(at.clone().add(V(150, -90, 260)), 'parade'); T.q.copy(B.q); T.axes(); return { B, J, T }; }
  step(dt) { super.step(dt); if (this.b.stolen >= 3 && !this.over) { this.over = 'lost'; this.why = 'shuttles'; this.ui.fail(); } }
  fightAgain() { const { b, ui } = this; b.truce = b.peace = false; this.stage = 'fight'; this.fight = true; ui.music(2); }
  *script(from) {
    const { b, r, ui } = this, P = b.player, H = b.harker, hard = b.hard ? 1 : 0; b.hunts = ['jackal', 'mine'];
    if (from === 'briefing') { this.load(); yield* this.briefing(); for (const s of [...b.friends]) { b.on('unfriend', s); } b.friends.length = 0; }
    if (from === 'briefing' || from === 'deck') yield* this.deck();
    const at = { road: 1, ram: 2, boss: 3 }[from] || 0; H.place(40, 12, -1250, F); H.speed = 150; H.hurt = false; yield* this.launch(!at); H.job = 'form'; let B = null, S, t0;
    if (at < 1) {   // ---- 1. look, do not shoot
      this.load(); b.truce = b.peace = true; const { J, T, B: bb } = this.parade(); B = bb; this.mark = { p: MEET, r: 120, n: 0, kind: 'mark', name: 'Halfway House', face: MEET.clone().sub(V(0, 0, -900)).normalize() }; this.aim('Fly to Halfway House'); yield 1.2; r.tell('m3out'); this.tip('boost'); yield () => P.pos.distanceTo(MEET) < 760; r.tell('m3lights'); ui.music(1); yield () => P.pos.distanceTo(MEET) < 260 && b.mode === 'fly'; this.mark = null; this.tip(null); this.stage = 'look'; r.tell('m3toll1', 'm3toll2', 'm3toll3', 'm3stall', 'm3hold');
      b.scans = [{ ship: J[0], k: 0, line: ['m3sjackal', 0] }, { ship: T, k: 0, line: 'm3shook' }, { ship: B, k: 0, line: 'm3sbail' }, { ship: J[1], k: 0, line: ['m3sjackal', 1] }]; this.aim('Hold your nose on each ship. Do not shoot'); this.tip('scan'); t0 = b.t; let waited = false; this.early = false;
      yield () => { if (!waited && b.t - t0 > 38) { waited = true; r.tell('m3wait'); } return this.early || b.scans.every((s) => s.done) || b.t - t0 > 85; }; this.looked = b.scans.filter((s) => s.done).length; b.scans = []; b.scanOn = null; this.tip(null); if (this.early) { r.skip(); r.tell('m3early'); } else { yield this.quiet(); r.tell('me:m3no'); } r.tell('m3war'); yield () => r.now?.k === 'm3war';
      // ---- 2. the road home
      yield this.early ? 0.3 : 1.4; ui.checkpoint('road'); this.fightAgain(); ui.alarm(4); H.job = 'fight'; B.st = 'leave'; B.away = V(0.75, 0.35, -0.9); b.after(9, () => b.boss === B && B.off(b)); J.forEach((e) => (e.st = 'run')); T.st = 'run'; T.hold = true; b.after(11, () => { T.hold = false; if (T.alive) r.tell('m3tug'); }); this.jackals(1 + hard, V(3000, 500, -2600), ['shuttle', 'harker']);
    } else if (at < 2) { this.load(); this.fightAgain(); H.job = 'fight'; this.jackals(3 + hard, V(3000, 400, -2600), ['shuttle', 'player', 'harker']); b.after(14, () => { this.tug(V(3300, 300, -1900)); r.tell('m3tug'); }); ui.alarm(3); }
    if (at < 2) {
      this.aim('Bring the shuttles home'); r.tell('m3run', 'm3fight'); this.tip('jackal'); b.friends.forEach((s, i) => b.after(1 + i * 5, () => (s.st = 'go'))); yield 3; const lead = () => b.friends.find((s) => s.st === 'go' || s.st === 'held');
      yield () => b.friends.some((s) => s.leg >= 1 && s.st === 'go' && s.pos.z > -1330) || !b.friends.length; for (let i = 0; i < 8 + hard * 3; i++) b.after(i * 0.16, () => b.spawn(MINE, FIELD_AT.clone().add(V(((i * 83) % 9 - 4) * 42, ((i * 47) % 7 - 3) * 36, ((i * 29) % 5 - 2) * 46)), F)); r.tell('m3mines', 'm3mines2'); this.aim('Shoot the mines'); this.tip('mines'); this.jackals(3 + hard, V(3200, 500, 300), ['shuttle', 'player', 'shuttle']); b.after(13, () => { this.tug(V(3400, 250, -600)); if (hard) this.tug(V(2800, 700, 900)); r.call('m3tug', 6, 9); });
      yield 2.5; yield () => b.count('mine') === 0; r.tell('m3minesdone'); this.aim('Bring the shuttles home'); this.tip(null);
      // the last one still out there is the one with guests on board
      yield () => { S = b.friends[b.friends.length - 1]; return S && S.st === 'go' && S.leg >= 2 && !b.foes.some((e) => e.spec.kind === 'hook' && e.prey && e.st === 'tow'); }; for (const e of b.foes) if (e.spec.kind === 'jackal' && e.goal === 'shuttle') e.goal = 'player';
    } else if (at < 3) { b.safeHome = 2 - Math.min(2, b.stolen); S = shuttle(b, 3, ROUTE[1].clone(), V(-0.5, 0, 0.8), ROUTE); S.leg = 2; S.st = 'go'; this.fightAgain(); H.job = 'fight'; }
    if (at < 3) {   // ---- 3. the surprise
      ui.checkpoint('ram'); S.st = 'ram'; S.leg = 0; S.route = [V(1350, 330, -50), V(1000, 430, -1500), V(0, 60, -670)]; S.fast = 1.3; b.lanceOff = true; ui.alarm(5); ui.music(3); r.tell('m3count', 'm3count2', 'm3ram', 'm3engines', 'm3lance'); this.aim(`Stop ${S.name}. Shoot its engines only`); this.tip('ram'); for (const x of [-13, 13]) b.spawn(ENGINE, S.pos, F, { on: S, at: V(x, 0, 15), spec: { hp: 105 + hard * 30 } });
      const E = () => b.foes.filter((e) => e.on === S).length; yield () => E() < 2; if (b.friends.includes(S)) { r.tell('m3eng1'); yield () => E() < 1; } this.tip(null);
      if (b.friends.includes(S)) { S.st = 'dead'; S.done = true; S.vel.copy(S.fwd).multiplyScalar(22); this.aim('Well done. Stay close'); r.tell('me:m3board', 'm3stopped', 'm3vask'); b.after(16, () => { S.st = 'go'; S.fast = 0.9; S.leg = 0; S.route = S.pos.z < -200 ? [V(620, 40, -200), ...ROUTE.slice(1)] : ROUTE.slice(1); }); } else r.tell('m3crash'); if (b.stolen < 3) { yield this.quiet(); yield 1.2; }
    }
    // ---- 4. the Bailiff
    ui.checkpoint('boss'); if (at === 3) { b.safeHome = 3 - b.stolen; this.fightAgain(); H.job = 'fight'; } if (b.boss) b.boss.off(b); b.lanceOff = false; B = new Bailiff(b, V(2500, 420, -2100), V(-0.8, -0.1, 0.5)); B.st = 'press'; B.leg = 0; B.speed = 150; B.path = [V(860, 150, -700), V(800, 60, 420), V(860, 220, 60), V(840, 120, -800)]; B.arm(b); ui.alarm(4); ui.music(3); r.tell('m3boss', 'm3boss2'); if (!at || at < 3) r.tell('m3lanceon'); this.aim('Destroy the four guns'); this.tip('guns4'); this.jackals(3 + hard, V(2700, 500, -1700), ['player', 'harker', 'ship']);
    let n = 4; while (n) { yield () => b.count('gun') < n; n = b.count('gun'); if (n) { r.call('m3gun', 6, 2); this.aim(`Destroy the guns: ${n} left`); } }
    B.st = 'run'; B.away = V(0.85, 0.2, -0.5); B.motors(b); r.tell('m3gunsout'); this.aim('Stop its engines'); this.tip('rake'); const E = () => b.foes.filter((e) => e.on === B).length; yield () => E() === 0 || B.pos.length() > 5400; this.caught = E() === 0; this.fight = false; b.safe = true; b.truce = b.peace = true; this.tip(null); ui.music(1); for (const e of b.foes) if (e.spec.kind === 'jackal') { e.st = 'parade'; e.post = V(5200, 900, -2600); } for (const e of b.foes) if (e.spec.kind === 'hook') { if (e.st === 'tow' && e.prey) { e.prey.st = 'go'; e.prey.done = true; } e.st = 'gone'; e.stT = 0; e.stray = true; }
    if (this.caught) { B.st = 'dead'; this.aim('The Bailiff has stopped'); r.tell('m3yield', 'm3bill', 'm3pay', 'me:m3done', 'm3warn'); } else { this.aim('The Bailiff got away'); r.tell('m3escape', 'm3warn'); } yield this.quiet(); yield 0.8; for (const e of [...b.foes]) if (e.spec.kind === 'jackal' && e.pos.distanceTo(P.pos) > 900) b.drop(e); if (!this.caught) B.off(b);
    yield* this.home(['m3come', 'follow'], [this.saved === 3 ? 'm3end1' : 'm3end1b', 'm3end2', 'm3end3'], ['m3end4', 'me:m3eat']);
  }
  get saved() { return Math.min(3, this.b.safeHome + this.b.friends.length, 3 - this.b.stolen); }
  petals() { return Math.round((this.b.hull / 1000 * 0.5 + this.saved / 3 * 0.5) * 12); }
  rows() { return [['Shuttles home', `${this.saved} of 3`], ['Raiders shot down', this.b.kills], ['The Bailiff', this.caught ? 'Stopped' : 'Got away']]; }
}

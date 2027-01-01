// What every mission shares (Mission), and mission 1, First Light. Missions 2 and 3 are in mission2.js and mission3.js. The story is a list of steps in script(): each yield waits for something.
//   yield 2             wait two seconds
//   yield () => test    wait until the test is true
import { Vector3 } from './three.js';
import { DART, RAKE, DRONE, GRIPS, OLD_TOM } from './battle.js';
const V = (x, y, z) => new Vector3(x, y, z);
export const MARKS = [V(140, 40, -1900), V(620, 190, -2650), V(1330, 70, -2500)], RANGE = V(1620, 40, -1700);
export class Mission {
  // what the menus and the briefing need to know. lane: the deck talk's first line and replies, Harker's, and the lines before launch
  static n = 1; static pages = 6; brief = 'brief'; talk = [['chief'], ['nice', 'ask', 'cheek'], ['nerves'], ['none', 'scared', 'race'], ['comeon']]; alarm = ['drill', 'clear', 'me:ready'];
  constructor(b, r, ui) { this.b = b; this.r = r; this.ui = ui; this.stage = 'briefing'; this.wait = null; this.mark = null; this.goal = ''; this.time = 0; this.hint = null; this.hintT = 0; this.fight = false; this.over = null; }
  begin(from) { this.it = this.script(from); this.wait = null; this.advance(); }
  aim(t) { if (this.goal !== t) { this.goal = t; this.ui.goal(t); } }
  tip(id) { this.ui.tip(id); }
  advance() { for (let i = 0; i < 60; i++) { const n = this.it.next(); if (n.done) { this.wait = () => false; return; } const v = n.value; if (typeof v === 'number') { this.wt = v; this.wait = () => this.wt <= 0; } else this.wait = v; if (!this.wait()) return; } }
  step(dt) { if (this.over === 'lost') return; if (this.stage !== 'briefing' && this.stage !== 'done') this.time += dt; this.wt -= dt; if (this.wait && this.wait()) this.advance(); if (this.fight) this.chatter(dt); }
  quiet() { return () => !this.r.busy; }
  // ---- on the deck before launch: two short talks, each with one reply to choose. ui.ask shows the choices; reply(k) is the answer
  *ask(...keys) { this.choice = { keys, pick: null }; this.ui.ask(keys); yield () => this.choice.pick; const k = this.choice.pick; this.choice = null; this.ui.ask(null); this.r.tell('me:' + k, 'to_' + k); yield 0.2; yield this.quiet(); return k; }
  reply(k) { if (this.choice && this.choice.keys.includes(k)) this.choice.pick = k; }
  *deck() { const { b, r, ui } = this, T = this.talk, say = function* (m, keys) { r.tell(...keys); yield 0.3; yield m.quiet(); }; this.stage = 'briefing'; b.onDeck(); ui.scene('deck'); yield 0.9; yield* say(this, T[0]); yield* this.ask(...T[1]); yield 0.3; yield* say(this, T[2]); this.said = yield* this.ask(...T[3]); yield 0.2; yield* say(this, T[4]); yield 0.4; }
  *briefing() { const { r, ui } = this; ui.scene('briefing'); this.stage = 'briefing'; for (let i = 1; i <= 6; i++) { r.tell(this.brief + i); ui.page(i); yield 0.3; yield this.quiet(); yield 0.35; } yield 0.6; }
  darts(n, at, dir, goals, spread = 90) { for (let i = 0; i < n; i++) this.b.spawn(DART, V(at.x + (i - (n - 1) / 2) * spread, at.y + ((i * 37) % 5 - 2) * 26, at.z + ((i * 53) % 7 - 3) * 24), dir, { goal: goals[i % goals.length] }); }
  rake(at, grip, o = {}) { return this.b.spawn(RAKE, at, V(0, 0, 0).sub(at), { grip: GRIPS[grip], goal: 'ship', ...o }); }
  *launch(first) {
    const { b, r, ui } = this; this.stage = 'tube'; b.inTube(); ui.scene('tube'); this.mark = null; this.aim('Launch'); if (first) { ui.alarm(4.2); r.tell(...this.alarm); yield 1.2; yield () => r.now?.k === 'clear' || !r.busy; } else { r.tell('again'); yield 0.8; }
    b.ready = true; this.tip('launch'); yield () => b.mode === 'tube'; this.tip(null); yield () => b.mode === 'fly'; this.stage = 'fly'; ui.scene('space');
  }
  *script(from) {
    const { b, r, ui } = this, P = b.player, H = b.harker, alive = (k) => () => b.count(k) === 0;
    if (from === 'briefing') yield* this.briefing();
    if (from === 'briefing' || from === 'deck') yield* this.deck();
    if (from !== 'attack') {
      yield* this.launch(true);
      // ---- practice
      H.job = 'lead'; H.place(34, 12, -1250, V(0, 0, -1)); H.speed = 150; H.spot = MARKS[0].clone().add(V(40, 10, 0)); this.aim('Fly through the markers'); yield 1.6; r.tell('out'); yield 2.4; r.tell('form'); this.tip('fly');
      for (let i = 0; i < 3; i++) { this.mark = { p: MARKS[i], r: 62, n: i + 1, kind: 'mark', face: (MARKS[i + 1] || RANGE).clone().sub(i ? MARKS[i - 1] : V(0, 0, -800)).normalize() }; H.spot = MARKS[i].clone().add(V(50, 14, -40)); const m = this.mark; yield () => P.pos.distanceTo(m.p) < m.r + 12; ui.gate(i); r.tell(['gate', i]); if (i === 0) this.tip('boost'); }
      this.mark = null; H.spot = RANGE.clone().add(V(-260, 160, 200)); const D = [V(0, 0, 0), V(190, 60, 130), V(60, -50, 380)].map((o, i) => b.spawn(DRONE, RANGE.clone().add(o), V(0, 0, 1), { drift: V(i ? 9 : 0, 0, i === 1 ? -7 : 5) })); D[2].spec.hp = D[2].hp = 90; this.aim('Shoot the targets'); this.tip('guns'); yield 0.8; r.tell('targets');
      yield () => b.count('drone') < 3; yield 0.4; if (b.count('drone') === 2) r.tell(['thit', 0]); yield () => b.count('drone') < 2; yield 0.3; if (b.count('drone') === 1) { r.tell('tlock'); this.tip('lance'); this.aim('Use the lance on the last target'); } yield alive('drone'); this.tip(null); r.tell('tdone'); this.aim('Form up on Harker'); H.job = 'form'; yield this.quiet(); yield 1.6;
      // ---- and then it is real
      ui.alarm(6); ui.music(1); r.tell('alert'); yield this.quiet(); r.tell('isdrill', 'notdrill'); yield () => r.now?.k === 'notdrill' || !r.busy;
    } else { b.hull = Math.max(b.hull, 850); H.place(-60, 30, -1300, V(0, 0, -1)); H.speed = 150; H.hurt = false; yield* this.launch(false); H.job = 'form'; ui.music(1); ui.alarm(3); }
    ui.checkpoint('attack'); this.stage = 'fight'; const far = V(2500, 380, -3300); this.darts(5, far, V(0, 0, 0).sub(far), ['player', 'ship', 'harker', 'player', 'ship']); this.aim('Protect the Marigold'); H.job = 'fight'; r.tell('scramble', 'seen'); this.tip('target'); this.fight = true; ui.music(2);
    let t0 = b.t; yield () => b.count('dart') <= 2 || b.t - t0 > 42; yield () => b.mode === 'fly' || b.count('dart') === 0;
    const at = V(1900, 700, -900); this.rake(at, 0); this.darts(4, at.clone().add(V(100, 120, -350)), V(0, 0, 0).sub(at), ['harker', 'player', 'ship', 'harker']); r.tell('rake', 'takebig', 'me:onit'); this.aim('Stop the Rake before it reaches the ship'); this.tip('rake'); yield () => b.count('rake') === 0; yield 0.5; r.tell('me:big'); yield 2.2; ui.checkpoint('attack');
    // ---- the surprise
    this.aim('Protect the Marigold'); t0 = b.t; yield () => b.count('dart') <= 1 || b.t - t0 > 12; yield () => b.mode === 'fly'; b.safe = true; r.tell('notrock'); ui.tom('crack'); yield 2.6; ui.tom('open'); b.tom.open = true; const k = b.rocks.findIndex((x) => x.great); if (k >= 0) b.rocks.splice(k, 1); const T = OLD_TOM.p;
    this.rake(T.clone().add(V(-60, 30, -20)), 1, { seekT: 9 }); this.rake(T.clone().add(V(30, 110, 60)), 2, { seekT: 15 }); this.darts(6, T.clone().add(V(0, -40, 0)), V(-1, 0, -0.3), ['player', 'ship', 'harker', 'ship', 'player', 'harker'], 60); r.tell('opening', 'hollow', 'me:hollow'); this.aim('Save the engines: two Rakes'); ui.music(3); yield 3; b.safe = false; this.mark = null;
    yield 9; yield () => !r.busy || r.quiet > 1; H.hurt = true; b.on('boom', { p: H.pos, size: 0.7, v: H.vel }); r.tell('harkhit'); for (const e of b.foes) if (e.spec.kind === 'dart' && e.goal !== 'ship') e.goal = b.rnd() < 0.55 ? 'harker' : e.goal;
    yield () => b.count('rake') <= 1; if (b.count('rake') === 1) { yield 1.5; r.tell('lastbig'); this.aim('One Rake left'); } yield () => b.count('rake') === 0; if (b.count('dart')) { yield 1.5; r.tell('mopup'); this.aim('Clear up the Darts'); for (const e of b.foes) e.goal = 'player'; } t0 = b.t; yield () => { if (b.t - t0 > 40) for (const e of b.foes) e.hp = Math.min(e.hp, 8); return b.count('dart') === 0; };
    yield* this.home(['sky', 'follow', 'me:home'], ['end1', 'end2', 'end3'], ['end4', 'me:food']);
  }
  /** fly back, land, and the talk on the deck afterwards. Harker's answer to what you told him before launch goes between ends and last */
  *home(out, ends, last) {
    const { b, r, ui } = this, H = b.harker; this.fight = false; b.safe = true; ui.music(4); this.tip(null); yield 1.8; r.tell(...out); this.stage = 'home'; H.job = 'form'; H.slot.set(-34, 6, 30); yield () => b.mode === 'fly' || b.mode === 'deck'; if (b.mode === 'fly') { b.goHome(true); this.aim('Land on the Marigold'); this.tip('land'); } yield () => { if (b.mode === 'fly' && !b.home) b.goHome(true); return b.mode === 'trap' || b.mode === 'deck'; }; H.job = 'wait'; this.tip(null); yield () => b.mode === 'deck'; this.aim(''); r.tell('down'); this.stage = 'done'; yield 1.6; ui.scene('end'); yield this.quiet(); yield 0.8;
    r.tell(...ends, ...(this.said ? ['then_' + this.said] : []), ...last); yield 0.5; yield this.quiet(); yield 0.8; this.over = 'won'; ui.finish();
  }
  /** out of 12, and the lines on the result page */
  petals() { return Math.round(this.b.hull / 1000 * 12); }
  rows() { return [['Gleaners shot down', this.b.kills]]; }
  // landed in the middle of a fight, or picked up after ejecting: back down the tunnel
  *back(landed) { const { b, r, ui } = this; b.inTube(); ui.scene('tube'); if (!this.mark || this.mark.kind === 'mark') this.mark = null; r.skip(); r.tell(landed ? 'repaired' : 'rescued'); if (!landed) r.tell('again'); yield 0.6; b.ready = true; this.tip('launch'); yield () => b.mode === 'fly'; this.tip(null); ui.scene('space'); if (this.relit) this.relit(); }
  relaunch(landed) { this.side = this.back(landed); this.sw = null; this.sideStep(0); }
  sideStep(dt) { if (!this.side) return; this.swt = (this.swt || 0) - dt; while (!this.sw || this.sw()) { const n = this.side.next(); if (n.done) { this.side = null; return; } if (typeof n.value === 'number') { this.swt = n.value; this.sw = () => this.swt <= 0; } else this.sw = n.value; } }
  chatter() {   // the calls that come from what is happening
    const { b, r } = this, P = b.player; if (b.mode !== 'fly') return; if (b.incoming && r.call('seeker', 8, 5)) this.tip('flares');
    for (const e of b.foes) if (e.alive && e.goal === 'player' && e.st === 'run' && e.pos.distanceTo(P.pos) < 420) { const d = e.pos.clone().sub(P.pos).normalize(); if (d.dot(P.fwd) < -0.55 && e.fwd.dot(d) < -0.8) { r.call('behind', 7, 15); break; } }
    if (b.t - b.shipT < 0.5 && b.by !== 'rock' && b.by !== 'ram' && !b.foes.some((e) => e.st === 'hold')) r.call('shiphit', 3, 26); if (r.quiet > 9) r.call('praise', 2, 50);
  }
}

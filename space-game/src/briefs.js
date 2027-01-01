// The briefing for missions 2 and 3: where the camera goes on each of the six pages (from, to, looking at, lens), and what is drawn over the picture.
// Mission 1's is where it always was: SHOTS in main.js and map() in hud.js.
import { Vector3, Quaternion } from './three.js';
import { C } from './hud.js';
import { DEPOT } from './kinds.js';
import { ROUTE } from './mission3.js';
const V = (x, y, z) => new Vector3(x, y, z), D = DEPOT.p, Q = new Quaternion().setFromAxisAngle(V(0, 1, 0), DEPOT.yaw), at = (x, y, z) => V(x, y, z).applyQuaternion(Q).add(D), A = (v) => v.toArray(), clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const arc = []; for (let i = 0; i <= 60; i++) { const t = i / 60; arc.push(V(Math.sin(t * Math.PI) * 2100, 0, -760 - t * 3100)); }
const park = at(0, -6, 292), road = [park, ...ROUTE];
/** the lane in front of the bow: a long gold frame */
const lane = (h, cam, k) => { const S = 165, z0 = -745, z1 = -745 - 2500 * k; for (const [x, y] of [[-S, -S], [S, -S], [S, S], [-S, S]]) h.line([V(x, y, z0), V(x, y, z1)], cam, C.gold, 2.4); for (let z = z0; z >= z1; z -= 500) h.line([V(-S, -S, z), V(S, -S, z), V(S, S, z), V(-S, S, z), V(-S, -S, z)], cam, 'rgba(255,176,46,.45)', 1.4); };
export const BRIEFS = {
  2: {
    shots: { 1: [[-1080, 330, 620], [-820, 260, 420], [150, 20, -1700], 48], 2: [[-500, 2900, 1500], [-300, 3050, 1100], [620, 0, -1500], 50], 3: [[-640, 300, -420], [-470, 230, -560], [60, 0, -1750], 46], 4: [[-260, 110, -1890], [-120, 90, -2010], [125, 30, -2420], 40], 5: [[-900, 260, -1500], [-820, 240, -1900], [900, 60, -3300], 50], 6: [[-60, 100, -1960], [20, 84, -2070], [125, 30, -2420], 42] },
    draw(h, b, cam, page, k) {
      if (page === 2) { h.line([V(0, 0, -760), V(0, 0, -3860)], cam, C.gold, 3.6, null, clamp(k / 2.6, 0, 1)); h.line(arc, cam, 'rgba(243,236,220,.7)', 2.4, [10, 9], clamp(k / 2.6, 0, 1)); if (k > 1.6) { h.tag(arc[30], cam, 'Round', 'Sixty days', C.bone, 34, -26); h.tag(V(0, 0, -2500), cam, 'Through', 'One morning', C.gold, -60, -40); } h.tag(V(0, 0, 100), cam, 'Marigold', '', C.bone, -60, 46); }
      if (page === 3) { lane(h, cam, clamp(k / 2.2, 0, 1)); if (k > 1.2) for (const e of b.foes) if (e.spec.kind === 'rock' && e.pos.z > -2100) h.ring(e.pos, cam, 24, C.foe); }
      if (page === 4 || page === 6) for (const e of b.foes) if (e.spec.kind === 'fire') h.tag(e.pos, cam, 'Frozen fuel', page === 4 ? 'One shot sets it off' : 'Stay well back', C.fuel, -150, -120);
      if (page === 5) h.big(clamp(k / 2.4, 0, 1) ** 0.6 * 4000000, 'rocks');
    },
  },
  3: {
    shots: { 1: [[-860, 260, 980], [-700, 220, 820], [500, 20, -1100], 48], 2: [A(at(-760, 250, 620)), A(at(-620, 200, 560)), A(at(0, 0, 40)), 46], 3: [[-200, 3500, 1900], [-100, 3300, 1600], [1050, 0, -650], 46], 4: [A(at(-150, 70, 470)), A(at(-110, 56, 440)), A(at(0, -8, 300)), 44], 5: [A(at(300, 170, 560)), A(at(230, 140, 470)), A(at(0, 10, -20)), 44], 6: [A(at(520, 120, 420)), A(at(500, 110, 330)), A(at(0, 10, -60)), 40] },
    draw(h, b, cam, page, k) {
      if (page === 2) h.tag(at(60, 40, -90), cam, 'Halfway House', 'Five tanks, still full', C.gold, 120, -110);
      if (page === 3) { h.line(road, cam, C.gold, 3.4, [13, 9], clamp(k / 3.2, 0, 1)); h.tag(D, cam, 'Halfway House', 'Three shuttles', C.gold, 50, -40); h.tag(V(0, 0, 100), cam, 'Marigold', 'Hangar at the stern', C.bone, -60, 50); }
      if (page === 4) h.tag(at(-62, 6, 300), cam, 'Supply shuttle', 'Four people, one month of water', C.friend, -60, -110);
      if (page === 5) h.tag(at(0, 30, -30), cam, 'Lights on', 'Nobody home for thirty years', C.gold, -130, -120);
    },
  },
};

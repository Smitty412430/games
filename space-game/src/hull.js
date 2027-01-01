// The solid shape of the Marigold, as a few simple pieces. Distances are to the nearest skin: below zero is inside.
// Game axes: X right, Y up, -Z towards the bow. It matches blender/ships.py.
import { Vector3 } from './three.js';
const cyl = (p, r, z0, z1) => { const a = Math.hypot(p.x, p.y) - r, b = Math.max(z0 - p.z, p.z - z1); return Math.min(Math.max(a, b), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0)); };
const box = (p, x0, x1, y0, y1, z0, z1) => { const a = Math.max(x0 - p.x, p.x - x1), b = Math.max(y0 - p.y, p.y - y1), c = Math.max(z0 - p.z, p.z - z1); return Math.min(Math.max(a, b, c), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0), Math.max(c, 0)); };
export function hullDist(p) {
  _q.set(Math.abs(p.x), Math.abs(p.y), p.z); return Math.min(box(p, -122, 122, -99, 99, -737, -618), box(_q, 57, 86, 42, 67, -794, -694), cyl(p, 72, -624, -590), cyl(p, 130, -606, -376), cyl(p, 104, -380, 385), box(p, -110, 110, -95, 95, 375, 752), box(p, -66, 66, -191, -104, -262, 66), box(p, -28, 28, 50, 150, -385, -320));
}
const _p = new Vector3(), _q = new Vector3();
export function hullNormal(p, out) { const e = 1.5, d = hullDist(p); out.set(hullDist(_p.copy(p).setX(p.x + e)) - d, hullDist(_p.copy(p).setY(p.y + e)) - d, hullDist(_p.copy(p).setZ(p.z + e)) - d); return out.lengthSq() > 1e-9 ? out.normalize() : out.set(0, 1, 0); }
/** the first distance along a line at which it meets the ship, or Infinity */
export function hullRay(o, d, max) { let t = 0; for (let i = 0; i < 40 && t < max; i++) { const k = hullDist(_p.copy(d).multiplyScalar(t).add(o)); if (k < 1) return t; t += Math.max(k, 2); } return Infinity; }
// where the Gleaners cut: [where to hold on, which way is out]
export const GRIPS = [
  { p: new Vector3(0, 104, 90), n: new Vector3(0, 1, 0), what: 'hull' }, { p: new Vector3(112, 30, 500), n: new Vector3(1, 0, 0), what: 'engines' }, { p: new Vector3(10, 97, 560), n: new Vector3(0, 1, 0), what: 'engines' }, { p: new Vector3(104, 0, -120), n: new Vector3(1, 0, 0), what: 'hull' },
];
export const TURRETS = [[0, 131, -500, 0], [0, -131, -500, Math.PI], [131, 0, -500, -Math.PI / 2], [-131, 0, -500, Math.PI / 2], [0, 95, 430, 0], [0, -95, 480, Math.PI], [110, 0, 430, -Math.PI / 2], [-110, 0, 430, Math.PI / 2]].map(([x, y, z, a]) => ({ p: new Vector3(x, y, z), n: new Vector3(-Math.sin(a), Math.cos(a), 0), a, cool: 0, aim: new Vector3(0, 0, -1) }));
export const TUBE = { z0: 300, z1: -752, r: 11 };                                           // the launch tunnel, down the spine and out through the bow
export const BAY = { x: 0, y: -150, mouth: 60, stop: new Vector3(0, -165.9, -45) };         // the hangar, open towards the stern

// What is solid, and where its skin really is. assets/solid.bin is made from the models themselves (tools/make-solids.mjs), so you hit exactly what you see.
// A solid is { form, p, q, size }: which shape, where, which way round, and how big (a number, or a Vector3 when stretched). R: nothing of it is further than this from p.
import { Vector3, Quaternion } from './three.js';
const url = new URL('../assets/solid.bin', import.meta.url), buf = typeof window === 'undefined' ? await import('fs').then((f) => { const b = f.readFileSync(url); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); }) : await (await fetch(url)).arrayBuffer();
const n = new DataView(buf).getUint32(0, true), FORMS = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), L = new Vector3(), G = new Vector3(), Q = new Quaternion();
for (const f of Object.values(FORMS)) f.d = new Int8Array(buf, 4 + n + f.at, f.n[0] * f.n[1] * f.n[2]);
const BOX = [10, 4.3, 4.5]; FORMS.box = { R: Math.hypot(...BOX) }; FORMS.ball = { R: 1 };   // the drifting cargo boxes in mission 3
/** distance from a point to the skin, in the shape's own space. g: which way is out */
function inner(f, p, g) {
  if (f === FORMS.ball) { const r = p.length(); g.copy(p); if (r < 1e-6) g.set(0, 1, 0); else g.divideScalar(r); return r - 1; }
  if (!f.d) { let out = 0, top = -1e9, k = 0; g.set(0, 0, 0); for (let i = 0; i < 3; i++) { const v = p.getComponent(i), a = Math.abs(v) - BOX[i]; if (a > 0) { out += a * a; g.setComponent(i, Math.sign(v) * a); } if (a > top) { top = a; k = i; } } if (out > 0) { g.normalize(); return Math.sqrt(out); } g.setComponent(k, Math.sign(p.getComponent(k)) || 1); return top; }
  const [X, Y, Z] = f.n, D = f.d, u = (p.x - f.o[0]) / f.h, v = (p.y - f.o[1]) / f.h, w = (p.z - f.o[2]) / f.h, x = u < 0 ? 0 : u > X - 1.001 ? X - 1.001 : u, y = v < 0 ? 0 : v > Y - 1.001 ? Y - 1.001 : v, z = w < 0 ? 0 : w > Z - 1.001 ? Z - 1.001 : w, i = x | 0, j = y | 0, k = z | 0, a = x - i, b = y - j, c = z - k, o = i + X * (j + Y * k), y1 = o + X, z1 = o + X * Y, w1 = z1 + X;
  const d00 = D[o] + (D[o + 1] - D[o]) * a, d10 = D[y1] + (D[y1 + 1] - D[y1]) * a, d01 = D[z1] + (D[z1 + 1] - D[z1]) * a, d11 = D[w1] + (D[w1 + 1] - D[w1]) * a, e0 = d00 + (d10 - d00) * b, e1 = d01 + (d11 - d01) * b;
  g.set(((D[o + 1] - D[o]) * (1 - b) + (D[y1 + 1] - D[y1]) * b) * (1 - c) + ((D[z1 + 1] - D[z1]) * (1 - b) + (D[w1 + 1] - D[w1]) * b) * c, (d10 - d00) * (1 - c) + (d11 - d01) * c, e1 - e0); let d = (e0 + (e1 - e0) * c) * f.k; const far = Math.hypot(u - x, v - y, w - z) * f.h;
  if (far > 0) { d += far; g.set(u - x, v - y, w - z); } if (g.lengthSq() < 1e-9) g.copy(p); if (g.lengthSq() < 1e-9) g.set(0, 1, 0); g.normalize(); return d;
}
export const reach = (s) => FORMS[s.form].R * (s.size.isVector3 ? Math.max(s.size.x, s.size.y, s.size.z) : s.size);
/** how far this point is from the skin of a solid (below zero: inside), and in out which way leads away from it. Further off than a few dozen metres it is only a safe guess, never too much */
export function solidDist(s, p, out) {
  const f = FORMS[s.form], S = s.size; L.copy(p).sub(s.p).applyQuaternion(Q.copy(s.q).invert()); if (S.isVector3) { L.divide(S); const d = inner(f, L, G); G.divide(S); const k = G.length(); out.copy(G).divideScalar(k).applyQuaternion(s.q); return d / k; } L.divideScalar(S); const d = inner(f, L, G) * S; out.copy(G).applyQuaternion(s.q); return d;
}

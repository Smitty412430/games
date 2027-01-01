// Who speaks, and when. One voice at a time. Urgent calls cut in; chat that would overlap is dropped; story lines wait their turn.
// No sound here: play(clip) and stop() are given by the page, and the same clock drives the subtitles.
import { PILOTS } from './pilots.js';
export const NAMES = { ines: ['Ines', 'Mission control'], harker: ['Harker', 'Lark One'], bell: ['Bell', "Ship's computer"], vask: ['Vask', 'Deck chief'], crowe: ['Crowe', 'The Toll'], ...Object.fromEntries(PILOTS.map((p) => [p.id, [p.first, 'Lark Four']])) };
export class Radio {
  constructor(lines, { play = () => {}, stop = () => {} } = {}) { this.L = lines; this.play = play; this.cut = stop; this.now = null; this.left = 0; this.q = []; this.used = {}; this.cool = {}; this.t = 0; this.quiet = 9; this.gap = 0; this.log = []; this.me = PILOTS[0].id; }
  /** 'me:big' is whatever the chosen pilot says there */
  pick(k) { k = k.replace(/^me:/, this.me + '_'); const a = this.L[k]; if (!a) throw new Error('No line called ' + k); const u = this.used[k] || (this.used[k] = []); if (u.length >= a.length) this.used[k] = a.length > 1 ? [u[u.length - 1]] : []; const s = this.used[k], free = a.map((_, i) => i).filter((i) => !s.includes(i)), i = free[(Math.random() * free.length) | 0]; s.push(i); return a[i]; }
  clip(k, n) { return n === undefined ? this.pick(k) : this.L[k][n]; }
  /** story lines: said in order, none lost. p 6 */
  tell(...keys) { for (const k of keys) this.q.push(Array.isArray(k) ? { k: k[0], c: this.clip(k[0], k[1]), p: 6 } : { k, c: this.clip(k), p: 6 }); return this; }
  /** calls in the fight. p: 2 chat, 4 useful, 8 urgent. every: seconds before the same call again */
  call(k, p = 2, every = 8) {
    if ((this.cool[k] ?? -99) > this.t - every) return false; const busy = this.now || this.q.length; if (busy) { const top = Math.max(this.now ? this.now.p : 0, this.q.length ? 6 : 0); if (p <= top && !(this.now && p > this.now.p && p > 6)) return false; }
    this.cool[k] = this.t; const was = this.now; if (was && was.p === 6 && this.left > was.c.d * 0.5) this.q.unshift(was); if (was) this.cut(); this.start({ k, c: this.pick(k), p }); return true;
  }
  start(n) { this.now = n; this.left = n.c.d + 0.12; this.quiet = 0; this.log.push([+this.t.toFixed(1), n.c.who, n.c.t]); this.play(n.c); }
  /** cut this line short and go on to the next */
  next() { if (this.now) { this.cut(); this.now = null; this.gap = 0.12; } }
  get busy() { return !!this.now || this.q.length > 0; }
  skip() { if (this.now) this.cut(); this.now = null; this.q.length = 0; this.gap = 0; }
  step(dt) { this.t += dt; this.quiet += dt; if (this.now) { this.left -= dt; if (this.left <= 0) { this.now = null; this.gap = 0.22; } } else if (this.gap > 0) this.gap -= dt; else if (this.q.length) this.start(this.q.shift()); }
}

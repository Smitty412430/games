// The road to Second Morning: which missions there are, which you have flown and how they went. Saved in this browser.
// Losing a mission opens the next one too, but the ship starts that one damaged and the enemy comes in greater numbers, until you win the one you lost.
import { Mission } from './mission.js';
import { Mission2 } from './mission2.js';
import { Mission3 } from './mission3.js';
const KEY = 'marigold.campaign.v1';
export const MISSIONS = [
  { n: 1, M: Mission, name: 'First Light', days: 211, left: 210, line: 'A practice flight with Harker, out past the ringed giant.', big: '4,000 people', small: '211 days to Second Morning', tip: 'Rakes do the most harm once they have hold of the hull. Go for them first, and leave the small ones to Harker.', from: { attack: 'the attack' } },
  { n: 2, M: Mission2, name: 'The Grindstone', days: 182, left: 181, line: 'A belt of broken rock lies right across the road. Clear a lane for the ship.', big: '60 days', small: 'to go round. So we go through', tip: 'Shoot the purple rocks first: they take the others with them. For a Drover, fly past the boulder and turn back at it from behind.', from: { anvil: 'the Anvil', drovers: 'the Drovers', wheel: 'the Grindstone' } },
  { n: 3, M: Mission3, name: 'The Toll', days: 140, left: 139, line: 'Three shuttles are fetching water from an old fuel stop. Bring them home.', big: '3 shuttles', small: 'Twelve people and three months of water', tip: 'When a tug takes a shuttle, drop everything and go for the tug. Clear the mines quickly, so the shuttles never stand still for long.', from: { road: 'the road home', ram: 'the stolen shuttle', boss: 'the Bailiff' } },
];
export const HURT = 650;   // what the ship has left, of 1000, when the last mission was lost
export class Campaign {
  constructor(keep = true) { this.keep = keep; this.log = {}; try { const s = keep && JSON.parse(localStorage.getItem(KEY) || '{}'); if (s && typeof s === 'object') for (const m of MISSIONS) { const r = s[m.n]; if (r && ['won', 'lost'].includes(r.last)) this.log[m.n] = { last: r.last, won: !!r.won, petals: Math.min(12, Math.max(0, r.petals | 0)) }; } } catch { /* private mode, or something else's data */ } }
  open(n) { return n === 1 || !!this.log[n - 1]; }
  hurt(n) { const p = this.log[n - 1]; return !!p && p.last === 'lost'; }
  /** true if these are the most petals yet */
  record(n, won, petals = 0) { const o = this.log[n] || { won: false, petals: 0 }, best = won && petals > o.petals; this.log[n] = { last: won ? 'won' : o.won ? 'won' : 'lost', won: o.won || won, petals: won ? Math.max(petals, o.petals) : o.petals }; if (this.keep) try { localStorage.setItem(KEY, JSON.stringify(this.log)); } catch { /* private mode */ } return best && o.won; }
  /** the one to fly next: the first not yet won, or the last */
  get next() { for (const m of MISSIONS) if (this.open(m.n) && !this.log[m.n]) return m.n; for (const m of MISSIONS) if (!(this.log[m.n] || {}).won) return m.n; return MISSIONS.length; }
}

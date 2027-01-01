// What you can change, saved in this browser.
import { PILOTS } from './pilots.js';
const KEY = 'marigold.settings.v1';
const D = { q: 1, view: 1, aim: true, help: true, easy: false, invert: false, sens: 1, sound: true, music: true, voice: 2, crackle: true, rumble: true, pilot: '', best: null };
export const QUALITY = [{ name: 'Low', dpr: 1, sky: 512, shadow: 2048, stars: 2500, pebbles: 500, fx: 0.6, msaa: 0, bloom: true }, { name: 'High', dpr: 1.25, sky: 1024, shadow: 4096, stars: 5200, pebbles: 1300, fx: 1, msaa: 4, bloom: true }];
export function load() { let s = {}; try { s = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { /* private mode */ } const o = { ...D }; for (const k in D) if (typeof s[k] === typeof D[k] && s[k] !== null) o[k] = s[k]; if (s.best && s.best.petals >= 0) o.best = s.best; if (!PILOTS.some((p) => p.id === o.pilot)) o.pilot = ''; o.q = o.q ? 1 : 0; o.view = o.view ? 1 : 0; o.sens = Math.min(1.5, Math.max(0.5, +o.sens || 1)); o.voice = Math.min(3, Math.max(0, o.voice | 0)); return o; }
export function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* private mode */ } }

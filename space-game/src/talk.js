// The deck conversation: who is speaking, what they say, and the replies you can choose.
import { face } from './faces.js';
import { NAMES } from './radio.js';
const $ = (id) => document.getElementById(id);
export class Talk {
  constructor({ tick, pick }) { this.on = false; this.keys = null; this.askT = 0; this.who = ''; this.o = { tick, pick }; addEventListener('keydown', (e) => this.key(e)); }
  show(on) { if (on === this.on) return; this.on = on; $('talk').hidden = !on; }
  clear() { this.show(false); this.ask(null); this.who = ''; this.said = null; $('words').textContent = $('saidby').textContent = ''; }
  /** options: [key, words] for each reply, or null to put them away */
  ask(options) {
    this.keys = options && options.map((o) => o[0]); this.askT = performance.now(); const R = $('replies'); R.textContent = ''; if (!options) return;
    for (const [k, t] of options) { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; b.textContent = t; b.onclick = () => { if (!this.keys) return; this.o.tick(); this.o.pick(k); }; b.onmouseenter = () => b.focus(); R.append(b); } this.focus(0);
  }
  focus(i) { const B = [...$('replies').children]; if (B.length) B[(i + B.length) % B.length].focus({ preventScroll: true }); }
  get asking() { return this.on && !!this.keys; }
  key(e) { if (!this.asking || $('talk').hidden) return; const d = { ArrowDown: 1, KeyS: 1, ArrowUp: -1, KeyW: -1 }[e.code]; if (!d) return; e.preventDefault(); this.o.tick(); this.focus([...$('replies').children].indexOf(document.activeElement) + d); }
  draw(radio, mouth, t, me) {
    const n = radio.now; if (n && n.c !== this.said) { this.said = n.c; this.who = n.c.who; const [name, job] = NAMES[this.who], s = $('saidby'); s.className = this.who === me ? 'you' : ''; s.innerHTML = `<b>${name}</b>${job}`; $('words').textContent = n.c.t; }
    if (!this.who) return; const c = $('talker'), h = Math.round(c.clientHeight * Math.min(devicePixelRatio, 2)), w = Math.round(h * 0.75); if (c.height !== h || c.width !== w) { c.width = w; c.height = h; } const x = c.getContext('2d'); x.clearRect(0, 0, w, h); face(x, this.who, w, n ? mouth : 0, 0, t, true);
    x.globalCompositeOperation = 'destination-in'; const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#000'); g.addColorStop(0.72, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); const v = x.createLinearGradient(0, 0, 0, h * 0.2); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, '#000'); x.fillStyle = v; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over';   // the edges melt into the hangar
  }
}

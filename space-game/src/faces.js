// The speakers. People are painted portraits (assets/portraits, made by tools/paint-portraits.py); Bell is drawn here by code.
const P = (x, pts, fill) => { x.beginPath(); x.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 6) x.bezierCurveTo(pts[i], pts[i + 1], pts[i + 2], pts[i + 3], pts[i + 4], pts[i + 5]); x.closePath(); x.fillStyle = fill; x.fill(); };
const E = (x, cx, cy, rx, ry, fill, a = 0) => { x.beginPath(); x.ellipse(cx, cy, rx, ry, a, 0, 7); x.fillStyle = fill; x.fill(); };
const L = (x, pts, w, c) => { x.beginPath(); x.moveTo(pts[0], pts[1]); if (pts.length === 6) x.quadraticCurveTo(...pts.slice(2)); else for (let i = 2; i < pts.length; i += 2) x.lineTo(pts[i], pts[i + 1]); x.lineWidth = w; x.strokeStyle = c; x.lineCap = 'round'; x.lineJoin = 'round'; x.stroke(); };
// where things are in each 768 x 1024 portrait: the square shown on the small card [x, y, side], the middle of the lips [x, y], half their width, the chin,
// and bow: how much lower the corners of the mouth are than its middle; tilt: how much lower the right corner is than the middle, for a crooked smile
const AT = {
  sable: { card: [170, 50, 470], lip: [402, 452], w: 54, bow: -4, chin: 530 },
  jonah: { card: [155, 35, 480], lip: [407, 399], w: 47, bow: -9, tilt: -7, chin: 482 },
  mirae: { card: [165, 50, 480], lip: [402, 451], w: 45, bow: -8, chin: 528 },
  arun: { card: [150, 35, 490], lip: [395, 389], w: 32, chin: 488 },
  ines: { card: [155, 40, 480], lip: [395, 407], w: 38, bow: -1, chin: 479 },
  vask: { card: [175, 50, 480], lip: [411, 426], w: 42, bow: 9, chin: 510 },
  crowe: { card: [200, 60, 400], lip: [402, 378], w: 36, bow: -5, chin: 436 },
  harker: { card: [135, 45, 530], lip: [381, 464], w: 57, bow: -9, chin: 562 },
};
const IMG = {}, W = 768, H = 1024;
export const loadFaces = () => Promise.all(Object.keys(AT).map(async (k) => { const i = IMG[k] = new Image(); i.src = `assets/portraits/${k}.jpg`; await i.decode(); }));
/** all: the whole portrait, w by w * 4/3; otherwise the square round the face, w by w */
function person(x, who, w, o, all) {
  const i = IMG[who], a = AT[who]; if (!i) return; const [cx, cy, side] = all ? [0, 0, W] : a.card; x.save(); x.scale(w / side, w / side); x.translate(-cx, -cy); x.drawImage(i, 0, 0, W, H);
  if (o > 0.06) {   // the lips part: each narrow strip below the lip line is squeezed down a little, most in the middle and not at all at the corners or the chin
    const { lip: [lx, ly], w: hw, chin, bow = 0, tilt = 0 } = a, D = (3 + o * 15) * hw / 56, st = 2; for (let u0 = -hw + 1; u0 < hw - 1; u0 += st) { const u = (u0 + st / 2) / hw, d = D * (1 - u * u) ** 0.8, y = ly + bow * u * u + tilt * u, X = lx + u0, e = Math.max(0, d * 0.34 - 1) * (1 - u * u); x.fillStyle = '#1c0a0a'; x.fillRect(X, y - 0.5, st + 0.6, d + 1.5); if (Math.abs(u) < 0.72 && e > 0.4) { x.fillStyle = `rgba(206,192,180,${0.78 - Math.abs(u) * 0.5})`; x.fillRect(X, y, st + 0.6, e); } x.drawImage(i, X, y, st, chin - y, X, y + d, st + 0.6, chin - y - d); }
  } x.restore();
}
function bell(x, m, b, t) {   // the ship's computer: a marigold of light that opens as she talks
  x.fillStyle = '#0a1a26'; x.fillRect(0, 0, 200, 200); const g = x.createRadialGradient(100, 100, 8, 100, 100, 100); g.addColorStop(0, `rgba(255,170,50,${0.34 + m * 0.35})`); g.addColorStop(1, 'rgba(255,140,20,0)'); x.fillStyle = g; x.fillRect(0, 0, 200, 200);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) { const a = (i + (r % 2) / 2) * Math.PI / 6 + t * 0.06 * (r % 2 ? -1 : 1), k = 0.5 + 0.5 * Math.sin(t * 9 + i * 2.1 + r), R = [78, 58, 38][r] * (0.9 + m * (0.10 + 0.14 * k)), w = [13, 11, 8][r]; x.save(); x.translate(100, 100); x.rotate(a); P(x, [0, -14, w, -R * 0.5, w, -R * 0.9, 0, -R, -w, -R * 0.9, -w, -R * 0.5, 0, -14], ['#a8560c', '#e88414', '#ffb838'][r]); L(x, [0, -18, 0, -R * 0.86], 1.4, ['#6e3606', '#a8560c', '#e88414'][r]); x.restore(); }
  E(x, 100, 100, 15, 15, '#fff1cf'); E(x, 100, 100, 8 + m * 4, 8 + m * 4, '#0a1a26');
}
export function face(x, who, s, m = 0, b = 0, t = 0, all = false) { if (who !== 'bell') return person(x, who, s, m, all); x.save(); x.scale(s / 200, s / 200); x.beginPath(); x.rect(0, 0, 200, 200); x.clip(); bell(x, m, b, t); x.restore(); }

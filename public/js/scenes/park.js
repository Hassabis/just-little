import { TAU, alpha, at, burst, cat, city, clamp, clay, cloud, dark, drop, eBack, eIn, eOut, ell, fill, full, g, glow, hand, min, rr, shake, shots, sin, smoke, svg, txt, vgrad } from '../kit.js';

const COL = ['#ffb52e', '#ff6b5e', '#3fb8a8', '#5a8af0'];
const WALL = -112, GAP = 204;
// 车：原点在车尾贴地处，车头朝 +x
function car(c, t, rev, squash = 0) {
  drop(98, 2, 126, 13, 0.42);
  g.save(); g.scale(1 - squash * 0.34, 1 + squash * 0.1);
  const B = svg('M8 -14 L4 -52 Q4 -66 20 -68 L40 -72 Q56 -112 86 -112 L118 -112 Q140 -110 154 -74 L184 -66 Q198 -62 198 -44 L198 -22 Q198 -12 188 -12 L18 -12 Q8 -12 8 -14 Z', [4, -112, 194, 100]);
  clay(B, c, 11);
  const W = svg('M52 -73 Q64 -102 86 -103 L93 -103 L93 -73 Z M101 -103 L118 -103 Q134 -101 144 -73 L101 -73 Z', [52, -103, 92, 30]);
  g.fillStyle = vgrad(-103, -73, '#bfe9f7', '#6fa9d8'); g.fill(W.p);
  g.save(); g.clip(W.p); // 司机扭头往后看
  at(116, -68, -0.08, 0.5, () => { fill(rr(-24, -8, 48, 30, 10), '#8a6cf0'); clay(ell(0, -28, 25, 24), '#f2ae88', 5); fill(ell(4, -46, 27, 14), '#3b2430'); fill(ell(-15, -28, 3.4, 5), '#2b1626'); fill(ell(-3, -28, 3.4, 5), '#2b1626'); fill(ell(-14, -13, 4 + rev * 3, 4 + rev * 2), '#7a2036'); });
  g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(70, -104); g.lineTo(80, -104); g.lineTo(62, -72); g.lineTo(50, -72); g.fill(); g.restore();
  g.strokeStyle = alpha(dark(c, 0.5), 0.4); g.lineWidth = 2; g.beginPath(); g.moveTo(97, -72); g.lineTo(97, -18); g.stroke(); fill(rr(104, -60, 16, 5, 2.5), alpha(dark(c, 0.6), 0.6));
  clay(rr(2, -30, 196, 13, 6), '#f3eee6', 4);
  clay(rr(4, -58, 14, 20, 5), rev > 0.3 ? '#ff4040' : '#b53240', 3); if (rev > 0.3) glow(8, -48, 60, '#ff5040', 0.75); clay(ell(190, -50, 8, 10), '#fff6cf', 3);
  g.restore();
  for (const x of [44, 156]) at(x * (1 - squash * 0.34), -13, 0, 1, () => { clay(ell(0, 0, 21), '#39344e', 6); clay(ell(0, 0, 11), '#e6e9f2', 4); at(0, 0, s_rot, 1, () => { for (let i = 0; i < 3; i++) fill(rr(-1.6, -9, 3.2, 18, 1), 'rgba(60,50,90,.5)'), g.rotate(TAU / 6); }); });
  if (rev > 0.2) smoke(204, -14, t, { n: 5, rise: 26, size: 8, c: '#ffffff', a: 0.55, spread: 14 });
}
let s_rot = 0;
function wall(broken = 0) {
  const top = 0;
  clay(rr(WALL - 70, top, 70, 150, 6), '#d97b66', 9);
  g.save(); g.clip(rr(WALL - 70, top, 70, 150, 6).p); g.strokeStyle = 'rgba(255,230,210,.42)'; g.lineWidth = 3;
  for (let r = 0; r < 8; r++) { const y = top + r * 19; g.beginPath(); g.moveTo(WALL - 80, y); g.lineTo(WALL + 4, y); g.stroke(); for (let i = 0; i < 4; i++) { const x = WALL - 72 + i * 34 + (r % 2) * 17; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 19); g.stroke(); } }
  if (broken) { g.strokeStyle = '#4a1a30'; g.lineWidth = 5; for (const [a, b] of [[-60, -30], [-66, 20], [-40, 54], [-50, -60]]) { g.beginPath(); g.moveTo(WALL, 92); g.lineTo(WALL + a * 0.5 * broken, 92 + b * 0.6 * broken); g.lineTo(WALL + a * 1.2 * broken, 92 + b * broken); g.stroke(); } }
  g.restore(); clay(rr(WALL - 76, top - 9, 82, 14, 6), '#fff0dc', 4);
}
export default {
  sound: 'beep',
  bg(V) {
    full(V, vgrad(-V.hh, 150, '#7f6fe0', '#c09cf0', '#ffd0c8')); glow(120, -80, 260, '#ffe6b0', 0.6); clay(ell(120, -90, 34), '#fff0c0', 7);
    cloud(-60, -190, 0.8, '#ffeaf4'); cloud(150, -210, 0.6, '#ffeaf4', 0.8);
    city(V, 122, { seed: 21, h0: 50, h1: 140, tone: '#c4a4ec', k: 0.34, lit: 0.2 });
    for (let i = 0; i < 14; i++) clay(ell(-V.hw + i * (V.hw / 6), 128, 34, 24), i % 2 ? '#6fbf8a' : '#5fb07c', 6);
    g.fillStyle = vgrad(138, V.hh, '#9a8fb4', '#7a6c9c', '#4c4072'); g.fillRect(-V.hw - 60, 138, V.hw * 2 + 120, V.hh); clay(rr(-V.hw - 60, 132, V.hw * 2 + 120, 12, 4), '#e6dcee', 4);
    g.fillStyle = 'rgba(255,255,255,.8)'; for (const x of [WALL + 6, WALL + 232]) { g.beginPath(); g.moveTo(x, 150); g.lineTo(x + 9, 150); g.lineTo(x - 22, 240); g.lineTo(x - 36, 240); g.fill(); }
    at(20, 208, 0, [1, 0.45], () => txt('P', 0, 0, 86, 'rgba(255,255,255,.8)'));
  },
  draw(s) {
    const { p, t, h, V, R, phase, ft, out } = s, c = COL[Math.floor(R[0] * COL.length)];
    if (phase !== 'fail') {
      s.back(); wall(); const x = WALL + (1 - p) * GAP; s_rot = -(1 - p) * GAP / 21 * -1;
      cat(WALL - 36, -8, 0.68, { t, mood: p > 0.88 ? 'shock' : p > 0.6 ? 'wary' : 'calm', look: [1, 0.8] });
      at(x + sin(t * 40) * h * 0.7, 168, -0.012 * h, 1, () => car(c, t, h));
      const w = h * sin(t * 9); // 指挥的手
      hand(26 + w * 16 + out * 90, -96 - out * 200, -0.5 + w * 0.2, 0.92, 'flat', '#ff7a5a');
      return;
    }
    const [n, q] = shots(ft);
    if (n === 0) {
      s.back(); shake(13 * (1 - q), t); wall(eOut(clamp(q * 3)));
      const sq = eOut(clamp(q * 6)); cat(WALL - 36 - q * 30, -8 - sin(q * 3) * 170, 0.68, { t, mood: 'shock', rot: -q * 4, noShadow: true });
      at(WALL + sq * 6, 168, -0.05 * sq, 1, () => car(c, t, 1, sq));
      burst(WALL + 6, 110, q, { n: 30, v: 420, cs: ['#d97b66', '#fff0dc', c, '#bfe9f7'], size: 11, a0: -2.6, a1: 0, box: 1, life: 1.1 }); smoke(WALL + 20, 110, t, { n: 8, rise: 120, size: 20, c: '#ffffff', a: 0.6 });
      if (q < 0.06) full(V, '#ffffff');
      return;
    }
    full(V, vgrad(-V.hh, V.hh, '#ff9f86', '#ffd0a0', '#ffe9c8')); cloud(-90, -200, 0.9, '#fff0e4'); cloud(120, -150, 0.7, '#fff0e4');
    const T = n === 1 ? q : 1.1 + q, W = V.hw + 80;
    const order = (x) => (W - x) / 58 * Math.min(0.13, 1.4 / (2 * W / 58)); // 从右往左依次倒
    city(V, 200, { seed: 6, h0: 110, h1: 215, depth: n === 1, fx: (i, m, x) => { const k = clamp((T - order(x)) / 0.55), b = k >= 1 ? 0 : 0; return { rot: -1.36 * eIn(k) ** 0.8 + b, px: 0 }; } });
    g.fillStyle = vgrad(200, V.hh, '#c0a0b4', '#7a5c88', '#4c3868'); g.fillRect(-V.hw - 60, 200, V.hw * 2 + 120, V.hh);
    for (let i = 0; i < 12; i++) { const x = W - (i + 0.5) / 12 * W * 2, d = T - order(x) - 0.5; if (d > 0 && d < 1.3) { g.globalAlpha = (1 - d / 1.3) * 0.75; for (let j = 0; j < 3; j++) fill(ell(x + (j - 1) * 26, 190 - d * 24, 20 + d * 26), '#f3dfe0'); g.globalAlpha = 1; } }
    if (n === 1) { at(min(V.hw - 90, 110), 218, 0, 0.5, () => car(c, t, 1, 1)); return; }
    at(-78, 262, 0, 0.92, () => car(c, t, 0, 0.8));
    // 停车罚单从天而降
    const k = eBack(clamp((q - 0.3) / 0.4)); if (q > 0.3) at(-14, 142 - 0, -0.1, k, () => { drop(0, 40, 60, 10, 0.2); clay(rr(-40, -36, 80, 62, 7), '#fffdf2', 4); txt('罚单', 0, -16, 21, '#e8484e'); txt('违停 ×300', 0, 8, 13, '#5a4a6a'); });
    cat(118, 268, 0.74, { t, mood: 'angry', look: [-1, 0] });
    at(118, 0, 0, 1, () => {});
  },
};

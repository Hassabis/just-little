import { TAU, alpha, at, blob, burst, cat, city, clamp, clay, cloud, cos, curve, dark, drop, eOut, ell, fill, full, g, glow, hand, hash, lerp, line, lite, poly, rr, seg, shake, shine, shots, sin, stars, tube, vgrad } from '../kit.js';

const COL = ['#ff5a64', '#ff8f3a', '#4f8df5', '#b56cf0', '#ff6fa8'];
const col = (R) => COL[Math.floor(R[0] * COL.length)];
function balloon(p, R, t, wob) {
  const r = lerp(24, 122 + R[1] * 30, p ** 0.72), c = lite(col(R), seg(p, 0.55, 1) * 0.2), y = 128 - r * 1.1, j = seg(p, 0.82, 1) * wob * 2.5;
  tube([[0, 150], [0, 134]], 12, dark(c, 0.2));
  at(sin(t * 77) * j, y + cos(t * 63) * j, sin(t * 1.6) * 0.02, [1 + sin(t * 12) * 0.012 * wob, 1 - sin(t * 12) * 0.012 * wob], () => {
    clay(poly([[-9, r * 1.02], [9, r * 1.02], [13, r * 1.16], [-13, r * 1.16]], 3), dark(c, 0.12), 3);
    const P = new Path2D(); P.moveTo(0, r * 1.08); P.bezierCurveTo(-r * 0.42, r * 1.02, -r * 1.03, r * 0.52, -r * 1.03, -r * 0.08); P.bezierCurveTo(-r * 1.03, -r * 0.68, -r * 0.58, -r * 1.08, 0, -r * 1.08); P.bezierCurveTo(r * 0.58, -r * 1.08, r * 1.03, -r * 0.68, r * 1.03, -r * 0.08); P.bezierCurveTo(r * 1.03, r * 0.52, r * 0.42, r * 1.02, 0, r * 1.08); const s = { p: P, b: [-r, -r * 1.08, r * 2, r * 2.16] };
    clay(s, c, r * 0.17);
    g.save(); g.clip(s.p); const q = g.createRadialGradient(r * 0.3, r * 0.45, 0, r * 0.3, r * 0.45, r); q.addColorStop(0, 'rgba(255,240,200,.4)'); q.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = q; g.fillRect(-r * 1.3, -r * 1.3, r * 2.6, r * 2.6);
    const v = seg(p, 0.8, 1); if (v > 0) for (let i = 0; i < 9; i++) { const a = i * 0.7 + 0.3; line(curve([[cos(a) * r * 1.05, sin(a) * r], [cos(a + 0.12) * r * 0.86, sin(a + 0.12) * r * 0.84], [cos(a) * r * (1 - 0.42 * v), sin(a) * r * (1 - 0.42 * v)]]), alpha(dark(c, 0.4), 0.4 * v), 2.4); }
    g.restore();
    shine(-r * 0.5, -r * 0.52, r * 0.2, r * 0.3, 0.62, 0.7); shine(-r * 0.22, -r * 0.82, r * 0.06, r * 0.1, 1, 0.6);
    const E = '#3a1428', k = r / 100;
    for (const q of [-1, 1]) {
      if (p > 0.82) { fill(ell(q * 30 * k, -4 * k, 14 * k, 16 * k), '#fff'); fill(ell(q * 30 * k, 2 * k, 4 * k), E); } else { fill(ell(q * 26 * k, 0, 6.5 * k, 9 * k), E); shine(q * 26 * k - 2 * k, -4 * k, 2.4 * k, 3 * k, 0, 0.9); }
      fill(ell(q * 48 * k, 20 * k, 13 * k, 8 * k), 'rgba(255,60,70,.32)');
    }
    if (p > 0.82) line(curve([[-14 * k, 30 * k], [-5 * k, 24 * k], [5 * k, 34 * k], [14 * k, 27 * k]]), E, 5 * k); else line(curve([[-11 * k, 20 * k], [0, 32 * k], [11 * k, 20 * k]]), E, 4.5 * k);
  });
  return y;
}
export default {
  sound: 'pump',
  bg(V) {
    full(V, vgrad(-V.hh, 180, '#3fa9ee', '#8fd6f7', '#dff4ee')); glow(-V.hw * 0.7, -V.hh * 0.7, 300, '#fff3c0', 0.75);
    cloud(-120, -180, 0.95); cloud(128, -238, 0.75); cloud(150, -70, 0.6, '#ffffff', 0.75); cloud(-150, -40, 0.5, '#ffffff', 0.7);
    city(V, 132, { seed: 11, h0: 30, h1: 84, step: 36, tone: '#bfe2f4', k: 0.45, depth: false });
    clay(ell(-V.hw * 0.7, 230, 240, 120), '#9ad67a', 14); clay(ell(V.hw * 0.75, 236, 260, 126), '#86cc72', 14); clay(ell(0, 470, V.hw * 2.2 + 200, 310), '#6dbd66', 20);
    for (let i = 0; i < 26; i++) { const x = (hash(i * 3) * 2 - 1) * V.hw, y = 214 + hash(i) * 150; if (i % 3) { line(curve([[x - 4, y - 8], [x, y]]), 'rgba(40,120,70,.45)', 2.4); line(curve([[x + 4, y - 9], [x, y]]), 'rgba(40,120,70,.45)', 2.4); } else { for (let j = 0; j < 5; j++) fill(ell(x + cos(j * 1.257) * 4, y + sin(j * 1.257) * 4, 2.7), i % 2 ? '#fff' : '#ffd3e2'); fill(ell(x, y, 2.4), '#ffc93f'); } }
  },
  draw(s) {
    const { p, t, h, V, R, phase, ft, out } = s;
    const pump = (a) => {
      drop(112, 214, 58, 11, 0.32);
      tube([[96, 200], [56, 226], [22, 208], [0, 150]], 9, '#4a4668');
      const y = 86 + sin(t * 15) * 24 * a + (1 - a) * -20;
      tube([[112, y], [112, 150]], 9, '#dfe6f1'); clay(rr(94, 132, 36, 78, 10), '#ffc93f', 7); clay(rr(80, 202, 64, 14, 7), '#e8914a', 4); clay(rr(80, y - 8, 64, 16, 8), '#4a4668', 5);
      hand(114, y, -0.5, 0.95, 'grip', '#ff8b5a');
    };
    if (phase !== 'fail') {
      s.back(); drop(0, 216, 40 + p * 100, 14, 0.22);
      cat(-128, 232, 0.72, { t, mood: p > 0.86 ? 'shock' : p > 0.6 ? 'wary' : 'calm', look: [0.7, -0.9], wag: 2 + p * 5 });
      const lift = out * 10; g.save(); g.translate(0, -lift); clay(rr(-9, 142, 18, 20, 5), '#4a4668', 3); balloon(p, R, t, h); g.restore(); pump(h);
      return;
    }
    const [n, q] = shots(ft), c = col(R);
    if (n === 0) {
      s.back(); shake(12 * (1 - q), t); pump(0);
      const k = eOut(q);
      for (const [d, w, a] of [[0, 34, 0.8], [0.12, 20, 0.5]]) { const z = clamp(k - d); g.strokeStyle = `rgba(255,255,255,${a * (1 - q)})`; g.lineWidth = w * (1 - z) + 2; g.beginPath(); g.arc(0, -10, 40 + z * 460, 0, TAU); g.stroke(); }
      if (q < 0.4) { const pts = []; for (let i = 0; i < 28; i++) { const a = (i / 28) * TAU, r = (i % 2 ? 90 : 190) * eOut(q / 0.2 > 1 ? 1 : q / 0.2); pts.push([cos(a) * r, sin(a) * r - 10]); } g.globalAlpha = 1 - q / 0.4; clay(poly(pts), '#ffe27a', 10); fill(ell(0, -10, 80), '#fff'); g.globalAlpha = 1; }
      burst(0, -10, q, { n: 34, v: 620, grav: 500, cs: [c, lite(c, 0.4), dark(c, 0.2)], size: 17, box: 1, life: 1.2 });
      cat(-128 - k * 90, 232 - sin(q * 3) * 130, 0.72, { t, mood: 'shock', rot: -q * 5, noShadow: true });
      if (q < 0.09) full(V, '#ffffff');
      return;
    }
    if (n === 1) {
      full(V, vgrad(-V.hh, V.hh, '#ffb27a', '#ffd9b0', '#fff0d8')); shake(5 * (1 - q), t);
      const wx = lerp(-V.hw - 120, V.hw + 200, q / 0.8);
      city(V, 240, { seed: 6, h1: 220, fx: (i, m, x) => { const d = clamp((wx - x) / 120); return { rot: d * (0.42 + sin(t * 16 + i) * 0.05) * (1 - seg(q, 0.8, 1.1) * 0.3), px: 0.5, dx: d * 14, sy: 1 - d * 0.12 }; } });
      g.fillStyle = vgrad(240, V.hh, '#b08a90', '#6d5270'); g.fillRect(-V.hw - 60, 240, V.hw * 2 + 120, V.hh);
      for (let i = 0; i < 4; i++) { g.strokeStyle = `rgba(255,255,255,${0.7 - i * 0.16})`; g.lineWidth = 16 - i * 3; g.beginPath(); g.arc(wx - 420 - i * 34, 120, 420, -0.9, 0.7); g.stroke(); }
      burst(wx - 100, 150, q, { n: 30, v: 420, grav: 200, cs: [c, '#ffffff', '#ffd98f'], size: 9, a0: -1.6, a1: 0.2, box: 1 });
      cat(wx - 40, -60 + sin(t * 7) * 20, 0.75, { t, mood: 'shock', rot: q * 8, noShadow: true });
      return;
    }
    full(V, vgrad(-V.hh, V.hh, '#1b1550', '#4a2a80', '#a04a88')); stars(V, 60, t);
    for (let i = 0; i < 7; i++) {
      const per = 1.7, k = ((t + i * 0.43) % per) / per, id = Math.floor((t + i * 0.43) / per) * 7 + i, x = (hash(id) * 2 - 1) * Math.min(V.hw, 260) * 0.85, y = -190 + hash(id * 3) * 170, cc = COL[id % COL.length];
      if (k < 0.25) line(curve([[x, lerp(200, y, k * 4) + 24], [x, lerp(200, y, k * 4)]]), '#ffe9b0', 3);
      else { const z = (k - 0.25) / 0.75, r = eOut(z) * 86; glow(x, y, 90, cc, 0.6 * (1 - z)); for (let j = 0; j < 18; j++) { const a = (j / 18) * TAU; for (const m of [1, 0.6]) fill(ell(x + cos(a) * r * m, y + sin(a) * r * m + z * z * 34, 3.8 * (1 - z) + 0.4), m === 1 ? lite(cc, 0.25) : '#ffe9b0'); } }
    }
    city(V, 236, { seed: 13, tone: '#4a2a78', k: 0.45, lit: 0.75, h1: 190 });
    g.fillStyle = vgrad(236, V.hh, '#4a2a68', '#22123e'); g.fillRect(-V.hw - 60, 236, V.hw * 2 + 120, V.hh);
    for (let i = 0; i < 9; i++) { const x = (i - 4) * 66; tube([[x, 232], [x, 218]], 3, '#ffd98f'); clay(ell(x, 212 + sin(t * 3 + i), 11, 9), '#ff4a4a', 3); glow(x, 212, 26, '#ff7a4a', 0.5); }
    const fall = eOut(clamp(q / 1.2)); cat(sin(t) * 12, lerp(-V.hh - 40, 60, fall), 0.85, { t, mood: 'angry', noShadow: true, rot: sin(t * 1.2) * 0.12 });
    at(sin(t) * 12, lerp(-V.hh - 40, 60, fall) - 128, sin(t * 1.2) * 0.12, 1, () => { g.strokeStyle = '#fff'; g.lineWidth = 1.6; for (const x of [-44, 0, 44]) { g.beginPath(); g.moveTo(x, -8); g.lineTo(x * 0.3, 40); g.stroke(); } clay(poly([[-58, -4], [-46, -44], [0, -62], [46, -44], [58, -4], [30, -12], [0, -4], [-30, -12]], 9), c, 9); });
  },
};

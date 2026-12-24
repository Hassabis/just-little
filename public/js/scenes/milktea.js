import { TAU, abs, alpha, at, cat, city, clamp, clay, cloud, curve, dark, drop, eOut, ell, fill, full, g, glow, hand, hash, lerp, line, lite, plant, poly, rng, room, rr, seg, shine, shots, sin, tube, vgrad, water, win } from '../kit.js';

const TEAS = ['#d39a63', '#c98a5a', '#d6a27a', '#b98ec4', '#a9bf78'];
const tea = (R) => TEAS[Math.floor(R[0] * TEAS.length)];
const geo = (R) => ({ H: 205 + R[1] * 45, a: 72 + R[2] * 14, b: 50 + R[3] * 9, base: 176 });

function pearl(x, y, r) { fill(ell(x, y, r), '#3a1a22'); g.fillStyle = alpha('#8a4a4a', 0.5); g.beginPath(); g.arc(x + r * 0.2, y + r * 0.25, r * 0.6, 0, TAU); g.fill(); shine(x - r * 0.35, y - r * 0.4, r * 0.28, r * 0.18, -0.6, 0.8); }

function cup(p, R, t, pour) {
  const { H, a, b, base } = geo(R), c = tea(R), top = base - H;
  const wAt = (y) => lerp(b, a, (base - y) / H);
  drop(8, base + 3, b * 1.9, 18, 0.42);
  const glass = poly([[-a, top], [a, top], [b, base], [-b, base]], 9);
  fill(ell(0, top, a, 10), 'rgba(255,255,255,.35)');
  g.save(); g.clip(poly([[-a, top - 30], [a, top - 30], [b - 1, base - 6], [-b + 1, base - 6]], 7).p);
  g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(-100, top - 30, 200, H + 60);
  const y = base - 8 - (H - 8) * p, w = wAt(y), dome = seg(p, 0.955, 1) * 7;
  g.fillStyle = vgrad(y, base, lite(c, 0.32), c, dark(c, 0.22));
  g.beginPath(); g.moveTo(-w - 4, y); g.lineTo(w + 4, y); g.lineTo(w, base); g.lineTo(-w, base); g.fill();
  // 焦糖挂壁
  for (let i = 0; i < 5; i++) { const x = -w + (i + 0.6) * (w * 2 / 5), l = 24 + hash(i + R[1] * 9) * 50; g.strokeStyle = alpha(dark(c, 0.45), 0.2); g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y + 10); g.quadraticCurveTo(x + sin(t + i) * 8, y + l * 0.5, x + 4, y + l); g.stroke(); }
  const rnd = rng(7);
  for (let i = 0; i < 26; i++) {
    const row = Math.floor(i / 8), px = (i % 8 - 3.5) * (b * 2 / 8.6) + (row % 2) * 6, lift = pour * abs(sin(t * 5 + i * 1.9)) * 7;
    pearl(px + rnd() * 3, base - 17 - row * 12 - rnd() * 3 - lift, 7.4);
  }
  for (let i = 0; i < 9; i++) { const k = (t * 0.5 + hash(i)) % 1, by = lerp(base - 30, y + 6, k); if (by > y) fill(ell((hash(i * 3) - 0.5) * b * 1.5, by, 1.5 + hash(i) * 2), 'rgba(255,255,255,.4)'); }
  // 液面
  const wob = sin(t * 9) * 1.6 * pour;
  g.fillStyle = lite(c, 0.5); g.beginPath(); g.ellipse(0, y, w + 1, 9 + wob, 0, 0, TAU); g.fill();
  if (dome) { g.beginPath(); g.ellipse(0, y, w + 1, 9 + dome, 0, Math.PI, TAU); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.ellipse(-w * 0.35, y - 2 - dome * 0.6, w * 0.3, 2.6, 0, 0, TAU); g.fill();
  if (pour > 0.05) for (let i = 0; i < 3; i++) { const k = (t * 1.6 + i / 3) % 1; g.strokeStyle = `rgba(255,255,255,${0.6 * (1 - k)})`; g.lineWidth = 2; g.beginPath(); g.ellipse(0, y, 10 + k * w * 0.85, 1.5 + k * 7, 0, 0, TAU); g.stroke(); }
  g.restore();
  // 杯壁高光
  g.save(); g.clip(glass.p);
  g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.moveTo(-a + 13, top); g.lineTo(-a + 28, top); g.lineTo(-b + 20, base); g.lineTo(-b + 9, base); g.fill();
  g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.moveTo(a - 22, top); g.lineTo(a - 15, top); g.lineTo(b - 10, base); g.lineTo(b - 15, base); g.fill();
  g.restore();
  line(glass, 'rgba(255,255,255,.55)', 2.4);
  g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 3.6; g.beginPath(); g.ellipse(0, top, a, 9, 0, 0, Math.PI); g.stroke();
  // 贴纸
  const ly = base - H * 0.44;
  g.globalAlpha = 0.95; clay(ell(0, ly, 27), '#fff4e2', 4); g.globalAlpha = 1;
  fill(poly([[-15, ly - 8], [-12, ly - 21], [-2, ly - 13]], 2), '#f0708c'); fill(poly([[15, ly - 8], [12, ly - 21], [2, ly - 13]], 2), '#f0708c'); fill(ell(0, ly, 17, 14), '#f0708c');
  for (const s of [-1, 1]) fill(ell(s * 6, ly - 1, 2, 2.8), '#fff'); line(curve([[-4, ly + 5], [-2, ly + 7], [0, ly + 5], [2, ly + 7], [4, ly + 5]]), '#fff', 1.6);
  return y;
}
function pitcher(h, out, R, t, y) {
  const c = tea(R), sx = out * 170, sy = -150 - out * 190, ang = lerp(-0.28, -0.98, h);
  if (h > 0.25 && out < 0.2) {
    const w = 15 * seg(h, 0.25, 0.8), q = curve([[0, sy + 2], [-3, sy + 22], [sin(t * 13) * 1.5, y]]);
    line(q, dark(c, 0.12), w); line(q, c, w * 0.78); g.save(); g.translate(-w * 0.16, 0); line(q, alpha(lite(c, 0.8), 0.7), w * 0.2); g.restore();
    fill(ell(0, y, w * 0.95, 4.5), lite(c, 0.7));
  }
  at(sx, sy, ang, 1, () => {
    tube([[104, -4], [142, 2], [140, 52], [100, 66]], 14, '#e8edf5');
    clay(poly([[-3, -4], [22, -14], [106, -14], [116, 88], [18, 88], [14, 22]], 11), '#dfe6f1', 10);
    fill(ell(58, -11, 46, 6), dark(c, 0.15)); fill(ell(56, -10, 40, 4), lite(c, 0.25));
    clay(rr(34, 26, 56, 32, 10), '#f7879e', 4); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(62, 51); g.bezierCurveTo(40, 38, 50, 28, 62, 37); g.bezierCurveTo(74, 28, 84, 38, 62, 51); g.fill();
    shine(30, 34, 4, 22, 0.05, 0.6);
    hand(142, 24, 0.95 - ang * 0.35 - 0.6, 0.9, 'grip', '#3fae9a');
  });
}
export default {
  sound: 'pour',
  bg(V) {
    room(V, '#f49fb0', '#b9694f', 150);
    win(-104, -120, 116, 170, ['#ffe9c2', '#ffc9a8', '#f7a3b4'], '#fff1e4', () => { for (let i = 0; i < 9; i++) glow(-150 + hash(i) * 100, -190 + hash(i * 3) * 150, 12 + hash(i * 7) * 14, '#fff0c0', 0.7); });
    for (const y of [-118, -34]) { clay(rr(70, y, V.hw + 40, 10, 5), '#c97a5c', 4); g.fillStyle = 'rgba(80,20,60,.12)'; g.fillRect(74, y + 10, V.hw, 12); }
    ['#ffd98f', '#a9dcc8', '#c7b0ef', '#ffd98f', '#ff9f8a', '#a9dcc8'].forEach((c, i) => { const x = 92 + i * 40, y = i % 2 ? -118 : -34; clay(rr(x, y - 42, 31, 42, 8), c, 5); clay(rr(x + 3, y - 51, 25, 12, 4), '#fff4e2', 3); shine(x + 7, y - 24, 2, 11, 0, 0.5); });
    plant(-V.hw + 14, 152, 0.9);
    for (let i = 0; i < 5; i++) { g.strokeStyle = 'rgba(80,20,30,.13)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-V.hw - 60, 190 + i * 46); g.bezierCurveTo(-60, 180 + i * 48, 60, 204 + i * 46, V.hw + 60, 188 + i * 47); g.stroke(); }
  },
  draw(s) {
    const { p, t, h, R, V, out, ft, phase } = s, c = tea(R), { H, a, b, base } = geo(R);
    if (phase !== 'fail') {
      s.back();
      cat(136, 190, 0.74, { t, mood: p > 0.9 ? 'shock' : p > 0.7 ? 'wary' : 'calm', look: [-1, lerp(0.8, -0.7, p)], wag: 2 + p * 5 });
      const { H: hh } = geo(R), y = base - 8 - (hh - 8) * p;
      cup(p, R, t, h); pitcher(h, out, R, t, y);
      return;
    }
    const [n, q, ] = shots(ft);
    if (n === 0) {
      s.back(); g.translate(sin(ft * 60) * 2, 0);
      const lvl = lerp(V.hh + 40, 70, eOut(seg(q, 0.2, 1)));
      const grow = eOut(q);
      drop(0, base + 4, 90 + grow * 190, 20 + grow * 30, 0.2);
      fill(ell(0, base + 8, 60 + grow * V.hw * 1.2, 10 + grow * 34), c); fill(ell(-20, base + 4, 40 + grow * V.hw * 0.8, 5 + grow * 20), lite(c, 0.25));
      cup(1, R, t, 1);
      const top = base - H;
      fill(ell(0, top - 3, a + 6, 15), lite(c, 0.45));
      for (const k of [-1, 1]) for (let i = 0; i < 3; i++) tube([[k * (a - 14 * i), top + i * 5], [k * (a + 5 - 14 * i), top + 30], [k * (lerp(a, b, eOut(q)) + 4 - 12 * i), lerp(top + 30, base + 6, eOut(clamp(q * 2.2 - i * 0.2)))]], 17 - i * 3, i ? lite(c, 0.12) : c);
      pitcher(1, 0, R, t, top);
      const cy = Math.min(190, lvl + 8);
      cat(136 + seg(q, 0.45, 1) * 70, cy, 0.74, { t, mood: 'shock', rot: seg(q, 0.4, 1) * 0.5, noShadow: true });
      water(V, lvl, c, t * 1.6, { amp: 15, a: 0.95 });
      return;
    }
    full(V, vgrad(-V.hh, 200, '#7fc4ec', '#ffd9c4', '#ffc0a8'));
    if (n === 1) {
      cloud(-90, -210, 0.9); cloud(130, -150, 0.7);
      const wx = lerp(-V.hw - 260, V.hw + 120, q / 1.1);
      city(V, 190, { seed: 4, fx: (i, m, x) => ({ rot: x < wx + 20 ? sin(t * 9 + i) * 0.05 + 0.1 : 0, dy: x < wx ? 18 : 0 }) });
      g.fillStyle = vgrad(190, V.hh, '#8b7a96', '#5c4a70'); g.fillRect(-V.hw - 60, 190, V.hw * 2 + 120, V.hh);
      // 奶茶巨浪
      const wave = new Path2D(); wave.moveTo(-V.hw - 90, V.hh + 90); wave.lineTo(-V.hw - 90, 40); wave.bezierCurveTo(wx - 190, 50, wx - 110, -150, wx + 40, -120); wave.bezierCurveTo(wx + 120, -104, wx + 110, -30, wx + 62, -44); wave.bezierCurveTo(wx + 10, -52, wx + 20, 120, wx + 120, V.hh + 90); wave.closePath();
      clay({ p: wave, b: [wx - 260, -150, 400, 500] }, c, 22);
      for (let i = 0; i < 12; i++) { const px = wx - 200 + hash(i) * 230, py = 40 + hash(i * 3) * 210 + sin(t * 6 + i) * 8; pearl(px, py, 9 + hash(i * 5) * 9); }
      for (let i = 0; i < 14; i++) fill(ell(wx + 20 + hash(i) * 100, -110 + hash(i * 3) * 80 + sin(t * 10 + i) * 5, 5 + hash(i * 7) * 9), lite(c, 0.7));
      cat(wx + 6, -112, 0.8, { t, mood: 'shock', rot: 0.25 + sin(t * 8) * 0.1, noShadow: true });
      return;
    }
    const lvl = lerp(170, 62, eOut(clamp(q / 1.6)));
    glow(90, -120, 200, '#fff0b0', 0.7); cloud(-120, -190, 1); cloud(140, -80, 0.7, '#ffe6da');
    water(V, lvl - 24, dark(c, 0.12), t * 0.8, { amp: 7, a: 0.7 });
    city(V, 210, { seed: 4, h0: 120, h1: 235, fx: (i) => ({ rot: sin(t * 1.4 + i * 2) * 0.025 + (hash(i) - 0.5) * 0.16 }) });
    at(-6, lvl + 40 + sin(t * 1.6) * 7, sin(t * 1.1) * 0.09 + 0.12, 0.62, () => { g.translate(0, -176); cup(1, R, t, 0.2); });
    at(112, lvl + sin(t * 1.8) * 6, sin(t * 1.5) * 0.12, 1, () => { clay(ell(0, 4, 52, 13), '#e9b872', 6); clay(ell(0, 0, 46, 9), '#ffe3ae', 4); cat(0, 2, 0.66, { t, mood: 'angry', noShadow: true }); });
    for (let i = 0; i < 9; i++) pearl((hash(i * 3) * 2 - 1) * V.hw, lvl + 16 + sin(t * 2 + i) * 6 + hash(i) * 14, 10 + hash(i * 5) * 9);
    water(V, lvl + 22, c, t, { amp: 11, a: 0.93 });
    for (let i = 0; i < 6; i++) pearl((hash(i * 7 + 1) * 2 - 1) * V.hw, lvl + 62 + sin(t * 1.6 + i * 2) * 8 + hash(i) * 60, 13 + hash(i * 5) * 9);
  },
};

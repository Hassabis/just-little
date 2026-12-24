import { abs, alpha, at, burst, cat, city, clay, curve, dark, drop, eIn, ell, fill, flame, floor, full, g, glow, hand, hash, lerp, line, lite, min, poly, ramp, rr, seg, shake, shots, sin, smoke, stars, tube, txt, vgrad, win } from '../kit.js';

function phone(p, t, { num, hot = 0 } = {}) {
  const c = hot ? '#ff4a3a' : ramp([[0, '#ff7a4a'], [0.35, '#ffc145'], [0.7, '#4fdc8c'], [1, '#2ff0a0']], p);
  clay(rr(-80, -150, 160, 300, 30), '#3b3d5c', 9);
  const sc = rr(-70, -140, 140, 280, 22);
  g.save(); g.clip(sc.p);
  g.fillStyle = vgrad(-140, 140, hot ? '#5a1020' : '#1b2150', hot ? '#8a1a1a' : '#0f1233'); g.fillRect(-80, -150, 160, 300);
  const y = 140 - 280 * p;
  const wave = new Path2D(); wave.moveTo(-80, 160);
  for (let x = -80; x <= 80; x += 8) wave.lineTo(x, y + sin(x / 20 + t * 4) * 4 * (1 - p * 0.6));
  wave.lineTo(80, 160); wave.closePath();
  g.fillStyle = vgrad(y, 140, lite(c, 0.35), c, dark(c, 0.3)); g.fill(wave);
  for (let i = 0; i < 12; i++) { const k = (t * (0.3 + hash(i) * 0.4) + hash(i * 3)) % 1, by = lerp(140, y, k); fill(ell((hash(i * 7) - 0.5) * 120, by, 2 + hash(i) * 4), 'rgba(255,255,255,.28)'); }
  fill(rr(-20, -132, 40, 11, 6), '#0a0c20');
  txt(num ?? `${min(99, floor(p * 100))}`, 0, -8, num && num.length > 3 ? 54 : 78, '#fff', { stroke: alpha('#0f1233', 0.35), w: 8, max: 130 });
  txt('%', 0, 48, 28, 'rgba(255,255,255,.85)');
  fill(poly([[4, 74], [-13, 100], [-2, 100], [-6, 120], [13, 92], [2, 92]], 2), '#fff6c0');
  g.fillStyle = 'rgba(255,255,255,.1)'; g.beginPath(); g.moveTo(-10, -150); g.lineTo(44, -150); g.lineTo(-40, 150); g.lineTo(-94, 150); g.fill();
  g.restore();
}
function plug(d, t, held) {
  tube([[0, 150 + d], [0, 230 + d], [-70, 300], [-60, 460]], 11, '#e9edf7');
  if (held > 0.3) for (let i = 0; i < 4; i++) { const k = (t * 1.6 + i / 4) % 1; glow(lerp(0, -34, k * k), lerp(262, 160, k), 14, '#7dffd0', 0.8 * (1 - abs(k - 0.5))); }
  clay(rr(-11, 128 + d, 22, 16, 3), '#c9d2e6', 3); clay(rr(-20, 142 + d, 40, 52, 11), '#f4f6fc', 6);
}
export default {
  sound: 'hum',
  bg(V) {
    full(V, vgrad(-V.hh, V.hh, '#2b2f74', '#3c3a8c', '#4a3a86'));
    win(-94, -170, 130, 170, ['#141a4a', '#38307c', '#7a4a90'], '#5a559c', () => { stars({ hw: 180, hh: 260 }, 60); clay(ell(-120, -215, 17), '#ffeeb8', 4); for (let i = 0; i < 6; i++) { const h = 24 + hash(i) * 50; fill(rr(-160 + i * 24, -85 - h, 23, h + 5, 2), '#241f5c'); fill(rr(-154 + i * 24, -76 - h, 5, 5, 1), '#ffd67a'); fill(rr(-146 + i * 24, -62 - h, 5, 5, 1), '#ffd67a'); } });
    glow(150, -200, 230, '#ffb36a', 0.4); tube([[150, -V.hh - 20], [150, -232]], 5, '#26234f'); clay(poly([[124, -196], [138, -236], [162, -236], [176, -196]], 8), '#ff9c5a', 6); fill(ell(150, -196, 23, 6), '#ffe9b0');
    g.fillStyle = vgrad(206, V.hh, '#7a5aa8', '#4a3278', '#2a1c50'); g.fillRect(-V.hw - 60, 206, V.hw * 2 + 120, V.hh); g.fillStyle = 'rgba(255,220,255,.4)'; g.fillRect(-V.hw - 60, 206, V.hw * 2 + 120, 2.5);
  },
  draw(s) {
    const { p, t, h, V, phase, ft, out } = s;
    if (phase !== 'fail') {
      s.back();
      const c = ramp([[0, '#ff7a4a'], [0.4, '#ffc145'], [1, '#2ff0a0']], p);
      glow(0, -40, 270, c, 0.35 + 0.25 * h);
      cat(-134, 228, 0.7, { t, mood: p > 0.9 ? 'shock' : h > 0.3 ? 'wary' : 'sleep', look: [0.9, -0.6] });
      drop(0, 212, 120, 16, 0.4);
      const d = lerp(46, 0, h) + out * 34, j = seg(p, 0.88, 1) * h;
      plug(d - 44 + 44, t, h);
      at(sin(t * 80) * j * 2.4, -34 + sin(t * 63) * j * 1.6, 0, 1, () => phone(p, t));
      g.save(); g.translate(0, d - 34 + 34); hand(20, 172, 0.12, 0.95, 'grip', '#ff7b8d'); g.restore();
      if (out > 0 && out < 1) burst(0, 122, out * 0.5, { n: 12, v: 240, grav: 500, cs: ['#fff3a0', '#7dffd0'], size: 4, life: 0.5, a0: 0.2, a1: 2.9 });
      return;
    }
    const [n, q] = shots(ft);
    if (n === 0) {
      s.back(); shake(3 + q * 7, t);
      glow(0, -40, 340, '#ff5a3a', 0.7);
      plug(0, t, 1);
      const k = 1 + eIn(q) * 0.7;
      at(0, -34, sin(t * 40) * 0.03 * (1 + q * 2), [k * (1 + 0.1 * sin(t * 30)), k], () => phone(1, t, { hot: 1, num: String(Math.round(lerp(100, 9999, eIn(q)))) }));
      cat(-134, 228, 0.7, { t, mood: 'shock' });
      for (let i = 0; i < 6; i++) { const a = floor(t * 18) + i * 9, x = (hash(a) - 0.5) * 260, y = (hash(a * 3) - 0.6) * 360; line(curve([[x * 0.5, y * 0.5], [x * 0.7 + 14, y * 0.7 - 10], [x * 0.8 - 12, y * 0.8 + 12], [x, y]]), '#fff6b0', 3); }
      return;
    }
    if (n === 1) {
      full(V, vgrad(-V.hh, V.hh, '#151a4e', '#4a3a96', '#b0609a')); stars(V, 50, t);
      const drk = q / 0.9;
      city(V, 240, { seed: 8, tone: '#2a2362', k: 0.62, lit: 0.6, h1: 230, off: seg(drk, 0.2, 1) * 0.6 });
      g.fillStyle = '#231c4e'; g.fillRect(-V.hw - 60, 240, V.hw * 2 + 120, V.hh);
      const y = lerp(150, -V.hh - 160, eIn(q / 1.1) * 0.8 + q * 0.2);
      for (let i = 0; i < 16; i++) { const yy = y + 80 + i * 26; if (yy < 260) fill(ell(sin(i * 2) * (6 + i), yy, 14 + i * 2.4), alpha(i < 4 ? '#ffc070' : '#c9b8e0', 0.5 - i * 0.026)); }
      flame(0, y + 86, 34, t); at(0, y + 122, 0, [0.8, -1.4], () => flame(0, 0, 40, t));
      at(sin(t * 30) * 2, y, 0.05, 0.46, () => phone(1, t, { hot: 1, num: '9999' }));
      cat(-4, y - 66, 0.6, { t, mood: 'shock', noShadow: true });
      return;
    }
    full(V, vgrad(-V.hh, V.hh, '#0c0e30', '#1b1850', '#30205e')); stars(V, 100, t);
    glow(60, -90, 200, '#ffe9b0', 0.4); clay(ell(60, -90, 66), '#ffe9b8', 12);
    for (const [x, y, r] of [[36, -112, 11], [84, -60, 13], [34, -66, 7]]) fill(ell(x, y, r), 'rgba(190,140,90,.3)');
    at(88, -122, 0.7, 0.3, () => phone(0, t, { num: '0' })); smoke(96, -150, t, { n: 6, size: 9, c: '#cbb8e0', rise: 60, spread: 10 });
    city(V, 250, { seed: 8, tone: '#120f34', k: 0.86, h1: 215, off: 1, depth: false });
    g.fillStyle = '#0c0a26'; g.fillRect(-V.hw - 60, 250, V.hw * 2 + 120, V.hh);
    // 全城只剩猫眼
    for (let i = 0; i < 11; i++) {
      const x = (i - 5) * 62 + hash(i) * 20, y = 60 + hash(i * 3) * 170;
      if (abs(x) > V.hw + 20 || (t * 0.7 + hash(i * 9)) % 2.2 < 0.12 || q < 0.25 + hash(i) * 0.7) continue;
      const z = i === 5 ? 1.9 : 0.8 + hash(i * 7) * 0.4;
      for (const k of [-1, 1]) { glow(x + k * 9 * z, y, 18 * z, '#ffe04a', 0.5); fill(ell(x + k * 9 * z, y, 6 * z, 5.4 * z), '#ffe04a'); fill(ell(x + k * 9 * z, y, 1.6 * z, 4.6 * z), '#1a1030'); }
    }
  },
};

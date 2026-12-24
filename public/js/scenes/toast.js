import { alpha, at, burst, cat, clamp, clay, cloud, curve, dark, drop, eBack, eOut, earth, ell, fill, flame, full, g, glow, hand, hash, lerp, line, plant, ramp, room, rr, seg, shake, shine, shots, sin, smoke, space, stars, svg, tube, vgrad, win } from '../kit.js';

const BREAD = svg('M-50 48 L-50 -12 C-72 -26 -62 -60 -26 -58 C-12 -64 12 -64 26 -58 C62 -60 72 -26 50 -12 L50 48 Q50 58 40 58 L-40 58 Q-50 58 -50 48 Z', [-64, -62, 128, 120]);
const doneness = (p) => ramp([[0, '#fff0cf'], [0.35, '#fbdc9c'], [0.65, '#efb455'], [0.88, '#e39a35'], [0.97, '#cf7f2a'], [1, '#b4611f']], p >= 1 ? 0 : p);
function toast(p, mood, t) {
  const c = p >= 1 ? '#4f2c28' : doneness(p);
  clay(BREAD, dark(c, 0.3), 5);
  g.save(); g.scale(0.86, 0.86); clay(BREAD, c, 7);
  g.clip(BREAD.p);
  for (let i = 0; i < 34; i++) fill(ell((hash(i) - 0.5) * 112, (hash(i * 3.3) - 0.5) * 108, 1 + hash(i * 7) * 2.6), alpha(dark(c, 0.4), 0.22));
  const q = g.createRadialGradient(0, 0, 20, 0, 0, 78); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, alpha(dark(c, 0.55), 0.1 + p * 0.4)); g.fillStyle = q; g.fillRect(-70, -70, 140, 140);
  g.restore();
  const E = '#3a1a20';
  for (const s of [-1, 1]) {
    const x = s * 17;
    if (mood === 'bliss') line(curve([[x - 7, -4], [x, -11], [x + 7, -4]]), E, 3.4);
    else if (mood === 'shock') { fill(ell(x, -6, 9, 10), '#fff'); fill(ell(x, -6, 3), E); } else { fill(ell(x, -6, 4.6, 6), E); shine(x - 1.5, -8.5, 1.7, 2, 0, 0.9); }
    fill(ell(s * 30, 8, 8, 5), 'rgba(255,90,70,.4)');
  }
  if (mood === 'shock') fill(ell(0, 15, 7, 9), '#7a2036'); else line(curve([[-8, 8], [0, 16], [8, 8]]), E, 3);
}
function toaster(p, h, t, pop, heat) {
  drop(0, 156, 170, 20, 0.4);
  for (const x of [-84, 84]) clay(rr(x - 14, 138, 28, 16, 6), '#3d3550', 4);
  const by = lerp(52, 60, h), mood = p > 0.93 ? 'shock' : p > 0.55 ? 'bliss' : 'calm';
  if (pop > 0) { g.save(); g.beginPath(); g.rect(-400, -700, 800, 640); g.clip(); at(0, lerp(40, -92, pop), sin(t * 2) * 0.04, 1, () => toast(p, 'bliss', t)); g.restore(); }
  clay(rr(-128, -58, 256, 204, 44), '#ef5b52', 15);
  clay(rr(-74, -66, 148, 15, 7), '#b83a42', 4); fill(rr(-64, -62, 128, 7, 4), '#4a1424');
  const w = rr(-86, -30, 172, 146, 24);
  clay(rr(-94, -38, 188, 162, 30), '#fff0dc', 5);
  g.save(); g.clip(w.p); g.fillStyle = vgrad(-30, 116, '#4b2032', '#2c1024'); g.fillRect(-90, -34, 180, 156);
  for (let i = 0; i < 5; i++) { const y = -14 + i * 29, on = heat * (0.75 + 0.25 * sin(t * 9 + i)); line(curve([[-80, y], [80, y]]), ramp([[0, '#6d3a44'], [1, '#ff7a2a']], on), 5); if (on > 0.1) glow(0, y, 100, '#ff6a1a', 0.22 * on); }
  if (pop <= 0) at(0, by, 0, 1, () => toast(p, mood, t));
  if (heat > 0.05) { g.fillStyle = alpha('#ff8a2a', 0.15 * heat); g.fillRect(-90, -34, 180, 156); }
  g.fillStyle = 'rgba(255,255,255,.15)'; g.beginPath(); g.moveTo(-50, -34); g.lineTo(-14, -34); g.lineTo(-62, 120); g.lineTo(-98, 120); g.fill();
  g.restore();
  line(w, 'rgba(90,20,50,.35)', 2.5);
  fill(rr(107, -22, 9, 104, 5), '#8d2636');
  shine(-112, 10, 5, 34, 0.02, 0.4);
  const ly = lerp(-14, 66, h);
  clay(rr(96, ly - 10, 42, 21, 9), '#fff0dc', 5);
  return ly;
}
export default {
  sound: 'sizzle',
  bg(V) {
    room(V, '#ffcc55', '#6fb7a8', 146);
    g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 2.5;
    for (let y = -20; y < 146; y += 42) { g.beginPath(); g.moveTo(-V.hw - 60, y); g.lineTo(V.hw + 60, y); g.stroke(); for (let x = -V.hw - 60 + ((y + 20) % 84 ? 34 : 0); x < V.hw + 60; x += 68) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 42); g.stroke(); } }
    clay(rr(-V.hw - 60, -34, V.hw * 2 + 120, 14, 5), '#fff0cf', 4);
    win(60, -190, 170, 150, ['#9fdcf5', '#d9f3ee', '#fff1c9'], '#fff6e0', () => { cloud(20, -200, 0.5); cloud(110, -170, 0.4); fill(ell(20, -108, 90, 40), '#9fd07e'); fill(ell(120, -104, 80, 44), '#7fc07a'); });
    plant(136, -108, 0.62, '#ff8a6a');
    for (const [x, c, l] of [[-150, '#ff7f6a', 70], [-118, '#5fb0a0', 58], [-86, '#f7f0e0', 64]]) { tube([[x, -262], [x, -262 + l]], 6, '#a3683f'); clay(ell(x, -262 + l + 13, 13, 17), c, 4); } clay(rr(-172, -270, 110, 9, 4), '#a3683f', 3);
  },
  draw(s) {
    const { p, t, h, V, phase, ft, out } = s;
    if (phase !== 'fail') {
      s.back(); const tremble = seg(p, 0.85, 1) * h;
      cat(-140, 186, 0.68, { t, mood: p > 0.92 ? 'shock' : 'calm', look: [1, -0.4] });
      g.save(); g.translate(sin(t * 70) * tremble * 2, 0);
      const ly = toaster(p, h * (1 - out), t, eBack(out), h); g.restore();
      if (p > 0.5) smoke(0, -66, t, { n: 7, a: seg(p, 0.5, 1) * 0.55, c: ramp([[0, '#fff6e8'], [1, '#6a4a58']], seg(p, 0.75, 1)), rise: 120, size: 13 });
      hand(120 + out * 120, ly - 12 - out * 60 - (1 - h) * 12, -1.32, 0.92, 'point', '#7a6cf0');
      return;
    }
    const [n, q] = shots(ft);
    if (n === 0) {
      s.back(); full(V, alpha('#5a1020', q * 0.45)); shake(4 + q * 6, t);
      toaster(1, 1, t, 0, 1);
      for (let i = 0; i < 9; i++) flame((i - 4) * 28, -46 + (i % 2) * 14, (24 + hash(i) * 26) * eOut(q * 1.6 > 1 ? 1 : q * 1.6), t + i);
      smoke(0, -90, t, { n: 12, a: 0.75, c: '#3a2236', rise: 260, size: 34, spread: 60 });
      cat(-140, 186, 0.68, { t, mood: 'shock' });
      return;
    }
    if (n === 1) {
      full(V, vgrad(-V.hh, V.hh, ramp([[0, '#4aa6ea'], [1, '#1d1450']], q / 1.1), ramp([[0, '#bfe8f7'], [1, '#6a3a90']], q / 1.1)));
      stars(V, Math.floor(80 * seg(q, 0.4, 1)), t);
      for (let i = 0; i < 9; i++) { const y = ((hash(i) * 900 + q * 1500) % 900) - 450; cloud((hash(i * 3) * 2 - 1) * V.hw, y, 0.5 + hash(i * 5) * 0.8, '#ffffff', 0.75 * (1 - q * 0.7)); }
      g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 3; for (let i = 0; i < 16; i++) { const x = (hash(i * 7) * 2 - 1) * V.hw, y = ((hash(i) * 900 + q * 2600) % 900) - 450; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 60); g.stroke(); }
      const x = sin(t * 5) * 9, y = lerp(150, -30, eOut(q));
      for (let i = 0; i < 9; i++) at(x + (i - 4) * 12, y + 58, 0, [1, -1], () => flame(0, 0, 38 + hash(i) * 26, t + i));
      smoke(x, y + 330, -t + 99, { n: 9, rise: 200, size: 30, c: '#4a2a40', a: 0.5 });
      at(x, y, sin(t * 6) * 0.08, 1.15, () => toast(1, 'shock', t));
      cat(x, y - 62, 0.86, { t, mood: 'shock', noShadow: true });
      return;
    }
    space(V, t); earth(-V.hw * 0.55, V.hh * 0.62, 150, t);
    const k = clamp(q / 0.35), hit = q - 0.35, burn = seg(hit, 0, 1.2);
    glow(20, -20, 190, burn > 0.3 ? '#ff9a4a' : '#fff0c0', 0.45);
    g.save(); if (hit > 0 && hit < 0.4) shake(7 * (1 - hit / 0.4), t);
    const m = ell(20, -10, 100); clay(m, ramp([[0, '#fbe9b9'], [0.5, '#dd9a45'], [1, '#8a4c22']], burn), 18);
    g.save(); g.clip(m.p); for (const [a, b, r] of [[-22, -60, 15], [70, 40, 19], [-30, 44, 12], [22, 62, 9]]) { fill(ell(20 + a * 0.9, -10 + b, r), 'rgba(110,50,30,.28)'); }
    g.strokeStyle = `rgba(70,26,20,${burn * 0.6})`; g.lineWidth = 7; for (let i = -3; i < 4; i++) { g.beginPath(); g.moveTo(20 + i * 30 - 60, 110); g.lineTo(20 + i * 30 + 60, -130); g.stroke(); } g.restore();
    at(lerp(-V.hw - 60, 0, k), lerp(200, -54, k), lerp(-3, -0.35, k), 0.62, () => toast(1, 'shock', t)); g.restore();
    burst(4, -40, hit, { n: 22, v: 300, grav: 0, cs: ['#ffd27a', '#8a4c22', '#fff2cc'], size: 8, life: 1.3 });
    if (hit > 0) { smoke(20, -100, t, { n: 8, rise: 110, size: 20, c: '#bba0c8', a: 0.5 }); cat(72, -92, 0.6, { t, mood: 'angry', noShadow: true, rot: 0.3 }); }
  },
};

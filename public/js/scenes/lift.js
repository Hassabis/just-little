import { abs, at, blob, burst, cat, clamp, clay, dark, drop, eBack, eIn, eOut, ell, fill, floor, full, g, glow, guy, hand, hash, lerp, lite, plant, poly, room, rr, seg, shake, shots, sin, stars, tube, vgrad } from '../kit.js';

const CS = ['#ff8a6a', '#5a8af0', '#ffc93f', '#b07af0', '#4fb8a0', '#ff7aa0', '#8a9cf0'], HS = ['#3b2430', '#8a4a2c', '#2f3560', '#c9a06a'];
const N = 14;
const slot = (i) => { const r = floor(i / 5), k = i % 5; return { x: (k - 2) * 33 + (r % 2) * 13 - 4, y: 150 - r * 50 - hash(i) * 5, r: r ? (hash(i * 3) - 0.5) * 0.9 : (hash(i * 3) - 0.5) * 0.12 }; };
function cabin(p, t, { sag = 0, snap = 0, extra } = {}) {
  const y0 = -92, y1 = 156;
  // 钢缆：一股一股崩断
  for (let i = 0; i < 5; i++) { const x = (i - 2) * 11, broke = p > [0.72, 0.99, 0.94, 0.985, 0.85][i] || snap; if (broke) { if (snap !== 2) tube([[x, -520], [x + sin(t * 9 + i) * 8, -190], [x + 16 * (i - 2) + sin(t * 12) * 6, -160]], 5, '#a8b0c4'); tube([[x, y0 - 10], [x + (i - 2) * 9, y0 - 34], [x + (i - 2) * 16, y0 - 28]], 5, '#a8b0c4'); } else tube([[x, -520], [x + sin(t * 60 + i) * seg(p, 0.7, 1) * 1.6, -150], [x, y0 - 8]], 5, '#c4cce0'); }
  g.translate(0, sag);
  clay(rr(-40, y0 - 24, 80, 20, 8), '#5a5678', 5); clay(rr(-112, y0 - 10, 224, y1 - y0 + 24, 20), '#dfe4f0', 10);
  const inn = rr(-98, y0 + 6, 196, y1 - y0 - 4, 10); g.save(); g.clip(inn.p); g.fillStyle = vgrad(y0, y1, '#fff0c8', '#e8b98a', '#a8705e'); g.fillRect(-110, y0, 220, y1 - y0 + 10); glow(0, y0 + 10, 130, '#fff6d0', 0.5);
  g.strokeStyle = 'rgba(120,60,60,.16)'; g.lineWidth = 3; for (let i = -2; i < 3; i++) { g.beginPath(); g.moveTo(i * 40, y0); g.lineTo(i * 40, y1); g.stroke(); } g.restore();
  const n = p * N, body = (i) => { const s = slot(i), k = eOut(clamp((n - i) / 1.15)); if (k <= 0) return; const jig = sin(t * 14 + i * 2) * seg(p, 0.6, 1) * 1.6; guy(lerp(250, s.x, k) + jig, s.y - sin(k * Math.PI) * 14, 0.8, { c: CS[i % 7], hair: HS[i % 4], rot: s.r * k, mood: p > 0.82 ? 'shock' : i % 5 === 2 ? 'sleep' : 'calm', t, arms: p > 0.82 ? hash(i) : 0 }); };
  for (let i = N - 1; i >= 0; i--) { g.save(); if (n - i > 1.15) { g.beginPath(); g.rect(-100, -260, 200, 520); g.clip(); } body(i); g.restore(); }
  extra && extra();
  for (const k of [-1, 1]) { clay(rr(k > 0 ? 98 : -116, y0 + 2, 18, y1 - y0 + 4, 6), '#b9c2d8', 5); } clay(rr(-114, y1 - 1, 228, 15, 6), '#8a90ac', 5);
}
export default {
  sound: 'crowd',
  bg(V) {
    room(V, '#4aa898', '#c9a58a', 180); // 井道
    clay(rr(-142, -V.hh - 60, 284, V.hh + 244, 14), '#fff0dc', 9); g.fillStyle = vgrad(-V.hh, 176, '#241c40', '#3b2f5c'); g.fillRect(-126, -V.hh - 60, 252, V.hh + 234);
    g.strokeStyle = 'rgba(255,255,255,.06)'; g.lineWidth = 4; for (let y = -V.hh; y < 170; y += 44) { g.beginPath(); g.moveTo(-126, y); g.lineTo(126, y); g.stroke(); }
    g.fillStyle = vgrad(180, V.hh, '#e6c4a4', '#b98a78', '#6a4a62'); g.fillRect(-V.hw - 60, 180, V.hw * 2 + 120, V.hh); g.strokeStyle = 'rgba(120,60,70,.16)'; g.lineWidth = 2.5; for (let i = -8; i < 9; i++) { g.beginPath(); g.moveTo(i * 60, 180); g.lineTo(i * 150, V.hh + 50); g.stroke(); }
    plant(-V.hw + 14 - 0, 196, 0.95, '#ffb04a');
  },
  draw(s) {
    const { p, t, h, V, phase, ft, out } = s;
    if (phase !== 'fail') {
      s.back(); const j = seg(p, 0.8, 1); g.save(); g.translate(sin(t * 50) * j * 1.8 * h, 0); cabin(p, t, { sag: p * 9 }); g.restore();
      if (j > 0 && h > 0.3) burst(0, -120, (t * 1.7) % 0.5, { n: 9, v: 230, grav: 700, cs: ['#ffe27a', '#fff'], size: 4, life: 0.5, seed: floor(t * 1.7 * 2) });
      // 超载指针
      at(0, -146, 0, 1, () => { clay(rr(-52, -30, 104, 48, 14), '#3b3560', 6); for (let i = 0; i < 9; i++) { const a = Math.PI * (1 + (i + 0.5) / 9); fill(ell(Math.cos(a) * 34, 10 + sin(a) * 30, 3.4), ['#4fdc8c', '#4fdc8c', '#4fdc8c', '#a8e060', '#ffd04a', '#ffd04a', '#ff9a3a', '#ff5a4a', '#ff3a3a'][i]); } const a = Math.PI * (1 + p) + sin(t * 40) * 0.04 * p; tube([[0, 10], [Math.cos(a) * 26, 10 + sin(a) * 24]], 4.5, '#fff'); });
      cat(-146, 238, 0.68, { t, look: [1, -0.5], mood: p > 0.85 ? 'wary' : 'calm' }); // 它在等最后一个位置
      const w = abs(sin(t * 8)) * h; hand(102 - w * 22 + out * 160, 70, 0.08, 1, 'flat', '#ff7a5a');
      return;
    }
    const [n, q] = shots(ft);
    if (n === 0) {
      s.back(); const jump = clamp(q / 0.4), f = eIn(clamp((q - 0.5) / 0.5)); if (q > 0.4) shake(6, t);
      g.save(); g.beginPath(); g.rect(-V.hw - 60, -V.hh - 60, V.hw * 2 + 120, V.hh + 60 + 184 + f * 600); g.clip();
      at(0, f * 640, sin(t * 30) * 0.02, 1, () => cabin(1, t, { sag: 9 + (q > 0.4 ? 6 : 0), snap: q > 0.42, extra: () => jump >= 1 && cat(10, -62, 0.6, { t, mood: 'bliss', noShadow: true }) })); g.restore();
      if (jump < 1) cat(lerp(-146, 10, jump), lerp(238, -46, jump) - sin(jump * Math.PI) * 110, 0.66, { t, mood: 'bliss', noShadow: true, rot: jump * 0.4 });
      burst(0, -110, q - 0.42, { n: 24, v: 380, cs: ['#ffe27a', '#fff', '#c4cce0'], size: 7, life: 0.8 });
      return;
    }
    if (n === 1) { // 穿过地层
      const L = ['#8a5a4a', '#b8744e', '#7a4a6a', '#d0604a', '#ff8a3a', '#ffd04a'], H = 230, scr = q * 1150;
      for (let i = 0; i < 9; i++) { const y = -V.hh - 40 + i * H - scr, c = L[Math.min(5, i)]; if (y > V.hh + 60 || y < -V.hh - H - 60) continue; const w = new Path2D(); w.moveTo(-V.hw - 70, y + H + 60); for (let x = -V.hw - 70; x <= V.hw + 70; x += 12) w.lineTo(x, y + sin(x / 40 + i * 2) * 13); w.lineTo(V.hw + 70, y + H + 60); w.closePath(); g.fillStyle = vgrad(y, y + H, lite(c, 0.18), c, dark(c, 0.2)); g.fill(w); for (let j = 0; j < 9; j++) clay(ell((hash(i * 9 + j) * 2 - 1) * V.hw, y + 40 + hash(i * 5 + j) * 170, 7 + hash(j) * 13, 6 + hash(j * 3) * 8), dark(c, 0.22), 4); }
      const fy = 90 - scr + 420; at(-122, fy, -0.3, 1, () => { clay(ell(0, 0, 25, 20), '#fff4dc', 5); clay(rr(12, -2, 34, 17, 7), '#fff4dc', 4); fill(ell(4, -4, 6), '#5a3a4a'); for (let i = 0; i < 4; i++) fill(poly([[18 + i * 7, 13], [23 + i * 7, 13], [20 + i * 7, 21]]), '#fff4dc'); for (let i = 0; i < 4; i++) tube([[-24 - i * 13, 8 + i * 5], [-30 - i * 13, 30 + i * 5]], 6, '#fff4dc'); });
      const d = rr(-128, -V.hh - 60, 256, V.hh + 210, 0); g.fillStyle = 'rgba(30,14,40,.62)'; g.fill(d.p);
      g.strokeStyle = 'rgba(255,240,200,.45)'; g.lineWidth = 4; for (let i = 0; i < 14; i++) { const x = (hash(i * 7) * 2 - 1) * 124, y = (((hash(i) * 900 - q * 2600) % 900) + 900) % 900 - 450; if (y < 90) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 80); g.stroke(); } }
      glow(0, 190, 220, '#ff8a3a', q * 0.8); shake(5, t); at(0, 20, sin(t * 17) * 0.05, 0.92, () => cabin(1, t, { snap: 2, extra: () => cat(10, -62, 0.6, { t, mood: 'shock', noShadow: true }) }));
      return;
    }
    full(V, vgrad(-V.hh, 200, '#2a3a8a', '#6fb0e8', '#dff4ff')); stars(V, 30, t); // 南极 + 极光
    g.save(); g.globalCompositeOperation = 'lighter'; for (let j = 0; j < 3; j++) { const pth = new Path2D(); pth.moveTo(-V.hw - 60, -190 + j * 40); for (let x = -V.hw - 60; x <= V.hw + 60; x += 14) pth.lineTo(x, -200 + j * 44 + sin(x / 60 + t * 0.8 + j) * 24); for (let x = V.hw + 60; x >= -V.hw - 60; x -= 14) pth.lineTo(x, -120 + j * 44 + sin(x / 60 + t * 0.8 + j + 0.4) * 24); g.fillStyle = ['rgba(90,255,190,.2)', 'rgba(120,160,255,.2)', 'rgba(240,120,255,.13)'][j]; g.fill(pth); } g.restore();
    for (const [x, w, hh] of [[-150, 130, 130], [120, 150, 160], [10, 120, 90]]) { clay(poly([[x - w, 190], [x - w * 0.2, 190 - hh], [x + w * 0.2, 190 - hh * 0.8], [x + w, 190]], 9), '#bfe0f6', 12); }
    clay(ell(0, 440, V.hw * 2 + 200, 280), '#f2faff', 20);
    const up = eBack(clamp(q / 0.5)); g.save(); g.beginPath(); g.rect(-V.hw - 60, -V.hh - 60, V.hw * 2 + 120, V.hh + 60 + 196); g.clip(); at(0, lerp(420, 74, up), 0.1 + sin(t * 2) * 0.01, 0.8, () => { cabinTop(t); }); g.restore();
    clay(blob([[-130, 214], [-120, 180], [-50, 188], [0, 178], [60, 190], [124, 178], [134, 214], [0, 232]]), '#ffffff', 9); burst(0, 180, q, { n: 30, v: 380, cs: ['#fff', '#d9f0ff'], size: 13, a0: -2.9, a1: -0.2, life: 1.2 });
    cat(8, lerp(330, -30, up), 0.8, { t, mood: 'angry', noShadow: true });
    for (const [x, y, z] of [[-138, 236, 1], [142, 240, 1.05], [-98, 256, 0.75]]) at(x, y - abs(sin(t * 4 + x)) * 4, sin(t * 2 + x) * 0.05, z, () => { drop(0, 2, 28, 6, 0.2); clay(blob([[-23, 0], [-25, -40], [0, -72], [25, -40], [23, 0]]), '#39406a', 7); fill(blob([[-15, -2], [-16, -32], [0, -46], [16, -32], [15, -2]]), '#fff'); for (const k of [-1, 1]) { fill(ell(k * 7, -45, 4.6, 5.4), '#fff'); fill(ell(k * 7 + (x < 0 ? 1.4 : -1.4), -45, 2.2), '#2b1626'); clay(ell(k * 9, 0, 9, 4.6), '#ffa53a', 2); } clay(poly([[-6, -39], [6, -39], [0, -29]], 2), '#ffa53a', 2); });
  },
};
function cabinTop(t) { cabin(1, t, { snap: 2 }); }

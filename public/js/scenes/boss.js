import { PI, TAU, abs, alpha, at, blob, burst, cat, catHead, city, clamp, clay, cloud, cos, curve, dark, drop, eIn, eOut, earth, ell, fill, full, g, glow, guy, hand, lerp, line, max, plant, poly, room, rr, seg, shake, shine, shots, sin, smoke, space, tube, txt, vgrad, win } from '../kit.js';

// 老板转头：0 背对 → 1 正脸。途中有假动作
export const turn = (p, R) => {
  const bump = (c, w, a) => a * max(0, 1 - ((p - c) / w) ** 2);
  return p >= 1 ? 1 : bump(0.28 + R[0] * 0.15, 0.07, 0.17) + bump(0.58 + R[1] * 0.1, 0.06, 0.24) + seg(p, 0.8, 1) ** 1.6 * 0.6;
};
function boss(a, t, rage = 0) {
  const th = (1 - a) * PI, sx = sin(th), cz = cos(th), skin = lerp(0, 1, rage) > 0.4 ? '#f0705a' : '#f0b088';
  const chair = () => { const w = 62 + 24 * abs(cz); clay(rr(-w + sx * 10, -34, w * 2, 176, 34), '#4a4668', 12); for (let i = 1; i < 4; i++) { g.strokeStyle = 'rgba(20,10,50,.22)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-w + 18 + sx * 10, -34 + i * 42); g.lineTo(w - 18 + sx * 10, -34 + i * 42); g.stroke(); } shine(-w + 22 + sx * 10, 14, 5, 30, 0.04, 0.2); };
  if (cz > 0) chair();
  // 身体
  clay(blob([[-78, 150], [-80, 30], [-46, -8], [46, -8], [80, 30], [78, 150]]), '#5a6478', 11);
  if (cz > -0.35) { const x = sx * 34; fill(poly([[x - 20 * abs(cz) - 5, -8], [x + 20 * abs(cz) + 5, -8], [x, 62]], 4), '#fff'); clay(poly([[x - 6, -4], [x + 6, -4], [x + 9, 44], [x, 56], [x - 9, 44]], 2), '#e8484e', 3); }
  if (cz <= 0) chair();
  // 头
  at(0, -62 + (cz <= 0 ? 0 : 0), 0, 1, () => {
    clay(rr(-15, 34, 30, 28, 8), dark(skin, 0.12), 4);
    for (const s of [-1, 1]) { const q = th + s * PI / 2, z = cos(q); if (z < 0.2) clay(ell(sin(q) * 49, 4, 9 + abs(cos(q)) * 2, 13), dark(skin, 0.06), 3); }
    const H = ell(0, 0, 50, 48); clay(H, skin, 9);
    g.save(); g.clip(H.p);
    const hx = -sx * 34; // 后脑勺头发的中心
    const front = clamp((cz + 0.2) / 0.9);
    fill(blob([[hx - 62, -14 - front * 30], [hx - 40, -70], [hx + 40, -70], [hx + 62, -14 - front * 30], [hx + 48, lerp(40, -30, front)], [hx, lerp(52, -34, front)], [hx - 48, lerp(40, -30, front)]]), '#3b2a38');
    for (let i = 0; i < 7; i++) { g.strokeStyle = 'rgba(255,230,240,.1)'; g.lineWidth = 3; g.beginPath(); g.moveTo(hx + (i - 3) * 14, -60); g.quadraticCurveTo(hx + (i - 3) * 18, -10, hx + (i - 3) * 14, 40); if (front < 0.4) g.stroke(); }
    if (cz < 0.1) { fill(ell(hx * 1.1, -28, 19 * abs(cz) + 3, 13), skin); shine(hx * 1.1 - 5, -32, 6, 3.4, -0.4, 0.55); }
    g.restore();
    const f = (phi, y, fn) => { const q = th + phi, z = cos(q); if (z > 0.08) at(sin(q) * 48, y, 0, [z ** 0.6, 1], fn); };
    const E = '#2b1626';
    for (const s of [-1, 1]) {
      f(s * 0.4, -6, () => { fill(ell(0, 0, 9, rage ? 9 : 6.4), '#fff'); fill(ell(0, 1, 3.8), rage ? '#ff2a2a' : E); });
      f(s * 0.42, -20, () => tube([[-11, s * (rage ? 7 : -3)], [11, s * (rage ? -7 : 3)]], 6.5, '#3b2a38'));
    }
    f(0, 6, () => clay(ell(0, 0, 7.5, 9), dark(skin, 0.1), 3));
    f(0, 20, () => clay(blob([[-20, 4], [-9, -6], [0, -2], [9, -6], [20, 4], [0, 3]]), '#3b2a38', 2));
    f(0, 31, () => (rage ? (fill(rr(-14, -6, 28, 14, 6), '#7a2036'), fill(rr(-11, -5, 22, 5, 2), '#fff')) : line(curve([[-8, 2], [0, -2], [8, 2]]), E, 3)));
    if (rage) for (const s of [-1, 1]) smoke(s * 56, -4, t, { n: 5, rise: 46, size: 9, c: '#ffffff', a: 0.7, spread: 9 });
  });
}
function phone(t) {
  clay(rr(-54, -92, 108, 184, 18), '#34355a', 7);
  const sc = rr(-47, -84, 94, 168, 12);
  g.save(); g.clip(sc.p); g.fillStyle = vgrad(-84, 84, '#ffb3c8', '#ffd98f'); g.fillRect(-50, -90, 100, 180);
  for (let i = 0; i < 5; i++) { const k = (t * 0.7 + i / 5) % 1, x = 32 + sin(k * 7 + i) * 6, y = lerp(70, -60, k); g.globalAlpha = 1 - k; g.fillStyle = '#ff4a6a'; at(x, y, 0, 0.9 + k * 0.4, () => { g.beginPath(); g.moveTo(0, 7); g.bezierCurveTo(-14, -4, -5, -12, 0, -4); g.bezierCurveTo(5, -12, 14, -4, 0, 7); g.fill(); }); }
  g.globalAlpha = 1;
  at(-4, 14 + abs(sin(t * 7)) * -12, sin(t * 7) * 0.2, 0.86, () => catHead({ mood: 'bliss', t, fur: '#c8b6d8' }));
  fill(rr(-40, 58, 52, 6, 3), 'rgba(255,255,255,.85)'); fill(rr(-40, 68, 36, 5, 2.5), 'rgba(255,255,255,.55)'); g.restore();
}
export default {
  sound: 'tick',
  bg(V) {
    room(V, '#86ccbb', '#d8a06a', 176);
    win(-98, -160, 138, 150, ['#aee3f6', '#e6f6ee'], '#f6fff8', () => { city({ hw: 170, hh: 300 }, -80, { seed: 5, h0: 30, h1: 80, step: 34, tone: '#cfe6f2', k: 0.5, depth: false }); });
    for (let i = 0; i < 5; i++) fill(rr(-172, -238 + i * 14, 148, 9, 2), 'rgba(255,255,255,.72)');
    drop(108, -142, 80, 70, 0.14); clay(rr(48, -218, 124, 98, 10), '#ffffff', 4); line(rr(48, -218, 124, 98, 10), '#b98a62', 5);
    txt('KPI', 80, -196, 19, '#ff6a5a'); line(curve([[62, -140], [92, -158]]), '#5a8af0', 4); line(curve([[92, -158], [114, -150]]), '#5a8af0', 4); line(curve([[114, -150], [156, -200]]), '#5a8af0', 4);
    plant(-V.hw + 22, 178, 1.1, '#f2b04a');
  },
  draw(s) {
    const { p, t, h, V, R, phase, ft, out } = s;
    const front = (hh) => { // 自己的工位
      g.fillStyle = vgrad(206, V.hh, '#f0c896', '#c98a58', '#8a5240'); g.fillRect(-V.hw - 60, 206, V.hw * 2 + 120, V.hh); g.fillStyle = 'rgba(255,250,230,.75)'; g.fillRect(-V.hw - 60, 206, V.hw * 2 + 120, 3);
      drop(-128, 238, 44, 9, 0.3); clay(rr(-152, 186, 44, 50, 9), '#ff8b7a', 5); tube([[-108, 198], [-92, 204], [-94, 220], [-108, 224]], 7, '#ff8b7a'); smoke(-130, 184, t, { n: 4, rise: 40, size: 6, c: '#ffffff', a: 0.5, spread: 6 });
      cat(142, 246, 0.62, { t, look: [-0.8, -0.6], mood: p > 0.8 ? 'shock' : 'calm' });
      const y = lerp(440, 138, hh);
      if (hh < 0.6) at(0, lerp(236, 420, hh * 1.6), 0, 1, () => { drop(0, 14, 84, 12, 0.24); at(0, 0, -0.04, 1, () => { clay(rr(-66, -34, 132, 48, 6), '#fffdf4', 3); for (let i = 0; i < 3; i++) fill(rr(-54, -24 + i * 11, 96 - i * 20, 4, 2), '#b9c0d4'); }); });
      if (hh > 0.02) { glow(0, y - 20, 170, '#ffc0d8', 0.4 * hh); at(0, y, -0.05, 1, () => phone(t)); hand(48, y + 34, 0.62, 0.95, 'grip', '#5a7af0'); }
    };
    if (phase !== 'fail') {
      s.back(); const a = turn(p, R); drop(0, 196, 150, 22, 0.35);
      at(sin(t * 50) * seg(p, 0.8, 1) * 1.2, 56, 0, 1, () => boss(a * (1 - out), t));
      front(h);
      return;
    }
    const [n, q] = shots(ft);
    if (n === 0) {
      s.back(); full(V, alpha('#c01030', 0.35 * eOut(q))); shake(q * 8, t);
      at(0, lerp(56, 110, eOut(q)), 0, lerp(1, 1.75, eOut(q)), () => {
        boss(1, t, 1);
        const L = eIn(seg(q, 0.35, 0.8)); if (L > 0) for (const k of [-1, 1]) { const e = [k * 18, -67], z = [k * 26 * L + k * 18, -67 + 330 * L]; line(curve([e, z]), 'rgba(255,60,40,.5)', 22 * L); line(curve([e, z]), '#ff5a3a', 11 * L); line(curve([e, z]), '#fff2c0', 4 * L); glow(...e, 40, '#ff4a2a', 0.9); }
      });
      return;
    }
    if (n === 1) {
      full(V, vgrad(-V.hh, V.hh, '#5ab4ee', '#c9ecf6', '#ffe6c4')); cloud(110, -210, 0.9); cloud(20, -120, 0.6);
      city(V, 270, { seed: 5, h0: 60, h1: 150 });
      clay(rr(-V.hw - 90, -170, V.hw + 10, 560, 14), '#9d8fd8', 16);
      for (let r = 0; r < 7; r++) for (let j = 0; j < 4; j++) { const x = -100 - j * 62, y = -140 + r * 66; if (r === 2 && j === 0) { clay(blob([[x - 14, y - 6], [x + 22, y - 18], [x + 58, y - 2], [x + 50, y + 46], [x + 14, y + 56], [x - 18, y + 38]]), '#3a2a5a', 6); } else clay(rr(x, y, 42, 44, 6), '#ffe7a8', 4); }
      const fx = lerp(-70, V.hw + 80, q / 1.1), fy = 0 - sin(clamp(q / 1.1) * 2) * 210;
      burst(-70, 10, q, { n: 26, v: 380, grav: 700, a0: -1.2, a1: 0.7, cs: ['#d9f3ff', '#9d8fd8', '#ffffff'], size: 9, box: 1 });
      for (let i = 1; i < 7; i++) fill(ell(fx - i * 22, fy + i * 13, 12 - i), 'rgba(255,255,255,.55)');
      at(fx, fy, q * 7, 1.05, () => guy(0, 58, 1, { t, mood: 'shock', arms: 1 })); at(fx - 30, fy + 100, -q * 9, 0.4, () => phone(t)); cat(fx - 105, fy + 20, 0.55, { t, mood: 'shock', rot: -q * 6, noShadow: true });
      return;
    }
    space(V, t); earth(0, 40, 88, t);
    const orb = (ph, rx, ry, fn) => { const a = t * 0.9 + ph; return { z: sin(a), d: () => at(cos(a) * rx, 40 + sin(a) * ry - cos(a) * 34, 0, 0.8 + sin(a) * 0.22, fn) }; };
    const all = [
      orb(1, 128, 44, () => { fill(ell(0, -58, 44, 50), 'rgba(190,230,255,.22)'); guy(0, 0, 0.72, { t, mood: 'sad', arms: 0.7, rot: sin(t) * 0.4 }); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2; g.beginPath(); g.ellipse(0, -58, 44, 50, 0, 0, TAU); g.stroke(); shine(-20, -82, 6, 13, 0.6, 0.6); }),
      orb(2.4, 132, 46, () => at(0, 0, t, 0.4, () => phone(t))), orb(3.6, 128, 42, () => { clay(rr(-22, -20, 44, 34, 4), '#d9a066', 4); tube([[-8, -20], [-12, -40]], 5, '#57a76b'); clay(ell(-14, -42, 8, 13), '#57a76b', 3); clay(rr(4, -34, 14, 18, 3), '#fff', 2); }),
      orb(5, 130, 46, () => cat(0, 20, 0.56, { t, mood: 'angry', noShadow: true, rot: -0.3 })),
    ];
    // 后半圈先画，再盖上地球，前半圈后画
    all.filter((o) => o.z < 0).forEach((o) => o.d()); earth(0, 40, 88, t); all.filter((o) => o.z >= 0).forEach((o) => o.d());
  },
};

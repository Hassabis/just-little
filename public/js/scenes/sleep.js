import { TAU, abs, at, blob, cat, city, clamp, clay, cos, curve, dark, drop, eBack, eIn, eOut, ell, fill, floor, full, g, glow, guy, hand, hash, lerp, line, lite, mix, ramp, rr, shake, shine, shots, sin, stars, tube, txt, vgrad } from '../kit.js';

const pad = (n) => String(n).padStart(2, '0');
const clockAt = (p) => { const m = floor(p * 120); return [pad(7 + floor(m / 60)), pad(m % 60)]; };
function flip(x, y, a, b, hot) { // 翻页钟
  drop(x + 4, y + 10, 120, 58, 0.25); clay(rr(x - 96, y - 44, 192, 88, 20), hot ? '#ff5a4a' : '#fff0dc', 8);
  [[a, -44], [b, 44]].forEach(([s, d]) => { clay(rr(x + d - 38, y - 34, 76, 68, 11), '#3b3560', 6); txt(s, x + d - 2, y + 2, 54, '#fff6dc', { max: 68 }); fill(rr(x + d - 38, y - 1.2, 76, 2.4, 1), 'rgba(10,6,40,.55)'); });
  for (const k of [-1, 1]) fill(ell(x, y + k * 11, 3.6), hot ? '#fff' : '#ff7a5a');
}
function alarm(x, y, t, ring) {
  at(x + sin(t * 90) * ring * 3, y, sin(t * 70) * ring * 0.09, 1, () => {
    for (const k of [-1, 1]) { tube([[k * 18, 26], [k * 26, 40]], 8, '#4a4668'); at(k * 23, -34, k * 0.6, 1, () => clay(blob([[-17, 8], [-15, -13], [15, -13], [17, 8]]), '#ffc93f', 4)); }
    clay(ell(0, 0, 38), '#ff6a5e', 7); clay(ell(0, 0, 28), '#fff8ea', 4); for (let i = 0; i < 12; i++) fill(ell(cos(i * TAU / 12) * 22, sin(i * TAU / 12) * 22, 1.5), '#8a7a9a');
    line(curve([[0, 0], [-13, -6]]), '#3b3560', 4); line(curve([[0, 0], [0, -17]]), '#3b3560', 3); fill(ell(0, 0, 3), '#ff6a5e'); clay(rr(-12, -49, 24, 9, 4), '#4a4668', 3);
  });
}
function bed(t, o = {}) {
  drop(-40, 236, 220, 20, 0.35); clay(rr(-196, 40, 24, 192, 11), '#b8744e', 6); clay(rr(-190, 160, 260, 56, 12), '#c98a5e', 7); clay(rr(-180, 134, 244, 46, 17), '#fff6ea', 7);
  clay(blob([[-176, 138], [-174, 98], [-140, 88], [-92, 96], [-86, 134], [-130, 146]]), '#ffffff', 8);
  if (!o.empty) at(-126, 176, -0.16, 0.98, () => guy(0, 0, 1, { mood: 'sleep', legs: false, c: '#8a9cf0', beard: o.beard, t }));
  const b = sin(t * 1.8) * 4; clay(blob([[-108, 184], [-100, 112 - b], [-40, 92 - b], [30, 108 - b * 0.6], [72, 138], [74, 204], [-60, 212]]), o.q || '#6f7ff0', 15);
  for (let i = 0; i < 9; i++) { const x = -78 + (i % 5) * 32 + (i > 4 ? 14 : 0), y = i > 4 ? 172 : 138 - b * 0.5; fill(ell(x, y, 5.5), 'rgba(255,246,210,.75)'); }
  clay(blob([[-110, 176], [-104, 116 - b], [-86, 110 - b], [-84, 180]]), '#fff6ea', 5);
}
export default {
  sound: 'lull',
  bg(V) { full(V, '#8c7cc8'); },
  draw(s) {
    const { p, t, h, V, phase, ft, out } = s;
    const roomAt = (k, wreck = 0) => {
      const wall = ramp([[0, '#5a559c'], [0.5, '#a98ccc'], [1, '#f7c3a8']], k);
      full(V, vgrad(-V.hh, 200, lite(wall, 0.18), wall, dark(wall, 0.14)));
      const sky = [ramp([[0, '#1b1d5a'], [0.5, '#7a7ad0'], [1, '#7cc8f0']], k), ramp([[0, '#5a3f90'], [0.5, '#ffb09a'], [1, '#d9f0ea']], k)];
      const X = -88, Y = -86; clay(rr(X - 78, Y - 72, 156, 144, 15), '#fff3e2', 6); const w = rr(X - 68, Y - 62, 136, 124, 8); g.save(); g.clip(w.p); g.fillStyle = vgrad(Y - 62, Y + 62, ...sky); g.fillRect(X - 70, Y - 64, 140, 130);
      const sy = lerp(80, -34, k); glow(X + 24, Y + sy, 74, '#ffe3a0', 0.9); clay(ell(X + 24, Y + sy, 17), '#fff0b8', 4); for (let i = 0; i < 5; i++) { const bh = 20 + hash(i) * 34; fill(rr(X - 70 + i * 29, Y + 62 - bh, 28, bh, 3), mix('#2f2a6a', '#c8a8d0', k)); } g.restore();
      clay(rr(X - 3.5, Y - 62, 7, 124, 2), '#fff3e2', 2); clay(rr(X - 68, Y - 4, 136, 7, 2), '#fff3e2', 2);
      for (const q of [-1, 1]) clay(blob([[X + q * 90, Y - 92], [X + q * 44, Y - 88], [X + q * 58, Y], [X + q * 50, Y + 92], [X + q * 94, Y + 96]]), '#ff9a8a', 8); clay(rr(X - 102, Y - 90, 204, 9, 4), '#b8744e', 3);
      const f = '#8a6a9c'; g.fillStyle = vgrad(212, V.hh, lite(f, 0.18), f, dark(f, 0.45)); g.fillRect(-V.hw - 60, 212, V.hw * 2 + 120, V.hh); clay(rr(-V.hw - 60, 203, V.hw * 2 + 120, 11, 3), '#fff3e2', 3);
      drop(-20, 272, 190, 34, 0.18); clay(ell(-20, 266, 170, 27), '#ffc98a', 7);
      drop(128, 238, 62, 11, 0.32); clay(rr(84, 128, 92, 104, 12), '#c98a5e', 8); clay(rr(94, 148, 72, 32, 7), '#e0a878', 4); fill(ell(130, 164, 5), '#7a4a3a'); clay(rr(78, 120, 104, 14, 6), '#e0a878', 4);
    };
    if (phase !== 'fail') {
      roomAt(p); const m = clockAt(Math.min(p, 0.9999)), hot = p > 0.93;
      flip(74, -168, ...m, hot && sin(t * 18) > 0); at(20, -92, 0.07, 1, () => { clay(rr(-34, -20, 68, 44, 3), '#ffe98a', 3); txt('09:00', 0, -6, 17, '#c04a4a'); txt('打卡!!', 0, 12, 13, '#7a5a4a'); });
      bed(t, { empty: out > 0.5 });
      if (out > 0.5) guy(-60, 262, 1.12 * eBack(clamp(out * 2 - 1)), { t, c: '#4fb0a0', arms: 1, mood: p > 0.9 ? 'shock' : 'calm' });
      else for (let i = 0; i < 3; i++) { const k = (t * 0.45 + i / 3) % 1; g.globalAlpha = (1 - k) * (0.35 + 0.65 * h); at(-96 + k * 50, 66 - k * 90, sin(k * 6) * 0.3, 1, () => txt('Z', 0, 0, 18 + k * 26, '#fff', { stroke: '#6a5ab0', w: 5 })); g.globalAlpha = 1; }
      cat(28, 128 - sin(t * 1.8) * 2, 0.56, { t, mood: p > 0.93 ? 'shock' : 'sleep', noShadow: true });
      alarm(122, 80, t, (1 - h) * (1 - out)); hand(122 + out * 90, 28 - (1 - h) * 24 - out * 120, -1.2, 0.92, 'point', '#8a9cf0');
      return;
    }
    const [n, q] = shots(ft);
    if (n === 0) {
      roomAt(1); shake(4 + q * 5, t); full(V, `rgba(255,30,40,${0.22 + 0.18 * sin(t * 26)})`); flip(74, -168, '09', pad(floor(q * 40)), sin(t * 24) > 0); bed(t, { empty: q > 0.25 });
      alarm(122, 80 - abs(sin(t * 14)) * 24, t, 2); for (let i = 0; i < 3; i++) { const k = (q * 3 + i / 3) % 1; g.strokeStyle = `rgba(255,255,255,${1 - k})`; g.lineWidth = 6 * (1 - k); g.beginPath(); g.arc(130, 70, 40 + k * 130, 0, TAU); g.stroke(); }
      if (q > 0.25) at(-60, 150 - sin((q - 0.25) * 4) * 70, 0, 1.25, () => guy(0, 0, 1, { t, c: '#8a9cf0', mood: 'shock', arms: 1 })); cat(28, 128 - q * 120, 0.56, { t, mood: 'shock', noShadow: true });
      return;
    }
    if (n === 1) {
      const k = eIn(q / 1.1), f = abs(sin(q * 26)); full(V, vgrad(-V.hh, V.hh, mix('#241a5a', '#7cc8f0', f), mix('#7a4a90', '#ffe0b0', f))); // 昼夜狂闪
      const a = q * 26; clay(ell(cos(a) * 150, -60 + sin(a) * 170, 24), '#fff0b0', 5); clay(ell(-cos(a) * 150, -60 - sin(a) * 170, 20), '#dfe6ff', 5);
      city(V, 210, { seed: 17, h1: 200, tone: '#6fa06a', k: k * 0.8, fx: (i) => ({ sy: lerp(1, 0.25 + hash(i) * 0.5, k), rot: (hash(i * 3) - 0.5) * 0.4 * k }) });
      g.fillStyle = vgrad(200, V.hh, '#6a9a6a', '#33504e'); g.fillRect(-V.hw - 60, 200, V.hw * 2 + 120, V.hh);
      at(20, 40, 0, 1, () => bed(t * 0.6, { beard: k * 2.2, q: mix('#6f7ff0', '#8a9a80', k) })); for (let i = 0; i < 9; i++) if (k > i / 12) { const x = -150 + i * 34; tube([[x, 256], [x + sin(i) * 18, 200], [x + 12, 256 - 110 * clamp((k - i / 12) * 3)]], 7, '#4f9a5a'); }
      cat(80, 172, 0.56, { t, mood: 'sleep', noShadow: true, fur: '#cbb8a8' });
      txt(`${floor(lerp(2026, 9026, k))} 年`, 0, -120, 74, '#fff', { stroke: '#3a2060', w: 12 });
      return;
    }
    full(V, vgrad(-V.hh, V.hh, '#1a1048', '#5a2a90', '#ff6fae')); stars(V, 70, t); glow(-100, -170, 150, '#7af0ff', 0.4); clay(ell(-110, -180, 36), '#8ae6f0', 8); g.strokeStyle = '#ffe0f0'; g.lineWidth = 6; g.beginPath(); g.ellipse(-110, -180, 62, 14, -0.3, 0, TAU); g.stroke();
    city(V, 220, { seed: 23, pal: ['#5a4ad0', '#8a4ae0', '#3a6ae0', '#c04ab0'], lit: 0.7, h0: 110, h1: 220 }); g.fillStyle = vgrad(220, V.hh, '#4a2a8a', '#1a1040'); g.fillRect(-V.hw - 60, 220, V.hw * 2 + 120, V.hh);
    for (let i = 0; i < 4; i++) { const x = ((t * (50 + i * 16) + i * 150) % (V.hw * 2 + 160)) - V.hw - 80, y = -120 + i * 38; glow(x, y + 10, 36, '#7af0ff', 0.6); clay(ell(x, y + 6, 27, 9), '#ff8ad0', 4); clay(ell(x, y - 2, 13, 11), '#bff4ff', 3); at(x, y - 1, 0, 0.2, () => cat(0, 18, 1, { t, noShadow: true })); }
    glow(82, 40, 130, '#ffe9a0', 0.5); clay(rr(26, 172, 116, 62, 8), '#8a6ad8', 7); txt('猫老大', 84, 204, 25, '#ffe9a0'); cat(84, 176, 1.25, { t: 1, mood: 'calm', fur: '#ffd04a', wag: 0, noShadow: true });
    const k = eOut(clamp(q / 0.6)); at(-84, lerp(420, 244, k), 0, 1, () => { clay(rr(-52, -4, 104, 32, 7), '#4a3a90', 5); txt('人类 · 晚起', 0, 12, 16, '#bff4ff'); guy(0, -2, 1, { t, c: '#8a9cf0', mood: 'shock', beard: 1 }); fill(rr(-46, -140, 92, 138, 14), 'rgba(170,240,255,.16)'); line(rr(-46, -140, 92, 138, 14), 'rgba(220,250,255,.8)', 2.5); shine(-30, -96, 4, 26, 0.12, 0.6); });
  },
};

import { TAU, abs, alpha, at, blob, burst, cat, city, clamp, clay, cloud, cos, curve, dark, drop, eBack, eOut, earth, ell, fill, full, g, glow, hand, hash, lerp, line, lite, poly, room, rr, shake, shine, shots, sin, space, tube, vgrad } from '../kit.js';

const COL = ['#4a2c3c', '#8a4a2c', '#2f3560', '#c06a34'];
const SKIN = '#f4b690';
function face(t, mood, look = 0) {
  clay(rr(-30, 92, 60, 60, 16), dark(SKIN, 0.1), 7);
  for (const s of [-1, 1]) { clay(ell(s * 101, 20, 17, 23), SKIN, 5); fill(ell(s * 102, 21, 8, 12), 'rgba(200,80,70,.25)'); }
  clay(blob([[-108, -30], [-88, -130], [0, -150], [88, -130], [108, -30], [92, 78], [40, 124], [-40, 124], [-92, 78]]), SKIN, 15);
  const E = '#2b1626';
  for (const s of [-1, 1]) {
    tube([[s * 26, -30 + (mood === 'shock' ? -12 : 0)], [s * 44, -36 + (mood === 'shock' ? -16 : 0)], [s * 62, -29 + (mood === 'shock' ? -12 : 0)]], 9, '#4a2c3c'); // 眉毛
    if (mood === 'shock') { fill(ell(s * 42, 12, 23, 25), '#fff'); line(ell(s * 42, 12, 23, 25), 'rgba(80,20,50,.25)', 2); fill(ell(s * 42, 12, 6), E); } else { fill(ell(s * 42, 14, 19, 18), '#fff'); fill(ell(s * 42 + look * 4, 8, 10.5, 11.5), '#5a3a34'); fill(ell(s * 42 + look * 4, 7, 6, 7), E); shine(s * 42 - 4 + look * 4, 3, 3.6, 4, 0, 0.95); line(curve([[s * 42 - 19, 8], [s * 42, -8], [s * 42 + 19, 8]]), E, 3); }
    fill(ell(s * 64, 54, 20, 12), 'rgba(255,90,90,.28)');
  }
  clay(blob([[-9, 40], [0, 24], [9, 40], [0, 50]]), dark(SKIN, 0.07), 3);
  if (mood === 'shock') { fill(ell(0, 84, 17, 22), '#7a2036'); fill(ell(0, 95, 11, 8), '#ff8f9a'); } else line(curve(mood === 'smile' ? [[-22, 76], [0, 94], [22, 76]] : [[-16, 82], [-5, 76], [6, 84], [17, 78]]), E, 4.5);
}
const cape = (V) => { clay(blob([[-150, 420], [-148, 200], [-70, 132], [70, 132], [148, 200], [150, 420]]), '#fff4e6', 14); for (const s of [-1, 1]) line(curve([[s * 40, 156], [s * 70, 220], [s * 76, 330]]), 'rgba(150,90,130,.16)', 5); clay(rr(-52, 126, 104, 19, 9), '#5fc4b4', 5); };
function hair(c, fy, t) {
  // 后层蓬松 + 两鬓
  for (const s of [-1, 1]) clay(blob([[s * 84, -120], [s * 124, -90], [s * 128, 40], [s * 112, 84], [s * 92, 30], [s * 90, -40]]), c, 9);
  const pts = [[-104, -70], [-98, -156], [0, -196], [98, -156], [104, -70]], n = 9;
  const p = new Path2D(); p.moveTo(-104, -40); p.bezierCurveTo(-124, -150, -60, -196, 0, -194); p.bezierCurveTo(60, -196, 124, -150, 104, -40);
  p.lineTo(93, fy); for (let i = 0; i < n; i++) { const x0 = 93 - (i * 186) / n, x1 = 93 - ((i + 1) * 186) / n; p.quadraticCurveTo((x0 + x1) / 2, fy + 9 + hash(i) * 3, x1, fy - (i < n - 1 ? 2 : 0)); } p.closePath();
  g.save(); g.translate(0, 7); g.fillStyle = 'rgba(110,30,50,.2)'; g.save(); g.clip(blob([[-108, -30], [-88, -130], [0, -150], [88, -130], [108, -30], [92, 78], [40, 124], [-40, 124], [-92, 78]]).p); g.fill(p); g.restore(); g.restore();
  clay({ p, b: [-108, -196, 216, fy + 200] }, c, 13);
  g.save(); g.clip(p); for (let i = 0; i < 17; i++) { const x = (i - 8) * 13; g.strokeStyle = i % 2 ? alpha(lite(c, 0.6), 0.14) : alpha(dark(c, 0.6), 0.22); g.lineWidth = 4; g.beginPath(); g.moveTo(x * 0.25, -186); g.quadraticCurveTo(x * 1.15, -120, x, fy + 14); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 15; g.beginPath(); g.ellipse(0, -58, 88, 84, 0, PI_(1.18), PI_(1.55)); g.stroke(); g.restore();
}
const PI_ = (k) => Math.PI * k;
function scissors(x, y, open) {
  at(x, y, 0, 1, () => {
    for (const s of [1, -1]) at(0, 0, s * open, 1, () => { clay(poly([[-66, -1], [-4, -7], [6, 0], [-4, 7]], 2), '#e6ecf5', 4); tube([[0, 0], [26, s * 9]], 7, '#ff6a6a'); g.strokeStyle = '#ff6a6a'; g.lineWidth = 7; g.beginPath(); g.ellipse(41, s * 14, 15, 11, 0, 0, TAU); g.stroke(); });
    fill(ell(0, 0, 4), '#8a90a8');
  });
  hand(x + 44, y + 6, 0.25, 0.86, 'grip', '#3fae9a');
}
function shiny(x, y, r, t, mood) { // 光头
  glow(x, y, r * 2.4, '#fff3b0', 0.8);
  clay(ell(x, y, r, r * 1.04), '#ffd2a6', r * 0.16); shine(x - r * 0.35, y - r * 0.5, r * 0.26, r * 0.16, -0.6, 0.95);
  for (const s of [-1, 1]) { fill(ell(x + s * r * 0.34, y + r * 0.12, r * 0.09, r * 0.12), '#2b1626'); fill(ell(x + s * r * 0.56, y + r * 0.38, r * 0.15, r * 0.09), 'rgba(255,90,90,.35)'); }
  line(curve([[x - r * 0.18, y + r * 0.5], [x, y + r * 0.4], [x + r * 0.18, y + r * 0.5]]), '#2b1626', r * 0.05);
}
export default {
  sound: 'snip',
  bg(V) {
    room(V, '#f0705a', '#8a4a5a', 230);
    drop(8, -30, 210, 250, 0.2); clay(rr(-166, -236, 332, 420, 46), '#fff0dc', 9); const m = rr(-148, -218, 296, 384, 34); g.save(); g.clip(m.p); g.fillStyle = vgrad(-218, 166, '#cfeef2', '#a6d8e2', '#8cc2d6'); g.fillRect(-160, -230, 320, 420); g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.moveTo(-40, -230); g.lineTo(60, -230); g.lineTo(-90, 180); g.lineTo(-190, 180); g.fill(); g.restore();
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const y = -190 + i * 80; glow(s * 157, y, 34, '#ffe9a0', 0.8); clay(ell(s * 157, y, 9.5), '#fff6d0', 3); }
    clay(rr(-V.hw - 60, 214, V.hw * 2 + 120, 18, 6), '#ffd9b8', 5);
  },
  draw(s) {
    const { p, t, h, V, R, phase, ft, out } = s, c = COL[Math.floor(R[0] * COL.length)];
    if (phase !== 'fail') {
      s.back(); cat(-146, 262, 0.62, { t, look: [0.8, -0.8], mood: p > 0.9 ? 'shock' : 'calm' });
      cape(V); face(t, out ? 'smile' : 'calm', sin(t * 1.4)); const fy = lerp(96, -20, p); hair(c, fy, t);
      const x = 30 + sin(t * 3.4) * 58 * h + out * 260, sn = abs(sin(t * 16)) * 0.34 * h + 0.1;
      if (h > 0.2) for (let i = 0; i < 12; i++) { const k = (t * 1.3 + i / 12) % 1; at((hash(i * 3) - 0.5) * 170, fy + 12 + k * k * 240, k * 6 + i, 1, () => { g.globalAlpha = (1 - k) * h; line(curve([[-7, 0], [0, 4], [8, 0]]), c, 4); }); }
      scissors(x, fy + 5, sn);
      return;
    }
    const [n, q] = shots(ft);
    if (n === 0) {
      s.back(); shake(3, t); cape(V); face(t, 'shock');
      const k = eOut(clamp(q * 2.4));
      if (q < 0.42) hair(c, lerp(-20, -130, k), t); else { shine(-36, -112, 32, 17, -0.4, 0.8); glow(-30, -110, 60 + q * 160, '#fff6c0', q); }
      burst(0, -90, q, { n: 46, v: 420, grav: 620, cs: [c, lite(c, 0.2)], size: 11, box: 1, life: 1.3, a0: -3.1, a1: 0 });
      cat(-146, 262, 0.62, { t, mood: 'shock' }); scissors(80 + q * 200, -20 - q * 70, 0.4);
      return;
    }
    if (n === 1) {
      full(V, vgrad(-V.hh, V.hh, '#2b2466', '#7a4a90', '#ff9a7a')); const day = eOut(q / 1.1);
      full(V, alpha('#fff0b0', day * 0.45)); cloud(-120, -220, 0.7, '#e0b0d0', 0.6);
      city(V, 230, { seed: 9, tone: '#4a2f7a', k: 0.5 * (1 - day), lit: 0.4, h1: 170 }); g.fillStyle = vgrad(230, V.hh, '#6a4a7a', '#33204e'); g.fillRect(-V.hw - 60, 230, V.hw * 2 + 120, V.hh);
      const a = lerp(-2.6, -0.7, q / 1.1);
      g.save(); g.globalCompositeOperation = 'lighter'; for (const [w, o] of [[0.3, 0.16], [0.17, 0.25], [0.07, 0.4]]) { g.fillStyle = `rgba(255,240,170,${o})`; g.beginPath(); g.moveTo(0, 60); g.lineTo(cos(a - w) * 900, 60 + sin(a - w) * 900); g.lineTo(cos(a + w) * 900, 60 + sin(a + w) * 900); g.fill(); } g.restore();
      clay(blob([[-60, 240], [-58, 150], [0, 118], [58, 150], [60, 240]]), '#fff4e6', 9); shiny(0, 74, 58, t);
      for (let i = 0; i < 3; i++) at(lerp(-V.hw, V.hw, (q * 0.6 + i * 0.36) % 1), -170 + i * 52, sin(t * 7 + i) * 0.3, 0.8, () => { tube([[-30, 0], [30, 0]], 17, '#f4f6fc'); clay(poly([[-6, 0], [12, 0], [-14, 26]], 3), '#5a8af0', 3); clay(poly([[-34, 0], [-24, 0], [-36, -20]], 3), '#ff6a6a', 3); for (let j = 0; j < 4; j++) fill(ell(-10 + j * 9, -2, 2.2), '#5a8af0'); });
      return;
    }
    space(V, t); g.save(); g.globalCompositeOperation = 'lighter'; at(70, -90, t * 0.14, 1, () => { for (let i = 0; i < 14; i++) { g.rotate(TAU / 14); g.fillStyle = 'rgba(255,230,140,.16)'; g.beginPath(); g.moveTo(-10, 0); g.lineTo(-90, -1100); g.lineTo(90, -1100); g.lineTo(10, 0); g.fill(); } }); g.restore();
    shiny(70, -90, 74 + sin(t * 3) * 2, t);
    earth(-56, 118, 96, t); // 地球戴墨镜
    const k = eBack(clamp((q - 0.4) / 0.4)); if (q > 0.4) at(-46, lerp(-80, 100, k), -0.12, 1, () => { tube([[-84, -6], [80, -6]], 8, '#241a3a'); for (const s of [-1, 1]) { clay(rr(s * 38 - 32, -14, 64, 42, 17), '#2b2244', 6); shine(s * 38 - 13, 0, 11, 5, -0.6, 0.45); } });
    line(curve([[-66, 160], [-46, 172], [-26, 158]]), '#1c3a6a', 5);
    cat(118, 210, 0.66, { t, mood: 'bliss', noShadow: true, rot: sin(t) * 0.2 });
  },
};

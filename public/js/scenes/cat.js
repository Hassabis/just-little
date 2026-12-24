import { TAU, abs, alpha, at, blob, burst, catHead, city, clamp, clay, cloud, drop, eOut, earth, ell, fill, full, g, glow, hand, lerp, lite, plant, poly, room, rr, seg, shake, shots, sin, space, tube, vgrad, win } from '../kit.js';

const COL = ['#f39a3e', '#a8a4b8', '#f3e6d4', '#5a5570'];
const fur = (R) => COL[Math.floor(R[0] * COL.length)];
const paw = (x, y, r, s, c) => at(x, y, r, s, () => { clay(ell(0, 0, 24, 21), c, 6); fill(ell(0, 4, 9, 7), '#ff9fa8'); for (const q of [-1, 0, 1]) fill(ell(q * 11, -9 + abs(q) * 3, 4, 4.6), '#ff9fa8'); });
function kaiju(x, y, s, c, t, a, mood = 'angry') { // 直立巨猫
  at(x, y, 0, s, () => {
    tube([[50, -20], [120, -20], [130 + sin(t * 3) * 14, -80], [104 + sin(t * 3) * 24, -120]], 30, c);
    clay(blob([[-70, 20], [-84, -50], [-52, -142], [52, -142], [84, -50], [70, 20]]), c, 16); fill(ell(0, -56, 42, 54), 'rgba(255,241,220,.85)');
    for (const k of [-1, 1]) { const w = sin(t * 7 + (k > 0 ? 2 : 0)) * a; tube([[k * 54, -116], [k * 92, -120 - w * 24], [k * 102, -150 - w * 34]], 32, c); paw(k * 102, -160 - w * 34, k * 0.2, 0.92, c); }
    at(0, -184, sin(t * 2) * 0.05, 1.75, () => catHead({ mood, fur: c, t, ears: mood === 'angry' ? 0.45 : 0 }));
  });
}
export default {
  sound: 'purr',
  bg(V) {
    room(V, '#ffd9a0', '#d99a72', 96); win(98, -170, 130, 140, ['#bfe6f5', '#fff0d0'], '#fff6e6', () => cloud(90, -180, 0.6)); plant(-V.hw + 26, 104, 1.15, '#5fb0a0');
    clay(rr(-170, -250, 96, 74, 8), '#fff6e6', 4); g.save(); g.clip(rr(-162, -242, 80, 58, 4).p); g.fillStyle = '#ffb3a0'; g.fillRect(-170, -250, 100, 80); at(-122, -200, 0, 0.62, () => catHead({ mood: 'bliss' })); g.restore();
    drop(0, 220, 230, 92, 0.2); clay(ell(0, 214, 214, 86), '#e8627a', 12); g.strokeStyle = 'rgba(255,240,220,.7)'; g.lineWidth = 6; g.setLineDash([2, 13]); g.lineCap = 'round'; g.beginPath(); g.ellipse(0, 214, 190, 71, 0, 0, TAU); g.stroke(); g.setLineDash([]); clay(ell(0, 214, 166, 58), '#ffa39a', 9);
  },
  draw(s) {
    const { p, t, h, V, R, phase, ft, out } = s, c = fur(R), belly = lite(c, 0.72);
    const lying = (mood, amp, ear, look) => {
      drop(0, 214, 158, 38, 0.4);
      const w = sin(t * lerp(2, 17, amp)) * lerp(8, 34, amp); tube([[-84, 180], [-150, 200], [-164 + w * 0.3, 140 + w], [-140 + w * 0.5, 92 + w * 1.3]], 28, c); // 尾巴越甩越快
      for (const k of [-1, 1]) { tube([[k * 60, 176], [k * 96, 198], [k * 112, 172]], 34, c); paw(k * 114, 160, k * 0.4, 1, c); }
      const br = sin(t * 3) * 2; clay(blob([[-102 - br, 130], [-88, 20], [0, -6], [88, 20], [102 + br, 130], [70, 214], [-70, 214]]), c, 17);
      clay(blob([[-68 - br, 130], [-56, 50], [0, 30], [56, 50], [68 + br, 130], [44, 194], [-44, 194]]), belly, 10);
      for (const k of [-1, 1]) { const cl = amp > 0.6 ? sin(t * 20) * 3 : sin(t * 4 + k) * 4; tube([[k * 64, 36], [k * 88, 12], [k * 72, -6 + cl]], 30, c); paw(k * 70, 48 + cl, k * -0.3, 0.86, c); }
      at(0, -58, sin(t * 1.6) * 0.04 * (1 - amp), 1.95, () => catHead({ mood, fur: c, ears: ear, look, t }));
    };
    if (phase !== 'fail') {
      s.back(); const a = seg(p, 0.35, 1), j = seg(p, 0.86, 1);
      g.save(); g.translate(sin(t * 60) * j * 1.6 * h, 0);
      const mood = out ? 'calm' : p > 0.9 ? 'angry' : p > 0.62 ? 'wary' : h > 0.2 ? 'bliss' : 'calm'; lying(mood, a, seg(p, 0.55, 0.95), [0.3, 0.9]); g.restore();
      if (h > 0.2 && p < 0.6) for (let i = 0; i < 4; i++) { const k = (t * 0.6 + i / 4) % 1; g.globalAlpha = (1 - k) * (1 - p / 0.6); at(-96 + sin(k * 6 + i) * 9 - i * 6, -60 - k * 110, 0, 1.3, () => { g.fillStyle = '#ff5f7a'; g.beginPath(); g.moveTo(0, 8); g.bezierCurveTo(-15, -4, -6, -13, 0, -4); g.bezierCurveTo(6, -13, 15, -4, 0, 8); g.fill(); }); g.globalAlpha = 1; }
      hand(-22 + sin(t * 6.5) * 34 * h + out * 190 + (1 - h) * 30, 112 - out * 40 + sin(t * 13) * 3 * h, 0.1, 1.02, 'flat', '#5a8af0');
      return;
    }
    const [n, q] = shots(ft);
    if (n === 0) {
      s.back(); shake(9 * (1 - q * 0.5), t); full(V, alpha('#a01030', 0.3));
      at(0, lerp(0, 150, eOut(q)), 0, lerp(1, 1.9, eOut(q)), () => { at(0, -58, sin(t * 40) * 0.03, 1.95, () => catHead({ mood: 'angry', fur: c, ears: 1, t })); });
      for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { const k = eOut(clamp((q - 0.12 - r * 0.32) / 0.13)); if (k <= 0) continue; const f = r ? -1 : 1, x0 = f * (150 - i * 48), y0 = -240 + i * 14, x1 = lerp(x0, x0 - f * 190, k), y1 = lerp(y0, y0 + 430, k), mx = (x0 + x1) / 2, my = (y0 + y1) / 2; const sl = poly([[x0, y0], [mx + 13, my], [x1, y1], [mx - 11, my]]); fill(sl, '#fff'); fill(poly([[x0, y0 + 20], [mx + 5, my], [x1, y1 - 20], [mx - 4, my]]), '#ff3a55'); }
      return;
    }
    if (n === 1) {
      full(V, vgrad(-V.hh, V.hh, '#5a2f80', '#e0607a', '#ffc08a')); glow(0, -40, 320, '#ffd98f', 0.6); shake(4 * abs(sin(t * 7)), t);
      kaiju(0, lerp(330, 210, eOut(q)), 1.12, c, t, 1);
      city(V, 260, { depth: false, seed: 14, h0: 60, h1: 140, fx: (i, m, x) => ({ rot: abs(x) < 130 ? (x + 24 > 0 ? 1 : -1) * eOut(q) * 0.35 : 0, px: 0.5 }) }); g.fillStyle = vgrad(260, V.hh, '#7a4a78', '#38204e'); g.fillRect(-V.hw - 60, 260, V.hw * 2 + 120, V.hh);
      burst(-90, 180, q % 0.6, { n: 14, v: 260, cs: ['#ffd98f', '#f6a9a0', '#fff'], size: 9, box: 1, life: 0.6 }); burst(100, 170, (q + 0.3) % 0.6, { n: 14, v: 260, cs: ['#a9d3c4', '#9fb4ea', '#fff'], size: 9, box: 1, life: 0.6, seed: 5 });
      for (const k of [-1, 1]) at(k * 132, -190 + sin(t * 3 + k) * 12, k * -0.1, [k * 0.9, 0.9], () => { tube([[-40, 2], [-8, 0]], 8, '#4a6a5a'); clay(ell(8, 2, 25, 17), '#5f8a70', 5); fill(ell(18, -1, 11, 9), '#bfe9f7'); fill(rr(-34 * abs(sin(t * 30)) + 6, -21, 68 * abs(sin(t * 30)) + 4, 4, 2), 'rgba(40,30,60,.6)'); });
      return;
    }
    space(V, t); const y = lerp(V.hh + 260, 226, eOut(clamp(q / 0.9)));
    at(0, y, 0, 1.12, () => { // 抱着地球当毛线球
      tube([[60, 0], [150, 10], [160, -70], [130 + sin(t * 2) * 18, -110]], 32, c); clay(blob([[-92, 40], [-104, -40], [-60, -150], [60, -150], [104, -40], [92, 40]]), c, 18);
      at(0, -188, sin(t * 1.4) * 0.05, 1.9, () => catHead({ mood: 'bliss', fur: c, t }));
      clay(poly([[-34, -240], [-40, -284], [-18, -264], [0, -294], [18, -264], [40, -284], [34, -240]], 3), '#ffd04a', 5); for (const x of [-22, 0, 22]) fill(ell(x, -249, 4), '#ff5f7a');
      earth(0, -52, 72, t * 6); for (const k of [-1, 1]) { tube([[k * 88, -110], [k * 104, -70], [k * 66, -50]], 32, c); paw(k * 64, -52, k * -0.5, 0.95, c); }
    });
  },
};

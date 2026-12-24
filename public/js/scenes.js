// 10 个场景。need：进场前必须就绪的素材；draw(s)：s.p 进度 0~1，s.h 按住程度，s.out 赢后 0~1，s.t 时间，s.mem 本局记忆
import { g, W, H, TAU, PI, sin, cos, abs, min, max, floor, clamp, lerp, seg, smooth, eOut, eBack, hash, at, fade, plate, spr, arm, dot, shadow, light, wash, txt, smokeUp, kitten, KIT, load } from './kit.js';

const clipRect = (x, y, w, h, r, fn) => { g.save(); g.beginPath(); g.roundRect(x, y, w, h, r); g.clip(); fn(); g.restore(); };
const again = (n, x, y, w, h, a, mode = 'screen') => { const e = load(n); if (!e.ok) return; g.save(); g.globalAlpha *= a; g.globalCompositeOperation = mode; g.beginPath(); g.rect(x, y, w, h); g.clip(); g.drawImage(e.img, 0, 0, W, H); g.restore(); }; // 把底图的一块再叠一次，做玻璃反光

const milktea = {
  sound: 'pour', need: ['tea_a', 'tea_b', 'pitcher', ...KIT], fx: ['drops', 'drops', 'dust'],
  draw(s) {
    const { p, h, t, out } = s; plate('tea_a');
    kitten(s, p > 0.9 ? 'panic' : p > 0.6 ? 'worry' : 'calm', 712, 1300, 0.74);
    const y = lerp(1352, 869, p), k = seg(y, 869, 1364), l = lerp(204, 283, k), r = lerp(529, 452, k), cx = (l + r) / 2, rx = (r - l) / 2, ry = lerp(12, 25, k), wob = sin(t * 11) * 2.4 * h;
    const tilt = lerp(0.1, 0, h) + out * 0.1, spx = 372 + out * 420, spy = 640 - (1 - h) * 24 - out * 420;
    // 液体：满杯底图按液面裁切
    g.save(); g.globalAlpha = seg(p, 0, 0.02); g.beginPath(); g.moveTo(180, y); g.lineTo(l, y); g.ellipse(cx, y, rx, ry, 0, PI, 0, true); g.lineTo(556, y); g.lineTo(556, 1400); g.lineTo(180, 1400); g.closePath(); g.clip(); plate('tea_b'); g.restore();
    const q = g.createLinearGradient(l, 0, r, 0); q.addColorStop(0, '#b98457'); q.addColorStop(0.3, '#e9c096'); q.addColorStop(0.62, '#dcab7b'); q.addColorStop(1, '#a87448');
    g.globalAlpha = seg(p, 0, 0.02); g.fillStyle = q; g.beginPath(); g.ellipse(cx, y, rx - 1, ry + wob, 0, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(255,236,208,.75)'; g.lineWidth = 2.5; g.beginPath(); g.ellipse(cx, y, rx - 2, ry - 1 + wob, 0, 0.15, PI - 0.15); g.stroke(); g.globalAlpha = 1;
    g.save(); g.beginPath(); g.ellipse(cx, y, rx - 2, ry, 0, 0, TAU); g.clip();
    for (let i = 0; i < 3; i++) { const z = (t * 1.5 + i / 3) % 1; g.strokeStyle = `rgba(255,240,218,${0.7 * h * (1 - z)})`; g.lineWidth = 3; g.beginPath(); g.ellipse(367, y, 14 + z * rx, 3 + z * ry, 0, 0, TAU); g.stroke(); } g.restore();
    if (h > 0.05) for (let i = 0; i < 12; i++) { const z = (t * 1.2 + hash(i)) % 1; dot(367 + (hash(i * 3) - 0.5) * rx * 1.5, y + 14 + (1 - z) * min(150, 1352 - y), 2 + hash(i * 5) * 5, '255,238,214', 0.5 * h * sin(z * PI)); }
    if (p > 0.965) fade(seg(p, 0.965, 0.995), () => clipRect(180, 838, 376, 60, 0, () => plate('tea_b')));
    // 奶茶流
    if (h > 0.3 && !out) {
      const w = 17 * seg(h, 0.3, 0.8), sx = 368, wv = (v) => sin(v * 0.045 - t * 22) * 1.8, L = [], R = [];
      for (let v = 616; v <= y + 4; v += 12) { const u = seg(v, 616, 760), hw = lerp(w * 1.25, w * 0.72, u); L.push([sx - hw + wv(v) + (1 - u) * (1 - u) * 13, v]); R.push([sx + hw + wv(v + 30) + (1 - u) * (1 - u) * 13, v]); }
      const c = g.createLinearGradient(sx - w, 0, sx + w, 0); c.addColorStop(0, '#a8744a'); c.addColorStop(0.28, '#f3d2ab'); c.addColorStop(0.6, '#d9a877'); c.addColorStop(1, '#94623c');
      g.fillStyle = c; g.beginPath(); L.forEach((v) => g.lineTo(...v)); R.reverse().forEach((v) => g.lineTo(...v)); g.fill();
      at(sx, y, 0, [1, 0.34], () => dot(0, 0, 40, '255,240,216', 0.75, 1));
    }
    again('tea_a', 190, 870, 60, 500, 0.35); arm('pitcher', 0.052, 0.762, spx, spy, 0.58, tilt, 1.02, 0.32);
  },
};

const charge = {
  sound: 'hum', need: ['charge', 'plug', ...KIT], fx: ['sparks', 'embers', 'stars'],
  draw(s) {
    const { p, h, t, out, ft } = s, j = seg(p, 0.86, 1) * h, hue = p > 0.9 ? '90,255,190' : p > 0.35 ? '120,240,150' : '255,170,90';
    plate('charge'); light(470, 820, 620, hue, 0.24 + 0.3 * p * h); light(470, 1330, 420, hue, 0.35 * p);
    g.save(); g.translate(sin(t * 80) * j * 4, sin(t * 67) * j * 3);
    clipRect(277, 436, 379, 752, 50, () => {
      g.fillStyle = '#070a18'; g.fillRect(270, 430, 400, 770);
      const y = lerp(1188, 436, p), c = p < 0.35 ? ['#ffc37a', '#f2703d', '#8f2a26'] : ['#8dffcf', '#25d189', '#0a6b58'];
      const wave = (ph, a) => { g.beginPath(); g.moveTo(270, 1200); for (let x = 270; x <= 664; x += 14) g.lineTo(x, y + sin(x / 46 + t * 3 + ph) * a * (1 - p * 0.5)); g.lineTo(664, 1200); g.fill(); };
      const q = g.createLinearGradient(0, y, 0, 1188); q.addColorStop(0, c[0]); q.addColorStop(0.35, c[1]); q.addColorStop(1, c[2]);
      g.globalAlpha = 0.4; g.fillStyle = c[1]; wave(2.2, 15); g.globalAlpha = 1; g.fillStyle = q; wave(0, 10);
      for (let i = 0; i < 16; i++) { const z = (t * (0.18 + hash(i) * 0.3) * (0.4 + h) + hash(i * 3)) % 1; dot(300 + hash(i * 7) * 330, lerp(1180, y + 14, z), 5 + hash(i * 5) * 12, '255,255,255', 0.3 * sin(z * PI), 1); }
      const v = g.createLinearGradient(277, 436, 656, 1188); v.addColorStop(0, 'rgba(255,255,255,.17)'); v.addColorStop(0.36, 'rgba(255,255,255,.03)'); v.addColorStop(0.361, 'rgba(255,255,255,0)'); g.fillStyle = v; g.fillRect(270, 430, 400, 770);
      g.shadowColor = 'rgba(0,20,30,.45)'; g.shadowBlur = 24; txt(String(min(99, floor(p * 100))), 462, 790, 218, '#fff'); txt('%', 466, 932, 70, 'rgba(255,255,255,.85)'); g.shadowBlur = 0;
      g.fillStyle = '#05060c'; g.beginPath(); g.roundRect(416, 458, 104, 28, 14); g.fill();
    }); g.restore();
    const d = lerp(96, 0, h) + out * 70;
    arm('plug', 0.341, 0.092, 470, 1194 + d, 0.6, 0, 1, 0.6);
    if (h > 0.4) for (let i = 0; i < 5; i++) { const z = (t * 1.3 + i / 5) % 1; light(466 + sin(z * 3) * 6, lerp(1640, 1290, z), 30, '120,255,205', 0.9 * sin(z * PI)); }
    if (s.phase === 'win' && ft < 0.4) for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU, r = eOut(ft / 0.4) * 190; light(470 + cos(a) * r, 1204 + sin(a) * r * 0.7, 18, '255,240,170', 1.4 * (1 - ft / 0.4)); }
    kitten(s, p > 0.9 ? 'panic' : p > 0.55 ? 'worry' : h > 0.3 ? 'calm' : 'sleep', 196, 1400, 0.56);
  },
};

const toast = {
  sound: 'sizzle', need: ['toast', 'slice0', 'slice1', 'slice2', 'point', ...KIT], fx: ['embers', 'embers', 'stars'],
  draw(s) {
    const { p, h, t, out } = s, heat = h * (1 - out), y = 984 + h * 6;
    plate('toast');
    const slice = (x, yy, sc, r) => { spr('slice0', 0.5, 0.48, x, yy, sc, r); fade(smooth(p, 0.08, 0.5), () => spr('slice1', 0.5, 0.48, x, yy, sc, r)); fade(smooth(p, 0.5, 0.97), () => spr('slice2', 0.5, 0.48, x, yy, sc, r)); };
    if (out <= 0) {
      clipRect(146, 781, 649, 382, 78, () => {
        light(470, 975, 430, '255,110,30', 0.75 * heat); shadow(470, 1138, 210, 20, 0.7); slice(470 + sin(t * 60) * seg(p, 0.85, 1) * h * 3, y, 0.62, 0);
        for (const x of [235, 705]) light(x, 975, 230, '255,120,40', heat * (0.7 + 0.12 * sin(t * 13 + x))); light(470, 1150, 340, '255,130,50', 0.5 * heat);
      });
      again('toast', 146, 781, 649, 382, 0.3);
    } else { const k = eBack(clamp(out * 1.15)); g.save(); g.beginPath(); g.rect(0, -200, W, 200 + 695); g.clip(); slice(465, lerp(900, 602, k) + sin(t * 2.4) * 5, 0.52, sin(t * 2) * 0.03); g.restore(); }
    if (p > 0.45) smokeUp(465, 690, t, { a: seg(p, 0.45, 1) * 0.4, c: p > 0.9 && !out ? '96,80,84' : '255,244,226' });
    light(470, 1230, 480, '255,130,60', 0.3 * heat);
    kitten(s, p > 0.92 ? 'panic' : p > 0.7 ? 'worry' : 'calm', 182, 1420, 0.6);
    spr('point', 0.055, 0.945, 768 + out * 300, 690 - (1 - h) * 36 - out * 300 + h * 7, 0.44, -0.33);
  },
};

// 老板转头：途中有两次假动作
export const turn = (p, R) => { const b = (c, w, a) => a * max(0, 1 - ((p - c) / w) ** 2); return b(0.28 + R[0] * 0.15, 0.06, 0.45) + b(0.58 + R[1] * 0.1, 0.06, 0.62) + seg(p, 0.8, 0.97) * 0.95; };
const boss = {
  sound: 'tick', need: ['boss', 'boss1', 'boss2', 'boss3', 'phone', ...KIT], fx: ['embers', 'shards', 'stars'],
  draw(s) {
    const { p, h, t, out, R } = s, a = turn(p, R) * (1 - out), f = a > 0.72 ? 3 : a > 0.36 ? 2 : 1, m = s.mem;
    if (m.f !== f) { m.f = f; m.ft = t; } const k = 1 - clamp((t - m.ft) / 0.2);
    plate('boss'); shadow(470, 1322, 330, 46, 0.6);
    g.save(); g.beginPath(); g.rect(0, 0, W, 1324); g.clip();
    at(470 + sin(t * 1.4) * 3, 1352, sin(t * 48) * seg(p, 0.8, 1) * 0.004, [1 - k * 0.13, 1 + k * 0.025], () => spr('boss' + f, 0.5, 0.955, 0, 0, 0.55)); g.restore();
    again('boss', 0, 1290, W, 40, 0);
    if (f === 3) { g.fillStyle = 'rgba(120,10,30,.16)'; g.fillRect(0, 0, W, H); }
    const y = lerp(960, 0, h) + out * 300;
    light(450, 1290 + y, 420, '255,90,170', 0.4 * h);
    at(0, y, 0, 1, () => spr('phone', 0.17, 0.066, 322, 1040, 0.64, -0.03 + sin(t * 2) * 0.006));
    if (h > 0.3) for (let i = 0; i < 6; i++) { const z = (t * 0.6 + i / 6) % 1; at(400 + hash(i) * 190 + sin(z * 6 + i) * 22, 1130 - z * 330 + y, sin(z * 5 + i) * 0.3, 0.8 + z * 0.6, () => { g.globalAlpha = h * sin(z * PI); g.fillStyle = '#ff5f8f'; g.shadowColor = 'rgba(255,80,150,.8)'; g.shadowBlur = 18; g.beginPath(); g.moveTo(0, 16); g.bezierCurveTo(-32, -8, -12, -28, 0, -10); g.bezierCurveTo(12, -28, 32, -8, 0, 16); g.fill(); }); }
  },
};

const balloon = {
  sound: 'pump', need: ['balloon', 'ball0', 'ball1', 'pump', ...KIT], fx: ['shards', 'dust', 'embers'],
  draw(s) {
    const { p, h, t, out, R } = s, big = 0.8 + R[1] * 0.12, sc = lerp(0.12, big, p ** 0.75), j = seg(p, 0.8, 1) * h, pulse = 1 + sin(t * 15) * 0.012 * h;
    plate('balloon'); shadow(466, 1330, 90 + sc * 300, 38, 0.32);
    kitten(s, p > 0.88 ? 'panic' : p > 0.6 ? 'worry' : 'calm', 188, 1400, 0.58);
    const rot = sin(t * 1.5) * 0.018, x = 466 + sin(t * 77) * j * 5, y = 1156 + cos(t * 63) * j * 3, w = [sc * pulse, sc / pulse], k = smooth(p, 0.72, 0.8);
    at(x, y, rot, w, () => { spr('ball0', 0.504, 0.94, 0, 0, 1); }); fade(k, () => at(x, y, rot, w, () => spr('ball1', 0.478, 0.94, 0, 0, 1)));
    const hy = 1010 - (h > 0.05 ? sin(t * 14) * 70 * h : 0) - (1 - h) * 60;
    g.save(); g.beginPath(); g.rect(0, 0, W + 60, 1096); g.clip(); spr('pump', 0.49, 0.38, 739 + out * 0, hy, 0.47); g.restore();
  },
};

const park = {
  sound: 'beep', need: ['park', 'car', 'wave', ...KIT], fx: ['dust', 'dust', 'dust'],
  draw(s) {
    const { p, h, t, out } = s, x = 211 + (1 - p) * 310, b = abs(sin(t * 21)) * 4 * h;
    plate('park'); kitten(s, p > 0.88 ? 'panic' : p > 0.6 ? 'worry' : 'calm', 140, 886, 0.42);
    shadow(x + 330, 1232, 350, 34, 0.75); if (h > 0.1) light(x + 20, 1085, 190, '255,50,40', 0.95 * h);
    at(x, 1236 - b * 0.6, -0.006 * h, 1, () => spr('car', 0.016, 0.995, 0, 0, 0.4));
    if (h > 0.1) for (let i = 0; i < 6; i++) { const z = (t * 1.1 + i / 6) % 1; dot(x + 690 + z * 70, 1200 - z * 50, 16 + z * 44, '235,220,230', 0.3 * h * (1 - z)); }
    const w = sin(t * 8.5) * h; arm('wave', 0.2, 0.74, 470 + out * 330, 640 - out * 520, 0.45, w * 0.13, 1.02, 0.25);
  },
};

const hair = {
  sound: 'snip', need: ['hair_a', 'hair_b', 'scissors'], fx: ['sparks', 'embers', 'stars'],
  draw(s) {
    const { p, h, t, out } = s, y = lerp(1126, 806, p), x = 505 + sin(t * 3.6) * 78 * h + out * 620;
    plate('hair_a');
    // 剪过的地方露出「短刘海」底图，边缘带一点参差
    g.save(); g.beginPath(); g.moveTo(268, y); for (let i = 0; i <= 26; i++) g.lineTo(268 + i * 15.6, y + (hash(i + 3) - 0.5) * 9 * (1 - seg(p, 0.97, 1))); g.lineTo(674, 1150); g.lineTo(268, 1150); g.closePath(); g.clip(); plate('hair_b');
    const q = g.createLinearGradient(0, y - 4, 0, y + 46); q.addColorStop(0, 'rgba(30,8,10,.5)'); q.addColorStop(1, 'rgba(30,8,10,0)'); g.fillStyle = q; g.fillRect(268, y - 6, 406, 54); g.restore();
    if (h > 0.05) for (let i = 0; i < 20; i++) { const z = (t * 1.15 + hash(i)) % 1, hx = 290 + hash(i * 3) * 360; at(hx + sin(z * 7 + i) * 18, y + 10 + z * z * 620, z * 7 + i, 1, () => { g.globalAlpha = h * (1 - z); g.strokeStyle = i % 3 ? '#3a1d16' : '#6b3a28'; g.lineWidth = 4 + hash(i * 5) * 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-22, 0); g.quadraticCurveTo(0, 9, 22, -3); g.stroke(); }); }
    arm('scissors', 0.385, 0.51, x, y + 6 + sin(t * 30) * 2 * h + out * 60, 0.54, sin(t * 30) * 0.012 * h, 1, 0.4);
  },
};

const cat = {
  sound: 'purr', need: ['cat_a', 'cat_b', 'cat_c', 'pet'], fx: ['shards', 'embers', 'stars'],
  draw(s) {
    const { p, h, t, out } = s, j = seg(p, 0.78, 1) * h, z = 1 + 0.004 * sin(t * 3) + j * 0.03, glare = !out && (p > 0.955 || (p > 0.7 && p < 0.725));
    at(470 + sin(t * 70) * j * 4, 1000, 0, z, () => { g.translate(-470, -1000); plate('cat_a'); if (!out) { fade(smooth(p, 0.5, 0.56), () => plate('cat_b')); if (glare) plate('cat_c'); } });
    if (j > 0) wash(`rgba(130,10,30,${0.16 * j})`);
    if (h > 0.2 && p < 0.55) for (let i = 0; i < 6; i++) { const k = (t * 0.45 + i / 6) % 1; at(190 + hash(i) * 120 + sin(k * 6 + i) * 24, 620 - k * 330, sin(k * 5 + i) * 0.3, 1 + k * 0.6, () => { g.globalAlpha = h * sin(k * PI); g.fillStyle = '#ff7d98'; g.shadowColor = 'rgba(255,110,150,.8)'; g.shadowBlur = 20; g.beginPath(); g.moveTo(0, 16); g.bezierCurveTo(-32, -8, -12, -28, 0, -10); g.bezierCurveTo(12, -28, 32, -8, 0, 16); g.fill(); }); }
    const x = 395 + sin(t * 6) * 62 * h + out * 700 + (1 - h) * 50, y = 1150 + abs(cos(t * 6)) * 10 - (1 - h) * 60 - out * 80;
    shadow(x + 190, y + 18 + (1 - h) * 70, 230, 46, 0.42 * (1 - out)); arm('pet', 0.14, 0.7, x, y, 0.44, sin(t * 6 + 1) * 0.025 * h, 1.02, 0.5);
  },
};

const pad = (n) => String(n).padStart(2, '0');
const sleep = {
  sound: 'lull', need: ['sleep_a', 'sleep_b', 'sleep_c', 'point', 'up', ...KIT], fx: ['embers', 'dust', 'dust'],
  draw(s) {
    const { p, h, t, out, phase } = s, mins = floor(min(p, 0.9999) * 120), up = phase === 'win';
    if (up) plate('sleep_c'); else { plate('sleep_a'); fade(smooth(p, 0.1, 0.95), () => plate('sleep_b')); }
    // 翻页钟
    const hot = p > 0.92 && !up && sin(t * 20) > 0; [[pad(7 + floor(mins / 60)), 356], [pad(mins % 60), 586]].forEach(([v, x]) => {
      g.save(); g.shadowColor = hot ? 'rgba(255,60,50,.9)' : 'rgba(255,236,200,.28)'; g.shadowBlur = hot ? 34 : 14; txt(v, x - 4, 504, 190, hot ? '#ff6a58' : '#fff0d6'); g.restore();
      const q = g.createLinearGradient(0, 389, 0, 497); q.addColorStop(0, 'rgba(0,0,0,.34)'); q.addColorStop(1, 'rgba(0,0,0,.05)'); g.fillStyle = q; g.fillRect(x - 110, 390, 220, 106); g.fillStyle = 'rgba(0,0,0,.75)'; g.fillRect(x - 113, 495, 226, 5); });
    // 闹钟指针
    const ring = (1 - h) * (up ? 0 : 1); at(719, 999, 0, 1, () => { const a = (7 + p * 2) / 12 * TAU, b = p * 2 * TAU; g.lineCap = 'round'; g.strokeStyle = '#4a2a2c'; for (const [r, l, w] of [[a, 40, 9], [b, 62, 6]]) { g.lineWidth = w; g.beginPath(); g.moveTo(0, 0); g.lineTo(sin(r) * l, -cos(r) * l); g.stroke(); } for (let i = 0; i < 12; i++) { g.lineWidth = 4; g.beginPath(); g.moveTo(sin(i * TAU / 12) * 73, cos(i * TAU / 12) * 73); g.lineTo(sin(i * TAU / 12) * 80, cos(i * TAU / 12) * 80); g.stroke(); } dot(0, 0, 9, '200,50,45', 1, 1); });
    if (ring > 0.1) for (let i = 0; i < 2; i++) { const z = (t * 1.6 + i / 2) % 1; for (const q of [-1, 1]) { g.strokeStyle = `rgba(255,225,170,${ring * 0.75 * (1 - z)})`; g.lineWidth = 7; g.beginPath(); g.arc(719, 940, 125 + z * 60, q > 0 ? -0.75 : PI + 0.15, q > 0 ? -0.15 : PI + 0.75); g.stroke(); } }
    if (!up) for (let i = 0; i < 3; i++) { const z = (t * 0.36 + i / 3) % 1; at(330 + z * 130, 830 - z * 250, sin(z * 6) * 0.25, 0.6 + z, () => { g.globalAlpha = sin(z * PI) * (0.35 + 0.65 * h); g.shadowColor = 'rgba(20,20,80,.6)'; g.shadowBlur = 14; txt('Z', 0, 0, 62, '#fff'); }); }
    kitten(s, p > 0.93 ? 'panic' : 'sleep', 500, 1372, 0.52);
    spr('point', 0.055, 0.945, 714 + out * 330, 838 - (1 - h) * 40 - out * 260, 0.46, -0.27);
    if (up) { const k = eBack(clamp(out)); shadow(400, 1600, 230 * k, 40, 0.5); spr('up', 0.5, 0.95, 400, 1590 - sin(min(1, s.ft * 1.6) * PI) * 170, 0.5 * k, sin(t * 3) * 0.02); }
  },
};

// 每个人的站位：[素材, x, 脚底 y, 缩放, 旋转, 镜像]；先后排、再前排、最后横着塞到头顶
const CREW = [[2, 300, 1196, 0.82], [0, 455, 1190, 0.84], [3, 610, 1196, 0.82], [6, 690, 1204, 0.8], [5, 385, 1236, 0.88], [4, 540, 1240, 0.88, 0, -1], [1, 255, 1262, 0.92], [7, 660, 1262, 0.92], [0, 320, 1296, 0.9, 0, -1], [1, 470, 1300, 0.98, 0, -1], [6, 600, 1298, 0.88, 0, -1], [2, 720, 1292, 0.84, 0, -1], [3, 640, 792, 0.8, -1.5], [7, 290, 770, 0.8, 1.52]];
const lift = {
  sound: 'crowd', need: ['lift', 'push', ...KIT, ...Array.from({ length: 8 }, (_, i) => 'man' + i)], fx: ['sparks', 'embers', 'snow'],
  draw(s) {
    const { p, h, t, out } = s, n = p * CREW.length, kin = (i) => (n > i ? clamp((n - i) / 1.1 + out) : 0), j = seg(p, 0.72, 1);
    plate('lift');
    const body = ([m, x, y, sc, r = 0, f = 1], i) => { const k = kin(i); if (k <= 0) return; const e = eOut(k), q = sin(t * 13 + i * 2) * j * 3 * h; spr('man' + m, 0.5, r ? 0.5 : 0.98, lerp(1180, x, e) + q, y - abs(sin(k * PI * 2)) * 24 * (1 - k), sc, r * e + sin(t * 9 + i) * j * 0.012, f); };
    clipRect(196, 608, 550, 690, 0, () => { shadow(470, 1262, 300, 40, 0.5 * seg(p, 0, 0.2)); CREW.forEach((c, i) => kin(i) >= 1 && body(c, i)); g.fillStyle = 'rgba(60,20,0,.12)'; g.fillRect(196, 608, 550, 690); light(470, 660, 380, '255,220,150', 0.28); });
    CREW.forEach((c, i) => kin(i) < 1 && body(c, i)); // 正在往里挤的人还在门外
    const a = lerp(-1.42, 1.42, p) + sin(t * 45) * 0.03 * j; at(470, 556, a, 1, () => { g.shadowColor = 'rgba(60,20,0,.6)'; g.shadowBlur = 8; g.fillStyle = p > 0.8 ? '#e0342c' : '#5a1f14'; g.beginPath(); g.moveTo(-7, 8); g.lineTo(0, -102); g.lineTo(7, 8); g.fill(); g.beginPath(); g.arc(0, 0, 13, 0, TAU); g.fill(); });
    if (j > 0 && h > 0.2) for (let i = 0; i < 12; i++) { const z = (t * 1.5 + hash(i)) % 1; light(330 + hash(i * 3) * 280 + (hash(i * 5) - 0.5) * 160 * z, 590 + z * z * 330, 10, '255,215,130', 1.5 * j * (1 - z)); }
    const w = abs(sin(t * 8)) * h; arm('push', 0.325, 0.4, 700 - w * 44 + out * 420, 960, 0.44, w * -0.03, 1, 0.75);
    kitten(s, p > 0.85 ? 'worry' : 'calm', 176, 1440, 0.56);
  },
};

export const ART = { milktea, charge, toast, boss, balloon, park, hair, cat, sleep, lift };
const PRE = { milktea: 'tea' };
for (const [id, a] of Object.entries(ART)) a.shots = [1, 2, 3].map((i) => `${PRE[id] || id}_${i}`);

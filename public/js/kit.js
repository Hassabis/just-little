// 绘制内核：所有形状都走同一套「软陶」打光（左上受光、右下暗部），画面才统一。
// 坐标系：原点在屏幕中心，可见范围 x∈[-V.hw, V.hw]、y∈[-V.hh, V.hh]，保证 hw≥180、hh≥360。
export let g;
export const setG = (c) => { g = c; };

export const TAU = Math.PI * 2;
export const { sin, cos, abs, min, max, floor, PI } = Math;
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, k) => a + (b - a) * k;
export const seg = (v, a, b) => clamp((v - a) / (b - a)); // v 在 [a,b] 内的进度
export const eOut = (k) => 1 - (1 - k) ** 3;
export const eIn = (k) => k * k * k;
export const eIO = (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
export const eBack = (k) => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
export const hash = (n) => { const s = sin(n * 127.1 + 11.7) * 43758.5453; return s - floor(s); };
export const rng = (seed) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/* ---------- 颜色 ---------- */
const hexCache = new Map();
const toRgb = (h) => {
  let v = hexCache.get(h);
  if (!v) {
    const n = parseInt(h.slice(1), 16);
    v = [n >> 16, (n >> 8) & 255, n & 255];
    if (hexCache.size < 4000) hexCache.set(h, v);
  }
  return v;
};
export const mix = (a, b, k) => {
  const A = toRgb(a), B = toRgb(b);
  k = clamp(k);
  const c = (i) => Math.round(A[i] + (B[i] - A[i]) * k);
  return '#' + ((1 << 24) | (c(0) << 16) | (c(1) << 8) | c(2)).toString(16).slice(1);
};
export const dark = (c, k) => mix(c, '#3a1038', k); // 暗部偏紫
export const lite = (c, k) => mix(c, '#fff6dc', k); // 亮部偏暖
export const alpha = (c, a) => { const [r, gg, b] = toRgb(c); return `rgba(${r},${gg},${b},${a})`; };
export const ramp = (stops, k) => {
  for (let i = 1; i < stops.length; i++) {
    if (k <= stops[i][0]) return mix(stops[i - 1][1], stops[i][1], (k - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0]));
  }
  return stops[stops.length - 1][1];
};

/* ---------- 形状：{p: Path2D, b: [x,y,w,h]} ---------- */
export const rr = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return { p, b: [x, y, w, h] }; };
export const ell = (x, y, rx, ry = rx, rot = 0) => { const p = new Path2D(); p.ellipse(x, y, max(0.01, rx), max(0.01, ry), rot, 0, TAU); return { p, b: [x - rx, y - ry, rx * 2, ry * 2] }; };
const bounds = (pts) => {
  let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
  for (const [x, y] of pts) { a = min(a, x); b = min(b, y); c = max(c, x); d = max(d, y); }
  return [a, b, c - a, d - b];
};
export const poly = (pts, r = 0) => {
  const p = new Path2D(), n = pts.length;
  if (!r) { pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); } else {
    const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    p.moveTo(...m(pts[n - 1], pts[0]));
    for (let i = 0; i < n; i++) p.arcTo(...pts[i], ...m(pts[i], pts[(i + 1) % n]), r);
  }
  p.closePath();
  return { p, b: bounds(pts) };
};
export const blob = (pts) => { // 过中点的平滑闭合曲线
  const p = new Path2D(), n = pts.length;
  const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  p.moveTo(...m(pts[n - 1], pts[0]));
  for (let i = 0; i < n; i++) p.quadraticCurveTo(...pts[i], ...m(pts[i], pts[(i + 1) % n]));
  p.closePath();
  return { p, b: bounds(pts) };
};
export const svg = (d, b) => ({ p: new Path2D(d), b });

/* ---------- 画法 ---------- */
export const at = (x, y, rot, sc, fn) => {
  g.save(); g.translate(x, y); if (rot) g.rotate(rot);
  if (Array.isArray(sc)) g.scale(sc[0], sc[1]); else if (sc !== 1) g.scale(sc, sc);
  fn(); g.restore();
};
export const fill = (s, c) => { g.fillStyle = c; g.fill(s.p); };
export const line = (s, c, w = 2) => { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = g.lineCap = 'round'; g.stroke(s.p); };
export const vgrad = (y0, y1, ...cs) => { const q = g.createLinearGradient(0, y0, 0, y1); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), c)); return q; };
export const hgrad = (x0, x1, ...cs) => { const q = g.createLinearGradient(x0, 0, x1, 0); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), c)); return q; };

export function clay(s, c, d = 6) {
  const [x, y, w, h] = s.b;
  const q = g.createLinearGradient(x + w * 0.2, y, x + w * 0.8, y + h);
  q.addColorStop(0, lite(c, 0.26)); q.addColorStop(0.45, c); q.addColorStop(1, dark(c, 0.2));
  g.save();
  g.fillStyle = q; g.fill(s.p); g.clip(s.p);
  g.lineJoin = 'round';
  g.translate(-d * 0.45, -d * 0.55);
  g.strokeStyle = alpha(dark(c, 0.7), 0.1);
  for (const k of [2.8, 1.8, 0.9]) { g.lineWidth = d * k; g.stroke(s.p); }
  g.translate(d * 0.95, d * 1.15);
  g.strokeStyle = 'rgba(255,252,240,.15)';
  for (const k of [2.1, 1.3, 0.6]) { g.lineWidth = d * k; g.stroke(s.p); }
  g.restore();
}

export const curve = (pts) => {
  const p = new Path2D();
  p.moveTo(...pts[0]);
  for (let i = 1; i < pts.length - 1; i++) {
    const e = i === pts.length - 2 ? pts[i + 1] : [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2];
    p.quadraticCurveTo(...pts[i], ...e);
  }
  if (pts.length === 2) p.lineTo(...pts[1]);
  return { p, b: bounds(pts) };
};
export function tube(pts, w, c) { // 手指、尾巴、电线
  const s = curve(pts);
  line(s, dark(c, 0.24), w);
  g.save(); g.translate(-w * 0.05, -w * 0.07); line(s, c, w * 0.8);
  g.translate(-w * 0.1, -w * 0.13); line(s, alpha(lite(c, 0.6), 0.5), w * 0.26); g.restore();
}
export function drop(x, y, rx, ry, a = 0.3, c = '#2a0f2c') { // 接触阴影
  if (rx <= 0) return;
  g.save(); g.translate(x, y); g.scale(1, ry / rx);
  const q = g.createRadialGradient(0, 0, 0, 0, 0, rx);
  q.addColorStop(0, alpha(c, a)); q.addColorStop(0.55, alpha(c, a * 0.55)); q.addColorStop(1, alpha(c, 0));
  g.fillStyle = q; g.fillRect(-rx, -rx, rx * 2, rx * 2); g.restore();
}
export function glow(x, y, r, c, a = 0.6) {
  if (r <= 0 || a <= 0) return;
  g.save(); g.globalCompositeOperation = 'screen';
  const q = g.createRadialGradient(x, y, 0, x, y, r);
  q.addColorStop(0, alpha(c, a)); q.addColorStop(0.4, alpha(c, a * 0.35)); q.addColorStop(1, alpha(c, 0));
  g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore();
}
export const shine = (x, y, rx, ry, rot = -0.6, a = 0.55) => { g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); g.fill(); };
export function txt(s, x, y, size, c = '#fff', { stroke, w = 6, align = 'center', max: mw } = {}) {
  g.font = `${size}px "JL Display", "PingFang SC", "Microsoft YaHei", sans-serif`;
  g.textAlign = align; g.textBaseline = 'middle';
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = w; g.lineJoin = 'round'; g.strokeText(s, x, y, mw); }
  g.fillStyle = c; g.fillText(s, x, y, mw);
}
export const full = (V, style) => { g.fillStyle = style; g.fillRect(-V.hw - 60, -V.hh - 60, V.hw * 2 + 120, V.hh * 2 + 120); };
export const shake = (amt, t) => g.translate(sin(t * 71) * amt, cos(t * 57) * amt);

export function burst(x, y, t, { n = 16, v = 260, grav = 500, cs = ['#ffffff'], size = 7, seed = 1, life = 1.4, a0 = 0, a1 = TAU, box } = {}) {
  if (t < 0 || t > life) return;
  for (let i = 0; i < n; i++) {
    const a = lerp(a0, a1, hash(i * 3.1 + seed)), sp = v * (0.35 + 0.65 * hash(i * 7.7 + seed));
    const px = x + cos(a) * sp * t, py = y + sin(a) * sp * t + 0.5 * grav * t * t;
    const s = size * (0.5 + hash(i * 5.3 + seed)) * (1 - (t / life) ** 3);
    const c = cs[i % cs.length];
    if (box) at(px, py, t * 9 * (hash(i + seed) - 0.5) * 2 + i, 1, () => fill(rr(-s, -s * 0.55, s * 2, s * 1.1, s * 0.3), c));
    else { fill(ell(px, py, s), c); shine(px - s * 0.3, py - s * 0.35, s * 0.3, s * 0.2, -0.6, 0.45); }
  }
}
export function smoke(x, y, t, { n = 7, rise = 90, size = 20, c = '#5b4a5e', a = 0.4, spread = 26 } = {}) {
  for (let i = 0; i < n; i++) {
    const k = (t * 0.55 + i / n) % 1;
    g.fillStyle = alpha(c, a * (1 - k) * min(1, k * 6));
    g.beginPath(); g.arc(x + sin(k * 5 + i * 2.4) * spread * (0.3 + k), y - k * rise, size * (0.35 + k), 0, TAU); g.fill();
  }
}
export function flame(x, y, s, t) {
  glow(x, y - s * 0.5, s * 2, '#ff8a2a', 0.5);
  [['#ff5a2a', 1], ['#ffa52e', 0.7], ['#fff0a0', 0.38]].forEach(([c, k], j) => {
    const w = s * 0.5 * k, h = s * 1.5 * k, q = sin(t * 14 + j * 2 + x) * s * 0.14;
    fill(blob([[x - w, y], [x - w * 1.1, y - h * 0.4], [x + q, y - h * 1.25], [x + w * 1.1, y - h * 0.4], [x + w, y], [x, y + w * 0.5]]), c);
  });
}

/* ---------- 演员 ---------- */
const SKIN = '#f2ae88';
// 手：原点是接触点，手臂朝 +x 伸出画面
export function hand(x, y, rot, s, pose, sleeve = '#4c6fe0') {
  at(x, y, rot, s, () => {
    const ox = pose === 'grip' ? 0 : 62;
    tube([[ox + 30, 2], [ox + 120, 8], [ox + 200, 14]], 40, SKIN);
    clay(poly([[ox + 92, -30], [ox + 1500, -56], [ox + 1500, 90], [ox + 92, 40]], 10), sleeve, 9);
    clay(rr(ox + 82, -33, 24, 76, 11), lite(sleeve, 0.5), 5);
    if (pose === 'grip') {
      clay(ell(22, 2, 31, 34), SKIN, 8);
      for (let i = 3; i >= 0; i--) tube([[26, -19 + i * 14], [-4, -21 + i * 14], [-15, -15 + i * 13]], 16 - abs(i - 1.3), SKIN);
      tube([[22, -25], [4, -34], [-12, -29]], 16, SKIN);
      fill(ell(-14, -30, 4.5, 3.4, 0.2), '#ffd9c6');
    } else if (pose === 'point') {
      for (let i = 3; i > 0; i--) tube([[74, 5 + i * 12], [46 + i * 3, 4 + i * 13], [54 + i * 3, 11 + i * 13]], 16, SKIN);
      clay(ell(80, 14, 33, 33), SKIN, 8);
      tube([[72, -6], [36, -5], [2, 0]], 18, SKIN);
      fill(ell(3, -2, 5.5, 4, 0.1), '#ffd9c6');
      tube([[78, 28], [56, 24], [44, 12]], 16, SKIN);
    } else {
      clay(blob([[60, -30], [112, -30], [130, 4], [108, 36], [66, 32], [54, 0]]), SKIN, 8);
      tube([[100, 22], [74, 42], [50, 40]], 17, SKIN);
      for (let i = 3; i >= 0; i--) tube([[92, -20 + i * 13], [46, -21 + i * 13], [4 + abs(i - 1.3) * 7, -14 + i * 11]], 16, SKIN);
    }
  });
}

const FUR = '#f39a3e';
// 猫头：原点在头中心
export function catHead(o = {}) {
  const { mood = 'calm', look = [0, 0], fur = FUR, ears = 0, t = 0 } = o;
  const dk = dark(fur, 0.28), blink = mood === 'calm' && (t % 3.4) < 0.12;
  for (const s of [-1, 1]) {
    at(s * 25, -20, s * (0.12 + ears * 0.85), [s, 1], () => {
      clay(poly([[-15, 8], [6, -31], [17, 12]], 7), fur, 4);
      fill(poly([[-7, 5], [5, -19], [11, 8]], 4), '#ffb7a6');
    });
  }
  clay(blob([[-42, 6], [-37, -27], [0, -33], [37, -27], [42, 6], [24, 32], [-24, 32]]), fur, 7);
  for (const x of [-11, 0, 11]) tube([[x, -26], [x * 0.85, -14 + abs(x) * -0.2]], 5, dk);
  for (const s of [-1, 1]) for (const y of [2, 11]) tube([[s * 36, y], [s * 28, y + 1]], 4, dk);
  fill(blob([[-19, 9], [0, 4], [19, 9], [17, 26], [0, 29], [-17, 26]]), '#fff1dc');
  for (const s of [-1, 1]) fill(ell(s * 25, 13, 6, 4), 'rgba(255,110,90,.35)');
  const E = '#2b1626';
  for (const s of [-1, 1]) {
    const x = s * 16, y = -3;
    if (mood === 'bliss' || mood === 'sleep' || blink) {
      const k = mood === 'bliss' ? -1 : 1;
      line(curve([[x - 7, y], [x, y + 7 * k], [x + 7, y]]), E, 3.2);
    } else if (mood === 'shock') {
      fill(ell(x, y - 1, 10.5, 11.5), '#fff'); line(ell(x, y - 1, 10.5, 11.5), E, 1.6);
      fill(ell(x + look[0] * 4, y - 1 + look[1] * 4, 3.4), E);
    } else if (mood === 'angry') {
      fill(ell(x, y, 10, 9), '#ffe04a'); fill(ell(x + look[0] * 3, y + 1, 2.6, 7), E);
      tube([[x - s * 9, y - 6], [x + s * 10, y - 13]], 6, dk);
    } else {
      const big = mood === 'wary' ? 1.25 : 1;
      fill(ell(x + look[0] * 2, y + look[1] * 2, 6.6 * big, 8 * big), E);
      shine(x - 2 + look[0] * 3, y - 3 + look[1] * 3, 2.6, 3, 0, 0.95); shine(x + 2.4, y + 3.4, 1.3, 1.3, 0, 0.7);
    }
  }
  fill(blob([[-4, 9], [4, 9], [0, 15]]), '#e0647a');
  if (mood === 'shock') { fill(ell(0, 21, 5, 7), '#7a2036'); fill(ell(0, 24, 3.4, 3), '#ff8f9a'); } else if (mood === 'angry') {
    fill(blob([[-12, 15], [12, 15], [9, 28], [-9, 28]]), '#7a2036');
    for (const s of [-1, 1]) fill(poly([[s * 8, 16], [s * 4, 16], [s * 6, 23]]), '#fff');
  } else { line(curve([[-7, 16], [-3.5, 20], [0, 15]]), E, 2); line(curve([[7, 16], [3.5, 20], [0, 15]]), E, 2); }
  g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1.2;
  for (const s of [-1, 1]) for (const k of [-1, 1]) { g.beginPath(); g.moveTo(s * 20, 17 + k * 2); g.lineTo(s * 48, 14 + k * 6); g.stroke(); }
}
let joy = false;
export const setJoy = (v) => { joy = v; }; // 赢了的那一刻，猫跟着松一口气
// 坐着的猫：原点在屁股底下
export function cat(x, y, s, o = {}) {
  if (joy && o.mood !== 'sleep') o = { ...o, mood: 'bliss' };
  const t = o.t || 0, fur = o.fur || FUR, wag = sin(t * (o.wag || 2.2)) * 8;
  at(x, y, o.rot || 0, s, () => {
    if (!o.noShadow) drop(4, 0, 54, 10, 0.32);
    tube([[24, -10], [58, -6], [62 + wag, -38], [50 + wag * 1.6, -58]], 15, fur);
    clay(blob([[-31, 2], [-37, -30], [-20, -64], [20, -64], [37, -30], [31, 2]]), fur, 8);
    fill(ell(0, -28, 17, 21), 'rgba(255,241,220,.85)');
    if (o.mood === 'shock') { tube([[-22, -46], [-40, -58], [-46, -74]], 14, fur); tube([[22, -46], [40, -58], [46, -74]], 14, fur); } else for (const q of [-1, 1]) { tube([[q * 12, -34], [q * 12, -6]], 15, fur); clay(ell(q * 13, -4, 11, 7), '#fff1dc', 3); }
    at(0, -84, sin(t * 1.3) * 0.03 + (o.tilt || 0), 1, () => catHead(o));
  });
}
// 小人：原点在脚底
export function guy(x, y, s, o = {}) {
  const { c = '#4c6fe0', hair = '#3b2430', mood = 'calm', rot = 0, arms = 0, t = 0, beard = 0, skin = SKIN, legs = true } = o;
  at(x, y, rot, s, () => {
    if (legs) for (const q of [-1, 1]) { tube([[q * 9, -26], [q * (10 + arms * 8), -4]], 13, '#33405e'); clay(ell(q * (13 + arms * 8), -3, 10, 6), '#2b1626', 3); }
    for (const q of [-1, 1]) tube([[q * 18, -58], [q * (30 + arms * 6), lerp(-40, -72, arms)], [q * (28 + arms * 14), lerp(-24, -96, arms)]], 11, c);
    for (const q of [-1, 1]) clay(ell(q * (28 + arms * 14), lerp(-22, -98, arms), 7), skin, 3);
    clay(blob([[-22, -16], [-25, -44], [-14, -70], [14, -70], [25, -44], [22, -16]]), c, 7);
    clay(ell(0, -88, 25, 24), skin, 6);
    clay(blob([[-28, -88], [-27, -116], [0, -124], [27, -116], [28, -88], [16, -103], [-4, -100], [-18, -104]]), hair, 5);
    if (beard) clay(blob([[-22, -84], [-10, -76], [10, -76], [22, -84], [16, -70 + beard * 40], [0, -62 + beard * 80], [-16, -70 + beard * 40]]), '#e9e4ee', 5);
    const E = '#2b1626';
    for (const q of [-1, 1]) {
      if (mood === 'shock') { fill(ell(q * 9, -90, 6.5, 7.5), '#fff'); fill(ell(q * 9, -90, 2.4), E); } else if (mood === 'sleep') line(curve([[q * 9 - 5, -89], [q * 9, -85], [q * 9 + 5, -89]]), E, 2.4);
      else { fill(ell(q * 9, -89, 3, 4), E); shine(q * 9 - 1, -91, 1.1, 1.3, 0, 0.9); }
      fill(ell(q * 15, -81, 4.5, 2.8), 'rgba(255,90,90,.3)');
    }
    if (mood === 'shock') fill(ell(0, -76, 4.5, 6), '#7a2036'); else if (!beard) line(curve([[-4, -79], [0, mood === 'sad' ? -82 : -76], [4, -79]]), E, 2);
  });
}

/* ---------- 布景 ---------- */
const PAL = ['#f6a9a0', '#f7cf8a', '#a9d3c4', '#9fb4ea', '#d6a7e0', '#f3e3c8'];
// 城市天际线；fx(i,n,x,w,h) 可返回 {rot,dy,dx,sy} 给每栋楼加变形
export function city(V, base, { seed = 1, pal = PAL, tone = null, k = 0, lit = 0, h0 = 90, h1 = 210, step = 58, fx, depth = true, off = 0 } = {}) {
  const T = (c) => (tone ? mix(c, tone, k) : c);
  const W = V.hw + 80;
  if (depth) {
    let i = 0;
    for (let x = -W; x < W; i++) { const w = 34 + hash(i + seed * 9) * 34, h = h1 * (0.7 + hash(i * 2 + seed) * 0.65); fill(rr(x, base - h, w + 1, h + 8, 5), alpha(T('#b39ccc'), 0.42)); x += w; }
  }
  const n = Math.ceil((W * 2) / step), start = -(n * step) / 2;
  for (let i = 0; i < n; i++) {
    const q = i - floor(n / 2) + 50; // 以屏幕中心编号，宽窄屏看到的中段一致
    const w = step * (0.82 + hash(q * 1.7 + seed) * 0.3), h = lerp(h0, h1, hash(q * 3.3 + seed)), x = start + i * step;
    const f = (fx && fx(i, n, x, w, h)) || {};
    const c = T(pal[floor(hash(q * 5.1 + seed) * pal.length)]);
    at(x + (f.px || 0) * w + (f.dx || 0), base + (f.dy || 0), f.rot || 0, [1, f.sy || 1], () => {
      const X = -(f.px || 0) * w, kind = floor(hash(q * 9.1 + seed) * 4);
      if (kind === 0) { tube([[X + w / 2, -h], [X + w / 2, -h - 26]], 4, dark(c, 0.3)); fill(ell(X + w / 2, -h - 27, 3.4), '#ff5a5a'); }
      if (kind === 1) { clay(rr(X + w * 0.2, -h - 14, w * 0.34, 18, 4), dark(c, 0.22), 3); }
      if (kind === 2) { clay(poly([[X + 3, -h + 6], [X + w / 2, -h - 24], [X + w - 3, -h + 6]], 5), dark(c, 0.3), 4); }
      clay(rr(X, -h, w, h + 6, [7, 7, 0, 0]), c, 7);
      const on = new Path2D(), offP = new Path2D(), cols = w > 52 ? 3 : 2, gw = (w - 14) / cols;
      for (let r = 0; r * 21 < h - 24; r++) for (let j = 0; j < cols; j++) {
        const id = hash(q * 31 + r * 7.3 + j * 3.1 + seed);
        (id < lit && id >= off ? on : offP).roundRect(X + 9 + j * gw, -h + 13 + r * 21, gw - 5, 11, 2.5);
      }
      g.fillStyle = alpha(T(dark(c, 0.55)), 0.6); g.fill(offP);
      g.fillStyle = '#ffe08a'; g.fill(on);
    });
  }
}
export function cloud(x, y, s, c = '#ffffff', a = 0.9) {
  at(x, y, 0, s, () => {
    g.globalAlpha *= a;
    const p = new Path2D(); p.ellipse(-34, 4, 26, 20, 0, 0, TAU); p.ellipse(0, -10, 34, 30, 0, 0, TAU); p.ellipse(36, 4, 28, 21, 0, 0, TAU); p.roundRect(-58, 2, 120, 24, 12);
    g.fillStyle = vgrad(-40, 28, lite(c, 0.5), dark(c, 0.09)); g.fill(p);
  });
}
export function stars(V, n = 70, t = 0, seed = 3) {
  for (let i = 0; i < n; i++) {
    const r = 0.6 + hash(i * 4.7 + seed) * 1.5;
    g.fillStyle = `rgba(255,250,230,${0.35 + 0.5 * abs(sin(t * 1.4 + i))})`;
    g.beginPath(); g.arc((hash(i + seed) * 2 - 1) * V.hw, (hash(i * 2.3 + seed) * 2 - 1) * V.hh, r, 0, TAU); g.fill();
  }
}
export const space = (V, t) => { full(V, vgrad(-V.hh, V.hh, '#120b33', '#2b1a5e', '#5b2f7d')); glow(-V.hw * 0.6, -V.hh * 0.4, 260, '#7a4fd0', 0.35); glow(V.hw * 0.7, V.hh * 0.5, 280, '#d0508c', 0.25); stars(V, 90, t); };
export function earth(x, y, r, t = 0) {
  glow(x, y, r * 1.55, '#69b7ff', 0.6);
  const s = ell(x, y, r); clay(s, '#3f9be8', r * 0.16);
  g.save(); g.clip(s.p);
  const land = [[-0.5, -0.45, 0.42, 0.3], [-0.25, 0.25, 0.26, 0.42], [0.45, -0.3, 0.36, 0.42], [0.62, 0.42, 0.28, 0.2], [0, -0.95, 0.5, 0.16], [0.1, 1, 0.6, 0.17]];
  land.forEach(([a, b, w, h], i) => {
    const lx = x + a * r, ly = y + b * r, pts = [];
    for (let j = 0; j < 9; j++) { const q = (j / 9) * TAU, m = 0.75 + hash(i * 9 + j) * 0.5; pts.push([lx + cos(q) * w * r * m, ly + sin(q) * h * r * m]); }
    clay(blob(pts), i > 3 ? '#f2f7ff' : '#7fcf6b', r * 0.05);
  });
  for (let i = 0; i < 4; i++) { const cx = ((hash(i) * 2 + t * 0.05) % 2.4 - 1.2) * r; fill(rr(x + cx, y + (hash(i * 3) * 1.4 - 0.7) * r, r * 0.5, r * 0.08, r * 0.04), 'rgba(255,255,255,.6)'); }
  const q = g.createRadialGradient(x - r * 0.4, y - r * 0.45, r * 0.2, x, y, r); q.addColorStop(0, 'rgba(255,255,255,.22)'); q.addColorStop(0.6, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(20,10,70,.5)');
  g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
  g.restore();
}
export function water(V, y, c, t, { amp = 9, a = 1, len = 90 } = {}) {
  const p = new Path2D(), top = new Path2D(), L = -V.hw - 70, R = V.hw + 70;
  const f = (x) => y + sin(x / len * 2 + t * 2.6) * amp + sin(x / len * 5 - t * 3.4) * amp * 0.35;
  p.moveTo(L, V.hh + 80);
  for (let x = L; x <= R; x += 9) { p.lineTo(x, f(x)); if (x === L) top.moveTo(x, f(x)); else top.lineTo(x, f(x)); }
  p.lineTo(R, V.hh + 80); p.closePath();
  g.save(); g.globalAlpha *= a;
  g.fillStyle = vgrad(y - amp, max(y + 60, V.hh), lite(c, 0.28), c, dark(c, 0.3)); g.fill(p);
  g.lineJoin = 'round'; g.strokeStyle = alpha(lite(c, 0.75), 0.85); g.lineWidth = 5; g.stroke(top);
  g.translate(0, 12); g.strokeStyle = alpha(lite(c, 0.6), 0.3); g.lineWidth = 9; g.stroke(top);
  g.restore();
}
// 灾难分镜：返回 [第几镜, 镜内秒数]
export const shots = (ft) => (ft < 1 ? [0, ft] : ft < 2.1 ? [1, ft - 1] : [2, ft - 2.1]);
// 室内通用：墙面 + 台面
export function room(V, wall, table, y) {
  full(V, vgrad(-V.hh, y, lite(wall, 0.3), wall, dark(wall, 0.12)));
  glow(-V.hw * 0.5, -V.hh * 0.75, 380, '#fff2c8', 0.4);
  g.fillStyle = vgrad(y, V.hh, lite(table, 0.2), table, dark(table, 0.38)); g.fillRect(-V.hw - 60, y, V.hw * 2 + 120, V.hh + 120);
  g.fillStyle = alpha(lite(table, 0.75), 0.75); g.fillRect(-V.hw - 60, y, V.hw * 2 + 120, 3);
  g.fillStyle = vgrad(y - 26, y, 'rgba(50,10,50,0)', 'rgba(50,10,50,.16)'); g.fillRect(-V.hw - 60, y - 26, V.hw * 2 + 120, 26);
}
export function win(x, y, w, h, sky, frame = '#fff3e2', inner) { // 带窗框的窗户
  drop(x + 6, y + 10, w * 0.75, h * 0.72, 0.16);
  clay(rr(x - w / 2 - 9, y - h / 2 - 9, w + 18, h + 18, 14), frame, 5);
  const s = rr(x - w / 2, y - h / 2, w, h, 8);
  g.save(); g.clip(s.p); g.fillStyle = vgrad(y - h / 2, y + h / 2, ...sky); g.fillRect(x - w / 2, y - h / 2, w, h); inner && inner();
  g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.moveTo(x - w * 0.1, y - h / 2); g.lineTo(x + w * 0.18, y - h / 2); g.lineTo(x - w * 0.22, y + h / 2); g.lineTo(x - w * 0.5, y + h / 2); g.fill(); g.restore();
  clay(rr(x - 4, y - h / 2, 8, h, 2), frame, 2); clay(rr(x - w / 2, y - 4, w, 8, 2), frame, 2);
  clay(rr(x - w / 2 - 17, y + h / 2 + 5, w + 34, 13, 6), frame, 4);
}
export function plant(x, y, s, pot = '#e8825a') {
  at(x, y, 0, s, () => {
    drop(3, 0, 34, 8, 0.28);
    for (const [a, l] of [[-1.05, 46], [-0.55, 66], [0, 78], [0.5, 64], [1, 44]]) at(0, -38, a, 1, () => { clay(blob([[0, 4], [-13, -l * 0.5], [0, -l * 1.15], [13, -l * 0.5]]), '#57a76b', 4); line(curve([[0, 0], [0, -l * 0.8]]), 'rgba(30,90,60,.35)', 1.6); });
    clay(poly([[-22, -42], [22, -42], [16, 0], [-16, 0]], 5), pot, 5); clay(rr(-25, -48, 50, 13, 5), lite(pot, 0.15), 3);
  });
}

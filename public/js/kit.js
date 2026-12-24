// 绘制工具。舞台坐标 = 素材原始像素：941 × 1672，左上角为原点。
import SPR from './sprites.js';
export const W = 941, H = 1672, TAU = Math.PI * 2;
export let g;
export const setG = (c) => { g = c; };
export const { sin, cos, abs, min, max, floor, PI } = Math;
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, k) => a + (b - a) * k;
export const seg = (v, a, b) => clamp((v - a) / (b - a));
export const smooth = (v, a, b) => { const k = seg(v, a, b); return k * k * (3 - 2 * k); };
export const eOut = (k) => 1 - (1 - k) ** 3;
export const eIn = (k) => k * k * k;
export const eIO = (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
export const eBack = (k) => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
export const hash = (n) => { const s = sin(n * 127.1 + 11.7) * 43758.5453; return s - floor(s); };
export const rng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

/* ---------- 素材加载 ---------- */
const VER = 2, cache = new Map();
export function load(n) {
  let e = cache.get(n);
  if (!e) {
    const img = new Image(); e = { img, ok: false }; cache.set(n, e);
    img.src = `/art/${n}.webp?v=${VER}`;
    e.p = img.decode().then(() => { e.ok = true; }, () => { cache.delete(n); }); // 失败就允许下次重试
  }
  return e;
}
export const ready = (names) => names.every((n) => load(n).ok);
export const keep = (names) => { const s = new Set(names); for (const k of cache.keys()) if (!s.has(k)) cache.delete(k); }; // 只留当前和下一个场景，省内存

/* ---------- 画图 ---------- */
export const at = (x, y, rot, sc, fn) => { g.save(); g.translate(x, y); if (rot) g.rotate(rot); Array.isArray(sc) ? g.scale(sc[0], sc[1]) : sc !== 1 && g.scale(sc, sc); fn(); g.restore(); };
export const fade = (a, fn) => { if (a <= 0.003) return; g.save(); g.globalAlpha *= min(1, a); fn(); g.restore(); };
export const plate = (n) => { const e = load(n); if (e.ok) g.drawImage(e.img, 0, 0, W, H); };
// 精灵：把原画布上 (ax, ay)（0~1）这个点对到舞台 (x, y)
export function spr(n, ax, ay, x, y, s, rot = 0, flip = 1) {
  const e = load(n), [cw, ch, ox, oy, w, h] = SPR[n]; if (!e.ok) return;
  at(x, y, rot, [s * flip, s], () => g.drawImage(e.img, ox - ax * cw, oy - ay * ch, w, h));
}
// 手臂：绕袖口（画面外）转动，接触点落在 (x, y)
export function arm(n, ax, ay, x, y, s, rot, ex = 1, ey = 0.4) {
  const [cw, ch] = SPR[n], px = x + (ex - ax) * cw * s, py = y + (ey - ay) * ch * s;
  at(px, py, rot, 1, () => spr(n, ex, ey, 0, 0, s));
}
const dots = new Map();
export function dot(x, y, r, c, a = 1, hard = 0) { // 柔边圆点；c 为 'r,g,b'
  if (a <= 0 || r <= 0) return; const k = c + hard; let d = dots.get(k);
  if (!d) { d = document.createElement('canvas'); d.width = d.height = 64; const q = d.getContext('2d'), t = q.createRadialGradient(32, 32, 0, 32, 32, 32); t.addColorStop(0, `rgba(${c},1)`); t.addColorStop(hard ? 0.72 : 0.25, `rgba(${c},${hard ? 0.95 : 0.55})`); t.addColorStop(1, `rgba(${c},0)`); q.fillStyle = t; q.fillRect(0, 0, 64, 64); dots.set(k, d); }
  const o = g.globalAlpha; g.globalAlpha = o * min(1, a); g.drawImage(d, x - r, y - r, r * 2, r * 2); g.globalAlpha = o;
}
export const shadow = (x, y, rx, ry, a = 0.5) => at(x, y, 0, [1, ry / rx], () => dot(0, 0, rx, '18,8,20', a));
export const light = (x, y, r, c, a) => { g.save(); g.globalCompositeOperation = 'screen'; dot(x, y, r, c, a); g.restore(); };
export const wash = (style) => { g.fillStyle = style; g.fillRect(-80, -80, W + 160, H + 160); };
export function txt(s, x, y, size, c) { g.font = `${size}px "JL Display", "PingFang SC", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x, y); }
export function smokeUp(x, y, t, { n = 9, rise = 340, size = 46, c = '255,246,232', a = 0.3, spread = 50 } = {}) {
  for (let i = 0; i < n; i++) { const k = (t * 0.42 + i / n) % 1; dot(x + sin(k * 5 + i * 2.4) * spread * (0.25 + k), y - k * rise, size * (0.5 + k * 1.7), c, a * (1 - k) * min(1, k * 5)); }
}

/* ---------- 小猫：每个场景都来看热闹 ---------- */
const MOOD = { calm: 0, worry: 1, panic: 2, bliss: 3, angry: 4, sleep: 5 };
export const KIT = ['kit0', 'kit1', 'kit2', 'kit3', 'kit5'];
export function kitten(s, mood, x, y, sc) {
  if (s.out > 0) mood = 'bliss';
  const m = s.mem; if (m.mood !== mood) { m.mood = mood; m.at = s.t; }
  const n = 'kit' + MOOD[mood], [cw, ch, ox, oy, w, h] = SPR[n], k = clamp((s.t - m.at) / 0.34);
  const pop = sin(k * PI) * (1 - k * 0.4), br = sin(s.t * (mood === 'sleep' ? 1.6 : 2.6)) * 0.01, jit = mood === 'panic' ? sin(s.t * 46) * 2.5 : 0;
  shadow(x, y - 5, w * sc * 0.52, 24, 0.5);
  at(x + jit, y - pop * 34, 0, [1 - pop * 0.05 - br, 1 + pop * 0.09 + br], () => spr(n, (ox + w / 2) / cw, (oy + h) / ch, 0, 0, sc));
}

/* ---------- 灾难镜头：推镜 + 冲击变焦 + 手持抖动 + 粒子 ---------- */
const FX = {
  drops: (i, q, t) => { const k = (q * 0.8 + hash(i)) % 1, x = hash(i * 3) * W; dot(x + (x - W / 2) * k * 0.9, H * (0.95 - k * 1.1) + k * k * H * 0.7, 6 + hash(i * 7) * 17, i % 4 ? '222,176,126' : '52,28,24', 0.9 * (1 - k), 1); },
  embers: (i, q, t) => { const k = (q * 0.45 + hash(i)) % 1; light(hash(i * 3) * W + sin(t * 2 + i) * 40, H * (1.05 - k * 1.1), 6 + hash(i * 7) * 15, i % 3 ? '255,150,50' : '255,220,130', (1 - k) * 1.4); },
  sparks: (i, q, t) => { const k = (q * 1.1 + hash(i)) % 1, a = hash(i * 3) * TAU, d = eOut(k) * 800; light(W / 2 + cos(a) * d, H * 0.45 + sin(a) * d, 5 + hash(i * 7) * 13, i % 2 ? '150,190,255' : '255,240,210', (1 - k) * 1.6); },
  dust: (i, q, t) => { const k = (q * 0.3 + hash(i)) % 1; dot(hash(i * 3) * W + k * 170, H * (0.95 - hash(i * 5) * 0.75) - k * 90, 40 + hash(i * 7) * 100, '255,226,196', 0.17 * sin(k * PI)); },
  stars: (i, q, t) => light(hash(i * 3) * W, hash(i * 5) * H, 4 + hash(i * 7) * 9, '255,244,220', 0.35 + 0.65 * sin(t * (1 + hash(i) * 3) + i)),
  snow: (i, q, t) => { const k = (q * (0.12 + hash(i) * 0.12) + hash(i * 9)) % 1; dot(hash(i * 3) * W + sin(t + i) * 50, k * H * 1.1 - 60, 4 + hash(i * 7) * 15, '255,255,255', 0.8); },
  shards: (i, q, t) => { const k = (q * 0.9 + hash(i)) % 1, a = hash(i * 3) * TAU, d = k * k * 1000, s = (6 + hash(i * 7) * 22) * (0.4 + k); at(W / 2 + cos(a) * d, H * 0.45 + sin(a) * d, t * 5 + i, 1, () => { g.fillStyle = `rgba(235,244,255,${0.55 * (1 - k)})`; g.beginPath(); g.moveTo(-s, s * 0.4); g.lineTo(0, -s); g.lineTo(s * 0.7, s * 0.6); g.fill(); }); },
};
export function shot(n, q, t, { fx, z = [1.16, 1.04], shake = 0, focus = [0.5, 0.45], calm }) {
  const e = load(n); if (!e.ok) return;
  const fxn = FX[fx], cx = W * focus[0], cy = H * focus[1], amp = calm ? 0 : shake * Math.exp(-q * 1.5) + shake * 0.12;
  const slow = lerp(z[0], z[1], eOut(clamp(q / 1.3))) + (q > 1.3 ? sin((q - 1.3) * 0.35) * 0.018 : 0), hit = calm ? 0 : 1 - clamp(q / 0.24);
  const put = (s) => at(cx + sin(t * 41) * amp, cy + cos(t * 37) * amp, sin(t * 29) * amp * 0.0007 + sin(t * 0.7) * 0.004, s, () => g.drawImage(e.img, -cx, -cy, W, H));
  put(slow); // 切镜瞬间叠几层放大残影，做冲击变焦
  if (hit > 0) for (let i = 1; i < 5; i++) fade(hit * 0.34, () => put(slow + i * 0.075 * hit));
  if (fxn) for (let i = 0; i < 34; i++) fxn(i, q, t);
}
export function confetti(t) { // 赢了：金箔 + 光斑
  if (t > 2.6) return; const C = ['#ffd66b', '#fff3cf', '#ff9d7a', '#f6b73c', '#ffe9a8'];
  for (let i = 0; i < 70; i++) {
    const L = i % 2, a = (L ? -PI * 0.72 : -PI * 0.28) + (hash(i) - 0.5) * 0.75, v = 900 + hash(i * 3) * 1300, k = 1 - Math.exp(-t * 2.2);
    const x = (L ? W + 20 : -20) + cos(a) * v * k * 0.62 + sin(t * 3 + i) * 26, y = H * 0.74 + sin(a) * v * k * 0.62 + 330 * t * t, s = 7 + hash(i * 7) * 11;
    at(x, y, t * 3 + i, [1, cos(t * (6 + hash(i) * 7) + i)], () => { g.globalAlpha = clamp(2.6 - t); g.fillStyle = C[i % 5]; g.beginPath(); g.roundRect(-s, -s * 0.5, s * 2, s, 3); g.fill(); });
  }
}

import { setG, g, W, H, clamp, eIO, eOut, rng, load, ready, keep, shot, confetti } from './kit.js';
import { ART } from './scenes.js';
import { SCENES, IDS, pct } from './meta.js';
import * as snd from './audio.js';

const LIMIT = 5;      // 一局 5 秒
const NEWS_AT = 2.9;  // 灾难演到第几秒出头条
const $ = (id) => document.getElementById(id);
const cv = $('c'), ctx = cv.getContext('2d', { alpha: false });
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
setG(ctx);

/* ---------- 本地存档 ---------- */
let save = { best: {}, cats: 0 };
try { save = { ...save, ...JSON.parse(localStorage.getItem('jl-save') || '{}') }; } catch {}
const persist = () => { try { localStorage.setItem('jl-save', JSON.stringify(save)); } catch {} };

/* ---------- 画布：手机铺满，宽屏保持竖屏比例居中 ---------- */
let k = 1, vw = 1, vh = 1;
function resize() {
  const box = $('stage').getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 3); vw = box.width; vh = box.height;
  k = Math.max(vw / W, vh / H); const d = Math.min(dpr, 1.35 / k); // 不超过素材本身的清晰度，省电
  cv.width = Math.round(vw * d); cv.height = Math.round(vh * d); k *= d;
}

/* ---------- 一局 ---------- */
// 进度曲线：忽快忽慢但单调，p(1)=1。同一个种子永远是同一局，「再来一次」才公平
function makeRound(id, seed = Math.floor(Math.random() * 2 ** 31)) {
  const r = rng(seed), T = 2.2 + r() * 1.1, a = r() * 0.55, n = 1 + Math.floor(r() * 3), f = r() * 6.28;
  const p = (sec) => { const u = sec / T; return u >= 1 ? 1 : clamp(u + (a * (Math.sin(2 * Math.PI * n * u + f) - Math.sin(f))) / (2 * Math.PI * n), 0, 0.99999); };
  return { id, seed, T, curve: p, art: ART[id], mem: {}, R: [r(), r(), r(), r()], phase: 'play', t: 0, clock: 0, p: 0, h: 0, holding: false, ft: 0, score: null };
}
const shotsReady = (r) => ready(r.art.shots);
function drawRound(r, dy) {
  g.save(); g.setTransform(k, 0, 0, k, (cv.width - W * k) / 2, (cv.height - H * k) / 2 + (dy * cv.height) / vh);
  g.beginPath(); g.rect((W - cv.width / k) / 2, (H - cv.height / k) / 2, cv.width / k, cv.height / k); g.clip();
  if (r.phase === 'fail' && shotsReady(r)) {
    const f = r.ft, n = f < 1 ? 0 : f < 2.1 ? 1 : 2, q = f - [0, 1, 2.1][n];
    shot(r.art.shots[n], q, r.t, { fx: r.art.fx[n], calm, z: [[1.22, 1.06], [1.2, 1.05], [1.02, 1.1]][n], shake: [26, 22, 9][n] });
    if (!calm && q < 0.09) { g.fillStyle = `rgba(255,248,235,${0.85 * (1 - q / 0.09)})`; g.fillRect(0, 0, W, H); }
  } else r.art.draw({ ...r, h: r.h, out: r.phase === 'win' ? eOut(clamp(r.ft / 0.45)) : 0 });
  if (r.phase === 'win' && r.score >= 900 && !calm) confetti(r.ft);
  g.restore();
}
const preload = () => { const l = [cur, nxt].flatMap((r) => [...r.art.need, ...r.art.shots]); keep(l); for (const n of [...cur.art.need, ...cur.art.shots, ...nxt.art.need]) load(n); if (ready(cur.art.need)) nxt.art.shots.forEach(load); };

/* ---------- 流程 ---------- */
let bag = [], cur, nxt, slide = null, first = true, streak = 0, drag = 0, last = performance.now();
function draw1() {
  if (!bag.length) { bag = [...IDS]; for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; } const l = nxt || cur; if (l && bag[0] === l.id) bag.push(bag.shift()); }
  return bag.shift();
}
function begin() {
  $('glow').style.backgroundImage = `url(/art/${cur.art.need[0]}.webp?v=2)`; preload();
  document.body.dataset.phase = 'play'; document.body.dataset.scene = cur.id; $('ui').style.transform = ''; $('result').hidden = true;
  const v = $('verb'); v.textContent = SCENES[cur.id].verb; v.classList.remove('gone', 'in'); void v.offsetWidth; v.classList.add('in');
}
function go(same) {
  if (slide) return; snd.hush(); snd.swipe();
  if (same) nxt = makeRound(cur.id, cur.seed);
  first = false; slide = { t: 0, from: drag }; drag = 0; $('result').hidden = true; document.body.dataset.phase = 'slide'; $('verb').classList.add('gone');
}
// 没有后端：用固定分布估算「超过多少人」。约 1/3 的人会翻车，其余越接近满分越稀少
const beat = (s) => Math.min(99, Math.round(100 * (s < 600 ? 0.35 * (s / 600) ** 2 : 0.35 + 0.65 * Math.exp(-(1000 - s) / 92))));

function end(r, fail) {
  if (r.phase !== 'play') return;
  r.holding = false; r.ft = 0; snd.release(); $('verb').classList.add('gone');
  if (fail) { r.phase = 'fail'; r.p = 1; streak = 0; save.cats++; persist(); snd.fail(); navigator.vibrate?.([60, 40, 120, 60, 200]); document.body.dataset.phase = 'fail'; return; }
  r.phase = 'win'; r.score = Math.min(999, Math.floor(r.p * 1000)); snd.win(r.score); navigator.vibrate?.(18); document.body.dataset.phase = 'win';
  const S = SCENES[r.id], old = save.best[r.id] || 0; streak++;
  if (r.score > old) { save.best[r.id] = r.score; persist(); }
  $('num').innerHTML = `${pct(r.score)}<i>%</i>`; $('news').hidden = true; $('good').hidden = false;
  $('beat').textContent = r.score ? `超过 ${beat(r.score)}% 的人` : '一下都没按';
  $('quip').textContent = !r.score ? '全世界都在等你动手' : r.score >= 940 ? S.high : r.score >= 700 ? S.mid : S.low;
  $('tag').textContent = old && r.score > old ? '新纪录' : streak >= 3 ? `连续 ${streak} 局没翻车` : old ? `最好 ${pct(old)}%` : ''; $('tag').hidden = !$('tag').textContent;
  show();
}
function headline() {
  cur.told = true; $('good').hidden = true; $('news').hidden = false; $('head').textContent = SCENES[cur.id].news;
  $('cats').textContent = save.cats > 1 ? `这只猫已经是第 ${save.cats} 次遇难，目前情绪稳定` : '猫没事，猫很生气'; show();
}
function show() { const e = $('result'); e.hidden = false; e.classList.remove('in'); void e.offsetWidth; e.classList.add('in'); }

/* ---------- 主循环 ---------- */
let holdAt = 0;
const heldFor = (now) => (now - holdAt) / 1000;
function step(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  const r = cur; r.t += dt; r.h += ((r.holding ? 1 : 0) - r.h) * (1 - Math.exp(-dt * 16));
  if (slide) { if (!slide.go) { if (!ready(nxt.art.need)) { nxt.art.need.forEach(load); $('load').hidden = false; return; } slide.go = true; $('load').hidden = true; } slide.t += dt; nxt.t += dt; if (slide.t >= 0.42) { cur = nxt; nxt = makeRound(draw1()); slide = null; begin(); } } else if (r.phase === 'play') {
    if (r.holding || !first) r.clock += dt; // 第一局等你碰到屏幕才开始走表
    if (r.holding) { r.p = r.curve(heldFor(now)); snd.tune(r.p); if (r.p >= 1) end(r, true); }
    if (r.phase === 'play' && r.clock >= LIMIT) end(r, false);
  } else if (r.phase === 'fail' && !shotsReady(r) && (r.wait = (r.wait || 0) + dt) < 6) { r.art.shots.forEach(load); r.h = 1; } else { r.ft += dt; if (r.phase === 'fail' && !r.told && r.ft >= NEWS_AT) headline(); }
  $('fuse').style.transform = `scaleX(${slide ? 1 : clamp(1 - cur.clock / LIMIT)})`; $('fuse').classList.toggle('hot', cur.clock > 3.6);
  if (slide || drag < 0) {
    const vH = vh, off = slide ? slide.from + (-vH - slide.from) * eIO(clamp(slide.t / 0.42)) : drag;
    drawRound(cur, off); drawRound(nxt, off + vH);
  } else drawRound(cur, 0);
}

/* ---------- 输入：只有按住和松手 ---------- */
let pid = null, y0 = 0, ended = 0;
// 用事件自带的时间戳结算，成绩不受掉帧影响
const stamp = (e) => { const n = performance.now(); return e.timeStamp > 0 && n - e.timeStamp >= 0 && n - e.timeStamp < 120 ? e.timeStamp : n; };
function press(ts) {
  snd.unlock(); if (slide) return false;
  if (cur.phase === 'play') { cur.holding = true; holdAt = ts; $('verb').classList.add('gone'); snd.hold(cur.art.sound); }
  return true;
}
function lift_(ts) {
  if (!cur.holding || cur.phase !== 'play') return; const sec = heldFor(ts);
  if (sec < 0.09) { cur.holding = false; cur.p = 0; snd.release(); $('verb').classList.remove('gone'); return; } // 误触不算
  cur.p = cur.curve(sec); end(cur, cur.p >= 1); ended = performance.now();
}
function advance() {
  if (slide || cur.phase === 'play') return;
  if (cur.phase === 'fail' && !cur.told) { if (cur.ft > 0.5) { cur.ft = NEWS_AT; snd.hush(); } return; } // 点一下跳过灾难
  if (cur.ft > 0.45) go(false);
}
let mode = '';
cv.addEventListener('pointerdown', (e) => {
  if (pid !== null || e.button > 0) return; pid = e.pointerId; y0 = e.clientY; try { cv.setPointerCapture(pid); } catch {}
  mode = cur.phase === 'play' ? 'hold' : 'swipe'; press(stamp(e));
});
cv.addEventListener('pointermove', (e) => { if (e.pointerId === pid && mode === 'swipe' && !slide && !$('result').hidden) { drag = Math.min(0, e.clientY - y0); $('ui').style.transform = `translateY(${drag}px)`; } });
const up = (e) => {
  if (e.pointerId !== pid) return; pid = null; snd.unlock();
  if (mode === 'hold') lift_(stamp(e)); else if (!slide) { const d = e.clientY - y0; if (e.type === 'pointerup' && (d < -40 || Math.abs(d) < 10)) advance(); if (!slide) drag = 0; }
  if (!slide) $('ui').style.transform = ''; mode = '';
};
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
let wheelAt = 0; addEventListener('wheel', (e) => { if (e.deltaY > 12 && e.timeStamp - wheelAt > 500 && !cur.holding) { wheelAt = e.timeStamp; advance(); } }, { passive: true });
const HOLD = [' ', 'Enter'];
addEventListener('keydown', (e) => {
  if (e.target.closest?.('button') && HOLD.includes(e.key)) return;
  if (HOLD.includes(e.key)) { e.preventDefault(); if (e.repeat) return; if (cur.phase === 'play') press(stamp(e)); else advance(); } else if (e.key === 'ArrowDown' && !e.repeat) advance(); else if (e.key === 'r' && !$('result').hidden) go(true);
});
addEventListener('keyup', (e) => { if (HOLD.includes(e.key)) lift_(stamp(e)); });
$('again').addEventListener('click', () => { if (!$('result').hidden) go(true); });
$('next').addEventListener('click', advance);
const paintMute = () => { const m = snd.isMuted(); $('mute').setAttribute('aria-pressed', m); $('mute').setAttribute('aria-label', m ? '打开声音' : '关闭声音'); };
$('mute').addEventListener('click', () => { snd.unlock(); snd.setMuted(!snd.isMuted()); paintMute(); $('mute').blur(); }); paintMute();
for (const n of ['contextmenu', 'selectstart', 'gesturestart', 'dragstart']) addEventListener(n, (e) => e.preventDefault());
cv.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
const away = () => { lift_(performance.now()); pid = null; };
addEventListener('blur', away); document.addEventListener('visibilitychange', () => { if (document.hidden) away(); last = performance.now(); });
addEventListener('resize', resize);

/* ---------- 开局：第一次来永远是奶茶 ---------- */
const want = new URLSearchParams(location.search).get('s'); // ?s=toast 直达某个场景，方便演示
const start = Object.hasOwn(ART, want || '') ? want : 'milktea';
cur = makeRound(start); bag = IDS.filter((i) => i !== start).sort(() => Math.random() - 0.5); nxt = makeRound(draw1());
resize(); begin(); $('load').hidden = false;
if (location.hostname === 'localhost') window.__jl = { makeRound, state: () => ({ id: cur.id, phase: cur.phase, p: cur.p, score: cur.score, ft: cur.ft, T: cur.T, clock: cur.clock }), pose(id, seed, o) { this.stop = true; slide = null; drag = 0; cur = Object.assign(makeRound(id, seed), o); drawRound(cur, 0); }, load: () => { preload(); return Promise.all([...cur.art.need, ...cur.art.shots].map((n) => load(n).p)); } };
const boot = () => requestAnimationFrame((n) => { last = n; const f = (now) => { if (!window.__jl?.stop) step(now); requestAnimationFrame(f); }; f(n); });
preload();
Promise.all(cur.art.need.map((n) => load(n).p)).then(() => Promise.race([document.fonts.load('40px "JL Display"', '倒满0%'), new Promise((r) => setTimeout(r, 500))])).then(() => { $('load').hidden = true; preload(); boot(); });

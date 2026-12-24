// 全部音效实时合成，没有音频文件。
let ac, out, noise, loop, muted = false;
try { muted = localStorage.getItem('jl-mute') === '1'; } catch {}
export const isMuted = () => muted;
export function setMuted(v) { muted = v; try { localStorage.setItem('jl-mute', v ? '1' : '0'); } catch {} if (out) out.gain.setTargetAtTime(v ? 0 : 0.8, ac.currentTime, 0.02); }
export function unlock() {
  if (!ac) {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    ac = new C(); out = ac.createGain(); out.gain.value = muted ? 0 : 0.8;
    const lim = ac.createDynamicsCompressor(); out.connect(lim); lim.connect(ac.destination);
    noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ac.state !== 'running') ac.resume().catch(() => {});
}
function osc(type, f0, f1, dur, vol, at = 0) {
  const t = ac.currentTime + at, o = ac.createOscillator(), v = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(vol, t + 0.012); v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(v); v.connect(out); o.start(t); o.stop(t + dur + 0.05);
}
function hiss(f0, f1, dur, vol, at = 0, q = 0.8, type = 'lowpass') {
  const t = ac.currentTime + at, s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain();
  s.buffer = noise; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(vol, t + 0.02); v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(v); v.connect(out); s.start(t); s.stop(t + dur + 0.05);
}
// 按住时的声音：n 噪声音量、f 噪声频率区间、o 音高区间、tick 节拍音 [频率, 起始间隔, 结束间隔]。越接近极限越紧
const KIT = {
  pour: { n: 0.2, f: [500, 2300], q: 3 }, hum: { n: 0, o: [110, 520], ov: 0.07, type: 'triangle' }, sizzle: { n: 0.16, f: [3200, 6200], q: 0.7 },
  tick: { tick: [1500, 0.42, 0.1] }, pump: { tick: [170, 0.4, 0.16], n: 0.05, f: [700, 3000], q: 5 }, beep: { tick: [950, 0.42, 0.07], n: 0.08, f: [160, 260], q: 1 },
  snip: { tick: [3400, 0.2, 0.13] }, purr: { o: [27, 44], ov: 0.2, type: 'sawtooth', n: 0.05, f: [200, 300], q: 1 }, lull: { o: [196, 262], ov: 0.04, type: 'sine', tick: [900, 0.5, 0.14] }, crowd: { tick: [240, 0.26, 0.13], n: 0.05, f: [400, 900], q: 2 },
};
export function hold(name) {
  release(); if (!ac) return;
  const k = KIT[name], v = ac.createGain(); v.gain.value = 0; v.gain.setTargetAtTime(1, ac.currentTime, 0.03); v.connect(out);
  loop = { k, v, next: 0 };
  if (k.n) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), a = ac.createGain(); s.buffer = noise; s.loop = true; f.type = 'bandpass'; f.Q.value = k.q; f.frequency.value = k.f[0]; a.gain.value = k.n * (k.q > 1 ? 2 : 1); s.connect(f); f.connect(a); a.connect(v); s.start(); loop.s = s; loop.f = f; }
  if (k.o) { const o = ac.createOscillator(), a = ac.createGain(), f = ac.createBiquadFilter(); o.type = k.type; o.frequency.value = k.o[0]; f.type = 'lowpass'; f.frequency.value = 900; a.gain.value = k.ov; o.connect(f); f.connect(a); a.connect(v); o.start(); loop.o = o; }
}
export function tune(p) {
  if (!loop) return; const { k, f, o } = loop, t = ac.currentTime;
  if (f) f.frequency.setTargetAtTime(k.f[0] + (k.f[1] - k.f[0]) * p * p, t, 0.03);
  if (o) o.frequency.setTargetAtTime(k.o[0] + (k.o[1] - k.o[0]) * p, t, 0.03);
  if (k.tick && t >= loop.next) { loop.next = t + k.tick[1] + (k.tick[2] - k.tick[1]) * p; osc('square', k.tick[0], k.tick[0] * 0.8, 0.045, 0.05); }
}
export function release() { if (!loop) return; const { v, s, o } = loop, t = ac.currentTime; v.gain.setTargetAtTime(0, t, 0.02); s && s.stop(t + 0.15); o && o.stop(t + 0.15); loop = null; }
export const swipe = () => { if (ac) hiss(500, 2600, 0.22, 0.09, 0, 1, 'bandpass'); };
export function win(score) {
  if (!ac) return; const top = score >= 970, notes = score >= 900 ? [523, 659, 784, 1047] : score >= 700 ? [523, 659, 784] : [392, 330];
  notes.forEach((f, i) => osc('triangle', f, f, 0.32, 0.2, i * 0.07)); if (top) [1319, 1568, 2093].forEach((f, i) => osc('sine', f, f, 0.5, 0.1, 0.28 + i * 0.06));
}
export function fail() {
  if (!ac) return;
  hiss(3000, 120, 0.9, 0.5); osc('sawtooth', 220, 36, 0.8, 0.22); osc('sine', 120, 30, 0.6, 0.5);
  hiss(200, 1500, 1.1, 0.32, 1); osc('sawtooth', 160, 640, 1, 0.07, 1); // 第二镜：升级
  hiss(1600, 60, 1.6, 0.5, 2.1); osc('sine', 90, 26, 1.4, 0.5, 2.1);
  [880, 660, 880, 660].forEach((f, i) => osc('square', f, f, 0.13, 0.05, 2.9 + i * 0.14)); // 新闻提示音
}
export const hush = () => { if (!out) return; const o = out; o.gain.setTargetAtTime(0, ac.currentTime, 0.04); setTimeout(() => o.disconnect(), 300); out = ac.createGain(); out.gain.value = muted ? 0 : 0.8; out.connect(ac.destination); };

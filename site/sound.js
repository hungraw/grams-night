// Everything heard through Grandma's doorbell speaker: radio-thin voices that turn robotic when a mask comes off
let ctx, dry, wet;
const curve = k => Float32Array.from({ length: 1024 }, (_, i) => { const x = i / 512 - 1; return Math.tanh(k * x) / Math.tanh(k); });
const steps = n => Float32Array.from({ length: 1024 }, (_, i) => Math.round((i / 512 - 1) * n) / n);
const noise = s => { const b = ctx.createBuffer(1, ctx.sampleRate * s, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; };

function init() {
  if (ctx) return;
  ctx = new AudioContext();
}

export function voice(url) {
  init();
  const el = new Audio(url);
  const src = ctx.createMediaElementSource(el);
  const band = ctx.createBiquadFilter(); band.type = 'bandpass'; band.frequency.value = 1600; band.Q.value = .8;
  const drive = ctx.createWaveShaper(); drive.curve = curve(4);
  dry = ctx.createGain(); dry.gain.value = 1;
  const ring = ctx.createGain(); ring.gain.value = 0;
  const osc = ctx.createOscillator(); osc.frequency.value = 52; osc.connect(ring.gain); osc.start();
  const crush = ctx.createWaveShaper(); crush.curve = steps(5);
  wet = ctx.createGain(); wet.gain.value = 0;
  src.connect(band); band.connect(drive); drive.connect(dry); dry.connect(ctx.destination);
  drive.connect(ring); ring.connect(crush); crush.connect(wet); wet.connect(ctx.destination);
  const h = ctx.createBufferSource(); h.buffer = noise(1); h.loop = true; const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3500; const hg = ctx.createGain(); hg.gain.value = .015;
  h.connect(hp); hp.connect(hg); hg.connect(ctx.destination); h.start(); el.onpause = el.onended = () => h.stop();
  el._dry = dry; el._wet = wet;
  el.play().catch(() => {});
  return el;
}

export function robot(el) { if (!ctx || !el?._dry) return; const t = ctx.currentTime; el._dry.gain.linearRampToValueAtTime(0, t + 1.2); el._wet.gain.linearRampToValueAtTime(1.5, t + .3); }

export function knock() {
  init();
  [0, .2, .4].forEach(o => {
    const s = ctx.createBufferSource(); s.buffer = noise(.12);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 240;
    const g = ctx.createGain(); g.gain.setValueAtTime(2.5, ctx.currentTime + o); g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + o + .12);
    s.connect(f); f.connect(g); g.connect(ctx.destination); s.start(ctx.currentTime + o);
  });
}

export function ringtone() {
  init();
  for (let r = 0; r < 2; r++) [0, .12].forEach(o => {
    const t = ctx.currentTime + r * .7 + o, a = ctx.createOscillator(), b = ctx.createOscillator(), g = ctx.createGain();
    a.frequency.value = 1300; b.frequency.value = 1700; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.06, t + .01); g.gain.linearRampToValueAtTime(0, t + .1);
    a.connect(g); b.connect(g); g.connect(ctx.destination); a.start(t); b.start(t); a.stop(t + .12); b.stop(t + .12);
  });
}

export function rain() {
  init();
  const s = ctx.createBufferSource(); s.buffer = noise(3); s.loop = true;
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1100;
  const g = ctx.createGain(); g.gain.value = .05;
  s.connect(f); f.connect(g); g.connect(ctx.destination); s.start();
}

const tone = (f, at, len, vol = .08, type = 'sine') => {
  init();
  const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + len);
  o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + len);
};
export const ping = () => { tone(880, 0, .25); tone(1320, .12, .4); };
export const doorbell = () => { tone(659, 0, 1.2, .12, 'triangle'); tone(523, .55, 1.6, .12, 'triangle'); };
export const step = () => tone(90 + Math.random() * 30, 0, .08, .05, 'triangle');
export const pin = () => tone(1900, 0, .08, .05, 'square');

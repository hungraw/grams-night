// The night's sound: rain and music beds, recorded effects, and voices heard through the phone or the laptop
let ctx, master, music, amb, fx, musicEl, rainSrc;
const buf = {}, NAMES = ['rain', 'thunder', 'birds', 'chime', 'creak', 'meow', 'ring', 'pickup', 'hangup', 'doorbell', 'door', 'step', 'page', 'bag', 'typing', 'static', 'magnet', 'note', 'road', 'callcentre', 'ping', 'dial'];
const curve = k => Float32Array.from({ length: 1024 }, (_, i) => { const x = i / 512 - 1; return Math.tanh(k * x) / Math.tanh(k); });
const steps = n => Float32Array.from({ length: 1024 }, (_, i) => Math.round((i / 512 - 1) * n) / n);
const gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; };
const ramp = (g, v, s = .6) => { const t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(v, t + s); };

function init() {
  if (ctx) return;
  ctx = new AudioContext();
  master = gain(1, ctx.destination); music = gain(.3, master); amb = gain(.5, master); fx = gain(.8, master);
  NAMES.forEach(n => fetch(`sfx/${n}.mp3`).then(r => r.arrayBuffer()).then(a => ctx.decodeAudioData(a)).then(b => buf[n] = b).catch(() => {}));
}
export function play(name, { vol = 1, rate = 1, to } = {}) {
  if (!ctx || !buf[name]) return;
  const s = ctx.createBufferSource(); s.buffer = buf[name]; s.playbackRate.value = rate;
  s.connect(gain(vol, to || fx)); s.start(); return s;
}
export function loop(name, vol, to = amb) {
  if (!ctx || !buf[name]) return { stop() {} };
  const s = ctx.createBufferSource(), g = gain(0, to); s.buffer = buf[name]; s.loop = true; s.connect(g); s.start(); ramp(g, vol, 1.5);
  return { gain: g, stop() { ramp(g, 0, .5); setTimeout(() => s.stop(), 600); } };
}

// starts once the player has clicked: rain, music, and the odd roll of thunder
let started = false;
export function night() {
  init(); ctx.resume();
  if (started) return; started = true;  // once per visit: Play again must not stack a second rain and music
  const go = () => {
    if (!buf.rain) return setTimeout(go, 300);
    rainSrc = loop('rain', .55);
    musicEl = new Audio('sfx/music.mp3'); musicEl.loop = true; musicEl.volume = 1;
    ctx.createMediaElementSource(musicEl).connect(music); musicEl.play().catch(() => {});
    (function storm() { setTimeout(() => { if (calm) return storm(); flash?.(); setTimeout(() => play('thunder', { vol: .5 + Math.random() * .3, rate: .85 + Math.random() * .2 }), 700); storm(); }, 35000 + Math.random() * 40000); })();
  };
  go();
}
// voices pull the beds down so every word is clear
function duck(on) { if (!ctx) return; ramp(music, hushed ? 0 : on ? .08 : .3, on ? .4 : 1.4); ramp(amb, hushed ? .04 : on ? .22 : .5, on ? .4 : 1.4); }
// the opening is indoors and quiet: rain and music fall away and a clock ticks
let hushed = false, tickIv, flash;
export function hush(on) {
  init(); hushed = on; duck(false); clearInterval(tickIv);
  if (on) { let k = 0; tickIv = setInterval(() => tone(k++ % 2 ? 1500 : 1900, 0, .03, .018, 'square'), 1000); }
}
export const onFlash = fn => { flash = fn; };
export const stopTick = () => clearInterval(tickIv);
// on the porch the rain is closer and the music further away
export function porchAir(on) { if (!ctx || calm) return; if (rainSrc?.gain) ramp(rainSrc.gain, on ? .9 : .55, 1.5); ramp(music, on ? .14 : .3, 1.5); }
// dawn: the rain fades out and birds start; Play again brings the night back
let birds, calm = false;
export function sunrise(on) {
  if (!ctx) return; calm = on;
  if (rainSrc?.gain) ramp(rainSrc.gain, on ? 0 : .55, on ? 6 : 1.5);
  if (on && !birds) birds = loop('birds', .5); else if (!on && birds) { birds.stop(); birds = null; }
}
export function mute(off) { if (ctx) ramp(master, off ? 0 : 1, .25); }

// how: 'line' = an old phone, 'laptop' = small speakers, 'room' = in person. bed = what the caller's mic picks up behind them
export function voice(url, how = 'line', bed) {
  init();
  const el = new Audio(url), src = ctx.createMediaElementSource(el);
  const sum = ctx.createGain(), out = gain(1, master);
  const dry = ctx.createGain(), ring = ctx.createGain(), wet = ctx.createGain(); wet.gain.value = 0; ring.gain.value = 0;
  src.connect(sum);
  let bedSrc;
  if (bed && buf[bed]) { bedSrc = ctx.createBufferSource(); bedSrc.buffer = buf[bed]; bedSrc.loop = true; bedSrc.connect(gain(bed === 'road' ? .35 : .28, sum)); bedSrc.start(); }
  let chain = sum;
  if (how !== 'room') {
    const hp = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter(), drive = ctx.createWaveShaper();
    hp.type = 'highpass'; lp.type = 'lowpass';
    hp.frequency.value = how === 'line' ? 320 : 180; lp.frequency.value = how === 'line' ? 3400 : 7000;
    drive.curve = curve(how === 'line' ? 2.6 : 1.3);
    sum.connect(hp); hp.connect(lp); lp.connect(drive); chain = drive;
  }
  chain.connect(dry); dry.connect(out);
  // the unmasking: ring-modulated and bit-crushed
  const osc = ctx.createOscillator(); osc.frequency.value = 52; osc.connect(ring.gain); osc.start();
  const crush = ctx.createWaveShaper(); crush.curve = steps(5);
  chain.connect(ring); ring.connect(crush); crush.connect(wet); wet.connect(out);
  el._dry = dry; el._wet = wet;
  duck(true);
  let over = false;
  const done = () => { if (over) return; over = true; duck(false); bedSrc?.stop(); osc.stop(); setTimeout(() => out.disconnect(), 300); };
  el.onpause = done; el.addEventListener('ended', done);
  if (how === 'line') play('pickup', { vol: .5 });
  el.play().catch(() => {});
  return el;
}
export function robot(el) { if (!ctx || !el?._dry) return; const t = ctx.currentTime; el._dry.gain.linearRampToValueAtTime(0, t + 1.2); el._wet.gain.linearRampToValueAtTime(1.3, t + .3); }

const tone = (f, at, len, vol = .08, type = 'sine') => {
  if (!ctx) return;
  const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + len);
  o.connect(g); g.connect(fx); o.start(t); o.stop(t + len);
};
export const ringtone = () => play('ring', { vol: .55 });
export const ping = () => play('ping', { vol: .8 });
export const alarm = () => [0, .22, .44, .66].forEach((at, i) => tone(i % 2 ? 660 : 880, at, .2, .06, 'square'));
export const doorbell = () => play('doorbell', { vol: .8 });
export const step = () => play('step', { vol: .35 + Math.random() * .15, rate: .9 + Math.random() * .2 });
export const pin = () => play('magnet', { vol: .9 });
// stingers: a music-box lift when a mask comes off, a low fall when a scam lands
export const win = () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * .09, 1.4, .05, 'triangle'));
export const coin = () => [1318.5, 1760].forEach((f, i) => tone(f, i * .08, .6, .05, 'sine'));
export const drop = () => [330, 247].forEach((f, i) => tone(f, i * .1, .6, .06, 'triangle'));
export const lose = () => [220, 207.6, 196].forEach((f, i) => tone(f, i * .28, 1.2, .07, 'triangle'));
// a cat's purr: low rumble pulsing about 25 times a second
export function purr() {
  if (!ctx) return;
  const t = ctx.currentTime, len = 1.6, n = ctx.createBufferSource(), b = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(Math.sin(Math.PI * i / ctx.sampleRate * 25), 8);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260;
  const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.5, t + .25); g.gain.linearRampToValueAtTime(0, t + len);
  n.buffer = b; n.connect(lp); lp.connect(g); g.connect(fx); n.start(t);
}
export const mrrp = () => [520, 680].forEach((f, i) => tone(f, i * .07, .18, .05, 'triangle'));

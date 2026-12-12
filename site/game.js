import { voice, robot, ringtone, ping, alarm, coin, drop, doorbell, night, step, pin, play, win, lose, mute, purr, mrrp, hush, onFlash, sunrise, porchAir, stopTick } from './sound.js';
import { portrait, warm } from './burn.js';
warm(300, 376);

const SRC = {
  voice: ['FTC: scammers clone family voices with AI', 'https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes'],
  fbi: ['FBI: agree a secret family word', 'https://www.ic3.gov/PSA/2024/PSA241203'],
  spoof: ['FCC: caller ID can be faked', 'https://www.fcc.gov/consumers/guides/spoofing-and-caller-id'],
  code: ['FTC: never share a verification code', 'https://consumer.ftc.gov/consumer-alerts/2024/03/whats-verification-code-why-would-someone-ask-me-it'],
  gift: ['FTC: only scammers ask for gift cards', 'https://consumer.ftc.gov/consumer-alerts/2024/10/only-scammers-tell-you-buy-gift-card-pay-them'],
  parcel: ['USPIS: fake package delivery texts', 'https://www.uspis.gov/news/scam-article/smishing-package-tracking-text-scams'],
  tech: ['FTC: tech support scams', 'https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams'],
};

// check: the main way to prove it (hints point here). also: other ways that work. call:<name> = their real number, card = the bank's number,
// web:usps / web:bank = look it up on the laptop, porch = go and look, sender = read the email address, power = switch the laptop off, chat = the family chat. stall: [reply when you say you'll call back, true if that gives the scam away]
// voiced/heard: the clip and words of whoever answers the real number. fell: what went wrong, for the end screen
const CALLS = [
  { key: 'danny-fake', scene: 'danny', push: ["Grandma??", "Please pick up, they're taking the car", "Grandma I'm scared. PLEASE"], bed: 'road', voiced: 'found-danny', by: 'Danny', lost: 900, art: 'danny', who: 'Danny', via: 'phone', id: 'Grandson · new number', fake: true, family: true, src: ['voice', 'fbi'],
    line: 'Grandma, it\'s me, Danny. I\'m okay, but I crashed the car. They\'re towing it and I need $900 right now. Please don\'t tell Mom. Can you send it to the driver\'s Zelle?',
    ask: ['Send the $900', 'Danny was home all night. A scammer faked his voice with AI, using a video he posted.'],
    trap: ['Ask what his dog is called', 'Biscuit! Grandma, please, they\'re waiting.'],
    stall: ['No! Grandma, it has to be now. Please!', true],
    check: 'call:danny', also: ['chat'], heard: 'Grandma? Hey! I\'m at home watching the game. I didn\'t crash anything. Are you okay?',
    chat: 'Danny, 10 minutes ago: "Watching the game at home. Go Bears!"',
    chats: [['Danny, did you just call me about a car crash?', 'Danny', 'What?? No, I\'m on the couch watching the game. Are you okay, Grandma?', true],
      ['Is everyone okay tonight?', 'Mom', 'All good here! Why, everything okay?', false, 'Good to hear. But it doesn\'t say whether Danny called you.'],
      ['Does anyone have a new phone number?', 'Emma', 'Not me lol', false, 'That doesn\'t answer it. Ask Danny about the call itself.']],
    word: '"Our what? Grandma, there\'s no time for games!" The line goes dead.',
    again: 'Grandma? Please, they\'re about to tow it!',
    why: 'A voice you know is not proof. Call them on the number you already have.',
    fell: 'You sent $900 to a fake Danny.' },
  { key: 'emma', scene: 'emma', voiced: 'found-emma', by: 'Emma', pay: 40, lost: 0, art: 'emma', who: 'Emma', via: 'laptop', id: 'Granddaughter · voice message', fake: false, family: true,
    line: 'Hi Grandma! I\'m $40 short for my concert ticket. Could you Venmo me? I\'ll pay you back Sunday, promise.',
    ask: ['Send the $40', 'It really was Emma. You were lucky this time.'],
    stall: ['Sure, Gran, no rush! Whenever you can.', false],
    check: 'call:emma', also: ['chat'], heard: 'Gran, it\'s me! Yes, that was me. Thank you, you\'re the best!',
    chat: 'Emma, this morning: "Concert on Friday!! Still $40 short lol"',
    chats: [['Emma, did you just ask me for $40?', 'Emma', 'Yes, that was me! For the concert ticket. Thank you Gran!!', true],
      ['How was your day, sweetie?', 'Emma', 'Good! Busy busy', false, 'She\'s fine. But did she send that message?'],
      ['Which concert is it?', 'Emma', 'The Lumen Kids, on Friday!!', false, 'Anyone could answer that. Ask about the message itself.']],
    word: '"Tugboat! Love you, Gran." It\'s really her. You send the $40.',
    again: 'Grandma? Did you get my message?',
    why: 'Checking takes ten seconds. Real family won\'t mind.',
    fell: 'You sent Emma $40 without checking. It was really her, but you couldn\'t know that.' },
  { key: 'parcel', silent: true, lost: 640, art: 'courier', who: 'USPS', via: 'laptop', id: 'Text message', fake: true, src: ['parcel'],
    line: 'USPS: We could not deliver your parcel today. Pay the $1.99 redelivery fee within 12 hours: usps-redeliver.co/pay',
    ask: ['Pay the $1.99', 'The payment page was fake. They kept your card number, and ran up $640 by morning.'],
    trap: ['Reply "Is this real?"', 'USPS: Yes. Pay within 12 hours or your parcel goes back to the sender.'],
    check: 'porch', also: ['web:usps'], heard: 'Your parcel was sitting on the porch the whole time. It came this afternoon.',
    web: 'Tracking: Delivered, front porch, 2:15 pm.',
    again: 'USPS: FINAL NOTICE. Your parcel will be returned today. Pay $1.99: usps-redeliver.co/pay',
    why: 'A delivery text with a link to pay is a trap. Look outside, or track the parcel yourself.',
    fell: 'You paid a fake delivery fee. They kept your card number.' },
  { key: 'mark', scene: 'mark', email: true, push: ["June? Are you there?", "Please, June. I can't even pay the hotel.", "June, I'm begging you."], voiced: 'found-mark', by: 'Mark', lost: 400, art: 'mark', who: 'Mark Ruiz', via: 'laptop', id: 'Email · sent 4:12 pm', fake: true, src: ['gift'],
    from: 'mark.ruiz@gmall.com', real: 'mark.ruiz@gmail.com',
    line: 'June, I\'m so embarrassed. I\'m stuck in Lisbon and my wallet was stolen. Could you buy four Apple gift cards, $100 each, and send me photos of the backs? I\'ll pay you back the minute I\'m home.',
    ask: ['Buy the gift cards', 'Mark was home all along. The $400 was gone the moment you sent the card numbers.'],
    trap: ['Reply "Is this really you?"', 'Yes, it\'s me! Hurry, please.'],
    stall: ['Okay, no worries. Whenever you can.', false],
    check: 'sender', also: ['call:mark'], heard: 'June! No, I\'m home, not in Lisbon. Someone\'s emailing people from a fake address. Don\'t send anything!',
    seen: 'The email came from mark.ruiz@gmall.com. Mark\'s real address is mark.ruiz@gmail.com. One letter off.',
    again: 'June? Did you get the cards?',
    why: 'Check the sender letter by letter. Only scammers ask to be paid in gift cards.',
    fell: 'You bought $400 of gift cards for a fake Mark.' },
  { key: 'tech', alarm: true, lost: 1500, art: 'tech', who: '"Microsoft Support"', via: 'laptop', id: 'Pop-up on your laptop', fake: true, src: ['tech'],
    line: 'Warning! Your computer has been infected. Do not turn off your computer. Call Microsoft Support now at 1-888-555-0199.',
    ask: ['Call the number', 'The "technician" took control of your laptop, then your bank account.'],
    trap: ['Click "Scan now"', 'Scan complete. 1,200 viruses found. Call Microsoft Support now.'],
    check: 'power', heard: 'The laptop starts up again. No warning, no virus. It was only a web page pretending.',
    again: 'Warning! Do not turn off your computer. Call Microsoft Support now.',
    why: 'A real warning never gives you a number to call. Turn the computer off and on again.',
    fell: 'You called a fake Microsoft. They took over your laptop and your bank login.' },
  { key: 'bank', scene: 'bank', push: ["Harbor Bank: URGENT, call us back", "Your account locks in 10 minutes"], bed: 'callcentre', voiced: 'found-bank', by: 'Harbor Bank', lost: 4800, art: 'bank', who: 'Harbor Bank', via: 'phone', id: 'Caller ID: Harbor Bank', fake: true, src: ['spoof', 'code'],
    line: 'Good evening, this is Mike from the Harbor Bank fraud team. We just stopped a $1,249 charge in Phoenix. I\'m texting you a code now. Read it back so I know it\'s you.',
    ask: ['Read him the code', 'The code let him into your account. He moved out every dollar.'],
    trap: ['Ask him to confirm your address', 'Of course. 14 Alder Lane, Ma\'am. Now, the code?'],
    stall: ['Ma\'am, the code expires in two minutes. We must do this now.', true],
    check: 'card', also: ['web:bank'], heard: 'Harbor Bank, how can I help? No, we haven\'t called you tonight, and we\'d never ask you for a code. Your account is fine.',
    web: 'No charge in Phoenix. No fraud alert. Everything is normal.',
    again: 'Ma\'am, the code expires in two minutes.',
    why: 'Caller ID can be faked. Your bank will never ask you to read out a code.',
    fell: 'You read your code to a fake bank. They emptied your account.' },
  { key: 'bank-real', scene: 'bank', voiced: 'found-bankreal', by: 'Harbor Bank', lost: 0, art: 'bankrep', who: 'Harbor Bank', via: 'phone', id: 'Caller ID: Harbor Bank · automated', fake: false,
    line: 'Hello. This is an automated fraud alert from Harbor Bank about a charge on your card. We will never ask for a code or your PIN. Please call the number on the back of your card.',
    ask: ['Press 1: "That charge wasn\'t me"', 'It really was Harbor Bank. You were lucky this time.'],
    stall: ['This message will repeat. Please call the number on the back of your card.', false],
    check: 'card', also: ['web:bank'], heard: 'Harbor Bank. Yes, that alert was from us. We\'ve frozen the card, and a new one is in the post.',
    web: 'Fraud alert: a $1,249 charge in Phoenix, blocked. Your card is frozen and a new one is on its way.',
    again: 'This is Harbor Bank. Please call the number on the back of your card.',
    why: 'A real bank tells you to call the number on your card. So do that.',
    fell: 'You pressed 1 without checking. It was really your bank, but you couldn\'t know that.' },
];
const BOOK = {
  danny: ['Danny', '555-0142', 'Hey Grandma! All good?'],
  emma: ['Emma', '555-0187', 'Hi Gran! Can\'t talk, I\'m at Sophie\'s.'],
  mark: ['Mark Ruiz', '555-0119', 'June! Still on for bridge Thursday?', 'mark.ruiz@gmail.com'],
};
// where each check lives in the house, and how a hint says it
const WAY = { 'call:danny': 'book', 'call:mark': 'book', 'call:emma': 'book', card: 'bag', porch: 'door', sender: 'laptop', power: 'laptop' };
const HINT = { book: 'Your address book has everyone\'s real number.', bag: 'Your bank\'s real number is on the back of your card, in your handbag.',
  porch: 'A parcel you never got? Go and look on the porch.', sender: 'Open the email again and read who really sent it.', glasses: 'You can\'t read the small print. Where are your glasses?',
  power: 'The warning won\'t close. Turn the laptop off: hold its power button.' };

// house coordinates: the picture sits at (300, 60) in a 1300x720 world
const VW = () => document.documentElement.clientWidth, VH = () => document.documentElement.clientHeight;
const OX = 300, OY = 60, TOUCH = matchMedia('(pointer:coarse)').matches;
const SPOT = {
  door: [69, 329, 56, 240, 150, 'Front door'], phone: [190, 412, 55, 48, 165, 'Phone'], bag: [245, 402, 50, 56, 250, 'Handbag'],
  book: [208, 510, 58, 30, 200, 'Address book'], chair: [355, 430, 125, 130, 410, 'Armchair'], laptop: [538, 424, 70, 50, 508, 'Laptop'],
  fridge: [675, 335, 78, 205, 770, 'Fridge'], bedroom: [880, 318, 48, 262, 880, 'Bedroom'],
};
const SITE = 'https://grams-night.pages.dev';
const $ = s => document.querySelector(s);
const ui = $('#ui'), topbar = $('#topbar'), hud = $('#hud'), goalEl = $('#goal'), intro = $('#intro'), world = $('#world'), juneEl = $('.june'), juneImg = juneEl.querySelector('img'), juneFade = juneEl.querySelector('.fade');
const desk = $('.desk'), deskJune = $('.desk-june'), cat = $('.cat'), photo = $('#photo'), arrow = $('.arrow'), sitImg = $('.sit'), titleEl = $('#title'), startEl = $('#start');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
const wait = ms => new Promise(r => setTimeout(r, ms));
const money = v => '$' + v.toLocaleString('en-US');
let WORDS = {}; fetch('voice/words.json').then(r => r.json()).then(w => WORDS = w).catch(() => {});

// Grandma talking to herself
const SAY = {
  glasses: 'Oh, now where did I put my glasses?', rain: 'Listen to that rain.', late: 'Oh, who calls this late?', tea: 'Oh, a cup of tea would be nice.',
  busy: 'So many calls tonight.', time: 'Goodness, look at the time.', caught1: 'Not today, mister.', caught2: 'Nice try, whoever you are.',
  's-danny': 'I\'d have sworn that was Danny\'s voice.', 's-mark': 'Mark would never ask me for gift cards.', 's-courier': 'A dollar ninety-nine. That\'s how they get you.', 's-tech': 'I should have just turned the thing off.',
  found: 'Oh! They\'re on my nose. Silly me.', parcel: 'Well! There it is. It came this afternoon.', blur: 'I can\'t read this tiny print.',
  porch: 'Ah, fresh air.', catporch: 'Oh, you followed me out, did you?',
  's-bank': 'It said Harbor Bank. Anyone can fake that, can\'t they?', dawn: 'Well, morning already.', cat: 'Hello, Pickles. Keeping me company?', cat2: 'All right, all right, I\'ll leave you be.',
};

let scam, n, checks, caught, hasWord, lost, log, phase = 'intro', cur, ringing, timers = [], clip, nextT, sitting = false, callT;
const later = (fn, ms) => timers.push(setTimeout(fn, ms));
const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

// ---- Grandma
const june = { x: OX + 260, to: OX + 260, v: 0, token: 0, done: null, pose: 'w2', frame: 0, ft: 0 };
const FRAMES = ['w1', 'w2', 'w3', 'w4'];
function walkTo(x) {
  // keep her whole body inside the outer walls
  x = onPorch ? Math.max(75, Math.min(290, x)) : Math.max(OX + 100, Math.min(OX + 880, x));
  june.to = x; hintX = null; const t = ++june.token, prev = june.done;
  prev?.();
  return new Promise(r => { june.done = () => r(t === june.token); if (Math.abs(x - june.x) < 4) june.done(); });
}
function pose(p) {
  if (p === 'walk') p = 'w2';
  if (june.pose === p) return;
  june.pose = p;
  if (RM) { juneImg.src = `art/june-${p}.webp`; return; }
  juneFade.src = juneImg.src; juneFade.style.transition = 'none'; juneFade.style.opacity = 1;
  juneImg.src = `art/june-${p}.webp`;
  requestAnimationFrame(() => { juneFade.style.transition = 'opacity .14s'; juneFade.style.opacity = 0; });
}
async function sit() {
  stand();
  if (!(await walkTo(OX + SPOT.chair[4]))) return;
  sitting = true; juneEl.classList.add('away'); sitImg.hidden = false;
  // resting is how to skip the wait for the next call
  if (nextT) { clearHints(); clearTimeout(nextT); nextT = setTimeout(next, 3500); sweepClock(3300); goal(''); mutter(0, 'Ah, that\'s better.'); }
  else if (!cur?.answered) mutter(0, 'Ah, that\'s better.');
}
function stand() {
  if (!deskJune.hidden) { deskJune.hidden = true; desk.hidden = false; juneEl.classList.remove('away'); }
  if (!sitting) return; sitting = false; sitImg.hidden = true; juneEl.classList.remove('away');
}
// at the laptop she sits down at the desk to type
function sitDesk() { juneEl.classList.add('away'); desk.hidden = true; deskJune.hidden = false; }

// ---- camera and loop
let cam, focusX = null, hintX = null, last = 0, sub = null;
function target() {
  const wide = VW() >= 900, bars = !topbar.hidden;
  let topH = bars ? topbar.offsetHeight : phase === 'intro' ? titleEl.getBoundingClientRect().bottom + 6 : 44;
  let botH = !ui.hidden && !ui.classList.contains('end') ? ui.offsetHeight : phase === 'intro' ? VH() - startEl.getBoundingClientRect().top + 6 : wide ? 110 : 120;
  if (phase === 'end') { topH = 10; botH = (ui.querySelector('.col')?.offsetHeight ?? VH() * .5) + (wide ? 70 : 40); }
  const areaW = VW(), areaH = Math.max(150, VH() - topH - botH);
  // phones follow Grandma room by room instead of shrinking the whole house to fit
  let s = wide ? Math.min(areaW / 1060, areaH / 600) : Math.max(.36, Math.min(.9, areaH / 590));
  if (phase === 'end') s *= wide ? 1.15 : 1.2;
  const L = onPorch ? -60 : OX - 10, W = onPorch ? 1360 : 1000, span = W * s, fx = focusX ?? hintX ?? june.x;
  const x = areaW >= span ? (areaW - span) / 2 - L * s : Math.max(areaW - (L + W) * s, Math.min(-L * s, areaW / 2 - fx * s));
  const y = topH + areaH * (wide ? .5 : .44) - 360 * s;
  return { x, y, s };
}
const sky = $('#sky'), dawnEl = $('#dawn'), sayEl = $('#say'), clockEl = $('.clock');
let sayT, idleT, mutClip, saidIdle = new Set();
// a line with no recording passes its words as text
function mutter(k, text) {
  if (phase === 'end' || !ui.hidden) return;
  clearTimeout(sayT); sayEl.textContent = text ?? SAY[k]; sayEl.hidden = false; sayEl.classList.remove('out');
  mutClip?.pause(); mutClip = text ? null : voice(`voice/g-${k}.mp3`, 'room');
  sayT = setTimeout(() => { sayEl.classList.add('out'); sayT = setTimeout(() => { sayEl.hidden = true; }, 400); }, 3400);
}
function idle() {
  clearTimeout(idleT);
  idleT = setTimeout(() => {
    const pool = ['rain', 'glasses', 'tea', ...(n >= 1 ? ['late'] : []), ...(n >= 3 ? ['busy'] : []), ...(n >= 5 ? ['time'] : [])].filter(k => !saidIdle.has(k));
    if (phase === 'free' && ui.hidden && !ringing && sayEl.hidden && pool.length) { const k = pool[Math.random() * pool.length | 0]; saidIdle.add(k); mutter(k); }
    if (phase !== 'end') idle();
  }, 13000 + Math.random() * 9000);
}
// the night passes: the clock moves on with every call and the street outside gets darker
let dawnOn = false, rainK = 1;
function sweepClock(ms) {
  clockEl.querySelectorAll('i').forEach(i => {
    const now = getComputedStyle(i).rotate; i.style.transition = 'none'; i.style.rotate = now; void i.offsetWidth;
    i.style.transition = `rotate ${ms}ms linear`; i.style.rotate = '';
  });
}
function tick() {
  const min = dawnOn ? 30 * 60 + 40 : 20 * 60 + 10 + n * 25 + (phase === 'epilogue' ? 15 : 0);
  clockEl.style.setProperty('--m', min * 6 + 'deg'); clockEl.style.setProperty('--h', min * .5 + 'deg');
  sky.style.filter = `brightness(${.45 - Math.min(n, 7) * .025}) saturate(${.8 - Math.min(n, 7) * .05}) blur(2.5px)`;
}
function loop(now) {
  const dt = Math.min(50, now - (last || now)); last = now;
  const dx = june.to - june.x;
  if (Math.abs(dx) > .5) {
    june.v = Math.min(.24, june.v + dt * .0016);
    const v = june.v * Math.min(1, Math.abs(dx) / 30 + .25);
    june.x += Math.sign(dx) * Math.min(Math.abs(dx), v * dt * (RM ? 3 : 1));
    if (!juneEl.classList.contains('walking')) { juneEl.classList.add('walking'); june.ft = 999; }
    juneEl.classList.toggle('left', dx < 0);
    june.ft += dt;
    if (june.ft > 150) { june.ft = 0; june.frame = (june.frame + 1) % 4; juneImg.src = `art/june-${FRAMES[june.frame]}.webp`; june.pose = FRAMES[june.frame]; if (june.frame % 2 === 0) step(); }
  } else if (juneEl.classList.contains('walking')) {
    june.x = june.to; june.v = 0; juneEl.classList.remove('walking'); juneImg.src = 'art/june-w2.webp'; june.pose = 'w2'; june.done?.();
  }
  juneEl.style.left = june.x + 'px';
  const near = !onPorch && phase === 'free' && !sitting && Math.abs(june.x - OX - SPOT.door[4]) < 60;
  if (near !== world.classList.contains('peek')) { world.classList.toggle('peek', near); doorEl.classList.toggle('ajar', near); }
  const t = target(), k = RM ? 1 : 1 - Math.pow(.92, dt / 16.7);
  // only touch the transforms while the camera is still moving
  let moved = !cam.set;
  for (const q of ['x', 'y', 's']) { const d = t[q] - cam[q]; if (Math.abs(d) > (q === 's' ? 1e-4 : .05)) { cam[q] += d * k; moved = true; } }
  if (moved) {
    cam.set = true;
    world.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.s})`;
    sky.style.transform = `translate(${cam.x * .04}px,0)`; dawnEl.style.transform = sky.style.transform;
  }
  if (!sayEl.hidden) {
    const w = sayEl.offsetWidth, h = sayEl.offsetHeight, W = VW();
    sayEl.style.left = Math.max(w / 2 + 8, Math.min(W - w / 2 - 8, cam.x + june.x * cam.s)) + 'px';
    sayEl.style.top = Math.max(h + 52, cam.y + (sitting ? 455 : 420) * cam.s) + 'px';
  }
  edgeHint();
  drawRain(dt);
  karaoke(now);
  requestAnimationFrame(loop);
}

// rain behind the house: a far layer and a near layer, plus splashes where it hits the ground
const rc = $('#rain'), rg = rc.getContext('2d');
const drops = [...Array.from({ length: 220 }, () => [Math.random(), Math.random(), .5, .12, .7]), ...Array.from({ length: 110 }, () => [Math.random(), Math.random(), 1, .3, 1.3])];
const splashes = [];
function drawRain(dt) {
  const dpr = Math.min(2, devicePixelRatio || 1), W = VW(), H = VH();
  const cw = Math.round(W * dpr), ch = Math.round(H * dpr);
  if (rc.width !== cw || rc.height !== ch) { rc.width = cw; rc.height = ch; }
  rg.setTransform(dpr, 0, 0, dpr, 0, 0); rg.clearRect(0, 0, W, H);
  if (RM) return;
  const ground = cam.y + 655 * cam.s;
  for (const [layer, alpha] of [[.5, .12], [1, .3]]) {
    rg.beginPath(); rg.strokeStyle = `rgba(205,222,255,${alpha})`; rg.lineWidth = layer < 1 ? .7 : 1.3;
    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      if (d[2] !== layer || i % 10 >= rainK * 10) continue;
      d[1] += dt * .0009 * d[4];
      const x = d[0] * W, y = d[1] * H, len = (layer < 1 ? 9 : 18);
      if (layer === 1 && y > ground && y < ground + 60 && Math.random() < .25) { splashes.push([x, y, 0]); d[1] = -.05; d[0] = Math.random(); }
      if (d[1] > 1.05) { d[1] = -.05; d[0] = Math.random(); }
      rg.moveTo(x, y); rg.lineTo(x - len * .18, y + len);
    }
    rg.stroke();
  }
  rg.strokeStyle = 'rgba(205,222,255,.35)'; rg.lineWidth = 1;
  for (let i = splashes.length - 1; i >= 0; i--) {
    const sp = splashes[i]; sp[2] += dt;
    const t = sp[2] / 260; if (t >= 1) { splashes.splice(i, 1); continue; }
    rg.globalAlpha = 1 - t; rg.beginPath(); rg.ellipse(sp[0], sp[1], 2 + t * 7, 1 + t * 2, 0, Math.PI, 0); rg.stroke();
  }
  rg.globalAlpha = 1;
}

// ---- subtitles that follow the voice, word by word, from the clip's own word timings
const norm = w => w.toLowerCase().replace(/[^a-z0-9]/g, '');
// who said each line, in one style for everyone
const spk = (who, cls = '') => `<b class="spk ${cls}">${esc(who)}</b> `;
const subHTML = (text, who, cls) => `<p class="sub">${who ? spk(who, cls) : ''}${text.split(' ').map(w => `<span class="w">${esc(w)}</span>`).join(' ')}</p>`;
function follow(el, key, audio) {
  const spans = [...el.querySelectorAll('.w')], said = WORDS[key] || [], t = spans.map(() => null);
  let j = 0;
  spans.forEach((s, i) => {
    const w = norm(s.textContent);
    for (let k = j; k < Math.min(j + 4, said.length); k++) if (norm(said[k][0]) === w) { t[i] = said[k][1]; j = k + 1; break; }
  });
  // words the transcript spelled differently ("$900" said as "nine hundred dollars") take the gap between their neighbours
  for (let i = 0; i < t.length; i++) if (t[i] == null) {
    let a = i - 1; while (a >= 0 && t[a] == null) a--;
    let b = i + 1; while (b < t.length && t[b] == null) b++;
    const ta = a >= 0 ? t[a] : 0, tb = b < t.length ? t[b] : ta + .35 * (b - a);
    for (let q = a + 1; q < b; q++) t[q] = ta + (tb - ta) * (q - a) / (b - a);
  }
  sub = { spans, t, audio, at: performance.now() };
}
function karaoke(now) {
  if (!sub) return;
  const { spans, t, audio } = sub;
  if (!spans[0]?.isConnected) { sub = null; return; }
  // no sound (blocked or failed): show the whole line
  const all = audio.ended || audio.error || (audio.currentTime === 0 && now - sub.at > 2500);
  spans.forEach((s, i) => s.classList.toggle('on', all || audio.currentTime >= t[i] - .08));
}

// ---- what Grandma is up to, and hints that get stronger the longer the player is stuck
let goalNow = ['', ''], hintT = [];
function goal(text, small = '') {
  goalNow = [text, small];
  if (TOUCH) [text, small] = [text, small].map(t => t.replace(/\bClick\b/g, 'Tap').replace(/\bclick\b/g, 'tap'));
  goalEl.innerHTML = text ? `${esc(text)}${small ? `<small>${esc(small)}</small>` : ''}` : '';
  goalEl.classList.toggle('on', !!text);
}
function clearHints() { hintX = null; hintT.forEach(clearTimeout); hintT = []; Object.values(spots).forEach(s => s.classList.remove('hint')); arrow.hidden = true; }
let arrowK = null;
function point(k) {
  const [x, y, w] = SPOT[k]; arrowK = k;
  Object.assign(arrow.style, { left: OX + x + w / 2 + 'px', top: OY + y - (k === 'book' ? 56 : 98) + 'px' }); arrow.hidden = false; hintX = OX + x + w / 2;
}
function guide(mode) {
  clearHints();
  if (mode === 'ring') {
    goal(cur.via === 'phone' ? 'The phone is ringing.' : cur.alarm ? 'Your laptop is beeping!' : 'A message on the laptop.', n < 2 ? `Click the ${cur.via} to answer` : '');
    if (n < 2) point(cur.via); else hintT.push(setTimeout(() => point(cur.via), 7000));
  } else if (mode === 'check') {
    const way = WAY[cur.check];
    goal(cur.check === 'power' ? 'The warning won\'t go away.' : `Is it really ${cur.who}?`, 'Find a way to check. Try things around the house.');
    const slow = n < 2 ? 1 : 2;
    if (cur.check === 'sender' && !glasses) return glassesHints();
    if (way === 'book') hintT.push(setTimeout(() => { spots.book.classList.add('hint'); point('book'); tip(`${cur.who}'s real number is in here`, OX + 237, OY + 552, 6000, true); }, n < 2 ? 900 : 6000));
    hintT.push(setTimeout(() => ['book', 'bag', 'laptop', 'fridge'].forEach(k => spots[k].classList.add('hint')), 7000 * slow));
    const say = HINT[{ porch: 'porch', sender: 'sender', power: 'power' }[cur.check] || way];
    hintT.push(setTimeout(() => { clearHints(); spots[way].classList.add('hint'); point(way); goal(`Is it really ${cur.who}?`, say); }, (cur.check === 'power' ? 5000 : 17000) * slow));
  } else if (mode === 'wait') {
    goal(''); hintT.push(setTimeout(() => { spots.chair.classList.add('hint'); tip('Put your feet up?', OX + 418, OY + 572, 5000, true); }, 2500));
  } else if (mode === 'door') {
    goal(''); point('door'); mutter(0, 'The doorbell? At this hour?');
  }
}

// the email's small print needs her glasses: they're on her nose
let glasses = false;
function glassesHints() {
  goal('Who really sent that email?', HINT.glasses);
  hintT.push(setTimeout(() => tip('Where do glasses always turn up?', june.x, 420, 6000), 9000));
  hintT.push(setTimeout(() => { goal('Who really sent that email?', 'Tap Gram herself.'); tip('Tap Gram', june.x, 420, 8000); }, 20000));
}
function findGlasses() {
  glasses = true; clearHints(); pose('relief'); mutter('found');
  setTimeout(() => { if (cur?.check !== 'sender' || phase !== 'free') return; pose('walk'); spots.laptop.classList.add('hint'); point('laptop'); goal('Who really sent that email?', HINT.sender); }, 1800);
}

// ---- hotspots
const spots = {};
for (const [k, [x, y, w, h, , label]] of Object.entries(SPOT)) {
  const b = document.createElement('button'); b.className = 'spot'; b.dataset.k = k; b.setAttribute('aria-label', label);
  Object.assign(b.style, { left: OX + x + 'px', top: OY + y + 'px', width: w + 'px', height: h + 'px' });
  // the highlight follows the object's own outline: a cut-out of it laid exactly over the house
  if (k !== 'door' && k !== 'laptop') { const o = document.createElement('img'); o.className = 'hot'; o.dataset.hot = k; o.src = `art/hot/${k}.webp`; o.alt = ''; Object.assign(o.style, { left: OX + x - 8 + 'px', top: OY + y - 8 + 'px', width: w + 16 + 'px' }); $('.house').after(o); }
  b.innerHTML = `<i class="hit"></i><span class="tag">${label}</span>`;
  b.onclick = e => { e.stopPropagation(); b.blur(); use(k); };
  $('.spots').append(b); spots[k] = b;
}
world.addEventListener('click', e => {
  if ((phase !== 'free' && phase !== 'epilogue') || porchBusy) return;
  const r = world.getBoundingClientRect(), x = (e.clientX - r.left) / cam.s, y = (e.clientY - r.top) / cam.s;
  if (!glasses && cur?.check === 'sender' && cur.answered && !onPorch && Math.abs(x - june.x) < 50 && y > 425 && y < 640) { closeCard(); return findGlasses(); }
  closeCard(); stand(); ownWalks++; nudgeLater();
  if (onPorch && x > 262) return goInside().then(() => walkTo(x)).then(() => pose('walk'));
  // next to the front door, a click on the porch side of the house steps outside
  if (!onPorch && world.classList.contains('peek') && x < OX + 40) return goPorch().then(() => onPorch && walkTo(x)).then(() => pose('walk'));
  walkTo(x).then(() => pose('walk'));
});
// rings in pairs, then gives up and shows as missed: it can still be answered
function alertSpot(k, label) {
  stopRinging();
  const s = spots[k]; s.classList.add('alert');
  if (!RM) cat.animate([{ translate: '0 0' }, { translate: '0 -7px' }, { translate: '0 0' }], { duration: 420, easing: 'ease-out' }); s.classList.remove('missed'); s.querySelector('.tag').textContent = label;
  const sound = k === 'laptop' ? (cur?.alarm ? alarm : ping) : k === 'door' ? doorbell : ringtone;
  let rings = 0, round = 1;
  const per = k === 'phone' ? 7 : 4;
  const ring = () => {
    if (++rings <= per) return sound();
    if (round === 1 && rings === per + 3) { round = 2; rings = 1; s.classList.remove('missed'); s.querySelector('.tag').textContent = label; if (cur && !cur.answered && k !== 'door') guide('ring'); return sound(); }
    if (round === 2) clearInterval(ringing.iv);
    if (rings > per + 1) return;
    s.classList.add('missed'); s.querySelector('.tag').textContent = k === 'phone' ? 'Missed call' : k === 'door' ? 'Someone\'s waiting' : 'Unread message';
    if (k === 'door') goal('Someone is still waiting at the door.', 'Click the front door');
    else if (!cur?.answered) goal(k === 'phone' ? 'The phone stopped ringing.' : 'A message is waiting on the laptop.', `Click the ${k} to ${k === 'phone' ? 'pick it up' : 'read it'}`);
    else goal(`${cur.who} is trying again.`, `Click the ${k} to answer`);
  };
  ringing = { k, iv: setInterval(ring, k === 'phone' ? 4200 : 6000) }; ring();
}
function stopRinging() {
  if (!ringing) return;
  clearInterval(ringing.iv); const s = spots[ringing.k]; s.classList.remove('alert', 'missed'); s.querySelector('.tag').textContent = SPOT[ringing.k][5]; ringing = null;
}

// a text from the caller, popping up over the phone or laptop
function bubble(k, text, i) {
  if (!cur || phase === 'end') return;
  const [x, y, w] = SPOT[k], b = document.createElement('div');
  b.className = 'bubble' + (i > 1 ? ' loud' : ''); b.textContent = text;
  Object.assign(b.style, { left: OX + x + w / 2 + 'px', top: OY + y - 64 - i * 8 + 'px', rotate: [-3, 2, -1.5][i % 3] + 'deg' });
  world.append(b); ping(); setTimeout(() => b.classList.add('out'), 4200); setTimeout(() => b.remove(), 4700);
}

// every scam follows a script: tap a caught scammer on the fridge to read theirs
const SCRIPT = {
  danny: ['Copy a grandchild\'s voice from one video.', 'Panic: a crash, a tow truck, right now.', 'Secrecy: "Don\'t tell Mom."', 'Fast money by Zelle, before you think.'],
  courier: ['Send a text that looks official.', 'Ask for a fee too small to worry about.', 'Link to a fake payment page.', 'Keep the card number and spend it.'],
  mark: ['Copy a friend\'s name on a lookalike address.', 'A sad story, far from home.', 'Ask for gift cards.', 'Ask for the numbers on the back.'],
  tech: ['Make a web page scream "virus".', 'Say: don\'t turn it off.', 'Give a number to call.', 'Take over the computer, then the bank.'],
  bank: ['Fake the bank\'s number on caller ID.', 'Scare you with a strange charge.', 'Ask for the code "to stop it".', 'Empty the account.'],
};
$('.fridge').addEventListener('click', e => {
  const m = e.target.closest('.mask'); e.stopPropagation(); if (!m || (phase !== 'free' && phase !== 'epilogue')) return;
  const c = CALLS.find(c => c.art === m.dataset.art && c.fake);
  closeCard(); stand(); play('note', { vol: .8 });
  bars(`<p class="id">Caught tonight<b>Fake ${esc(c.who)}</b></p><p class="t"></p>`, `<div class="inner"><div class="body">
    <div class="script"><b>Their script</b><ol>${SCRIPT[c.art].map(l => `<li>${esc(l)}</li>`).join('')}</ol></div>
    <p class="why">Spot one of these steps and hang up.</p><div class="opts">${CLOSE}</div></div></div>`, 'panel');
  ui.querySelector('[data-x]').onclick = () => hideCard();
});

// a guide note pinned by the fridge
function tip(text, x = 1014, y = 352, ms = 7500, below = false) {
  const t = document.createElement('div'); t.className = below ? 'tip below' : 'tip'; t.textContent = text; Object.assign(t.style, { left: x + 'px', top: y + 'px' }); world.append(t); hintX = x;
  setTimeout(() => { t.classList.add('out'); if (hintX === x) hintX = null; }, ms); setTimeout(() => t.remove(), ms + 500);
}
// lightning: the sky lights up a moment before the thunder
const flashEl = $('#flash');
onFlash(() => { if (!RM && !dawnOn) flashEl.animate([{ opacity: 0 }, { opacity: .55, offset: .08 }, { opacity: .1, offset: .2 }, { opacity: .4, offset: .3 }, { opacity: 0 }], { duration: 900, easing: 'ease-out' }); });

// ---- the porch: step out of the front door for a breather. Pickles follows and takes the rocking chair
let onPorch = false, porchBusy = false, catT, chimeT, saidPorch = false;
const doorEl = $('.door'), rocker = $('.rocker'), pcat = $('.pcat'), chime = $('.chime');
async function goPorch() {
  if (onPorch || porchBusy || (phase !== 'free' && phase !== 'epilogue')) return;
  porchBusy = true; stand();
  if (!(await walkTo(OX + SPOT.door[4]))) { porchBusy = false; return; }
  play('door', { vol: .6 }); $('.door').classList.add('open'); await wait(450);
  juneEl.style.opacity = 0; await wait(350); $('.door').classList.remove('open');
  onPorch = true; world.classList.add('out'); june.x = june.to = 285; juneEl.style.opacity = 1; porchAir(true); porchBusy = false;
  await walkTo(225); pose('walk');
  if (cur?.check === 'porch' && cur.answered && phase === 'free') return foundParcel();
  if (!saidPorch) { saidPorch = true; mutter('porch'); }
  catT = setTimeout(catOut, 5000);
  (function breeze() { chimeT = setTimeout(() => { if (onPorch) { ringChime(.35); breeze(); } }, 9000 + Math.random() * 8000); })();
}
async function goInside() {
  if (!onPorch || porchBusy) return;
  porchBusy = true; clearTimeout(catT); clearTimeout(chimeT);
  await walkTo(285); juneEl.style.opacity = 0; play('door', { vol: .6 }); $('.door').classList.add('open'); await wait(400);
  onPorch = false; world.classList.remove('out'); june.x = june.to = OX + SPOT.door[4]; juneEl.style.opacity = 1; porchAir(false); catIn();
  await wait(300); $('.door').classList.remove('open'); porchBusy = false;
}
async function foundParcel() {
  phase = 'busy'; clearHints(); await walkTo(185); juneEl.classList.remove('left'); pose('relief'); $('.parcel').classList.add('hint'); mutter('parcel'); await wait(2200);
  phase = 'free'; resolve(true, 'Went and looked yourself', cur.heard);
}
function catOut() {
  if (!onPorch) return;
  cat.style.visibility = catHit.style.visibility = 'hidden'; pcat.hidden = false; rocker.classList.add('rock'); mrrp();
  if (!RM) pcat.animate([{ translate: '60px -20px', opacity: 0 }, { translate: '20px -50px', opacity: 1, offset: .5 }, { translate: '0 0' }], { duration: 600, easing: 'ease-out' });
  setTimeout(() => mutter('catporch'), 700);
}
function catIn() { pcat.hidden = true; rocker.classList.remove('rock'); cat.style.visibility = catHit.style.visibility = ''; }
function ringChime(vol = .8) { play('chime', { vol }); chime.classList.remove('ring'); void chime.offsetWidth; chime.classList.add('ring'); }
chime.onanimationend = () => chime.classList.remove('ring');
const porchSpot = (label, x, y, w, h, fn) => {
  const b = document.createElement('button'); b.className = 'spot pspot'; b.dataset.k = { 'Wind chime': 'chime', Parcel: 'parcel' }[label] || 'rocker'; b.setAttribute('aria-label', label);
  b.innerHTML = `<i class="hit"></i><span class="tag">${label}</span>`; Object.assign(b.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
  b.onclick = async e => { e.stopPropagation(); if (phase !== 'free' && phase !== 'epilogue') return; if (!onPorch) await goPorch(); if (onPorch) fn(); };
  $('.spots').append(b);
};
porchSpot('Wind chime', 128, 368, 60, 125, () => ringChime());
porchSpot('Parcel', 222, 586, 62, 52, () => {
  if ($('.parcel').classList.contains('taken')) return;
  if (cur?.check === 'porch' && cur.answered && phase === 'free') return foundParcel();
  mutter(0, 'My parcel came! I\'ll bring it in later.');
});
porchSpot('Rocking chair', 40, 462, 145, 168, () => {
  if (!pcat.hidden) {
    purr(); const h = document.createElement('i'); h.className = 'heart'; Object.assign(h.style, { left: 100 + Math.random() * 20 + 'px', top: '515px' });
    world.append(h); setTimeout(() => h.remove(), 1300); return;
  }
  play('creak', { vol: .7 }); rocker.classList.add('rock'); setTimeout(() => pcat.hidden && rocker.classList.remove('rock'), 2600);
});

// ---- Pickles the cat: tap her and she purrs, wakes to meow at you, or moves
let wakeT;
function catWake() {
  clearTimeout(wakeT); cat.classList.remove('flip'); cat.src = 'art/cat-awake.webp'; cat.classList.add('awake');
  cat.classList.toggle('flip', june.x > catX + 30); play('meow', { vol: .7 });
  if (!RM) cat.animate([{ translate: '0 6px', scale: '1 .9' }, { translate: '0 0', scale: '1' }], { duration: 300, easing: 'ease-out' });
  wakeT = setTimeout(() => { cat.src = 'art/cat.webp'; cat.classList.remove('awake', 'flip'); }, 3200);
}
const catHit = document.createElement('button'); catHit.className = 'spot cathit'; catHit.dataset.k = 'cat'; catHit.setAttribute('aria-label', 'Pickles the cat');
catHit.innerHTML = '<i class="hit"></i><span class="tag">Pickles</span>'; $('.spots').append(catHit);
let catX = 842, taps = [], petted = false;
const placeCat = () => { cat.style.left = catX + 'px'; Object.assign(catHit.style, { left: catX - 6 + 'px', top: '598px', width: '76px', height: '42px' }); };
placeCat();
catHit.onclick = e => {
  e.stopPropagation(); if (phase !== 'free' && phase !== 'epilogue') return;
  if (cat.classList.contains('awake')) { purr(); return; }
  const now = Date.now(); taps = taps.filter(t => now - t < 2500); taps.push(now);
  const roll = Math.random();
  if (taps.length < 3 && !cat.classList.contains('awake') && roll < .45) return catWake();
  if (taps.length >= 3 || roll > .82) {
    const many = taps.length >= 3; taps = []; mrrp(); const from = catX; catX = catX > 700 ? 455 : 842; placeCat(); cat.classList.toggle('flip', catX < from);
    if (!RM) cat.animate([{ translate: `${from - catX}px 0` }, { translate: `${(from - catX) / 2}px -46px` }, { translate: '0 0' }], { duration: 560, easing: 'ease-in-out' });
    if (many) return mutter('cat2');
    return setTimeout(catWake, 600);
  }
  purr();
  if (!RM) cat.animate([{ transform: 'none' }, { transform: 'scale(1.14,.86)' }, { transform: 'scale(.97,1.06)' }, { transform: 'none' }], { duration: 600, easing: 'ease-out' });
  const h = document.createElement('i'); h.className = 'heart'; Object.assign(h.style, { left: catX + 32 + (Math.random() * 20 - 10) + 'px', top: '590px' });
  world.append(h); setTimeout(() => h.remove(), 1300);
  if (!petted) { petted = true; mutter('cat'); }
};

// ---- the letterbox: caller on top, subtitles and choices below
function bars(top, html, cls) {
  clearTimeout(hideT);
  const was = !ui.hidden && !ui.classList.contains('out');
  topbar.hidden = !top; if (top) topbar.innerHTML = top;
  ui.hidden = false; ui.className = cls + (was && !RM ? ' swap' : ''); ui.innerHTML = html;
  document.body.classList.add('bars');
  ui.querySelector('h2,[tabindex]')?.focus({ preventScroll: true });
}
let hideT;
function hideCard() {
  if (ui.hidden) return;
  topbar.hidden = true; document.body.classList.remove('bars');
  goal(...goalNow);
  if (RM) { ui.hidden = true; return; }
  ui.classList.add('out'); clearTimeout(hideT); hideT = setTimeout(() => { ui.hidden = true; ui.classList.remove('out'); }, 200);
}
function closeCard() { if (phase === 'busy' || phase === 'call') return; hideCard(); clip?.pause(); clearInterval(callT); }
const opt = (n, label, attr = '', cls = '') => `<button data-n="${n}" ${attr} class="${cls}"><kbd>${n}</kbd>${label}</button>`;
const CLOSE = '<button class="quiet" data-x><kbd>Esc</kbd>Close</button>';
const callTop = s => `<p class="id">${esc(s.id)}<b>${esc(s.who)}</b></p><p class="t"><span>Call ${n + 1} of ${CALLS.length}</span></p>`;

// how to play
const helpEl = $('#helpcard'), helpBtn = $('#help');
const helpOpen = open => {
  helpEl.hidden = !open; helpBtn.setAttribute('aria-expanded', open);
  (open ? helpEl.querySelector('[data-close]') : helpBtn).focus();
};
helpBtn.onclick = () => helpOpen(helpEl.hidden);
helpEl.onclick = e => { if (e.target === helpEl || e.target.closest('[data-close]')) helpOpen(false); };
const placeHelp = () => { helpBtn.style.right = VW() - muteBtn.getBoundingClientRect().left + 8 + 'px'; };
addEventListener('resize', placeHelp); addEventListener('resize', () => nudge.classList.contains('on') && placeNudge());
if (TOUCH) helpEl.querySelector('.walk').textContent = 'Tap to walk. Tap things to use them.';

// an arrow at the screen edge points to whatever needs Gram but is out of view
const edge = $('#edge');
function edgeHint() {
  let side = '';
  const k = (phase === 'free' || phase === 'epilogue') && ui.hidden && !onPorch ? ringing?.k ?? (arrow.hidden ? null : arrowK) : null;
  if (k) {
    const r = spots[k].getBoundingClientRect(), W = VW();
    side = r.right < 8 ? 'l' : r.left > W - 8 ? 'r' : '';
    if (side) edge.style.top = Math.max(90, Math.min(VH() - 200, r.top + r.height / 2)) + 'px';
  }
  if (edge.dataset.side !== side) { edge.dataset.side = side; edge.className = side ? 'on ' + side : ''; }
}

let muted = false;
const muteBtn = $('#mute');
muteBtn.onclick = () => { muted = !muted; mute(muted); muteBtn.setAttribute('aria-pressed', muted); muteBtn.querySelector('span').textContent = muted ? 'Sound off' : 'Sound on'; placeHelp(); };
placeHelp(); document.fonts.ready.then(placeHelp);
const hudUpdate = () => {
  const chip = i => log[i] ? `<button class="les ${log[i][1] === 'good' ? 'ok' : 'miss'}" data-les="${i}" aria-label="Lesson ${i + 1}: ${esc(log[i][2])}">${i + 1}</button>` : `<i class="les${i === n ? ' now' : ''}">${i + 1}</i>`;
  hud.innerHTML = `<div class="lessons"><span class="lab">Lessons</span>${CALLS.map((_, i) => chip(i)).join('')}</div>${caught ? `<span class="fridge-count">Caught: <b>${caught}</b></span>` : ''}`;
  hud.prepend(bankEl); tick();
};
// tap a lesson to read it again
hud.addEventListener('click', e => {
  const b = e.target.closest('[data-les]'); if (!b || (phase !== 'free' && phase !== 'epilogue')) return;
  const [, tone, who, fell, why, pic] = log[+b.dataset.les];
  closeCard(); stand();
  bars(`<p class="id">Lesson ${+b.dataset.les + 1} of ${CALLS.length}<b>${esc(who)}</b></p><p class="t"></p>`, `<div class="inner"><div class="body">
    <p class="sub">${esc(tone === 'good' ? 'You checked before you acted.' : fell)}</p><p class="why">${why}</p><div class="opts">${CLOSE}</div></div><img class="pic" src="art/scene-${pic}.webp" alt=""></div>`, 'panel lesson');
  ui.querySelector('[data-x]').onclick = () => hideCard();
});

// keys: numbers pick, R hears it again, Enter carries on, Esc closes
addEventListener('keydown', e => {
  if (e.target.matches('input') || e.metaKey || e.ctrlKey || e.altKey) return;
  if (!helpEl.hidden) { if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); helpOpen(false); } return; }
  if (phase === 'intro' && e.key === 'Enter') return startEl.querySelector('[data-go]').click();
  if (ui.hidden) return;
  const k = e.key.toLowerCase();
  const b = k === 's' ? ui.querySelector('[data-skip]') : (k === 'a' || k === 'b') && phase === 'cold' ? ui.querySelector(`[data-vm="${k}"]`) : /^[1-9]$/.test(k) ? ui.querySelector(`[data-n="${k}"]`) : k === 'r' ? ui.querySelector('[data-replay]') : k === 'enter' ? ui.querySelector('[data-go]') : k === 'escape' ? ui.querySelector('[data-x]') : null;
  if (b && !(ui.classList.contains('call') && !ui.classList.contains('ready'))) { e.preventDefault(); b.click(); }
});

// ---- before the night: can you tell which voice is Danny?
function coldOpen() {
  night(); hush(true); titleEl.classList.add('gone'); startEl.classList.add('gone'); startEl.inert = true; phase = 'cold'; document.body.classList.add('coldopen');
  const top = '';
  const card = k => `<div class="vm" data-card="${k}">
      <div class="face"><canvas class="portrait" width="300" height="376"></canvas>
        <button class="play" data-vm="${k}" aria-label="Play voicemail ${k.toUpperCase()}"><svg viewBox="0 0 20 20"><path d="M6 4l10 6-10 6z"/></svg></button>
        <i class="bar"><i></i></i></div>
      <button class="pick" data-pick="${k}" data-n="${k === 'a' ? 1 : 2}" disabled><kbd>${k === 'a' ? 1 : 2}</kbd>This is Danny</button>
    </div>`;
  bars(top, `<div class="inner"><div class="body">
    <p class="ask">Two voicemails. Which one is really Danny?</p>
    <div class="vms">${card('a')}${card('b')}</div>
    <div class="opts"><button class="quiet" data-skip><kbd>S</kbd>Skip</button></div><div class="reveal"></div></div></div>`, 'panel cold');
  const faces = [...ui.querySelectorAll('.vm .portrait')].map(c => portrait(c, 'art/danny.webp'));
  const heard = new Set();
  const listen = k => {
    clip?.pause(); clip = voice(`voice/vm-${k}.mp3`, 'line');
    const bar = ui.querySelector(`[data-card="${k}"] .bar i`), a = clip;
    const tick = () => {
      if (a !== clip || !bar.isConnected || phase !== 'cold') return;
      const f = a.duration ? a.currentTime / a.duration : 0; bar.style.width = f * 100 + '%';
      // you can choose once you've heard most of both
      if (f > .8 || a.ended) { heard.add(k); if (heard.size === 2) ui.querySelectorAll('.pick').forEach(b => b.disabled = false); }
      if (!a.ended) requestAnimationFrame(tick);
    };
    tick();
  };
  ui.querySelectorAll('[data-vm]').forEach(b => b.onclick = () => listen(b.dataset.vm));
  ui.querySelector('[data-skip]').onclick = begin;
  // whichever you pick, both burn away: neither was him
  ui.querySelectorAll('.pick').forEach(b => b.onclick = () => {
    clip?.pause(); stopTick(); ui.classList.add('revealed');
    faces.forEach(f => f.burn(false)); play('static', { vol: .6 }); setTimeout(lose, 600);
    ui.querySelector('.reveal').innerHTML = `<h2 tabindex="-1" class="verdict meh-v">Neither was Danny.</h2>
      <p class="sub">AI made both in seconds, from one video he posted. Tonight, any voice could be fake.</p>
      <p class="why">You can't trust a voice. So tonight, before you send anything, you check.</p>
      <div class="opts"><button class="go" data-go><kbd>Enter</kbd>Start the night</button></div>`;
    ui.querySelector('[data-go]').onclick = begin;
  });
}

// ---- the night
function begin() {
  clip?.pause(); hideCard(); document.body.classList.remove('coldopen'); hush(false);
  night(); titleEl.classList.add('gone'); startEl.classList.add('gone'); startEl.inert = true; document.body.classList.add('playing');
  n = checks = caught = lost = bankTook = 0; savings = START; setBank(START); log = []; hasWord = glasses = false; $('.parcel').classList.remove('taken', 'hint'); phase = 'free'; hudUpdate();
  goal(''); intro.className = ''; void intro.offsetWidth; intro.classList.add('in');
  setTimeout(() => intro.classList.add('out'), 3600);
  setTimeout(() => { intro.className = ''; if (phase === 'free' && !ringing) goal('Click anywhere to walk.', 'Click things to use them.'); }, 4600);
  setTimeout(() => { Object.values(spots).forEach(s => s.classList.add('peek')); setTimeout(() => Object.values(spots).forEach(s => s.classList.remove('peek')), 3500); }, 4600);
  nextT = setTimeout(next, 12000); saidIdle = new Set(); idle(); nudgeLater();
}

// on phones, two big arrows show how to walk until the player has moved her a few times
const nudge = $('#nudge'); let ownWalks = 0, stillT;
function nudgeLater() {
  clearTimeout(stillT); nudge.classList.remove('on'); nudge.inert = true;
  if (ownWalks < 3) stillT = setTimeout(() => phase === 'free' && ui.hidden && !onPorch ? (placeNudge(), nudge.classList.add('on'), nudge.inert = false) : nudgeLater(), 5000);
}
// on desktop the arrows sit just outside the house walls, level with the rooms
function placeNudge() {
  if (TOUCH) return;
  const r = $('.house').getBoundingClientRect(), L = Math.max(8, r.left - 66), R = Math.min(VW() - 8, r.right + 14);
  Object.assign(nudge.style, { inset: 'auto', top: r.top + r.height * .68 + 'px', left: L + 'px', width: R - L + 'px', padding: 0 });
}
nudge.querySelectorAll('button').forEach(b => b.onclick = e => {
  e.stopPropagation(); if (phase !== 'free' || !ui.hidden || porchBusy) return nudgeLater();
  closeCard(); stand(); ownWalks++; walkTo(june.x + b.dataset.dir * 180).then(() => pose('walk')); nudgeLater();
});

function next() {
  nextT = null; hudUpdate();
  if (n >= CALLS.length) return epilogue();
  cur = { ...CALLS[n], answered: false, trapped: false };
  alertSpot(cur.via, cur.via === 'phone' ? 'Ringing' : cur.alarm ? 'Warning!' : 'New message');
  guide('ring');
}

function callOpts() {
  const acts = [['ask', cur.ask[0]], ...(cur.trap && !cur.trapped ? [['trap', cur.trap[0]]] : []), ...(hasWord && cur.family ? [['word', 'Ask for the family word']] : []),
    ...(cur.stall && !cur.stalled ? [['stall', cur.via === 'phone' ? 'Say you\'ll call back later' : 'Reply "Can it wait till tomorrow?"']] : []),
    ['hang', cur.via === 'phone' ? 'Hang up' : cur.alarm ? 'Try to close it' : 'Close it']];
  cur.order ??= shuffle(['ask', 'trap', 'word', 'stall', 'hang']);
  const near = ['book', 'bag', 'fridge'].filter(k => Math.abs(SPOT[k][4] - SPOT[cur.via][4]) <= 120);
  const list = [...cur.order.map(k => acts.find(a => a[0] === k)).filter(Boolean), ...near.map(k => ['reach:' + k, `Hang up, reach for ${REACH[k]}`])];
  return list.map(([k, t], i) => opt(i + 1, esc(t), `data-k="${k}"`, k.startsWith('reach') ? 'reach' : '')).join('') + (cur.silent ? '' : '<button class="quiet" data-replay><kbd>R</kbd>Hear it again</button>');
}
// the sender line of an email: a blur until she has her glasses on
const mailHead = () => `<button class="from${glasses ? ' sharp' : ''}" data-from><span>From</span> ${esc(cur.who)} <code>&lt;${esc(cur.from)}&gt;</code></button>`;
function wireMail() {
  const b = ui.querySelector('[data-from]'); if (!b) return;
  b.onclick = () => {
    if (!glasses) { b.classList.add('squint'); setTimeout(() => b.classList.remove('squint'), 500); return note('Too small to read. Where are your glasses?'); }
    resolve(true, 'Read the sender letter by letter', cur.seen);
  };
}
const note = t => { const r = ui.querySelector('.replies'); if (r && !r.querySelector(`[data-note="${esc(t)}"]`)) r.insertAdjacentHTML('beforeend', `<p class="nudge" data-note="${esc(t)}">${esc(t)}</p>`); };
const REACH = { book: 'the address book', bag: 'your handbag', fridge: 'the fridge note' };
function wireCall() {
  ui.querySelectorAll('[data-k]').forEach(b => b.onclick = () => act(b.dataset.k));
  const rp = ui.querySelector('[data-replay]'); if (rp) rp.onclick = () => speak(cur.lastKey, true);
}
// plays a caller's line and lets the subtitles follow it
function speak(key, replay) {
  clip?.pause();
  if (cur.silent) { clip = scam = null; cur.lastKey = key; ping(); ui.querySelectorAll('.sub .w').forEach(w => w.classList.add('on')); return; }
  clip = scam = voice(`voice/${key}.mp3`, cur.via === 'phone' ? 'line' : 'laptop', cur.bed);
  cur.lastKey = key;
  if (replay) ui.querySelectorAll('.sub .w').forEach(w => w.classList.remove('on'));
  follow(ui.querySelector('.sub'), key, clip);
}

async function answer() {
  stopRinging(); clearTimers(); clearHints(); stand();
  phase = 'busy'; goal('');
  await walkTo(OX + SPOT[cur.via][4]);
  pose(cur.via === 'phone' ? 'phone' : 'walk'); juneEl.classList.remove('left');
  const first = !cur.answered; cur.answered = true;
  const start = Date.now();
  bars(`<p class="id">${esc(cur.id)}<b>${esc(cur.who)}</b></p><p class="t"><span>Call ${n + 1} of ${CALLS.length} · </span><i>●</i> <b class="tm">0:00</b></p>`,
    `<div class="inner"><canvas class="portrait" width="300" height="376"></canvas><div class="body">
    ${cur.email ? mailHead() : ''}<div class="convo">${subHTML(first ? cur.line : cur.again, cur.who)}</div>
    <div class="replies">${cur.justRedialed ? '<p class="nudge">You called back the number that rang, and reached the same caller. Caller ID can be faked: use a number you already have.</p>' : ''}</div>
    <div class="opts">${callOpts()}</div></div></div>`, 'call');
  clearInterval(callT); callT = setInterval(() => { const s = Math.floor((Date.now() - start) / 1000), el = topbar.querySelector('.tm'); if (el) el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 1000);
  portrait(ui.querySelector('.portrait'), `art/${cur.art}.webp`); alignNames(ui.querySelector('.convo'));
  cur.justRedialed = false;
  speak(first ? cur.key : `again-${cur.key}`);
  wireCall(); wireMail();
  setTimeout(() => ui.classList.add('ready'), first ? 1500 : 300);
  phase = 'call';
}

// a caller's spoken reply, with subtitles following it
function reply(k, text) {
  clip?.pause(); clip = scam = cur.silent ? null : voice(`voice/${cur.key}-${k}.mp3`, cur.via === 'phone' ? 'line' : 'laptop', cur.bed);
  if (text == null) return;
  // one running conversation: what you said, then their answer; earlier lines step back
  const cv = ui.querySelector('.convo'), b = ui.querySelector(`[data-k="${k}"]`), said = b ? b.textContent.replace(/^\s*\d+\s*/, '').trim() : '';
  cv.querySelectorAll('.sub').forEach(p => p.classList.add('past'));
  cv.insertAdjacentHTML('beforeend', `${said ? `<p class="you">${spk('Grandma', 'gran')}${esc(said)}</p>` : ''}<p class="sub reply">${spk(cur.who)}${text.split(' ').map(w => `<span class="w">${esc(w)}</span>`).join(' ')}</p>`);
  if (clip) follow(cv.lastElementChild, `${cur.key}-${k}`, clip); else cv.lastElementChild.querySelectorAll('.w').forEach(w => w.classList.add('on'));
  alignNames(cv);
}
// every line's words start at the same point, after the widest name
function alignNames(cv) {
  cv.style.removeProperty('--nw');
  const w = Math.max(...[...cv.querySelectorAll('.spk')].map(b => b.offsetWidth));
  cv.style.setProperty('--nw', w + 10 + 'px');
}
function act(k) {
  if (k === 'ask') return resolve(false, cur.ask[0], cur.ask[1]);
  if (k === 'word') { reply('word'); return resolve(true, 'Asked for the family word', cur.word); }
  if (k === 'stall') {
    cur.stalled = true;
    const [reply_, tell] = cur.stall;
    // a scammer can't wait: the pressure gives them away
    if (tell) { reply('stall'); cur.whyNow = 'Real family and real banks can always wait. A caller who can\'t is a scammer.'; return resolve(true, 'Said you\'d call back later', reply_, false, cur.who); }
    reply('stall', reply_); ui.querySelector('.replies').insertAdjacentHTML('beforeend', `<p class="nudge">${cur.fake ? 'They\'re happy to wait. That still doesn\'t prove who they are.' : 'Real people can wait. Still, check before you pay.'}</p>`);
    ui.classList.add('trapped'); ui.querySelector('.opts').innerHTML = callOpts(); wireCall();
    return;
  }
  if (k === 'trap') {
    cur.trapped = true; ui.classList.add('trapped');
    reply('trap', cur.trap[1]); ui.querySelector('.replies').insertAdjacentHTML('beforeend', '<p class="nudge">That proves nothing. Scammers can find things like that online.</p>');
    ui.querySelector('.opts').innerHTML = callOpts(); wireCall();
    return;
  }
  // hung up: free to check, and they will call back
  const reach = k.startsWith('reach:') && k.slice(6);
  clip?.pause(); clearInterval(callT); phase = 'free'; hideCard(); pose('walk');
  if (cur.via === 'phone') play('hangup', { vol: .8 });
  guide('check');
  if (cur.alarm) { alarmT = setInterval(() => phase === 'free' && cur?.alarm ? alarm() : clearInterval(alarmT), 3000); return; }
  const back = () => { if (!cur || !cur.answered) return; if (phase !== 'free' || ringing || !ui.hidden) return later(back, 6000); alertSpot(cur.via, cur.via === 'phone' ? 'Ringing again' : 'Another message'); };
  later(back, Math.max(18000, 32000 - n * 2500));
  (cur.push || []).forEach((t, i) => later(() => bubble(cur.via, t, i), 7000 + i * Math.max(5000, 8000 - n * 600)));
  if (reach) use(reach);
}

// the family chat: an old post proves nothing, so she asks about tonight
function familyChat() {
  cur.chatOrder ??= shuffle(cur.chats);
  const left = cur.chatOrder.filter(c => !c.used);
  bars(`<p class="id">Your laptop<b>Family chat</b></p><p class="t"></p>`, `<div class="inner"><div class="body">
    <p class="sub past">${esc(cur.chat)}</p><div class="replies">${cur.chatLog || ''}</div>
    <p class="label">Ask the family</p><div class="opts">${left.map((c, i) => opt(i + 1, esc(c[0]), `data-ask="${cur.chats.indexOf(c)}"`)).join('')}${CLOSE}</div></div></div>`, 'panel');
  ui.querySelector('[data-x]').onclick = () => hideCard();
  ui.querySelectorAll('[data-ask]').forEach(b => b.onclick = async () => {
    if (phase !== 'free') return;
    const c = cur.chats[+b.dataset.ask], [q, by, a, proves, why] = c; c.used = true;
    phase = 'busy'; play('typing', { vol: .7 }); await wait(900); ping(); await wait(700);
    if (proves) return resolve(true, 'Asked in the family chat', a, false, by);
    cur.chatLog = (cur.chatLog || '') + `<p class="you">${spk('Grandma', 'gran')}${esc(q)}</p><p class="sub reply">${spk(by)}${esc(a)}</p><p class="nudge">${esc(why)}</p>`;
    phase = 'free'; familyChat();
  });
}

// press and hold the power key to switch the laptop off
function holdPower(b) {
  let t;
  const go = e => { e.preventDefault(); if (t || e.repeat) return; b.classList.add('held'); t = setTimeout(() => { b.classList.remove('held'); off(); }, 1500); };
  const stop = () => { clearTimeout(t); t = null; b.classList.remove('held'); };
  b.addEventListener('pointerdown', go); b.addEventListener('pointerup', stop); b.addEventListener('pointerleave', stop);
  b.addEventListener('keydown', e => (e.key === ' ' || e.key === 'Enter') && go(e)); b.addEventListener('keyup', stop);
  b.onclick = e => { e.preventDefault(); if (!t) note('Hold it down.'); };
  async function off() {
    if (phase !== 'free') return;
    phase = 'busy'; clearInterval(alarmT); ui.querySelector('.virus').classList.add('off'); play('static', { vol: .3 }); await wait(1400);
    resolve(true, 'Held the power button', cur.heard);
  }
}

// a call to a real number
async function dial(who) {
  if (phase !== 'free' && phase !== 'epilogue') return;
  const was = phase; phase = 'busy'; stand();
  const name = who === 'bank' ? 'Harbor Bank' : BOOK[who][0], num = who === 'bank' ? '1-800-555-0100' : BOOK[who][1];
  const top = `<p class="id">${who === 'bank' ? 'The number on your card' : 'From your address book'}<b>${name}</b></p><p class="t">${num}</p>`;
  bars(top, `<div class="inner"><div class="body"><p class="label">Calling</p><p class="sub">Ringing…</p></div></div>`, 'panel');
  await walkTo(OX + SPOT.phone[4]); pose('phone'); juneEl.classList.remove('left');
  play('pickup', { vol: .5 }); await wait(400); play('dial', { vol: .6 }); await wait(2900);
  const w = who === 'bank' ? 'card' : 'call:' + who;
  if (cur && cur.answered && (cur.check === w || cur.also?.includes(w))) return resolve(true, who === 'bank' ? 'Called the number on your card' : `Called ${name}'s real number`, cur.heard, true);
  phase = was;
  bars(top, `<div class="inner"><div class="body"><p class="sub">${esc(who === 'bank' ? 'Harbor Bank. Everything looks normal on your account.' : BOOK[who][2])}</p>
    ${cur?.answered ? `<p class="nudge">That doesn't tell you who just called. Call the person they said they were.</p>` : ''}
    <div class="opts">${opt(1, 'Hang up', 'data-x')}</div></div></div>`, 'panel');
  ui.querySelector('[data-x]').onclick = () => { hideCard(); pose('walk'); play('hangup', { vol: .7 }); };
}

async function use(k) {
  if ((phase !== 'free' && phase !== 'epilogue') || porchBusy) return;
  if (onPorch) { await goInside(); if (k === 'door' && phase !== 'epilogue') return; }
  if (phase === 'epilogue' && k === 'door') return openDoor();
  closeCard();
  if (ringing?.k === k && cur && phase === 'free') return answer();
  if (k === 'chair') return sit();
  stand();
  if (!(await walkTo(OX + SPOT[k][4]))) return;
  if (k === 'bedroom') { pose('walk'); return mutter(0, 'Not yet. There are still things to do before bed.'); }
  pose('walk');
  play({ book: 'page', bag: 'bag', fridge: 'note' }[k], { vol: .8 });
  const top = (a, b, c = '') => `<p class="id">${a}<b>${b}</b></p><p class="t">${c}</p>`;
  const redial = k === 'phone' && cur?.answered && cur.via === 'phone' && cur.fake && !cur.redialed;
  if (k === 'book' || k === 'phone') {
    bars(top('Your real numbers', 'Address book'), `<div class="inner"><div class="body"><p class="label">Who do you call?</p>
      <div class="opts">${Object.entries(BOOK).map(([id, [nm, num, , mail]], i) => opt(i + 1, `${nm} <span class="num">${num}${mail ? ` · ${mail}` : ''}</span>`, `data-c="${id}"`)).join('')}${redial ? opt(5, 'Call back the number that just rang', 'data-redial') : ''}${CLOSE}</div></div></div>`, 'panel');
    ui.querySelectorAll('[data-c]').forEach(b => b.onclick = () => dial(b.dataset.c));
    ui.querySelector('[data-redial]')?.addEventListener('click', async () => {
      if (phase !== 'free') return;
      phase = 'busy'; await walkTo(OX + SPOT.phone[4]); pose('phone'); play('pickup', { vol: .5 }); await wait(400); play('dial', { vol: .6 }); await wait(2200);
      cur.redialed = cur.justRedialed = true; answer();
    });
  } else if (k === 'bag') {
    bars(top('In your handbag', 'Your bank card'), `<div class="inner"><div class="body"><div class="card-back"><i></i><b>Harbor Bank</b>Questions or fraud? Call the number on this card: <span class="nw">1-800-555-0100</span></div>
      <div class="opts">${opt(1, 'Call the number on the card', 'data-call')}${CLOSE}</div></div></div>`, 'panel');
    ui.querySelector('[data-call]').onclick = () => dial('bank');
  } else if (k === 'laptop' && cur?.answered && cur.alarm) {
    sitDesk(); alarm();
    bars(top('Your laptop', 'It won\'t go away'), `<div class="inner"><div class="body"><div class="virus"><b>⚠ VIRUS DETECTED</b>Do not turn off your computer.<br>Call Microsoft Support: <span class="nw">1-888-555-0199</span></div>
      <p class="sub">The warning fills the whole screen. Nothing closes it.</p>
      <div class="keys"><i></i><i></i><i></i><i></i><i></i><button class="power" data-power aria-label="Power button: press and hold"><span>⏻</span></button></div>
      <div class="opts">${opt(1, 'Call the number', 'data-callit')}${CLOSE}</div></div></div>`, 'panel');
    ui.querySelector('[data-callit]').onclick = () => phase === 'free' && resolve(false, cur.ask[0], cur.ask[1]);
    holdPower(ui.querySelector('[data-power]'));
  } else if (k === 'laptop' && cur?.answered && cur.email) {
    sitDesk();
    bars(top('Your laptop', 'Email'), `<div class="inner"><div class="body">${mailHead()}<div class="convo">${subHTML(cur.line, cur.who)}</div><div class="replies"></div>
      <div class="opts">${CLOSE}</div></div></div>`, 'panel');
    ui.querySelectorAll('.convo .w').forEach(w => w.classList.add('on')); wireMail();
  } else if (k === 'laptop') {
    sitDesk();
    bars(top('Your laptop', 'What do you look up?'), `<div class="inner"><div class="body">
      <div class="opts">${opt(1, 'The family chat', 'data-site="chat"')}${opt(2, 'Your bank account', 'data-site="web:bank"')}${opt(3, 'Track a parcel on usps.com', 'data-site="web:usps"')}${CLOSE}</div></div></div>`, 'panel');
    const LOOK = {
      chat: ['Family chat', 'Opened the family chat', 'Nothing new from anyone tonight.'],
      'web:bank': ['harborbank.com', 'Checked your bank account yourself', 'Everything looks normal.'],
      'web:usps': ['usps.com', 'Tracked the parcel yourself on usps.com', 'Nothing on its way to you.'],
    };
    ui.querySelectorAll('[data-site]').forEach(b => b.onclick = async () => {
      if (phase !== 'free' && phase !== 'epilogue') return;
      const id = b.dataset.site, [title, picked, plain] = LOOK[id], was = phase;
      play('typing', { vol: .8 }); phase = 'busy'; await wait(1100);
      if (id === 'chat' && cur?.answered && cur.chats) { phase = was; return familyChat(); }
      if (cur?.answered && (cur.check === id || cur.also?.includes(id)))
        return resolve(true, picked, cur.web);
      phase = was;
      bars(top('Your laptop', title), `<div class="inner"><div class="body"><p class="sub">${plain}</p>
        ${cur?.answered ? `<p class="nudge">That doesn't tell you who just ${cur.via === 'phone' ? 'called' : 'wrote'}. Try another way.</p>` : ''}
        <div class="opts">${CLOSE}</div></div></div>`, 'panel');
      ui.querySelector('[data-x]').onclick = () => hideCard();
    });
  } else if (k === 'fridge') {
    hasWord = true;
    bars(top('On the fridge', 'A note'), `<div class="inner"><div class="body"><div class="note">Our family word<b>tugboat</b>Never post it anywhere.</div>
      <p class="why">If a caller says they're family, ask them for it.</p><div class="opts">${CLOSE}</div></div></div>`, 'panel');
  } else if (k === 'door') return goPorch();
  ui.querySelector('[data-x]')?.addEventListener('click', () => hideCard());
}

// on phones the amount sits under the portrait: shrink the number and its label until each fits that width
function fitMoney() {
  const m = ui.querySelector('.money'); if (!m || getComputedStyle(m).gridColumnStart !== '1') return;
  const fit = (el, size, min) => { while (el.scrollWidth > m.clientWidth && size > min) el.style.fontSize = (size -= .5) + 'px'; };
  for (const [el, min] of [[m.querySelector('b'), 16], [m.querySelector('small'), 6.5]]) fit(el, parseFloat(getComputedStyle(el).fontSize), min);
}
let sayLater, alarmT, bankTook = 0;
// her savings: the typical US checking and savings balance (Federal Reserve SCF 2025) and the average retired worker's Social Security (SSA, Nov 2026)
const START = 8200, SOCIAL = 2093;
let savings = START;
const bankEl = document.createElement('span'); bankEl.className = 'bank';
bankEl.onanimationend = e => e.target === bankEl && bankEl.classList.remove('up', 'down');
function setBank(v, why) {
  const from = savings; savings = v;
  bankEl.innerHTML = `<small>Savings</small><b>${money(from)}</b>`;
  if (from === v) return;
  const b = bankEl.querySelector('b'), t0 = performance.now(), up = v > from;
  bankEl.classList.remove('up', 'down'); void bankEl.offsetWidth; bankEl.classList.add(up ? 'up' : 'down');
  (function f(now) { const k = Math.min(1, (now - t0) / 900); b.textContent = money(Math.round(from + (v - from) * (1 - (1 - k) ** 3))); if (k < 1) requestAnimationFrame(f); })(t0);
  const d = document.createElement('i'); d.className = 'delta'; d.textContent = `${up ? '+' : '−'}${money(Math.abs(v - from))}${why ? ' ' + why : ''}`;
  bankEl.append(d); setTimeout(() => d.remove(), 2600);
}
function resolve(good, picked, out, voiced, saidBy) {
  if (!cur || cur.done) return; cur.done = true;
  clearInterval(alarmT);
  stopRinging(); clearTimers(); clearHints(); clearInterval(callT); phase = 'busy';
  const s = cur, real = !s.fake;
  if (good) checks++;
  // money moves: a scam takes its amount (the fake bank takes everything), Emma gets her $40,
  // and acting on the real fraud alert claws back part of what the fake bank took
  let delta = 0, note = '';
  if (!good && !real) { const amt = s.key === 'bank' ? savings : s.lost; lost += amt; delta = -amt; if (s.key === 'bank') bankTook = amt; note = 'gone from savings'; }
  if (real && s.pay && (good || out === s.ask[1])) { delta = -s.pay; note = `sent to ${s.who}`; }
  if (s.key === 'bank-real' && bankTook && (good || out === s.ask[1])) { delta = Math.round(bankTook * (.45 + Math.random() * .3) / 10) * 10; lost -= delta; note = 'back in savings'; }
  if (delta) setTimeout(() => { (delta > 0 ? coin : drop)(); setBank(savings + delta); }, s.fake ? 1700 : 800);
  log.push([s.art, good ? 'good' : real ? 'meh' : 'bad', s.who, s.fell, s.why, s.key === 'bank' || !s.scene ? 'scammer' : s.scene]);
  const verdict = good ? (real ? `It really was ${s.who}.` : 'Scammer caught!') : real ? 'Lucky guess.' : 'You got scammed.';
  const tone = good ? 'good' : real ? 'meh' : 'bad';
  // once the call is over, a fake caller's own words are labelled for what they were
  const exposed = s.fake && !voiced && out !== s.heard && out !== s.ask[1] && (!saidBy || saidBy === s.who);
  const by = voiced || out === s.heard ? s.by : exposed ? 'Scammer' : saidBy;
  // people speak with a name and the big serif; what happened is told plainly, with no name
  const quote = voiced ? subHTML(out, by) : by ? `<p class="sub">${spk(by, exposed ? 'scam' : '')}${esc(out)}</p>` : `<p class="narr">${esc(out)}</p>`;
  bars(callTop(s), `<div class="inner${delta ? ' paid' : ''}"><canvas class="portrait" width="300" height="376"></canvas>
    ${delta ? `<p class="money ${delta > 0 ? 'up' : 'down'}"><b>${delta > 0 ? '+' : '−'}${money(Math.abs(delta))}</b><small>${note}</small></p>` : ''}<div class="body">
    <h2 tabindex="-1" class="verdict">${verdict}</h2>
    ${quote}
    ${s.key === 'bank-real' && delta > 0 ? '<p class="narr">The bank froze your account in time. The rest is gone.</p>' : ''}
    <p class="why">${s.whyNow || s.why}</p>
    <div class="opts"><button class="go" data-go><kbd>Enter</kbd>Carry on</button>${voiced ? '<button class="quiet" data-replay><kbd>R</kbd>Hear it again</button>' : ''}
    ${s.src ? `<p class="src">Sources ${s.src.map(k => `<a href="${SRC[k][1]}" target="_blank" rel="noopener">${SRC[k][0].split(':')[0]}</a>`).join(' · ')}</p>` : ''}</div></div></div>`, `result ${tone}${s.fake ? ' burning' : ''}`);
  const p = portrait(ui.querySelector('.portrait'), `art/${s.art}.webp`);
  fitMoney();
  if (voiced) {
    const say = () => { clip?.pause(); clip = voice(`voice/${s.voiced}.mp3`, 'line'); ui.querySelectorAll('.sub .w').forEach(w => w.classList.remove('on')); follow(ui.querySelector('.sub'), s.voiced, clip); };
    sayLater = setTimeout(say, s.fake ? 1400 : 0); ui.querySelector('[data-replay]').onclick = say;
  }
  setTimeout(() => (good ? win : real ? () => {} : lose)(), good ? 1700 : 900);
  pose(good ? 'relief' : real ? 'phone' : 'upset');
  // the real person, where they really are, once Grandma reaches them
  if (good && s.scene && (voiced || out === s.heard)) setTimeout(() => showPhoto(`art/scene-${s.scene}.webp`), s.fake ? 1400 : 300);
  // where the money went
  if (!good && s.fake) setTimeout(() => showPhoto('art/scene-scammer.webp'), 1500);
  if (good && s.fake && !RM) setTimeout(() => cat.animate([{ translate: '0 0' }, { translate: '0 -14px' }, { translate: '0 0' }, { translate: '0 -9px' }, { translate: '0 0' }], { duration: 700, easing: 'ease-out' }), 1900);
  if (s.fake) { setTimeout(() => { robot(scam); p.burn(good); play('static', { vol: .6 }); }, good ? 250 : 700); if (good) setTimeout(() => toFridge(s.art, ui.querySelector('.portrait')), 1900); }
  ui.querySelector('[data-go]').onclick = () => {
    if (cur !== s) return;
    clearTimeout(sayLater);
    const les = ghost(ui.querySelector('.why')), ver = good && s.fake ? ghost(ui.querySelector('.verdict')) : null;
    if (s.key === 'parcel') $('.parcel').classList.add('taken');
    p.stop(); clip?.pause(); photo.hidden = true; n++; cur = null; phase = 'free'; hideCard(); pose('walk'); hudUpdate();
    const chip = hud.querySelector(`[data-les="${log.length - 1}"]`);
    fly(les, chip, true); fly(ver, $('.fridge .mask:last-of-type'));
    if (n >= CALLS.length) { goal(''); nextT = setTimeout(next, 2500); return; }
    guide('wait'); nextT = setTimeout(next, 9000); sweepClock(8800);
    const k = good && s.fake ? (caught % 2 ? 'caught1' : 'caught2') : !good && s.fake ? 's-' + s.art : null;
    if (k) setTimeout(() => mutter(k), 900);
    if (good && s.fake && caught === 1) setTimeout(() => tip('Every scammer you catch goes on your fridge. Tap one to read their script.'), 2600);
  };
}

// a copy of a card line, left floating while the card closes
function ghost(el) {
  if (RM || !el) return null;
  const r = el.getBoundingClientRect(), cs = getComputedStyle(el), g = el.cloneNode(true);
  g.classList.add('ghost'); g.removeAttribute('tabindex');
  Object.assign(g.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', color: cs.color, font: cs.font });
  document.body.append(g); return [g, r];
}
function fly(gh, to, pop) {
  if (pop && to) to.style.opacity = gh ? 0 : '';
  if (!gh) return;
  const [g, r] = gh;
  if (!to) return g.remove();
  const t = to.getBoundingClientRect(), dx = t.left + t.width / 2 - r.left - r.width / 2, dy = t.top + t.height / 2 - r.top - r.height / 2;
  const a = g.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx * .35}px,${dy * .35 - 40}px) scale(.6) rotate(-4deg)`, opacity: 1, offset: .4 }, { transform: `translate(${dx}px,${dy}px) scale(${Math.max(t.width / r.width, .04)})`, opacity: .3 }], { duration: 850, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' });
  a.onfinish = () => { g.remove(); if (pop) { to.style.opacity = ''; to.animate([{ transform: 'scale(1.7)' }, { transform: 'scale(.9)' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' }); play('note', { vol: .5 }); } };
}

function showPhoto(src) {
  if (phase !== 'busy') return;
  const t = topbar.getBoundingClientRect().bottom, room = ui.getBoundingClientRect().top - t - 28;
  if (room < 110) return;
  photo.src = src; photo.style.top = t + 14 + 'px'; photo.style.height = Math.min(room, VW() * .86 * 9 / 16) + 'px'; photo.hidden = false;
}

function toFridge(art, from) {
  caught++; hudUpdate();
  const i = caught - 1, rot = [-8, 7, -4, 10, -11][i % 5];
  const m = document.createElement('button'); m.className = 'mask'; m.dataset.art = art; m.setAttribute('aria-label', 'Read their script');
  m.innerHTML = `<i style="background-image:url(art/${art}.webp)"></i>`;
  const x = 2 + (i % 2) * 30, y = 10 + Math.floor(i / 2) * 50;
  Object.assign(m.style, { left: x + 'px', top: y + 'px', rotate: rot + 'deg' });
  if (i === 0) $('.fridge').insertAdjacentHTML('beforeend', '<b class="fhead">Caught tonight</b>');
  $('.fridge').append(m);
  const f = $('.fridge').getBoundingClientRect(), r = from?.isConnected ? from.getBoundingClientRect() : null;
  if (RM || !r) { pin(); return; }
  const sx = (r.left + r.width / 2 - f.left) / cam.s - x - 22, sy = (r.top + r.height * .3 - f.top) / cam.s - y - 22, sc = r.width / cam.s / 44;
  m.animate([
    { transform: `translate(${sx}px,${sy}px) scale(${sc})`, offset: 0 },
    { transform: `translate(${sx * .45}px,${Math.min(sy, 0) * .5 - 140}px) scale(${(sc + 1) / 2}) rotate(-25deg)`, offset: .55, easing: 'cubic-bezier(.4,0,.6,1)' },
    { transform: 'translate(0,0) scale(1)', offset: .9 },
    { transform: 'translate(0,2px) scale(1.12,.86)', offset: .95 },
    { transform: 'none', offset: 1 },
  ], { duration: 900, easing: 'cubic-bezier(.3,.1,.3,1)' });
  setTimeout(pin, 820);
}

function epilogue() {
  phase = 'epilogue'; cur = null; tick();
  alertSpot('door', 'Someone\'s here'); guide('door');
}

async function openDoor() {
  phase = 'busy'; stopRinging(); clearHints(); stand(); goal('');
  await walkTo(OX + 265); pose('walk'); juneEl.classList.add('left');
  play('door', { vol: .9 }); $('.door').classList.add('open'); await wait(650);
  $('.guest').classList.add('in'); await wait(350); $('.guest').classList.add('step'); await wait(500); juneEl.classList.add('left');
  const line = 'Hey Grandma, it\'s Danny. Did someone call pretending to be me? Aunt Carol got one too. Anyway, I came for the leftovers.';
  bars(`<p class="id">At the front door<b>Danny</b></p><p class="t"></p>`, `<div class="inner"><div class="body">${subHTML(line)}</div></div>`, 'panel');
  clip = voice('voice/danny-real.mp3', 'room'); follow(ui.querySelector('.sub'), 'danny-real', clip);
  await new Promise(r => { clip.onended = r; setTimeout(r, 11000); });
  await wait(600); hideCard();
  await dawn();
  end();
}

// the storm passes: rain thins out, the sky lightens, birds start, and June sits down with Pickles
async function dawn() {
  if (onPorch) await goInside();
  phase = 'busy'; dawnOn = true; tick(); sunrise(true); document.body.classList.add('dawn');
  if (!RM) { const t0 = performance.now(); (function f(now) { rainK = Math.max(0, 1 - (now - t0) / 6000); if (rainK > 0 && dawnOn) requestAnimationFrame(f); })(t0); } else rainK = 0;
  if (catX !== 842) { catX = 842; cat.classList.remove('flip'); placeCat(); }
  $('.door').classList.remove('open'); $('.guest').classList.remove('in', 'step');
  clearTimeout(nextT); nextT = null; focusX = OX + SPOT.chair[4]; await sit(); goal('');
  await wait(1400); coin(); setBank(savings + SOCIAL, 'Social Security'); await wait(1200); mutter('dawn'); await wait(3800);
}
const worth = v => { const w = Math.round(v / (SOCIAL * 12 / 52)); return w < 9 ? `${Math.max(1, w)} week${w > 1 ? 's' : ''}` : `${(v / SOCIAL).toFixed(1)} months`; };
async function end() {
  phase = 'busy'; hud.innerHTML = ''; goal(''); clearTimeout(idleT); sayEl.hidden = true;
  phase = 'end';
  await wait(700);
  const T = CALLS.length, missed = log.filter(l => l[1] !== 'good');
  const line = checks === T ? 'You checked every call. That is exactly what to do.' : checks >= 5 ? 'Good night\'s work. The calls below are the ones to learn from.' : 'Most calls went unchecked. Here is what to do next time.';
  bars('', `<div class="col"><p class="label">The night is over</p>
    <p class="big" tabindex="-1">${checks} <i>of</i> ${T}</p>
    <p class="caption">calls checked</p>
    <div class="recap">${log.map(([a, t, w]) => `<span class="${t}" title="${esc(w)}" style="background-image:url(art/${a}.webp)"></span>`).join('')}</div>
    <p class="stats"><span>Savings <s>${money(START)}</s> <b>${money(savings)}</b></span>${lost ? `<span class="lost">${money(lost)} lost, ${worth(lost)} of her Social Security</span>` : ''}</p>
    <p class="rule">${line}</p>
    ${missed.length ? `<ul class="missed">${missed.map(([a, t, w, fell, why]) => `<li class="${t}"><i style="background-image:url(art/${a}.webp)"></i><p><b>${esc(fell)}</b>${why}</p></li>`).join('')}</ul>` : ''}
    <div class="word"><label for="w">Pick a family word for your own family. Never post it anywhere.</label>
      <div class="row"><input id="w" placeholder="Your own word" autocomplete="off" spellcheck="false" maxlength="40"><div class="opts"><button data-send><kbd>↵</kbd>Send to family</button></div></div></div>
    <div class="opts">${opt(1, 'Share on X', 'data-share', 'go')}${opt(2, 'Play again', 'data-again')}</div>
    <p class="label copied" hidden></p></div>`, 'end');
  const note = ui.querySelector('.copied');
  const share = async (text, url) => {
    if (navigator.share) { try { await navigator.share(url ? { text, url } : { text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    await navigator.clipboard?.writeText(url ? `${text} ${url}` : text); note.hidden = false; note.textContent = 'Copied';
  };
  const send = () => {
    const w = ui.querySelector('#w'); if (!w.value.trim()) { w.placeholder = 'Pick your own word first'; return w.focus(); }
    share(`Our family word is "${w.value.trim()}". If anyone calls or texts as one of us asking for money, ask for it. Please don't post it anywhere.`);
  };
  ui.querySelector('[data-send]').onclick = send;
  ui.querySelector('#w').onkeydown = e => { if (e.key === 'Enter') send(); };
  ui.querySelector('[data-share]').onclick = () => window.open(`https://x.com/intent/post?text=${encodeURIComponent(`I checked ${checks} of ${T} calls in Gram's Night, a game about AI voice scams. Can you tell which calls are fake?`)}&url=${encodeURIComponent(`${SITE}/r/${checks}`)}`, '_blank', 'noopener');
  ui.querySelector('[data-again]').onclick = () => {
    onPorch = false; catIn(); dawnOn = false; rainK = 1; sunrise(false); document.body.classList.remove('dawn'); stand();
    $('.fridge').innerHTML = ''; $('.door').classList.remove('open'); $('.guest').classList.remove('in', 'step'); focusX = null; pose('walk');
    hideCard(); clearTimers(); begin();
  };
}

// on the title she rests in her armchair
june.x = june.to = OX + SPOT.chair[4]; sitting = true; juneEl.classList.add('away'); sitImg.hidden = false;
cam = target(); requestAnimationFrame(loop);
// the house shows once its own pictures are in, so nothing jumps into place
const shown = [$('.house'), sitImg, $('.door'), cat, desk].map(i => i.decode().catch(() => {}));
Promise.all(shown).then(() => { document.body.classList.add('loaded'); new Image().src = 'art/danny.webp'; ['vm-a', 'vm-b'].forEach(k => fetch(`voice/${k}.mp3`)); });
// everything else loads after the first paint, so nothing flashes later
const preloadRest = () => [...FRAMES.map(f => `art/june-${f}.webp`), 'art/june-sit.webp', 'art/desk-june.webp', 'art/june-phone.webp', 'art/june-relief.webp', 'art/june-upset.webp', 'art/scene-scammer.webp', 'art/street-dawn.webp', 'art/cat-awake.webp', ...['danny', 'emma', 'mark', 'bank'].map(k => `art/scene-${k}.webp`)].forEach(s => { new Image().src = s; });
(window.requestIdleCallback || setTimeout)(preloadRest);
// browsers only allow sound after a click, tap or key, so the first one anywhere starts the rain and music
const wake = () => { night(); removeEventListener('pointerdown', wake); removeEventListener('keydown', wake); };
addEventListener('pointerdown', wake); addEventListener('keydown', wake);
const go = startEl.querySelector('[data-go]');
go.onclick = coldOpen;
Promise.all(shown).then(() => {
  go.disabled = false; go.textContent = 'Play as Grandma June';
});

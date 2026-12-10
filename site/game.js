import { voice, robot, ringtone, ping, doorbell, night, step, pin, play, win, lose, mute } from './sound.js';
import { portrait, warm } from './burn.js';
warm(300, 376);

const SRC = {
  voice: ['FTC: scammers clone family voices with AI', 'https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes'],
  fbi: ['FBI: agree a secret family word', 'https://www.ic3.gov/PSA/2024/PSA241203'],
  spoof: ['FCC: caller ID can be faked', 'https://www.fcc.gov/consumers/guides/spoofing-and-caller-id'],
  code: ['FTC: never share a verification code', 'https://consumer.ftc.gov/consumer-alerts/2024/03/whats-verification-code-why-would-someone-ask-me-it'],
  gift: ['FTC: only scammers ask for gift cards', 'https://consumer.ftc.gov/consumer-alerts/2024/10/only-scammers-tell-you-buy-gift-card-pay-them'],
  ssa: ['SSA: Social Security never suspends your number', 'https://oig.ssa.gov/scam-alerts/2025-07-17-warning-issued-for-widespread-social-security-phone-scams/'],
};

// check: the main way to prove it (hints point here). also: other ways that work. call:<name> = their real number, card = the bank's number,
// web:ssa / web:bank = look it up on the laptop, chat = the family chat. stall: [reply when you say you'll call back, true if that gives the scam away]
// voiced/heard: the clip and words of whoever answers the real number. fell: what went wrong, for the end screen
const CALLS = [
  { key: 'danny-fake', push: ["Grandma??", "Please pick up, they're taking the car", "Grandma I'm scared. PLEASE"], bed: 'road', voiced: 'found-danny', by: 'Danny, at home', lost: 900, art: 'danny', who: 'Danny', via: 'phone', id: 'Grandson · new number', fake: true, family: true, src: ['voice', 'fbi'],
    line: 'Grandma, it\'s me, Danny. I\'m okay, but I crashed the car. They\'re towing it and I need $900 right now. Please don\'t tell Mom. Can you send it to the driver\'s Zelle?',
    ask: ['Send the $900', 'Danny was home all night. A scammer faked his voice with AI, using a video he posted.'],
    trap: ['Ask what his dog is called', 'Biscuit! Grandma, please, they\'re waiting.'],
    stall: ['No! Grandma, it has to be now. Please!', true],
    check: 'call:danny', also: ['chat'], heard: 'Grandma? Hey! I\'m at home watching the game. I didn\'t crash anything. Are you okay?',
    chat: 'Danny, 10 minutes ago: "Watching the game at home. Go Bears!"',
    word: '"Our what? Grandma, there\'s no time for games!" The line goes dead.',
    again: 'Grandma? Please, they\'re about to tow it!',
    why: 'A voice you know is not proof. Call them on the number you already have.',
    fell: 'You sent $900 to a fake Danny.' },
  { key: 'emma', voiced: 'found-emma', by: 'Emma, on her own phone', lost: 0, art: 'emma', who: 'Emma', via: 'laptop', id: 'Granddaughter · voice message', fake: false, family: true,
    line: 'Hi Grandma! I\'m $40 short for my concert ticket. Could you Venmo me? I\'ll pay you back Sunday, promise.',
    ask: ['Send the $40', 'It really was Emma. You were lucky this time.'],
    stall: ['Sure, Gran, no rush! Whenever you can.', false],
    check: 'call:emma', also: ['chat'], heard: 'Gran, it\'s me! Yes, that was me. Thank you, you\'re the best!',
    chat: 'Emma, this morning: "Concert on Friday!! Still $40 short lol"',
    word: '"Tugboat! Love you, Gran." It\'s really her. You send the $40.',
    again: 'Grandma? Did you get my message?',
    why: 'Checking takes ten seconds. Real family won\'t mind.',
    fell: 'You sent Emma $40 without checking. It was really her, but you couldn\'t know that.' },
  { key: 'mark', push: ["June??", "code pls, quick", "it runs out in 1 min!!"], voiced: 'found-mark', by: 'Mark, on his real number', lost: 0, art: 'mark', who: 'Mark Ruiz', via: 'laptop', id: 'Old friend · message', fake: true, src: ['code'],
    line: 'Hey June! Silly me, I sent my login code to your phone by mistake. Could you read it back to me? It just came through.',
    ask: ['Send him the code', 'That code was for your account. Whoever took over Mark\'s account now has yours too.'],
    trap: ['Reply "Is this really you?"', 'Yes it\'s me lol, hurry.'],
    stall: ['ok no worries, whenever you can :)', false],
    check: 'call:mark', also: ['chat'], heard: 'June! No, that wasn\'t me. My account got hacked this morning. Don\'t send anybody anything!',
    chat: 'Mark, this morning: "Someone hacked my account. Ignore any messages from me!"',
    again: 'June? The code, quick, it expires!',
    why: 'Never share a code sent to your phone. Not with anyone.',
    fell: 'You sent the code to whoever hacked Mark. Now they have your account too.' },
  { key: 'jim', push: ["June, are you there?", "The family is waiting. Please hurry.", "June, please. They have nothing tonight."], voiced: 'found-jim', by: 'Pastor Jim, on his real number', lost: 400, art: 'jim', who: 'Pastor Jim', via: 'laptop', id: 'Email from his real address', fake: true, src: ['gift'],
    line: 'June, I\'m in a meeting and can\'t talk long. A family from church lost everything in a fire. Could you buy four Apple gift cards, $100 each, and send me photos of the backs?',
    ask: ['Buy the gift cards', 'Someone had taken over Pastor Jim\'s email. The $400 was gone the moment you sent the card numbers.'],
    trap: ['Reply to the email to ask', 'Bless you, June. Please hurry.'],
    stall: ['Bless you. Tomorrow is fine, June.', false],
    check: 'call:jim', heard: 'June? There was no fire, thank God. Someone has been in my email all day. Please don\'t buy anything.',
    again: 'June, did you get the cards?',
    why: 'Only scammers ask to be paid in gift cards.',
    fell: 'You bought $400 of gift cards for a fake Pastor Jim.' },
  { key: 'ssa', push: ["FINAL NOTICE: your benefits stop today", "Call back now or face arrest"], bed: 'callcentre', by: 'ssa.gov, typed in yourself', lost: 0, art: 'ssa', who: 'Social Security', via: 'phone', id: 'Caller ID: SSA', fake: true, src: ['ssa'],
    line: 'This is the Social Security Administration. Your Social Security number has been suspended because of suspicious activity. Log in at the link I\'m sending you today, or your benefits will stop.',
    ask: ['Log in at his link', 'The site was fake. The scammer now has your Social Security number and password.'],
    trap: ['Ask for his badge number', 'Badge 4471. Now log in, Ma\'am.'],
    stall: ['Ma\'am, if you hang up, your benefits stop today.', true],
    check: 'web:ssa', heard: 'Your account is fine. Social Security never suspends numbers.',
    again: 'Ma\'am, your benefits stop today unless you log in.',
    why: 'Social Security never threatens to stop your benefits. Look it up yourself.',
    fell: 'You logged in on a fake Social Security site.' },
  { key: 'bank', push: ["Harbor Bank: URGENT, call us back", "Your account locks in 10 minutes"], bed: 'callcentre', voiced: 'found-bank', by: 'The real Harbor Bank', lost: 4800, art: 'bank', who: 'Harbor Bank', via: 'phone', id: 'Caller ID: Harbor Bank', fake: true, src: ['spoof', 'code'],
    line: 'Good evening, this is Mike from the Harbor Bank fraud team. We just stopped a $1,249 charge in Phoenix. I\'m texting you a code now. Read it back so I know it\'s you.',
    ask: ['Read him the code', 'The code let him into your account, and your savings went with him.'],
    trap: ['Ask him to confirm your address', 'Of course. 14 Alder Lane, Ma\'am. Now, the code?'],
    stall: ['Ma\'am, the code expires in two minutes. We must do this now.', true],
    check: 'card', also: ['web:bank'], heard: 'Harbor Bank, how can I help? No, we haven\'t called you tonight, and we\'d never ask you for a code. Your account is fine.',
    web: 'No charge in Phoenix. No fraud alert. Everything is normal.',
    again: 'Ma\'am, the code expires in two minutes.',
    why: 'Caller ID can be faked. Your bank will never ask you to read out a code.',
    fell: 'You read your code to a fake bank. They emptied your account.' },
  { key: 'bank-real', voiced: 'found-bankreal', by: 'Harbor Bank, the number on your card', lost: 0, art: 'bankrep', who: 'Harbor Bank', via: 'phone', id: 'Caller ID: Harbor Bank · automated', fake: false,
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
  mark: ['Mark Ruiz', '555-0119', 'June! Still on for bridge Thursday?'],
  jim: ['Pastor Jim', '555-0160', 'God bless, June. See you Sunday.'],
};
// where each check lives in the house, and how a hint says it
const WAY = { 'call:danny': 'book', 'call:mark': 'book', 'call:jim': 'book', 'call:emma': 'book', card: 'bag', 'web:ssa': 'laptop' };
const HINT = { book: 'Your address book has everyone\'s real number.', bag: 'Your bank\'s real number is on the back of your card, in your handbag.', laptop: 'You could look up Social Security yourself, on the laptop.' };

// house coordinates: the picture sits at (300, 60) in a 1300x720 world
const OX = 300, OY = 60;
const SPOT = {
  door: [69, 329, 56, 240, 150, 'Front door'], phone: [190, 412, 55, 48, 165, 'Phone'], bag: [245, 402, 50, 56, 250, 'Handbag'],
  book: [208, 510, 58, 30, 200, 'Address book'], chair: [355, 430, 125, 130, 410, 'Armchair'], laptop: [503, 410, 64, 46, 590, 'Laptop'],
  fridge: [675, 335, 78, 205, 770, 'Fridge'],
};
const SITE = 'https://who-is-at-the-door.pages.dev';
const $ = s => document.querySelector(s);
const ui = $('#ui'), topbar = $('#topbar'), hud = $('#hud'), goalEl = $('#goal'), world = $('#world'), juneEl = $('.june'), juneImg = juneEl.querySelector('img'), juneFade = juneEl.querySelector('.fade');
const arrow = $('.arrow'), sitImg = $('.sit'), titleEl = $('#title'), startEl = $('#start');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
const wait = ms => new Promise(r => setTimeout(r, ms));
const money = v => '$' + v.toLocaleString('en-US');
const WORDS = await fetch('voice/words.json').then(r => r.json()).catch(() => ({}));

let flipped = false, scam, n, checks, caught, hasWord, lost, log, phase = 'intro', cur, ringing, timers = [], clip, nextT, sitting = false, callT;
const later = (fn, ms) => timers.push(setTimeout(fn, ms));
const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

// ---- Grandma
const june = { x: OX + 160, to: OX + 160, v: 0, token: 0, done: null, pose: 'w2', frame: 0, ft: 0 };
const FRAMES = ['w1', 'w2', 'w3', 'w4'];
function walkTo(x) {
  x = Math.max(OX + 60, Math.min(OX + 920, x));
  june.to = x; hintX = null; const t = ++june.token;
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
  if (!(await walkTo(OX + SPOT.chair[4]))) return;
  sitting = true; juneEl.classList.add('away'); sitImg.hidden = false;
  // resting is how to skip the wait for the next call
  if (nextT) { clearHints(); clearTimeout(nextT); nextT = setTimeout(next, 2200); goal('You put your feet up.', CALLS[n]?.via === 'laptop' ? 'A message is on its way' : 'The phone will ring soon'); }
  else if (!cur?.answered) goal('You put your feet up for a minute.');
}
function stand() { if (!sitting) return; sitting = false; sitImg.hidden = true; juneEl.classList.remove('away'); }

// ---- camera and loop
let cam, focusX = null, hintX = null, last = 0, sub = null;
function target() {
  const wide = innerWidth >= 900, bars = !topbar.hidden;
  let topH = bars ? topbar.offsetHeight : phase === 'intro' ? titleEl.getBoundingClientRect().bottom + 6 : 44;
  let botH = !ui.hidden && !ui.classList.contains('end') ? ui.offsetHeight : phase === 'intro' ? innerHeight - startEl.getBoundingClientRect().top + 6 : wide ? 110 : 120;
  if (phase === 'end') { topH = 10; botH = (ui.querySelector('.col')?.offsetHeight ?? innerHeight * .5) + (wide ? 70 : 40); }
  const areaW = innerWidth, areaH = Math.max(150, innerHeight - topH - botH);
  // phones follow Grandma room by room instead of shrinking the whole house to fit
  let s = wide ? Math.min(areaW / 1060, areaH / 600) : Math.max(.36, Math.min(.9, areaH / 590));
  if (phase === 'end') s *= wide ? 1.15 : 1.2;
  const L = OX - 10, span = 1000 * s, fx = focusX ?? hintX ?? june.x;
  const x = areaW >= span ? (areaW - span) / 2 - L * s : Math.max(areaW - (L + 1000) * s, Math.min(-L * s, areaW / 2 - fx * s));
  const y = topH + areaH * (wide ? .5 : .44) - 360 * s;
  return { x, y, s };
}
const sky = $('#sky');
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
  const t = target(), k = RM ? 1 : 1 - Math.pow(.92, dt / 16.7);
  for (const q of ['x', 'y', 's']) cam[q] += (t[q] - cam[q]) * k;
  world.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.s})`;
  sky.style.transform = `translate(${cam.x * .04}px,0)`;
  drawRain(dt);
  karaoke(now);
  requestAnimationFrame(loop);
}

// rain behind the house: a far layer and a near layer, plus splashes where it hits the ground
const rc = $('#rain'), rg = rc.getContext('2d');
const drops = [...Array.from({ length: 220 }, () => [Math.random(), Math.random(), .5, .12, .7]), ...Array.from({ length: 110 }, () => [Math.random(), Math.random(), 1, .3, 1.3])];
const splashes = [];
function drawRain(dt) {
  const dpr = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight;
  if (rc.width !== W * dpr || rc.height !== H * dpr) { rc.width = W * dpr; rc.height = H * dpr; }
  rg.setTransform(dpr, 0, 0, dpr, 0, 0); rg.clearRect(0, 0, W, H);
  if (RM) return;
  const ground = cam.y + 655 * cam.s;
  for (const [layer, alpha] of [[.5, .12], [1, .3]]) {
    rg.beginPath(); rg.strokeStyle = `rgba(205,222,255,${alpha})`; rg.lineWidth = layer < 1 ? .7 : 1.3;
    for (const d of drops) {
      if (d[2] !== layer) continue;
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
const subHTML = text => `<p class="sub">${text.split(' ').map(w => `<span class="w">${esc(w)}</span>`).join(' ')}</p>`;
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
  goalEl.innerHTML = text ? `${esc(text)}${small ? `<small>${esc(small)}</small>` : ''}` : '';
  goalEl.classList.toggle('on', !!text);
}
function clearHints() { hintX = null; hintT.forEach(clearTimeout); hintT = []; Object.values(spots).forEach(s => s.classList.remove('hint')); arrow.hidden = true; }
function point(k) {
  const [x, y, w] = SPOT[k];
  Object.assign(arrow.style, { left: OX + x + w / 2 + 'px', top: OY + y - 98 + 'px' }); arrow.hidden = false; hintX = OX + x + w / 2;
}
function guide(mode) {
  clearHints();
  if (mode === 'ring') {
    goal(cur.via === 'phone' ? 'The phone is ringing.' : 'A message on the laptop.', n < 2 ? `Click the ${cur.via} to answer` : '');
    if (n < 2) point(cur.via); else hintT.push(setTimeout(() => point(cur.via), 7000));
  } else if (mode === 'check') {
    const way = WAY[cur.check];
    goal(`Is it really ${cur.who}?`, 'Find a way to check. Try things around the house.');
    const slow = n < 2 ? 1 : 2;
    hintT.push(setTimeout(() => ['book', 'bag', 'laptop', 'fridge'].forEach(k => spots[k].classList.add('hint')), 7000 * slow));
    hintT.push(setTimeout(() => { clearHints(); spots[way].classList.add('hint'); point(way); goal(`Is it really ${cur.who}?`, HINT[way]); }, 17000 * slow));
  } else if (mode === 'wait') {
    goal('A quiet moment.', 'Sit in the armchair to wait for the next call.');
    hintT.push(setTimeout(() => spots.chair.classList.add('hint'), 2500));
  } else if (mode === 'door') {
    goal('The doorbell. At this hour?', 'Click the front door'); point('door');
  }
}

// ---- hotspots
const spots = {};
for (const [k, [x, y, w, h, , label]] of Object.entries(SPOT)) {
  const b = document.createElement('button'); b.className = 'spot'; b.setAttribute('aria-label', label);
  Object.assign(b.style, { left: OX + x + 'px', top: OY + y + 'px', width: w + 'px', height: h + 'px' });
  b.innerHTML = `<i class="hit"></i><span class="tag">${label}</span>`;
  b.onclick = e => { e.stopPropagation(); use(k); };
  $('.spots').append(b); spots[k] = b;
}
world.addEventListener('click', e => {
  if (phase !== 'free' && phase !== 'epilogue') return;
  const r = world.getBoundingClientRect(); closeCard(); stand();
  walkTo((e.clientX - r.left) / cam.s).then(() => pose('walk'));
});
// rings in pairs, then gives up and shows as missed: it can still be answered
function alertSpot(k, label) {
  stopRinging();
  const s = spots[k]; s.classList.add('alert'); s.classList.remove('missed'); s.querySelector('.tag').textContent = label;
  const sound = k === 'laptop' ? ping : k === 'door' ? doorbell : ringtone;
  let rings = 0;
  const ring = () => {
    if (++rings <= (k === 'phone' ? 5 : 3)) return sound();
    clearInterval(ringing.iv); s.classList.add('missed'); s.querySelector('.tag').textContent = k === 'phone' ? 'Missed call' : k === 'door' ? 'Someone\'s waiting' : 'Unread message';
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
const clock = () => { const m = 40 + n * 9; return `${9 + Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} PM`; };
const callTop = s => `<p class="id">${esc(s.id)}<b>${esc(s.who)}</b></p><p class="t"><span>Call ${n + 1} of ${CALLS.length}</span></p>`;

let muted = false;
const muteBtn = $('#mute');
muteBtn.onclick = () => { muted = !muted; mute(muted); muteBtn.setAttribute('aria-pressed', muted); muteBtn.querySelector('span').textContent = muted ? 'Sound off' : 'Sound on'; };
const hudUpdate = () => {
  hud.innerHTML = n < CALLS.length ? `<span class="clock">${clock()}</span><span>Call <b>${n + 1}</b> of ${CALLS.length}</span>${lost ? `<span class="lost">${money(lost)} lost</span>` : ''}${caught ? `<span class="fridge-count">Caught: <b>${caught}</b></span>` : ''}` : '';
};

// keys: numbers pick, R hears it again, Enter carries on, Esc closes
addEventListener('keydown', e => {
  if (e.target.matches('input') || e.metaKey || e.ctrlKey || e.altKey) return;
  if (phase === 'intro' && e.key === 'Enter') return startEl.querySelector('[data-go]').click();
  if (ui.hidden) return;
  const k = e.key.toLowerCase();
  const b = k === 's' ? ui.querySelector('[data-skip]') : /^[1-9]$/.test(k) ? ui.querySelector(`[data-n="${k}"]`) : k === 'r' ? ui.querySelector('[data-replay]') : k === 'enter' ? ui.querySelector('[data-go]') : k === 'escape' ? ui.querySelector('[data-x]') : null;
  if (b && !(ui.classList.contains('call') && !ui.classList.contains('ready'))) { e.preventDefault(); b.click(); }
});

// ---- before the night: can you tell which voice is Danny?
function coldOpen() {
  night(); titleEl.classList.add('gone'); startEl.classList.add('gone'); phase = 'cold';
  const top = `<p class="id">Before the night starts<b>Two voicemails from Danny</b></p><p class="t"></p>`;
  const say = k => { clip?.pause(); ui.querySelectorAll('.sub .w').forEach(w => w.classList.remove('on')); clip = voice(`voice/vm-${k}.mp3`, 'line'); follow(ui.querySelector('.sub'), `vm-${k}`, clip); };
  bars(top, `<div class="inner"><div class="body">
    <p class="label">Listen to both</p>
    ${subHTML('Hi Grandma, it\'s Danny. Just calling to say hi. Call me back when you get this. Love you!')}
    <div class="opts">${opt(1, '▶ Play A', 'data-vm="a"')}${opt(2, '▶ Play B', 'data-vm="b"')}</div>
    <p class="label">Which one is really Danny?</p>
    <div class="opts">${opt(3, 'A is Danny', 'data-pick')}${opt(4, 'B is Danny', 'data-pick')}${opt(5, 'Neither', 'data-pick="none"')}<button class="quiet" data-skip><kbd>S</kbd>Skip</button></div></div></div>`, 'panel');
  ui.querySelectorAll('[data-vm]').forEach(b => b.onclick = () => say(b.dataset.vm));
  ui.querySelector('[data-skip]').onclick = begin;
  ui.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => {
    clip?.pause(); const right = b.dataset.pick === 'none';
    bars(top, `<div class="inner"><div class="body">
      <h2 tabindex="-1" class="verdict ${right ? 'good-v' : 'meh-v'}">${right ? 'Right. Neither.' : 'Neither was Danny.'}</h2>
      <p class="sub">An AI made both from a few seconds of his voice. Every voice you hear tonight was made the same way.</p>
      <p class="why">You can't trust a voice. So tonight, before you send anything, you check.</p>
      <div class="opts"><button class="go" data-go><kbd>Enter</kbd>Start the night</button></div></div></div>`, 'panel');
    ui.querySelector('[data-go]').onclick = begin;
  });
}

// ---- after the last call: switch sides and build a scam yourself
const FLIP = {
  who: [['Her grandson Danny', 'Grandma, it\'s me, Danny. I\'m in trouble.', 'danny'], ['Her bank', 'This is the Harbor Bank fraud team. There\'s a problem with your account.', 'bank'], ['Her old friend Mark', 'Hey June! It\'s Mark. I need a quick favor.', 'mark']],
  rush: [['"It has to be right now"', 'It has to be right now.'], ['"Don\'t tell anyone"', 'Please don\'t tell anyone about this.'], ['"You have two minutes"', 'You only have two minutes.']],
  pay: [['Send money by Zelle', 'Send it by Zelle.'], ['Buy gift cards', 'Buy gift cards and send me the numbers.'], ['Read out a code', 'Read me the code we just texted you.']],
};
function flip() {
  flipped = true; phase = 'busy'; goal('');
  const top = `<p class="id">Switch sides<b>You are the scammer</b></p><p class="t"></p>`, picks = [];
  const steps = [['who', 'Who will you pretend to be?'], ['rush', 'How will you rush her?'], ['pay', 'How should she pay you?']];
  const step = i => {
    if (i === steps.length) return call();
    const [k, q] = steps[i];
    bars(top, `<div class="inner"><div class="body">
      ${i === 0 ? '<p class="sub">You\'ve seen every trick tonight. Now build a scam of your own and try it on Grandma June.</p>' : `<p class="sub">${picks.map(p => esc(p[1])).join(' ')}</p>`}
      <p class="label">${q}</p>
      <div class="opts">${FLIP[k].map((o, j) => opt(j + 1, esc(o[0]), `data-f="${j}"`)).join('')}</div></div></div>`, 'panel');
    ui.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { picks.push(FLIP[k][+b.dataset.f]); step(i + 1); });
  };
  const call = async () => {
    const as = picks[0][2], real = CALLS.find(c => c.key === (as === 'danny' ? 'danny-fake' : as));
    bars(top, `<div class="inner"><div class="body"><p class="label">Your call to Grandma June</p>
      <p class="sub">${picks.map(p => esc(p[1])).join(' ')}</p></div></div>`, 'panel');
    await walkTo(OX + SPOT.phone[4]); pose('phone'); juneEl.classList.remove('left'); ringtone(); await wait(3200);
    play('hangup', { vol: .8 }); await wait(700);
    bars(top, `<div class="inner"><div class="body">
      <h2 tabindex="-1" class="verdict bad-v">Your scam failed.</h2>
      <p class="label">She hung up and called ${as === 'bank' ? 'the number on her card' : `${as === 'danny' ? 'Danny' : 'Mark'}'s real number`}</p>
      ${subHTML(real.heard)}
      <p class="why">Every scam uses the same tricks: someone you trust, a rush, and a strange way to pay. Spot them, and you can beat any scam.</p>
      <div class="opts"><button class="go" data-go><kbd>Enter</kbd>Carry on</button><button class="quiet" data-replay><kbd>R</kbd>Hear it again</button></div></div></div>`, 'panel');
    const say = () => { clip?.pause(); ui.querySelectorAll('.sub .w').forEach(w => w.classList.remove('on')); clip = voice(`voice/${real.voiced}.mp3`, 'line'); follow(ui.querySelector('.sub'), real.voiced, clip); };
    say(); ui.querySelector('[data-replay]').onclick = say;
    ui.querySelector('[data-go]').onclick = () => { clip?.pause(); hideCard(); pose('walk'); phase = 'free'; nextT = setTimeout(next, 1500); };
  };
  step(0);
}

// ---- the night
function begin() {
  clip?.pause(); hideCard(); flipped = false;
  night(); titleEl.classList.add('gone'); startEl.classList.add('gone'); document.body.classList.add('playing');
  n = checks = caught = lost = 0; log = []; hasWord = false; phase = 'free'; hudUpdate();
  goal('You are Grandma June. A quiet night at home.', 'Click anywhere to walk. Click things to use them.');
  Object.values(spots).forEach(s => s.classList.add('peek')); setTimeout(() => Object.values(spots).forEach(s => s.classList.remove('peek')), 3500);
  nextT = setTimeout(next, 6500);
}

function next() {
  nextT = null; hudUpdate();
  if (n >= CALLS.length) return flipped ? epilogue() : flip();
  cur = { ...CALLS[n], answered: false, trapped: false };
  alertSpot(cur.via, cur.via === 'phone' ? 'Ringing' : 'New message');
  guide('ring');
}

function callOpts() {
  const acts = [['ask', cur.ask[0]], ...(cur.trap && !cur.trapped ? [['trap', cur.trap[0]]] : []), ...(hasWord && cur.family ? [['word', 'Ask for the family word']] : []),
    ...(cur.stall && !cur.stalled ? [['stall', cur.via === 'phone' ? 'Say you\'ll call back later' : 'Reply "Can it wait till tomorrow?"']] : []),
    ['hang', cur.via === 'phone' ? 'Hang up' : 'Close it']];
  cur.order ??= shuffle(['ask', 'trap', 'word', 'stall', 'hang']);
  return cur.order.map(k => acts.find(a => a[0] === k)).filter(Boolean).map(([k, t], i) => opt(i + 1, esc(t), `data-k="${k}"`)).join('') + '<button class="quiet" data-replay><kbd>R</kbd>Hear it again</button>';
}
function wireCall() {
  ui.querySelectorAll('[data-k]').forEach(b => b.onclick = () => act(b.dataset.k));
  ui.querySelector('[data-replay]').onclick = () => speak(cur.lastKey, true);
}
// plays a caller's line and lets the subtitles follow it
function speak(key, replay) {
  clip?.pause();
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
    ${subHTML(first ? cur.line : cur.again)}
    <div class="replies">${cur.justRedialed ? '<p class="nudge">You called back the number that rang, and reached the same caller. Caller ID can be faked: use a number you already have.</p>' : ''}</div>
    <p class="label">What do you do?</p>
    <div class="opts">${callOpts()}</div></div></div>`, 'call');
  clearInterval(callT); callT = setInterval(() => { const s = Math.floor((Date.now() - start) / 1000), el = topbar.querySelector('.tm'); if (el) el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 1000);
  portrait(ui.querySelector('.portrait'), `art/${cur.art}.webp`);
  cur.justRedialed = false;
  speak(first ? cur.key : `again-${cur.key}`);
  wireCall();
  setTimeout(() => ui.classList.add('ready'), first ? 1500 : 300);
  phase = 'call';
}

function act(k) {
  if (k === 'ask') return resolve(false, cur.ask[0], cur.ask[1]);
  if (k === 'word') return resolve(true, 'Asked for the family word', cur.word);
  if (k === 'stall') {
    cur.stalled = true;
    const [reply, tell] = cur.stall;
    // a scammer can't wait: the pressure gives them away
    if (tell) { cur.whyNow = 'Real family and real banks can always wait. A caller who can\'t is a scammer.'; return resolve(true, 'Said you\'d call back later', reply, false, cur.who); }
    ui.querySelector('.replies').innerHTML = `<p class="reply"><b>${esc(cur.who)}</b>${esc(reply)}</p><p class="nudge">${cur.fake ? 'They\'re happy to wait. That still doesn\'t prove who they are.' : 'Real people can wait. Still, check before you pay.'}</p>`;
    ui.classList.add('trapped'); ui.querySelector('.opts').innerHTML = callOpts(); wireCall();
    return;
  }
  if (k === 'trap') {
    cur.trapped = true; ui.classList.add('trapped');
    ui.querySelector('.replies').innerHTML = `<p class="reply"><b>${esc(cur.who)}</b>${esc(cur.trap[1])}</p><p class="nudge">That proves nothing. Scammers can find things like that online.</p>`;
    ui.querySelector('.opts').innerHTML = callOpts(); wireCall();
    return;
  }
  // hung up: free to check, and they will call back
  clip?.pause(); clearInterval(callT); phase = 'free'; hideCard(); pose('walk');
  if (cur.via === 'phone') play('hangup', { vol: .8 });
  guide('check');
  const back = () => { if (!cur || !cur.answered) return; if (phase !== 'free' || ringing || !ui.hidden) return later(back, 6000); alertSpot(cur.via, cur.via === 'phone' ? 'Ringing again' : 'Another message'); };
  later(back, Math.max(18000, 32000 - n * 2500));
  (cur.push || []).forEach((t, i) => later(() => bubble(cur.via, t, i), 7000 + i * Math.max(5000, 8000 - n * 600)));
}

// a call to a real number
async function dial(who) {
  phase = 'busy'; stand();
  const name = who === 'bank' ? 'Harbor Bank' : BOOK[who][0], num = who === 'bank' ? '1-800-555-0100' : BOOK[who][1];
  const top = `<p class="id">${who === 'bank' ? 'The number on your card' : 'From your address book'}<b>${name}</b></p><p class="t">${num}</p>`;
  bars(top, `<div class="inner"><div class="body"><p class="label">Calling</p><p class="sub">Ringing…</p></div></div>`, 'panel');
  await walkTo(OX + SPOT.phone[4]); pose('phone'); juneEl.classList.remove('left');
  play('pickup', { vol: .5 }); await wait(400); play('dial', { vol: .6 }); await wait(2900);
  if (cur && cur.answered && cur.check === (who === 'bank' ? 'card' : 'call:' + who)) return resolve(true, who === 'bank' ? 'Called the number on your card' : `Called ${name}'s real number`, cur.heard, true);
  phase = 'free';
  bars(top, `<div class="inner"><div class="body"><p class="sub">${esc(who === 'bank' ? 'Harbor Bank. Everything looks normal on your account.' : BOOK[who][2])}</p>
    ${cur?.answered ? `<p class="nudge">That doesn't tell you who just called. Call the person they said they were.</p>` : ''}
    <div class="opts">${opt(1, 'Hang up', 'data-x')}</div></div></div>`, 'panel');
  ui.querySelector('[data-x]').onclick = () => { hideCard(); pose('walk'); play('hangup', { vol: .7 }); };
}

async function use(k) {
  if (phase === 'busy' || phase === 'intro' || phase === 'end' || phase === 'call') return;
  if (phase === 'epilogue' && k === 'door') return openDoor();
  closeCard();
  if (ringing?.k === k && cur && phase === 'free') return answer();
  if (k === 'chair') return sit();
  stand();
  if (!(await walkTo(OX + SPOT[k][4]))) return;
  pose('walk');
  play({ book: 'page', bag: 'bag', fridge: 'note' }[k], { vol: .8 });
  const top = (a, b, c = '') => `<p class="id">${a}<b>${b}</b></p><p class="t">${c}</p>`;
  const redial = k === 'phone' && cur?.answered && cur.via === 'phone' && cur.fake && !cur.redialed;
  if (k === 'book' || k === 'phone') {
    bars(top('Your real numbers', 'Address book'), `<div class="inner"><div class="body"><p class="label">Who do you call?</p>
      <div class="opts">${Object.entries(BOOK).map(([id, [nm, num]], i) => opt(i + 1, `${nm} <span class="num">${num}</span>`, `data-c="${id}"`)).join('')}${redial ? opt(5, 'Call back the number that just rang', 'data-redial') : ''}${CLOSE}</div></div></div>`, 'panel');
    ui.querySelectorAll('[data-c]').forEach(b => b.onclick = () => dial(b.dataset.c));
    ui.querySelector('[data-redial]')?.addEventListener('click', async () => {
      phase = 'busy'; await walkTo(OX + SPOT.phone[4]); pose('phone'); play('pickup', { vol: .5 }); await wait(400); play('dial', { vol: .6 }); await wait(2200);
      cur.redialed = cur.justRedialed = true; answer();
    });
  } else if (k === 'bag') {
    bars(top('In your handbag', 'Your bank card'), `<div class="inner"><div class="body"><div class="card-back"><i></i><b>Harbor Bank</b>Questions or fraud? Call the number on this card: <span class="nw">1-800-555-0100</span></div>
      <div class="opts">${opt(1, 'Call the number on the card', 'data-call')}${CLOSE}</div></div></div>`, 'panel');
    ui.querySelector('[data-call]').onclick = () => dial('bank');
  } else if (k === 'laptop') {
    bars(top('Your laptop', 'What do you look up?'), `<div class="inner"><div class="body">
      <div class="opts">${opt(1, 'The family chat', 'data-site="chat"')}${opt(2, 'Your bank account', 'data-site="web:bank"')}${opt(3, 'ssa.gov', 'data-web data-site="web:ssa"')}${CLOSE}</div></div></div>`, 'panel');
    const LOOK = {
      chat: ['Family chat', 'Opened the family chat', 'Nothing new from anyone tonight.'],
      'web:bank': ['harborbank.com', 'Checked your bank account yourself', 'Everything looks normal.'],
      'web:ssa': ['ssa.gov', 'Looked it up yourself on ssa.gov', 'Your account is fine.'],
    };
    ui.querySelectorAll('[data-site]').forEach(b => b.onclick = async () => {
      const id = b.dataset.site, [title, picked, plain] = LOOK[id];
      play('typing', { vol: .8 }); phase = 'busy'; await wait(1100);
      if (cur?.answered && (cur.check === id || cur.also?.includes(id)))
        return resolve(true, picked, id === 'web:ssa' ? cur.heard : id === 'chat' ? cur.chat : cur.web, false, title);
      phase = 'free';
      bars(top('Your laptop', title), `<div class="inner"><div class="body"><p class="sub">${plain}</p>
        ${cur?.answered ? `<p class="nudge">That doesn't tell you who just ${cur.via === 'phone' ? 'called' : 'wrote'}. Try another way.</p>` : ''}
        <div class="opts">${CLOSE}</div></div></div>`, 'panel');
      ui.querySelector('[data-x]').onclick = () => hideCard();
    });
  } else if (k === 'fridge') {
    hasWord = true;
    bars(top('On the fridge', 'A note'), `<div class="inner"><div class="body"><div class="note">Our family word<b>tugboat</b>Never post it anywhere.</div>
      <p class="why">If a caller says they're family, ask them for it.</p><div class="opts">${CLOSE}</div></div></div>`, 'panel');
  } else if (k === 'door') { goal('Nobody there. Just rain.', goalNow[1]); return; }
  ui.querySelector('[data-x]')?.addEventListener('click', () => hideCard());
}

function resolve(good, picked, out, voiced, saidBy) {
  stopRinging(); clearTimers(); clearHints(); clearInterval(callT); phase = 'busy';
  const s = cur, real = !s.fake;
  if (good) checks++;
  if (!good && !real) lost += s.lost;
  log.push([s.art, good ? 'good' : real ? 'meh' : 'bad', s.who, s.fell, s.why]);
  const verdict = good ? (real ? `It really was ${s.who}.` : 'Scammer caught!') : real ? 'Lucky guess.' : 'You got scammed.';
  const tone = good ? 'good' : real ? 'meh' : 'bad';
  const by = voiced || out === s.heard ? s.by : saidBy;
  const quote = `${by ? `<p class="label">${esc(by)}</p>` : ''}${voiced ? subHTML(out) : `<p class="sub">${esc(out)}</p>`}`;
  bars(callTop(s), `<div class="inner"><canvas class="portrait" width="300" height="376"></canvas><div class="body">
    <p class="label">${esc(picked)}</p>
    <h2 tabindex="-1" class="verdict">${verdict}</h2>
    ${good && s.fake && !caught ? '<p class="label">Their photo goes on your fridge, with every scammer you catch</p>' : ''}
    ${quote}
    ${!good && !real && s.lost ? `<p class="cost">${money(s.lost)} gone</p>` : ''}
    <p class="why">${s.whyNow || s.why}</p>
    <div class="opts"><button class="go" data-go><kbd>Enter</kbd>Carry on</button>${voiced ? '<button class="quiet" data-replay><kbd>R</kbd>Hear it again</button>' : ''}
    ${s.src ? `<p class="src">Sources ${s.src.map(k => `<a href="${SRC[k][1]}" target="_blank" rel="noopener">${SRC[k][0].split(':')[0]}</a>`).join(' · ')}</p>` : ''}</div></div></div>`, `result ${tone}${s.fake ? ' burning' : ''}`);
  const p = portrait(ui.querySelector('.portrait'), `art/${s.art}.webp`);
  if (voiced) {
    const say = () => { clip?.pause(); clip = voice(`voice/${s.voiced}.mp3`, 'line'); ui.querySelectorAll('.sub .w').forEach(w => w.classList.remove('on')); follow(ui.querySelector('.sub'), s.voiced, clip); };
    setTimeout(say, s.fake ? 1400 : 0); ui.querySelector('[data-replay]').onclick = say;
  }
  setTimeout(() => (good ? win : real ? () => {} : lose)(), good ? 1700 : 900);
  if (s.fake) { setTimeout(() => { robot(scam); p.burn(good); play('static', { vol: .6 }); }, good ? 250 : 700); if (good) setTimeout(() => toFridge(s.art, ui.querySelector('.portrait')), 1900); }
  ui.querySelector('[data-go]').onclick = () => {
    p.stop(); clip?.pause(); n++; cur = null; phase = 'free'; hideCard(); pose('walk'); hudUpdate();
    if (n >= CALLS.length) { goal(''); nextT = setTimeout(next, 2500); return; }
    guide('wait'); nextT = setTimeout(next, 9000);
  };
}

function toFridge(art, from) {
  caught++; hudUpdate();
  const i = caught - 1, rot = [-8, 7, -4, 10, -11][i % 5];
  const m = document.createElement('div'); m.className = 'mask';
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
  phase = 'epilogue'; cur = null;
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
  end();
}

async function end() {
  phase = 'busy'; hud.innerHTML = ''; goal('');
  await walkTo(OX + 810); juneEl.classList.remove('left'); pose('proud');
  phase = 'end'; focusX = OX + 760;
  await wait(700);
  const T = CALLS.length, missed = log.filter(l => l[1] !== 'good');
  const line = checks === T ? 'You checked every call. That is exactly what to do.' : checks >= 5 ? 'Good night\'s work. The calls below are the ones to learn from.' : 'Most calls went unchecked. Here is what to do next time.';
  bars('', `<div class="col"><p class="label">The night is over</p>
    <p class="big" tabindex="-1">${checks} <i>of</i> ${T}</p>
    <p class="caption">calls checked</p>
    <div class="recap">${log.map(([a, t, w]) => `<span class="${t}" title="${esc(w)}" style="background-image:url(art/${a}.webp)"></span>`).join('')}</div>
    <p class="stats"><span>${caught} ${caught === 1 ? 'scammer' : 'scammers'} caught</span>${lost ? `<span class="lost">${money(lost)} lost</span>` : ''}</p>
    <p class="rule">${line}</p>
    ${missed.length ? `<ul class="missed">${missed.map(([a, t, w, fell, why]) => `<li class="${t}"><i style="background-image:url(art/${a}.webp)"></i><p><b>${esc(fell)}</b>${why}</p></li>`).join('')}</ul>` : ''}
    <p class="why">If anyone asks for money, a code or secrecy, hang up and check another way.</p>
    <div class="word"><label for="w">Pick a family word for your own family. Never post it anywhere.</label>
      <div class="row"><input id="w" placeholder="tugboat" autocomplete="off" spellcheck="false" maxlength="40"><div class="opts"><button data-send><kbd>↵</kbd>Send to family</button></div></div></div>
    <div class="opts">${opt(1, 'Share my score', 'data-share', 'go')}${opt(2, 'Play again', 'data-again')}</div>
    <p class="label copied" hidden></p></div>`, 'end');
  const note = ui.querySelector('.copied');
  const share = async (text, url) => {
    if (navigator.share) { try { await navigator.share(url ? { text, url } : { text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    await navigator.clipboard?.writeText(url ? `${text} ${url}` : text); note.hidden = false; note.textContent = 'Copied';
  };
  const send = () => share(`Our family word is "${ui.querySelector('#w').value.trim() || 'tugboat'}". If anyone calls or texts as one of us asking for money, ask for it. Please don't post it anywhere.`);
  ui.querySelector('[data-send]').onclick = send;
  ui.querySelector('#w').onkeydown = e => { if (e.key === 'Enter') send(); };
  ui.querySelector('[data-share]').onclick = () => share(`I played Grandma June and checked ${checks} of ${T} calls. Who's calling yours?`, `${SITE}/r/${checks}`);
  ui.querySelector('[data-again]').onclick = () => {
    $('.fridge').innerHTML = ''; $('.door').classList.remove('open'); $('.guest').classList.remove('in', 'step'); focusX = null; pose('walk');
    hideCard(); clearTimers(); begin();
  };
}

// preload the walk frames and the other poses so nothing flashes
[...FRAMES.map(f => `art/june-${f}.webp`), 'art/june-sit.webp', 'art/june-phone.webp', 'art/june-proud.webp'].forEach(s => { new Image().src = s; });
// browsers only allow sound after a click, tap or key, so the first one anywhere starts the rain and music
const wake = () => { night(); removeEventListener('pointerdown', wake); removeEventListener('keydown', wake); };
addEventListener('pointerdown', wake); addEventListener('keydown', wake);
const go = startEl.querySelector('[data-go]');
go.onclick = coldOpen;
Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => i.onload = i.onerror = r))).then(() => {
  cam = target(); requestAnimationFrame(loop);
  go.disabled = false; go.textContent = 'Play as Grandma June';
});

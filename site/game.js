import { voice, robot, ringtone, ping, doorbell, rain as rainSound, step, pin } from './sound.js';
import { portrait } from './burn.js';

const SRC = {
  voice: ['FTC: scammers clone family voices with AI', 'https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes'],
  fbi: ['FBI: agree a secret family word', 'https://www.ic3.gov/PSA/2024/PSA241203'],
  spoof: ['FCC: caller ID can be faked', 'https://www.fcc.gov/consumers/guides/spoofing-and-caller-id'],
  code: ['FTC: never share a verification code', 'https://consumer.ftc.gov/consumer-alerts/2024/03/whats-verification-code-why-would-someone-ask-me-it'],
  gift: ['FTC: only scammers ask for gift cards', 'https://consumer.ftc.gov/consumer-alerts/2024/10/only-scammers-tell-you-buy-gift-card-pay-them'],
  ssa: ['SSA: Social Security never suspends your number', 'https://oig.ssa.gov/scam-alerts/2025-07-17-warning-issued-for-widespread-social-security-phone-scams/'],
};

// check: what actually proves it. call:<name> = ring their real number, card = the bank's number, web:ssa = look it up yourself
const CALLS = [
  { key: 'danny-fake', art: 'danny', who: 'Danny', via: 'phone', id: 'Grandson · calling from a new number', fake: true, family: true, src: ['voice', 'fbi'],
    line: 'Grandma, it\'s me, Danny. I\'m okay, but I crashed the car. They\'re towing it and I need $900 right now. Please don\'t tell Mom. Can you send it to the driver\'s Zelle?',
    ask: ['Send the $900', 'Danny was home all night. Someone copied his voice from a video he posted.'],
    trap: ['Ask what his dog is called', '"Biscuit! Grandma, please, they\'re waiting."'],
    check: 'call:danny', found: 'Danny picks up at home. "Grandma? I\'m watching the game."',
    word: '"Our what? Grandma, there\'s no time for games!" The line goes dead.',
    again: '"Grandma? Please, they\'re about to tow it!"',
    why: 'A voice you know isn\'t proof any more. Call the number you already have.' },
  { key: 'emma', art: 'emma', who: 'Emma', via: 'laptop', id: 'Granddaughter · voice message', fake: false, family: true,
    line: 'Hi Grandma! I\'m $40 short for my concert ticket. Could you Venmo me? I\'ll pay you back Sunday, promise.',
    ask: ['Send the $40', 'It really was Emma. This time you got lucky.'],
    check: 'call:emma', found: 'Emma picks up on the first ring. "Gran, it\'s me! Thank you!" You send the $40.',
    word: '"Tugboat! Love you, Gran." It really is Emma. You send the $40.',
    again: '"Grandma? Did you get my message?"',
    why: 'Checking real family takes ten seconds. They won\'t mind.' },
  { key: 'bank', art: 'bank', who: 'Harbor Bank', via: 'phone', id: 'Caller ID: Harbor Bank', fake: true, src: ['spoof', 'code'],
    line: 'Good evening, this is Mike from the Harbor Bank fraud team. We just stopped a $1,249 charge in Phoenix. I\'m texting you a code now. Read it back so I know it\'s you.',
    ask: ['Read him the code', 'The code let him into your account, and your savings went with him.'],
    trap: ['Ask him to confirm your address', 'He reads it out perfectly. Scammers buy those details.'],
    check: 'card', found: 'The real Harbor Bank answers. No charge was stopped, and nobody from the bank called.',
    again: '"Ma\'am, the code expires in two minutes."',
    why: 'Caller ID can show any number. Your bank will never ask you to read out a code.' },
  { key: 'mark', art: 'mark', who: 'Mark Ruiz', via: 'laptop', id: 'Old friend · message', fake: true, src: ['code'],
    line: 'Hey June! Silly me, I sent my login code to your phone by mistake. Could you read it back to me? It just came through.',
    ask: ['Send him the code', 'That code was for your account. Whoever took over Mark\'s account now has yours too.'],
    trap: ['Reply "Is this really you?"', '"Yes it\'s me lol, hurry." The reply came from whoever has his account.'],
    check: 'call:mark', found: 'Mark answers, baffled. "June, my account got hacked this morning!"',
    again: '"June? The code, quick, it expires!"',
    why: 'A code sent to your phone unlocks your account. Never give it to anyone.' },
  { key: 'jim', art: 'jim', who: 'Pastor Jim', via: 'laptop', id: 'Email from his real address', fake: true, src: ['gift'],
    line: 'June, I\'m in a meeting and can\'t talk long. A family from church lost everything in a fire. Could you buy four $100 Apple gift cards and send me photos of the backs?',
    ask: ['Buy the gift cards', '$400 gone the moment you sent the numbers. Someone had taken over Pastor Jim\'s email.'],
    trap: ['Reply to the email to ask', '"Bless you, June. Please hurry." The reply comes from whoever has his email.'],
    check: 'call:jim', found: 'Pastor Jim picks up. There was no fire. He has been locked out of his email all day.',
    again: '"June, did you get the cards?"',
    why: 'Anyone who asks to be paid in gift cards is a scammer.' },
  { key: 'ssa', art: 'ssa', who: 'Social Security', via: 'phone', id: 'Caller ID: SSA', fake: true, src: ['ssa'],
    line: 'This is the Social Security Administration. Your Social Security number has been suspended because of suspicious activity. Log in at the link I\'m sending you today, or your benefits will stop.',
    ask: ['Log in at his link', 'The site was a copy. He now has your Social Security number and password.'],
    trap: ['Ask for his badge number', 'He gives one straight away. Anyone can make one up.'],
    check: 'web:ssa', found: 'On ssa.gov, typed in herself, Grandma\'s account is fine. Social Security never suspends numbers.',
    again: '"Ma\'am, your benefits stop today unless you log in."',
    why: 'Social Security will never threaten to suspend your number.' },
];
const BOOK = {
  danny: ['Danny', '555-0142', '"Hey Grandma! All good?"'],
  emma: ['Emma', '555-0187', '"Hi Gran! Can\'t talk, I\'m at Sophie\'s."'],
  mark: ['Mark Ruiz', '555-0119', '"June! Still on for bridge Thursday?"'],
  jim: ['Pastor Jim', '555-0160', '"God bless, June. See you Sunday."'],
};
const HINT = { 'call:danny': 'Grandma keeps everyone\'s real number in her address book.', 'call:mark': 'Grandma keeps everyone\'s real number in her address book.', 'call:jim': 'Grandma keeps everyone\'s real number in her address book.', 'call:emma': 'Grandma keeps everyone\'s real number in her address book.', card: 'Her bank\'s real number is on the back of her card.', 'web:ssa': 'She could look up Social Security herself, on the laptop.' };

// house coordinates: the picture sits at (300, 60) in a 1300x720 world
const OX = 300, OY = 60;
const SPOT = {
  door: [69, 329, 56, 240, 150, 'Front door'], phone: [190, 412, 55, 48, 165, 'Phone'], bag: [245, 402, 50, 56, 250, 'Handbag'],
  book: [208, 510, 58, 30, 200, 'Address book'], chair: [355, 430, 125, 130, 470, 'Armchair'], laptop: [503, 410, 64, 46, 590, 'Laptop'],
  fridge: [675, 335, 78, 205, 770, 'Fridge'],
};
const SITE = 'https://who-is-at-the-door.pages.dev';
const $ = s => document.querySelector(s);
const ui = $('#ui'), hud = $('#hud'), cap = $('#cap'), world = $('#world'), juneEl = $('.june'), juneImg = juneEl.querySelector('img');
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
const wait = ms => new Promise(r => setTimeout(r, ms));

let n, checks, caught, hasWord, phase, cur, ringing, timers = [], clip;
const later = (fn, ms) => timers.push(setTimeout(fn, ms));
const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

// ---- Grandma
const june = { x: OX + 200, to: OX + 200, token: 0, done: null };
function walkTo(x) {
  x = Math.max(OX + 60, Math.min(OX + 920, x));
  june.to = x; const t = ++june.token;
  return new Promise(r => { june.done = () => r(t === june.token); if (Math.abs(x - june.x) < 4) june.done(); });
}
const pose = p => { juneImg.src = `art/june-${p}.webp`; };

// ---- camera and loop
let cam = { x: 0, y: 0, s: 1 }, tilt = { x: 0, y: 0 }, focusX = null, lastStep = 0;
function target() {
  const wide = innerWidth >= 900, open = !ui.hidden;
  const areaW = wide && open ? innerWidth - 390 - innerWidth * .05 - 30 : innerWidth;
  const sheet = !wide && open ? ui.offsetHeight + 30 : 0, top = wide ? 0 : 40;
  const areaH = innerHeight - sheet - top;
  // phones follow Grandma room by room instead of shrinking the whole house to fit
  let s = wide ? Math.min(areaW / 1060, areaH / 640) : Math.max(.42, Math.min(.8, areaH / 620));
  if (phase === 'end') s *= wide ? 1.7 : 1.3;  // close in on the fridge
  // show the whole house when it fits, otherwise follow Grandma
  const L = OX - 10, span = 1000 * s, fx = focusX ?? june.x;
  const x = areaW >= span ? (areaW - span) / 2 - L * s : Math.max(areaW - (L + 1000) * s, Math.min(-L * s, areaW / 2 - fx * s));
  const y = top + areaH / 2 - (phase === 'end' ? 430 : 390) * s;
  return { x, y, s };
}
const sky = $('#sky');
function loop(now) {
  const dx = june.to - june.x;
  if (Math.abs(dx) > 1.5) {
    june.x += Math.sign(dx) * Math.min(Math.abs(dx), 4.2);
    juneEl.classList.add('walking'); juneEl.classList.toggle('left', dx < 0);
    if (now - lastStep > 330) { step(); lastStep = now; }
  } else if (juneEl.classList.contains('walking')) { june.x = june.to; juneEl.classList.remove('walking'); june.done?.(); }
  juneEl.style.left = june.x + 'px';
  const t = target();
  for (const k of ['x', 'y', 's']) cam[k] += (t[k] - cam[k]) * .08;
  world.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.s}) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`;
  sky.style.transform = `translate(${cam.x * .06}px,${tilt.y * 4}px)`;
  drawRain();
  requestAnimationFrame(loop);
}
addEventListener('pointermove', e => { tilt.x = (e.clientX / innerWidth - .5) * 3; tilt.y = (e.clientY / innerHeight - .5) * -2; });

// rain behind the house
const rc = $('#rain'), rg = rc.getContext('2d'), drops = Array.from({ length: 160 }, () => [Math.random(), Math.random(), .6 + Math.random() * .8]);
function drawRain() {
  if (rc.width !== innerWidth) { rc.width = innerWidth; rc.height = innerHeight; }
  rg.clearRect(0, 0, rc.width, rc.height); rg.strokeStyle = 'rgba(200,220,255,.35)'; rg.lineWidth = 1.2; rg.beginPath();
  for (const d of drops) {
    d[1] += .012 * d[2]; if (d[1] > 1.05) { d[1] = -.05; d[0] = Math.random(); }
    const x = d[0] * rc.width, y = d[1] * rc.height; rg.moveTo(x, y); rg.lineTo(x - 3, y + 16 * d[2]);
  }
  rg.stroke();
}

// ---- hotspots
const spots = {};
for (const [k, [x, y, w, h, , label]] of Object.entries(SPOT)) {
  const b = document.createElement('button'); b.className = 'spot'; b.setAttribute('aria-label', label);
  Object.assign(b.style, { left: OX + x + 'px', top: OY + y + 'px', width: w + 'px', height: h + 'px' });
  b.innerHTML = `<span class="tag">${label}</span>`;
  b.onclick = e => { e.stopPropagation(); use(k); };
  $('.spots').append(b); spots[k] = b;
}
world.addEventListener('click', e => {
  if (phase === 'busy' || phase === 'intro' || phase === 'end') return;
  const r = world.getBoundingClientRect(); closeCard();
  walkTo((e.clientX - r.left) / cam.s).then(() => pose('walk'));
});
function alertSpot(k, label) {
  stopRinging();
  spots[k].classList.add('alert'); spots[k].querySelector('.tag').textContent = label;
  const ring = () => (k === 'laptop' ? ping : k === 'door' ? doorbell : ringtone)();
  ring(); ringing = { k, iv: setInterval(ring, k === 'door' ? 3500 : 2600) };
}
function stopRinging() {
  if (!ringing) return;
  clearInterval(ringing.iv); spots[ringing.k].classList.remove('alert'); spots[ringing.k].querySelector('.tag').textContent = SPOT[ringing.k][5]; ringing = null;
}

// ---- cards and captions
function card(html, cls = '') { ui.hidden = false; ui.className = cls; ui.innerHTML = html; ui.querySelector('h1,h2,[tabindex]')?.focus({ preventScroll: true }); }
function closeCard() { if (phase === 'busy') return; ui.hidden = true; clip?.pause(); }
let capT;
function say(text, ms = 4200) { cap.textContent = text; cap.classList.add('on'); clearTimeout(capT); capT = setTimeout(() => cap.classList.remove('on'), ms); }
const hudUpdate = () => { hud.innerHTML = n < CALLS.length ? `<span>Call ${n + 1} of ${CALLS.length}</span>${caught ? `<span class="chip">${caught} on the fridge</span>` : ''}` : ''; };
const head = (s, extra = '') => `<div class="head"><canvas class="portrait" width="192" height="240"></canvas><p class="who"><b>${s.who}</b><span>${extra || s.id}</span></p></div>`;

// ---- the night
function start() {
  phase = 'intro';
  card(`<h1 tabindex="-1">Who's at <em>the door?</em></h1>
    <p>Six calls reach Grandma June tonight. Some are family. Some only sound like it.</p>
    <p class="fine">Click around the house to walk. Click things to use them. Sound on.</p>
    <button class="go" data-go>Start the night</button>`, 'intro');
  ui.querySelector('[data-go]').onclick = () => { rainSound(); ui.hidden = true; n = checks = caught = 0; hasWord = false; hudUpdate(); phase = 'free'; say('A quiet night at Grandma June\'s. Have a look around.'); later(next, 6000); };
}

function next() {
  hudUpdate();
  if (n >= CALLS.length) return epilogue();
  cur = { ...CALLS[n], heard: false, trapped: false };
  alertSpot(cur.via, cur.via === 'phone' ? 'Ringing' : 'New message');
  say(cur.via === 'phone' ? 'The phone is ringing.' : 'Something just came in on the laptop.');
}

async function answer() {
  stopRinging(); clearTimers();
  phase = 'busy';
  await walkTo(OX + SPOT[cur.via][4]);
  pose(cur.via === 'phone' ? 'phone' : 'walk'); juneEl.classList.remove('left');
  const first = !cur.heard; cur.heard = true;
  const text = first ? cur.line : cur.again;
  card(`${head(cur)}
    <p class="line" aria-label="${esc(text)}">${text.split(' ').map(w => `<span>${esc(w)}</span>`).join(' ')}</p>
    <p class="ask">What does Grandma do?</p>
    <div class="acts"></div>`, 'visit');
  portrait(ui.querySelector('.portrait'), `art/${cur.art}.webp`);
  const words = ui.querySelectorAll('.line span');
  if (first) {
    clip = voice(`voice/${cur.key}.mp3`);
    clip.onloadedmetadata = () => { const st = clip.duration * 1000 / words.length; words.forEach((w, i) => setTimeout(() => w.classList.add('on'), i * st)); };
  } else words.forEach(w => w.classList.add('on'));
  const acts = [['ask', cur.ask[0]], ...(cur.trap && !cur.trapped ? [['trap', cur.trap[0]]] : []), ...(hasWord && cur.family ? [['word', 'Ask for the family word']] : []),
    ['hang', cur.via === 'phone' ? 'Hang up and check' : 'Close it and check']];
  ui.querySelector('.acts').innerHTML = shuffle(acts).map(([k, t]) => `<button data-k="${k}">${esc(t)}</button>`).join('');
  setTimeout(() => ui.classList.add('ready'), first ? 1800 : 300);
  ui.querySelectorAll('.acts button').forEach(b => b.onclick = () => act(b.dataset.k));
}

function act(k) {
  if (k === 'ask') return resolve(false, cur.ask[0], cur.ask[1]);
  if (k === 'word') return resolve(true, 'Ask for the family word', cur.word);
  if (k === 'trap') {
    cur.trapped = true;
    ui.querySelector('.ask').insertAdjacentHTML('beforebegin', `<p class="reply">${esc(cur.trap[1])}</p>`);
    ui.querySelector('[data-k="trap"]').remove();
    return say('That didn\'t prove anything. Scammers can find those answers.');
  }
  // hung up: free to check, and they will call back
  clip?.pause(); phase = 'free'; ui.hidden = true; pose('walk');
  say('Grandma hangs up. How can she check?');
  later(() => alertSpot(cur.via, cur.via === 'phone' ? 'Ringing again' : 'Another message'), 15000);
  later(() => say(HINT[cur.check], 6000), 24000);
}

// how a call to a real number plays out
async function dial(who) {
  if (ringing?.k === 'phone' && cur) return answer();  // the phone is ringing: picking it up answers it
  phase = 'busy'; ui.hidden = true;
  await walkTo(OX + SPOT.phone[4]); pose('phone'); juneEl.classList.remove('left');
  say(`Calling ${who === 'bank' ? 'the number on her card' : BOOK[who][0]}…`, 2400);
  ringtone(); await wait(1500); ringtone(); await wait(1300);
  if (cur && cur.heard && cur.check === (who === 'bank' ? 'card' : 'call:' + who)) return resolve(true, who === 'bank' ? 'Called the number on her card' : `Called ${BOOK[who][0]}'s real number`, cur.found);
  phase = 'free';
  if (cur?.heard && !ringing) later(() => phase === 'free' && !ringing && alertSpot(cur.via, cur.via === 'phone' ? 'Ringing again' : 'Another message'), 12000);
  card(`<p class="who"><b>${who === 'bank' ? 'Harbor Bank' : BOOK[who][0]}</b><span>${who === 'bank' ? 'The real number' : BOOK[who][1]}</span></p>
    <p>${who === 'bank' ? '"Everything looks normal on your account."' : BOOK[who][2]}</p>
    <button data-x>Hang up</button>`);
  ui.querySelector('[data-x]').onclick = () => { ui.hidden = true; pose('walk'); };
}

async function use(k) {
  if (phase === 'busy' || phase === 'intro' || phase === 'end') return;
  if (phase === 'epilogue') { if (k === 'door') return openDoor(); return; }
  closeCard();
  if (ringing?.k === k && cur) return answer();
  if (!(await walkTo(OX + SPOT[k][4]))) return;
  pose('walk');
  if (k === 'book' || k === 'phone') {
    card(`<h2 tabindex="-1">${k === 'book' ? 'Address book' : 'Who should Grandma call?'}</h2>
      <div class="contacts">${Object.entries(BOOK).map(([id, [nm, num]]) => `<button data-c="${id}">${nm}<span>${num}</span></button>`).join('')}</div>
      <button class="quiet" data-x>Close</button>`);
    ui.querySelectorAll('[data-c]').forEach(b => b.onclick = () => dial(b.dataset.c));
  } else if (k === 'bag') {
    card(`<h2 tabindex="-1">Her bank card</h2><div class="card-back"><i></i><b>Harbor Bank</b>Questions or fraud? Call the number on this card: 1-800-555-0100</div>
      <button data-call>Call the number on the card</button><button class="quiet" data-x>Close</button>`);
    ui.querySelector('[data-call]').onclick = () => dial('bank');
  } else if (k === 'laptop') {
    card(`<h2 tabindex="-1">Laptop</h2><p>The browser is open. Grandma can type an address herself.</p>
      <button data-web>Type ssa.gov herself</button><button class="quiet" data-x>Close</button>`);
    ui.querySelector('[data-web]').onclick = async () => {
      if (cur?.heard && cur.check === 'web:ssa') { phase = 'busy'; return resolve(true, 'Looked it up herself on ssa.gov', cur.found); }
      ui.hidden = true; say('ssa.gov: nothing wrong with her account.');
    };
  } else if (k === 'fridge') {
    hasWord = true;
    card(`<div class="note" tabindex="-1">Our family word<b>tugboat</b>Never post it anywhere.</div>
      <p class="fine">Grandma will remember it. If someone says they're family, she can ask for it.</p><button class="quiet" data-x>Close</button>`);
  } else if (k === 'chair') say('Grandma sits for a minute. The rain gets heavier.');
  else if (k === 'door') say('Nobody there. Just rain.');
  ui.querySelector('[data-x]')?.addEventListener('click', () => { ui.hidden = true; });
}

function resolve(good, picked, out) {
  stopRinging(); clearTimers(); phase = 'busy';
  const s = cur, real = !s.fake;
  if (good) checks++;
  const verdict = good ? (real ? `It really is ${s.who}.` : 'Mask off.') : real ? 'Lucky guess.' : 'Scammed.';
  const tone = good ? 'good' : real ? 'meh' : 'bad';
  card(`${head(s)}<p class="picked">${esc(picked)}</p>
    <h2 tabindex="-1" class="verdict">${verdict}</h2>
    <p>${esc(out)}</p>
    ${s.trapped && !good ? '<p class="fine">Asking a question didn\'t help: scammers can find those answers.</p>' : ''}
    <p class="why">${s.why}</p>
    ${s.src ? `<p class="src">${s.src.map(k => `<a href="${SRC[k][1]}" target="_blank" rel="noopener">${SRC[k][0]}</a>`).join('')}</p>` : ''}
    <button class="go" data-go>Carry on</button>`, `result ${tone}`);
  const p = portrait(ui.querySelector('.portrait'), `art/${s.art}.webp`);
  if (s.fake) { setTimeout(() => { robot(); p.burn(good); }, good ? 300 : 900); if (good) setTimeout(() => toFridge(s.art), 1600); }
  ui.querySelector('[data-go]').onclick = () => { p.stop(); clip?.pause(); ui.hidden = true; pose('walk'); phase = 'free'; n++; hudUpdate(); later(next, 5000); };
}

function toFridge(art) {
  caught++; hudUpdate();
  const m = document.createElement('div'); m.className = 'mask'; m.style.backgroundImage = `url(art/${art}.webp)`;
  const i = caught - 1;
  Object.assign(m.style, { left: 4 + (i % 2) * 36 + 'px', top: 6 + Math.floor(i / 2) * 44 + 'px', transform: `rotate(${(i % 3 - 1) * 9}deg) scale(2.2) translateY(-80px)` });
  $('.fridge').append(m);
  requestAnimationFrame(() => requestAnimationFrame(() => { m.style.transform = `rotate(${(i % 3 - 1) * 9}deg)`; }));
  setTimeout(pin, 800);
}

function epilogue() {
  phase = 'epilogue'; cur = null;
  later(() => { alertSpot('door', 'Someone\'s here'); say('The doorbell. At this hour?'); }, 2500);
}

async function openDoor() {
  phase = 'busy'; stopRinging();
  await walkTo(OX + SPOT.door[4] + 40); juneEl.classList.add('left'); pose('walk');
  $('.door').classList.add('open'); await wait(700);
  $('.guest').classList.add('in');
  const line = 'Hey Grandma, it\'s Danny. Did someone call pretending to be me? Aunt Carol got one too. Anyway, I came for the leftovers.';
  say(line, 9000);
  clip = voice('voice/danny-real.mp3');
  await new Promise(r => { clip.onended = r; setTimeout(r, 11000); });
  end();
}

function end() {
  phase = 'end'; hud.innerHTML = ''; pose('proud'); juneEl.classList.remove('left');
  walkTo(OX + 630).then(() => pose('proud'));
  focusX = OX + 690;
  const line = checks === 6 ? 'Every call, every time.' : checks >= 4 ? 'Most of the time. The rest were guesses.' : 'The rest were guesses, and scammers count on guesses.';
  card(`<p class="big" tabindex="-1">${checks} of 6</p>
    <p class="under">calls Grandma checked before acting. ${caught} ${caught === 1 ? 'mask' : 'masks'} on her fridge.</p>
    <p>${line}</p>
    <div class="rule"><b>The habit:</b> when anyone asks for money, a code or secrecy, hang up and check another way.</div>
    <div class="word"><label for="w">Pick a family word, one you never post anywhere</label>
      <div class="row"><input id="w" placeholder="tugboat" autocomplete="off" spellcheck="false" maxlength="40"><button data-send>Send to family</button></div></div>
    <div class="row"><button class="go" data-share>Share my score</button><button data-again>Play again</button></div>
    <p class="fine copied" hidden></p>`, 'end');
  const note = ui.querySelector('.copied');
  const share = async (text, url) => {
    if (navigator.share) { try { await navigator.share(url ? { text, url } : { text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    await navigator.clipboard?.writeText(url ? `${text} ${url}` : text); note.hidden = false; note.textContent = 'Copied.';
  };
  ui.querySelector('[data-send]').onclick = () => share(`Our family word is "${ui.querySelector('#w').value.trim() || 'tugboat'}". If anyone calls or texts as one of us asking for money, ask for it. Please don't post it anywhere.`);
  ui.querySelector('[data-share]').onclick = () => share(`Grandma June checked ${checks} of 6 calls. Who's calling yours?`, `${SITE}/r/${checks}`);
  ui.querySelector('[data-again]').onclick = () => {
    $('.fridge').innerHTML = ''; $('.door').classList.remove('open'); $('.guest').classList.remove('in'); focusX = null; pose('walk');
    phase = 'free'; ui.hidden = true; n = checks = caught = 0; hasWord = false; clearTimers(); hudUpdate(); later(next, 2500);
  };
}

Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => i.onload = i.onerror = r))).then(() => { requestAnimationFrame(loop); start(); });

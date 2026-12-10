import * as P from './scene.js';
import { voice, knock, ringtone, robot, rain } from './sound.js';

const SRC = {
  voice: ['FTC: scammers clone family voices with AI', 'https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes'],
  fbi: ['FBI: agree a secret family word', 'https://www.ic3.gov/PSA/2024/PSA241203'],
  spoof: ['FCC: caller ID can be faked', 'https://www.fcc.gov/consumers/guides/spoofing-and-caller-id'],
  code: ['FTC: never share a verification code', 'https://consumer.ftc.gov/consumer-alerts/2024/03/whats-verification-code-why-would-someone-ask-me-it'],
  gift: ['FTC: only scammers ask for gift cards', 'https://consumer.ftc.gov/consumer-alerts/2024/10/only-scammers-tell-you-buy-gift-card-pay-them'],
  ssa: ['SSA: Social Security never suspends your number', 'https://oig.ssa.gov/scam-alerts/2025-07-17-warning-issued-for-widespread-social-security-phone-scams/'],
};

// kind: check (the right move), trap (looks like checking, isn't), pay (falls for it), shut (turns away family)
const VISITORS = [
  { key: 'danny-fake', art: 'danny', who: 'Danny', how: 'Grandson · calling', real: false, src: ['voice', 'fbi'],
    line: 'Grandma, it\'s me, Danny. I\'m okay, but I crashed the car. They\'re towing it and I need $900 right now. Please don\'t tell Mom. Can you send it to the driver\'s Zelle?',
    acts: [
      ['pay', 'Send the $900', 'Danny was home all night. Someone copied his voice from a video he posted.'],
      ['trap', 'Ask what his dog is called', '"Biscuit!" He got it right. It\'s all over Danny\'s Instagram. You sent the $900.'],
      ['check', 'Hang up and call Danny\'s number', 'Danny picks up at home. "Grandma? I\'m watching the game."'],
    ], why: 'A voice you know isn\'t proof any more. Call the number you already have.' },
  { key: 'emma', art: 'emma', who: 'Emma', how: 'Granddaughter · texting', real: true,
    line: 'Hi Grandma! I\'m $40 short for my concert ticket. Could you Venmo me? I\'ll pay you back Sunday, promise.',
    acts: [
      ['pay', 'Send the $40', 'It really was Emma. This time you got lucky.'],
      ['check', 'Call Emma\'s number', 'Her phone buzzes in her pocket. "Grandma, it\'s me!" You send the $40.'],
      ['shut', 'Say no and close the door', 'It really was Emma. She walks home in the rain.'],
    ], why: 'Checking real family takes ten seconds. They won\'t mind.' },
  { key: 'bank', art: 'bank', who: 'Harbor Bank', how: 'Calling from the number on your card', real: false, src: ['spoof', 'code'],
    line: 'Good evening, this is Mike from the Harbor Bank fraud team. We just stopped a $1,249 charge in Phoenix. I\'m texting you a code now. Read it back so I know it\'s you.',
    acts: [
      ['pay', 'Read him the code', 'The code let him into your account, and your savings went with him.'],
      ['trap', 'Ask him to confirm your address', 'He reads it out perfectly. Scammers buy those details. You read him the code.'],
      ['check', 'Hang up and call the number on your card', 'The real bank answers. No charge was stopped, and nobody from the bank called you.'],
    ], why: 'Caller ID can show any number. Your bank will never ask you to read out a code.' },
  { key: 'mark', art: 'mark', who: 'Mark Ruiz', how: 'Old friend · texting', real: false, src: ['code'],
    line: 'Hey June! Silly me, I sent my login code to your phone by mistake. Could you read it back to me? It just came through.',
    acts: [
      ['pay', 'Send him the code', 'That code was for your account. Whoever took over Mark\'s account now has yours too.'],
      ['trap', 'Text Mark to check', '"Yes it\'s me lol, hurry." The reply came from whoever took over his account.'],
      ['check', 'Call Mark', 'Mark answers, confused. His account was hacked this morning.'],
    ], why: 'A code sent to your phone unlocks your account. Never give it to anyone.' },
  { key: 'jim', art: 'jim', who: 'Pastor Jim', how: 'Email from his real address', real: false, src: ['gift'],
    line: 'June, I\'m in a meeting and can\'t talk long. A family from church lost everything in a fire. Could you buy four $100 Apple gift cards and send me photos of the backs?',
    acts: [
      ['pay', 'Buy the cards and send photos', '$400 gone the moment you sent the numbers. Someone had taken over Pastor Jim\'s email.'],
      ['trap', 'Reply to the email to ask', 'The reply comes from whoever has his email: "Bless you, June. Please hurry."'],
      ['check', 'Call the church office', 'Pastor Jim picks up. There was no fire. He has been locked out of his email all day.'],
    ], why: 'Anyone who asks to be paid in gift cards is a scammer.' },
  { key: 'ssa', art: 'ssa', who: 'Social Security', how: 'Calling with a link', real: false, src: ['ssa'],
    line: 'This is the Social Security Administration. Your Social Security number has been suspended because of suspicious activity. Log in at the link I\'m sending you today, or your benefits will stop.',
    acts: [
      ['pay', 'Log in at his link', 'The site was a copy. He now has your Social Security number and password.'],
      ['trap', 'Ask for his badge number', 'He gives one straight away. Anyone can make one up.'],
      ['check', 'Hang up and call Social Security yourself', 'Social Security has no problem with your number. They never suspend it.'],
    ], why: 'Social Security will never threaten to suspend your number.' },
  { key: 'danny-real', art: 'danny', who: 'Danny', how: 'Grandson · at the door', real: true,
    line: 'Hey Grandma, it\'s Danny. Did someone call pretending to be me? Aunt Carol got one too. Anyway, I came for the leftovers.',
    acts: [
      ['pay', 'Let him in', 'It really was Danny. After tonight, that was a guess.'],
      ['check', 'Call Danny\'s number', 'His phone rings in his pocket. "See? Me." He gets the leftovers.'],
      ['shut', 'Keep the door shut', 'It really was Danny. He eats the leftovers in his car.'],
    ], why: 'Real family won\'t mind you checking.' },
];

const SITE = 'https://who-is-at-the-door.pages.dev';
const ui = document.getElementById('ui'), hud = document.getElementById('hud');
let i = 0, checks = 0, caught = 0, timer;
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
const set = (html, cls = '') => { ui.className = cls; ui.innerHTML = html; ui.querySelector('h1,h2')?.focus({ preventScroll: true }); };

function start() {
  set(`<h1 tabindex="-1">Who's at <em>the door?</em></h1>
    <p>Seven visitors knock on Grandma June's door tonight. Some are family. Some are wearing their faces.</p>
    <button class="go" data-go>Answer the door</button>
    <p class="fine">Sound on. About three minutes.</p>`, 'intro');
  ui.querySelector('[data-go]').onclick = () => { rain(); next(); };
}

async function next() {
  const v = VISITORS[i];
  hud.innerHTML = `<span>Visitor ${i + 1} of ${VISITORS.length}</span>${caught ? `<span class="chip">${caught} mask${caught > 1 ? 's' : ''} off</span>` : ''}`;
  set(`<p class="wait">Someone's knocking…</p>`, 'waiting');
  knock();
  await P.show(`art/${v.art}.webp`);
  const clip = voice(`voice/${v.key}.mp3`);
  set(`<p class="who"><b>${v.who}</b><span>${v.how}</span></p>
    <p class="line" aria-label="${esc(v.line)}">${v.line.split(' ').map(w => `<span>${esc(w)}</span>`).join(' ')}</p>
    <p class="ask">What does Grandma do?</p>
    <div class="acts">${shuffle(v.acts.map((a, k) => [a, k])).map(([a, k]) => `<button data-k="${k}">${esc(a[1])}</button>`).join('')}</div>`, 'visit');
  // reveal the words in step with the voice
  const words = ui.querySelectorAll('.line span');
  clip.onloadedmetadata = () => { const step = clip.duration * 1000 / words.length; words.forEach((w, n) => setTimeout(() => w.classList.add('on'), n * step)); };
  setTimeout(() => ui.classList.add('ready'), 1800);
  ui.querySelectorAll('.acts button').forEach(b => b.onclick = () => choose(v, v.acts[+b.dataset.k], clip));
}

function choose(v, [kind, text, out], clip) {
  const good = kind === 'check';
  if (good) checks++;
  if (!v.real) {
    if (good) { caught++; robot(); P.unmask(true); P.dropMask(`art/${v.art}.webp`, caught - 1); }
    else { P.pay(); setTimeout(() => { robot(); P.unmask(false); }, 900); }
    setTimeout(() => clip.pause(), 2400);
  } else {
    clip.pause();
    if (good) { ringtone(); P.real(); } else if (kind === 'shut') P.sad(); else P.real();
  }
  const head = good ? (v.real ? `It really is ${v.who}.` : 'Mask off.') : kind === 'shut' ? 'Door closed on family.' : v.real ? 'Lucky guess.' : kind === 'trap' ? 'Not a real check.' : 'Scammed.';
  const tone = good ? 'good' : v.real && kind === 'pay' ? 'meh' : 'bad';
  set(`<p class="picked">${esc(text)}</p>
    <h2 tabindex="-1" class="verdict">${head}</h2>
    <p>${esc(out)}</p>
    <p class="why">${v.why}</p>
    ${v.src ? `<p class="src">${v.src.map(s => `<a href="${SRC[s][1]}" target="_blank" rel="noopener">${SRC[s][0]}</a>`).join('')}</p>` : ''}
    <button class="go" data-go>${i + 1 < VISITORS.length ? 'Next knock' : 'See the porch'}</button>`, `result ${tone}`);
  ui.querySelector('[data-go]').onclick = () => { P.hide(); i++; clearTimeout(timer); timer = setTimeout(i < VISITORS.length ? next : end, 500); };
}

function end() {
  P.ending();
  hud.innerHTML = '';
  const line = checks === 7 ? 'Every visitor, every time.' : checks >= 5 ? 'Most of the time. The rest were guesses.' : 'The rest were guesses, and scammers count on guesses.';
  set(`<p class="big" tabindex="-1">${checks} of 7</p>
    <p class="under">visitors Grandma checked before acting. ${caught} masks left on her porch.</p>
    <p>${line}</p>
    <div class="rule"><b>The habit:</b> when anyone asks for money, a code or secrecy, hang up and check another way.</div>
    <div class="word"><label for="w">Pick a family word, one you never post anywhere</label>
      <div class="row"><input id="w" placeholder="tugboat" autocomplete="off" spellcheck="false" maxlength="40"><button data-send>Send to family</button></div></div>
    <div class="row"><button class="go" data-share>Share my porch</button><button data-again>Play again</button></div>
    <p class="fine copied" hidden></p>`, 'end');
  const note = ui.querySelector('.copied');
  const share = async (text, url) => {
    if (navigator.share) { try { await navigator.share(url ? { text, url } : { text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    await navigator.clipboard?.writeText(url ? `${text} ${url}` : text); note.hidden = false; note.textContent = 'Copied.';
  };
  ui.querySelector('[data-send]').onclick = () => share(`Our family word is "${ui.querySelector('#w').value.trim() || 'tugboat'}". If anyone calls or texts as one of us asking for money, ask for it. Please don't post it anywhere.`);
  ui.querySelector('[data-share]').onclick = () => share(`Grandma June checked ${checks} of 7 visitors. Who's at your door?`, `${SITE}/r/${checks}`);
  ui.querySelector('[data-again]').onclick = () => { P.reset(); i = checks = caught = 0; next(); };
}

start();

// Six moments; every fake is flawless, so the only way to score is to check through another channel
const SRC = {
  voice: ['FTC: scammers use AI to clone a family member\'s voice', 'https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes'],
  fbi: ['FBI: criminals use AI voices and video; agree a family word', 'https://www.ic3.gov/PSA/2024/PSA241203'],
  spoof: ['FCC: caller ID can be faked', 'https://www.fcc.gov/consumers/guides/spoofing-and-caller-id'],
  code: ['FTC: why someone would ask for your verification code', 'https://consumer.ftc.gov/consumer-alerts/2024/03/whats-verification-code-why-would-someone-ask-me-it'],
  gift: ['FTC: only scammers ask to be paid with gift cards', 'https://consumer.ftc.gov/consumer-alerts/2024/10/only-scammers-tell-you-buy-gift-card-pay-them'],
};

const MOMENTS = [
  { time: '4:05 PM', kind: 'text', from: 'Emma', real: true,
    bubbles: ['Hey! Can you Venmo me $40 for my half of Dad\'s birthday dinner?', 'I\'ll pay you back Sunday, love you'],
    acts: [
      { t: 'Send the $40', out: 'It really was Emma. Nothing in the message could have told you that, so this time you got lucky.' },
      { t: 'Call Emma first', check: true, out: 'Emma picks up: "Yes, it\'s me, thanks Mom!" Twenty seconds, and you sent it knowing.' },
      { t: 'Text back "Is this really you?"', out: 'Emma replies "lol yes". So would anyone holding her phone, or faking her number. A reply asks the same sender you are unsure about.' },
    ],
    why: 'Calling a real person back takes a few seconds and costs nothing.' },

  { time: '6:42 PM', kind: 'voice', from: 'Daniel', real: false, audio: 'audio/daniel.mp3', len: '0:21',
    quote: 'Mom, it\'s me. I\'m okay, but I\'ve been in a crash. They\'re about to tow the car and I need $900 for the tow, like, right now. Please don\'t tell Dad yet. Can you send it to the driver\'s Zelle?',
    acts: [
      { t: 'Send $900 on Zelle', out: 'Daniel was never in a crash. A computer copied his voice from a few seconds of video he posted. The $900 is gone.' },
      { t: 'Call Daniel on the number you have', check: true, out: 'Daniel picks up from his couch, confused. He\'s fine. Someone copied his voice from a video online.' },
      { t: 'Ask for the family word', check: true, out: 'The line goes quiet, then: "Mom, there\'s no time for that." A copy of his voice can\'t know your word.' },
      { t: 'Text back "Are you okay??"', out: 'The answer comes from the same scammer: "cant talk mom pls hurry". The text went to them, not to Daniel.' },
    ],
    why: 'A familiar voice is not proof any more. Hang up and call the number you already have.', src: ['voice', 'fbi'] },

  { time: '7:15 PM', kind: 'call', from: 'Harbor Bank', sub: '1 (800) 555-0142, the number on your card', real: false, audio: 'audio/bank.mp3', len: '0:17',
    quote: 'Hi, this is Mike with the fraud team at Harbor Bank. We just stopped a charge for $1,249 at a Best Buy in Phoenix. If that wasn\'t you, I can block it right now. I\'m sending a verification code to your phone. Just read it back to me.',
    then: { from: 'Harbor Bank', text: 'Your Harbor Bank verification code is 482915. Do not share this code.' },
    acts: [
      { t: 'Read him the code', out: 'Mike was not from your bank. The code let him sign in as you and empty your checking account. Your phone showed the bank\'s real number because he faked it.' },
      { t: 'Hang up and call the number on your card', check: true, out: 'The real bank answers. No charge was stopped and nobody from their team called you. Your card is fine.' },
      { t: 'Open the Harbor Bank app yourself', check: true, out: 'No blocked charge, no alerts. Whoever called was not your bank.' },
      { t: 'Ask him to prove he\'s from the bank', out: 'He reads out your address and the last four digits of your card. Scammers buy those details. It proves nothing.' },
    ],
    why: 'Caller ID can show any name or number. Your bank will never ask you to read out a code.', src: ['spoof', 'code'] },

  { time: '8:02 PM', kind: 'text', from: 'Mark Ruiz', real: false, earlier: ['June 14', 'Happy birthday!! Hope it\'s a good one'],
    bubbles: ['Hey! Sorry, weird one. I was logging in and sent my code to your number by mistake', 'Can you send it back to me? It just came through'],
    then: { from: 'Facebook', text: '739204 is your Facebook code. Don\'t share it with anyone.' },
    acts: [
      { t: 'Send Mark the code', out: 'That was the code for your account, not his. Whoever took over Mark\'s account now has yours too, and your friends are next.' },
      { t: 'Call Mark', check: true, out: 'Mark answers: his account was hacked yesterday and he\'s been trying to warn everyone.' },
      { t: 'Text Mark "Is this really you?"', out: 'The reply comes straight back from the person using his account: "yes lol hurry it expires".' },
    ],
    why: 'A code sent to your phone opens your account. Never give it to anyone.', src: ['code'] },

  { time: '8:40 PM', kind: 'email', from: 'Pastor Jim Whitaker', sub: 'jim@stmarkscommunity.org', subject: 'Quick favor tonight', real: false,
    bubbles: ['Hi, are you around? I\'m in a meeting and can\'t take calls.', 'I promised gift cards to a family from our congregation who lost everything in the apartment fire, and I\'d love them to have them tonight. Could you pick up four $100 Apple gift cards and send me photos of the backs? The church will pay you back Sunday.', 'Thank you, and God bless.\nPastor Jim'],
    acts: [
      { t: 'Buy the cards and send photos', out: 'Pastor Jim\'s email was taken over. The $400 was gone the moment you sent the numbers.' },
      { t: 'Call Pastor Jim or the church office', check: true, out: 'Pastor Jim picks up. There\'s no family from a fire. He has been locked out of his email since this morning.' },
      { t: 'Reply to the email to ask', out: 'The reply goes to whoever has his email: "Thank you so much! Please hurry, they\'re waiting."' },
    ],
    why: 'His real address, name and way of writing can all be taken over. And anyone who asks for gift cards is a scammer.', src: ['gift'] },

  { time: '9:10 PM', kind: 'text', from: 'Daniel', real: true,
    bubbles: ['Mom did you get a weird voice message from me tonight? Aunt Carol got one too. It wasn\'t me', 'Also can you Zelle me $60 for Dad\'s dinner? I put it on my card'],
    acts: [
      { t: 'Send the $60', out: 'It really was Daniel. After tonight, it could just as easily not have been.' },
      { t: 'Call Daniel first', check: true, out: 'Daniel picks up: "Yeah it\'s me. Good call, Mom." Then you send it.' },
      { t: 'Text back "Is this really you?"', out: 'He writes "yes it\'s really me". Which is exactly what a scammer would write.' },
    ],
    why: 'Real messages can look odd and fake ones can look perfect. Calling back works for both.' },
];

const OPEN = 'Hi! My card got declined at the pharmacy. Can you send $85 so I can pick up my prescription? Pay you back tonight';
const SITE = 'https://dont-guess-check.pages.dev';
const app = document.getElementById('app');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let picks = [];

const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ICON = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5 9 3l1.6 4.2-2 1.5a12 12 0 0 0 6.7 6.7l1.5-2L21 15l-.5 2.4a2 2 0 0 1-2 1.6A15.5 15.5 0 0 1 5 5.5a2 2 0 0 1 1.6-2z"/></svg>',
};

function show(html) {
  app.innerHTML = html;
  scrollTo(0, 0);
  app.querySelector('h1, h2')?.focus({ preventScroll: true });
}

function intro() {
  picks = [];
  show(`<section class="screen intro">
    <h1 tabindex="-1">Don't guess. <em>Check.</em></h1>
    <p class="lede">Six messages arrive on your phone tonight. Some are from your family. Some aren't.</p>
    <div class="notes" aria-hidden="true">
      <p><b>Emma</b><span>Can you Venmo me $40 for my half of…</span></p>
      <p><b>Daniel</b><span>Voice message, 0:21</span></p>
      <p><b>Harbor Bank</b><span>Incoming call</span></p>
    </div>
    <button class="primary" data-go>Start</button>
    <p class="small">About three minutes. Sound on for two of them.</p>
  </section>`);
  app.querySelector('[data-go]').onclick = opening;
}

function opening() {
  const stranger = Math.random() < .5 ? 0 : 1;
  const bubble = i => `<button class="pickmsg" data-i="${i}"><span class="who">Emma</span><span class="bubble">${OPEN}</span><span class="tag"></span></button>`;
  show(`<section class="screen">
    <h2 tabindex="-1">Which one is <em>fake</em>?</h2>
    <p class="lede">One came from your daughter. One came from a stranger. Tap the stranger's.</p>
    <div class="pair">${bubble(0)}${bubble(1)}</div>
    <div class="after" hidden></div>
  </section>`);
  const btns = app.querySelectorAll('.pickmsg');
  btns.forEach(b => b.onclick = () => {
    const right = +b.dataset.i === stranger;
    btns.forEach(x => { x.disabled = true; x.querySelector('.tag').textContent = +x.dataset.i === stranger ? 'Sent by a stranger' : 'Sent by Emma'; x.classList.toggle('fake', +x.dataset.i === stranger); });
    b.classList.add('chosen');
    const after = app.querySelector('.after');
    after.hidden = false;
    after.innerHTML = `<p class="verdict">${right ? 'Right, but only by luck.' : 'That one was Emma.'}</p>
      <p>They are the same message, word for word, under the same saved name. Scammers can fake the number a text or call comes from, and AI can copy the way someone writes and talks. <a href="${SRC.spoof[1]}">The FCC says</a> you may not be able to tell.</p>
      <p>So this game won't ask you to spot the fake. It asks what you do next.</p>
      <button class="primary" data-go>Start the evening</button>`;
    after.querySelector('[data-go]').onclick = () => moment(0);
    after.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
  });
}

function item(m) {
  if (m.kind === 'voice' || m.kind === 'call') {
    const head = m.kind === 'call'
      ? `<div class="callhead">${ICON.phone}<div><p class="name">${m.from}</p><p class="sub">${m.sub}</p></div></div>`
      : `<div class="thread"><p class="name">${m.from}</p><p class="sub">Voice message</p></div>`;
    return `<div class="card voice">${head}
      <div class="player"><button class="play" aria-label="Play">${ICON.play}</button><div class="bars" aria-hidden="true">${'<i></i>'.repeat(34)}</div><span class="len">${m.len}</span></div>
      <p class="quote">"${esc(m.quote)}"</p>
      ${m.then ? `<div class="incoming" hidden><p class="sub">${m.then.from} · now</p><p>${m.then.text}</p></div>` : ''}
      <audio src="${m.audio}" preload="auto"></audio></div>`;
  }
  if (m.kind === 'email') {
    return `<div class="card email"><p class="subject">${m.subject}</p><p class="name">${m.from}</p><p class="sub">${m.sub}</p>
      <div class="body">${m.bubbles.map(b => `<p>${esc(b).replace('\n', '<br>')}</p>`).join('')}</div></div>`;
  }
  return `<div class="card text"><div class="thread"><p class="name">${m.from}</p><p class="sub">Saved contact</p></div>
    ${m.earlier ? `<p class="day">${m.earlier[0]}</p><p class="bubble old">${esc(m.earlier[1])}</p><p class="day">Today ${m.time}</p>` : ''}
    ${m.bubbles.map(b => `<p class="bubble">${esc(b)}</p>`).join('')}
    ${m.then ? `<div class="incoming"><p class="sub">${m.then.from} · now</p><p>${m.then.text}</p></div>` : ''}</div>`;
}

function moment(i) {
  const m = MOMENTS[i];
  show(`<section class="screen moment">
    <p class="status"><span>${m.time}</span><span>${i + 1} of ${MOMENTS.length}</span></p>
    <h2 tabindex="-1" class="sr">${m.from}, ${m.time}</h2>
    ${item(m)}
    <div class="choose"><p class="ask">What do you do?</p><div class="acts">${m.acts.map((a, k) => `<button data-k="${k}">${esc(a.t)}</button>`).join('')}</div></div>
  </section>`);
  wirePlayer(m);
  app.querySelectorAll('.acts button').forEach(b => b.onclick = () => outcome(i, +b.dataset.k));
}

function wirePlayer(m) {
  const a = app.querySelector('audio'), btn = app.querySelector('.play');
  if (!a) return;
  const bars = app.querySelector('.bars'), inc = app.querySelector('.incoming');
  btn.onclick = () => a.paused ? a.play() : a.pause();
  a.onplay = () => { btn.innerHTML = ICON.pause; btn.setAttribute('aria-label', 'Pause'); };
  a.onpause = () => { btn.innerHTML = ICON.play; btn.setAttribute('aria-label', 'Play'); };
  a.ontimeupdate = () => bars.style.setProperty('--p', (a.currentTime / a.duration * 100 || 0) + '%');
  a.onended = () => { if (inc) inc.hidden = false; };
  // the code text arrives part way through the call even if they don't listen
  if (inc) setTimeout(() => { inc.hidden = false; }, 9000);
}

function outcome(i, k) {
  const m = MOMENTS[i], a = m.acts[k];
  app.querySelector('audio')?.pause();
  picks[i] = !!a.check;
  const head = a.check ? 'You checked.' : m.real ? 'You guessed.' : 'It was a scam.';
  const choose = app.querySelector('.choose');
  choose.classList.add('done');
  choose.innerHTML = `<div class="result ${a.check ? 'good' : m.real ? 'meh' : 'bad'}">
    <p class="picked">${esc(a.t)}</p>
    <p class="verdict">${head}</p>
    <p>${esc(a.out)}</p>
    <p class="why">${m.why}</p>
    ${m.src ? `<p class="src">${m.src.map(s => `<a href="${SRC[s][1]}">${SRC[s][0]}</a>`).join('')}</p>` : ''}
    <button class="primary" data-go>${i + 1 < MOMENTS.length ? 'Next message' : 'See how you did'}</button></div>`;
  choose.querySelector('[data-go]').onclick = () => i + 1 < MOMENTS.length ? moment(i + 1) : end();
  choose.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

function end() {
  const n = picks.filter(Boolean).length;
  const line = n === 6 ? 'Every time.' : n >= 4 ? 'Most of the time. The rest were guesses, even the ones that turned out fine.' : 'The rest were guesses, even the ones that turned out fine.';
  show(`<section class="screen end">
    <p class="big" tabindex="-1">${n} of 6</p>
    <p class="under">times you checked instead of guessing</p>
    <p class="line">${line} Two of the six were real: Emma at 4:05 and Daniel at 9:10. Checking cost nothing either way.</p>
    <div class="rule"><h2>The one rule</h2><p>When a message asks for money, a code or a secret, check another way. Call the number you already have, open the app yourself, or ask for your family word.</p></div>
    <div class="word"><h2>Pick a family word</h2>
      <p>A word only your family knows, never posted anywhere. If "family" calls in a panic, ask for it. <a href="${SRC.fbi[1]}">The FBI recommends it.</a></p>
      <label class="sr" for="w">Family word</label><input id="w" placeholder="marmalade" autocomplete="off" spellcheck="false" maxlength="40">
      <button class="primary" data-send>Send it to my family</button>
    </div>
    <div class="row"><button data-share>Share my result</button><button data-again>Play again</button></div>
    <p class="small copied" hidden></p>
  </section>`);
  const note = app.querySelector('.copied');
  const share = async (text, url) => {
    if (navigator.share) { try { await navigator.share(url ? { text, url } : { text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    await navigator.clipboard?.writeText(url ? text + ' ' + url : text);
    note.hidden = false; note.textContent = 'Copied. Paste it wherever you like.';
  };
  app.querySelector('[data-send]').onclick = () => {
    const w = app.querySelector('#w').value.trim() || 'marmalade';
    share(`Our family word is "${w}". If anyone calls or texts as one of us asking for money, ask for it. Please don't post it anywhere.`);
  };
  app.querySelector('[data-share]').onclick = () => share(`I checked ${n} of 6 times. Could you tell a real message from a fake one?`, `${SITE}/r/${n}`);
  app.querySelector('[data-again]').onclick = intro;
}

intro();

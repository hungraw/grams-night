<p align="center"><a href="https://grams-night.pages.dev"><img src=".github/loop.webp" alt="Grandma June on the phone while Danny's portrait burns away" width="760"></a></p>

<h1 align="center">Gram's Night</h1>

<p align="center"><i>Seven calls tonight. Some are family. Some only sound like it.</i></p>

<p align="center">
  <a href="https://grams-night.pages.dev"><img src="https://img.shields.io/badge/Play_in_browser-e85d3f?style=for-the-badge" alt="Play in browser"></a>
  <img src="https://img.shields.io/badge/about_6_minutes-2a3550?style=for-the-badge" alt="About 6 minutes">
  <img src="https://img.shields.io/badge/sound_on-2a3550?style=for-the-badge" alt="Sound on">
</p>

<p align="center">
  <img src=".github/screenshots/house.webp" width="32%" alt="Grandma June's paper doll's house on a rainy night">
  <img src=".github/screenshots/call.webp" width="32%" alt="A call from 'Danny' with six choices">
  <img src=".github/screenshots/caught.webp" width="32%" alt="Scammer caught: the real Danny is at home">
</p>

## About

A point-and-click game about AI voice scams. You are Grandma June, home alone with her cat on a rainy night, and the phone keeps ringing. Her grandson needs $900. Her bank says her account is locked. An old friend is stuck abroad.

The fakes are perfect, so you can't win by spotting them. You win by checking.

Made for [poidh bounty #1586](https://poidh.xyz/base/bounty/1586).

## How to play

- Walk June around her house and use what's in it: the address book, the bank card in her handbag, the family word on the fridge, the front door, the laptop, the mobile in her handbag.
- When a call comes in, you can pay, ask a question, stall, or hang up and check for real.
- Catch a fake and their face burns to static. Their photo goes on the fridge, with the script they used.
- June starts with $8,200 in savings, the typical US checking and savings balance ([Federal Reserve, 2025](https://www.federalreserve.gov/publications/files/scf26.pdf)). Each scam takes its cut, and the fake bank takes the lot. Acting on the real fraud alert wins part of it back. At dawn her Social Security lands: $2,093, the average for a retired worker ([SSA](https://www.ssa.gov/policy/docs/quickfacts/stat_snapshot/)). The end screen shows what you lost in weeks or months of it.
- One point for every call you checked before acting. Two of the seven are real.

| Action | Mouse or touch | Keyboard |
|---|---|---|
| Walk and use things | Click or tap | |
| Pick a choice | Click the slip | `1` to `9` |
| Hear it again | Replay | `R` |
| Carry on | Button | `Enter` |
| Close | Button | `Esc` |

## Built with

- Plain HTML, CSS and JavaScript, no build step
- Art made in Gemini, cut out with [rembg](https://github.com/danielgatis/rembg)
- Voices and sound from [ElevenLabs](https://elevenlabs.io) and Gemini, music from Lyria
- Calls run through a Web Audio phone-line filter, with the caller's background behind them

Every scam follows a public warning from the [FBI](https://www.ic3.gov/PSA/2024/PSA241203), [FTC](https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes), [FCC](https://www.fcc.gov/consumers/guides/spoofing-and-caller-id) or [US Postal Inspection Service](https://www.uspis.gov/news/scam-article/smishing-package-tracking-text-scams), linked in the game.

## Run locally

```sh
python3 -m http.server 4641 -d site
```

Then open http://localhost:4641. `node tools/og.cjs` re-renders the share images.

## Licence

[MIT](LICENSE)

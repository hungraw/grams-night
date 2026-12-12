<p align="center"><img src="site/og.png" alt="Gram's Night" width="720"></p>

<h1 align="center">Gram's Night</h1>

<p align="center">A short point-and-click game about calls that only sound like family.<br>
<a href="https://grams-night.pages.dev"><b>Play it</b></a> · made for <a href="https://poidh.xyz/base/bounty/1586">poidh bounty #1586</a></p>

## How it plays

You are Grandma June, alone in her paper dollhouse on a rainy night. First, two voicemails from her grandson Danny: which one is really him? Neither. Both were made by AI.

Then seven calls, texts and pop-ups come in, from 8 pm to almost 11: her grandson, her granddaughter, a parcel text, an email from an old friend, a virus warning, and her bank (twice). Five are scams and two are real, and they all sound right. You can do what they ask, ask a question that feels like a check, stall them, or check for real: ring the number in the address book, call the number on the bank card, ask for the family word on the fridge, look outside for the parcel, put your glasses on and read who really sent the email, or hold the laptop's power button.

Catch a fake and its face burns away; its photo goes on the fridge, where you can read the scam's script. Each call leaves a lesson you can reopen. The score is how many calls you checked before acting. Morning comes at the end.

Every scam follows a public warning from the [FBI](https://www.ic3.gov/PSA/2024/PSA241203), [FTC](https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes), [FCC](https://www.fcc.gov/consumers/guides/spoofing-and-caller-id) or [US Postal Inspection Service](https://www.uspis.gov/news/scam-article/smishing-package-tracking-text-scams), linked in the game.

## How it's made

- Plain HTML, CSS and JS, no build step: a paper dollhouse with a following camera, canvas rain, and a canvas burn effect for unmasking.
- Art drawn with Gemini, cut out with rembg (BiRefNet) or a green-screen key.
- Voices and sound effects from ElevenLabs and Gemini text-to-speech, music from Lyria. Calls play through a Web Audio phone-line chain with the caller's surroundings behind them.

```sh
python3 -m http.server 4641 -d site
node tools/og.cjs   # re-renders the preview images and the share pages in site/r/
```

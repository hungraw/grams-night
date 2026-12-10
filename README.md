<p align="center"><img src="site/og.png" alt="Who's at the door?" width="720"></p>

<h1 align="center">Who's at the door?</h1>

<p align="center">A short point-and-click game about calls that only sound like family.<br>
<a href="https://who-is-at-the-door.pages.dev"><b>Play it</b></a> · made for <a href="https://poidh.xyz/base/bounty/1586">poidh bounty #1586</a></p>

## How it plays

A rainy night in Grandma June's paper dollhouse. Click to walk her around the hall, living room and kitchen. Seven calls and messages come in: her grandson, her granddaughter, her bank (twice), an old friend, her pastor and Social Security. Five are scams and two are real, and they all sound right.

She can do what they ask, ask a question that feels like a check, or hang up and check for real: ring the number in her address book, call the number on the back of her bank card, look up ssa.gov herself, or ask for the family word stuck to the fridge. Catch a fake and its face burns away into static and ends up pinned to the fridge. The score is how many calls she checked before acting.

Every scam follows a public warning from the [FBI](https://www.ic3.gov/PSA/2024/PSA241203), [FTC](https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes), [FCC](https://www.fcc.gov/consumers/guides/spoofing-and-caller-id) or [Social Security](https://oig.ssa.gov/scam-alerts/2025-07-17-warning-issued-for-widespread-social-security-phone-scams/), linked in the game.

## How it's made

- Plain HTML, CSS and JS: a paper dollhouse in a CSS 3D scene with a following camera, canvas rain, and a canvas burn effect for unmasking.
- Art drawn with Gemini (Nano Banana), cut out with macOS Vision.
- Voices and sound effects made with ElevenLabs. Calls play through a Web Audio phone-line chain, with what the caller's microphone picks up behind them (a wet roadside, a call centre); the voice turns robotic when a mask comes off.
- Static files in `site/`, no build step.

```sh
python3 -m http.server 4641 -d site
node tools/og.cjs   # re-renders the preview images and the share pages in site/r/
```

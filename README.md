<p align="center"><img src="site/og.png" alt="Who's at the door?" width="720"></p>

<h1 align="center">Who's at the door?</h1>

<p align="center">A short 3D game about scams that wear family faces.<br>
<a href="https://who-is-at-the-door.pages.dev"><b>Play it</b></a> · made for <a href="https://poidh.xyz/base/bounty/1586">poidh bounty #1586</a></p>

## How it plays

Seven visitors knock on Grandma June's door one rainy night: her grandson, her granddaughter, the bank, an old friend, her pastor, Social Security, and her grandson again. Five are scams and two are real, and the scams look and sound exactly like the real thing.

Each visitor gives three choices: do what they ask, a "check" that doesn't really check (texting back, asking a question their Instagram answers), or checking another way. Check a fake and its mask burns away into static. Check family and their phone rings in their pocket. The score is how many visitors Grandma checked before acting.

Every scam follows a public warning from the [FBI](https://www.ic3.gov/PSA/2024/PSA241203), [FTC](https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes), [FCC](https://www.fcc.gov/consumers/guides/spoofing-and-caller-id) or [Social Security](https://oig.ssa.gov/scam-alerts/2025-07-17-warning-issued-for-widespread-social-security-phone-scams/), linked in the game.

## How it's made

- three.js scene of paper layers: street, rain, porch, visitor, doorway. three.js is vendored in `site/vendor`.
- Art drawn with Gemini (Nano Banana), cut out with macOS Vision. Voices are synthetic (Gemini TTS) and run through a Web Audio doorbell-speaker chain that turns robotic when a mask comes off.
- Static files in `site/`, no build step.

```sh
python3 -m http.server 4641 -d site
node tools/og.cjs   # re-renders the preview images and the share pages in site/r/
```

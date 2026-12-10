<p align="center"><img src="site/og.png" alt="Don't guess. Check." width="720"></p>

<h1 align="center">Don't guess. Check.</h1>

<p align="center">A short phone game about AI scams. Every fake looks perfect, so the only way to score is to check another way.<br>
<a href="https://dont-guess-check.pages.dev"><b>Play it</b></a> · made for <a href="https://poidh.xyz/base/bounty/1586">poidh bounty #1586</a></p>

## How it plays

It opens with two identical texts from your daughter, one sent by a stranger, and asks which is fake. Then six messages arrive over one evening: a voice note from your son, a call from your bank, a text from an old friend, an email from your pastor. Four are scams and two are real. You choose what to do: pay, reply, or check by calling the number you already have, opening the app yourself or asking for your family word. The score counts how often you checked instead of guessing.

Each scam follows a public warning from the [FBI](https://www.ic3.gov/PSA/2024/PSA241203), [FTC](https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes) or [FCC](https://www.fcc.gov/consumers/guides/spoofing-and-caller-id). The two voices are synthetic stock voices, not copies of real people.

## Run it

Static HTML, CSS and JavaScript in `site/`, no build step.

```sh
python3 -m http.server 4641 -d site
node tools/og.cjs   # re-renders the preview images and the share pages in site/r/
```

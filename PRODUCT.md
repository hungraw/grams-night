# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- Bounty judges (poidh bounty 1586, issuer kenny) playing once on desktop or phone, comparing entries side by side in one sitting.
- Anyone they share it with: adults with older parents or grandparents, and the grandparents themselves.

## Product Purpose
A short browser game: seven calls reach Grandma June on a rainy night, some from family, some AI voice-clone and impersonation scams. The player walks her around a paper-cut dollhouse and checks each caller another way (real number from the address book, the number on her bank card, typing ssa.gov herself, the family word). Success: the player leaves with one habit, "when anyone asks for money, a code or secrecy, hang up and check another way", and shares their score.

## Positioning
Checking is the game: the player wins by verifying through a second channel, never by spotting "red flags" in text. Two calls are real, so hanging up on everyone does not win.

## Operating Context
Played once, cold, without instructions, on a laptop or phone, sound on. Judged in one sitting against other entries.

## Capabilities and Constraints
- Must be playable, mobile-friendly, open source, with a shareable score, an OG image referencing the bounty (per-score OG images), and a link to the bounty.
- Fits the viewport with no page scrolling. Instant right/wrong feedback.
- Plain HTML, CSS and JS; static hosting (Cloudflare Pages planned). Art from Gemini (Nano Banana), voices and SFX from ElevenLabs.
- In-game copy is American English with $; every scam claim links to an official source (FTC, FBI, FCC, SSA).

## Brand Commitments
- The user likes the paper layer / cut-paper look; keep it.
- Copy short and plain; no "not A, B" lines, no meta lines about the page, nothing that reads LLM-written.

## Evidence on Hand
- Art in site/art, voices in site/voice, effects in site/sfx, sources listed in game.js SRC.
- No invented statistics; in-game dollar amounts are story, not claims.

## Product Principles
- The player should always know what they can do next.
- Every scam is beaten by the same move: check through a channel you already trust.
- Feedback is instant, visible and stays long enough to read.

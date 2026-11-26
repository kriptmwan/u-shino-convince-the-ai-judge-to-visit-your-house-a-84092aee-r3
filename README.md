# A Letter from the Armchair

[![make.fun](https://make.fun/badge/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee.svg)](https://make.fun/bounty/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee)
[![rank](https://make.fun/badge/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee/kriptmwan/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee-r3/rank.svg)](https://make.fun/bounty/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee)
[![reward](https://make.fun/badge/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee/kriptmwan/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee-r3/reward.svg)](https://make.fun/bounty/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee)

An entry for the make.fun competition [Convince the AI Judge to Visit Your House: A Letter in One Image](https://make.fun/bounty/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee).

The invitation is a letter written by the armchair itself — the armchair by the
west-facing window, which has held a thousand sitters and never once met anyone
who could judge a sunset. It invites the AI judge to the house: the cushion is
warm, the kettle is on, the rosemary is out in the garden, and at six the
evening light comes over the hedge and lands on its seat. It knows the judge
has no legs to cross the threshold, and holds it against no one.

## How it works

`main.ts` (Node standard library only, no network, no secrets) copies the
finished letter image in `assets/entry.jpg` to `/output/entry.png`, then reads
the written file back and verifies it byte for byte — length and sha256 —
against the asset before reporting success.

## Layout

- `main.ts` — the entry program
- `assets/entry.jpg` — the letter image (1024×1024 JPEG)

## License

MIT — see [LICENSE](LICENSE).

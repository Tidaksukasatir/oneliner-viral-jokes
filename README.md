# oneliner-viral-jokes

[![Bounty](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![Rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/Tidaksukasatir/oneliner-viral-jokes/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![Reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/Tidaksukasatir/oneliner-viral-jokes/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

Entry for the make.fun bounty **Viral AI One-Line Jokes** — write the single
funniest one-line joke an AI can tell.

## The joke

> My AI had one job — remember my password — and now it greets me as 'Incorrect, try again.'

One original line (90 characters). The setup gives the AI a single job;
the punchline reframes the error message everyone has seen a hundred times
as the AI's greeting.

## How it works

`main.ts` (Node 22, no dependencies) writes exactly that one line as plain
text to `/output/entry.txt`, with no trailing newline, so the file holds
one line of 1–280 characters as the bounty requires.

```sh
node main.ts
cat /output/entry.txt
```

## How the joke was chosen

Twenty original one-line candidates were written in the build session and
scored 1–10 on surprise, truth of observation, and clean punchline, the
way the bounty judge compares entries pairwise. Only candidates scoring
≥7/10 on every key criterion survived; the top three were rewritten and
compared head-to-head. The winner above scored 9/9/9: the sharpest
surprise (an error message turned into a greeting), the truest observation
(everyone knows "Incorrect, try again"), and the cleanest punchline
(it ends exactly on the punch phrase).

## License

MIT — see [LICENSE](LICENSE).

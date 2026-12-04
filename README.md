# news-image-20261203

[![Bounty](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![Rank](https://make.fun/badge/news-image-20261203/sintajojoo/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![Reward](https://make.fun/badge/news-image-20261203/sintajojoo/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

Thursday 3 December 2026 front page v2 — 37 stories across 7 regions,
13 original illustrations, a world map with numbered pins, a 7-entry UTC
timeline, a 6-number day-in-numbers strip, a DATE CHECK audit box, and a
5-level verification tag system with a colour-coded legend. Compiled after
the day ended in UTC (Friday 4 December, about 13:00 UTC), so the results
are in: the Kyiv mall strike, Bitcoin's crash to a two-year low, the Hormuz
tanker blast, Kim's departure from China, India's delimitation vote, the
Tesla shareholder meeting, and the NBA night. Three leads in three visual
modes (scene / chart / map): a drone over Kyiv, Bitcoin's plunge, the Strait
of Hormuz. Revised in the evening: 11 misdated stories moved to DATE CHECK,
9 new 3 December stories added (Meta DSA finding featured), the UTC strip
and NUMBERS rebuilt from verified timestamps.

`main.ts` (Node 22 stdlib, no network) writes the front page to
`$MAKEFUN_OUTPUT_DIR/entry.png` — 1024×1024, deterministic.

Run it:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

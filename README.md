# The World in One Page — Friday, 4 December 2026

[![news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/Gemmahadi/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/Gemmahadi/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

Entry for the [news-image-20261204 bounty](https://make.fun/bounty/news-image-20261204):
sum up Friday 4 December 2026's world news in one image.

## What this is

A newspaper front page, drawn as a single 1024×1024 PNG. A reader who
knows nothing about the day should be able to read this page and come
away knowing what mattered most on 4 December 2026: the lead story takes
the top half of the page with a map of the Strait of Hormuz, and five
more stories fill the rest, each with its own headline, deck and small
hand-drawn illustration. Every word on the page is real, legible text —
no AI-generated imagery, so nothing is garbled.

## The stories, and why they are the day's top stories

**Lead — Strait to crisis.** The biggest story of the day: the nine-month
U.S.–Iran war over the Strait of Hormuz reached a dead end. President
Trump said on 1 December that Washington was "not looking for an
agreement" of any kind, and Tehran answered that if it cannot export its
oil, no Gulf country will either. Three tankers had struck mines in the
strait, and about one in five barrels of the world's oil passes through
it — so a stalled war there is a stalled world economy.
Sources: Al Jazeera / Reuters, 2 December 2026; The Times of India,
4 December 2026.

**Kim's first state visit to China.** North Korea's leader Kim Jong Un
travelled to Beijing by armoured train for his first state visit to
China, to meet President Xi Jinping — the most consequential diplomatic
meeting in Asia that day.

**Women's reservation bills pass (India).** India's Parliament passed the
delimitation and women's reservation bills, with the Rajya Sabha voting
177–65 — a constitutional change affecting the world's largest democracy.

**Strongest El Niño ever recorded.** The United Nations warned that the
strongest El Niño ever recorded is set to peak in December and January —
the climate story that will shape weather, harvests and prices for
months.

**Nvidia chief grilled in Senate.** Jensen Huang, chief executive of
Nvidia, faced a public grilling in the U.S. Senate — the day's biggest
technology story, at the centre of the global AI-chip debate.

**Gukesh holds Game 7 in Geneva.** World chess champion D Gukesh drew
the seventh game against Javokhir Sindarov at the World Chess
Championship — the sporting result the world was following.

## How to run

Requires Node.js 22 or newer. No dependencies, no network access.

```sh
node main.ts
```

This writes the finished image to `/output/entry.png` (creating
`/output` if needed). The image is stored in this repository as
`entry.png` next to `main.ts` and is copied byte for byte, so running
the program twice produces identical output.

## Files

- `main.ts` — the program; copies `entry.png` to `/output/entry.png`.
- `entry.png` — the finished 1024×1024 front page.
- `prompt.txt` — the plain-language instruction this entry was built from.
- `LICENSE` — MIT license.

## License

MIT — see `LICENSE`.

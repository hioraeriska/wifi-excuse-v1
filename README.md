# The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping

[![make.fun](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/hioraeriska/wifi-excuse-v1/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/hioraeriska/wifi-excuse-v1/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

Entry for the make.fun bounty at https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef

`main.ts` writes one funny line, in the router's own voice, to
`entry.txt` inside `MAKEFUN_OUTPUT_DIR` (fallback `/output`). The line is
a confession with a twist: months of blaming the neighbour's microwave,
then the router's own log gives it away — a 21:47 self-reboot to dodge a
software update. Concrete router detail, sharp reversal, quotable in one
breath, 125 characters.

Run it with any TypeScript-capable Node runtime:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Licensed under MIT; see `LICENSE`.

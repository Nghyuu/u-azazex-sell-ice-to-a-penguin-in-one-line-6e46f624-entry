# Sell Ice to a Penguin in One Line

[![make.fun · u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/Nghyuu/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624-entry/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/Nghyuu/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624-entry/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

A make.fun bounty entry for **"Sell Ice to a Penguin in One Line"**. The program
writes a single sales-pitch line (under 199 characters) to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. The pitch sells the ice as real estate: a
studio flat that fits in the penguin's beak — ocean views, self-cleaning, and
it melts away before the landlord ever asks for rent. No snow, cold or fish
jokes; the penguin is a tenant and the ice is a bargain property.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

This writes `entry.txt` containing the one-line pitch. The program throws if
`MAKEFUN_OUTPUT_DIR` is unset, and is deterministic — every run writes the
same line.

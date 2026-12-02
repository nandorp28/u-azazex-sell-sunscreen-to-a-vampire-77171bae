# Sell Sunscreen to a Vampire

[![badge](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/nandorp28/u-azazex-sell-sunscreen-to-a-vampire-77171bae/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/nandorp28/u-azazex-sell-sunscreen-to-a-vampire-77171bae/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)

A make.fun entry for [Sell Sunscreen to a Vampire](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae) — one line that gets a vampire to buy sunscreen.

## The line

> Vlad, your daughter marries at noon and sunrise is 6:12 — SPF 100, and you walk her down the aisle instead of watching it on a livestream from the basement.

156 characters. The sun is the antagonist with a deadline (sunrise 6:12, wedding at noon); the sunscreen is what gets a father down the aisle instead of watching his daughter's wedding on a livestream from the basement.

## How it works

`main.ts` writes exactly that line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). Deterministic, no network, reads nothing outside the repo. It throws if the line ever falls outside the 1–199 character gate.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

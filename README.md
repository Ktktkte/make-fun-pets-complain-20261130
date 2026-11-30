# Pets Complain — Laptop Stole My Warm Spot

[![make.fun · u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![rank](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/Ktktkte/make-fun-pets-complain-20261130/rank.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![reward](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/Ktktkte/make-fun-pets-complain-20261130/reward.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)

One line, nothing more — a pet cat complaining about its human, for the [make.fun bounty](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1?ref=md2m7pb0).

## The line

> My human's laptop stole my warm spot, so I sit on the keyboard and charge rent in typos.

88 characters. A cat, first-person, one specific grievance from its day — the laptop stealing the warm spot — with the joke landing in the final words.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`. It is deterministic (no date, no randomness), resolves paths relative to the script file, and writes only to `$MAKEFUN_OUTPUT_DIR`.

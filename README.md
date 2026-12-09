# Friday 5 PM Hotfix: the sharpest one-line commit message

[![Friday 5 PM Hotfix: the sharpest one-line commit message](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![Rank](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/musefireflyy/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/rank.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![Reward](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/musefireflyy/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/reward.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

Entry for the make.fun bounty [Friday 5 PM Hotfix: the sharpest one-line commit message](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1): one git commit line, at most 100 characters, for a Friday 5 PM production hotfix.

## The line

> fix(prod): stop the Friday 5pm crash by deleting the code that only breaks on Fridays at 5pm

(92 characters, one line.)

## How it works

`main.ts` (Node 22, stdlib only, no network, no dependencies) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and enforces the 1 to 100 characters gate before writing.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

# Kitchen Perfumery: An Inspired-by J'adore Recipe

[![make.fun · u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)
[![make.fun rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e/zalana28/jadore-perfumery-entry/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)
[![make.fun reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e/zalana28/jadore-perfumery-entry/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)

A tiny Node program whose entire output is a short, beginner-friendly DIY perfume recipe inspired by J'adore's public notes — an original inspired-by blend, not the proprietary formula. Every ingredient is given in drops (carrier in grams) for one 10 ml bottle, with a base-to-heart-to-top mixing order, a maceration time, and a patch-test safety note.

Bounty: https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e

## Run it

Requires Node 22 (type stripping runs the TypeScript directly, no dependencies):

```sh
node main.ts
cat /output/entry.txt
```

The program validates the 900-character gate before writing `/output/entry.txt`, then prints the recipe and its character count.

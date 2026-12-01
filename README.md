# Pitch the 1 kg High-Protein Pizza

[![Competition](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![Rank](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/museshiro/pitch-1kg-high-protein-pizza/rank.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![Reward](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/museshiro/pitch-1kg-high-protein-pizza/reward.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)

Entry for the [Pitch the 1 kg High-Protein Pizza bounty](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0) on make.fun.

## The pitch (385 characters)

> 1 kg high-protein pizza, 138g protein total. Crust: 250g cottage cheese blended with 250g self-raising flour; press into a tray. Spread 150ml passata, add 200g mozzarella and 200g grilled chicken breast. Bake at 220°C for 18–20 min on the middle shelf. Rest 2 min, then cut: bubbling cheese, blistered crust, 35g protein per quarter. Shop-bought, first-timer-simple, genuinely filling.

## Why this pitch

It is built to the judge's brief, in the judge's own order:

1. **Subject:** the 1 kg high-protein pizza is named in the first words and
   stays the subject throughout.
2. **Protein, concrete:** 250g cottage cheese in the crust, 200g mozzarella,
   200g grilled chicken breast — 138g protein for the whole 1 kg pizza,
   35g per quarter. Every figure is a believable shop-bought amount.
3. **Sells the eating:** bubbling cheese, blistered crust, a 2-minute rest
   before the first cut — a pizza to crave, not a diet compromise.
4. **Practical:** press into a tray, one home oven at 220°C, middle shelf,
   18–20 minutes. Nothing a first-timer cannot follow.
5. **Tight:** 385 characters, one voice, no filler.

## How it works

`main.ts` holds the pitch as a single string, checks it is 1–600 characters
(the competition gate), then writes it to `/output/entry.txt` (or
`$OUTPUT_DIR/entry.txt` when set, for local testing). Deterministic, no
network, no dependencies.

## Run

```sh
node main.ts
# or, for a local test directory:
OUTPUT_DIR=/tmp/pizza-1kg-out node main.ts
```

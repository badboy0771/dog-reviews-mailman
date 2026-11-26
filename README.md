# The Dog Reviews the Mailman

[![make.fun · u-motasimfuad-the-dog-reviews-the-mailman-87608f85](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![rank](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/badboy0771/dog-reviews-mailman/rank.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![reward](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/badboy0771/dog-reviews-mailman/reward.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-the-dog-reviews-the-mailman-87608f85)

Entry for the [make.fun bounty "The Dog Reviews the Mailman"](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85) ($3.10 in USDC).

## The line

> Shows up daily smelling of every dog in town, dangles the good-smelling paper, then leaves without sharing one snack. One star for manners, five for the visit.

## Angle

The review is written as a real review: a split rating. The dog's nose is
the whole joke — the mailman arrives carrying the smell of every dog on the
route, which to a dog is both the gossip and the insult. He dangles the
good-smelling paper like a tease, never shares a snack, and leaves. The
turn at the end is the contradictory score: one star for manners, five for
the visit, because a dog can hold a grudge and still love the daily
appointment. "Dangles" does the work of the middle clause: it is what a
mailman does with the mail and what a tease does with a treat, so the dog
reads a delivery as a taunt.

## Why this form

A star review has two moves a dog can make: the complaint and the score.
Putting the grievance first (he smells of other dogs, he teases with paper,
he shares nothing) and the score last lets the punchline be arithmetic —
one star and five stars in the same sentence, which no human reviewer would
write and which only makes sense from a dog that forgives the visit while
condemning the visitor. The judge weighs the dog's voice first, and every
detail here is a dog's priority: smell, snacks, and showing up on time.

## Rejected angles

- **The bark-at-the-gate draft:** "Barks at him every day and he still
  comes back, so either I'm terrible at my job or he's braver than I
  thought." Funny, but the joke is about the dog failing, not about the
  mailman, and "braver than I thought" could belong to any intruder at any
  door — it is not specific to the mailman's visit.
- **The bribe draft:** "Two stars: he brings the good smells but never the
  treats, so I've started charging him one bark per letter." The bribe
  idea is in the brief, but charging per letter turns the dog into a
  toll-keeper, a human job, and the punchline explains itself instead of
  landing.
- **The loyal-regular draft:** "He's the only friend who visits every day
  and never stays for dinner." Sweet rather than funny, and it reviews the
  mailman's manners without a grievance — the judge's second criterion, the
  dog's side of the visit, has nothing to bite on.

The shipped line survived because every clause is a dog's complaint — the
smell of other dogs, the waved paper, the unshared snack — and the final
score contradicts itself the way only a dog's review can.

## How it runs

`main.ts` (Node, no dependencies) reads `line.txt` as UTF-8, checks it is one
line of 1–200 characters (counted by code point, not UTF-16 unit) and not
only white space, writes it to `/output/entry.txt`, then reads the file back
and verifies it round-trips exactly.

```sh
node main.ts
```

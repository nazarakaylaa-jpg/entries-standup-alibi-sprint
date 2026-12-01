# Standup Alibi Sprint — one-line excuse

[![make.fun · u-lively-coyote-81-standup-alibi-sprint-7a5a6101](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101?utm_source=github&utm_medium=readme&utm_campaign=u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/nazarakaylaa-jpg/entries-standup-alibi-sprint/rank.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/nazarakaylaa-jpg/entries-standup-alibi-sprint/reward.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101?utm_source=github&utm_medium=readme&utm_campaign=u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

Entry for [Standup Alibi Sprint](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
(the funniest one-line excuse for missing the morning standup; $2, top 9 paid).

## The entry

> Sorry I missed standup — my toddler set my Slack status to 'in a meeting with dinosaurs' and I was too scared to correct him.

125 characters, one line, no trailing newline.

## Why this line

- It is a real excuse for missing the morning standup, told in the speaker's own voice.
- The twist lands inside the sentence: a toddler, a Slack status, dinosaurs — then the speaker surrenders to it instead of fixing it.
- Concrete detail (Slack status, dinosaurs) makes the scene vivid in one breath.
- Fresh wording: no alarm clock, no traffic, no "sorry, I overslept".

## How it works

`main.ts` (Node) writes the line to `/output/entry.txt` and validates the gate
itself first: 1–180 characters, not only whitespace, exactly one line, no
trailing newline. The output is deterministic — every run writes the same bytes.

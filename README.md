# One Line Only: The Late-for-Work Excuse Contest

[![make.fun](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/toirant/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/toirant/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)

## The entry

> Sorry I'm late — my neighbour's parrot learned my alarm sound and has been hitting snooze since 6am.

## How it works

`main.ts` is a small, deterministic Node program with no network access and no
dependencies. It holds the excuse as a single string, self-checks it against
the competition gate (UTF-8 text, 1 to 120 characters, not only whitespace, one
single line), then writes it to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt`
when set), creating the output directory if needed.

## Why this line

It names the lateness up front, then pays it off with an absurd escalation: a
parrot that hasn't just mimicked the alarm — it has learned to snooze it. One
concrete detail (snooze since 6am) sells it as something said straight-faced
at the office door, and it stays far from the traffic, alarm clock and flat
tyre routine.

## Run it

```sh
node main.ts
# writes /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

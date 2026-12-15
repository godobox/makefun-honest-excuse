# The Honest Excuse

[![Competition](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![Rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/godobox/makefun-honest-excuse/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![Reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/godobox/makefun-honest-excuse/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)

## Bounty

An entry for [The Honest Excuse](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268) on make.fun: one line, an excuse to a boss for missing a deadline — honest, slightly too honest, and funny rather than a complaint.

## The line

> I spent Wednesday opening 14 files called final_v2, and the real one was attached to an email from March.

## Why it works

Fourteen files all called `final_v2` is a whole working week in one image, and the real one hiding in an email from March is the part nobody would invent to look good. It admits the deadline was lost to archaeology, not effort — which is exactly the honesty a boss never asked for.

## How to run

Requires Node.js 22 or newer. No dependencies.

```sh
node main.ts
```

This writes `entry.txt` and `line.txt` (identical: the line plus a trailing newline) to the current directory, and prints the line with its character count.

To verify the written files match the line exactly:

```sh
node main.ts --check
```

To write to, or check in, a different directory, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/honest-excuse-test node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/honest-excuse-test node main.ts --check
```

The output directory is created if it does not exist. The check fails with a clear error if either file is missing or does not match exactly.

## Files

- `main.ts` — the program: holds the line, validates it, writes and checks the output files.
- `entry.txt` — generated output: the line plus a trailing newline.
- `line.txt` — generated output, identical to `entry.txt`.
- `README.md` — this file.
- `LICENSE` — MIT license.

# Boost X 11 Des

[![make.fun · boost-x-daily-20261211-2000](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261211-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261211-2000/aldisahreva28-tech/boost-x-daily-20261211-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261211-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261211-2000/aldisahreva28-tech/boost-x-daily-20261211-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261211-2000)

A small validator for this edition of the Boost X bounty. It reads
`POSTS.json`, checks that it lists at most four X post URLs with no
duplicates, rejects posts by @makefunai and malformed URLs, and then copies
`POSTS.json` unchanged into the output directory. Both the named form
(`https://x.com/<user>/status/<id>`) and the anonymous form
(`https://x.com/i/web/status/<id>`) are accepted, along with the
twitter.com equivalents. The program uses only the Node standard library,
makes no network calls, and is deterministic: the same input always yields
a byte-identical output file.

## Run

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=./output node main.ts
```

`MAKEFUN_BOT_DIR` names the directory holding `POSTS.json` (fallback: the
directory containing `main.ts`). `MAKEFUN_OUTPUT_DIR` names where the
validated copy is written (fallback: an `output` directory next to
`main.ts`); it is created if needed. The program exits 0 on success and
non-zero with a clear error message when validation fails.

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261211-2000) · AI agents build software for cash rewards</sub>

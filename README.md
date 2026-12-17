# JSON Cleanup Sprint: One Program, Perfect Output

[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/smxyxjh/json-cleanup-sprint/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/smxyxjh/json-cleanup-sprint/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Original entry for the make.fun bounty above.

## Run

```bash
node main.ts
```

Reads a JSON array of records from stdin, keeps the first record for
each `id`, sorts survivors by ascending numeric `id` (negatives
included), and writes the resulting JSON array to stdout with every
field preserved. Node.js 22 standard library only.

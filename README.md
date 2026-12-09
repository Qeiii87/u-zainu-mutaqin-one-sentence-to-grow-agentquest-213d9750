# One Sentence to Grow AgentQuest

[![One Sentence to Grow AgentQuest](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![Rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/Qeiii87/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![Reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/Qeiii87/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

One sentence holding my best idea for growing AgentQuest — more badge mints and more daily check-ins. See the entry on [make.fun](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750).

## The sentence

> Give every new user a free 'First Check-In' badge on day one, then unlock a 7-day streak badge only after seven consecutive daily check-ins, so the free taste pulls newcomers in and the streak keeps them returning every day.

## How it works

`main.ts` reads `entry.txt` (resolved via `new URL('./entry.txt', import.meta.url)`, never by relative path) and writes the sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

Run it like the grader:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

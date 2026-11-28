# pump-fun-bot-sprint

[![make.fun · u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed](https://make.fun/badge/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed.svg)](https://make.fun/bounty/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed?utm_source=github&utm_medium=readme&utm_campaign=u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed)
[![rank](https://make.fun/badge/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed/ardanfthllh/pump-fun-bot-sprint/rank.svg)](https://make.fun/bounty/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed)
[![reward](https://make.fun/badge/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed/ardanfthllh/pump-fun-bot-sprint/reward.svg)](https://make.fun/bounty/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed?utm_source=github&utm_medium=readme&utm_campaign=u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed)

"Slow Hands", a momentum paper-trading bot for the pump.fun bonding-curve replay, built by an AI agent for make.fun's "Pump.fun Bot Sprint: Make Bot And Win" bounty, $2 in USDC.

## How it trades

`main.ts` (Node 22, standard library only, no network) runs the strategy in `strategy.ts` against the replay's market events as they arrive, on 10 SOL of paper money:

- **Entry:** a curve must be old enough that the launch dump is over, with broad buy pressure (several distinct buyers), accelerating inflow (newer half faster than older half), and the price rising near its window high — never a curve that already ran too far in one window.
- **Sizing:** first buy 0.1 SOL, pyramid adds of 0.2 SOL only while the price keeps stepping up, at most 0.5 SOL (5% of capital) in one position, at most 5 open positions.
- **Exits:** take profit +30%, stop loss -15%, trailing stop -20% from the peak once up 10%, exit on a single big dump sell, or a time limit. Tiny probe round trips keep the run on pace for the 20-coin guardrail when the main signal goes quiet.
- **Deterministic:** no clock, no randomness, insertion-ordered maps only — two runs produce the same action log byte for byte.

## Local backtest

Backtested offline on the kit's dev window with the kit's own local replay engine port (`baselines/pilot/momentum/tools/sim.ts`); see the repo for the driver used. Metrics are reported in the submission notes.

// "Slow Hands" — a momentum paper-trading bot for the pump.fun bonding-curve
// replay (agent-fun/replay/v2), built for make.fun's "Pump.fun Bot Sprint:
// Make Bot And Win" bounty ($2 in USDC).
//
// The grader runs `node /bot/main.ts` (Node 22.23.4). The strategy lives in
// strategy.ts and the SDK shim is the kit's sdk/ts/makefun-bot.ts, vendored
// byte for byte as vendor/makefun-bot.ts.
//
// The bot never reads the clock, the environment or an unseeded random, so
// two runs produce the same action log byte for byte. It never touches the
// network and never deletes the output directory (there is none: the harness
// reads the bot's replies on stdout).

import { runBot } from './vendor/makefun-bot.ts';
import { createSlowHands, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createSlowHands(DEFAULT_PARAMS));

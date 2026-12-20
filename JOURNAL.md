# JOURNAL: VGC Rulebreak

> random notes on decisions, pivots, bugs, and whatever else is worth remembering later.
> newest stuff at the top.

## 2026-11-29: verified study pages and fixed a timestamp test flake #milestone

new study pages, Blunder Replay, Habit Recovery, and Matchup Desk passed everything cleanly with no phone overflow. first full run tripped a pre-existing Study T invariant comparing wall-clock `|t:|` simulator timestamps across identical traces, excluded `|t:|` lines like the Rage Fist test already does.

## 2026-11-29: marked the Matchup Desk evidence boundary #decision

Matchup Desk draws the flow from sourced teams through open-sheet previews to the limited claim the repo can actually back, flagging missing checkpoints, outcomes, and move-selection replays so it reads as a reference-pool check rather than a fake transfer result.

## 2026-11-28: published completed study pages and exposed evidence gaps #milestone #decision

added result pages for Studies A, R, S, F, and T plus evidence pages for Study P's repeated-rollout call (leaving damage/Speed blank where ignored artifacts are missing), habit recovery (0/16 candidates, 16/452 Protect uses, 57-decision comparison), and the 3 attributed Regulation M-B teams (18-preview validation, cross-play labeled unmeasured).

## 2026-11-10: documented Study T interpretation limits #milestone

added explicit human-skill and metagame-optimality caveats next to Study T's protocol and results: a one-threshold agent on a finite pool measures conditional score shifts, not human difficulty or solved play.

## 2026-11-10: held the Study T rules background fixed #milestone #decision

added `compare-tera-mega --rules-mode mechanic-only` (keeping `full` as default) by copying Champions Doubles Custom Game for both cells, restoring Gen 9 Tera eligibility without Mega in one cell and keeping native Mega in the other so we don't have to port Mega forms onto Gen 9.

across 216 training games and 540 eval replays (1 stalled before turn 1, dropping its block), pooled transfer loss was 0.1111 PPG for Tera-to-Mega and -0.1874 for Mega-to-Tera, with zero adaptation recovery either way.

## 2026-11-10: compared both Tera/Mega directions and native budgets #milestone #decision

added `compare-tera-mega` transferring one learned HP activation threshold across a shared rule that can issue both Tera and Mega, removing the heuristic's unconditional Mega bonus and comparing against native B and 2B baselines.

default run (216 train, 540 eval, 1 stall) gave 0.0000 PPG transfer loss Tera-to-Mega and -0.0784 Mega-to-Tera (95% CI [-0.2353, 0.0000]), zero recovery, and native gaps inside noise.

## 2026-11-09: built legal sourced OTS reference matchups #milestone #decision

froze attributed public sand, snow, and rain pastes for Study F and added `build-ots-references` validated against pinned Showdown Regulation M-B (rejected a derivative snow paste with an illegal Poison Point Sneasler and swapped in the linked original team instead). sets up 18 bring-six/pick-four previews without claiming transfer outcomes yet.

## 2026-11-09: compared fixed vs new opponent pools under full transfer #milestone #decision

extended `measure-full-transfer` with `--compare-opponent-pools`, freezing extra snow and electric-terrain evaluation teams to measure team-distribution shift across identical checkpoints and battle seeds.

## 2026-11-09: measured full-ruleset transfer on held-out teams #milestone #decision

added Study F's `measure-full-transfer` moving from Gen 9 doubles to the full Champions custom-game mod with the 5-param Protect policy + CEM optimizer (rain/sun train, tailwind val, bulky/sand held-out; level 50, zero EV/SP, neutral natures so stat conversion can't break).

pilot (108 train, 216 eval, 1 turn-limit block dropped leaving 53) gave -0.0011 PPG pooled transfer loss (95% CI [-0.0588, 0.0556]).

## 2026-11-08: built public-only opponent Speed uncertainty reporter #milestone #decision

added `report-speed-uncertainty`, a constraint engine generating legal lv50 Speeds from public base Speed + EV/SP system and narrowing strictly from own stat, observed move order, Tailwind, and Trick Room (no private IVs, requests, or invented priors). synthetic example narrows the EV prior from 63 values (46-108) down to 9 (72-80).

## 2026-11-08: compared legal Speed builds and pivot exposure #milestone #decision

added `compare-speed` contrasting Gen 9 EVs vs Champions Stat Points (`max(0, 8*n - 4)` EVs at lv50 31 IV). caught the unavoidable minimum-Speed exception: Brave Incineroar hits 58 Speed at 0 IV in Gen 9 vs 72 Speed at 31 IV in Champions!

across 1,536 one-turn Parting Shot vs hard-switch branches, exact matches had zero difference while minimum-Speed move order flipped in every normal and Trick Room pair (+0.1397 max-HP damage fraction contrast in normal, -0.1397 under Trick Room).

## 2026-11-08: measured Protect PP x Rage Fist interaction #milestone #decision

added `rage-fist-interaction` crossing Protect PP (16 vs 8) and Rage Fist persistence (persist vs reset) across 864 games on seeds 101/202/303 (425.71s on 4 workers).

interaction came out flat 0.0000 CI [0, 0] for both heuristic (0.6296 PPG everywhere) and random (-0.0093 reset effect) simply because Protect never ran low (max 5 uses in a game, minimum 3 PP left). also fixed a crash where compact simulator choices after slot 1 faints needed explicit `pass` tokens before switch-cost slot mapping.

## 2026-11-07: estimated Rage Fist switch costs per opportunity #milestone #decision

added `estimate-switch-cost` (`src/vgc_rulebreak/switch_cost.py`) comparing voluntary switches vs the first legal move across paired rollouts. fixed a nasty replay-reconstruction bug where a player-2 branch stopped mid-step and blocked on a half-submission :/

## 2026-11-07: isolated Rage Fist hit-counter persistence #milestone #decision

added `gen9rulebreakragefistpersist` and `gen9rulebreakragefistreset` overlays over Gen 9 Doubles Custom Game (reset only adds an `onSwitchOut` hook clearing `timesAttacked`), keeping Champions' PP and stat changes out of the comparison.

## 2026-11-07: built belief-free checkpoint comparison for Study P #milestone #decision

added `compare-checkpoints` comparing `source-s11-g01`, `adapted-s11-g01`, and `native-s11-g01` strictly on observable board state, parameters, and rollouts (explicitly forbidding mental-state words like "believed", "thought", or "hoped" in synthesized text).

both policies had `scarcity_slope = 0.0`, 0 Protect depletions, identical 0.333 PPG under `protect-8`, and 100% decision agreement across all 57 evaluated decisions.

## 2026-11-07: added Study P repeated-rollout replay explanations #milestone #decision

added `explain-replay` to step a replay prefix, reseed Showdown's PRNG, and branch paired rollouts across legal actions. on `g00007` turn 3 (180 rollouts, Maushold at 8/8 Protect PP, 0 depletions), Population Bomb on slot 2 beat Protect by +0.250 PPG (95% CI [+0.050, +0.450]).

## 2026-11-07: normalized Study P candidate mistakes by opportunities #milestone #decision

added a consecutive-Protect detector normalized by eligible slot opportunities (same Pokémon chose Protect in that slot last turn, Protect is legal now, and a legal alternative exists). across all 72 rerun games, found 0 consecutive-Protect flags out of 16 eligible decisions.

## 2026-11-06: ran multi-seed Protect-only training and evaluation #milestone

built `protect-rerun` and `protect-multi-seed` (seeds 11, 29, 47) on the isolated `gen9rulebreakprotect16` and `gen9rulebreakprotect8` formats. across 72 training + 72 held-out games, policies picked Protect 16 times in 452 opportunities (3.54%, matching the audit's 3.4%) with zero depletions across every replicate, confirming 8 PP doesn't bind without stall incentives.

## 2026-11-03: built Study A anti-meta comparisons and adopted real ladder dumps #milestone

switched Study A from synthetic usage fixtures to real Season M2 (June 2026) and Season M3 (July 2026) Champions ladder dumps, added Mega Evolution and Trick Room awareness to `HeuristicAgent` (so it stops benching slow sand anchors), and built `BroadlyTunedAgent`, `MetaTunedAgent`, and `AdaptedAntiMetaAgent`.

against our Hippowdon sand team (`experiments/teams/anti-meta.json`, 0.75 PPG vs held-out meta teams), `MetaTunedAgent` discounts the off-meta anchor (-25.0 priority) and loses 1.0 PPG while `AdaptedAntiMetaAgent` recovers fully. against the shifted July Bloodmoon/Trick Room meta (where Pelipper and Ursaluna-Bloodmoon crossed the 15% ban cutoff), Hippowdon sand drops from 0.50 to 0.25 PPG. also ran an 8-game 8-PP pilot that hit zero depletions.

## 2026-10-25: picked anti-meta teams for Study A #decision

decided to grow by individual rule/meta studies, starting with Study A from AnAverageRyan's "The Anti-Meta Mindset" (Hippowdon climbing past banned >15% usage staples). went with anchored search rather than pure exploiters or hand-picked favorites so the process stays measurable.

## 2026-10-23: deployed showcase to Vercel and built the Champions client site #milestone

deployed the Astro showcase at `vgc-rulebreak.vercel.app`, building a title screen, Study P, Battle Log (explicity marking the 7 games that stalled before turn 1), and 1,188 battle pages from a 5.2 MB `web/data/` export with separate pre-turn and post-turn snapshots so KOs/switches don't contradict the turn log.

## 2026-10-23: audited the old Protect runs and built a Protect-only format pair #incident #decision

ouch, auditing the 1,188 exported games revealed a huge confound :/ `protect-16` had mapped to standard Gen 9 doubles while `protect-8` ran the full Champions mod (which also changed stats, general PP, and move behavior), and the old metric lumped Detect and Spiky Shield in with Protect! actual Protect use was just 252/7,329 opportunities (3.4%, median 8 turns, lowest observed PP was 5).

added a repo-owned format overlay copying Gen 9 Doubles Custom Game twice with only Protect's starting/max PP changed (updating move slots too so switching doesn't reset the cap), keeping old runs labeled separately.

## 2026-10-23: first Protect CEM training showed no habit to break #result

trained `TrainedProtectAgent` (5 Protect params, CEM, 10 gens, pop 10, seeds 11/29/47) with shared battle seeds per mirrored pair (fixing mirror-match noise where the old heuristic lost 6/6 in gen 0). held-out PPG stayed flat inside noise (source 0.500->0.417, native 0.333->0.417, adapted 0.278->0.264) with ~5% Protect use and 0 depletions, so no habit-recovery curve to plot.

## 2026-10-22: corrected the misleading agent descriptions #incident

caught a bad doc mistake from 10-21: `SourceAgent`, `NativeAgent`, and `AdaptedAgent` weren't trained checkpoints at all, just the heuristic with different hand-written Protect weights (and at `adaptation_progress = 1.0`, `AdaptedAgent` scored identically to `NativeAgent`). updated the journal and `agents/variants.py` docstrings so nobody mistakes rule diffs for learned habit recovery.

## 2026-10-22: recorded per-game replays and switched species to stat sigils #milestone #decision

added `--output-dir` to `evaluate` and `compare-agents` to write `results.json` plus ~9.5 KB gzipped replays (`replays/`, tracking the full protocol log minus requests plus per-side decisions).

decided against Pokémon sprites/official art due to Showdown AGPLv3 exclusions, Smogon non-profit limits, Nintendo IP, and TPC press-kit restrictions, using hexagonal stat sigils and original robot coaches in `web/design/` instead :)

## 2026-10-21: froze eval controls and sized the pilot #milestone

froze held-out test teams (`test-annihilape-bulky`, `test-balance-pivot`), baselines (`HeuristicBaseline`, `RandomBaseline`), and eval seeds `[101, 202, 303]`. fixed doubles choice generation for trapped slots and negative ally targets (`-1`, `-2`), sizing the full sweep at 15 pairs/matchup (2,700 games, ~5.1h budget).

## 2026-10-20: verified Showdown mechanics, OTS manifest, and baseline agent #milestone

wired up the Pokémon Showdown battle-stream adapter (`verify-mechanics`: Protect 16 vs 8 PP, Rage Fist reset on switch in Champions, lv50 Speed diffs), froze 6 OTS archetypes into train/val/test splits (`experiments/teams/protect-pp.json`), and got `HeuristicAgent` to 90% (9-1) against `RandomBaseline` at 5.34 decisions/sec.

## 2026-10-04: setup-uv@v9 tag didn't exist and kicked off VGC Rulebreak #incident #decision

CI couldn't resolve `setup-uv@v9` even though `v9.0.0` existed (the moving `v9` tag wasn't published, newest single-digit tag was `v7`).

scoped `vgc-rulebreak` around competitive doubles battle research (separate from the 60-card TCG repo) starting with Protect PP scarcity, keeping all claims tied strictly to agent/rollout evidence rather than claiming solved human play.

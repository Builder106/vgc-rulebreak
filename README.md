# VGC Rulebreak

[![CI](https://github.com/Builder106/vgc-rulebreak/actions/workflows/ci.yml/badge.svg)](https://github.com/Builder106/vgc-rulebreak/actions/workflows/ci.yml)
[![Python](https://img.shields.io/badge/python-3.12-blue.svg)](https://www.python.org/downloads/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](#license)

![VGC Rulebreak asks how competitive agents handle new rules in Pokémon Showdown, with a split shield showing Protect at 16 and 8 PP.](assets/vgc-rulebreak-banner.svg)

VGC Rulebreak uses Pokémon Showdown to test what competitive agents do when part of the game changes. Each study changes one rule, team pool, or battle mechanic and keeps the rest of the setup recorded.

| Study | Question | Status |
| --- | --- | --- |
| P: Protect PP | Does cutting Protect from 16 PP to 8 make an agent's old habits costly? | Corrected rerun completed; no depletion observed |
| A: Anti-meta teams | How strong can a team built around an off-meta anchor get, and do meta-tuned agents pay for their assumptions? | [Results](docs/anti-meta.md) |
| R: Rage Fist | Does switching reset the move's hit counter? | [Results](docs/rage-fist.md) |
| S: Speed | How do legal stat builds affect move order and slow pivots? | [Results](docs/speed.md) |
| F: Full transfer | How much does the source agent lose and recover under Champions rules? | [Results](docs/full-transfer.md) |
| T: Tera and Mega | How does learned activation timing transfer in each direction? | [Results](docs/tera-mega.md) |

The first Study P batch compared standard Gen 9 with the full Champions mod. That mod changes more than Protect, so those games cannot isolate the PP change. The repository now uses paired formats, `gen9rulebreakprotect16` and `gen9rulebreakprotect8`, for the single-factor rerun. The rerun found no Protect depletion in standard games.

The [research plan](RESEARCH.md) describes the Protect, Rage Fist, Speed, full-transfer, and Tera/Mega studies. Each result page keeps its sample, uncertainty, and interpretation limits next to the result.

## Study P

The original comparison has 99 checkpoints and 1,188 held-out games. No agent ran out of Protect PP, but the two formats differed in other mechanics. Those games cannot tell us what the PP change alone did. The [study audit](docs/protect-pp-audit.md) records the problem.

The [live showcase](https://vgc-rulebreak.vercel.app) contains the recorded games and open team sheets. The [roadmap](ROADMAP.md), [showcase brief](docs/showcase.md), and [site design notes](web/DESIGN.md) describe the rest of the project.

## Corrected Protect formats

Both experimental formats copy the same pinned Gen 9 Doubles Custom Game rules. One leaves Protect at 16 PP. The other sets its starting and maximum PP to 8, including the move slot restored after a switch. Live simulator tests check the format settings and battle requests. Broader paired checks and a scarcity pilot are still needed before making an outcome claim.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/diagrams/protect-formats-dark.png">
  <img src="assets/diagrams/protect-formats.png" alt="The pinned Gen 9 doubles format branches into Protect 16 and Protect 8 formats. Both feed the format fixtures, which compare their settings and battle requests." width="841">
</picture>

These are experimental formats, not official regulations. The existing 1,188 games still belong to the earlier Gen 9 versus full Champions comparison. [Edit this diagram](assets/diagrams/protect-formats.html).

## Rage Fist formats

Study R uses `gen9rulebreakragefistpersist` and `gen9rulebreakragefistreset`.
Both copy the pinned Gen 9 Doubles Custom Game format. The first preserves the
hit counter; the second clears it on switch-out. Protect stays at 16 maximum PP,
and all other rules and mechanics stay Gen 9. `ShowdownProcess` loads both formats
without editing the upstream checkout. Live fixtures in `tests/test_rage_fist_formats.py`
check identical settings, stats, PP, and pre-switch battle logs, then verify hit
counts, Rage Fist power, and damage after manual, pivot, and forced switches.
The [Study R switch-cost analysis](docs/rage-fist.md) compares voluntary switches
with a fixed legal stay action through paired rollouts and normalizes signed
costs by eligible switch opportunities. `estimate-switch-cost` reports each format
and opponent separately, retaining replay evidence and uncertainty.
The [Protect PP interaction experiment](docs/rage-fist-interaction.md) adds four
combined formats and `rage-fist-interaction` for a matched 2-by-2 with shared
battle/policy seeds, mirrored seats, and evaluation-seed bootstrap intervals.

## Run the study tools

Use Python 3.12 and uv 0.12.5:

```sh
uv sync --frozen --group dev
uv run vgc-rulebreak check experiments/protect-pp.json
```

This checks the declared PP variants, pinned simulator revision, and independent training seeds. It does not inspect the simulator's effective formats. The live tests in `tests/test_protect_formats.py` do that.

Run deterministic mechanics verification against a local Pokémon Showdown process:

```sh
uv run vgc-rulebreak verify-mechanics --spec experiments/protect-pp.json
```

This checks Protect's 16 versus 8 maximum PP, Rage Fist's hit counter after switching, and the Speed formulas.

To try the comparison harness with its hand-written source, adapted, and native agents, keep every game:

```sh
uv run vgc-rulebreak compare-agents --quick --output-dir runs/compare-quick
```

This writes `results.json` and a gzipped replay for each game to `runs/compare-quick/`. These agents use hand-written Protect scoring rules, so this command checks the harness. It does not measure learned adaptation.

```sh
uv run vgc-rulebreak check experiments/protect-pp.json --require-ready
```

This exits with code 1 while the study spec still has missing declarations. [CONTRIBUTING.md](CONTRIBUTING.md) lists the checks and exit codes.

## Run the showcase

The site lives in `web/`. To check and build it locally:

```sh
cd web
npm ci
npm run check
npm run lint
npm run build
npx playwright install chromium
npm run test:browser
```

The committed `web/data/` export contains all 1,188 battle records. To rebuild it from evaluation runs, point `vgc-rulebreak export-showcase --runs` at the run directory and set `--output web/data`. The export gets move names from the pinned Showdown checkout. For a public build, set `SITE_URL` to its origin so Astro can write canonical URLs and the sitemap.

## Showcase data

Each evaluation run writes a `results.json` index and a compressed replay for each recorded game. `export-showcase` reads both, writes the compact `web/data/` export, and Astro uses that export to build the study, log, team, and battle pages.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/diagrams/showcase-data-dark.png">
  <img src="assets/diagrams/showcase-data.png" alt="The results index and compressed game replays join in export-showcase. It writes web/data, which Astro reads to build the public study and battle pages." width="876">
</picture>

The current export comes from the earlier comparison. Its format IDs and replays retain that provenance. The site does not turn those games into a Protect-only experiment. [Edit this diagram](assets/diagrams/showcase-data.html).

## Repository layout

| Path | Contents |
| --- | --- |
| `src/vgc_rulebreak/` | Specification validation, simulator adapter, fixtures, and CLI |
| `experiments/` | Versioned study specifications |
| `tests/` | Control-validation and CLI checks |
| `web/` | Static showcase, exported games, and browser checks |
| `RESEARCH.md` | Questions, controls, evaluation, and sources |
| `ROADMAP.md` | Implementation milestones and exit criteria |
| `docs/showcase.md` | Blunder Replay, Habit Recovery, and Matchup Desk brief |
| `JOURNAL.md` | Decisions behind the project |

Training data, checkpoints, raw replays, and generated reports stay out of Git. The smaller `web/data/` export is committed so the public battle pages can be rebuilt.

## License

The project's code is licensed under [MIT](LICENSE). Third-party simulator code, Pokémon assets, datasets, and model weights keep their own terms.

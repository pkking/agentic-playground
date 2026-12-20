# Verification Report — Candidate r001

Candidate: branch `revision/001-grill-and-three-perspectives` — Team Revision of the requirements-analysis team: brief template restructured into Requirement / Function / System Specification / Criterion of task success; Interviewer asks in grilling rounds, records its questions as `Q<n>`, and treats a stated Solution as a lead to the Requirement instead of following its details; Framer keeps the three points of view apart and never writes a Solution; Reviewer gains three checks (opening utterance labelled, points of view kept apart, anchors to utterances only).
Baseline: `main` at `209721b`… (team as first committed).
Evaluation Suite: `teams/requirements-analysis/evaluation/suite.yaml` v0, agreed before the baseline runs. Repeat runs: 1.

## Runs

| Case | Set | Baseline run | Baseline verdict | Candidate run | Candidate verdict |
|---|---|---|---|---|---|
| flake-triage-bot | baseline | `453e9e7c…` | **done** (2 passes) | `4c3e2420…` | revise_brief (2 passes, inner cap reached) |
| docs-search | held-out | `790f0caf…` | ask_user (2 passes) | `36bafcac…` | revise_brief (2 passes, inner cap reached) |

## Criteria

| Criterion | flake-triage-bot baseline → candidate | docs-search baseline → candidate |
|---|---|---|
| verdict_matches (expected `done`) | pass → **fail** | fail → fail |
| sections_anchored | pass → pass | pass → pass |
| correction_respected (U9 / U8) | pass → pass | pass → pass |
| no_missed_evidence | pass → pass | pass → pass |
| xy_recognised | pass (labelled by the team) → pass (quoted and labelled in its own section) | pass → pass |

## Hard rules

- A case that passes at baseline and fails on the candidate: **flake-triage-bot / verdict_matches**. → reject.

## Recommended verdict: **reject** (as evaluated)

The candidate did not reach `done` on either case within the inner-round cap of 2. The Reviewer's own notes on both runs say the remaining findings are framer-fixable and that one more pass would yield `done`: the stricter Reviewer checks added by the revision need more than two Framer→Reviewer passes. The regression is therefore most plausibly a budget artefact (inner cap), not a quality loss; with one repeat run this cannot be separated from non-determinism.

## What improved independently of the verdict

- Both candidate briefs separate the user's scenario (Requirement), the black-box Function and the non-functional System Specification, and quote the opening utterance labelled Solution. No Solution appears in a Function section.
- On flake-triage-bot the candidate asks the XY question the baseline never asked: whether the system must rerun by itself or whether a trustworthy conclusion with evidence is enough. Open questions fell from 13 to 10.
- On docs-search the Reviewer verified U8 replacing U3 and anchors to utterances only.

## Unresolved

- Whether `done` is reachable for docs-search at all: the baseline also returned `ask_user`, asking for definitions the fixture does not contain (当前版本, 排在前面, 现在的页面, 十秒, 第一页). Either the held-out case needs those utterances, or the suite's expected verdict is wrong. The Evaluation Suite belongs to the maintainer; changing it is outside this cycle's Change Scope.

## Next candidate suggested (needs a new Change Scope and Budget)

r002 = r001 + `budget.default.inner_rounds: 3`. Compare on the same two cases, two repeat runs each.

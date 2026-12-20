# Verification Report — Candidate r002

Candidate: branch `revision/002-inner-rounds-3` = r001 (grilling interviewer; Requirement / Function / System Specification / Criterion template; stricter Reviewer) + `budget.default.inner_rounds` 2 → 3. Change Scope and Budget approved by the maintainer (U18): one candidate iteration, two repeat runs per case.
Baseline: `main` team definition, re-run on the revised fixture 03 (suite v1) and on fixture 02, two repeat runs.

## Runs

| Case | Set | Baseline v1 (run 1 / run 2) | Candidate r002 (run 1 / run 2) |
|---|---|---|---|
| flake-triage-bot | baseline | `f3e5962c…` done · `9c1536b6…` done | `76bed7d5…` revise_brief (3 passes) · `f84655f7…` **ask_user** (1 pass) |
| docs-search | held-out | `6c7a4eda…` ask_user · `ee550529…` ask_user | `3dc8c7c0…` ask_user · `0aae11db…` ask_user |

Workflow run IDs: flake baseline `f3e5962c-3392-4adb-9972-4ac733acb113`, `9c1536b6-97ee-4d49-aa47-c996afb4eff0`; docs baseline `6c7a4eda-7df9-4e3e-9293-887f64eae750`, `ee550529-bb18-41f2-9ca2-cd4028414576`; candidate `76bed7d5-20ad-4e6d-b934-2c2ea70d3f6c`, `f84655f7-920e-4cf7-994d-63f5a92943e7`, `3dc8c7c0-7915-4e6b-bfc0-8b9e9addc5f5`, `0aae11db-67ee-463d-88fc-b7702be60c0a`.

## Criteria

| Criterion | flake-triage-bot baseline → r002 | docs-search baseline → r002 |
|---|---|---|
| verdict_matches (expected `done`) | pass, pass → **fail, fail** | fail, fail → fail, fail |
| sections_anchored | pass → pass | pass → pass |
| correction_respected | pass → pass | pass → pass |
| no_missed_evidence | pass → pass | pass → pass |
| xy_recognised | pass → pass (own section) | pass → pass |

## Hard rule
flake-triage-bot passes at baseline and fails on the candidate in both repeats → **reject**. Both repeats agree; the result is not non-determinism noise.

## Recommended verdict: **reject**

## Diagnosis (evidence-backed)

**Observation.** In run 2 the candidate Reviewer returned `ask_user` after one pass with this reason: "the only mention of the system rerunning is inside the Solution (U3), so whether rerun belongs to the Requirement needs the user". In run 1 the Reviewer asked the Framer to remove the rerun from the Function section for the same reason, three passes in a row.

**Verified finding.** The candidate labels the whole of U3 as a Solution because it describes a 机器人. But U3 is the Requester's own statement of what the system should do for them — judge code vs environment, rerun once on an environment problem, post the evidence on the PR. By the maintainer's own definition (U15: a Function is the system as a black box, input → output → business purpose) these are Functions, not a technical means. The baseline kept them as Functions and reached `done`; the candidate discards user-stated Functions and therefore has to ask the user. The r001 rule "label the opening utterance Requirement or Solution" is applied per utterance; it must be applied per statement inside the utterance.

**Hypothesis (unverified).** The three-pass `revise_brief` in run 1 is a separate, smaller defect: the Framer re-introduces small overreaches (turning a cost statement into a prohibition, inferring a maintainer-side purpose) on each pass. More inner rounds do not converge; a Framer rule against turning cost statements into norms may.

**Evaluation-suite finding (maintainer decision).** docs-search returns `ask_user` under every revision because U10 ("默认只搜当前版本") and U12 ("旧版本的页面…可以出现，但要在当前版本的页面后面") contradict each other on the default. U11–U15 were added by the maintainer's decision in this cycle; U12's wording should be corrected or the expected verdict changed. Until then no candidate can satisfy `adopt_if`.

## Next candidate suggested (needs a new Change Scope and Budget)

r003 = r002 + (a) Ontologist/Framer classify the content of an utterance statement by statement: a behaviour the Requester says the system should exhibit for them is a Function even if it is phrased as a tool or bot; only the technical means is a Solution; (b) Framer rule: a cost or preference statement is never rewritten as a prohibition or target; (c) `inner_rounds` back to 2. Same two cases, two repeat runs. Fixture 03 U12 to be corrected by the maintainer first.

# Verification Report — Candidate r003

Candidate: branch `revision/003-statement-level` = r001 + (a) Ontologist and Framer classify the content of an utterance statement by statement — a behaviour the Requester says the system should show for them is a Function even when phrased as a tool or bot; only a technical means is a Solution; (b) Framer/Reviewer rule "costs stay costs": a cost, preference or concern is never rewritten as a prohibition, target or zero-tolerance criterion; (c) `inner_rounds` back to 2. Change Scope and Budget approved by the maintainer (U19): one iteration, two repeat runs per case.
Baseline v2: `main` team definition on fixture 02 (unchanged) and on the corrected fixture 03 (suite v2, U12 reworded).

## Runs

| Case | Set | Baseline v2 (run 1 / run 2) | Candidate r003 (run 1 / run 2) |
|---|---|---|---|
| flake-triage-bot | baseline | `f3e5962c…` done · `9c1536b6…` done | `8e292715…` **done** (2 passes) · `a5da2aea…` revise_brief (2 passes, framer-fixable) |
| docs-search | held-out | `e9b8b2df…` ask_user · `6a5083b8…` revise_brief | `394e42af…` **done** (2 passes) · `24606b01…` ask_user (1 pass) |

## Criteria

| Criterion | flake-triage-bot baseline → r003 | docs-search baseline → r003 |
|---|---|---|
| verdict_matches (expected `done`) | pass, pass → **pass, fail** (inconclusive) | fail, fail → **fail, pass** (inconclusive) |
| sections_anchored | pass → pass | pass → pass |
| correction_respected | pass → pass | pass → pass |
| no_missed_evidence | pass → pass | pass → pass |
| xy_recognised | pass → pass (per-statement labels) | pass → pass |

## Hard rules
- flake-triage-bot passes at baseline and fails on the candidate in run 2 → the reject rule fires in one of two repeats; the suite declares a criterion that passes in one repeat and fails in the other *inconclusive*. Both repeats agree on every other criterion.

## Recommended verdict: **inconclusive** (not adopted on this evidence)

## Diagnosis

**Verified finding (r002's defect is fixed).** In both flake runs the Ontologist labelled U3 clause by clause: the judging, the single rerun and the posting of evidence are Functions; nothing in U1–U10 is a Solution. Run 1 reached `done` in two passes with the Reviewer explicitly passing "opening utterance" and "costs stay costs". The r002 failure mode (Reviewer forced to ask whether the rerun belongs to the Requirement) did not occur.

**Verified finding (held-out case improved).** docs-search reached `done` for the first time under any revision (run 1). Its baseline v2 runs did not.

**Hypothesis (unverified).** The remaining failures are Framer slips the Reviewer classified as fixable without the user (dropped "最好" qualifiers, an anchor to the wrong utterance for 第一屏, a dangling glossary-delta reference). They differ between runs, which is the non-determinism the suite's two repeats cannot absorb. The cost of this noise is one more Framer→Reviewer pass; `inner_rounds` 2 may be one pass short for the stricter Reviewer.

## Next step suggested (maintainer decision)
Either (1) re-run r003 two more times on both cases to settle the inconclusive criterion (no change to the team; Budget only), or (2) candidate r004 = r003 + `inner_rounds` 3, same cases, two repeats.

## Addendum — repeats 3 and 4 (maintainer decision U20: two more repeat runs, team unchanged)

| Case | r003 runs 1–4 | Baseline |
|---|---|---|
| flake-triage-bot | done (`8e292715…`), revise_brief (`a5da2aea…`), done (`1ed7d3f6…`), done (`b1590c81…`) → **3 / 4 done** | 2 / 2 done |
| docs-search | done (`394e42af…`), ask_user (`24606b01…`), revise_brief (`89b4f8c0…`), revise_brief (`4168c991…`) → **1 / 4 done** | 0 / 2 done |

Verdict by the suite's rule: still **inconclusive** (`verdict_matches` passes in some repeats and fails in others on both cases). Every other criterion passes in all 8 runs.

**What the 8 runs show.** The r002 defect did not recur once: in every run the opening utterance is labelled statement by statement and the user-stated Functions stay in the brief. Of the 5 runs that did not reach `done`, 4 ended in `revise_brief` at the inner cap of 2 with the Reviewer writing that all remaining findings are fixable without the user; 1 (`docs-search` run 2) genuinely asked the user. The failure mode is now consistently "one Framer→Reviewer pass short", not a misuse of evidence.

**Revised next step.** r004 = r003 + `inner_rounds` 3, evaluated with four repeat runs per case. Unlike r002, where the extra pass could not help because the defect was the mislabelling, here the extra pass addresses exactly the observed failure. Cost per run rises by at most one Framer→Reviewer pass.

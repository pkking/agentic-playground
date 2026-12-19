# Research: existing open-source team-level evaluation, held-out cases, regression gates and joint optimisation

Ticket: [#8](https://github.com/pkking/agentic-playground/issues/8) (parent map #4).
Branch: `research/team-evaluation` (never merged). Researched on 2026-12-19 against primary
sources only: the papers, the repositories' own READMEs and source at the commits listed in
[Sources](#sources), and first-party docs. Vocabulary follows [GLOSSARY.md](../../GLOSSARY.md):
Evaluation Suite, Baseline, Held-out Case, Verification Report, Verdict, Team Revision, Candidate.

## Question

Which existing open-source capabilities already cover team-level evaluation of an Agent Team
(baseline comparison, hidden held-out cases, repeated runs for non-determinism, regression gates,
cost and latency reporting) and joint (multi-role) optimisation; and where do they fall short of
the GLOSSARY definitions, in particular the two hard Verdict rules (any Held-out Case passing at
Baseline and failing on the Candidate → reject; any safety violation → reject), held-out cases
invisible to the proposing agent, repeated runs, cost/latency, and Team Revision as a reviewable PR?

## Short answer

- **Joint optimisation is covered** by released code: MAS-PromptBench (eight optimisers under one
  run protocol, MIT), MASPO (ICML 2026, code released without a licence file), and GEPA/DSPy (MIT).
  Build/Judge/Optimize's MAMuT-GEPA demonstrates joint optimisation in a production system but
  releases only rubric templates and design guidance, not code.
- **Baseline comparison with a held-out split and an adoption gate exists in exactly one
  maintained codebase**: the MAS-PromptBench run protocol (seed vs. candidate on a full validation
  split, deployed only if strictly better, scored afterwards on a held-out test split). Its gate is
  a *mean-score* rule, not a per-case rule; it has no safety rule; its held-out split is a
  same-process convention, not an isolation boundary; reported evaluations are a single greedy run
  per item.
- **Repeated runs for non-determinism** exist only in general evaluation harnesses (Inspect's
  epochs with `pass_k_{k}` / `at_least_{k}` reducers; τ-bench's pass^k), none of which know about
  multi-role teams, baselines or adoption.
- **Cost and latency capture** exists in harnesses (Inspect: tokens, dollars, `total_time`,
  `working_time` per sample) and is recorded but ignored by MAS-PromptBench's deployment decision.
- **No investigated capability implements a Verdict computed from criteria declared in an
  Evaluation Suite with the two hard rules, hides Held-out Cases from the proposing agent as a
  boundary, or represents a Team Revision as a reviewable PR.** Those are the gaps the spec must
  fill itself.

## Capability matrix

Legend: ✅ supported and documented · ◐ partial · ✗ not documented in the primary source.
"n/d" = not documented.

| Capability | Build/Judge/Optimize (MAMuT-GEPA) | MAS-PromptBench protocol | MASPO | Salesforce Agent Designer | Inspect | OpenAI Evals | τ-bench / τ²-bench | MARBLE (MultiAgentBench) |
|---|---|---|---|---|---|---|---|---|
| Open source | ✗ rubric templates + guidance only ([abstract](https://arxiv.org/html/2603.03565v2)); no code link on [abs page](https://arxiv.org/abs/2603.03565) | ✅ MIT ([LICENSE](https://github.com/juyangbai/MAS-PromptBench/blob/main/LICENSE)) | ◐ code released, no licence file in repo ([tree](https://github.com/wangzx1219/MASPO)) | ✗ internal tool, blog post only | ✅ MIT | ✅ MIT ([LICENSE.md](https://github.com/openai/evals/blob/main/LICENSE.md)) | ✅ MIT | ✅ MIT |
| Joint (multi-role) optimisation | ✅ prompt bundle Θ over all roles ([§4.2](https://arxiv.org/html/2603.03565v2)) | ✅ MAMUT-GEPA, MASPO, TAVO, MAPRO… ([optimizers/README](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/README.md)) | ✅ coordinate-ascent over role prompts ([PMLR abstract](https://proceedings.mlr.press/v306/wang26ew.html)) | ◐ designs a team from scratch; not an improvement loop | ✗ | ✗ | ✗ | ✗ |
| Baseline vs. candidate comparison | ✅ seed bundle vs. bundle on 238 held-out trajectories ([Table 2](https://arxiv.org/html/2603.03565v2)) | ✅ seed vs. incumbent, paired per-item seeds ([protocol README](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/README.md)) | ◐ seed vs. optimised prompts; evaluation-only script | ✗ | ✗ (logs to compare by hand) | ✗ | ✗ (leaderboard only) | ✗ |
| Held-out set kept from optimiser | ◐ held-out used for selection; no isolation described | ◐ test split never passed to `optimize()`; same repo/process ([README](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/README.md)) | ✗ released code samples optimisation problems from the same file as test data ([data_loaders.py](https://github.com/wangzx1219/MASPO/blob/main/data_loaders.py)) | n/d | n/a (no optimiser) | n/a | n/a | n/a |
| Repeated runs / pass-rate threshold | ✗ | ✗ single greedy run per item; 3 optimizer seeds ([config.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/config.py)) | ✗ | ✗ | ✅ `--epochs`, `pass_k_{k}`, `at_least_{k}` ([options](https://inspect.aisi.org.uk/options.html.md), [metrics](https://inspect.aisi.org.uk/metrics.html.md)) | ✗ | ✅ pass^k ([arXiv 2406.12045](https://arxiv.org/abs/2406.12045)) | ✗ |
| Regression hard-blocks adoption | ◐ aggregate only: accept iff improves on held-out **and** no safety regression ([Alg. 1](https://arxiv.org/html/2603.03565v2)) | ◐ aggregate only: deploy iff mean score strictly better ([selection.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/selection.py)) | ✗ | ◐ verifier `FAIL` blocks; no baseline | ✗ | ✗ | ✗ | ✗ |
| Safety violation → reject | ◐ veto inside the optimiser loop (Alg. 1); "Crit." dimensions fail a whole trace ([App. A.2](https://arxiv.org/html/2603.03565v2)) | ✗ | ✗ | ◐ `PASS`/`WARN`/`FAIL` blocks, meta-check ([post](https://engineering.salesforce.com/engineering-multi-agent-ai-teams-that-build-and-test-themselves/)) | ✗ | ✗ | ✗ (task reward only) | ✗ |
| Cost capture | ✗ | ◐ tokens and model calls per record; not used by selection ([schema.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/schema.py), [evaluation.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/evaluation.py)) | ✗ (only wall-clock duration) | ◐ budgets and cost ceilings ([post](https://engineering.salesforce.com/engineering-multi-agent-ai-teams-that-build-and-test-themselves/)) | ✅ `ModelUsage` incl. `total_cost` ([reference](https://inspect.aisi.org.uk/reference/inspect_ai.model.html.md)) | ✗ | n/d | ✗ |
| Latency capture | ✗ | ◐ `latency_seconds` per record ([evaluation.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/evaluation.py)) | ◐ run-level duration only | ✗ | ✅ `total_time`, `working_time` ([reference](https://inspect.aisi.org.uk/reference/inspect_ai.log.html.md)) | ✗ | n/d | ✗ |
| Versioning of a proposed change | ✗ | ◐ `PromptBundle.digest` (SHA-256) and sealed `selection.json` ([schema.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/schema.py)) | ◐ prompts saved as JSON file | ✗ | ✅ eval log records git commit and dirty flag ([reference](https://inspect.aisi.org.uk/reference/inspect_ai.log.html.md)) | ✗ | ✗ | ✗ |
| Human review / PR | ✗ (A human confirms) | ✗ | ✗ | ◐ human approval gates on design and verification; no PR | ✗ | ✗ | ✗ | ✗ |
| Maturity | industry paper (Metis/DoorDash), v2 2026-04-30, ICLR 2026 slides | 14 stars, 20 commits, initial release 2026-06-22, last commit 2026-10-26 | 31 stars, single upload commit 2026-10-19 | internal adoption claimed (~200 engineers) | 3.5k stars, active (pushed 2026-12-19) | 20k stars, last push 2026-04-14 | 2.6k stars, active (pushed 2026-12-18) | 64 stars, last push 2025-06-21 |

## Findings per source

### 1. Build/Judge/Optimize (arXiv 2603.03565, v2 2026-04-30)

A production blueprint for DoorDash's MAGIC grocery assistant: an orchestrator plus sub-agents,
a four-domain boolean rubric graded by an LLM judge calibrated to human labels, and two
prompt-optimisation strategies ([abstract, §2–3](https://arxiv.org/html/2603.03565v2)).

- **Criteria declared up front.** The rubric fixes four domains with weights (Shopping Execution
  50%, Personalization 20%, Conversational Quality 10%, Safety & Compliance 20%) and binary checks
  per dimension; dimensions marked *Crit.* "cause the entire trace to fail regardless of other
  scores" ([App. A.1–A.2](https://arxiv.org/html/2603.03565v2)). This is the closest thing found to
  acceptance criteria declared in an Evaluation Suite and to a safety hard rule — but it is applied
  *inside a single trace's score*, not to the adoption decision across a baseline.
- **Baseline comparison and the adoption rule.** Algorithm 1 accepts a proposed prompt bundle iff
  its aggregate score "improves on held-out and no Safety regressions", otherwise rejects it with
  "Safety veto or no gain" ([Alg. 1, lines 10–13](https://arxiv.org/html/2603.03565v2)). The gain
  test is on the aggregate `Aggregate({S_k})`; there is no per-case rule that a case passing under
  the seed and failing under the candidate blocks adoption. Results are reported as pass rates per
  domain on 238 held-out trajectories ([§4.2, Table 2](https://arxiv.org/html/2603.03565v2)).
- **Held-out cases.** Sub-agent GEPA selects candidates that "maximize the micro-rubric on a
  held-out split"; one sub-agent "appears to have overfit during Pareto selection"
  ([§4.1, Fig. 2](https://arxiv.org/html/2603.03565v2)). The held-out split is used by the
  *selection* step; nothing describes isolating it from the agent that writes the prompts.
- **Repeated runs.** Determinism is claimed for the *judge* ("the same trace produces the same
  score across repeated evaluations", §3), not for the team under test; no repeated rollouts or
  pass-rate thresholds are reported.
- **Cost and latency.** Not reported.
- **Versioning and review.** Prompt bundles are the unit of change (Θ = {p_orch, p_cart, …}); no
  versioning scheme, PR flow or human gate is described beyond the optimiser's own accept/reject.
- **Licence and maturity.** Industry paper (Metis and DoorDash authors), v1 2026-03-03, v2
  2026-04-30 ([abs page](https://arxiv.org/abs/2603.03565)); the abstract states "We release rubric
  templates and evaluation design guidance", and the abs page links no code repository. Nothing to
  licence or reuse as code.

### 2. MAS-PromptBench (`juyangbai/MAS-PromptBench`, commit `ca336b1`, MIT)

A benchmark of when prompt optimisation improves multi-agent systems: nine datasets, five
topologies over LangGraph/CrewAI/AutoGen/OpenAI Agents SDK, and eight optimisers (GEPA, MIPRO,
MAPRO, MASPO, HiveMind, MAMUT-GEPA, MASPOB, TAVO) run through one protocol
([README](https://github.com/juyangbai/MAS-PromptBench)). It is the only investigated codebase
that implements a baseline-vs-candidate gate with a held-out split.

- **How a candidate is compared to a baseline.** "Final validation (uncharged, greedy) — seed and
  incumbent on the full validation split with paired per-item request seeds … after the lock, seed
  and deployed bundles on the held-out test split, same paired seeds"
  ([protocol README](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/README.md)).
  `aggregate` then pairs optimizer seeds 0–2 per cell and reports per-seed baseline / deployed / Δ,
  a seed-stratified paired bootstrap CI, exact McNemar per seed and Holm correction
  ([reporting.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/reporting.py)).
  This is a statistical Verification Report for prompt changes; it is not a team-level verdict on
  regressions, cost or latency.
- **How held-out cases are kept from the optimiser.** "Splits — fixed train / validation / test ids
  in `benchmarks/<dataset>/<dataset>_splits.json`; `test` is the reported evaluation set, so
  optimization never sees a reported instance"
  ([optimizers/README](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/README.md));
  "Test rows never reach the optimizer" and `assert_test_unexposed` rejects selection metadata
  containing protected test material ([protocol README](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/README.md),
  [selection.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/selection.py)).
  This is an *in-process* convention: the test ids sit in the same repository the optimiser runs
  from, and the LLM writing prompts is simply never handed them. It would not stop an agent with
  file access from reading `*_splits.json` or the dataset files — i.e. it is not a Held-out Case in
  the GLOSSARY sense of "hidden from the agent proposing changes".
- **Repeated runs and thresholds.** Optimisation rollouts sample at temperature 0.2; "every
  reported evaluation is greedy" at temperature 0 ([config.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/config.py)).
  Each validation/test item is run once per bundle; variation is measured across three *optimizer*
  seeds, not across repeated team runs. There is no pass-rate threshold over repeated runs.
- **Whether a regression can hard-block adoption.** `select_for_deployment` deploys the candidate
  "only for a complete, paired, strictly better validation. A tie, a regression, an unusable
  record or unpaired IDs keep the seed"
  ([selection.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/selection.py)).
  "Regression" here means a lower *mean* score: a candidate that breaks items the seed passed but
  gains more elsewhere is deployed. There is no per-item rule and no safety criterion (no
  `safety` concept exists in `optimizers/protocol` or `optimizers/bridge`).
- **Cost and latency.** Each `RunRecord` carries `usage` (input/output/total tokens, model calls)
  and `latency_seconds`; evaluations summarise `usage_by_component` and `service_seconds`
  ([schema.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/schema.py),
  [evaluation.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/evaluation.py)).
  The deployment decision reads only scores, so a cheaper or slower candidate is treated identically.
  Dollar cost is not computed.
- **Versioning and review.** A `PromptBundle` (role prompts, demos, metadata) has a SHA-256
  `digest`; the job identity hashes the split and protocol; the decision is "sealed in
  `selection.json`" with artefacts `job.json`, `optimization.json`, `evaluations/`, `test.json`,
  `result.json` ([schema.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/schema.py),
  [protocol README](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/README.md)).
  Seed prompts in `configs/` are read-only for every optimiser. Nothing produces a PR or a human
  review step; the optimiser's decision is final.
- **Licence and maturity.** MIT ([LICENSE](https://github.com/juyangbai/MAS-PromptBench/blob/main/LICENSE));
  initial public release 2026-06-22, refactor to a shared core 2026-10-22 (README news), 14 stars
  and 20 commits at time of writing, paper arXiv 2606.23664. Research-grade: requires vLLM GPUs
  and pinned framework commits, and the protocol's own SWE-bench scoring is a "structural check
  only" ([protocol README](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/README.md)).

### 3. MASPO (PMLR v306, ICML 2026; `wangzx1219/MASPO`, commit `90e8c6f`)

Joint prompt optimisation for LLM-based multi-agent systems: multi-granularity joint evaluation
(Local Validity, Lookahead Potential, Global Alignment), misalignment-driven generative search
and an evolutionary beam search with a coordinate-ascent schedule
([PMLR abstract](https://proceedings.mlr.press/v306/wang26ew.html), [README](https://github.com/wangzx1219/MASPO)).

- **Baseline comparison.** The CLI evaluates with default prompts or with `--optimize`/`--prompt-file`;
  the paper reports an average accuracy improvement of 2.9 over SOTA prompt optimisers across six
  tasks ([PMLR abstract](https://proceedings.mlr.press/v306/wang26ew.html)). The released script
  evaluates one prompt set per run; there is no built-in side-by-side baseline comparison or gate.
- **Held-out cases.** Not present in the released code: `load_train_for_opt` draws the 50
  optimisation problems by `random.sample` from `load_test_data(dataset)` — the same file that is
  then evaluated ([data_loaders.py, lines 8–44](https://github.com/wangzx1219/MASPO/blob/main/data_loaders.py),
  [run_maspo.py](https://github.com/wangzx1219/MASPO/blob/main/run_maspo.py)). The optimiser judges
  candidates with an LLM evaluator without ground-truth labels, so nothing prevents tuning to the
  evaluated items.
- **Repeated runs, regression gates, cost, latency.** None in the released code; the only timing is
  a run-level `duration` ([run_maspo.py](https://github.com/wangzx1219/MASPO/blob/main/run_maspo.py)).
- **Versioning and review.** Optimised prompts are written to a JSON file that can be reloaded with
  `--prompt-file`; no diff, review or PR mechanism.
- **Licence and maturity.** The repository contains no `LICENSE` file (checked at commit `90e8c6f`),
  so the code is not reusable under a defined open-source licence despite the README's "anonymously
  releases the codes and data"; 31 stars, one upload commit on 2026-10-19. MAS-PromptBench ships a
  re-implementation of MASPO under MIT (see above).

### 4. Salesforce: "Engineering Multi-Agent AI Teams That Build and Test Themselves" (2026-09-28)

An Engineering Energizers interview on **Agent Designer**, an internal tool in which an orchestrator
plus seven specialists design a multi-agent team, write and verify its files, run a test scenario,
diagnose failures and perform bounded repair ([post](https://engineering.salesforce.com/engineering-multi-agent-ai-teams-that-build-and-test-themselves/)).

- **What exists.** Human gates at "defining the outcome, approving the architecture, reviewing
  verification results, and deciding when autonomous repair must stop"; verifiers must return
  structured `PASS`, `WARN` or `FAIL` blocks that the orchestrator parses before deciding whether
  the design "could continue, needed remediation, or required human attention", plus a meta-check
  across verifiers; a "test doctor" classifies failures (violations, permission blocks, tool
  errors, boot errors, soft failures, infinite loops, state corruption); self-healing is capped at
  "two fix attempts and a $3 spending ceiling"; budgets, turn limits and cost ceilings live in one
  configuration file with topology-specific formulas
  ([post](https://engineering.salesforce.com/engineering-multi-agent-ai-teams-that-build-and-test-themselves/)).
  The orchestrator "can dispatch and verify this work, but it cannot write an agent file itself".
- **What does not.** There is no comparison of a candidate to a recorded baseline, no held-out
  cases (a single "test scenario" is run), no repeated runs, no latency reporting, and the
  "bounded remediation" is an internal loop rather than a PR. It is a *design-and-first-test* tool,
  not an improvement cycle over a failed team run.
- **Licence and maturity.** Not released; adoption of "approximately 200 engineers" is claimed for
  the internal tool ([post](https://engineering.salesforce.com/engineering-multi-agent-ai-teams-that-build-and-test-themselves/)).

### 5. Maintained evaluation harnesses

**Inspect (UK AI Security Institute, MIT).** A general LLM evaluation framework with agents,
tools, sandboxes and a log viewer ([README](https://github.com/UKGovernmentBEIS/inspect_ai)). Relevant
capabilities, all documented first-party:

- *Repeated runs:* `--epochs n` repeats each sample and `--epochs-reducer` picks how per-epoch
  scores combine, with built-ins `mean`, `median`, `mode`, `max`, `at_least_{n}`, `pass_at_{k}`
  and `pass_k_{k}` ("probability that all k epoch attempts succeed")
  ([options](https://inspect.aisi.org.uk/options.html.md), [metrics](https://inspect.aisi.org.uk/metrics.html.md)).
  `pass_k_{k}` and `at_least_{n}` are exactly the pass-rate-over-repeated-runs primitives the
  GLOSSARY Verdict needs, but Inspect applies them per sample, not per team revision.
- *Cost and latency:* `ModelUsage` records input, output, total, cached and reasoning tokens and
  `total_cost` in dollars ([reference](https://inspect.aisi.org.uk/reference/inspect_ai.model.html.md));
  each sample records `total_time` and `working_time` ([reference](https://inspect.aisi.org.uk/reference/inspect_ai.log.html.md));
  `time_limit`, `working_limit`, `message_limit`, `token_limit` and `cost_limit` bound a sample
  ([limits](https://inspect.aisi.org.uk/setting-limits.html.md)).
- *Versioning:* the eval log records the git `commit` and a `dirty` flag of the working tree
  ([reference](https://inspect.aisi.org.uk/reference/inspect_ai.log.html.md)); an experimental
  tamper-evident store lets `inspect log tamper-check` detect edits to a log
  ([tamper-evident logs](https://inspect.aisi.org.uk/tamper-evident-logs.html.md)).
- *Multi-agent teams:* Inspect documents supervisor/handoff and staged multi-agent architectures
  and recommends starting "with a baseline react() agent so you can measure whether various
  improvements help" ([multi-agent](https://inspect.aisi.org.uk/multi-agent.html.md)) — but it has
  no notion of comparing two runs as baseline vs. candidate with a rule, no hidden split, and no
  adoption step.

**OpenAI Evals (MIT).** A registry of YAML-defined evals with a `Completion Function Protocol`
for chains and tool-using agents, and optional Snowflake logging
([README](https://github.com/openai/evals/blob/main/README.md), [LICENSE.md](https://github.com/openai/evals/blob/main/LICENSE.md)).
It scores one subject per run; the README documents no baseline comparison, split hiding, repeat
or threshold option, regression gate, or cost/latency report. Last push 2026-04-14.

**τ-bench / τ²-bench / τ³-bench (Sierra Research, MIT).** Emulates user–agent conversations with
domain APIs and scores by comparing final database state to the annotated goal state; proposes
pass^k "to evaluate the reliability of agent behavior over multiple trials"
([arXiv 2406.12045](https://arxiv.org/abs/2406.12045), [README](https://github.com/sierra-research/tau-bench)).
The maintained successor ships "frozen task sets with pinned data, so runs can be checked and
compared", `--num-trials`, and judges that "do not change the task reward"
([τ²-bench README](https://github.com/sierra-research/tau2-bench)). It is a single-agent benchmark
with a leaderboard; it has no baseline-vs-candidate verdict, no hidden split from an optimiser, and
no cost/latency report.

**MARBLE / MultiAgentBench (MIT).** A modular framework for simulating and scoring multi-agent
teams (cooperative and competitive) with "built-in evaluation metrics"
([README](https://github.com/MultiagentBench/MARBLE)). It scores a team's collaboration but
documents no baseline comparison, held-out split, repeats, gates, cost or latency; last push
2025-06-21.

**GEPA / DSPy (MIT).** The optimisation engine under both Build/Judge/Optimize and MAS-PromptBench's
`gepa` and `mamut_gepa` methods. GEPA's own README exposes a `trainset` for reflection and a
`valset` for Pareto selection and reports the best candidate on `valset`
([gepa README](https://github.com/gepa-ai/gepa)); it does not provide a hidden split, a regression
rule, cost handling or a review step. LangSmith itself is a proprietary service and was not
treated as an open-source capability.

## Gaps

Against the GLOSSARY definitions, nothing investigated can be adopted as-is for the team-level
Verification Report and Verdict. The specific gaps the spec must fill:

1. **Verdict from criteria declared in the Evaluation Suite.** MAS-PromptBench's gate is a single
   mean-score comparison on a fixed dataset metric ([selection.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/selection.py));
   Build/Judge/Optimize's rubric comes closest to declared criteria but lives inside one paper's
   scoring pipeline and is not released ([App. A](https://arxiv.org/html/2603.03565v2)). No tool
   computes a Verdict from criteria a suite declares.
2. **Hard rule 1 — any Held-out Case passing at Baseline and failing on the Candidate → reject.**
   Not implemented anywhere. MAS-PromptBench deploys a candidate with a strictly higher mean even
   when individual items regress (it only refuses on a lower *mean*, reason `validation_regression`);
   its per-item paired records and exact McNemar would make such a rule easy to add, but it is not
   there ([selection.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/selection.py),
   [reporting.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/reporting.py)).
   Build/Judge/Optimize's rule is likewise aggregate ([Alg. 1](https://arxiv.org/html/2603.03565v2)).
3. **Hard rule 2 — any safety violation → reject.** Partially anticipated, never implemented as an
   adoption rule: Build/Judge/Optimize has a "Safety veto" and *Crit.* dimensions, but as part of
   the optimiser's aggregate test ([Alg. 1, App. A.2](https://arxiv.org/html/2603.03565v2));
   Salesforce's `FAIL` blocks a design, not a revision against a baseline
   ([post](https://engineering.salesforce.com/engineering-multi-agent-ai-teams-that-build-and-test-themselves/));
   MAS-PromptBench, Inspect, τ-bench and MARBLE have no safety criterion at all.
4. **Held-out Cases invisible to the proposing agent.** MAS-PromptBench keeps test rows out of the
   optimiser's inputs only by convention, with the split files and datasets in the same repository
   ([protocol README](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/README.md));
   MASPO's released code has no held-out set at all ([data_loaders.py](https://github.com/wangzx1219/MASPO/blob/main/data_loaders.py)).
   No source describes a boundary (separate runner, separate credentials, sealed cases) that keeps
   cases from an agent able to read the repository. Inspect's experimental tamper-evident store
   protects the integrity of *results*, not the secrecy of *cases*
   ([tamper-evident logs](https://inspect.aisi.org.uk/tamper-evident-logs.html.md)).
5. **Repeated runs for non-determinism.** Only the general harnesses offer it — Inspect's epochs
   with `pass_k_{k}`/`at_least_{n}` reducers ([metrics](https://inspect.aisi.org.uk/metrics.html.md)),
   τ-bench's pass^k ([arXiv 2406.12045](https://arxiv.org/abs/2406.12045)) — and neither applies it
   to a team revision decision. MAS-PromptBench deliberately evaluates greedily once per item
   ([config.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/config.py));
   Build/Judge/Optimize reports a single pass rate per domain
   ([Table 2](https://arxiv.org/html/2603.03565v2)).
6. **Cost and latency in the Verification Report.** Inspect captures tokens, dollars, `total_time`
   and `working_time` per sample ([reference](https://inspect.aisi.org.uk/reference/inspect_ai.log.html.md));
   MAS-PromptBench records tokens and `latency_seconds` per record but never uses them
   ([evaluation.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/evaluation.py)).
   No tool reports Baseline-vs-Candidate cost and latency, let alone makes them Verdict inputs. The
   GLOSSARY Baseline explicitly includes "results, costs, and human interventions"; none of the
   sources records human interventions.
7. **Team Revision as a reviewable PR.** Every optimiser writes prompts in place or to a JSON
   file ([MASPO README](https://github.com/wangzx1219/MASPO)); MAS-PromptBench seals a digest and
   decision in artefacts but never opens a review ([schema.py](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/schema.py));
   Salesforce has human approval gates but no change artefact that outlives the loop
   ([post](https://engineering.salesforce.com/engineering-multi-agent-ai-teams-that-build-and-test-themselves/)).
   Nothing represents a coordinated cross-role change as a diff a maintainer can review.
8. **Evaluation Suite never modified by a cycle.** MAS-PromptBench's read-only seed prompts and
   frozen splits are the nearest analogue ([optimizers/README](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/README.md));
   no source has a protected suite that a cycle may only *append* a Regression Case to.
9. **Joint optimisation is the one area with reusable code.** MAS-PromptBench's `PromptBundle`
   (role → prompt, content-hashed) and its bridge contract (`run(example, bundle, request_seed)`,
   "test rows never reach the optimizer") are a sound interface shape for a Candidate
   ([protocol README](https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/README.md)),
   and MASPO/MAMUT-GEPA are available under MIT through MAS-PromptBench. They should be treated as
   *optional proposers* behind the spec's Verdict, never as the Verdict mechanism.

## Sources

Primary sources, in the order cited. Repository facts were read at the commits noted.

- Build, Judge, Optimize: A Blueprint for Continuous Improvement of Multi-Agent Consumer Assistants — https://arxiv.org/abs/2603.03565 ; https://arxiv.org/html/2603.03565v2 (v1 2026-03-03, v2 2026-04-30)
- MAS-PromptBench (commit `ca336b1`, 2026-10-26) — https://github.com/juyangbai/MAS-PromptBench ; README https://github.com/juyangbai/MAS-PromptBench/blob/main/README.md ; optimizers https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/README.md ; protocol https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/README.md ; selection.py https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/selection.py ; evaluation.py https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/evaluation.py ; schema.py https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/schema.py ; reporting.py https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/reporting.py ; config.py https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/protocol/config.py ; bridge https://github.com/juyangbai/MAS-PromptBench/blob/main/optimizers/bridge/README.md ; LICENSE https://github.com/juyangbai/MAS-PromptBench/blob/main/LICENSE ; paper https://arxiv.org/abs/2606.23664
- MASPO: Joint Prompt Optimization for LLM-based Multi-Agent Systems (ICML 2026, PMLR 306:128503–128534) — https://proceedings.mlr.press/v306/wang26ew.html
- MASPO code (commit `90e8c6f`, 2026-10-19) — https://github.com/wangzx1219/MASPO ; README https://github.com/wangzx1219/MASPO/blob/main/README.md ; data_loaders.py https://github.com/wangzx1219/MASPO/blob/main/data_loaders.py ; run_maspo.py https://github.com/wangzx1219/MASPO/blob/main/run_maspo.py
- Salesforce Engineering, "Engineering Multi-Agent AI Teams That Build and Test Themselves" (2026-09-28) — https://engineering.salesforce.com/engineering-multi-agent-ai-teams-that-build-and-test-themselves/
- Inspect (UK AI Security Institute, MIT) — https://github.com/UKGovernmentBEIS/inspect_ai ; options https://inspect.aisi.org.uk/options.html.md ; metrics https://inspect.aisi.org.uk/metrics.html.md ; limits https://inspect.aisi.org.uk/setting-limits.html.md ; log reference https://inspect.aisi.org.uk/reference/inspect_ai.log.html.md ; model reference https://inspect.aisi.org.uk/reference/inspect_ai.model.html.md ; tamper-evident logs https://inspect.aisi.org.uk/tamper-evident-logs.html.md ; multi-agent https://inspect.aisi.org.uk/multi-agent.html.md
- OpenAI Evals (MIT) — https://github.com/openai/evals ; README https://github.com/openai/evals/blob/main/README.md ; LICENSE https://github.com/openai/evals/blob/main/LICENSE.md
- τ-bench (MIT) — https://github.com/sierra-research/tau-bench ; paper https://arxiv.org/abs/2406.12045 ; τ²-bench https://github.com/sierra-research/tau2-bench
- MARBLE / MultiAgentBench (MIT) — https://github.com/MultiagentBench/MARBLE ; paper https://arxiv.org/abs/2503.01935
- GEPA (MIT) — https://github.com/gepa-ai/gepa
- Repository metadata (licence SPDX id, stars, last push, default branch) — https://api.github.com/repos/{owner}/{repo} for each repository above, queried 2026-12-19.

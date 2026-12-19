# Research: Does a fixed-roster CI diagnosis agent team already exist, and what do its run records look like?

Ticket: [#6](https://github.com/pkking/agentic-playground/issues/6) (parent map #4). Date: 2026-12-19.
Method: every repository named in the ticket plus everything `gh search repos` / `gh search code` turned up under `pkking` and `opensourceways` was cloned at `--depth 1` and read from source. Commit SHAs below are the `HEAD` of the default branch at the time of reading. Terms follow [GLOSSARY.md](../../GLOSSARY.md).

## Answer

**No.** Neither `pkking` nor `opensourceways` hosts an Agent Team whose roster is triage → code diagnosis / infrastructure diagnosis → repair, run on CI failure events. Nothing in either org is a target the map can point at for "capture a Team Run as a Run Record".

What does exist, and what a minimal version could be assembled from:

| Piece | Repository | What it is | What it is not |
|---|---|---|---|
| Role content | `pkking/agent-skills` | Two single-agent skills: an infrastructure-diagnosis procedure and a code-side diagnose-and-repair procedure | Not a team; no handoff between them; no run record |
| Deterministic evidence | `opensourceways/ci-workflow-aggregator` | Rule-based failure attribution (infra / business / unknown) and a Prometheus "infrastructure patrol" with an event state machine | Not agents; explicitly does no repair |
| Fixed-roster team pattern with recorded handoffs | `opensourceways/workflow-control-tower` | A 12-agent manifest with escalation rules and a file-based inter-agent message protocol; real threads are committed | Repo-maintenance team, not CI diagnosis; records no tool calls, cost, or outcome |
| Fixed-roster pipeline with state files | `pkking/agent-development-specification` | Five agents (requirements-doc, design, dev, review, tester) orchestrated by `orchestrate.sh`; handoffs through files in `/tmp/opencode` and PR-comment markers | Issue-to-release pipeline, not CI diagnosis; no cost record |
| Fixed-roster Pi workflow with per-run records | `pkking/agent-research` | Planner / author / five reviewers / judge; writes `state.json`, `summary.json`, `process-evidence.json`, `reviews.json`, `verdict.json` per run | Research workflow, not CI; no tool-call or cost record in its own files |
| Run-record source in the harness | `pi-extensible-workflows` 6.4.0 (npm, the runtime `agent-research` runs on) | Per-agent token accounting incl. `costUsd`, tool timing, transcripts in a trajectory | A harness capability, not a team |

The `pkking` repos `ci-insight` and `action-insight` are CI dashboards (Next.js) with no agent code; `ascend-ci-architecture` is an architecture-document repository; `agentic-infra-stack-platform` is an empty repository (one commit, zero files). `agent-framwork` and `workflow-control-tower` exist only under `opensourceways`, not `pkking`.

## What was checked

### Repositories named in the ticket

| Repository | HEAD | Verdict | Evidence |
|---|---|---|---|
| `pkking/ci-insight` | `940a3a3870a4` | Not a team | Next.js dashboard over GitHub Actions data (`src/lib/data-fetcher.ts`, `src/lib/pr-data-fetcher.ts`, `turso/schema.sql`). No LLM/agent code; the only "agent" strings are HTTP user-agent handling. |
| `pkking/action-insight` | `d1f59d0594e3` | Not a team | Same shape as ci-insight plus CI cycle / cost dashboards (`src/lib/dashboard-read-model-cost.test.ts`, `src/lib/ci-cycles.ts`). "Cost" here is GitHub Actions runner minutes, not model cost. No agent code. |
| `pkking/ascend-ci-architecture` | `2c42a32055ae` | Not a team | Architecture documents for Ascend CI (`docs/`, `docs/worklog/tasks/`). `docs/worklog/tasks/TASK-POST-M7-02-diagnostics.md` is a documentation work item. No agent roster or run code. |
| `pkking/agent-skills` | `467fbfbf5e19` | Role content only | See §Role content below. |
| `pkking/agent-development-specification` | `544ca9ea6a7b` | Fixed-roster team, different task class | See §Team patterns below. |
| `opensourceways/agent-framwork` | `14d6d1be20b4` | Single-agent framework | `agent.py`, `session.py`, `skills/`, `a2a/`. `session.py` stores one agent's `messages` in SQLite (`~/.agent-framework/sessions.db`); no roster, no handoff record. |
| `opensourceways/workflow-control-tower` | `b3de6bb49eb5` | Fixed-roster team, different task class | See §Team patterns below. |
| `opensourceways/agentic-infra-stack-platform` | `28023a5b5dde` | Empty | Single commit "初始化仓库"; `git ls-files` returns nothing. |

### Anything else the search turned up

- `opensourceways/ci-workflow-aggregator` (`8c9ac14621d9`): `internal/ruleid/ruleid.go` defines the finite reviewed set of failure reasons prefixed `infra.` / `business.` / `unknown.`; `internal/attribution/` classifies each failed job to one of them; `internal/diagnosis/service.go` + `docs/diagnosis/infra-diagnosis.md` implement a Prometheus patrol with a `opened / reopened / closed` event state machine persisted to `diagnosis.json`. The design doc states the boundary "只做发现与定责…不做修复动作" (§1). `README.md` lines 19 and 303 name a planned phase-3 `ci-event-agent`, but no such repository exists under either org.
- `opensourceways/opengauss-triagebot` `src/agent.py`: an LLM triage agent that routes an *Issue* to a SIG (`TriageResult.primary_sig`). Not CI, single role.
- `opensourceways/robot-issue-manage` `agent/description_agent.py`, `agent/comment_intent_agent.py`: LLM agents for issue text. Not CI.
- `opensourceways/sync-agent`: issue/comment synchronisation API. Not relevant.
- `opensourceways/message-bus-all`: `.gitmodules` + `CLAUDE.md` only (seven submodules: message-collect, message-manager, message-push, …). The event substrate from #1, not a team.
- `gh search code` for "triage agent", "infra diagnosis", "infra-diagnos", "handoff" in both orgs returned only the items above plus `portal-workflow` (a human workflow tool with a `handoff` UI) and `pkking/dotfiles` (personal `handoff` skills). None is a CI diagnosis team.

## Closest existing material, in detail

### 1. Role content — `pkking/agent-skills` (`467fbfbf5e19`)

Two skills under `skills/infrastructure/` cover, separately, the three roles #1 describes:

- `skills/infrastructure/github-action-diagnose/SKILL.md` (name `gha-ascend-infra-detect`) — the **infrastructure-diagnosis** procedure: read the GHA log, split code-bug signs from infra-signs (§1), check the `EphemeralRunner` pod with `kubectl describe` (§2), then node/NPU checks with `npu-smi info` and `dmesg` (§3). Human intervention is a hard gate: line 27 "Requires User Consent for SSH/Exec" and line 43 "Consent First: Always ask before executing `kubectl exec`, `ssh`…". It ends with a written "Infrastructure Health Report"; it does not repair.
- `skills/infrastructure/docker-image-pr-fix/SKILL.md` — the **code diagnosis + repair** procedure for a PR whose CI failed: fetch PR and logs via API (§2–4), classify the failure into Pattern A–D (§5), apply a fix on a `fix/<component>-<version>` branch and open a new PR (§6–8), then poll the new PR's CI (§9). Its decision tree routes "CI infrastructure issue" to Pattern C, whose fix is to comment `/retest` (line 129, 264) — i.e. the only "handoff" to the infrastructure role is a retry comment.

There is no triage role, no handoff artifact between the two skills, and nothing is written per run. `skills/infrastructure/README.md` still lists the skills as "暂无" (none), so the index is stale. Both skills are run by whatever single agent session loads them.

### 2. Deterministic evidence — `opensourceways/ci-workflow-aggregator` (`8c9ac14621d9`)

This is the only code in either org that already produces the inputs a CI diagnosis team would consume:

- Failure classification: `internal/ruleid/ruleid.go` (`ids` array; `Known`, `All`), consumed by `internal/telemetry/failure_reason.go` and the `internal/attribution/` package. The doc comment on `failureReason` says "Unknown reason does not imply business (or any other) ownership."
- Infrastructure patrol: `internal/diagnosis/service.go` (`Service` struct with per-source `Queryer`s, `Catalog`s, `Store`, `Recorder`, `Enqueuer`), fault catalog YAMLs in `internal/diagnosis/catalogs/`, design in `docs/diagnosis/infra-diagnosis.md`, phases in `docs/diagnosis/infra-diagnosis-roadmap.md`. Phase 2 (not built) is the "对账" that reconciles infra-attributed failures with patrol events.

None of this is an agent or records agent behaviour. It would be the substrate a minimal team reads from, not a team to record.

### 3. Team pattern with recorded handoffs — `opensourceways/workflow-control-tower` (`b3de6bb49eb5`)

- **Roster**: `team/manifest.yaml` declares `team.name: repo-infra-maintainers` and twelve agents (`manager`, `arbiter`, `control-tower`, `spec`, `backlog`, `dev-repos` with three replicas, `umbrella`, `release-mgmt`, `infra-community`, `integration-tests`, `ops-mgmt`, `inspector`), each pointing at `team/agents/<id>.md`. The same file holds `escalation_rules` (eight triggers, `from → to → action`) and `task_routing` (regex → agents). This is a Team Definition in the glossary's sense.
- **How it is run**: `team/launch.sh` prints a launch prompt for Claude Code; `manager` is a long-lived teammate and every other agent is spawned as a `general-purpose` subagent with `mode: dontAsk` (`manifest.yaml` `spawn_configs`). Subagents cannot message teammates, so they communicate through files.
- **What is recorded per run**: `team/communications/README.md` defines a protocol where every inter-agent message is a markdown file in `team/communications/threads/{task-id}/NNN-<type>.md` with frontmatter `message_id, type, from, to, task_id, timestamp, status, repo` (`team/communications/TEMPLATE.md`, eight message types: `review_request`, `review_decision`, `task_assignment`, `completion_report`, `revision_request`, `escalation`, `proposal`, `status_update`). Real threads are committed under `team/communications/threads/` (e.g. `task-20260522-001/001-review_request.md` … `004-completion_report.md`).
- **Not recorded**: tool calls, token cost, latency, and a per-run outcome. The only timing is the agent-typed `timestamp` in each message. `team/principle.md` RULE 5.1 (line 123) *requires* "生产环境必须采集：完整 trace（输入、工具调用序列、输出、耗时、成本、错误）" but nothing in the repository implements it. `team/communications/README.md` also references a `TASK_LOG.md` that does not exist.
- **Caveat on fidelity**: in `task-20260522-001`, messages 001/002 concern generalising a workflow file while 003/004 in the same thread concern a different task (an Architecture Design template), and `004-completion_report.md` has `from: manager` rather than the repo agent. Free-form, self-written handoff files drift; this is direct evidence that a Run Record needs machine-written anchors.

### 4. Team pattern with state files — `pkking/agent-development-specification` (`544ca9ea6a7b`)

- **Roster**: `workflow/generic-layer/agents.md` — `requirements-doc`, `design`, `dev`, `review`, `tester`, with `deploy` as a script between `dev` and `review`.
- **How it is run**: `workflow/generic-layer/orchestrator.md` and `tools/orchestrator/orchestrate.sh` (118 lines): design → dev → four deterministic gates → review → tester → deploy, with `MAX_FIX_ROUNDS` (default 3) and `needs-human` on exhaustion (exit 1), `agent-error` (exit 2), `deploy-failed` (exit 3).
- **What is recorded per run**: handoff files in the runner pod's `/tmp/opencode/` (`route.json`, `design.md`, `result.json`, `feedback.md`, `deploy/pr-<N>.json`; `workflow/architecture.md` line 190 and the table at lines 309–311), per-step stdout in a phase log (`workflow/README.md` principle 3; `log()` in `orchestrate.sh` line 26), and cross-PR state (round number, feedback history) in PR-comment markers (`workflow/pr-comment-protocol.md`). Human intervention is recorded only as the `needs-human` label on the PR.
- **Not recorded**: token cost, per-agent tool calls, or a structured per-run outcome beyond the PR comment.

### 5. Per-run records in a Pi workflow — `pkking/agent-research` (`d07de5932105`)

- **Roster**: `workflows/research.js` fixes the roles `planner`, `author`, five `reviewers` (sources, reasoning, coverage, decision, structure) and `judge`, each with a fixed model and tool allowlist (recorded in `process-evidence.json` → `roles`).
- **How it is run**: a `pi-extensible-workflows` script; `agent(request(...), options(...))` calls, reviewers via `parallel('challenge-review', …)`, at most three revisions.
- **What is recorded per run** (`runs/rca-20261022-04/`): `state.json` / `summary.json` (`status`, `version`, `reason`, `revisions`, `rejected[]`, `disputes`, `history`), `process-evidence.json` (`roles`, `rounds[]` with sha256 `evidence` refs to frozen inputs and reviews, `control`, `reason`), per-version `vN/reviews.json` and `vN/verdict.json`. `status: needs_human` with a `reason` is the human-intervention signal (e.g. `"fail closed: appeals: incomplete coverage"`).
- **Not recorded by the script**: its own `process-evidence.json` `scope` field says "runtime 脚本本轮调用记录，不是独立工具轨迹审计" — no tool-call trace and no cost.

### 6. Where cost and tool calls *can* come from — `pi-extensible-workflows` 6.4.0

The harness `agent-research` runs on already captures what the above lack, per agent attempt (`src/agent-execution.ts`): `AgentAccounting` from `getSessionStats()` / `RuntimeUsage` with `input, output, cacheRead, cacheWrite, costUsd` (lines 196–197, 1198–1214), `AgentAttempt` records (line 147), tool timing entries (`TOOL_TIMING_ENTRY_TYPE`, `src/trajectory.ts`), and `TrajectoryRunRecord` / `PersistedRun` with transcripts (`src/trajectory.ts`, `src/persistence.ts`), stored under the run directory (`…/runs/<runId>/evidence/<sha256>.txt`, visible in `process-evidence.json`). Installed at `/home/lcr/.pi/agent/npm/node_modules/pi-extensible-workflows` (not in either org).

## Gaps relevant to the map's "Not yet specified" entry (Run Record capture)

1. **No target team to record.** The map cannot point at an existing CI diagnosis team; a minimal one must be built (from §1 role content, reading §2 evidence), or the first Run Records must come from a stand-in team such as §5.
2. **Handoff format**: the only committed inter-agent handoff format is `workflow-control-tower`'s thread files (`team/communications/TEMPLATE.md`). It records `from/to/type/timestamp/status` but is hand-written by the agents and demonstrably drifts; a Run Record needs handoffs written by the runtime, not by the roles.
3. **Tool calls**: none of the three team patterns records them. The harness does (`pi-extensible-workflows` trajectory transcripts + tool timing), so the capture question is "export from the harness run directory", not "instrument the team".
4. **Cost accounting source**: no repository records model cost. `pi-extensible-workflows` `AgentAccounting.costUsd` per attempt is the only first-party source found; `action-insight`'s "cost" is runner minutes and is a different quantity.
5. **Human interventions**: recorded today only as a PR label (`needs-human`, agent-development-specification), a `status: needs_human` + `reason` (agent-research), or a prose consent rule in a skill (agent-skills `github-action-diagnose` lines 27, 43). None captures *where* in the run the human stepped in; the Evidence Anchor for an intervention does not exist anywhere yet.
6. **Outcome per run**: `agent-research` is the only pattern that writes a structured outcome (`status`/`reason`) per run; the team patterns leave outcome in PR comments.

## Sources

All paths are relative to the repository root at the HEAD given; URLs are `https://github.com/<owner>/<repo>/blob/<sha>/<path>`.

- `pkking/ci-insight` @ `940a3a3870a4`: `src/lib/data-fetcher.ts`, `src/lib/pr-data-fetcher.ts`, `turso/schema.sql`.
- `pkking/action-insight` @ `d1f59d0594e3`: `src/lib/dashboard-read-model-cost.test.ts`, `src/lib/ci-cycles.ts`, `src/lib/dashboard-read-model.ts`.
- `pkking/ascend-ci-architecture` @ `2c42a32055ae`: `docs/worklog/tasks/TASK-POST-M7-02-diagnostics.md`, `docs/`.
- `pkking/agent-skills` @ `467fbfbf5e19`: `skills/infrastructure/github-action-diagnose/SKILL.md`, `skills/infrastructure/docker-image-pr-fix/SKILL.md`, `skills/infrastructure/README.md`.
- `pkking/agent-development-specification` @ `544ca9ea6a7b`: `workflow/README.md`, `workflow/generic-layer/agents.md`, `workflow/generic-layer/orchestrator.md`, `workflow/architecture.md`, `workflow/pr-comment-protocol.md`, `tools/orchestrator/orchestrate.sh`, `tools/README.md`.
- `pkking/agent-research` @ `d07de5932105`: `README.md`, `workflows/research.js`, `runs/rca-20261022-04/{state.json,summary.json,process-evidence.json,v1/reviews.json,v1/verdict.json,v2/reviews.json,v2/verdict.json}`.
- `opensourceways/agent-framwork` @ `14d6d1be20b4`: `session.py`, `agent.py`, `a2a/`.
- `opensourceways/workflow-control-tower` @ `b3de6bb49eb5`: `team/manifest.yaml`, `team/launch.sh`, `team/principle.md`, `team/agents/`, `team/communications/README.md`, `team/communications/TEMPLATE.md`, `team/communications/manager-ready.md`, `team/communications/threads/task-20260522-001/001-review_request.md` … `004-completion_report.md`.
- `opensourceways/agentic-infra-stack-platform` @ `28023a5b5dde`: repository tree (empty).
- `opensourceways/ci-workflow-aggregator` @ `8c9ac14621d9`: `README.md`, `internal/ruleid/ruleid.go`, `internal/telemetry/failure_reason.go`, `internal/telemetry/gate_diagnostics.go`, `internal/attribution/`, `internal/diagnosis/service.go`, `internal/diagnosis/catalogs/`, `docs/diagnosis/infra-diagnosis.md`, `docs/diagnosis/infra-diagnosis-roadmap.md`.
- `opensourceways/message-bus-all`: `.gitmodules`, `CLAUDE.md`.
- `opensourceways/opengauss-triagebot`: `src/agent.py`.
- `opensourceways/robot-issue-manage`: `agent/description_agent.py`, `agent/comment_intent_agent.py`.
- `pi-extensible-workflows` 6.4.0 (npm, local install `/home/lcr/.pi/agent/npm/node_modules/pi-extensible-workflows`): `package.json`, `src/agent-execution.ts`, `src/trajectory.ts`, `src/persistence.ts`, `src/budget.ts`.
- Repository discovery: `gh repo list pkking -L 200`, `gh repo list opensourceways -L 500` (485 repositories), `gh search code` for "triage agent", "infra diagnosis", "infra-diagnos", "handoff" with `--owner pkking` and `--owner opensourceways`.
- Requirement context: `pkking/agentic-playground` issues #1, #4, #6.

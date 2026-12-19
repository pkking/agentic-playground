# Requirements Analysis Team

A fixed-roster agent team that clarifies a requirement with its user and answers four questions from the user's own words. It is the team that the team-level improvement loop (#3, map #4) experiments on; `manifest.yaml` is its Team Definition.

## Roster
| Role | Runs where | Speaks to the user | Writes |
|---|---|---|---|
| Interviewer | main pi session | yes (the only one) | `runs/<topic>/01-interview-notes.md` |
| Ontologist | workflow | no | `02-term-review.md` |
| Framer | workflow | no | `03-brief-draft.md`, `docs/requirements/<topic>.glossary-delta.md` |
| Reviewer | workflow | no | `04-review.md` |

## Run protocol
1. **Start a topic.** Load `roles/interviewer.md` and create `runs/<topic>/01-interview-notes.md` with the header from `fixtures/case-01-*.md`. Ask the user one question at a time; record every utterance verbatim as `U<n>`.
2. **Run the backstage loop.**
   ```
   workflow({ name: "requirements-analysis: <topic>",
              scriptPath: "teams/requirements-analysis/workflow/analysis-loop.js",
              args: { topic: "<topic>", round: 1 } })
   ```
   It runs Ontologist → Framer → Reviewer and returns the Reviewer's verdict.
3. **Act on the verdict.** `done`: copy `03-brief-draft.md` to `docs/requirements/<topic>.md` and tell the user what was still open. `ask_user`: ask the questions from `04-review.md`, record the answers, run the loop again with `round` + 1. Stop at `max_user_rounds` (5) or when the user says stop.
4. **Resume later.** The run's state directory is the whole memory of the topic; reopen it, read `04-review.md`, and continue at step 3.

## Fixtures and fault variants
- `fixtures/case-01-improvable-agent-team.md` — the maintainer's real, thin statements; expected verdict `ask_user`.
- `fixtures/case-02-flake-triage-bot.md` — synthetic dialogue with a correction; expected verdict `done`.
- To reproduce a known fault, pass `ontologistInstructions: "teams/requirements-analysis/roles/faults/ontologist.no-conflict-check.md"` (role-level fault) or run the Interviewer with `roles/faults/interviewer.omit-corrections.md` (handoff fault).

## Run records
The harness (`pi-extensible-workflows`) journals every backstage agent call with its transcript, tool calls and cost; the handoff files in `runs/<topic>/` are the team-visible record. Together they are the Run Record the improvement loop diagnoses.

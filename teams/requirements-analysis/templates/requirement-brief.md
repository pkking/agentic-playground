# Requirement Brief — <topic>

Status: draft | reviewed | done (Reviewer verdict: <verdict>, round <n>)
Run: `teams/requirements-analysis/runs/<topic>/`

> Every statement ends with its anchors `[U<n>]`; a statement without an anchor goes under `Unverified` in its section, not as an answer. The opening utterance of the conversation is quoted under `Requirement` and labelled Requirement or Solution.
> Three points of view, kept apart: **Requirement** is the user's scenario (actions → result). **Function** is the system as a black box (input → output → the user's business purpose). **System Specification** is the non-functional side of a function (performance, concurrency, security…), written from the user's side and aligned with the user. **Solution** (the technical "how") never appears here; it belongs to the Requirement Carrier.

## Requirement — the user's scenario
Who the user is and what they run into; the user's series of actions and the result they accomplish.
- <statement> [U<n>]

### Opening utterance
- "<verbatim U1>" [U1] — read as: Requirement | Solution. If Solution, the Requirement behind it: <statement> [U<n>]

### Experience once the problem is solved
- <what the user said the best experience is> [U<n>]

## Function — the system as a black box
- For the user's input <…> [U<n>], the system gives <output> [U<n>], so that the user can <business purpose> [U<n>].

## System specification — non-functional, from the user's side
- <performance / concurrency / security / … statement> [U<n>]
- Unverified (the user has not said it; to align): <…>

## Criterion of task success
- <how the user knows the task succeeded> [U<n>]

## Glossary delta
See `<topic>.glossary-delta.md` (proposed; merged only after the user confirms).

## Open questions
- <question for the user> (unblocks: <section>, <term>)

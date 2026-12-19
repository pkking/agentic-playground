# Handoffs

Handoffs are files written to the run's state directory (`runs/<topic>/`), each with a header `from | to | round`, and passed between roles by path. Templates:

- `01-interview-notes.md` — Interviewer → Ontologist, Framer, Reviewer
- `02-term-review.md` — Ontologist → Framer, Interviewer
- `03-brief-draft.md` — Framer → Reviewer (uses `templates/requirement-brief.md`)
- `04-review.md` — Reviewer → Framer, Interviewer

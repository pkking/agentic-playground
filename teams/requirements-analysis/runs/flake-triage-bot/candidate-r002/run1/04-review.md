from: reviewer | to: framer, interviewer | round: 1 | pass: 3 | verdict: revise_brief

# Review — flake-triage-bot (round 1, pass 3)

Reviewed: `01-interview-notes.md` (U1–U10; Corrections: U9 replaces U5), `02-term-review.md` (pass 3), `03-brief-draft.md` (pass 3), `docs/requirements/flake-triage-bot.glossary-delta.md` (matches pass 3: 17 entries, no `conflict`).

Verdict: **revise_brief**. The evidence is sufficient: all four questions (who the user is · what problem is solved · how the user solves it today · the best experience once solved) have anchored answers and nothing that blocks them is missing from the transcript. The draft still misuses the evidence in three places and has a few smaller anchor/term slips, all fixable by the framer without the user: one Function bullet asserts as settled what the same section's Unverified list calls unanswered (who performs the rerun); one Function purpose and one Criterion state the team's inference as the user's (maintainers stop reading logs; zero misjudgment as the target); one purpose clause credits the rerun with a benefit that comes from the judgement. No new question for the user is needed for this pass; the brief's Open questions are sound and stay on the next interview's agenda.

## Findings

### Check 0 — Opening utterance: pass, one wording slip

- **PASS**. U1 is quoted verbatim and labelled Requirement (scenario only: who, scale, where; no means). U3 is quoted verbatim and labelled Solution; the Requirement behind it is stated and anchored [U2, U6, U7, U9], and all four utterances exist and say what the sub-bullets claim. U3 is indeed the first utterance that proposes a means.
- 0.1 — Statement: Opening utterance, sub-bullet 4: "代码问题不能被当成基础设施抖动拿去重跑：这会浪费一个小时以上的机器时间，还会掩盖真正的失败 [U9]". Anchors: U9. Problem: U9 states a cost ("判错的代价其实很大"), not a prohibition; "不能" is the framer's wording. Write it as a cost, as the Requirement and System specification sections already do. Minor.

### Check 0b — Three points of view kept apart: one contradiction, one misplaced statement

- 0b.1 — Statement: Function, bullet 2: "对于用户的输入：一次被判断为基础设施抖动的失败 [U3, U8]，系统给出的结果里包含对这次 CI 任务的一次重跑 [U3]". Anchors: U3, U8. Problem: this bullet states, as the system's behaviour, that the system itself performs the rerun; its only anchor for the rerun is U3, which the brief itself labels Solution. Function → Unverified, bullet 1 says the opposite ("重跑是否必须由系统自己执行……尚无带锚点的回答"), and Open questions, bullet 3 asks the user the same thing. Both cannot stand. Fix without the user, one of two ways: (a) keep the brief's own rule that the Solution appears only in the opening-utterance quote — move bullet 2 to Unverified and keep the open question; or (b) if the framer judges "是环境问题就自动重跑一次" to be a requested result rather than a technical means, keep bullet 2 anchored to [U3] (plus [U8] for the naming), delete the Unverified bullet and the open question, and say in the preamble that U3's rerun is read as a Function. Pick one; do not leave both.
- 0b.2 — Statement: Requirement, bullet 9: "贡献者必须能自己核对判断依据……否则贡献者不会信 [U6]". Anchors: U6. Problem: U6 is a constraint on the system's output, not an action or result of the user; the Requirement section is for the user's scenario. The same statement already sits, correctly, in Function bullet 1, System specification (可核对性) and Criterion bullet 2. Optional: drop it from Requirement or keep it only as the user's words in the Opening-utterance list.
- 0b.3 — Statement: Function, bullet 1, output: "……出现在 PR 上……[U3, U6, U7]". Anchors: U3. Problem: U3 is the Solution utterance; U7 alone already says the conclusion and evidence appear on the PR. Drop U3 from the anchor list so that no anchored statement outside the quote depends on the Solution. Minor.
- **PASS otherwise**. "机器人" appears only in the U3 quote and in handling notes; System specification holds the user's non-functional statements (cost of a misjudgment, verifiability, visibility, scale) and nothing technical.

### Check 0c — Anchors to utterances only: pass

- The transcript has no interviewer questions and no interpreter notes; no statement cites either. The Corrections entry is cited only in the header note and inside an Unverified item, never as an anchor for an answer.

### Check 1 — Anchors: two overreaches, three minor stretches

1. **Function, bullet 3** — statement: "这样维护者不必再人工看日志、凭经验认报错关键字来回答贡献者，今天只有两三个人能做的这件事不再卡在这几个人身上 [U4]". Anchors: U4. Problem: U4 describes today's cost ("很费时间，而且只有两三个人会认"); the user never said maintainers should stop reading logs or recognising keywords. "不再卡在这几个人身上" is the framer's interpretation. The supported outcome is narrower and is in U2 + U7: contributors who cannot tell the failure kind no longer need to ask the maintainers. Fix: rewrite the purpose as "贡献者不需要再来问维护者 [U2, U7]" and keep "维护者是否也不再人工看日志" under Unverified (the Criterion section already lists it there). Also, bullet 3's input/output repeat bullet 1; merge or scope it to the maintainer side only.
2. **Function, bullet 2, purpose** — statement: "……也不会因为重跑了一个代码问题而浪费一个小时以上的机器时间、掩盖真正的失败 [U9]". Anchors: U9. Problem: U9 gives the cost of a wrong judgement; avoiding it is the benefit of a correct Triage Decision (Function bullet 1), not of the rerun. Attach the clause to bullet 1 or drop it.
3. **Criterion, bullet 4** — statement: "没有代码问题被当成基础设施抖动拿去重跑——即没有一个小时以上的机器时间因此被浪费，也没有真正的失败被掩盖 [U9]". Anchors: U9. Problem: U9 states the cost of one direction of misjudgment; it does not set "zero such misjudgment" as the success target. That target is the team's choice. Rewrite as the user's constraint ("代码问题被当成基础设施抖动重跑的代价是一个小时以上的机器时间 [U9]") and put "可接受的判错数 / 如何计入成功" under Unverified, where the draft already has it.
4. **Requirement, bullet 8** — statement: "只有两三个维护者会认 [U4]". Anchors: U4. Problem: U4 says "只有两三个人会认"; that they are maintainers is context (the sentence subject is 维护者). Acceptable; if tightened, write "两三个人". Optional.
5. **Criterion, bullet 3** — statement: "贡献者不再因为分不清失败类型而反复重跑 [U2, U7]". Anchors: U2, U7. Problem: U2 describes today's repeated reruns, U7 says "贡献者完全不用管"; the criterion is a fair reading of the two. Acceptable. No change required.
- **PASS otherwise**. Every other anchored statement was checked against its utterances: U1 → maintainer / several hundred CI Jobs / self-hosted NPU machines; U2 → about one in five, contributors cannot tell, rerun repeatedly or ask; U3 → the quoted Solution; U4 → manual, by experience, a few keywords, time-consuming, two or three people; U6 → point back to exact log lines, self-check, otherwise no trust; U7 → contributor does nothing, conclusion + evidence link on the PR, no need to ask; U8 → 基础设施抖动 = machine / network / scheduling, unrelated to code; U9 → an hour or more of machine time, hides the real failure; U10 → two user classes.

### Check 2 — Corrections: pass

- U5 ("判错的代价不大") is never an anchor; every statement about the cost of a Misjudgment uses U9 and matches it. The transcript contains no answer that opens with "不是".

### Check 3 — Terms: pass, two non-canonical leftovers

- 3.1 — Statements: Opening utterance sub-bullet 4, Function bullet 2, System specification bullet 1, Criterion bullet 4: "……掩盖真正的失败 [U9]". Anchors: U9. Problem: `真正的失败` is the non-canonical half of an `ambiguous` pair (Ontologist: canonical 代码问题). Only Requirement bullet 10 glosses it ("即掩盖这次代码问题"). Elsewhere either put the user's words in 「」 or write 代码问题. In Criterion bullet 4 it also reads circularly; fixing finding 1.3 removes it there.
- 3.2 — Statement: Opening utterance, sub-bullet 3: "PR 上直接出现一条结论和证据链接 [U7]". Anchors: U7. Problem: 结论 and 证据链接 are the non-canonical halves of Triage Decision / Triage Evidence; used unmarked. Put them in 「」 as the user's wording or use the canonical terms, as the Experience section does. Optional.
- **PASS otherwise**. Every business term in the brief comes from the pass-3 term review and is `missing`/`ambiguous`, marked *(pending confirmation)*; no `conflict` term exists or is used; 环境问题 / 环境抖动 appear only inside quotes and the handling note. The glossary delta on disk matches pass 3 (no `conflict` entry, 证据链接 folded into Triage Evidence).

### Check 4 — Coverage of the four questions: pass

- Who the user is: two classes, contributors and maintainers [U10]; the Requester is a maintainer [U1]. What problem is solved: contributors cannot tell an Infrastructure Flake from a Code Problem [U2]; maintainers triage by hand and few can [U4]; a wrong rerun costs an hour or more and hides the real failure [U9]. How the user solves it today: contributors rerun repeatedly or ask a maintainer [U2]; maintainers read logs and recognise keywords [U4]. Best experience once solved: the contributor does nothing; conclusion and evidence link on the PR; no need to ask [U7]; the evidence points back to the log lines [U6]. Nothing is `Not yet answered`.

### Check 5 — User-not-agent: the same three inferences as in Check 1

- 5.1 — Function, bullet 3: "维护者不必再人工看日志……不再卡在这几个人身上 [U4]" — team's inference stated as the user's purpose. Fix as in 1.1.
- 5.2 — Criterion, bullet 4: zero misjudgment as the target — team's opinion. Fix as in 1.3.
- 5.3 — System specification → Unverified and Criterion → Unverified: the team's suggestions for what to align, correctly placed under Unverified and not presented as the user's words. Acceptable. One anchor ([U4], [U6], [U9]) sits inside Unverified items; anchors belong to answers — drop them or keep only as "see U4". Optional.
- **PASS otherwise**. The preamble notes (更正说明, 术语说明) are handling notes, not statements; Open questions are all addressed to the user.

## Questions for the user

None are required to make this brief pass; the verdict is `revise_brief`, not `ask_user`. For the next interview round, carry over the brief's Open questions (they match `02-term-review.md` and are each tied to a section and a term):

1. Triage Decision: strictly Code Problem / Infrastructure Flake, or may the system say it cannot tell — and what appears on the PR then? (Function; term Triage Decision)
2. Rerun: after the one rerun, if the CI Job fails again, what should happen — explain on the PR and stop, or rerun again? Whole job or only the failed step? (Function; term Rerun)
3. Is the evidence always lines of the CI Log, and is there a stable link to a log line today? (System specification; term Triage Evidence / CI Log)
4. Misjudgment: when an Infrastructure Flake is judged a Code Problem and not rerun, what does it cost? What misjudgment rate is acceptable? (System specification, Criterion; term Misjudgment)
5. Maintainers: do they use the system only through what appears on the PR, or do they also maintain the Error Keyword list? (Function, Criterion; term Maintainer / Error Keyword)
6. Infrastructure Flake: is 机器、网络、调度 the complete list of causes, and is "flake" an accepted synonym? (Requirement; term Infrastructure Flake)
7. Scope: which failures are judged — every failed CI Job, or only those on the NPU machines — and does every CI Job belong to a PR? (System specification; term CI Job / PR)

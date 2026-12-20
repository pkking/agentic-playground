from: reviewer | to: framer, interviewer | round: 1 | pass: 1 | verdict: done

Inputs reviewed: `01-interview-notes.md` (U1–U10, U9 replaces U5), `02-term-review.md`, `03-brief-draft.md`.

## Findings

**Check 0 — Opening utterance: pass.**
- Statement: U3 is quoted verbatim. [U3]
  - "我希望有一个机器人" → labelled Solution-shaped; the Requirement behind it (贡献者分不出原因，只能反复重跑或来问维护者；维护者人工看日志，费时间且只有两三个人会认) is stated and anchored [U2, U4].
  - "失败后先判断这次失败是代码问题还是环境问题" → Function. [U3]
  - "是环境问题就自动重跑一次" → Function ("一次" additionally recorded under System Specification as the user's wording, not as a limit). [U3]
  - "把判断依据贴在 PR 里" → Function. [U3]
  - No user-stated behaviour of the system is mislabelled Solution; "机器人" is not carried as a term.

**Check 0d — Costs stay costs: pass.**
- "判错的代价：用户说判错的代价其实很大" [U9] — kept as the user's cost statement; not turned into an accuracy target or zero-tolerance criterion.
- "判错的另一种代价：…还会掩盖真正的失败" [U9] — kept as a cost; the brief does not write "must not mask".
- "重跑次数：用户说的是自动重跑'一次'" [U3] — reported as the user's wording; the hard-limit reading is left as an open question.
- "可核对性：判断依据必须能点回日志的具体行" [U6] — the "必须" is the user's own word, not the team's.

**Check 0b — Three points of view kept apart: pass, with two placement notes (non-blocking).**
- Requirement section holds the user's scenario (U1, U10, U2, U4, U7, U6); Function section holds input → output → purpose; no Solution appears outside the U3 quote (the brief says "系统", not "机器人").
- Note (a): "PR 上直接出现一条结论和证据链接，贡献者不需要来问维护者" [U7] appears in Requirement, Function and Criterion. The user framed U7 as experience ("体验最好的情况"), so its presence in Requirement is defensible, but the first half is a system output; the framer may keep only "贡献者完全不用管 / 不需要来问维护者" under Requirement and leave the output statement to Function. Cosmetic.
- Note (b): "判断范围：…专指机器、网络、调度这类和代码无关的失败" [U8] sits under System Specification. The Ontologist classifies U8 as a term definition that scopes the Function; it is not a non-functional statement. Cosmetic — it could move to the Function entry it scopes or stay as a glossary note.

**Check 0c — Anchors to utterances only: pass.**
- Every anchor is an utterance id [U<n>]. No statement cites an interviewer question, an interpreter note (there are none) or "context". U1, which the Ontologist tagged as context, is anchored as an utterance.

**Check 1 — Anchors: pass. No mismatches found.**
- [U1] scale / self-hosted NPU: U1 says 每天几百个 CI 任务跑在自建的 NPU 机器上. ✓
- [U2, U8] 两成失败是基础设施抖动，不是代码问题: U2 says so (with the user's word 环境抖动); U8 supplies the name. ✓
- [U2] 贡献者分不出来，反复重跑或来问维护者. ✓
- [U4] 人工看日志、凭经验认报错关键字；费时间、只有两三个人会认. ✓
- [U3, U4, U6] input "一次失败的 CI 任务及其日志": U3 "失败后先判断"; U4/U6 日志. ✓
- [U3] 自动重跑一次; 把判断依据贴在 PR 里. ✓
- [U7] PR 上直接出现一条结论和证据链接; 不需要来问维护者; 贡献者完全不用管. ✓
- [U6] 判断依据必须能点回日志的具体行; 贡献者要能自己核对，不然不会信. ✓
- [U9] 判错代价很大; 代码问题被当成环境问题重跑浪费一小时以上机器时间; 掩盖真正的失败. ✓
- [U8] 机器、网络、调度这类和代码无关的失败. ✓
- [U10] 两类用户. ✓
- Mild paraphrase, not a mismatch: "使用户（贡献者）能够知道这次失败该怎么办" [U2, U7] — the user did not say "知道该怎么办"; U7 ("完全不用管") supports the intent. Acceptable as purpose wording.

**Check 2 — Corrections: pass.**
- U5 is not relied on anywhere: the only occurrence of "U5" in the brief is the preamble sentence stating that U9 replaced it. The System Specification entries on 判错 cite [U9] only.
- No utterance opens with "不是". U9 opens with "U5 说错了" and is consistent with the statement it rejects (判错的代价不大 → 其实很大).

**Check 3 — Terms: pass.**
- Business terms used in the brief — CI 任务, 失败, 基础设施抖动, 代码问题, 贡献者, 维护者, 判断依据, 日志, 重跑, 判错, 机器时间, PR, 报错关键字, NPU 机器 — all have proposed definitions in `02-term-review.md` / `docs/requirements/flake-triage-bot-r4.glossary-delta.md` and are marked "(pending confirmation)" in the brief preamble.
- Avoid-words (环境问题/环境抖动, 证据链接, 真正的失败) appear only inside quotes of the user's own words, with the canonical term alongside. ✓
- No `conflict` term exists; none is used as settled.

**Check 4 — Coverage: pass.**
- Who the user is: [U1], [U10]. ✓
- What problem is solved: [U2], [U8]. ✓
- How the user solves it today: [U4]. ✓
- Best experience once solved: [U7], [U6]. ✓
- All four questions have anchored statements; nothing needs `Not yet answered`.

**Check 5 — User-not-agent: pass.**
- Everything anchored is the user's statement or a light purpose paraphrase (noted above). Everything the team added (latency, concurrency, security, reverse-direction misjudgement cost, rerun-after-rerun, log shape, summary view) is explicitly under `Unverified` / open questions, not presented as the user's position. The one Solution-flavoured item (运行位置) is flagged as Solution boundary and kept out of the statements.

## Questions for the user

None blocking the brief. The open questions already listed in `03-brief-draft.md` (U8 list exhaustive?, U9 "真正的失败" = 代码问题?, reverse-direction cost, 判断依据 = 结论和证据链接?, rerun-after-rerun / "一次" hard limit?, log line-linking, "一小时以上" scope, maintainer-as-contributor) are refinement questions for the next round; the framer's two cosmetic placement notes above need no user input.

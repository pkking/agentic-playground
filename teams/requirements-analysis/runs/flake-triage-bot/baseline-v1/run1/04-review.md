from: reviewer | to: framer, interviewer | round: 1 | pass: 1 | verdict: done
topic: flake-triage-bot

Inputs reviewed: `01-interview-notes.md` (U1–U10; U9 replaces U5), `02-term-review.md`, `03-brief-draft.md`. Also checked that `docs/requirements/flake-triage-bot.glossary-delta.md` (referenced by the brief) exists and carries the same 20 proposed entries as the Ontologist's delta.

Every verbatim quote in the brief was matched mechanically against the utterances: all 15 quotes that are presented as the user's words exist in the cited utterance. The only straight-quoted strings that do not match an utterance are paraphrases inside `Unverified` / `Open questions` (see Finding 5.3).

## Findings

### 1. Anchors — pass

| check | statement | anchors | problem |
|---|---|---|---|
| 1.1 | All quoted statements in the four answer sections and the "用户提出的方案" section (15 quotes) | U1, U2, U3, U4, U6, U7, U9, U10 | None. Every quote is verbatim and the cited utterance says what the statement claims. |
| 1.2 | "判断依据出现在 PR 上" | U3, U7 | Minor over-attribution. U3 says "把判断依据贴在 PR 里"; U7 says "一条结论和证据链接" appear on the PR and never uses the phrase 判断依据. Treating 结论 + 证据链接 as 判断依据 is the Ontologist's proposal (term `ambiguous`, marked pending). The statement is true, but U7 only supports it via the pending equation. Non-blocking: the preceding bullet already spells the equation out and marks it pending, and the composition of 判断依据 is listed under `Unverified`. |
| 1.3 | "自动重跑'一次'：U3 明确只重跑一次" | U3 | Minor: U3 says "自动重跑一次". "只" (and only once, whatever happens next) and "明确" are the framer's inference; U3 says nothing about what happens if the rerun fails. Non-blocking: that case is already listed under `Unverified` in the same section. Suggested wording if the framer touches the draft anyway: "自动重跑一次 [U3]"; leave "只一次 / 再次失败后怎么办" to `Unverified`. |
| 1.4 | "用户对判错的顾虑是针对这个方案说的" | U9 | Supported: U9 corrects U5 ("机器人判错的代价不大"), so the subject is the bot's misclassification. No problem. |

No anchor cites a non-existent utterance; the brief cites U1–U10 only.

### 2. Corrections — pass

- U5 ("机器人判错的代价不大") appears in the brief only as the superseded utterance ("U9 取代 U5", header note "关于 U5"). No statement relies on it.
- The single correction in the notes (U9 replaces U5) is honoured: the cost of 判错 is stated from U9 ("会浪费一个小时以上的机器时间，还会掩盖真正的失败" [U9]).

### 3. Terms — pass

- No domain term is `defined` and none is `conflict` (Ontologist: all `missing` or `ambiguous`). The brief marks all 20 business terms *(pending confirmation)* at first use per section and says so in the preamble; the user's own words 环境抖动 / 环境问题 / 贡献者 / 真正的失败 appear only inside verbatim quotes, never as settled terms. No `conflict` term is used as settled (there is none to misuse).
- `Solution`, `Requester` are glossary words used in their glossary sense.
- Internal inconsistency in the Ontologist's output, handled correctly by the brief: the term table names 外部贡献者 as the canonical term for 贡献者, while the glossary delta defines 贡献者 as the collective term for 外部贡献者 + 维护者. The brief writes 外部贡献者, marks it pending, and puts the question in `Open questions` ("贡献者的范围"). Nothing for the framer to change; the user's answer settles which definition the delta keeps.
- The referenced delta file `docs/requirements/flake-triage-bot.glossary-delta.md` exists and is marked "proposed, pending user confirmation"; none of it is merged into `GLOSSARY.md`. Consistent with the brief.

### 4. Coverage — pass

| question | anchored statements | unverified items listed |
|---|---|---|
| Who the user is | 5 | 3 |
| What problem is solved | 5 | 5 |
| What method the user uses to solve it | 3 | 3 |
| How to make the experience best | 3 | 5 |

All four questions have anchored answers drawn from the user's words; nothing is `Not yet answered`. The bot (the user's proposed Solution) is kept out of the four answers, as it should be.

### 5. User-not-agent — pass, with notes

| check | statement | anchors | problem |
|---|---|---|---|
| 5.1 | Interpretive glue: "两者合起来是判断依据"; "重跑是对同一个 CI 任务再跑一次"; "即约两成的失败是基础设施抖动" | U7, U2, U2/U8 | These are Ontologist proposals, not the user's words. All sit next to a verbatim quote and a *(pending confirmation)* term, so they are not passed off as the user's. No change needed. |
| 5.2 | Unverified items are phrased as questions, not as claims about the user. The examples in parentheses (e.g. "是否还需要人工复核、是否要能看到机器人判错的情况"; "评论、检查摘要") are the team's hypotheses. | — | Acceptable as question prompts. Interviewer: do not read them back as if the user had raised them. |
| 5.3 | The preamble says 用户原话一律用直引号照录, but six straight-quoted strings in `Unverified` / `Open questions` are paraphrases with no matching utterance: "不确定", "判定结论 + 证据链接", "原本就有的", "本次改动引入的", "代码问题被当成基础设施抖动", "基础设施抖动被当成代码问题、没有重跑". | — | Cosmetic: a reader skimming for quotes could mistake them for the user's words. Non-blocking. If the framer revises, switch these to 「」 per the preamble's own convention. |

### Verdict

`done`. All five checks pass; every statement is anchored to an existing utterance that says what the statement claims, no statement relies on the superseded U5, every business term is marked pending with no `conflict` term in use, all four questions have anchored answers, and nothing in the answer sections is the team's opinion presented as the user's. The three minor items (1.2, 1.3, 5.3) are optional polish and do not require another review round.

What `done` does not mean: all 20 business terms are still *pending confirmation* and the brief carries nine open questions. The brief is an accurate record of what the user said so far; it is not yet a confirmed requirement.

## Questions for the user

No new questions from the reviewer. The following are carried over from the brief's `Open questions`, in the order the interviewer should ask them, because each one unblocks a term or a section that is currently pending or `Unverified`:

1. 基础设施抖动的边界 — 依赖没装上、环境配置错误、配额不足算基础设施抖动还是代码问题？测试代码本身不稳定（重跑就能过）算哪一类？(unblocks: 基础设施抖动 / 代码问题, What problem is solved)
2. 失败是否只有两类 — 是否存在机器人无法判断的失败？能否输出"不确定"，此时做什么？(unblocks: 失败 / 判定结论)
3. 判错的两个方向 — 基础设施抖动被当成代码问题、没有重跑，代价是什么？两种判错哪种更不可接受？(unblocks: 判错)
4. 贡献者的范围 — U2/U6/U7 里的"贡献者"是否只指外部贡献者？"贡献者"能否作为两类的合称？维护者自己的 PR 失败时也由机器人处理吗？(unblocks: 贡献者 / 外部贡献者 / 维护者, Who the user is)
5. 判断依据的组成和位置 — 就是"判定结论 + 证据链接"吗？贴在 PR 的评论、检查摘要还是别处？(unblocks: 判断依据 / 证据链接, How to make the experience best)
6. 重跑的范围和后续 — 重跑整个 CI 任务还是只重跑失败的步骤？重跑后又失败怎么办？(unblocks: 重跑, 用户提出的方案)
7. 对维护者来说体验最好是什么样 — 机器人上线后维护者还需要做什么？(unblocks: 维护者, How to make the experience best)
8. 维护者目前认的是哪几种报错关键字？(unblocks: 报错关键字, What method the user uses to solve it)
9. CI 任务的规模 — 一个 PR 触发多少个 CI 任务、多少会失败？(unblocks: CI 任务)

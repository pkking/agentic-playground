from: reviewer | to: framer, interviewer | round: 1 | pass: 1 | verdict: ask_user

Input: `01-interview-notes.md` (U1–U10; Corrections: U9 replaces U5), `02-term-review.md`, `03-brief-draft.md`.

## Findings

### Check 0 — Opening utterance: pass
- U1 is quoted verbatim and labelled **Requirement**; the label is defensible because U1 only states the scenario (who, what scale, where) and the draft explicitly supplements the "what the user runs into" part with U2, U4, U9.
- U3 is quoted verbatim and labelled **Solution**; the Requirement behind it is stated and anchored [U2, U6, U7, U9]. All four anchors exist and say what is claimed.

### Check 0b — Three points of view kept apart: pass, two small leaks of Solution wording
- Function › Unverified, bullet 1 writes the Solution's words "自动重跑一次" and cites "U3（Solution）" inside the Function section. The intent (excluding it) is right, but the rule is that the Solution appears only in the opening-utterance quote. Rephrase without re-quoting, e.g. "系统本身是否要执行重跑（见开头引用）；需求一侧只有……[U2, U9]".
- The preamble note ("U3 里的'机器人'和'自动重跑'是 Solution……") also names the Solution outside the quote. It is a note, not a statement; acceptable, but the same wording rule applies.
- Otherwise: Requirement holds only the user's actions and results; Function is input → output → purpose; System Specification holds only the user's non-functional statements (cost of misjudgment, verifiability, scale). The "Criterion of task success" section follows `templates/requirement-brief.md`.

### Check 0c — Anchors to utterances only: pass
- No statement cites an interviewer question, an interpreter note or context. The Corrections entry is cited only in the header note, not as an anchor.

### Check 1 — Anchors: 1 mismatch, 3 minor stretches
1. **Function, bullet 1** — statement: "系统给出：出现在 PR 上的一条判断依据——一条结论（这次失败是代码问题还是基础设施抖动）加上……日志证据 [U6, U7]". Anchors: U6, U7. Problem: neither U6 nor U7 says what the conclusion distinguishes; "代码问题还是基础设施抖动" comes from U2 (the user cannot tell the two apart) or from U3 (Solution). Fix without the user: add [U2] to the anchor list, or drop the parenthetical.
2. **Function, bullet 2** — statement: "维护者也不必再对每一次失败凭报错关键字人工分诊、回答外部贡献者的追问 [U4, U7]". Anchors: U4, U7. Problem: U4 describes today's manual work; U7 only says the contributor need not ask maintainers. "Maintainers need not triage every failure manually any more" is the team's inference, not something the user said. Fix: soften to what U7 says ("外部贡献者不需要来问维护者 [U7]") and keep the maintainer-side outcome under Criterion › Unverified, where the draft already lists it correctly.
3. **Opening utterance, sub-bullet 4** — statement: "代码问题不能被当成基础设施抖动拿去重跑……[U9]". Anchor: U9. Problem: U9 states a cost ("代价其实很大"), not a prohibition. Write it as a cost statement, as the Requirement and System Specification sections already do.
4. **Requirement, bullet 7** — statement: "只有两三个维护者会认这些报错关键字 [U4]". Anchor: U4. Problem: U4 says "只有两三个人会认"; that these people are maintainers is context, not said. Write "两三个人" (the Ontologist's Maintainer definition has the same stretch — align both).

All other anchored statements (Requirement bullets 1–6, 8–9; Experience; System Specification; Criterion) cite utterances that exist and say what is claimed.

### Check 2 — Corrections: pass
- No statement anchors to U5; the cost of misjudgment is taken from U9 [Requirement bullet 8, System Specification bullet 1, Criterion Unverified].
- No utterance opens with "不是"; nothing to check.

### Check 3 — Terms: pass, two notes
- Every domain term in the brief is marked *(pending confirmation)*; no `conflict` term is used as settled; canonical names (基础设施抖动, 外部贡献者, 日志证据) are used consistently and the user's variants appear only inside verbatim quotes.
- Note a: the Ontologist marks 用户 (User) `defined` (glossary sense); the brief marks "User *(pending confirmation)*". Harmless; align to `defined`.
- Note b: 失败分诊 (Failure Triage) is coined from the topic name, not from the user's words. It is marked pending, but the Requirement states "维护者今天靠人工做失败分诊" as the user's action; the user said "人工看日志，凭经验认报错关键字" [U4]. Keep pending and have the interviewer confirm the name.

### Check 4 — Coverage: pass
- Who the user is: [U1, U10]. What problem is solved: [U2, U4, U9]. How the user solves it today: [U2, U4]. Best experience once solved: [U6, U7].

### Check 5 — User-not-agent: pass with the Check 1 items
- The only team-opinion risks are the three stretches in Check 1 items 2–4 and the coined term 失败分诊 (Check 3 note b). All unanchored material is correctly placed under `Unverified` / `Open questions`.

### Why `ask_user`
The draft uses the evidence correctly except for the fixable items above. What blocks `done` is missing evidence, not drafting:
- The only mention of the system performing a rerun is inside the Solution (U3); the draft rightly keeps it out of Function, which leaves the Function without the action the user clearly expects. Whether rerun is part of the Requirement must come from the user.
- The scope of 基础设施抖动 (non-recoverable environment faults, flaky tests), CI jobs without a PR, the other direction of 判错, and the maintainer-side success criterion are not answered by any utterance.

The framer fixes Check 1 items 1–4 and Check 0b in the next round; no new evidence is needed for those.

## Questions for the user
1. **Function — Rerun, Triage Bot.** 除了在 PR 上给出一条带日志证据的结论，系统是否必须自己在判断为基础设施抖动后执行重跑？如果必须，"重跑一次"是硬规则吗？重跑后再次失败时，系统应该重新判断、直接给出代码问题的结论，还是转交维护者？
2. **Requirement — Infrastructure Jitter, Code Problem.** 重跑也不会消失的环境故障（镜像不对、缺依赖）算不算基础设施抖动？测试代码自身不稳定（flaky test）算代码问题，还是第三类？
3. **Function — CI Job, PR.** 是否所有 CI 任务都由 PR 触发，还是有定时跑在主分支上的任务？没有 PR 的任务，判断依据应该出现在哪里？哪些 CI 任务需要分诊——所有失败，还是只有一部分？
4. **Requirement — External Contributor.** 贡献者和外部贡献者是不是同一类人？有没有既不是外部贡献者也不是维护者的贡献者？
5. **System specification — Misjudgment.** 基础设施抖动被当成代码问题时，外部贡献者会放弃，还是照样来问维护者？这个方向的代价是什么？
6. **System specification — CI Job, Machine Time, CI Failure.** 一次 CI 失败之后多久需要出现判断依据？"一个小时以上"是单次运行时长还是含排队？"两成"是统计出来的还是估计的？
7. **Function — Judgment Basis, Log Evidence.** 判断依据是一项（结论加证据）还是两项？对于不认识报错关键字的外部贡献者，只有指向日志具体行的链接是否足以核对？
8. **Criterion of task success — Maintainer.** 维护者一侧怎样算成功：人工分诊的时间要降到零，还是某些情况下仍要转交维护者？

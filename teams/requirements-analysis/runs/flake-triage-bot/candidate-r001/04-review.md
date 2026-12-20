from: reviewer | to: framer, interviewer | round: 1 | pass: 2 | verdict: revise_brief

Inputs: `01-interview-notes.md`（U1–U10；Corrections: U9 replaces U5；无 interpreter notes）、`02-term-review.md`（无 `conflict` 术语，领域术语全部为 proposed）、`03-brief-draft.md`（round 1，pass 2）。

Summary: 证据充足，四个问题都有锚定陈述；pass 1 的主要问题（重跑 Function、U5 作锚点、Requirement 里的代价陈述重复、Masked Failure 未标记）都已修正。剩余三处小的证据误用，不需要用户即可修复：一处锚点与话语不符（U6 被写成"维护者的判断"），一处把 U9 的代价陈述写成规范（"不能被"），以及 `证据链接` 仍作为术语出现在陈述中。另有一处 Requirement / System specification 的重复，属可选整理。

## Findings

### Check 0 — Opening utterance

- **通过（主体）。** U1 逐字引用并标为 **Requirement**；U3 逐字引用并标为 **Solution**，其背后的 Requirement 已陈述并锚定 [U2]、[U6]、[U7]、[U9]。
- **F0.1 — Requirement behind U3 的子陈述（"代码问题不能被当成基础设施抖动拿去重跑：这样会浪费一个小时以上的机器时间，还会掩盖真正的失败 [U9]"）。** 锚点：[U9]。问题：U9 说的是代价（"判错的代价其实很大：如果是代码问题却被当成环境问题重跑了，会浪费…还会掩盖…"），没有说"不能"。pass 1 已指出（F0 / F5.1），本稿只是把"判断不能轻易…"改成"代码问题不能被…"，仍是规范而非用户的陈述。改法：照用户说的写成代价——"判错的代价很大：代码问题被当成基础设施抖动重跑，会浪费一个小时以上的机器时间，还会掩盖真正的失败 [U9]"。

### Check 0b — Three points of view kept apart

- **通过。** Function 一节不再出现重跑（已移入 Unverified，并正确注明"自动重跑一次"只在 U3 出现）；System specification 一节只有代价与规模两条非功能陈述；Solution 只出现在 U3 的引用里。
- **F0b.1（可选）— Requirement 一节"一次失败如果是代码问题，却被当成基础设施抖动重跑了，会浪费…[U9]"。** 与 System specification 的"误判的代价很大…[U9]"是同一话语的两次使用。按角色定义，Requirement 一节只放用户当前场景中的动作与结果；这条是对假设情形的代价说明，保留在 System specification 一处即可。

### Check 0c — Anchors to utterances only

- **通过。** 没有陈述引用访谈者问题或 interpreter note。开头括注"U5 已被 U9 取代"是元信息，不是锚点。

### Check 1 — Anchors

- **F1.1 — Requirement："贡献者要能自己核对（Self-check）维护者的判断，否则他们不会信 [U6]"。** 锚点：[U6]。问题：U6 原话是"判断依据必须能点回日志的具体行，贡献者要能自己核对，不然他们不会信"，没有说这份判断是维护者的；U6 紧接 U3，所说的"判断依据"是 U3 里要贴到 PR 上的那一份。写成"维护者的判断"把自核对的対象换成了今天的做法，与 Function 一节（贡献者核对系统给出的结论）也不一致。改法：去掉"维护者的"，写成"贡献者要能自己核对判断（的依据）"。
- **F1.2** — 即 F0.1（U9 代价 → 规范）。
- **F1.3（可接受，备注）— Function 第一条"对于用户的输入：一次 CI 失败及其 CI 日志 [U4, U6]"。** U4 说的是维护者今天人工看日志，U6 说依据要点回日志的具体行；"CI 日志是系统的输入"是由此推出的，不是用户直说。锚点存在且相关，可保留；若要严格，可在该条后注明"输入中的 CI 日志由 U4、U6 推出"。
- **其余核对无误：** U1、U3 引用逐字一致；[U1] Requester / 维护者 / 几百个 CI 任务 / 自建 NPU 机器；[U10] 两类人；[U2, U8] 约两成是基础设施抖动及其内部定义；[U2] 贡献者分不清、反复重跑或来问；[U4] 人工看日志、认报错关键字、费时间、只有两三个人会认；[U7] PR 上出现结论和证据、不需要来问维护者；[U9] 误判代价。Function 第二条的"维护者也不会再被贡献者追问 [U7]"是对 U7"不需要来问维护者"的维护者侧读法，可接受。

### Check 2 — Corrections

- **通过。** 任何陈述都不以 U5 为锚点（U5 只出现在开头的取代说明里）。没有以"不是"开头的回答。U9（"U5 说错了"）与它否定的 U5 一致。U8 的定名（环境问题 → 基础设施抖动）在全篇执行，"环境问题"只保留在 U3 的原文引用里。

### Check 3 — Terms

- **F3.1 — "证据链接"。** 陈述：Experience 一节"PR 上直接出现一条结论（Triage Conclusion）和证据链接，不需要来问维护者 [U7]"；Criterion 一节"PR 上直接出现一条结论和证据链接 [U7]"。锚点：[U7]。问题：Ontologist 把 证据链接 标为 `ambiguous`，并写明 *Avoid as a term*（它是用户对 Triage Evidence 形式的描述）。这两条是陈述而非引用，却把它当作与"结论"并列的术语使用，且没有 pending 标记。pass 1（F3.1）已指出。改法：写成"判断依据（Triage Evidence *(pending confirmation)*）"，或把用户原话放进引号。
- **其余通过：** 没有 `conflict` 术语；所有领域术语（含 Masked Failure、Misjudgement）首次出现处都标了 *(pending confirmation)*；"真正的失败"只出现在 U9 的短语里。

### Check 4 — Coverage of the four questions

- **通过。** 用户是谁 → [U1]、[U10]；要解决什么问题 → [U2]、[U4]；今天怎么解决 → [U4]（维护者人工判断）、[U2]（贡献者反复重跑或来问）；解决后的最好体验 → [U7]、[U6]。无需 `Not yet answered`。

### Check 5 — User-not-agent

- **F5.1** — U9 的代价被写成"不能"（F0.1 / F1.2）。
- **F5.2** — U6 的自核对称作"维护者的判断"（F1.1）。
- **其余通过。** Unverified 项都正确地留在锚定陈述之外；U1 的"read as"说明和 U3 的 XY Problem 标注是对引用的标注，不是陈述。

### 给 framer 的 round 2 修改清单

1. Requirement behind U3 子陈述：把"代码问题不能被…"改写为 U9 的代价陈述（F0.1）。
2. Requirement："贡献者要能自己核对维护者的判断" → 去掉"维护者的"（F1.1）。
3. Experience 与 Criterion 两处"证据链接" → 判断依据（Triage Evidence，pending）或加引号引用（F3.1）。
4. 可选：删去 Requirement 一节的 U9 代价条，只保留 System specification 一处（F0b.1）；Function 第一条的输入注明"CI 日志"为推断（F1.3）。

## Questions for the user

本稿的证据已够完成修改；以下问题供 interviewer 并行追问，每一条都能把对应小节的 Unverified 项变成有锚点的陈述。

1. **(Function; Rerun, Triage Bot)** U3 里的机器人会在判断为基础设施抖动后自动重跑一次。先放下这个做法：你要解决的问题是否就是"贡献者分不清基础设施抖动和代码问题，要么反复重跑、要么来问你们"？系统是否必须自己执行重跑，还是只要在 PR 上给出一条带判断依据、可信的结论就够了？
2. **(System specification; Misjudgement, Masked Failure)** 代码问题被重跑后"掩盖真正的失败"具体是怎么发生的——重跑通过了，还是重跑的结果覆盖了原来的结果？反方向的误判（基础设施抖动被当成代码问题）代价是什么？
3. **(Requirement; Infrastructure Flakiness, Code Failure)** U8 把基础设施抖动定义为机器、网络、调度导致的失败。测试自身不稳定（flaky test）算代码问题还是基础设施抖动？这两类是否涵盖了所有 CI 失败？
4. **(Function; Triage Evidence, Self-check)** 判断依据应是什么形式——指向 CI 日志具体行的链接、匹配到的报错关键字、一句文字理由，还是都要？只有链接是否足以让贡献者"核对"（U6），尤其是不知道报错关键字的贡献者？
5. **(System specification; Machine Time, CI Job)** "一个小时以上"（U9）是单次 CI 任务的运行时长，还是包含排队的总时长？"每天几百个"（U1）按任务计还是按 PR 计？所有 PR 上的失败任务都需要判断，还是只有一部分？

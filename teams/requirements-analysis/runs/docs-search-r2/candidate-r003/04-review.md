from: reviewer | to: framer, interviewer | round: 1 | pass: 1 | verdict: ask_user

# Review — docs-search-r2, round 1, pass 1

Inputs: `01-interview-notes.md` (U1–U15, U3 replaced by U8), `02-term-review.md`, `03-brief-draft.md`. Glossary delta file `docs/requirements/docs-search-r2.glossary-delta.md` exists and matches the Ontologist's delta.

## Summary

The four questions (who the user is · what problem is solved · how the user solves it · the best experience once solved) each have anchored statements, U3 is never cited, U1 is quoted verbatim and labelled Solution with its Requirement anchored, and every domain term is marked pending or tied to the proposed delta. What keeps this from `done` is missing evidence, not misuse: three Function rules cannot be written as settled until the user says what 版本筛选 offers and whether its default scope is a must (Q3), which reference point 旧版本 has (Q2), and whether 下线页面 may appear at all (Q1). The draft also misuses the evidence in six small ways the framer can fix without the user (F1–F6); fold them into the same rewrite that absorbs the answers.

## Checks

| check | result |
|---|---|
| 0. Opening utterance | pass — U1 quoted verbatim, labelled Solution, Requirement behind it anchored [U2, U4, U5]; "最好是三个节点" kept as a preference |
| 0d. Costs stay costs | fail — F1 (U10's "最好" clause restated as a flat rule) |
| 0b. Three points of view | minor — F4, F5, F7 |
| 0c. Anchors to utterances only | pass — every anchor is a U<n>; no interviewer question or note is cited |
| 1. Anchors | fail — F2, F3 |
| 2. Corrections | pass — U3 never cited; U8 is the only correction and no statement contradicts it |
| 3. Terms | minor — F8; no `conflict` term used |
| 4. Coverage | pass — who [U2, U4] · problem [U2, U8] · method [U4] · best experience [U4, U5, U9, U10, U13, U15] |
| 5. User-not-agent | fail — F2, F4; minor — F9 |

## Findings

**F1 — Check 0d (and internal contradiction)**
- Statement: Function, "没有做版本筛选时，站内搜索只搜当前版本 [U10, U12]".
- Anchors: U10, U12.
- Problem: U10 says "最好能按版本筛选，默认只搜当前版本" — the default-scope clause sits inside the "最好". The Experience section of the same brief reads it that way ("Requester 说"最好"能按版本筛选，默认只搜当前版本 [U10]"), and Open question Q3 asks whether it is a must. The Function bullet nevertheless states it as an unconditional rule. A preference is rewritten as a settled Function. Mark the bullet *(pending confirmation, Q3)* or carry the "最好" qualifier until the user answers Q3.

**F2 — Check 1 / Check 5 (anchor says less than the statement)**
- Statement: Requirement, "他们是读文档站、要解决产品问题的外部开发者 [U2]"; preamble, "Requester——文档站的负责人 [U1, U2]".
- Anchors: U2; U1, U2.
- Problem: U2 says the 文档站 is for 社区开发者 and that they cannot find content; it does not say 外部, 产品问题, or 负责人. "遇到问题" is U4. "外部" and "负责人" are the team's inferences (they are fine as Ontologist proposals, not as anchored user statements). Re-anchor as [U2, U4], drop 外部 and 负责人 or mark them as glossary proposals pending confirmation.

**F3 — Check 1 (missing anchor)**
- Statement: Requirement, "希望第一屏就能看到和当前版本对应的目标页面 [U4]"; Experience, "第一屏就看到当前版本的目标页面 [U4]"; opening-utterance Requirement, "第一屏就能看到当前版本的目标页面 [U4]".
- Anchors: U4 only.
- Problem: U4 says 第一页. The equivalence 第一页 = 第一屏 comes from U14 ("第一页就是结果的第一屏"). Add U14 to all three statements, or write 第一页 where only U4 is cited.

**F4 — Check 5 / Check 0b (team's reading presented as a user statement)**
- Statement: System specification, "以上两个时间约束是两个不同的量，不合并：…（十秒，包含开发者看第一屏）[U5, U6, U13, U14]".
- Anchors: U5, U6, U13, U14.
- Problem: "不合并" is an instruction from the framer to the reader, not something the user said; "包含开发者看第一屏" is an inference — U14 ends the window at "在第一页看到目标页面" and says nothing about reading. Keep the two constraints as separate anchored bullets (they already are) and drop this bullet, or rephrase it as U14's own words.

**F5 — Check 5 / Check 4 (interpretation asserted; the user is asked to repeat U13)**
- Statement: System specification, "Requester 说的是"搜索接口"，但约束的对象是开发者看到的搜索结果出来，不是后端接口本身的耗时 [U6, U13]"; Unverified, ""搜索接口不能比现在的页面慢"是否指结果出现在屏幕上"; Open question Q7 (second half).
- Anchors: U6, U13.
- Problem: U13 already says "搜索结果出来不能比它慢", so the reading is supported — but then it should be stated as U13's statement, not as the framer's correction of U6, and the Unverified item and the second half of Q7 ask the user to confirm what U13 already answered. State it from U13 and delete the redundant Unverified item and question. Likewise the first half of Q7 ("请确认两条时间约束都成立") asks the user to confirm U5 and U13, which state both constraints explicitly; drop it.

**F6 — Check 0b (System Specification outside its section)**
- Statement: Experience, "搜索结果出来不能比打开一个普通文档页面慢 [U6, U13]".
- Anchors: U6, U13.
- Problem: This is a performance constraint (a System Specification), already present in the System specification section. Repeating it under Experience blurs the separation the template asks for. Keep it in System specification only; the Experience section should hold what the user called the best experience (U5, U9, U10, U15).

**F7 — Check 0b (definition inside Function)**
- Statement: Function, ""排在前面"指结果的前五条 [U12]".
- Anchors: U12.
- Problem: A term definition, not an input → output → purpose statement. Move it to the glossary delta entry for 排在前面 (it is already there) and keep the two ranking rules [U7, U12] in Function.

**F8 — Check 3 (term used without a status)**
- Statement: Experience and System specification, "普通文档页面" / "普通的文档页面".
- Anchors: U13.
- Problem: Used without *(pending confirmation)*; the Ontologist ties it to Q4 (what other page types exist and whether the two-second reference holds for them). Mark it pending, Q4, at first occurrence.

**F9 — Check 5 (non-blocking)**
- Statement: System specification, Unverified, "站内搜索的可用性、安全性（访问控制、查询记录的保存）…".
- Problem: These are the team's candidate topics, correctly parked under Unverified. Keep them out of Open questions unless the user raises them, so the next interview stays on the user's own words.

## Questions for the user

Blocking — the Function section states these rules and cannot settle them from U1–U15:

- Q3 (unblocks: Function, 版本筛选) — U10 says "最好能按版本筛选，默认只搜当前版本", U12 says "没有做版本筛选时只搜当前版本". Is "没有做版本筛选时只搜当前版本" a must, or part of the "最好"? And what does 版本筛选 let the developer choose — "全部版本" as one option, or any one specific 版本?
- Q2 (unblocks: Function, 旧版本 / 最新发布版本) — Is 旧版本 "any 版本 other than the developer's 当前版本" (U12 wording) or "any 版本 older than the 最新发布版本" (U2 wording)? When the developer has selected an older 版本, where do pages of newer versions rank?
- Q1 (unblocks: Function, 下线页面) — U7 only forbids 下线页面 in the 前五条. May they appear in the 搜索结果 at all after the 前五条, or must they be excluded entirely? And what does 下线 mean in practice — page removed, hidden from navigation, or only marked outdated?

Non-blocking — the four questions are answered without them; keep them on the interviewer's agenda, do not hold the brief for them:

- Q8 (unblocks: System specification, 第一屏) — Within the ten seconds, must the 目标页面 be visible without scrolling, or is scrolling inside the first screen allowed?
- Q4 (unblocks: System specification, 普通文档页面) — What other page types does the 文档站 have, should they appear in 搜索结果, and does the two-second reference apply to them?
- Q5 (unblocks: Function, 查询) — Do developers also search English identifiers, error messages or code symbols, and must those find the page?
- Q6 (unblocks: Criterion of task success, 目标页面) — Does any 当前版本 page that resolves the problem count as the 目标页面, and may several qualify?
- Q9 (unblocks: System specification, 搜索量) — Is 2,000 searches per day expected to grow once 站内搜索 becomes useful, and what load should it be specified for?

Drop from the brief's list: Q7 in its current form (both halves are answered by U5, U13 and U14 — see F5).

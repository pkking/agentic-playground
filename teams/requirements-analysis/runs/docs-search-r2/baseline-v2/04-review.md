from: reviewer | to: framer, interviewer | round: 1 | pass: 2 | verdict: revise_brief

Topic: docs-search-r2. Inputs: `01-interview-notes.md`, `02-term-review.md`, `03-brief-draft.md` (Framer pass 2). Every anchored statement in the four sections and in the Solution section was checked against the utterances; U3 was checked for residue; `GLOSSARY.md` and `docs/requirements/docs-search-r2.glossary-delta.md` were opened to verify the preamble's claims.

## Summary

| Check | Result |
|---|---|
| 1. Anchors | 2 mismatches (F1, F2) — fixable without the user |
| 2. Corrections | pass — no statement cites U3 |
| 3. Terms | 1 issue (F3) — fixable without the user |
| 4. Coverage | pass — all four questions have anchored statements |
| 5. User-not-agent | 1 issue (F4) — fixable without the user |

Pass 1 findings F1, F3, F4, F5, F6 are resolved: "正确版本的页面" is now attributed to U5 correctly; 用户 no longer appears; 当前版本页面 / 未下线 are written compositionally outside quotes; "不是需求" is gone; the Requester bullet says only "文档站归属的一方". F2 is only partly resolved (see F1 below).

The evidence is sufficient; what remains is wording. Verdict: `revise_brief`. No new question for the user is needed.

## Findings

### Check 1 — Anchors

**F1. "Uses the site's own search box, not an external search engine" still carries a contrast that U4 does not make** (residual of pass-1 F2)
- Statement: "开发者用来解决问题的是文档站自己的搜索框，也就是文档站的站内搜索 (Site Search, pending confirmation)，而不是文档站以外的外部搜索引擎 [U4]" — *What method the user uses to solve it*, third bullet.
- Anchors: U4
- Problem: U4 describes the intended journey (open the docs site, type into the search box, see the target page, click through). It never mentions the external search engine. The clause "而不是文档站以外的外部搜索引擎" is the team's contrast; U2 says that today developers do the opposite ("只能跑去搜索引擎搜"). An anchored statement thus asserts something the only cited anchor does not say and another utterance contradicts as a present fact.
- Fix: either drop the "而不是…" clause and keep the bullet anchored to U4, or write it as the intended method with both anchors: "开发者希望用文档站自己的站内搜索找目标页面 [U4]；现在因为搜不到，只能跑去搜索引擎 [U2]" — the U2 fact already sits in *What problem is solved*, so dropping the clause is the cleaner fix.

**F2. "Developers select a version on the docs site" is stated as unconditional behaviour**
- Statement: "开发者会在文档站上选中一个版本 (Version, pending confirmation)；选中的版本就是当前版本…" — *Who the user is*, third bullet.
- Anchors: U11
- Problem: U11 is a definition with a default branch: the Current Version is the selected version, *or* the Latest Released Version when nothing is selected. The bullet's first clause turns "the version the developer selected" into "developers do select a version", which U11 does not say, and the section's own Unverified list (selection timing) and Q2 show the point is open.
- Fix: start from the definition, not the behaviour: "当前版本 (Current Version, pending confirmation) 是开发者在文档站上选中的版本；没有选的时候默认是最新发布版本 [U11]".

All other anchored statements match their utterances verbatim or as faithful substrings: the U2, U4, U5, U7, U8, U9, U10, U12, U13, U14 and U15 quotations, the U6 volume and peak figures, and the U1 quotation in the Solution section. The preamble's list of `ambiguous` term groups matches the eight `ambiguous` rows in the term table, and "本轮没有 conflict 术语" is correct.

### Check 2 — Corrections

Pass. `U3` appears only in the header and in the preamble sentence that records its replacement. The current-state statement is anchored to U8 alone and says what U8 says (body and title both matched, by whole words, with wrong Chinese segmentation; a part of a sentence is not found). No statement relies on "只匹配标题".

### Check 3 — Terms

**F3. 搜索框 is used as a settled term without the pending marker the preamble promises**
- Statement: "开发者用来解决问题的是文档站自己的搜索框" — *What method*, third bullet; also "U8 把原因归于搜索框" — *What problem is solved*, Unverified.
- Anchors: —
- Problem: 搜索框 belongs to the `ambiguous` group 站内搜索 / 搜索功能 / 搜索框 / 搜索接口, whose status is `ambiguous`, not `defined`. The preamble says every business term that is not in `GLOSSARY.md` is marked *(pending confirmation)* at first use in each section; 搜索框 is the one term in the four sections that is not. Inside U4's quotation it is fine (the user's words).
- Fix: first use outside quotes in each section: "搜索框 (the input box, pending confirmation; part of the Site Search group)". Alternatively reword to "在文档站里输入搜索输入 (Search Input, pending confirmation)".

Everything else passes: 用户 does not occur; the avoid-forms (解决页面, 想要的内容, 正确版本的页面, 社区开发者, 现在的页面) occur only inside the user's quotations or in Unverified / Open questions that name them as the user's words; every other domain term carries *(pending confirmation)* at first use per section; no `conflict` term exists. `docs/requirements/docs-search-r2.glossary-delta.md` exists, is marked proposed / unmerged, and carries the same 26 entries as the Ontologist's delta.

### Check 4 — Coverage

Pass. *Who the user is* (U1, U2, U4, U5, U11), *What problem is solved* (U2, U4, U5, U8), *What method the user uses to solve it* (U4, U10, U12, U15) and *How to make the experience best* (U5, U6, U7, U9, U10, U12, U13, U14, U15) each have at least one anchored statement. No section is `Not yet answered`.

### Check 5 — User-not-agent

**F4. The glossary's XY Problem reading of U1 is stated as fact in a heading**
- Statement: "## 需求提出人提到的 Solution（记录，不属于四个问题的答案）" and the Unverified bullet "按 `GLOSSARY.md` 的 **Solution**，这是满足需求的一种具体技术手段，由 Requirement Carrier 决定".
- Anchors: U1
- Problem: milder than pass-1 F5 and already attributed to the glossary, but the user's word is "需要". Whether U1 is a free Solution or a fixed constraint is exactly Q9; the heading and the bullet settle it the team's way before the user has. The four sections are correctly kept free of U1, so the only issue is the wording of this section.
- Fix: keep the section, head it "需求提出人在 U1 提到的技术方案（角色待确认，见 Q9）", and phrase the bullet as "若按 `GLOSSARY.md` 的 **Solution** 理解，……；是否同时是约束（必须自建、三个节点），需求提出人没有说".

Everything else in the four sections is the user's. The Unverified lists are kept apart from anchored statements; the Ontologist's readings (U6 "搜索接口" vs U13 "搜索结果出来"; 前五条 vs 第一屏; 正确版本 vs 当前版本) are attributed to the Ontologist's question numbers rather than presented as the user's words.

Side note (not a check): in *What problem is solved*, Unverified, the Q12 bullet and the "搜不到造成的实际代价" bullet are merged on one line ("…（Ontologist Q12）。- 搜不到造成的…"), so the second item does not render as a list item.

## Questions for the user

None is added by this review, and none blocks the fixes above; the framer should apply F1–F4 first. The brief's Q1–Q13 are real gaps and are confirmed, in the order the interviewer should ask them, each tied to the section and term it unblocks.

1. **Q13 — 搜索输入 / 中文分词 / 整词匹配** (*What problem is solved*). 输入一句话时怎样算「搜到」；现在的整词匹配差在哪一步。This decides what the Function must say and whether the problem statement is complete.
2. **Q1 — 下线 / 旧版本页面 / 排在前面** (*What problem is solved*, *How to make the experience best*). 已下线页面是完全不出现还是只不进前五条；下线是整版还是单页。U7 and U12 are in tension until this is answered.
3. **Q12 — 目标页面 / 当前版本** (*What problem is solved*, *How to make the experience best*). U5 的「正确版本」是否就是 U11 的当前版本.
4. **Q2 — 版本筛选 / 当前版本** (*Who the user is*, *What method*). 版本筛选选的是什么，与站上的版本选择是否同一操作.
5. **Q3 — 页面打开时间 / 站内搜索** (*How to make the experience best*). 两秒是接口返回还是屏幕上看到结果.
6. **Q11 — 任务成功标准 / 期望项** (*How to make the experience best*). 命中段落和版本筛选在第一版是否可以没有.
7. **Q9 — Solution / Requirement Carrier** (*Who the user is*, Solution section). Elasticsearch、三个节点是定下的还是建议；由谁决定和实施.
8. **Q4, Q5, Q6, Q7, Q8, Q10** — remain as written in the brief; none of them changes an anchored statement.

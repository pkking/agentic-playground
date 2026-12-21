from: reviewer | to: framer, interviewer | round: 1 | pass: 1 | verdict: ask_user

Topic: docs-search
Inputs: `01-interview-notes.md` (U1–U15; U8 replaces U3), `02-term-review.md` (pass 1), `03-brief-draft.md` (round 1).

## Verdict

`ask_user`. The draft is faithful to the notes: every anchor checks out, no statement relies on U3, every business term is either `defined` in `GLOSSARY.md` or marked pending, all four questions have anchored statements, and the draft does not pass team opinion off as the user's. What blocks `done` is missing evidence, not misuse of it: the notes contain one genuine contradiction (U10 vs U12) and several load-bearing facts the user never stated (withdrawn-version behaviour, what the two-second limit measures, whether targets hold at peak). The draft correctly leaves these open instead of guessing, so they must go back to the user. The framer fixes below are small and can be folded into the next pass.

## Findings

| # | check | statement (in brief) | anchors | problem |
|---|---|---|---|---|
| 1 | Anchors | All quoted utterances in the four sections (「是给社区开发者用的」, 「一句话里的一部分搜不到」, 「搜索结果不能把已经下线的旧版本页面排在前面」, 「打开大概两秒；搜索结果出来不能比它慢」, 「命中段落更重要，版本筛选可以放到后面」, etc.) | U1, U2, U4–U15 | No mismatch. Every quote exists and says what the statement claims. |
| 2 | Anchors | "十秒内、不翻页、在第一屏上看到**当前版本的目标页面**" [U5] | U5 (+ U4, U11) | U5 says 「正确版本的页面」, not 当前版本. Reading 正确版本 as 当前版本 is defensible (U4 ties the wanted page to 当前版本; U11 defines it), but the substitution is silent. Cite U4 alongside U5, or add a line in Unverified saying 正确版本 is read as 当前版本 pending the Target Page term. Fixable by framer. |
| 3 | Anchors | "开发者会向**文档站的负责方**反馈站内搜索的问题" [U2] | U2 | U2 says only 「他们反馈说」; the recipient is not stated. 「负责方」 is the team's inference (from 「我们文档站」 in U1). Either drop the recipient or move it to Unverified. Fixable by framer. |
| 4 | Anchors | "开发者通过在文档站上选版本来**限定自己看的文档**" [U11] | U11 | U11 defines what 当前版本 is; it does not say the selection limits which docs are shown. Restate as "开发者可以在文档站上选版本；选中的版本就是当前版本". Fixable by framer. |
| 5 | Anchors | "问题是在文档页面里解决的，**不是在搜索结果里解决的**" [U4] | U4 | U4 says 「点进去就能解决」. The positive half is anchored; the negated half is the team's contrast. Keep the positive half only. Fixable by framer. |
| 6 | Corrections | Preamble: "U8 … 取代了 U3，本稿一律引用 U8，不引用 U3" | U3, U8 | Pass. U3 appears only in the meta sentence; the whole-word-match and title statements cite U8, which does say both things. |
| 7 | Terms | Preamble: "本稿只使用 GLOSSARY.md 里已 defined 的术语 … 两个 ambiguous 术语（站内搜索、版本筛选）和一个测量点待定的术语（搜索响应时间）" | — | GLOSSARY.md does define Solution, Function, Requester, Requirement, System Specification, XY Problem — pass. But `02-term-review.md` lists **three** `ambiguous` terms (Site Search, Version Filter, Search Response Time); the preamble undercounts and relabels one. Align with the term review. Fixable by framer. |
| 8 | Terms | Unverified: "这些例子是**验收测试**的锚点"; "能否给出…查询，用作**验收例子**" | — | 验收测试 / 验收例子 are team words, not in the term review; the glossary delta lists 验收标准 under _Avoid_ for Task Success Criterion. Use 「检验分词是否修好的例子」 or add the term to the delta as pending. Fixable by framer. |
| 9 | Terms | "结果的**排序**"; open question "后端**搜索接口**返回的时间" | U6, U12, U13 | 排序 is a team word (the user says 排在前面 / 排在…后面) and is not in the term review; 搜索接口 is the term the delta says to _Avoid_ for the user-facing time. The open question legitimately needs the API wording to contrast with U13, so keep it there but quote it as the user's 「搜索接口」. Consider a pending 排序 / Ranking term in the delta. Fixable by framer. |
| 10 | Terms | All domain terms: Community Developer, Docs Site, Site Search, External Search Engine, Whole-word Match, Chinese Word Segmentation, Title, Body, Old Version, Withdrawn Version, Top Five, Task Success Criterion, Ten-second…, First Screen, Target Page, Ordinary Doc Page Load Time, Search Response Time, Daily Search Volume, Optional Improvement, Hit Excerpt, Version Filter, Query, Version, Current Version, Latest Released Version, Doc Page | — | Pass. Every one is marked *(pending confirmation)*; Withdrawn Version is also marked unverified; there is no `conflict` term in the run and none is used as settled. |
| 11 | Coverage | Who the user is / What problem is solved / What method / How to make the experience best | U2, U4, U11 / U1, U2, U8 / U4, U11 / U5–U15 | Pass. Each question has at least one anchored statement. |
| 12 | User-not-agent | Preamble paragraph on U1 ("用户对问题方向的判断，具体插件属于 Solution"); speed section lead "上述速度要求是用户在此负载背景下提出的" | U1, U8 / U6 | Pass. Both are interpretations, but each is labelled as the team's reading and the second is immediately qualified in Unverified. The U10/U12, U7/U12, U6/U13 ambiguities are all held in Unverified rather than resolved — correct behaviour. |
| 13 | Evidence gap | Unverified: "版本筛选的默认行为。U10 … U12 … 两句不一致" | U10, U12 | Genuine contradiction in the user's own words. Cannot be settled without the user. → Question 1 |
| 14 | Evidence gap | Unverified: "已下线版本的页面是否可以出现在结果里" | U7, U12 | U7 forbids only "front" placement; U12 permits non-withdrawn old pages. Neither says withdrawn pages are excluded. → Question 2 |
| 15 | Evidence gap | Unverified: "「旧版本」相对于什么" | U12, U11 | Undefined when the selected Current Version is not the newest. → Question 3 |
| 16 | Evidence gap | Unverified: "两秒的限制量的是哪一个时间点" | U6, U13 | 搜索接口 (U6) vs 搜索结果出来 (U13) are different measurement points; the System Specification cannot be written until one is chosen. → Question 4 |
| 17 | Evidence gap | Unverified: "上午高峰的每分钟 / 每秒搜索量"; "十秒、两秒…是否需要在高峰时段也成立" | U6 | Load and latency are in one sentence but not explicitly linked; no peak rate is given. → Question 5 |
| 18 | Evidence gap | Unverified: "具体哪些查询没有命中" | U8 | No concrete failed query exists; the segmentation fix has no acceptance example. → Question 6 (useful, not blocking the brief) |

## Questions for the user

1. **Default version behaviour (U10 vs U12)** — unblocks *How to make the experience best*, *What method the user uses*; terms Version Filter, Target Page, Ranking.
   开发者没有手动改版本筛选时，搜索结果是只返回当前版本的页面（您在 U10 说的「默认只搜当前版本」），还是也返回其他没下线版本的页面、只是排在当前版本页面后面（U12）？这两句我们没法替您取舍。
2. **Withdrawn versions (U7, U12)** — unblocks *How to make the experience best*; terms Withdrawn Version, Top Five.
   已经下线的版本的页面，是完全不出现在搜索结果里，还是只是不排在前五条、可以出现在后面？
3. **"Old version" relative to a selected older version (U11, U12)** — unblocks *How to make the experience best*; terms Old Version, Current Version.
   如果开发者把版本切到一个较旧的版本，比它新的版本的页面算「旧版本」吗？是排在后面，还是不显示？
4. **What the two-second limit measures (U6, U13)** — unblocks *How to make the experience best*; term Search Response Time.
   「不能比现在的页面慢」的两秒，指的是开发者看到搜索结果出现在屏幕上，还是后端「搜索接口」返回？两者我们会按不同的规格来写。
5. **Peak load and targets (U6)** — unblocks *How to make the experience best*; terms Daily Search Volume, Task Success Criterion, Search Response Time.
   十秒和两秒的要求，在工作日上午高峰时也要成立吗？如果知道，上午高峰大概每分钟或每秒多少次搜索？
6. **Failed-query examples (U8)** — unblocks *What problem is solved*; term Chinese Word Segmentation. Not blocking the brief; needed before acceptance can be written.
   能否给出两三个真实的搜索词，是您们试过、没能搜到「一句话里的一部分」的？我们想用它们检验分词改好没有。

Carried over from the draft's open questions, not asked this round because they do not block the four sections: three-node Elasticsearch cluster as Solution or requirement (U1); Hit Excerpt highlighting (U9); ship-one-of-two priority (U15); single docs site and the speaker's relation to the docs site (U1, U2). The interviewer may put the last one to the user as a side question if time allows.

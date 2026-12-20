from: reviewer | to: framer, interviewer | round: 1 | pass: 2 | verdict: ask_user
topic: docs-search
Inputs: `01-interview-notes.md` (U1, U2, U4–U10; Corrections: U8 replaces U3), `02-term-review.md` (round 1, pass 2), `03-brief-draft.md` (round 1, pass 2), `GLOSSARY.md`, `docs/requirements/docs-search.glossary-delta.md` (exists; round 1, Ontologist pass 2, proposed, unmerged — as the brief says).

## Summary

Checks 2 (corrections), 3 (terms) and 4 (coverage) pass. Checks 1 (anchors) and 5 (user-not-agent) pass except for four small slips listed below (B1–B4), none of which changes what the brief says the user wants; the framer can fix them in the next pass without new evidence.

Every pass-1 finding is resolved in the pass-2 brief: A1 (Function input/output re-anchored to U4, "排好序" dropped), A2 ("只走一次" removed), A3 (both readings of "一句话里的一部分" kept, under Unverified, Q7 asked), A4 (U5 quoted as "正确版本的页面"; 当前版本 = 正确版本 kept as a reading), A5 ("uses the product" withdrawn), A6 ("the criterion of task success" now cited to the **Requirements Analysis Document** entry; no "Task Success Criterion" entry claimed), N1 (end-to-end reading of 十秒 marked as the team's), N2 (版本筛选 / 命中段落 as separate Functions marked as the team's structuring), reviewer Q2b added.

All 45 distinct quoted spans in the brief were matched against the utterances; 41 are verbatim. Of the other four, three are not user quotes (the glossary phrase "the criterion of task success", the section title "体验最好", and the elided "十秒内…就能找到"); the fourth is B3 below.

What remains cannot be fixed from the existing utterances. The brief's own anchored statements are now faithful, but the success criterion (U5), the problem statement (U8) and the ordering rule (U7) each depend on a term the user has not yet defined: 正确版本 / 当前版本 (Q1), "一句话里的一部分" (Q7), "排在前面" (Q2b), "现在的页面" (Q3), 十秒 (Q4), "第一页" (Q9). Under the role rule, evidence is missing, so the verdict is `ask_user`.

## Findings

### Check 1 — Anchors

| # | Section | Statement | Anchors cited | Problem |
|---|---|---|---|---|
| B1 | What problem is solved | "'在站内找不到想要的内容'（U2）的一个已知表现是'一句话里的一部分搜不到'（U8）" | U2, U8 | Both quotes are verbatim, but no utterance says that U8's defect is a manifestation of U2's complaint. U2 is the developers' feedback about site search; U8 is the Requester's description of the search box. The link is the team's. Write it as the team's reading ("本稿把 U8 理解为 U2 的一个表现") or move it to Unverified. |
| B2 | What problem is solved | "Requirement 在 U2、U4、U5、U7、U8 里" | U1, U2, U4, U5, U7, U8 | Reads as exhaustive, but the brief itself anchors requirement-side statements to U6 (搜索接口 "不能比现在的页面慢"), U9 and U10 (the two "最好" capabilities). Say "主要在" or add U6, U9, U10. |
| B3 | Open questions (Q4) | "还是'不比现在的页面慢'就够了" | U6 | U6 says "不能比现在的页面慢". Quote as spoken. |
| B4 | Term note (header) and What problem is solved | "Elasticsearch 集群（三个节点）加中文分词插件" | U1 | U1 says "最好是三个节点" — a preference, not a settled count. Since this is a Solution it does not affect the Requirement, but quote "最好是三个节点" so the brief does not harden a preference into a decision. |

### Check 2 — Corrections

Pass. U3 appears in the brief only in the note that records its replacement; every statement about the current search box is anchored to U8. No statement relies on U3.

### Check 3 — Terms

Pass. The only terms used as defined are **Requester, Requirement, Function, System Specification, Solution, XY Problem, Requirements Analysis Document**, all present in `GLOSSARY.md` and used in their glossary sense. Every business term in the brief (文档站, 开发者, 开发者的问题, 搜索词, 搜索框, 站内搜索, 搜索结果, 标题/正文, 整词匹配, 中文分词, 版本, 当前版本, 正确版本, 旧版本页面, 下线页面, 目标页面, 第一页, 命中段落, 版本筛选, 成功标志, 十秒, 搜索量, 搜索接口, 外部搜索引擎, Elasticsearch 集群, 中文分词插件) is in the Ontologist's pass-2 term table and is marked *(pending confirmation)* at first use. No term has status `conflict`. The two `unverified` terms (Current Version, Correct Version) appear in anchored statements only inside verbatim quotes of U4, U5, U10; the 当前版本 = 正确版本 equation appears only under Unverified and in Q1. "Task Success Criterion" is no longer presented as a glossary entry. The glossary delta the brief points to exists and is the pass-2 delta.

### Check 4 — Coverage

Pass. Each of the four questions has at least one anchored statement:
- Who the user is — U2, U4, U1, U5.
- What problem is solved — U2, U8, U7, U1.
- What method the user uses to solve it — U4, U2.
- How to make the experience best — U5, U7, U9, U10, U6.

### Check 5 — User-not-agent

Pass apart from B1 (a link between two utterances stated as fact). Everything else that is the team's reading is labelled as such: the four-step decomposition of U4, the black-box Function description, 版本筛选 and 命中段落 as separate Functions, the end-to-end reading of 十秒, "系统规格的负载依据", and all *Unverified* items. The brief does not describe any Function in terms of the Elasticsearch cluster or the segmentation plugin (U1 is recorded only as the Requester's proposed Solution, with XY Problem named).

## Questions for the user

All of the Ontologist's Q1–Q9 are still open; none has an utterance that answers it. Ordered by what they block in the brief.

1. **Q1 — 当前版本 means which version, and is it the same as 正确版本?** (U4, U5, U10) Is 当前版本 the latest released version, or the version the developer actually uses / has selected on the docs site? If a developer on an older, still-supported version searches, should the default results be for that version? Is U5's "正确版本的页面" the same as the 当前版本 page? — unblocks *What method the user uses to solve it* and *How to make the experience best*; terms Current Version, Correct Version, Target Page, Version Filter default, Success Criterion. Without it the success criterion cannot be written otherwise than as a quote.
2. **Q7 — "一句话里的一部分搜不到" — which part?** (U8) Does the developer type a whole sentence of which only part occurs in the page, so nothing is found? Or does the page contain the phrase only inside a longer sentence, so it is not matched? Or both? One example of a query that fails today would settle it. — unblocks *What problem is solved*; terms Chinese Word Segmentation, Whole-word Matching.
3. **Q2 / Q2b — Are 旧版本页面 and 下线页面 the same thing, and what does "排在前面" mean?** (U2, U7) Are older versions still published; may their pages appear below current-version pages or only via the version filter? Is "排在前面" the first page of results or the first few results? Can site search do anything about the external search engine leading developers to old pages? — unblocks *What problem is solved* and *How to make the experience best*; terms Old-version Page, Retired Page, Search Results, External Search Engine.
4. **Q3 — What is the latency baseline "现在的页面"?** (U6) The load time of an ordinary docs page today, or the response time of today's search? Roughly how many seconds? — unblocks *How to make the experience best*; term Search API.
5. **Q4 — Is 十秒 the only time limit, and from which moment does it count?** (U5, U6) Should the search response itself have a limit (e.g. 1–2 s at peak), or is "不能比现在的页面慢" enough? Does the ten seconds start when typing begins or when the query is submitted, and does it include reading the results? — unblocks *How to make the experience best*; terms Ten-second Budget, Success Criterion.
6. **Q9 — Is 第一页 a pagination page or the first screen?** (U4, U5) Does "翻页" mean clicking to page 2 of results, or scrolling below the first screen? — unblocks *How to make the experience best*; term First Page.
7. **Q5 — Priority of 版本筛选 and 命中段落.** (U9, U10) Both are phrased "最好". Must they be in the first launch of site search, or are they later improvements? Which comes first? — unblocks *How to make the experience best*; terms Hit Excerpt, Version Filter, Function list.
8. **Q4b — Peak rate.** (U6) Roughly how many searches per second at the weekday-morning peak, or may it be estimated from 2,000/day concentrated in the morning? — unblocks *How to make the experience best*; terms Search Volume, load System Specification.
9. **Q6 — Requester's own experience, cost of the problem, typical queries.** (U2, U4, U8) Have you hit the U2/U8 difficulty yourself; where does the U8 description come from; what does it cost a developer not to find the page; what do developers typically type into the search box? — unblocks *Who the user is*, *What problem is solved*, *What method the user uses to solve it*; terms Developer, Query, Developer's Problem.
10. **Q8 — Say 整词匹配 and 分词 in your own words.** (U8) What does the search box do today when you type a Chinese sentence, and what should it do instead? — unblocks *What problem is solved*; gives Whole-word Matching and Chinese Word Segmentation a user-utterance anchor.

Note for the framer: apply B1–B4 in the same pass that incorporates the user's answers; nothing else in the brief needs changing before then.

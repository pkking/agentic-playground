from: reviewer | to: framer, interviewer | round: 1 | pass: 1 | verdict: ask_user
topic: docs-search-r2
Inputs: `01-interview-notes.md` (U1–U15, U8 replaces U3), `02-term-review.md`, `03-brief-draft.md`

## Findings

Checks that pass:
- 0 Opening utterance: U1 is quoted verbatim, labelled **Solution**, and the Requirement behind it is stated and anchored [U2, U8, U4, U5]. Pass.
- 0c Anchors to utterances only: the notes contain no interviewer questions or interpreter notes; no statement cites the Corrections block or context as evidence. Pass.
- 2 Corrections: no statement is anchored to U3 (the only occurrence of "U3" is the preamble note saying it is not used). No answer opens with "不是". Pass.
- 3 Terms: every domain term in the brief carries *(pending confirmation)* or is a verbatim quote; the three `ambiguous` pairs use the Ontologist's canonical term and are marked pending; no `conflict` term exists or is used. Pass.
- 4 Coverage: all four questions have anchored statements — who the user is (Requirement bullet 1 [U2, U4]), what problem is solved (Requirement bullets 2–3 [U2, U8]), how the user solves it (Requirement bullet 4 [U4]), best experience once solved (Experience [U4, U5, U9, U10, U15]). Pass.
- 1 Anchors: every direct quote in the brief (outside the opening-utterance block) is a verbatim substring of the cited utterance; checked mechanically. Pass, with the two gaps listed below.

Checks that fail (fixable by the framer without the user):

1. **0b Three points of view kept apart** — System Specification, bullet 4: "结果里的页面顺序：已经下线的旧版本页面不排在前五条；没有下线的旧版本页面在当前版本页面之后 [U7, U12]". Anchors U7, U12. Problem: result ordering is a functional rule (what the system outputs), not a non-functional statement. The same rule already appears in Requirement (bullet 7) and Function (bullet 5). Remove it from System Specification; keep only ordering *quality* aspects the user has not stated under `Unverified`.

2. **5 User-not-agent** — Function, bullet 5: purpose "使用户不会像今天在搜索引擎上那样'搜到旧版本的页面' [U2]". Anchors U7, U12, U2. Problem: the user never linked the ranking rule (U7, U12) to the external-search-engine complaint (U2). U2 describes today's fallback behaviour; U7/U12 state a constraint on the future Site Search. The causal link is the team's. Either drop the purpose clause or anchor only what the user said ("不能把已经下线的旧版本页面排在前面" [U7]).

3. **5 User-not-agent** — Requirement, bullet 3: "找不到的一个原因，用户对现状的描述：…". Anchor U8. Problem: the user described the current search box behaviour (U8) but did not say it is *a cause* of the complaint in U2. "一个原因" is the framer's inference. Rephrase as a separate current-state statement ("用户对现在搜索框的描述") without the causal framing, or move the causal link to `Unverified`.

4. **1 Anchors** — Requirement › Opening utterance, Requirement behind the Solution: "开发者希望输入一句话或几个词后，在结果的第一屏看到和当前版本对应的解决页面". Anchors [U4, U5]. Problem: "结果的第一屏" rests on U14 ("第一页就是结果的第一屏"), which is not cited. Add U14 to the anchor list.

5. **1 Anchors (minor)** — Function, bullet 1: "…目标页面…出现在结果首屏 [U4, U5, U14]". Problem: "目标页面" (pending) is the Ontologist's canonical term for U4's "解决页面"; the user's U5 wording is "正确版本的页面", whose equivalence to "当前版本对应的解决页面" is itself listed as unverified in the brief. The anchor set is correct, but the sentence presents the equivalence as settled. Add "(pending confirmation; 正确版本 = 当前版本 unverified)" or wait for the user's answer to Question 8 below.

No mismatch found between any other anchored statement and its utterances.

Checks that fail because evidence is missing (see Questions): the meaning of 下线 (Requirement `Unverified` 1–2, Function `Unverified` 2, terms Offline / Old Version); whether the default search returns only Current Version pages or Current Version pages first (Function bullets 3 and 5 state both as function outputs; Requirement `Unverified` 3; terms Version Filter / Old Version); whether the ~2 s limit applies to the Search API or to results on screen (System Specification `Unverified` 1; term Search API); whether "正确版本的页面" means the Current Version (Criterion bullet 1; term Target Page).

Note for the framer on the Open-questions list: the last question about U1 (Elasticsearch cluster fixed or open) names the Solution outside the opening-utterance quote. This is acceptable as a scope question to the Requirement Carrier, not as a statement; keep it out of the Requirement/Function sections.

## Questions for the user

1. (Function bullets 3 and 5; Requirement bullet 7; terms Version Filter, Old Version, Current Version) U10 says "默认只搜当前版本"; U12 says "旧版本的页面只要没有下线就可以出现，但要在当前版本的页面后面". When the developer does not touch the Version Filter, are the Search Results only Current Version pages, or Current Version pages first and then Old Version pages?
2. (Requirement bullets 7 and `Unverified` 1–2; Function bullet 5; term Offline) What does 下线 mean in practice — page removed from the Docs Site, hidden from navigation but still reachable by address, or online but marked deprecated — and is it a state of a whole Version or of a single page? And may an Offline page appear anywhere in the Search Results, or not at all (U7 says only "不能排在前面")?
3. (System Specification bullet 2 and `Unverified` 1; term Search API) Is "大概两秒、不能比它慢" a limit on the Search API's response time (U6) or on the results appearing on the developer's screen (U13)? Are these one limit or two?
4. (Criterion bullet 1 and `Unverified` 1; term Target Page) Is "正确版本的页面" (U5) the same as "和当前版本对应的解决页面" (U4), i.e. a page of the Current Version? And must that page be within the first five results (U12) or anywhere on the First Screen (U5, U14)?
5. (Experience bullet 5; Function bullet 4; terms Hit Excerpt, Version Filter) U15 says the Hit Excerpt is more important than the Version Filter. Is the Hit Excerpt required when the search first goes live, or may it also come later?
6. (Requirement bullet 1; term Developer) Are 社区开发者 (U2) and 开发者 (U4, U11) the same readers, or do internal developers also use the Docs Site?

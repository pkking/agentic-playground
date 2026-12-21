from: reviewer | to: framer, interviewer | round: 1 | pass: 2 | verdict: done
topic: docs-search
Inputs: `01-interview-notes.md` (U1–U15; U8 replaces U3), `02-term-review.md`, `03-brief-draft.md`, `docs/requirements/docs-search.glossary-delta.md`

Verdict: **done**. All six checks pass on the current draft; all four questions (who the user is, what problem is solved, how the user solves it, what the best experience is) have anchored statements. The items under "Nits" are wording / marking consistency only — nothing in them changes what the brief claims — and can be applied when the brief is copied to `docs/requirements/docs-search.md` or left as they are. The questions below need the user, not a re-draft; they do not block `done` and should be passed to the user as the open points of the brief.

## Findings

### Checks that pass

- **0 — Opening utterance**: U1 is quoted verbatim and its three clauses ("部署一套 Elasticsearch 集群", "最好是三个节点", "加中文分词插件") are each labelled **Solution**; no user-stated behaviour is labelled Solution. The Requirement behind it is stated and anchored [U2] (cannot find content on the site, falls back to an external search engine, lands on old-version pages), [U4] (the core scenario) and [U8] (partial phrases in Body and Title are not found today). Pass.
- **0d — Costs stay costs**: U9 (命中段落) and U10 (版本筛选) are written as wishes ("最好") in Experience and as "用户希望 … 不是必须" in Function [U9, U10, U15]; U15 is kept as a preference between the two. None is turned into a prohibition, target or zero-tolerance criterion. The bounds that read as "不能 / 以内" (U5, U6, U7, U13) are the user's own words. Pass.
- **0b — Three points of view kept apart**: Requirement holds the user, the workaround, the current gap and the scenario [U2, U4, U8, U11]; Function is written as input → output → purpose (or "用户没有单独说这一条的目的" where U7 / U12 give none); System Specification holds only load, latency and task time [U5, U6, U13, U14]. No Solution word (Elasticsearch, 节点, 分词插件, 整词匹配) appears inside any of the three sections; U8's matching description appears only in the Framer's labelling note, not as a statement. Team-raised items sit under `Unverified` / `Not yet answered` without anchors. Pass (nits N5, N6).
- **0c — Anchors to utterances only**: every anchor is `U<n>`; no interviewer question, interpreter note or context is cited (there are none to cite). Pass (one misleading anchor, N1).
- **1 — Anchors**: each anchored statement was checked against its utterance(s). No statement claims something its anchors do not say. Pass. Notes on the two statements that were closest:
  - Function bullet 1 "第一页上有和当前版本对应的目标页面 [U4, U5, U14]": 当前版本 is carried by U4 ("和当前版本对应的解决页面"), the Target Page and the ten seconds by U5, 第一页 = 第一屏 by U14. The composite is supported; the brief keeps U5's own wording "正确版本的页面" in Experience and Criterion and lists 正确版本 vs 当前版本 as `Not yet answered`, so Q3 is not settled by the anchor. Pass (see N2 for a tightening).
  - Function bullet 5 "任何一次搜索 [U7] → 不把已经下线的旧版本页面排在前五条 [U7, U12]": U7 is unqualified ("搜索结果不能把已经下线的旧版本页面排在前面") and U12 defines 排在前面 as 前五条; whether 已下线 pages may appear at all is kept as `Not yet answered`. Supported.
- **2 — Corrections**: no statement cites U3; today's matching behaviour is cited from U8 only, and the only mention of U3 is the Framer's note that U8 replaces it. No utterance opens with "不是"; U8's correction ("U3 说不完整") is consistent with what it replaces. Pass.
- **3 — Terms**: the Ontologist reports no `conflict` and no `defined` domain term; every domain term in the brief is either glossed from the user's own words (当前版本 [U11], 排在前面 / 前五条 [U12], 第一页 = 第一屏 [U14]) or marked *(pending confirmation)*, and the preamble declares all domain names as proposed. `docs/requirements/docs-search.glossary-delta.md` exists, is marked *proposed (pending confirmation)* as a whole, and matches `02-term-review.md`. No `conflict` term is used as settled. Pass (marking inconsistency N3).
- **4 — Coverage**: who the user is [U2]; what problem is solved [U2, U8]; how the user solves it today and wants to [U4]; the best experience once solved [U5, U9, U10, U14, U15]. All four have anchored statements. Pass.
- **5 — User-not-agent**: every statement in Requirement, Function, System Specification and Criterion traces to an utterance; the team's own additions (peak searches per minute, typical vs worst-case two seconds, security / privacy, behaviour when search is down, results per screen, status of U1, Requirement Carrier) are all under `Unverified` / `Not yet answered` and carry no anchors. Pass (nits N1, N4).

### Nits (non-blocking; fix while copying to `docs/requirements/docs-search.md`, or leave)

- **N1 — Check 5 / 0c** — Requirement bullet 1: "'开发者'和'社区开发者'指同一种人，规范名取 **开发者** [U2]". Anchors: U2. Problem: U2 says only 社区开发者; the equivalence rests on U2 + U4/U5/U9/U11 using 开发者, and the choice of canonical name is the Ontologist's, not something U2 says. Fix: anchor [U2, U4] for the equivalence and move "规范名取 开发者" to the preamble / glossary delta (it is already there).
- **N2 — Check 1 (tightening)** — Function bullet 1: "和当前版本对应的目标页面 [U4, U5, U14]". Anchors: U4, U5, U14. Problem: citing U5 next to 当前版本 can be read as equating U5's 正确版本 with 当前版本, which the brief itself leaves open (Q3). Fix: cite 当前版本 with [U4] and U5 only where the Target Page / ten seconds are meant.
- **N3 — Check 3 (marking)** — The preamble promises *(pending confirmation)* "at first occurrence in each section", but in Function the first occurrences of 搜索结果 (bullet 1), 当前版本 (bullet 1), 目标页面 (bullet 1), 第一页 (bullet 1), 命中段落 (bullet 6) and in Criterion 目标页面 / 第一页 (bullet 1) carry no mark. Fix: add the marks, or change the preamble to "marked once in the Requirement section; the mark applies to the whole document".
- **N4 — Check 5 (wording)** — Function bullet 7 input: "开发者想搜索当前版本以外的版本 [U10, U12]". Anchors: U10, U12. Problem: the user said "最好能按版本筛选" (U10) and that after filtering 未下线 旧版本页面 may appear (U12); "想搜索当前版本以外的版本" is the framer's reading of that input. It is a fair reading and the bullet is marked as a wish; if tightened, write the input as U10's own words ("按版本筛选").
- **N5 — Check 0b (structure)** — Requirement bullet 7 (U15 preference) and Experience bullet 5 say the same thing; the Requirement copy refers to "两项愿望" before either wish has been introduced (they appear under Experience). Likewise U14's definition is repeated verbatim in Experience bullet 2, System Specification bullet 3 and Criterion bullet 2. Fix: keep each once (preference under Experience; U14 under Criterion) and point to it elsewhere.
- **N6 — Check 0b (placement)** — System Specification → Unverified: "搜索结果在第一屏显示多少条、每页一共多少条" is about the shape of the Function's output, not a non-functional property. Fix: move it to Function → `Not yet answered` (it is already in Open questions).

## Questions for the user

None of these blocks `done`; they are the brief's open points and should be asked next, one at a time, in this order. Each is tied to the section and term it unblocks.

1. **正确版本 vs. 当前版本** — In U5, is the "正确版本的页面" always the 当前版本 page (U11), or can it be the page of a version the developer filtered to with 版本筛选? (unblocks: Criterion of task success, 目标页面; Function bullet 1)
2. **下线 pages** — U7 says 已下线 旧版本页面 must not rank in the 前五条. May they appear anywhere in the 搜索结果 at all (without / with 版本筛选), or must they be excluded entirely? (unblocks: Function, 下线 / 旧版本页面)
3. **版本筛选 shape** — Does the filter select exactly one 版本, several at once, or is "all versions" an option? (unblocks: Function, 版本筛选)
4. **当前版本 after selecting an old version** — U11: if the developer selects v1 in the site's version selector, does search then default to v1 only? (unblocks: Requirement, 当前版本)
5. **前五条 with few matches** — If fewer than five 当前版本 pages match, do 旧版本页面 fill the remaining slots of the 前五条, or does the list show fewer than five? (unblocks: Function, 前五条)
6. **Latency bound** — "不能比现在的页面慢" (≈2 s, U13): is this the time until results appear in the developer's browser, required also at the weekday-morning peak? Is 2 s a typical or a worst-case figure? (unblocks: System Specification, 普通文档页面)
7. **Peak load** — Roughly how many searches per minute at the weekday-morning peak? (unblocks: System Specification, 日搜索量 / 高峰)
8. **Results per screen / per page** — How many results fit on the 第一页 (first screen), and how many per result page in total? (unblocks: Function, 搜索结果 / 前五条 / 第一页)
9. **Partial-phrase matching** — As a Function: must any contiguous part of a sentence in 正文 or 标题 be findable? Are there cases where whole-word matching is preferred? (unblocks: Function, 标题 / 正文)
10. **命中段落 size** — How long should one passage be (a sentence, a paragraph, N characters)? May a result show more than one? (unblocks: Function, 命中段落)
11. **Ten-second bound** — Is ten seconds required for every search or for most? If the 目标页面 is on the 第一页 but the developer does not recognise it, does that count as "found"? (unblocks: Criterion of task success, 任务成功标准)
12. **Status of U1** — Is the Elasticsearch cluster (three nodes + 中文分词插件) already decided and out of scope for this analysis, or should the Requirement Carrier still choose the engine? Who is the Requirement Carrier? (unblocks: Requirement — opening utterance)
13. **Audience** — Is every docs-site visitor a 开发者, or are there other readers (internal staff, evaluators) that 搜索功能 must also serve? (unblocks: Requirement, 开发者)
14. **Canonical names** — Confirm the proposed names in `docs/requirements/docs-search.glossary-delta.md` (开发者, 文档站, 搜索功能, 搜索结果, 文档页面, 版本筛选, 命中段落, 目标页面, 第一页, 前五条, …) before they are merged into `GLOSSARY.md`. (unblocks: Glossary delta)

from: reviewer | to: framer, interviewer | round: 1 | pass: 1 | verdict: ask_user
topic: docs-search
Inputs: `01-interview-notes.md` (U1–U15, U8 replaces U3), `02-term-review.md`, `03-brief-draft.md`

## Findings

Verdict in one line: the draft is faithful to the transcript and the three points of view are mostly kept apart, but the user's own utterances contradict each other on the default version behaviour (U10 vs U12) and leave 下线, 正确版本 and the 十秒/两秒 ceiling undetermined. Those cannot be settled without the user, so the brief cannot be `done`. The framer-side fixes below (F1–F6) can be made in the next round together with the answers.

### Checks that pass

- **Check 0 — Opening utterance**: PASS. U1 is quoted verbatim, labelled **Solution**, and the Requirement behind it is stated and anchored [U4, U8] / [U2]. See F5 for one wording issue in that statement.
- **Check 0c — Anchors to utterances only**: PASS. Every anchored statement cites `U<n>`; no statement cites an interviewer question, an interpreter note or context. (The preamble's "Ontologist 核对…" is a note about glossary status, not a requirement statement.)
- **Check 2 — Corrections**: PASS. U3 is not cited anywhere as an anchor (only named in the preamble as replaced). No utterance opens with "不是", so there is no rejected question to check for consistency.
- **Check 3 — Terms**: PASS. No `conflict` term exists. Every domain term in the brief carries *(pending confirmation)* at first use, matching the Ontologist's `missing` / `ambiguous` statuses; the three `ambiguous` terms (开发者, 当前版本 for 正确版本, 版本筛选) are written under their canonical names and their open points are kept under `Unverified` / `Open questions` rather than stated as answers. Solution terms (Elasticsearch 集群, 节点, 中文分词插件) appear only in the preamble note and the opening quote.
- **Check 4 — Coverage**: PASS. Who: "文档站是给社区开发者用的" [U2]. Problem: cannot find content, whole-word match with wrong 中文分词 [U2, U8]. Method: open the docs site, type a sentence or a few words, see the page on the first page, click in [U4]. Best experience: ten seconds without paging [U5, U14], matched snippet [U9], version filter [U10], priority [U15]. All four questions have anchored statements.

### Checks that fail — fixable by the framer (apply in round 2)

- **F1 · Check 0b (three points of view)**
  - Statement: System Specification, last bullet — "两项愿望的先后：命中段落比版本筛选重要，「版本筛选可以放到后面」[U15]" (and its duplicate in the Requirement / Experience section).
  - Anchors: U15.
  - Problem: a priority / scope statement is not a non-functional property (performance, concurrency, security…) of a function. It belongs under `Experience once the problem is solved` (where it already appears) or `Open questions` (scope); remove it from System Specification.
- **F2 · Check 0b (three points of view)**
  - Statement: Requirement → Experience, last bullet — "搜索结果「不能比它慢」——它指打开大概两秒的普通文档页面 [U13]".
  - Anchors: U13.
  - Problem: this is a performance statement; it is already in System Specification ("搜索结果出现的速度 … [U13]"). Keeping a copy under the user-scenario section blurs the two points of view. Keep one copy, in System Specification, and leave only the user's wish-level statement (if any) under Experience.
- **F3 · Check 1 (anchor does not say what the statement claims)**
  - Statement: Requirement, last bullet — "开发者向搜索框提交查询，得到搜索结果 [U4, U6]".
  - Anchors: U4, U6.
  - Problem: neither utterance mentions 搜索结果. U4 ends at "输入一句话或几个词 … 希望第一页就能看到 …"; U6 is about search volume and latency. The claim "得到搜索结果" is supported by U7 / U13 ("搜索结果"). Re-anchor to [U4, U13] (or [U4, U7]), or drop "得到搜索结果" from this bullet.
- **F4 · Check 1 / Check 5 (anchor says less than the statement; a proposed definition used as if settled)**
  - Statement: Function, third bullet — "… so that the developer is not led to pages of a version that is no longer published [U7]".
  - Anchors: U7.
  - Problem: U7 says "已经下线的旧版本页面"; "no longer published" is the Ontologist's *proposed* definition of 下线 (02-term-review, status `missing`, question Q4 open). The user has not said what 下线 means. Use the user's word ("已下线") in the purpose clause until Q3 below is answered.
- **F5 · Check 1 (anchor says less than the statement; causal link is the framer's)**
  - Statement: Opening utterance → Requirement behind it — "正文和标题里一句话的一部分搜不到 [U4, U8]；开发者**因此**找不到想要的内容，只能去搜索引擎搜 … [U2]".
  - Anchors: U4, U8, U2.
  - Problem: (a) U4 says nothing about parts of a sentence not being found; only U8 does — trim to [U8]. (b) The causal "因此" links U8 (matching defect) to U2 (developers leave for an external search engine); the user never connected the two, and the brief's own `Unverified` under Requirement admits "用户两样都说了，但没有分开". State the two facts side by side without "因此", or move the causal link to `Unverified`.
- **F6 · Check 5 (interpretation in a purpose clause)**
  - Statement: Function, fourth bullet — "… so that the developer sees the page for the version they are working with first [U4, U12]".
  - Anchors: U4, U12.
  - Problem: both utterances say 当前版本 (defined in U11 as the version selected on the docs site). "The version they are working with" is the framer's reading. Write "the page for the 当前版本".

Minor, no action required for the verdict:
- Criterion, second bullet — "找到的是当前版本（用户原话「正确版本」）的目标页面 [U5, U11]" — correctly marked *(pending confirmation)*, but it should stay under `Unverified` rather than as a criterion until Q4 below is answered.
- `## Glossary delta` points to `docs-search.glossary-delta.md`, which does not exist in `runs/docs-search/` (only under the baseline / candidate run folders). The README places it at `docs/requirements/<topic>.glossary-delta.md`; write it there (or in the run folder) before the brief is marked `done`.

### Checks that fail — need the user (see Questions)

- **Check 2 / Check 1 — U10 vs U12 contradict each other on the default behaviour.** U10: "最好能按版本筛选，默认只搜当前版本". U12: "旧版本的页面只要没有下线就可以出现，但要在当前版本的页面后面". With no 版本筛选 applied, the results either contain only 当前版本 pages (U10) or also contain 未下线 旧版本页面 after them (U12). The draft correctly refuses to choose (Function `Unverified`, Open question 1), but the Function section already states the U12 behaviour as a function ("old-version pages that are not offline appear only after the current-version pages [U12]") without the pending mark. → Q1.
- **Check 4 — "how to make the experience best" is only partly answered.** Whether 已下线 pages may appear anywhere in the results (U7 limits only the 前五条; U12 says only 未下线 pages "可以出现") and what 下线 means are unsettled (Ontologist Q4, brief Open questions 2–3). → Q2, Q3.
- **Check 4 / Check 3 — Criterion is undetermined.** U5's "正确版本的页面" is read as 当前版本 (U4, U11) but the Ontologist (Q3) and the brief (Open question 6) both leave it open; the success criterion cannot be written until this is confirmed. → Q4.
- **Check 4 — System Specification has two ceilings.** U5/U14 give 十秒 from submit to seeing the 目标页面 on the 第一页; U13 says results must not be slower than opening a normal 文档页面 (about two seconds); U6 says the 搜索接口 must not be slower than the current page. Which number bounds the appearance of the results is not said (Ontologist Q6, brief Open question 4). → Q5.
- **Check 4 — Who the user is.** U2 says 社区开发者, U4/U11 say 开发者; whether these are the same people and whether there are other readers is unanswered (Ontologist Q1, brief Open question 7). → Q6.

## Questions for the user

Each question is tied to the section and term it unblocks. Ask one at a time; record verbatim.

1. **Default without 版本筛选** (unblocks: Function, Experience; 版本筛选 / Version Filter, 当前版本) — U10 says "默认只搜当前版本", U12 says 未下线的旧版本页面 "可以出现，但要在当前版本的页面后面". When the developer does **not** apply a version filter, should the results contain only 当前版本 pages, or 当前版本 pages first with 未下线 旧版本页面 after them?
2. **已下线 pages anywhere in the results** (unblocks: Function, Criterion; 下线 / Offline, 排在前面 / Top Results) — U7 only forbids 已下线 旧版本页面 among the 前五条. May an 已下线 page appear lower in the results, or must it never appear at all?
3. **Meaning of 下线** (unblocks: Function; 下线 / Offline) — What does 下线 mean for a 版本 or a 文档页面: removed from the 文档站, hidden from navigation but reachable by URL, or marked deprecated? Is there a list of 已下线 versions the search can use?
4. **正确版本 vs 当前版本** (unblocks: Criterion; 当前版本 / Current Version, 目标页面) — In U5 "找到正确版本的页面": is 正确版本 always the 当前版本 as defined in U11 (the version selected on the docs site, defaulting to the 最新发布版本), or can the correct answer sometimes be in another 版本?
5. **十秒 vs 两秒** (unblocks: System Specification; 搜索响应时间 / Search Response Time, 搜索接口) — Is two seconds (U13, opening a normal 文档页面) the ceiling for the 搜索结果 to appear, with 十秒 (U5, U14) only the end-to-end budget from submitting to seeing the 目标页面 on the 第一页? Or are both hard requirements? Which one should the System Specification state?
6. **开发者** (unblocks: Requirement; 开发者 / Developer) — Are "社区开发者" (U2) and "开发者" (U4, U11) the same people? Are there other readers of the 文档站 (internal staff, customers) whose search needs differ?
7. **Peak volume** (unblocks: System Specification; 搜索量 / Search Volume) — U6 gives about 2,000 searches per day, peaking on weekday mornings. Roughly how many searches per minute at the peak, and must the 十秒 / 两秒 limits (Q5) also hold at that peak?
8. **Scope of the two wishes** (unblocks: Function, Experience; 命中段落 / Matched Snippet, 版本筛选) — U15 ranks 命中段落 above 版本筛选. Are both part of this requirement, or only 命中段落 for now? Should the 命中段落 mark the matched words, or just show the passage?

Lower priority (the framer listed them; ask only if the user is still available): real queries that fail today (验收例子), whether search covers only 文档页面 or also other site content, whether some pages are restricted to some readers, and how quickly published / 下线 pages must be reflected in results.

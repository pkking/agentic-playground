from: reviewer | to: framer, interviewer | round: 1 | pass: 2 | verdict: revise_brief
topic: docs-search

Inputs: `01-interview-notes.md` (U1–U10, U8 replaces U3), `02-term-review.md` (round 1, pass 2), `03-brief-draft.md` (round 1), `docs/requirements/docs-search.glossary-delta.md` (proposed).
Result of the checks: 0 ✓ · 0b ✓ · 0c ✓ · 1 ✗ (one minor mismatch) · 2 ✓ · 3 ✗ (one minor ambiguity) · 4 ✓ · 5 ✓ (one minor gap).
All four questions (who the user is · what problem is solved · how the user solves it · the best experience once solved) have anchored answers, so the evidence is sufficient and no question to the user is added. The nine findings of pass 1 are all resolved. What remains are three small misuses of evidence that the framer can fix in one pass; once they are fixed the brief should be `done` without another review round.

## Findings

Format: check · statement (quoted from `03-brief-draft.md`) · anchors · problem → fix.

### Check 1 — Anchors

1. **Check 1 (minor)** · Requirement, bullet 2: "文档站同时发布多个版本（Version）的页面：开发者会「搜到旧版本的页面」，搜索结果里有「已经下线的旧版本页面」，并且用户希望「能按版本筛选」[U2, U7, U10]" · anchors U2, U7, U10 · Two clauses say more than the utterances say. (a) U2's "经常搜到旧版本的页面" happens on the external search engine, not on the docs site — Requirement bullet 3 and the opening-utterance section place it correctly, this bullet does not. (b) U7 is a demand ("搜索结果不能把已经下线的旧版本页面排在前面"); it presupposes that such pages can appear in the results but does not state that they do, and the bullet writes it as a fact. → Rewrite as what the anchors support, e.g. "文档站有多个版本的页面（据 U2、U7、U10 推断）：开发者经站外搜索引擎「经常搜到旧版本的页面」[U2]；用户要求「已经下线的旧版本页面」不「排在前面」[U7]；用户希望「能按版本筛选」[U10]". Keep "多个版本" marked as the team's reading, since no utterance says it directly.

### Check 3 — Terms

2. **Check 3 (minor)** · Whole brief: "用户" names two different people — the interviewee ("用户希望「能按版本筛选」", "用户说现在的「搜索框」就是指它", "用户没有说") and the site-search user ("这个需求的用户是开发者") · anchors U2, U4, U8, U10 · `02-term-review.md` lists **Developer** as the site-search user and says to avoid "用户" for it, and the Requester as the person interviewed. In Requirement bullet 2 the same sentence has "开发者会…" and "用户希望…", so a reader cannot tell that the second is the Requester. → Where the site-search user is meant, write 开发者; where the interviewee is meant, write Requester (or keep "用户" only in the fixed template sentence "这个需求的用户是开发者"). No change to any term status is needed.

### Check 5 — User-not-agent (gap in the hand-off, not a misuse)

3. **Check 5 (minor)** · System specification *Unverified*: "安全、可用性、搜索结果与文档内容更新的时效、不同浏览器／设备上的表现——用户没有提到，需要与用户对齐" and Function *Unverified*: "站内搜索要覆盖哪些页面内容——用户只说了标题和正文 [U8]，没有提到其他内容" · anchors none (correctly unanchored) · Both items are correctly kept out of the anchored statements, and the framer's rule 7 asks for the non-functional list. But they are marked "to align" and have no counterpart under *Open questions*, so the interviewer has nothing to ask. Every other *Unverified* item maps to Q1–Q8. → Either add one Open question (Q9: security, availability, freshness of search results against page changes, browsers/devices; which page contents the site search must cover) with "unblocks: System specification, Function", or state in those two items that they wait for the interviewer's next round rather than for a specific question.

### Checks that pass — do not touch

- **Check 0**: U1 is quoted verbatim and labelled **Solution**; the Requirement behind it is stated and anchored [U2] (problem), [U8] (current behaviour) and [U4] (hoped-for result). The technical means of U1 (Elasticsearch, 集群, 节点, 插件) appear only inside the U1 quote and in Q6, a question to the user about the label — nowhere as a statement.
- **Check 0b**: Requirement holds the user's actions and results (the sentence naming the Requester [U1, U5] identifies who speaks and is not a Solution or a Function); Function holds input → output → purpose only, with the system description moved to the preamble and the purpose of the version filter explicitly marked as the framer's inference from U4; System specification holds only [U6] (search-API latency, daily volume, peak) — U7's ranking constraint and U5's ten seconds are no longer there, the latter is correctly under *Unverified* as "not stated as a limit on the search API".
- **Check 0c**: every anchor is an utterance; no statement cites an interviewer question, an interpreter note (there are none) or context. "按 `GLOSSARY.md`" is a label source, not an anchor.
- **Check 2**: U3 is never cited; the current-state description rests on U8 (whole-word match on body and title, wrong segmentation), not on U3 ("title only"). No utterance opens with "不是", so there is no rejected question to check.
- **Check 3**: every business term is introduced with *(pending confirmation)* or is one of the seven `defined` glossary terms; no `conflict` term exists. The five terms the Ontologist marked `unverified` (**Current Version**, **Offline Version**, **Top of the Results**, **Ten Seconds**, **Current Page Response Time**) are introduced once with the marker and elsewhere quoted as the user's words; "正确版本" appears only inside the U5 quotation. The glossary delta file exists, is marked proposed, and keeps the `unverified` markers.
- **Check 4**: who the user is [U2, U4] · what problem is solved [U2, U8] · how the user solves it [U4] · the best experience once solved [U4, U5, U7, U9, U10] — all anchored; nothing reads `Not yet answered`.
- **Check 5**: the team's own additions (the XY Problem label, the reading of "最好" as "not stated as a must", the list of typical non-functional topics) are labelled as labels or sit under *Unverified*; none is presented as the user's words.
- Anchors verified statement by statement: Requirement bullets 1, 3, 4, 5 and the action sequence [U2, U4, U5, U8]; the opening-utterance Requirement [U2, U8, U4]; Experience [U5], [U4], [U7], [U9], [U10]; Function preamble [U8], bullets [U4], [U7], [U9], [U10]+[U4] (purpose marked as inference); System specification [U6] ×2; Criterion [U5], [U4]. Each says what its utterances say.
- Pass-1 findings 1–9 (Requester "不是开发者", "不必离开文档站", unanchored purpose of the version filter, negated problem as a criterion, "每条", U7 in System specification, ten seconds as a system limit, system description as a Function, **Offline Version** used as settled): all resolved in this draft.

## Questions for the user

None new. The evidence is sufficient for the brief; the three findings above are fixes for the framer. The eight questions already in `03-brief-draft.md` (Q1–Q8) are correctly put and stay open for the interviewer; they settle the pending terms and the opening-utterance label (Q6) but do not block the brief's verdict. If finding 3 is resolved by adding Q9, that question is for the interviewer's next round as well.

from: reviewer | to: framer, interviewer | round: 1 | pass: 2 | verdict: revise_brief

topic: docs-search-r4
Inputs: `01-interview-notes.md` (U1–U15, U8 replaces U3), `02-term-review.md` (pass 2), `03-brief-draft.md` (pass 2). Glossary delta `docs/requirements/docs-search-r4.glossary-delta.md` exists and is marked proposed.

Summary: the evidence (U1–U15) is sufficient for all four questions and the pass-2 draft uses it far better than pass 1 (the "含有它" gloss, the "运营团队" gloss, U11 inside Requirement and the misplaced 现状 sentence are all gone; "最好" items stay 期望). Two misuses remain and are fixable by the Framer without the user: the Solution's technical means are still restated outside the opening-utterance quote (check 0b, carried over from pass 1), and the brief settles "解决页面 = 目标页面" in one place while keeping it open in another (checks 1/3). Three smaller wording slips go with them. No new interview round is needed for these edits; the brief's own Q1–Q17 are the next user round.

## Findings

**Check 0 — Opening utterance: pass.**
U1 is quoted verbatim [U1]; each statement is labelled **Solution** ("部署 Elasticsearch 集群，最好是三个节点" and "加中文分词插件"), which follows the Ontologist's classification. "最好是三个节点" is kept as the Requester's preference about that means and is not turned into a constraint. The Requirement behind each Solution statement is stated and anchored: U2 (cannot find the content on the site, falls back to an outside search engine, lands on old-version pages), U4 (types a sentence or a few words, sees the current-version page on the first page, clicks through and solves it), U5 (finds it within ten seconds without paging), and for the plugin U8 + U4 (a part of a sentence is not found today although that is what the developer types). All anchors say what is claimed. No user-stated behaviour is mislabelled Solution: the partial-matching behaviour implied by U8 is correctly kept out of the label and listed as `Unverified` under Function (Q5).

**Check 0d — Costs stay costs: pass, one slip.**
- Pass: U9 / U10 "最好" and the U15 priority are written as 期望 with their relative importance, never as requirements; U5 "十秒内" is quoted as the Requester's success statement and the brief explicitly asks (Q15) whether it is a hard bound; U6 "大概两千次" keeps "大概"; U13 "大概两秒" keeps "大概" in the quoted bullet.
- Slip — Open questions Q12: "搜索结果在大约两秒内出现（U6、U13）". Anchors: U6, U13. Problem: the user's bound is comparative — results appear no slower than an ordinary documentation page that opens in *about* two seconds — not an absolute "within about two seconds". Likewise System specification → Unverified: "'结果出来不能比两秒的页面慢'（U6、U13）" drops "大概". Fix without the user: keep the comparative wording and "大概" in both places; let Q12 ask whether both bounds are intended without restating the first one as a number.

**Check 0b — Three points of view kept apart: one breach, two placement notes.**
- Breach (carried over from pass 1, still open) — the Solution's technical means are named outside the opening-utterance quote: in the preamble ("技术手段（Elasticsearch 集群、三个节点、中文分词插件）只出现在下面「Opening utterance」的引文和标注里" — the sentence itself names them) and in Open questions Q14 ("Elasticsearch 集群（三个节点、中文分词插件）是已经定下的决定…"). Anchors: U1. Problem: framer rule 6 says the means appear only in the quote and the label; the preamble's own claim is therefore untrue as written. Fix without the user: in the preamble write "U1 里提出的技术手段" without listing them; in Q14 write "U1 里提出的部署方案" and keep the two real questions (fixed or one option; who is the Requirement Carrier).
- Placement note 1 — Criterion of task success, bullet 4: "搜索结果的排序要求：'搜索结果不能把已经下线的旧版本页面排在前面' [U7]". Anchors: U7. True and anchored, but U7 is a ranking Function, and the user did not say it is how they know the task succeeded — U5 defines success (ten seconds, no paging, correct-version page). The template's Criterion section is "how the user knows the task succeeded". Fix without the user: drop the bullet, or keep it with an explicit note that the link to U5 is the team's reading (then it belongs under Unverified).
- Placement note 2 — Requirement → last bullet quotes U5 in full, including "十秒内", which is a System Specification statement; it is quoted as the Requester's success statement, and the same quote sits under "Experience once the problem is solved" and in System specification, so the points of view are not mixed in the brief's own voice. No edit required.
- Everything else is in its place: Requirement holds who the user is [U2], what they run into [U2, U8], actions → result [U4], success statement [U5]; Function holds input → output → purpose only [U4, U5, U7, U9–U12, U14, U15]; System specification holds load [U6], the speed bound [U6, U13] and the time-to-target [U5, U14]; no other Solution appears outside the quote.

**Check 0c — Anchors to utterances only: pass.**
No statement cites an interviewer question, an interpreter note or context (the notes hold none). References to the Ontologist, GLOSSARY.md and "Open questions Qn" occur only in the preamble, term-status marks and the Unverified lists, all of which also cite the U they say is silent.

**Check 1 — Anchors: one mismatch, otherwise pass.**
- Mismatch — Requirement, bullet "动作要达到的结果": "'解决页面'是需求提出人对目标页面的说法 [U4]"; and Function → Unverified: "U4 说目标页面'和当前版本对应'". Anchors: U4. Problem: U4 says "解决页面" and "和当前版本对应"; the word "目标页面" is U14's and the Ontologist's proposed canonical term. Q11 and the term table both leave open whether 解决页面 (U4), 正确版本的页面 (U5) and 目标页面 (U14) are the same page, so the brief settles in two places what it asks the user in a third. Fix without the user: write "本稿按 Ontologist 的提议称目标页面 *(pending confirmation, Q11)*" in Requirement and "U4 说'解决页面''和当前版本对应'" in the Unverified line.
- All other anchored statements — Requirement [U2, U4, U5, U8], opening-utterance Requirement [U2, U4, U5, U8], Experience [U5, U7, U9, U10, U15], Function [U4, U5, U7, U9–U12, U14, U15], System specification [U5, U6, U13, U14], Criterion [U5, U7, U14] — cite utterances that exist and say what the statement claims. The two "需求提出人没有说这条规则要让开发者达成什么" notes on U7 / U12 are true (neither utterance states a purpose).

**Check 2 — Corrections: pass.**
No statement relies on U3; U3 appears only in the header and the preamble sentence that says so. The current-state description is taken from U8 ("按整词匹配正文…标题也是一样的问题"). No answer opens with "不是". The "U8 取代 U3" line is backstage bookkeeping and can be dropped when the brief is promoted.

**Check 3 — Terms: pass, two small marks.**
- Every business term is an Ontologist-proposed term marked *(pending confirmation)* at first use (文档站, 开发者, 外部搜索引擎, 旧版本页面, 搜索框, 搜索词, 第一页, 当前版本, 目标页面, 搜索结果, 排在前面, 最新发布版本, 版本筛选, 命中段落, 文档页面, 高峰, 成功, 下线); the four terms with `unverified` meaning (版本, 最新发布版本, 下线, 目标页面) are flagged as such in the preamble and at use. No `conflict` term exists or is used as settled. The Avoid variants (旧版本的页面, 解决页面, 正确版本的页面, 第一屏, 现在的页面, 搜索接口) appear only inside verbatim quotes.
- Mark 1 — Function → Unverified: "一句话的一部分或几个词也能在标题和正文里被搜到" and Q5 "(unblocks: … 标题 / 正文)": 标题 / 正文 are used as terms without a status mark (the Ontologist lists them as `missing`, proposed). Add *(pending confirmation)* at first use.
- Mark 2 — Function → Unverified: "文档站是否已有供开发者选择版本的选择器". The Ontologist's Avoid list for 版本筛选 contains "版本选择器"; here "选择器" means the docs site's version selection of U11, which is a different thing from the search 版本筛选 of U10. Write "供开发者选择版本的入口（U11 的'选中的版本'）" so the two are not confused.

**Check 4 — Coverage: pass.**
Who the user is [U2]; what problem is solved [U2, U8]; how the user solves it [U4, U10–U12]; best experience once solved [U5, U7, U9, U10, U14, U15]. Criterion of task success [U5, U14]; how the Requester will verify it after launch is explicitly `Not yet answered` and listed as Q15.

**Check 5 — User-not-agent: pass after the Check 1 / 0b edits.**
The only team readings presented with a user anchor are the 解决页面 = 目标页面 equation (Check 1) and the ranking rule under Criterion (Check 0b). The readings of "搜索引擎" as 外部搜索引擎 and "搜索接口" as the user-side time are marked as the brief's reading with their questions (Q2, Q3). The Unverified lists are the team's own and are labelled as such; no value is invented.

**Summary of required edits (all fixable without the user):**
1. Preamble and Q14 — do not name Elasticsearch 集群 / 三个节点 / 中文分词插件 outside the opening-utterance quote; say "U1 里提出的技术手段 / 部署方案".
2. Requirement (动作要达到的结果) and Function → Unverified — present 目标页面 as the proposed canonical term for U4's "解决页面", pending Q11; quote U4 as "解决页面…和当前版本对应".
3. Criterion of task success — remove the U7 ranking-rule bullet or mark the link to U5 as the team's reading.
4. Q12 and System specification → Unverified — keep the comparative bound ("不比打开一个文档页面慢") and "大概两秒"; do not restate it as "两秒内出现".
5. (Terms) Mark 标题 / 正文 *(pending confirmation)* at first use; reword "选择器" in Function → Unverified to avoid collision with 版本筛选.

## Questions for the user

None new this round; the edits above need no further evidence. The brief's Open questions Q1–Q17 stand and are correctly tied to the sections and terms they unblock. Suggested order for the interviewer, by what unblocks the most: Q5 (what "搜到" means for a sentence) → Function bullet 1 and Requirement; Q11 (解决页面 / 正确版本的页面 / 目标页面) → Requirement, Function, Criterion; Q8 and Q10 (下线 per version or per page; filling the first five) → Function ranking rules; Q12 and Q3 (the two time bounds; what 搜索接口 measures) → System specification, Criterion; Q15 (how success is verified) → Criterion; Q14 (is the U1 means fixed; who is the Requirement Carrier) → ownership of the Solution; then Q1, Q2, Q4, Q6, Q7, Q9, Q13, Q16, Q17.

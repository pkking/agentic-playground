from: reviewer | to: framer, interviewer | round: 1 | pass: 2 | verdict: ask_user

Topic: docs-search. Inputs: `01-interview-notes.md` (U1–U15; U8 replaces U3), `02-term-review.md` (pass 2), `03-brief-draft.md`. Every anchored statement was checked against the utterances; `docs/requirements/docs-search.glossary-delta.md` exists and matches the Ontologist's pass-2 review. `GLOSSARY.md` (Requester, User, Solution, Requirement Carrier) is used in its defined sense.

## Summary

| Check | Result |
|---|---|
| 1. Anchors | 5 mismatches (1.1–1.5) — all fixable by the framer without the user |
| 2. Corrections | pass — no statement cites U3 or the replaced claim |
| 3. Terms | pass on substance; 1 naming drift (3.1) |
| 4. Coverage | pass — all four questions have anchored statements |
| 5. User-not-agent | 2 notes (5.1, 5.2) — team wording and team-raised questions |

The brief is supported by the notes and the four questions are answered. The verdict is `ask_user` because two open questions cannot be settled from the evidence and they change statements in three sections: what control 版本筛选 is (Q3) and whether Elasticsearch is a fixed decision or an open choice (Q5). Three of the brief's other questions (Q1, Q2, Q4) ask the user to repeat what U12/U13/U14 already say; they should go to the user only as confirmations, in the narrowed form below. The framer fixes are small and should be applied in the same rewrite that absorbs the answers (round 2); there is nothing to gain from a framer-only pass first.

## Findings

### Check 1 — Anchors

All cited utterances exist. Verbatim quotes ("文档站是给社区开发者用的", "遇到问题时打开文档站", "他们反馈说在站内找不到想要的内容", "我们文档站", "对我来说成功就是", "搜索接口不能比现在的页面慢", "结果的第一屏", "排在前面", "最好能按版本筛选") match the notes. Mismatches:

**1.1 "站外" is added to U2 in four places**
- Statement: "只能跑去站外的搜索引擎搜" (What problem is solved, first bullet); "只能在站外碰运气" (second bullet); "社区开发者在站外搜到的'旧版本的页面'" (Unverified, third item); "现在的替代做法是离开文档站，去站外的搜索引擎搜" (What method, last bullet).
- Anchors: U2
- Problem: U2 says "只能跑去搜索引擎搜" — no "站外", no "离开文档站". That the search engine is outside the documentation site is the team's reading (a likely one, but not said). "碰运气" is the team's colour.
- Fix: quote U2 as it is ("跑去搜索引擎搜"), or keep "站外" and mark it as the team's reading. Drop "碰运气".

**1.2 The latency constraint is treated as unresolved although U13 restates it in user-visible terms**
- Statement: "需求提出人在 U6 的说法是'搜索接口不能比现在的页面慢'；Ontologist 按 U13、U14 把它读作对站内搜索结果出现的约束……这一点待用户确认" (How to make the experience best); Open question Q1.
- Anchors: U6, U13, U14
- Problem: U13 is the user's own clarification: "现在的页面指普通的文档页面，打开大概两秒；搜索结果出来不能比它慢". The user moved from "搜索接口" (U6) to "搜索结果出来" (U13). Reading U6 through U13 is not the Ontologist's interpretation; it is what the user said. Q1 as written asks the user to choose between two things they already reconciled.
- Fix: make the statement settled — "搜索结果出来不能比打开一个普通的文档页面（约两秒）慢 [U13]；U6 的'搜索接口'按 U13 读作结果出来 [U6, U13]" — and reduce Q1 to a one-line confirmation.

**1.3 The status of 下线 pages is treated as open although U12 covers both modes**
- Statement: Unverified "社区开发者在站外搜到的'旧版本的页面'是否就是已经下线的版本的页面" (What problem is solved); Unverified "已经下线的旧版本页面是否要完全不出现，还是可以出现、只是不进前五条" (How to make the experience best); Open question Q2.
- Anchors: U7, U12
- Problem: U12 says that without 版本筛选 only the 当前版本 is searched, and that with 版本筛选 only "没有下线的旧版本页面" may appear. A 已下线 page is an 旧版本 page, so it appears in neither mode. U7's "不能排在前面" is a weaker statement consistent with that, not an alternative. Only the first half of the Unverified item is a real gap (whether the "旧版本的页面" developers find on search engines are 下线 pages — and that is about pages outside the documentation site, which 站内搜索 does not control).
- Fix: state "已下线的旧版本页面在两种模式下都不出现 [U12]；U7 补充它们不得进入前五条 [U7]". Keep only the search-engine question as Unverified, and reduce Q2 to a confirmation.

**1.4 Q4 asks whether both time limits hold, but the user stated both**
- Statement: Open question Q4 "两个时间上限……是否都成立？"; Unverified "是否都是必须满足的要求，还是只有其中一个是硬约束".
- Anchors: U5, U13, U14
- Problem: U5 defines success as finding the 目标页面 within ten seconds ("对我来说成功就是"); U13 says results must not be slower than a page ("不能比它慢"); U14 fixes what the ten seconds cover. Both limits are stated as constraints, with different scopes; nothing in the notes makes one conditional on the other.
- Fix: keep the two statements as settled (they already are in the body); keep from Q4 only the confirmation of the two proposed names.

**1.5 结果出现时间 is anchored to U14, which defines the other duration**
- Statement: "这个'结果出来'的时间……是从提交搜索到结果在第一页出现 [U14]" (How to make the experience best).
- Anchors: U14
- Problem: U14 defines the ten seconds ("从提交搜索到在第一页看到目标页面"), not the time for results to appear. The utterance that defines "结果出来" is U13.
- Fix: anchor the definition to [U13]; cite U14 only for "从提交搜索算起" if a start point is wanted.

### Check 2 — Corrections

Pass. `U3` appears only in the preamble ("U8 取代 U3. 本稿没有任何陈述以 U3 为锚点"), and that sentence is accurate: the string "匹配不到正文" does not appear, and the current-search description (whole-word match on 标题 and 正文 with incorrect 中文分词) rests on U8. No later utterance contradicts any cited one; U12's "排在前面指结果的前五条" is used to read U7, as it should be.

### Check 3 — Terms

Pass on substance. There is no `conflict` term. Every domain term is marked *(pending confirmation)* at first use in each section (文档站, 社区开发者, 版本, 当前版本, 最新发布版本, 旧版本, 站内搜索, 目标页面, 搜索框, 整词匹配, 正文, 中文分词, 标题, 第一页, 文档页面, 下线, 前五条, 版本筛选, 命中段落, 中文分词插件, Elasticsearch 集群), the two unverified names are marked "名称待确认", and the avoid-forms ("搜索功能", "搜索接口", "解决页面", "正确版本的页面", "第一屏", "排在前面") appear only inside quotations or when reporting what the user said.

**3.1 Naming drift between the three files**
- Statement: "Ontologist 拟称结果出现时间" (How to make the experience best); Q1 and Q4 headings.
- Anchors: —
- Problem: `02-term-review.md` proposes **结果出来时间**; `docs-search.glossary-delta.md` and the brief use **结果出现时间**. The brief attributes to the Ontologist a name the Ontologist did not propose. Not blocking, but the user will be asked to confirm a name, so the three files must agree on which one.
- Fix: pick one (结果出来时间 is closer to the user's words "搜索结果出来") in all three files.

### Check 4 — Coverage

Pass. Who the user is [U1, U2, U4, U5, U11]; What problem is solved [U2, U4, U8]; What method the user uses to solve it [U2, U4, U8, U10, U12]; How to make the experience best [U5, U6, U7, U9, U10, U12, U13, U14, U15]. All fourteen live utterances are used; U1 is correctly kept out of the four answers and placed in its own section as a Solution.

### Check 5 — User-not-agent

Pass on the four answer sections: every bullet is anchored, and the team's readings are placed under Unverified or Open questions. Two notes:

- **5.1** Team wording inside anchored statements: "站外" and "碰运气" (see 1.1). Minor; fix with 1.1.
- **5.2** Team-raised questions presented as gaps in the user's words: Q1 (1.2), Q2 (1.3), Q4 (1.4). They are the team's uncertainty, not the user's. Reword them as confirmations of a reading, or drop them. The Unverified items "每天约两千次搜索里有多少以失败告终", "第一页显示多少条结果、命中段落显示多长", "是否还有别的体验要求" are team-raised and correctly kept out of Open questions; leave them there.

## Questions for the user

Blocking (no statement in the notes settles them):

- **Q3 — 版本筛选 / 当前版本** (unblocks: What method the user uses to solve it, third and fourth bullets; How to make the experience best, bullets on 版本筛选; terms 版本筛选, 当前版本). U10, U11, U12: Is "按版本筛选" the same control as the version selector that defines 当前版本 on the documentation site, or a separate filter on the results page? If it is separate, after filtering to an 旧版本, is 当前版本 still the site-selected version, so that those pages rank behind it?
- **Q5 — Elasticsearch 集群 / 中文分词插件** (unblocks: 需求提出人提到的 Solution; term Elasticsearch 集群). U1: You said the site needs an Elasticsearch cluster with a Chinese-analysis plugin. Is that a decision already made, so it should be written as the chosen Solution, or is the requirement "Chinese-segmented search over 标题 and 正文 with version awareness" and the engine open to the Requirement Carrier?

Confirmations (the notes already say it; ask only to let the user correct the reading, and do not ask them to restate):

- **Q1 — 站内搜索 / 结果出来时间** (unblocks: How to make the experience best, latency bullets; term 结果出来时间). U6, U13, U14: We read the two-second limit as applying to the search results appearing for the developer (U13), not to the backend interface alone (U6). Is that right?
- **Q2 — 下线 / 前五条** (unblocks: How to make the experience best, bullet on 已下线 pages; term 下线). U7, U12: We read that pages of a 已下线 version never appear in 站内搜索 results — neither without 版本筛选 (only 当前版本 is searched) nor with it (only versions that are not 下线 may appear). Is that right?
- **Q4 — 结果出来时间 / 找到目标页面时间** (unblocks: How to make the experience best; both unverified names). U5, U13, U14: Both limits stand as you stated them — results within about two seconds, the 目标页面 visible on the 第一页 within ten seconds. Do you accept these two names for them?

Optional, if the user is still available (not blocking any statement):

- **Q6 — 社区开发者 / 中文分词** (unblocks: Who the user is; What problem is solved). U1, U8: Do 社区开发者 search in Chinese, in English, or in both? This decides whether 中文分词 covers the whole matching problem or only part of it.
- Q7 (when the developer selects a version) should not be asked: U11 already gives the default ("没选的时候默认是最新发布版本"), and the control question is Q3.

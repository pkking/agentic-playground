from: reviewer | to: framer, interviewer | round: 1 | pass: 1 | verdict: ask_user

Inputs: `01-interview-notes.md` (U1–U15, U8 replaces U3), `02-term-review.md`, `03-brief-draft.md`. Every direct quote in the draft was checked verbatim against the cited utterances; every "没有一句话说到" claim was checked against U1–U15.

## Summary

The draft is faithful to the transcript: all direct quotes exist in the cited utterances (one exception, F1), U3 is never cited, every domain term is marked *(pending confirmation)*, and each of the four questions has anchored statements. The defects below are small and fixable by the framer without the user (F1–F7).

The verdict is `ask_user` because the evidence itself is missing for statements the brief needs in order to settle its terms: the ranking rule across versions (U7 vs U10 vs U12), the meaning of 下线, what the latency bound is measured on, whether the ten-second / two-second figures are hard limits, and whether the Elasticsearch cluster is a fixed constraint. The brief already lists these as open; this review confirms they cannot be resolved from U1–U15 and ties each to the section and term it unblocks.

## Findings

### Check 1 — Anchors

Pass, with two mismatches and two over-readings.

| # | Statement (section) | Anchors | Problem |
|---|---|---|---|
| F1 | Who the user is, bullet 3: "开发者的问题是「遇到问题」里的那个问题，不是输入搜索框的文字（U5 的"输入问题"见下一节的说明）" | [U4] | The bullet quotes "输入问题", which is in U5, not U4. "遇到问题" is in U4. Add U5 to the anchor list. |
| F2 | What method the user uses to solve it: "一次搜索就是开发者提交一次搜索词" | [U4, U6] | Neither utterance defines the unit. U4 describes the developer's process; U6 only says "每天大概有两千次搜索". The definition is the Ontologist's proposal (term review, 站内搜索). Present it as a proposed definition *(pending confirmation)*, not as an anchored statement of what the user said. |
| F3 | What method the user uses to solve it: "搜索针对的版本由开发者在文档站上选择" | [U11] | U11 defines 当前版本 as the selected version; it does not say the search is scoped to it. U10 ("最好能按版本筛选，默认只搜当前版本") is a wish, not current behaviour. Reword as: the developer selects a 当前版本 (U11); the user wants the search to default to it (U10). |
| F4 | How to make the experience best: "两项"最好"之间的优先级：'命中段落更重要，版本筛选可以放到后面'" | [U15] | Quote is correct. But U15 says "最好的两项里" without naming them; the draft assumes they are U9 and U10. Reasonable, but mark the identification of the two items as the draft's reading, pending confirmation. |

All other quoted strings (U1, U2, U4, U5, U6, U7, U8, U9, U10, U11, U12, U13, U14) were found verbatim in the cited utterances.

### Check 2 — Corrections

Pass. No bracket anchor cites U3. The current-matching description uses U8 ("按整词匹配正文…标题也是一样的问题"), not U3's "只能匹配标题".

### Check 3 — Terms

Pass, with small gaps.

| # | Finding |
|---|---|
| F5 | Bare 版本 (Version) is used without a pending mark ("开发者在文档站上选版本", Who the user is, bullet 4). Mark it *(pending confirmation)* at first occurrence like 当前版本 / 最新发布版本. |
| F6 | First occurrence of 搜索框 (Who the user is, bullet 3, "输入搜索框的文字") is unmarked; it is marked only in What problem is solved. Mark at first occurrence. |
| F7 | Open questions, last item: the note to the Interviewer says 搜索框、标题、正文 "仍列有 U3 锚点". True, but all three are also anchored to U8 (搜索框 U4, U8; 标题 U8; 正文 U8, U9), so the term review is not relying on the replaced utterance. Downgrade this from a request to re-check to a cosmetic cleanup, or drop it. |

No `conflict` term exists. No `ambiguous` term (问题, 页面, 目标页面, 第一屏, 搜索接口) is used as settled: each is either quoted from the user or replaced by the Ontologist's canonical term with a pending mark. `unverified` terms (旧版本, 下线, 搜索结果出来) are only quoted, never asserted.

### Check 4 — Coverage

Pass. All four questions have anchored statements:

- Who the user is — U1, U2, U4, U5, U11
- What problem is solved — U2, U4, U5, U8
- What method the user uses to solve it — U2, U4, U6, U11 (Solution: U1)
- How to make the experience best — U5, U6, U7, U9, U10, U12, U13, U14, U15

### Check 5 — User-not-agent

Pass. Team readings are attributed: "Ontologist 读作同一个东西", "Ontologist 以第一屏为规范名", "Ontologist 以…". The Solution section's framing ("由 Requirement Carrier 决定…不进入 Function 与 System Specification", "需求在 U2–U5") is the team's analysis by the glossary's definition of Solution, and is labelled as such; it is not put in the user's mouth. F2 and F3 above are the only places where a team reading is presented with a user anchor; fix them.

## Questions for the user

Blocking — needed before the brief's terms can be settled:

1. **Version ordering and default scope** (unblocks: What problem is solved; How to make the experience best; terms 旧版本, 当前版本, 版本筛选, 排在前面, 搜索结果; utterances U7, U10, U12).
   - Is 旧版本 "every version other than the developer's selected 当前版本", or fixed as "every version other than the 最新发布版本"?
   - With the version filter left at its default ("只搜当前版本", U10), do old-version pages appear at all? If yes, U12's "要在当前版本的页面后面" applies; if no, when do they appear?
   - Must every 当前版本 page rank above every old-version page regardless of relevance? When the 当前版本 has no matching page, may old-version pages occupy the front five?
2. **下线** (unblocks: What problem is solved; How to make the experience best; term 下线; utterances U7, U12).
   - Is 下线 a status of a whole version or of individual pages?
   - Are 下线 pages excluded from results entirely, or only barred from the front five?
   - Are 下线 pages still reachable by direct URL?
3. **Latency bound** (unblocks: How to make the experience best; terms 搜索结果出来, 搜索接口, 十秒; utterances U5, U6, U13, U14).
   - Is "不能比普通的文档页面慢" (≈2 s) a limit on the search API response, on the results becoming visible, or both?
   - Are 十秒 and 两秒 hard limits or expectations? What happens if exceeded?
   - Roughly how many searches per minute at 高峰 (U6 gives only the daily total)?
4. **First screen vs front five** (unblocks: How to make the experience best; terms 第一屏, 排在前面; utterances U5, U12, U14).
   - On the devices developers commonly use, do five results fit on one screen?
   - Is scrolling within the 第一屏 allowed? U14 equates 第一页 with 第一屏; U12 defines 排在前面 as the first five — confirm both hold together.
5. **Segmentation failure example** (unblocks: What problem is solved; terms 整词匹配, 中文分词, 搜索词, 正文; utterance U8).
   - Is "一句话里的一部分" a part of the typed 搜索词 or a part of a sentence in the page 正文? Give one real query that fails today and the page it should have found.
6. **Is the Elasticsearch cluster decided?** (unblocks: Solution; term Elasticsearch 集群; utterance U1).
   - Is the three-node cluster with the Chinese segmentation plugin a fixed constraint for the Requirement Carrier, or one option the analysis should question?
7. **"搜索功能上线" and the two "最好" items** (unblocks: How to make the experience best; terms 命中段落, 版本筛选, 站内搜索; utterances U9, U10, U15).
   - Does "搜索功能上线后" mean the launch of a new site search? Is it a replacement of the current search box or an additional feature?
   - Are 命中段落 and 版本筛选 required at launch or acceptable later? Are these the only two experience wishes, or the first two that came to mind?
   - Confirm that "最好的两项" (U15) refers to these two.

Non-blocking — fills the brief's "Unverified" lists for Who the user is and What problem is solved; the four questions are already answered without them:

8. **Speaker and feedback** (unblocks: Who the user is; What problem is solved; terms 社区开发者, 文档站, 旧版本; utterances U1, U2, U5).
   - Are you ("我们文档站") the operator of the docs site? Are you yourself a 社区开发者?
   - Through what channel and from roughly how many developers did the "找不到想要的内容" feedback come?
   - What does a developer lose when they land on an old-version page (U2 describes the behaviour, not the consequence)?
9. **"输入问题"** (unblocks: terms 搜索词, 开发者的问题; utterance U5). Confirm that the typed text is the 搜索词 and the developer's 问题 is the trouble they are trying to fix, and that these are different things.

## For the framer (next round)

- Apply F1–F7. None requires new evidence.
- Keep 旧版本, 下线 and 搜索结果出来 as `pending`/`unverified` until Q1–Q3 are answered; do not promote the Ontologist's proposed definitions to settled.
- After the user answers, re-run the term review so that the glossary delta entries marked **unverified** can be merged or dropped.

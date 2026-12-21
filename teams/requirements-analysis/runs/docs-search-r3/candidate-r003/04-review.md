from: reviewer | to: framer, interviewer | round: 1 | pass: 2 | verdict: revise_brief

Topic: docs-search-r3. Inputs: `01-interview-notes.md` (U1–U15, U8 replaces U3), `02-term-review.md`, `03-brief-draft.md`.

Summary: the evidence (U1–U15) is sufficient for all four questions and the brief mostly uses it correctly. Three uses of the evidence fail checks 1/5/0b and are fixable by the Framer without the user; a few anchor and term-marking slips go with them. No new user round is needed for these.

## Findings

### Check 0 — Opening utterance
- Pass. U1 is quoted verbatim, labelled Solution, "最好是三个节点" is kept as a preference, and the Requirement behind it is stated and anchored [U2, U8, U4, U5].
- **Check 0 / 1 / 5 — "The Function implied by '加中文分词插件'": "一句话里的一部分也能在正文和标题里被搜到 [U8]".** Anchors: U8. Problem: U8 is a current-state description ("现在的搜索框是按整词匹配正文…一句话里的一部分搜不到"), not a statement of wanted behaviour. The statement is the team's inference anchored as if the user said it. Same statement reappears as a Function bullet (see Check 1). Fix: keep it only under *Unverified* / Q11; do not anchor it to U8 as a Function.

### Check 0d — Costs stay costs
- Pass. "最好" items (U9, U10, U15) are recorded as expectations/priority, not hardened; "十秒内" is quoted and its hardness is asked (Q13) rather than assumed; "经常搜到旧版本的页面" is not turned into a prohibition beyond what U7 itself states.

### Check 0b — Three points of view kept apart
- **Function bullet 2**: "…都能搜到匹配的文档页面 [U8], 而不是只按整词匹配 [U8]". Anchors: U8. Problem: (a) the Function itself is inferred (see above); (b) "而不是只按整词匹配" describes the current implementation, which is not a black-box input → output → purpose and carries a current-state technical detail into the Function section. Fix: remove the bullet from Function (keep the current-state quote in Requirement only) or reduce to an Unverified line referencing Q11.
- **Criterion of task success**: "搜索结果的排序要求：'搜索结果不能把已经下线的旧版本页面排在前面' [U7]". Anchors: U7. Problem: U7 is a ranking rule the user stated (already in Function); the user did not present it as how they know the task succeeded. The Criterion section should hold only U5/U14 and the `Not yet answered` line. Fix: drop the U7 bullet here (it stays in Function).
- Otherwise pass: Requirement holds the user, the problem, the actions and the result; System Specification holds only response-time, load and the time-bound definition; no Elasticsearch / plugin / node count appears outside the opening-utterance quote (Q10 mentions it only as a question about Solution ownership).

### Check 0c — Anchors to utterances only
- Pass. Every bracketed anchor is a `U<n>`; no statement is anchored to an interviewer question or interpreter note. Note (no change required): the System-specification bullet on response time carries the parenthetical "Ontologist 建议按开发者一侧理解，待 Q3 确认". The statement itself stands on U13 ("搜索结果出来不能比它慢"), which already states the user-side measurement; the parenthetical is not an anchor, but the Framer may drop it and state the bullet on [U13, U6] alone.

### Check 1 — Anchors
- **Requirement / opening utterance / experience**: all quotes match U2, U4, U5, U7, U9, U10, U14, U15 verbatim or as faithful excerpts. Pass.
- **Function bullet 2**: input "一句话里的一部分或几个词 [U4]". Anchors: U4. Problem: U4 says "一句话或几个词"; "一句话里的一部分" comes from U8 (current state), not from U4. Fix: as above — the bullet should not be an anchored Function this round.
- **Function bullets 3 and 4**: input "搜索词 [U10, U12]" and "搜索词 [U12]". Anchors: U10, U12. Problem: neither utterance mentions the search terms; the input is the developer's search terms per U4. Fix: anchor the input to [U4]; keep [U10, U12] / [U12] for the version-filter condition and output.
- **Function bullet 3**: purpose "so that the user can 看到的是'和当前版本对应'的页面 [U4]". Anchors: U4. Problem: U4 states the hope for current-version results; that the default-scope rule exists *for that purpose* is the Framer's link. Fix: phrase the purpose as the user's own statement ("希望第一页就能看到和当前版本对应的解决页面" [U4]) or mark the link Unverified.
- System Specification, Criterion: anchors U5, U6, U13, U14 match. Pass.

### Check 2 — Corrections
- Pass. No statement cites U3 (the only occurrence of "U3" is the note that it is replaced). The brief's current-state statement uses U8. No utterance opens with "不是".

### Check 3 — Terms
- **"搜索词"** (Function bullets 3 and 4; used as the input): not marked *(pending confirmation)* at first occurrence in the Function section, although the preamble promises it for every section and the term is only *proposed* in the glossary delta. Fix: mark it.
- Pass otherwise: every other business term is marked pending at first occurrence per section or appears only inside verbatim quotes; 下线 is used only in the user's words and marked *unverified*; no `conflict` term exists or is used as settled; the glossary delta file exists at `docs/requirements/docs-search-r3.glossary-delta.md`.

### Check 4 — Coverage
- Pass. Who the user is: [U2]. What problem is solved: [U2, U8]. What method the user uses: [U4, U5]. How to make the experience best: [U5, U7, U9, U10, U15]. Each has at least one anchored statement; the only `Not yet answered` is the post-launch verification of the success criterion, which is correctly labelled.

### Check 5 — User-not-agent
- **Inferred partial-matching Function** (opening-utterance block and Function bullet 2): team's inference presented as an anchored statement. Fix: Unverified / Q11 only.
- **Criterion section's U7 bullet**: team's framing (see Check 0b).
- The long *Unverified* lists (security, availability, index freshness, device-dependent first screen, other languages) are correctly kept out of the anchored statements and routed to Q13–Q15. Pass, with the reminder that they must not become anchored statements without a user utterance.

## Questions for the user

Not needed for this pass (verdict is `revise_brief`). The following questions from the brief stay open and should go to the Interviewer in the next user round, in this order:

- Q11 (整词匹配 / Function): 一句话的一部分或几个词都能在标题和正文里搜到，是否就是您要的行为，与实现方式无关？ — unblocks the only Function that is currently inferred rather than stated.
- Q3 (搜索接口 / System specification): "搜索接口不能比现在的页面慢"指提交搜索到屏幕上看到结果的时间，还是另外度量的技术接口？ — note U13 already says "搜索结果出来不能比它慢"; ask only to confirm that this is the same measure.
- Q13 (System specification, Criterion): "十秒内看到目标页面"与"结果出来不慢于约两秒的页面"是两个指标，对吗？"十秒内"是硬性上限还是期望值？高峰时每分钟大约多少次搜索？
- Q12 (旧版本页面 / 下线, Function): 没有做版本筛选时，已下线的旧版本页面是完全不出现，还是只要求不排在前五条？
- Q6 (下线, Function): "下线"是整个版本的状态还是单个页面的状态？当前版本的页面会不会下线？
- Q7, Q8 (版本筛选 / 排在前面, Function): 能否同时选多个版本；只选旧版本时当前版本页面是否仍排前；当前版本不足五条时旧版本页面能否补进前五条。
- Q14 (Criterion of task success): 上线后您怎样判断"十秒内找到目标页面"已经做到——看多少次搜索、由谁判断、达到多大比例算达标？
- Q1, Q2, Q4, Q5, Q9, Q10, Q15, Q16 remain as listed in the brief; none blocks the revision above.

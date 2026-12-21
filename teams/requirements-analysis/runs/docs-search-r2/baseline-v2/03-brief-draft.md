from: framer | to: reviewer | round: 1 | pass: 2 | topic: docs-search-r2 | anchors: U1–U15 (U8 replaces U3)

# Requirement Brief — docs-search-r2

Status: draft (round 1, pass 2; awaiting Reviewer)
Run: `teams/requirements-analysis/runs/docs-search-r2/`

> 术语说明：本稿只使用 `GLOSSARY.md` 里已 `defined` 的术语——**Requester**（U1、U5、U6 里的"我们"）、**Solution** / **XY Problem**（U1）、**System Specification**（U5、U6、U13、U14）——以及 Ontologist 本轮（pass 2）拟议、标记为 *(pending confirmation)* 的文档站搜索术语。文档站领域在 `GLOSSARY.md` 中没有任何条目，因此除上述几个词外，本稿所有业务术语都是拟议的，在每一节首次出现时标注 *(pending confirmation)*；需求提出人确认之前不得视为已定。Ontologist 标为 `ambiguous` 的词（开发者 / 社区开发者、文档页面 / 现在的页面、站内搜索 / 搜索框 / 搜索接口、当前版本 / 正确版本的页面、旧版本页面的三种说法、搜索输入的三种说法、目标页面 / 解决页面 / 想要的内容、第一页 / 第一屏）只以 Ontologist 拟定的规范术语出现；被避开的说法只出现在需求提出人原话的引号里。本轮没有 `conflict` 术语。
>
> 关于 U3 / U8：U8 取代 U3。本稿没有任何陈述以 U3 为锚点；现状只按 U8 的说法陈述——现在的站内搜索对标题和正文都匹配，但按整词匹配、中文分词不对。
>
> 关于 U1：需求提出人在 U1 说出的是一个 Solution（Elasticsearch 集群、三个节点、中文分词插件）。按 `GLOSSARY.md` 的 **XY Problem**，四个问题的答案只以 U2、U4–U15 为据；U1 原话记录在文末「需求提出人提到的 Solution」一节，不进入 Requirement、Function 或 System Specification。
>
> 需求提出人的原话一律用直引号照录；「」内是本稿或 Ontologist 的转述，不是原话。

## Who the user is

- 开发者 (Developer, pending confirmation) 是本需求的服务对象。文档站 (Docs Site, pending confirmation) "是给社区开发者用的" [U2]，他们"遇到问题时打开文档站" [U4]
- 开发者的反馈是本需求的来源："他们反馈说在站内找不到想要的内容" [U2]
- 开发者会在文档站上选中一个版本 (Version, pending confirmation)；选中的版本就是当前版本 (Current Version, pending confirmation)，没有选的时候默认是最新发布版本 (Latest Released Version, pending confirmation)："当前版本就是开发者在文档站上选中的版本，没选的时候默认是最新发布版本" [U11]
- 需求提出人 (Requester) 自称"我们文档站"，即文档站归属的一方 [U1]；本需求的成功标准也是由需求提出人陈述的（"对我来说成功就是"）[U5]

Unverified:
- 「开发者」与「社区开发者」是否同一群人——只包括外部社区开发者，还是也包括公司内部同事；文档站是否还有别的使用者。需求提出人没有说（Ontologist Q7）。
- 需求提出人是否就是 Requirement Carrier——由谁决定并实施搜索，需求提出人没有说；U1 只说了"我们文档站"（Ontologist Q9）。
- 开发者的搜索输入是否以中文为主。U8 提到"中文分词做得不对"，但没有一句话直接说开发者的语言或地区。
- 开发者是在进入文档站时就选好版本，还是在搜索时才选；U11 只说"在文档站上选中的版本"，没有说选择的时机（Ontologist Q2）。

## What problem is solved

- 现状：现在的站内搜索 (Site Search, pending confirmation) 对正文 (Body, pending confirmation) 按整词匹配 (Whole-word Match, pending confirmation)，并且"中文分词做得不对"（中文分词, Chinese Word Segmentation, pending confirmation），所以"一句话里的一部分搜不到"；标题 (Title, pending confirmation) "也是一样的问题" [U8]
- 后果：开发者"在站内找不到想要的内容" [U2]
- 后果：开发者"只能跑去搜索引擎搜"（搜索引擎, External Search Engine, pending confirmation）[U2]
- 后果：在外部搜索引擎上"经常搜到旧版本的页面"（旧版本页面, Older-version Page, pending confirmation）[U2]
- 开发者要找的是能解决其问题 (Developer's Problem, pending confirmation) 的那一页：希望"第一页就能看到和当前版本对应的解决页面" [U4]；需求提出人把这一页称作"正确版本的页面" [U5]

Unverified:
- Ontologist 拟以目标页面 (Target Page, pending confirmation) 为规范术语，U2 的"想要的内容"、U4 的"解决页面"、U5 的"正确版本的页面"都指它；这一归并是否成立，待需求提出人确认（Ontologist Q12）。- 搜不到造成的实际代价——开发者多花了多少时间、是否因此放弃或提工单，没有一句话说到。
- "经常搜到旧版本的页面"的"经常"有多少；U2 没有区分这些旧版本页面是否已下线 (Decommissioned, pending confirmation)，U7、U12 才做了区分。
- 版本 (Version, pending confirmation) 是所述产品的发布版本，还是文档本身的构建版本；需求提出人没有说。
- 正文 (Body, pending confirmation) 是否包含代码块、表格、图片说明（Ontologist Q6）。
- 输入一句话时怎样算「搜到」——句中每个词都出现、任意一个词出现，还是输入的连续文字原样出现在页面里；现在的整词匹配差在哪一步（Ontologist Q13）。
- 除搜索之外，开发者是否还因为别的原因（导航、分类）找不到内容；U2 只说"找不到想要的内容"，U8 把原因归于搜索框。

## What method the user uses to solve it

- 开发者的使用过程："遇到问题时打开文档站，在搜索框里输入一句话或几个词"——输入的那句话或几个词即搜索输入 (Search Input, pending confirmation) [U4]
- 开发者希望"第一页就能看到和当前版本对应的解决页面"，然后"点进去就能解决" [U4]
- 开发者用来解决问题的是文档站自己的搜索框，也就是文档站的站内搜索 (Site Search, pending confirmation)，而不是文档站以外的外部搜索引擎 [U4]
- 没有做版本筛选 (Version Filter, pending confirmation) 时，站内搜索只搜当前版本 (Current Version, pending confirmation)："没有做版本筛选时只搜当前版本" [U12]
- 做了版本筛选之后，"没有下线的旧版本页面可以出现，排在当前版本页面的后面"——即没有下线 (Decommissioned, pending confirmation) 的旧版本页面 (Older-version Page, pending confirmation) 排在属于当前版本的文档页面 (Doc Page, pending confirmation) 之后 [U12]
- 版本筛选本身是需求提出人用"最好"引出的期望项 (Nice-to-have, pending confirmation) [U10, U15]，见下一节

Unverified:
- 开发者在搜索之前是否先在文档站上选择版本；U4 描述的使用过程里没有「选择版本」这一步，而 U11 说当前版本是开发者在文档站上"选中的版本"（Ontologist Q2）。
- 版本筛选选的是什么——某一个旧版本、几个版本还是所有版本；它和文档站上「选中的版本」是否是同一个操作（Ontologist Q2）。
- 开发者的搜索输入通常是什么形态——一句话还是几个词；U4 两者都说了（Ontologist Q13）。
- 开发者是否会在一次搜索里改写搜索输入或改换版本筛选再搜一次；U4 描述的是一次搜索。
- 开发者除搜索框之外是否还用文档站的其他方式（目录、导航）找内容；没有一句话提到。

## How to make the experience best

- 成功的标准 (Task Success Criterion, pending confirmation)："输入问题后十秒内不用翻页就能找到正确版本的页面" [U5]
- 十秒 (Time To Target, pending confirmation) 的起止："从提交搜索到在第一页看到目标页面，不含点进去阅读" [U14]
- 第一页 (First Page, pending confirmation) 的含义："第一页就是结果的第一屏" [U14]
- 排序约束：搜索结果 (Search Results, pending confirmation) "不能把已经下线的旧版本页面排在前面"（排在前面, Rank in Front, pending confirmation）[U7]；"排在前面指结果的前五条" [U12]
- 做了版本筛选 (Version Filter, pending confirmation) 之后，没有下线 (Decommissioned, pending confirmation) 的旧版本页面 (Older-version Page, pending confirmation) 可以出现，但排在属于当前版本 (Current Version, pending confirmation) 的文档页面 (Doc Page, pending confirmation) 之后 [U12]
- 期望项 (Nice-to-have, pending confirmation)：搜索结果里"能直接显示命中的那一段正文"（命中段落, Hit Snippet, pending confirmation），"这样开发者不用逐个点开就能判断是不是自己要的" [U9]
- 期望项："最好能按版本筛选，默认只搜当前版本" [U10]
- 两项期望项里，"命中段落更重要，版本筛选可以放到后面" [U15]
- 系统规格 (System Specification)：文档站"每天大概有两千次搜索"（搜索量, Search Volume, pending confirmation），"高峰集中在工作日上午"（搜索高峰, Search Peak, pending confirmation）[U6]
- 系统规格：站内搜索 (Site Search, pending confirmation) 不能比普通的文档页面 (Doc Page, pending confirmation) 慢——"现在的页面指普通的文档页面，打开大概两秒"（页面打开时间, Page Open Time, pending confirmation），"搜索结果出来不能比它慢" [U6, U13]

Unverified:
- 两秒的口径：U6 说的是"搜索接口"，U13 说的是"搜索结果出来"；上限是要求接口返回，还是要求开发者在屏幕上看到结果，在哪里量（Ontologist Q3）。
- 第一屏肯定能放下至少五条（带命中段落的）结果吗；放不下时「目标页面在第一屏可见」和「旧版本页面不进前五条」哪一个算数（Ontologist Q4）。
- 已下线的旧版本页面是完全不出现，还是只是不进前五条；U7 说「不能排在前面」，U12 只提到"没有下线的旧版本页面可以出现"（Ontologist Q1）。
- 「下线」是整个旧版本的状态还是单个页面的状态；已下线的页面是否还能通过链接打开（Ontologist Q1）。
- 命中段落 (Hit Snippet, pending confirmation) 是完整的一个段落还是匹配内容前后的一小段，是否标出匹配到的部分，大概多长（Ontologist Q5）。
- 两项期望项是上线时可以没有的，还是命中段落必须在第一版就有；U5 的成功标准只要求看到正确版本的页面，两项都带「最好」（U9、U10、U15；Ontologist Q11）。
- U5 的"正确版本"是否就是 U11 的当前版本；开发者选了一个旧版本时，他要的就是旧版本的页面吗（Ontologist Q12）。
- 搜索高峰 (Search Peak, pending confirmation) 时每分钟多少次搜索；「每天大概有两千次搜索」是现在搜索框的次数还是新搜索上线后预期的次数（Ontologist Q8）。
- 十秒（U5、U14）和两秒（U13）是分别说的两句规格，需求提出人没有说它们之间如何相互约束。

## 需求提出人提到的 Solution（记录，不属于四个问题的答案）

- 需求提出人（"我们"）说："我们文档站需要部署一套 Elasticsearch 集群，最好是三个节点，加中文分词插件" [U1]

Unverified:
- 按 `GLOSSARY.md` 的 **Solution**，这是满足需求的一种具体技术手段，由 Requirement Carrier 决定，不属于 Requirement、Function 和 System Specification；本稿四个问题的答案不以 U1 为据。
- 搜索引擎选型（Elasticsearch、三个节点、中文分词插件）是已经定下的，还是一种建议；由谁决定和实施——是需求提出人的团队，还是另一个团队。需求提出人没有说（Ontologist Q9）。

## Glossary delta
See `docs/requirements/docs-search-r2.glossary-delta.md` (round 1, pass 2, proposed, unmerged).

## Open questions

沿用 Ontologist 本轮的问题编号，按能解锁的内容多少排序。

- **下线 / 排在前面 (Q1)**：「下线」具体指什么——整个旧版本不再发布，还是个别页面被撤下？已下线的页面还能通过链接打开吗？搜索结果是完全不出现已下线页面，还是只是不进前五条？U7 说「不能排在前面」，U12 只提到「没有下线的旧版本页面可以出现」，两者是否一致？(unblocks: What problem is solved, How to make the experience best, Decommissioned, Older-version Page, Rank in Front)
- **版本筛选 / 当前版本 (Q2)**：搜索里的「版本筛选」选的是什么——某一个旧版本、几个版本，还是所有版本？它和文档站上「选中的版本」是同一个操作吗？如果开发者把站上版本切到某个旧版本，搜索就只返回这个旧版本，对吗？(unblocks: Who the user is, What method the user uses to solve it, Version Filter, Current Version)
- **页面打开时间 / 站内搜索 (Q3)**：U6 说的是「搜索接口」不比现在的页面慢，U13 说的是「搜索结果出来」不比普通文档页面慢。两秒这个上限是要求接口返回，还是要求开发者在屏幕上看到结果？在哪里量？(unblocks: How to make the experience best, Page Open Time, Site Search)
- **第一页 / 排在前面 (Q4)**：「第一屏」肯定能放下至少五条结果（带命中段落）吗？如果放不下，「目标页面在第一屏可见」和「旧版本页面不进前五条」哪一个算数？(unblocks: How to make the experience best, First Page, Rank in Front)
- **命中段落 (Q5)**：「命中的那一段正文」是页面里完整的一个段落，还是匹配内容前后的一小段？需要把匹配到的部分标出来吗？大概多长？(unblocks: How to make the experience best, Hit Snippet)
- **正文 (Q6)**：「正文」包含代码块、表格、图片说明吗？也就是说，搜代码示例里的内容需要能搜到吗？(unblocks: What problem is solved, Body)
- **开发者 (Q7)**：「开发者」和「社区开发者」是同一群人吗（只包括外部社区开发者，还是也包括公司内部同事）？文档站还有别的使用者吗？(unblocks: Who the user is, Developer)
- **搜索量 / 搜索高峰 (Q8)**：工作日上午高峰大概每分钟多少次搜索？「每天两千次」是现在搜索框的次数，还是新搜索上线后预期的次数？(unblocks: How to make the experience best, Search Volume, Search Peak)
- **Solution / Requirement Carrier (Q9)**：搜索引擎选型（Elasticsearch、三个节点、中文分词插件）是已经定下的，还是一种建议？由谁来决定和实施——是你们团队，还是另一个团队？(unblocks: Who the user is, 需求提出人提到的 Solution, Requester, Requirement Carrier)
- **最新发布版本 (Q10)**：「最新发布版本」只算正式发布版，还是也包括预发布 / 每日构建版？新版本发布当天默认版本就切换吗？(unblocks: What method the user uses to solve it, Latest Released Version)
- **任务成功标准 / 期望项 (Q11)**：U5 的「成功」只要求看到正确版本的页面；「命中段落」和「版本筛选」都带「最好」。这两项是上线时可以没有的，还是「命中段落」必须在第一版就有？(unblocks: How to make the experience best, Task Success Criterion, Nice-to-have, Hit Snippet, Version Filter)
- **目标页面 / 当前版本 (Q12)**：U5 的「正确版本」就是 U11 的「当前版本」吗？如果开发者选了一个旧版本，他要的就是旧版本的页面，对吗？(unblocks: What problem is solved, How to make the experience best, Target Page, Current Version)
- **搜索输入 / 中文分词 / 整词匹配 (Q13)**：输入一句话时，期望怎样算「搜到」——句中的每个词都出现、任意一个词出现，还是输入的连续文字原样出现在页面里？现在的整词匹配差在哪一步？(unblocks: What problem is solved, What method the user uses to solve it, Search Input, Chinese Word Segmentation, Whole-word Match)

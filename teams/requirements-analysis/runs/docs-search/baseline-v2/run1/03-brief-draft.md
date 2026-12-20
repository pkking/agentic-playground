from: framer | to: reviewer | round: 1 | topic: docs-search | anchors: U1–U15 (U3 replaced by U8)

# Requirement Brief — docs-search

Status: draft
Run: `teams/requirements-analysis/runs/docs-search/`

> 术语说明：`GLOSSARY.md` 里没有任何文档站领域的术语，Ontologist 本轮也没有把任何领域术语标为 `defined`。因此本稿只使用 `GLOSSARY.md` 已定义的 **Requester**（U1/U6 里的"我们"）、**User**（四问意义上的用户，即社区开发者）和 **Solution**（U1），以及 Ontologist 在 `02-term-review.md` 里拟议的术语；所有拟议术语在每节首次出现时标注 *(pending confirmation)*。状态为 `ambiguous` 的词（社区开发者 / 开发者、目标页面 / 解决页面 / 正确版本的页面、站内搜索 / 搜索功能 / 搜索接口、第一页 / 第一屏、排在前面 / 前五条、命中段落、版本筛选）只以 Ontologist 拟定的规范术语出现；被避开的说法只在用户原话的引文里出现。本轮没有 `conflict` 术语。
>
> 关于 U3 / U8：U8 取代 U3。本稿没有任何陈述以 U3 为锚点；"匹配不到正文"这一已被纠正的说法不再出现。
>
> 关于 U1：需求提出人在 U1 说的是一个 Solution（Elasticsearch 集群、三个节点、中文分词插件），不是需求。按 Ontologist 的处理，U1 单独记在文末「需求提出人提到的 Solution」一节，四个问题的答案都不以它为据。
>
> 用户原话一律用直引号照录；「」内是本稿的转述，不是原话。

## Who the user is

- 文档站 (Docs Site, pending confirmation) 是给社区开发者 (Community Developer, pending confirmation) 用的："文档站是给社区开发者用的" [U2]
- 社区开发者是在使用文档站所述产品时遇到问题、到文档站来找解决办法的社区开发者："遇到问题时打开文档站" [U4]；他们会把在文档站上遇到的问题反馈给文档站一方："他们反馈说在站内找不到想要的内容" [U2]
- 社区开发者会在文档站上选择版本 (Version, pending confirmation)：当前版本 (Current Version, pending confirmation) 就是社区开发者在文档站上选中的版本，没有选择时默认是最新发布版本 (Latest Released Version, pending confirmation) [U11]
- 说出这个需求的需求提出人（"我们"）站在文档站一方说话，不是社区开发者本人："我们文档站"、"对我来说成功就是"；社区开发者的反馈经由需求提出人转述，本需求的用户是社区开发者 [U1, U2, U5]

Unverified:
- 社区开发者搜索时使用中文、英文还是混用——U1、U8 只说明文档站需要中文分词 (Chinese Word Segmentation, pending confirmation)，没有一句话说用户用什么语言提问 [U1, U8]
- 社区开发者在什么时机选择版本（进入文档站时、搜索前、搜索时）——U11 只说"在文档站上选中的版本" [U11]
- 除社区开发者外是否还有别的用户（例如撰写文档的作者、需求提出人所在团队的内部成员）——没有对应的原话
- 需求提出人所在团队是否就是站内搜索 (Site Search, pending confirmation) 的实现与运营方（Requirement Carrier）——只听到"我们文档站"，没有听到团队名称或分工 [U1]

## What problem is solved

- 社区开发者用站内搜索 (Site Search, pending confirmation) 找不到想要的内容，只能跑去站外的搜索引擎搜，而且经常搜到旧版本 (Old Version, pending confirmation) 的页面 [U2]
- 社区开发者要找的是和当前版本对应的目标页面 (Target Page, pending confirmation)；现在在文档站内找不到它，只能在站外碰运气 [U2, U4]
- 找不到的第一个原因在站内搜索的匹配方式：搜索框 (Search Box, pending confirmation) 按整词匹配 (Whole-word Match, pending confirmation) 去匹配正文 (Body, pending confirmation)，但中文分词 (Chinese Word Segmentation, pending confirmation) 做得不对，所以一句话里的一部分搜不到 [U8]
- 标题 (Title, pending confirmation) 也有同样的问题：一句话的一部分在标题里同样搜不到 [U8]

Unverified:
- 社区开发者在站外搜到的"旧版本的页面"是否就是已经下线 (Retired, pending confirmation) 的版本的页面——U2 只说"旧版本的页面"，U7 才提到"已经下线"，两者是否同一批页面没有说明 [U2, U7]
- 除了"一句话里的一部分搜不到"，是否还有其他搜不到的情形（英文查询、拼写变体、同义词等）——没有对应的原话
- 每天约两千次搜索里有多少是以失败告终、最终去了站外——U6 只给了搜索量和高峰时段 [U6]

## What method the user uses to solve it

- 社区开发者用文档站的站内搜索 (Site Search, pending confirmation) 来解决遇到的问题；使用过程是：遇到问题 → 打开文档站 → 在搜索框 (Search Box, pending confirmation) 里输入一句话或几个词 → 在第一页 (First Page, pending confirmation) 看到和当前版本对应的目标页面 (Target Page, pending confirmation) → 点进去解决 [U4]
- 站内搜索匹配的是文档页面的标题 (Title, pending confirmation) 和正文 (Body, pending confirmation) [U8]
- 没有做版本筛选 (Version Filter, pending confirmation) 时，站内搜索只搜当前版本 (Current Version, pending confirmation) [U10, U12]
- 做了版本筛选之后，没有下线 (Retired, pending confirmation) 的旧版本 (Old Version, pending confirmation) 页面可以出现在结果里，排在当前版本页面的后面 [U12]
- 现在的替代做法是离开文档站，去站外的搜索引擎搜 [U2]

Unverified:
- 社区开发者是否真的会使用版本筛选、在什么情况下使用——U10 的"最好能按版本筛选"是需求提出人对体验的期望，不是对社区开发者行为的观察 [U10]
- 社区开发者输入的"一句话或几个词"是什么语言——U4 没有说 [U4]
- 社区开发者是否也通过文档站的目录、导航等非搜索方式找目标页面——没有对应的原话

## How to make the experience best

- 成功的标准是：输入问题后十秒内，不翻页，在第一页 (First Page, pending confirmation) 看到目标页面 (Target Page, pending confirmation) [U5]
- 这个十秒——Ontologist 拟称找到目标页面时间 (Time To Find The Target Page, pending confirmation, 名称待确认)——从提交搜索算起，到在第一页看到目标页面为止，不含点进去阅读 [U14]
- 第一页就是"结果的第一屏" [U14]
- 站内搜索 (Site Search, pending confirmation) 的结果出来不能比打开一个普通的文档页面 (Docs Page, pending confirmation) 慢；文档页面打开大约两秒 [U13]
- 这个"结果出来"的时间——Ontologist 拟称结果出现时间 (Results Appear Time, pending confirmation, 名称待确认)——是从提交搜索到结果在第一页出现 [U14]
- 需求提出人在 U6 的说法是"搜索接口不能比现在的页面慢"；Ontologist 按 U13、U14 把它读作对站内搜索结果出现的约束，而不是只对后端接口的约束，这一点待用户确认（见 Open questions Q1） [U6, U13, U14]
- 站内搜索每天大约有两千次搜索，高峰集中在工作日上午 [U6]
- 搜索结果不能把已经下线 (Retired, pending confirmation) 的旧版本 (Old Version, pending confirmation) 页面排在前面；"排在前面"指结果的前五条 (Top Five, pending confirmation) [U7, U12]
- 做了版本筛选 (Version Filter, pending confirmation) 之后，没有下线的旧版本页面可以出现，但排在当前版本 (Current Version, pending confirmation) 页面的后面 [U12]
- 最好能在结果里直接显示命中段落 (Hit Excerpt, pending confirmation)——命中的那一段正文 (Body, pending confirmation)——让社区开发者不用逐个点开就能判断是不是自己要的 [U9]
- 最好能按版本筛选，默认只搜当前版本 [U10]
- 在两项"最好"里，命中段落更重要，版本筛选可以放到后面 [U15]

Unverified:
- 两个时间上限——结果出现不慢于约两秒的文档页面、十秒内找到目标页面——是否都是必须满足的要求，还是只有其中一个是硬约束 [U5, U13, U14]
- 已经下线的旧版本页面是否要完全不出现，还是可以出现、只是不进前五条——U7 只禁止"排在前面"，U12 说做了版本筛选后它们不出现 [U7, U12]
- 版本筛选是否就是文档站上用来选择当前版本的那个控件，还是结果页上另一个独立的筛选 [U10, U11, U12]
- 第一页显示多少条结果、命中段落显示多长——没有对应的原话
- 速度、排序、命中段落、版本筛选之外是否还有别的体验要求（例如没有结果时的提示、输入时的搜索建议）——没有对应的原话

## 需求提出人提到的 Solution（不属于四个问题的答案）

- 需求提出人提出：为文档站部署一套 Elasticsearch 集群 (Elasticsearch Cluster, pending confirmation)，最好是三个节点，加中文分词插件 (Chinese Segmentation Plugin, pending confirmation) [U1]
- U1 是一个 Solution，不是需求；四个问题的答案都不以 U1 为据。Elasticsearch 是否已经定为方案，还是需求只是「对标题和正文做中文分词搜索并区分版本」而引擎可换，待用户确认（见 Open questions Q5）。Ontologist 提示这是 XY Problem 的风险：方案（U1）先于问题（U2）和使用过程（U4）说出 [U1, U2, U4]

## Glossary delta
See `docs/requirements/docs-search.glossary-delta.md`.

## Open questions
- Q1（站内搜索 / 结果出现时间）：U6 说"搜索接口"不能比页面慢，U13、U14 说"结果出来"不能比页面慢。约束是对用户看到的结果出现时间，还是字面上对后端接口的响应时间？ (unblocks: How to make the experience best, 站内搜索 / 结果出现时间)
- Q2（下线 / 前五条）：已下线版本的页面应该完全不出现在结果里，还是可以出现、只是不能进前五条？ (unblocks: How to make the experience best, 下线 / 前五条)
- Q3（版本筛选 / 当前版本）："按版本筛选"和文档站上决定当前版本的那个选择是同一个控件，还是结果页上另一个筛选？如果是另一个筛选，筛选到某个旧版本后，当前版本仍是站上选中的版本吗（这样旧版本页面才"排在后面"）？ (unblocks: What method the user uses to solve it, How to make the experience best, 版本筛选 / 当前版本)
- Q4（结果出现时间 / 找到目标页面时间）：两个时间上限——约两秒结果出现、十秒找到目标页面——是否都成立？是否两秒管结果出现、十秒管在第一页认出目标页面？这两个名字用户认可吗？ (unblocks: How to make the experience best, 结果出现时间 / 找到目标页面时间)
- Q5（Elasticsearch 集群）：Elasticsearch 是已经定下的方案，还是需求本身与引擎无关、由实现方决定？ (unblocks: 需求提出人提到的 Solution, Elasticsearch 集群 / 中文分词插件)
- Q6（社区开发者 / 中文分词）：社区开发者搜索时用中文、英文还是混用？ (unblocks: Who the user is, What problem is solved, 社区开发者 / 中文分词)
- Q7（当前版本 / 版本筛选）：社区开发者一般在什么时机、以什么方式在文档站上选择版本？ (unblocks: Who the user is, What method the user uses to solve it, 当前版本 / 版本筛选)

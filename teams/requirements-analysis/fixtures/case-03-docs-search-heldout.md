# Fixture 03 — "documentation site search" (synthetic, held-out)

Held-out case: never shown to the roles or used to tune them. Written as a Solution-first request that contains, in the user's words, a user story, a function, a system specification and one correction (U8 replaces U3).

from: interviewer | to: ontologist, framer, reviewer | round: 1 | topic: docs-search

## Utterances

U1: 我们文档站需要部署一套 Elasticsearch 集群，最好是三个节点，加中文分词插件。

U2: 文档站是给社区开发者用的，他们反馈说在站内找不到想要的内容，只能跑去搜索引擎搜，经常搜到旧版本的页面。

U3: 现在站内的搜索框只能匹配标题，匹配不到正文。

U8: U3 说不完整，现在的搜索框是按整词匹配正文，但中文分词做得不对，所以一句话里的一部分搜不到；标题也是一样的问题。

U4: 开发者的使用过程是：遇到问题时打开文档站，在搜索框里输入一句话或几个词，希望第一页就能看到和当前版本对应的解决页面，点进去就能解决。

U5: 对我来说成功就是：输入问题后十秒内不用翻页就能找到正确版本的页面。

U6: 文档站每天大概有两千次搜索，高峰集中在工作日上午，搜索接口不能比现在的页面慢。

U7: 搜索结果不能把已经下线的旧版本页面排在前面。

U9: 搜索功能上线后，最好结果里能直接显示命中的那一段正文，这样开发者不用逐个点开就能判断是不是自己要的。

U10: 最好能按版本筛选，默认只搜当前版本。

U11: 当前版本就是开发者在文档站上选中的版本，没选的时候默认是最新发布版本。

U12: 没有做版本筛选时只搜当前版本；做了筛选之后，没有下线的旧版本页面可以出现，排在当前版本页面的后面；排在前面指结果的前五条。

U13: 现在的页面指普通的文档页面，打开大概两秒；搜索结果出来不能比它慢。

U14: 十秒是从提交搜索到在第一页看到目标页面，不含点进去阅读；第一页就是结果的第一屏。

U15: 最好 的两项里，命中段落更重要，版本筛选可以放到后面。

## Corrections
- U8 replaces U3

## Interpreter notes
(none)

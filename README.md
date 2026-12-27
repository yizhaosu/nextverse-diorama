# 一句话搭小岛

**[▶ 直接在浏览器里玩](https://yizhaosu.github.io/nextverse-diorama/)**　·　来自 [隔壁宇宙](https://nextverse.studiosu.net)

对 AI 说一句话，比如「海边的小书店，傍晚」，它就搭出一座像素小岛。能拖着转，能切白天、傍晚和夜里，还能自己再往上摆东西。

<p>
<img src="docs/treehouse.webp" width="49%" alt="大树上的树屋，夜里">
<img src="docs/cloud-cafe.webp" width="49%" alt="云上咖啡馆，傍晚">
<img src="docs/late-night-store.webp" width="49%" alt="深夜便利店">
<img src="docs/onsen.webp" width="49%" alt="雪山温泉小屋，夜里">
</p>

## 怎么玩

**只会和 AI 聊天：** 打开上面的网页，点「复制说明书」，发给你常用的 AI（豆包、DeepSeek、ChatGPT、Claude 都行），后面接上你想要的岛。把它回给你的代码复制下来，回网页点「贴代码」，岛就出来了。

**会让 AI 写代码（Claude Code 之类）：** 把这个仓库下载下来，把 `skill/pixel-island/` 交给 AI 当技能，然后直接说一句话。它只会写 `island.js` 这一个文件，写完双击 `index.html` 就能看。

说法随便：只说心情、一句英文、一个很离谱的点子都行，说明书里教了 AI 怎么接。

| 「神奇动物园咖啡屋」 | 「下雨的深夜，一只猫开的洗衣店」 |
|---|---|
| <img src="docs/zoo-cafe.webp" alt="神奇动物园咖啡屋"> | <img src="docs/cat-laundry.webp" alt="猫开的深夜洗衣店"> |
| 长颈鹿把头伸进二楼窗户点单，企鹅端着冰咖啡 | 整家店就是一台滚筒洗衣机，里面转着一只袜子和一条小鱼干 |

这两座的代码在 `islands/` 里。

## 人物

小人有 6 种发型（男生碎盖、寸头、侧分，女生齐肩短发、长发、马尾），5 种肤色，可以随意换发色，还有 6 套便装。跟 AI 说「我是银色长发、穿运动服」就行。

<img src="docs/characters.webp" alt="六种发型和六套便装">

## 仓库里有什么

| 文件 | 是什么 |
|---|---|
| `index.html` | 网页（压缩过的发布版），一个文件，不用装任何东西 |
| `island.js` | 现在显示的那座岛（AI 只改这个） |
| `islands/` | 几座示例岛，可以照着改 |
| `skill/pixel-island/SKILL.md` | 给会写代码的 AI 的说明书 |
| `skill/chat-prompt.txt` | 给聊天 AI 的说明书（网页「复制说明书」复制的就是它） |

`index.html` 是压缩过的发布版，直接打开就能玩，不用改它。想要库里没有的东西（一座灯塔、一只狗），在 `island.js` 里用说明书里的积木拼出来就行。

## 许可

| | 许可 | 可以 | 不可以 |
|---|---|---|---|
| 代码 | [PolyForm Noncommercial 1.0.0](LICENSE.md) | 个人使用、学习、研究、教学、改着玩 | 用在任何商业产品或服务里 |
| 美术（人物造型、示例岛、图片） | [CC BY-NC 4.0](LICENSE-ASSETS.md) | 署名后转载、改编 | 商用 |
| 你搭的岛和存下来的图 | [额外许可](LICENSE-ASSETS.md#4-additional-permission-for-images-you-create) | 发到任何平台，包括有广告分成的账号 | 去掉署名；把图当商品卖 |
| 「隔壁宇宙」名字和标志 | [不授权](TRADEMARKS.md) | 说明「用 隔壁宇宙 · 搭一座小岛 做的」 | 用来给你的作品起名，或冒充官方 |

商业授权见 [COMMERCIAL.md](COMMERCIAL.md)。以上是摘要，以各许可文件的英文原文为准。

---

## English

**[▶ Play in your browser](https://yizhaosu.github.io/nextverse-diorama/)**

Describe an island in one sentence, such as "a little bookshop by the sea at dusk", and an AI builds it as a pixel diorama you can rotate, relight (day, dusk, night) and keep decorating.

- **Chat AI users:** open the page, tap 「复制说明书」 (copy the prompt), paste it into any chat AI followed by your idea, then paste the code it returns back via 「贴代码」.
- **Coding agents:** give `skill/pixel-island/` to your agent as a skill and ask for an island. It writes `island.js` only; open `index.html` to view.

**License.** Code: [PolyForm Noncommercial 1.0.0](LICENSE.md). Art: [CC BY-NC 4.0](LICENSE-ASSETS.md), with an [additional permission](LICENSE-ASSETS.md#4-additional-permission-for-images-you-create) to share images you render, including on monetized channels, as long as the credit line stays. The 「隔壁宇宙」 / NextVerse marks are not licensed ([TRADEMARKS.md](TRADEMARKS.md)). For commercial use, see [COMMERCIAL.md](COMMERCIAL.md).

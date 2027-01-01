<h1 align="center">导师又在 AI 我！</h1>

<p align="center"><strong>离送盲审还剩 14 天，你的论文迎来了第三位作者。</strong><br>由 <a href="https://github.com/niukewyw">@niukewyw</a> 提出创意、指定角色和创作方向，<strong>GPT-6.3 Astra 全程自主开发</strong>。</p>

<p align="center"><a href="README.md">English</a> · <a href="https://github.com/niukewyw/my-advisor-uses-ai/releases/download/v1.0.0/My-Advisor-Uses-AI.html"><strong>下载游戏，双击开玩</strong></a> · <a href="https://github.com/niukewyw/my-advisor-uses-ai/releases/download/v1.0.0/Gameplay.mp4">下载 40 秒实机片段</a> · <a href="https://github.com/niukewyw/my-advisor-uses-ai/releases/tag/v1.0.0">版本与校验文件</a></p>

> **昨晚 23:58　吴老师**　第三章全挪到附录，正文要简洁。<br>
> **今天 00:23　我**　拖过去，重排目录，改完四十七处交叉引用。<br>
> **今天 10:03　吴老师**　你第三章呢？

[![第三章失踪案，选择翻聊天记录、恢复昨天的版本，或者让正文和附录各有一份](media/chapter.png)](https://github.com/niukewyw/my-advisor-uses-ai/releases/download/v1.0.0/My-Advisor-Uses-AI.html)

下载 [My-Advisor-Uses-AI.html](https://github.com/niukewyw/my-advisor-uses-ai/releases/download/v1.0.0/My-Advisor-Uses-AI.html)（约 8.1 MiB），用 Edge 或 Chrome 打开就能玩。插画、字体、6 段动态 CG 和音效都在文件里。导师转发的 AI 消息都是预写剧情，全程可以断网。

## 你研究食堂，师兄研究奶牛，导师只开了一个对话框

你在一食堂掐表，研究午高峰排队时间。好不容易把误差降了两分钟，吴老师转来一句话，问你有没有考虑泌乳期的影响。

<p align="center"><img src="media/shared-chat.gif" width="504" alt="游戏实机动图，师兄的奶牛闯入食堂，导师的 AI 宣布合并了两个课题组的上下文"></p>

每天只能正式回一条消息。你得在三件事之间做取舍。

| 状态 | 到底要我怎样 |
| --- | --- |
| 导师心情 | 送审时至少 60 分，降到 0 他就不回了。 |
| 论文进度 | 第 14 天结束前写到 100%。点进度条，看看论文现在还能读出什么。 |
| 我的血压 | 这是游戏里的压力值。涨到 100 就放下手机，本轮提前结束。 |

按 **A / B / C** 或 **1 / 2 / 3** 选回复，回车进入下一天。每轮只有一次撤回，最好留到你把心里话真发出去的那天。「奶娃救场」每轮能用三次，从聊天记录找证据，答对可以降血压、补进度、哄导师。

## 我一共说了一句，错了两句，还倒欠一句

<table>
<tr>
<td width="33%"><img src="media/chat.png" alt="打开 AI 原文，检查自己到底说过哪些话"></td>
<td width="33%"><img src="media/draft.png" alt="戳奶娃后，气泡里显示没敢发出去的那句吐槽"></td>
<td width="33%"><img src="media/stickers.png" alt="奶娃表情包编辑器，可以换表情、改台词、存图片"></td>
</tr>
<tr><td>点「AI 原文」，看它替你补全了什么立场。</td><td>戳一下奶娃，看看打了又删的那句话。</td><td>点奖杯进「奶娃表情包」，给吐槽配张脸。</td></tr>
</table>

剧情池有 **24 个事件、72 条正式回复、9 个结局**。一轮最多 14 天，先前的选择和游玩轮次都会改变后面的剧情。奖杯里能回看解锁的结局和 CG。看动画时按方向键翻格，空格暂停，Esc 跳过。

<details>
<summary>老师说，把审稿人可能挑的刺都提前堵死。然后呢？</summary>

最早的结论是「平均误差降低了两分钟」。每选一次防御型回复，摘要就多一段高亮。改到最后，一句足以经受任何质疑的结论诞生了。

> 本研究的结论，仅在本研究的结论成立时成立。

<p align="center"><img src="media/thesis.png" width="480" alt="游戏导出的论文，四层前提条件被标黄，右下角盖着学术防御的红章"></p>

点「论文进度」就能把自己这轮写的论文存成图片。
</details>

## 存档和设置

游戏会自动保存在当前浏览器里。切换浏览器、移动 HTML 或清理数据前，在「齿轮 → 存档管理」中导出 JSON。换设备后导入，确认天数和数值再继续。已有结局和 CG 会合并。

设置里能关音效、减弱动效或关闭新 CG 自动播放。减弱动效后可手动翻格。手机文件管理器如果只显示静态预览，可以用支持 JavaScript 的浏览器打开。

## 改两句导师的口头禅

完整下载或克隆仓库后，双击 [index.html](index.html) 就能运行开发版。改完后，在项目目录用 Node.js 执行这两条命令，打包和规则测试都不需要安装第三方依赖。

```sh
node tools/build.cjs
node tests/engine.cjs
```

生成的 `导师又在AI我.html` 与 Release 中的英文名 HTML 内容相同。

| 想改什么 | 在哪里 |
| --- | --- |
| 发出去的和没发出去的 | [正式剧情](src/story.js) · [奶娃藏起来的那一句](src/drafts.js) |
| 第二天碰上谁、最后能否送审 | [日程、分支与结局](src/game.js) |
| 论文的防御厚度 | [摘要生成](src/thesis.js) · [导出图片](src/card.js) |
| 奶牛怎么进的食堂 | [分镜与动画](src/cinema.js) · [画稿与提示词](docs/art-prompts.md) |
| 运行测试和录制实机 | [开发与验证说明](docs/DEVELOPMENT.md#中文说明) |

## 谁做的

[niukewyw](https://github.com/niukewyw) 提出读研日常的创意，提供角色参考并把握创作方向。**GPT-6.3 Astra 全程自主执行**剧情写作、编程、美术制作与整合、动效、测试和打包。截图和视频来自游戏实机，课题组和人物均为虚构。

[自有代码 MIT](LICENSE) · [可授权的原创内容 CC BY 4.0](ASSET-LICENSE.md) · [角色与字体说明](THIRD_PARTY.md)

欢迎在 [Issues](https://github.com/niukewyw/my-advisor-uses-ai/issues) 里说说你打出了哪个结局。如果你也被要求把第三章来回搬过，给游戏点颗 Star，让下一届早点看到。

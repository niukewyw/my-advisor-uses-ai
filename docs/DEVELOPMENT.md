# Running, editing and testing

[中文说明](#中文说明) · [Home](../README.md) · [中文首页](../README.zh-CN.md)

## Reproduce the build

1. Download and extract the whole source archive, or clone this repository. Open `index.html` directly in Edge or Chrome.
2. For the offline distribution, install Node.js 24 and run the following from the repository root.

```sh
node tools/build.cjs
node tests/engine.cjs
```

The build packs the scripts, CSS, fonts, license texts and WebP assets into `导师又在AI我.html`. It also regenerates `assets/reactions.js`, a set of local image data URLs used to export stickers in browsers that isolate images loaded from disk. The release attachment `My-Advisor-Uses-AI.html` is a renamed copy. The engine test creates `work/routes.json` for the interactive tests.

## How the branching works

Each event has three choices, each with a line of dialogue, a response, artwork, a route tag and three stat changes. The first day is the same in every run. On day two, the advisor may send you out to count breakfast buns, demand an international study, or pitch your own idea back to you. [The day schedule](../src/game.js) combines earlier decisions with a three-run rotation. A player sees at most 14 of the 24 events at a time.

The save file records actions. Loading replays them through the same rules to reconstruct the day, stats and current conversation. Undo removes the latest outgoing reply while preserving any help the player already used that day. If an edit changes existing choice indices or route meanings, update save versioning or provide a migration.

The abstract in [thesis.js](../src/thesis.js) reads those same choices. A defensive choice adds a clause. The [PNG card](../src/card.js) draws the generated text, clause highlights, final scores and a stamp on a canvas. The cutscenes in [cinema.js](../src/cinema.js) combine keyframed camera positions with procedural effects such as fluttering pages, falling rice and welding sparks.

## Browser checks

These scripts use Node.js, Playwright and an installed Microsoft Edge. The release build was checked on Windows with Node 24.22.3 and Playwright 1.62.1. Install the test dependency, then run the following after the two commands above.

```sh
npm install --no-save --package-lock=false playwright@1.62.1
node tests/play.cjs
node tests/extra.cjs
node tests/transfer.cjs
node tests/stickers.cjs
node tests/layout.cjs
node tests/view.cjs
```

To run the interaction, export and screenshot checks against the single-file build, set `GAME_FILE` to `导师又在AI我.html` first. In PowerShell, use `$env:GAME_FILE='导师又在AI我.html'`.

| Check | v1.0.0 |
| --- | --- |
| Rule simulation | 25,000 seeded runs covered all 24 events, 72 replies and 9 endings. |
| Browser playthroughs | All nine endings, refresh and resume, one-time undo, quizzes, replay, skip, pause and preferences. No automatic HTTP requests or uncaught script errors during play. |
| File handling | PNG exports, 12 sticker poses, JSON transfer across builds, merge and cancel, invalid files, damaged or blocked browser storage. |
| Responsive layout | 129 states at each of 16 viewport sizes from 320 to 1920 pixels wide. Phone layouts used emulated viewports. Physical mobile browsers were not tested. |

## Optional production tools

- `node tools/record.cjs` records a 40.5-second local playthrough at 1280 × 720 and 30 fps, with the game's interface sounds. Run the engine test first to create the working folder. Install FFmpeg or set `FFMPEG` to its executable path.
- `node tools/sticker-pack.cjs` exercises the built-in PNG exporter. It writes its results in `work/`.
- [Art prompts](art-prompts.md) map the source illustrations to 28 game assets. New WebP files can replace the existing ones directly. Optional `tools/art.cjs` uses Sharp to cut compatible PNG sheets in `work/`. Original reference photos and working sheets are excluded.
- `tools/font_subset.py` uses Python, fontTools and Brotli. For a new subset, place the source fonts from [the notices](../THIRD_PARTY.md) in `work/fonts/` as `noto2.ttf`, `kuaile2.ttf`, `brush2.ttf`, with their matching OFL texts named `noto-license.txt`, `kuaile-license.txt`, `brush-license.txt`. Then run the script and rebuild.

## 中文说明

下载源码并完整解压，双击 `index.html` 即可玩。使用 Node.js 24 在根目录依次执行 `node tools/build.cjs` 和 `node tests/engine.cjs`，就能得到单文件离线版和后续测试需要的路线数据。最终发布用的英文名 HTML 是构建输出的同一份文件。

- **改剧情**　在 [story.js](../src/story.js) 里修改事件、聊天原文、答题和三条回复。竖线表示建议分行，成对星号表示红字。第一条是题目的正确答案，游戏运行时会调整题序。没发出去的那句写在 [drafts.js](../src/drafts.js)。
- **改分支**　在 [game.js](../src/game.js) 里调整日程和结局。存档按选择记录重算状态，调整选项顺序前要考虑旧存档如何迁移。防御型回复还要在 [thesis.js](../src/thesis.js) 中补上对应的论文限定语。
- **改动画**　在 [cinema.js](../src/cinema.js) 里调整每段的三格分镜、镜头和粒子。界面音效由 [app.js](../src/app.js) 在本地合成。
- **跑测试**　上面的命令使用 Playwright 和本机 Edge。规则测试模拟 25,000 局，浏览器实测覆盖 9 个结局、存档迁移、图片导出和动画回看。排版测试遍历了 16 组视口的 2,064 种组合。小屏测试使用模拟视口，未在实体手机上逐台验证。
- **重录视频**　运行前面的规则测试后，准备 FFmpeg 并执行 `node tools/record.cjs`。程序按固定时间表点击实际游戏按钮，录下前五天的部分剧情和原生音效。

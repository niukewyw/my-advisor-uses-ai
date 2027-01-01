<h1 align="center">My Advisor Uses AI · 导师又在 AI 我！</h1>

<p align="center"><strong>A playable comic about the last 14 days of a master's thesis.</strong><br>Developed autonomously from start to finish by <strong>GPT-6.3 Astra</strong> from a concept by <a href="https://github.com/niukewyw">@niukewyw</a>.</p>

<p align="center"><a href="README.zh-CN.md"><strong>简体中文</strong></a> · <a href="https://github.com/niukewyw/my-advisor-uses-ai/releases/download/v1.0.0/My-Advisor-Uses-AI.html"><strong>Download the game / 下载游戏</strong></a> · <a href="https://github.com/niukewyw/my-advisor-uses-ai/releases/download/v1.0.0/Gameplay.mp4">40-second gameplay clip</a> · <a href="https://github.com/niukewyw/my-advisor-uses-ai/releases/tag/v1.0.0">Release files</a></p>

At 11:58 p.m. your advisor says, “Move Chapter 3 to the appendix.” You fix 47 cross-references. At 10:03 the next morning he writes, “Who told you to get rid of Chapter 3?”

[![The student, Professor Wu and a yellow sidekick react to the first message above three possible replies](media/first-day.png)](https://github.com/niukewyw/my-advisor-uses-ai/releases/download/v1.0.0/My-Advisor-Uses-AI.html)

**Play in Simplified Chinese.** Download the [single HTML file](https://github.com/niukewyw/my-advisor-uses-ai/releases/download/v1.0.0/My-Advisor-Uses-AI.html) (8.1 MiB), then open it in desktop Edge or Chrome. Everything runs offline, including the six motion-comic cutscenes. The advisor's AI messages are scripted. The game needs no account, server, model or API key.

## Three replies, one signature

You're timing the lunch queue at the university cafeteria. Your advisor forwards every question to AI, in the very same chat he uses to advise a student studying dairy cattle. On day five, a new research subject turns up for lunch.

<p align="center"><img src="media/shared-chat.gif" width="504" alt="A cow chews the research proposal as the AI merges two research projects in the same chat"></p>

| On screen | What it does |
| --- | --- |
| **导师心情** · Advisor mood | Keep it at 60 or higher for the final signature. At zero he stops replying. |
| **论文进度** · Thesis | Get to 100% by day 14. Click the meter to read the evolving abstract. |
| **我的血压** · Stress | At 100 you put the phone down and the run ends. |
| **AI 原文** · Full chat | Read the original exchange. The short comic skips some spectacular leaps of logic. |
| **奶娃救场** · Ask for backup | Spot a claim the chat actually supports. You get three attempts per run. |

Choose **A / B / C** or **1 / 2 / 3**. Press **Enter** to advance. You can retract one reply per run. In a cutscene, use the arrow keys to change panels, **Space** to pause and **Esc** to skip. Settings include sound, reduced motion, automatic cutscenes and save import/export.

## What you almost sent

<table>
<tr>
<td width="33%"><img src="media/chat.png" alt="The full AI reply invents two positions the student never took"></td>
<td width="33%"><img src="media/draft.png" alt="Tapping the yellow character reveals a private joke about Chapter 3"></td>
<td width="33%"><img src="media/stickers.png" alt="The sticker editor has 12 expressions, editable Chinese text and a save button"></td>
</tr>
<tr><td>Read what he forwarded.</td><td>Tap 奶娃 to see what you typed and deleted.</td><td>Save the comeback as a sticker.</td></tr>
</table>

There are **24 events, 72 replies and 9 endings**. One run covers at most 14 days. Your choices and the run number determine which scenes you see. The trophy opens your endings, cutscene replays and a local sticker editor. Export your save from the gear menu before switching devices or moving the HTML file.

<details>
<summary>What happens to the thesis if every sentence has to survive peer review?</summary>

Each defensive reply adds another highlighted qualification. Start with a measurable result, “Our average prediction error fell by two minutes.” Keep going until the conclusion reads, “The conclusion of this study holds provided the conclusion of this study holds.”

<p align="center"><img src="media/thesis.png" width="480" alt="An exported thesis page with several layers of highlighted caveats and a red stamp"></p>
</details>

## Build and explore

Open [index.html](index.html) from a complete checkout, or use Node.js to build the portable file. The build uses only built-in modules.

```sh
node tools/build.cjs
node tests/engine.cjs
```

The output is `导师又在AI我.html`. The downloadable version is the same file with an ASCII filename.

| Follow the joke into the code | Source |
| --- | --- |
| How a single chat grows into different arguments on day two | [Dialogue and choices](src/story.js) · [Branching and replay](src/game.js) |
| How “just one caveat” ends up on the printed page | [Thesis generator](src/thesis.js) · [PNG export](src/card.js) |
| How the cow arrived and the paper started flying | [Camera, canvas effects and playback](src/cinema.js) · [Art prompts](docs/art-prompts.md) |
| How to reproduce the tests and record a clip | [Development guide](docs/DEVELOPMENT.md) |

## Credits

[@niukewyw](https://github.com/niukewyw) provided the premise, character references and creative direction. **GPT-6.3 Astra** carried out the writing, programming, illustration workflow, motion design, testing and packaging. The screenshots and clip come from the running game. All characters in the fictional research group are invented.

[MIT for code](LICENSE) · [CC BY 4.0 for eligible original material](ASSET-LICENSE.md) · [Meme character and font notices](THIRD_PARTY.md)

If your advisor has ever made Chapter 3 disappear, [tell us which ending you got](https://github.com/niukewyw/my-advisor-uses-ai/issues). A star helps other students find the game.

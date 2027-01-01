# 《导师又在 AI 我！》画稿与提示词

游戏使用内置图像生成工具 `image_gen` 制作插画和透明表情图。项目发起人提供了奶娃表情参考，双 V 大笑、气鼓鼓、吐舌比心是前三个反应。其余表情和剧情插画沿用这一形象。吴老师、研三学生和校园背景按虚构故事绘制。

以下列出实际采用的 13 组提示词和游戏里对应的 28 张 WebP。多格画稿按自左至右、自上而下的顺序分切。游戏从 `assets/art/` 读取图片，台词、音效、分镜、粒子和动效由前端在运行时加入。

原始提示词中的图片顺序是制作时给工具的参考顺序。奶娃在第三格保留表情包质感，在 CG 中转为同一形象的漫画笔触。参考图没有随源码分发。有关角色及字体的说明见[第三方说明](../THIRD_PARTY.md)。

## 研三学生

[me0.webp](../assets/art/me0.webp)

<details>
<summary>展开 student 的最终提示词</summary>

```text
Use case: illustration-story. A professional ORIGINAL, energetic Chinese gag manhua COMIC BOOK PANEL for a playful, satirical university game. Drawn by hand in bold, crisp, IMPERFECT expressive brush ink with chunky near-black contour lines, graphic 2-tone cel shadows, bright rich flat spot colours, warm paper-white highlights, flat printed Ben Day halftone dots here and there and sparing ink hatching. Dynamic readable silhouettes, silly elastic acting with cute cartoon proportions, funny caricature, rounded hands and a huge expressive face, like a wacky printed Sunday comic. A distinctive graphic artist's finished work. NOT 3d, NOT painterly, NOT thin anime linework, NOT photoreal, no gradients or soft glows. Full bleed artwork, no margins, NO panel frames, NO text or letters anywhere, NO speech balloons, NO captions, NO watermark, we will add all lettering in the app.
Format SQUARE 1:1, one single full-bleed panel.
This is the first panel. A very tired but hopeful 24-year-old Chinese male graduate student in a comfy vivid cobalt BLUE hoodie over a white tee. Very messy black hair with a single flyaway lock, huge round black-rimmed eyeglasses with big white lenses and tiny sideways glancing pupils, pronounced tired lavender under-eye bags, warm peach skin with red cheek hatching. Slumped at his cluttered university lab cubicle, three-quarter view facing RIGHT, he looks down-right at an upright charcoal smartphone in his right foreground hand with a very nervous little open grin, one blue cartoon sweat drop. His other elbow leans on desk. The chunky silver back corner of an open stickered laptop is in the bottom LEFT foreground, together with piles of academic papers, a couple blank sticky notes and a coffee cup. One little golden star sticker on laptop. His face is the MAIN subject. A few little bright yellow surprise ink ticks by the phone. Background in mint, cyan and light teal blues: sunlit university lab window blinds, distant blue shelves and folders, a pinned note, blue shadows. Keep background subordinate, lots of light fresh blue.
IMPORTANT COMPOSITION FOR OUR LAYOUT: big half-body CLOSE UP filling width of the lower 68% of the picture. The entire TOP 27% of this square image is simple continuous light turquoise room / window / shelves background only, all the way across, because a speech bubble will cover that portion later. Highest hair tuft starts 27% down image. Center of student's big face is around (45% horizontal, 63% vertical); phone to his RIGHT below eye level at (77%, 76%). Crop bottom through chest and laptop. Do not include any other characters. No writing, numbers or symbols.
```

</details>

## 学生的其他四个反应

[me1.webp](../assets/art/me1.webp) · [me2.webp](../assets/art/me2.webp) · [me3.webp](../assets/art/me3.webp) · [me4.webp](../assets/art/me4.webp)

<details>
<summary>展开 students 的最终提示词</summary>

```text
Use case: illustration-story. A professional ORIGINAL, energetic Chinese gag manhua COMIC BOOK PANEL for a playful, satirical university game. Drawn by hand in bold, crisp, IMPERFECT expressive brush ink with chunky near-black contour lines, graphic 2-tone cel shadows, bright rich flat spot colours, warm paper-white highlights, flat printed Ben Day halftone dots here and there and sparing ink hatching. Dynamic readable silhouettes, silly elastic acting with cute cartoon proportions, funny caricature, rounded hands and a huge expressive face, like a wacky printed Sunday comic. A distinctive graphic artist's finished work. NOT 3d, NOT painterly, NOT thin anime linework, NOT photoreal, no gradients or soft glows. Full bleed artwork, no margins, NO panel frames, NO text or letters anywhere, NO speech balloons, NO captions, NO watermark, we will add all lettering in the app.
Edit the supplied comic by producing a SQUARE 2 x 2 sprite sheet of FOUR full-bleed ALTERNATE SCENES in the same story, with the EXACT SAME 24-year-old Chinese student. Keep his messy black hair, inked round eyeglass frames, under-eye bags, blush, blue hoodie. Keep the same perspective and scale as the original, fill the lower 68% of EVERY cell with his big face. Each separate square must have open space at top (top 30% of every quadrant = light lab background only, our app will add a speech balloon). Every face must be large and visible in the middle-bottom, eye level at 60%. Perfectly equal quadrants cut right at x50% and y50% of the total image, absolutely NO borders, gaps, lines, or gutters. No words. No other people.
Upper left: 11pm at university lab, lilac moonlit windows and files. Dramatic disbelieving shocked close-up, staring to the RIGHT into a phone with very round huge white eyes with tiny dot pupils, little mouth hanging open, blue sweat droplets flying. Papers, laptop.
Upper right: bright blue and mint campus lab background. He is determined, with a knowing smug sideways grin, pushes the bridge of his glasses up with his right index finger, white shining glare through lenses, gold star glints, his laptop open in front of him.
Lower left: late night indigo lab, he's slumped face down across the desk on his folded arms, face towards us, glasses askew, eyes open in utter despair and little blue rivers of tears down his poor cheeks. Coffee cups on table, crumpled paper balls. Keep him LARGE.
Lower right: daytime in the same turquoise blue university lab with a window and files stacked behind him. Beaming broadly with eyes scrunched shut and a big dumb grin, thumbs up with one hand, keyboard and laptop at bottom. Sparkling yellow stars.
Unify the original ink, dots and print texture. Do NOT put speech balloons, captions, text anywhere.
```

</details>

## 吴老师

[he0.webp](../assets/art/he0.webp)

<details>
<summary>展开 prof 的最终提示词</summary>

```text
Use case: illustration-story. A professional ORIGINAL, energetic Chinese gag manhua COMIC BOOK PANEL for a playful, satirical university game. Drawn by hand in bold, crisp, IMPERFECT expressive brush ink with chunky near-black contour lines, graphic 2-tone cel shadows, bright rich flat spot colours, warm paper-white highlights, flat printed Ben Day halftone dots here and there and sparing ink hatching. Dynamic readable silhouettes, silly elastic acting with cute cartoon proportions, funny caricature, rounded hands and a huge expressive face, like a wacky printed Sunday comic. A distinctive graphic artist's finished work. NOT 3d, NOT painterly, NOT thin anime linework, NOT photoreal, no gradients or soft glows. Full bleed artwork, no margins, NO panel frames, NO text or letters anywhere, NO speech balloons, NO captions, NO watermark, we will add all lettering in the app.
The supplied student panel is for ART STYLE continuity only. This is a DIFFERENT panel. No student, no blue hoodie, no lab background. Format landscape 3:2 ratio. One single full-bleed image.
An overconfident middle aged Chinese academic supervisor in his late 50s, warm peach skin, bald shiny big forehead with 3 silly curved combover hairs across it, black tufty hair at sides, short neat black moustache, super thick outraged eyebrows, rectangular black-rim spectacles with gleaming completely opaque white lenses. He wears a short sleeve WHITE dress shirt with a pen pocket and a loosened RED tie. Three-quarter view facing the LEFT. He is lecturing loudly into a charcoal grey smartphone held vertically and slightly angled at lower left, mouth open, he raises one authoritative index finger on the right. He looks absurdly certain he is right, overdramatic. A single TINY floating friendly WHITE and PURPLE cube AI chatbot robot with an antenna, black face screen, two glowing cyan happy ^ ^ eyes levitates just above the phone, next to the professor's left cheek. Two little yellow four-point sparkles by it. Do not cover either face. Background: VIBRANT golden YELLOW with yellow-orange HALFTONE printed screen dots, dynamic comic radial orange/white speed rays from behind him and a few black ink speed lines at the outer edges. One red anger vein sign near his temple.
ESSENTIAL COMPOSITION FOR LAYOUT: Very dynamic, exaggerated half-body CLOSE UP. His big head slightly right of middle, face center at x57% y65%. Highest forehead hair at 31% down, his shirt collar at 85% down. Tiny purple robot at x25% y56%. Keep the TOP 30% of the whole image clear of characters and objects, continuous yellow rays only because a speech balloon will be overlaid across this part by our game. Keep face and gesture large and readable. At bottom crop through the chest. Full bleed, bold black inky contours, high contrast. No lettering of any kind.
```

</details>

## 导师的其他四个反应

[he1.webp](../assets/art/he1.webp) · [he2.webp](../assets/art/he2.webp) · [he3.webp](../assets/art/he3.webp) · [he4.webp](../assets/art/he4.webp)

<details>
<summary>展开 profs 的最终提示词</summary>

```text
Use case: illustration-story. A professional ORIGINAL, energetic Chinese gag manhua COMIC BOOK PANEL for a playful, satirical university game. Drawn by hand in bold, crisp, IMPERFECT expressive brush ink with chunky near-black contour lines, graphic 2-tone cel shadows, bright rich flat spot colours, warm paper-white highlights, flat printed Ben Day halftone dots here and there and sparing ink hatching. Dynamic readable silhouettes, silly elastic acting with cute cartoon proportions, funny caricature, rounded hands and a huge expressive face, like a wacky printed Sunday comic. A distinctive graphic artist's finished work. NOT 3d, NOT painterly, NOT thin anime linework, NOT photoreal, no gradients or soft glows. Full bleed artwork, no margins, NO panel frames, NO text or letters anywhere, NO speech balloons, NO captions, NO watermark, we will add all lettering in the app.
The input comic panel is the character and art style reference. Make a LANDSCAPE wide 3:2 sprite sheet arranged as 2 by 2 grid with FOUR FULL BLEED different reactions of the SAME academic advisor. Each cell also 3:2. Every panel must look like artwork in the same published comic. Keep original fat man's receding hairline with 3 combed-over hairs, the short thin black mustache, heavy black eyebrows, opaque white glare on black rectangular glasses, white shirt pocket with pens and the red tie. He must always face to the left, same scale as reference. FRAMING: leave TOP 30 percent of each cell empty continuous bright halftone speed ray background, because our app overlays a speech bubble at the top of each one. The professor's big head at x55% y62% within each separate panel, eyes at y60%. Fill the bottom 70% of each. All four cells have vivid speed lines from behind him, big Ben Day printed dot halftones and corner ink lines. No letters, symbols or speech bubbles.
Upper left: VERY self-satisfied, calm, pompous professor with his eyes closed behind white flashing glasses. Slight smile with mouth closed, cradling the smartphone in his left hand, patting his chin with the other, small laughing purple/white AI robot from reference floating above his phone. BRIGHT golden yellow comic book background with bursts.
Upper right: furious reddened professor waving the smartphone in one hand, pinching the bridge of his nose with his other hand, teeth clenched, red anger marks, glowering. CORAL RED orange radial speed burst background.
Lower left: the professor is at a loss, confused and sweaty face looking at his phone, mouth is a small O, free hand scratching the back of his head. Tiny white purple robot also confused. PALE VIOLET purple radial rays halftone background.
Lower right: absurdly delighted professor, laughs out loud proudly head thrown back, huge thumbs-up, his black smartphone in the other hand, golden star sparkles. Fresh apple-green and yellow speed rays.
Strictly FOUR cells in a perfect rectangular 2x2 grid, shared edges cut exactly at x50% y50%, NO visible dividing lines, NO borders or gaps. All panels separate. No writing of any kind.
```

</details>

## 奶娃 · 双 V 大笑、气鼓鼓、吐舌比心

[nw0.webp](../assets/art/nw0.webp) · [nw1.webp](../assets/art/nw1.webp) · [nw2.webp](../assets/art/nw2.webp)

<details>
<summary>展开 memes 的最终提示词</summary>

```text
Use case: identity-preserve. Asset type: game character OVERLAY sprite sheet. Extract and reproduce the exact THREE different poses of the yellow character from the first three image tiles in the supplied user screenshot. PICTURE tiles 1 2 3 are the only reference, ignore all the labels and UI and ignore the 4th image. Faithfully preserve appearance in each pose. This is NOT a redesign. Goal is just high-resolution, clean transparent cutouts of the original 3D memes.
Composition: a single extra-wide 3:1 landscape PNG with THREE equally-sized square slots in a row, no separators, empty transparent background. Each figure fills most of a square, with very small gaps. Every character centered visually at x=16.7%, 50%, 83.3% of the total wide canvas respectively. Keep subjects separate, no overlap. Clean transparent cutouts only.
First 1/3: copy the leftmost photo's big open-mouthed wheezing LAUGH expression with both brownish hands making double V peace signs and two closed eyes as black arcs, cream woolly round belly, head merged with body, open mouth with human teeth, smooth ochre yellow skin, cropped at bottom of frame as in source.
Second 1/3: copy EXACTLY the second tile, grumpy little round-bellied standing yellow fellow with two luminous lime-green eye rings and enormous black pupils staring forward angrily, furrowed brow and a tiny thin inverted curve for the angry mouth. Short arms hanging at sides, stubby feet, pudgy body.
Third 1/3: copy EXACTLY the third tile, leaning the head to left, tongue sticking out, forming a heart with hands over the belly, green ringed eyes inset into front of head, same smile.
In all three: warm lighting and smooth 3D texture as in reference photographs. Very small round dome head is merged directly into fat pear-shaped body. Do not add accessories. NO protruding frog eyes, ears, nose, neck, hair, clothes, text, drop shadows, sticker borders, props, labels, UI, speech balloons or frames. Keep the characters IDENTICAL to the reference.
```

</details>

## 奶娃 · 六种反应

[nw3.webp](../assets/art/nw3.webp) · [nw4.webp](../assets/art/nw4.webp) · [nw5.webp](../assets/art/nw5.webp) · [nw6.webp](../assets/art/nw6.webp) · [nw7.webp](../assets/art/nw7.webp) · [nw8.webp](../assets/art/nw8.webp)

<details>
<summary>展开 moods 的最终提示词</summary>

```text
Use case: identity-preserve. Game reaction overlay sprites for a Chinese meme visual novel. First reference is the EXACT DESIGN from user, second reference is clean cutouts of the same 3D yellow mascot. Preserve EXTREMELY faithfully the character as pictured. Keep the vivid YELLOW smooth skin, EYES are dark black pupils surrounded by a thin luminous lime-green ring inset flush in the small rounded head, head merged directly to fat pear shaped body. No frog head, no hair or ears, no nose, no clothes. Short little arms. Same 3D rendering as reference, not illustration.
Produce a clean sheet of SIX DIFFERENT EXPRESSIONS for the character. Wide horizontal 3:2 total sheet, perfectly aligned 3 columns by 2 rows, six equal size SQUARE cells with a single large round character each. Fill each cell entirely with the character from crown to belly with a little gap to each other. Clean fully TRANSPARENT background. No shadows, text, labels, borders, dividers, no other characters. Thin clear space between each mascot. No overlapping between cells.
Top row left: hands clutching belly, eyes closed in black arcs, HEAD TILTED BACK laughing hysterically with enormous open mouth and silly human teeth in it, just like the first supplied meme, hands dark.
Top row middle: a blank stare of total confusion, one little pudgy hand to chin while looking up and head tilted, green ringed eyes.
Top row right: depressed and crying two streams of blue tears out of the big black green-ringed eyes, arms limp at side and a tiny downturned mouth.
Bottom row left: smugly pointing straight out at the viewer with one hand and the other holding the belly, utter guffaw, eyes closed, huge open grin with teeth like first picture in first reference.
Bottom row middle: the same original yellow character facepalming with one hand over forehead, subtle intense disappointment, looking down.
Bottom row right: arms crossed, visible side-eye looking very skeptical, big black pupils looking to left within two lime green eye-rings, small unimpressed mouth.
Same recognizable form, face proportions and lighting as original references each time. Big fat bellies. Keep at least 4 percent transparent padding each side of each cutout. NO letters, words or other details.
```

</details>

## 奶娃 · 看手机、侧目、含泪点赞

[nw9.webp](../assets/art/nw9.webp) · [nw10.webp](../assets/art/nw10.webp) · [nw11.webp](../assets/art/nw11.webp)

<details>
<summary>展开 extra 的最终提示词</summary>

```text
Use case: identity-preserve. Game reaction overlay sprite sheet. The uploaded 3D yellow character is the ONLY subject; use first and second reference images to match EXACTLY its recognizable same smooth pear-shaped chubby butter-yellow body, broad soft cream belly, small rounded head blended directly into body, dark brown short hands and shiny black eyes surrounded by lime-green rings inset in the face. Same character, surface, proportions and 3D lighting, same eyes and wheezing big toothy human grin when laughing. No ears, tongue only in silly expressions, no extra things, no clothes. Isolated pre-rendered alpha.
I need THREE DIFFERENT EXPRESSIONS, arranged in THREE EQUAL SQUARE CELLS in one simple horizontal extra-wide 3:1 panorama PNG. Keep a bit of clear padding around each figure. All figures large and cut at bottom of belly. Each character centered at x=16.67%, x=50%, and x=83.33%. The background is pure TRANSPARENT, no backdrop or shadows, no dividers. No typography or punctuation.
1 (left third): holding a dark smartphone going into hysterical laughter AT THE PHONE, head thrown back, open mouth showing upper teeth with almost shut eyes, pointing towards the phone in his other hand.
2 (middle third): arms do not cover face. Deliberately annoying, mean-looking, very funny closeup of the SAME yellow character's face, three-quarter view to the left, black green-ringed eyeballs turned far sideways to the left under almost closed eyelids in the most dismissive side-eye, hilariously unimpressed slightly open fish mouth. Fills whole area.
3 (right third): same character offering an exaggerated reassuring THUMBS UP with a big forced silly smile and TWO WET TEARS running from its huge shining black eyes surrounded by green rings.
Keep the recognizable face, round arms, appearance and photorealistic 3D character proportions of the user's example pictures. NO additional characters, text, words, brand or accessories.
```

</details>

## 第三章大迁徙

[cg-chapter.webp](../assets/art/cg-chapter.webp)

<details>
<summary>展开 chapter 的最终提示词</summary>

```text
Use case: illustration-story. A professional ORIGINAL, energetic Chinese gag manhua COMIC BOOK PANEL for a playful, satirical university game. Drawn by hand in bold, crisp, IMPERFECT expressive brush ink with chunky near-black contour lines, graphic 2-tone cel shadows, bright rich flat spot colours, warm paper-white highlights, flat printed Ben Day halftone dots here and there and sparing ink hatching. Dynamic readable silhouettes, silly elastic acting with cute cartoon proportions, funny caricature, rounded hands and a huge expressive face, like a wacky printed Sunday comic. A distinctive graphic artist's finished work. NOT 3d, NOT painterly, NOT thin anime linework, NOT photoreal, no gradients or soft glows. Full bleed artwork, no margins, NO panel frames, NO text or letters anywhere, NO speech balloons, NO captions, NO watermark, we will add all lettering in the app.
Use the first two art references as exact character model sheets and style guide: Same 24 year-old exhausted Chinese graduate student in vivid BLUE hoodie and WHITE t-shirt, flyaway black hair, HUGE round black glasses, purple under-eye bags, red blush hatching. Same overconfident older Chinese professor, shiny bald head with 3 tiny hairs and tufts at sides, BLACK short moustache, black-rim RECTANGULAR spectacles with opaque glaring white lenses, white short sleeve button shirt with RED tie. Same tiny white and purple floating AI bot, black screen face with two cyan eyes. Use the character in image 3 as the exact yellow meme mascot reference: smooth pudgy pear-shaped yellow body, small dome of a head blended into fat belly, big black inset eyes with thin lime-green rings, no nose, stubby limbs. Keep its unique look and silhouette intact. This needs to be an impressive WIDESCREEN cinematic event CG for the visual novel. Single full bleed horizontal 16:9 illustration. Use the whole image, no flat space required; bottom 12% of the image will be under subtitles. Dynamic exaggerated perspective, thoughtful staging and editorial storytelling, confident thick black outlines, clean rich halftones. No text or punctuation AT ALL. No frame, no comic dividers, just one finished CG action scene.
Scene: a bureaucratic academic NIGHTMARE. A magnificent energetic wide-angle view of the graduate student being sent back and forth between two skyscraper-high piles of university paperwork in a midnight lab. Freeze him RUNNING FRANTICALLY to the right, in the center of the image, carrying a giant teetering heavy stack of bound thesis paper in both arms with a red ribbon and a big RED binder clip on it. Knees high, grimacing sweating face and wind-swept hair clearly visible above papers. Behind him a comically HUGE grinning professor pops up behind the distant right stack and points his extended arm inexorably back to the LEFT. A tiny mischievous purple bot on his shoulder echoes the pointing. The tiny yellow meme creature clings to the stack the student is carrying. Open pages and loose flying papers curling through the foreground, tilted bookshelves, deep cobalt-blue window sky and a moon, brilliant warm pools of lamp light. A cartoon chase, speed streaks, teal and mango-orange colour mood, strong diagonal dynamic energy. Preserve correct fingers, hands, legs and face. No type, NO writing on the paper, use scribbles.
```

</details>

## 师兄的牛插队了

[cg-cow.webp](../assets/art/cg-cow.webp)

<details>
<summary>展开 cow 的最终提示词</summary>

```text
Use case: illustration-story. A professional ORIGINAL, energetic Chinese gag manhua COMIC BOOK PANEL for a playful, satirical university game. Drawn by hand in bold, crisp, IMPERFECT expressive brush ink with chunky near-black contour lines, graphic 2-tone cel shadows, bright rich flat spot colours, warm paper-white highlights, flat printed Ben Day halftone dots here and there and sparing ink hatching. Dynamic readable silhouettes, silly elastic acting with cute cartoon proportions, funny caricature, rounded hands and a huge expressive face, like a wacky printed Sunday comic. A distinctive graphic artist's finished work. NOT 3d, NOT painterly, NOT thin anime linework, NOT photoreal, no gradients or soft glows. Full bleed artwork, no margins, NO panel frames, NO text or letters anywhere, NO speech balloons, NO captions, NO watermark, we will add all lettering in the app.
Use the first two art references as exact character model sheets and style guide: Same 24 year-old exhausted Chinese graduate student in vivid BLUE hoodie and WHITE t-shirt, flyaway black hair, HUGE round black glasses, purple under-eye bags, red blush hatching. Same overconfident older Chinese professor, shiny bald head with 3 tiny hairs and tufts at sides, BLACK short moustache, black-rim RECTANGULAR spectacles with opaque glaring white lenses, white short sleeve button shirt with RED tie. Same tiny white and purple floating AI bot, black screen face with two cyan eyes. Use the character in image 3 as the exact yellow meme mascot reference: smooth pudgy pear-shaped yellow body, small dome of a head blended into fat belly, big black inset eyes with thin lime-green rings, no nose, stubby limbs. Keep its unique look and silhouette intact. This needs to be an impressive WIDESCREEN cinematic event CG for the visual novel. Single full bleed horizontal 16:9 illustration. Use the whole image, no flat space required; bottom 12% of the image will be under subtitles. Dynamic exaggerated perspective, thoughtful staging and editorial storytelling, confident thick black outlines, clean rich halftones. No text or punctuation AT ALL. No frame, no comic dividers, just one finished CG action scene.
Scene: An absurd, genuinely hilarious collision of an agricultural thesis project with a campus lunch queue. In bright daylight in a very Chinese university refectory, a huge black-and-white Holstein milk cow with a chunky metal bell on a red collar has calmly cut into the student lunch queue! Main visual gag: cow's giant pink muzzle near camera at center-left, cow bites the corner of an academic paper and looks directly at the viewer chewing it. At center right a very shocked student in his blue hoodie and glasses leans backwards in disbelief, open-mouthed, holding a stopwatch in one hand and a tray of rice and tomato egg scramble flipping suddenly up in the other, rice grains flying. The small yellow mascot from third ref is sitting at the lower left foreground at a lunch table, holding a phone, laughing its head off. Behind the cow cheerful middle-aged Chinese woman in white kitchen uniform and apron, wearing white cook's cap, leans out from a bustling serving hatch with a big serving ladle. Rows of ceiling fans, stainless-steel cafeteria serving counter, trays of food, a few surprised students queuing behind. A tiny flying purple AI bot nodding sagely next to the cow. No professor needed in this shot. Bright jade, aquamarine, red coral and butter yellow midday palette. Delicious old print halftone shading, sunlit, joyful chaos. Keep a very clear read on the cow and student's funny faces. No labels or writing.
```

</details>

## 论文装甲化

[cg-turtle.webp](../assets/art/cg-turtle.webp)

<details>
<summary>展开 turtle2 的最终提示词</summary>

```text
Use case: illustration-story. A professional ORIGINAL, energetic Chinese gag manhua COMIC BOOK PANEL for a playful, satirical university game. Drawn by hand in bold, crisp, IMPERFECT expressive brush ink with chunky near-black contour lines, graphic 2-tone cel shadows, bright rich flat spot colours, warm paper-white highlights, flat printed Ben Day halftone dots here and there and sparing ink hatching. Dynamic readable silhouettes, silly elastic acting with cute cartoon proportions, funny caricature, rounded hands and a huge expressive face, like a wacky printed Sunday comic. A distinctive graphic artist's finished work. NOT 3d, NOT painterly, NOT thin anime linework, NOT photoreal, no gradients or soft glows. Full bleed artwork, no margins, NO panel frames, NO text or letters anywhere, NO speech balloons, NO captions, NO watermark, we will add all lettering in the app.
New scene in the same game. The FIRST input picture, showing the boy student carrying a huge stack of paper and the professor pointing, is an EXACT STYLE REFERENCE AND CHARACTER MODEL SHEET. Please draw exactly the same three characters in a completely new scene. Widescreen 16:9. Keep the same thick inked lines, flat vivid saturated colours, spectacular black dot screens and printed comic strip look. A cartoon, not a realistic or detailed human anime. Match the face and clothes of the original reference EXACTLY. The same big round glasses, under-eye purple bags and flyaway black hair of the cobalt hoodie guy. The same plump cheeky balding professor as original, white shirt, black tufts on sides, thick black rectangular glasses glowing opaque white, little black moustache, red tie. The yellow mascot is an EXACT MATCH to the second reference: no ears, no hair, NO NOSE or ears, simple round yellow head blended right into its round chubby yellow belly, two inlaid black eyes ringed in lime green. No words, NO TEXT. Draw only a single image with no border and no captions.
The new scene is a funny fantasy university lab with industrial cranes, bright turquoise sunlit walls with shadows and machinery. Standing on a BIG FAT GREEN TORTOISE (distinct from the characters) in the center is a heavy shell: a medieval iron tank in a dome shape with huge metal rivets, piles of academic papers poking out, heavy chains and a padlock on the front, all soldered onto the giant turtle's shell. The cute turtle on the left in profile looks tired from carrying all the weight. The student with the blue hoodie and eyeglasses from first picture is sitting cross-legged on the grey steel shell, looking down at it crying cartoon rivers of tears, a wrench in hand. The professor to the right in foreground holding up his smartphone, beaming and giving a huge thumbs up with other hand in admiration. That same tiny purple AI robot from reference holding a welding torch adding one last rivet to the metal on the metal shell, orange sparks. No secondary mascots in this one, OMIT THE YELLOW CHARACTER; just the green tortoise, the professor, blue student and tiny AI bot. No writing at all. Fully flat cartoon comic book artwork, identical to the original!
```

</details>

## 最后一厘米

[cg-deadline.webp](../assets/art/cg-deadline.webp)

<details>
<summary>展开 deadline2 的最终提示词</summary>

```text
Use case: illustration-story. A professional ORIGINAL, energetic Chinese gag manhua COMIC BOOK PANEL for a playful, satirical university game. Drawn by hand in bold, crisp, IMPERFECT expressive brush ink with chunky near-black contour lines, graphic 2-tone cel shadows, bright rich flat spot colours, warm paper-white highlights, flat printed Ben Day halftone dots here and there and sparing ink hatching. Dynamic readable silhouettes, silly elastic acting with cute cartoon proportions, funny caricature, rounded hands and a huge expressive face, like a wacky printed Sunday comic. A distinctive graphic artist's finished work. NOT 3d, NOT painterly, NOT thin anime linework, NOT photoreal, no gradients or soft glows. Full bleed artwork, no margins, NO panel frames, NO text or letters anywhere, NO speech balloons, NO captions, NO watermark, we will add all lettering in the app.
New scene in the same game. The FIRST input picture, showing the boy student carrying a huge stack of paper and the professor pointing, is an EXACT STYLE REFERENCE AND CHARACTER MODEL SHEET. Please draw exactly the same three characters in a completely new scene. Widescreen 16:9. Keep the same thick inked lines, flat vivid saturated colours, spectacular black dot screens and printed comic strip look. A cartoon, not a realistic or detailed human anime. Match the face and clothes of the original reference EXACTLY. The same big round glasses, under-eye purple bags and flyaway black hair of the cobalt hoodie guy. The same plump cheeky balding professor as original, white shirt, black tufts on sides, thick black rectangular glasses glowing opaque white, little black moustache, red tie. The yellow mascot is an EXACT MATCH to the second reference: no ears, no hair, NO NOSE or ears, simple round yellow head blended right into its round chubby yellow belly, two inlaid black eyes ringed in lime green. No words, NO TEXT. Draw only a single image with no border and no captions.
The very last second before the electronic thesis submission deadline in university office. Extreme foreshortening from a desk level, like a manga sports climax about a single fingertip. A big oversized creamy white computer mouse with scroll wheel in the front center. Upper right the sweaty professor looms over desk, with his hand hovering in extreme foreshortening, index finger a few millimetres from clicking the mouse button (show light glint in the tiny gap). Upper left the big round glasses grad student clutches his hair in suspense screaming at the top of his lungs. The yellow character in image two (middle pose) arms down, green ringed eyes staring angrily at the finger, yellow head and belly in lower left foreground. Tiny little purple bot floating above them. Enormous white analog clock at center background close to midnight with just markings and hands both pointed straight up. Exploding crimson/orange radial speed rays burst from behind mouse. Keep it very cartoonish and completely in the flat graphic bold goofy illustrative comic style of the first input. NO writing, NO numbers on the clock, no words, no captions.
```

</details>

## 已送审

[cg-success.webp](../assets/art/cg-success.webp)

<details>
<summary>展开 success 的最终提示词</summary>

```text
Use case: illustration-story. A professional ORIGINAL, energetic Chinese gag manhua COMIC BOOK PANEL for a playful, satirical university game. Drawn by hand in bold, crisp, IMPERFECT expressive brush ink with chunky near-black contour lines, graphic 2-tone cel shadows, bright rich flat spot colours, warm paper-white highlights, flat printed Ben Day halftone dots here and there and sparing ink hatching. Dynamic readable silhouettes, silly elastic acting with cute cartoon proportions, funny caricature, rounded hands and a huge expressive face, like a wacky printed Sunday comic. A distinctive graphic artist's finished work. NOT 3d, NOT painterly, NOT thin anime linework, NOT photoreal, no gradients or soft glows. Full bleed artwork, no margins, NO panel frames, NO text or letters anywhere, NO speech balloons, NO captions, NO watermark, we will add all lettering in the app.
New scene in the same game. The FIRST input picture, showing the boy student carrying a huge stack of paper and the professor pointing, is an EXACT STYLE REFERENCE AND CHARACTER MODEL SHEET. Please draw exactly the same three characters in a completely new scene. Widescreen 16:9. Keep the same thick inked lines, flat vivid saturated colours, spectacular black dot screens and printed comic strip look. A cartoon, not a realistic or detailed human anime. Match the face and clothes of the original reference EXACTLY. The same big round glasses, under-eye purple bags and flyaway black hair of the cobalt hoodie guy. The same plump cheeky balding professor as original, white shirt, black tufts on sides, thick black rectangular glasses glowing opaque white, little black moustache, red tie. The yellow mascot is an EXACT MATCH to the second reference: no ears, no hair, NO NOSE or ears, simple round yellow head blended right into its round chubby yellow belly, two inlaid black eyes ringed in lime green. No words, NO TEXT. Draw only a single image with no border and no captions. A glorious happy ending scene. Just outside the campus canteen, dramatic golden sunrise over a Chinese university campus, buildings and lush green trees, a few students and bicycles, distant campus clock tower. Exhilarated BLUE hoodie grad student in the very center-left laughing with eyes closed, VICTORIOUSLY thrusting both hands into the air and holding up the dark blue hardbound thesis to the sky, leaping dynamically off the ground. Academic papers flying up, colourful confetti. Small smooth butter-yellow mascot in the lower right with laughter and two peace sign hands EXACTLY like the first pose of the second image. At right in the middle distance that same professor proudly nodding giving a thumbs-up for the first time, no smartphone, AI bot powered down snoozing on his shoulder. A feel-good cinematic finish. Brilliant turquoise sky and white clouds, spectacular golden sunburst and dynamic ink strokes behind the student. Big clear funny faces. NO text or writing anywhere, not even on the book.
```

</details>

## 今晚先到这儿

[cg-failed.webp](../assets/art/cg-failed.webp)

<details>
<summary>展开 failed 的最终提示词</summary>

```text
Use case: illustration-story. A professional ORIGINAL, energetic Chinese gag manhua COMIC BOOK PANEL for a playful, satirical university game. Drawn by hand in bold, crisp, IMPERFECT expressive brush ink with chunky near-black contour lines, graphic 2-tone cel shadows, bright rich flat spot colours, warm paper-white highlights, flat printed Ben Day halftone dots here and there and sparing ink hatching. Dynamic readable silhouettes, silly elastic acting with cute cartoon proportions, funny caricature, rounded hands and a huge expressive face, like a wacky printed Sunday comic. A distinctive graphic artist's finished work. NOT 3d, NOT painterly, NOT thin anime linework, NOT photoreal, no gradients or soft glows. Full bleed artwork, no margins, NO panel frames, NO text or letters anywhere, NO speech balloons, NO captions, NO watermark, we will add all lettering in the app.
New scene in the same game. The FIRST input picture, showing the boy student carrying a huge stack of paper and the professor pointing, is an EXACT STYLE REFERENCE AND CHARACTER MODEL SHEET. Please draw exactly the same three characters in a completely new scene. Widescreen 16:9. Keep the same thick inked lines, flat vivid saturated colours, spectacular black dot screens and printed comic strip look. A cartoon, not a realistic or detailed human anime. Match the face and clothes of the original reference EXACTLY. The same big round glasses, under-eye purple bags and flyaway black hair of the cobalt hoodie guy. The same plump cheeky balding professor as original, white shirt, black tufts on sides, thick black rectangular glasses glowing opaque white, little black moustache, red tie. The yellow mascot is an EXACT MATCH to the second reference: no ears, no hair, NO NOSE or ears, simple round yellow head blended right into its round chubby yellow belly, two inlaid black eyes ringed in lime green. No words, NO TEXT. Draw only a single image with no border and no captions. A bittersweet, very funny and relatable post-credits scene at 00:01. Center-left: the very tired student with his messy black hair and the same cobalt blue hoodie, slumped face down on a completely cluttered lab desk, eyes like two dots behind askew glasses, cartoon rivers of tears dripping down his purple eye bags past his cheeks into a small puddle on the desk. One limp hand on an oversized computer mouse. Countless coffee cups, research papers and notebooks with no text. Lower right, the tiny yellow creature from second reference, pear-shaped yellow body with inlaid lime-ringed black eyes looking very worried, attempting to comfort him by offering up a tissue from the tissue box on the desk. A lavender AI robot has fallen asleep on his phone, whose green notification LED is lit. Outside the large picture window, a late night navy sky and a few lights on across the university. A night owl perching on a branch, little stars, a cup of hot milk steaming nearby. Warm amber lamp light contrasting against dramatic midnight indigo and cyan room, punchy readable, bittersweet and comedic. NO professor in this one. No words, no caption, no numbers, no speech bubble.
```

</details>

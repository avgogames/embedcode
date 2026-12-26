# Spiderclimbs embed codes

Copy a block below and paste it into your web page where the game should appear. Each script loads from this repo through jsDelivr. The options for each script are in its own section further down.

## games.js

Games box: Typing, Flash Cards, Pixel Art and Racing in tabs:

```html
<div data-spiderclimbs-games></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/games.js" defer></script>
```

## learn.js

Learn box: Adding, Subtracting, Multiplying, Dividing and Tracing in tabs:

```html
<div data-spiderclimbs-learn></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/learn.js" defer></script>
```

## tabs.js

Printables tabs: coloring pages and math worksheets:

```html
<div data-spiderclimbs-tabs></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/tabs.js" defer></script>
```

## coloring.js, math-coloring.js, worksheets.js

The printables tabs split into three separate boxes (use any of them on their own):

```html
<div data-spiderclimbs-coloring></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/coloring.js" defer></script>
```

```html
<div data-spiderclimbs-math-coloring></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/math-coloring.js" defer></script>
```

```html
<div data-spiderclimbs-worksheets></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/worksheets.js" defer></script>
```

## typing.js

Spider Climb Typing game:

```html
<div data-spiderclimbs-typing></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/typing.js" defer></script>
```

## spacetyping.js

Space Typing game: type the word on each falling asteroid to blast it with the spacecraft's laser. alien ships that shoot back (type their letter to destroy them and gain health), shield asteroids, red zig-zag raiders from level 11, 10 health, 20 levels, original background music (🎵 to switch off), asks for the player's name, and saves every score in a cookie (`spst-scores`):

```html
<div data-spiderclimbs-spacetyping></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/spacetyping.js" defer></script>
```

## flashcards.js

Math Flash Cards (grades 1 to 6):

```html
<div data-spiderclimbs-flashcards></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/flashcards.js" defer></script>
```

## carry.js

Adding with Carrying animation:

```html
<div data-spiderclimbs-carry></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/carry.js" defer></script>
```

## arithmetic.js

Subtraction, Multiplication and Division animations (use one, two or all three boxes):

```html
<div data-spiderclimbs-subtract></div>
<div data-spiderclimbs-multiply></div>
<div data-spiderclimbs-divide></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/arithmetic.js" defer></script>
```

## tracing.js

Trace & Learn (letters and numbers):

```html
<div data-spiderclimbs-tracing></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/tracing.js" defer></script>
```

## devanagari.js

Nepali Letters (Devanagari tracing: vowels, consonants, joined letters and numbers):

```html
<div data-spiderclimbs-devanagari></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/devanagari.js" defer></script>
```

## pixelart.js

Pixel Art by Number:

```html
<div data-spiderclimbs-pixelart></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/pixelart.js" defer></script>
```

## racing.js

Spider Climb Racing:

```html
<div data-spiderclimbs-racing></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/racing.js" defer></script>
```

Drawn with PixiJS v8, with Spine 4.2 skeletons for the vehicles, drivers, steering wheel, and the animals and people in the fields. The script loads PixiJS and the Spine runtime from jsDelivr, and the Spine files from the `racing-spine/` folder in this repository (keep it next to `racing.js` if you host the files yourself, or point `data-assets` at it). The Spine runtime is under the Spine Runtimes License, which asks each site that uses it to have a Spine editor license.

## spidercode.js

Coding puzzle game: program the spider with picture blocks (40 levels).

```html
<div data-spiderclimbs-code></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/spidercode.js" defer></script>
```

## origami.js

Origami Animals (animated folding guides):

```html
<div data-spiderclimbs-origami></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/origami.js" defer></script>
```

To use several scripts on one page, paste each block once. Pages that use only the games box don't need typing.js, flashcards.js, pixelart.js, racing.js or spidercode.js too, and pages that use only the learn box don't need carry.js, arithmetic.js or tracing.js.

---

# Embed code: printables tabs

A tabbed box for your website with three tabs: **Science Coloring**, **Math Coloring** and **Math Worksheets** (Grade 1 to 6, each with Worksheets PDF and Answer key buttons).

Paste this where the tabs should appear:

```html
<div data-spiderclimbs-tabs></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/tabs.js" defer></script>
```

The script and all the pages and PDFs load from this repo through the free jsDelivr CDN, so you don't have to upload anything. It works in any site builder that lets you add custom HTML.

## Full screen button

Every embed has a ⛶ button in its bottom-right corner. On desktop and Android it switches the game to real full screen; on iPhone and iPad (where Safari only allows full screen for video) it stretches the game over the whole page. Tap ✕ or press Esc to go back. Inside the games box and learn box, the box's own button makes the whole box full screen. To hide the button, add `data-fullscreen="off"` to the div.

## scores.js

Online score board. Space Typing players can join with a safe nickname and their scores show here:

```html
<div data-spiderclimbs-scoreboard data-game="spacetyping"></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/scores.js" defer></script>
```

## voxel.js

3D Pixel Art: color 20 3D block models (animals, vehicles, houses, tools) by number, turn and zoom them, and win a surprise gift for each finished model. Gifts are saved online when the player joins with a nickname:

```html
<div data-spiderclimbs-voxel></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/voxel.js" defer></script>
```

## Options

Add these to the `<div>`:

| Attribute | Example | What it does |
| --- | --- | --- |
| `data-tab` | `data-tab="worksheets"` | Tab that opens first: `science`, `math` or `worksheets` |
| `data-tabs` | `data-tabs="worksheets"` | Which tabs to show, in order, separated by commas |
| `data-base` | `data-base="https://example.com/printables/"` | Load the files from your own server instead. Copy the repo folders there unchanged. |

For example, a worksheets-only box:

```html
<div data-spiderclimbs-tabs data-tabs="worksheets"></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/tabs.js" defer></script>
```

You can put several boxes on one page; load the script once.

## Notes

- jsDelivr caches `@main` for up to 12 hours, so new files can take that long to show. For a fixed version, use a commit instead of `main`, for example `@95e935c`.
- The styles all start with `sct`, so they won't clash with your site's CSS.
- The tabs work with the keyboard (arrow keys, Home, End) and screen readers.
- `tabs-demo.html` in this folder is a demo page using the embed code. `index.html` is the embed codes page: pick an embed, set its options and copy the code.

# Embed code: separate coloring and worksheet boxes

The three tabs of the printables box are also available as three separate embed scripts. Each one shows a single box with no tab bar, so you can put them in different places or on different pages.

Science coloring pages:

```html
<div data-spiderclimbs-coloring></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/coloring.js" defer></script>
```

Math coloring pages:

```html
<div data-spiderclimbs-math-coloring></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/math-coloring.js" defer></script>
```

Math worksheets (Grade 1 to 6):

```html
<div data-spiderclimbs-worksheets></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/worksheets.js" defer></script>
```

| Attribute | Example | What it does |
| --- | --- | --- |
| `data-grade` | `data-grade="3"` | Worksheets only: grade that opens first (1 to 6) |
| `data-title` | `data-title="Free coloring pages"` | Heading above the box. `data-title="off"` hides it. |
| `data-base` | `data-base="https://example.com/printables/"` | Load the files from your own server instead |
| `data-fullscreen` | `data-fullscreen="off"` | Hide the full screen button |

They work on the same page as each other and as tabs.js. When you add coloring pages, update the page list in coloring.js or math-coloring.js as well as in tabs.js. `coloring-demo.html`, `math-coloring-demo.html` and `worksheets-demo.html` in this folder are demo pages.

# Embed code: Spider Climb Typing game

A typing tutor game for kids. Every correct letter helps a spider climb its web to the star. The game has 8 levels: Home Row Hop, Home Row Words, Top Row Climb, Bottom Row Dive, Science Words, Math Words, Number Sums and Super Sentences. A color-coded keyboard lights up the next key and names the finger to use. At the end of each round, kids get speed (words per minute), accuracy and up to 3 stars. Stars are saved in the browser.

Paste this where the game should appear:

```html
<div data-spiderclimbs-typing></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/typing.js" defer></script>
```

| Attribute | Example | What it does |
| --- | --- | --- |
| `data-level` | `data-level="5"` | Start straight in a level (1 to 8) instead of the level picker |
| `data-sound` | `data-sound="off"` | Start with sound off. Kids can still turn it on with the speaker button. |

The game works best with a real keyboard. On phones and tablets, tapping the word box opens the on-screen keyboard. `typing-demo.html` in this folder is a demo page.

# Embed code: Math Flash Cards

A flash card game for grades 1 to 6, with 10 levels in each grade (60 levels in all). Each level is 10 cards. Kids type the answer, or tap it on the number pad, and the card flips to show if it's right. 6 or more right passes the level and opens the next one, and 10 out of 10 earns 3 stars. Wrong cards are listed at the end to practice. Stars are saved in the browser.

Paste this where the game should appear:

```html
<div data-spiderclimbs-flashcards></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/flashcards.js" defer></script>
```

| Attribute | Example | What it does |
| --- | --- | --- |
| `data-grade` | `data-grade="3"` | Open one grade's levels straight away |
| `data-unlock` | `data-unlock="all"` | Open every level from the start (good for teachers) |
| `data-sound` | `data-sound="off"` | Start with sound off |

| Grade | Levels 1 to 10 |
| --- | --- |
| 1 | Add to 5, take away from 5, add to 10, take away from 10, make 10, add to 20, take away from 20, missing numbers, three numbers, count by tens |
| 2 | Doubles, subtract to 20, 2-digit + 1-digit, add tens, 2-digit + 2-digit, 2-digit − 2-digit, times 2/5/10, times 3 and 4, divide by 2/5/10, hundreds |
| 3 | Times 2 to 5, times 6 to 9, all times tables, divide by 2 to 5, divide by 6 to 10, missing factor, add & subtract hundreds, fraction of a number, times tens, mixed review |
| 4 | Times 11 and 12, 2-digit × 1-digit, times 100 and 1,000, divide 2-digit numbers, equivalent fractions, add fractions, subtract fractions, add tenths, rounding, mixed review |
| 5 | Add decimals, subtract decimals, decimals × 10/100/1,000, divide by 10 and 100, 2-digit × 2-digit, add unlike fractions, fraction × whole number, fraction × fraction, order of operations, mixed review |
| 6 | Decimal × decimal, divide fractions, percent of a number, add integers, subtract integers, multiply & divide integers, exponents, solve for x, greatest common factor, mixed review |

Cards are made fresh each game, so no two games are the same. Fraction answers can be typed as 3/4 or 1 1/2, and any equal fraction counts (6/8 is right for 3/4). `flashcards-demo.html` in this folder is a demo page.

# Embed code: Adding with Carrying animation

An animated, step-by-step column addition. It lines the numbers up under place-value labels (O, T, H, Th, and so on), adds one column at a time from the ones, writes the answer digit, and shows the carried digit jumping up to the top of the next column. Each step explains what's happening in plain words. Kids can play it, pause it, step back and forward, change the speed, try a random problem, or type their own sum (2 to 4 numbers, up to 7 digits).

Paste this where the animation should appear:

```html
<div data-spiderclimbs-carry></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/carry.js" defer></script>
```

| Attribute | Example | What it does |
| --- | --- | --- |
| `data-numbers` | `data-numbers="2468+1357"` | The sum shown first (default 478 + 356) |
| `data-autoplay` | `data-autoplay="true"` | Start playing straight away |
| `data-speed` | `data-speed="slow"` | `slow`, `normal` or `fast` |
| `data-input` | `data-input="off"` | Hide the box for typing your own sum, for a fixed lesson example |

`carry-demo.html` in this folder is a demo page.

# Embed code: Subtraction, Multiplication and Division animations

Three step-by-step animations that work the same way as Adding with Carrying: Play/Pause, Back, Next, Start over, Slow/Normal/Fast speed, a random problem button, and a box for typing your own problem. Every step is explained in plain words.

- **Subtracting with Borrowing:** works one column at a time from the ones. When the top digit is too small, it crosses it out and borrows from the next place, including across zeros (4002 − 1357), with a "+10" jumping over to the column that needs it. Ends with a check by adding.
- **Long Multiplication:** multiplies by each digit of the bottom number, shows each carry jumping to the next column, adds the placeholder zeros, then adds the rows. The bottom number can have up to 3 digits.
- **Long Division:** follows Divide, Multiply, Subtract, Bring down, with each brought-down digit jumping into place. It shows the remainder with R and ends with a check. Divisors can be 1 to 99, and dividends can have up to 6 digits.

One script serves all three. Put any of the divs on a page and load the script once:

```html
<div data-spiderclimbs-subtract></div>
<div data-spiderclimbs-multiply></div>
<div data-spiderclimbs-divide></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/arithmetic.js" defer></script>
```

| Attribute | Example | What it does |
| --- | --- | --- |
| `data-problem` | `data-problem="4002-1357"`, `"47x36"`, `"952/7"` | The problem shown first |
| `data-autoplay` | `data-autoplay="true"` | Start playing straight away |
| `data-speed` | `data-speed="slow"` | `slow`, `normal` or `fast` |
| `data-input` | `data-input="off"` | Hide the box for typing your own problem |

`arithmetic-demo.html` in this folder is a demo page with all three.

# Embed code: Trace & Learn (letters and numbers)

A tracing game for capital letters (A–Z), small letters (a–z) and numbers (0–9), drawn on handwriting lines. For each character, a pencil first shows how to write it, one stroke at a time in the right order. Then kids trace it with a finger or mouse. A numbered green dot shows where each stroke starts, and an arrow shows which way to go. The ink only moves forward when they follow the line in the right direction. If they wander off the line, it wiggles and they carry on from where they stopped.

Finishing a character gives a star burst and a ✓ on its button (saved in the browser). Letters show a picture word ("A is for Apple 🍎"), and numbers show that many things to count.

Paste this where the game should appear:

```html
<div data-spiderclimbs-tracing></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/tracing.js" defer></script>
```

| Attribute | Example | What it does |
| --- | --- | --- |
| `data-set` | `data-set="numbers"` | First set to show: `upper`, `lower` or `numbers` |
| `data-sets` | `data-sets="upper,lower"` | Which sets to offer |
| `data-char` | `data-char="G"` | First character to show |
| `data-sound` | `data-sound="off"` | Start with sound off |

`tracing-demo.html` in this folder is a demo page.

# Embed code: Nepali Letters (Devanagari tracing)

A tracing game for every letter of the Devanagari script, the alphabet used for Hindi, Marathi, Nepali and Sanskrit. It has four sets: 13 vowels (स्वर: अ आ इ ई उ ऊ ऋ ए ऐ ओ औ अं अः), 36 consonants (व्यंजन: क to ह, plus ळ, ड़ and ढ़), 4 joined letters (संयुक्त: क्ष त्र ज्ञ श्र) and the numbers ० to ९. It works like Trace & Learn. A pencil first writes the letter one stroke at a time in the usual school order: the body of the letter first, then the standing line, and the headline (शिरोरेखा) last. Then kids trace it with a finger or mouse, starting at the numbered green dot and following the arrow. The tracing pad has four lines: the matra line, the headline, the baseline and a lower line.

Each letter shows a picture word with the letter picked out in orange (अ अण्डा 🥚, क कमल 🪷, ज्ञ ज्ञानी 📚), using Nepali words, with how to say it and its English meaning. Numbers show that many things to count with the Nepali number word (एक, दुई, तीन…). The 🔈 Hear button reads the letter and word aloud with the browser's own Nepali voice, or a Hindi voice when the device has no Nepali one, and the word is also read out when a letter is finished. Finished letters get a ✓ on their button (saved in the browser).

Paste this where the game should appear:

```html
<div data-spiderclimbs-devanagari></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/devanagari.js" defer></script>
```

| Attribute | Example | What it does |
| --- | --- | --- |
| `data-set` | `data-set="consonants"` | First set to show: `vowels`, `consonants`, `conjuncts` or `numbers` |
| `data-sets` | `data-sets="vowels,consonants"` | Which sets to offer |
| `data-char` | `data-char="क"` | First letter to show |
| `data-lang` | `data-lang="ne"` | Show the buttons and messages in Nepali (default English) |
| `data-sound` | `data-sound="off"` | Start with sound off |

The learn box can show it as a tab too: add `nepali` to its `data-tabs`, for example `data-tabs="add,subtract,multiply,divide,tracing,nepali"`. `devanagari-demo.html` in this folder is a demo page.

# Embed code: Pixel Art by Number

A color-by-number game with 176 pixel pictures in eight topics: Animals (1–17), Plants (18–34), Planets and space (35–51), Cars (52–68), Christmas (69–84), Halloween (85–100), Anime (101–136) and Detailed for adults (137–176). The Anime topic is a full 6 × 6 page. It has 18 original chibi characters drawn for this game (not characters from any show), 13 cute kawaii friends (kitty, bunny, panda, shiba pup, frog, strawberry, boba tea, mochi, rainbow cloud, star, cupcake, lucky cat and unicorn), plus onigiri, ramen, dango, a carp streamer and a torii gate. The Detailed topic has 40 finer pictures on a 100 × 100 grid (10,000 squares, up to 30 colors each). The first 20 are scenes: Sunset Lake, Starry Village, The Great Wave, Mandala, Rose Window, Hot Air Balloons, Lighthouse at Dusk, Cherry Blossom Temple, Northern Lights, Koi Pond, Peacock, Autumn Path, City Lights, Tropical Sunset, Monarch Butterfly, Fruit Still Life, Desert Caravan, Fairy-tale Castle, Moonlight Owl and Tall Ship. The other 20 (157–176) are manga pictures of one original girl drawn for this game, in scenes such as a sunny desk, a cherry blossom walk, a summer festival, a snow day, a cafe, fireworks, an aquarium and a classroom at dusk. Zoom in to read the numbers, use the hand to move around, and progress is saved as you go.

- **Gallery:** pictures show 36 at a time, in a 6 × 6 grid. Each one has its picture number, a progress bar, and a grey preview that fills with color as it's painted. Topic buttons filter the list, and page buttons move between pages.
- **Coloring:** every square on the 24 × 24 grid has a number, including the patterned background. Picking a color from the numbered dots at the bottom darkens every square with that number. Tap a square to color it, or press and hold and drag to color lots of squares. Only the right number takes the color.
- **Tools:** pencil, fill bucket (colors a whole patch of the same number), hand (to move around when zoomed in), hint (flashes where the chosen color goes), and zoom in and out.
- **Progress:** finished colors get a ✓, and the game moves on to the next color by itself. Progress is saved in the browser. Finishing a picture shows it full size with confetti.

Paste this where the game should appear:

```html
<div data-spiderclimbs-pixelart></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/pixelart.js" defer></script>
```

| Attribute | Example | What it does |
| --- | --- | --- |
| `data-topic` | `data-topic="halloween"` | Open the gallery on one topic: `animals`, `plants`, `planets`, `cars`, `christmas`, `halloween` or `anime` |
| `data-picture` | `data-picture="12"` | Open one picture straight away |
| `data-sound` | `data-sound="off"` | Start with sound off |

The pictures were made from Noto Color Emoji (Apache 2.0 license), plus our own drawings for the planets and the anime characters. `pixelart-demo.html` in this folder is a demo page.

# Embed code: Spider Climb Racing

A racing game for kids. You race 3 computer drivers around one of 20 tracks. The tracks come in five themes: meadow, desert, snow, city at night and beach. Later tracks are longer and twistier.

- **Setup:** pick a track, then a vehicle, then a driver.
  - Vehicles come in three groups. Cars: Sports Car, Hatchback, Muscle Car and Rally Car. Vans: Minivan, Delivery Van and Camper Van. Trucks: Pickup Truck, Monster Truck and Big Rig.
  - Each vehicle has bars for speed, power, handling and off-road, plus a choice of 9 paint colors.
  - There are 8 drivers: Max, Lily, Ravi, Sofia, Kenji, Amara, Leo and Zoe. You also choose the number of laps (1, 3 or 5) and how good the other racers are (Easy, Normal or Hard).
- **Views:** switch any time between bird's eye (from above) and driver view (from the driver's seat, with the steering wheel).
- **Racing:** a 3-2-1 countdown starts the race. During the race you see your place, lap, time, speed, nitro and a small map. Driving off the road slows you down, but less in the Rally Car and the Monster Truck. The other racers drive the same type of vehicle as you.
- **Finish:** a results table shows every driver's place and time. Your best time and best place on each track are saved in the browser, and medals show on the track cards.
- **Phones and tablets:** on-screen buttons appear for steering, gas, brake, nitro and drift. There is also a full screen button.

| Key | What it does |
| --- | --- |
| ↑ / ↓ | Gas / brake, and reverse when stopped (W and S also work) |
| ← / → | Steer (A and D also work) |
| Space | Drift around corners |
| Ctrl | Nitro boost (Shift also works) |
| V | Switch between bird's eye and driver view |
| P or Esc | Pause |
| R | Put the car back on the track |
| M | Sound on or off |

On a Mac, Ctrl with the arrow keys may switch desktops. If that happens, use Shift for nitro.

Paste this where the game should appear:

```html
<div data-spiderclimbs-racing></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/racing.js" defer></script>
```

| Attribute | Example | What it does |
| --- | --- | --- |
| `data-track` | `data-track="7"` | Pick a track (1–20) first |
| `data-laps` | `data-laps="5"` | Laps per race: 1, 3 (default) or 5 |
| `data-view` | `data-view="driver"` | Start races in driver view |
| `data-sound` | `data-sound="off"` | Start with sound off |

The styles all start with `scr`, so they won't clash with your site's CSS. `racing-demo.html` in this folder is a demo page.

# Embed code: Origami Animals

Animated step-by-step folding guides for 7 paper animals: Puppy, Kitty, Fox, Bunny, Penguin, Whale and Swan. Kids pick an animal, then watch each fold happen on screen. A dashed line shows where to fold (orange for folding toward you, purple for folding behind), an arrow shows which way the paper moves, and then the paper folds over. Each step has a short instruction. Kids can step back and forth, replay a fold, or press Play all. All you need is one square piece of paper.

Paste this where the guide should appear:

```html
<div data-spiderclimbs-origami></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/origami.js" defer></script>
```

| Attribute | Example | What it does |
| --- | --- | --- |
| `data-animal` | `data-animal="fox"` | Open straight on one animal: `dog`, `cat`, `fox`, `bunny`, `penguin`, `whale` or `swan` |
| `data-animals` | `data-animals="dog,cat,fox"` | Which animals to offer, in order |
| `data-speed` | `data-speed="slow"` | Fold speed: `slow`, `normal` (default) or `fast` |

`origami-demo.html` in this folder is a demo page.

# Embed code: games box (Typing, Flash Cards, Pixel Art, Racing, Spider Code)

One embed code that shows five games in tabs: Spider Climb Typing, Math Flash Cards, Pixel Art by Number, Spider Climb Racing and Spider Code. A game's script loads only when its tab is first opened, so the page stays quick. Switching away from Racing pauses the race.

Paste this where the box should appear:

```html
<div data-spiderclimbs-games></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/games.js" defer></script>
```

| Attribute | Example | What it does |
| --- | --- | --- |
| `data-tab` | `data-tab="racing"` | Tab to open first: `typing`, `flashcards`, `pixelart`, `racing` or `code` |
| `data-tabs` | `data-tabs="pixelart,racing"` | Which tabs to show, in order |
| `data-sound` | `data-sound="off"` | Start every game with sound off |
| `data-base` | `data-base="https://example.com/embed/"` | Load the game scripts from your own server |

The styles all start with `sgt`. `games-demo.html` in this folder is a demo page.

# Embed code: learn box (Adding, Subtracting, Multiplying, Dividing, Tracing)

One embed code that shows the math animations and the tracing game in tabs: Adding with Carrying, Subtraction, Long Multiplication, Long Division and Trace & Learn. Each script loads only when one of its tabs is first opened.

Paste this where the box should appear:

```html
<div data-spiderclimbs-learn></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/learn.js" defer></script>
```

| Attribute | Example | What it does |
| --- | --- | --- |
| `data-tab` | `data-tab="tracing"` | Tab to open first: `add`, `subtract`, `multiply`, `divide`, `tracing` or `nepali` |
| `data-tabs` | `data-tabs="add,subtract"` | Which tabs to show, in order. `nepali` (Nepali Letters) is not shown unless you list it |
| `data-sound` | `data-sound="off"` | Start with sound off |
| `data-speed` | `data-speed="slow"` | Animation speed for the math tabs |
| `data-base` | `data-base="https://example.com/embed/"` | Load the scripts from your own server |

The styles all start with `slt`. `learn-demo.html` is a demo page.

# About this repo

This repo holds the embed scripts (obfuscated) and the files they use:

- `pages/` and `set-2/`: the coloring pages (PNG, SVG, PDF).
- `math exercise/grade-N/`: the worksheet and answer-key PDFs.

The plain, readable scripts and the tools that build them are kept in the avgogames/spiderclimbs repo, under `embed/src/`, `embed/obfuscate/` and `embed/pixelart-source/`. After changing a script there, build the obfuscated file and copy it here.

## 3D Sudoku

3D sudoku board (three.js) with username + PIN sign-in, save and continue, restart, timer and best times. Sign-ins and saves go to your MySQL database through the small Node.js server in `sudoku-server/` (Hostinger setup steps in `sudoku-server/README.md`). Put the server's address in `data-api`; without it only "Play without saving" works.

```html
<div data-spiderclimbs-sudoku data-api="https://api.yoursite.com/"></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/sudoku.js"></script>
```

## 3D Yoga Poses

16 kids' yoga poses on a 3D figure you can turn and zoom, with a hold timer and breathing prompts. Demo: yoga-demo.html

```html
<div data-spiderclimbs-yoga></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/yoga.js"></script>
```

## Balloon Breathing

3D calm breathing game: in for 4, out for 4, and each calm breath floats a balloon into the sky. Demo: breathe-demo.html

```html
<div data-spiderclimbs-breathe></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/breathe.js"></script>
```

## Spider Code (spidercode.js)

Coding puzzle game for ages 6 to 10. Kids tap picture blocks (arrows, 🔁 repeat, “if 💧 above / else” and a ⭐ My move function) into a program, press Play and watch the spider climb the web. 40 levels in 5 worlds: steps in order, loops, fixing buggy programs, if / else and functions. Each level gives 1 to 3 stars (reach the top, catch every fly, use the fewest blocks), and 1 star unlocks the next level. Mistakes have no penalty; after 3 tries a 💡 hint appears. Play, Step, Speed and Reset buttons, sound effects made in code with a mute button. Progress is saved in the browser (no login). Teachers: hold the title for 3 seconds to open every level. Demo: spidercode-demo.html

```html
<div data-spiderclimbs-code></div>
<script src="https://cdn.jsdelivr.net/gh/avgogames/embedcode@main/spidercode.js" defer></script>
```

Options: `data-sound="off"` starts with sound off, `data-level="12"` opens straight into level 12 if it is unlocked, `data-fullscreen="off"` hides the full screen button. It is also the 🕷️ Spider Code tab in the games box (`data-tab="code"`).

# Back Lane Roller

A small 3D browser game about the old pastime of rolling a hoop with a stick, retold with a worn tire on a dusty country lane at sunset. Push the tire in rhythm to keep it upright and build speed, power up the hills and fly down them, steer around rocks, hay bales, crates, logs and crossing cows, and stay out of the muddy ditches on either side. Faster rolling multiplies your score.

- **Three tires to choose from:** a light cycle tire (the default), a scooter tire and a heavy car tire. Each handles differently and keeps its own best score.
- **No build step.** Plain HTML, CSS and JavaScript files: `index.html`, one stylesheet and eight small scripts. Open it straight from disk or host it anywhere static.
- **Built with [three.js](https://threejs.org/) r128**, loaded from a CDN.
- **Works on desktop and phones** with keyboard, mouse or touch.

---

## Contents

- [Play it](#play-it)
- [How to play](#how-to-play)
- [Game rules in detail](#game-rules-in-detail)
  - [Tires](#tires)
  - [Timed pushes](#timed-pushes)
  - [Score and multiplier](#score-and-multiplier)
  - [Hills](#hills)
  - [Cows](#cows)
  - [Sound](#sound)
- [Running locally](#running-locally)
- [Deploying](#deploying)
- [Project structure](#project-structure)
- [How the code is organised](#how-the-code-is-organised)
- [Tuning the game](#tuning-the-game)
- [Design system](#design-system)
- [Browser support and requirements](#browser-support-and-requirements)
- [Accessibility](#accessibility)
- [Known limitations](#known-limitations)
- [Testing checklist](#testing-checklist)

---

## Play it

Open `index.html` in a modern browser, or visit the GitHub Pages site once it is turned on (see [Deploying](#deploying)):

```
https://arunrao.github.io/tire/
```

## How to play

| Action | Keyboard | Touch / mouse |
|---|---|---|
| Choose a tire (on the start or end card) | `1` cycle, `2` scooter, `3` car; or `Tab` to the cards and use the arrow keys | Tap or click a tire card |
| Start or restart a run | `Enter`, or `Space` when nothing is focused | **Start rolling** / **Roll again** button |
| Push the tire | `Space`, `↑` or `W`. Time each press for a **Perfect**; hold for slow, steady pushes | **Push** button (same timing; hold for steady pushes), or tap the game view |
| Steer left | `←` or `A` | **‹** button (hold) |
| Steer right | `→` or `D` | **›** button (hold) |
| Sound on/off | `M` | Speaker button at the top right of the game |

**Goal:** score as many points as you can. Your score and current multiplier (×1, ×2 or ×3) are at the top left, and your best score is in the yellow chip next to it. The end-of-run card also shows how far you rolled, your perfect pushes and your best streak.

**Tips**

- **Push in rhythm.** After each push the stick swings back and returns to the tire. Push just as it lands, when the stick's tip glows yellow and the Push button gets a yellow ring, for a **Perfect**. Pressing too soon knocks the tire and costs speed, so mashing doesn't work.
- Holding Push gives slow, steady pushes. That's enough to keep rolling, but only timed pushes get you to ×3.
- The tire slows down on its own. When the speed bar turns red and reads **Push!**, push right away.
- **Hills:** going uphill drains speed fast, so push in rhythm before and during the climb. Downhill you speed up on your own, even past your normal top speed (the gauge turns yellow), which means a bigger multiplier and less time to react. Holding Push alone won't get you over the bigger hills.
- The faster you go, the more sharply you can steer, but obstacles arrive sooner.
- A yellow cattle-crossing sign means cows ahead. Watch for the **Moo!** bubble, and listen for the moo when sound is on: that cow is about to cross. Speed up to pass in front of it or ease off to let it cross, but don't slow down so much that the tire falls.
- The lane curves and slowly narrows the further you go. Look ahead and keep to the middle.
- Puddles don't end your run, but they slow you down sharply, so push again afterwards.

## Game rules in detail

### What ends a run

| Hazard | Result | Message shown |
|---|---|---|
| Rock | Crash | "Clipped a rock" |
| Hay bale | Crash | "Bounced off a hay bale" |
| Crate | Crash | "Ran into a crate" |
| Log (blocks about half the lane) | Crash | "Tripped over a log" |
| Cow (grazing or crossing) | Crash | "Ran into a cow" |
| Ditch (leaving the lane) | Crash | "Rolled into the ditch" |
| Too slow for 0.9 s (under 1.5, 1.3 or 1.1 m/s for the cycle, scooter or car tire) | Topples over | "Ran out of push and toppled" |
| Puddle | **Slows you down**; doesn't end the run | none |

After a crash the tire falls over, and a card shows your score, the cause, the distance rolled, your number of perfect pushes, your best streak and your best score.

### Tires

Pick a tire on the start card, or on the end card between runs. The tire rolling behind the card changes straight away, so you can see it. Your choice is remembered (`localStorage` key `blr-tire`). The **cycle tire** is the default.

| | Cycle tire | Scooter tire | Car tire |
|---|---|---|---|
| Look | Thin tire on a bare metal rim, no spokes | Small chunky tire on a bolted hub | Fat tire with deep treads |
| Picker ratings (pick-up, steering, toughness, glide; out of 5) | 5 · 5 · 2 · 2 | 3 · 3 · 3 · 3 | 2 · 2 · 5 · 5 |
| Push strength | ×1.15 | ×1 | ×0.85 |
| Rolling friction | ×1.15 | ×1 | **×0.7** |
| Steering | **×1.25** | ×1 | ×0.8 |
| Hill effect | ×0.9 | ×1 | ×1.12 |
| Perfect window | **0.46–0.70 s** | 0.48–0.68 s | 0.50–0.66 s |
| Wobbles below / "Push!" below | 3.8 / 4.0 m/s | 3.4 / 3.6 m/s | 3.0 / 3.2 m/s |
| Topples below (for 0.9 s) | 1.5 m/s | 1.3 m/s | 1.1 m/s |
| Sideways jolts | ×1.4 | ×1 | ×0.6 |
| Puddle drag | ×1.3 | ×1 | ×0.7 |
| Collision half-width | 0.12 m | 0.17 m | 0.22 m |

**What that feels like:**
- **Cycle tire:** fast to get going, nimble, forgiving to time, slim enough to squeeze past things. But it loses speed quickly, wobbles sooner, and puddles and bad pushes knock it about.
- **Car tire:** slow to get going and wide in turns, and hills are harder work going up and faster coming down. But once moving it glides. On a flat lane, coasting from full speed to a topple takes about 22 s, against about 14 s for the cycle tire and 16 s for the scooter.
- **Scooter tire:** behaves like the original tire.

Every tire uses the same rules for timing ratings, top speed and the multiplier, so scores are comparable in spirit. Best scores are still kept per tire (see [Scoring](#scoring)).

### Speed and pushing

- A run starts at **7.5 m/s**.
- How much a push adds depends on its timing (see [Timed pushes](#timed-pushes)). Presses less than 0.12 s apart are ignored.
- Top speed starts at **14 m/s** and rises by 1 m/s every 120 m, up to **23 m/s**.
- Friction removes about `0.75 + 0.035 × speed` m/s every second, times the tire's friction factor.
- Below the tire's wobble speed (3.4 m/s for the scooter tire) it starts to wobble visibly. Just above that, the speed gauge turns red and reads "Push!". See [Tires](#tires) for each tire's numbers.
- Every speed-adding push is multiplied by the tire's push strength.

### Timed pushes

Each push restarts the stick's swing. The stick pulls back for 0.18 s and returns to the tire at 0.5 s. What the next push does depends on the time since the last one. The table shows the scooter tire; the cycle tire's Perfect window is wider (0.46–0.70 s) and the car tire's narrower (0.50–0.66 s), with Good filling the gaps either side. Speed gains are before the tire's push factor.

| Time since last push | Rating | Speed change | Streak |
|---|---|---|---|
| under 0.34 s | **Too early** (red) | **−0.4 m/s**, and the tire jolts sideways | Reset |
| 0.34–0.48 s | **Good** | +2.4 m/s | Kept |
| **0.48–0.68 s** | **Perfect** (yellow; the stick tip glows) | **+3.2 m/s** | +1 |
| 0.68–0.95 s | **Good** | +2.4 m/s | Kept |
| over 0.95 s | Plain push (no label) | +2.2 m/s | Reset |
| Holding Push | Steady push, repeats every 0.9 s | +1.0 m/s | Reset |

On the flat, holding Push levels off around 9–10 m/s (×2), and it isn't enough to climb the bigger hills. Only timed pushes reach ×3 on the flat. Pushes never take you above the current top speed; only rolling downhill can (see [Hills](#hills)).

### Score and multiplier

- You earn points for every metre rolled, multiplied by your current multiplier:

  | Speed | Multiplier | Badge colour |
  |---|---|---|
  | under 8 m/s | ×1 | plain |
  | 8–13 m/s | ×2 | Meadow green |
  | 13 m/s and over | ×3 | Ember |

- Each Perfect also adds a bonus of `5 × streak × multiplier` points. The streak counts up to 10 for bonus purposes and is shown as "Perfect ×N".
- Scores are whole points, shown with thousands separators.

### Hills

- The lane is flat for the first **60 m**. Hills then grow smoothly until they reach full size at **400 m**.
- The height profile is two sine waves: one about 295 m long and up to 4.6 m tall, the other about 145 m long and up to 2.8 m tall. Together they make crests up to about **7 m** high and slopes up to about **10%**.
- The ground, ditches, verges, fence, trees, obstacles, cows, signs, dust, the stick and the camera all follow the height. The fields either side rise to 60% of the lane's height, so the lane runs over broad swells rather than ridges.
- **Physics:** every frame, speed changes by `−25 × slope` m/s². That's about **2.5 m/s²** on the steepest grades: uphill takes it away, downhill adds it.
  - Uphill, a steep grade plus rolling friction costs over **3 m/s every second**. Only Perfect and Good pushes keep you going.
  - Downhill can carry you up to **5 m/s past the current top speed**. The speed gauge then turns hay yellow, and the multiplier stays at ×3.
- The speed gauge's label reads **Uphill** or **Downhill** on slopes steeper than 3.5% ("Push!" takes priority when you're too slow).
- Crests hide what's beyond them for a moment, so expect obstacles to appear suddenly as you crest a hill.

### Cows

- From 110 m, each obstacle slot has a **16%** chance of being a cow crossing instead.
- A yellow **cattle-crossing sign** stands on the left verge **26 m** before every crossing.
- Cows graze facing along the lane, either in the left field or just inside the right-hand fence.
- When the tire comes within about **38–58 m**, the cow turns and walks across the lane. A **Moo!** bubble follows it while it's near the lane edge.
- They walk at **1.45–2.6 m/s**, getting faster with distance.
- About **30%** of cows stop in the middle of the lane to chew for **1.6 s** before carrying on. There is always room to pass on either side.
- After **600 m**, 30% of crossings bring a second cow 4.5 m behind the first, which starts later.
- Hitting a cow anywhere, grazing or crossing, ends the run.

### Sound

All sounds are made in the browser with the Web Audio API; there are no audio files.

| Sound | When |
|---|---|
| **Moo** | Plays at the moment a cow's "Moo!" bubble appears, once per cow. It's panned toward the cow's side of the screen and quieter for cows further away. |
| Push tock | Every push. Perfect pushes are brighter, with a chime that rises as your streak grows; Good is mid; Too early is a dull clunk; held pushes are soft. |
| Crash thud | When the run ends in a crash, topple or ditch. |

- **Sound is on by default.** Turn it off with the speaker button at the top right of the game or the `M` key. Your choice is saved in `localStorage` under `blr-sound`.
- Browsers only allow sound after you click, tap or press a key. The game creates no audio until then, so there's no blocked-audio warning, and the first moo you can hear comes after you've started playing.
- With sound off, no audio is created or played.

### Steering

- Sideways speed is `steer × (1.7 + 0.3 × speed)` m/s, so steering is stronger at speed.
- Steering input is smoothed, so the tire eases into turns and leans and turns slightly into them.

### The lane

- The centre line curves following two sine waves (amplitudes 7 m and 3 m, periods about 565 m and 232 m).
- The half-width starts at about **3.4 m** and narrows by 1 m every 1600 m down to a minimum of **2.15 m**, with a gentle ±0.35 m variation.
- You're in the ditch once the tire's centre is more than 0.62 m beyond the lane edge.

### Obstacles

- Obstacles are placed about 125 m ahead of the tire.
- The first 160 m only has rocks, bales, crates and puddles. Logs (and extra rocks) join after that. Cow crossings start at 110 m (see [Cows](#cows)).
- After 240 m there is a 20% chance of a **pair**: a bale on one side and a rock on the other, leaving a gap in the middle.
- The gap between obstacles starts at 13–26 m and shrinks by up to 45% by 3500 m, never going below 9 m.

### Scoring

- See [Score and multiplier](#score-and-multiplier).
- **Each tire has its own best score**, saved in the browser's `localStorage` as `blr-best-cycle`, `blr-best-scooter` and `blr-best-car`. The yellow **Best** chip and the end card show the best for the tire you've picked. Scores are per browser and per device; there is no online leaderboard.
- A best score saved before tires existed (key `blr-best-score`) was made with the car tire's model, so on first load it moves to `blr-best-car`, keeping whichever is higher, and the old key is removed. Earlier still, a best *distance* was saved under `blr-best`; that's no longer used.

## Running locally

No install or build is needed. Either:

1. **Open the file directly.** Double-click `index.html`. This works in all major browsers because the scripts are classic `<script>` files, not JavaScript modules, which browsers refuse to load from disk.
2. **Serve the folder**, which is closer to how it behaves when hosted:

   ```sh
   # Python 3
   python3 -m http.server 8000
   # or Node.js
   npx serve .
   ```

   Then open <http://localhost:8000>.

An internet connection is needed for three.js (cdnjs.cloudflare.com) and the fonts (fonts.googleapis.com). Without fonts the page falls back to system fonts. Without three.js the game area shows "Could not load the 3D library".

## Deploying

The site is a handful of static files (`index.html`, `css/`, `js/`), so any static host works. Always upload them together, keeping the folders.

### GitHub Pages (this repo)

1. On GitHub, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Source: Deploy from a branch**.
3. Choose branch **`main`**, folder **`/ (root)`**, and click **Save**.
4. After a minute or so the game is live at `https://arunrao.github.io/tire/`.

The empty `.nojekyll` file tells Pages to serve files as they are, without running Jekyll. GitHub Pages on a free plan needs the repository to be **public**.

### itch.io (good for playtesting)

1. Zip the game with its folders, from the repository root: `zip -r back-lane-roller.zip index.html css js`. `index.html` must be at the top level of the zip.
2. On itch.io, create a new project and set **Kind of project** to **HTML**.
3. Upload the zip and tick **This file will be played in the browser**.
4. Set the embed size to about **1000 × 900**, or turn on **Mobile friendly**.
5. To limit who can play, set **Visibility** to **Draft** or **Restricted** and share the secret URL or invite testers.

### Netlify, Cloudflare Pages or Vercel

- **Netlify Drop:** drag the project folder onto <https://app.netlify.com/drop>.
- **Cloudflare Pages / Vercel:** connect this repository, leave the build command empty and set the output directory to the repository root.

## Project structure

```
.
├── index.html        Page markup: header, game stage, HUD, touch pad, Lane kit section
├── css/
│   └── style.css     Design tokens and all styles (light/dark, phone layout)
├── js/
│   ├── kit.js        $ helper, Lane kit content, and the loader for the game scripts
│   ├── scene.js      Renderer, sky, fog, lights, colour table, backdrop
│   ├── world.js      Lane shape and height, ground strips, trees and fence
│   ├── tires.js      Tire data: names, ratings, physics factors, icons, card markup
│   ├── tire.js       The three tire models, stick, tip and hand
│   ├── hazards.js    Obstacles, cows and crossing signs
│   ├── audio.js      Synthesized sounds and the sound toggle
│   └── game.js       State, pushes and scoring, input, main loop, HUD, start-up
├── docs/
│   └── DESIGN.md     The design system: colour, type, components, sound, motion
├── README.md         This file
├── .gitignore        Files kept out of git (OS files, editor folders, builds, zips, env files)
└── .nojekyll         Tells GitHub Pages not to run Jekyll
```

## How the code is organised

**Loading.** `index.html` loads Google Fonts and `css/style.css` in the head. At the end of the body it loads three.js r128 from cdnjs, then `js/tires.js` (tire data, no three.js needed) and `js/kit.js`. `kit.js` fills in the Lane kit section, including the tire cards, which works even without three.js. Then it checks for three.js:

- if it's missing, the game area shows "Could not load the 3D library";
- otherwise it adds the six game scripts with `async = false`, so they run in a fixed order: **scene → world → tire → hazards → audio → game**.

**Shared scope.** The scripts are classic scripts, not modules, so their top-level `const`, `let` and `function` names are shared. Each file can use names defined in the files before it, and each file's header comment lists what it uses. Function declarations also appear on `window`; nothing else does. Keep names distinct across files, because a duplicate top-level `const` or `let` stops the page with an error.

**`css/style.css`** opens with a short design brief comment. Then come the design tokens in `:root` (colours, radii, the press shadow, font stacks) and the styles for the page, HUD, overlay card, buttons, touch pad, timing pop-up, Moo bubble, sound button and Lane kit. It has light and dark themes via `light-dark()` and `data-theme`, and a phone layout below 600 px.

**`index.html` markup:**
- the header
- the game "stage": canvas, HUD with score and multiplier, speed gauge and sound button `#snd`, the timing pop-up `#pop`, the cow bubble `#moo` and the overlay card
- the touch pad and a keyboard hint
- the **Lane kit** section documenting the design system

**`js/kit.js`:** the `$` helper, the Lane kit arrays (`SW` colours, `PC` pieces, `TK` shape tokens, `MO` motion) rendered into the page, and the loader.

**`js/scene.js`:**
- a renderer with soft shadows, warm fog, a gradient sky texture, and a hemisphere light plus a low sun
- the colour table `C` and the material helper `ph()`
- a backdrop of hills and a sun disc that follows the camera, over a base field

**`js/world.js`:**
- **The lane:** `cx(s)` gives the lane's centre, `hw(s)` its half-width and `elev(s)` its height at distance `s`. `slope(s)` is the rise per metre, and `GRAV` is how strongly slopes change speed. `groundY(s, offset)` is the ground height to one side.
- **The ground:** 6 recycled strips (`chunks`, filled by `fill()`), each 40 m long with a 19-point cross-section: distant field, meadow, ditch, verge, wheel ruts and the grassy crown, with vertex colours. Each point follows the lane's height, 60% of it, or a fixed height, so the lane sits on broad swells.
- **Scenery:** 44 pooled trees (round and poplar) and 70 fence posts with rails that follow the slope, moved ahead as you pass them.

**`js/tires.js`** (loaded directly by `index.html`, before `kit.js`):
- `TIRES` lists the three tires. Each has its name, description, picker ratings (`stats`) and physics factors (`R`, `half`, `hit`, `push`, `fric`, `steer`, `grav`, `slowV`, `topV`, `pw`, `jolt`, `puddle`). The comment at the top of the file explains each one.
- `tireById()` looks a tire up by id.
- Each tire's side-view SVG icon is built here.
- `tireCard()` makes the card markup: a radio button for the game's picker, or a static card with the description for the Lane kit.

**`js/tire.js`:**
- The tire is three nested groups for heading, lean and spin (`yawG → leanG → spinG`). All three models hang off `spinG`:
  - car: a fat torus with sidewall rings and 20 tread blocks
  - scooter: a small torus on a metal hub with five bolts and 16 treads
  - cycle: a thin torus on a bare metal rim with a valve
- `showTire(id)` makes one model visible and sets `tire` (the current `TIRES` entry) and `R` (its rolling radius).
- The stick is a cylinder drawn each frame from the hand to the back of the tire. Its tip glows during the Perfect window.

**`js/hazards.js`:**
- **Obstacles:** shared geometry and materials per type (`OB`), created by `spawn()` and removed once behind the camera.
- **Cows and signs:**
  - `makeCow()` builds a low-poly cow: body, patches, head with muzzle, ears and horns, tail, four swinging legs.
  - `spawnCows()` places a crossing sign and one or two cows.
  - `updateCows()` moves each cow through `graze → walk → (stop) → walk → done`. It animates legs, head and tail, follows the ditch's dip and the hills, and removes cows once passed.
  - `cowHit()` gives each cow's collision box, which depends on whether it faces along or across the lane.

**`js/audio.js`:**
- `audio()` creates the Web Audio context only after a click or key press (`arm()`) and only when sound is on.
- `moo()` is two detuned sawtooth oscillators with a pitch glide, vibrato and a sweeping low-pass filter, panned in stereo.
- `tock()` makes the push sounds and `thud()` the crash, a burst of low-passed noise.
- `setSnd()` toggles sound and remembers the choice. The M key and the speaker button call it.

**`js/game.js`:**
- **Dust puffs:** a pool of 26 small particles.
- **State:** `st` is `'title'` (attract mode with autopilot that also dodges cows), `'play'` or `'crash'`. `reset()`, `start()`, `push()`, `crash()` and `endCard()` move between states.
- **Tire picker and bests:** `chooseTire(id)` shows the tire, ticks its card, shows its description, switches the Best chip to that tire's best (`bests`), and remembers the choice. The picker's change event and the 1–3 keys call it. `boot()` restores the saved tire.
- **Timing:** `since` is the time since the last push. `push(auto)` rates it against the tire's Perfect window `tire.pw`, updates `streak`, `perfects`, `topStreak` and `score`, plays a tock, and calls `pop()` to show the rating.
- **Input:** keyboard map `KM`, hold-to-press touch buttons, and tap on the canvas to push.
- **Main loop (`frame`):**
  - physics (friction, then gravity on slopes, both scaled by the tire), score and multiplier, and collisions with obstacles and cows (using the tire's `hit` width)
  - spawning, recycling and cows
  - camera, sun and shadow following, and the stick pose
  - the Moo bubble: a cow's position projected to the screen, which also triggers that cow's moo
  - HUD updates
- **Start-up:** `boot()`. Inside Claude's artifact viewer, the best score survives page updates through `window.claude.hot`; elsewhere those calls do nothing.

## Tuning the game

The main values to change. **File** is the file under `js/`; **Where** is the function or variable to look for.

| What | File | Where | Default |
|---|---|---|---|
| Starting speed | game.js | `reset()` | `7.5` (play), `6` (attract) |
| Tire handling (all per tire) | tires.js | `TIRES` | see [Tires](#tires) |
| Perfect window | tires.js | `pw` in `TIRES` | cycle `[0.46, 0.70]`, scooter `[0.48, 0.68]`, car `[0.50, 0.66]` s |
| Push strengths | game.js | `push()` | Perfect `+3.2`, Good `+2.4`, plain `+2.2`, too early `−0.4`, held `+1.0` m/s |
| Push cooldown | game.js | `push()` | `0.12` s (tapped), `0.9` s (held) |
| Multiplier thresholds | game.js | main loop, `mult=` | `8` and `13` m/s |
| Perfect bonus | game.js | `push()` | `5 × min(streak, 10) × mult` |
| Hill size and shape | world.js | `elev(s)` | flat to 60 m, full size by 400 m; sines of 2.3 m / 47 and 1.4 m / 23 |
| Hill strength | world.js | `GRAV` | `25` m/s² per unit of slope |
| Downhill speed allowance | game.js | main loop | `vmax() + 5` m/s |
| Cow chance / start | hazards.js | `spawn()` | `16%` from `110` m |
| Cow trigger distance | hazards.js | `addCow()` | `38–58` m |
| Cow speed | hazards.js | `addCow()` | `1.45 + min(0.8, s/1500) + 0–0.35` m/s |
| Cow stops mid-lane | hazards.js | `addCow()` | `30%` chance, `1.6` s |
| Second cow | hazards.js | `spawnCows()` | `30%` after `600` m |
| Moo volume | game.js | moo bubble code | `max(0.35, 1 − distance/80)` |
| Master volume | audio.js | `audio()` | `0.7` |
| Top speed curve | game.js | `vmax()` | `min(23, 14 + s/120)` |
| Friction | game.js | main loop, `play` branch | `0.75 + 0.035 × v` |
| Topple threshold | tires.js / game.js | `topV` in `TIRES`; main loop | under `topV` (1.5 / 1.3 / 1.1 m/s) for `0.9` s |
| Steering strength | game.js | main loop | `(1.7 + 0.3 × v) × tire.steer` |
| Lane curve | world.js | `cx(s)` | sines of 7 m / 90 and 3 m / 37 |
| Lane width | world.js | `hw(s)` | `max(2.15, 3.4 − s/1600) ± 0.35` |
| Ditch margin | game.js | main loop | `0.62` m beyond the edge |
| Obstacle mix and pairs | hazards.js | `spawn()` | see [Obstacles](#obstacles) |
| Obstacle spacing | game.js | main loop, `while(s+125>next)` | `max(9, (13–26) × (1 − min(.45, s/3500)))` |
| Fog distance | scene.js | `scene.fog` | 55 → 175 m |
| Camera field of view | game.js | `ResizeObserver` | 60°, or 72° when taller than wide |

## Design system

The game and its page share one small design system, the **Lane kit**. It is shown at the bottom of the page and written up in [`docs/DESIGN.md`](docs/DESIGN.md). In short:

- **Colour:** Sky, Haze, Meadow, Dust, Mud, Rubber, Ember and Hay. Mud always means danger, Ember means "push", a warning or ×3, Meadow marks ×2, and Hay marks Perfect pushes, the crossing sign and the best score.
- **Type:** *Lilita One* for titles and numbers, *Nunito* for labels and text.
- **Components:** toy-like buttons with a hard 4 px "press" shadow that drop 3 px when pressed, round HUD chips with a multiplier badge, a speed gauge, the timing pop-up and the cow's speech bubble.

## Browser support and requirements

- Needs **WebGL**. Tested in current Chromium; Firefox, Safari (macOS and iOS) and Chrome on Android should work, since only widely supported web features are used.
- CSS `light-dark()` and `color-mix()` need a 2024-or-later browser. Older browsers still run the game but may show the page housing in default colours.
- Pixel ratio is capped at 2 and the shadow map is 1024 px, to keep phones smooth.

## Accessibility

- All controls are real `<button>`s with visible focus rings; the steering buttons have `aria-label`s.
- Touch targets are at least 48 px, and the touch keys are 64 px tall.
- Under `prefers-reduced-motion`, the interface animations (card rise, gauge bob, timing pop-up movement) turn off. The 3D scene still moves, since movement is the game.
- Timing ratings are announced through an `aria-live` region, but the game itself relies on sight, and there is no audio or screen-reader play mode.
- Holding Push is a lower-skill way to keep rolling for players who find timing hard.

## Known limitations

- No music, and there's no volume slider: sound is simply on or off.
- Sound starts only after your first click, tap or key press, as browsers require.
- Best score is stored only in each browser; there is no online leaderboard.
- Needs network access on first load for three.js and the fonts.
- No pause button. Switching tabs pauses rendering, and the game picks up where it left off.
- Obstacles are placed at random, so rare layouts can be very tight on a narrow stretch.

## Testing checklist

Before sharing a new version, check:

- [ ] The page works both opened straight from disk and served over HTTP (e.g. `python3 -m http.server`), with no console errors and no failed requests for `css/` or `js/` files.
- [ ] The attract mode rolls behind the start card with no console errors.
- [ ] **Start rolling** starts a run; Space, ↑ and the Push button all push.
- [ ] Pushing as the stick tip glows gives "Perfect", and repeated Perfects count up ("Perfect ×3").
- [ ] Pressing quickly gives "Too early" and slows the tire; mashing can't reach ×2.
- [ ] Holding Push keeps the tire rolling at about ×2; the gauge turns red just above the tire's wobble speed.
- [ ] The start card shows three tire cards with the cycle tire selected; clicking a card, pressing 1–3, or using the arrow keys on a focused card switches tire, and the tire behind the card changes.
- [ ] The chosen tire is remembered after a reload; each tire shows its own Best, on the chip and on the end card.
- [ ] The tires feel different: the cycle tire turns sharply but slows fast; the car tire is slow to start but coasts far.
- [ ] At 1100 px wide the card sits left with the tire visible beside it; at 720 px and on a phone the whole card, including the Start button, fits inside the game frame.
- [ ] The multiplier badge shows ×1, ×2 (green) and ×3 (red) as speed rises, and the score climbs faster at higher multipliers.
- [ ] A cattle-crossing sign appears before each cow; the cow turns and crosses with a "Moo!" bubble; some stop mid-lane.
- [ ] Hitting a cow ends the run with "Ran into a cow".
- [ ] With sound on, the moo plays as the "Moo!" bubble appears, from the cow's side; with sound off (button or `M`), there's no sound at all, and the choice survives a reload.
- [ ] Push tocks, the Perfect chime and the crash thud play with sound on.
- [ ] After about 200 m the lane climbs and dips; the gauge reads "Uphill" and "Downhill".
- [ ] Climbs slow the tire noticeably unless you push in rhythm; holding Push alone stalls on a big hill.
- [ ] Coasting downhill speeds the tire up, and it can pass top speed (yellow gauge).
- [ ] Trees, fence, obstacles, cows and signs sit on the ground on hills, with none floating or buried.
- [ ] Letting the tire slow down makes it topple, with the message "Ran out of push and toppled".
- [ ] Each obstacle type ends the run with its own message, and puddles only slow the tire.
- [ ] Steering off the lane drops the tire into the ditch.
- [ ] The end card shows score, cause, distance, perfect pushes and best streak; a new best updates the yellow chip and survives a page reload.
- [ ] Phone layout (about 390 px wide): HUD, card and touch pad all fit, with no sideways scroll.
- [ ] Light and dark system themes both read well.

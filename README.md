# Back Lane Roller

A small 3D browser game about the old pastime of rolling a hoop with a stick, retold with a worn tire on a dusty country lane at sunset. Push the tire to keep it upright, steer around rocks, hay bales, crates and logs, and stay out of the muddy ditches on either side.

- **Single file.** The whole game is `index.html`: HTML, CSS and JavaScript, with no build step.
- **Built with [three.js](https://threejs.org/) r128**, loaded from a CDN.
- **Works on desktop and phones** with keyboard, mouse or touch.

---

## Contents

- [Play it](#play-it)
- [How to play](#how-to-play)
- [Game rules in detail](#game-rules-in-detail)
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
| Start or restart a run | `Enter`, or `Space` when nothing is focused | **Start rolling** / **Roll again** button |
| Push the tire | `Space`, `↑` or `W` (hold to keep pushing) | **Push** button (hold to keep pushing), or tap the game view |
| Steer left | `←` or `A` | **‹** button (hold) |
| Steer right | `→` or `D` | **›** button (hold) |

**Goal:** roll as far as you can. Your distance is shown in metres at the top left, and your best distance is in the yellow chip next to it.

**Tips**

- The tire slows down on its own. Push regularly; when the speed bar turns red and reads **Push!**, push right away.
- The faster you go, the more sharply you can steer, but obstacles arrive sooner.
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
| Ditch (leaving the lane) | Crash | "Rolled into the ditch" |
| Too slow (under 1.3 m/s for 0.9 s) | Topples over | "Ran out of push and toppled" |
| Puddle | **Slows you down**; doesn't end the run | none |

After a crash the tire falls over, and a card shows the distance, the cause and your best score.

### Speed and pushing

- A run starts at **7.5 m/s**.
- Each push adds **2.7 m/s**, at most one push every **0.24 s**. Holding Push repeats automatically.
- Top speed starts at **14 m/s** and rises by 1 m/s every 120 m, up to **23 m/s**.
- Friction removes about `0.75 + 0.035 × speed` m/s every second.
- Below **3.4 m/s** the tire starts to wobble visibly. Below **3.6 m/s** the speed gauge turns red and reads "Push!".

### Steering

- Sideways speed is `steer × (1.7 + 0.3 × speed)` m/s, so steering is stronger at speed.
- Steering input is smoothed, so the tire eases into turns and leans and turns slightly into them.

### The lane

- The centre line curves following two sine waves (amplitudes 7 m and 3 m, periods about 565 m and 232 m).
- The half-width starts at about **3.4 m** and narrows by 1 m every 1600 m down to a minimum of **2.15 m**, with a gentle ±0.35 m variation.
- You're in the ditch once the tire's centre is more than 0.62 m beyond the lane edge.

### Obstacles

- Obstacles are placed about 125 m ahead of the tire.
- The first 160 m only has rocks, bales, crates and puddles. Logs (and extra rocks) join after that.
- After 240 m there is a 20% chance of a **pair**: a bale on one side and a rock on the other, leaving a gap in the middle.
- The gap between obstacles starts at 13–26 m and shrinks by up to 45% by 3500 m, never going below 9 m.

### Scoring

- Score is whole metres travelled.
- The best score is saved in the browser's `localStorage` under the key `blr-best`. It is per browser and per device, and there is no online leaderboard.

## Running locally

No install or build is needed. Either:

1. **Open the file directly.** Double-click `index.html`. This works in all major browsers because the game loads nothing from relative paths.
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

The site is a single static file, so any static host works.

### GitHub Pages (this repo)

1. On GitHub, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Source: Deploy from a branch**.
3. Choose branch **`main`**, folder **`/ (root)`**, and click **Save**.
4. After a minute or so the game is live at `https://arunrao.github.io/tire/`.

The empty `.nojekyll` file tells Pages to serve files as they are, without running Jekyll. GitHub Pages on a free plan needs the repository to be **public**.

### itch.io (good for playtesting)

1. Zip the game file: `zip back-lane-roller.zip index.html`.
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
├── index.html        The whole game: markup, styles, game code and design kit
├── docs/
│   └── DESIGN.md     The design system: colour, type, components, motion
├── README.md         This file
├── .gitignore        Files kept out of git (OS files, editor folders, builds, zips)
└── .nojekyll         Tells GitHub Pages not to run Jekyll
```

## How the code is organised

Everything lives in `index.html`, in this order:

1. **`<style>`** opens with a short design brief comment, then the design tokens in `:root` (colours, radii, the press shadow and font stacks), then the page, HUD, overlay card, buttons, touch pad and design-kit styles. It includes light and dark themes via `light-dark()` and `data-theme`, and a phone layout below 600 px.
2. **Markup:** header, the game "stage" (canvas, HUD, overlay card), the touch pad, a keyboard hint, and the **Lane kit** section documenting the design system.
3. **three.js** is loaded from cdnjs (r128).
4. **Game script**, wrapped in a block `{ … }` so nothing leaks to the global scope:
   - **Design kit content:** arrays (`SW`, `PC`, `TK`, `MO`) rendered into the Lane kit section.
   - **Scene setup:** renderer with soft shadows, warm fog, a gradient sky texture, hemisphere light plus a low sun, and a backdrop of hills and a sun disc that follows the camera.
   - **The lane:** `cx(s)` gives the lane's centre and `hw(s)` its half-width at distance `s`. The ground is 6 recycled strips (`chunks`), each 40 m long with a 17-point cross-section: meadow, ditch, verge, wheel ruts and the grassy crown, with vertex colours.
   - **Scenery:** 44 pooled trees (round and poplar) and 70 fence posts with rails, moved ahead as you pass them.
   - **The tire:** three nested groups for heading, lean and spin. Its body is a torus with sidewall rings and 20 tread blocks.
   - **The stick and hand:** a cylinder drawn from the hand to the back of the tire each frame, which lunges forward on a push.
   - **Obstacles:** shared geometry and materials per type (`OB`), created by `spawn()` and removed once behind the camera.
   - **Dust puffs:** a pool of 26 small particles.
   - **State:** `st` is `'title'` (attract mode with autopilot), `'play'` or `'crash'`. `reset()`, `start()`, `push()`, `crash()` and `endCard()` move between states.
   - **Input:** keyboard map `KM`, hold-to-press touch buttons, and tap on the canvas to push.
   - **Main loop (`frame`):** physics, collisions, spawning, recycling, camera, sun and shadow following, stick pose and HUD updates.
5. **Hot reload hooks:** when running inside Claude's artifact viewer, the best score survives page updates through `window.claude.hot`. Elsewhere these calls do nothing.

## Tuning the game

The main values to change, all in `index.html`:

| What | Where | Default |
|---|---|---|
| Starting speed | `reset()` | `7.5` (play), `6` (attract) |
| Push strength / cooldown | `push()` | `+2.7` m/s, `0.24` s |
| Top speed curve | `vmax()` | `min(23, 14 + s/120)` |
| Friction | main loop, `play` branch | `0.75 + 0.035 × v` |
| Topple threshold | main loop | under `1.3` m/s for `0.9` s |
| Steering strength | main loop | `1.7 + 0.3 × v` |
| Lane curve | `cx(s)` | sines of 7 m / 90 and 3 m / 37 |
| Lane width | `hw(s)` | `max(2.15, 3.4 − s/1600) ± 0.35` |
| Ditch margin | main loop | `0.62` m beyond the edge |
| Obstacle mix and pairs | `spawn()` | see [Obstacles](#obstacles) |
| Obstacle spacing | main loop, `while(s+125>next)` | `max(9, (13–26) × (1 − min(.45, s/3500)))` |
| Fog distance | `scene.fog` | 55 → 175 m |
| Camera field of view | `ResizeObserver` | 60°, or 72° when taller than wide |

## Design system

The game and its page share one small design system, the **Lane kit**. It is shown at the bottom of the page and written up in [`docs/DESIGN.md`](docs/DESIGN.md). In short:

- **Colour:** Sky, Haze, Meadow, Dust, Mud, Rubber, Ember and Hay. Mud always means danger, Ember means "push" or a warning, and Hay marks the best score.
- **Type:** *Lilita One* for titles and numbers, *Nunito* for labels and text.
- **Components:** toy-like buttons with a hard 4 px "press" shadow that drop 3 px when pressed, round HUD chips and a speed gauge.

## Browser support and requirements

- Needs **WebGL**. Tested in current Chromium; Firefox, Safari (macOS and iOS) and Chrome on Android should work, since only widely supported web features are used.
- CSS `light-dark()` and `color-mix()` need a 2024-or-later browser. Older browsers still run the game but may show the page housing in default colours.
- Pixel ratio is capped at 2 and the shadow map is 1024 px, to keep phones smooth.

## Accessibility

- All controls are real `<button>`s with visible focus rings; the steering buttons have `aria-label`s.
- Touch targets are at least 48 px, and the touch keys are 64 px tall.
- Under `prefers-reduced-motion`, the interface animations (card rise, gauge bob) turn off. The 3D scene still moves, since movement is the game.
- The game itself relies on sight, and there is no audio or screen-reader play mode.

## Known limitations

- No sound.
- Best score is stored only in each browser; there is no online leaderboard.
- Needs network access on first load for three.js and the fonts.
- No pause button. Switching tabs pauses rendering, and the game picks up where it left off.
- Obstacles are placed at random, so rare layouts can be very tight on a narrow stretch.

## Testing checklist

Before sharing a new version, check:

- [ ] The attract mode rolls behind the start card with no console errors.
- [ ] **Start rolling** starts a run; Space, ↑ and the Push button all push.
- [ ] Holding Push keeps pushing; the gauge turns red under about 3.6 m/s.
- [ ] Letting the tire slow down makes it topple, with the message "Ran out of push and toppled".
- [ ] Each obstacle type ends the run with its own message, and puddles only slow the tire.
- [ ] Steering off the lane drops the tire into the ditch.
- [ ] A new best score updates the yellow chip and survives a page reload.
- [ ] Phone layout (about 390 px wide): HUD, card and touch pad all fit, with no sideways scroll.
- [ ] Light and dark system themes both read well.

# Back Lane Roller

A small 3D browser game about the old pastime of rolling a hoop with a stick, retold with a worn tire. Push the tire in rhythm to keep it upright and build speed, steer around whatever is in the way, and stay off the edges. Faster rolling multiplies your score.

- **Three worlds:**
  - a dusty **country lane** at sunset, with hills, hay bales, logs, crossing cows and muddy ditches;
  - a **Mumbai gully** at dusk, a flat, narrow street between old chawl buildings, with water drums, gas cylinders, fruit carts, potholes, street dogs and autorickshaws;
  - a **Manila street** after the rain, between sari-sari stores and corrugated-sheet houses under tangled wires and fiesta bunting, with jeepneys, tricycles, roosters darting across, fishball carts and floods.
- **Cheeky street commentary:** the neighbours shout lines like *"Abey, gir gaya!"* in Bambaiya (Mumbai street Hindi) or *"Ay, nako! Natumba!"* in Manila's Taglish, shown in a speech bubble with an English translation. Every line is voiced, in two voices per city made with ElevenLabs and shipped with the game.

- **Three tires to choose from:** a light cycle tire (the default), a scooter tire and a heavy car tire. Each handles differently and keeps its own best score in each world.
- **Arcade high scores:** a top-10 table with 3-letter initials for every world and tire, kept in your browser like an arcade cabinet's, and **challenge links** that send a score to a friend to beat. No server and no database.
- **No build step.** Plain HTML, CSS and JavaScript files: `index.html`, one stylesheet and fourteen small scripts. Open it straight from disk or host it anywhere static.
- **Built with [three.js](https://threejs.org/) r128**, loaded from a CDN.
- **Works on desktop and phones** with keyboard, mouse or touch.

---

## Contents

- [Play it](#play-it)
- [How to play](#how-to-play)
  - [High scores and challenges](#high-scores-and-challenges)
- [Game rules in detail](#game-rules-in-detail)
  - [Worlds](#worlds)
  - [Tires](#tires)
  - [Timed pushes](#timed-pushes)
  - [Score and multiplier](#score-and-multiplier)
  - [Hills](#hills)
  - [Cows](#cows)
  - [Sound](#sound)
  - [Voice lines](#voice-lines)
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
- [Credits](#credits)
- [License](#license)

---

## Play it

Open `index.html` in a modern browser, or visit the GitHub Pages site once it is turned on (see [Deploying](#deploying)):

```
https://arunrao.github.io/tire/
```

## How to play

| Action | Keyboard | Touch / mouse |
|---|---|---|
| Choose a world (on the start or end card) | `G` steps through them; or `Tab` to the world buttons and use the arrow keys | Tap **Country**, **Mumbai** or **Manila** |
| Choose a tire (on the start or end card) | `1` cycle, `2` scooter, `3` car; or `Tab` to the cards and use the arrow keys | Tap or click a tire card |
| Start or restart a run | `Enter`, or `Space` when nothing is focused (once the card is showing) | **Start rolling** / **Roll again** button |
| Push the tire | `Space`, `↑` or `W`. Time each press for a **Perfect**; hold for slow, steady pushes | **Push** button (same timing; hold for steady pushes), or tap the game view |
| Steer left | `←` or `A` | **‹** button (hold) |
| Steer right | `→` or `D` | **›** button (hold) |
| Sound on/off | `M` | Speaker button at the top right of the game |
| Enter your initials (end card) | Type up to 3 letters, then `Enter` to move on to **Roll again** | Tap the initials box and type |
| Challenge a friend (end card) | **Challenge a friend** copies a link | **Challenge** opens the share sheet |

**Goal:** score as many points as you can. Your score and current multiplier (×1, ×2 or ×3) are at the top left, and your best score is in the yellow chip next to it. The end-of-run card also shows how far you rolled, your perfect pushes and your best streak.

### High scores and challenges

- **Top scores:** every world and tire has its own top-10 table, like an arcade cabinet's. If a run makes the table, the end card says **New high score!** and your row is highlighted. Type up to three letters (A to Z) to sign it. The game remembers your initials and uses them for your next scores, so you only type them once. The card shows the top 3 (top 5 on tall screens), plus your row if it's lower down.
- The tables are kept only in this browser (in `localStorage`), so everyone playing on the same device shares them, as on an arcade machine. Clearing site data clears them. A best score from before the tables existed shows as `???` at the top.
- **Challenge a friend:** after any run, **Challenge a friend** makes a link with your initials, score, world and tire (`…/tire/#c=ARU-12345-gully-cycle-k3f9`). On a phone it opens the share sheet; on a computer it copies the link. Your friend's game opens in the same world with the same tire, reading "ARU challenges you", and the end card tells them whether they beat it and by how much.
- **A challenge is only a score to beat.** Anyone can edit a link, so a challenge never goes into anyone's high-score table. The code at the end of the link makes a hand-edited link get ignored, but it isn't a signature: someone who reads the code can still make a fake one. A friend's link is a dare, not proof.

**Tips**

- **Push in rhythm.** After each push the stick swings back and returns to the tire. Push just as it lands, when the stick's tip glows yellow and the Push button gets a yellow ring, for a **Perfect**. Pressing too soon knocks the tire and costs speed, so mashing doesn't work.
- Holding Push gives slow, steady pushes. That's enough to keep rolling, but only timed pushes get you to ×3.
- The tire slows down on its own. When the speed bar turns red and reads **Push!**, push right away.
- **Hills:** going uphill drains speed fast, so push in rhythm before and during the climb. Downhill you speed up on your own, even past your normal top speed (the gauge turns yellow), which means a bigger multiplier and less time to react. Holding Push alone won't get you over the bigger hills.
- The faster you go, the more sharply you can steer, but obstacles arrive sooner.
- A yellow cattle-crossing sign means cows ahead. Watch for the **Moo!** bubble, and listen for the moo when sound is on: that cow is about to cross. Speed up to pass in front of it or ease off to let it cross, but don't slow down so much that the tire falls.
- The lane curves and slowly narrows the further you go. Look ahead and keep to the middle.
- Puddles don't end your run, but they slow you down sharply, so push again afterwards.
- **In the gully** there are no hills or cows, but the street is narrower, and the kerb and open gutter are close on both sides. A fruit cart blocks half the street. The road is broken: **steer round the big potholes** (the ones with a red rag on a stick), which end the run. Pebbles, small potholes and speed breakers only jolt and slow you, and a breaker at speed throws the tire up, so push again after each one.
- **Autorickshaws** in the gully keep to the right half of the street as you see it (Mumbai traffic keeps left). **Keep left** when you hear a "Pom pom!": an auto is coming up behind you, and it waits, honking and yelling, until you make room. Oncoming autos stop if you're in their way, but running into one ends the run.
- **Street dogs** in the gully wake up and chase you, lunging with a "Bhow!". A nip slows you and knocks you sideways but never ends the run. Go faster than the dog to leave it behind, or steer away as it lunges.
- **In Manila** the street works the same way, with its own traffic and hazards. **Jeepneys** (long and wide, "Beep beep!") and **tricycles** come towards you on the right; tricycles also overtake ("Meep meep!"), so keep left. **Roosters** dash across in front of you: hitting one costs speed but never ends the run. **Floods** cover most of the street, leaving a dry strip along one kerb; rolling through slows you down with a splash. Stacked crates and fishball carts end the run, and the dogs, potholes and humps are here too.

## Game rules in detail

### What ends a run

| Hazard | Result | Message shown |
|---|---|---|
| Rock | Crash | "Clipped a rock" |
| Hay bale | Crash | "Bounced off a hay bale" |
| Crate | Crash | "Ran into a crate" |
| Log (blocks about half the lane) | Crash | "Tripped over a log" |
| Cow (grazing or crossing) | Crash | "Ran into a cow" |
| Ditch (leaving the country lane) | Crash | "Rolled into the ditch" |
| Water drum (cities) | Crash | "Banged into a water drum" |
| Gas cylinder (cities) | Crash | "Clanged into a gas cylinder" |
| Fruit cart (Mumbai; blocks about half the street) | Crash | "Ran into a fruit cart" |
| Big pothole (cities; a red rag on a stick marks it) | Falls in | "Fell into a pothole" |
| Oncoming autorickshaw (Mumbai) | Crash | "Ran into an auto" |
| Oncoming jeepney or tricycle (Manila) | Crash | "Ran into a jeepney", "Ran into a tricycle" |
| Stack of crates (Manila) | Crash | "Ran into a stack of crates" |
| Fishball cart (Manila; stands at one side) | Crash | "Ran into a fishball cart" |
| Gutter (leaving a city street) | Crash | "Rolled into the gutter" |
| Pebbles, small pothole, speed breaker (cities) | **Jolt and slow you**; don't end the run | none |
| Steering into an overtaking auto or tricycle | **Knocks you sideways and costs 25% of your speed**; doesn't end the run | "Bump!" pop-up |
| Rooster (Manila) | **Costs 1.4 m/s and knocks you sideways** (× the tire's jolt factor); doesn't end the run | "Squawk!" pop-up |
| Flood (Manila) | **Costs 28% of your speed** (× the tire's puddle factor: about 36% for the cycle tire, 20% for the car); doesn't end the run | none |
| Street dog nip (cities) | **Slows you and knocks you sideways**; doesn't end the run | "Nip!" pop-up |
| Too slow for 0.9 s (under 1.5, 1.3 or 1.1 m/s for the cycle, scooter or car tire) | Topples over | "Ran out of push and toppled" |
| Puddle | **Slows you down**; doesn't end the run | none |

After a crash the tire falls over, and a card shows your score, the cause, the distance rolled, your number of perfect pushes, your best streak and your best score.

### Worlds

Pick a world with the three buttons at the top of the start card, or on the end card between runs. The scene behind the card changes at once. Your choice is remembered (`localStorage` key `blr-world`), and the country lane is the default.

| | Country lane | Mumbai gully | Manila street |
|---|---|---|---|
| Look | Golden-hour farmland: poplars, a fence, distant hills | Dusk between three- and four-storey chawls: pastel walls with monsoon stains, laundry, AC boxes, shop boards and shutters, blue tarpaulin awnings, water tanks, sagging wires with stuck kites, a hazy high-rise skyline | A bright afternoon after rain: painted concrete houses, some topped with a corrugated-sheet floor; sari-sari stores behind wire mesh with "LOAD NA DITO" signs, a vulcanizing shop, a bakery, walls painted "BAWAL UMIHI DITO"; tin and tarp awnings; double wires hung with fiesta bunting; basketball hoops on the footpath; grey-blue towers |
| Ground | Dusty lane with wheel ruts, grassy verges, muddy ditches | Worn tarmac, black-and-yellow kerb stones, open gutters, tiled footpaths | Grey concrete, white-and-black kerb stones, open gutters, concrete footpaths |
| Hills | Yes, from 60 m | None: the gully is flat | None |
| Half-width | 3.4 m, narrowing to 2.15 m (±0.35) | 2.7 m, narrowing to 1.9 m (±0.2), by 1 m every 2000 m | Same as Mumbai |
| Bends | Sines of 7 m and 3 m | Gentler: sines of 2.4 m and 1.1 m | Same as Mumbai |
| Obstacles | Rock, hay bale, crate, log, puddle; cows | Crate, puddle, water drum, gas cylinder, fruit cart, big pothole | Stacked crates, puddle, water drum, gas tank, fishball cart, big pothole |
| Rough road | None | Pebbles, small potholes, speed breakers | The same, plus floods |
| Animals and traffic | Cows crossing | Street dogs chasing; autorickshaws coming and overtaking | Street dogs chasing; roosters crossing; jeepneys and tricycles coming, tricycles overtaking |
| Off the edge | "Rolled into the ditch" | "Rolled into the gutter" | "Rolled into the gutter" |
| Voice lines | Bambaiya | Bambaiya | Taglish |

Tires, pushing, speed and the multiplier work the same everywhere. Shop names on the boards are made up.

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
- Cows only appear on the country lane.

### Sound

All sounds are made in the browser with the Web Audio API; there are no audio files.

| Sound | When |
|---|---|
| **Moo** | Plays at the moment a cow's "Moo!" bubble appears, once per cow. It's panned toward the cow's side of the screen and quieter for cows further away. |
| Push tock | Every push. Perfect pushes are brighter, with a chime that rises as your streak grows; Good is mid; Too early is a dull clunk; held pushes are soft. |
| Crash thud | When the run ends in a crash, topple, ditch, gutter or pothole. |
| Auto horn and engine | A two-note rubber bulb horn ("pom pom"), panned toward the auto, with each honk; a two-stroke put-put that grows louder as an auto gets closer (within 45 m). |
| Dog bark | Two quick barks, panned toward the dog, when it starts to chase and before each lunge; a yelp-like bark when it nips. |
| Road bumps | A rattle of clicks over pebbles, a hollow clunk in a small pothole, a deep thump over a speed breaker. |
| Voice lines | See [Voice lines](#voice-lines). |

- **Sound is on by default.** Turn it off with the speaker button at the top right of the game or the `M` key. Your choice is saved in `localStorage` under `blr-sound`.
- Browsers only allow sound after you click, tap or press a key. The game creates no audio until then, so there's no blocked-audio warning, and the first moo you can hear comes after you've started playing.
- With sound off, no audio is created or played, and no voice clips play (their bubbles still show).

### Voice lines

Unseen neighbours comment on your rolling in the local street language: cheeky Bambaiya, Mumbai's street Hindi, in the country and in Mumbai, and Taglish, Manila's mix of Tagalog and English, in Manila. Every line pops up in a speech bubble at the bottom right of the game for 2.6 s, with an English translation under it. The bubbles show whether sound is on or off.

The Bambaiya lines:

| Moment | Example lines |
|---|---|
| Start of a run | *Chal, shuru kar!* (Go on, get started!) · *Chalo bantai, dhakka maar!* (Come on mate, give it a push!) |
| Perfect streak of 3, 6, 10, 20… | *Ekdum jhakaas!* (Absolutely fantastic!) · *Ek number, bhidu!* (Top class, pal!) · *Bindaas chala raha hai!* |
| Too early (30% of the time) | *Arre dheere, itni jaldi kya hai?* (Easy! What's the rush?) · *Aaram se, bhai!* |
| Speed gauge reads Push! (at most every 5 s) | *Dhakka de na, zor se!* (Push it, harder!) · *Soya hai kya? Chala!* (Fallen asleep? Roll it!) |
| Crash into something | *Abey, gir gaya!* (Oi, it fell over!) · *Waat lag gayi!* · *Arre baap re!* · *Dikhta nahi kya, re?* |
| Toppled | *Theek se chala na, gadhe!* (Roll it properly, you donkey!) · *Bas? Itna hi dum tha?* |
| Gutter / ditch | *Gutter mein gaya! Ab naha ke aa!* (Into the gutter! Go have a bath now!) · *Khadde mein gaya!* |
| Fell into a big pothole | *Gaddhe mein gaya!* (Into the pothole!) · *Gaddha nahi dikha kya, re?* · *Sarkari gaddha, bhidu!* (A government pothole, pal!) |
| Over a speed breaker above 9 m/s (60%) | *Uchhal gaya, re!* (Up it flew!) · *Breaker dekh ke, bhai!* (Watch the breaker, bro!) |
| An auto is held up by you | *Abey, road pe kyu khel raha hai?* (Oi, why are you playing on the road?) · *Hat na bhai, side de!* · *Road tere baap ka hai kya?* (Does your dad own the road or what?) · *Ae tyre-wale, side mein chal!* |
| An overtaking auto honks and you're in its way (when no other line is showing) | *Peeche auto hai, side ho ja!* (Auto behind you, move aside!) · *Left le, left!* |
| Ran into an auto | *Auto se bhid gaya!* · *Baith ja, meter chalu hai!* (Hop in, the meter's running!) |
| A dog starts to chase (half the time) | *Kutta peeche pada hai, bhaag!* (The dog's after you, run!) · *Bhaag, Moti aa raha hai!* · *Tommy, chhod de usko!* (Tommy, leave him alone!) |
| A cow starts to cross (half the time) | *Arre, gaay! Side se le!* (Oi, a cow! Go round it!) |
| New best | *Apun ka naya record!* (A new record for us!) · *Tu toh hero nikla, re!* |

Manila has the same moments in Taglish, plus two of its own: a rooster crossing (*Uy, manok! Iwasan mo!*, Hey, a chicken! Dodge it!) and a flood (*Baha na naman!*, Flooded again!). Some others: *Ay, nako!* (Oh no!) · *Petmalu, pare!* (Awesome, mate!) · *Sa'yo ba 'tong kalsada?* (Is this your road?) · *Bayad po, isa!* (One fare, please!, said when you hit a jeepney). [`docs/VOICE-LINES.md`](docs/VOICE-LINES.md) has them all.

- **Voices.** Every Mumbai line has a clip, `audio/voice/<moment>-<n>.mp3`, which plays with its bubble when sound is on. They were generated once with ElevenLabs text-to-speech from the Devanagari: *Raju* (middle-aged) voices the auto drivers and *Bunty* (young, cheeky) everyone else. The files ship with the game (53 clips, about 0.5 MB), so nothing is generated or fetched from a voice service while you play. Manila's 52 clips are in `audio/voice/manila/`, from the Taglish text: *Alexander* voices the jeepney and tricycle drivers and *Pocholo* everyone else (about 0.5 MB more). [`docs/VOICE-LINES.md`](docs/VOICE-LINES.md) lists every line with its file name, and how to change one with `tools/voices.js`.
  - An earlier version spoke the lines with the browser's built-in text-to-speech. It sounded robotic and comical, and most Hindi voices are a flat female voice, so it was removed.
- Lines are at least 2.2 s apart, so they never pile up. Crash and new-best lines always show; the new-best clip waits for the crash clip to finish.
- A world's clips load in the background after your first click, tap or key press (the same tap that starts the sound), or when you switch to that world, and are decoded up front, so each plays the instant its moment comes. A line whose clip hasn't loaded yet just shows its bubble. Turning sound off stops a clip at once.

### Steering

- Sideways speed is `steer × (1.7 + 0.3 × speed)` m/s, so steering is stronger at speed.
- Steering input is smoothed, so the tire eases into turns and leans and turns slightly into them.

### The lane

- The centre line curves following two sine waves (amplitudes 7 m and 3 m, periods about 565 m and 232 m).
- The half-width starts at about **3.4 m** and narrows by 1 m every 1600 m down to a minimum of **2.15 m**, with a gentle ±0.35 m variation.
- You're in the ditch once the tire's centre is more than 0.62 m beyond the lane edge. In the gully the same margin takes you over the kerb and into the gutter.
- The gully's shape is in [Worlds](#worlds).

### Obstacles

- Obstacles are placed about 125 m ahead of the tire.
- The first 160 m only has rocks, bales, crates and puddles. Logs (and extra rocks) join after that. Cow crossings start at 110 m (see [Cows](#cows)).
- After 240 m there is a 20% chance of a **pair**: a bale on one side and a rock on the other, leaving a gap in the middle.
- The gap between obstacles starts at 13–26 m and shrinks by up to 45% by 3500 m, never going below 9 m.
- **In the gully:** the first 160 m has crates, puddles, water drums, gas cylinders and small potholes; fruit carts (and extra drums) join after that, each blocking one side of the street, and **big potholes** after 200 m. After 240 m, where the street is wide enough, there's a 20% chance of a pair: a drum on one side and a crate on the other. There are no cows.
- **In Manila:** the mix follows Mumbai's: stacked crates, puddles, water drums, gas tanks and small potholes first; fishball carts (at one side, like Mumbai's fruit carts) after 160 m and big potholes after 200 m; after 240 m a 18% chance of a drum and a stack of crates as a pair. Humps (10% from 80 m), pebbles (35%) and dogs (10% from 130 m) work as in Mumbai, with these differences:
  - **Floods:** from 150 m, 8% of slots. Rainwater covering 55–80% of the street's width, about 3.5 m long, leaving a dry strip along one kerb. Rolling through costs 28% of your speed (× the tire's puddle factor), with a splash.
  - **Roosters:** from 90 m, 12% of slots add one on a footpath. When the tire is 12–22 m away it squawks and dashes across at 2.6–3.7 m/s, stopping mid-street to peck 35% of the time. Hitting one costs 1.4 m/s and knocks you sideways (both × the tire's jolt factor), and it flaps off.
  - **Traffic:** from 100 m, 10% of slots send something towards you: a jeepney two times in three (half-width 1 m, half-length 2.6 m, 4.5–6 m/s), otherwise a tricycle (0.78 m, 1 m, 5–7 m/s). They follow the auto rules below, with the braking distance grown by the vehicle's extra length. Overtakers are always tricycles.
- **Rough road (cities):**
  - **Pebbles:** a scatter of stones about 1.3 m wide and 2.2 m long, added 6 m after 40% of obstacle slots. Rolling over them jolts the tire sideways and costs 0.45 m/s (both scaled by the tire's jolt factor: ×1.4 cycle, ×0.6 car).
  - **Small pothole:** about 0.5 m across, sometimes with muddy water. It dips the tire, jolts it sideways and costs 20% of your speed (scaled the same way).
  - **Big pothole:** about 1.1 m across with rubble round it and a stick with a red rag. Rolling into it ends the run: the tire sinks in and falls over.
  - **Autorickshaws (Mumbai; jeepneys and tricycles in Manila follow the same rules):** they drive in the right half of the street as you see it.
    - **Oncoming:** from 100 m, 9% of obstacle slots send one down the street towards you at 6–8 m/s. It honks at 38 m. If the tire is in its path within 24 m it brakes to a stop, honking, and the driver yells. Running into it ends the run.
    - **Overtaking:** from 80 m, one comes up from behind every 14–28 s at 5 m/s faster than you (at least 9 m/s). It honks 30 m back ("Pom pom!" shows at the bottom edge on its side). If you're in its way it hangs back about 9 m, honking and yelling; after 3.5 s it tries the other side if there's room. It never hits you from behind, but steering into it as it passes knocks you sideways and costs 25% of your speed.
  - **Street dogs:** from 120 m, 14% of obstacle slots also put a dog on the footpath (two dogs together 30% of the time after 500 m). The dog wakes when the tire is 9–15 m away, barks and chases at up to 8–10 m/s (a little faster further on). Running beside the tire, it lunges every 1.3–1.9 s; a lunge that reaches the tire is a **nip**: −1.3 m/s and a sideways knock away from the dog (both × the tire's jolt factor). It gives up after 3 nips, 7 s, or once 7 m behind. Dogs never end the run, and they never chase on the country lane.
  - **Speed breaker:** a black-and-yellow hump across the whole street, so you can't steer round it. From 80 m, 12% of obstacle slots. Above 9 m/s the tire is thrown up, jolted and loses 30% of its speed; slower, it bumps over and loses 10%.

### Scoring

- See [Score and multiplier](#score-and-multiplier).
- **Each tire has its own best score in each world**, saved in the browser's `localStorage` as `blr-best-cycle`, `blr-best-scooter` and `blr-best-car` for the country lane, `blr-best-gully-cycle`, `blr-best-gully-scooter` and `blr-best-gully-car` for Mumbai, and `blr-best-manila-cycle` and so on for Manila. The yellow **Best** chip and the end card show the best for the world and tire you've picked. Scores are per browser and per device; there is no online leaderboard.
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

1. Zip the game with its folders, from the repository root: `zip -r back-lane-roller.zip index.html css js audio`. `index.html` must be at the top level of the zip.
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
│   ├── world.js      Lane shape and height for each world, ground strips, trees and fence
│   ├── gully.js      City street engine and Mumbai's scenery, the look of each world, setWorld()
│   ├── tires.js      Tire data: names, ratings, physics factors, icons, card markup
│   ├── tire.js       The three tire models, stick, tip and hand
│   ├── hazards.js    Obstacles, cows and crossing signs
│   ├── dogs.js       Street dogs that chase and nip in the cities
│   ├── autos.js      City traffic: the vehicle registry and Mumbai's autorickshaws
│   ├── manila.js     The Manila world: look, jeepneys, tricycles, roosters, crates, fishball carts, floods
│   ├── audio.js      Synthesized sounds and the sound toggle
│   ├── voice.js      Street voice lines (Bambaiya and Taglish): speech bubble and voice clips
│   ├── hof.js        High-score tables with initials, and challenge links
│   └── game.js       State, pushes and scoring, input, main loop, HUD, start-up
├── audio/
│   └── voice/        Voice clips: Mumbai's 53 as <moment>-<n>.mp3; Manila's go in manila/ (see docs/VOICE-LINES.md)
├── tools/
│   ├── voices.js     Developer tool: makes voice clips with ElevenLabs (not used by the game)
│   └── voicedoc.js   Developer tool: writes docs/VOICE-LINES.md from js/voice.js
├── docs/
│   ├── DESIGN.md     The design system: colour, type, components, sound, motion
│   └── VOICE-LINES.md  Every voice line with its file name, and how to change one
├── README.md         This file
├── LICENSE           MIT for the code; the voice clips are excluded
├── .gitignore        Files kept out of git (OS files, editor folders, builds, zips, env files)
└── .nojekyll         Tells GitHub Pages not to run Jekyll
```

## How the code is organised

**Loading.** `index.html` loads Google Fonts and `css/style.css` in the head. At the end of the body it loads three.js r128 from cdnjs, then `js/tires.js` (tire data, no three.js needed) and `js/kit.js`. `kit.js` fills in the Lane kit section, including the tire cards, which works even without three.js. Then it checks for three.js:

- if it's missing, the game area shows "Could not load the 3D library";
- otherwise it adds the twelve game scripts with `async = false`, so they run in a fixed order: **scene → world → gully → tire → hazards → dogs → autos → manila → audio → voice → hof → game**.

**Shared scope.** The scripts are classic scripts, not modules, so their top-level `const`, `let` and `function` names are shared. Each file can use names defined in the files before it, and each file's header comment lists what it uses. Function declarations also appear on `window`; nothing else does. Keep names distinct across files, because a duplicate top-level `const` or `let` stops the page with an error.

**`css/style.css`** opens with a short design brief comment. Then come the design tokens in `:root` (colours, radii, the press shadow, font stacks) and the styles for the page, HUD, overlay card, buttons, touch pad, timing pop-up, Moo bubble, sound button and Lane kit. It has light and dark themes via `light-dark()` and `data-theme`, and a phone layout below 600 px.

**`index.html` markup:**
- a slim title bar with the game's name and a link down to the Lane kit
- the game "stage": canvas, HUD with score and multiplier, speed gauge and sound button `#snd`, the timing pop-up `#pop`, the cow bubble `#moo`, the overlay card (world buttons `#wpick`, tire picker `#pick`) and the voice-line bubble `#say`
- the touch pad, a keyboard hint and a one-line description of the game
- the **Lane kit** section documenting the design system

**`js/kit.js`:** the `$` helper, the Lane kit arrays (`SW` colours, `PC` pieces, `TK` shape tokens, `MO` motion) rendered into the page, and the loader.

**`js/scene.js`:**
- a renderer with soft shadows, warm fog, a gradient sky texture, and a hemisphere light plus a low sun
- the colour table `C` and the material helper `ph()`
- `skyTex()`, which makes a gradient sky texture, and the hemisphere light `hemi` and sun `sun`, which `setWorld()` recolours
- the country backdrop of hills and a sun disc that follows the camera, over a base field

**`js/world.js`:**
- **`WID`** is the current world: `'country'`, `'gully'` (Mumbai) or `'manila'`. **`STREET`** is true in a city. Each lane function below has a country shape and a city shape, picked by `STREET`; every city shares the city shape.
- **The lane:** `cx(s)` gives the lane's centre, `hw(s)` its half-width and `elev(s)` its height at distance `s`. `slope(s)` is the rise per metre, and `GRAV` is how strongly slopes change speed. `groundY(s, offset)` is the ground height to one side.
- **The ground:** 6 recycled strips (`chunks`, filled by `fill()`), each 40 m long with a 19-point cross-section: distant field, meadow, ditch, verge, wheel ruts and the grassy crown, with vertex colours. Each point follows the lane's height, 60% of it, or a fixed height, so the lane sits on broad swells.
- **The city ground** (`gullySection()`, colours in `GC`, which `setWorld()` swaps per city): road, a raised kerb, a sunken open gutter, a footpath and concrete behind the houses, mirrored on both sides.
- **Scenery:** 44 pooled trees (round and poplar) and 70 fence posts with rails that follow the slope, moved ahead as you pass them.

**`js/gully.js`:**
- This file is the **city street engine**, shared by every city; each city's entry in `WORLDS` supplies its facades, colours and extras, and the current one is `TH`.
- **Facades:** `drawFacade(spec, seed)` paints a building front on a canvas, and `makeFacades()` turns a list of specs into materials. Mumbai's 12 are in `FAC`: pastel wall, monsoon stains, windows with iron grilles (some lit), balconies with washing and plants, AC boxes, a drain pipe, and on the ground floor a shop board with an open shop or a rolling shutter (one has chalk cricket stumps). A second canvas holds just the lit parts and is used as the glow (`emissiveMap`), so windows and boards glow at dusk. A spec can also ask for a corrugated-sheet top floor (`tin`), a different shop front (`front`: a sari-sari window, a vulcanizing shop or a bakery case, drawn by `shopFront()`) or words painted on a plain wall (`paint`).
- **Buildings:** 22 pooled blocks per side (`blocks`), each a box with the facade on the side facing the street, plus a tarpaulin awning, a water tank and a dish antenna that come and go. `placeBlock()` lines them up along the street with the odd narrow gap.
- **Wires:** 14 sagging wires strung across the street (`placeWire()`). A city chooses what hangs from them: kites caught on some (`kites`), a strip of fiesta bunting (`bunting`) and a second, lower strand (`wires2`).
- **Kerb stones:** two instanced meshes in the city's two kerb paints, re-laid every 2 m for 80 m ahead (`placeKerbs()`).
- **Skyline:** hazy high-rises and a low orange sun that follow the camera (`gback`).
- **`WORLDS`** holds each world's name, card title, "in …" text for the best score, ditch message, sky, fog, light colours, field and puddle colour, and canvas label. A city also has `street: true`, `gc`, `fac`, `awn`, `roof`, `kerb`, the overhead options, `skyline` and `disc`, and can add `traffic` (autos.js), `spawn` (its obstacle mix), `group` (its own scenery) and `reset`/`update` hooks. The comment above `WORLDS` lists them. **`setWorld(id)`** applies one and shows or hides each world's scenery. `gullyReset()` lays the street out for a run, and `gullyUpdate()` recycles it each frame; both do nothing on the country lane.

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
- **Obstacles:** shared geometry and materials per type (`OB`), created by `spawn()` and removed once behind the camera. The fruit cart is built from several parts by its `make()` function. A model can set `userData.hx` to give itself its own width (Manila's floods do). In a city, `spawn()` hands over to the city's `spawn` function: `spawnMumbai()` here, `spawnManila()` in manila.js. Cities never spawn cows.
- **Cows and signs:**
  - `makeCow()` builds a low-poly cow: body, patches, head with muzzle, ears and horns, tail, four swinging legs.
  - `spawnCows()` places a crossing sign and one or two cows.
  - `updateCows()` moves each cow through `graze → walk → (stop) → walk → done`. It animates legs, head and tail, follows the ditch's dip and the hills, and removes cows once passed.
  - `cowHit()` gives each cow's collision box, which depends on whether it faces along or across the lane.

**`js/audio.js`:**
- `audio()` creates the Web Audio context only after a click or key press (`arm()`) and only when sound is on.
- `moo()` is two detuned sawtooth oscillators with a pitch glide, vibrato and a sweeping low-pass filter, panned in stereo.
- `tock()` makes the push sounds and `thud()` the crash, a burst of low-passed noise. `bump()` makes the rough-road sounds and the flood's splash, `bark()` the dogs, `pom(pan, kind)` the horns (`HORN`: auto, jeepney, tricycle), `engine(level, hz)` the nearest vehicle's engine and `cluck()` a startled rooster.
- `setSnd()` toggles sound and remembers the choice. The M key and the speaker button call it.

**`js/dogs.js`:**
- `makeDog()` builds a low-poly street dog (body, chest, head with snout, nose and pointed ears, curled tail, four legs) in one of four coats.
- `spawnDogs()` lays one or two dogs on the footpath; `clearDogs()` removes them all.
- `updateDogs()` moves each dog through `lie → chase → back → done`: it matches the tire's pace up to its own top speed, runs beside the tire, lunges, and calls `nip()` when a lunge connects. Legs, body bob, head and tail follow its speed. `woof()` barks and lights its Bhow! bubble.

**`js/autos.js`:**
- **`VEH`** lists the vehicle types: model, half-width `aw`, half-length `al`, wheel radius, horn, bubble text, engine pitch, cruising speed and crash line. This file adds the auto; manila.js adds the jeepney and tricycle.
- `makeAuto()` builds a Mumbai autorickshaw: black body and cowl, yellow canopy, windscreen, headlamp, handlebar, three wheels and a driver in khaki.
- `spawnOncoming(at, type)` sends one down the street towards the tire; `spawnOvertaker(type)` starts one 45 m behind, picked from the city's `traffic.over`. `clearAutos()` removes them.
- `updateAutos()` drives them in their lane (`autoLane()`), checks whether the tire is in the way (`tireClear()`), brakes or hangs back, honks (`honk()`), yells, switches sides, handles contact, spins the wheels and sets the engine's volume and pitch for the nearest one.

**`js/manila.js`:**
- **The look:** Manila's street colours (`GC_MNL`) and 12 facade specs (`FAC_MNL`): sari-sari stores, a carinderia, a vulcanizing shop, a bakery, a barber, a water refilling station and walls painted *BAWAL UMIHI DITO* (no peeing here) and *BAWAL TUMAMBAY DITO* (no loitering here), several topped with a corrugated-sheet floor.
- **Basketball hoops:** three pooled hoops (pole, backboard, rim and net) placed on a footpath every 80–170 m (`placeHoop()`), in the world's own `group`.
- **Road pieces:** `OB.crates` (a stack of red bottle crates), `OB.fishball` (a steel cart under a striped umbrella, with a wok of fishballs) and `OB.flood` (soft; its width is set in `OB.flood.w` before it's made).
- **Vehicles:** `makeJeep()` builds a jeepney: a long body painted with one of three liveries (`livT`: a striped roof edge, windows full of passengers, a name such as *KING OF THE ROAD*, a chrome skirt), chrome hood horses and grille, antennas with pennants, a route sign and a driver in a white sando with a towel on his shoulder. `makeTrike()` builds a tricycle: a motorbike with a roofed sidecar. Both are added to `VEH`.
- **Roosters:** `makeRooster()`, `spawnRooster()`, `clearRoosters()` and `updateRoosters()`, which moves each through `peck → run → (stop) → run → done`, or `flee` (a flapping hop) after a hit.
- **`spawnManila()`** is Manila's obstacle mix, and **`WORLDS.manila`** puts it all together.

**`js/voice.js`:**
- `LINES` holds the Bambaiya lines (country and Mumbai) by moment (`start`, `perfect`, `early`, `slow`, `hit`, `topple`, `gutter`, `ditch`, `pothole`, `bump`, `dog`, `auto`, `autoback`, `autohit`, `cow`, `best`), each as romanised text, Devanagari and English. `LINES_MNL` holds Manila's Taglish lines (no `ditch` or `cow`; adds `manok` and `flood`), each as shown, as spoken and in English. `voiceSet()` picks the current world's set and clip folder.
- `VOICED` lists the line sets that have clips, and `CLIPS` every clip id from them (Manila's start with `manila/`). `loadVoices()` fetches and decodes the current world's clips into Web Audio buffers on the first tap (called from `arm()` in audio.js) and on each change of world. `playClip()` plays one through the game's mix when sound is on, either cutting off or queueing behind a clip still playing; `stopVoice()` stops it.
- `say(kind, force, cut, delay)` picks a line (never the same one twice in a row), shows the bubble, and plays its clip if there is one. Lines are at least 2.2 s apart unless `force` is set; `cut` stops a clip still playing. `hush()` stops the clip and hides the bubble.

**`js/game.js`:**
- **Dust puffs:** a pool of 26 small particles.
- **State:** `st` is `'title'` (attract mode with autopilot that also dodges cows), `'play'` or `'crash'`. `reset()`, `start()`, `push()`, `crash()` and `endCard()` move between states.
- **Tire picker and bests:** `chooseTire(id)` shows the tire, ticks its card, shows its description, switches the Best chip to that tire's best (`bests`), and remembers the choice. The picker's change event and the 1–3 keys call it. `boot()` restores the saved tire and world.
- **World picker:** `chooseWorld(id)` calls `setWorld()`, loads the world's voice clips, ticks its button, switches to that world's best, resets the scene and remembers the choice. The buttons and the G key (which steps through `WORLD_IDS`) call it. Bests are keyed by `bestKey()`: the tire id, with the world id and a dash in front in a city (`gully-cycle`, `manila-cycle`).
- **Voice moments:** `start()`, `push()`, `rough()`, `crash()`, `endCard()`, the Moo bubble and the Push! gauge call `say()`; so do dogs, vehicles and roosters.
- **Rough road:** `rough(o)` handles soft obstacles once each: pebbles, small potholes, breakers and floods.
- **Timing:** `since` is the time since the last push. `push(auto)` rates it against the tire's Perfect window `tire.pw`, updates `streak`, `perfects`, `topStreak` and `score`, plays a tock, and calls `pop()` to show the rating.
- **Input:** keyboard map `KM`, hold-to-press touch buttons, and tap on the canvas to push.
- **Main loop (`frame`):**
  - physics (friction, then gravity on slopes, both scaled by the tire), score and multiplier, and collisions with obstacles and cows (using the tire's `hit` width)
  - spawning, recycling and cows
  - camera, sun and shadow following, and the stick pose
  - the Moo bubble: a cow's position projected to the screen, which also triggers that cow's moo
  - HUD updates
- **High scores:** `endCard()` calls `hofEnd(pts)` before it updates `bests`; `start()` calls `hofStart()`, and `chooseWorld()` and `chooseTire()` call `hofPick()`. All three are in hof.js.
- **Start-up:** `boot()`, which ends by calling `takeChal()` to pick up a challenge link. Inside Claude's artifact viewer, the best score survives page updates through `window.claude.hot`; elsewhere those calls do nothing.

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
| Fog distance | gully.js, manila.js | `WORLDS` | country 55 → 175 m, Mumbai 28 → 120 m, Manila 30 → 125 m |
| City street width | world.js | `hw(s)` | `max(1.9, 2.7 − s/2000) ± 0.2` |
| City street bends | world.js | `cx(s)` | sines of 2.4 m / 64 and 1.1 m / 27 |
| Mumbai obstacle mix | hazards.js | `spawnMumbai()` | see [Obstacles](#obstacles) |
| Manila obstacle mix | manila.js | `spawnManila()` | see [Obstacles](#obstacles) |
| Manila traffic | manila.js | `WORLDS.manila.traffic`, `VEH.jeep`, `VEH.trike` | oncoming: jeepney ×2, tricycle ×1; overtaking: tricycle |
| Floods | manila.js, game.js | `spawnManila()`, `rough()` | 8% of slots from 150 m; 55–80% of the width; −28% speed × puddle factor |
| Roosters | manila.js | `spawnRooster()`, `updateRoosters()` | 12% of slots from 90 m; wake at 12–22 m; 2.6–3.7 m/s; stop 35%; hit −1.4 m/s × jolt |
| Rough-road effects | game.js | `rough()` | pebbles −0.45 m/s; small pothole −20%; breaker −30% above 9 m/s, else −10%; all × `tire.jolt` except the breaker's |
| Pebble and breaker chance | hazards.js | `spawn()` | pebbles 40% of slots; breaker 12% of slots from 80 m |
| Auto traffic | hazards.js / autos.js | `spawn()`, `updateAutos()` | oncoming 9% of slots from 100 m at 6–8 m/s; overtaker every 14–28 s from 80 m at your speed + 5 (min 9) m/s; waits 3.5 s before switching sides |
| Dog chance | hazards.js | `spawn()` | 14% of slots from 120 m; a pair 30% after 500 m (`spawnDogs()`) |
| Dog speed, wake-up, give-up | dogs.js | `spawnDogs()`, `updateDogs()` | 8–10 m/s + up to 1.5 by 1800 m; wakes 9–15 m away; gives up after 3 nips, 7 s, or 7 m behind |
| Nip cost | dogs.js | `nip()` | −1.3 m/s and a 0.26 sideways knock, × `tire.jolt` |
| Gully buildings | gully.js | `FAC`, `placeBlock()` | 12 facades, 10 with shop boards; 6.5–9 m wide; 22% chance of a 1.4 m gap; awning 55%, tank 50%, dish 35% |
| Wires and kites | gully.js | `placeWire()` | every 9–19 m, 7.6–9.2 m high; kite on 40% (Mumbai), bunting on 55% (Manila) |
| Manila buildings | manila.js | `FAC_MNL` | 12 facades, 9 with boards, 5 with a corrugated top floor; hoops every 80–170 m |
| Voice line gap | voice.js | `say()` | at least `2.2` s; bubble shows `2.6` s |
| Voiced lines | voice.js | `VOICED`, `CLIPS` | all 53 Mumbai and 52 Manila lines; clip volume `1.2` in `playClip()` |
| When lines play | game.js | `say(...)` calls | too early 30%; Perfect at streak 3, 6 and every 10; Push! at most every 5 s; cow 50% |
| Camera field of view | game.js | `ResizeObserver` | 60°, or 72° when taller than wide |

## Design system

The game and its page share one small design system, the **Lane kit**. It is shown at the bottom of the page and written up in [`docs/DESIGN.md`](docs/DESIGN.md). In short:

- **Colour:** Sky, Haze, Meadow, Dust, Mud, Rubber, Ember and Hay, plus Tarmac, Gutter, Chawl pink and Tarpaulin for Mumbai, and Concrete and Sari-sari for Manila. Mud and Gutter always mean danger, Ember means "push", a warning or ×3, Meadow marks ×2, and Hay marks Perfect pushes, the crossing sign and the best score.
- **Type:** *Lilita One* for titles and numbers, *Nunito* for labels and text.
- **Components:** toy-like buttons with a hard 4 px "press" shadow that drop 3 px when pressed, round HUD chips with a multiplier badge, a speed gauge, the timing pop-up, the cow's speech bubble, the world buttons and the voice-line bubble.

## Browser support and requirements

- Needs **WebGL**. Tested in current Chromium; Firefox, Safari (macOS and iOS) and Chrome on Android should work, since only widely supported web features are used.
- CSS `light-dark()` and `color-mix()` need a 2024-or-later browser. Older browsers still run the game but may show the page housing in default colours.
- Pixel ratio is capped at 2 and the shadow map is 1024 px, to keep phones smooth.

## Accessibility

- All controls are real `<button>`s with visible focus rings; the steering buttons have `aria-label`s.
- Touch targets are at least 48 px, and the touch keys are 64 px tall.
- Under `prefers-reduced-motion`, the interface animations (card rise, gauge bob, timing pop-up movement) turn off. The 3D scene still moves, since movement is the game.
- Timing ratings are announced through an `aria-live` region, and voice lines through a `status` region, but the game itself relies on sight, and there is no audio or screen-reader play mode.
- Every line is shown as text with an English translation, so nothing depends on hearing.
- The initials box is a labelled text field, so phone keyboards and screen readers work with it. The high scores are an ordered list, and the challenge line and share messages are `status` regions.
- Holding Push is a lower-skill way to keep rolling for players who find timing hard.

## Known limitations

- No music, and there's no volume slider: sound is simply on or off. Voice lines can't be turned off separately from other sounds.
- Voice lines are generated speech: a word can occasionally sound slightly off. Any clip can be redone (see [`docs/VOICE-LINES.md`](docs/VOICE-LINES.md)).
- The Taglish lines would benefit from a check by a native speaker.
- Sound starts only after your first click, tap or key press, as browsers require.
- High scores are stored only in each browser; there is no online leaderboard. Challenge links carry a score between players, but anyone can edit one, so they are dares, not proof.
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
- [ ] The game starts just under the slim title bar, and the whole game frame plus the touch keys fit on screen without scrolling, from 1100 × 700 up and on phones (360 × 640 and up).
- [ ] Phone layout (about 390 px wide): HUD, card and touch pad all fit, with no sideways scroll. On a 360 × 640 phone the card still fits (tire icons hide), and the HUD stays on one row with five-digit scores.
- [ ] The start card has **Country**, **Mumbai** and **Manila** buttons, which fit on one row on a small phone; clicking one or pressing G (country → Mumbai → Manila → country) switches the scene behind the card, and the choice survives a reload.
- [ ] The gully shows chawl buildings with shop boards, awnings, laundry and lit windows, wires with kites, yellow-and-black kerbs and a skyline, with no country trees or fence. Switching back brings the trees and fence back, with no gully pieces left.
- [ ] Gully obstacles (crate, puddle, drum, gas cylinder, fruit cart) each end the run with their own message (puddles only slow you), and steering off the street gives "Rolled into the gutter".
- [ ] In the gully, an overtaking auto's horn sounds with a Pom pom! bubble at the bottom edge; if you're on the right it hangs back, honks and the driver yells, then passes once you move left (or squeezes past on the left after 3.5 s if you're far right). Oncoming autos honk, stop if you're in their path, and end the run if you hit them. The engine put-puts louder as an auto gets near.
- [ ] Street dogs lie on the gully footpath, wake as you pass, bark with a Bhow! bubble, chase beside the tire and nip ("Nip!" and a slowdown, never a crash). At 12 m/s you outrun them; steering away from a lunge avoids the nip; a dog gives up after three nips and goes back to lie down.
- [ ] Big potholes (red rag on a stick) can be seen in time, end the run with "Fell into a pothole", and the tire sinks into them. Pebbles, small potholes and speed breakers jolt and slow the tire, with their bump sounds, but never end the run; a fast breaker throws the tire up. The attract mode rolls straight over breakers and round big potholes.
- [ ] Each world keeps its own Best per tire; the end card reads "Best with the cycle tire in the gully" or "… in Manila".
- [ ] Manila shows its own shop fronts (sari-sari windows, the vulcanizing shop's tires, bread rolls, painted warnings), corrugated top floors, bunting and double wires, white-and-black kerbs, basketball hoops and a bright sky, with no kites; switching back to Mumbai brings the kites and yellow kerbs back, with no hoops or bunting left.
- [ ] In Manila, jeepneys and tricycles come towards you with Beep beep! and Meep meep! bubbles and end the run head-on ("Ran into a jeepney"); tricycles overtake like autos. Roosters dash across and cost speed with a Squawk!; floods slow you with a splash; crates and fishball carts end the run. Voice bubbles are in Taglish.
- [ ] Voice bubbles appear at the start of a run, on Perfect streaks, on crashes and on a new best, with an English line under each, whether sound is on or off. While the end card is open on narrower screens, the bubble shows at the top instead.
- [ ] No `audio/voice/` files are requested before the first tap; after it, the current world's clips load once with no 404s (53 for Mumbai and the country, 52 more from `manila/` on switching to Manila). Clips play with their bubbles when sound is on (drivers in the older voice), the new-best clip waits for the crash clip, and turning sound off stops a clip at once.
- [ ] Holding or tapping Space during the crash animation doesn't skip the end card, and the best score is still saved.
- [ ] A run that makes the top 10 shows **New high score!**, an initials box and a highlighted row; on a computer the box is focused the first time. Typing letters fills it (digits and spaces are dropped), typing doesn't steer, switch worlds or start a run, and `Enter` moves focus to **Roll again**. The initials stick to the row, survive a reload and fill in automatically next time.
- [ ] Each world and tire has its own table. A score below the 10th never joins it, and a row ranked lower than shown appears below the top rows. The card, with the table, fits inside the game frame at 1280 × 900, 1100 × 700 and on a 390 × 780 phone.
- [ ] **Challenge a friend** copies a link on a computer (or shows it when copying isn't allowed) and opens the share sheet on a phone. Opening the link picks its world and tire, titles the card "ARU challenges you", and after a run says "You beat ARU's …!" or "… still stands: N to go". Changing any part of the link by hand makes the game ignore it, and a challenge never appears in the high-score table.
- [ ] Light and dark system themes both read well.

## Credits

- **Voices:** generated with [ElevenLabs](https://elevenlabs.io) text-to-speech (model `eleven_multilingual_v2`) on a paid plan, in December 2026, using these ElevenLabs Voice Library voices:
  - Mumbai: *Bunty* for the commentary and *Raju* for the auto drivers;
  - Manila: *Pocholo* for the commentary and *Alexander* for the jeepney and tricycle drivers.

  ElevenLabs grants commercial rights to audio made on a paid plan, and those rights continue after the subscription ends, so no attribution is required. This credit is given anyway. Clips made later on ElevenLabs' free plan would need attribution, so note any here with their date.
- **3D:** [three.js](https://threejs.org/) r128 (MIT licence), loaded from a CDN.
- **Everything else** (models, scenery, sounds, lines and shop names) was made for this game. Shop and vehicle names are made up.

## License

The code, art, sounds and text of Back Lane Roller are released under the [MIT License](LICENSE): you may use, copy, change and share them, including commercially, as long as you keep the copyright notice.

**Except the voice clips.** The MP3s in `audio/voice/` are not covered by the MIT License. They were generated with ElevenLabs using Voice Library voices, and are included only for use as part of this game; don't extract, reuse or redistribute them separately. A fork of the game that keeps them should keep this exception. To reuse the game with your own voices, replace the clips or empty `VOICED` in `js/voice.js` (the lines then show as bubbles only).

three.js is © its authors under its own MIT License.

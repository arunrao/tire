# Lane kit: the Back Lane Roller design system

One palette, two typefaces and a handful of toy-like components, shared by the 3D world and the page around it. The live version of this kit is the **Lane kit** section at the bottom of the game page. Its tokens are defined at the top of `css/style.css`, its content (swatches, pieces, tokens, motion) in `js/kit.js`, and the 3D colours in the `C` table in `js/scene.js`, the `GC` table in `js/world.js` (Mumbai) and `GC_MNL` in `js/manila.js`, and the facades in `js/gully.js` and `js/manila.js`.

## Idea

An old childhood pastime, rolling a hoop down a lane with a stick, rebuilt as a toy diorama at golden hour. The interface should feel like a painted wooden toy box: warm ground, thick dark outlines, chunky parts that press down.

The second world, the **Mumbai gully**, is the same toy idea moved to a city street at dusk: the diorama becomes a narrow lane between pastel chawls, busy with signs, laundry and wires, and the neighbours talk back. Its own colours sit alongside the main palette; the interface around it stays the same.

The third world, the **Manila street**, moves the same diorama to a Manila neighbourhood on a bright afternoon after rain: painted concrete and corrugated sheet, sari-sari stores, fiesta bunting overhead and a jeepney's chrome. It shares the city street engine with Mumbai, so the two cities differ in what's painted and parked, not in how the street plays. Each new city should work the same way: its own colours, shop fronts, vehicles and street language on a shared street.

## Colour

| Token | Hex | Role |
|---|---|---|
| Sky | `#8ec5e0` | Backdrop, the demo panel, focus rings |
| Haze | `#f6d7a6` | Horizon and fog |
| Meadow | `#86b24a` | Verges and fields; the speed bar at a healthy speed; the ×2 badge |
| Dust | `#e0b276` | The lane itself |
| Mud | `#5a3a22` | Ditches. **Always means danger.** |
| Rubber | `#2b2826` | The tire, every outline, ink on light surfaces |
| Ember | `#ee5a36` | Push button, warnings, "Too early", the ×3 badge, the stick's grip |
| Hay | `#f2c94c` | Hay bales, the speed bar when running downhill above top speed, the best-score chip, "Perfect", the glowing stick tip, the Push button's ready ring, the crossing sign |

**Gully colours**

| Token | Hex | Role |
|---|---|---|
| Tarmac | `#625e59` | The gully road |
| Gutter | `#4b5537` | Open drains on both sides. **Always means danger**, like Mud |
| Chawl pink | `#e9a7a0` | One of twelve pastel walls (with mint, yellow, sky, lilac, orange, pale green, cream, sea green, sand, lavender and terracotta) |
| Tarpaulin | `#2f6fd0` | Shop awnings and water drums |

Kerb stones alternate Hay and Rubber, the gas cylinder is red, and the dusk light is orange (sun `#ffb070`, fog `#e9b48a`) under a blue-to-peach sky.

**Manila colours**

| Token | Hex | Role |
|---|---|---|
| Concrete | `#75726d` | The Manila road; footpaths a lighter `#9c968b` |
| Sari-sari | `#f2e3a4` | One of twelve painted walls (with mint, stone, peach, sky, lilac, white, sage, sand, pale blue, coral and cream) |

Manila's gutters use the same danger green family (`#3d4a42`). Kerbs alternate white and Rubber. Corrugated sheet is a grey stripe with rust patches, awnings are tin grey, rust, Tarpaulin blue or green, and the bunting is red, Hay, blue, green, cream and pink. The light is bright and cool (sun `#fff0c8`, fog `#e2e2d4`) under a clear blue sky fading to cream.

The 3D scene uses slightly deeper, lit versions of these colours (for example lane dust `#d9a96c`, ditch mud `#4a2f1b`) so they read correctly under the warm sun and fog.

### Page layout

The game comes first. The page opens with a slim title bar (the name in Lilita One and a quiet link to this kit), then the game frame, sized to fill the screen height (the window height minus about 170 px, between 360 and 780 px) so the whole frame and the touch keys below it fit without scrolling, on phones too. Help and a one-line description sit under the touch keys, and the kit follows below. Rules and choices live on the game's own start card, not in text above the game.

### Page themes

The page around the game follows the viewer's theme through CSS `light-dark()`:

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#f1d7a6` | `#1c1712` |
| `--panel` | `#fbecd0` | `#29211a` |
| `--ink` | `#2b2018` | `#f6e8d0` |
| `--muted` | `#6b5440` | `#c4ae90` |
| `--line` | `#d8b884` | `#47392b` |

The game world is a sunset scene and keeps the same palette in both themes. HUD chips and cards always use a light card colour (`#fff6e4`) with Rubber ink, so they stay readable over the sky.

## Type

| Style | Face | Sizes | Used for |
|---|---|---|---|
| Display | Lilita One | 50 / 36 / 22 px | Page title, result cards, HUD numbers |
| Label | Nunito 800 | 17 / 14 px | Buttons, chips, gauge label |
| Body | Nunito 500 | 16 px, line-height 1.55 | Help text, rules |

Both load from Google Fonts with system fallbacks (`Arial Rounded MT Bold`, `system-ui`). HUD numbers use tabular figures so they don't jitter as they count up.

## Shape and space

| Token | Value |
|---|---|
| Radius | 10 px small, 18 px cards and keys, 26 px the game frame, round (999 px) chips and buttons |
| Outline | 2–3 px Rubber on every control; 6 px on the game frame (4 px on phones) |
| Press shadow | A hard `0 4px 0` Rubber edge with no blur. It collapses to `0 1px 0` and the control drops 3 px when pressed |
| Spacing | 4 · 8 · 12 · 16 · 24 · 32 px |
| Targets | 48 px buttons, 64 px touch keys |

## Components

- **Button (primary):** Ember fill, white label, Rubber outline and press shadow. "Start rolling", "Roll again".
- **Button (secondary):** card-colour fill, Rubber label.
- **HUD chip:** round, card-colour fill, label in Nunito 800 with the value in Lilita One. The **Best** variant has a Hay fill.
- **Speed gauge:** a chip holding a round track. The fill is Meadow normally. Below about 3.6 m/s it turns Ember, the label changes to "Push!" and the chip bobs.
- **Touch key:** 64 px tall, 18 px radius, panel fill. The Push key is Ember and wider than the arrow keys.
- **Multiplier badge:** a small round badge inside the Score chip in Lilita One: plain for ×1, Meadow for ×2, Ember for ×3.
- **Timing pop-up:** Lilita One at 24–34 px with a Rubber outline, just above the tire. "Perfect ×N" in Hay, "Good" in card colour, "Too early" in Ember. It pops in, rises and fades over 0.7 s.
- **Push ready ring:** during the Perfect window the Push key lightens and gains a 4 px Hay ring, matching the glowing stick tip.
- **Speed gauge labels:** "Speed" normally, "Uphill" or "Downhill" on slopes, "Push!" (Ember, bobbing) when too slow. Above top speed on a descent the fill turns Hay.
- **Sound button:** a 40 px round chip button (34 px on phones) at the HUD's right end, with a speaker icon showing waves when on and a cross when off. It uses `aria-pressed` and toggles with `M`.
- **Moo bubble:** a card-colour speech bubble with a Rubber outline and tail, pinned above a cow as it starts to cross. The same bubble says **Bhow!** over a street dog as it barks, and the horn over a honking vehicle: **Pom pom!** (auto), **Beep beep!** (jeepney) or **Meep meep!** (tricycle). While a vehicle is still behind the camera, its horn bubble sits at the bottom edge on the side it will pass.
- **World buttons:** pill buttons sharing one row at the top of the start and end cards, "Country", "Mumbai" and "Manila", as a radio group. Labels are one short word so the row fits a small phone; the card title gives the full name ("Roll it down the kalye"). The chosen one fills **Rubber** with card-colour text and presses down, so it reads as a different control from the Hay tire cards below it.
- **Voice bubble:** a card-colour speech bubble at the bottom right of the game, its pointed corner toward the right edge, as if someone off-screen is talking. The line is in Lilita One 20 px (17 px on phones), with the English in Nunito 700 13 px underneath. It pops up over 260 ms and stays 2.6 s. While a card is open on screens narrower than 1060 px it moves to the top, over the HUD, so it never hides the card.
- **Tire card:** a rounded panel (10 px radius, 2 px Rubber outline, 3 px press shadow) with the tire's side-view icon, its name in Nunito 800, and four ratings shown as five small square pips. On phones the ratings are hidden and the icon shrinks. In the game it's a radio button in a three-across picker: the chosen card turns **Hay** and presses down; focus shows a Sky ring. Under the picker, one line describes the chosen tire, hidden on short screens. In the Lane kit the same card is static, with the description inside.
- **Result card:** card-colour fill, 3 px outline, 6 px press shadow, rises in over 240 ms. When it grows taller than the game frame it scrolls inside the frame.
- **Initials box:** three letters in Lilita One 28 px (22 px on phones), widely spaced, in a white box with a 3 px Rubber outline and press shadow, like an arcade cabinet's name entry. The label reads "New high score! Your initials" when the run made the table.
- **High-score table:** under a dashed rule, "Top scores · <tire>" in Lilita One 16 px, then rows of rank, initials and score in Lilita One with tabular figures. The row just set has a **Hay** fill and Rubber outline. Top 5 on tall screens, top 3 on shorter ones and phones, plus the row just set if it's lower.
- **Challenge line:** Nunito 800 on white inside a 2 px dashed Rubber outline: dashed because it's a friend's word, not a record. "ARU rolled 12,345 … Beat it!", then "You beat ARU's 12,345!" or "… still stands: N to go". The **Challenge a friend** button is the secondary button; on phones it reads "Challenge".

## Tires

| Tire | Icon | 3D model |
|---|---|---|
| Cycle | Thin black ring around a grey rim with a valve | Thin tire on a bare metal rim with a valve and no spokes, the way kids roll a cycle rim with a stick |
| Scooter | Black tire with tread notches around a grey hub with five bolts | Small chunky tire on a metal hub with a dark cap, five bolts and 16 treads |
| Car | Fat black ring with a hole, a sidewall line and 20 tread blocks | The original fat tire with sidewall rings and 20 tread blocks |

The icons are drawn in Rubber and two metal greys only, so they read on both the plain and the Hay (selected) card.

## Pieces on the lane

| Piece | Look | Effect |
|---|---|---|
| Rock | Grey faceted stone | Ends the run |
| Hay bale | Yellow round bale on its side | Ends the run |
| Crate | Wooden box | Ends the run |
| Log | Bark-brown log across half the lane | Ends the run |
| Puddle | Shiny blue disc | Slows you down |
| Cow | White low-poly cow with black patches, pink muzzle and horns | Ends the run. Grazes beside the lane, then crosses |
| Crossing sign | Hay diamond with a Rubber rim and a cow silhouette on a post | Warns of cows 26 m ahead |
| Ditch | Dark mud trench on both sides | Ends the run |

**In the gully**

| Piece | Look | Effect |
|---|---|---|
| Crate, puddle | As above; the puddle is a murkier green-grey | Ends the run / slows you down |
| Water drum | Tarpaulin-blue plastic drum | Ends the run |
| Gas cylinder | Red cylinder with a rounded shoulder and valve | Ends the run |
| Fruit cart | Wooden handcart on two wheels, piled with yellow, orange, green and red fruit, across half the street | Ends the run |
| Kerb and gutter | Hay-and-Rubber striped kerb, then a sunken Gutter-green drain | Ends the run |
| Pebbles | A scatter of pale stones on the tarmac | Jolt and slow you |
| Small pothole | A ragged black hole in a pale rim of broken tarmac, sometimes with muddy water | Jolts and slows you |
| Big pothole | Twice the size, always wet, ringed with rubble, with a stick and a red rag stuck in it | Ends the run. The rag is the street's own warning, tall enough to see from 30 m |
| Speed breaker | A low hump across the whole street in Hay and Rubber bands | Bounces and slows you |
| Autorickshaw | A Mumbai auto: black body and cowl under a Hay-yellow canopy, a pale windscreen, a glowing headlamp, a driver in khaki | Keeps to the right half; head-on ends the run, a passing one knocks you |
| Street dog | A slim, low-poly Indian street dog with pointed ears and a curled tail: tan, brown, white or black | Chases and nips; slows you, never ends the run |
| Chawls | Three- and four-storey pastel buildings, with shop boards or shutters on the ground floor and laundry, grilles and AC boxes above; awnings, tanks and dishes vary | Scenery |
| Wires and kites | Thin Rubber wires sagging across the street, with the odd kite stuck in them | Scenery |

**In Manila** (drums, gas tanks, potholes, humps, pebbles, puddles, dogs and gutters as in Mumbai)

| Piece | Look | Effect |
|---|---|---|
| Crates | Two or three red plastic bottle crates stacked, with brown bottle tops | Ends the run |
| Fishball cart | A steel cart on bicycle wheels with a wok of orange fishballs and sauce jars, under a red, Hay, blue and cream striped umbrella; it stands at one side | Ends the run |
| Flood | Sky-grey rainwater ringed with wet tarmac, across most of the street, leaving a dry strip by one kerb | Slows you, with a splash |
| Jeepney | A long jeepney in one of three liveries (red, blue or yellow, with a painted name like *KING OF THE ROAD*), passengers in the windows, a chrome hood with two horses, antennas with pennants, a route sign and a driver in a white sando | Keeps to the right half; head-on ends the run |
| Tricycle | A motorbike with a roofed sidecar in blue, red, green or yellow with a cream band | Comes at you or overtakes; head-on ends the run, a passing one knocks you |
| Rooster | A small red-brown rooster with a dark green tail and red comb, pecking on the footpath | Dashes across; a hit slows you, never ends the run |
| Houses | Two- and three-storey painted concrete, some with a corrugated-sheet top floor; sari-sari windows behind wire mesh with LOAD NA DITO cards, a vulcanizing shop with stacked tires, a bakery case, hand-painted BAWAL warnings | Scenery |
| Wires, bunting, hoops | Two strands of wire per span, fiesta bunting on half of them, and basketball hoops on the footpath with their boards facing the street | Scenery |

## Sound

Sound follows the same toy idea as the visuals: simple, warm, wooden.

- **Moo:** a low, rising-then-falling sawtooth voice (about 100 → 136 → 90 Hz) through a filter that opens and closes like a mouth, with gentle vibrato. It always arrives together with the "Moo!" bubble, so you can see and hear the same warning.
- **Push tock:** a short wooden knock. A Perfect adds a small chime whose pitch rises with the streak, so a good rhythm sounds like it's climbing. Too early is a dull clunk.
- **Crash thud:** a soft low thump, not harsh.
- **Traffic:** each vehicle has its own horn and engine. An auto's bulb horn is nasal and squeezed; a jeepney's is a two-note blare, lower and longer; a tricycle's is a thin, quick meep. The engine of the nearest vehicle swells as it comes close: an auto's put-put, a jeepney's low diesel, a tricycle's higher buzz.
- **Animals:** a dog's two rough barks (a single yelp for a nip), a rooster's three startled squawks, a cow's moo.
- Everything is synthesized, quiet by default (master gain 0.7), and silent until the first interaction.

**Voice.** The neighbours' lines are the game's sense of humour: short and cheeky in the local street language, teasing but never cruel. In Mumbai that's Bambaiya ("gadhe", donkey, is as rude as it gets); in Manila, Taglish ("Bulag ka ba, pare?", are you blind, mate?, is as rude as it gets). Each city's jokes come from its own street life: the auto meter in Mumbai, the jeepney fare ("Bayad po, isa!") in Manila. Never mock a place or its people, and no jokes about poverty or crime. The rules:

- Each moment has 2 to 5 lines, and the same line never plays twice in a row.
- At most one line every 2.2 s, and only at moments that matter: the start, Perfect streaks, mistakes, crashes and a new best.
- Every line is readable: the bubble always shows it with an English gloss, so the joke lands without sound and for anyone who doesn't speak the language.
- Lines in a language the team doesn't speak should be checked by a native speaker before they're voiced.
- Spoken lines are **pre-made clips** that ship with the game (see [`VOICE-LINES.md`](VOICE-LINES.md)): two natural voices per city made with ElevenLabs, a young cheeky neighbour for the commentary and an older driver for the drivers' yells. Loud and quick, grinning rather than angry. The browser's live text-to-speech was tried and dropped: it sounded robotic and comical and couldn't do the attitude. Better a silent bubble than a robot.

## 3D style

- Low-poly, flat-shaded shapes (`MeshPhongMaterial` with `flatShading`), with one warm sun from ahead-left casting soft shadows toward the camera.
- The ground uses vertex colours with slight random variation, so the lane and grass look hand-painted rather than flat.
- Rolling hills lift the lane and its neighbouring fields together; the far fields flatten out into the horizon.
- Fog in Haze colour fades the distance; hills and the sun disc are a backdrop that moves with the camera.
- Small dust puffs trail behind the tire at speed and burst on pushes and crashes.
- **Cities:** building fronts are painted onto canvases rather than modelled, so they carry lots of detail at little cost; a second "glow" canvas lights the windows and shop boards at dusk. Awnings, kerbs, tanks and wires are simple 3D shapes in front of them. The fog is closer (orange in Mumbai), and the skyline is a flat, hazy backdrop.
- **Manila** uses the same tricks with brighter, cooler light and a closer fog than the country; the jeepney's painted sides and route sign are canvases too, and bunting is one mesh per wire with a colour per flag.

## Motion

| Motion | Spec |
|---|---|
| Press | 120 ms, 3 px drop on buttons and keys |
| Card | 240 ms rise and fade-in |
| Warning | The speed gauge bobs 3 px every 0.5 s while you need to push |
| World pick | The chosen world button presses down; the whole scene behind the card switches at once |
| Voice | The bubble rises 10 px and scales up from 94% over 260 ms, and hides after 2.6 s |
| Tire pick | The chosen card turns Hay and presses down over 120 ms; the 3D tire behind the card switches at once |
| Timing | Rating pop-up: 0.7 s pop, rise and fade |
| Stick swing | Pulls back for 0.18 s, returns to the tire at 0.5 s; the tip glows during the Perfect window |
| Autos | Wheels spin with speed; the driver's head shakes as he honks; autos brake smoothly and glide between sides |
| Dogs | Asleep, legs folded and tail lazily wagging; when chasing, legs gallop with speed, the body bobs, the tail wags fast and the head jerks on each bark |
| Cows | Legs swing with walking speed, the head dips to graze, the tail sways, the body turns to cross |
| World | Tire spin, lean, wobble and dust follow the real speed |
| Reduced motion | Interface animations (card rise, gauge bob, pop-up movement, voice bubble rise) turn off under `prefers-reduced-motion` |

## Don'ts

- Don't use Mud or Gutter for anything that isn't dangerous.
- Don't put a run-ending piece on the road without something tall or bright that marks it from a distance; flat pieces are hard to see from the low camera.
- Don't use real shop names, brands or logos on the city boards or vehicles; keep them made up and generic. Real place names (a jeepney's route sign) are fine.
- Don't let a voice line play without its text and translation, or cover the card with it.
- Don't use soft, blurred shadows; the toy look depends on hard edges.
- Don't put text straight on the 3D view without a chip or card behind it.

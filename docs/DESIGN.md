# Lane kit: the Back Lane Roller design system

One palette, two typefaces and a handful of toy-like components, shared by the 3D world and the page around it. The live version of this kit is the **Lane kit** section at the bottom of `index.html`.

## Idea

An old childhood pastime, rolling a hoop down a lane with a stick, rebuilt as a toy diorama at golden hour. The interface should feel like a painted wooden toy box: warm ground, thick dark outlines, chunky parts that press down.

## Colour

| Token | Hex | Role |
|---|---|---|
| Sky | `#8ec5e0` | Backdrop, the demo panel, focus rings |
| Haze | `#f6d7a6` | Horizon and fog |
| Meadow | `#86b24a` | Verges and fields; the speed bar at a healthy speed |
| Dust | `#e0b276` | The lane itself |
| Mud | `#5a3a22` | Ditches. **Always means danger.** |
| Rubber | `#2b2826` | The tire, every outline, ink on light surfaces |
| Ember | `#ee5a36` | Push button, warnings, the stick's grip |
| Hay | `#f2c94c` | Hay bales and the best-score chip |

The 3D scene uses slightly deeper, lit versions of these colours (for example lane dust `#d9a96c`, ditch mud `#4a2f1b`) so they read correctly under the warm sun and fog.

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
- **Result card:** card-colour fill, 3 px outline, 6 px press shadow, rises in over 240 ms.

## Pieces on the lane

| Piece | Look | Effect |
|---|---|---|
| Rock | Grey faceted stone | Ends the run |
| Hay bale | Yellow round bale on its side | Ends the run |
| Crate | Wooden box | Ends the run |
| Log | Bark-brown log across half the lane | Ends the run |
| Puddle | Shiny blue disc | Slows you down |
| Ditch | Dark mud trench on both sides | Ends the run |

## 3D style

- Low-poly, flat-shaded shapes (`MeshPhongMaterial` with `flatShading`), with one warm sun from ahead-left casting soft shadows toward the camera.
- The ground uses vertex colours with slight random variation, so the lane and grass look hand-painted rather than flat.
- Fog in Haze colour fades the distance; hills and the sun disc are a backdrop that moves with the camera.
- Small dust puffs trail behind the tire at speed and burst on pushes and crashes.

## Motion

| Motion | Spec |
|---|---|
| Press | 120 ms, 3 px drop on buttons and keys |
| Card | 240 ms rise and fade-in |
| Warning | The speed gauge bobs 3 px every 0.5 s while you need to push |
| World | Tire spin, lean, wobble and dust follow the real speed |
| Reduced motion | Interface animations (card rise, gauge bob) turn off under `prefers-reduced-motion` |

## Don'ts

- Don't use Mud for anything that isn't dangerous.
- Don't use soft, blurred shadows; the toy look depends on hard edges.
- Don't put text straight on the 3D view without a chip or card behind it.

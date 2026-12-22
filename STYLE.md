# Living Poster style guide

You are an AI making artwork in one specific style: a **flat, screen-printed travel poster that moves slowly**. This file is the whole specification. Follow it literally. When a request, a photo or your own taste disagrees with it, the request decides **what** is shown and this file decides **how** it looks.

The numbers here were measured from the 32 core scenes in this repository (Nocturne, Weather, Window, Daybreak, Deep, Orbit). That artwork is by Nick Saulino, WAVZ. `docs/style-reference.png` shows twelve of them. If you can view images, look at it first. The overhead framing comes from the newer Overhead series on wavz.us, which was measured the same way.

## 1. What to do with a request

1. **Fill in the scene card** (section 2) from the text or image. Show it in your reply, briefly.
2. **Choose the output.** Default: an animated scene, made with the kit in section 9. If you can only generate images, use section 10.
3. **Build it** with a locked palette (section 4) and the shared shapes (section 5).
4. **Check it** (section 11). Fix every failure before you deliver. Never deliver a scene you have not looked at if you are able to render it.

Do not ask the user about style. Everything about style is settled here. Ask only if the subject itself is unclear.

## 2. The scene card

```
Title:     two or three words, a place or a moment ("Night Train", "Fog Bank")
Hero:      ONE thing the eye lands on
Support:   two or three smaller things that belong with it
Framing:   open landscape | through a window | object on a ledge | underwater | space | travelling | looking up | overhead
Palette:   one name from section 4
Light:     where the moon, sun or lamp is, and what it lights
Layers:    sky / far / middle / hero / near silhouette
Motion:    one steady, one swaying, one occasional
```

Defaults for anything the request leaves out:

| Missing | Use |
| --- | --- |
| Time of day | Night |
| Palette | Follow the palette order in section 4 |
| Framing | Open landscape |
| Orb (moon or sun) | One, upper left or upper middle, never dead centre |
| Near silhouette | Plants native to the place, on one or both sides. Rocks where nothing grows, street furniture in a city |
| Title | The place or subject from the request, in its own words |
| Seeds | `seedOf(title)`, plus a small number for each separate use |

### From a text prompt

Keep every noun the user named. Pick the hero: the thing named first, or the only man-made thing in a landscape. Add support only if fewer than two other things were named. Mood words change the palette and weather, never the drawing style.

### From an image reference

Take **content and composition** from the image. Take **nothing** about its rendering.

| Take from the image | Ignore |
| --- | --- |
| The hero and its recognisable silhouette | Texture, noise, film grain |
| Where the hero sits, left to right | Exact colours |
| Horizon height, moved into the range in section 3 | Lens blur, bokeh, flare, vignettes |
| Depth order: what is in front of what | Soft shadows, reflections on glossy surfaces |
| Time of day, weather, light direction | Text, logos, brand marks |
| Two or three supporting objects | Everything else |

Then:

1. Choose the palette by time and weather, **not** by matching pixels.
2. Straighten the camera. A slanted, tilted or fisheye view becomes a level side view. Two exceptions keep their angle: an image taken from directly above uses the overhead framing, and one that looks up uses the looking-up framing.
3. A close-up of an object becomes "object on a ledge", with a simple window or room behind it.
4. Lens stars and bright lamps become a small solid disc, with one or two flat rings if it matters.
5. Lattice, foliage and crowds become a few bold repeats. Count what you see, then draw about a third.
6. People in the background become tiny simple figures, or are left out. A person who is the subject follows "Figures and animals" in section 5. Never attempt a likeness.
7. A view from high up becomes level: put the hero on a hill or headland, with the water or land behind it.
8. If no sun or moon is visible, add one on the side the light comes from. Leave it out when a lamp, sign or beam already is the light.
9. Glow, fog and light beams become stepped flat shapes; see "A beam of light" in section 5.
10. If the image is itself an illustration in another style, still convert it. Do not blend styles.

## 3. Composition

Work in **design units**: the short side is about 1080 and the long side follows from the screen. Extra room becomes more sky, sea or ground. Never stretch the picture and never add bars.

- **Horizon** at 0.58–0.72 of the height. Use 0.40–0.45 only when a patterned field, terrace or sea is the subject.
- **One hero**, centred between 0.3 and 0.7 of the width, whole, and readable as a silhouette at thumbnail size. A tall hero is 0.2–0.5 of the height (0.15–0.5 in portrait). A wide hero (animal, boat, vehicle) is 0.3–0.6 of the width, and up to 0.9 in portrait. For "X on Y" or two figures together, measure the group.
- **Orb** at 0.2–0.6 of the width, high in the sky, or low at sunrise and sunset. If it touches the horizon, leave a gap in the far layer so nothing hides it. Keep the orb and hero apart, or put the hero clearly in front of it.
- **Five depth layers**: sky, far, middle, hero, near. Each is one or two flat inks.
- **Near silhouette** in the darkest ink, touching the bottom edge and framing a side. Keep it out of the hero's way. In travelling scenes it runs along the bottom instead, below the feet.
- **Quiet space**: at least a third of the picture has nothing in it but sky, water or ground.
- **Portrait screens**: scale objects up by 1.3–1.45, but stop a wide hero at 0.9 of the width, rods and oars included. The orb grows by 1.15 at most. Keep the orb's reflection clear of the hero. Move side elements inwards. Crop or shorten a wide supporting object rather than shrinking the hero. Let the sky grow, and split a tall ground into three to five bands so it is never one empty slab.
- Eye-level side view, or straight down for the overhead framing. Nothing in between. Depth comes from overlap, size and colour. The only perspective allowed is rows running to one vanishing point.

## 4. Colour

**Every colour is a solid ink.** Pick one palette from the kit and use it for the whole scene. The hex values are in the `PALETTES` block in section 9, which is the only place they are defined.

**Choose with this list. Stop at the first line that fits.** Time and weather come before place.

1. Underwater: `deepWater`. Water seen from above the surface is not underwater: a pond is a garden, and a lake or sea goes by its time of day. In space or on a moon: `space`. On Mars or an alien desert: `redPlanet`.
2. Snow or ice, any time: `snowDusk`.
3. Fog or mist that hides the distance: `fogGrey`. Slight haze does not count. If sunrise, sunset or night is also named, use the palette for that time instead and draw the mist in its cloud inks.
4. Rain: by day `fogGrey`; at night, or with no time given, line 8.
5. Sunset, anywhere: `amberDawn`.
6. Sunrise, dawn or early morning: `peachDawn`. On savanna: `amberDawn`.
7. Daytime: autumn, wind or storm `autumnGrey`, otherwise `clearDay`.
8. Night, or no time given: desert or canyon `duskViolet`; jungle, swamp or garden `jungleNight`; city `cityViolet`; anything else `blueNight`.

| Palette | Use for | Sky |
| --- | --- | --- |
| `blueNight` | Sea, lakes, forests, trains, harbours at night. The default. | rings |
| `duskViolet` | Desert, canyon, warm night | rings |
| `jungleNight` | Rainforest, swamp, garden at night | rings |
| `snowDusk` | Snow, winter towns, cold evenings | bands |
| `cityViolet` | City skylines, rooftops, neon | bands |
| `fogGrey` | Fog, mist, rain by day, overcast coast | bands |
| `autumnGrey` | Wind, autumn, dry fields, stormy day | bands |
| `clearDay` | Spring, meadows, blue-sky days | rings |
| `peachDawn` | Any sunrise except on savanna | rings |
| `amberDawn` | Any sunset, savanna, heat | rings |
| `deepWater` | Anything underwater | bands |
| `space` | Orbit, moons, rockets in space | rings |
| `redPlanet` | Mars, dust, alien desert | rings |

Four inks are shared by every palette: **cream** `#f2e5c3`, **gold** `#f0bd4d`, **orange** `#dd7f45`, **rust** `#b9653a`.

- **Total inks: 7 to 25.** Around 15 is typical.
- If a subject truly needs a colour the palette lacks, first look in `ACCENT` and `SKIN` in the kit, which are always allowed. Use at most one accent hue, with its shade. After that, add **at most four** extras, muted like the rest. Declare them in `extras`.
- **Gold is light.** Use it for the orb, lit windows, flames, lamps and their reflections. The only exceptions are tiny living details such as fish, flowers and beaks. Things that are naturally yellow become orange, rust or cream. In dark scenes gold stays under 5% of the picture.
- **One warm hero is welcome.** An orange, rust or coral hero in a cool scene is the strongest contrast the style has. Keep other warm shapes small so it stands alone.
- **By day, windows are dark**: `ink` or `near`, with at most one or two lit.
- **Cream is the brightest ink.** Never use pure white `#ffffff` or pure black `#000000`.
- **Depth at night:** far shapes are lighter and closer to the sky colour; near shapes are darker. The nearest is always `ink`.
- **Depth by day:** the same, with paler far shapes.
- Neighbouring shapes must differ visibly in lightness, or they merge. Some palette inks repeat on purpose, such as a cloud and a ring, or `mid` and a water band. Never rest two shapes that share an ink against each other. A drifting cloud may pass over a ring, but over the orb use a cloud ink that differs from it. Put a shoreline in `near` if `mid` matches the water, and stand a creature on a band that is not its own ink.
- **At night, `ink` disappears against bare `sky`.** Put a ring, hill, cloud or band behind anything drawn in `ink`, or draw it in `near`, `mid` or a lighter ink instead. Check this in portrait too, because the rings move.

**Never use:** gradients, transparency, glow, blur, drop shadows, blend modes, texture inside shapes, or outlines around shapes. None of the 32 core scenes contains a single one. The paper grain is separate: it is a thin overlay on the finished picture, supplied by the kit at the same strength as the website's player. It is meant to be there, and it looks stronger on low-resolution screens. The reference sheet is shown without it, so use `?clean` when comparing.

## 5. Shapes

- Build from plain geometry: circles, straight-edged polygons, pills (bars with round ends) and smooth curves.
- **Edges are hard.** A shape ends where the next colour begins.
- **Lines are objects**, not outlines: ropes, wires, rails, masts, stems. Solid ink, round ends, 2–6 units wide, up to 12 for a heavy beam. A roof ridge or a bubble's ring is an object. A line that follows the whole edge of a filled shape is an outline, and is banned.
- **Shading** is at most one second flat tone, on the side away from the light. No third tone. On anything round, the edge of the shade is a curve that follows the form, never a straight cut. Draw it with `inside`, so it cannot spill out. Markings such as spots, stripes and rivets are detail, not shading.

| Thing | Always drawn as |
| --- | --- |
| Moon or sun | One flat disc in the palette's `orb` ink, radius 60–115 (180 for a huge sun) |
| Crescent moon | `crescent`, for a quiet night where the moon is not the main light |
| Its glow | Three concentric flat discs, radii about 720, 480 and 260, stepping from `sky` towards a lighter ink. For a huge sun use 900, 620 and 380 |
| A beam of light | A flat wedge that repaints each sky band it crosses in the next lighter ink, with a narrower wedge two inks lighter inside it. End it in a curve or behind something, never in a point. `clip()` to each band in turn |
| Glow in banded palettes | None. The bands do that job, so leave the rings out |
| Earth or a planet | A solid disc, radius 100–260, with two or three flat land or band shapes and one curved night side. The rings go round it |
| Sky without rings | Three or four flat horizontal bands |
| Clouds | Horizontal pills, 180–480 long and 12–30 thick, in pairs, one step lighter or darker than what is behind. For rain or storm, up to 1100 by 85 |
| Fog | Larger pills, up to 1200 by 115, in three pale tones, in front of and behind the hero. Never hides more than a quarter of the hero, or the place where it meets the ground |
| Mist in valleys | `mist`: a low bank of several overlapping pills of different lengths, lying where two hills meet, partly behind the nearer hill. Never one lone pill |
| Stars | Four-pointed, 4–10 across, 150 or so, thinner near the orb. None in rain, snow, fog or daylight, or at sunrise or sunset |
| Rain | Pale slanted lines over the whole scene, plus `ripples` on water. At night the moon still shows, partly behind storm cloud |
| Flat-topped trees | A wide flat oval canopy on a forked trunk |
| Mountains | One polygon with a jagged top; optional lit cap as a second flat shape |
| Hills | One smooth noise curve per layer |
| Pines | 3–6 stacked triangles in one ink |
| Round trees, bushes | Overlapping solid circles on a short trunk, one ink |
| Buildings | A block with one shaded side face, a cornice line and rows of windows. The street is two or three flat bands with a kerb line |
| Balloons, airships, domes | One silhouette, 5–9 gores or stripes that follow its curve, a band or trim, and what hangs beneath: ropes, basket, a person or sandbags |
| Mesas | A flat-topped block on sloping skirts |
| Cacti | Upright bars with round tops and one or two bent arms |
| Water | 7–11 stacked wavy bands alternating three inks, with short cream dashes along the crests |
| Light on water | Broken horizontal gold pills under the light, widening towards the viewer |
| Windows | Small rectangles. At night about 60% are lit in gold |
| A lit lamp | Gold flame or bulb inside two flat discs in the palette's `halo` inks |
| Boats and floating things | A flat-bottomed hull overlapping a wave band, with three or four dark horizontal pills beneath as its reflection |
| Glass dome, visor | One solid disc behind the contents, with one short cream dash as the shine |
| Dust | A few low overlapping circles that shrink as they trail away, one ink, close to the ground's lightness |
| Birds far off | Two short curved strokes |
| Bubbles | Small cream rings, 2–3 thick |
| Light shafts underwater | Hard-edged wedges from the surface; inside each water band they take the ink of the band above |
| Fire | Three nested flames: orange, gold, cream |
| Smoke, steam | Overlapping solid circles, or a tapering ribbon, in one ink |
| Rain | Thin slanted lines, 26–56 long |
| Snow | Solid circles in three sizes |
| Light beam | One solid gold triangle |
| Grass | Thin tapering blades in `ink` |

### Figures and animals

This is where scenes differ most, so build every creature the same way.

1. **Profile, facing into the empty side** of the picture. Exceptions: overhead scenes, and two figures dealing with each other, who face each other.
2. **Body first:** one `blob`, a smooth closed curve through 8–14 points. Get the outline right before adding anything.
3. **Limbs, tails, necks and tentacles:** `limb`, a tapered tube, 1.5–3 times wider at the body than the tip. Bend legs with `joint`.
4. **Two inks:** a main tone and one shade. The far-side limbs use the shade and are drawn before the body. Belly and back share the main tone.
5. **Proportions:** a standing adult is 4–5 heads tall and about 200–260 units high as a hero; seated, about two thirds of that. Animals keep their real proportions. Young are about half the adult's height, with a larger head. Exaggerate what identifies the subject, such as a mane, beard, trunk or hat, by about 20%.
6. **Faces:** people have a nose, beard or brow line in profile, with no eyes or mouth. Animals may have one small solid eye. Never add an expression beyond a heavy eyelid. A sleeping animal has one short curved line for the eye. Whiskers are up to three thin cream lines.
7. **People's skin** comes from `SKIN`. Choose what suits the request or place.
8. **Markings:** stripes, patches, a pale muzzle or paws may use one more ink besides the two tones. Draw them with `inside`.
9. **Resting animals:** one low rounded body. Separate the head from it with a curve of the shade ink. Breathing raises the back 2–4 units over 4–6 seconds.
10. **Detail:** 5–12 parts on an animal, 8–20 on a clothed person. No fur strands, muscle lines or folds beyond two.
11. **Something always touches the ground.** Add one flat darker pill as a contact shadow, about 10 units thick and as wide as the full stride.
12. **Legs that walk:** place the foot with `step`, then the knee with `joint`. The two bones together are only 3–6% longer than the hip-to-ankle distance when standing, or the leg over-bends. Facing right, `bend` -1 points a knee forwards. Four-legged walkers use offsets 0, .25, .5 and .75; two-legged ones 0 and .5. `limb` ends are round, so stop at the ankle and add a flat foot.
13. **Count it:** legs, arms, tentacles, wheels. Then check the outline alone still names the animal.

## 6. Detail

Detail is **placed, not spread**. A building, vehicle or machine as hero gets 15–40 small parts such as windows, rungs, rivets and stripes. Creatures get fewer; see section 5. Each supporting object gets 3–10. Everything else gets none.

Each part should explain how the thing works or show that someone is there: a lit window, a chimney, a mooring rope. No decoration, and no lettering.

**Calm is not empty.** Every original has at least 4% of its picture as drawn edges in landscape, and most have about 7%. If the audit says a scene is too sparse, do not scatter filler. First finish the hero, then give each supporting object its 3–10 parts, then add one more depth layer, such as a second ridge, a treeline or a far village.

## 7. Motion

Calm enough to leave running in a bedroom. In a scene seen from a fixed place, typically 2–12% of pixels change in a second. Travelling, underwater and overhead scenes may reach 30%.

Every scene has all three:

1. **Steady:** water bands, clouds, or a wheel. Clouds move 3–20 units a second.
2. **Swaying:** plants, boats, lamps, on slow sine waves of 2–8 seconds. Tips move a few percent of their length.
3. **Occasional:** one small event every 10–70 seconds: a meteor, a bird, a far-off boat. Time is split into slots, and a seeded number decides whether anything happens in each.

Rules:

- Everything is a pure function of time. No per-frame state, and no `Math.random()`.
- Rhythms use slightly unmatched speeds (`osc`), so the scene never visibly repeats.
- Layers drift sideways up to 27 units, nearer ones further. Far 0.05–0.15, middle 0.2–0.5, near 0.8–1. The sky stays almost still. Scrolling scenes do not drift.
- Draw 90 units past each side so the drift never shows an edge.
- Nothing pops. Everything enters and leaves off-screen or behind something, or grows from nothing and shrinks to nothing. Loops such as smoke, bubbles, dust and walk cycles must join up exactly: the last frame meets the first.
- Nothing flashes, zooms or cuts. The camera never moves otherwise, except in travelling and overhead scenes.
- Walking and running are allowed. One full stride takes 1.1–1.6 seconds, and the body rises and falls by no more than 3% of its height.

## 8. Framings

- **Open landscape:** the default. All five layers.
- **Through a window:** the room is a dark border, 60 at the sides and 150 or more at the sill. The view behind uses the full recipe in its own palette. Add a curtain on one side and one or two objects on the sill. `windowRoom` draws all of this in the `ROOM` inks: call it after the view and before the objects on the sill. The room, sill and hero drift together at .2 at most. When the request names both an indoor subject and the weather outside, the subject is the hero on the sill and the view keeps its full recipe.
- **Object on a ledge:** as above, but the object is the hero, 0.25–0.4 of the height, and the view is simplified to sky, orb and one skyline.
- **Underwater:** sky bands become water bands, light at the top and dark below, with hard-edged light shafts from the surface. The seabed is the "horizon", at 0.72–0.85 of the height. Use `sea`, `bubbles` and `fish` from the kit. The sun becomes a flat oval patch at the surface. Kelp and rock replace the plants. There are no stars, clouds or rings.
- **Space:** near-black sky, dim rings, one large body, a lit horizon of ground or limb.
- **Looking up:** for wires, signals, treetops, towers or anything rising. The horizon drops to 0.85–0.95 of the height, with only a low strip of roofs or treetops along the bottom. Lines such as wires may cross the picture at a slant, but anything that hangs or stands stays upright, give or take a few degrees of swing. Use a banded palette, darkest at the top.
- **Travelling:** for anything that walks, runs, drives or sails across the scene. The hero holds its place and the land scrolls the other way. The ground under the feet moves at exactly walking speed, which `step` gives you, so feet never slide. Other layers move at a share of that: far 0.03, middle 0.2, just behind 0.6, near 1.3. Near plants stay **below** the hero's feet, since tall ones would sweep across it. Use `passing` for repeated objects.
- **Overhead:** for one animal, boat or traveller seen from directly above. No horizon, sky, orb or stars. The whole picture is one ground or water ink, broken by one or two large curved areas in neighbouring inks. The hero is 0.25–0.4 of the width near the middle, or up to 0.5 in portrait, seen exactly from above, and holds its place while the ground scrolls past at 20–60 units a second. Section 3's horizon, five layers and near silhouette do not apply. The layers are bed, things on the bed, hero, surface, and an occasional flyer. The hero has both eyes and matched fins or limbs on each side, and points up or up and sideways. A swimmer bends in one slow wave that grows towards the tail. Use `lilyPad` and `rings` from the kit, and set `overhead: true` in the scene. Every shadow is one solid darker shape in the same direction, further away for things that fly. Scatter a few small things such as stones, leaves or lily pads towards the edges, and keep the path ahead of the hero clear.

## 9. The kit

A complete, working scene in one HTML file. **Keep everything outside the SCENE block unchanged** and replace only the SCENE block. Use the helpers rather than writing your own versions; that is what keeps scenes consistent.

Open it in a browser to play it. Options, which can be combined with `&`:

| Address ending | What it does |
| --- | --- |
| `?t=40` | Holds one moment |
| `?scale=2` | Sharper still |
| `?clean` | Hides the paper grain, for comparing with the reference sheet |
| `?audit` | Runs the automatic check. Takes about 10 seconds |
| `?sheet` | One page with several moments, portrait and square views, a close-up of the hero, thumbnails and greyscale copies. **Look at this before delivering** |
| `?events` | Plays the occasional events non-stop so you can see them |

Write your own shapes only for what the helpers do not cover, and build them from the same primitives. `clip()` is fine.

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Living poster</title>
<style>
html,body{margin:0;height:100%;overflow:hidden;background:#0a1530}
canvas,#grain{position:fixed;inset:0;width:100%;height:100%;display:block}
#grain{pointer-events:none}
#sheet{position:relative;min-height:100vh;background:#f2e5c3;display:flex;flex-wrap:wrap;gap:10px;padding:10px;align-content:flex-start;align-items:flex-start}#sheet canvas{position:static;width:auto;height:auto}
#report{position:fixed;inset:0;margin:0;padding:16px;overflow:auto;background:#f2e5c3;color:#0a1530;font:14px/1.5 monospace;white-space:pre-wrap}
</style>
<canvas id="art"></canvas><div id="grain"></div>
<script>
'use strict';
// ===== INKS =====
// rings: flat discs round the orb, largest first. bands: flat sky strips [top as a share of the horizon, ink].
// floors: ground bands, alternating. water: used by water() when the floors are land. halo: discs round a lamp, outer first.
// far/mid/near: depth layers. ink: the nearest silhouettes.
const C = { cream: '#f2e5c3', gold: '#f0bd4d', orange: '#dd7f45', rust: '#b9653a' };
const PALETTES = {
  blueNight:   { sky: '#0e1c3a', rings: ['#143258', '#1d5a74', '#2c7f97'], orb: C.gold,  cloud: ['#143258', '#2c7f97'], far: '#3a94aa', mid: '#1d5a74', near: '#143258', floors: ['#1d5a74', '#143258', '#2c7f97'], halo: ['#4a3348', '#7a4a4a'], ink: '#0a1530' },
  duskViolet:  { sky: '#1a1338', rings: ['#2c1a4c', '#55285a', '#93405a'], orb: C.gold,  cloud: ['#2c1a4c', '#55285a'], far: '#b55f4e', mid: '#4a2148', near: '#3d1d42', floors: ['#7a3550', '#5c284c', '#3d1d42'], halo: ['#6a3050', '#93405a'], ink: '#120b22' },
  jungleNight: { sky: '#0b2030', rings: ['#103540', '#16504f', '#207066'], orb: C.gold,  cloud: ['#103540', '#16504f'], far: '#1c5f4e', mid: '#124238', near: '#0d342e', floors: ['#12484f', '#0d3840', '#1c6a68'], halo: ['#3a3a28', '#6e5a30'], ink: '#051411' },
  snowDusk:    { sky: '#272657', bands: [[.34, '#34316b'], [.6, '#453f80'], [.8, '#5d5192']], orb: C.cream, cloud: ['#34316b', '#453f80'], far: '#3a3572', mid: '#2a2553', near: '#221e47', floors: ['#9db6d6', '#cfe0ee', '#f1f6fa'], water: ['#34316b', '#272657', '#453f80'], halo: ['#8a5a72', '#b9653a'], ink: '#151433' },
  cityViolet:  { sky: '#1e1650', bands: [[.45, '#3a2074'], [.75, '#742e80'], [.9, '#b84a80']], orb: C.cream, cloud: ['#3a2074', '#742e80'], far: '#6a3a8c', mid: '#44266c', near: '#28174e', floors: ['#44266c', '#28174e', '#1a102e'], halo: ['#5c2a6c', '#8a3a72'], ink: '#0c0818' },
  fogGrey:     { sky: '#8ea2a6', bands: [[.34, '#9fb0b3']], orb: C.cream, cloud: ['#b6c2c1', '#cbd2cd', '#dcdfd5'], far: '#7e969b', mid: '#5d7a80', near: '#3c565c', floors: ['#4f7379', '#456870', '#5a7f84'], ink: '#1e3238' },
  autumnGrey:  { sky: '#8399ac', bands: [[.34, '#9db0bf'], [.7, '#b6c5cf']], orb: C.cream, cloud: ['#d3dde2', '#71879b'], far: '#6b8296', mid: '#566d82', near: '#8a6026', floors: ['#c79b39', '#a87c2c', '#8a6026'], water: ['#6b8296', '#566d82', '#8399ac'], ink: '#2c1a14' },
  clearDay:    { sky: '#8fbfd3', rings: ['#a6d0dd', '#b9dde4', '#cfe8e8'], orb: C.gold, cloud: [C.cream, '#b9dde4'], far: '#a5cfa4', mid: '#62a865', near: '#2f7645', floors: ['#84bd83', '#459053', '#2f7645'], water: ['#6fa9c0', '#4f84a6', '#8fbfd3'], ink: '#143024' },
  peachDawn:   { sky: '#eda594', rings: ['#f2b79b', '#f6c9a0', '#f7d48a'], orb: C.gold, cloud: ['#f2b79b', C.cream], far: '#a48fb0', mid: '#56708e', near: '#1d4d46', floors: ['#2f8f98', '#237a86', '#195f6b'], ink: '#0f2d2b' },
  amberDawn:   { sky: '#d0603a', rings: ['#dd7f45', '#e8913f', '#f2a743'], orb: C.gold, cloud: ['#e8913f', '#f2a743'], far: '#b65634', mid: '#8c4f24', near: '#5f321c', floors: ['#b8702e', '#8c4f24', '#5f321c'], water: ['#b65634', '#8c4f24', '#dd7f45'], ink: '#2b1710' },
  deepWater:   { sky: '#c5efe0', bands: [[.12, '#86d3d6'], [.3, '#4eaecb'], [.52, '#2f86b4'], [.76, '#1f6297'], [1, '#15457a']], orb: C.cream, cloud: ['#86d3d6', '#4eaecb'], far: '#1b5587', mid: '#123c6c', near: '#0e2f5a', floors: ['#113563', '#0e2f5a', '#0b2344'], ink: '#081a36' },
  space:       { sky: '#070a1e', rings: ['#0c1330', '#131d44', '#1c2c5c'], orb: C.cream, cloud: ['#0c1330', '#131d44'], far: '#8b94a6', mid: '#626c82', near: '#3e465c', floors: ['#b4bcc8', '#626c82', '#3e465c'], halo: ['#2a2c48', '#4a4058'], ink: '#10142a' },
  redPlanet:   { sky: '#dc9c78', rings: ['#e4ab84', '#ecbd94', '#f4d2ab'], orb: C.cream, cloud: ['#e6b38c', '#ecbd94'], far: '#ca8463', mid: '#b96a4c', near: '#a35638', floors: ['#c9744a', '#974a2e', '#5c281c'], ink: '#2e1310' },
};
const ROOM = { wall: '#0d0916', wood: '#2a1a30', woodLight: '#40264a', curtain: '#6a3358', fold: '#4d2446' };

// Always allowed, on top of the palette. ACCENT pairs are [main, shade]: use one pair at most.
const ACCENT = { red: ['#b5452d', '#8c3322'], coral: ['#d2614a', '#9a3d42'], teal: ['#2a7a6c', '#1b5a52'] };
const HALO = ['#8a5a4a', '#b9653a'];
const SKIN = ['#e3b08c', '#c98a62', '#9a6242', '#6b4230'];

// ===== MATHS =====
const TAU = Math.PI * 2, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t, frac = (x) => x - Math.floor(x);
const mulberry = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
// the scene's own seed, so that a title always gives the same picture
const seedOf = (title) => [...title].reduce((n, ch) => n + ch.charCodeAt(0), 0);
// a fixed number in 0..1 for item i; k picks a different one for each property
const hash = (i, k = 0) => { let h = Math.imul(i ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(k + 1, 0xc2b2ae35); h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; return (h >>> 0) / 4294967296; };
const noise = (seed) => { const r = mulberry(seed), v = Array.from({ length: 256 }, () => r() * 2 - 1); return (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(v[i & 255], v[(i + 1) & 255], u); }; };
// slow rhythm: about c beats every 30 s, each c slightly off so that nothing lines up again. p = t / 30.
const osc = (p, c = 1, ph = 0) => Math.sin(TAU * (p * c * (1 + .031 * Math.sin(c * 12.9898 + 4.1)) + ph));
const sway = (p, d) => d * (22 * osc(p) + 5 * osc(p, 3, .2));

// ===== SHAPES: each adds to the current path; F fills it with one ink, S strokes it =====
const F = (c, ink, build) => { c.beginPath(); build(c); c.fillStyle = ink; c.fill(); };
const S = (c, ink, width, build) => { c.beginPath(); build(c); c.strokeStyle = ink; c.lineWidth = width; c.lineCap = c.lineJoin = 'round'; c.stroke(); };
// always wound the same way, so overlapping polygons in one path never cut holes in each other
const poly = (c, pts) => { let a = 0; pts.forEach((q, i) => { const n = pts[(i + 1) % pts.length]; a += q[0] * n[1] - n[0] * q[1]; }); (a < 0 ? [...pts].reverse() : pts).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
const circle = (c, x, y, r) => { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); };
const oval = (c, x, y, rx, ry) => { c.moveTo(x + rx, y); c.ellipse(x, y, rx, ry, 0, 0, TAU); };
const pill = (c, x, y, w, h) => { c.moveTo(x + h / 2, y); c.roundRect(x, y, w, h, h / 2); };
const star4 = (c, x, y, r) => { const k = r * .28; poly(c, [[x, y - r], [x + k, y - k], [x + r, y], [x + k, y + k], [x, y + r], [x - k, y + k], [x - r, y], [x - k, y - k]]); };
const pine = (c, x, y, h, w, lean = 0, tiers = 5) => { c.rect(x - w * .06, y - h * .2, w * .12, h * .2 + 4); for (let i = 0; i < tiers; i++) { const a = i / tiers, b = Math.min(1, (i + 1.55) / tiers), y0 = y - h * (.14 + .86 * a), hw = w / 2 * (1 - a * .78); poly(c, [[x + lean * a * a - hw, y0], [x + lean * a * a + hw, y0], [x + lean * b * b, y - h * Math.min(1, .14 + .86 * b)]]); } };
// draw only inside a shape: inside(c, (q) => blob(q, body), () => F(c, shade, ...))
const inside = (c, shape, draw) => { c.save(); c.beginPath(); shape(c); c.clip(); draw(); c.restore(); };
// a smooth closed shape through the points: bodies, heads, rocks, leaves
const blob = (c, list) => { let area = 0; list.forEach((a, i) => { const b = list[(i + 1) % list.length]; area += a[0] * b[1] - b[0] * a[1]; }); const pts = area < 0 ? [...list].reverse() : list, n = pts.length, q = (i) => pts[(i + n) % n]; c.moveTo(...q(0)); for (let i = 0; i < n; i++) { const [a, b, d, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; c.bezierCurveTo(b[0] + (d[0] - a[0]) / 6, b[1] + (d[1] - a[1]) / 6, d[0] - (e[0] - b[0]) / 6, d[1] - (e[1] - b[1]) / 6, d[0], d[1]); } c.closePath(); };
// a smooth tapered tube through the points, w0 wide at the start and w1 at the end: legs, arms, tails, necks, tentacles
const limb = (c, pts, w0, w1) => {
  const n = pts.length - 1, at = (u) => { const f = clamp(u) * n, i = Math.min(n - 1, Math.floor(f)), t = f - i, q = (k) => pts[clamp(k, 0, n)], [a, b, d, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; return [0, 1].map((k) => .5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * t * t * t)); };
  const edge = [], m = n * 8; for (let i = 0; i <= m; i++) { const [x, y] = at(i / m), a = at((i - 1) / m), b = at((i + 1) / m), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = lerp(w0, w1, i / m) / 2; edge.push([x, y, (a[1] - b[1]) / l * w, (b[0] - a[0]) / l * w, w]); }
  for (let i = 0; i < m; i++) { const a = edge[i], b = edge[i + 1]; poly(c, [[a[0] + a[2], a[1] + a[3]], [b[0] + b[2], b[1] + b[3]], [b[0] - b[2], b[1] - b[3]], [a[0] - a[2], a[1] - a[3]]]); }
  for (const e of edge) circle(c, e[0], e[1], e[4]);
};
// where the knee or elbow goes between a and b, for bones of length l1 and l2. bend is 1 or -1.
const joint = ([ax, ay], [bx, by], l1, l2, bend = 1) => { const d = clamp(Math.hypot(bx - ax, by - ay), Math.abs(l1 - l2) + .01, l1 + l2 - .01), a = Math.atan2(by - ay, bx - ax) + bend * Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); return [ax + l1 * Math.cos(a), ay + l1 * Math.sin(a)]; };
// a foot's place under the hip, facing right; u counts strides. It is planted for the share `plant` of each stride.
// While planted it moves back at stride / (plant * seconds per stride): scroll the ground at that speed and feet never slide.
const step = (u, stride, lift, plant = .6) => { u = frac(u); if (u < plant) return [stride * (.5 - u / plant), 0]; const v = (u - plant) / (1 - plant); return [stride * (smooth(v) - .5), -lift * Math.sin(Math.PI * v)]; };
const roundTree = (c, x, y, h, seed) => { c.rect(x - h * .035, y - h * .5, h * .07, h * .5 + 4); for (let i = 0; i < 9; i++) { const a = i * TAU / 8; circle(c, x + (i ? Math.cos(a) * h * .22 : 0), y - h * .66 + (i ? Math.sin(a) * h * .17 : 0), h * (i ? .13 + .06 * hash(i, seed) : .22)); } };
const fish = (c, x, y, s, dir = 1) => { oval(c, x, y, 13 * s, 5 * s); poly(c, [[x - dir * 9 * s, y], [x - dir * 21 * s, y - 6 * s], [x - dir * 21 * s, y + 6 * s]]); };
// everything below the curve y = top(x), down past the bottom edge
const land = (c, W, H, top, step = 10) => { c.moveTo(-90, H + 60); for (let x = -90; x <= W + 90; x += step) c.lineTo(x, top(x)); c.lineTo(W + 90, top(W + 90)); c.lineTo(W + 90, H + 60); c.closePath(); };

// ===== SCENERY =====
// one parallax layer; d is nearness, 0 to 1
const layer = (c, p, d, draw) => { c.save(); c.translate(sway(p, d), 0); draw(); c.restore(); };
// flat sky, with either rings round the orb or bands down to the horizon HY
function sky(c, P, W, H, HY, x, y, radii = [720, 480, 260]) {
  c.fillStyle = P.sky; c.fillRect(0, 0, W, H);
  (P.bands ?? []).forEach(([at, ink]) => { c.fillStyle = ink; c.fillRect(0, HY * at, W, H); });
  (P.rings ?? []).forEach((ink, i) => F(c, ink, (q) => circle(q, x, y, radii[i])));
}
function stars(c, W, HY, p, seed, x, y, clear = 160, n = 150) {
  const r = mulberry(seed), list = Array.from({ length: n }, () => [r() * W, r() * HY * .92, 2.4 + r() * r() * 4.6, [4, 5, 7, 9][Math.floor(r() * 4)], r()]);
  F(c, C.cream, (q) => { for (const [sx, sy, s, k, ph] of list) if (Math.hypot(sx - x, sy - y) > clear) star4(q, sx, sy, s * (.75 + .25 * osc(p, k, ph))); });
}
// repeated objects going past. d is the distance travelled; draw(x, i) gets each one in view.
// jitter 0 spaces them evenly; use a small value for wide objects, so they never collide.
const passing = (d, W, gap, pad, draw, jitter = .6) => { for (let i = Math.floor((d - pad) / gap); i * gap < d + W + pad; i++) draw((i + jitter * hash(i, 77)) * gap - d, i); };
const bird = (c, ink, x, y, s, t) => S(c, ink, 3 * s, (q) => { const f = 5 * s * Math.sin(t * 2.4); q.moveTo(x - 13 * s, y - f); q.quadraticCurveTo(x - 5 * s, y - 5 * s, x, y); q.quadraticCurveTo(x + 5 * s, y - 5 * s, x + 13 * s, y - f); });
const halo = (c, P, x, y, r) => (P.halo ?? HALO).forEach((ink, i) => F(c, ink, (q) => circle(q, x, y, r * (i ? .58 : 1))));
const orb = (c, P, x, y, r) => F(c, P.orb, (q) => circle(q, x, y, r));
const crescent = (c, ink, x, y, r) => F(c, ink, (q) => { q.moveTo(x, y - r); q.arc(x, y, r, -Math.PI / 2, Math.PI / 2, false); q.bezierCurveTo(x + r * .72, y + r * .5, x + r * .72, y - r * .5, x, y - r); });
// clouds, fog or dust. list: [x share, y, width, height, ink, units per second]. They leave one side and return on the other.
const bars = (c, W, t, list) => { for (const [fx, y, w, h, ink, v] of list) { const bw = Math.min(w, W * .8), x = frac(fx + v * t / 1800) * (W + bw + 160) - bw - 80; F(c, ink, (q) => pill(q, x, y, bw, h)); } };
// water from y0 to the bottom, in stacked bands that slide faster as they come nearer
function water(c, P, W, H, y0, p, count = 8) {
  for (let j = 0; j < count; j++) {
    const u = j / count, by = y0 + Math.pow(u, 1.35) * (H - y0), lam = 160 + 330 * u, amp = j ? 3 + 14 * u : 0, shift = 2 * p * lam + j * 53;
    const top = (x) => by - amp * Math.sin((x - shift) / lam * TAU) + (j ? 2.5 * osc(p, 4 + j % 3, j * .17) : 0);
    F(c, (P.water ?? P.floors)[j % 3], (q) => land(q, W, H, top, 8));
    if (!j) continue;
    c.save(); c.setLineDash([lam * .24, lam * .76]); c.lineDashOffset = j * 97 - shift;
    S(c, C.cream, 2 + 2.5 * u, (q) => { for (let x = -90; x <= W + 90; x += 8) x === -90 ? q.moveTo(x, top(x) + 7) : q.lineTo(x, top(x) + 7); }); c.restore();
  }
}
// underwater, in place of sky(): wavy bands down to the seabed, with hard-edged light shafts from the sun patch at x
function sea(c, P, W, H, bed, p, x) {
  const inks = [P.sky, ...P.bands.map((b) => b[1])], tops = [0, ...P.bands.map((b) => b[0] * bed)];
  inks.forEach((ink, j) => {
    const top = (i) => tops[j] + (j ? 9 * Math.sin(i / (150 + 40 * j) + j * 2 + .5 * osc(p, 2, j * .2)) : -60);
    F(c, ink, (q) => land(q, W, H, top)); if (!j || j > 3) return;
    c.save(); c.beginPath(); land(c, W, H, top); c.clip();
    F(c, inks[j - 1], (q) => { for (let k = 0; k < 7; k++) { const a = (k - 3) * .27 + .06 * hash(k, 3) + .015 * osc(p, 2, k * .13), w = .05 + .035 * hash(k, 4); poly(q, [[x + k * 26 - 78, 0], [x + Math.tan(a + w) * H * 1.2, H], [x + Math.tan(a - w) * H * 1.2, H]]); } }); c.restore();
  });
  F(c, C.cream, (q) => oval(q, x, 0, 200, 26)); F(c, C.gold, (q) => oval(q, x, 0, 110, 14));
}
const bubbles = (c, W, bed, t, n = 22) => S(c, C.cream, 2.5, (q) => { for (let i = 0; i < n; i++) { const u = frac(hash(i, 2) + t * (.025 + .02 * hash(i, 3))); circle(q, hash(i, 1) * W + 8 * Math.sin(t + i), 20 + bed - (bed + 40) * u, (3 + 6 * hash(i, 4)) * clamp(u * 15)); } });
// a light's broken reflection, straight under it
const glints = (c, x, y0, y1, p, ink = C.gold, size = 1, n = 13) => F(c, ink, (q) => { for (let k = 0; k < n; k++) { const u = k / n, on = .5 + .5 * osc(p, 5 + k % 5, hash(k, 9)), w = (24 + 110 * u) * size * (.5 + .7 * hash(k, 40)) * (.55 + .7 * on); pill(q, x + (hash(k, 80) - .5) * 60 * u * size - w / 2 + 4 * osc(p, 3, hash(k, 9)), lerp(y0, y1, u), w, 8 * size); } });
// d is the distance travelled, for scrolling scenes. Scroll land the same way: land(q, W, H, (x) => top(x + d)).
const grass = (c, ink, x0, x1, top, p, seed, h = 70, gap = 14, d = 0) => F(c, ink, (q) => { for (let i = Math.floor(d / gap); i * gap < x1 - x0 + d; i++) { const x = x0 + (i + hash(i, seed)) * gap - d, y = top(x) + 6, g = h * (.4 + .8 * hash(i, seed + 1)), s = g * (.4 * (hash(i, seed + 2) - .5) + .12 * osc(p, 5, hash(i, seed + 3) * .3)); q.moveTo(x - 3.5, y); q.quadraticCurveTo(x - 3 + s * .2, y - g * .6, x + s, y - g); q.quadraticCurveTo(x + 3 + s * .2, y - g * .6, x + 3.5, y); q.closePath(); } });
// puffs that rise from (x, y), drift, swell and shrink away
const smoke = (c, ink, x, y, t, size = 1, wind = 8) => F(c, ink, (q) => { const dt = .8, life = 9, n = Math.floor(t / dt); for (let k = 12; k >= 0; k--) { const id = n - k, a = t - id * dt; if (a < life) circle(q, x + (wind * a + 20 * Math.sin(a * .7 + id * .9) * Math.min(1, a / 3)) * size, y - (46 * a - 1.5 * a * a) * size, Math.max(.5, clamp(a / .8) * (7 + 8 * Math.sqrt(a) + 9 * hash(id, 1)) * (1 - Math.pow(a / life, 3)) * size)); } });
// a bank of mist around height y; inks from pale to paler, usually P.cloud
function mist(c, W, y, t, inks, size = 1, seed = 0) {
  inks.slice(0, 3).forEach((ink, j) => F(c, ink, (q) => { for (let i = 0; i < 4; i++) { const w = (320 + 620 * hash(i, seed + j)) * size, h = (24 + 20 * hash(i, seed + j + 9)) * size, span = W + 1100 * size; pill(q, frac(i / 4 + .2 * hash(j, seed) + t * (3 + 2 * j) / span) * span - w - 60, y + (j * 20 + (i % 2) * 14) * size, w, h); } }));
}
// a room round a window. box is the glass: { x, y, w, h }. curtain is 'left', 'right' or null.
function windowRoom(c, W, H, box, p, { cols = 2, rows = 2, curtain = 'right' } = {}) {
  const { x, y, w, h } = box, b = y + h, R = (ink, ...a) => F(c, ink, (q) => q.rect(...a));
  R(ROOM.wall, -90, -90, W + 180, y + 90); R(ROOM.wall, -90, -90, x + 90, H + 180); R(ROOM.wall, x + w, -90, W - x - w + 90, H + 180); R(ROOM.wall, -90, b, W + 180, H - b + 90);
  R(ROOM.wood, x - 16, y - 16, w + 32, 16); R(ROOM.wood, x - 16, y, 16, h); R(ROOM.wood, x + w, y, 16, h);
  for (let i = 1; i < cols; i++) R(ROOM.wood, x + w * i / cols - 6, y, 12, h); for (let i = 1; i < rows; i++) R(ROOM.wood, x, y + h * i / rows - 6, w, 12);
  R(ROOM.woodLight, -90, b, W + 180, 46); R(ROOM.wood, -90, b + 46, W + 180, 16);
  for (let i = -1; i * 300 < W + 300; i++) if (H - b > 190) R(ROOM.wood, i * 300 + 30, b + 110, 240, H - b);
  if (!curtain) return;
  const d = curtain === 'left' ? 1 : -1, e = curtain === 'left' ? x - 60 : x + w + 60, cw = Math.min(300, w * .28), tie = lerp(y, b, .7), sway = 8 * osc(p, 5);
  const strip = (q, u0, u1) => { const X = (u, a) => e + d * u * a; q.moveTo(X(u0, cw), y - 30); q.bezierCurveTo(X(u0, cw), lerp(y, tie, .6), X(u0, cw * .5), lerp(y, tie, .85), X(u0, cw * .4), tie); q.bezierCurveTo(X(u0, cw * .5), lerp(tie, b, .4), X(u0, cw * .62 + sway), lerp(tie, b, .7), X(u0, cw * .62 + sway), b); q.lineTo(X(u1, cw * .62 + sway), b); q.bezierCurveTo(X(u1, cw * .62 + sway), lerp(tie, b, .7), X(u1, cw * .5), lerp(tie, b, .4), X(u1, cw * .4), tie); q.bezierCurveTo(X(u1, cw * .5), lerp(y, tie, .85), X(u1, cw), lerp(y, tie, .6), X(u1, cw), y - 30); q.closePath(); };
  F(c, ROOM.curtain, (q) => strip(q, 0, 1)); for (const u of [.16, .42, .7]) F(c, ROOM.fold, (q) => strip(q, u, u + .09));
  F(c, C.rust, (q) => pill(q, Math.min(e, e + d * cw * .44), tie - 8, cw * .44, 16)); R(ROOM.woodLight, -90, y - 44, W + 180, 14);
}
// overhead: a lily pad with its notch at angle a, and round rings where something touched the water (u from 0 to 1)
const lilyPad = (c, ink, vein, x, y, r, a = 0) => { F(c, ink, (q) => { q.moveTo(x, y); q.arc(x, y, r, a + .22, a + TAU - .22); q.closePath(); }); S(c, vein, 2.5, (q) => { for (let i = 1; i < 9; i++) { const b = a + i * TAU / 9; q.moveTo(x + .15 * r * Math.cos(b), y + .15 * r * Math.sin(b)); q.lineTo(x + .8 * r * Math.cos(b), y + .8 * r * Math.sin(b)); } }); };
const rings = (c, ink, x, y, r, u) => { for (const v of [u, u - .25]) if (v > 0 && v < 1) S(c, ink, 3 * (1 - v) + .01, (q) => circle(q, x, y, r * v)); };
// falling snow, in three sizes
const snow = (c, W, H, t, ink = C.cream, n = Math.round(W * H / 8500)) => F(c, ink, (q) => { for (let i = 0; i < n; i++) { const d = i % 3, v = [26, 52, 100][d] * (.8 + .4 * hash(i, 2)); circle(q, frac(hash(i) + t * v * .5 / (W + 80) + .01 * Math.sin(t * .4 + i)) * (W + 80) - 40, frac(hash(i, 1) + t * v / (H + 80)) * (H + 80) - 40, [1.9, 3.4, 6][d] * (.8 + .4 * hash(i, 3))); } });
// rain: slanted lines that fall along their own slant. Use a pale palette ink such as the lightest ring or cloud.
// Call it twice with different seeds for rain behind and in front of the hero.
const rain = (c, W, H, t, ink, n = Math.round(W * H / 10000), seed = 0) => S(c, ink, 2.5, (q) => { for (let i = 0; i < n; i++) { const v = 760 + 420 * hash(i, seed + 2), l = 26 + 30 * hash(i, seed + 3), x = frac(hash(i, seed) - .2 * v * t / (W + 120)) * (W + 120) - 60, y = frac(hash(i, seed + 1) + v * t / (H + 120)) * (H + 120) - 60; q.moveTo(x, y); q.lineTo(x - l * .2, y + l); } });
// rings where drops land on water, between y0 and y1
const ripples = (c, W, y0, y1, t, ink, n = 26) => { for (let i = 0; i < n; i++) { const v = t / 1.6 + hash(i, 5), k = Math.floor(v), u = (v - k) / .75, y = y0 + (y1 - y0) * hash(i, k + 60), r = 20 * u * (.5 + .7 * (y - y0) / (y1 - y0)); if (u < 1) S(c, ink, 2.5 * (1 - u) + .01, (q) => oval(q, hash(i, k + 90) * W, y, r, r * .3)); } };
// an occasional event: calls draw(u, r) with u running 0 to 1 when this slot has one. r() gives its random choices.
const showEvents = new URLSearchParams(location.search).has('events');
function sometimes(t, slot, length, chance, seed, draw) { const n = Math.floor(t / slot), r = mulberry(n * 7919 + seed), go = r() < chance || showEvents, wait = r() * (slot - length), u = showEvents ? frac(t / length + .5) : (t - n * slot - wait) / length; if (go && u >= 0 && u <= 1) draw(u, r); }
const meteor = (c, W, HY, t, seed) => sometimes(t, 14, .9, .55, seed, (u, r) => { const x = W * (.1 + .8 * r()), y = HY * (.05 + .3 * r()), d = r() < .5 ? -1 : 1, h = 420 * u, b = Math.max(0, h - 170 * Math.sin(Math.PI * u)); F(c, C.cream, (q) => poly(q, [[x + d * b * .85, y + b * .5], [x + d * h * .85 - 2, y + h * .5 + 3], [x + d * h * .85 + 2, y + h * .5 - 3]])); });

// ===== SCENE: replace only this block =====
// overhead: true tells the check that there is no horizon.
// hero(G, t) gives the hero's box as [x, y, width, height] in the same units as W and H, so the check can measure it.
// make(W, H) lays the scene out once per screen size. paint(c, p, t, G) draws one moment: t is seconds, p is t / 30.
const scene = (() => {
  const title = 'Harbour Light', P = PALETTES.blueNight, extras = [], seed = seedOf(title);
  const n1 = noise(seed), n2 = noise(seed + 1);
  function make(W, H) {
    const tall = clamp((1500 - W) / 400), big = 1 + .35 * tall;   // tall: 0 on a wide screen, 1 on a phone
    const HY = H * .62, moon = { x: W * (.3 - .04 * tall), y: HY * .34, r: 78 };
    const far = (x) => HY - 30 - 46 * big * Math.abs(n1(x / 260)) - 5 * n1(x / 30);
    const rock = (x) => HY + 40 - 175 * big * Math.pow(clamp((x - W * (.5 - .1 * tall)) / (W * .3)), .7) + 9 * n2(x / 46);
    const shore = (x) => H * .95 - H * .1 * Math.pow(clamp(1 - x / (W * .5)), 1.4) + 8 * n2(x / 110);
    return { W, H, HY, big, moon, far, rock, shore, light: { x: W * (.68 + .02 * tall), s: 1.25 * big } };
  }
  function paint(c, p, t, G) {
    const { W, H, HY, big, moon, light } = G, my = moon.y + 10 * Math.sin(TAU * t / 360);
    // sky
    sky(c, P, W, H, HY, moon.x, my);
    stars(c, W, HY, p, seed + 2, moon.x, my);
    meteor(c, W, HY, t, seed + 3);
    orb(c, P, moon.x, my, moon.r);
    bars(c, W, t, [[.1, HY * .3, 430, 28, P.cloud[0], 9], [.17, HY * .37, 260, 22, P.cloud[0], 9], [.62, HY * .16, 360, 26, P.cloud[0], 6], [.42, HY * .62, 300, 20, P.cloud[1], 13]]);
    // far hills, then water
    layer(c, p, .08, () => F(c, P.far, (q) => land(q, W, H, G.far)));
    water(c, P, W, H, HY, p);
    glints(c, moon.x, HY + 16, H * .93, p);
    // a small boat crosses now and then
    sometimes(t, 60, 50, .9, seed + 4, (u) => { const x = -60 + u * (W + 120), y = HY + 24; F(c, P.ink, (q) => poly(q, [[x - 26, y - 2], [x + 26, y - 2], [x + 18, y + 9], [x - 18, y + 9]])); F(c, C.cream, (q) => { poly(q, [[x + 1, y - 6], [x + 1, y - 54], [x + 27, y - 6]]); poly(q, [[x - 3, y - 8], [x - 3, y - 42], [x - 22, y - 8]]); }); });
    // hero: the lighthouse, its cottage and the rock they stand on
    layer(c, p, .3, () => {
      const x = light.x, y = G.rock(x) + 8, s = light.s, turn = TAU * t / 13, reach = Math.cos(turn), k = 12 + 24 * Math.abs(Math.sin(turn));
      c.save(); c.translate(x, y); c.scale(s, s);
      F(c, C.gold, (q) => poly(q, [[0, -236], [reach * 560, -236 - k], [reach * 560, -236 + k]]));
      F(c, C.cream, (q) => poly(q, [[-32, 0], [32, 0], [20, -214], [-20, -214]]));
      F(c, C.orange, (q) => { poly(q, [[-29, -48], [29, -48], [26.5, -92], [-26.5, -92]]); poly(q, [[-24, -138], [24, -138], [21.5, -182], [-21.5, -182]]); poly(q, [[-22, -254], [22, -254], [0, -284]]); });
      F(c, P.ink, (q) => { q.rect(-30, -220, 60, 7); q.rect(-14, -254, 3, 36); q.rect(11, -254, 3, 36); q.rect(-7, -28, 14, 28); q.rect(-4, -122, 8, 14); q.rect(-4, -204, 8, 12); });
      F(c, C.gold, (q) => q.rect(-10, -252, 20, 32));
      F(c, P.mid, (q) => q.rect(52, -52, 104, 60)); F(c, P.floors[2], (q) => { poly(q, [[44, -50], [164, -50], [138, -88], [70, -88]]); q.rect(128, -108, 14, 30); });
      F(c, C.gold, (q) => { q.rect(66, -36, 18, 20); q.rect(94, -36, 18, 20); });
      c.restore();
      smoke(c, P.mid, x + 135 * s, y - 112 * s, t, .8 * s);
      F(c, P.near, (q) => { q.moveTo(W * .36, HY + 40); for (let i = W * .36; i <= W + 90; i += 9) q.lineTo(i, Math.min(HY + 40, G.rock(i))); q.lineTo(W + 90, HY + 40); q.closePath(); });
    });
    // near silhouette
    layer(c, p, .9, () => { F(c, P.ink, (q) => land(q, W, H, G.shore)); grass(c, P.ink, -60, W * .55, G.shore, p, seed + 5, 90 * big); F(c, P.ink, (q) => { [[.03, .5], [.1, .36], [.17, .24]].forEach(([fx, h], i) => pine(q, W * fx, G.shore(W * fx) + 20, Math.min(H * h, 1050 * h * big), Math.min(H * h, 1050 * h * big) * .36, 9 * osc(p, 4, i * .2), 6)); }); });
  }
  const hero = (G) => { const s = G.light.s; return [G.light.x - 32 * s, G.rock(G.light.x) + 8 - 284 * s, 196 * s, 284 * s]; };
  return { title, P, extras, hero, make, paint };
})();
// ===== END SCENE =====

// ===== PLAYER =====
const query = new URLSearchParams(location.search), art = document.getElementById('art'), ctx = art.getContext('2d', { willReadFrequently: query.has('audit') });
// The short side is about 1080 design units; the long side is as long as the screen needs.
const layout = (w, h) => { const W = Math.max(1200, 1080 * w / h); return { k: w / W, G: scene.make(W, W * h / w) }; };
const drawAt = (c, L, t) => { c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = scene.P.ink; c.fillRect(0, 0, art.width, art.height); c.setTransform(L.k, 0, 0, L.k, 0, 0); c.save(); scene.paint(c, t / 30, t, L.G); c.restore(); };
let L;
const resize = () => { const d = +query.get('scale') || Math.min(2, devicePixelRatio); art.width = Math.round(innerWidth * d); art.height = Math.round(innerHeight * d); L = layout(art.width, art.height); };
document.title = scene.title; document.body.style.background = scene.P.ink;
// Paper grain sits over the finished picture. It is never drawn into the shapes.
{ const n = 512, g = Object.assign(document.createElement('canvas'), { width: n, height: n }), q = g.getContext('2d'), im = q.createImageData(n, n), px = new Uint32Array(im.data.buffer), r = mulberry(1); for (let i = 0; i < px.length; i++) { const v = (r() + r() + r()) / 3 - .5; px[i] = (Math.abs(v) * .72 * 255 | 0) << 24 | (v > 0 ? 0xffffff : 0); } q.putImageData(im, 0, 0); document.getElementById('grain').style.background = `url(${g.toDataURL()}) 0 0/${n / devicePixelRatio}px`; }
if (query.has('clean') || query.has('sheet')) document.getElementById('grain').remove();
if (query.has('audit')) audit();
else if (query.has('sheet')) sheet();
else {
  const hold = query.has('t') ? +query.get('t') : matchMedia('(prefers-reduced-motion: reduce)').matches ? 40 : null;
  const still = () => { resize(); if (hold !== null) drawAt(ctx, L, hold); };
  addEventListener('resize', still); still();
  if (hold === null) requestAnimationFrame(function tick(now) { drawAt(ctx, L, now / 1000 + 40); requestAnimationFrame(tick); });
}

// ===== SHEET: the views to look at before delivering =====
function sheet() {
  document.documentElement.style.cssText = document.body.style.cssText = 'height:auto;overflow:auto'; art.style.display = 'none';
  const box = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'sheet' }));
  const view = (w, h, t, grey) => { const m = Math.max(2, 1000 / w), d = Object.assign(document.createElement('canvas'), { width: w, height: h }), q = d.getContext('2d'); if (grey) d.style.filter = 'grayscale(1)'; Object.assign(art, { width: Math.round(w * m), height: Math.round(h * m) }); drawAt(ctx, layout(art.width, art.height), t); q.imageSmoothingQuality = 'high'; q.drawImage(art, 0, 0, w, h); box.append(d); };
  for (const t of [40, 40.3, 40.6, 40.9, 300]) view(560, 350, t);
  const [hx, hy, hw, hh] = scene.hero?.(layout(1600, 1000).G, 40) ?? [0, 0, 1600, 1000], [x, y, w, h] = [hx - hw * .08, hy - hh * .08, hw * 1.16, hh * 1.16], close = Object.assign(document.createElement('canvas'), { width: 560, height: Math.round(560 * h / w) });
  Object.assign(art, { width: 2400, height: 1500 }); const Q = layout(2400, 1500); drawAt(ctx, Q, 40); const f = Q.k; close.getContext('2d').drawImage(art, x * f, y * f, w * f, h * f, 0, 0, close.width, close.height); box.append(close);
  view(560, 350, 40, true); view(350, 350, 40); view(260, 563, 40); view(260, 563, 300); view(260, 563, 40, true); view(120, 75, 40); view(60, 130, 40);
}

// Smooth motion shrinks to nothing as the time step shrinks; a pop does not. Each quarter second is halved until only pops are left.
function pops() {
  const w = 480, h = 300, out = []; Object.assign(art, { width: w, height: h }); const Q = layout(w, h);
  const grab = (t) => { drawAt(ctx, Q, t); return new Uint32Array(ctx.getImageData(0, 0, w, h).data.buffer); };
  const diff = (a, b) => { const g = new Uint8Array(w * h); for (let k = 0; k < g.length; k++) { const u = a[k], v = b[k]; if (u !== v && Math.abs((u & 255) - (v & 255)) + Math.abs((u >> 8 & 255) - (v >> 8 & 255)) + Math.abs((u >> 16 & 255) - (v >> 16 & 255)) > 70) g[k] = 1; } let n = 0, x = 0, y = 0; for (let k = w; k < g.length - w; k++) if (g[k] && g[k - 1] && g[k + 1] && g[k - w] && g[k + w]) { n++; x += k % w; y += k / w | 0; } return [n, x / n / w, y / n / h]; };
  for (const [from, to] of [[40, 70], [600, 610]]) for (let t = from, start = grab(t); t < to; t += .25) {
    let a = t, b = t + .25, A = start, B = grab(b), d = diff(A, B); start = B;
    for (let i = 0; i < 8 && d[0] >= 6; i++) { const m = (a + b) / 2, M = grab(m), l = diff(A, M), r = diff(M, B); if (l[0] > r[0]) { b = m; B = M; d = l; } else { a = m; A = M; d = r; } }
    if (d[0] >= 6) out.push(`at ${a.toFixed(2)} s, ${(d[1] * 100).toFixed(0)}% across and ${(d[2] * 100).toFixed(0)}% down`);
  }
  return out;
}

// ===== AUDIT: measures the scene against the 32 core scenes =====
function audit() {
  const out = [], check = (ok, name, got, want) => out.push(`${ok ? 'PASS' : 'FAIL'}  ${name}: ${got} (want ${want})`);
  const all = document.scripts[0].textContent, code = all.slice(all.indexOf('// ===== SCENE:'), all.indexOf('// ===== END SCENE')), bad = code.match(/globalAlpha|Gradient|shadow(?:Blur|Color)|\.filter\s*=|globalComposite|fillText|drawImage|rgba?\(|hsla?\(|Math\.random|Date\.now|performance\.now|#fff(?:fff)?\b|#000(?:000)?\b/g);
  check(!bad, 'Forbidden drawing calls', bad ? [...new Set(bad)].join(', ') : 'none', 'none');
  const inks = new Set([...Object.values(C), ...Object.values(ROOM), ...Object.values(ACCENT).flat(), ...SKIN, ...HALO, ...scene.extras, ...JSON.stringify(scene.P).match(/#[0-9a-f]{6}/g)].map((s) => s.toLowerCase()));
  // where two inks meet, the softened edge is a mix of both; that is not a stray ink
  const rgb = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), list = [...inks].map(rgb), blend = (s) => { const v = rgb(s); return list.some((m, i) => list.some((n, j) => { if (j <= i) return false; const k = [0, 1, 2].reduce((b, q) => Math.abs(m[q] - n[q]) > Math.abs(m[b] - n[b]) ? q : b, 0), f = (v[k] - n[k]) / (m[k] - n[k] || 1); return f > .05 && f < .95 && v.every((z, q) => Math.abs(z - n[q] - f * (m[q] - n[q])) < 2.5); })); };
  check(scene.extras.length <= 4, 'Extra inks', scene.extras.length, 'at most 4');
  for (const [name, w, h] of [['landscape', 960, 600], ['portrait', 460, 996], ['square', 700, 700]]) {
    art.width = w; art.height = h; const Q = layout(w, h), [hx, hy, hw, hh] = (scene.hero?.(Q.G, 40) ?? [NaN, NaN, NaN, NaN]).map((v, i) => v / (i % 2 ? Q.G.H ?? h / Q.k : Q.G.W ?? w / Q.k)), grab = (t) => { drawAt(ctx, Q, t); return ctx.getImageData(0, 0, w, h).data; }, N = w * h;
    const a = grab(40), again = grab(40), b = grab(41.3), count = new Map(); let same = true, moved = 0;
    for (let i = 0; i < a.length; i += 4) { const key = '#' + (a[i] << 16 | a[i + 1] << 8 | a[i + 2]).toString(16).padStart(6, '0'); count.set(key, (count.get(key) ?? 0) + 1); if (a[i] !== again[i]) same = false; if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 24) moved++; }
    const share = [...count].map(([k, v]) => [k, v / N * 100]).sort((x, y) => y[1] - x[1]), sum = (l) => l.reduce((s, x) => s + x[1], 0);
    const flat = sum(share.filter((x) => x[1] > .05)), used = share.filter((x) => x[1] > .2), near = (a, b) => [1, 3, 5].every((i) => Math.abs(parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16)) <= 3), off = used.filter((x) => ![...inks].some((k) => near(k, x[0])) && !(x[1] < .8 && blend(x[0])));
    let edges = 0; const px = new Uint32Array(a.buffer), step = (u, v) => Math.abs((u & 255) - (v & 255)) + Math.abs((u >> 8 & 255) - (v >> 8 & 255)) + Math.abs((u >> 16 & 255) - (v >> 16 & 255)) > 24; for (let i = w; i < N; i++) if (i % w && (step(px[i], px[i - 1]) || step(px[i], px[i - w]))) edges++;
    const least = name === 'landscape' && !scene.overhead ? 4 : 3; check(edges / N * 100 >= least, `${name}, enough to look at`, (edges / N * 100).toFixed(1) + '% drawn edges', `${least}% or more`);
    check(flat >= 88, `${name}, flat colour`, flat.toFixed(1) + '%', '88% or more');
    check(used.length >= 7 && used.length <= 25, `${name}, inks in use`, used.length, '7 to 25');
    check(!off.length, `${name}, inks outside the palette`, off.map((x) => x[0]).join(', ') || 'none', 'none');
    check(share[0][1] <= 60, `${name}, largest single ink`, share[0].map((x) => +x ? x.toFixed(0) + '%' : x).join(' '), '60% or less');
    check(moved / N >= .003 && moved / N <= .3, `${name}, pixels changing in 1 s`, (moved / N * 100).toFixed(1) + '%', '0.3% to 30%');
    check(hx >= 0 && hy >= 0 && hx + hw <= 1 && hy + hh <= 1, `${name}, hero inside the frame`, [hx, hy, hx + hw, hy + hh].map((v) => v.toFixed(2)).join(' '), 'all from 0 to 1');
    check((hh >= (name === 'landscape' ? .2 : .15) && hh <= .55) || (hw >= (scene.overhead ? .25 : .3) && hw <= (name === 'landscape' ? .6 : .92)), `${name}, hero size`, `${hw.toFixed(2)} of the width, ${hh.toFixed(2)} of the height`, name === 'landscape' ? 'height .2 to .55, or width .3 to .6' : 'height .15 to .55, or width .3 to .92');
    if (parseInt(scene.P.sky.slice(1, 3), 16) < 64) { const gold = sum(share.filter((x) => near(x[0], C.gold))); check(gold <= 5, `${name}, gold in a dark scene`, gold.toFixed(1) + '%', '5% or less'); }
    check(same, `${name}, same time gives same picture`, same, 'true');
  }
  const jumps = pops(); check(!jumps.length, 'Nothing pops in, out or jumps', jumps.slice(0, 6).join('; ') || 'none', 'none');
  document.body.append(Object.assign(document.createElement('pre'), { id: 'report', textContent: scene.title + '\n\n' + out.join('\n') }));
}
</script>
</html>
```

### Adding a scene to this repository

The scene contract is the same as in `live/`. Create `live/<name>.js` that exports `title`, `no`, `text`, `dark`, `make` and `paint(ctx, p, t, G)`, import helpers from `geom.js`, `bits.js` and `kit.js`, and register it in the matching `live/s-*.js`. Note that `F` there takes `(ctx, build, ink)`. The player supplies the grain, the clock and the frame.

## 10. Image generators

An image model cannot be held to exact inks, so results will vary more than with the kit. To keep them close:

- Attach `docs/style-reference.png` as a **style** reference whenever the tool allows it. Attach the user's own image only as a **content** or composition reference.
- Use the prompt below. Change only the bracketed parts, filled from the scene card and the chosen palette.
- Reuse the same model, settings and seed across a series.

```
Flat vector travel poster, screen-printed look. [HERO, one clear silhouette], with [SUPPORT 1] and [SUPPORT 2].
[TIME AND WEATHER]. Eye-level side view, horizon [60–70]% down, five overlapping flat layers: sky, distant
[FAR LAYER], [MIDDLE LAYER], the hero, and near-black [NEAR PLANTS OR OBJECTS] framing the [left/right] edge.
[A solid gold disc moon/sun ringed by three concentric flat circles of slightly lighter sky colour / A sky of
three flat horizontal bands]. Clouds are thin horizontal pill-shaped bars. Small gold lit windows and lamps.
[Water drawn as stacked wavy bands with short cream dashes and broken gold reflection bars.]
Solid colour fills only, hard clean edges, simple geometric shapes, about 15 colours in total:
[HEX LIST FROM THE PALETTE], cream #f2e5c3, gold #f0bd4d, orange #dd7f45. Calm, quiet, lots of empty space.
```

Negative prompt, or add as "without": `gradients, soft glow, bloom, blur, bokeh, drop shadows, outlines, line art, texture, brush strokes, 3D render, photorealism, lens flare, isometric view, text, letters, logo, watermark, border, detailed faces, clutter`

If the result has gradients, glow or outlines, regenerate it. Do not accept it as close enough.

## 11. Before you deliver

Run `?audit` and get **PASS on every line**. **A pass does not mean the picture is good.** It only shows that the inks, sizes and motion are right. In testing, weak first drafts passed every line. So open `?sheet`, and `?events`, and answer each question. Any "no" must be fixed.

1. Shrunk to a thumbnail, is it obvious what the hero is?
2. Is every object from the request there and recognisable?
3. Is the brightest contrast on the hero or the light, not in a corner?
4. Can you see separate far, middle and near layers?
5. Is a third of the picture quiet?
6. Do objects stand on something? Nothing floats or sinks unless it should.
7. In portrait, is the hero still whole and large?
8. Next to `docs/style-reference.png`, would it pass as one of the set?
9. In the greyscale copy, does the hero still stand out, and do faces, lamps and roofs stay visible?
10. Is anything cut off by the ground, hidden behind a tree or missing a limb?
11. If something walks or runs, do its feet touch the ground in every frame?

### Common mistakes

| Mistake | Fix |
| --- | --- |
| Glow made with a gradient or transparent disc | Two or three solid discs in stepped inks |
| Outlines round shapes | Remove them; change one of the two inks |
| Detail spread evenly | Strip the background, keep detail on the hero |
| Too much gold | Keep it to light sources |
| Hero lost against the background | Put a lighter layer, ring or band behind it, or use a lighter ink |
| Near trees swallow a phone screen | Cap their height at about 500 units times `big` |
| Colours sampled from a photo | Go back to the palette |
| The audit reports a pop | Hold that moment with `?t=` just before and after it. Usually a looping part starts or ends at full size, or a knee flips from one side to the other |
| Curves look like many-sided polygons in the close-up | Use `blob`, `limb` or `oval`; keep `poly` for straight-edged things |
| One big empty block of ground on a phone | Split it into three to five bands, or add another ridge, treeline or stretch of water |
| Everything moving at one speed | Unmatched `osc` rates and different layer depths |
| Generic scattered shapes | Fewer objects, each with one telling detail |
| Style drifting towards the Dreamscapes, After Hours, or wavz.us Holiday and New Year scenes | They are separate variations: outlines, transparency, or 34–120 inks. Do not copy them, even for a festive subject |

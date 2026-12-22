# Gouache style guide

You are an AI making artwork in one specific style: a **gouache painting that moves**. Broad, opaque, dry-edged brushwork, calm masses of colour, true perspective, and motion that follows real physics. This file is the whole specification, and section 9 is a working engine. When a request, a photo or your own taste disagrees with this file, the request decides **what** is shown and this file decides **how** it looks.

`docs/almanac-preview.png` shows seven finished scenes. If you can view images, look at it first.

## 1. The style in six rules

1. **Painted, not drawn.** Forms are masses of colour laid with a flat brush: shadow first, then the middle tone, then a few lights. Edges are made by strokes, never by outlines.
2. **Big and calm before small and busy.** Skies, water, hills and snow are broad quiet washes. Fine detail belongs to the hero and the near edge. If everything is detailed, nothing is.
3. **Neighbours are close in tone.** Strokes next to each other differ only slightly. Strong contrast is kept for where light meets shadow.
4. **One light.** One sun, moon or lamp with a stated direction. Every surface agrees with it.
5. **Real space.** One camera, one horizon, sizes in metres. Buildings and vehicles are seen at three-quarter view, with thickness.
6. **Physics, not wobble.** One wind moves everything. Things fall, swing, float and lean as they really would, and nothing flickers.

**The two ways it goes wrong**

- *Clip art:* smooth flat blobs, side-on cut-outs, lollipop trees, pill clouds, repeated shapes.
- *AI trippiness:* thin lines streaming or swirling through the sky, the same sharp texture on every surface, rings and spokes round lights, bright speckle, marks that shimmer or change colour from frame to frame.

## 2. What to do with a request

1. **Fill in the scene card** below. Show it briefly.
2. **Choose the output.** Default: an animated scene built on section 9. If you can only generate images, use section 10.
3. **Build** far to near, then add motion.
4. **Look at it** at two sizes and four times (section 11). Fix every failure before you deliver.

Do not ask about style. Ask only if the subject itself is unclear.

```
Title:   two or three words, a place or a moment
Hero:    ONE thing the eye lands on, and where it sits (never dead centre)
Camera:  where the eye is, in metres, and what it looks at
Light:   what it is, its direction, its colour
Ramps:   five or six inks each for sky, ground, hero, foliage
Depth:   sky / far / middle / hero / near edge
Alive:   one big slow motion, one that answers the wind, one living thing with a purpose
Physics: the real rule behind each motion
```

**From text.** Keep every noun the user named. The first one, or the only man-made one, is the hero. Mood words change the light and the ramps, never the way of drawing.

**From an image.** Take the subject, the camera height and angle, the order of depth, the time of day, the weather and the light direction. Do not copy texture, blur, flare, logos or text. Rebuild its colours as ramps (section 4); do not sample pixels.

## 3. The brush

| Tool | Call | Use |
| --- | --- | --- |
| Touch | `cut(c, x, y, angle, length, width, bend)` | One touch of the brush |
| Stroke between points | `slit(c, x0, y0, x1, y1, width)` | Seams, grain, highlights |
| Painted passage | `print(c, ramp, sorted(ramp, marks), draw)` | Any surface with volume. Colours mix between inks |
| Free strokes | `strokes(c, [{ x, y, a, l, w, ink }], alpha)` | Washes and glazes; `mixed(ramp, tone)` gives an ink |
| Flat shape | `F(c, ink, q => ...)` | The bed under strokes, and small crisp things |
| Limb | `limb(c, points, w0, w1)` | Branches, arms, poles |

Inside a `plate`, touches become real bristle strokes with dry, ragged ends. Outside it they are plain soft shapes, for things that move.

- **Shape of a stroke.** Two to five times longer than wide. Long thin lines are only for grass blades, twigs, ropes and rails.
- **Direction.** Sky and water: level, give or take three degrees. Slopes: down the fall. Clouds and foliage: short dabs in mixed directions. Never let strokes follow each other round in curves.
- **Size.** Largest in the sky, smallest on the hero. Take it from the scale at that depth (`k`, pixels per metre).
- **Order.** Shadow, middle, light. The lightest strokes are the fewest.
- **Tone.** `tone = 0.5 + 0.35 * (facing the light) + 0.1 * (random - 0.5) - (in shadow ? 0.3 : 0)`. Keep the random part at 0.16 or less. More than that turns into speckle.
- **Colour changes in patches.** Vary tone with `noise` over areas of a metre or more, not from stroke to stroke.

## 4. Colour

- Work in **ramps** of five or six opaque inks, dark to light. The engine mixes between them. Shadows turn cool (violet, blue, deep green). Lights turn warm (cream, peach, gold), or pale green-blue under a moon.
- Lights glow softly: `glow(c, x, y, radius, ink)`, then a small solid lamp. No rings, no spokes.
- The darkest ink is a coloured dark, never black. The lightest is a cream, never white.
- Each scene owns its colours. Three or four ramps are enough: sky, ground, hero, one accent.
- Distance moves a ramp toward the sky's middle ink and narrows it.
- At night the lit thing carries the warm ramp, and everything else stays cool.

Ramps to start from:

| Use | Inks, dark to light |
| --- | --- |
| Spring sky | `#74a9b8 #92bfc4 #b4d3cb #d6e1cd #f1e6d0 #fdf0dc` |
| Summer sky | `#1f6d86 #3b8a9c #67a8ab #9cc5b8 #cfdcc0 #f2e6c4` |
| Autumn sky | `#4b6d86 #668998 #8aa7a3 #b3c0a8 #d9d2a9 #f0dfb0` |
| Dawn sky | `#5f7fa8 #8398b4 #b0abb8 #dcb9ae #f3cba0 #fbe3b4` |
| Winter dusk | `#1d2350 #2b3468 #43487f #665d92 #94759c #c8939c` |
| City night | `#1c1838 #2e224c #4b2f60 #753f6c #a95a70 #d88c74` |
| Moonlit sky | `#122a48 #1b3d5c #2b5570 #457484 #6f9a98 #aac4ac` |
| Grass | `#1b3f45 #2b5e50 #4a8052 #77a15a #abc168 #dedd8c` |
| Dry grass | `#33293a #5a4438 #86663a #b48f43 #d8b55c #efd88f` |
| Snow | `#2f3a72 #4a5590 #7079ab #9c9dc2 #cdc1d0 #fbe6c8` |
| Rock, mountains | `#2f3a63 #465281 #68709a #9690ab #cba9a4 #f0c9a2` |
| Warm stone | `#37385a #575474 #7f7488 #ab9590 #d6b79a #f3d9ae` |
| Brick | `#22172f #3b2138 #5c2e40 #813f47 #a85a4e #cf8460` |
| Red paint | `#2e1531 #561c36 #7c2737 #a03838 #bf5442 #dc8462` |
| Lamplight | `#5c2b45 #9a4640 #d57c3f #f4b356 #ffe19a` |

## 5. Space

- `camera([0, eye, 0], [0, eye, -10], f, cx, cy)` gives `P(x, y, z)`. x is right, y is up, z is negative away from you, all in metres. `f / distance` is pixels per metre.
- Eye height 1.6 for a person, 2.5 to 4 for a wider view. `f` about 1,300 to 1,500 landscape, 1,100 to 1,350 portrait. Horizon `cy` 42 to 60 per cent down.
- Real sizes: a person 1.72, a door 2.1, a storey 3.3, a car 4.5 long, an oak 14, a sunflower 1.8.
- For a wall, make `face(P, origin, sideA, sideB)` and place every board, brick and window with `.box()`. Two visible sides differ by about one step of the ramp.
- Windows and arches have depth. Draw the reveal, and draw a room behind the glass as a real box.
- **Composition.** Hero off centre. Something near at one edge, often cropped. A path, river, rail or row leading in. Leave a calm area of sky.
- **Sizes.** `make(W, H)` gets 1920×1080, 1200×2600, 1200×1600 or 1200×1200. Work out `tall = clamp((1560 - W) / 360)` and blend positions with `lerp(landscape, portrait, tall)`. In portrait, enlarge the hero or the trees, so the extra height is not empty.

## 6. Things to draw

| Thing | How |
| --- | --- |
| Sky | `sky()`: a wash with broad level strokes over it. The light point sits off centre |
| Clouds | `cloud()`, two or three of different sizes: shadow mass, lit crowns, soft level foot. For thunderheads, overlap several with `flat` at .5 to .7 |
| Mountains | `massif()` under a skyline made of a few peaks plus noise. Pass `snow` for a second ramp above the snow line |
| Woods | `grove()`. Two or three rows, paler behind. `conifer: true` for firs |
| One tree | `grow()`, `leafage()`, `tree()`. The base sits in the grass, the roots spread. `plump: .62` with small `size` for blossom. `twigs: true` and no leaves for winter |
| Ground | A polygon for the bed, then `ground()`. Pass `tuft: false` for snow, sand or a road |
| Near grass | `blades()` along the bottom edge, live |
| Water, wet roads | `water()`. Its `scene` draws the same scenery turned over at the waterline. The reflection is painted once, blurred, and slid about by the swell |
| Stone, brick | Rows of blocks through `face().box()`, tones close together with a rare odd one, slightly `hewn()`, on a darker bed |
| Timber | One quad a board, own tone, then two or three grain slits |
| Metal, round things | Strips along the length, tone by angle. One thin highlight |
| Lamps | `glow()`, a small hot shape, and warm strokes on what it lights |
| Mist, steam | `mist()`; for steam, a few painted puffs drawn see-through, thinning with age |
| People | `walker()`, or `joint()` for knees and elbows. Correct proportions, small, busy with something. Faces have hair, a nose line and no features at a distance |

## 7. Motion and physics

Name the real rule, then use it. Never move something with a bare sine because it is easy.

| Motion | Rule | Tool |
| --- | --- | --- |
| Wind | Gusts travel across the picture | `wind(x, t)` |
| Grass, stems, boughs | Damped springs. Small things are quick, big things are slow and late | `lean(x, t, w0, z)`; w0 about 5 for grass, 2.5 for stems, 1.5 for trunks |
| Anything carried or turned by wind | Distance is wind added up over time | `blown(x, t)` |
| Leaves, petals | A thin plate slides edge-on, stalls, flips | `simulate()` with `flutter()` |
| Swings, hanging lamps | Period 2π√(length / 9.81). The body leans with the speed | Section 8, last note |
| Throws, drips | `v t - 4.905 t²`, in metres | |
| Turning on ice, wheels, wings | Lean by atan(v² / (r × 9.81)) toward the middle of the turn | |
| Wheels | Angle = distance ÷ radius | |
| Walking | Planted feet do not slide | `walker()` takes metres walked |
| Smoke, steam | Rises fast then slows, widens, takes the wind it has met since it left | `blown(x, t) - blown(x, t - age)` |
| Rivers | Quick in the middle, slack at the banks | |
| Birds | A burst of beats, then a glide. Bank into turns | |

- **No flicker.** A mark keeps its colour for its whole life. To move a surface, slide it or fade slow strokes in and out over several seconds. Never pick colours again each frame.
- Fast things are small, big things are slow. Nothing pops in or out: enter from the edge, or grow and fade over half a second.
- Everything is a function of `t`. The same `t` always gives the same picture, and any `t` can come first.
- Put in one small story: a pancake being tossed, a cat watching, someone crossing the bridge.

## 8. Building a scene

A scene has `title`, `make(W, H)` and `paint(c, p, t, G)`. `make` works out the layout once per size and returns `G`, which must hold `W` and `H`. `paint` draws time `t` in seconds.

- **Keep what stands still.** Draw it inside `plate(c, G, 'name', q => ...)` and put it down with `lay(c, plate)`. Only moving things are painted on every frame.
- **Wrap paint in `settled(...)`**, so changing size stays smooth.
- **Order:** sky and far plate, water, ground, things standing on it by distance (far first), near edge, then what is in the air.
- **Things that pass behind and in front** need the hero in two plates, one behind them and one in front.
- **Paired holes.** Build limbs and polygons in one winding direction. If a ring or a hole appears where two shapes meet in one `F`, reverse one of them.
- **Loading.** Up to about 20,000 bristle strokes a scene. Leave distant things as plain marks.
- **Speed.** Up to about 6,000 live marks a frame. More than that belongs in a plate.
- **No randomness at paint time.** Use `hash(i, seed)`, `rng(seed)` or `noise(seed)`; never `Math.random()`.
- **A swing:** `w = sqrt(9.81 / l)`, `angle = A sin(w t)`, `A` up to .5. Hang it from `rock(tree, t)(x, y)`, so it moves with its bough.

In this repository, import from `live/gouache.js` and export the same names. Look at `live/firstblossom.js` for landscape, `live/upstairs.js` for a building, `live/skylight.js` for an interior.

## 9. The engine

Save this as `scene.html` and open it. Replace only the part between the two SCENE lines. The one inside is a complete example. Add `?t=8` to the address to hold a still.

```html
<!DOCTYPE html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Gouache</title>
<style>html, body { margin: 0; height: 100%; background: #1c2430; overflow: hidden } canvas { display: block; width: 100vw; height: 100vh }</style>
<canvas></canvas>
<script type="module">
// Gouache: the painting engine of the Almanac series. Forms are masses of brush strokes, shadow first and light last, whose
// inks mix as paint does; one light decides the tone of each. Everything stands in one wind and one perspective.
const TAU = Math.PI * 2, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t, frac = (x) => x - Math.floor(x);
const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const rng = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const hash = (i, k = 0) => { let h = Math.imul(i ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(k + 1, 0xc2b2ae35); h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; return (h >>> 0) / 4294967296; };
const noise = (seed) => { const r = rng(seed), v = Array.from({ length: 256 }, () => r() * 2 - 1); return (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(v[i & 255], v[(i + 1) & 255], u); }; };
const noise2 = (seed) => { const at = (i, j) => hash(i * 7919 + j, seed) * 2 - 1; return (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j); return lerp(lerp(at(i, j), at(i + 1, j), u), lerp(at(i, j + 1), at(i + 1, j + 1), u), v); }; };

// ===== MARKS =====
// a flat shape. On a still plate, any cut or slit inside it goes down as a bristle stroke of the same ink.
const F = (c, ink, build) => { if (!still || daubs) { c.beginPath(); build(c); c.fillStyle = ink; c.fill(); return; } const own = daubs = []; c.beginPath(); try { build(c); } finally { daubs = null; } c.fillStyle = ink; c.fill(); if (!own.length) return; const M = c.getTransform(), k = Math.hypot(M.a, M.b), o = c.globalAlpha; c.globalAlpha = o * .8; count = 0; run(c, M, k, ink, own, 1.05, 1.5); c.globalAlpha = o; };
let still = 0, daubs = null; // still is more than 0 while a plate is being painted
const S = (c, ink, width, build) => { c.beginPath(); build(c); c.strokeStyle = ink; c.lineWidth = width; c.lineCap = c.lineJoin = 'round'; c.stroke(); };
const poly = (c, pts) => { c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); };
const circle = (c, x, y, r) => { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); };
const oval = (c, x, y, rx, ry, a = 0) => { c.moveTo(x + rx * Math.cos(a), y + rx * Math.sin(a)); c.ellipse(x, y, rx, ry, a, 0, TAU); };
const inside = (c, shape, draw) => { c.save(); c.beginPath(); shape(c); c.clip(); draw(); c.restore(); };
// one touch of the brush: l long, w wide, centred on (x, y), lying along angle a. bend bows it. Live, it is a soft-ended
// lozenge; inside print() on a still plate it becomes a real bristle stroke.
const cut = (c, x, y, a, l, w, bend = 0) => { if (daubs) { daubs.push(x, y, a, l, w); return; } const u = Math.cos(a) * l / 2, v = Math.sin(a) * l / 2, nx = -Math.sin(a), ny = Math.cos(a), p = bend + w * .72, n = bend - w * .72; c.moveTo(x - u, y - v); c.bezierCurveTo(x - u * .72 + nx * p, y - v * .72 + ny * p, x + u * .72 + nx * p, y + v * .72 + ny * p, x + u, y + v); c.bezierCurveTo(x + u * .72 + nx * n, y + v * .72 + ny * n, x - u * .72 + nx * n, y - v * .72 + ny * n, x - u, y - v); };
// a sliver from one point to another
const slit = (c, x0, y0, x1, y1, w, bend = 0) => cut(c, (x0 + x1) / 2, (y0 + y1) / 2, Math.atan2(y1 - y0, x1 - x0), Math.hypot(x1 - x0, y1 - y0), w, bend);
// a tapered stem through points
const limb = (c, pts, w0, w1) => { const n = pts.length, L = [], R = []; for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = lerp(w0, w1, i / (n - 1)) / 2, nx = -(b[1] - a[1]) / l * w, ny = (b[0] - a[0]) / l * w; L.push([pts[i][0] + nx, pts[i][1] + ny]); R.unshift([pts[i][0] - nx, pts[i][1] - ny]); } poly(c, [...R, ...L].reverse()); circle(c, pts[0][0], pts[0][1], w0 / 2); circle(c, pts[n - 1][0], pts[n - 1][1], w1 / 2); };
// a smooth closed form through points
const form = (c, p) => { const n = p.length; c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const b = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + b[0]) / 2, (p[i][1] + b[1]) / 2); } c.closePath(); };
// a hand-cut edge: the same outline with its long sides nicked a little
const hewn = (pts, amp = 2, step = 26, seed = 1) => { const out = []; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / step)); for (let k = 0; k < n; k++) { const u = k / n, e = k ? (hash(i * 131 + k, seed) - .5) * 2 * amp : 0; out.push([lerp(a[0], b[0], u) - (b[1] - a[1]) / (l || 1) * e, lerp(a[1], b[1], u) + (b[0] - a[0]) / (l || 1) * e]); } }); return out; };
// sort marks into the inks of a ramp (dark first, light last) so each ink is printed once. tone runs 0 dark to 1 light.
const sorted = (ramp, marks) => { const bins = ramp.map(() => []); for (const m of marks) bins[clamp(Math.floor(m.tone * ramp.length), 0, ramp.length - 1)].push(m); return bins; };
// ----- the brush. A stroke is stamped from a mask of bristles: full where it lands, ragged and dry where it lifts.
const RGB = new Map(), rgb = (h) => { let v = RGB.get(h); if (!v) RGB.set(h, v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))); return v; };
// the colour at tone (0 to 1) of a ramp, mixed between neighbouring inks as paint is
const mixed = (ramp, tone) => { const u = clamp(tone * ramp.length - .5, 0, ramp.length - 1), i = Math.min(ramp.length - 2, Math.floor(u)), f = Math.round((u - i) * 4) / 4, a = rgb(ramp[i]), b = rgb(ramp[i + 1]); return '#' + a.map((v, j) => Math.round(lerp(v, b[j], f)).toString(16).padStart(2, '0')).join(''); };
const KINDS = 5, MASKS = {}, TINTS = new Map();
const mask = (h) => MASKS[h] ??= (() => { const w = h * 4, v = document.createElement('canvas'); v.width = w; v.height = h * KINDS; const x = v.getContext('2d'), d = x.createImageData(w, h * KINDS); for (let k = 0; k < KINDS; k++) { const edge = noise(k * 9 + 1), tail = noise(k * 9 + 2), hair = noise(k * 9 + 3), gap = noise2(k + 40); for (let j = 0; j < h; j++) { const e = (j + .5) / h * 2 - 1, u = j / h * 24, round = Math.sqrt(1 - e * e), from = .13 * (1 - round) + .035 * (1 + edge(u * .6)), to = 1 - .2 * (1 - round) - .1 * (1 + tail(u * .7)) * (.4 + .6 * hash(j * 24 / h | 0, k)); for (let i = 0; i < w; i++) { const q = i / w, a = smooth((q - from) * 26) * smooth((to - q) * 16), dry = smooth((q - .45) / .5) * smooth(hair(u * 1.3) * .9 + gap(q * 7, u * .9) * .7 + .12); d.data[((k * h + j) * w + i) * 4 + 3] = 255 * a * smooth((1 - Math.abs(e)) * 5) * (1 - .8 * dry) * (.88 + .12 * hair(u * 2)); } } } x.putImageData(d, 0, 0); return v; })();
const tint = (ink, h) => { const key = ink + h; let v = TINTS.get(key); if (!v) { const m = mask(h); v = document.createElement('canvas'); v.width = m.width; v.height = m.height; const x = v.getContext('2d'); x.fillStyle = ink; x.fillRect(0, 0, v.width, v.height); x.globalCompositeOperation = 'destination-in'; x.drawImage(m, 0, 0); TINTS.set(key, v); } return v; };
// stroke(c, ink, x, y, angle, length, width, alpha): one bristle stroke
let count = 0; const place = (c, M, ink, x, y, a, l, w, k) => { const dev = w * k, h = dev > 34 ? 80 : 20, v = tint(ink, h), i = Math.floor(hash(count++, 77) * KINDS), flip = hash(count, 78) < .5 ? -1 : 1, C = Math.cos(a), S = Math.sin(a); c.setTransform((M.a * C + M.c * S) * flip, (M.b * C + M.d * S) * flip, M.c * C - M.a * S, M.d * C - M.b * S, M.a * x + M.c * y + M.e, M.b * x + M.d * y + M.f); c.drawImage(v, 0, i * h, h * 4, h, -l / 2, -w / 2, l, w); };
// a run of [x, y, angle, length, width] in one ink. Marks too fine to show their bristles are filled as plain shapes, which is quicker
const FINE = 6.5, SMALL = 11, run = (c, M, k, ink, g, long, fat) => { let fine = false; for (let n = 0; n < g.length; n += 5) { const w = Math.max(1.2 / k, g[n + 4] * fat); if (w * k >= SMALL) place(c, M, ink, g[n], g[n + 1], g[n + 2], g[n + 3] * long, w, k); else fine = true; } c.setTransform(M); if (!fine) return; c.beginPath(); for (let n = 0; n < g.length; n += 5) { const w = Math.max(1.2 / k, g[n + 4] * fat); if (w * k < SMALL) cut(c, g[n], g[n + 1], g[n + 2], g[n + 3] * long * .94, w * .8); } c.fillStyle = ink; c.fill(); };
const strokes = (c, list, alpha = 1) => { const M = c.getTransform(), k = Math.hypot(M.a, M.b), o = c.globalAlpha; count = 0; c.globalAlpha = o * alpha; let flat = false; for (const m of list) if (m.w * k >= FINE) { if (flat) c.setTransform(M); flat = false; place(c, M, m.ink, m.x, m.y, m.a, m.l, m.w, k); } else { if (!flat) c.setTransform(M); flat = true; c.beginPath(); cut(c, m.x, m.y, m.a, m.l * .94, m.w * .75); c.fillStyle = m.ink; c.fill(); } c.setTransform(M); c.globalAlpha = o; };
const print = (c, ramp, bins, draw, { fat = 1.75, long = 1.1, alpha = .92 } = {}) => {
  if (!still) return bins.forEach((list, i) => { if (list.length) F(c, ramp[i], (q) => { for (const m of list) draw(q, m); }); });
  const M = c.getTransform(), k = Math.hypot(M.a, M.b), o = c.globalAlpha; count = 0; bins.forEach((list, i) => { if (!list.length) return; const own = new Map(); c.beginPath(); for (const m of list) { const ink = mixed(ramp, m.tone === undefined ? (i + .5) / ramp.length : clamp(m.tone)); let g = own.get(ink); if (!g) own.set(ink, g = []); daubs = g; draw(c, m); } daubs = null; c.fillStyle = ramp[i]; c.fill();
    c.globalAlpha = o * alpha; for (const [ink, g] of own) run(c, M, k, ink, g, long, fat); c.globalAlpha = o; });
};

// ===== WIND: one field for the whole picture. Gusts travel across it; x in picture units, t in seconds. =====
const GUST = [[.34, .0016, .37, 0], [.24, .0031, .83, 2.1], [.17, .0052, 1.61, 4.4], [.1, .0087, 2.9, 1.2], [.05, .013, 5.1, 3.3]];
const wind = (x, t) => { let w = .62; for (const [a, k, o, f] of GUST) w += a * Math.sin(k * x - o * t + f); return w; };
// the distance blown by time t, for anything the wind turns or carries
const blown = (x, t) => { let w = .62 * t; for (const [a, k, o, f] of GUST) w += a / o * Math.cos(k * x - o * t + f); return w; };
// how far a springy thing at x leans: a damped oscillator of natural frequency w0 (radians a second) driven by the wind.
// Stiff, small things (grass) have a high w0 and follow every gust; a big bough has a low one, lags, and overshoots.
const lean = (x, t, w0 = 2, z = .22) => { let s = .62; for (const [a, k, o, f] of GUST) { const r = o / w0, re = 1 - r * r, im = 2 * z * r, m = 1 / Math.hypot(re, im); s += a * m * Math.sin(k * x - o * t + f + Math.atan2(im, re)); } return s; };

// ===== SIMULATION: steps forward in fixed ticks, and starts again if time jumps, so a moment always looks the same =====
const TICK = 1 / 60;
const simulate = (store, key, age, born, step) => { let s = store.get(key); const n = Math.floor(age / TICK); if (!s || s.n > n) { s = { n: 0, v: born() }; store.set(key, s); } while (s.n < n) { step(s.v, TICK, s.n * TICK); s.n++; } return s.v; };
// a thin leaf or petal falling through moving air: easy to slide edge-on, hard to push flat-on, and turned by its own glide.
// state: x y (metres-ish picture units), u v velocity, a angle, w spin
const flutter = (s, dt, air, { g = 520, flat = 7.5, edge = .9, turn = .055, damp = 2.6 } = {}) => {
  const ru = s.u - air[0], rv = s.v - air[1], ca = Math.cos(s.a), sa = Math.sin(s.a), along = ru * ca + rv * sa, across = -ru * sa + rv * ca, d1 = -edge * along, d2 = -flat * across;
  s.u += (d1 * ca - d2 * sa) * dt; s.v += (d1 * sa + d2 * ca + g) * dt; s.w += (-turn * along * across * .012 - damp * s.w + 0) * dt; s.a += s.w * dt; s.x += s.u * dt; s.y += s.v * dt;
};

// ===== PERSPECTIVE: a camera at `eye` looking at `to`; y is up; sizes in metres. P(x, y, z) gives [screen x, screen y, distance] =====
const camera = (eye, to, f, cx, cy) => {
  const d = [to[0] - eye[0], to[1] - eye[1], to[2] - eye[2]], l = Math.hypot(...d), n = d.map((v) => v / l), h = Math.hypot(n[0], n[2]), r = [-n[2] / h, 0, n[0] / h], u = [-n[1] * r[2] , (n[0] * n[0] + n[2] * n[2]) / h, n[1] * r[0]];
  const up = [r[1] * n[2] - r[2] * n[1], r[2] * n[0] - r[0] * n[2], r[0] * n[1] - r[1] * n[0]];
  return (x, y, z) => { const a = x - eye[0], b = y - eye[1], e = z - eye[2], w = Math.max(.05, a * n[0] + b * n[1] + e * n[2]), k = f / w; return [cx + (a * r[0] + b * r[1] + e * r[2]) * k, cy - (a * up[0] + b * up[1] + e * up[2]) * k, w]; };
};
// a flat face in space: at(a, b) with a and b from 0 to 1 along its two sides
const face = (P, o, a, b) => { const at = (i, j) => P(o[0] + a[0] * i + b[0] * j, o[1] + a[1] * i + b[1] * j, o[2] + a[2] * i + b[2] * j); at.box = (i0, j0, i1, j1) => [at(i0, j0), at(i1, j0), at(i1, j1), at(i0, j1)]; return at; };

// ===== PLATES: parts that do not move are cut once per size and kept =====
const turn = { on: false, spent: false, wait: false }; // on while plates are being painted one a frame, behind an earlier picture
let held = false; // true while an old picture is being shown at a passing size
const plate = (c, G, name, draw) => {
  const m = c.getTransform(), k = Math.hypot(m.a, m.b) || 1, all = (G.plates ??= {}), pad = 40; let q = all[name];
  if (!q || (Math.abs(q.k - k) > .001 && !held)) { const v = document.createElement('canvas'); v.width = Math.ceil((G.W + 2 * pad) * k); v.height = Math.ceil((G.H + 2 * pad) * k); if (turn.on) { if (turn.spent) { turn.wait = true; return { k, v, pad }; } turn.spent = true; } const x = v.getContext('2d'); x.setTransform(k, 0, 0, k, pad * k, pad * k); still++; try { draw(x); } finally { still--; if (!still) TINTS.clear(); } q = all[name] = { k, v, pad }; }
  return q;
};
const lay = (c, q, dx = 0, dy = 0) => c.drawImage(q.v, dx - q.pad, dy - q.pad, q.v.width / q.k, q.v.height / q.k);

// the painted surface: a faint tooth of crossed bristle marks over the whole picture, live parts and still ones alike
let TOOTH = null; const surface = (c, G) => { if (!TOOTH) { const n = 640, v = document.createElement('canvas'); v.width = v.height = n; const x = v.getContext('2d'), L = []; for (let i = 0; i < 900; i++) { const X = hash(i, 301) * n, Y = hash(i, 302) * n, o = { a: .5 * (hash(i, 303) - .5) , l: 60 + 120 * hash(i, 305), w: 10 + 22 * hash(i, 306), ink: i % 2 ? '#fff4dc' : '#1a1830' }; for (const dx of [0, X > n / 2 ? -n : n]) for (const dy of [0, Y > n / 2 ? -n : n]) L.push({ ...o, x: X + dx, y: Y + dy }); } strokes(x, L, .3); TOOTH = v; } c.save(); c.globalAlpha *= .06; c.fillStyle = c.createPattern(TOOTH, 'repeat'); c.fillRect(0, 0, G.W, G.H); c.restore(); };

// While the player opens, closes or is resized, the shape is new on every frame. Until it holds still, the last picture is
// scaled to cover; then the new one is cut and dissolves in. Wrap a scene's paint: export const paint = settled((c, p, t, G) => ...)
const settled = (draw) => {
  let last = null; const cover = (c, p, t, G, A) => { const k = Math.max(G.W / A.W, G.H / A.H); c.save(); c.translate((G.W - A.W * k) / 2, (G.H - A.H * k) / 2); c.scale(k, k); held = true; draw(c, p, t, A); held = false; c.restore(); };
  return (c, p, t, G) => { const big = G.W * (c.getTransform().a || 1) > 700; if (big && last && last !== G && !G.seen) { G.seen = true; G.from = last; return cover(c, p, t, G, last); }
    if (G.from && !G.ready) { turn.on = true; turn.spent = turn.wait = false; try { draw(c, p, t, G); } finally { turn.on = false; } if (turn.wait) return cover(c, p, t, G, G.from); G.ready = true; }
    draw(c, p, t, G); last = G; if (big) surface(c, G); if (G.from) { const now = performance.now(), a = 1 - (now - (G.since ??= now)) / 450; if (a > 0) { c.save(); c.globalAlpha = smooth(a); cover(c, p, t, G, G.from); c.restore(); } else G.from = null; } };
};

// ===== SKY: a wash, wet into wet, from the light outward, then broad level strokes of the same colours laid over it =====
const sky = (c, W, H, HY, ramp, light, { seed = 1, n = 420, spread = 900 } = {}) => {
  const nz = noise2(seed), tone = (x, y) => clamp(1.02 - Math.hypot((x - light[0]) * .62, (y - light[1]) * 1.3) / spread + .07 * nz(x / 620, y / 210));
  const q = 14, v = document.createElement('canvas'); v.width = Math.ceil((W + 160) / q); v.height = Math.ceil((HY + 160) / q); const x = v.getContext('2d'), d = x.createImageData(v.width, v.height), R = ramp.map(rgb);
  for (let j = 0; j < v.height; j++) for (let i = 0; i < v.width; i++) { const u = clamp(tone(i * q - 80, j * q - 80) * R.length - .5, 0, R.length - 1), a = Math.min(R.length - 2, Math.floor(u)), o = (j * v.width + i) * 4; for (let e = 0; e < 3; e++) d.data[o + e] = lerp(R[a][e], R[a + 1][e], u - a); d.data[o + 3] = 255; }
  x.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(-60, -60, W + 120, HY + 90); c.clip(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(v, -80, -80, v.width * q, v.height * q); c.imageSmoothingQuality = 'low'; if (!still) { c.restore(); return; }
  for (const [m, big, alpha] of [[n, 1, .34], [n * .8 | 0, .5, .3]]) { const L = []; for (let i = 0; i < m; i++) { const X = hash(i, seed + big * 10) * (W + 200) - 100, Y = hash(i, seed + 1 + big * 10) * (HY + 40) - 20; L.push({ x: X, y: Y, a: .05 * nz(X / 700, Y / 300) + .05 * (hash(i, seed + 5) - .5), l: (190 + 260 * hash(i, seed + 2)) * big, w: (30 + 42 * hash(i, seed + 3)) * big, ink: mixed(ramp, clamp(tone(X, Y) + .13 * (hash(i, seed + 4) - .5), .02, .98)) }); } strokes(c, L, alpha); }
  c.restore();
};
// a heaped cloud in round, overlapping dabs: shadow first, then the lit crowns, then a soft level foot. Drawn about (x, y), w wide.
const cloud = (c, x, y, w, ramp, dir, seed, flat = .34) => {
  const r = rng(seed), h = w * flat, top = (u) => { let e = 0; for (const [a, b, s] of [[-.26, .26, .62], [.04, .3, 1], [.3, .22, .55], [-.05, .5, .42]]) { const v = (u - a - .1 * (hash(seed, a * 99 | 0) - .5)) / b; if (v * v < 1) e = Math.max(e, s * Math.sqrt(1 - v * v)); } return e; }, L = [[], [], []];
  const put = (i, u, v, size, tone, a = 0) => L[i].push({ x: x + u * w, y: y - v * h, a, l: size * 1.7, w: size, ink: mixed(ramp, clamp(tone, .02, .98)) });
  for (let i = 0; i < 150; i++) { const u = (r() - .5) * .94, T = top(u), v = Math.pow(r(), .8) * T * .86; if (T < .06) continue; put(0, u, v, w * (.05 + .055 * r()) * (.55 + .6 * T), .2 + .36 * v + .1 * (u * dir[0] * 2), (r() - .5) * .8); }
  for (let i = 0; i < 230; i++) { const u = (r() - .5) * .92, T = top(u), e = .04, sl = (top(u + e) - top(u - e)) / (2 * e) * flat, v = T * (1 - .62 * Math.pow(r(), 1.3)); if (T < .1) continue; const n = Math.hypot(sl, 1), lit = (-sl * dir[0] - dir[1] * -1 * -1) / n, deep = 1 - v / T; put(1, u, v, w * (.022 + .036 * r()) * (.6 + .5 * T), .5 + .4 * lit - .75 * deep + .1 * (r() - .5), Math.atan(-sl) * .8 + (r() - .5) * .7); }
  for (let i = 0; i < 26; i++) { const u = (r() - .5) * .96; put(2, u, -.02 + .07 * r(), w * (.02 + .022 * r()), .16 + .16 * r(), 0); L[2][i].l *= 3.4; }
  strokes(c, L[0], .8); strokes(c, L[1], .8); strokes(c, L[2], .5);
};

// ===== GROWING THINGS =====
// a tree grown from a seed. Buds are scattered through the crown and the branches race for them; each bud pulls the nearest
// twig until it is reached. Limbs are then as thick as what they carry (Leonardo's rule). Units are the tree's own: base at
// (0, 0), up is negative, h tall. crown is [centre x, centre y, half width, half height] as shares of h.
const GROWN = new Map(), HEAPS = new WeakMap();
const grow = (seed, { h = 400, crown = [0, -.62, .42, .38], buds = 420, trunk = .06, stem = .3, step = .026, bend = .05, reach = .3 } = {}) => {
  const key = JSON.stringify([seed, h, crown, buds, trunk, stem, step, bend, reach]); if (GROWN.has(key)) return GROWN.get(key);
  const r = rng(seed), A = [], N = [], st = step * h, near = 2.1 * st; while (A.length < buds) { const x = r() * 2 - 1, y = r() * 2 - 1; if (x * x + y * y < 1 && !(y > .55 && Math.abs(x) < .25)) A.push([(crown[0] + x * crown[2] * (1 - .16 * y)) * h, (crown[1] + y * crown[3]) * h, 0]); }
  const add = (x, y, up) => { N.push({ x, y, up, kids: [], load: 0 }); if (up >= 0) N[up].kids.push(N.length - 1); return N.length - 1; }; let a = -Math.PI / 2 + (r() - .5) * bend * 3, k = add(0, 0, -1); for (let q = 0; q < stem * h; q += st) { a += (r() - .5) * bend * 2; k = add(N[k].x + Math.cos(a) * st, N[k].y + Math.sin(a) * st, k); }
  const best = A.map(() => [0, Infinity]); let from = 0; for (let it = 0; it < 90; it++) { const pull = new Map(); for (let i = 0; i < A.length; i++) { if (A[i][2]) continue; for (let m = from; m < N.length; m++) { const d = (A[i][0] - N[m].x) ** 2 + (A[i][1] - N[m].y) ** 2; if (d < best[i][1]) best[i] = [m, d]; } const d = Math.sqrt(best[i][1]); if (d < near) { A[i][2] = 1; continue; } if (d > reach * h) continue; const n = N[best[i][0]], v = pull.get(best[i][0]) ?? [0, 0]; v[0] += (A[i][0] - n.x) / d; v[1] += (A[i][1] - n.y) / d; pull.set(best[i][0], v); }
    from = N.length; if (!pull.size) break; for (const [m, v] of pull) { const l = Math.hypot(...v) || 1, w = (r() - .5) * .7, dx = v[0] / l + w, dy = v[1] / l + w * .6 - .08, e = Math.hypot(dx, dy); add(N[m].x + dx / e * st, N[m].y + dy / e * st, m); } if (N.length > 2600) break; }
  for (let i = N.length - 1; i >= 0; i--) { const n = N[i]; if (!n.kids.length) n.load = 1; if (n.up >= 0) N[n.up].load += n.load; } const W = (n) => Math.max(1.1, trunk * h * Math.pow(n.load / N[0].load, 1 / 2.25));
  const limbs = [], tips = []; const run = (from, at, z) => { const pts = from >= 0 ? [[N[from].x, N[from].y]] : []; let n = at, w0 = W(N[at]), last = w0; for (;;) { const q = N[n]; pts.push([q.x, q.y]); last = W(q); if (!q.kids.length || (q.load < 5 && r() < .3)) tips.push([q.x, q.y, 0, z]); if (!q.kids.length) break; const s = [...q.kids].sort((a, b) => N[b].load - N[a].load); for (const o of s.slice(1)) run(n, o, clamp(z + (r() - .5) * 1.5, -1, 1)); n = s[0]; } if (pts.length > 1) limbs.push({ pts, w0, w1: last * .3, z }); }; run(-1, 0, 0);
  const g = { limbs, tips, h }; GROWN.set(key, g); return g;
};
// leaves in clumps round the tips. dir is where the light comes from; tone comes from how each clump faces it.
const leafage = (tips, seed, { n = 2400, r: R = 46, size = 13, dir = [-.6, -.8], h = 400, squash = .8, under = .3, plump = .2 } = {}) => {
  const r = rng(seed), out = [], xs = tips.map((q) => q[0]), ys = tips.map((q) => q[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2, sx = (Math.max(...xs) - Math.min(...xs)) / 2 + R, sy = (Math.max(...ys) - Math.min(...ys)) / 2 + R;
  const clumps = tips.map((q, i) => ({ x: q[0], y: q[1], z: q[3], r: R * (.65 + .7 * hash(i, seed)), i })).sort((a, b) => a.z - b.z), per = Math.ceil(n / clumps.length);
  for (const k of clumps) { const marks = []; for (let i = 0; i < per; i++) { const a = r() * TAU, d = Math.pow(r(), .6), nx = Math.cos(a) * d, ny = Math.sin(a) * d, x = k.x + nx * k.r, y = k.y + ny * k.r * squash, gx = (x - cx) / sx, gy = (y - cy) / sy; marks.push({ x, y, a: a * .5 + (r() - .5) * 2.2, l: size * (.7 + .7 * r()), w: size * plump * (1 + .8 * r()), ph: r() * TAU, tone: clamp(.47 + .17 * (nx * dir[0] + ny * dir[1]) + .46 * (gx * dir[0] + gy * dir[1]) + .24 * k.z + .16 * (hash(k.i, seed + 5) - .5) - under * Math.max(0, ny) * .5 + .1 * (r() - .5), .01, .99) }); } out.push(marks); }
  return out;
};
// draw a grown tree at (x, y), k times its own size. Every point moves by where it is on the tree, so leaves never leave
// their twigs: the whole tree rocks slowly, its boughs follow faster, and each leaf trembles.
const rock = ({ x, y, k = 1, h, flex = 1 }, t) => { const s1 = lean(x, t, 1.5, .16); return (px, py) => { const u = clamp(-py / h, 0, 1.3), b = lean(x + px * k + py * .4, t, 3.4, .12); return [x + k * (px + flex * h * (.028 * s1 * u * u + .013 * b * u)), y + k * (py + flex * h * .006 * b * u * clamp(px / (h * .05), -1, 1))]; }; };
const tree = (c, t, T) => {
  const { k = 1, limbs, leaves, bark, ramp, dir = -1 } = T, at = rock(T, t);
  const wood = [[], []]; for (const l of limbs) if (l.w0 * k > .8) wood[l.z < -.3 ? 0 : 1].push(l);
  const wide = (l, j) => lerp(l.w0, l.w1, j / (l.pts.length - 1)), base = limbs[limbs.length - 1], pts = (l) => l.pts.map((p, i) => at(p[0], p[1] - (l === base && !i ? l.w0 * .5 : 0)));
  for (const m of [0, 1]) if (wood[m].length) F(c, bark[m], (q) => { for (const l of wood[m]) limb(q, pts(l), l.w0 * k, l.w1 * k); });
  if (base.w0 * k > 5) F(c, bark[1], (q) => { for (let j = -2; j <= 2; j++) { const w = base.w0, A = at(j * w * .1, -w * 1.7), B = at(j * w * .3, -w * .35), C = at(j * w * (.42 + .1 * Math.abs(j)) , w * (.12 - .04 * Math.abs(j))); limb(q, [A, B, C], w * .34 * k, w * .07 * k); } });
  // a bare tree shows its twigs: each tip breaks into finer and finer ones
  if (T.twigs) F(c, bark[1], (q) => { T.tips.forEach((p, i) => { const go = (x, y, a, l, w, n, h) => { const e = [x + Math.cos(a) * l, y + Math.sin(a) * l], A = at(x, y), B = at(...e); q.moveTo(A[0] - w * k, A[1]); q.lineTo(B[0], B[1]); q.lineTo(A[0] + w * k, A[1] + w * k * .4); if (n) for (let j = 0; j < 3; j++) { const u = .35 + .3 * j; go(lerp(x, e[0], u), lerp(y, e[1], u), a + (j % 2 ? 1 : -1) * (.45 + .35 * hash(h * 3 + j, 6)), l * .62, w * .6, n - 1, h * 3 + j + 1); } }; for (let j = 0; j < 3; j++) go(p[0], p[1], Math.atan2(p[1] + T.h * .42, p[0]) + (j - 1) * .6 + (hash(i, j) - .5) * .5, T.h * (.05 + .03 * hash(i, j + 4)), .55, 2, i * 5 + j); }); });
  // bark: long ragged furrows along each limb, light on the side of the sun
  const furrows = [[], [], []]; for (const l of limbs) if (l.w0 * k > 7) for (let j = 0; j < l.pts.length - 1; j++) { const w = wide(l, j), n = Math.min(9, 3 + w * k / 9 | 0); if (w * k < 5) continue; for (let i = 0; i < n; i++) { const e = (hash(i + j * 17, 3) - .5) * .86, a = l.pts[j], b = l.pts[Math.min(l.pts.length - 1, j + 1 + (hash(i + j, 5) > .5 ? 1 : 0))], lit = e * dir * 2 + .5 * (hash(i + j * 9, 8) - .5) - (l.z < -.3 ? .7 : 0), L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = Math.abs(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L * Math.sign(a[1] - b[1] || 1); furrows[lit > .42 ? 2 : lit < -.05 ? 0 : 1].push([a[0] + nx * w * e, a[1] + ny * w * e, b[0] + nx * w * e * .9, b[1] + ny * w * e * .9, w * k * (.03 + .05 * hash(i, j)) + .5]); } }
  for (const i of [0, 2]) F(c, bark[i], (q) => { for (const m of furrows[i]) { const A = at(m[0], m[1]), B = at(m[2], m[3]); slit(q, A[0], A[1], B[0], B[1], m[4], 1.5); } });
  if (!leaves) return; const leaf = (q, m, X, Y, K, f) => cut(q, X, Y, m.a + f, m.l * K, m.w * K), live = (list, i, u) => { const n = list.length, from = Math.floor(n * u); if (n > from) F(c, ramp[i], (q) => { for (let j = from; j < n; j++) { const m = list[j], p = at(m.x, m.y); leaf(q, m, p[0], p[1], k, Math.sin(t * 4.3 + m.ph) * .16 * wind(p[0], t)); } }); };
  const tr = c.getTransform(), s = Math.hypot(tr.a, tr.b); if (s < .4) { leaves.forEach((clump) => clump.forEach((l, i) => live(l, i, 0))); return; }
  // the heart of each clump is cut once and moves as one; the outer third of its leaves stay loose and tremble
  let H = HEAPS.get(leaves); if (!H || (Math.abs(H.s - s * k) > .001 && !held)) { const K = s * k, pad = 3, cells = []; let x = 0, y = 0, row = 0; for (const clump of leaves) { let a = 1e9, b = 1e9, d = -1e9, e = -1e9; for (const l of clump) for (const m of l) { a = Math.min(a, m.x - m.l); d = Math.max(d, m.x + m.l); b = Math.min(b, m.y - m.l); e = Math.max(e, m.y + m.l); } const w = Math.ceil((d - a) * K) + pad * 2, h = Math.ceil((e - b) * K) + pad * 2; if (x + w > 2048) { x = 0; y += row; row = 0; } cells.push({ x, y, w, h, a, b, mx: (a + d) / 2, my: (b + e) / 2 }); x += w; row = Math.max(row, h); }
    const v = document.createElement('canvas'); v.width = 2048; v.height = Math.max(1, y + row); const q = v.getContext('2d'); leaves.forEach((clump, n) => { const o = cells[n], big = [], small = []; clump.forEach((l) => { for (let j = 0; j < Math.floor(l.length * .88); j++) { const m = l[j], under = j % 4 === 0; (under ? big : small).push({ x: o.x + pad + (m.x - o.a) * K, y: o.y + pad + (m.y - o.b) * K, a: m.a, l: m.l * K * (under ? 1.9 : 1.25), w: Math.max(m.w * 1.6, m.l * .42) * K * (under ? 2 : 1), ink: mixed(ramp, clamp(m.tone - (under ? .1 : 0), .02, .98)) }); } }); q.save(); q.beginPath(); q.rect(o.x, o.y, o.w, o.h); q.clip(); strokes(q, big, .85); strokes(q, small, .92); q.restore(); }); if (!still) TINTS.clear(); H = { s: K, v, cells, pad }; HEAPS.set(leaves, H); }
  leaves.forEach((clump, n) => { const o = H.cells[n], p = at(o.mx, o.my), u = k / H.s; c.drawImage(H.v, o.x, o.y, o.w, o.h, p[0] - (o.mx - o.a) * k - H.pad * u, p[1] - (o.my - o.b) * k - H.pad * u, o.w * u, o.h * u); clump.forEach((l, i) => live(l, i, .88)); });
};

// ===== WATER: made of level cuts, each taking the colour of whatever the tilted surface at that spot reflects =====
// `scene(ctx)` paints what stands above the water, already turned over (mirrored in the waterline). eye is the height of the
// eye over the water in metres, f and cy the camera's. Waves obey deep-water dispersion: long ones outrun short ones.
const WAVES = [[2.6, .35, .5], [1.5, -.5, .34], [.8, .8, .26], [.45, -.2, .2]].map(([L, a, s], i) => { const kk = TAU / L; return [kk * Math.sin(a), kk * Math.cos(a), Math.sqrt(9.81 * kk) * .55, s, i * 1.7]; });
const slope = (X, Z, t) => { let s = 0; for (const [a, b, o, m, f] of WAVES) s += m * Math.sin(a * X + b * Z + o * t + f); return s; };
// The reflection is painted once, softened and laid in level strokes; the swell then slides it about in rows, smoothly, so
// nothing changes colour from one frame to the next. Over it lie slow ripples: strokes that ride the current, and that swell
// and fade over several seconds.
const water = (c, G, t, { y0, eye, f, cy, cx, deep, tint: wash = .24, rough = 1, scene, name = 'mirror', shape, drift = [0, 0], ripples = 90 }) => {
  const { W, H } = G, K = .5, pad = 40, D = rgb(deep), far = H - y0 + 30; let m = (G.mirrors ??= {})[name];
  if (!m) { const soft = (from, w, h) => { const o = document.createElement('canvas'); o.width = w; o.height = h; const z = o.getContext('2d', { willReadFrequently: true }); z.imageSmoothingQuality = 'high'; z.drawImage(from, 0, 0, w, h); return o; }, v = document.createElement('canvas'); v.width = Math.ceil((W + 2 * pad) * K); v.height = Math.ceil(far * K); let x = v.getContext('2d'); x.setTransform(K, 0, 0, K, pad * K, -y0 * K); const was = still; still = 0; try { scene(x); } finally { still = was; } // it will be blurred, so plain marks do
    let s = v; for (let i = 0; i < 3; i++) s = soft(s, Math.max(8, s.width >> (i < 2 ? 1 : 0)), Math.max(8, s.height >> 1)); const sw = s.width, sh = s.height, px = s.getContext('2d').getImageData(0, 0, sw, sh).data;
    const at = (X, Y, l) => { const i = (clamp((Y - y0) / far, 0, .999) * sh | 0) * sw + (clamp((X + pad) / (W + 2 * pad), 0, .999) * sw | 0); return '#' + [0, 1, 2].map((j) => clamp(Math.round((lerp(px[i * 4 + j], D[j], wash) + l * 60) / 6) * 6, 0, 255).toString(16).padStart(2, '0')).join(''); };
    x.setTransform(1, 0, 0, 1, 0, 0); x.imageSmoothingQuality = 'high'; x.drawImage(s, 0, 0, v.width, v.height); x.globalAlpha = wash; x.fillStyle = deep; x.fillRect(0, 0, v.width, v.height); x.globalAlpha = 1; x.setTransform(K, 0, 0, K, pad * K, -y0 * K);
    const L = []; for (let y = y0 + 2, j = 0; y < H + 24; j++) { const n = clamp((y - y0) / 420), h = lerp(5, 24, n), l = lerp(80, 250, n); for (let X = -l * hash(j, 3) - pad; X < W + l; X += l * .6) { const q = L.length, Y = y + h * (hash(q, 6) - .5); L.push({ x: X + l * .3 * hash(q, 5), y: Y, a: .012 * (hash(q, 9) - .5), l: l * (.7 + .7 * hash(q, 7)), w: h * (1 + .8 * hash(q, 11)), ink: at(X + l * .3, Y, .22 * (hash(q, 8) - .5)) }); } y += h * .62; } strokes(x, L, .55); if (!still) TINTS.clear();
    m = G.mirrors[name] = { v, at, born: new Map() }; }
  const { v, at, born } = m; c.save(); c.beginPath(); c.rect(-60, y0, W + 120, H - y0 + 60); c.clip(); if (shape) { c.beginPath(); shape(c); c.clip(); }
  // rows: each a little wider than the last as the water comes nearer, moved by the slope of the swell under it
  c.drawImage(v, -pad, y0, v.width / K, v.height / K);
  for (let y = y0 + 6; y < H + 10;) { const w = eye * f / Math.max(4, y - cy), near = clamp((y - y0) / 340), h = lerp(2, 5, near), dx = rough * near * 11 * slope(drift[0] * t * .5, w * .6 + drift[1] * t, t * .55), sy = clamp((y - y0) * K, 0, v.height - h * K - 1); c.drawImage(v, 0, sy, v.width, h * K + 1, -pad + dx, y, v.width / K, h + 1 / K); y += h; }
  const base = c.globalAlpha; for (let i = 0; i < ripples; i++) { const life = 5 + 5 * hash(i, 201), u = t / life + hash(i, 202), id = Math.floor(u), a = u - id, key = i + ',' + id, yb = y0 + 8 + Math.pow(hash(i, id + 203), .8) * (H - y0), w0 = eye * f / Math.max(4, yb - cy), age = (a - .5) * life, w = Math.max(.4, w0 + drift[1] * -1 * age * .5), y = cy + eye * f / w, x = (hash(i, id + 501) * (W + 200) - 100) + drift[0] * age * f / w * .5, near = clamp((y - y0) / 380), l = lerp(26, 190, near) * (.6 + .8 * hash(i, 204)), h = lerp(1.2, 6, near) * (.6 + .6 * hash(i, 205)); if (y > H + 20 || y < y0 + 3) continue;
    let ink = born.get(key); if (!ink) { if (born.size > 900) born.clear(); born.set(key, ink = at(x, Math.min(yb, H), hash(i, id + 7) < .62 ? .5 : -.42)); } c.globalAlpha = base * .62 * Math.sin(Math.PI * a) ** 2; F(c, ink, (p) => { cut(p, x, y, 0, l * (.7 + .3 * Math.sin(Math.PI * a)), h, h * .5 * Math.sin(i + t * .6)); cut(p, x + l * .34, y + h * 1.5, 0, l * .5, h * .7); }); }
  c.restore();
};

// ===== PEOPLE: k is pixels per metre; a grown-up is 1.72 m. (x, y) is the ground under them; dir 1 faces right. =====
// Two-bone reach: where the knee or elbow goes between a and b.
const joint = (a, b, l1, l2, bend = 1) => { const d = clamp(Math.hypot(b[0] - a[0], b[1] - a[1]), Math.abs(l1 - l2) + .001, l1 + l2 - .001), q = Math.atan2(b[1] - a[1], b[0] - a[0]) + bend * Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); return [a[0] + l1 * Math.cos(q), a[1] + l1 * Math.sin(q)]; };
// A walk: hips ride over the planted leg like an upside-down pendulum, feet roll from heel to toe, arms answer the legs.
// Speed is 1.25 m a stride-second: pass `go` = metres walked, and feet stay where they land.
const walker = (c, x, y, k, dir, go, { coat, legs, skin, hair, shade, hat, bag, tall = 1 } = {}) => {
  const st = 1.36, u = go / st, foot = (v) => { v = frac(v); if (v < .62) return [.42 - v / .62 * .84, 0, lerp(-.25, .35, v / .62) * (v > .4 ? 1 : v < .1 ? 1 : 0)]; const w = (v - .62) / .38; return [-.42 + .84 * smooth(w), -.13 * Math.sin(Math.PI * w) - .02, lerp(.7, -.3, w)]; };
  const bob = -.022 * Math.cos(u * TAU * 2), hip = [0, -.9 + bob], sw = Math.sin(u * TAU);
  c.save(); c.translate(x, y); c.scale(k * dir * tall, k * tall);
  const leg = (v, ink) => { const f = foot(v), an = [f[0] - .04, f[1] - .08], kn = joint(hip, an, .44, .43, -1); F(c, ink, (q) => limb(q, [hip, kn, an], .16, .09)); F(c, shade, (q) => { q.save(); q.translate(an[0], an[1]); q.rotate(f[2]); form(q, [[-.06, -.03], [.05, -.03], [.17, .05], [.17, .085], [-.07, .085]]); q.restore(); }); };
  const arm = (s, ink) => { const sh = [.02, -1.4 + bob], ha = [.02 + .27 * s, -.88 + bob - .05 * Math.abs(s)], el = joint(sh, ha, .28, .27, 1); F(c, ink, (q) => limb(q, [sh, el, ha], .1, .07)); F(c, skin, (q) => circle(q, ha[0], ha[1], .042)); if (bag && s === sw) F(c, bag, (q) => poly(q, [[ha[0] - .13, ha[1] + .06], [ha[0] + .13, ha[1] + .06], [ha[0] + .15, ha[1] + .36], [ha[0] - .15, ha[1] + .36]])); };
  arm(-sw, shade); leg(u + .5, shade); leg(u, legs);
  F(c, coat, (q) => form(q, [[-.13, -1.49 + bob], [.08, -1.5 + bob], [.16, -1.3 + bob], [.15, -1.02 + bob], [.17 + .04 * sw, -.68 + bob], [-.17 - .03 * sw, -.66 + bob], [-.15, -1.0 + bob], [-.18, -1.3 + bob]])); F(c, shade, (q) => { slit(q, -.1, -1.4 + bob, -.12, -.72 + bob, .035, .03); slit(q, -.02, -1.05 + bob, -.05 - .04 * sw, -.7 + bob, .02, .02); });
  F(c, skin, (q) => { q.rect(-.03, -1.58 + bob, .09, .1); form(q, [[-.08, -1.7 + bob], [.03, -1.75 + bob], [.11, -1.69 + bob], [.13, -1.63 + bob], [.1, -1.55 + bob], [.02, -1.53 + bob], [-.07, -1.58 + bob]]); });
  F(c, hair, (q) => form(q, [[-.1, -1.55 + bob], [-.12, -1.68 + bob], [-.03, -1.79 + bob], [.09, -1.76 + bob], [.07, -1.7 + bob], [-.01, -1.68 + bob], [-.03, -1.58 + bob]])); if (hat) F(c, hat, (q) => { form(q, [[-.12, -1.68 + bob], [-.09, -1.79 + bob], [.04, -1.82 + bob], [.11, -1.75 + bob], [.2, -1.7 + bob], [.1, -1.69 + bob]]); });
  arm(sw, coat); c.restore();
};

// ===== GROUND AND DISTANCE =====
// blades of grass or stems that answer the wind. list: { x, y, h, w, tone, a }. Stiffer when short.
const blades = (c, t, ramp, bins, { flex = .3, w0 = 5 } = {}) => print(c, ramp, bins, (q, m) => { const b = (lean(m.x, t + (m.d ?? 0), w0, .2) - .3) * flex * m.h + m.a * m.h, tx = m.x + b, ty = m.y - m.h * (1 - .35 * (b / m.h) ** 2); q.moveTo(m.x - m.w, m.y); q.quadraticCurveTo(m.x - m.w * .6 + b * .2, m.y - m.h * .55, tx, ty); q.quadraticCurveTo(m.x + m.w * .6 + b * .25, m.y - m.h * .5, m.x + m.w, m.y); });
// a wooded slope: crowns as heaps of cuts between the line top(x) and the level `bottom`
const grove = (c, W, top, bottom, ramps, size, dir, seed, { dens = 1, tall = 1.05, conifer = false, x0 = -60, x1 = W + 60 } = {}) => {
  const r = rng(seed); for (let v = 0; v < 1; v += .085 / dens) for (let x = x0; x < x1; x += size * 1.15) { const X = x + r() * size, y = lerp(top(X), bottom, v) + size * .4 * r(), R = size * (.7 + .6 * r()), ramp = ramps[Math.floor(r() * ramps.length)], q = [];
    if (conifer) { const h = R * 3.2; F(c, ramp[0], (p) => poly(p, [[X - R * .55, y], [X, y - h], [X + R * .55, y]])); for (let i = 0; i < 13; i++) { const u = r(), e = r() * 2 - 1; q.push({ x: X + e * R * .55 * u, y: y - h * (1 - u), a: Math.PI / 2 - e * 1.1, l: R * (.3 + .35 * u), w: R * .12, tone: .36 + .26 * e * Math.sign(dir[0]) + .12 * (r() - .5) }); } }
    else { const tl = r() < .16 ? 1.7 : tall; F(c, ramp[1], (p) => oval(p, X, y, R * .8, R * tl * .8)); for (let k = 0; k < 11; k++) { const a = r() * TAU, d = Math.sqrt(r()), nx = Math.cos(a) * d, ny = Math.sin(a) * d; q.push({ x: X + nx * R * .9, y: y + ny * R * tl * .9, a: a + 1.57 + r() * .8, l: R * .75, w: R * .32, tone: .5 + .36 * (nx * dir[0] + ny * dir[1]) + .1 * (r() - .5) - .1 * v }); } }
    print(c, ramp, sorted(ramp, q), (p, m) => cut(p, m.x, m.y, m.a, m.l, m.w)); }
};
// a mountain: folded ground under the skyline top(x). Every cut runs down the fall line and is lit by the slope it lies on.
const massif = (c, W, top, bottom, ramp, dir, seed, { fold = 230, snow = null, line = .5, n = 5200, size = 30 } = {}) => {
  const nz = noise2(seed), hgt = (x, y) => { let s = 0, a = 1, f = 1 / fold; for (let o = 0; o < 4; o++) { s += a * (1 - Math.abs(nz(x * f + o * 7.3, y * f * .42 + o * 3.1)) * 2); a *= .5; f *= 2.05; } return s; };
  F(c, ramp[1], (q) => { q.moveTo(-70, bottom); for (let x = -70; x <= W + 70; x += 7) q.lineTo(x, top(x)); q.lineTo(W + 70, bottom); q.closePath(); });
  const rock = [], ice = []; for (let i = 0; i < n; i++) { const x = hash(i, seed) * (W + 140) - 70, T = top(x), D = bottom - T, v = Math.pow(hash(i, seed + 1), snow ? 1.45 : .9), y = T + 2 + v * D; if (D < 4) continue; const e = 7, gx = (hgt(x + e, y) - hgt(x - e, y)) * 5.5, gy = (hgt(x, y + e) - hgt(x, y - e)) * 3, face = clamp(.5 - .34 * (gx * dir[0] + gy * dir[1] * .4) * -1 * -1), h = hash(i, seed + 2), m = { x, y, a: Math.PI / 2 - clamp(gx * 1.1, -1.05, 1.05), l: size * (.9 + 1.2 * h) * (.5 + .7 * Math.sqrt(v)), w: size * .17 * (.7 + .6 * hash(i, seed + 3)), tone: clamp(face + .07 * (h - .5) - .08 * v, .01, .99), b: 0 };
    if (snow && v * D < line * (1 + .55 * hgt(x * .7, y) * .4) * (.6 + .5 * face)) ice.push(m); else rock.push(m); }
  print(c, ramp, sorted(ramp, rock), (q, m) => cut(q, m.x, m.y, m.a, m.l, m.w), { fat: 2.7, alpha: .85 }); if (snow) print(c, snow, sorted(snow, ice), (q, m) => cut(q, m.x, m.y, m.a, m.l * .95, m.w * 1.15), { alpha: .8, fat: 2.7 });
};
// light from a lamp: a soft bloom, brightest at the lamp. ink is a hex colour
const glow = (c, x, y, r, ink, power = .55) => { const g = c.createRadialGradient(x, y, 0, x, y, r), a = (v) => ink + Math.round(255 * v * power).toString(16).padStart(2, '0'); [[0, 1], [.18, .62], [.42, .26], [.7, .08], [1, 0]].forEach(([u, v]) => g.addColorStop(u, a(v))); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
// mist: a few soft banks, each painted once in broad thin strokes, drifting with the air
const BANKS = new Map();
const mist = (c, W, t, y, h, inks, seed, { n = 5, size = 1, speed = 9 } = {}) => { const w = 900 * size, H = h * 2.2; for (let b = 0; b < n; b++) { const key = [seed, b, w, H].join(); let v = BANKS.get(key); if (!v) { const K = .5; v = document.createElement('canvas'); v.width = w * K; v.height = H * K; const x = v.getContext('2d'), L = []; x.scale(K, K); for (let i = 0; i < 90; i++) { const e = (hash(i, seed + b) + hash(i, seed + b + 50)) - 1, g = hash(i, seed + b + 90) * 2 - 1, u = 1 - e * e; L.push({ x: w * (.5 + e * .3), y: H * (.5 + g * .3 * u), a: .03 * (hash(i, 3) - .5), l: w * (.18 + .2 * hash(i, 4)), w: H * (.1 + .16 * hash(i, 5)), ink: mixed(inks, clamp(.5 - g * .45)) }); } strokes(x, L, .13); BANKS.set(key, v); }
    const span = W + 2 * w, X = frac(b / n + .15 * hash(b, seed + 1) + (t * speed * (.7 + .6 * hash(b, seed + 2)) + 14 * Math.sin(t * .09 + b)) / span) * span - w * 1.5; c.drawImage(v, X, y - H / 2 + 4 * Math.sin(t * .2 + b) + h * .3 * (hash(b, seed + 7) - .5), w, H); } };
// ground seen in perspective: broad cuts that break it into patches, then blades. at(i) gives { x, y, k, tone } for spot i,
// k being pixels per metre there, or null. Drawn far to near.
const ground = (c, ramp, n, at, seed, { broad = 1, blade = 1, level = 0, patch = .5, tuft = true } = {}) => {
  const nz = noise2(seed), A = [], B = []; for (let i = 0; i < n; i++) { const o = at(i, 0); if (!o) continue; const v = nz(o.x / o.k * patch * 1.7, 90 * patch / o.k * 4), h = hash(i, seed); if (!tuft || i % 2 === 0) A.push({ ...o, l: o.k * (.5 + .7 * h) * broad, w: o.k * .085 * broad + 1, a: level + .16 * (hash(i, seed + 1) - .5), tone: o.tone - .1 + .22 * v + .16 * (h - .5) }); else B.push({ ...o, l: o.k * (.13 + .2 * h) * blade, w: o.k * .017 * blade + .5, a: -Math.PI / 2 + (hash(i, seed + 2) - .4) * 1.1, tone: o.tone + .16 * v + .24 * (hash(i, seed + 3) - .5) }); }
  for (const [L, lift] of [[A, 0], [B, .4]]) { L.sort((a, b) => a.k - b.k); for (let i = 0; i < L.length; i += 650) print(c, ramp, sorted(ramp, L.slice(i, i + 650)), (q, m) => cut(q, m.x, m.y - m.l * lift, m.a, m.l, m.w, lift ? m.w : 0)); }
};

// ===== SCENE =====
const scene = (() => {
  const SKY = ['#3a5a78', '#5f8494', '#94aca6', '#cdc9ac', '#f3dfb4'], CLOUD = ['#6f8c9a', '#96aaa8', '#c6c8b2', '#ecdcb8', '#fff1d2'], TURF = ['#1c3440', '#2c5050', '#4d7452', '#839a58', '#c0bd6c', '#ebd993'], ROCK = ['#2a2a44', '#47455e', '#6d6676', '#9a8c88', '#cbb39a', '#f2d9ae'], BARK = ['#241c34', '#463646', '#a08474'];
  const SUN = [-.8, -.6], EYE = 3;                                   // light from the upper left; eye three metres over the sea
  const make = (W, H) => { const tall = clamp((1560 - W) / 360), f = lerp(1400, 1200, tall), cx = W * .5, cy = H * lerp(.52, .55, tall), P = camera([0, EYE, 0], [0, EYE, -10], f, cx, cy), g = grow(5, { crown: [.16, -.58, .46, .3], stem: .24, bend: .14 }), o = P(lerp(6.5, 3.2, tall), 1.15, -14);
    const near = Array.from({ length: 520 }, (_, i) => { const x = W * (.42 + .62 * hash(i, 1)); return { x, y: H + 14 - 50 * hash(i, 2) * (x / W), h: 50 + 90 * hash(i, 3), w: 2.4 + 2 * hash(i, 4), a: .4 * (hash(i, 5) - .5), tone: .1 + .7 * hash(i, 6) }; });
    return { W, H, tall, f, cx, cy, P, shore: cy + 14, near: sorted(TURF, near), T: { ...g, x: o[0], y: o[1], k: f / 14 * 5.6 / 400, bark: BARK, ramp: TURF, leaves: leafage(g.tips, 3, { n: 3200, r: 30, size: 9, dir: SUN }).map((m) => sorted(TURF, m)) } }; };
  const far = (c, G) => { const { W, H, cy, shore } = G, n = noise(4), top = (x) => cy + 8 - Math.max(0, 250 * smooth((W * .42 - x) / (W * .36)) + 26 * n(x / 70) * smooth((W * .4 - x) / 90)); sky(c, W, H, shore, SKY, [W * .2, cy - 90], { spread: 1300, seed: 8 }); cloud(c, W * .74, cy - 150, 620, CLOUD, SUN, 5, .3); cloud(c, W * .4, cy - 330, 380, CLOUD, SUN, 7, .26); massif(c, W * .46, top, shore + 2, ROCK, SUN, 12, { fold: 210, n: 4200, size: 22 });
    // the lighthouse: one round tower, so its tone runs from the lit side to the dark side in upright cuts
    const x = W * .2, y = top(x) + 6, h = 190; F(c, '#b9a79a', (q) => poly(q, [[x - 25, y], [x - 16, y - h], [x + 16, y - h], [x + 25, y]])); const R = ['#6d6676', '#9a8c88', '#cbb39a', '#f6e6c6', '#fffaea'], m = []; for (let i = 0; i < 240; i++) { const u = hash(i, 1) * 2 - 1, v = hash(i, 2), r = lerp(25, 16, v); m.push({ x: x + u * r * .92, y: y - v * (h - 12) - 6, tone: .56 - .42 * u + .2 * (hash(i, 3) - .5) }); } print(c, R, sorted(R, m), (q, e) => cut(q, e.x, e.y, 1.57, 24, 3.2)); F(c, '#b0473f', (q) => { for (const v of [.3, .68]) { const a = lerp(25, 16, v), b = lerp(25, 16, v + .16); poly(q, [[x - a, y - v * h], [x - b, y - (v + .16) * h], [x + b, y - (v + .16) * h], [x + a, y - v * h]]); } }); F(c, '#7a2f3c', (q) => { for (const v of [.3, .68]) for (let i = 0; i < 9; i++) cut(q, x + 3 + i * 2, y - (v + .08) * h, 1.57, h * .15, 1.6); }); F(c, '#2a2a44', (q) => { q.rect(x - 23, y - h - 5, 46, 6); poly(q, [[x - 16, y - h - 34], [x, y - h - 52], [x + 16, y - h - 34]]); }); F(c, '#ffe39a', (q) => q.rect(x - 11, y - h - 33, 22, 28)); F(c, '#2a2a44', (q) => { for (const i of [-11, -4, 3, 10]) q.rect(x + i, y - h - 33, 1.6, 28); }); };
  const land = (c, G) => { const { P, f, W, H, tall } = G, edge = (z) => lerp(1.9, .4, tall) + z * .16 + .5 * Math.sin(z * .9), at = (z, d) => P(edge(z) + d, 1.15 * smooth(d / 1.3 + .1), -z); F(c, TURF[2], (q) => { const a = [], b = []; for (let i = 0; i <= 40; i++) { const z = 3 + i * .5; a.push(at(z, 0)); b.push(at(z, 40)); } poly(q, [...a, ...b.reverse()]); });
    ground(c, TURF, 9000, (i) => { const z = 3 * Math.pow(7.6, hash(i, 1)), d = Math.pow(hash(i, 2), 1.4) * 12, o = at(z, d); return o[0] > W + 80 || o[1] > H + 60 ? null : { x: o[0], y: o[1], k: f / z, tone: .56 - .3 * clamp(1 - d) }; }, 6);
    // broken rock at the waterline: a rough bed for each stone, then cuts across its lit top and dark foot
    for (let i = 0; i < 210; i++) { const z = 23 - 20 * i / 210, o = at(z, .3 * hash(i, 9) - .16), r = f / z * (.05 + .13 * hash(i, 8) ** 2), m = []; F(c, ROCK[1], (q) => poly(q, hewn(Array.from({ length: 6 }, (_, k) => { const a = k / 6 * TAU + hash(i, 7); return [o[0] + Math.cos(a) * r * (1 + .4 * hash(k, i)), o[1] + Math.sin(a) * r * .7]; }), r * .1, r * .5, i))); for (let k = 0; k < 16; k++) { const u = hash(k, i) * 2 - 1, v = hash(k, i + 1) * 2 - 1; m.push({ x: o[0] + u * r * .85, y: o[1] + v * r * .5, a: -.35 * u + .3 * (hash(k, 4) - .5), tone: .5 - .3 * u - .4 * v + .2 * (hash(k, 3) - .5) }); } print(c, ROCK, sorted(ROCK, m), (q, e) => cut(q, e.x, e.y, e.a, r * .9, r * .15)); } };
  const paint = settled((c, p, t, G) => { const { W, H, f, cx, cy, shore } = G;
    lay(c, plate(c, G, 'far', (q) => far(q, G)));                      // what never moves is cut once and kept
    water(c, G, t, { y0: shore, eye: EYE, f, cx, cy, deep: '#2c5468', tint: .3, drift: [.3, .5], scene: (q) => { q.translate(0, 2 * shore); q.scale(1, -1); far(q, G); } });
    lay(c, plate(c, G, 'land', (q) => land(q, G))); tree(c, t, G.T); blades(c, t, TURF, G.near, { flex: .36 });
    F(c, '#f8efd8', (q) => { for (let i = 0; i < 5; i++) { const T = t * .22 + i * 1.3, x = W * (.45 + .3 * Math.sin(T)), y = cy - 190 + 60 * Math.sin(T * 1.7 + i) - i * 18, b = Math.sin(t * 7 + i) * smooth(Math.sin(t * .7 + i * 2) + .5); for (const s of [-1, 1]) { q.moveTo(x, y); q.quadraticCurveTo(x + s * 12, y - 11 * b - 5, x + s * 27, y - 9 * b); q.quadraticCurveTo(x + s * 12, y - 9 * b, x, y + 3); } } });
  });
  return { title: 'POINT LIGHT', make, paint };
})();
// ===== END SCENE =====

const canvas = document.querySelector('canvas'), ctx = canvas.getContext('2d'), fixed = new URLSearchParams(location.search).get('t'); let G, key;
document.title = scene.title;
const frame = (now) => {
  const w = innerWidth, h = innerHeight, d = Math.min(2, devicePixelRatio || 1), u = Math.max(1080 / Math.min(w, h), 1200 / w), W = Math.round(w * u), H = Math.round(h * u), t = fixed === null ? now / 1000 : +fixed;
  if (key !== W + 'x' + H + 'x' + d) { key = W + 'x' + H + 'x' + d; canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); G = scene.make(W, H); }
  ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0); scene.paint(ctx, t / 30, t, G); requestAnimationFrame(frame);
};
requestAnimationFrame(frame);
</script>
</html>
```

## 10. If you can only make images

Use this prompt and fill in the brackets.

> A gouache painting of [subject], [camera height and angle], in true perspective. Opaque matte paint laid with a flat brush, visible dry-brush edges, broad quiet washes in the sky and water, and finer strokes only on [hero]. One light source: [light and direction]; lit areas in [warm colours], shadows in [cool coloured darks]. Neighbouring strokes are close in tone. [Hero] is off centre at three-quarter view, with [near detail] cropped at the edge and [far detail] paler behind. Real proportions, natural irregularity.
>
> Avoid: outlines, engraving or hatching lines, swirling skies, rings or spokes around lights, the same texture everywhere, speckle, neon, flat vector clip art, side-on cut-outs, simple round trees, pill-shaped clouds, photorealism, text.

## 11. Check before you deliver

Render 1920×1080 and 1200×2600, at `t` = 0, 8, 27 and 64. Look at each one.

1. Can you point to the light, and does every surface agree with it?
2. Squint. Are there three to five clear masses, with the hero the strongest contrast? If it is busy all over, lower the contrast of everything else.
3. Does anything look like clip art: a smooth blob, a side-on box, a repeated shape? Or like AI trippiness: streaming lines, rings, speckle? Rebuild it.
4. Do things stand **in** the ground? Look at the foot of every tree, post, wall and person.
5. Do near things cover far things, at every one of the four times? Does anything pass through anything else?
6. Watch five seconds of the water and foliage. Does anything flicker? Then: is each motion's rule true? Compare two frames a tenth of a second apart: feet, wheels and hanging things.
7. Do rings, holes or gaps show where shapes meet?
8. Is the portrait full, with the hero large enough?
9. Does the first frame come in under about a second, and does the browser console stay free of errors?

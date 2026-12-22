// The drawing helpers of STYLE.md section 9, as a module: inks, palettes, shapes, scenery and motion. STYLE.md explains
// each one. Note that F here takes (ctx, ink, build). Used by the Almanac series.
export const C = { cream: '#f2e5c3', gold: '#f0bd4d', orange: '#dd7f45', rust: '#b9653a' };
export const PALETTES = {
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
export const ROOM = { wall: '#0d0916', wood: '#2a1a30', woodLight: '#40264a', curtain: '#6a3358', fold: '#4d2446' };

// Always allowed, on top of the palette. ACCENT pairs are [main, shade]: use one pair at most.
export const ACCENT = { red: ['#b5452d', '#8c3322'], coral: ['#d2614a', '#9a3d42'], teal: ['#2a7a6c', '#1b5a52'] };
export const HALO = ['#8a5a4a', '#b9653a'];
export const SKIN = ['#e3b08c', '#c98a62', '#9a6242', '#6b4230'];

// ===== MATHS =====
export const TAU = Math.PI * 2, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t, frac = (x) => x - Math.floor(x);
export const mulberry = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
// the scene's own seed, so that a title always gives the same picture
export const seedOf = (title) => [...title].reduce((n, ch) => n + ch.charCodeAt(0), 0);
// a fixed number in 0..1 for item i; k picks a different one for each property
export const hash = (i, k = 0) => { let h = Math.imul(i ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(k + 1, 0xc2b2ae35); h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; return (h >>> 0) / 4294967296; };
export const noise = (seed) => { const r = mulberry(seed), v = Array.from({ length: 256 }, () => r() * 2 - 1); return (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(v[i & 255], v[(i + 1) & 255], u); }; };
// slow rhythm: about c beats every 30 s, each c slightly off so that nothing lines up again. p = t / 30.
export const osc = (p, c = 1, ph = 0) => Math.sin(TAU * (p * c * (1 + .031 * Math.sin(c * 12.9898 + 4.1)) + ph));
export const sway = (p, d) => d * (22 * osc(p) + 5 * osc(p, 3, .2));

// ===== SHAPES: each adds to the current path; F fills it with one ink, S strokes it =====
export const F = (c, ink, build) => { c.beginPath(); build(c); c.fillStyle = ink; c.fill(); };
export const S = (c, ink, width, build) => { c.beginPath(); build(c); c.strokeStyle = ink; c.lineWidth = width; c.lineCap = c.lineJoin = 'round'; c.stroke(); };
// always wound the same way, so overlapping polygons in one path never cut holes in each other
export const poly = (c, pts) => { let a = 0; pts.forEach((q, i) => { const n = pts[(i + 1) % pts.length]; a += q[0] * n[1] - n[0] * q[1]; }); (a < 0 ? [...pts].reverse() : pts).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
export const circle = (c, x, y, r) => { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); };
export const oval = (c, x, y, rx, ry) => { c.moveTo(x + rx, y); c.ellipse(x, y, rx, ry, 0, 0, TAU); };
export const pill = (c, x, y, w, h) => { c.moveTo(x + h / 2, y); c.roundRect(x, y, w, h, h / 2); };
export const star4 = (c, x, y, r) => { const k = r * .28; poly(c, [[x, y - r], [x + k, y - k], [x + r, y], [x + k, y + k], [x, y + r], [x - k, y + k], [x - r, y], [x - k, y - k]]); };
export const pine = (c, x, y, h, w, lean = 0, tiers = 5) => { c.rect(x - w * .06, y - h * .2, w * .12, h * .2 + 4); for (let i = 0; i < tiers; i++) { const a = i / tiers, b = Math.min(1, (i + 1.55) / tiers), y0 = y - h * (.14 + .86 * a), hw = w / 2 * (1 - a * .78); poly(c, [[x + lean * a * a - hw, y0], [x + lean * a * a + hw, y0], [x + lean * b * b, y - h * Math.min(1, .14 + .86 * b)]]); } };
// draw only inside a shape: inside(c, (q) => blob(q, body), () => F(c, shade, ...))
export const inside = (c, shape, draw) => { c.save(); c.beginPath(); shape(c); c.clip(); draw(); c.restore(); };
// a smooth closed shape through the points: bodies, heads, rocks, leaves
export const blob = (c, list) => { let area = 0; list.forEach((a, i) => { const b = list[(i + 1) % list.length]; area += a[0] * b[1] - b[0] * a[1]; }); const pts = area < 0 ? [...list].reverse() : list, n = pts.length, q = (i) => pts[(i + n) % n]; c.moveTo(...q(0)); for (let i = 0; i < n; i++) { const [a, b, d, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; c.bezierCurveTo(b[0] + (d[0] - a[0]) / 6, b[1] + (d[1] - a[1]) / 6, d[0] - (e[0] - b[0]) / 6, d[1] - (e[1] - b[1]) / 6, d[0], d[1]); } c.closePath(); };
// a smooth tapered tube through the points, w0 wide at the start and w1 at the end: legs, arms, tails, necks, tentacles
export const limb = (c, pts, w0, w1) => {
  const n = pts.length - 1, at = (u) => { const f = clamp(u) * n, i = Math.min(n - 1, Math.floor(f)), t = f - i, q = (k) => pts[clamp(k, 0, n)], [a, b, d, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; return [0, 1].map((k) => .5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * t * t * t)); };
  const edge = [], m = n * 8; for (let i = 0; i <= m; i++) { const [x, y] = at(i / m), a = at((i - 1) / m), b = at((i + 1) / m), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = lerp(w0, w1, i / m) / 2; edge.push([x, y, (a[1] - b[1]) / l * w, (b[0] - a[0]) / l * w, w]); }
  for (let i = 0; i < m; i++) { const a = edge[i], b = edge[i + 1]; poly(c, [[a[0] + a[2], a[1] + a[3]], [b[0] + b[2], b[1] + b[3]], [b[0] - b[2], b[1] - b[3]], [a[0] - a[2], a[1] - a[3]]]); }
  for (const e of edge) circle(c, e[0], e[1], e[4]);
};
// where the knee or elbow goes between a and b, for bones of length l1 and l2. bend is 1 or -1.
export const joint = ([ax, ay], [bx, by], l1, l2, bend = 1) => { const d = clamp(Math.hypot(bx - ax, by - ay), Math.abs(l1 - l2) + .01, l1 + l2 - .01), a = Math.atan2(by - ay, bx - ax) + bend * Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); return [ax + l1 * Math.cos(a), ay + l1 * Math.sin(a)]; };
// a foot's place under the hip, facing right; u counts strides. It is planted for the share `plant` of each stride.
// While planted it moves back at stride / (plant * seconds per stride): scroll the ground at that speed and feet never slide.
export const step = (u, stride, lift, plant = .6) => { u = frac(u); if (u < plant) return [stride * (.5 - u / plant), 0]; const v = (u - plant) / (1 - plant); return [stride * (smooth(v) - .5), -lift * Math.sin(Math.PI * v)]; };
export const roundTree = (c, x, y, h, seed) => { c.rect(x - h * .035, y - h * .5, h * .07, h * .5 + 4); for (let i = 0; i < 9; i++) { const a = i * TAU / 8; circle(c, x + (i ? Math.cos(a) * h * .22 : 0), y - h * .66 + (i ? Math.sin(a) * h * .17 : 0), h * (i ? .13 + .06 * hash(i, seed) : .22)); } };
export const fish = (c, x, y, s, dir = 1) => { oval(c, x, y, 13 * s, 5 * s); poly(c, [[x - dir * 9 * s, y], [x - dir * 21 * s, y - 6 * s], [x - dir * 21 * s, y + 6 * s]]); };
// everything below the curve y = top(x), down past the bottom edge
export const land = (c, W, H, top, step = 10) => { c.moveTo(-90, H + 60); for (let x = -90; x <= W + 90; x += step) c.lineTo(x, top(x)); c.lineTo(W + 90, top(W + 90)); c.lineTo(W + 90, H + 60); c.closePath(); };

// ===== SCENERY =====
// one parallax layer; d is nearness, 0 to 1
export const layer = (c, p, d, draw) => { c.save(); c.translate(sway(p, d), 0); draw(); c.restore(); };
// flat sky, with either rings round the orb or bands down to the horizon HY
export function sky(c, P, W, H, HY, x, y, radii = [720, 480, 260]) {
  c.fillStyle = P.sky; c.fillRect(0, 0, W, H);
  (P.bands ?? []).forEach(([at, ink]) => { c.fillStyle = ink; c.fillRect(0, HY * at, W, H); });
  (P.rings ?? []).forEach((ink, i) => F(c, ink, (q) => circle(q, x, y, radii[i])));
}
export function stars(c, W, HY, p, seed, x, y, clear = 160, n = 150) {
  const r = mulberry(seed), list = Array.from({ length: n }, () => [r() * W, r() * HY * .92, 2.4 + r() * r() * 4.6, [4, 5, 7, 9][Math.floor(r() * 4)], r()]);
  F(c, C.cream, (q) => { for (const [sx, sy, s, k, ph] of list) if (Math.hypot(sx - x, sy - y) > clear) star4(q, sx, sy, s * (.75 + .25 * osc(p, k, ph))); });
}
// repeated objects going past. d is the distance travelled; draw(x, i) gets each one in view.
// jitter 0 spaces them evenly; use a small value for wide objects, so they never collide.
export const passing = (d, W, gap, pad, draw, jitter = .6) => { for (let i = Math.floor((d - pad) / gap); i * gap < d + W + pad; i++) draw((i + jitter * hash(i, 77)) * gap - d, i); };
export const bird = (c, ink, x, y, s, t) => S(c, ink, 3 * s, (q) => { const f = 5 * s * Math.sin(t * 2.4); q.moveTo(x - 13 * s, y - f); q.quadraticCurveTo(x - 5 * s, y - 5 * s, x, y); q.quadraticCurveTo(x + 5 * s, y - 5 * s, x + 13 * s, y - f); });
export const halo = (c, P, x, y, r) => (P.halo ?? HALO).forEach((ink, i) => F(c, ink, (q) => circle(q, x, y, r * (i ? .58 : 1))));
export const orb = (c, P, x, y, r) => F(c, P.orb, (q) => circle(q, x, y, r));
export const crescent = (c, ink, x, y, r) => F(c, ink, (q) => { q.moveTo(x, y - r); q.arc(x, y, r, -Math.PI / 2, Math.PI / 2, false); q.bezierCurveTo(x + r * .72, y + r * .5, x + r * .72, y - r * .5, x, y - r); });
// clouds, fog or dust. list: [x share, y, width, height, ink, units per second]. They leave one side and return on the other.
export const bars = (c, W, t, list) => { for (const [fx, y, w, h, ink, v] of list) { const bw = Math.min(w, W * .8), x = frac(fx + v * t / 1800) * (W + bw + 160) - bw - 80; F(c, ink, (q) => pill(q, x, y, bw, h)); } };
// water from y0 to the bottom, in stacked bands that slide faster as they come nearer
export function water(c, P, W, H, y0, p, count = 8) {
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
export function sea(c, P, W, H, bed, p, x) {
  const inks = [P.sky, ...P.bands.map((b) => b[1])], tops = [0, ...P.bands.map((b) => b[0] * bed)];
  inks.forEach((ink, j) => {
    const top = (i) => tops[j] + (j ? 9 * Math.sin(i / (150 + 40 * j) + j * 2 + .5 * osc(p, 2, j * .2)) : -60);
    F(c, ink, (q) => land(q, W, H, top)); if (!j || j > 3) return;
    c.save(); c.beginPath(); land(c, W, H, top); c.clip();
    F(c, inks[j - 1], (q) => { for (let k = 0; k < 7; k++) { const a = (k - 3) * .27 + .06 * hash(k, 3) + .015 * osc(p, 2, k * .13), w = .05 + .035 * hash(k, 4); poly(q, [[x + k * 26 - 78, 0], [x + Math.tan(a + w) * H * 1.2, H], [x + Math.tan(a - w) * H * 1.2, H]]); } }); c.restore();
  });
  F(c, C.cream, (q) => oval(q, x, 0, 200, 26)); F(c, C.gold, (q) => oval(q, x, 0, 110, 14));
}
export const bubbles = (c, W, bed, t, n = 22) => S(c, C.cream, 2.5, (q) => { for (let i = 0; i < n; i++) { const u = frac(hash(i, 2) + t * (.025 + .02 * hash(i, 3))); circle(q, hash(i, 1) * W + 8 * Math.sin(t + i), 20 + bed - (bed + 40) * u, (3 + 6 * hash(i, 4)) * clamp(u * 15)); } });
// a light's broken reflection, straight under it
export const glints = (c, x, y0, y1, p, ink = C.gold, size = 1, n = 13) => F(c, ink, (q) => { for (let k = 0; k < n; k++) { const u = k / n, on = .5 + .5 * osc(p, 5 + k % 5, hash(k, 9)), w = (24 + 110 * u) * size * (.5 + .7 * hash(k, 40)) * (.55 + .7 * on); pill(q, x + (hash(k, 80) - .5) * 60 * u * size - w / 2 + 4 * osc(p, 3, hash(k, 9)), lerp(y0, y1, u), w, 8 * size); } });
// d is the distance travelled, for scrolling scenes. Scroll land the same way: land(q, W, H, (x) => top(x + d)).
export const grass = (c, ink, x0, x1, top, p, seed, h = 70, gap = 14, d = 0) => F(c, ink, (q) => { for (let i = Math.floor(d / gap); i * gap < x1 - x0 + d; i++) { const x = x0 + (i + hash(i, seed)) * gap - d, y = top(x) + 6, g = h * (.4 + .8 * hash(i, seed + 1)), s = g * (.4 * (hash(i, seed + 2) - .5) + .12 * osc(p, 5, hash(i, seed + 3) * .3)); q.moveTo(x - 3.5, y); q.quadraticCurveTo(x - 3 + s * .2, y - g * .6, x + s, y - g); q.quadraticCurveTo(x + 3 + s * .2, y - g * .6, x + 3.5, y); q.closePath(); } });
// puffs that rise from (x, y), drift, swell and shrink away
export const smoke = (c, ink, x, y, t, size = 1, wind = 8) => F(c, ink, (q) => { const dt = .8, life = 9, n = Math.floor(t / dt); for (let k = 12; k >= 0; k--) { const id = n - k, a = t - id * dt; if (a < life) circle(q, x + (wind * a + 20 * Math.sin(a * .7 + id * .9) * Math.min(1, a / 3)) * size, y - (46 * a - 1.5 * a * a) * size, Math.max(.5, clamp(a / .8) * (7 + 8 * Math.sqrt(a) + 9 * hash(id, 1)) * (1 - Math.pow(a / life, 3)) * size)); } });
// a bank of mist around height y; inks from pale to paler, usually P.cloud
export function mist(c, W, y, t, inks, size = 1, seed = 0) {
  inks.slice(0, 3).forEach((ink, j) => F(c, ink, (q) => { for (let i = 0; i < 4; i++) { const w = (320 + 620 * hash(i, seed + j)) * size, h = (24 + 20 * hash(i, seed + j + 9)) * size, span = W + 1100 * size; pill(q, frac(i / 4 + .2 * hash(j, seed) + t * (3 + 2 * j) / span) * span - w - 60, y + (j * 20 + (i % 2) * 14) * size, w, h); } }));
}
// a room round a window. box is the glass: { x, y, w, h }. curtain is 'left', 'right' or null.
export function windowRoom(c, W, H, box, p, { cols = 2, rows = 2, curtain = 'right' } = {}) {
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
export const lilyPad = (c, ink, vein, x, y, r, a = 0) => { F(c, ink, (q) => { q.moveTo(x, y); q.arc(x, y, r, a + .22, a + TAU - .22); q.closePath(); }); S(c, vein, 2.5, (q) => { for (let i = 1; i < 9; i++) { const b = a + i * TAU / 9; q.moveTo(x + .15 * r * Math.cos(b), y + .15 * r * Math.sin(b)); q.lineTo(x + .8 * r * Math.cos(b), y + .8 * r * Math.sin(b)); } }); };
export const rings = (c, ink, x, y, r, u) => { for (const v of [u, u - .25]) if (v > 0 && v < 1) S(c, ink, 3 * (1 - v) + .01, (q) => circle(q, x, y, r * v)); };
// falling snow, in three sizes
export const snow = (c, W, H, t, ink = C.cream, n = Math.round(W * H / 8500)) => F(c, ink, (q) => { for (let i = 0; i < n; i++) { const d = i % 3, v = [26, 52, 100][d] * (.8 + .4 * hash(i, 2)); circle(q, frac(hash(i) + t * v * .5 / (W + 80) + .01 * Math.sin(t * .4 + i)) * (W + 80) - 40, frac(hash(i, 1) + t * v / (H + 80)) * (H + 80) - 40, [1.9, 3.4, 6][d] * (.8 + .4 * hash(i, 3))); } });
// rain: slanted lines that fall along their own slant. Use a pale palette ink such as the lightest ring or cloud.
// Call it twice with different seeds for rain behind and in front of the hero.
export const rain = (c, W, H, t, ink, n = Math.round(W * H / 10000), seed = 0) => S(c, ink, 2.5, (q) => { for (let i = 0; i < n; i++) { const v = 760 + 420 * hash(i, seed + 2), l = 26 + 30 * hash(i, seed + 3), x = frac(hash(i, seed) - .2 * v * t / (W + 120)) * (W + 120) - 60, y = frac(hash(i, seed + 1) + v * t / (H + 120)) * (H + 120) - 60; q.moveTo(x, y); q.lineTo(x - l * .2, y + l); } });
// rings where drops land on water, between y0 and y1
export const ripples = (c, W, y0, y1, t, ink, n = 26) => { for (let i = 0; i < n; i++) { const v = t / 1.6 + hash(i, 5), k = Math.floor(v), u = (v - k) / .75, y = y0 + (y1 - y0) * hash(i, k + 60), r = 20 * u * (.5 + .7 * (y - y0) / (y1 - y0)); if (u < 1) S(c, ink, 2.5 * (1 - u) + .01, (q) => oval(q, hash(i, k + 90) * W, y, r, r * .3)); } };
// an occasional event: calls draw(u, r) with u running 0 to 1 when this slot has one. r() gives its random choices.
export const showEvents = new URLSearchParams(location.search).has('events');
export function sometimes(t, slot, length, chance, seed, draw) { const n = Math.floor(t / slot), r = mulberry(n * 7919 + seed), go = r() < chance || showEvents, wait = r() * (slot - length), u = showEvents ? frac(t / length + .5) : (t - n * slot - wait) / length; if (go && u >= 0 && u <= 1) draw(u, r); }
export const meteor = (c, W, HY, t, seed) => sometimes(t, 14, .9, .55, seed, (u, r) => { const x = W * (.1 + .8 * r()), y = HY * (.05 + .3 * r()), d = r() < .5 ? -1 : 1, h = 420 * u, b = Math.max(0, h - 170 * Math.sin(Math.PI * u)); F(c, C.cream, (q) => poly(q, [[x + d * b * .85, y + b * .5], [x + d * h * .85 - 2, y + h * .5 + 3], [x + d * h * .85 + 2, y + h * .5 - 3]])); });

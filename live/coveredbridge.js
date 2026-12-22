// Almanac Series No. 03: Covered Bridge. Autumn: an old lattice bridge seen from the water, in low side light. The river takes
// its colours from what stands over it; leaves come down through the same gusts that rock the maples, and ride off downstream.
import { TAU, clamp, lerp, frac, smooth, hash, noise, F, poly, oval, inside, cut, slit, form, hewn, sorted, print, wind, simulate, flutter, camera, face, plate, lay, settled, sky, cloud, grow, leafage, tree, water, walker, ground, grove } from './cutlight.js?v=20261019-after-hours-detail';

export const title = 'COVERED BRIDGE', no = 'No. 03', text = '#7f2836', dark = '#241830', audio = 'gale';
const SKY = ['#4b6d86', '#668998', '#8aa7a3', '#b3c0a8', '#d9d2a9', '#f0dfb0'], HAZE = ['#5b6a86', '#6f7e93', '#8896a0', '#a5afa8'];
const RED = ['#3a1732', '#6a1f35', '#a0303a', '#cf513d', '#ea8450', '#f8bb75'], AMBER = ['#47213a', '#7c3a34', '#b2602f', '#da9136', '#f0bd55', '#fae095'], GREEN = ['#1d2c3c', '#2a4748', '#45674e', '#71875a', '#a6a866'];
const BARN = ['#2e1531', '#561c36', '#7c2737', '#a03838', '#bf5442', '#dc8462'], STONE = ['#2b2840', '#454257', '#66626e', '#8b8684', '#b6ac9b'], ROOF = ['#27253c', '#393b54', '#52576b', '#747982', '#a09c91', '#cdc09f'], WOOD = ['#241830', '#47303f', '#6f4c49', '#a07a5c'];
const SUN = [-.78, -.62], WET = -5;

export function make(W, H) {
  const tall = clamp((1560 - W) / 360), f = lerp(1780, 1300, tall), cx = W * lerp(.53, .52, tall), cy = H * lerp(.6, .565, tall), P = camera([-21, -1, 30], [0, -1, 0], f, cx, cy);
  const M = (x, y, z) => P(x, 2 * WET - y, z), at = (x, y, z) => { const q = P(x, y, z); return { x: q[0], y: q[1], m: f / q[2] }; };
  const seedA = grow(11, { crown: [.04, -.62, .46, .37], stem: .26, buds: 460 }), seedB = grow(29, { crown: [-.02, -.6, .43, .38], stem: .22, buds: 420 });
  const mk = (g, ramp, seed, n) => ({ limbs: g.limbs, h: 400, ramp, leaves: leafage(g.tips, seed, { n, r: 30, size: 12, dir: SUN }).map((m) => sorted(ramp, m)) });
  const a = at(-15.4, .2, -4.5), b = at(15, 0, 4);
  return { W, H, tall, f, cx, cy, P, M, at, A: { ...mk(seedA, AMBER, 3, 5200), x: a.x, y: a.y, k: a.m * lerp(13.5, 23, tall) / 400 }, B: { ...mk(seedB, RED, 5, 4600), x: b.x, y: b.y, k: b.m * lerp(13, 18, tall) / 400 }, sims: new Map(), shore: cy + (-1 - WET) * f / 88 };
}
// ---- the bridge, in metres: 24 long, 5 wide, its deck at y = 0
function bridge(c, P, k, part = 2) {
  const L = 12, D = 2.5, hgt = 4.3, tone = (r, v) => r[clamp(Math.floor(v * r.length), 0, r.length - 1)];
  if (part !== 1) {
  // stone feet, course by course
  for (const [x0, x1] of [[10.4, 14], [-13.6, -10.4]]) { const left = face(P, [x0, -.4, 3], [0, 0, -6], [0, -6, 0]), front = face(P, [x0, -.4, 3], [x1 - x0, 0, 0], [0, -6, 0]); for (const [fc, n, lit, sd] of [[left, 9, .8, 1], [front, 6, .56, 2]]) { F(c, STONE[0], (q) => poly(q, fc.box(0, 0, 1, 1))); for (let j = 0; j < 12; j++) for (let i = -1; i < n; i++) { const o = (j % 2) * .5 + hash(i * 9 + j, sd) * .22, a = clamp((i + o) / n + .012), b = clamp((i + 1 + o) / n - .004); if (b - a < .03) continue; const v = lit + (hash(i * 13 + j, sd + 4) - .5) * .4 - j * .016; F(c, tone(STONE, Math.max(.21, v)), (q) => poly(q, hewn(fc.box(a, j / 12 + .008, b, (j + 1) / 12 - .003), 1.6 * k, 22 * k, i + j * 7))); F(c, tone(STONE, v - .2), (q) => { for (let h = 0; h < 3; h++) { const p = fc(lerp(a, b, .2 + .6 * hash(h, i + j)), (j + .3 + .22 * h) / 12), e = fc(lerp(a, b, .95), (j + .36 + .22 * h) / 12); slit(q, p[0], p[1], e[0], e[1], 1.2 * k); } }); } } }
  // under the deck: beams in shadow
  F(c, WOOD[0], (q) => { poly(q, [P(-L, -.75, D), P(L, -.75, D), P(L, 0, D), P(-L, 0, D)]); poly(q, [P(-L, -.75, D), P(L, -.75, D), P(L, -.75, -D), P(-L, -.75, -D)]); }); F(c, WOOD[2], (q) => { for (let i = 0; i < 24; i++) poly(q, [P(-L + i + .2, -.5, D + .02), P(-L + i + .55, -.5, D + .02), P(-L + i + .55, -.22, D + .02), P(-L + i + .2, -.22, D + .02)]); });
  // inside, seen through the lattice and the near portal: floor, far wall with its own openings, and the bright far end
  const S0 = [P(-L, 0, D), P(L, 0, D), P(L, hgt, D), P(-L, hgt, D)], gable = [P(-L, 0, D), P(-L, hgt, D), P(-L, hgt + 2.7, 0), P(-L, hgt, -D), P(-L, 0, -D)];
  F(c, WOOD[0], (q) => { poly(q, S0); poly(q, gable); });
  const back = face(P, [-L, 0, -D], [2 * L, 0, 0], [0, hgt, 0]); if (part === 0) { c.save(); c.globalCompositeOperation = 'destination-out'; F(c, '#000', (q) => poly(q, back.box(.015, .3, .985, .76))); c.restore(); } else { F(c, SKY[3], (q) => poly(q, back.box(.015, .3, .985, .76))); F(c, AMBER[2], (q) => poly(q, back.box(.015, .3, .985, .47))); } F(c, WOOD[1], (q) => { for (let i = -6; i < 34; i++) for (const s of [0, 1]) { const x0 = i / 30, x1 = x0 + .085, a = back(clamp(x0), s ? .76 : .3), b = back(clamp(x1), s ? .3 : .76); if (x1 > 0 && x0 < 1) slit(q, a[0], a[1], b[0], b[1], 2.6 * k); } });
  F(c, WOOD[1], (q) => poly(q, [P(-L, 0.02, D), P(L, .02, D), P(L, .02, -D), P(-L, .02, -D)])); F(c, WOOD[3], (q) => { for (let i = 0; i < 8; i++) { const x = -L + 1 + i * 3; poly(q, [P(x, .03, -D), P(x + 1.6, .03, -D), P(x + 2.5, .03, D), P(x + .9, .03, D)]); } }); F(c, SKY[5], (q) => poly(q, [P(L, 0, 1.9), P(L, 3.7, 1.9), P(L, 3.7, -1.9), P(L, 0, -1.9)])); F(c, GREEN[3], (q) => poly(q, [P(L, 0, 1.9), P(L, 1.3, 1.9), P(L, 1.7, -1.9), P(L, 0, -1.9)]));
  }
  if (part === 0) return;
  // the near wall: boards below and above, the lattice between
  const side = face(P, [-L, 0, D], [2 * L, 0, 0], [0, hgt, 0]); for (const [x0, x1] of [[0, .012], [.988, 1]]) F(c, BARN[4], (q) => poly(q, side.box(x0, 0, x1, 1)));
  F(c, WOOD[2], (q) => { for (let i = -3; i < 31; i++) { const a = side(clamp(i / 30 + .012, .01, .99), .28), b = side(clamp(i / 30 + .1, .01, .99), .78); if (b[0] > a[0] + 2) poly(q, [[a[0], a[1]], [a[0] + 5 * k, a[1]], [b[0] + 2 * k, b[1]], [b[0] - 3 * k, b[1]]]); } }); F(c, WOOD[3], (q) => { for (let i = -3; i < 31; i++) { const a = side(clamp(i / 30 + .012, .01, .99), .78), b = side(clamp(i / 30 + .1, .01, .99), .28); if (b[0] > a[0] + 2) poly(q, [[a[0], a[1]], [a[0] + 4.6 * k, a[1]], [b[0] + 2 * k, b[1]], [b[0] - 2.6 * k, b[1]]]); } });
  for (let i = 0; i < 74; i++) { const a = i / 74, b = (i + .9) / 74, v = .56 + .3 * (hash(i, 7) - .5); for (const [y0, y1, dv] of [[-.02, .28 + .012 * hash(i, 8), 0], [.77, 1, -.3]]) { F(c, tone(BARN, v + dv), (q) => poly(q, side.box(a, y0, b, y1))); F(c, tone(BARN, v + dv - .17), (q) => { for (let h = 0; h < 3; h++) { const x = lerp(a, b, .2 + .3 * h), p = side(x, lerp(y0, y1, .5 * hash(i, h + 20))), e = side(x + .001, lerp(y0, y1, .55 + .45 * hash(i, h + 30))); slit(q, p[0], p[1], e[0], e[1], .9 * k); } }); if (!dv) F(c, tone(BARN, v + .2), (q) => { const p = side(a + .001, .02), e = side(a + .001, .26); slit(q, p[0], p[1], e[0], e[1], .8 * k); }); } }
  F(c, BARN[5], (q) => { poly(q, side.box(0, .275, 1, .3)); }); F(c, BARN[1], (q) => { poly(q, side.box(0, .262, 1, .275)); poly(q, side.box(0, .755, 1, .775)); });
  // the eave's shadow falls across the top boards, longer toward the light
  F(c, BARN[0], (q) => { const p = [side(0, 1), side(1, 1)]; for (let i = 40; i >= 0; i--) p.push(side(i / 40, .9 - .015 * hash(i, 3))); poly(q, p); });
  // the lit gable with its portal
  const g = face(P, [-L, 0, D], [0, 0, -2 * D], [0, 1, 0]), top = (u) => hgt + 2.7 * (1 - Math.abs(u * 2 - 1)); for (let i = 0; i < 22; i++) { const a = i / 22, b = (i + .93) / 22, m = (a + b) / 2, arch = Math.abs(m - .5) < .37 ? 3.35 + .55 * Math.sqrt(Math.max(0, 1 - ((m - .5) / .37) ** 2)) : 0, v = .8 + .22 * (hash(i, 9) - .5); F(c, tone(BARN, v), (q) => poly(q, [g(a, arch), g(b, arch), g(b, top(b)), g(a, top(a))])); F(c, tone(BARN, v - .2), (q) => { for (let h = 0; h < 2; h++) { const p = g(lerp(a, b, .3 + .4 * h), arch + .1), e = g(lerp(a, b, .3 + .4 * h), lerp(arch, top(m), .5 + .4 * hash(i, h))); slit(q, p[0], p[1], e[0], e[1], .9 * k); } }); }
  { const o = [], i = []; for (let j = 0; j <= 24; j++) { const a = Math.PI * j / 24, u = .5 - .37 * Math.cos(a), y = 3.35 + .55 * Math.sin(a); i.push(g(u, y)); o.push(g(.5 - .42 * Math.cos(a), 3.35 + .78 * Math.sin(a))); } F(c, BARN[5], (q) => poly(q, [g(.08, 0), ...o, g(.92, 0), g(.87, 0), ...i.reverse(), g(.13, 0)])); }
  F(c, ROOF[5], (q) => { for (const [u0, u1] of [[-.12, .5], [.5, 1.12]]) { const y0 = u0 < 0 ? hgt - .65 : hgt + 2.85, y1 = u1 > 1 ? hgt - .65 : hgt + 2.85; poly(q, [g(u0, y0), g(u1, y1), g(u1, y1 + .32), g(u0, y0 + .32)]); } });
  // the roof: weathered shakes in fourteen courses, mossy low down
  const roof = face(P, [-L - .7, hgt - .55, D + .75], [2 * L + 1.4, 0, 0], [0, 3.6, -D - .75]); F(c, ROOF[1], (q) => poly(q, roof.box(0, 0, 1, 1))); const rows = 15; for (let j = rows - 1; j >= 0; j--) for (let i = 0; i < 64; i++) { const a = (i + (j % 2) * .5) / 64.5, b = a + .0148 * (.8 + .3 * hash(i, j)), v = .56 + .5 * (hash(i * 5 + j, 41) - .5) + .1 * j / rows, moss = hash(i + j * 64, 43) > .86 + .012 * j; F(c, moss ? tone(GREEN, v + .05) : tone(ROOF, v), (q) => poly(q, roof.box(a, j / rows, Math.min(1, b), (j + .93) / rows))); }
  F(c, ROOF[0], (q) => { for (let j = 0; j < rows; j++) for (let i = 0; i < 40; i++) if (hash(i * 3 + j, 47) > .35) { const p = roof(i / 40, j / rows + .004), e = roof((i + .5 + .5 * hash(i, j)) / 40, j / rows + .004); slit(q, p[0], p[1], e[0], e[1], 1.3 * k); } }); F(c, ROOF[4], (q) => poly(q, roof.box(0, .97, 1, 1.01))); F(c, WOOD[0], (q) => poly(q, roof.box(0, -.045, 1, 0)));
}
function backdrop(c, G) {
  const { W, H, cy, shore, tall } = G, n1 = noise(7), n2 = noise(8), n3 = noise(12), s = lerp(1, 1.15, tall);
  sky(c, W, H, shore, SKY, [W * .12, cy - 120], { seed: 5, spread: lerp(1500, 1700, tall), n: 1500, flow: .2 });
  const CL = ['#7f97a2', '#9fb0aa', '#c4c9b0', '#e4dcb8', '#f8eccb']; cloud(c, W * .62, cy * .4, 620 * s, CL, SUN, 21, .3); cloud(c, W * .93, cy * .26, 380 * s, CL, SUN, 23, .28); cloud(c, W * .3, cy * .22, 300 * s, CL, SUN, 27, .24);
  const h1 = (x) => cy - 175 * s - 95 * n1(x / 520) - 14 * n2(x / 90), h2 = (x) => cy - 105 * s - 60 * n2(x / 430 + 3), h3 = (x) => cy - 42 * s - 34 * n3(x / 300);
  F(c, HAZE[1], (q) => { q.moveTo(-60, shore + 8); for (let x = -60; x <= W + 60; x += 8) q.lineTo(x, h1(x) - 5 * hash(x | 0, 2)); q.lineTo(W + 60, shore + 8); }); const m = []; for (let i = 0; i < 4200; i++) { const x = hash(i, 61) * (W + 80) - 40, v = Math.pow(hash(i, 62), .8); m.push({ x, y: lerp(h1(x) + 4, cy, v), l: 12 + 22 * hash(i, 63), a: -1.2 + .7 * hash(i, 64), w: 3, tone: .62 - .3 * n1(x / 90 + 40) + .35 * (hash(i, 65) - .5) }); } print(c, HAZE, sorted(HAZE, m), (q, k) => cut(q, k.x, k.y, k.a, k.l, k.w));
  const far = [['#5b4a63', '#85596a', '#a96f68', '#c98f70', '#dcb184'], ['#5a5268', '#84706a', '#ab8f69', '#cbb077', '#e2cd93'], ['#4d5b70', '#5f7576', '#7c8f7b', '#9fa984']]; grove(c, W, h2, shore + 4, far, 19 * s, SUN, 71, { dens: .8 }); grove(c, W, h3, shore + 2, [RED, AMBER, AMBER, GREEN], 27 * s, SUN, 72, { dens: 1 });
}
// ---- a bank, from the waterline up to the road: rows of ground, then grass and fallen leaves lying to the slope
const LEFTB = [[-9.4, -26], [-9.6, -6], [-10.2, 4.5], [-13.5, 9], [-19, 12.4], [-30, 14]], RIGHTB = [[9.4, -26], [9.6, -5], [10.4, 5], [12.4, 12], [15.6, 19], [20, 27]];
const along = (L, u) => { const n = L.length - 1, i = Math.min(n - 1, Math.floor(u * n)), f = u * n - i, a = L[Math.max(0, i - 1)], b = L[i], c = L[i + 1], d = L[Math.min(n, i + 2)]; return [0, 1].map((k) => .5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f * f * f)); };
function bankAt(P, L, dir, u, v) { const [x, z] = along(L, u); return P(x + dir * 6.4 * v, WET + 5.1 * Math.pow(smooth(v * .5 + .02) * 2, .8) + .25 * Math.sin(u * 40) * v * (1 - v), z - 1.5 * v); }
function bank(c, P, L, dir, seed) {
  const G2 = ['#33293a', '#5a4438', '#86663a', '#b48f43', '#d8b55c', '#efd88f'], n = 60; F(c, G2[2], (q) => { const p = []; for (let i = 0; i <= n; i++) p.push(bankAt(P, L, dir, i / n, 0)); for (let i = n; i >= 0; i--) p.push(bankAt(P, L, dir, i / n, 1)); poly(q, p); });
  ground(c, G2, 13000, (i) => { const u = Math.pow(hash(i, seed), .8), v = Math.pow(hash(i, seed + 1), .8), q = bankAt(P, L, dir, u, v); return q[2] < 3 || q[0] < -90 || q[0] > 2100 ? null : { x: q[0], y: q[1], k: 1500 / q[2], tone: (dir > 0 ? .62 : .5) - .42 * Math.pow(1 - v, 2) + .06 * v }; }, seed + 5, { patch: .35, blade: 1.7, broad: 1.3, level: dir * .12 });
  for (const [ink, s] of [[RED[2], 0], [RED[3], 1], [AMBER[3], 2], [AMBER[4], 3], [RED[1], 4]]) F(c, ink, (q) => { for (let i = 0; i < 130; i++) { const p = bankAt(P, L, dir, hash(i, seed + 20 + s), .15 + .85 * hash(i, seed + 30 + s)), k = 1500 / p[2]; cut(q, p[0], p[1], (hash(i, s) - .5) * 1.2, k * .24, k * .05); } });
  // stones at the water's edge
  for (let i = 0; i < 26; i++) { const u = .2 + .8 * hash(i, seed + 50), p = bankAt(P, L, dir, u, .015), k = 1500 / p[2] * (.25 + .5 * hash(i, seed + 51)); if (p[2] < 3) continue; const o = [[-1, .15], [-.8, -.35], [-.2, -.62], [.5, -.5], [.95, -.1], [1, .2]].map(([a, b], j) => [p[0] + a * k * (1 + .2 * hash(j, i)), p[1] + b * k]); F(c, STONE[1], (q) => form(q, o)); F(c, STONE[3], (q) => form(q, [[p[0] - k * .8, p[1] - k * .1], [p[0] - k * .6, p[1] - k * .4], [p[0] - k * .1, p[1] - k * .55], [p[0] + k * .2, p[1] - k * .4], [p[0] - k * .3, p[1] - k * .1]])); F(c, STONE[4], (q) => cut(q, p[0] - k * .4, p[1] - k * .42, -.35, k * .7, k * .07)); }
}
const BARK = ['#2a1830', '#4a3040', '#9a7468'];

export const paint = settled((c, p, t, G) => {
  const { W, H, P, M, f, cx, cy, A, B, shore, tall } = G;
  lay(c, plate(c, G, 'back', (q) => { backdrop(q, G); }));
  // a skein of geese: each beats a little after the one ahead, and rides the upwash of its wingtip
  { const X = frac(.5 + t / 110) * (W + 900) - 300, Y = cy * .42; F(c, '#2c3350', (q) => { for (let i = -4; i <= 5; i++) { const n = Math.abs(i), gx = X - n * 40 - (i > 0 ? 9 : 0), gy = Y + i * 15 + 5 * Math.sin(t * .5 + n), ph = t * 9.5 - n * .7, b = Math.sin(ph), e = Math.sin(ph - .9); slit(q, gx - 16, gy + b * 1.5, gx + 17, gy + b * 1.5 - 1.5, 3.4); for (const s of [1, .72]) { const ex = gx - 3, ey = gy - 8 * b * s, tx = gx - 11, ty = ey - 10 * e * s; poly(q, [[gx + 5, gy], [ex + 4, ey], [tx, ty], [ex - 4, ey + 1.5], [gx - 5, gy + 1.5]]); } } }); }
  water(c, G, t, { y0: shore, eye: -1 - WET, f, cy, cx, deep: '#24364f', tint: .3, drift: [.25, -1.1], scene: (q) => { q.save(); q.translate(0, 2 * shore); q.scale(1, -1); backdrop(q, G); q.restore(); bank(q, M, LEFTB, -1, 300); bank(q, M, RIGHTB, 1, 400); bridge(q, M, 1); for (const T of [A, B]) { const o = T === A ? M(-15.4, .2, -4.5) : M(15, 0, 4); q.save(); q.translate(0, 2 * o[1]); q.scale(1, -1); tree(q, 0, { ...T, y: o[1], bark: BARK }); q.restore(); } } });
  // leaves on the river: carried by the current, which is quick in the middle and slack by the banks
  for (const [ink, s] of [[RED[3], 0], [AMBER[4], 1], [AMBER[3], 2]]) F(c, ink, (q) => { for (let i = 0; i < 46; i++) { const lane = hash(i, s + 80) * 2 - 1, v = .9 * (1 - .75 * lane * lane), z = -30 + frac(hash(i, s + 81) + t * v / 58) * 58, x = lane * 9 + .5 * Math.sin(t * .3 + i) - Math.max(0, z - 6) * .45, o = P(x, WET, z), k = f / o[2]; if (o[2] > 4) oval(q, o[0], o[1] + k * .02 * Math.sin(t * 1.3 + i), k * .15, k * .045, .3 * Math.sin(t * .4 + i * 2)); } });
  lay(c, plate(c, G, 'near', (q) => { bank(q, P, LEFTB, -1, 300); }));
  tree(c, t, { ...A, bark: BARK });
  // the bridge is one plate behind the walker and one in front, so somebody can cross inside it
  lay(c, plate(c, G, 'inner', (q) => { bank(q, P, RIGHTB, 1, 400); bridge(q, P, 1, 0); }));
  { const span = 58, go = 1.18 * t + 9, x = frac(go / span) * span - 17, o = P(x, .03, .9), k = f / o[2]; if (x > -12 && x < 26) walker(c, o[0], o[1], k, 1, go, { coat: '#3f6f73', legs: '#2f2a45', skin: '#c98f6c', hair: '#2a1830', shade: '#27405a', hat: '#cf513d' }); }
  lay(c, plate(c, G, 'outer', (q) => bridge(q, P, 1, 1)));
  tree(c, t, { ...B, bark: BARK });
  // leaves in the air, each one a thin plate falling through the wind
  for (let i = 0; i < 46; i++) { const life = 15, v = t / life + hash(i, 90), id = Math.floor(v), age = (v - id) * life, near = i % 4 === 0, k = near ? 1.9 : 1, T = i % 2 ? A : B, x0 = T.x + (hash(i, id + 91) - .5) * 300 * T.k * 1.3, y0 = T.y - (190 + 190 * hash(i, id + 92)) * T.k;
    const s = simulate(G.sims, i, age + (G.sims.get(i)?.id === id ? 0 : 0), () => ({ x: x0, y: y0, u: 0, v: 0, a: hash(i, id + 93) * TAU, w: (hash(i, id + 94) - .5) * 6 }), (q, dt, at) => flutter(q, dt, [210 * wind(q.x, t - age + at) * (.7 + .3 * hash(i, 5)), 0], { g: 430 })), g = smooth(age * 2) * smooth((life - age) * 1.5); if (g > .02) F(c, (i % 2 ? AMBER : RED)[2 + Math.floor(hash(i, id + 95) * 3)], (q) => { const w = Math.abs(Math.sin(s.a * .5 + age * 1.3)); cut(q, s.x, s.y, s.a, 17 * k * g, (1.6 + 5 * w) * k * g, 2 * k); }); }
});

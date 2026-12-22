// Almanac Series No. 07: Mountain Line. A little red mountain railcar crosses a high stone viaduct at first light. The view
// travels with it: the train holds its place while arches, forest and snowy peaks go by, each at its own distance.
import { TAU, C, PALETTES, ACCENT, SKIN, clamp, lerp, hash, noise, seedOf, F, S, poly, circle, oval, pill, pine, inside, land, sky, orb, bars, passing, bird, mist, sometimes } from './scene-kit.js?v=20261019-after-hours-detail';

export const title = 'MOUNTAIN LINE', no = 'No. 07', text = '#1d4d46', dark = '#0f2d2b', audio = 'train';
const P = PALETTES.peachDawn, seed = seedOf(title), n1 = noise(seed), n2 = noise(seed + 1), n3 = noise(seed + 2), [RED, DEEP] = ACCENT.red;
const STONE = '#d8ab8c', SHADE = '#b07f76', SNOW = '#f3ddd0', DUSK = '#8d7ba3', GLASS = P.near, V = 135, CAR = 306;

export function make(W, H) {
  const tall = clamp((1500 - W) / 400), big = 1 + .35 * tall, s = lerp(1.02, 1.14, tall), len = 3 * CAR * s;
  return { W, H, tall, big, s, len, deck: H * lerp(.6, .6, tall), x0: (W - len) * lerp(.52, .5, tall), sun: { x: W * lerp(.3, .32, tall), y: H * lerp(.24, .27, tall) } };
}
// a peak standing on y: a lit face, a shaded face, and snow that ends in teeth
function peak(c, x, y, h, w, i, ink, shade, snow) {
  const top = y - h, lean = (hash(i, 5) - .5) * .2 * w, a = [x + lean, top];
  F(c, ink, (q) => poly(q, [[x - w, y], [x - w * .55, y - h * .42], [x - w * .38, y - h * .5], a, [x + w * .34, y - h * .52], [x + w * .6, y - h * .36], [x + w, y]]));
  F(c, shade, (q) => poly(q, [a, [x + w * .34, y - h * .52], [x + w * .6, y - h * .36], [x + w, y], [x + w * .12, y], [x + w * .2 + lean * .3, y - h * .4], [x + lean * .6 - w * .02, y - h * .62]]));
  if (!snow) return;
  const L = (u) => [lerp(a[0], x - w * .38, u), lerp(top, y - h * .5, u)], R = (u) => [lerp(a[0], x + w * .34, u), lerp(top, y - h * .52, u)], l = L(.8), r = R(.72);
  F(c, snow, (q) => poly(q, [a, r, [r[0] - w * .07, r[1] - h * .07], [r[0] - w * .13, r[1] + h * .03], [lerp(l[0], r[0], .52), lerp(l[1], r[1], .5) - h * .08], [l[0] + w * .15, l[1] + h * .05], [l[0] + w * .08, l[1] - h * .05], l]));
}
function car(c, k, t, d) {
  const L = CAR - 12, front = k === 2, back = k === 0, y = -112;
  const body = (q) => { if (front) { q.moveTo(0, y); q.lineTo(L - 62, y); q.quadraticCurveTo(L - 22, y + 2, L - 6, y + 52); q.quadraticCurveTo(L + 2, y + 78, L - 4, -22); q.lineTo(0, -22); q.closePath(); } else if (back) { q.moveTo(L, y); q.lineTo(62, y); q.quadraticCurveTo(22, y + 2, 6, y + 52); q.quadraticCurveTo(-2, y + 78, 4, -22); q.lineTo(L, -22); q.closePath(); } else q.rect(0, y, L, 90); };
  if (!front) F(c, P.ink, (q) => q.rect(L - 4, -98, 22, 72));
  F(c, P.ink, (q) => { q.rect(24, -26, L - 48, 14); for (const x of [54, L - 54]) pill(q, x - 40, -24, 80, 13); });
  for (const x of [54, L - 54]) for (const o of [-23, 23]) { F(c, P.ink, (q) => circle(q, x + o, -12, 12.5)); S(c, SHADE, 2.5, (q) => { const a = d / 12.5; circle(q, x + o, -12, 8); q.moveTo(x + o - 7 * Math.cos(a), -12 - 7 * Math.sin(a)); q.lineTo(x + o + 7 * Math.cos(a), -12 + 7 * Math.sin(a)); }); }
  F(c, RED, body);
  inside(c, body, () => {
    F(c, C.cream, (q) => q.rect(-10, y + 14, L + 20, 40)); F(c, DEEP, (q) => { q.rect(-10, -36, L + 20, 20); q.rect(-10, -48, L + 20, 3); }); F(c, C.gold, (q) => q.rect(-10, -56, L + 20, 3.5));
    // windows, with people looking out
    const x0 = back ? 72 : 22, x1 = front ? L - 84 : L - 22, n = front || back ? 4 : 6, gap = (x1 - x0) / n;
    for (let i = 0; i < n; i++) { const x = x0 + i * gap + 5, w = gap - 10; F(c, GLASS, (q) => q.roundRect(x, y + 18, w, 32, 5)); const m = hash(k * 9 + i, seed + 3);
      inside(c, (q) => q.roundRect(x, y + 18, w, 32, 5), () => { if (m > .34) { const hx = x + w * (.4 + .2 * hash(k * 9 + i, 6)), bob = .8 * Math.sin(t * 2.1 + i * 2 + k); F(c, [C.orange, '#2a7a6c', C.rust, P.far][Math.floor(m * 40) % 4], (q) => oval(q, hx - 1, y + 54, 13, 14)); F(c, SKIN[Math.floor(m * 97) % 4], (q) => circle(q, hx, y + 34 + bob, 7)); F(c, m > .7 ? P.ink : C.rust, (q) => { q.moveTo(hx - 8, y + 34 + bob); q.arc(hx - .5, y + 33 + bob, 7.6, Math.PI, TAU - .4); q.closePath(); }); } F(c, P.mid, (q) => poly(q, [[x + w - 9, y + 16], [x + w - 3, y + 16], [x + w - 17, y + 52], [x + w - 23, y + 52]])); }); }
    if (front) F(c, GLASS, (q) => { q.moveTo(L - 70, y + 16); q.lineTo(L - 50, y + 16); q.quadraticCurveTo(L - 28, y + 20, L - 14, y + 52); q.lineTo(L - 70, y + 52); q.closePath(); }); if (back) F(c, GLASS, (q) => { q.moveTo(60, y + 16); q.lineTo(50, y + 16); q.quadraticCurveTo(28, y + 20, 14, y + 52); q.lineTo(60, y + 52); q.closePath(); });
    S(c, DEEP, 2.5, (q) => { const x = front ? L - 78 : back ? 66 : 16; q.rect(x, y + 13, 0, 80); });
  });
  F(c, P.near, (q) => { pill(q, back ? 48 : -2, y - 9, L - (front || back ? 50 : 0) + 4, 12); q.rect(L * .24, y - 18, 58, 11); q.rect(L * .62, y - 15, 34, 8); });
  if (front) F(c, C.cream, (q) => oval(q, L - 7, -52, 5, 8)); if (back) F(c, C.orange, (q) => oval(q, 7, -52, 4, 6));
  if (k === 1) S(c, P.ink, 3.5, (q) => { q.moveTo(L * .4, y - 14); q.lineTo(L * .5, y - 40); q.lineTo(L * .4, y - 66); q.moveTo(L * .33, y - 67); q.lineTo(L * .47, y - 67); });
}

export function paint(c, p, t, G) {
  const { W, H, big, s, deck, x0, sun } = G, d = V * t, tie = deck - 180 * s;
  sky(c, P, W, H, H * .7, sun.x, sun.y); orb(c, P, sun.x, sun.y, 92);
  bars(c, W, t, [[.66, H * .1, 430, 26, C.cream, -7], [.73, H * .135, 250, 19, C.cream, -7], [.1, H * .3, 340, 22, P.cloud[0], -11]]);
  sometimes(t, 38, 24, .9, seed + 4, (u, r) => { const x = W + 80 - u * (W + 200), y = H * (.12 + .12 * r()) + 20 * Math.sin(u * 7); bird(c, P.ink, x, y, 1.5, t * .55); bird(c, P.ink, x + 74, y + 26, 1.2, t * .6 + 1); });
  // three depths of mountain
  const base = H * .66, h0 = H * lerp(.36, .3, G.tall);
  passing(d * .018, W, 330 * big, 420 * big, (x, i) => peak(c, x, base, h0 * (.72 + .38 * hash(i, 1)), 300 * big * (.8 + .3 * hash(i, 2)), i, P.far, DUSK, SNOW), .3);
  mist(c, W, H * .575, -t, [P.cloud[0], C.cream], big, 1);
  passing(d * .05, W, 460 * big, 560 * big, (x, i) => { const h = h0 * (.5 + .34 * hash(i, 11)), w = 400 * big * (.75 + .35 * hash(i, 12)); peak(c, x, H * .74, h, w, i + 50, P.mid, P.floors[2], null); if (i % 3 === 0) { const fx = x - w * .3, fy = H * .74 - h * .4; F(c, C.cream, (q) => { limbFall(q, fx, fy, H * .2, t); }); } }, .3);
  // forest on the near slopes, with a chalet now and then
  const wood = (x) => H * .735 + 34 * big * n1((x + d * .16) / 260) - 16 * big;
  F(c, P.floors[2], (q) => { land(q, W, H, wood); passing(d * .16, W, 44 * big, 60, (x, i) => pine(q, x, wood(x) + 10, (62 + 58 * hash(i, 21)) * big, (40 + 16 * hash(i, 22)) * big)); });
  passing(d * .16, W, 1150, 160, (x, i) => { const y = wood(x) + 44 * big; c.save(); c.translate(x, y); c.scale(big, big); F(c, C.cream, (q) => q.rect(-34, -30, 68, 32)); F(c, C.rust, (q) => { q.rect(-34, -48, 68, 20); poly(q, [[-50, -42], [0, -78], [50, -42]]); q.rect(16, -84, 9, 24); }); F(c, C.gold, (q) => { q.rect(-24, -20, 11, 12); q.rect(-4, -20, 11, 12); q.rect(-6, -44, 12, 11); }); F(c, P.ink, (q) => q.rect(16, -20, 11, 22)); c.restore(); }, .3);
  mist(c, W, H * .83, -t * 2, [P.cloud[0], C.cream], big, 7);
  const mast = 520 * s;
  // the viaduct: arch after arch, each with a shaded inside, coursed stone and a parapet
  const g = 236 * s, pw = 52 * s, spring = deck + 128 * s, R = (g - pw) / 2;
  const arches = (q, dx) => passing(d, W, g, g * 1.5, (x) => { const a = x + dx; q.moveTo(a, deck + 8); q.lineTo(a + g + 1, deck + 8); q.lineTo(a + g + 1, H + 90); q.lineTo(a + g - pw / 2 + 5 * s, H + 90); q.lineTo(a + g - pw / 2, spring); q.arc(a + g / 2, spring, R, 0, Math.PI, true); q.lineTo(a + pw / 2 - 5 * s, H + 90); q.lineTo(a, H + 90); q.closePath(); }, 0);
  F(c, SHADE, (q) => arches(q, 17 * s)); F(c, STONE, (q) => arches(q, 0));
  F(c, SHADE, (q) => passing(d, W, g, g * 1.5, (x, i) => { for (let j = 0; j < 9; j++) { const y = spring + (14 + j * 46) * s; if (y < H) q.rect(x + (j % 2 ? -18 : 2) * s, y, 17 * s, 5 * s); } for (let j = 0; j < 3; j++) q.rect(x - 22 * s + j * 17 * s, deck + (38 + (j % 2) * 24) * s, 14 * s, 5 * s); }, 0));
  S(c, SHADE, 5 * s, (q) => passing(d, W, g, g * 1.5, (x) => { q.moveTo(x + g / 2 + R + 11 * s, spring); q.arc(x + g / 2, spring, R + 11 * s, 0, Math.PI, true); }, 0));
  F(c, SHADE, (q) => q.rect(-90, deck + 8, W + 180, 14 * s)); F(c, STONE, (q) => q.rect(-90, deck - 2, W + 180, 14 * s));
  F(c, SHADE, (q) => passing(d, W, g / 3, 60, (x) => q.rect(x, deck + 17 * s, 13 * s, 12 * s), 0));
  F(c, P.ink, (q) => { q.rect(-90, deck - 7, W + 180, 5); });
  // the overhead line, behind the train
  S(c, P.ink, 2.5, (q) => passing(d, W, mast, mast * 1.5, (x) => { q.moveTo(x, tie - 22 * s); q.quadraticCurveTo(x + mast / 2, tie + 16 * s, x + mast, tie - 22 * s); q.moveTo(x, tie + 2); q.lineTo(x + mast, tie + 2); for (const u of [.25, .5, .75]) { q.moveTo(x + mast * u, tie - 22 * s + 76 * s * u * (1 - u)); q.lineTo(x + mast * u, tie + 2); } }, 0));
  F(c, P.near, (q) => passing(d, W, mast, mast * 1.5, (x) => { q.rect(x - 4.5 * s, tie - 40 * s, 9 * s, deck - tie + 40 * s); q.rect(x - 4 * s, tie - 24 * s, 34 * s, 4 * s); q.rect(x - 4 * s, tie, 34 * s, 4 * s); }, 0));
  // the train
  for (let k = 0; k < 3; k++) { c.save(); c.translate(x0 + k * CAR * s, deck - 7 + .7 * Math.sin(t * 5.3 + k * 2)); c.scale(s, s); car(c, k, t, d / s); c.restore(); }
  F(c, STONE, (q) => q.rect(-90, deck - 5, W + 180, 13 * s)); F(c, SHADE, (q) => passing(d, W, 74 * s, 60, (x) => q.rect(x, deck - 5, 4 * s, 13 * s), 0));
  // the treetops far below, and the mist they stand in
  mist(c, W, H * .905, -t * 5, [P.cloud[0], C.cream], big, 13);
  const low = (x) => H * .965 + 18 * big * n3((x + d * 1.25) / 210);
  F(c, P.ink, (q) => { land(q, W, H, low); passing(d * 1.25, W, 66 * big, 120, (x, i) => pine(q, x, low(x) + 16, (84 + 92 * hash(i, 31)) * big, (56 + 26 * hash(i, 32)) * big)); });
}
// a thin fall of water that breaks into steps
function limbFall(q, x, y, h, t) { for (let j = 0; j < 7; j++) { const u = j / 7, w = 9 + 9 * u; pill(q, x - w / 2 + 3 * Math.sin(j * 2 + t * .9), y + h * u, w, h / 7 + 8); } }
export const audit = { P, extras: [STONE, SHADE, SNOW, DUSK], hero: ({ x0, len, deck, s }) => [x0, deck - 185 * s, len, 185 * s] };

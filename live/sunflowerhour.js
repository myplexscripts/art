// Almanac Series No. 02: Sunflower Hour. Summer: the last hot light over a sunflower farm. A wind pump turns slowly
// against a huge low sun, swallows hunt over the rows, and the nearest flowers nod with their backs to the evening.
import { TAU, C, PALETTES, clamp, lerp, hash, noise, seedOf, osc, F, S, poly, circle, oval, pill, limb, land, layer, sky, orb, bars, grass } from './scene-kit.js?v=20261019-after-hours-detail';

export const title = 'SUNFLOWER HOUR', no = 'No. 02', text = '#8c4f24', dark = '#2b1710', audio = 'savanna';
const P = PALETTES.amberDawn, seed = seedOf(title), n1 = noise(seed), n2 = noise(seed + 1);
const LEAF = '#5c6b2e', DEEP = '#3b4722', STRAW = '#f6d27a', FRESH = '#8a9440';

export function make(W, H) {
  const tall = clamp((1500 - W) / 400), big = 1 + .35 * tall, HY = H * lerp(.6, .6, tall);
  const hill = (x) => HY - 14 - 46 * big * Math.abs(n1(x / 300)), rise = (x) => HY + 16 * big - 22 * big * n2(x / 380);
  const near = (x) => H * .97 + 8 * n1(x / 90 + 7), s = lerp(1.16, 1.6, tall) * Math.min(1, H / 1000);
  // the big flowers in front: [x share, height, size]; a cluster on each side leaves the middle open
  const LEFT = [[-.005, .37, 1], [.085, .29, .8], [.17, .345, .9], [.25, .24, .72], [.325, .17, .58]], RIGHT = [[1.01, .4, .95], [.935, .28, .8], [.865, .2, .62]];
  const FLOWERS = [...LEFT, ...RIGHT].map(([fx, h, k], i) => ({ x: W * fx, h: Math.min(H * h, 620 * big) * lerp(1, .82, tall), r: 80 * k * big, i })).sort((a, b) => a.r - b.r);
  return { W, H, HY, tall, big, hill, rise, near, s, FLOWERS, pump: { x: W * lerp(.63, .62, tall) }, sun: { x: W * lerp(.42, .42, tall), y: HY - H * .13 } };
}
// one sunflower head: two rows of pointed petals round a dark, seeded middle, turned a little to one side
function head(c, x, y, r, a, k) {
  c.save(); c.translate(x, y); c.rotate(a); c.scale(.9, 1);
  const ring = (n, r0, r1, w, ph) => (q) => { for (let i = 0; i < n; i++) { const b = i * TAU / n + ph, u = Math.cos(b), v = Math.sin(b), m = (r0 + r1) / 2; q.moveTo(u * r0 - v * w * .6, v * r0 + u * w * .6); q.quadraticCurveTo(u * m - v * w, v * m + u * w, u * r1, v * r1); q.quadraticCurveTo(u * m + v * w, v * m - u * w, u * r0 + v * w * .6, v * r0 - u * w * .6); q.closePath(); } };
  F(c, C.orange, ring(17, r * .42, r * 1.02, r * .17, .18 + k)); F(c, C.gold, ring(17, r * .42, r * .96, r * .15, k)); F(c, STRAW, ring(17, r * .5, r * .74, r * .04, k));
  F(c, P.ink, (q) => circle(q, 0, 0, r * .5)); F(c, P.near, (q) => circle(q, 0, 0, r * .4)); F(c, P.ink, (q) => circle(q, 0, 0, r * .2));
  F(c, P.mid, (q) => { for (let i = 0; i < 26; i++) { const d = r * .45 * Math.sqrt((i + .5) / 26), b = i * 2.39996; circle(q, d * Math.cos(b), d * Math.sin(b), r * .026); } });
  c.restore();
}
function windpump(c, x, y, s, t, p) {
  c.save(); c.translate(x, y); c.scale(s, s); const top = -372;
  // lattice tower
  const leg = (u) => lerp(66, 13, u), Y = (u) => lerp(0, top, u);
  S(c, P.ink, 6.5, (q) => { q.moveTo(-66, 4); q.lineTo(-13, top); q.moveTo(66, 4); q.lineTo(13, top); q.moveTo(0, 0); q.lineTo(0, top); });
  S(c, P.ink, 3.2, (q) => { const L = [0, .19, .36, .52, .66, .79, .9]; L.forEach((u, i) => { q.moveTo(-leg(u), Y(u)); q.lineTo(leg(u), Y(u)); const v = L[i + 1]; if (v) { q.moveTo(-leg(u), Y(u)); q.lineTo(leg(v), Y(v)); q.moveTo(leg(u), Y(u)); q.lineTo(-leg(v), Y(v)); } }); });
  F(c, P.ink, (q) => { q.rect(-34, top + 22, 68, 7); q.rect(-34, top + 2, 3, 22); q.rect(31, top + 2, 3, 22); });
  // the tail swings a few degrees as the wind shifts; the wheel turns on the front
  c.translate(0, top - 12); c.rotate(.035 * osc(p, 2)); F(c, P.ink, (q) => { q.rect(0, -3.5, 128, 7); pill(q, -16, -12, 44, 24); }); F(c, C.rust, (q) => poly(q, [[104, -34], [178, -46], [162, 0], [178, 46], [104, 34], [116, 0]])); F(c, C.cream, (q) => poly(q, [[128, -38], [144, -40.5], [136, 0], [144, 40.5], [128, 38], [134, 0]]));
  const a = t * .55 + .3 * Math.sin(t * .11), n = 18; c.translate(-10, 0);
  F(c, P.near, (q) => { for (let i = 0; i < n; i++) { const b = i * TAU / n + a, e = .105; const pt = (r, d) => [r * Math.cos(b + d), r * Math.sin(b + d)]; poly(q, [pt(40, -e * 1.2), pt(104, -e), pt(104, e * .55), pt(40, e * .7)]); } });
  F(c, P.ink, (q) => { for (let i = 0; i < n; i++) { const b = i * TAU / n + a, pt = (r, d) => [r * Math.cos(b + d), r * Math.sin(b + d)]; poly(q, [pt(40, .02), pt(104, .0), pt(104, .058), pt(40, .074)]); } });
  S(c, P.ink, 3.5, (q) => { circle(q, 0, 0, 86); q.moveTo(46, 0); q.arc(0, 0, 46, 0, TAU); for (let i = 0; i < 6; i++) { const b = i * TAU / 6 + a; q.moveTo(0, 0); q.lineTo(86 * Math.cos(b), 86 * Math.sin(b)); } });
  F(c, C.rust, (q) => circle(q, 0, 0, 11)); F(c, P.ink, (q) => circle(q, 0, 0, 4.5)); c.restore();
}

export function paint(c, p, t, G) {
  const { W, H, HY, big, hill, rise, near, s, FLOWERS, pump, sun } = G;
  sky(c, P, W, H, HY, sun.x, sun.y, [900 * big, 620 * big, 380 * big]); orb(c, P, sun.x, sun.y, 176 * big);
  bars(c, W, t, [[.02, H * .1, 460, 28, P.cloud[1], 5], [.12, H * .135, 260, 20, P.cloud[1], 5], [.72, H * .2, 380, 24, P.cloud[1], 8], [.9, H * .07, 300, 22, P.cloud[0], 6]]);
  // swallows, looping over the field
  for (let i = 0; i < 6; i++) { const w = t * (.16 + .03 * hash(i, 1)) + i * 1.9, x = W * .5 + W * (.2 + .2 * hash(i, 2)) * Math.sin(w), y = H * .27 + H * .1 * Math.sin(w * 1.7 + i) + i * 9, dir = Math.cos(w), f = Math.sin(t * (3 + hash(i, 3)) + i), k = (1 + .5 * hash(i, 4)) * big; F(c, P.ink, (q) => { limb(q, [[x - 13 * dir * k, y + 1], [x, y], [x + 11 * dir * k, y - 1]], 2.5 * k, 6 * k); poly(q, [[x + 5 * dir * k, y - 2], [x - 5 * dir * k, y - 2], [x - 15 * dir * k, y - (6 + 13 * f) * k]]); poly(q, [[x + 5 * dir * k, y + 2], [x - 5 * dir * k, y + 2], [x - 12 * dir * k, y + (8 - 9 * f) * k]]); poly(q, [[x - 9 * dir * k, y - 1], [x - 24 * dir * k, y - 5 * k], [x - 15 * dir * k, y], [x - 24 * dir * k, y + 5 * k]]); }); }
  layer(c, p, .05, () => F(c, P.far, (q) => { land(q, W, H, hill); for (let i = 0; i * 34 < W + 120; i++) { const x = i * 34 - 60; if (hash(i, 5) > .55) circle(q, x, hill(x), (7 + 13 * hash(i, 6)) * big); } }));
  // the farm: a barn, a silo and a house under two poplars
  layer(c, p, .12, () => {
    F(c, P.floors[0], (q) => land(q, W, H, rise)); const x = W * lerp(.2, .2, G.tall), y = rise(x) + 10 * big; c.save(); c.translate(x, y); c.scale(1.15 * big, 1.15 * big);
    F(c, P.mid, (q) => { oval(q, -118, -58, 14, 60); oval(q, -92, -44, 11, 46); oval(q, 176, -40, 11, 44); });
    F(c, P.near, (q) => { q.rect(-72, -88, 30, 90); q.moveTo(-72, -86); q.arc(-57, -86, 15, Math.PI, 0); }); F(c, C.rust, (q) => { for (let i = 0; i < 4; i++) q.rect(-72, -74 + i * 19, 30, 2.5); });
    F(c, '#8c3322', (q) => poly(q, [[-34, 2], [-34, -48], [-20, -74], [8, -90], [36, -74], [50, -48], [50, 2]])); F(c, P.ink, (q) => { poly(q, [[-40, -46], [-24, -78], [8, -96], [40, -78], [56, -46], [50, -46], [36, -73], [8, -89], [-20, -73], [-34, -46]]); q.rect(50, -46, 44, 0); });
    F(c, C.cream, (q) => { q.rect(-10, -34, 36, 3); q.rect(-10, -34, 3, 36); q.rect(23, -34, 3, 36); poly(q, [[-10, -34], [-6, -34], [26, 2], [22, 2]]); poly(q, [[26, -34], [22, -34], [-10, 2], [-6, 2]]); q.rect(0, -66, 16, 14); }); F(c, P.ink, (q) => q.rect(3, -63, 10, 9));
    F(c, C.cream, (q) => q.rect(86, -36, 62, 38)); F(c, P.near, (q) => { poly(q, [[78, -34], [96, -58], [138, -58], [156, -34]]); q.rect(124, -70, 9, 16); q.rect(112, -20, 11, 22); }); F(c, C.gold, (q) => { q.rect(94, -26, 10, 11); q.rect(130, -26, 10, 11); }); c.restore();
  });
  // rows of flowers, smaller and closer together the further off they are
  layer(c, p, .2, () => {
    F(c, P.mid, (q) => land(q, W, H, (x) => HY + 40 * big));
    const rows = Math.round(7 + 4 * G.tall), mid = rows >> 1; for (let j = 0; j < rows; j++) { const u = j / (rows - 1), y = HY + (46 + 285 * Math.pow(u, 1.5) * (H * .4 / (430)) ), r = lerp(6, 27 + 14 * G.tall, Math.pow(u, 1.2)) * big, gap = r * 2.15, h = r * 2.2;
      if (j === mid) windpump(c, pump.x, y + 6, s, t, p);
      F(c, j % 2 ? DEEP : LEAF, (q) => { land(q, W, H, (x) => y + h * .35 + r * .25 * Math.sin(x / (r * 1.4) + j)); });
      const it = []; for (let i = 0; i * gap < W + 160; i++) { const x = i * gap - 80 + (j % 2) * gap / 2 + r * .5 * (hash(i, j + 20) - .5), b = y - h * .25 * hash(i, j + 30); it.push([x + r * .16 * osc(p, 5, x / W * .8 + j * .1), b, i]); }
      F(c, j % 2 ? DEEP : LEAF, (q) => { for (const [x, b] of it) { q.rect(x - r * .09, b, r * .18, h); oval(q, x + r * .6, b + r * 1.35, r * .6, r * .28); oval(q, x - r * .6, b + r * 1.6, r * .6, r * .28); } });
      F(c, j < 2 ? C.orange : C.gold, (q) => { for (const [x, b, i] of it) { if (r < 12 * big) circle(q, x, b, r * .82); else { for (let k = 0; k < 22; k++) { const a = k * TAU / 22 + i, m = k % 2 ? r * .62 : r, X = x + m * Math.cos(a), Y = b + m * Math.sin(a); k ? q.lineTo(X, Y) : q.moveTo(X, Y); } q.closePath(); } } });
      F(c, P.near, (q) => { for (const [x, b] of it) circle(q, x, b, r * .42); }); if (r > 14 * big) F(c, P.ink, (q) => { for (const [x, b] of it) circle(q, x, b, r * .22); });
    }
  });
  // the nearest flowers
  layer(c, p, .85, () => {
    F(c, P.ink, (q) => land(q, W, H, near)); grass(c, P.ink, -80, W + 80, near, p, seed + 4, 80 * big, 13);
    for (const f of FLOWERS) { const y = near(f.x) + 20, w = f.r * (.34 * osc(p, 5, f.i * .13) + .12 * osc(p, 9, f.i * .2)), tx = f.x + w + f.r * .3 * (f.i < 5 ? 1 : -1), ty = y - f.h, r = f.r, side = f.i % 2 ? 1 : -1;
      F(c, FRESH, (q) => limb(q, [[f.x, y], [f.x + w * .2, y - f.h * .4], [f.x + w * .6, y - f.h * .78], [tx, ty]], r * .3, r * .2));
      const leaf = (u, d, l) => { const bx = f.x + w * u * u, by = y - f.h * u, ex = bx + d * l * r, ey = by + r * (.35 + .1 * osc(p, 7, u + f.i)); return (q) => { q.moveTo(bx, by); q.bezierCurveTo(bx + d * r * .3, by - r * .75, ex - d * r * .5, ey - r * .7, ex, ey); q.bezierCurveTo(ex - d * r * .6, ey + r * .25, bx + d * r * .4, by + r * .5, bx, by); q.closePath(); }; };
      for (const [u, d, l, ink] of [[.3, side, 1.5, FRESH], [.5, -side, 1.55, FRESH], [.68, side, 1.2, FRESH]]) { F(c, ink, leaf(u, d, l)); const bx = f.x + w * u * u, by = y - f.h * u; S(c, LEAF, r * .06, (q) => { q.moveTo(bx, by); q.quadraticCurveTo(bx + d * r * .7, by - r * .3, bx + d * (l - .25) * r, by + r * .2); }); }
      head(c, tx, ty, r, .12 * osc(p, 5, f.i * .13) + (f.i < 5 ? .12 : -.12), f.i * .7); }
  });
}
export const audit = { P, extras: [LEAF, DEEP, STRAW, FRESH], hero: ({ pump, HY, s, H, tall }) => { const y = HY + 46 + 285 * Math.pow((Math.round(7 + 4 * tall) >> 1) / (Math.round(7 + 4 * tall) - 1), 1.5) * (H * .4 / 430); return [pump.x - 118 * s, y - 494 * s, 290 * s, 494 * s]; } };

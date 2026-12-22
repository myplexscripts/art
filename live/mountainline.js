// Almanac Series No. 07: Mountain Line. A small steam train rounds a high stone viaduct at first light. The line is a true
// curve in space, each carriage sits on it by its own two bogies, and the steam is left behind to drift, rise and thin out.
import { mixed, strokes, TAU, clamp, lerp, frac, smooth, hash, noise, F, S, poly, circle, oval, inside, cut, slit, form, blown, lean, camera, plate, lay, settled, sky, cloud, grove, massif, mist } from './gouache.js?v=20261222-gouache';

export const title = 'MOUNTAIN LINE', no = 'No. 07', text = '#2f4a68', dark = '#1c2440', audio = 'train';
const SKY = ['#5f7fa8', '#8398b4', '#b0abb8', '#dcb9ae', '#f3cba0', '#fbe3b4'], SUN = [.8, -.6];
const PALE = ['#6d83ab', '#8a97b9', '#aeaec4', '#d3c3c6'], ROCK = ['#2f3a63', '#465281', '#68709a', '#9690ab', '#cba9a4', '#f0c9a2'], SNOW = ['#7f93bd', '#a9b3d0', '#d5cfda', '#f3dfd0', '#fff2dc'];
const FIR = ['#14263a', '#1e3b48', '#2f5752', '#527657', '#8d9a62', '#cdb873'], STONE = ['#37385a', '#575474', '#7f7488', '#ab9590', '#d6b79a', '#f3d9ae'];
const CAR = ['#3b1430', '#6b1c33', '#9d2b35', '#c9483a', '#e8794c'], IRON = ['#141a30', '#262c48', '#434a68', '#7a7f95', '#c3b5a8'];
const R = 46, C0 = [9, -39], DEPTH = 100, LEN = R * 2.75;      // the curve: its radius and centre; how far down the valley floor lies
// a point on the line, s metres along from the left; off is metres to the outside of the curve, y metres above the rails
const line = (s, off = 0, y = 0) => { const a = s / R - 1.36; return [C0[0] + (R + off) * Math.sin(a), y, C0[1] - (R + off) * Math.cos(a)]; };

export function make(W, H) {
  const tall = clamp((1560 - W) / 360), f = lerp(1660, 1330, tall), cx = W * lerp(.47, .44, tall), cy = H * lerp(.44, .46, tall), P = camera([0, 8.5, 6], [0, 8.5, -60], f, cx, cy);
  return { W, H, tall, f, cx, cy, P, on: (s, o, y) => P(...line(s, o, y)) };
}
function land(c, G) {
  const { W, H, cy, tall } = G, s = lerp(1, 1.12, tall), n1 = noise(41), n2 = noise(43), n3 = noise(47);
  sky(c, W, H, H * .7, SKY, [W * .74, cy - 60 * s], { seed: 9, spread: lerp(1250, 1450, tall), n: 1600, flow: .16 });
  const CL = ['#8c9dbb', '#b3b3c4', '#dcc5bf', '#f6dcbb', '#fff0cf']; cloud(c, W * .2, cy * .42, 520 * s, CL, SUN, 31, .22); cloud(c, W * .86, cy * .28, 420 * s, CL, SUN, 35, .22); cloud(c, W * .55, cy * .16, 300 * s, CL, SUN, 39, .2);
  const crag = (x, w, h, k) => h * Math.pow(clamp(1 - Math.abs(x) / w), 1.12) * (1 + .09 * k(x / 34)) , far = (x) => cy + 60 - 120 * s - crag(x - W * .1, 420 * s, 190 * s, n1) - crag(x - W * .42, 360 * s, 120 * s, n2) - 20 * n3(x / 60), mid = (x) => cy + 110 - 40 * s - Math.max(crag(x - W * .93, 640 * s, 460 * s, n2), crag(x - W * .66, 380 * s, 250 * s, n1), crag(x - W * .27, 500 * s, 390 * s, n3), crag(x + W * .04, 420 * s, 300 * s, n1)) - 14 * n1(x / 40);
  massif(c, W, far, cy + 170 * s, PALE, SUN, 51, { fold: 150, snow: ['#97a5c5', '#c0bfd0', '#ead4cb', '#fbe6cb'], line: 120 * s, n: 2600, size: 22 });
  massif(c, W, mid, cy + 330 * s, ROCK, SUN, 57, { fold: 210, snow: SNOW, line: 190 * s, n: 9500, size: 32 });
  // the valley: slopes of fir falling to a river far below
  const v1 = (x) => cy + (150 + 150 * Math.sin(clamp(x / W) * Math.PI)) * s + 16 * n2(x / 120), v2 = (x) => cy + (225 + 230 * Math.sin(clamp(x / W) * Math.PI)) * s + 18 * n3(x / 100);
  const M1 = ['#33476b', '#475f7b', '#647c86', '#8f9a8d', '#c6b591']; F(c, M1[1], (q) => { q.moveTo(-60, H + 60); for (let x = -60; x <= W + 60; x += 12) q.lineTo(x, v1(x)); q.lineTo(W + 60, H + 60); }); grove(c, W, v1, cy + 470 * s, [M1], 12 * s, SUN, 61, { conifer: true, dens: .9 });
  F(c, FIR[1], (q) => { q.moveTo(-60, H + 60); for (let x = -60; x <= W + 60; x += 12) q.lineTo(x, v2(x)); q.lineTo(W + 60, H + 60); }); grove(c, W, v2, Math.max(H + 60, cy + 760 * s), [FIR, FIR, ['#1d3047', '#2c4a58', '#456a63', '#6f8a68', '#aeac72', '#dcc682']], 21 * s, SUN, 67, { conifer: true, dens: tall > .5 ? 1.5 : 1.1 });
}
// ---- the viaduct: every arch is cut from the side of the curve that faces us, with its own thickness
const SPAN = 8.2, PIER = 1.9;
function viaduct(c, G, k) {
  const { on } = G, tone = (r, v) => r[clamp(Math.floor(v * r.length), 0, r.length - 1)], N = Math.ceil(LEN / SPAN), order = Array.from({ length: N }, (_, i) => i).sort((a, b) => on((b + .5) * SPAN, 0, 0)[2] - on((a + .5) * SPAN, 0, 0)[2]);
  for (const i of order) { const s0 = i * SPAN, mid = (s0 + SPAN / 2) / R - 1.36, lit = clamp(.42 - .4 * Math.sin(mid) * -1 * SUN[0] * -1 + .06 * hash(i, 3), .12, .8), rad = (SPAN - PIER) / 2, spring = -2.1 - rad;
    // the far wall of the arch, seen through it, then the soffit and pier side, then the near wall
    const outline = (o) => { const p = []; for (let j = 0; j <= 16; j++) { const a = Math.PI * j / 16; p.push(on(s0 + SPAN / 2 - rad * Math.cos(a), o, spring + rad * Math.sin(a))); } return p; }, near = outline(-2.1), back = outline(2.1), foot = (s, o, w = 0) => on(s + w, o, -DEPTH);
    F(c, tone(STONE, .1), (q) => { for (let j = 0; j < 16; j++) poly(q, [near[j], near[j + 1], back[j + 1], back[j]]); });
    for (const [e, sgn, v] of [[s0 + PIER / 2, -1, mid > 0 ? .34 : .12], [s0 + SPAN - PIER / 2, 1, .14]]) { F(c, tone(STONE, v), (q) => poly(q, [on(e, -2.1, spring), on(e, 2.1, spring), foot(e, 2.1, -.35 * -sgn), foot(e, -2.1, -.35 * -sgn)])); F(c, tone(STONE, v + .15), (q) => { for (let j = 0; j < 16; j++) { const y = spring - j * 2.6 - hash(j, i); slit(q, ...on(e, -1.6 + 1.5 * hash(j, i + 9), y).slice(0, 2), ...on(e, 1.4, y).slice(0, 2), 1.4 * k); } }); }
    const wall = [on(s0, -2.1, -.3), on(s0 + SPAN + .06, -2.1, -.3), on(s0 + SPAN + .06, -2.1, -DEPTH), foot(s0 + SPAN - PIER / 2, -2.1, .35 * -1), ...near.slice().reverse(), foot(s0 + PIER / 2, -2.1, .35), on(s0, -2.1, -DEPTH)]; F(c, tone(STONE, lit), (q) => poly(q, wall));
    // courses of stone, each block its own tone
    inside(c, (q) => poly(q, wall), () => { const bins = STONE.map(() => []); for (let j = 0; j < 100; j++) for (let b = 0; b < 9; b++) { const y0 = -.4 - j * .98, a = s0 + (b + (j % 2) * .5 - .5) * SPAN / 8, h = hash(b * 50 + j, i + 20); if (y0 < spring - .5 && a > s0 + PIER / 2 + .5 && a + 1 < s0 + SPAN - PIER / 2 - .3) continue; if (on(a, -2.1, y0)[1] > G.H + 20) break; const v = lit + (h - .5) * .36; bins[clamp(Math.floor(v * STONE.length), 0, 5)].push([on(a + .07, -2.1, y0), on(a + SPAN / 8 - .05, -2.1, y0), on(a + SPAN / 8 - .05, -2.1, y0 - .86), on(a + .07, -2.1, y0 - .86)]); } bins.forEach((l, z) => F(c, STONE[z], (q) => l.forEach((b) => poly(q, b)))); F(c, tone(STONE, lit - .2), (q) => { for (let j = 0; j < 50; j++) { const y = -.8 - 34 * hash(j, i + 31), a = s0 + SPAN * hash(j, i + 32); slit(q, ...on(a, -2.1, y).slice(0, 2), ...on(a + .7, -2.1, y - .05).slice(0, 2), 1.1 * k); } }); });
    // the ring of the arch
    for (let j = 0; j < 15; j++) { const a = Math.PI * j / 15, b = Math.PI * (j + .86) / 15, q0 = (g, w) => on(s0 + SPAN / 2 - (rad + w) * Math.cos(g), -2.12, spring + (rad + w) * Math.sin(g)); F(c, tone(STONE, lit + .16 + .22 * (hash(j, i) - .5)), (q) => poly(q, [q0(a, 0), q0(b, 0), q0(b, .75), q0(a, .75)])); } }
}
function parapet(c, G, k) { const { on } = G, n = 120; for (let i = n - 1; i >= 0; i--) { const j = i < n / 2 ? i : n - 1 - (i - n / 2), a = j / n * LEN, b = (j + 1.03) / n * LEN, v = .62 + .26 * (hash(j, 5) - .5); F(c, STONE[clamp(Math.floor(v * 6), 0, 5)], (q) => poly(q, [on(a, -2.2, -.45), on(b, -2.2, -.45), on(b, -2.2, .42), on(a, -2.2, .42)])); F(c, STONE[5], (q) => poly(q, [on(a, -2.3, .42), on(b, -2.3, .42), on(b, -1.9, .52), on(a, -1.9, .52)])); F(c, STONE[1], (q) => poly(q, [on(a, -2.3, -.62), on(b, -2.3, -.62), on(b, -2.2, -.42), on(a, -2.2, -.42)])); } }
function deck(c, G) { const { on } = G, strip = (o0, o1, y, ink) => F(c, ink, (q) => { const p = []; for (let i = 0; i <= 70; i++) p.push(on(i / 70 * LEN, o0, y)); for (let i = 70; i >= 0; i--) p.push(on(i / 70 * LEN, o1, y)); poly(q, p); }); strip(-2, 2.2, -.1, STONE[2]); F(c, STONE[0], (q) => { for (let s = 0; s < LEN; s += .75) poly(q, [on(s, -1.3, -.05), on(s + .3, -1.3, -.05), on(s + .3, 1.3, -.05), on(s, 1.3, -.05)]); }); strip(-.78, -.68, .1, IRON[3]); strip(.68, .78, .1, IRON[3]); strip(2, 2.3, .42, STONE[4]); }
// ---- a vehicle: its two ends sit on the curve, so between them it is a straight box. box() gives its near side in metres
function vehicle(G, s, len) { const { P } = G, a = line(s + len * .16), b = line(s + len * .84), d = [(b[0] - a[0]) / (len * .68), (b[2] - a[2]) / (len * .68)], n = [-d[1], d[0]], o = [a[0] - d[0] * len * .16, a[2] - d[1] * len * .16], cant = .045; return { lit: clamp(.5 + .5 * (-n[0] * SUN[0] * -1)), at: (x, y, z) => P(o[0] + d[0] * x + n[0] * (z + y * cant), y, o[1] + d[1] * x + n[1] * (z + y * cant)), d, n }; }
const wheels = (c, v, xs, r, roll, k) => { for (const x of xs) { const e = v.at(x, r + .1, 1.05), u = v.at(x, 2 * r + .1, 1.05), rr = Math.abs(e[1] - u[1]), fw = Math.abs(v.at(x + r, r, 1.05)[0] - e[0]); F(c, IRON[0], (q) => oval(q, e[0], e[1], fw, rr)); S(c, IRON[3], Math.max(.8, rr * .12), (q) => { oval(q, e[0], e[1], fw * .8, rr * .8); for (let i = 0; i < 4; i++) { const a = roll / r + i * TAU / 8; q.moveTo(e[0] - Math.cos(a) * fw * .75, e[1] - Math.sin(a) * rr * .75); q.lineTo(e[0] + Math.cos(a) * fw * .75, e[1] + Math.sin(a) * rr * .75); } }); } };
function carriage(c, G, s, i, roll) {
  const L = 13.4, v = vehicle(G, s, L), A = v.at, k = G.f / A(L / 2, 1, 1.3)[2], box = (x0, y0, x1, y1, z = 1.35) => [A(x0, y0, z), A(x1, y0, z), A(x1, y1, z), A(x0, y1, z)], lit = v.n[0] * SUN[0] + v.n[1] * .55 > .2 ? 1 : 0;
  for (const e of [0, L]) F(c, CAR[e ? 2 : 1], (q) => poly(q, [A(e, .7, 1.35), A(e, .7, -1.35), A(e, 3.3, -1.35), A(e, 3.75, 0), A(e, 3.3, 1.35)]));
  F(c, IRON[0], (q) => poly(q, box(.6, .35, L - .6, .75, 1.1))); wheels(c, v, [1.5, 3.1, L - 3.1, L - 1.5], .42, roll, k);
  F(c, CAR[2 + lit], (q) => poly(q, box(0, .7, L, 3.3))); F(c, CAR[1], (q) => { poly(q, box(0, .7, L, .95)); poly(q, box(0, 1.72, L, 1.79)); for (let x = .4; x < L; x += .55) poly(q, box(x, .95, x + .04, 1.7)); }); F(c, '#f3d9ae', (q) => poly(q, box(0, 1.82, L, 1.9))); F(c, CAR[4], (q) => { for (let j = 0; j < 9; j++) { const x = L * hash(j, i), a = A(x, 1.1 + .5 * hash(j, i + 3), 1.36), b = A(x + 1.6, 1.12 + .5 * hash(j, i + 3), 1.36); slit(q, a[0], a[1], b[0], b[1], .06 * k); } });
  for (let j = 0; j < 7; j++) { const x = .75 + j * 1.75; F(c, IRON[1], (q) => poly(q, box(x - .08, 1.98, x + 1.32, 3.02))); F(c, '#f6c877', (q) => poly(q, box(x, 2.05, x + 1.24, 2.95))); const m = hash(j, i * 7 + 1); if (m > .3) F(c, ['#3a3358', '#6a3350', '#2f5058', '#7c4a3c'][Math.floor(m * 40) % 4], (q) => { const p = A(x + .4 + .4 * m, 2.42, 1.3); oval(q, p[0], p[1], .19 * k, .21 * k); oval(q, p[0], p[1] + .42 * k, .3 * k, .3 * k); }); F(c, CAR[2 + lit], (q) => poly(q, box(x - .1, 1.92, x + 1.34, 2.04))); F(c, '#fff0cf', (q) => { const a = A(x + .16, 2.86, 1.37), b = A(x + .5, 2.3, 1.37); slit(q, a[0], a[1], b[0], b[1], .035 * k); }); }
  F(c, IRON[1], (q) => poly(q, [A(-.15, 3.3, 1.5), A(L + .15, 3.3, 1.5), A(L + .15, 3.62, .9), A(-.15, 3.62, .9)])); F(c, IRON[3], (q) => poly(q, [A(-.15, 3.62, .9), A(L + .15, 3.62, .9), A(L + .15, 3.8, 0), A(-.15, 3.8, 0)])); F(c, IRON[2], (q) => poly(q, [A(-.15, 3.8, 0), A(L + .15, 3.8, 0), A(L + .15, 3.5, -1.2), A(-.15, 3.5, -1.2)])); F(c, IRON[4], (q) => { for (let j = 0; j < 4; j++) poly(q, box(1.8 + j * 3, 3.75, 2.4 + j * 3, 3.98, .1)); });
}
function engine(c, G, s, roll) {
  const L = 10.2, v = vehicle(G, s, L), A = v.at, k = G.f / A(L / 2, 1, 1.2)[2], box = (x0, y0, x1, y1, z = 1.2) => [A(x0, y0, z), A(x1, y0, z), A(x1, y1, z), A(x0, y1, z)];
  // tender, frames, wheels and rods; the rods go round with the wheels
  F(c, IRON[1], (q) => { poly(q, box(0, .75, 3.2, 2.5, 1.3)); poly(q, [A(0, .75, 1.3), A(0, .75, -1.3), A(0, 2.5, -1.3), A(0, 2.5, 1.3)]); }); F(c, IRON[0], (q) => { form(q, [A(.1, 2.5, .8), A(.8, 3.0, .6), A(1.8, 3.1, .5), A(3, 2.5, .8)]); poly(q, box(.3, .4, L - .3, 1.05, 1)); }); F(c, IRON[3], (q) => poly(q, box(.1, 2.32, 3.1, 2.42, 1.31))); F(c, CAR[3], (q) => poly(q, box(.1, .75, 3.1, .92, 1.32)));
  wheels(c, v, [.8, 2.3, L - .9], .42, roll, k); wheels(c, v, [4.5, 6, 7.5], .68, roll, k); const a = roll / .68, rod = [.28 * Math.cos(a), .28 * Math.sin(a)]; S(c, IRON[4], Math.max(1, .1 * k), (q) => { const p = A(4.5 + rod[0], .78 - rod[1], 1.12), e = A(7.5 + rod[0], .78 - rod[1], 1.12), m = A(6 + rod[0], .78 - rod[1], 1.14), pis = A(8.9 + rod[0], .85, 1.14); q.moveTo(p[0], p[1]); q.lineTo(e[0], e[1]); q.moveTo(m[0], m[1]); q.lineTo(pis[0], pis[1]); });
  // boiler: a cylinder, cut round and lit from above and ahead
  const tube = (x0, x1, y, r, ink) => { ink.forEach((col, i) => { const h0 = -1 + 2 * i / ink.length, h1 = -1 + 2 * (i + 1.02) / ink.length; F(c, col, (q) => poly(q, [A(x0, y + r * h0, r * Math.sqrt(Math.max(0, 1 - h0 * h0)) + .1), A(x1, y + r * h0, r * Math.sqrt(Math.max(0, 1 - h0 * h0)) + .1), A(x1, y + r * h1, r * Math.sqrt(Math.max(0, 1 - h1 * h1)) + .1), A(x0, y + r * h1, r * Math.sqrt(Math.max(0, 1 - h1 * h1)) + .1)])); }); }; tube(4.6, 9.4, 2, .82, [IRON[0], IRON[1], IRON[1], IRON[2], IRON[3], IRON[2]]); F(c, IRON[4], (q) => { for (const x of [5.4, 6.7, 8]) poly(q, box(x, 1.45, x + .07, 2.6, .92)); });
  F(c, CAR[2], (q) => { poly(q, box(3.2, 1.1, 4.8, 3.2, 1.3)); poly(q, box(8.7, .55, 9.7, 1.15, 1.2)); }); F(c, '#f6b85f', (q) => poly(q, box(3.5, 2.15, 4.5, 2.95, 1.32))); F(c, IRON[1], (q) => { poly(q, [A(3, 3.2, 1.45), A(5, 3.2, 1.45), A(5, 3.5, 0), A(3, 3.5, 0)]); oval(q, ...A(9.42, 2, .1).slice(0, 2), .5 * k, .82 * k); });
  F(c, IRON[0], (q) => { poly(q, [A(8.5, 2.75, .25), A(8.95, 2.75, .25), A(9.05, 3.75, .25), A(8.4, 3.75, .25)]); poly(q, box(6.6, 2.75, 7.2, 3.2, .3)); }); F(c, '#dba55c', (q) => { poly(q, box(8.36, 3.7, 9.1, 3.86, .27)); oval(q, ...A(6.9, 3.2, .3).slice(0, 2), .3 * k, .16 * k); const l = A(9.75, 2.75, .2); circle(q, l[0], l[1], .17 * k); }); F(c, CAR[3], (q) => poly(q, box(9.7, .55, 9.9, .95, 1.3)));
  return A(8.72, 3.9, 0);
}
const SPEED = 5.2, GAPS = [11.2, 13.9, 13.9, 13.9, 13.9], TRAIN = 13.9 * 4 + 11.2, LOOP = LEN + TRAIN + 46;
const head = (t) => frac(.2 + t * SPEED / LOOP) * LOOP;           // metres along the line of the front of the engine
export const paint = settled((c, p, t, G) => {
  const { W, H, on, P, f, cy, tall } = G, k = f / 70, s1 = head(t);
  lay(c, plate(c, G, 'land', (q) => land(q, G)));
  // two falls down the far wall: each parcel of water speeds up as it drops, so the cuts stretch and part
  for (const [fx, fy, h, w] of [[.392, 40, 330, 13], [.72, 80, 250, 9]]) { const x = W * fx, y = cy + fy * .6; F(c, '#dfe3ea', (q) => { for (let i = 0; i < 46; i++) { const T = 2.2, a = frac(t / T + hash(i, 3)) * T, u = (a / T) ** 2, v = 2 * a / T; cut(q, x + (hash(i, 4) - .5) * w * (1 + u) + 4 * u * (lean(x, t, 3) - .6), y + u * h, Math.PI / 2, 12 + 34 * v, 1.7); } }); }
  // mist lying in the valley, combed by the wind
  mist(c, W, t, cy + 335 * lerp(1, 1.1, tall), 90, ['#7d92a8', '#b3b8bb', '#dccdbf'], 20, { n: 6 });
  lay(c, plate(c, G, 'viaduct', (q) => { viaduct(q, G, k / 20); deck(q, G); }));
  // the train, farthest vehicle first
  const cars = []; let s = s1 - 10.2; cars.push([s, -1]); for (let i = 0; i < 4; i++) { s -= 13.9; cars.push([s, i]); } const seen = cars.filter(([q]) => q > -16 && q < LEN + 2).map((q) => [...q, P(...line(q[0] + 6))[2]]).sort((a, b) => b[2] - a[2]);
  c.save(); c.beginPath(); c.rect(-60, -60, W + 120, H + 120); c.clip(); for (const [q, i] of seen) i < 0 ? engine(c, G, q, s1) : carriage(c, G, q, i, s1); c.restore();
  // steam: one puff for each beat of the exhaust, left where it was made, then carried by the air, rising while it is hot
  const beat = 1.07, n0 = Math.floor(s1 / beat), puffs = []; for (let i = 0; i < 74; i++) { const sm = (n0 - i) * beat, age = (s1 - sm) / SPEED; if (sm < 0 || sm > LEN + 4) continue; const o = line(Math.min(sm - 1.5, LEN + 4), 0, 3.9), id = n0 - i, e = P(o[0], o[1], o[2]), m = f / e[2], up = 3.2 * (1 - Math.exp(-age * .8)) + .28 * age, dx = 1.5 * (blown(e[0], t) - blown(e[0], t - age)) * .9, r = (.45 + 1.25 * (1 - Math.exp(-age * .55)) + .06 * age) * smooth((15.5 - age) / 9) * m; if (r > 5) puffs.push({ x: e[0] + dx * m + Math.sin(age * 1.4 + id) * .3 * m * Math.min(1, age), y: e[1] - (up + .4 * Math.sin(age * 1.1 + id * 2) * Math.min(1, age * .5)) * m, r, id, age }); } puffs.reverse();
  const PUFF = G.puff ??= [0, 1, 2].map((n) => { const v = document.createElement('canvas'); v.width = v.height = 160; const x = v.getContext('2d'), L = []; for (let i = 0; i < 70; i++) { const a = hash(i, n) * TAU, d = Math.pow(hash(i, n + 9), .6) * 46, e = Math.cos(a) * d, g = Math.sin(a) * d; L.push({ x: 80 + e, y: 80 + g, a: a + 1.57, l: 34 + 20 * hash(i, 4), w: 20 + 14 * hash(i, 5), o: e + g, ink: mixed(['#8f97b3', '#b5b4c4', '#d9cbc8', '#f0dcc8', '#fff0d6'], clamp(.5 + (e * .5 - g * .8) / 74)) }); } strokes(x, L.sort((a, b) => (b.y - b.x * .4) - (a.y - a.x * .4)), .7); return v; });
  c.save(); for (const u of puffs) { const R = u.r * 1.75; c.globalAlpha = .9 * smooth((14.5 - u.age) / 9); c.drawImage(PUFF[((u.id % 3) + 3) % 3], u.x - R, u.y - R, 2 * R, 2 * R); } c.restore();
  lay(c, plate(c, G, 'wall', (q) => parapet(q, G, 1)));
  mist(c, W, t, H * .97, 130, ['#8094aa', '#b9babb', '#ead5bf'], 40, { n: 6, size: 1.5, speed: 16 });
});

// Almanac Series No. 06: Skylight. An attic room at night under one big roof window. The moon, slow clouds and the chimneys of
// the street are all outside; somebody sits up in bed with a mug to watch them, and next door's cat has come to look in.
import { TAU, C, PALETTES, ROOM, SKIN, clamp, lerp, frac, hash, seedOf, osc, F, S, poly, circle, oval, pill, inside, blob, limb, layer, stars, crescent, halo, bars, smoke, meteor } from './scene-kit.js?v=20261019-after-hours-detail';

export const title = 'SKYLIGHT', no = 'No. 06', text = '#143258', dark = '#0a1530', audio = 'loft';
const P = PALETTES.blueNight, seed = seedOf(title);
const BOARD = '#543a5c', BEAM = '#7a5876', QUILT = '#2c7f97';

export function make(W, H) {
  const tall = clamp((1500 - W) / 400), big = 1 + .35 * tall, cx = W * .5, knee = H * lerp(.7, .735, tall), floor = H * lerp(.885, .895, tall), VY = -H * lerp(.95, 1.15, tall);
  // the ceiling leans away from us: every board line runs to one point far above the picture
  const X = (x, y) => cx + (x - cx) * (y - VY) / (knee - VY), y0 = H * .055, y1 = H * lerp(.6, .63, tall), hw = Math.min(W * lerp(.3, .43, tall), 820);
  const pane = (m) => [[X(cx - hw + m, y0), y0 + m], [X(cx + hw - m, y0), y0 + m], [X(cx + hw - m, y1), y1 - m], [X(cx - hw + m, y1), y1 - m]];
  return { W, H, tall, big, cx, knee, floor, X, y0, y1, hw, pane, s: lerp(1.12, 1.34, tall) * Math.min(1, H / 1000), moon: { x: cx + hw * lerp(.36, .28, tall), y: lerp(y0, y1, lerp(.33, .3, tall)) } };
}
function outside(c, p, t, G) {
  const { W, H, cx, hw, y0, y1, big, moon } = G;
  c.fillStyle = P.sky; c.fillRect(0, 0, W, H); P.rings.forEach((ink, i) => F(c, ink, (q) => circle(q, moon.x, moon.y, [470, 310, 180][i] * big)));
  stars(c, W, y1 * 1.05, p, seed, moon.x, moon.y, 130 * big, 150); crescent(c, C.gold, moon.x - 14 * big, moon.y, 66 * big);
  meteor(c, W, y1 * .9, t, seed + 2);
  bars(c, W, t, [[.18, lerp(y0, y1, .24), 420, 28, P.cloud[1], 9], [.24, lerp(y0, y1, .3), 250, 20, P.cloud[1], 9], [.62, lerp(y0, y1, .52), 460, 28, P.cloud[1], 14], [.9, lerp(y0, y1, .1), 340, 24, P.cloud[1], 11], [.4, lerp(y0, y1, .64), 330, 22, P.cloud[0], 12]]);
  // roofs across the street: a far row and a near row, with chimneys, dormers and a church
  const row = (y, ink, h, gap, k, lit) => { F(c, ink, (q) => { for (let i = 0; i * gap < 2 * hw + 300; i++) { const x = cx - hw - 80 + i * gap, a = h * (.55 + .6 * hash(i, k)); q.rect(x, y - a * .4, gap + 2, H); poly(q, [[x - 6, y - a * .4], [x + gap * .5, y - a], [x + gap + 6, y - a * .4]]); const ch = x + gap * (hash(i, k + 1) > .5 ? .18 : .7); q.rect(ch, y - a * 1.05, 17 * big, a * .6); q.rect(ch - 3, y - a * 1.05 - 6, 17 * big + 6, 8); } });
    F(c, C.gold, (q) => { for (let i = 0; i * gap < 2 * hw + 300; i++) for (let j = 0; j < 3; j++) if (hash(i * 5 + j, k + 2) < lit) q.rect(cx - hw - 80 + i * gap + gap * (.2 + j * .25), y - h * .1 + 6, 13 * big, 18 * big); }); };
  row(y1 - 62 * big, P.mid, 120 * big, 148 * big, 31, .5); { const x = cx - hw * .52, y = y1 - 70 * big; F(c, P.mid, (q) => { q.rect(x - 22 * big, y - 150 * big, 44 * big, 200 * big); poly(q, [[x - 30 * big, y - 146 * big], [x, y - 262 * big], [x + 30 * big, y - 146 * big]]); }); F(c, C.gold, (q) => circle(q, x, y - 112 * big, 11 * big)); }
  smoke(c, P.cloud[1], cx + hw * .62, y1 - 178 * big, t, .75 * big, -9); row(y1 + 6 * big, P.near, 108 * big, 206 * big, 47, .62);
  // the cat, on the ridge just outside: it breathes, its tail curls, it blinks and sometimes turns an ear
  const x = cx - hw * lerp(.1, .12, G.tall), y = y1 - 20 * big, k = 1.28 * big; c.save(); c.translate(x, y); c.scale(k, k); const br = 1.4 * osc(p, 9), tail = 12 * osc(p, 5), look = 3 * osc(p, 2, .3);
  F(c, P.ink, (q) => { limb(q, [[24, -8], [52, -6], [74, -14 + tail * .3], [78 + tail * .3, -40 + tail]], 13, 8); blob(q, [[-24, 6], [-27, -20], [-19, -52 - br], [0, -66 - br], [20, -50 - br], [32, -20], [30, 6]]); blob(q, [[-24 + look, -76 - br], [-20 + look, -92 - br], [0 + look, -98 - br], [20 + look, -92 - br], [24 + look, -76 - br], [14 + look, -62 - br], [-14 + look, -62 - br]]); poly(q, [[-23 + look, -84 - br], [-22 + look, -112 - br + 1.5 * osc(p, 11)], [-5 + look, -96 - br]]); poly(q, [[23 + look, -84 - br], [22 + look, -112 - br], [5 + look, -96 - br]]); q.rect(-160, 0, 1, 1); });
  const lid = clamp(Math.abs(frac(t / 6.3) - .5) * 6.3 / .3, .1, 1); F(c, C.gold, (q) => { oval(q, -9 + look * 1.3, -81 - br, 5, 5.6 * lid); oval(q, 9 + look * 1.3, -81 - br, 5, 5.6 * lid); }); F(c, P.ink, (q) => { oval(q, -9 + look * 1.6, -81 - br, 1.7, 4.4 * lid); oval(q, 9 + look * 1.6, -81 - br, 1.7, 4.4 * lid); });
  F(c, C.cream, (q) => { blob(q, [[-9, -56 - br], [0, -60 - br], [9, -56 - br], [5, -34], [0, -28], [-5, -34]]); pill(q, -17, 0, 14, 8); pill(q, 3, 0, 14, 8); }); c.restore();
}

export function paint(c, p, t, G) {
  const { W, H, tall, big, cx, knee, floor, X, y0, y1, hw, pane, s, moon } = G, R = (ink, ...a) => F(c, ink, (q) => q.rect(...a));
  // boards of the ceiling
  R(BOARD, -90, -90, W + 180, knee + 90); const bw = 118 * big;
  F(c, ROOM.woodLight, (q) => { for (let i = -22; i < 22; i++) { const x = cx + (i + .5) * bw; poly(q, [[X(x, 0) - 2, 0], [X(x, 0) + 2, 0], [x + 3, knee], [x - 3, knee]]); } for (let i = -22; i < 22; i++) for (let j = 0; j < 3; j++) { const y = knee * (.12 + .3 * j + .2 * hash(i + 40, j)), xa = X(cx + (i + .5) * bw, y), xb = X(cx + (i + 1.5) * bw, y); if (hash(i + 40, j + 5) > .45) q.rect(xa, y, xb - xa, 3); } });
  // the light the window lets in, one ink lighter, thrown across the slope and the wall
  for (const m of [-1, 1]) { const x = cx + m * (hw + 150 * big); F(c, BEAM, (q) => poly(q, [[X(x - 24, 0), 0], [X(x + 24, 0), 0], [x + 26, knee], [x - 26, knee]])); F(c, ROOM.woodLight, (q) => poly(q, [[X(x + 24, 0), 0], [X(x + 34, 0), 0], [x + 38, knee], [x + 26, knee]])); }
  // the window: frame, deep reveal, then outside
  const f = 30 * big; F(c, ROOM.wood, (q) => poly(q, pane(-f - 8))); F(c, BEAM, (q) => poly(q, pane(-f))); F(c, ROOM.woodLight, (q) => poly(q, pane(-6)));
  inside(c, (q) => poly(q, pane(0)), () => { layer(c, p, .1, () => outside(c, p, t, G));
    // glazing bars, and a flat glint on each pane
    const y = lerp(y0, y1, .5); F(c, BEAM, (q) => { poly(q, [[X(cx - 9, y0), y0], [X(cx + 9, y0), y0], [X(cx + 9, y1), y1], [X(cx - 9, y1), y1]]); q.rect(-90, y - 8 * big, W + 180, 15 * big); }); F(c, ROOM.woodLight, (q) => { q.rect(-90, y + 7 * big, W + 180, 5 * big); poly(q, [[X(cx + 9, y0), y0], [X(cx + 14, y0), y0], [X(cx + 14, y1), y1], [X(cx + 9, y1), y1]]); }); });
  F(c, C.cream, (q) => poly(q, [[X(cx - hw - f, y1 + f), y1 + f], [X(cx + hw + f, y1 + f), y1 + f], [X(cx + hw + f + 12, y1 + f), y1 + f + 13 * big], [X(cx - hw - f - 12, y1 + f), y1 + f + 13 * big]])); F(c, P.ink, (q) => { pill(q, cx - 46 * big, y1 + 6, 92 * big, 13 * big); q.rect(cx - 5 * big, y1 - 6, 10 * big, 24 * big); });
  // knee wall, a rail of books and pictures, the floor
  R(ROOM.wood, -90, knee, W + 180, H); R(BEAM, -90, knee, W + 180, 13 * big); F(c, ROOM.woodLight, (q) => { for (let i = 0; i * 96 * big < W + 180; i++) q.rect(-60 + i * 96 * big, knee + 26 * big, 78 * big, floor - knee - 40 * big); }); R(ROOM.wall, -90, floor, W + 180, H); F(c, ROOM.woodLight, (q) => { q.rect(-90, floor, W + 180, 10 * big); for (let j = 1; j < 5; j++) q.rect(-90, floor + (H - floor) * j / 4.6, W + 180, 3); });
  F(c, ROOM.fold, (q) => oval(q, cx + 60 * s, lerp(floor, H, .62), Math.min(W * .44, 660 * s), (H - floor) * .3)); F(c, ROOM.curtain, (q) => oval(q, cx + 60 * s, lerp(floor, H, .62), Math.min(W * .4, 590 * s), (H - floor) * .22));
  // a hanging plant on each side of the glass, turning a little
  for (const [x, l, k] of tall > .5 ? [[W * .045, .3, 1.05]] : [[W * .075, .34, 1.1], [W * .925, .22, .95]]) { const y = H * l, w = .03 * osc(p, 3, k); c.save(); c.translate(x, -20); c.rotate(w); c.translate(0, y); c.scale(k * big, k * big); S(c, C.cream, 2.5, (q) => { q.moveTo(0, -y); q.lineTo(0, -70); q.lineTo(-34, 0); q.moveTo(0, -70); q.lineTo(34, 0); }); F(c, C.rust, (q) => { poly(q, [[-40, -6], [40, -6], [28, 46], [-28, 46]]); q.rect(-44, -12, 88, 12); });
    for (let i = 0; i < 9; i++) { const a = (i - 4) * 15, len = 70 + 110 * hash(i, 61), d = 7 * osc(p, 4, i * .13); S(c, P.mid, 3.5, (q) => { q.moveTo(a * .5, -8); q.quadraticCurveTo(a * 1.2, 0, a * 1.15 + d * .4, len * .5); q.quadraticCurveTo(a * 1.1 + d * .6, len * .8, a * 1.1 + d, len); }); F(c, i % 2 ? QUILT : P.mid, (q) => { for (let j = 0; j < 7; j++) { const v = (j + .7) / 7, lx = a * 1.12 + d * v + (j % 2 ? 10 : -10), ly = -4 + len * v; q.moveTo(lx, ly); q.ellipse(lx, ly, 11, 7, j % 2 ? .5 : -.5, 0, TAU); } }); } F(c, QUILT, (q) => { for (let i = 0; i < 9; i++) oval(q, (i - 4) * 10, -16 - 9 * hash(i, 63), 12, 9); }); c.restore(); }
  // the bed under the window, and the one who is awake in it
  const bx = cx - lerp(610, 372, tall) * s, by = lerp(floor, H, .3); c.save(); c.translate(bx, by); c.scale(s, s); const br = 1.5 * osc(p, 8);
  F(c, P.ink, (q) => { q.rect(0, -30, 16, 34); q.rect(556, -30, 16, 34); }); F(c, C.rust, (q) => { q.moveTo(-10, -26); q.lineTo(-10, -196); q.quadraticCurveTo(8, -222, 26, -196); q.lineTo(26, -26); q.closePath(); q.moveTo(548, -26); q.lineTo(548, -118); q.quadraticCurveTo(564, -140, 580, -118); q.lineTo(580, -26); q.closePath(); q.rect(0, -58, 570, 34); });
  F(c, C.cream, (q) => { q.roundRect(22, -98, 530, 46, 14); }); F(c, C.cream, (q) => blob(q, [[28, -96], [24, -150], [46, -176], [76, -160], [92, -98]])); F(c, SHADE, (q) => blob(q, [[34, -98], [40, -128], [66, -140], [92, -98]]));
  // body: pyjama top, arms round a mug, head tipped back to the window
  F(c, C.orange, (q) => { blob(q, [[74, -88], [74, -138], [92, -174 - br], [122, -174 - br], [142, -140], [146, -88]]); });
  F(c, SKIN[1], (q) => { q.rect(100, -190 - br, 17, 22); }); c.save(); c.translate(110, -204 - br); c.rotate(-.34 + .04 * osc(p, 2)); F(c, SKIN[1], (q) => { oval(q, 3, -4, 20, 22); poly(q, [[21, -8], [31, 0], [20, 5]]); }); F(c, P.ink, (q) => { blob(q, [[-21, 14], [-25, -10], [-10, -31], [12, -30], [23, -17], [8, -15], [-1, -5], [-5, 12]]); circle(q, -21, -25, 11); }); S(c, P.ink, 2, (q) => { q.moveTo(11, -6); q.quadraticCurveTo(14, -9, 17, -7); }); c.restore();
  // the quilt over drawn-up knees, in patches
  const quilt = (q) => { q.moveTo(98, -52); q.lineTo(98, -96); q.quadraticCurveTo(140, -108, 176, -112); q.quadraticCurveTo(226, -176 - br, 262, -170 - br); q.quadraticCurveTo(300, -164, 322, -122); q.quadraticCurveTo(440, -106, 554, -100); q.lineTo(560, -30); q.quadraticCurveTo(520, -20, 480, -30); q.quadraticCurveTo(430, -20, 380, -30); q.quadraticCurveTo(330, -20, 280, -30); q.quadraticCurveTo(230, -20, 180, -30); q.quadraticCurveTo(140, -22, 98, -32); q.closePath(); };
  F(c, QUILT, quilt); inside(c, quilt, () => { [P.mid, C.gold, C.rust, P.near].forEach((ink, m) => F(c, ink, (q) => { for (let i = 0; i < 13; i++) for (let j = 0; j < 5; j++) if (Math.floor(hash(i * 5 + j, 71) * 7) === m) q.rect(98 + i * 38, -186 + j * 36, 38, 36); })); S(c, C.cream, 2, (q) => { c.setLineDash([7, 7]); for (let i = 1; i < 13; i++) { q.moveTo(98 + i * 38, -190); q.lineTo(98 + i * 38, -10); } for (let j = 1; j < 5; j++) { q.moveTo(90, -186 + j * 36); q.lineTo(566, -186 + j * 36); } }); c.setLineDash([]); });
  F(c, C.orange, (q) => { limb(q, [[126, -160 - br], [146, -130], [172, -140 - br]], 22, 15); }); F(c, SKIN[1], (q) => circle(q, 176, -142 - br, 8)); F(c, C.cream, (q) => { q.roundRect(174, -164 - br, 24, 28, 5); }); S(c, C.cream, 4, (q) => { q.moveTo(198, -158 - br); q.arc(198, -150 - br, 8, -Math.PI / 2, Math.PI / 2); });
  S(c, BEAM, 3.5, (q) => { for (const d of [0, 11]) for (let j = 0; j < 9; j++) { const v = j / 8, X2 = 181 + d + 6 * Math.sin(v * 5 - t * .9 + d) * v, Y = -170 - br - 44 * v; j ? q.lineTo(X2, Y) : q.moveTo(X2, Y); } }); c.restore();
  // right side: a telescope on its tripod, pointed up through the glass, and a stool of books with a night lamp
  { const x = cx + lerp(430, 336, tall) * s, y = lerp(floor, H, .4); c.save(); c.translate(x, y); c.scale(s, s); S(c, P.ink, 9, (q) => { q.moveTo(0, -196); q.lineTo(-58, 0); q.moveTo(0, -196); q.lineTo(6, 4); q.moveTo(0, -196); q.lineTo(64, 0); }); S(c, P.ink, 5, (q) => { q.moveTo(-28, -96); q.lineTo(32, -96); }); c.translate(0, -204); c.rotate(-2.2 + .02 * osc(p, 1)); F(c, C.cream, (q) => { q.rect(-74, -13, 150, 26); }); F(c, C.gold, (q) => { q.rect(-4, -16, 14, 32); q.rect(66, -20, 56, 40); }); F(c, C.rust, (q) => { q.rect(-94, -9, 22, 18); q.rect(118, -23, 8, 46); }); F(c, P.ink, (q) => { q.rect(-104, -7, 12, 14); circle(q, 0, 0, 12); }); c.restore(); }
  { const x = cx + lerp(690, 560, tall) * s, y = lerp(floor, H, .2); if (x < W - 20) { halo(c, P, x, y - 178 * s, 120 * s); c.save(); c.translate(x, y); c.scale(s, s); F(c, C.rust, (q) => { q.rect(-56, -74, 112, 11); q.rect(-46, -64, 9, 66); q.rect(37, -64, 9, 66); }); F(c, QUILT, (q) => q.rect(-42, -90, 78, 16)); F(c, C.cream, (q) => q.rect(-36, -104, 66, 14)); F(c, C.orange, (q) => q.rect(-40, -116, 62, 12)); F(c, P.ink, (q) => { q.rect(-13, -160, 7, 44); q.rect(-24, -121, 30, 6); }); F(c, C.gold, (q) => poly(q, [[-32, -154], [-20, -200], [2, -200], [14, -154]])); c.restore(); } }
  // slippers and a pile of open books on the rug
  c.save(); c.translate(cx + 40 * s, lerp(floor, H, .66)); c.scale(s, s); F(c, C.rust, (q) => { pill(q, -190, -14, 44, 16); pill(q, -136, -8, 44, 16); }); F(c, C.cream, (q) => { pill(q, -190, -8, 44, 6); pill(q, -136, -2, 44, 6); poly(q, [[60, -4], [112, -14], [164, -4], [156, 8], [112, 0], [68, 8]]); }); F(c, QUILT, (q) => poly(q, [[56, 4], [68, 8], [112, 0], [156, 8], [168, 4], [158, 14], [112, 6], [66, 14]])); c.restore();
}
const SHADE = '#e4c79a';
export const audit = { P, extras: [BOARD, BEAM, SHADE], hero: ({ pane }) => { const [a, , b, d] = pane(-20); return [d[0], a[1], b[0] - d[0], b[1] - a[1]]; } };

// Almanac Series No. 01: First Blossom. Spring: a cherry tree in full flower on a stream bank, a child on the swing that
// hangs from it, a bicycle against the trunk. A duck leads her ducklings along the stream and petals come down all day.
import { TAU, C, PALETTES, SKIN, clamp, lerp, frac, hash, noise, seedOf, osc, F, S, poly, circle, oval, pill, blob, limb, land, layer, sky, orb, bars, passing, bird, grass, sometimes } from './scene-kit.js?v=20261019-after-hours-detail';

export const title = 'FIRST BLOSSOM', no = 'No. 01', text = '#1d5a3c', dark = '#143024', audio = 'lavender';
const P = PALETTES.clearDay, seed = seedOf(title), n1 = noise(seed), n2 = noise(seed + 1), n3 = noise(seed + 2);
const ROSE = '#cf7389', PINK = '#e9a0ac', PALE = '#f6cfcb', BARK = '#5a3a34';
// the crown: heaps of blossom, [x, y, radius], from the shaded back to the lit top
const BACK = [[-235, -330, 74], [-150, -300, 76], [-40, -300, 84], [80, -300, 80], [180, -322, 76], [245, -350, 60], [-190, -400, 84], [190, -410, 80]];
const BODY = [[-215, -362, 66], [-130, -352, 78], [-20, -350, 86], [100, -352, 80], [195, -372, 62], [-150, -432, 82], [-50, -462, 88], [60, -466, 86], [150, -436, 74]];
const TOP = [[-225, -386, 40], [-160, -462, 54], [-60, -502, 58], [40, -506, 52], [-110, -424, 42], [-20, -468, 46], [128, -470, 42], [92, -492, 36], [-250, -356, 28], [186, -420, 28]];

export function make(W, H) {
  const tall = clamp((1500 - W) / 400), big = 1 + .35 * tall, HY = H * lerp(.55, .57, tall), s = lerp(1.06, 1.74, tall) * Math.min(1, H / 1000);
  const hill = (x) => HY - 26 - 64 * big * Math.abs(n1(x / 330)), field = (x) => HY + 30 * big - 52 * big * n2(x / 420 + 3);
  const bank = (x) => H * .735 - 40 * big * Math.exp(-(((x - W * .64) / (W * .3)) ** 2)) + 8 * n3(x / 130);
  const far = (x) => H * .795 + 10 * n1(x / 150 + 9), near = (x) => H * .93 + 12 * n2(x / 170 + 5) - 46 * big * Math.pow(clamp(1 - x / (W * .3)), 1.5) - 30 * big * Math.pow(clamp((x - W * .78) / (W * .22)), 1.4);
  const T = { x: W * lerp(.64, .56, tall), s }; T.y = bank(T.x) + 14; T.s = Math.min(s, T.y * .93 / 560);
  return { W, H, HY, tall, big, hill, field, bank, far, near, T, sun: { x: W * lerp(.25, .24, tall), y: HY * .36 } };
}

// the swing and the child on it, hung from (0, 0) with ropes of length l; a is the angle, v how fast it is going
function swing(c, a, v, l) {
  c.save(); c.rotate(a);
  S(c, C.cream, 3, (q) => { q.moveTo(-21, 0); q.lineTo(-21, l); q.moveTo(21, 0); q.lineTo(21, l); });
  c.translate(0, l); const kick = .55 + .5 * v, hip = [-6, -8], knee = [24, -9], foot = [24 + 34 * Math.sin(kick), -9 + 34 * Math.cos(kick)];
  F(c, BARK, (q) => { limb(q, [[-6, -84], [-24, -78 - 6 * v], [-40, -64 - 14 * v]], 13, 3); });                              // hair, streaming behind
  F(c, SKIN[1], (q) => { limb(q, [knee, foot], 11, 8); }); F(c, C.cream, (q) => pill(q, foot[0] - 7, foot[1] - 3, 19, 9));
  F(c, C.rust, (q) => pill(q, -30, 0, 60, 8));
  F(c, C.orange, (q) => { limb(q, [[-8, -52], hip], 21, 27); limb(q, [hip, knee], 26, 17); });
  F(c, C.cream, (q) => { limb(q, [[-8, -54], [-9, -40]], 21, 20); limb(q, [[-6, -48], [8, -36], [20, -52]], 9, 7); });
  F(c, SKIN[1], (q) => { circle(q, 21, -54, 5); q.rect(-10, -64, 9, 12); oval(q, -4, -74, 12, 13); poly(q, [[6, -77], [12, -72], [6, -69]]); });
  F(c, BARK, (q) => { blob(q, [[-17, -78], [-12, -89], [0, -91], [9, -84], [4, -81], [-5, -80], [-8, -68], [-15, -66]]); });
  c.restore();
}
function bicycle(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-.03);
  S(c, P.ink, 4.5, (q) => { circle(q, -40, -25, 24); circle(q, 42, -25, 24); });
  S(c, P.ink, 1.6, (q) => { for (const w of [-40, 42]) for (let i = 0; i < 5; i++) { const a = i * TAU / 10 + .2; q.moveTo(w - 23 * Math.cos(a), -25 - 23 * Math.sin(a)); q.lineTo(w + 23 * Math.cos(a), -25 + 23 * Math.sin(a)); } });
  S(c, '#2a7a6c', 5.5, (q) => { q.moveTo(-40, -25); q.lineTo(-2, -25); q.lineTo(-16, -66); q.lineTo(-40, -25); q.moveTo(-2, -25); q.lineTo(30, -66); q.lineTo(-14, -60); q.moveTo(42, -25); q.lineTo(28, -76); });
  S(c, P.ink, 5, (q) => { q.moveTo(-30, -74); q.lineTo(-8, -74); q.moveTo(28, -78); q.lineTo(14, -84); });
  F(c, C.rust, (q) => { poly(q, [[36, -74], [66, -74], [62, -50], [40, -50]]); }); F(c, C.cream, (q) => { for (const [a, b] of [[42, -78], [51, -82], [60, -78]]) circle(q, a, b, 6); });
  c.restore();
}
function duck(c, x, y, s, t, young) {
  c.save(); c.translate(x, y + 1.6 * Math.sin(t * 1.7 + x * .02)); c.scale(s, s);
  F(c, young ? C.gold : C.cream, (q) => { blob(q, [[-34, -10], [-26, -4], [-20, 2], [18, 2], [27, -8], [22, -18], [2, -18], [-18, -14], [-36, -20]]); limb(q, [[17, -8], [19, -24], [22, -34]], 17, 11); circle(q, 23, -36, 10); });
  F(c, young ? C.orange : '#b9c9c4', (q) => blob(q, [[-20, -9], [-6, -14], [9, -9], [2, -2], [-12, -2]]));
  F(c, C.orange, (q) => pill(q, 30, -38, 15, 6)); F(c, P.ink, (q) => circle(q, 26, -39, 2));
  c.restore(); S(c, C.cream, 2.5, (q) => { q.moveTo(x - 62 * s, y + 6); q.lineTo(x - 28 * s, y + 6); q.moveTo(x - 86 * s, y + 11); q.lineTo(x - 50 * s, y + 11); });
}

export function paint(c, p, t, G) {
  const { W, H, HY, big, hill, field, bank, far, near, T, sun } = G;
  sky(c, P, W, H, HY, sun.x, sun.y); orb(c, P, sun.x, sun.y, 78 * (.9 + .15 * G.tall));
  bars(c, W, t, [[.32, HY * .2, 420, 28, C.cream, 6], [.38, HY * .27, 240, 20, C.cream, 6], [.86, HY * .5, 330, 22, C.cream, 9], [.05, HY * .66, 300, 20, P.cloud[1], 12]]);
  sometimes(t, 34, 26, .9, seed + 1, (u, r) => { const x = -120 + u * (W + 240), y = HY * (.18 + .3 * r()); for (const [a, b] of [[0, 0], [-46, 20], [-88, -10]]) bird(c, P.ink, x + a, y + b, 1.1, t + a); });
  // far hills, then an orchard hill with rows of young trees in flower, a farmhouse and a lane
  layer(c, p, .06, () => F(c, P.far, (q) => land(q, W, H, hill)));
  layer(c, p, .14, () => {
    F(c, P.floors[0], (q) => land(q, W, H, field));
    for (let i = 0; i * 74 * big < W + 120; i++) { const x = i * 74 * big - 50 + 14 * hash(i, 3), y = field(x) + (i % 2 ? 26 : 6) * big; if (Math.abs(x - W * .3) < 90 * big) continue; F(c, BARK, (q) => q.rect(x - 2.5, y - 26 * big, 5, 28 * big)); F(c, i % 3 ? PINK : PALE, (q) => { circle(q, x, y - 38 * big, 17 * big); circle(q, x - 13 * big, y - 30 * big, 12 * big); circle(q, x + 13 * big, y - 30 * big, 12 * big); }); }
    const x = W * .3, y = field(x) + 22 * big; c.save(); c.translate(x, y); c.scale(big, big);
    F(c, C.cream, (q) => { q.rect(-46, -44, 66, 46); poly(q, [[20, 2], [20, -44], [37, -66], [54, -44], [54, 2]]); }); F(c, C.rust, (q) => { poly(q, [[-52, -42], [22, -42], [38, -70], [-38, -70]]); q.rect(-24, -86, 11, 20); }); F(c, '#8c3322', (q) => poly(q, [[22, -42], [38, -70], [58, -42], [52, -38], [38, -60], [26, -38]]));
    F(c, P.near, (q) => { q.rect(-36, -30, 12, 14); q.rect(-14, -30, 12, 14); q.rect(32, -22, 11, 24); circle(q, -58, -8, 15); circle(q, -72, -4, 11); circle(q, 66, -6, 13); }); c.restore();
  });
  // the meadow the tree stands on
  layer(c, p, .26, () => {
    F(c, P.mid, (q) => land(q, W, H, bank)); F(c, P.floors[1], (q) => land(q, W, H, (x) => bank(x) + 46 * big + 9 * n1(x / 90)));
    F(c, C.cream, (q) => { for (let i = 0; i < 70; i++) { const x = hash(i, 11) * (W + 100) - 50, y = lerp(bank(x) + 14, H * .79, hash(i, 12)); circle(q, x, y, (2 + 2.6 * hash(i, 13)) * big); } }); F(c, PINK, (q) => { for (let i = 0; i < 60; i++) { const x = T.x + (hash(i, 14) + hash(i, 15) - 1) * 330 * T.s, y = bank(x) + (10 + 34 * hash(i, 16)) * big; pill(q, x, y, 11 * big, 4 * big); } });
    const { x, y, s } = T, lean = 5 * osc(p, 3), sh = (q, k) => [q[0] + (lean + 3 * osc(p, 6 + k % 4, k * .17)) * (-q[1] / 420), q[1] + 2 * osc(p, 5, k * .23), q[2]];
    F(c, P.near, (q) => oval(q, x + 10 * s, y + 6 * s, 270 * s, 13 * s));
    c.save(); c.translate(x, y); c.scale(s, s);
    F(c, ROSE, (q) => BACK.forEach((b, k) => circle(q, ...sh(b, k))));
    F(c, BARK, (q) => { limb(q, [[-2, -16], [-14, -110], [6, -210], [2, -300]], 66, 32); limb(q, [[0, -190], [84, -272], [196, -330]], 34, 11); limb(q, [[-4, -180], [-84, -252], [-206, -290]], 34, 13); limb(q, [[-14, -14], [-46, 4], [-74, 8]], 34, 6); limb(q, [[12, -14], [42, 4], [70, 8]], 34, 6); });
    F(c, '#7a5147', (q) => { limb(q, [[-18, -14], [-26, -110], [-8, -200]], 14, 7); limb(q, [[-30, -218], [-96, -262], [-190, -290]], 7, 4); });
    F(c, PINK, (q) => BODY.forEach((b, k) => circle(q, ...sh(b, k + 9)))); F(c, PALE, (q) => TOP.forEach((b, k) => circle(q, ...sh(b, k + 20))));
    F(c, ROSE, (q) => { for (let i = 0; i < 34; i++) { const b = BODY[i % BODY.length], a = hash(i, 21) * TAU, d = b[2] * .8 * hash(i, 22); q.moveTo(0, 0); circle(q, b[0] + d * Math.cos(a), b[1] + 8 + d * Math.sin(a), 4.5); } });
    const w = TAU * t / 3.7, a = .3 * Math.sin(w) * (.85 + .15 * osc(p, 1)); c.translate(-148, -268); swing(c, a, -Math.cos(w), 196); c.restore();
    bicycle(c, x + 96 * s, y + 10 * s, s * .98);
  });
  // the stream, its far bank, and the ducks
  layer(c, p, .4, () => {
    F(c, P.near, (q) => land(q, W, H, (x) => far(x) - 9 * big)); F(c, P.water[0], (q) => land(q, W, H, far)); F(c, P.water[1], (q) => land(q, W, H, (x) => far(x) + 34 * big + 7 * Math.sin(x / 74 - t * .35))); F(c, P.water[2], (q) => land(q, W, H, (x) => far(x) + 66 * big + 8 * Math.sin(x / 96 + 2 - t * .42)));
    F(c, C.cream, (q) => passing(-t * 14, W, 130, 120, (x, i) => pill(q, x, H * .81 + (12 + 74 * hash(i, 31)) * big, (34 + 46 * hash(i, 32)) * big, 4 * big)));
    F(c, PALE, (q) => passing(-t * 18, W, 84, 60, (x, i) => oval(q, x, H * .81 + (4 + 80 * hash(i, 33)) * big, 6 * big, 3 * big)));
    const span = W + 700 * big, dx = frac(.42 + t / 210) * span - 130 * big, dy = far(W * .5) + 44 * big; duck(c, dx, dy, 1.25 * big, t); for (let i = 1; i < 5; i++) duck(c, dx - (44 + 50 * i) * big - 5 * Math.sin(t * .6 + i), dy + (i % 2 ? 7 : -3) * big, .58 * big, t, true);
  });
  // petals: each lets go of the crown, drifts down across the wind, and is gone in the grass or the water
  for (const [ink, k0] of [[PALE, 0], [PINK, 1]]) F(c, ink, (q) => { for (let i = k0; i < 74; i += 2) { const life = 13 + 9 * hash(i, 41), v = t / life + hash(i, 42), id = Math.floor(v), u = v - id, x0 = T.x + (hash(i, id + 43) - .56) * 520 * T.s, y0 = T.y - (300 + 150 * hash(i, id + 60)) * T.s, y1 = H * (.75 + .13 * hash(i, 44)), r = (5 + 4 * hash(i, 45)) * big * clamp(u * 9) * clamp((1 - u) * 12), a = t * (.7 + hash(i, 46)) + i; if (r < .3) continue; const x = x0 - u * 330 * T.s * (.4 + hash(i, 47)) + 30 * Math.sin(a), y = lerp(y0, y1, u); q.moveTo(x + r, y); q.ellipse(x, y, r, r * (.35 + .3 * Math.abs(Math.sin(a * .8))), a * .5, 0, TAU); } });
  // near bank: grass and tulips
  layer(c, p, .85, () => {
    const tulips = (x0, x1, n, k0) => { for (let i = 0; i < n; i++) { const x = lerp(x0, x1, (i + .6 * hash(i, k0)) / n), h = (74 + 66 * hash(i, k0 + 1)) * big, y = near(x) + 8, tx = x + h * (.1 * (hash(i, k0 + 2) - .5) + .045 * osc(p, 5, hash(i, k0 + 3))), ty = y - h, r = (13 + 4 * hash(i, k0 + 4)) * big, ink = [C.orange, ROSE, C.cream][i % 3];
      S(c, P.near, 4.5 * big, (q) => { q.moveTo(x, y); q.quadraticCurveTo(x, y - h * .5, tx, ty); }); F(c, P.near, (q) => { q.moveTo(x, y); q.quadraticCurveTo(x - 24 * big, y - h * .3, x - 20 * big, y - h * .62); q.quadraticCurveTo(x - 4 * big, y - h * .3, x, y); });
      F(c, ink, (q) => { q.moveTo(tx - r, ty - r * 1.3); q.quadraticCurveTo(tx - r * 1.25, ty + r * .9, tx, ty + r * .9); q.quadraticCurveTo(tx + r * 1.25, ty + r * .9, tx + r, ty - r * 1.3); q.lineTo(tx + r * .42, ty - r * .6); q.lineTo(tx, ty - r * 1.5); q.lineTo(tx - r * .42, ty - r * .6); q.closePath(); }); } };
    grass(c, P.near, -80, W + 80, (x) => near(x) + 4, p, seed + 5, 42 * big, 15); tulips(-30, W * .27, 9, 51); tulips(W * .82, W + 30, 6, 71);
    F(c, P.ink, (q) => land(q, W, H, (x) => near(x) + 18 * big)); grass(c, P.ink, -80, W + 80, (x) => near(x) + 22 * big, p, seed + 6, 36 * big, 13);
  });
}
export const audit = { P, extras: [ROSE, PINK, PALE, BARK], hero: ({ T }) => [T.x - 300 * T.s, T.y - 560 * T.s, 605 * T.s, 575 * T.s] };

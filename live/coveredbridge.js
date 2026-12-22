// Almanac Series No. 03: Covered Bridge. Autumn: a red covered bridge over a slow river, with maple hills behind it. Leaves
// come down across the whole picture and ride away on the water, geese go south, and a walker and a dog take the bridge road.
import { TAU, C, PALETTES, ACCENT, SKIN, clamp, lerp, frac, hash, noise, seedOf, osc, F, S, poly, circle, pill, inside, limb, joint, step, blob, land, layer, sky, orb, bars, passing, grass, smoke } from './scene-kit.js?v=20261019-after-hours-detail';

export const title = 'COVERED BRIDGE', no = 'No. 03', text = '#8c3322', dark = '#2c1a14', audio = 'gale';
const P = PALETTES.autumnGrey, seed = seedOf(title), n1 = noise(seed), n2 = noise(seed + 1), n3 = noise(seed + 2), [RED, DEEP] = ACCENT.red;
const WINE = '#6b2b2a', MOSS = '#5f6a3c', PINEY = '#3c4d3f', LEAVES = [C.orange, C.gold, RED, C.rust];

export function make(W, H) {
  const tall = clamp((1500 - W) / 400), big = 1 + .35 * tall, HY = H * lerp(.5, .5, tall), s = lerp(1.2, 1.44, tall) * Math.min(1, H / 1000);
  const B = { x: W * lerp(.52, .5, tall), y: H * lerp(.665, .655, tall), l: 640 };          // the bridge deck, and its length before scaling
  const hill = (x) => HY - 40 * big - 95 * big * (.5 + .5 * n1(x / 420)), wood = (x) => HY + 40 * big - 70 * big * (.5 + .5 * n2(x / 360 + 4));
  const x0 = B.x - B.l * s / 2, x1 = B.x + B.l * s / 2, river = B.y + 96 * s;
  // the two banks: level with the deck where the road meets it, then down to the river
  const bank = (x) => { const d = Math.max(x0 - x, x - x1); return d > -14 * s ? B.y + 4 * s - 10 * big * clamp(d / 300) * n3(x / 200) : lerp(B.y + 4 * s, river + 40, clamp((-d - 14 * s) / (70 * s)) ** .8); };
  const near = (x) => H * .955 + 10 * n1(x / 120 + 3) - 60 * big * Math.pow(clamp(1 - x / (W * .3)), 1.5) - 36 * big * Math.pow(clamp((x - W * .8) / (W * .2)), 1.4);
  return { W, H, HY, tall, big, s, B, x0, x1, hill, wood, bank, river, near, sun: { x: W * lerp(.78, .72, tall), y: HY * lerp(.3, .36, tall) } };
}
// a round-headed maple: shade, body and lit side
function maple(c, x, y, h, i, inks, p) {
  const w = h * .034 * osc(p, 4 + i % 3, i * .13), P0 = [[0, -.62, .27], [-.2, -.5, .2], [.2, -.5, .2], [-.13, -.76, .19], [.13, -.76, .18], [0, -.88, .14]];
  F(c, P.ink, (q) => { limb(q, [[x, y + 4], [x + w * .2, y - h * .3], [x + w * .5, y - h * .6]], h * .075, h * .03); limb(q, [[x + w * .1, y - h * .28], [x + h * .12, y - h * .45]], h * .035, h * .015); limb(q, [[x + w * .1, y - h * .24], [x - h * .12, y - h * .42]], h * .035, h * .015); });
  const at = (q, k, dx, dy) => { for (const [a, b, r] of P0) circle(q, x + h * (a + dx) + w * -b, y + h * (b + dy), h * r * k); };
  F(c, inks[1], (q) => at(q, 1, .02, .02)); inside(c, (q) => at(q, 1, .02, .02), () => F(c, inks[0], (q) => at(q, .93, .055, -.035)));
  F(c, inks[2], (q) => { for (let k = 0; k < 46; k++) { const [a, b, r] = P0[k % 6], v = hash(k, i + 60) * TAU, d = r * .82 * Math.sqrt(hash(k, i + 61)), X = x + h * (a + d * Math.cos(v)) + w * -b, Y = y + h * (b + d * Math.sin(v)); q.moveTo(X, Y); q.ellipse(X, Y, h * .019, h * .009, v, 0, TAU); } });
}
function bridge(c, G, t) {
  const { B, s } = G, L = B.l / 2; c.save(); c.translate(B.x, B.y); c.scale(s, s);
  // stone feet
  F(c, P.water[1], (q) => { poly(q, [[-L - 6, 6], [-L + 74, 6], [-L + 60, 130], [-L - 6, 130]]); poly(q, [[L + 6, 6], [L - 74, 6], [L - 60, 130], [L + 6, 130]]); }); F(c, P.water[2], (q) => { for (let j = 0; j < 6; j++) for (const m of [-1, 1]) { q.rect(m * (L - 24 - (j % 2) * 18) - 13, 16 + j * 17, 24, 9); } });
  // deck, trusses and walls
  F(c, P.ink, (q) => q.rect(-L, -4, 2 * L, 18)); F(c, C.rust, (q) => { for (let i = 0; i < 24; i++) q.rect(-L + 10 + i * 26.6, 14, 9, 9); });
  F(c, DEEP, (q) => q.rect(-L + 16, -142, 2 * L - 32, 140)); F(c, RED, (q) => { for (let i = 0; i < 38; i++) q.rect(-L + 17 + i * 16, -142, 13.4, 140); });
  // the open side: a long gap under the eaves that shows the timbers and the light coming through
  F(c, C.cream, (q) => q.rect(-L + 40, -116, 2 * L - 80, 46)); F(c, P.sky, (q) => q.rect(-L + 46, -111, 2 * L - 92, 36)); F(c, WINE, (q) => q.rect(-L + 46, -111, 2 * L - 92, 9));
  S(c, WINE, 7, (q) => { for (let i = 0; i <= 8; i++) { const x = -L + 46 + i * (2 * L - 92) / 8, x2 = x + (2 * L - 92) / 8; q.moveTo(x, -108); q.lineTo(x, -78); if (i < 8) { q.moveTo(x, i % 2 ? -108 : -78); q.lineTo(x2, i % 2 ? -78 : -108); } } });
  F(c, C.cream, (q) => { q.rect(-L + 16, -10, 2 * L - 32, 6); q.rect(-L + 14, -142, 9, 138); q.rect(L - 23, -142, 9, 138); });
  // the roof, with worn shingles, and a small vane
  F(c, P.ink, (q) => poly(q, [[-L - 22, -136], [-L + 28, -222], [L - 28, -222], [L + 22, -136]])); F(c, P.mid, (q) => poly(q, [[-L - 10, -142], [-L + 32, -217], [L - 32, -217], [L + 10, -142]]));
  inside(c, (q) => poly(q, [[-L - 4, -145], [-L + 36, -214], [L - 36, -214], [L + 4, -145]]), () => F(c, P.water[2], (q) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 17; i++) if (hash(i, j + 7) > .38) q.rect(-L + 30 - j * 9 + i * 36 + (j % 2) * 15 + (j < 1 ? 8 : 0), -205 + j * 17, 21, 3.5); }));
  F(c, P.ink, (q) => { q.rect(-L + 22, -227, 2 * L - 44, 9); q.rect(-2, -262, 4, 40); q.rect(-26, -250, 52, 4); poly(q, [[26, -257], [42, -248], [26, -239]]); poly(q, [[-12, -262], [-4, -274], [4, -272], [12, -282], [13, -266], [4, -260]]); });
  // a lantern under each gable
  for (const m of [-1, 1]) { F(c, P.ink, (q) => q.rect(m * (L - 4) - 2, -140, 4, 14)); F(c, C.gold, (q) => q.rect(m * (L - 4) - 6, -126, 12, 15)); F(c, P.ink, (q) => { q.rect(m * (L - 4) - 8, -128, 16, 3); q.rect(m * (L - 4) - 8, -112, 16, 3); }); }
  c.restore();
}
// a walker in a long coat with an umbrella folded, and a small dog that trots ahead
function walker(c, x, y, s, u) {
  c.save(); c.translate(x, y); c.scale(s, s); const hip = [0, -46], b = Math.abs(Math.sin(u * TAU)) * -1.2;
  const leg = (v, ink) => { const f = step(v, 38, 9), an = [f[0], f[1] - 6], k = joint([hip[0], hip[1] + b], an, 21, 21, -1); F(c, ink, (q) => { limb(q, [[hip[0], hip[1] + b], k, an], 11, 8); pill(q, an[0] - 5, an[1] - 1, 16, 7); }); };
  leg(u + .5, P.ink); leg(u, P.near); c.translate(0, b);
  F(c, MOSS, (q) => { blob(q, [[-11, -92], [6, -93], [12, -70], [15, -36], [-16, -35], [-14, -66]]); limb(q, [[-2, -86], [-4 - 7 * Math.sin(u * TAU), -66], [2 - 13 * Math.sin(u * TAU), -52]], 11, 8); });
  F(c, C.orange, (q) => { pill(q, -10, -99, 21, 10); limb(q, [[-8, -94], [-24, -90], [-36, -84 + 4 * Math.sin(u * TAU * 2)]], 9, 5); }); F(c, SKIN[2], (q) => { circle(q, 1, -106, 9); poly(q, [[8, -108], [14, -104], [8, -102]]); }); F(c, P.ink, (q) => { q.moveTo(-9, -107); q.arc(0, -108, 9.6, Math.PI, TAU); q.closePath(); pill(q, -10, -110, 26, 5); }); c.restore();
}
function dog(c, x, y, s, u) {
  c.save(); c.translate(x, y); c.scale(s, s);
  [[-16, .5], [13, 0], [-16, 0], [13, .5]].forEach(([hx, o], i) => { const f = step(u * 1.9 + o, 20, 5), a = [hx + f[0], f[1] - 3], k = joint([hx, -20], a, 10, 9, hx > 0 ? 1 : -1); F(c, i < 2 ? C.rust : C.cream, (q) => limb(q, [[hx, -20], k, a], 7, 4.5)); });
  F(c, C.cream, (q) => { blob(q, [[-22, -28], [-4, -31], [16, -32], [22, -24], [16, -16], [-4, -17], [-20, -17]]); limb(q, [[-20, -26], [-30, -36], [-33 + 3 * Math.sin(u * 15), -46]], 6, 3); limb(q, [[16, -27], [24, -39]], 12, 10); circle(q, 26, -41, 8); limb(q, [[28, -40], [39, -37]], 9, 6); }); F(c, P.ink, (q) => { circle(q, 41, -38, 2.4); circle(q, 29, -43, 1.5); blob(q, [[20, -48], [25, -46], [22, -35], [17, -36]]); }); F(c, C.orange, (q) => q.rect(15, -33, 11, 4)); c.restore();
}

export function paint(c, p, t, G) {
  const { W, H, HY, big, s, B, x0, x1, hill, wood, bank, river, near, sun } = G;
  sky(c, P, W, H, HY, 0, 0); orb(c, P, sun.x, sun.y, 82);
  bars(c, W, t, [[.86, HY * .2, 470, 32, P.cloud[0], 9], [.95, HY * .28, 280, 23, P.cloud[0], 9], [.14, HY * .14, 420, 30, P.cloud[1], 6], [.36, HY * .5, 380, 26, P.cloud[0], 13], [.03, HY * .56, 260, 20, P.cloud[1], 13]]);
  // geese going south
  { const span = W + 760, x = frac(.42 + t / 95) * span - 120, y = HY * .36 - 14 * Math.sin(t * .1); S(c, P.ink, 5 * big, (q) => { for (let i = -4; i <= 4; i++) { const k = Math.abs(i), gx = x - k * 42 * big, gy = y + i * 15 * big + 3 * Math.sin(t * .7 + i), f = 11 * Math.sin(t * 2.6 + i * .9) * big; q.moveTo(gx - 17 * big, gy - f); q.quadraticCurveTo(gx - 6 * big, gy - 3 * big, gx, gy); q.quadraticCurveTo(gx + 6 * big, gy - 3 * big, gx + 13 * big, gy - f); q.moveTo(gx - 6 * big, gy); q.lineTo(gx + 15 * big, gy + 1); } }); }
  // hills covered in trees, seen as round tops in autumn inks
  const canopy = (top, n, gap, r, inks, k) => { for (let j = 0; j < n; j++) for (let m = 0; m < inks.length; m++) F(c, inks[m], (q) => { for (let i = 0; i * gap < W + 160; i++) if (Math.floor(hash(i, k + j) * inks.length) === m) { const x = i * gap - 80 + (j % 2) * gap / 2, y = top(x) + j * r * .95; q.moveTo(x, y); circle(q, x, y, r * (.8 + .5 * hash(i, k + j + 40))); } }); };
  layer(c, p, .05, () => { F(c, P.far, (q) => { land(q, W, H, hill); for (let i = 0; i * 24 < W + 160; i++) { const x = i * 24 - 80; circle(q, x, hill(x) + 3, (11 + 9 * hash(i, 2)) * big); } }); });
  layer(c, p, .12, () => {
    F(c, C.rust, (q) => land(q, W, H, wood)); canopy(wood, 4, 34 * big, 23 * big, [C.rust, C.orange, WINE, C.rust, P.floors[0]], 60);
    F(c, PINEY, (q) => { for (let i = 0; i < 12; i++) { const x = hash(i, 90) * W, y = wood(x) + (20 + 50 * hash(i, 91)) * big, h = (70 + 40 * hash(i, 92)) * big; poly(q, [[x - h * .2, y], [x + h * .2, y], [x, y - h]]); } });
    const cx = W * lerp(.16, .13, G.tall), cy = wood(cx) + 66 * big; c.save(); c.translate(cx, cy); c.scale(big, big); F(c, C.cream, (q) => q.rect(-36, -36, 72, 40)); F(c, P.ink, (q) => { poly(q, [[-46, -34], [-28, -62], [28, -62], [46, -34]]); q.rect(12, -80, 11, 22); q.rect(-6, -20, 14, 24); }); F(c, C.gold, (q) => { q.rect(-27, -24, 13, 13); q.rect(16, -24, 13, 13); }); c.restore(); smoke(c, P.cloud[0], cx + 17 * big, cy - 80 * big, t, .55 * big, 10);
  });
  // river, then the banks and what stands on them
  layer(c, p, .24, () => {
    F(c, P.floors[1], (q) => land(q, W, H, (x) => B.y - 40 * big + 10 * n2(x / 140))); canopy((x) => B.y - 66 * big + 8 * n2(x / 90), 2, 40 * big, 24 * big, [P.floors[2], C.rust, P.floors[1]], 110);
    const D = H * .98 - river;
    F(c, P.water[0], (q) => q.rect(-90, B.y + 40 * s, W + 180, H));
    // the bridge lies in the water too, broken into bars
    F(c, WINE, (q) => { for (let j = 0; j < 7; j++) { const w = B.l * s * (.94 - .07 * j) * (1 + .03 * osc(p, 6, j * .2)); pill(q, B.x - w / 2 + 6 * osc(p, 3, j * .31), river + (8 + j * 17) * s, w, (12 - j) * s); } });
    for (const [dy, ink, l, v] of [[.24, P.water[1], 120, .4], [.42, P.water[2], 170, .5], [.63, P.water[1], 220, .6], [.84, P.water[0], 260, .7]]) F(c, ink, (q) => land(q, W, H, (x) => river + dy * D + 7 * Math.sin((x - t * 22 * v) / l * TAU / 2)));
    F(c, P.cloud[0], (q) => passing(-t * 16, W, 120, 130, (x, i) => pill(q, x, river + 8 + hash(i, 31) * D, (30 + 60 * hash(i, 32)) * big, 4 * big)));
    LEAVES.forEach((ink, m) => F(c, ink, (q) => passing(-t * 20 - m * 5117, W, 150, 60, (x, i) => { const y = river + 8 + hash(i, 35 + m) * D; q.moveTo(x, y); q.ellipse(x, y, 8 * big, 4 * big, .4 * Math.sin(t * .5 + i), 0, TAU); })));
    const right = Math.max(x1 + 130 * s, W * .9), left = Math.min(x0 - 120 * s, W * .1);
    maple(c, left - 60 * s, B.y + 6, 400 * s, 1, [C.orange, C.rust, C.gold], p); maple(c, right + 40 * s, B.y + 6, 440 * s, 2, [RED, DEEP, C.orange], p);
    // the bridge road: a walker and a dog go in at one end and come out at the other
    { const k = .92 * s, v = 40 * s, span = W + 420 * s, x = frac(.06 + t * v / span) * span - 210 * s, y = (q) => bank(clamp(q, -90, W + 90) < x0 ? Math.min(q, x0 - 20 * s) : q > x1 ? Math.max(q, x1 + 20 * s) : -90) + 7 * s, u = x / (63.33 * k); if (x < x0 + 90 * s || x > x1 - 60 * s) { walker(c, x, y(x), k, u); } const e = x + 84 * s; if (e < x0 + 90 * s || e > x1 - 60 * s) dog(c, e, y(e), k * .92, e / (63.33 * k * .92)); }
    bridge(c, G, t);
    F(c, P.floors[0], (q) => { q.moveTo(-90, H); for (let x = -90; x <= x0 + 80 * s; x += 6) q.lineTo(x, bank(x)); q.lineTo(x0 + 70 * s, river + 44); q.lineTo(-90, river + 60 * s); q.closePath(); q.moveTo(W + 90, H); q.lineTo(W + 90, river + 60 * s); q.lineTo(x1 - 70 * s, river + 44); for (let x = x1 - 80 * s; x <= W + 90; x += 6) q.lineTo(x, bank(x)); q.closePath(); });
    F(c, P.floors[1], (q) => { q.moveTo(-90, river + 60 * s); q.lineTo(-90, river + 40 * s); q.quadraticCurveTo(x0 * .5, river + 22 * s, x0 + 52 * s, river + 18); q.lineTo(x0 + 70 * s, river + 44); q.closePath(); q.moveTo(W + 90, river + 60 * s); q.lineTo(W + 90, river + 40 * s); q.quadraticCurveTo(lerp(x1, W, .5), river + 22 * s, x1 - 52 * s, river + 18); q.lineTo(x1 - 70 * s, river + 44); q.closePath(); });
    LEAVES.forEach((ink, m) => F(c, m === 1 ? P.floors[2] : ink, (q) => { for (let i = 0; i < 60; i++) { const x = hash(i, m + 120) * W; if (x > x0 - 6 * s && x < x1 + 6 * s) continue; const y = B.y + (22 + 74 * hash(i, m + 130)) * s; q.moveTo(x, y); q.ellipse(x, y, 7 * big, 3.2 * big, hash(i, m) - .5, 0, TAU); } }));
    F(c, P.floors[2], (q) => { for (let i = 0; i < 40; i++) { const x = hash(i, 140) * W; if (x > x0 && x < x1) continue; const y = B.y + (30 + 60 * hash(i, 141)) * s, h = 17 * big; for (const d of [-7, 0, 7]) poly(q, [[x + d - 3, y], [x + d + 3, y], [x + d * 2.1, y - h]]); } });
  });
  // leaves coming down, each on its own slow curl
  LEAVES.forEach((ink, m) => F(c, ink, (q) => { for (let i = m; i < 64; i += 4) { const near = i % 3 === 0, life = (near ? 13 : 19) + 6 * hash(i, 151), v = t / life + hash(i, 152), id = Math.floor(v), u = v - id, a = t * (.5 + .6 * hash(i, 153)) + i, r = (near ? 12 : 7.5) * big, x = hash(i, id + 154) * (W + 500) - 420 + u * 380 + 34 * Math.sin(a), y = -30 + u * (H + 60), g = a * .7; const ux = Math.cos(g), uy = Math.sin(g), w = r * (.28 + .3 * Math.abs(Math.sin(a * .9))); q.moveTo(x - ux * r, y - uy * r); q.quadraticCurveTo(x - uy * w * 1.6, y + ux * w * 1.6, x + ux * r, y + uy * r); q.quadraticCurveTo(x + uy * w * 1.6, y - ux * w * 1.6, x - ux * r, y - uy * r); } }));
  // the near bank: rushes and tall grass
  layer(c, p, .85, () => {
    const rush = (x, i) => { const h = (120 + 110 * hash(i, 161)) * big, y = near(x) + 14, w = h * (.06 * osc(p, 4, hash(i, 162)) + .05), tx = x + w, ty = y - h; S(c, P.ink, 4 * big, (q) => { q.moveTo(x, y); q.quadraticCurveTo(x, y - h * .5, tx, ty); }); F(c, P.near, (q) => limb(q, [[tx - w * .12, ty + 34 * big], [tx, ty]], 13 * big, 12 * big)); };
    for (let i = 0; i < 11; i++) rush(lerp(-10, W * .2, i / 11) + 12 * hash(i, 163), i); for (let i = 20; i < 27; i++) rush(lerp(W * .86, W + 10, (i - 20) / 7) + 12 * hash(i, 163), i);
    F(c, P.ink, (q) => land(q, W, H, near)); grass(c, P.ink, -80, W + 80, near, p, seed + 5, 66 * big, 12);
  });
}
export const audit = { P, extras: [WINE, MOSS, PINEY], hero: ({ B, s }) => [B.x - (B.l / 2 + 22) * s, B.y - 284 * s, (B.l + 44) * s, 414 * s] };

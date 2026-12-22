// Almanac Series No. 04: Skating Pond. Winter: dusk on a frozen pond. A band plays in a lit, snow-capped bandstand while
// skaters go round and round in front of it under strings of lamps, and snow comes down over the village behind.
import { TAU, C, PALETTES, ACCENT, SKIN, clamp, lerp, hash, noise, seedOf, osc, F, S, poly, circle, oval, pill, pine, inside, limb, joint, blob, land, layer, sky, orb, stars, bars, halo, snow, smoke, glints } from './scene-kit.js?v=20261019-after-hours-detail';

export const title = 'SKATING POND', no = 'No. 04', text = '#34316b', dark = '#151433', audio = 'snowfall';
const P = PALETTES.snowDusk, seed = seedOf(title), n1 = noise(seed), n2 = noise(seed + 1), [RED, DEEP] = ACCENT.red, [ICE, SNOW, WHITE] = P.floors;
const GLOW = '#f7d48a', TEAL = '#2f7f8c', SHEEN = '#b6cbe3';
const COATS = [RED, C.orange, TEAL, C.gold, C.rust, P.cloud[1], RED, TEAL, C.orange];

export function make(W, H) {
  const tall = clamp((1500 - W) / 400), big = 1 + .35 * tall, HY = H * lerp(.54, .53, tall), s = lerp(1.22, 1.66, tall) * Math.min(1, H / 1000);
  const hill = (x) => HY - 30 * big - 80 * big * (.5 + .5 * n1(x / 380)), rise = (x) => HY + 18 * big - 40 * big * (.5 + .5 * n2(x / 420));
  const pond = { x: W * .5, y: H * lerp(.765, .77, tall), rx: W * lerp(.47, .6, tall), ry: H * lerp(.125, .13, tall) };
  const near = (x) => H * .965 + 8 * n1(x / 120 + 4) - 44 * big * Math.pow(clamp(1 - x / (W * .28)), 1.4) - 40 * big * Math.pow(clamp((x - W * .74) / (W * .26)), 1.4);
  return { W, H, HY, tall, big, s, hill, rise, pond, near, stand: { x: W * lerp(.5, .5, tall), y: pond.y - pond.ry + 4 }, moon: { x: W * lerp(.8, .78, tall), y: HY * lerp(.24, .26, tall) } };
}
// someone on skates, facing right: one leg carries, the other pushes out behind, and they change over. u counts strides.
function skater(c, x, y, s, sx, u, i) {
  c.save(); c.translate(x, y); c.scale(s * sx, s); const a = Math.sin(u * TAU), coat = COATS[i % 9], hat = COATS[(i + 4) % 9], skirt = i % 3 === 0, hip = [0, -47], b = 1.5 * Math.cos(u * TAU * 2);
  F(c, ICE, (q) => oval(q, 0, 3, 30, 3.5));
  const leg = (k, ink) => { const g = smooth3((k + 1) / 2), f = [lerp(9, -31, g), -lerp(0, 9, g * g)], an = [f[0], f[1] - 9], kn = joint([hip[0], hip[1] + b], an, 22, 22, -1); F(c, ink, (q) => { limb(q, [[hip[0], hip[1] + b], kn, an], 13, 9); }); F(c, C.cream, (q) => pill(q, an[0] - 6, an[1] - 3, 17, 10)); F(c, P.ink, (q) => q.rect(an[0] - 8, an[1] + 7, 23, 2.6)); };
  leg(-a, P.ink); leg(a, P.near); c.translate(0, b); c.rotate(.13);
  const arm = (k, ink) => { const h = [k * 25, -62 + 5 * Math.abs(k)]; F(c, ink, (q) => limb(q, [[2, -86], [k * 13, -73], h], 11, 8)); F(c, hat, (q) => circle(q, h[0], h[1], 5.5)); };
  arm(-a * .8 - .3, coat === RED ? DEEP : coat);
  F(c, coat, (q) => { blob(q, skirt ? [[-9, -93], [9, -93], [12, -72], [23, -42], [-22, -40], [-12, -68]] : [[-10, -93], [9, -93], [13, -70], [12, -46], [-12, -46], [-12, -70]]); });
  F(c, hat, (q) => { const w = 5 * Math.sin(u * TAU * 1.7 + i); limb(q, [[-4, -93], [-20, -92 + w * .4], [-38, -88 + w]], 9, 6); pill(q, -10, -99, 20, 10); });
  arm(a * .8 + .3, coat);
  F(c, SKIN[i % 4], (q) => { circle(q, 1, -107, 9.5); poly(q, [[9, -110], [14.5, -105], [9, -102]]); }); F(c, hat, (q) => { q.moveTo(-10, -108); q.arc(0, -109, 10.4, Math.PI, TAU); q.closePath(); pill(q, -11, -112, 23, 6); circle(q, -2, -122, 4.5); }); c.restore();
}
const smooth3 = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
function bandstand(c, x, y, s, t, p) {
  c.save(); c.translate(x, y); c.scale(s, s);
  F(c, C.rust, (q) => poly(q, [[-128, -206], [128, -206], [128, -36], [-128, -36]])); F(c, C.gold, (q) => q.rect(-112, -190, 224, 150)); F(c, GLOW, (q) => { q.moveTo(-86, -40); q.quadraticCurveTo(-80, -176, 0, -178); q.quadraticCurveTo(80, -176, 86, -40); q.closePath(); });
  // the band: a fiddle, a double bass and a horn
  const man = (mx, k, coat, sk, draw) => { const b = 1.6 * Math.sin(t * 2.2 + k * 2); c.save(); c.translate(mx, -38 + b * .3); c.rotate(.02 * Math.sin(t * 1.1 + k)); F(c, P.near, (q) => { q.rect(-9, -34, 7, 36); q.rect(3, -34, 7, 36); }); F(c, coat, (q) => blob(q, [[-11, -74], [10, -74], [13, -50], [12, -30], [-12, -30], [-13, -52]])); F(c, SKIN[sk], (q) => circle(q, 0, -84 + b * .4, 9)); F(c, P.ink, (q) => { q.rect(-8, -101, 16, 10); q.rect(-12, -92, 24, 4); }); draw(); c.restore(); };
  man(-58, 0, RED, 0, () => { const w = 9 * Math.sin(t * 2.6); F(c, C.rust, (q) => limb(q, [[4, -74], [24, -72]], 11, 6)); S(c, P.ink, 2.2, (q) => { q.moveTo(8 + w * .6, -90 + w * .5); q.lineTo(26 + w * .6, -58 + w * .5); }); F(c, DEEP, (q) => { limb(q, [[8, -66], [18, -58], [20 + w * .4, -66 + w * .5]], 8, 6); }); });
  man(14, 1, P.mid, 2, () => { const w = 7 * Math.sin(t * 2.2 + 1); F(c, DEEP, (q) => { blob(q, [[-30, -10], [-34, -28], [-27, -40], [-29, -54], [-20, -61], [-12, -54], [-14, -40], [-6, -28], [-10, -10], [-20, -3]]); q.rect(-22, -98, 4, 40); }); F(c, P.mid, (q) => { limb(q, [[-6, -68], [-16, -76], [-20, -84]], 8, 6); limb(q, [[-4, -64], [2, -48], [-16 + w * .5, -38]], 8, 6); }); S(c, P.ink, 2, (q) => { q.moveTo(-34 + w, -39); q.lineTo(-2 + w, -36); }); });
  man(68, 2, TEAL, 1, () => { F(c, C.cream, (q) => { limb(q, [[-7, -80], [-24, -76]], 4, 4); poly(q, [[-22, -78], [-38, -86], [-38, -64], [-22, -73]]); }); F(c, TEAL, (q) => limb(q, [[-4, -66], [-14, -62], [-17, -74]], 8, 6)); });
  // rail, posts and steps
  F(c, P.ink, (q) => { q.rect(-128, -76, 88, 6); q.rect(40, -76, 88, 6); for (let i = 0; i < 9; i++) { q.rect(-120 + i * 10, -72, 3, 34); q.rect(44 + i * 10, -72, 3, 34); } });
  F(c, P.ink, (q) => { for (const a of [-128, -46, 38, 120]) q.rect(a, -206, 9, 170); }); F(c, P.ink, (q) => { for (const a of [-124, -42, 42, 124]) { poly(q, [[a - 22, -200], [a + 22, -200], [a + 4, -176], [a - 4, -176]]); } });
  F(c, P.near, (q) => { q.rect(-146, -40, 292, 44); }); F(c, P.cloud[1], (q) => { for (let i = 0; i < 12; i++) if (Math.abs(i - 5.5) > 1.6) q.rect(-138 + i * 24, -28, 14, 24); }); F(c, SNOW, (q) => { q.rect(-46, -26, 92, 10); q.rect(-54, -12, 108, 18); }); F(c, WHITE, (q) => { pill(q, -152, -46, 110, 12); pill(q, 42, -46, 110, 12); pill(q, -48, -30, 96, 8); pill(q, -57, -15, 114, 9); });
  // roof, snow and finial
  F(c, P.ink, (q) => poly(q, [[-166, -204], [-60, -270], [60, -270], [166, -204]])); F(c, P.near, (q) => { q.rect(-50, -300, 100, 32); }); F(c, C.gold, (q) => { for (let i = 0; i < 5; i++) q.rect(-43 + i * 18, -294, 12, 20); }); F(c, P.ink, (q) => { poly(q, [[-68, -298], [0, -346], [68, -298]]); q.rect(-2.5, -384, 5, 44); }); F(c, C.gold, (q) => { circle(q, 0, -384, 7); });
  F(c, WHITE, (q) => { q.moveTo(-170, -208); q.quadraticCurveTo(-112, -254, -56, -276); q.lineTo(56, -276); q.quadraticCurveTo(112, -254, 170, -208); for (let i = 0; i < 8; i++) { const a = 170 - i * 42.5; q.quadraticCurveTo(a - 21, -208 - (i % 2 ? 30 : 16), a - 42.5, -208 - (i < 7 ? (i % 2 ? 6 : 12) : 0)); } q.closePath(); });
  F(c, WHITE, (q) => { q.moveTo(-70, -299); q.quadraticCurveTo(-30, -336, 0, -350); q.quadraticCurveTo(30, -336, 70, -299); q.quadraticCurveTo(46, -318, 24, -308); q.quadraticCurveTo(0, -322, -24, -308); q.quadraticCurveTo(-46, -318, -70, -299); q.closePath(); });
  F(c, C.gold, (q) => { for (let i = 0; i < 15; i++) circle(q, -154 + i * 22, -196 + (i % 2) * 5, 4.6 + .8 * osc(p, 7 + i % 4, i * .21)); }); c.restore();
}
const snowPine = (c, x, y, h, i) => { F(c, P.near, (q) => pine(q, x, y, h, h * .5)); F(c, SNOW, (q) => { for (let k = 0; k < 4; k++) { const v = k / 4.4, ty = y - h * (1 - v * .82), w = h * .055 * (k + 1.1), d = h * .1; poly(q, [[x, ty - (k ? 0 : 3)], [x + w, ty + d], [x + w * .45, ty + d * .78], [x + w * .1, ty + d * 1.15], [x - w * .5, ty + d * .74], [x - w * .8, ty + d * .9]]); } }); };

export function paint(c, p, t, G) {
  const { W, H, HY, big, s, hill, rise, pond, near, stand, moon } = G;
  sky(c, P, W, H, HY, 0, 0); stars(c, W, HY * .7, p, seed, moon.x, moon.y, 150, 90); orb(c, P, moon.x, moon.y, 66 * big);
  bars(c, W, t, [[.2, HY * .2, 420, 28, P.cloud[1], 5], [.27, HY * .26, 250, 20, P.cloud[1], 5], [.74, HY * .4, 360, 24, P.cloud[1], 8], [.02, HY * .5, 300, 22, P.cloud[0], 7]]);
  layer(c, p, .05, () => { F(c, P.far, (q) => { land(q, W, H, hill); for (let i = 0; i * 26 < W + 160; i++) { const x = i * 26 - 80; if (hash(i, 4) > .3) pine(q, x, hill(x) + 6, (26 + 26 * hash(i, 5)) * big, (17 + 10 * hash(i, 6)) * big); } }); });
  // the village along the shore
  layer(c, p, .12, () => {
    F(c, ICE, (q) => land(q, W, H, rise)); const step = 158 * big; for (let i = 0; i * step < W + 200; i++) { const x = i * step - 50 + 26 * hash(i, 11), y = rise(x) + 20 * big, w = (70 + 26 * hash(i, 12)) * big, h = (50 + 34 * hash(i, 13)) * big, r = w * .52; if (Math.abs(x + w / 2 - stand.x) < 190 * s) continue;
      F(c, [P.mid, P.near][i % 2], (q) => { q.rect(x, y - h, w, h + 10); poly(q, [[x, y - h], [x + w / 2, y - h - r], [x + w, y - h]]); q.rect(x + w * .7, y - h - r * 1.05, 10 * big, r); });
      F(c, WHITE, (q) => { const e = 9 * big; poly(q, [[x - e, y - h + 3], [x + w / 2, y - h - r - e], [x + w + e, y - h + 3], [x + w + e, y - h - 5 * big], [x + w / 2, y - h - r - e * 2], [x - e, y - h - 5 * big]]); pill(q, x + w * .7 - 2, y - h - r * 1.05 - 4, 10 * big + 4, 7 * big); });
      F(c, C.gold, (q) => { for (let k = 0; k < 6; k++) if (hash(i * 7 + k, 14) > .28) q.rect(x + w * (.14 + (k % 3) * .28), y - h * .84 + (k > 2 ? h * .44 : 0), w * .17, h * .24); }); F(c, C.orange, (q) => q.rect(x + w * .42, y - h - r * .42, w * .16, r * .3)); if (i % 3 === 1) smoke(c, P.cloud[1], x + w * .7 + 5 * big, y - h - r * 1.1, t + i * 3, .6 * big, 9); }
  });
  // snowy shore, pines, the bandstand and its light
  layer(c, p, .22, () => {
    F(c, SNOW, (q) => land(q, W, H, (x) => pond.y - pond.ry - 40 * big + 12 * n2(x / 160))); halo(c, P, stand.x, stand.y - 130 * s, 300 * s);
    F(c, SNOW, (q) => land(q, W, H, (x) => pond.y - pond.ry - 10 * big + 8 * n2(x / 130 + 7)));
    for (const [fx, h, dy] of G.tall > .5 ? [[.02, 330, 10], [.13, 230, 4], [.9, 270, 6], [1, 350, 14]] : [[.02, 330, 34], [.1, 240, 12], [.185, 300, 8], [.26, 190, -4], [.75, 210, -4], [.82, 310, 8], [.91, 240, 14], [.985, 350, 34]]) snowPine(c, W * fx, pond.y - pond.ry + dy * big, h * big, fx);
    F(c, WHITE, (q) => land(q, W, H, (x) => pond.y - pond.ry * .72 + 6 * n1(x / 90) - 24 * big * Math.pow(Math.abs(x / W - .5) * 2, 2)));
    bandstand(c, stand.x, stand.y + 16 * s, s, t, p);
    F(c, ICE, (q) => oval(q, pond.x, pond.y, pond.rx, pond.ry)); inside(c, (q) => oval(q, pond.x, pond.y, pond.rx, pond.ry), () => { F(c, SHEEN, (q) => oval(q, pond.x, pond.y + pond.ry * .2, pond.rx * .97, pond.ry * .86)); F(c, ICE, (q) => { for (let i = 0; i < 9; i++) pill(q, pond.x + (hash(i, 21) - .5) * pond.rx * 1.8, pond.y + (hash(i, 22) - .3) * pond.ry * 1.5, (120 + 160 * hash(i, 23)) * big, 9 * big); });
      S(c, WHITE, 2.4, (q) => { for (let i = 0; i < 20; i++) { const x = pond.x + (hash(i, 24) - .5) * pond.rx * 1.7, y = pond.y + (hash(i, 25) - .5) * pond.ry * 1.6, r = (50 + 80 * hash(i, 26)) * big, a = hash(i, 27) * 5; q.moveTo(x + r * Math.cos(a), y + r * .22 * Math.sin(a)); q.ellipse(x, y, r, r * .22, 0, a, a + 1.1); } });
      glints(c, stand.x, pond.y - pond.ry, pond.y + pond.ry * .7, p, GLOW, 1.7 * s, 11); });
    // lamps on poles with strings of lights between them and the roof
    const poles = [[pond.x - pond.rx * lerp(.8, .7, G.tall), pond.y - pond.ry * .52], [pond.x + pond.rx * lerp(.8, .7, G.tall), pond.y - pond.ry * .52]], ph = 250 * s, top = [stand.x, stand.y + 16 * s - 372 * s]; F(c, P.ink, (q) => { for (const [x, y] of poles) { q.rect(x - 4 * s, y - ph, 8 * s, ph); q.rect(x - 9 * s, y - 14 * s, 18 * s, 15 * s); } }); F(c, WHITE, (q) => { for (const [x, y] of poles) { oval(q, x, y + 2, 26 * s, 7 * s); pill(q, x - 10 * s, y - ph - 6 * s, 20 * s, 9 * s); } });
    for (const [x, y] of poles) { const at = (u) => [lerp(x, top[0], u), lerp(y - ph, top[1], u) + 200 * s * u * (1 - u) + 3 * osc(p, 5, u)]; S(c, P.ink, 2.4, (q) => { for (let i = 0; i <= 24; i++) q[i ? 'lineTo' : 'moveTo'](...at(i / 24)); }); [C.gold, C.orange, C.cream].forEach((ink, m) => F(c, ink, (q) => { for (let i = 1 + m; i < 16; i += 3) { const [a, b] = at(i / 16); oval(q, a, b + 8 * s, 5.5 * s, 7.5 * s); } })); }
    // skaters, the far ones first
    const n = G.tall > .5 ? 7 : 9, crowd = []; for (let i = 0; i < n; i++) { const lane = [.86, .58, .8, .42, .7][i % 5], w = (.085 + .03 * hash(i, 31)) * (i % 5 === 1 || i % 5 === 3 ? -1 : 1), a = i * TAU / n * 1.0 + .5 * hash(i, 32) + t * w + .1 * Math.sin(t * .2 + i); crowd.push([pond.x + Math.min(pond.rx, W * .47) * lane * Math.cos(a), pond.y + pond.ry * (.12 + .74 * lane * Math.sin(a)), -Math.sin(a) * Math.sign(w), i]); }
    crowd.sort((a, b) => a[1] - b[1]); for (const [x, y, d, i] of crowd) skater(c, x, y, s * (i === 5 ? .62 : .8) * lerp(.82, 1.14, (y - pond.y + pond.ry) / (2 * pond.ry)), Math.tanh(d * 5), t * (.26 + .06 * hash(i, 33)) + hash(i, 34), i);
  });
  snow(c, W, H, t);
  // near bank: drifts, a bench with somebody's boots, and bare twigs
  layer(c, p, .85, () => {
    F(c, WHITE, (q) => land(q, W, H, (x) => near(x) - 26 * big)); F(c, SNOW, (q) => land(q, W, H, (x) => near(x) + 4 * big));
    const bx = W * lerp(.8, .74, G.tall), by = near(bx) - 14 * big; c.save(); c.translate(bx, by); c.scale(1.35 * big, 1.35 * big); F(c, P.ink, (q) => { q.rect(-78, -40, 8, 42); q.rect(70, -40, 8, 42); q.rect(-84, -44, 168, 9); q.rect(-78, -86, 7, 46); q.rect(71, -86, 7, 46); q.rect(-84, -84, 168, 9); q.rect(-84, -68, 168, 8); }); F(c, WHITE, (q) => { pill(q, -86, -92, 172, 11); pill(q, -86, -51, 104, 10); });
    F(c, C.rust, (q) => { for (const d of [0, 19]) { q.rect(34 + d, -68, 11, 24); pill(q, 34 + d, -53, 19, 10); } }); F(c, C.orange, (q) => { limb(q, [[-52, -86], [-50, -60], [-54, -30]], 15, 14); limb(q, [[-40, -86], [-36, -66], [-34, -48]], 15, 13); pill(q, -60, -93, 32, 13); }); c.restore();
    S(c, P.ink, 5 * big, (q) => { for (const [x0, k] of [[W * .03, 1], [W * .075, .8], [W * .12, .6]]) { const y = near(x0), h = 190 * big * k, w = 6 * osc(p, 4, k); q.moveTo(x0, y); q.quadraticCurveTo(x0 + 6, y - h * .5, x0 + 22 * k + w, y - h); for (const [u, d] of [[.35, -1], [.5, 1], [.65, -1], [.8, 1]]) { q.moveTo(x0 + 8 * u + w * u, y - h * u); q.lineTo(x0 + 8 * u + w + d * 46 * k * (1.2 - u), y - h * (u + .17)); } } }); F(c, RED, (q) => { for (const [x0, k] of [[W * .03, 1], [W * .075, .8], [W * .12, .6]]) for (const [u, d] of [[.35, -1], [.5, 1], [.65, -1], [.8, 1]]) { const y = near(x0), h = 190 * big * k, w = 6 * osc(p, 4, k); circle(q, x0 + 8 * u + w + d * 46 * k * (1.2 - u), y - h * (u + .17), 7 * big); circle(q, x0 + 8 * u + w * .8 + d * 26 * k * (1.2 - u), y - h * (u + .12), 5.5 * big); } });
  });
}
export const audit = { P, extras: [GLOW, TEAL, SHEEN], hero: ({ stand, s }) => [stand.x - 172 * s, stand.y - 376 * s, 344 * s, 396 * s] };

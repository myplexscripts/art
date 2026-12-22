// Cutlight: the drawing engine of the Almanac series. A picture is cut, not assembled: every form is built from tapered
// marks that follow its surface, and one light decides the tone of each. Everything stands in one wind and one perspective.
// STYLE.md explains how to use it.
export const TAU = Math.PI * 2, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t, frac = (x) => x - Math.floor(x);
export const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const rng = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const hash = (i, k = 0) => { let h = Math.imul(i ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(k + 1, 0xc2b2ae35); h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; return (h >>> 0) / 4294967296; };
export const noise = (seed) => { const r = rng(seed), v = Array.from({ length: 256 }, () => r() * 2 - 1); return (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(v[i & 255], v[(i + 1) & 255], u); }; };
export const noise2 = (seed) => { const at = (i, j) => hash(i * 7919 + j, seed) * 2 - 1; return (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j); return lerp(lerp(at(i, j), at(i + 1, j), u), lerp(at(i, j + 1), at(i + 1, j + 1), u), v); }; };

// ===== MARKS =====
export const F = (c, ink, build) => { c.beginPath(); build(c); c.fillStyle = ink; c.fill(); };
export const S = (c, ink, width, build) => { c.beginPath(); build(c); c.strokeStyle = ink; c.lineWidth = width; c.lineCap = c.lineJoin = 'round'; c.stroke(); };
export const poly = (c, pts) => { c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); };
export const circle = (c, x, y, r) => { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); };
export const oval = (c, x, y, rx, ry, a = 0) => { c.moveTo(x + rx * Math.cos(a), y + rx * Math.sin(a)); c.ellipse(x, y, rx, ry, a, 0, TAU); };
export const inside = (c, shape, draw) => { c.save(); c.beginPath(); shape(c); c.clip(); draw(); c.restore(); };
// the cut mark: a sliver, sharp at both ends, l long and w wide, centred on (x, y) and lying along angle a. bend bows it.
export const cut = (c, x, y, a, l, w, bend = 0) => { const u = Math.cos(a) * l / 2, v = Math.sin(a) * l / 2, nx = -Math.sin(a), ny = Math.cos(a); c.moveTo(x - u, y - v); c.quadraticCurveTo(x + nx * (bend + w), y + ny * (bend + w), x + u, y + v); c.quadraticCurveTo(x + nx * (bend - w), y + ny * (bend - w), x - u, y - v); };
// a sliver from one point to another
export const slit = (c, x0, y0, x1, y1, w, bend = 0) => cut(c, (x0 + x1) / 2, (y0 + y1) / 2, Math.atan2(y1 - y0, x1 - x0), Math.hypot(x1 - x0, y1 - y0), w, bend);
// a tapered stem through points
export const limb = (c, pts, w0, w1) => { const n = pts.length, L = [], R = []; for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = lerp(w0, w1, i / (n - 1)) / 2, nx = -(b[1] - a[1]) / l * w, ny = (b[0] - a[0]) / l * w; L.push([pts[i][0] + nx, pts[i][1] + ny]); R.unshift([pts[i][0] - nx, pts[i][1] - ny]); } poly(c, [...R, ...L].reverse()); circle(c, pts[0][0], pts[0][1], w0 / 2); circle(c, pts[n - 1][0], pts[n - 1][1], w1 / 2); };
// a smooth closed form through points
export const form = (c, p) => { const n = p.length; c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const b = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + b[0]) / 2, (p[i][1] + b[1]) / 2); } c.closePath(); };
// a hand-cut edge: the same outline with its long sides nicked a little
export const hewn = (pts, amp = 2, step = 26, seed = 1) => { const out = []; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / step)); for (let k = 0; k < n; k++) { const u = k / n, e = k ? (hash(i * 131 + k, seed) - .5) * 2 * amp : 0; out.push([lerp(a[0], b[0], u) - (b[1] - a[1]) / (l || 1) * e, lerp(a[1], b[1], u) + (b[0] - a[0]) / (l || 1) * e]); } }); return out; };
// sort marks into the inks of a ramp (dark first, light last) so each ink is printed once. tone runs 0 dark to 1 light.
export const sorted = (ramp, marks) => { const bins = ramp.map(() => []); for (const m of marks) bins[clamp(Math.floor(m.tone * ramp.length), 0, ramp.length - 1)].push(m); return bins; };
export const print = (c, ramp, bins, draw) => bins.forEach((list, i) => { if (list.length) F(c, ramp[i], (q) => { for (const m of list) draw(q, m); }); });

// ===== WIND: one field for the whole picture. Gusts travel across it; x in picture units, t in seconds. =====
const GUST = [[.34, .0016, .37, 0], [.24, .0031, .83, 2.1], [.17, .0052, 1.61, 4.4], [.1, .0087, 2.9, 1.2], [.05, .013, 5.1, 3.3]];
export const wind = (x, t) => { let w = .62; for (const [a, k, o, f] of GUST) w += a * Math.sin(k * x - o * t + f); return w; };
// the distance blown by time t, for anything the wind turns or carries
export const blown = (x, t) => { let w = .62 * t; for (const [a, k, o, f] of GUST) w += a / o * Math.cos(k * x - o * t + f); return w; };
// how far a springy thing at x leans: a damped oscillator of natural frequency w0 (radians a second) driven by the wind.
// Stiff, small things (grass) have a high w0 and follow every gust; a big bough has a low one, lags, and overshoots.
export const lean = (x, t, w0 = 2, z = .22) => { let s = .62; for (const [a, k, o, f] of GUST) { const r = o / w0, re = 1 - r * r, im = 2 * z * r, m = 1 / Math.hypot(re, im); s += a * m * Math.sin(k * x - o * t + f + Math.atan2(im, re)); } return s; };

// ===== SIMULATION: steps forward in fixed ticks, and starts again if time jumps, so a moment always looks the same =====
const TICK = 1 / 60;
export const simulate = (store, key, age, born, step) => { let s = store.get(key); const n = Math.floor(age / TICK); if (!s || s.n > n) { s = { n: 0, v: born() }; store.set(key, s); } while (s.n < n) { step(s.v, TICK, s.n * TICK); s.n++; } return s.v; };
// a thin leaf or petal falling through moving air: easy to slide edge-on, hard to push flat-on, and turned by its own glide.
// state: x y (metres-ish picture units), u v velocity, a angle, w spin
export const flutter = (s, dt, air, { g = 520, flat = 7.5, edge = .9, turn = .055, damp = 2.6 } = {}) => {
  const ru = s.u - air[0], rv = s.v - air[1], ca = Math.cos(s.a), sa = Math.sin(s.a), along = ru * ca + rv * sa, across = -ru * sa + rv * ca, d1 = -edge * along, d2 = -flat * across;
  s.u += (d1 * ca - d2 * sa) * dt; s.v += (d1 * sa + d2 * ca + g) * dt; s.w += (-turn * along * across * .012 - damp * s.w + 0) * dt; s.a += s.w * dt; s.x += s.u * dt; s.y += s.v * dt;
};

// ===== PERSPECTIVE: a camera at `eye` looking at `to`; y is up; sizes in metres. P(x, y, z) gives [screen x, screen y, distance] =====
export const camera = (eye, to, f, cx, cy) => {
  const d = [to[0] - eye[0], to[1] - eye[1], to[2] - eye[2]], l = Math.hypot(...d), n = d.map((v) => v / l), h = Math.hypot(n[0], n[2]), r = [-n[2] / h, 0, n[0] / h], u = [-n[1] * r[2] , (n[0] * n[0] + n[2] * n[2]) / h, n[1] * r[0]];
  const up = [r[1] * n[2] - r[2] * n[1], r[2] * n[0] - r[0] * n[2], r[0] * n[1] - r[1] * n[0]];
  return (x, y, z) => { const a = x - eye[0], b = y - eye[1], e = z - eye[2], w = Math.max(.05, a * n[0] + b * n[1] + e * n[2]), k = f / w; return [cx + (a * r[0] + b * r[1] + e * r[2]) * k, cy - (a * up[0] + b * up[1] + e * up[2]) * k, w]; };
};
// a flat face in space: at(a, b) with a and b from 0 to 1 along its two sides
export const face = (P, o, a, b) => { const at = (i, j) => P(o[0] + a[0] * i + b[0] * j, o[1] + a[1] * i + b[1] * j, o[2] + a[2] * i + b[2] * j); at.box = (i0, j0, i1, j1) => [at(i0, j0), at(i1, j0), at(i1, j1), at(i0, j1)]; return at; };

// ===== PLATES: parts that do not move are cut once per size and kept =====
let held = false; // true while an old picture is being shown at a passing size
export const plate = (c, G, name, draw) => {
  const m = c.getTransform(), k = Math.hypot(m.a, m.b) || 1, all = (G.plates ??= {}), pad = 40; let q = all[name];
  if (!q || (Math.abs(q.k - k) > .001 && !held)) { const v = document.createElement('canvas'); v.width = Math.ceil((G.W + 2 * pad) * k); v.height = Math.ceil((G.H + 2 * pad) * k); const x = v.getContext('2d'); x.setTransform(k, 0, 0, k, pad * k, pad * k); draw(x); q = all[name] = { k, v, pad }; }
  return q;
};
export const lay = (c, q, dx = 0, dy = 0) => c.drawImage(q.v, dx - q.pad, dy - q.pad, q.v.width / q.k, q.v.height / q.k);

// While the player opens, closes or is resized, the shape is new on every frame. Until it holds still, the last picture is
// scaled to cover; then the new one is cut and dissolves in. Wrap a scene's paint: export const paint = settled((c, p, t, G) => ...)
export const settled = (draw) => {
  let last = null; const cover = (c, p, t, G, A) => { const k = Math.max(G.W / A.W, G.H / A.H); c.save(); c.translate((G.W - A.W * k) / 2, (G.H - A.H * k) / 2); c.scale(k, k); held = true; draw(c, p, t, A); held = false; c.restore(); };
  return (c, p, t, G) => { const big = G.W * (c.getTransform().a || 1) > 700; if (big && last && last !== G && !G.seen) { G.seen = true; G.from = last; return cover(c, p, t, G, last); }
    draw(c, p, t, G); last = G; if (G.from) { const now = performance.now(), a = 1 - (now - (G.since ??= now)) / 450; if (a > 0) { c.save(); c.globalAlpha = smooth(a); cover(c, p, t, G, G.from); c.restore(); } else G.from = null; } };
};

// ===== SKY: long cuts that stream round the light; ramp runs from the darkest edge to the light itself =====
export const sky = (c, W, H, HY, ramp, light, { seed = 1, n = 1500, spread = 900, flow = .12 } = {}) => {
  const nz = noise2(seed), tone = (x, y) => clamp(1.04 - Math.hypot((x - light[0]) * .8, (y - light[1]) * 1.25) / spread + .1 * nz(x / 420, y / 120));
  c.fillStyle = ramp[0]; c.fillRect(-60, -60, W + 120, HY + 120);
  // one ink at a time, dark to light: each row of an ink ends in a long point, so the inks lock together like fingers
  const step = 5; ramp.forEach((ink, i) => { if (i) F(c, ink, (q) => { for (let y = -10, k = 0; y < HY + 20; y += step, k++) { let x0 = null; for (let x = -240; x <= W + 260; x += 10) { const on = tone(x, y) * ramp.length >= i && x < W + 250; if (on && x0 === null) x0 = x; if (!on && x0 !== null) { const a = x0 - 150 * hash(k, i + 90), b = x + 150 * hash(k, i + 70), m = step * .5 + .8; q.moveTo(a, y); q.lineTo(x0 + 60, y - m); q.lineTo(Math.max(x0 + 60, x - 60), y - m); q.lineTo(b, y); q.lineTo(Math.max(x0 + 60, x - 60), y + m); q.lineTo(x0 + 60, y + m); q.closePath(); x0 = null; } } } }); });
  const marks = []; for (let i = 0; i < n; i++) { const x = hash(i, seed) * (W + 160) - 80, y = Math.pow(hash(i, seed + 1), .9) * (HY + 20) - 10, l = 70 + 210 * hash(i, seed + 2), T = tone(x, y) * ramp.length, up = T - Math.floor(T); marks.push({ x, y, l, w: 1.6 + 3.6 * hash(i, seed + 3), a: flow * nz(x / 500, y / 260) + flow * .5 * clamp((x - light[0]) / W, -1, 1), tone: (Math.floor(T) + (hash(i, seed + 4) < up ? 1.5 : -.5)) / ramp.length, b: 5 * nz(x / 300 + 9, y / 200) }); }
  print(c, ramp, sorted(ramp, marks), (q, m) => cut(q, m.x, m.y, m.a, m.l, m.w, m.b));
};
// a heaped cloud: lobes lit from `light` (a direction), cut round their own curves. Drawn about (x, y), w wide.
export const cloud = (c, x, y, w, ramp, dir, seed, flat = .34) => {
  const r = rng(seed), lobes = []; for (let i = 0; i < 26; i++) { const u = r() * 2 - 1, hgt = (1 - u * u) * (.35 + .65 * r()); lobes.push([x + u * w * .46, y - hgt * w * flat * .62, w * (.05 + .1 * (1 - Math.abs(u)) * (.5 + r() * .7))]); } for (let i = 0; i < 6; i++) { const u = (i + .7 * hash(i, seed) - .35) / 5 - .5, e = 1 - 4 * u * u; lobes.push([x + u * w * .8, y - w * flat * .12 * e * hash(i, seed + 1), w * (.045 + .07 * e * (.4 + .6 * hash(i, seed + 2)))]); } lobes.sort((a, b) => a[1] - b[1]);
  c.save(); c.beginPath(); c.rect(x - w, y - w, 2 * w, w + w * .035); c.clip();
  for (const [lx, ly, lr] of lobes) { F(c, ramp[1], (q) => oval(q, lx, ly, lr * 1.12, lr)); const marks = []; const n = Math.round(14 + lr * .5); for (let i = 0; i < n; i++) { const rim = r() < .62, a = rim ? -Math.PI / 2 + (r() - .5) * 3.3 : r() * TAU, d = rim ? .62 + .36 * r() : Math.sqrt(r()) * .9, nx = Math.cos(a) * d, ny = Math.sin(a) * d, low = clamp((ly + ny * lr - (y - w * flat * .5)) / (w * flat * .5)); marks.push({ x: lx + nx * lr * 1.1, y: ly + ny * lr, a: rim ? a + Math.PI / 2 : .5 * nx + (r() - .5) * .3, l: lr * (.35 + .5 * r()), w: lr * .055 + 1, tone: (rim ? .55 : .4) + .5 * (nx * dir[0] + ny * dir[1]) - .34 * low + .12 * (r() - .5), b: rim ? -lr * .08 : lr * .03 }); } print(c, ramp, sorted(ramp, marks), (q, m) => cut(q, m.x, m.y, m.a, m.l, m.w, m.b)); }
  c.restore();
};

// ===== GROWING THINGS =====
// a tree grown from a seed. Buds are scattered through the crown and the branches race for them; each bud pulls the nearest
// twig until it is reached. Limbs are then as thick as what they carry (Leonardo's rule). Units are the tree's own: base at
// (0, 0), up is negative, h tall. crown is [centre x, centre y, half width, half height] as shares of h.
const GROWN = new Map(), HEAPS = new WeakMap();
export const grow = (seed, { h = 400, crown = [0, -.62, .42, .38], buds = 420, trunk = .06, stem = .3, step = .026, bend = .05, reach = .3 } = {}) => {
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
export const leafage = (tips, seed, { n = 2400, r: R = 46, size = 13, dir = [-.6, -.8], h = 400, squash = .8, under = .3, plump = .2 } = {}) => {
  const r = rng(seed), out = [], xs = tips.map((q) => q[0]), ys = tips.map((q) => q[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2, sx = (Math.max(...xs) - Math.min(...xs)) / 2 + R, sy = (Math.max(...ys) - Math.min(...ys)) / 2 + R;
  const clumps = tips.map((q, i) => ({ x: q[0], y: q[1], z: q[3], r: R * (.65 + .7 * hash(i, seed)), i })).sort((a, b) => a.z - b.z), per = Math.ceil(n / clumps.length);
  for (const k of clumps) { const marks = []; for (let i = 0; i < per; i++) { const a = r() * TAU, d = Math.pow(r(), .6), nx = Math.cos(a) * d, ny = Math.sin(a) * d, x = k.x + nx * k.r, y = k.y + ny * k.r * squash, gx = (x - cx) / sx, gy = (y - cy) / sy; marks.push({ x, y, a: a * .5 + (r() - .5) * 2.2, l: size * (.7 + .7 * r()), w: size * plump * (1 + .8 * r()), ph: r() * TAU, tone: clamp(.47 + .3 * (nx * dir[0] + ny * dir[1]) + .3 * (gx * dir[0] + gy * dir[1]) + .1 * k.z - under * Math.max(0, ny) * .5 + .2 * (r() - .5), .01, .99) }); } out.push(marks); }
  return out;
};
// draw a grown tree at (x, y), k times its own size. Every point moves by where it is on the tree, so leaves never leave
// their twigs: the whole tree rocks slowly, its boughs follow faster, and each leaf trembles.
export const rock = ({ x, y, k = 1, h, flex = 1 }, t) => { const s1 = lean(x, t, 1.5, .16); return (px, py) => { const u = clamp(-py / h, 0, 1.3), b = lean(x + px * k + py * .4, t, 3.4, .12); return [x + k * (px + flex * h * (.028 * s1 * u * u + .013 * b * u)), y + k * (py + flex * h * .006 * b * u * clamp(px / (h * .05), -1, 1))]; }; };
export const tree = (c, t, T) => {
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
    const v = document.createElement('canvas'); v.width = 2048; v.height = Math.max(1, y + row); const q = v.getContext('2d'); leaves.forEach((clump, n) => { const o = cells[n]; clump.forEach((l, i) => F(q, ramp[i], (z) => { for (let j = 0; j < Math.floor(l.length * .7); j++) leaf(z, l[j], o.x + pad + (l[j].x - o.a) * K, o.y + pad + (l[j].y - o.b) * K, K, 0); })); }); H = { s: K, v, cells, pad }; HEAPS.set(leaves, H); }
  leaves.forEach((clump, n) => { const o = H.cells[n], p = at(o.mx, o.my), u = k / H.s; c.drawImage(H.v, o.x, o.y, o.w, o.h, p[0] - (o.mx - o.a) * k - H.pad * u, p[1] - (o.my - o.b) * k - H.pad * u, o.w * u, o.h * u); clump.forEach((l, i) => live(l, i, .7)); });
};

// ===== WATER: made of level cuts, each taking the colour of whatever the tilted surface at that spot reflects =====
// `scene(ctx)` paints what stands above the water, already turned over (mirrored in the waterline). eye is the height of the
// eye over the water in metres, f and cy the camera's. Waves obey deep-water dispersion: long ones outrun short ones.
const WAVES = [[2.6, .35, .5], [1.5, -.5, .34], [.8, .8, .26], [.45, -.2, .2]].map(([L, a, s], i) => { const kk = TAU / L; return [kk * Math.sin(a), kk * Math.cos(a), Math.sqrt(9.81 * kk) * .55, s, i * 1.7]; });
export const slope = (X, Z, t) => { let s = 0; for (const [a, b, o, m, f] of WAVES) s += m * Math.sin(a * X + b * Z + o * t + f); return s; };
export const water = (c, G, t, { y0, eye, f, cy, cx, deep, tint = .24, rough = 1, scene, name = 'mirror', shape, drift = [0, 0], fine = 1 }) => {
  const { W, H } = G, K = .25; let m = (G.mirrors ??= {})[name];
  if (!m) { const v = document.createElement('canvas'); v.width = Math.ceil(W * K); v.height = Math.ceil((H + 60) * K); const x = v.getContext('2d', { willReadFrequently: true }); x.scale(K, K); scene(x); const d = x.getImageData(0, 0, v.width, v.height).data, inks = [], ids = new Map(), grid = new Uint8Array(v.width * v.height), D = [1, 3, 5].map((i) => parseInt(deep.slice(i, i + 2), 16));
    for (let i = 0; i < grid.length; i++) { const rgb = [0, 1, 2].map((j) => Math.round(lerp(d[i * 4 + j], D[j], tint) / 22) * 22), key = rgb.join(); let id = ids.get(key); if (id === undefined) { id = Math.min(254, inks.length); ids.set(key, id); inks.push(`rgb(${rgb})`); } grid[i] = id; }
    const marks = []; for (let y = y0 + 1.5, j = 0; y < H + 14; j++) { const w = eye * f / Math.max(4, y - cy), px = f / w, dy = clamp(px * .11 / fine, 3.2, 15), l = clamp(px * .95 / fine, 26, 150); for (let x = -l * hash(j, 3); x < W + l; x += l * .62) marks.push({ x: x + l * .3 * hash(marks.length, 5), y: y + dy * .5 * hash(marks.length, 6), l: l * (.8 + .7 * hash(marks.length, 7)), w: dy * 1.08, X: (x - cx) / px, Z: w }); y += dy; }
    m = G.mirrors[name] = { v, gw: v.width, gh: v.height, grid, inks, marks }; }
  const { gw, gh, grid, inks, marks } = m; c.save(); c.beginPath(); c.rect(-60, y0, W + 120, H - y0 + 60); c.clip(); if (shape) { c.beginPath(); shape(c); c.clip(); }
  c.drawImage(m.v, 0, 0, gw / K, gh / K); const bins = inks.map(() => null);
  for (const q of marks) { const s = slope(q.X + drift[0] * t, q.Z + drift[1] * t, t) * rough, near = clamp((q.y - y0) / 260, .12, 1), sx = clamp((q.x + s * 9 * near) * K | 0, 0, gw - 1), sy = clamp((q.y + s * 62 * near) * K | 0, (y0 + 2) * K | 0, gh - 1), i = grid[sy * gw + sx]; (bins[i] ??= []).push(q); }
  bins.forEach((b, i) => { if (b) F(c, inks[i], (p) => { for (const q of b) cut(p, q.x, q.y, 0, q.l, q.w); }); }); c.restore();
};

// ===== PEOPLE: k is pixels per metre; a grown-up is 1.72 m. (x, y) is the ground under them; dir 1 faces right. =====
// Two-bone reach: where the knee or elbow goes between a and b.
export const joint = (a, b, l1, l2, bend = 1) => { const d = clamp(Math.hypot(b[0] - a[0], b[1] - a[1]), Math.abs(l1 - l2) + .001, l1 + l2 - .001), q = Math.atan2(b[1] - a[1], b[0] - a[0]) + bend * Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); return [a[0] + l1 * Math.cos(q), a[1] + l1 * Math.sin(q)]; };
// A walk: hips ride over the planted leg like an upside-down pendulum, feet roll from heel to toe, arms answer the legs.
// Speed is 1.25 m a stride-second: pass `go` = metres walked, and feet stay where they land.
export const walker = (c, x, y, k, dir, go, { coat, legs, skin, hair, shade, hat, bag, tall = 1 } = {}) => {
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
export const blades = (c, t, ramp, bins, { flex = .3, w0 = 5 } = {}) => print(c, ramp, bins, (q, m) => { const b = (lean(m.x, t + (m.d ?? 0), w0, .2) - .3) * flex * m.h + m.a * m.h, tx = m.x + b, ty = m.y - m.h * (1 - .35 * (b / m.h) ** 2); q.moveTo(m.x - m.w, m.y); q.quadraticCurveTo(m.x - m.w * .6 + b * .2, m.y - m.h * .55, tx, ty); q.quadraticCurveTo(m.x + m.w * .6 + b * .25, m.y - m.h * .5, m.x + m.w, m.y); });
// a wooded slope: crowns as heaps of cuts between the line top(x) and the level `bottom`
export const grove = (c, W, top, bottom, ramps, size, dir, seed, { dens = 1, tall = 1.05, conifer = false, x0 = -60, x1 = W + 60 } = {}) => {
  const r = rng(seed); for (let v = 0; v < 1; v += .085 / dens) for (let x = x0; x < x1; x += size * 1.15) { const X = x + r() * size, y = lerp(top(X), bottom, v) + size * .4 * r(), R = size * (.7 + .6 * r()), ramp = ramps[Math.floor(r() * ramps.length)], q = [];
    if (conifer) { const h = R * 3.2; F(c, ramp[0], (p) => poly(p, [[X - R * .55, y], [X, y - h], [X + R * .55, y]])); for (let i = 0; i < 20; i++) { const u = r(), e = r() * 2 - 1; q.push({ x: X + e * R * .55 * u, y: y - h * (1 - u), a: Math.PI / 2 - e * 1.1, l: R * (.3 + .35 * u), w: R * .07, tone: .42 + .34 * e * Math.sign(dir[0]) * -1 * -1 + .3 * (r() - .5) }); } }
    else { const tl = r() < .16 ? 1.7 : tall; F(c, ramp[1], (p) => oval(p, X, y, R * .8, R * tl * .8)); for (let k = 0; k < 17; k++) { const a = r() * TAU, d = Math.sqrt(r()), nx = Math.cos(a) * d, ny = Math.sin(a) * d; q.push({ x: X + nx * R * .9, y: y + ny * R * tl * .9, a: a + 1.57 + r() * .8, l: R * .62, w: R * .13, tone: .5 + .36 * (nx * dir[0] + ny * dir[1]) + .22 * (r() - .5) - .1 * v }); } }
    print(c, ramp, sorted(ramp, q), (p, m) => cut(p, m.x, m.y, m.a, m.l, m.w)); }
};
// a mountain: folded ground under the skyline top(x). Every cut runs down the fall line and is lit by the slope it lies on.
export const massif = (c, W, top, bottom, ramp, dir, seed, { fold = 230, snow = null, line = .5, n = 5200, size = 30 } = {}) => {
  const nz = noise2(seed), hgt = (x, y) => { let s = 0, a = 1, f = 1 / fold; for (let o = 0; o < 4; o++) { s += a * (1 - Math.abs(nz(x * f + o * 7.3, y * f * .42 + o * 3.1)) * 2); a *= .5; f *= 2.05; } return s; };
  F(c, ramp[1], (q) => { q.moveTo(-70, bottom); for (let x = -70; x <= W + 70; x += 7) q.lineTo(x, top(x)); q.lineTo(W + 70, bottom); q.closePath(); });
  const rock = [], ice = []; for (let i = 0; i < n; i++) { const x = hash(i, seed) * (W + 140) - 70, T = top(x), D = bottom - T, v = Math.pow(hash(i, seed + 1), snow ? 1.45 : .9), y = T + 2 + v * D; if (D < 4) continue; const e = 7, gx = (hgt(x + e, y) - hgt(x - e, y)) * 5.5, gy = (hgt(x, y + e) - hgt(x, y - e)) * 3, face = clamp(.5 - .34 * (gx * dir[0] + gy * dir[1] * .4) * -1 * -1), h = hash(i, seed + 2), m = { x, y, a: Math.PI / 2 - clamp(gx * 1.1, -1.05, 1.05), l: size * (.6 + .9 * h) * (.5 + .7 * Math.sqrt(v)), w: size * .1 * (.7 + .6 * hash(i, seed + 3)), tone: clamp(face + .16 * (h - .5) - .08 * v, .01, .99), b: 0 };
    if (snow && v * D < line * (1 + .55 * hgt(x * .7, y) * .4) * (.6 + .5 * face)) ice.push(m); else rock.push(m); }
  print(c, ramp, sorted(ramp, rock), (q, m) => cut(q, m.x, m.y, m.a, m.l, m.w)); if (snow) print(c, snow, sorted(snow, ice), (q, m) => cut(q, m.x, m.y, m.a, m.l * .95, m.w * 1.35));
};
// light from a lamp: spokes of cuts, longer and thinner outward. inks from the hottest to the faintest.
export const glow = (c, x, y, r, inks, seed = 1, t = 0) => inks.slice().reverse().forEach((ink, i, all) => { const R = r * (1 - i / all.length * .72); F(c, ink, (q) => { const n = 40; for (let k = 0; k < n; k++) { const a = (k + .8 * hash(k, seed + i)) / n * TAU, u = .5 + .5 * hash(k, seed + 9 + i), b = R * (.42 + .1 * u), e = R * (.62 + .38 * u) * (1 + .03 * Math.sin(t * 1.7 + k * 2)); slit(q, x + Math.cos(a) * b * .4, y + Math.sin(a) * b * .4, x + Math.cos(a) * e, y + Math.sin(a) * e, R * .05); } circle(q, x, y, R * .5); }); });
// mist: banks of many thin level cuts, drifting with the air and thinning at the edges
export const mist = (c, W, t, y, h, inks, seed, { n = 5, size = 1, speed = 9 } = {}) => inks.forEach((ink, j) => F(c, ink, (q) => { for (let b = 0; b < n; b++) { const w = (420 + 420 * hash(b, seed)) * size, span = W + 2 * w, X = frac(b / n + .15 * hash(b, seed + 1) + (t * speed * (.7 + .6 * hash(b, seed + 2)) + 14 * Math.sin(t * .09 + b)) / span) * span - w; for (let i = 0; i < 15; i++) { const e = hash(i + b * 40, seed + 3 + j) * 2 - 1, g = hash(i + b * 40, seed + 11 + j), u = 1 - e * e; cut(q, X + (g - .5) * w * .7, y + e * h * .5 + j * h * .07 + 3 * Math.sin(t * .25 + i + b), .02 * Math.sin(i * 2.1), w * (.25 + .5 * u * hash(i, seed + b)), (2 + 5.5 * u * g) * size, 5 * Math.sin(i * 1.7) * size); } } }));
// ground seen in perspective: broad cuts that break it into patches, then blades. at(i) gives { x, y, k, tone } for spot i,
// k being pixels per metre there, or null. Drawn far to near.
export const ground = (c, ramp, n, at, seed, { broad = 1, blade = 1, level = 0, patch = .5, tuft = true } = {}) => {
  const nz = noise2(seed), A = [], B = []; for (let i = 0; i < n; i++) { const o = at(i, 0); if (!o) continue; const v = nz(o.x / o.k * patch * 1.7, 90 * patch / o.k * 4), h = hash(i, seed); if (!tuft || i % 3 === 0) A.push({ ...o, l: o.k * (.5 + .7 * h) * broad, w: o.k * .05 * broad + .8, a: level + .16 * (hash(i, seed + 1) - .5), tone: o.tone - .1 + .22 * v + .16 * (h - .5) }); else B.push({ ...o, l: o.k * (.13 + .2 * h) * blade, w: o.k * .017 * blade + .5, a: -Math.PI / 2 + (hash(i, seed + 2) - .4) * 1.1, tone: o.tone + .16 * v + .5 * (hash(i, seed + 3) - .5) }); }
  for (const [L, lift] of [[A, 0], [B, .4]]) { L.sort((a, b) => a.k - b.k); for (let i = 0; i < L.length; i += 650) print(c, ramp, sorted(ramp, L.slice(i, i + 650)), (q, m) => cut(q, m.x, m.y - m.l * lift, m.a, m.l, m.w, lift ? m.w : 0)); }
};

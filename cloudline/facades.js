// Street houses share the town's merged geometry, glass and lamp batches.
// Each facade is drawn in its own local frame. The two ends facing the
// approaching and departing train get as much attention as the front.
import { finish } from './surfaces.js';
const cream = '#fff4d2',
  wood = '#714433',
  shade = '#493b36',
  glass = 'glass';
const shopColors = ['#cd4c32', '#f79523', '#469e89', '#3269a0', '#8baf56', '#9a4d62'];
const plaster = ['#f8edce', '#ffdc85', '#b6d9be', '#bddada', '#e6d1b1', '#d9cddb'];

export function streetHouse(
  { tri, quad, box, oval, bloom, pick, index, accent, roofColor, rooms, chimney },
  x,
  y,
  z,
  w,
  h,
  d,
  tint,
  use
) {
  const wall = pick([plaster[index], '#ffe2b4', '#fff3d8', '#ffc099', plaster[index]]);
  const roof = tint || pick([roofColor, roofColor, '#b35637', '#c46f42', '#3b6571']);
  const trim = pick([accent, wood, '#39565b']);
  const plan = Math.abs(Math.round(x * 19 + z * 7 + index * 39 + h * 8));
  const near = x < 30,
    high = h >= 4.8,
    floor = high ? Math.min(h * 0.53, 3.32) : h;
  const shop = use !== 'house';
  const awning = use === 'arcade' || use === 'quay' ? accent : shopColors[index];
  const frame = index === 4 || plan % 4 === 1 ? wood : trim;
  const turned = w < 8 && (use === 'corner' || (plan % 3 === 0 && use !== 'quay'));
  const hip = w < 8 && ((plan % 4 === 2 && use !== 'corner') || index === 4);
  const run = (turned ? d : w) * 0.5,
    span = (turned ? w : d) * 0.5;
  const pitch = w >= 10 ? 0.64 : hip ? 0.52 : [0.66, 0.83, 0.56][plan % 3];
  const rise = run * pitch,
    end = hip ? span - 0.75 * run : span + 0.36;
  const p = (u, v, t) => (turned ? [x + t, y + h + v, z + u] : [x + u, y + h + v, z + t]);
  const eave = run + 0.48,
    width = span + 0.36,
    lip = -pitch * 0.48;
  oval(x - 0.42, y + 0.031, z, w * 0.72, d * 0.64, '#7e9646', 9);
  // Overhanging tiled roofs. Explicit fascia, bargeboards and gable trim
  // keep the undersides legible even with dynamic shadows switched off.
  for (const s of [-1, 1]) {
    const a = p(s * eave, lip, -width),
      b = p(s * eave, lip, width);
    quad(a, b, p(0, rise, end), p(0, rise, -end), roof, 1, finish.tile);
    quad(a, b, p(s * eave, lip - 0.18, width), p(s * eave, lip - 0.18, -width), wood);
    if (hip)
      tri(p(-eave, lip, s * width), p(eave, lip, s * width), p(0, rise, s * end), roof, 0.88, finish.tile);
    else {
      tri(p(-run, 0, s * span), p(run, 0, s * span), p(0, rise, s * span), wall, 0.81);
      const g = (u, v) => p(u, v, s * (span + 0.03));
      quad(g(-0.11, 0), g(0.11, 0), g(0.11, rise - 0.1), g(-0.11, rise - 0.1), frame);
      const truss = run * 0.72;
      quad(
        g(-truss, rise * 0.2),
        g(truss, rise * 0.2),
        g(truss, rise * 0.2 + 0.13),
        g(-truss, rise * 0.2 + 0.13),
        frame
      );
      if (near && !turned && s * z > 0) {
        const l = run * 0.26,
          b = rise * 0.34,
          t = rise * 0.65;
        const pane = (u, v) => p(u, v, s * (span + 0.07));
        quad(pane(-l, b), pane(l, b), pane(l, t), pane(-l, t), glass);
        const post = (u, v) => p(u, v, s * (span + 0.11));
        for (const f of [-1, 0, 1])
          quad(
            post(l * f - 0.065, b),
            post(l * f + 0.065, b),
            post(l * f + 0.065, t),
            post(l * f - 0.065, t),
            frame
          );
      }
    }
    for (const edge of [-1, 1]) {
      const v = s * width,
        t = s * end;
      quad(
        p(edge * eave, lip, v),
        p(0, rise, t),
        p(0, rise - 0.18, t),
        p(edge * eave, lip - 0.18, v),
        cream,
        0.86
      );
    }
    if (near) {
      for (let i = 1; i <= 4; i++) {
        const f = i / 5,
          u = s * eave * f,
          v = rise - (rise - lip) * f + 0.014,
          len = end + (width - end) * f;
        quad(p(u, v, -len), p(u, v, len), p(u, v + 0.045, len), p(u, v + 0.045, -len), roof, 0.71);
      }
    }
  }
  if (hip) {
    for (const s of [-1, 1])
      quad(
        p(-eave, lip, s * width),
        p(eave, lip, s * width),
        p(eave, lip - 0.17, s * width),
        p(-eave, lip - 0.17, s * width),
        wood
      );
  }
  box(x, y + h + rise, z, turned ? end * 2 + 0.16 : 0.24, 0.22, turned ? 0.24 : end * 2 + 0.16, roof);
  if (plan % 3 !== 0 && w < 8 && index !== 4) {
    const [cx, cy, cz] = p(run * 0.5, rise * 0.5, span * 0.32);
    box(cx, cy + 0.48, cz, 0.56, 1.98, 0.63, '#b27555');
    box(cx, cy + 1.42, cz, 0.69, 0.19, 0.76, cream);
    chimney?.(cx, cy + 1.53, cz);
  }
  for (const [nx, nz] of [
    [-1, 0],
    [0, -1],
    [0, 1],
    [1, 0],
  ]) {
    const W = nx ? d : w,
      L = W * 0.5,
      half = (nx ? w : d) * 0.5;
    const at = (u, v, r = 0) => [x + nz * u + nx * (half + r), y + v, z - nx * u + nz * (half + r)];
    const panel = (u, b, width, height, color, r = 0.025, k = 1) => {
      const l = u - width / 2,
        right = u + width / 2;
      const skin =
        color === wall
          ? plan % 3 === 0
            ? finish.lime
            : finish.siding
          : color === '#958575'
            ? finish.masonry
            : undefined;
      quad(at(l, b, r), at(right, b, r), at(right, b + height, r), at(l, b + height, r), color, k, skin);
    };
    const shelf = (u, b, width, height, depth, color, r = 0) => {
      const [cx, cy, cz] = at(u, b + height / 2, r + depth / 2);
      box(cx, cy, cz, nx ? depth : width, height, nx ? width : depth, color);
    };
    const prominent = nx === -1 || nz * z > 0;
    const main = use === 'quay' ? nz * z > 0 : nx === -1;
    const retail = main && shop;
    const detail = near && prominent;
    const street = detail && (retail || (use === 'corner' && nz));
    // Rear and inward-facing walls on the far slope are mostly occluded.
    if (nx === 1 || (!near && !prominent)) {
      panel(0, -0.06, W, h + 0.06, wall, 0);
      for (const s of [-1, 1]) {
        panel(s * W * 0.235, 0.86, W * 0.22, 1.26, glass);
        if (high) panel(s * W * 0.235, floor + 0.59, W * 0.22, 1.17, glass);
      }
      continue;
    }
    // Cut actual openings in the plaster, including the shaded bands under
    // the eaves. Each row shares one pair of sill and lintel heights.
    const openings = [];
    function plasterWall() {
      const edges = [-0.06, h - 0.69, h - 0.48, h, ...openings.flatMap((o) => [o.b, o.t])];
      edges.sort((a, b) => a - b);
      openings.sort((a, b) => a.l - b.l);
      for (let i = 1; i < edges.length; i++) {
        const b = edges[i - 1],
          t = edges[i];
        if (t <= b) continue;
        let l = -L;
        const strip = (r) => {
          if (r > l)
            panel(
              (l + r) / 2,
              b,
              r - l,
              t - b,
              wall,
              0,
              detail && b >= h - 0.48 ? 0.45 : b >= h - 0.69 ? 0.64 : 1
            );
        };
        for (const o of openings)
          if (o.b <= b && o.t >= t) {
            strip(o.l);
            l = o.r;
          }
        strip(L);
      }
    }
    // Only the inhabited bay facing the close-up gets the animated figures.
    const pair = use === 'shop' && nz * z > 0 && nz === ([1, 4, 5].includes(index) ? 1 : -1);
    function room(center, base, size, height, r, shopfront = false) {
      openings.push({ l: center - size / 2, r: center + size / 2, b: base, t: base + height });
      // A single pane takes over when the interior is too far away to draw.
      panel(center, base, size, height, glass, -0.64);
      rooms.add({
        at: (u, v, depth) => at(center + u, base + v, r + depth),
        size,
        height,
        nx,
        nz,
        shopfront,
        depth: 0.61 + r,
        seed: plan + (center < 0 ? 7 : 0) + (nz ? 9 : 0) + (base > floor ? 13 : 0),
        neighbour: pair && base < floor ? Math.sign(center) : 0,
      });
    }
    panel(0, 0, W, 0.53, '#958575', 0.012);
    panel(0, h - 0.22, W, 0.22, frame, 0.026);
    if (high) {
      panel(0, floor - 0.07, W, 0.18, frame, 0.025);
      if (detail) panel(0, floor - 0.27, W, 0.2, wall, 0.018, 0.65);
    }
    for (const s of [-1, 1]) panel(s * (L - 0.095), 0.08, 0.19, h - 0.24, frame, 0.031);
    // A low stone apron at the street boundary and short paved approaches.
    if (street) {
      const depth = use === 'quay' ? 2.4 : 1.46;
      shelf(0, -0.046, W + 0.12, 0.12, depth, '#c4a584');
      for (let j = 0; j < 4; j++) {
        const l = (j / 4 - 0.5) * W,
          r = l + W * 0.25 - 0.056;
        quad(
          at(l, 0.09, 0.64),
          at(r, 0.09, 0.64),
          at(r, 0.09, depth - 0.08),
          at(l, 0.09, depth - 0.08),
          '#e4c8a0'
        );
      }
    }
    function windowBay(center, base, size, height, project) {
      const glassColor = nz && !prominent && plan % 2 ? '#547481' : glass;
      const R = project ? 0.43 : 0.061;
      if (detail) {
        if (pair && base < floor) {
          size *= 1.19;
          height = Math.min(1.44, floor - base - 0.32);
        }
        room(center, base, size, height, R);
        for (const s of [-1, 1]) {
          panel(center + s * (size / 2 + 0.06), base, 0.12, height, frame, R);
          panel(center, s > 0 ? base + height : base - 0.13, size + 0.26, 0.13, frame, R);
        }
        shelf(center, base + height + 0.095, size + 0.34, 0.054, 0.095, frame, R - 0.047);
        if (!project) panel(center, base - 0.29, size + 0.38, 0.13, wall, 0.026, 0.54);
      } else {
        panel(center, base - 0.13, size + 0.27, height + 0.26, frame, R);
        panel(center, base, size, height, glassColor, R + 0.025);
        panel(center, base, 0.084, height, cream, R + 0.072);
        if (prominent) panel(center, base + height * 0.69, size, 0.074, cream, R + 0.073);
      }
      if (project) {
        for (const s of [-1, 1]) {
          const u = center + s * (size * 0.5 + 0.135);
          quad(
            at(u, base - 0.13),
            at(u, base + height + 0.13),
            at(u, base + height + 0.13, R),
            at(u, base - 0.13, R),
            frame
          );
        }
        const e = size * 0.5 + 0.3;
        quad(
          at(center - e, base + height + 0.37),
          at(center + e, base + height + 0.37),
          at(center + e, base + height + 0.12, 0.64),
          at(center - e, base + height + 0.12, 0.64),
          roof
        );
        shelf(center, base - 0.2, size + 0.48, 0.13, 0.55, cream);
      } else if (detail) {
        panel(center, base - 0.19, size + 0.48, 0.12, cream, 0.214);
        const e = size * 0.5 + 0.24;
        quad(
          at(center - e, base - 0.07, 0.214),
          at(center + e, base - 0.07, 0.214),
          at(center + e, base - 0.07),
          at(center - e, base - 0.07),
          cream
        );
      }
    }
    if (retail) {
      const valance = Math.min(floor - 0.63, 2.56),
        entry = -L * 0.55;
      if (detail) {
        room(W * 0.14, 0.64, W * 0.47, valance - 0.78, 0.101, true);
        panel(0, 0.16, W - 0.42, 0.48, wood, 0.065);
        panel(0, valance - 0.14, W - 0.42, 0.2, wood, 0.065);
        panel(-W * 0.2975 + 0.105, 0.64, W * 0.405 - 0.21, valance - 0.78, wood, 0.065);
        panel(W * 0.4375 - 0.105, 0.64, W * 0.125 - 0.21, valance - 0.78, wood, 0.065);
      } else {
        panel(0, 0.16, W - 0.42, valance - 0.1, wood, 0.065);
        panel(W * 0.14, 0.64, W * 0.47, valance - 0.78, glass, 0.1);
      }
      panel(entry, 0.16, W * 0.244, valance - 0.16, trim, 0.095);
      panel(entry, 0.72, W * 0.176, valance - 0.9, glass, 0.119);
      panel(W * 0.14, valance - 0.5, W * 0.47, 0.32, '#639497', 0.122);
      panel(W * 0.14, valance - 0.57, W * 0.47, 0.09, cream, 0.135);
      for (const u of [0.065, 0.215]) panel(W * u, 0.64, 0.085, valance - 0.78, cream, 0.133);
      panel(entry, 1.03, W * 0.176, 0.08, wood, 0.155);
      panel(entry + 0.08 * W, 0.96, 0.112, 0.15, '#f7bb5d', 0.177);
      shelf(W * 0.14, 0.53, W * 0.51, 0.14, 0.46, cream);
      shelf(entry, 0.065, W * 0.31, 0.14, 0.52, '#c8b9a2');
      // Alternating sailcloth with a hanging hem and solid triangular ends.
      const screen = index === 4 || use === 'quay';
      const count = screen ? 5 : 9,
        overhang = screen ? 0.81 : 1.16;
      for (let i = 0; i < count; i++) {
        const l = (i / count - 0.5) * (W - 0.29),
          right = l + (W - 0.29) / count;
        const tint = screen ? roof : i % 2 ? cream : awning;
        quad(
          at(l, valance + 0.48),
          at(right, valance + 0.48),
          at(right, valance, overhang),
          at(l, valance, overhang),
          tint
        );
        const drop = screen ? 0.45 : 0.22;
        quad(
          at(l, valance, overhang),
          at(right, valance, overhang),
          at(right - 0.022, valance - drop, overhang),
          at(l + 0.022, valance - drop, overhang),
          screen ? awning : tint,
          0.91
        );
        if (screen)
          panel((l + right) / 2, valance - drop + 0.064, right - l - 0.062, 0.046, cream, overhang + 0.013);
      }
      for (const s of [-1, 1]) {
        const u = s * (L - 0.145);
        tri(at(u, valance), at(u, valance + 0.48), at(u, valance, overhang), awning);
      }
      shelf(L * 0.86, 1.53, 0.23, 0.47, 0.27, 'lantern', 0.094);
      panel(L * 0.86, 1.5, 0.28, 0.067, shade, 0.382);
      panel(L * 0.86, 1.96, 0.28, 0.067, shade, 0.382);
      if (use === 'arcade' || use === 'market') {
        // Full-height display case and a smaller band of transom windows.
        panel(0, 3.11, W * 0.74, 0.42, frame, 0.038);
        for (let i = -1; i <= 1; i++) panel(i * W * 0.232, 3.17, W * 0.211, 0.3, glass, 0.06);
      } else display(valance);
    } else {
      const door = main || (nx === -1 && use === 'quay');
      if (door) {
        panel(-L * 0.47, 0.07, 1.27, 2.26, frame, 0.058);
        panel(-L * 0.47, 1.04, 0.94, 1.02, glass, 0.087);
        shelf(-L * 0.47, 0.065, 1.5, 0.15, 0.56, '#c8b9a2');
        if (use === 'quay' || (x < 38 && Math.abs(z) > 18) || (near && plan % 2)) {
          // A small canvas hood above the side entrance, facing the tracks.
          const u = -L * 0.47;
          for (let i = 0; i < 5; i++) {
            const a = u + (i - 2.5) * 0.44,
              b = a + 0.44;
            const cloth = i % 2 ? cream : use === 'quay' ? '#e2783d' : accent;
            quad(at(a, 2.67), at(b, 2.67), at(b, 2.36, 0.95), at(a, 2.36, 0.95), cloth);
            panel(a + 0.22, 2.21, 0.439, 0.17, cloth, 0.95);
          }
          const c = L * 0.44;
          shelf(c, 0.29, 1.72, 0.39, 0.53, '#b36441');
          shelf(c, 0.61, 1.8, 0.12, 0.6, '#db8850');
          for (let i = -3; i <= 3; i++) {
            bloom(
              ...at(c + i * 0.221, 0.72, 0.32 + 0.09 * (i % 2)),
              0.25 + 0.08 * (i % 2),
              0.16,
              i % 2 ? cream : '#ff7554'
            );
          }
        }
      } else windowBay(-L * 0.44, 0.92, W * 0.235, 1.24, false);
      windowBay(L * 0.44, 0.92, W * 0.235, 1.24, detail && nz !== 0 && plan % 2 === 0);
    }
    // At the harbour side there is room for a bench. On the platforms'
    // side the counters display goods from each of the six neighbourhoods.
    function display(valance) {
      const center = W * 0.14,
        len = W * 0.4;
      if (use === 'quay') {
        shelf(center, 0.48, len, 0.12, 0.43, '#ac6748', 0.85);
        for (const s of [-1, 1]) shelf(center + s * len * 0.38, 0.07, 0.14, 0.42, 0.36, wood, 0.89);
        return;
      }
      if (index === 0) {
        // Post office. A freestanding vermilion postbox, white postal mark.
        const u = L * 0.78;
        shelf(u, 0.09, 0.22, 0.59, 0.22, shade, 0.59);
        shelf(u, 0.58, 0.52, 0.69, 0.46, '#dc3c29', 0.48);
        shelf(u, 1.24, 0.59, 0.095, 0.55, '#ec492b', 0.442);
        panel(u, 1.095, 0.39, 0.085, shade, 0.952);
        panel(u, 0.96, 0.25, 0.042, cream, 0.954);
        panel(u, 0.88, 0.25, 0.042, cream, 0.954);
        panel(u, 0.746, 0.045, 0.142, cream, 0.954);
      } else if (index === 1) {
        // Fruit crates with oranges and green mangoes.
        shelf(center, 0.14, len, 0.56, 0.6, '#bb7641', 0.27);
        for (let j = 0; j < 2; j++) panel(center, 0.29 + j * 0.21, len, 0.052, wood, 0.882);
        for (let i = 0; i < 7; i++) {
          const u = center + (len * (i - 3)) / 7,
            hue = ['#ff9638', '#ffd444', '#9bbb45'][Math.floor(i * 0.41)];
          const top = at(u, 0.94 + (i % 2) * 0.076, 0.58),
            a = at(u - 0.2, 0.7, 0.42),
            b = at(u + 0.2, 0.7, 0.42),
            c = at(u + 0.2, 0.7, 0.79),
            e = at(u - 0.2, 0.7, 0.79);
          tri(e, c, top, hue);
          tri(b, c, top, hue);
          tri(a, e, top, hue);
          tri(a, b, top, hue);
        }
      } else if (index === 2) {
        // Wind chimes with dangling paper strips.
        for (let j = -1; j <= 1; j++) {
          const u = center + j * len * 0.3,
            b = 1.53 + (j === 0 ? 0.23 : 0);
          panel(u, b, 0.036, 0.8, wood, 0.53);
          shelf(u, b, 0.23, 0.21, 0.22, 'lantern', 0.42);
          panel(u, b - 0.42, 0.125, 0.32, [cream, '#e7734e', '#65c6bc'][j + 1], 0.53);
        }
      } else if (index === 3) {
        // Blue fishmonger, a striped life ring hung at the window.
        const u = W * 0.235;
        const circle = (a, r) => at(u + r * Math.cos(a), 1.32 + r * Math.sin(a), 0.223);
        for (let i = 0; i < 16; i++) {
          const a = (i * Math.PI) / 8,
            b = a + Math.PI / 8;
          quad(
            circle(a, 0.39),
            circle(a, 0.25),
            circle(b, 0.25),
            circle(b, 0.39),
            i % 4 === 0 ? '#ee482e' : cream
          );
        }
        panel(u, 1.69, 0.048, 0.39, cream, 0.206);
      } else if (index === 4) {
        // Tea shop lattice and a low red bench for visitors.
        for (let j = -4; j <= 4; j++)
          panel(center + j * len * 0.128, 0.67, valance * 0.028, valance - 1.2, wood, 0.186);
        shelf(center, 0.51, len, 0.12, 0.46, '#c24533', 0.76);
        for (const s of [-1, 1]) shelf(center + s * len * 0.38, 0.09, 0.14, 0.42, 0.36, wood, 0.82);
      } else {
        // A stack of books on each shelf.
        for (const b of [0.67, 1.19]) {
          for (let i = -5; i <= 5; i++) {
            const k = Math.abs(3 * i + Math.floor(b * 6));
            panel(
              center + (i * len) / 11,
              b,
              len / 11 - 0.02,
              0.24 + 0.056 * (k % 4),
              [cream, '#cf503a', '#6ca787', '#ffb738', '#e98967'][k % 5],
              0.165
            );
          }
          panel(center, b - 0.05, len + 0.05, 0.067, wood, 0.195);
        }
      }
    }
    if (!high) {
      plasterWall();
      continue;
    }
    const winH = Math.min(1.48, h - floor - 0.99);
    const balcony = detail && (main || plan % 3 === 0);
    if (balcony) {
      windowBay(0, floor + 0.34, W * 0.54, winH + 0.19, false);
      const length = W * 0.66,
        depth = 0.86;
      shelf(0, floor - 0.03, length, 0.18, depth, wood);
      panel(0, floor + 0.82, length, 0.105, frame, depth);
      panel(0, floor + 0.22, length, 0.11, frame, depth);
      for (let i = 0; i <= 8; i++) panel(length * (i / 8 - 0.5), floor + 0.12, 0.083, 0.74, frame, depth);
      for (const s of [-1, 1]) {
        const u = s * length * 0.5;
        quad(
          at(u, floor + 0.82),
          at(u, floor + 0.925),
          at(u, floor + 0.925, depth),
          at(u, floor + 0.82, depth),
          frame
        );
      }
      if (use === 'quay' || plan % 2 === 0) {
        // Linen folded over the rail, with a small breeze lifting the hems.
        for (let i = 0; i < 3; i++) {
          const u = length * (i * 0.191 - 0.32),
            b = floor + [0.22, 0.36, 0.15][i],
            t = floor + 0.96;
          const color = [cream, '#f6a44e', '#8fd6cd'][i];
          const l = at(u - 0.045, b, 1.06),
            r = at(u + 0.49, b + 0.07, 1.13);
          quad(l, r, at(u + 0.54, t, 0.87), at(u, t, 0.87), color);
        }
      } else {
        const len = length * 0.77;
        shelf(0, floor + 0.49, len, 0.25, 0.4, '#a65337', depth);
        shelf(0, floor + 0.72, len + 0.08, 0.08, 0.46, '#e09a67', depth);
        for (let j = -4; j <= 4; j++) {
          const u = j * len * 0.104;
          bloom(
            ...at(u, floor + 0.79, depth + 0.24 + 0.08 * Math.cos(j)),
            0.24 + 0.049 * (j % 3),
            0.185,
            j % 3 ? ['#ff715c', '#ffce46', '#fff0a2', '#eb7795', '#ffc8ce', '#dea5ff'][index] : cream
          );
        }
      }
    } else for (const s of [-1, 1]) windowBay(s * L * 0.44, floor + 0.57, W * 0.235, winH, false);
    plasterWall();
  }
}

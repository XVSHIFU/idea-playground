import * as T from 'three';
import { Paint } from './tram.js';
import { smooth } from './line.js';

const cream = 0xffefc6,
  wood = 0x774435,
  honey = 0xda914d,
  brass = 0xeeb151;
const coats = [0x278076, 0xce4842, 0x438899, 0x36659d, 0x447055, 0x975171];
const cotton = [0xdd725a, 0x69ae8a, 0xf8ce66, 0x66b9c5, 0xeb956b, 0x8a87b3];
let wallpaper;

// Only the rear wall is painted. The return walls, drapes, desk, light,
// sill and everything in front of the desk have independent parallax.
function paper() {
  const art = document.createElement('canvas');
  art.width = 1024;
  art.height = 256;
  const c = art.getContext('2d');
  function rect(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function disc(x, y, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, 2 * Math.PI);
    c.fill();
  }
  const inks = ['#305d58', '#e2873a', '#a24239', '#fcd793', '#8ca984', '#f9edc0'];
  for (let i = 0; i < 4; i++) {
    c.save();
    c.translate(i * 256, 0);
    c.beginPath();
    c.rect(0, 0, 256, 256);
    c.clip();
    rect(0, 0, 256, 256, ['#ffc785', '#d9b185', '#e5c68e', '#aed5bc'][i]);
    for (let x = 3; x < 256; x += 13) rect(x, 0, 2, 256, '#76340510');
    // A picture in a double frame, or an old kitchen clock.
    if (i % 2 === 0) {
      rect(146, 60, 80, 63, '#7b4224');
      rect(149, 63, 74, 57, '#ffe3a9');
      rect(154, 68, 64, 47, '#77b2b0');
      disc(203, 80, 7, '#fff4c7');
      rect(154, 97, 64, 18, '#40777c');
      c.fillStyle = '#fff3d2';
      c.beginPath();
      c.moveTo(184, 75);
      c.lineTo(184, 99);
      c.lineTo(164, 99);
      c.fill();
      rect(166, 101, 33, 4, '#9e4631');
    } else {
      disc(66, 79, 27, '#763825');
      disc(66, 79, 23, '#ffeaba');
      disc(66, 79, 3, '#48281f');
      rect(65, 62, 2, 17, '#47261f');
      rect(66, 78, 12, 2, '#47261f');
      for (let j = 0; j < 12; j++)
        disc(66 + 19 * Math.sin(j * 0.524), 79 + 19 * Math.cos(j * 0.524), 1.32, '#783b26');
    }
    const x0 = i % 2 === 0 ? 3 : 135;
    for (let row = 0; row < 2; row++) {
      const b = 102 + 53 * row;
      rect(x0, b, 116, 10, '#8b512c');
      rect(x0, b, 116, 2, '#f6b665');
      rect(x0, b + 10, 116, 7, '#74260048');
      let x = x0 + 5;
      for (let j = 0; j < 8; j++) {
        const w = 7 + ((j * 5 + row) % 8),
          h = 21 + ((j * 7 + i * 11 + row * 13) % 20);
        rect(x, b - h, w, h, inks[(j + row * 2 + i) % 6]);
        rect(x + 1, b - h + 4, w - 2, 2, '#f8d796');
        rect(x + 1, b - 7, w - 2, 2, '#e3a871');
        x += w + 2;
      }
    }
    rect(0, 179, 256, 77, '#875535');
    for (let x = 4; x < 256; x += 32) rect(x, 184, 3, 72, '#653722');
    rect(0, 172, 256, 8, '#c37f40');
    const shadow = c.createRadialGradient(134, 113, 15, 134, 113, 187);
    shadow.addColorStop(0, '#fffccc44');
    shadow.addColorStop(0.65, '#6c27152e');
    shadow.addColorStop(1, '#35122a9b');
    rect(0, 0, 256, 256, shadow);
    c.restore();
  }
  const map = new T.CanvasTexture(art);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}

// Four weights cover dawn, noon, sunset and night. Interpolating across the
// last interval lets the first kitchens light up before the sky turns pale.
function lighting(hours) {
  wallpaper ||= paper();
  const material = new T.MeshBasicMaterial({ map: wallpaper, side: T.DoubleSide, vertexColors: true });
  material.onBeforeCompile = (s) => {
    s.uniforms.hours = { value: hours };
    s.vertexShader =
      'uniform vec4 hours; attribute vec4 routine; attribute vec2 lamp;\n' +
      s.vertexShader.replace(
        '#include <color_vertex>',
        `
        #include <color_vertex>
        float onDuty=dot(hours,routine);
        vec3 sky=hours.x*vec3(.62,.57,.55)+hours.y*vec3(.91,.96,1.)+
                 hours.z*vec3(.74,.50,.37)+hours.w*vec3(.078,.105,.205);
        vec3 bulb=vec3(1.36,.833,.392)*onDuty;
        vColor.rgb*=sky+bulb*lamp.x;
        vColor.rgb+=bulb*lamp.y;
      `
      );
    s.fragmentShader = s.fragmentShader.replace(
      '#include <map_fragment>',
      `
      if(vMapUv.x>0.0) {
        #include <map_fragment>
      }
    `
    );
  };
  return material;
}

// All interiors on an island share one indexed mesh. Only each moving
// joint's small span of vertices needs uploading on subsequent frames.
export function makeRooms(root, index, lightField) {
  const paint = new Paint(),
    uv = [],
    routine = [],
    lamp = [],
    poses = [];
  const hours = new T.Vector4(),
    p = new T.Vector3();
  const foreground = [],
    focus = new T.Vector3();
  let mesh, lastTime, lastPhase, insideCount;
  function add(spec) {
    const { size, height, nx, nz, seed, at, neighbour, shopfront } = spec;
    const [x, y, z] = at(0, 0, 0),
      scale = height / 1.38;
    const local = new T.Object3D();
    local.position.set(x, y, z);
    local.rotation.y = Math.atan2(nx, nz);
    local.scale.y = scale;
    local.updateMatrixWorld();
    const daily = shopfront
      ? [0.31, 0.17, 0.85, 0.86]
      : neighbour < 0
        ? [0.46, 0.06, 0.44, 0.96]
        : neighbour > 0
          ? [0.21, 0.03, 0.29, 0.61]
          : [
              [0.03, 0, 0.47, 0.1],
              [0.5, 0.025, 0.91, 0.63],
              [0.08, 0.02, 0.14, 0.96],
              [0.35, 0, 0.76, 0.28],
              [0.02, 0, 0.38, 0.87],
            ][seed % 5];
    const duties = daily.map((level) => Math.round(level * 255));
    const side = seed % 2 ? 1 : -1;
    if (neighbour) lightField.lamp(x, y + height * 0.49, z, 1.89, 2.03, 1.82, 0.82 * daily[3]);
    function place(part, node, gain = 1, glow = 0) {
      const first = paint.p.length / 3;
      for (const id of part.idx) paint.idx.push(first + id);
      for (let i = 0; i < part.p.length; i += 3) {
        const { x: u, y: v, z: d } = p.fromArray(part.p, i).applyMatrix4(node.matrixWorld);
        paint.p.push(u, v, d);
        // Soft top light and a rim facing the hanging lamp. The sill
        // stays cool where it leaves the light of the room.
        const shade = 0.79 + 0.27 * part.n[i + 1] - 0.2 * part.n[i] * side + 0.095 * part.n[i + 2];
        paint.c.push(part.c[i] * shade, part.c[i + 1] * shade, part.c[i + 2] * shade);
        const k =
          1 -
          Math.min(
            0.78,
            Math.abs((u - x) * nz - (d - z) * nx - side * size * 0.24) * 0.4 + Math.abs(v - y - 0.92) * 0.49
          );
        lamp.push(gain * (0.37 + 1.18 * k), glow);
        routine.push(...duties);
        uv.push(0, 0);
      }
      return first;
    }
    const walls = new Paint();
    furniture(walls, spec, index, side);
    const corner = place(walls, local) * 2;
    const l = ((seed % 4) + 0.02) / 4,
      r = l + 0.24;
    uv.splice(corner, 8, l, 0.02, r, 0.02, r, 0.98, l, 0.98);
    const lamps = new Paint();
    pendant(lamps, size * 0.247 * side, shopfront);
    place(lamps, local, 1.1, 0.58);
    if (!shopfront) {
      const transom = new Paint();
      topLight(transom, size, neighbour);
      place(transom, local, 0.077, 0.011);
    }
    if (neighbour) {
      focus.set(x, y + 0.65, z);
      foreground.push(closeUp);
    }

    function closeUp() {
      const crest = new Paint();
      islandCrest(crest, size, index);
      place(crest, local, 0.69, 0.026);
      const props = new Paint();
      dressing(props, index, neighbour);
      place(props, local, 0.72);

      const joints = [];
      function joint(parent, x, y, z, draw) {
        const node = new T.Object3D();
        node.position.set(x, y, z);
        parent.add(node);
        node.updateWorldMatrix(true, false);
        const part = new Paint();
        draw(part);
        joints.push({ node, points: new Float32Array(part.p), first: place(part, node, 0.77) });
        return node;
      }
      const behave = neighbour < 0 ? resident(joint, local, index) : pet(joint, local, index);
      const clock = seed % 2 ? wallClock(joint, local, size, spec.depth) : null;
      poses.push((time, phase) => {
        behave(time + seed * 0.39, hours);
        if (clock) clock(phase);
        local.updateMatrixWorld();
        const position = mesh.geometry.getAttribute('position');
        for (const { node, points, first } of joints) {
          for (let j = 0; j < points.length; j += 3) {
            p.fromArray(points, j).applyMatrix4(node.matrixWorld);
            position.setXYZ(first + j / 3, p.x, p.y, p.z);
          }
        }
        const start = joints[0],
          end = joints.at(-1);
        position.addUpdateRange(start.first * 3, (end.first - start.first) * 3 + end.points.length);
      });
    }
  }
  return {
    add,
    build() {
      insideCount = paint.idx.length;
      for (const closeUp of foreground) closeUp();
      foreground.length = 0;
      mesh = paint.finish(lighting(hours), root, 'Rooms');
      const geo = mesh.geometry;
      geo.deleteAttribute('normal');
      geo.getAttribute('position').setUsage(T.DynamicDrawUsage);
      geo.setAttribute('routine', new T.Uint8BufferAttribute(routine, 4, true));
      geo.setAttribute('lamp', new T.Float32BufferAttribute(lamp, 2));
      geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      uv.length = routine.length = lamp.length = 0;
    },
    update(time, night, nearby, reduced, phase, paned, eye) {
      const dawn = phase < 1 ? 1 - smooth(phase) : phase > 3 ? 1 - night : 0;
      const evening = phase < 2 ? smooth(phase - 1) : phase < 3 ? 1 - night : 0;
      hours.set(dawn, 1 - dawn - night - evening, evening, night);
      paned.userData.hours?.copy(hours);
      mesh.visible = nearby;
      if (!nearby) return;
      // Keep the same recess and lighting as the train moves out of town.
      // The moving figures are about nine pixels tall at this distance.
      const close =
        !eye ||
        p.copy(focus).applyQuaternion(root.quaternion).add(root.position).distanceToSquared(eye) < 54 * 54;
      mesh.geometry.setDrawRange(0, close ? Infinity : insideCount);
      const t = reduced ? 0 : time;
      if (!close || (t === lastTime && phase === lastPhase)) return;
      lastTime = t;
      lastPhase = phase;
      const position = mesh.geometry.getAttribute('position');
      position.clearUpdateRanges();
      for (const pose of poses) pose(t, phase);
      position.needsUpdate = true;
    },
  };
}

function quad(g, a, b, c, d, tint) {
  const base = g.p.length / 3,
    color = new T.Color(tint);
  g.p.push(...a, ...b, ...c, ...d);
  for (let j = 0; j < 4; j++) {
    g.n.push(0, 0, 1);
    g.c.push(color.r, color.g, color.b);
  }
  g.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
}

function pendant(g, x, shopfront) {
  const y = shopfront ? 0.81 : 0.92;
  g.cyl(x, y, -0.36, 0.078, 0.128, 0xffcd79, 0, 0, 0, 7, 1.56);
  quad(
    g,
    [x - 0.07, y - 0.096, -0.344],
    [x + 0.07, y - 0.096, -0.344],
    [x + 0.071, y - 0.062, -0.344],
    [x - 0.071, y - 0.062, -0.344],
    0xfff2ba
  );
}

function furniture(g, { size, depth, shopfront, seed, neighbour }, index, side) {
  const l = size / 2,
    d = -depth,
    h = 1.38;
  // Cabinets and trim rest against a wall. Omit the hidden back faces.
  function post(x, y, z, w, a, b, tint) {
    const left = x - w / 2,
      right = x + w / 2,
      t = y + a / 2,
      bottom = y - a / 2,
      front = z + b / 2,
      back = z - b / 2;
    const lit = new T.Color(tint).multiplyScalar(1.19);
    const shaded = new T.Color(tint).multiplyScalar(0.52);
    quad(g, [left, bottom, front], [right, bottom, front], [right, t, front], [left, t, front], tint);
    quad(g, [left, t, front], [right, t, front], [right, t, back], [left, t, back], lit);
    for (const side of [left, right])
      quad(g, [side, t, front], [side, bottom, front], [side, bottom, back], [side, t, back], shaded);
  }
  // Window recess, with a return on all four edges.
  quad(g, [-l, 0, d], [l, 0, d], [l, h, d], [-l, h, d], 0xffffff);
  for (const s of [-1, 1]) {
    const x = s * l;
    quad(g, [x, 0, d], [x, 0, 0], [x, h, 0], [x, h, d], s > 0 ? 0x995731 : 0xb17645);
  }
  quad(g, [-l, 0, d], [l, 0, d], [l, 0, 0.06], [-l, 0, 0.06], wood);
  quad(g, [-l, h, d], [l, h, d], [l, h, 0], [-l, h, 0], 0x633637);

  const u = size * 0.247 * side,
    y = shopfront ? 0.81 : 0.92;
  post(u, (1.38 + y) / 2, -0.36, 0.016, 1.38 - y, 0.016, wood);
  post(u, y + 0.077, -0.36, 0.095, 0.042, 0.084, wood);
  // A separate layer of furniture so the small objects slide in front
  // of the painted bookcase when viewed from a moving train.
  const desk = neighbour < 0 ? 0.168 : 0.54;
  post(0, 0.071, -0.028 - desk / 2, size, 0.135, desk - 0.016, 0x935338);
  post(0, 0.144, -0.019 - desk / 2, size, 0.053, desk, 0xde9348);
  if (!neighbour) {
    const length = size * 0.36;
    post(-u, 0.5, d + 0.135, length, 0.054, 0.24, wood);
    for (let j = 0; j < 5; j++) {
      const b = 0.135 + 0.054 * ((seed + j * 2) % 3);
      post(
        -u + length * 0.147 * (j - 2),
        0.527 + b / 2,
        d + 0.183,
        length * 0.12,
        b,
        0.122,
        [cream, 0x923e36, 0x5a9067, brass, 0x306971][(seed + j) % 5]
      );
    }
    if (seed % 3 === 1) {
      g.cyl(u, 0.289, -0.17, 0.123, 0.236, 0x448788, 0, 0, 0, 6, 0.7);
      g.cyl(u, 0.432, -0.17, 0.067, 0.056, cream, 0, 0, 0, 6, 1);
    } else {
      post(u, 0.224, -0.194, 0.368, 0.117, 0.192, 0x457852);
      post(u, 0.308, -0.188, 0.29, 0.051, 0.173, cream);
      post(u, 0.373, -0.186, 0.327, 0.078, 0.184, 0xc45634);
    }
  }
  if (!shopfront) {
    // Sky in the top light, two tied linen folds, and an open sash below.
    const bar = 1.087;
    if (neighbour) {
      post(0, 0.063, 0.003, size, 0.024, 0.037, honey);
      for (let i = -2; i <= 2; i++) post(l * i * 0.36, 0.094, 0.012, 0.058, 0.012, 0.024, brass);
    }
    for (const s of [-1, 1]) {
      post(s * l, 0.69, 0.002, 0.054, 1.38, 0.077, cream);
      post(s * l * 0.42, 1.22, 0.015, 0.043, 0.281, 0.042, cream);
      const cloth = cotton[neighbour ? index : seed % 6];
      for (let i = 0; i < 4; i++) {
        const edge = (j, t) => [s * (l - l * t * j * 0.25), 0, -0.117 - (j % 2) * 0.064];
        const a = edge(i, 0.41),
          b = edge(i + 1, 0.41),
          c = edge(i + 1, 0.14),
          e = edge(i, 0.14);
        const f = edge(i, 0.27),
          k = edge(i + 1, 0.27);
        a[1] = b[1] = 1.12;
        c[1] = e[1] = 0.47;
        f[1] = 0.17 + 0.033 * (i % 2);
        k[1] = 0.17 + 0.033 * ((i + 1) % 2);
        const tint = i % 2 ? new T.Color(cloth).multiplyScalar(0.59) : cloth;
        quad(g, a, b, c, e, tint);
        quad(g, e, c, k, f, tint);
      }
      post(s * l * 0.925, 0.47, -0.108, l * 0.173, 0.063, 0.078, brass);
      if (neighbour) {
        const x = s * l * 0.826;
        g.rod([x, 0.468, -0.09], [x - s * 0.035, 0.385, -0.08], 0.007, brass, 5);
        g.cyl(x - s * 0.034, 0.361, -0.08, 0.014, 0.059, brass, 0, 0, 0, 6, 1.92);
        post(s * l, 0.69, 0.054, 0.013, 1.34, 0.023, brass);
      }
    }
    post(0, bar, 0.017, size, 0.056, 0.078, cream);
    post(0, h - 0.025, 0.01, size, 0.053, 0.056, cream);
    post(0, 0.005, 0.032, size + 0.093, 0.068, 0.17, 0xefc284);
  }
}

// Cobalt glass catches the cool sky above the open lower sash.
function topLight(g, size, neighbour) {
  const l = size * 0.5;
  quad(
    g,
    [-l, 1.06, -0.058],
    [l, 1.06, -0.058],
    [l, 1.38, -0.058],
    [-l, 1.38, -0.058],
    neighbour ? 0x508598 : 0x6c9d9c
  );
  if (!neighbour) return;
  for (const x of [-0.48, -0.08, 0.401]) {
    quad(
      g,
      [x - 0.089, 1.077, -0.049],
      [x - 0.017, 1.077, -0.049],
      [x + 0.085, 1.367, -0.049],
      [x + 0.014, 1.367, -0.049],
      0x70aabb
    );
    quad(
      g,
      [x + 0.002, 1.077, -0.049],
      [x + 0.029, 1.077, -0.049],
      [x + 0.134, 1.367, -0.049],
      [x + 0.106, 1.367, -0.049],
      0x82b8c4
    );
  }
}

function islandCrest(g, size, index) {
  const l = size * 0.5;
  for (const s of [-1, 1]) {
    const dx = s * l * 0.42;
    quad(g, [dx, 1.214, -0.025], [dx, 1.235, -0.025], [0, 1.366, -0.025], [0, 1.344, -0.025], brass);
    quad(g, [dx, 1.214, -0.025], [dx, 1.235, -0.025], [0, 1.116, -0.025], [0, 1.094, -0.025], brass);
  }
  const y = 1.228;
  if (index === 0) {
    quad(
      g,
      [-0.106, y - 0.055, 0],
      [0.106, y - 0.055, 0],
      [0.106, y + 0.055, 0],
      [-0.106, y + 0.055, 0],
      cream
    );
    for (const s of [-1, 1]) g.rod([s * 0.106, y + 0.055, 0.006], [0, y, 0.006], 0.006, honey, 4);
    dot(g, 0, y, 0.015, 0.025, 0xe34432);
  } else if (index === 1) {
    dot(g, 0, y - 0.008, 0, 0.073, 0xffb037);
    g.orb(0.048, y + 0.065, 0.007, 0.062, 0.023, 0.005, 0x86cb64, 0, 0, 0.34, 6);
  } else if (index === 2) {
    for (const s of [-1, 1]) {
      dot(g, s * 0.049 - 0.021, y - 0.038, 0, 0.037, cream);
      g.rod([s * 0.049, y - 0.038, 0], [s * 0.049, y + 0.073, 0], 0.011, cream, 5);
    }
    g.rod([-0.05, y + 0.063, 0], [0.05, y + 0.081, 0], 0.015, cream, 5);
  } else if (index === 3) {
    quad(
      g,
      [-0.096, y - 0.041, 0],
      [0.073, y - 0.041, 0],
      [0.016, y + 0.072, 0],
      [0.01, y + 0.072, 0],
      cream
    );
    quad(
      g,
      [-0.107, y - 0.054, 0],
      [0.105, y - 0.054, 0],
      [0.059, y - 0.079, 0],
      [-0.055, y - 0.079, 0],
      0xff8742
    );
  } else if (index === 4) {
    for (let j = 0; j < 5; j++)
      dot(g, 0.058 * Math.sin(1.257 * j), y + 0.058 * Math.cos(1.257 * j), 0, 0.035, cream);
    dot(g, 0, y, 0.009, 0.04, 0xffaf1c);
  } else {
    const point = (j) => {
      const radius = j % 2 ? 0.042 : 0.11,
        angle = (j * Math.PI) / 5;
      return [radius * Math.sin(angle), y + radius * Math.cos(angle), 0];
    };
    for (let j = 0; j < 10; j += 2) quad(g, [0, y, 0], point(j - 1), point(j), point(j + 1), brass);
  }
}

function dressing(g, index, neighbour) {
  function shadow(x, z, r, b = 0.172) {
    g.orb(x, b, z, r, 0.004, r * 0.66, 0x9d5b37, 0, 0, 0, 8);
  }
  if (neighbour > 0) {
    shadow(0.012, -0.261, 0.242);
    for (const s of [-1, 1]) shadow(-0.04 + s * 0.088, -0.098, 0.09);
    // A little striped ceramic planter and rosemary under the sash.
    shadow(-0.366, -0.146, 0.11);
    g.cyl(-0.364, 0.247, -0.16, 0.085, 0.148, coats[index], 0, 0, 0, 8, 0.74);
    g.cyl(-0.364, 0.304, -0.16, 0.092, 0.033, cream, 0, 0, 0, 8, 0.99);
    for (const j of [-1, 0, 1]) {
      g.orb(
        -0.366 + j * 0.052,
        0.358,
        -0.153,
        0.032,
        0.085,
        0.027,
        j === 1 ? 0x458354 : 0x7fa956,
        0,
        0,
        -j * 0.77,
        6
      );
    }
    g.orb(-0.365, 0.445, -0.147, 0.039, 0.037, 0.035, 0xff923a, 0, 0, 0, 7);
  } else {
    for (const s of [-1, 1]) {
      const x = 0.365 * s;
      shadow(x, -0.109, 0.107);
      if (s > 0) {
        g.cyl(x, 0.188, -0.107, 0.086, 0.026, cream, 0, 0, 0, 9, 0.86);
        g.cyl(x, 0.251, -0.107, 0.052, 0.116, cotton[index], 0, 0, 0, 9, 0.82);
        g.cyl(x, 0.307, -0.107, 0.053, 0.016, cream, 0, 0, 0, 9);
        g.cyl(x, 0.316, -0.107, 0.044, 0.005, wood, 0, 0, 0, 9);
        g.ring(x + 0.052, 0.259, -0.107, 0.033, 0.009, cream, 0, 0, 0, 8);
      } else {
        g.box(x, 0.191, -0.113, 0.18, 0.034, 0.138, 0xb54330, 0, 0, 0.16);
        g.box(x, 0.218, -0.109, 0.174, 0.024, 0.131, cream, 0, 0, 0.16);
        g.box(x + 0.008, 0.247, -0.115, 0.167, 0.036, 0.126, coats[(index + 3) % 6], 0, 0, -0.204);
        g.box(x + 0.011, 0.274, -0.115, 0.165, 0.019, 0.121, cream, 0, 0, -0.204);
      }
    }
  }
}

function wallClock(joint, local, size, depth) {
  const x = (size * (66 / 256 - 0.5)) / 0.96,
    y = (1.38 * (0.98 - 79 / 256)) / 0.96;
  const hand = (length) =>
    joint(local, x, y, -depth + 0.026, (g) => g.box(0, length / 2, 0, 0.012, length, 0.01, wood));
  joint(local, x, y, -depth + 0.012, (g) => dot(g, 0, 0, 0, 0.104, 0xffdf9a));
  const minute = hand(0.089),
    hour = hand(0.064);
  return (phase) => {
    const h = [6.3, 12.1, 17.6, 22.2, 30.3];
    const j = Math.floor(phase) % 4;
    const localHour = h[j] + (h[j + 1] - h[j]) * (phase % 1);
    minute.rotation.z = -Math.PI * 2 * localHour;
    hour.rotation.z = (-Math.PI * localHour) / 6;
  };
}

// Small discs sit just proud of the curved cheeks so that lids can close
// without flattening the entire face.
function dot(g, x, y, z, r, c) {
  g.cyl(x, y, z, r, 0.008, c, Math.PI / 2, 0, 0, 8);
}

function resident(joint, local, index) {
  const coat = coats[index],
    skin = [0xffd39a, 0xdb9668, 0xfbc28b, 0xe8a875, 0xfab07a, 0xffcd93][index];
  const hair = [0x673b32, 0x432c26, 0x773e2a, 0x252434, 0xe4c9aa, 0x412637][index];
  const glasses = index === 0 || index === 4 || index === 5;
  joint(local, 0, 0.286, -0.386, (g) => {
    g.orb(0, 0, 0, 0.214, 0.261, 0.183, coat, 0, 0, 0, 9);
    g.cyl(0, 0.16, 0, 0.114, 0.081, cream, 0, 0, 0, 8, 1.24);
    g.cyl(0, 0.14, 0, 0.124, 0.045, cotton[index], 0, 0, 0, 8, 1.2);
  });
  const head = joint(local, 0, 0.64, -0.305, (g) => {
    g.orb(0, 0.015, -0.019, 0.239, 0.234, 0.224, hair, 0, 0, 0, 12);
    g.orb(0, -0.019, 0.051, 0.211, 0.197, 0.176, skin, 0, 0, 0, 15);
    for (const s of [-1, 1]) {
      g.orb(s * 0.199, -0.04, 0.066, 0.036, 0.05, 0.036, skin, 0, 0, 0, 6);
      g.orb(s * 0.18, 0.042, 0.115, 0.039, 0.123, 0.053, hair, 0, 0, s * 0.24, 7);
      g.orb(s * 0.125, -0.069, 0.189, 0.035, 0.017, 0.009, 0xe47966, 0, s * 0.58, 0, 6);
      if (glasses) g.ring(s * 0.081, -0.02, 0.228, 0.062, 0.006, 0x6d4832, 0, s * 0.17, 0, 10);
    }
    if (glasses) g.rod([-0.019, -0.019, 0.24], [0.019, -0.019, 0.24], 0.006, wood, 5);
    for (let j = -1; j <= 1; j++)
      g.orb(j * 0.078, 0.138, 0.155, 0.069, 0.074, 0.056, hair, 0.17, j * 0.32, -0.46, 7);
    if (index === 3 || index === 1) {
      g.cyl(0, 0.143, 0.047, 0.243, 0.05, index === 3 ? cream : brass, 0, 0, 0, 12, 0.92);
      g.orb(0.015, 0.181, 0.018, 0.222, 0.127, 0.207, index === 3 ? 0xffdd72 : 0xeab74e, 0, 0, 0, 11);
      g.cyl(0, 0.168, 0.018, 0.223, 0.052, coat, 0, 0, 0, 12, 1);
      if (index === 1) g.orb(0.06, 0.292, 0, 0.031, 0.026, 0.041, 0x619046, 0, 0, -0.5, 7);
    } else if (index === 0 || index === 4) {
      g.orb(-0.121, 0.211, -0.087, 0.115, 0.117, 0.131, hair, 0, 0, 0, 9);
      g.orb(0.17, 0.114, 0.159, 0.044, 0.041, 0.036, brass, 0, 0, 0, 6);
    } else {
      g.orb(0.014, 0.177, 0.023, 0.232, 0.116, 0.214, cotton[index], 0, 0, -0.13, 11);
      g.cyl(-0.029, 0.282, 0.01, 0.023, 0.044, coat, 0, 0, 0.17, 7);
    }
    g.rod([-0.029, -0.102, 0.211], [0, -0.115, 0.21], 0.007, 0x873a2f, 5);
    g.rod([0.029, -0.102, 0.211], [0, -0.115, 0.21], 0.007, 0x873a2f, 5);
  });
  const eyes = joint(head, 0, -0.021, 0.217, (g) => {
    for (const s of [-1, 1]) {
      g.orb(s * 0.078, 0, 0, 0.023, 0.034, 0.012, 0x35232a, 0, s * 0.35, 0, 7);
      dot(g, s * 0.078 - 0.004, 0.008, 0.015, 0.008, cream);
    }
  });
  const hands = joint(local, 0, 0.312, -0.092, (g) => {
    switch (index) {
      case 0: // A red wax seal on the last letter.
        g.box(0, 0, 0, 0.311, 0.185, 0.023, cream);
        for (const s of [-1, 1]) g.rod([s * 0.155, 0.091, 0.015], [0, -0.01, 0.018], 0.006, honey, 4);
        dot(g, 0, -0.014, 0.024, 0.028, 0xc23c32);
        break;
      case 1:
        g.orb(0, 0.022, 0.026, 0.128, 0.117, 0.118, 0xff942e, 0, 0, 0, 9);
        g.orb(0.05, 0.138, 0.061, 0.06, 0.021, 0.03, 0x619042, 0, 0, 0.41, 6);
        break;
      case 2: // A small stringed instrument.
        g.orb(-0.07, -0.02, 0, 0.13, 0.119, 0.05, honey, 0, 0, 0, 9);
        g.orb(0.052, 0.017, 0, 0.091, 0.094, 0.044, 0xd58b47, 0, 0, 0, 8);
        dot(g, 0.016, 0.011, 0.048, 0.041, wood);
        g.rod([0.061, 0.033, 0], [0.308, 0.109, 0], 0.031, wood, 6);
        for (const s of [-1, 1])
          g.rod([-0.142, -0.043 + s * 0.009, 0.055], [0.302, 0.111 + s * 0.009, 0.036], 0.003, cream, 4);
        break;
      case 3:
        g.box(0, 0, 0.032, 0.207, 0.066, 0.051, wood);
        for (const s of [-1, 1]) {
          g.cyl(s * 0.085, 0, 0.078, 0.071, 0.15, 0x313e48, Math.PI / 2, 0, 0, 10, 0.81);
          g.cyl(s * 0.085, 0, 0.16, 0.073, 0.022, brass, Math.PI / 2, 0, 0, 10);
          dot(g, s * 0.085, 0, 0.174, 0.059, 0x457584);
          dot(g, s * 0.085 - 0.016, 0.017, 0.182, 0.012, cream);
        }
        break;
      case 4:
        g.cyl(0, 0, 0.015, 0.105, 0.145, 0xb35537, 0, 0, 0, 8, 0.7);
        g.cyl(0, 0.053, 0.015, 0.112, 0.035, honey, 0, 0, 0, 8);
        for (const s of [-1, 1])
          g.orb(s * 0.046, 0.117, 0.021, 0.041, 0.074, 0.045, 0x5e9e4f, 0, 0, -s * 0.68, 7);
        break;
      case 5:
        for (const s of [-1, 1]) {
          g.box(s * 0.083, 0, 0, 0.181, 0.164, 0.024, cream, 0, 0, -s * 0.37, 0.015 * s);
          g.box(s * 0.088, 0, 0.027, 0.192, 0.168, 0.016, 0x2d675e, 0, 0, -s * 0.37);
          g.box(s * 0.091, 0.033, 0.043, 0.115, 0.012, 0.011, brass, 0, 0, -s * 0.37);
        }
        break;
    }
  });
  const arms = [];
  for (const s of [-1, 1]) {
    const grip = joint(hands, s * (index === 1 || index === 4 ? 0.104 : 0.146), -0.029, 0.042, (g) => {
      g.orb(0, 0, 0, 0.056, 0.058, 0.052, skin, 0, 0, 0, 7);
    });
    const sleeve = joint(local, s * 0.18, 0.323, -0.317, (g) =>
      g.cyl(0, 0.5, 0, 0.054, 1, coat, 0, 0, 0, 7, 1.42)
    );
    arms.push({ sleeve, grip });
  }
  const steam = [0, 1, 2].map(() =>
    joint(local, 0.365, 0.326, -0.107, (g) => g.orb(0, 0, 0, 0.012, 0.027, 0.01, cream, 0, 0, 0.34, 6))
  );
  const axis = new T.Vector3(0, 1, 0),
    dir = new T.Vector3();
  return (t, weights) => {
    const a = t * (1.07 + index * 0.061),
      lift = smooth((Math.sin(a) + 0.21) * 1.45);
    const glance = smooth((Math.cos(a * 0.61) - 0.16) * 1.51);
    const busy = weights.y + weights.z * 0.66 + weights.x * 0.32;
    const raise = index === 3 ? lift * 0.281 : index === 4 ? -0.034 + 0.038 * lift : 0.014 + 0.058 * lift;
    head.rotation.set(
      (1 - glance) * (0.109 + busy * 0.19) * (index === 3 ? 1 - lift : 1),
      0.44 * glance + 0.066 * Math.sin(a),
      0.059 * Math.sin(a * 0.82)
    );
    head.position.y = 0.64 + 0.011 * Math.sin(a * 1.8) - 0.018 * weights.w * (1 - glance);
    eyes.scale.y = 1 - 0.932 * smooth((Math.sin(a * 1.39) - 0.976) / 0.024);
    hands.position.y = 0.317 + raise;
    hands.rotation.z = (index === 2 ? 0.15 : 0.076) * Math.sin(a);
    hands.rotation.x = -0.14 * (1 - lift);
    hands.position.z = index === 3 ? -0.05 : -0.09;
    if (index === 3) {
      hands.rotation.y = head.rotation.y * lift;
      hands.position.x = 0.216 * Math.sin(hands.rotation.y);
    }
    hands.updateMatrix();
    for (let j = 0; j < steam.length; j++) {
      const f = (t * 0.63 + j / 3) % 1;
      const wisp = steam[j];
      wisp.position.y = 0.321 + 0.21 * f;
      wisp.position.x = 0.365 + 0.018 * Math.sin(f * 8 + t * 0.97);
      wisp.scale.setScalar(Math.sin(Math.PI * f) * (weights.x + weights.w * 0.61));
    }
    for (const { grip, sleeve } of arms) {
      if (index === 2 && grip.position.x < 0)
        grip.position.y = -0.019 + (0.031 + busy * 0.026) * Math.sin(a * 7.3);
      dir.copy(grip.position).applyMatrix4(hands.matrix).sub(sleeve.position);
      sleeve.scale.y = dir.length();
      sleeve.quaternion.setFromUnitVectors(axis, dir.normalize());
    }
  };
}

function pet(joint, local, index) {
  const rabbit = index === 1 || index === 4;
  const fur = [0xe69947, 0xfff4de, 0x51444a, 0xffdea7, 0xbcb3aa, 0x514052][index];
  const bib = 0xfff0d2;
  const body = joint(local, -0.04, 0.36, -0.293, (g) => {
    g.orb(0, 0, 0, 0.179, 0.201, 0.171, fur, 0, 0, 0, 10);
    g.orb(0, -0.034, 0.076, 0.135, 0.162, 0.112, bib, 0, 0, 0, 9);
  });
  const tail = joint(local, 0.095, 0.226, -0.268, (g) => {
    if (rabbit) g.orb(0.058, 0.007, 0.026, 0.081, 0.08, 0.077, bib, 0, 0, 0, 7);
    else {
      g.tube(
        [
          [0, 0, 0],
          [0.153, 0.024, -0.017],
          [0.229, 0.116, -0.013],
          [0.238, 0.222, -0.011],
          [0.185, 0.27, 0.003],
        ],
        0.043,
        fur,
        9
      );
      g.orb(0.185, 0.27, 0.003, 0.043, 0.046, 0.045, bib, 0, 0, 0, 7);
    }
  });
  const head = joint(local, -0.04, 0.555, -0.208, (g) => {
    g.orb(0, 0, 0, 0.211, 0.174, 0.166, fur, 0, 0, 0, 13);
    for (const s of [-1, 1]) {
      if (rabbit) {
        g.orb(s * 0.088, 0.184, -0.01, 0.058, 0.146, 0.048, fur, 0, 0, -s * 0.21, 8);
        g.orb(s * 0.094, 0.197, 0.018, 0.03, 0.097, 0.023, 0xf49c89, 0, 0, -s * 0.21, 7);
      } else {
        g.cyl(s * 0.122, 0.146, 0.005, 0.009, 0.19, fur, -0.14, 0, -s * 0.374, 5, 11);
        g.cyl(s * 0.136, 0.159, 0.044, 0.007, 0.128, 0xef9780, 0.22, 0, -s * 0.36, 4, 8);
      }
      g.orb(s * 0.032, -0.05, 0.139, 0.05, 0.043, 0.034, bib, 0, 0, 0, 7);
      if (!rabbit)
        for (const v of [-0.072, -0.045]) {
          g.rod([s * 0.106, v, 0.147], [s * 0.224, v + (v < -0.05 ? -0.024 : 0.014), 0.122], 0.003, cream, 4);
        }
    }
    g.orb(0, -0.029, 0.175, 0.019, 0.013, 0.014, 0xba624e, 0, 0, 0, 6);
    for (let j = -1; j <= 1 && !rabbit; j++)
      g.orb(j * 0.052, 0.116, 0.105, 0.017, 0.038, 0.014, 0x99532d, -0.58, j * 0.18, -j * 0.14, 6);
  });
  const eyes = joint(head, 0, 0.009, 0.151, (g) => {
    for (const s of [-1, 1]) {
      g.orb(s * 0.081, 0, 0, 0.025, 0.034, 0.013, 0x231a25, 0, s * 0.29, 0, 8);
      dot(g, s * 0.081 - 0.004, 0.011, 0.013, 0.009, cream);
    }
  });
  joint(local, -0.04, 0.207, -0.078, (g) => {
    for (const s of [-1, 1]) g.orb(s * 0.088, 0, 0, 0.063, 0.043, 0.073, bib, 0, 0, 0, 8);
  });
  return (t, weights) => {
    const glance = Math.sin(t * 1.43);
    const nap = weights.w * (0.87 + 0.13 * Math.sin(t * 0.76)) + weights.x * 0.37;
    const up = 1 - nap;
    eyes.scale.y = 1 - 0.86 * Math.max(smooth((Math.sin(2.03 * t) - 0.973) / 0.027), smooth(nap * 1.4));
    eyes.scale.x = 1 + 0.083 * nap;
    head.position.y = 0.57 + 0.035 * up * glance - 0.218 * nap;
    head.position.z = -0.208 + 0.129 * nap;
    head.rotation.set(
      -0.19 * up * glance,
      0.46 * up * Math.cos(t * 0.92) - 0.153,
      0.212 * up * Math.sin(t * 1.74) + 0.159 * nap
    );
    body.scale.y = 1 - 0.28 * nap;
    body.position.y = 0.36 + 0.009 * Math.sin(t * 2.1) - 0.043 * nap;
    body.position.x = -0.04 + 0.093 * nap;
    tail.rotation.y = 0.39 * Math.sin(t * 1.98);
    tail.rotation.z = -0.149 - 0.372 * nap + (0.14 + 0.22 * up) * Math.sin(t * 2.12);
  };
}

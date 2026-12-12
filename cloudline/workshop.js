import * as T from 'three';
import { Parts } from './rail.js';
import { V } from './line.js';
import { makeTram } from './tram.js';

// A tiny workshop diorama. Use the same renderer and model as the journey,
// but keep the running train and the line clock untouched while choosing a kit.
export function makeWorkshop() {
  const room = new T.Scene(),
    train = makeTram(),
    g = new Parts(),
    glow = new Parts();
  room.background = new T.Color('#cee0d2');
  const sun = new T.DirectionalLight('#ffdeb0', 2.12);
  sun.position.set(-8, 9, 4);
  room.add(train.root, new T.HemisphereLight('#fff6e3', '#c4a37e', 2.02), sun);
  const pine = '#15574d',
    brass = '#dda452',
    cedar = '#814b35',
    wood = '#aa6d40',
    iron = '#393c44',
    glass = '#a5dadc',
    ink = '#29413d';
  const box = (x, y, z, w, h, d, c) => g.box(V(x, y, z), w, h, d, c);
  const oval = (x, y, z, w, h, d, c) => g.geom(new T.SphereGeometry(1, 12, 9), c, V(x, y, z), V(w, h, d));
  for (let i = -19; i <= 19; i++) box(0, -0.215, i * 0.48, 18, 0.19, 0.468, i % 3 ? '#bb845a' : '#bd8c61');
  for (const x of [-0.78, 0.78]) box(x, -0.05, 0, 0.15, 0.11, 18, iron);
  box(0, -0.115, 0, 2.5, 0.04, 11, cedar);
  box(5.35, 3, 0, 0.2, 6.3, 20, '#f3d8af');
  box(0, 3, -8.93, 13, 6.3, 0.26, '#e7b986');
  for (const z of [-8, -4, 0, 4, 8]) {
    box(5.12, 3, z, 0.34, 6.3, 0.34, pine);
    box(5.1, 5.33, z, 0.65, 0.24, 1, cedar);
  }
  for (const z of [-6, -2, 2, 6]) {
    box(5.14, 3.2, z, 0.21, 3.25, 3.43, wood);
    for (const i of [-1, 0, 1])
      for (const j of [-1, 1]) box(5.01, 3.19 + 0.99 * i, z + j * 0.81, 0.12, 0.91, 1.52, glass);
    box(4.93, 1.51, z, 0.68, 0.17, 3.6, cedar);
  }
  for (let i = -8; i <= 8; i++) box(5.02, 0.54, i, 0.18, 1.36, 0.98, i % 2 ? '#35776d' : '#478578');
  box(4.74, 1.2, 0, 0.86, 0.22, 17, cedar);
  for (const z of [-5, 1, 5]) {
    g.rod(V(3.25, 6, z), V(3.25, 4.42, z), 0.035, iron);
    g.geom(new T.CylinderGeometry(0.16, 0.56, 0.29, 12), pine, V(3.25, 4.36, z), V(1, 1, 1));
    glow.rod(V(3.25, 4.19, z), V(3.25, 4.23, z), 0.54, '#ffe8a0');
  }
  for (let i = -2; i <= 2; i++) {
    box(0.14 + i * 1.45, 0.47, -7.65, 1.39, 1.12, 1.6, wood);
    box(0.14 + i * 1.45, 1.04, -7.65, 1.43, 0.12, 1.65, cedar);
    for (const z of [-7.26, -8]) box(0.14 + i * 1.45, 0.48, z, 1.41, 1.2, 0.1, iron);
    for (const j of [-1, 1]) {
      const y = 1.5 + i * 0.065;
      g.rod(
        V(i * 1.45 + j * 0.29, 1.1, -7.45),
        V(i * 1.45 + j * 0.29, y, -7.45),
        0.19,
        j === 1 ? '#994133' : pine
      );
      g.rod(V(i * 1.45 + j * 0.29, y, -7.45), V(i * 1.45 + j * 0.29, y + 0.063, -7.45), 0.22, brass);
    }
  }
  // Oliver in overalls, with his trolley of spanners.
  const x = -2.48,
    z = 3.79;
  for (const i of [-1, 1]) {
    oval(x, 0.025, z + 0.147 * i, 0.19, 0.146, 0.131, iron);
    g.rod(V(x, 0.065, z + 0.147 * i), V(x, 0.62, z + 0.147 * i), 0.121, pine);
    g.rod(V(x, 0.93, z + 0.271 * i), V(x + 0.154, 0.644, z + 0.304 * i), 0.103, '#f7b350');
    oval(x + 0.19, 0.614, z + 0.302 * i, 0.095, 0.11, 0.094, '#faaf79');
  }
  g.rod(V(x, 0.52, z), V(x, 1.04, z), 0.259, pine);
  g.rod(V(x, 1, z), V(x, 1.15, z), 0.227, '#f7b350');
  oval(x, 1.32, z, 0.264, 0.314, 0.272, '#ffbd7a');
  oval(x - 0.134, 1.36, z, 0.16, 0.237, 0.286, '#5a3629');
  oval(x, 1.55, z, 0.299, 0.153, 0.3, pine);
  box(x + 0.224, 1.515, z, 0.314, 0.056, 0.51, pine);
  box(-2.77, 0.342, 5.11, 1.14, 0.85, 1.18, '#b44831');
  for (let i = 0; i < 3; i++) box(-3.35, 0.199 + i * 0.181, 5.11, 0.09, 0.064, 0.88, brass);
  box(-2.77, 0.814, 5.11, 1.2, 0.1, 1.25, iron);
  for (let i = 0; i < 5; i++)
    box(-2.93, 0.89, 4.76 + i * 0.17, 0.63, 0.08, 0.088, i % 2 ? '#d98b50' : '#c7c0a8');
  g.add(room);
  glow.add(room, new T.MeshBasicMaterial({ vertexColors: true }));
  const camera = new T.PerspectiveCamera(27.4, 2.42, 0.1, 70);
  camera.position.set(-11.4, 5.13, 7.92);
  camera.lookAt(0, 2.12, 0);
  return (renderer, canvas, kit) => {
    train.update({ kit, passengers: 0, night: 0.18, next: '奥利弗工坊' });
    const source = renderer.domElement,
      w = source.width,
      h = source.height;
    const pw = Math.min(w, Math.floor(h * camera.aspect), 1200),
      ph = Math.floor(pw / camera.aspect);
    renderer.setViewport(0, 0, pw / renderer.getPixelRatio(), ph / renderer.getPixelRatio());
    renderer.render(room, camera);
    canvas.width = pw;
    canvas.height = ph;
    canvas.getContext('2d').drawImage(source, 0, h - ph, pw, ph, 0, 0, pw, ph);
    renderer.setViewport(0, 0, w / renderer.getPixelRatio(), h / renderer.getPixelRatio());
  };
}

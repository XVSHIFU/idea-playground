import * as T from 'three';

// The water sees simplified lighting on the actual moving meshes. The mirror
// uses the same geometry buffers as the main pass, with no cabin interior,
// character rigs, glass layers, decals, underwater feet or shadow pass.
const vertex = `
  uniform vec3 tint, direction, solar, hemi;
  uniform float night, gold;
  varying vec3 ink;
  varying float height;
  void main() {
    vec4 w = modelMatrix * vec4(position,1.);
    height = w.y;
    vec3 paint = tint;
    #ifdef PAINT
      paint *= color;
    #endif
    float facing = abs(dot(normalize(mat3(modelMatrix)*normal),direction));
    ink = sqrt(max(paint,vec3(0.))) * mix(.68*hemi+solar*(.28*facing+.07), vec3(.19,.245,.36),night);
    #ifdef WINDOW
      ink = mix(vec3(.23,.37,.445), vec3(1.,.705,.32), max(.24*gold,night));
    #endif
    #ifdef BULB
      ink = mix(sqrt(paint),vec3(1.,.78,.39),night);
    #endif
    gl_Position=projectionMatrix*viewMatrix*w;
  }`;
const fragment = `
  varying vec3 ink;
  varying float height;
  void main() {
    if (height<-.045) discard;
    gl_FragColor=vec4(ink,1.);
  }`;

export function tideMirror(renderer, uniforms) {
  const small = matchMedia('(pointer: coarse)').matches;
  const map = new T.WebGLRenderTarget(small ? 336 : 608, small ? 214 : 354);
  const view = new T.PerspectiveCamera();
  view.matrixWorldAutoUpdate = false;
  const reflected = new T.Scene();
  const samples = [],
    palette = new Map();
  function include(source, kind = 'solid') {
    if (!source?.isMesh || source.isInstancedMesh) return;
    const painted = !!source.geometry.attributes.color;
    const c = painted ? 0xffffff : (source.material.color?.getHex() ?? 0xf6ce85);
    const id = kind + '/' + c + '/' + painted;
    if (!palette.has(id)) {
      const defines = {};
      if (painted) defines.PAINT = 1;
      if (kind === 'window') defines.WINDOW = 1;
      if (kind === 'bulb') defines.BULB = 1;
      palette.set(
        id,
        new T.ShaderMaterial({
          vertexShader: vertex,
          fragmentShader: fragment,
          defines,
          uniforms: { ...uniforms, tint: { value: new T.Color(c) } },
          vertexColors: painted,
          side: T.DoubleSide,
        })
      );
    }
    const copy = new T.Mesh(source.geometry, palette.get(id));
    copy.matrixAutoUpdate = false;
    reflected.add(copy);
    samples.push({ source, copy });
  }

  const matrix = new T.Matrix4(),
    flip = new T.Matrix4().makeScale(1, -1, 1),
    projection = new T.Matrix4(),
    eye = new T.Vector3(),
    angle = new T.Quaternion(),
    point = new T.Vector3();
  let sampled = -Infinity,
    light = 0,
    sky = 0;
  return {
    uniforms: { shoreMap: { value: map.texture }, shoreProjection: { value: matrix } },
    setCoast(group) {
      // The wheel animation runs in its vertex shader, sharing the same
      // clock uniform in the two passes.
      reflected.add(group.clone());
    },
    include,
    draw(camera, time, phase, weather, fast) {
      if (
        Math.abs(time - sampled) < (fast ? (small ? 0.086 : 0.047) : 0.23) &&
        Math.abs(phase - light) < 0.021 &&
        Math.abs(weather - sky) < 0.04 &&
        eye.distanceToSquared(camera.position) < (fast ? 0.38 : 1.8) &&
        Math.abs(angle.dot(camera.quaternion)) > 0.99955 &&
        projection.equals(camera.projectionMatrix)
      )
        return;
      sampled = time;
      light = phase;
      sky = weather;
      eye.copy(camera.position);
      angle.copy(camera.quaternion);
      projection.copy(camera.projectionMatrix);
      camera.updateMatrixWorld();
      view.matrixWorld.multiplyMatrices(flip, camera.matrixWorld);
      view.matrixWorldInverse.copy(view.matrixWorld).invert();
      view.projectionMatrix.copy(projection);
      // Cache a wider frustum, including the title-screen's shifted lens.
      for (const i of [0, 5, 8, 9]) view.projectionMatrix.elements[i] *= 0.82;
      matrix.multiplyMatrices(view.projectionMatrix, view.matrixWorldInverse);
      for (const { source, copy } of samples) {
        source.updateWorldMatrix(true, false);
        copy.matrix.copy(source.matrixWorld);
        copy.matrixWorldNeedsUpdate = true;
        const geo = copy.geometry;
        if (!geo.boundingSphere) geo.computeBoundingSphere();
        point.copy(geo.boundingSphere.center).applyMatrix4(copy.matrix);
        copy.visible =
          source.visible && point.distanceToSquared(eye) < (164 + geo.boundingSphere.radius) ** 2;
        for (let p = source.parent; copy.visible && p; p = p.parent) copy.visible = p.visible;
      }
      const previous = renderer.getRenderTarget(),
        alpha = renderer.getClearAlpha();
      renderer.setRenderTarget(map);
      renderer.setClearAlpha(0);
      try {
        renderer.render(reflected, view);
      } finally {
        renderer.setRenderTarget(previous);
        renderer.setClearAlpha(alpha);
      }
    },
  };
}

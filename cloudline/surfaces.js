import * as T from 'three';
import { random } from './line.js';

// The value of a texel is a multiplier around middle grey. Packing
// surfaces in layers keeps the original per-town draw and clean mipmaps.
export const finish = { lime: 0, tile: 1, masonry: 2, timber: 3, foliage: 4, siding: 5, deck: 6, canopy: 7 };
let surfaces;
function makeSurfaces() {
  const N = 256,
    data = new Uint8Array(N * N * 8);
  const paper = document.createElement('canvas');
  paper.width = paper.height = N;
  const ctx = paper.getContext('2d', { willReadFrequently: true });
  const rnd = random(5094);
  function fill(col) {
    ctx.fillStyle = 'rgb(' + col + ',' + col + ',' + col + ')';
    ctx.strokeStyle = ctx.fillStyle;
  }
  function rect(x, y, w, h, col) {
    fill(col);
    ctx.fillRect(x, y, w, h);
  }
  function bake(k, strength = 5) {
    const rgba = ctx.getImageData(0, 0, N, N).data;
    for (let i = 0; i < N * N; i++)
      data[k * N * N + i] = Math.min(255, Math.max(1, rgba[4 * i] + strength * (rnd() - 0.5)));
  }
  function wash(density, scale) {
    for (let i = 0; i < density; i++) {
      const u = rnd() * N,
        v = rnd() * N,
        r = scale * (0.18 + 0.82 * rnd());
      const col = rnd() > 0.5 ? 230 : 30;
      fill(col);
      ctx.globalAlpha = 0.04 + rnd() * 0.052;
      for (let x = u + r > N ? u - N : u; x <= N + r; x += N) {
        for (let y = v + r > N ? v - N : v; y <= N + r; y += N) {
          ctx.beginPath();
          ctx.ellipse(x, y, r, r * (0.42 + (0.42 * (i % 3)) / 2), i, 0, 2 * Math.PI);
          ctx.fill();
        }
      }
    }
    ctx.globalAlpha = 1;
  }
  rect(0, 0, N, N, 129);
  wash(345, 14);
  wash(1400, 4);
  bake(finish.lime, 10);

  // Overlapping clay tiles, with a rolled nose and a darker underside.
  rect(0, 0, N, N, 77);
  for (let j = 8; j >= -1; j--) {
    for (let i = -1; i < 8; i++) {
      const x = i * 32 + (j % 2 === 0 ? 16 : 0),
        y = j * 32;
      const value = 120 + rnd() * 27;
      for (const [dy, c] of [
        [5, 59],
        [3, 82],
        [0, 161],
        [-2, value],
      ]) {
        fill(c);
        ctx.beginPath();
        ctx.moveTo(x + 1, y);
        ctx.lineTo(x + 1, y + 31 + dy);
        ctx.quadraticCurveTo(x + 16, y + 40 + dy, x + 31, y + 31 + dy);
        ctx.lineTo(x + 31, y);
        ctx.fill();
      }
      rect(x + 2, y, 3, 29, value * 0.82);
      rect(x + 23, y, 5, 28, value * 1.09);
    }
  }
  bake(finish.tile, 9);
  rect(0, 0, N, N, 81);
  for (let j = 0; j < 8; j++) {
    for (let i = -1; i < 4; i++) {
      const x = i * 64 + 32 * (j % 2),
        y = j * 32;
      const c = 116 + rnd() * 27;
      rect(x, y, 63, 30, c);
      rect(x + 1, y, 61, 2, 163);
      rect(x + 1, y + 1, 2, 28, 149);
      rect(x + 1, y + 28, 61, 2, 108);
      rect(x + 61, y + 1, 2, 27, 112);
    }
  }
  wash(1100, 6);
  bake(finish.masonry, 14);

  function wood() {
    rect(0, 0, N, N, 128);
    for (let i = 0; i < 780; i++) {
      const x = rnd() * N,
        y = rnd() * N,
        w = 5 + rnd() * 68,
        k = rnd() * 3;
      fill(91 + rnd() * 80);
      ctx.lineWidth = 0.45 + rnd() * 0.87;
      for (const u of [x, x - N]) {
        ctx.beginPath();
        ctx.moveTo(u, y);
        ctx.bezierCurveTo(u + w * 0.55, y - k, u + w * 0.82, y + k, u + w, y);
        ctx.stroke();
      }
    }
    for (let i = 0; i < 7; i++) {
      const x = rnd() * 209 + 22,
        y = rnd() * 234 + 11;
      for (const r of [14, 10, 6, 3]) {
        fill(r % 3 ? 114 : 102);
        ctx.beginPath();
        ctx.ellipse(x, y, r, r * 0.22, 0.03, 0, 2 * Math.PI);
        ctx.stroke();
      }
    }
  }
  wood();
  bake(finish.timber);
  rect(0, 0, N, N, 127);
  wash(490, 24);
  wash(1580, 7);
  for (let i = 0; i < 830; i++) {
    fill(95 + 70 * rnd());
    const x = N * rnd(),
      y = N * rnd();
    ctx.beginPath();
    ctx.ellipse(x, y, 2 + rnd() * 3, 1 + rnd() * 2, x + y, 0, Math.PI * 2);
    ctx.fill();
  }
  bake(finish.foliage);
  wood();
  for (let i = 0; i < 8; i++) {
    rect(0, 32 * i, N, 2, 84);
    rect(0, 32 * i + 2, N, 3, 112);
    rect(0, 32 * i + 30, N, 2, 151);
  }
  bake(finish.siding);
  wood();
  for (let i = 0; i < 8; i++) {
    const y = i * 32;
    rect(0, y, 256, 1.5, 81);
    rect(0, y + 2, 256, 1.5, 152);
    for (const x of [14, 241])
      for (const yy of [y + 7, y + 25]) {
        rect(x, yy, 1.8, 1.8, 78);
        rect(x, yy + 2, 1.8, 0.9, 153);
      }
  }
  bake(finish.deck, 7);
  rect(0, 0, N, N, 129);
  for (let j = 0; j < 8; j++)
    for (let i = 0; i < 8; i++) {
      const x = 32 * i,
        y = 32 * j;
      rect(x, y, 32, 32, 116 + 24 * rnd());
      rect(x, y, 2, 32, 103);
      rect(x + 2, y, 2, 32, 141);
      rect(x, y, 32, 2, 85);
      rect(x, y + 30, 32, 2, 149);
    }
  bake(finish.canopy);
  const texture = new T.DataArrayTexture(data, N, N, 8);
  texture.format = T.RedFormat;
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.magFilter = T.LinearFilter;
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

// Local, low-frequency occlusion and lamp spill. The two channels are
// baked once in station coordinates. Changing time does not move a light.
export function streetLight() {
  const X = 96,
    Z = 104,
    Y = 52,
    n = 1.25;
  const field = new Uint8Array(X * Z * Y * 2);
  const clamp = (v, max) => Math.max(0, Math.min(max, Math.floor(v)));
  function stamp(channel, x, y, z, rx, ry, rz, k, wide = 0, long = 0) {
    const u = (x + 5) * n - 0.5,
      v = (z + 41.6) * n - 0.5,
      h = (y + 10) * n - 0.5;
    const w = wide * 0.5 * n,
      d = long * 0.5 * n;
    rx *= n;
    ry *= n;
    rz *= n;
    const ix = clamp(u - w - rx, X),
      ex = clamp(u + w + rx + 1, X);
    const iz = clamp(v - d - rz, Z),
      ez = clamp(v + d + rz + 1, Z);
    const iy = clamp(h - ry, Y),
      ey = clamp(h + ry + 1, Y);
    for (let a = iy; a < ey; a++)
      for (let b = iz; b < ez; b++) {
        const f = 1 - ((h - a) / ry) ** 2 - (Math.max(0, Math.abs(v - b) - d) / rz) ** 2;
        if (f <= 0) continue;
        let offset = ((a * Z + b) * X + ix) * 2 + channel;
        for (let c = ix; c < ex; c++, offset += 2) {
          const value = f - (Math.max(0, Math.abs(c - u) - w) / rx) ** 2;
          if (value > 0) field[offset] = Math.min(255, field[offset] + Math.round(255 * k * value * value));
        }
      }
  }
  return {
    shadow: (...args) => stamp(0, ...args),
    lamp: (...args) => stamp(1, ...args),
    texture() {
      const tex = new T.Data3DTexture(field, X, Z, Y);
      tex.format = T.RGFormat;
      tex.magFilter = tex.minFilter = T.LinearFilter;
      tex.needsUpdate = true;
      return tex;
    },
  };
}

const vertex = `
  attribute float coating;
  varying vec3 surfaceCoord;
  varying vec3 localP;
  void paintSurface(){
    localP = position;
    vec3 axis = abs(normal);
    vec2 side = vec2(dot(position.xz,vec2(axis.z,axis.x)),position.y);
    vec2 uv=axis.y>.72?position.xz:side;
    float k=coating;
    vec2 scale=vec2(4.);
    if(k==1.||k==7.){
      uv=vec2(axis.x>axis.z?position.z:position.x, -position.y/max(.25,length(axis.xz)));
      scale=k==1.?vec2(3.4,3.55):vec2(2.76,3.4);
    }else if(k==2.){
      scale=vec2(4.3,3.36);
    }else if(k==3.){
      scale=vec2(3.8,1.4);
    }else if(k==4.){
      scale=vec2(2.95);
    }else if(k==5.){
      scale=vec2(4.,2.9);
    }else if(k==6.){
      uv=vec2(position.x-1.57,position.z+14.);
      scale=vec2(5.54,2.8);
    }
    surfaceCoord=vec3(uv/scale,k);
  }
`;
const fragment = `
  uniform highp sampler2DArray surfaces;
  uniform highp sampler3D street;
  uniform float lamplight;
  uniform float shower;
  varying vec3 surfaceCoord;
  varying vec3 localP;
`;

export function streetMaterial(field) {
  surfaces ||= makeSurfaces();
  const solid = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });
  const night = { value: 0 },
    rain = { value: 0 },
    street = { value: field.texture() };
  solid.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, { surfaces: { value: surfaces }, street, lamplight: night, shower: rain });
    shader.vertexShader =
      vertex +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\npaintSurface();');
    shader.fragmentShader =
      fragment +
      shader.fragmentShader
        .replace(
          '#include <color_fragment>',
          `
        #include <color_fragment>
        float grain=texture(surfaces,surfaceCoord).r*2.;
        vec3 cell=(localP.xzy+vec3(5.,41.6,10.))/vec3(76.8,83.2,41.6);
        vec2 shade=texture(street,cell).rg;
        diffuseColor.rgb*=grain*mix(vec3(1.),vec3(.39,.41,.48),shade.r);
      `
        )
        .replace(
          '#include <opaque_fragment>',
          `
        float light=shade.g*(.047+1.14*lamplight);
        outgoingLight += light*(diffuseColor.rgb+vec3(.105))*vec3(1.,.54,.205);
        if (shower>.001 && abs(surfaceCoord.z-4.)>.5) {
          vec3 N=inverseTransformDirection(normal, viewMatrix);
          float rim=1.-max(dot(normal,normalize(vViewPosition)),0.);
          outgoingLight*=1.-.18*shower;
          outgoingLight+=shower*max(0.,N.y)*rim*rim*grain*(vec3(.14,.18,.19)+vec3(.32,.175,.071)*light);
        }
        #include <opaque_fragment>
      `
        );
  };
  return {
    solid,
    update(dusk, wet) {
      night.value = dusk;
      rain.value = wet;
    },
  };
}

// Light reflects at the top of each pane. Curtains at the jambs keep
// the rooms legible after dark, when the sky reflection fades away.
export function windowMaterial() {
  const panes = new T.MeshLambertMaterial({ color: 0x355d69, emissive: 0xffb45a, side: T.DoubleSide });
  const hours = new T.Vector4(0, 1, 0, 0);
  panes.userData.hours = hours;
  panes.onBeforeCompile = (shader) => {
    shader.uniforms.hours = { value: hours };
    shader.vertexShader =
      'varying vec2 pane;varying float house;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\npane=uv;house=occupancy;'
      );
    shader.vertexShader = 'attribute float occupancy;\n' + shader.vertexShader;
    shader.fragmentShader =
      'varying vec2 pane;varying float house;uniform vec4 hours;\n' +
      shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `
        // The lights of the early risers go out first, while other flats
        // only light up after dinner. Both triangles have the same seed.
        float dawn=1.-smoothstep(.39,.66,house);
        float sunset=smoothstep(.23,.63,fract(house*3.2));
        float late=smoothstep(.36,.67,house);
        float lamp=dot(hours.xyz,vec3(.61*dawn,.016,.79*sunset))+.67*totalEmissiveRadiance.r*late;
        float fold=abs(pane.x-.5);
        float curtain=smoothstep(.22,.26,fold-.12*sin(pane.y*3.14159)-house*.055);
        float sill=smoothstep(.08,.13,pane.y);
        float shade=(.72+.31*pane.y-curtain*(.29+.16*sin(47.*pane.x)))*(.51+.49*sill);
        vec3 tint=mix(vec3(1.,.31,.07),vec3(1.,.73,.28),fract(house*11.7));
        totalEmissiveRadiance=tint*shade*lamp;
        float gleam=fract(pane.x+.56*pane.y+house*.32);
        float stripe=smoothstep(.28,.32,gleam)-smoothstep(.45,.48,gleam);
        diffuseColor.rgb*=.67+house*.4+pane.y*.62;
        diffuseColor.rgb+=vec3(.108,.153,.16)*(stripe*.72+curtain*.72)*(1.-lamp);
      `
      );
  };
  return panes;
}

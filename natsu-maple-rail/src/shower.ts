import * as T from 'three'
import type { Light } from './light'
import { V, rng, up, at } from './track'
import { dock, az, outer, bankY, houses } from './lakeside'
import { stop, heading, toWorld } from './frame'
import { gustGLSL } from './weather'
export type Shade = [T.Vector3, number, number, number]
export function shower(scene: T.Scene, l: Light) {
  const roofs: Shade[] = [
    [outer(V(-4.15, 2.86, 0)), az, 2.24, 12.75],
    [outer(V(-7.9, 2.85, 4.4)), az, 2.34, 3.25],
    [outer(V(-7.4, 2.71, 0)), az, 1.96, 2.84],
    [toWorld(V(-4.53, 3.03, 0.19)), heading, 1.85, 9.89],
    [toWorld(V(-8.35, 3.14, 1)), heading, 3.25, 8.23],
    [at(830).p, az, 2, 17],
  ]
  for (let [x, z, w, d, a] of houses)
    roofs.push([outer(V(x, bankY(x, z) + 5.1, z)), az + a, w * 0.5 + 0.66, d * 0.5 + 0.63])
  const cover = Array.from({ length: 10 }, () => new T.Vector4())
  const dims = cover.map(() => new T.Vector4())
  const n = 7650,
    r = rng(1771),
    geo = new T.InstancedBufferGeometry(),
    plane = new T.PlaneGeometry(1, 1)
  geo.index = plane.index
  geo.attributes = { ...plane.attributes }
  const rnd = new Float32Array(n * 4)
  for (let i = 0; i < rnd.length; i++) rnd[i] = r()
  geo.setAttribute('seed', new T.InstancedBufferAttribute(rnd, 4))
  const mat = new T.ShaderMaterial({
    uniforms: { ...l, cover: { value: cover }, dims: { value: dims }, dryCab: { value: new T.Matrix4() } },
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    vertexShader: `uniform float uTime,uTravel;uniform mat4 dryCab;uniform vec4 cover[10],dims[10],uDay,uStorm,uDrip;
 attribute vec4 seed; varying vec2 q;varying vec2 opacity;
 ${gustGLSL}
 void main(){
 float k=uStorm.w,s=uTime*(1.+.35*seed.w),fall=mix(9.,.95,k);
 vec3 wind=vec3(-.74,-fall,.42);
 vec3 p=mod(seed.xyz*vec3(27.,14.,27.)+s*wind-cameraPosition+vec3(13.5,5.,13.5),vec3(27.,14.,27.))+cameraPosition-vec3(13.5,5.,13.5);
 p.x+=k*.38*sin(3.*s+seed.z*98.);
 float g=gust(p.xz,uTime);
 p.xz+=vec2(-.49,.26)*g;
 vec3 body=(dryCab*vec4(p,1.)).xyz;
 bool hide=abs(body.x)<1.485&&abs(body.z)<7.86&&body.y<2.94;
 if(uTravel-body.z>527.7&&uTravel-body.z<576.3&&abs(body.x)<3.9&&body.y<5.)hide=true;
 bool drip=k<.1&&seed.w<.041*smoothstep(.035,.76,uDrip.x)&&uDrip.x>.04&&cover[0].w>.0;
 for(int i=0;i<10;i++){
 vec4 a=cover[i],b=dims[i];if(a.w<0.)break;
 vec3 d=p-a.xyz;
 if(i==0&&drip){p=a.xyz+vec3(b.x*a.w, -2.92*fract(s*(1.504+seed.x)+seed.y),-b.y*a.w)+vec3(b.y,0.,b.x)*(seed.z-.5)*2.*b.z;continue;}
 if(d.y<.12&&abs(dot(d.xz,vec2(b.x,-b.y)))<a.w&&abs(dot(d.xz,b.yx))<b.z)hide=true;
 }
 if(drip){body=(dryCab*vec4(p,1.)).xyz;
    if(abs(body.x)<1.49&&abs(body.z)<7.86&&body.y<2.94)hide=true;}
 if(hide||(!drip&&seed.x>max(uStorm.z,k)*.91+.09)||(!drip&&max(uStorm.z,k)<.005)){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec4 v=viewMatrix*vec4(p,1.);
 float range=length(v.xyz);
 float width=(.005+.00062*range+.003*seed.y);float flake=.022+.029*seed.z;
 vec2 slant=normalize((mat3(viewMatrix)*wind).xy+vec2(.0,.001));
 v.xy+=slant*position.y*(drip?.066:mix(.068+.18*seed.z,flake,k))+vec2(-slant.y,slant.x)*position.x*mix(width,flake,k);
 opacity=vec2(smoothstep(.39,1.61,range)*(1.-smoothstep(7.,13.,range))*(drip?uDrip.x*.41:mix(.11+.17*seed.z,.92,k)*smoothstep(.006,.13,max(k,uStorm.z))),k*(.59+.42*gust(p.xz,uTime)+1.3*uDay.w*exp(-.113*range)));
 q=uv*2.-1.;gl_Position=projectionMatrix*v;
 }`,
    fragmentShader: `varying vec2 opacity,q;uniform vec4 uDay;void main(){
 gl_FragColor=vec4(vec3(.69,.79,.92)*(.14+.779*uDay.z+.26*opacity.y),opacity.x*(1.-smoothstep(.14,1.25,dot(q,q))));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
  })
  mat.forceSinglePass = true
  const mesh = new T.Mesh(geo, mat)
  mesh.frustumCulled = false
  mesh.renderOrder = 3
  scene.add(mesh)
  return {
    roofs,
    draw(p: T.Vector3, car: T.Object3D) {
      mesh.visible = Math.max(l.uStorm.value.z, l.uStorm.value.w, l.uDrip.value.x) > 0.008
      if (!mesh.visible) return
      mat.uniforms.dryCab.value.copy(car.matrixWorld).invert()
      geo.instanceCount =
        l.uStorm.value.w > 0.02 ? [3710, 5790, n][l.uTier.value] : [1420, 2860, 4200][l.uTier.value]
      const sorted = roofs
        .filter((a) => a[0].distanceToSquared(p) < (21 + a[3]) ** 2)
        .sort((a, b) => a[0].distanceToSquared(p) - b[0].distanceToSquared(p))
      cover.forEach((v, i) => {
        if (!sorted[i]) {
          v.w = -1
          return
        }
        const [c, a, w, d] = sorted[i]
        v.set(c.x, c.y, c.z, w)
        dims[i].set(Math.cos(a), Math.sin(a), d, 0)
      })
    },
  }
}

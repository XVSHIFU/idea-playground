import * as T from 'three'
import { V, rng } from './track'
import { seaY, beachX } from './coast'
import type { Light } from './light'
import { aerial } from './almanac'
import { gustGLSL } from './weather'
import { basin } from './basin'
export function ocean(parent: T.Group, l: Light, pool: ReturnType<typeof basin>) {
  const row = [
    -2720, -1150, -792, -493, -330, -255, -201, -162, -144, -133, -125, -116, -107, -99, -90, -78, -72, -67,
    -60, -54, -48, -41, -36, -30, -26, -16, -8, -3, 0, 1, 2, 3, 4, 6, 9,
  ]
  const vs: number[] = [],
    faces: number[] = [],
    uv: number[] = []
  for (let j = 0; j <= 331; j++) {
    const z = j === 0 ? -2800 : j === 331 ? 3100 : -372 + j * 3.5
    row.forEach((x, i) => {
      const a = beachX(z)
      vs.push(a + x, seaY, z)
      uv.push(x, z)
      if (j * i) {
        const q = vs.length / 3 - 1,
          n = row.length
        faces.push(q, q - 1, q - n - 1, q - n - 1, q - n, q)
      }
    })
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(vs, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setIndex(faces)
  const mat = new T.ShaderMaterial({
    uniforms: { ...l, ...pool.uniforms },
    side: T.DoubleSide,
    vertexShader: `uniform float uTime;
 varying vec3 wp,port;varying vec2 beach;varying float bay;
 void main(){
 beach=uv;
 bay=smoothstep(91.,105.,uv.y)*(1.-smoothstep(154.,163.,uv.y))*smoothstep(-129.,-121.,position.x);
 vec3 p=position;float t=uTime;
 float roller=sin(.41*p.x+.12*p.z-1.32*t)+.54*sin(.265*p.x-.116*p.z-.89*t);
 p.y+=roller*(1.-bay*.91)*.19*(1.-smoothstep(-22.,-4.,uv.x))*(1.-smoothstep(-54.,-31.,-abs(uv.x))*.54);
 port=p;wp=(modelMatrix*vec4(p,1.)).xyz;
 vec4 q=projectionMatrix*viewMatrix*vec4(wp,1.);
 q.z=min(q.z,q.w*.999997);
 gl_Position=q;
 }`,
    fragmentShader: `uniform mat4 tideVP;uniform sampler2D mooring;uniform float hasPier;uniform sampler2D uStrata,uMoss;uniform vec3 uSun;uniform float uTime,uBeam,uTier,uSeason;uniform vec4 uTints;
 varying vec3 wp,port;varying vec2 beach; varying float bay;
 ${aerial}
 ${gustGLSL}
 void main(){
 vec3 eye=normalize(cameraPosition-wp);
 float t=uTime;
 vec2 p=wp.xz;
 float d=distance(wp,cameraPosition);
 float reach=1.-smoothstep(50.,422.,d);
 float wind=gust(p*.52,t*.76);
 vec2 swell=texture2D(uStrata,p*vec2(.045,.012)+vec2(-.027,.005)*t).gb-.5;
 vec2 fine=texture2D(uMoss,p*vec2(.36,.67)+swell*.081+vec2(.082,.17)*t).br-.5;
 vec2 ripple=.57*swell+fine*(.49+.36*uStorm.z)*reach;
 vec2 slopes=ripple*(.424+.58*wind+.28*uStorm.z)*(1.-bay*.56);
 float waves=sin(beach.x*.52+beach.y*.051-t*1.504+swell.x*1.21);
 vec3 n=normalize(vec3(slopes.x+.053*(1.-bay)*waves,1.,slopes.y));
 vec3 r=reflect(-eye,n);
 float glint=pow(max(.0,dot(r,uSun)),352.);
 float rim=pow(1.-max(.0,dot(eye,n)),3.4);
 vec3 sky=mix(vec3(.157,.327,.569),vec3(.568,.731,.864),rim)*uDay.z+vec3(1.56,.38,.097)*uDay.y*pow(max(.0,dot(r,uSun)),11.);
 float depth=smoothstep(-1.,42.,-beach.x+3.*swell.y);
 vec3 sea=mix(vec3(.037,.348,.301),vec3(.009,.097,.169),depth);
 sea=mix(sea,vec3(.011,.071,.094),.83*bay);
 sea*=1.+uTints.y*vec3(.33,.13,.093)-uTints.z*vec3(.046,.17,.096);
 sea=mix(sea,vec3(.052,.113,.162)*(.72+.31*(1.-bay)),.78*uTints.w);
 float shade=texture2D(uStrata,p*.002+vec2(.0014,-.00077)*t).g;
 vec3 c=sea*(.81+.44*shade+.338*waves*(1.-bay)+.45*wind)*uDay.z;
 c=mix(c,sky,.075+.49*rim);
 c+=vec3(1.42,1.25,.91)*(glint*2.93+.237*smoothstep(.986,.997,dot(r,uSun)))*uBeam;
 float lace=texture2D(uStrata,p*.39+fine*.33+vec2(.053,.024)*t).b;
 float edge=1.53+1.66*sin(t*1.47-.061*beach.y+.89*swell.x)+.91*cos(t*.52-.21*beach.y)+.43*lace;
 float coast=1.-smoothstep(74.,97.,beach.y);
 float white=exp(-abs(beach.x-edge)*2.7)*(.79+.61*lace)+.623*smoothstep(.79,1.16,waves+.46*lace)*smoothstep(-19.,-4.,beach.x);
 c=mix(c,vec3(.847,.934,.962)*uDay.z,clamp(white*coast+.13*smoothstep(.88,1.03,waves)*smoothstep(.64,.93,lace)*reach*(1.-bay),0.,.98));
 if(beach.x>edge&&coast>.01){
 float damp=1.-smoothstep(2.,8.,beach.x);
 c=mix(vec3(.416,.316,.218)*uDay.z*(.77+.64*lace),sky,.46*damp*(.53+rim));
 }
 if(bay>.0){
 float wall=min(min(abs(port.z-106.83),abs(port.z-154.7)),min(abs(port.x+82.),abs(port.x+122.17)));
 c*=1.-.54*exp(-.85*wall);
 float impact=0.;
 if(abs(port.z-130.)>10.&&port.x< -90.&&port.x> -121.&&d<83.){
   float i=clamp(floor((port.x+116.)/8.92+.5),0.,2.);
   bool farRow=port.z>130.;
   vec2 wharf=port.xz-vec2(-116.+8.92*i,farRow?149.4:111.6);
   float a=farRow?(i<.5?.083:i<1.5?-.125:-.088):(i<.5?-.139:i<1.5?.19:-.095);
   vec2 hull=mat2(cos(a),sin(a),-sin(a),cos(a))*wharf;
   hull/=farRow?(i<.5?-.744:i<1.5?-1.04:-.918):(i<.5?.94:i<1.5?.826:1.);
   float u=clamp((hull.y+3.58)/8.,0.,1.);
   float b=max(abs(hull.x)-1.28*(.847+.21*sin(2.51*u)-.968*pow(u,4.57)),max(-3.56-hull.y,hull.y-4.23));
   c*=1.-.71*exp(-max(0.,b)*1.21);
   float hit=smoothstep(.62,1.23,sin(1.37*t+i*2.71+1.85*hull.y)+3.05*fine.x);
   impact=hit*exp(-15.*abs(b+.143*ripple.y))*smoothstep(.46,.79,lace+.31*fine.y);
 }
 if(hasPier>.5){
   vec4 projected=tideVP*vec4(wp,1.);
   vec2 st=projected.xy/max(.001,projected.w)*.5+.5;
   vec2 safe=smoothstep(vec2(.0),vec2(.068),.5-abs(st-.5));
   vec2 bend=(ripple+.079*vec2(sin(19.*port.z-t),sin(41.*port.x+1.61*t)))*vec2(.085,.176)*(.43+.68*wind)*(.216+.784*reach)*smoothstep(.0,.29,eye.y);
   vec4 pier=texture2D(mooring,clamp(st+bend,.002,.998));
   float alpha=safe.x*safe.y*step(.001,projected.w)*(.427+.38*rim)*smoothstep(.08,.67,bay);
   c=c*(1.-alpha*pier.a)+alpha*min(pier.rgb,vec3(.59))*vec3(.68,.84,.92);
 }
 c+=vec3(.47,.58,.61)*uDay.z*(impact+.33*exp(-9.*wall)*smoothstep(.79,1.39,lace+waves*.39));
 // Spray on the inner faces of the breakwater, suppressed in the lee.
 float breaker=abs(port.x+122.17+.46*swell.x+.24*ripple.y);
 float spray=exp(-breaker*1.49)*smoothstep(90.,116.,port.z)*(1.-smoothstep(147.,165.,port.z));
 c+=vec3(.38,.43,.46)*smoothstep(.27,.86,lace+.11*sin(.73*port.z-2.3*t))*spray*uDay.z;
 float lamp=0.;
 for(int j=0;j<4;j++){
 vec2 pole=vec2(-122.8,108.+float(j)*15.);
 vec2 here=beach+vec2(-96.4,0.);
 vec2 diff=here-pole;
 lamp+=exp(-1.1*abs(diff.y+6.*fine.r)-.125*abs(diff.x));
 }
 c+=vec3(1.,.364,.101)*lamp*bay*uDay.w*(.56+.66*lace);
 }
 float line=smoothstep(175.,2052.,d);
 c=mix(c,uMist,(.13*uTints.y+.057*uTints.x)*smoothstep(40.,280.,d));
 c=mix(c,mix(vec3(.149,.321,.461)*uDay.z,sky,.185),line);
 c=mix(c,uMist,1.-exp(-max(0.,d-9.)*(.0095*uStorm.y+.00092*uStorm.x)));
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
  })
  const water = new T.Mesh(g, mat)
  water.frustumCulled = false
  parent.add(water)
  return water
}

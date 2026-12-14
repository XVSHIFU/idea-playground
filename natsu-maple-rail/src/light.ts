import { aerial } from './almanac'
import { gustGLSL, deckGLSL } from './weather'
import { stop, heading } from './frame'
import * as T from 'three'
import { outer } from './lakeside'
import { harbour } from './coast'
import { radius, L } from './track'
export type Maps = Record<string, T.Texture>
export const lighting = (m: Maps) => ({
  uInn: { value: new T.Vector3(1, 1, 0) },
  uDay: { value: new T.Vector4(1, 0, 1, 0) },
  uStorm: { value: new T.Vector4() },
  uDrip: { value: new T.Vector4() },
  uMist: { value: new T.Vector3(0.48, 0.59, 0.64) },
  uDairy: { value: 1 },
  uHillside: { value: m.woodlight },
  uCanopy: { value: m.transmittance },
  uTime: { value: 0 },
  uTravel: { value: 0 },
  uTints: { value: new T.Vector4(1, 0, 0, 0) },
  uSeason: { value: 0 },
  uTier: { value: 1 },
  uBeam: { value: 1 },
  uNyudo: { value: m.nyudo },
  uStrata: { value: m.strata },
  uLeaves: { value: m.aoba },
  uBark: { value: m.kaede },
  uSugi: { value: m.sugi },
  uMoss: { value: m.moss },
  uSoil: { value: m.scree },
  uSun: { value: new T.Vector3() },
  uFill: { value: 1 },
  uMotion: { value: 0 },
  uCoverage: { value: 1 },
  uRefs: { value: null as T.CubeTexture | null },
})
export type Light = ReturnType<typeof lighting>
const portOrigin = outer(harbour)
// The common annular light atlas is four strips with 16-texel gutters.
// A second, denser projection covers receivers along the station walk.
export const canopyGLSL = `
uniform sampler2D uCanopy,uHillside;
uniform float uTime,uBeam,uTier,uSeason; uniform vec4 uTints;
uniform vec3 uSun;
${gustGLSL}
${deckGLSL}
${aerial}
float seaAir(vec3 p){
 return 1.-smoothstep(195.,560.,length(p.xz-vec2(${portOrigin.x},${portOrigin.z})));
}
vec2 field(vec3 p){
 vec2 q=vec2(${radius}-p.x,-p.z);
 return vec2(${radius}-length(q),atan(q.y,q.x)*${(L * 6) / Math.PI});
}
float leafLight(vec3 w){
 vec2 x=field(w);
 // Move the mask in its projection plane rather than sliding light
 // independently over each object. Tree trunks are nearly stationary.
 vec2 q=w.xz-uSun.xz/max(.097,uSun.y)*(w.y-3.);
 float crest=uTier<.5?.35:gust(q+uSun.xz*7.,uTime+.75);
 float wave=sin(.23*q.x+.19*q.y-uTime*2.43);
 vec2 wind=vec2(-1.,.46)*(.013+.138*crest)*(.59+.35*wave)+
  (.006+.028*crest)*vec2(sin(q.y*1.94+uTime*3.89),cos(q.x*1.38-uTime*3.31));
 vec2 r=vec2(${radius},.0)-q+wind;
 float along=fract(atan(r.y,r.x)*.15915494309)*4.;
 float crossway=(${radius}-length(r)+16.)/32.;
 vec2 st=vec2((fract(along)*6144.+16.)/6176.,(floor(along)*256.+8.+240.*clamp(crossway,.001,.999))/1024.);
 vec3 t=texture2D(uCanopy,st,.26+(1.-uBeam)*1.91).rgb;
 float a=mix(t.r,t.g,smoothstep(.69,3.4,w.y));
 a=mix(a,t.b,smoothstep(3.4,6.35,w.y));
 float base=mix(a,1.,smoothstep(.41,.53,abs(crossway-.5)));
 if(w.x>413.&&abs(w.z)<97.)base=mix(base,.968,1.-smoothstep(64.,94.,abs(w.z)));
 if(w.x>310.&&w.z>83.)base=mix(base,.90,.84*smoothstep(83.,116.,w.z));
 base+=(uTints.w*.62+uTints.z*.15+uTints.y*.096)*(1.-base);
 if(x.y<125.||x.y>312.)return base;
 vec3 o=w-vec3(${stop.p.x},${stop.p.y},${stop.p.z});
 vec2 local=mat2(${Math.cos(heading)},${Math.sin(heading)},${-Math.sin(heading)},${Math.cos(heading)})*(o.xz-wind);
 vec2 proj=(local-vec2(2.18,-.95)*o.y+vec2(62.,36.))/vec2(96.,192.);
 vec3 b=texture2D(uHillside,clamp(proj,.003,.997),.04+(1.-uBeam)*1.64).rgb;
 float through=mix(b.r,b.g,smoothstep(.59,3.6,o.y));
 through=mix(through,b.b,smoothstep(3.8,6.9,o.y));
 float f=smoothstep(125.,144.,x.y)*(1.-smoothstep(288.,312.,x.y))*(1.-smoothstep(24.,38.,abs(x.x)));
 float leaf=mix(.044+.058*base+.931*through,base,smoothstep(6.,13.,o.y));
 float shade=mix(base,clamp(leaf,.0,1.),f*(1.-.69*uTints.w-.16*uTints.z));
 // Broken light under the branch outside the station roof.
 if(abs(x.y-270.)<19.){
   float branch=1.-smoothstep(.32,2.71,length((local-vec2(-3.16,9.25))*vec2(.91,.62)));
   float freckles=smoothstep(.39,.55,texture2D(uCanopy,local*.15+wind*.77).g);
   shade*=1.-branch*(.23+.57*freckles)*dot(uTints,vec4(1.,.67,.51,.12));
 }
 return shade;
}`

export function woodland(l: Light, kind: 'leaf' | 'wood' | 'land' | 'rail' | 'rock' | 'ridge') {
  const leaf = kind === 'leaf',
    ridge = kind === 'ridge'
  const mat = new T.ShaderMaterial({
    name: kind,
    uniforms: l,
    side: T.DoubleSide,
    vertexColors: true,
    vertexShader: `
 uniform float uTime,uTier,uSeason;uniform vec4 uTints;
 ${gustGLSL}
 varying vec3 vTint,vP,vN;
 varying vec2 vUv;
 varying float vD;
 void main(){
  vUv=uv;
  vTint=color;
  vec4 p=vec4(position,1.);
  vec3 n=normal;
  #ifdef USE_INSTANCING
   p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
  #endif
  #ifdef USE_INSTANCING_COLOR
   vTint*=instanceColor;
  #endif
  vec4 w=modelMatrix*p;
  vN=normalize(mat3(modelMatrix)*n);
  ${
    kind === 'land'
      ? `
    if(uv.x < -142.)w.y+=color.b*(1.-smoothstep(183.,194.,length(w.xz-cameraPosition.xz)));
  `
      : ridge
        ? `
    if(vTint.r>1.5)w.y-=18.*smoothstep(183.,194.,length(w.xz-cameraPosition.xz));
  `
        : ''
  }
  ${
    leaf || kind === 'wood'
      ? `
   #ifdef USE_INSTANCING
    vec2 nr=vec2(w.x-${radius},w.z);
    float a=atan(-nr.y,-nr.x)*12.;
    float dx=length(nr)-${radius}-1.12*sin(a-.4)-.138*sin(a*2.+.8);
    float edge=1.94+.058*cos(w.y*1.5);
    float falloff=(1.-smoothstep(4.13,6.25,w.y));
    // A wide, drooping cedar branch can extend past the centre line.
    // Keep every vertex on the side occupied by the root, including tips.
    vec3 root=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;
    // Stem and leaf shaders share the exact branch displacement. Height
    // anchors the footing, radial distance weights lateral twig bending.
    float h=max(w.y-root.y,0.);
    float reach=length(w.xz-root.xz);
    float phase=dot(root.xz,vec2(.763,1.296));
    ${
      leaf
        ? `vTint.b+=3.*fract(phase*.732);
    float rank=fract(phase*13.6);
    if(uTints.w+.147*uTints.z>.013+.987*rank && color.r>=0. &&length(instanceMatrix[1].xyz)>.09){gl_Position=vec4(2.,2.,2.,1.);return;}`
        : ''
    }
    float bush=1.-smoothstep(.33,.75,length(instanceMatrix[1].xyz)*length(position)*.35);
    float flow=gust(mix(root.xz,w.xz,.59),uTime+.108*h);
    float wide=(.06+.94*flow)*(.63+.41*sin(uTime*.896+phase)+.16*sin(1.91*uTime+.512*phase));
    float flex=smoothstep(.12,2.04,h)*(.0039*h+.026*reach);
    flex+=.045*bush*min(1.,reach*2.)*smoothstep(.04,.77,h);
    float bend=wide*flex*(1.-.37*uTints.w+.18*uTints.z);
    if(uTier>.5){
      bend+=flow*.018*min(2.,reach)*sin(uTime*2.75+phase+position.x+position.z*.5);
    }
    w.xz+=vec2(-.891,.453)*bend;
    w.y+=.18*bend*sign(w.x-root.x);
    ${
      leaf
        ? `
    float tip=sin(5.76*uTime+dot(w.xyz,vec3(1.312,1.87,-1.055)))+ .41*sin(uTime*8.793+phase+position.z*4.);
    float f=(.04+flow)*tip;
    w.xyz+=vec3(-.009,.016,.005)*f;
    vN=normalize(vN+vec3(-.163,.102,.056)*f);
    `
        : ''
    }
    float side=sign(length(vec2(root.x-${radius},root.z))-${radius});
    float offset=side*dx;
    if(offset<edge+.7) w.xz+=side*normalize(nr)*(max(0.,edge-offset)+.086*(1.-smoothstep(edge,edge+.7,offset)))*falloff;
   #else
    ${
      leaf
        ? `
    float blade=fract(uv.y*4.);
    float grass=step(.82,color.r);
    float air=gust(w.xz,uTime+.04*w.y);
    float flutter=(.043+.957*air)*(.71+.37*sin(w.x*2.1+w.z*1.94-uTime*4.4));
    w.xyz+=vec3(-.889,-.114,.454)*flutter*blade*mix(.115,.064,grass);
    vN=normalize(vN+vec3(-.18,.056,.1)*flutter*blade);
    `
        : ''
    }
   #endif`
      : ''
  }
  ${
    ridge
      ? `
    vec2 pos=vec2(${radius}-w.x,-w.z);
    float along=atan(pos.y,pos.x)*${(L * 6) / Math.PI};
    vec2 rootField=vec2(${radius}-length(pos),along);
    if(rootField.x<0.&&length(pos)<${radius + 50})w.y-=32.*smoothstep(118.,135.,along)*(1.-smoothstep(306.,322.,along));
  `
      : ''
  }
  ${
    ridge
      ? `
  if(w.x>452.)w.y-=111.*smoothstep(452.,472.,w.x)*(1.-smoothstep(.344,.496,abs(w.z)/(w.x-229.)));`
      : ''
  }
  vP=w.xyz;
  vec4 mv=viewMatrix*w;
  vD=-mv.z;
  gl_Position=projectionMatrix*mv;
 }`,
    fragmentShader: `
 varying vec3 vTint,vP,vN;
 varying vec2 vUv;
 varying float vD;
 uniform float uCoverage,uMotion,uFill;
 uniform sampler2D uLeaves,uBark,uSugi,uMoss,uSoil;
 ${canopyGLSL}
 void main(){
 ${
   leaf || kind === 'wood' || kind === 'rock'
     ? `
 if(uCoverage<1.){
 float order=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 if(uCoverage<0.?order<1.+uCoverage:order>uCoverage)discard;
 }`
     : ''
 }
 ${
   leaf || ridge
     ? `
 #ifdef RAIL_ECO
 // The small output buffer already limits detail. Use a single biased
 // lookup in this pass rather than reconstructing the anisotropic cone.
 vec4 tex=texture2D(uLeaves,vUv,-.58);
 #else
 vec2 sx=dFdx(vUv),sy=dFdy(vUv);
 // Keep the leaf edge on oblique twigs instead of taking one large, square mip footprint.

 float k=clamp(length(sx+sy)*length(sx-sy)/max(abs(sx.x*sy.y-sx.y*sy.x),.000000001),1.,6.);
 float taper=.86*inversesqrt(k);
 vec4 tex=textureGrad(uLeaves,vUv,sx*taper,sy*taper);
 #endif
 if(tex.a<${leaf ? '.435' : '.4'})discard;
 `
     : ''
 }
 vec3 n=normalize(vN),look=normalize(cameraPosition-vP);
 float back=pow(max(0.,dot(-look,uSun)),4.);
 float elev=smoothstep(.24,9.7,vP.y);
 float fog=smoothstep(13.,137.,vD);
 float green=texture2D(uMoss,vP.xz*.092+vP.y*.041).r;
 float diff=.31+.69*max(0.,dot(n,uSun));
 float sun=${ridge ? '1.' : 'leafLight(vP)'};
 float sunlight=${ridge || kind === 'land' ? 'uTier<.5 ? uBeam : cloudShadow(vP)' : 'uBeam'};
 sunlight*=${ridge || kind === 'land' ? '(uTier<.5 ? 1. : uDrip.w)' : '1.'};
 sun*=sunlight;
 vec3 col;
 ${
   leaf
     ? `
 bool fir=vTint.r<0.;
 float family=clamp((vTint.b-.91)*.324,0.,1.);
 float relief=clamp((tex.g-.01)*1.94,.21,1.53);
 float branch=1.-smoothstep(-.036,.036,tex.g-tex.r*.82);
 float incidence=dot(n,uSun);
 float under=gl_FrontFacing?0.:1.;
 float trans=.246+.414*abs(incidence)+.314*under+.934*back;
 #ifdef RAIL_ECO
 float mass=.50+.69*(green-.50)+.04*(clamp(vTint.b,.82,1.12)-1.);
 #else
 float mass=texture2D(uMoss,vec2(dot(vP,vec3(.193,.124,.052)),dot(vP,vec3(-.051,.137,.162)))).r;
 #endif
 float dapple=smoothstep(.282,.711,mass+.18*(vTint.g-.88)+.14*(n.y-.65));
 float lit=clamp(sun*(.185+.71*dapple)+sunlight*(elev*.154+.69*(green-.49)+.103*(n.y-.56)),0.,1.);
 float hue=clamp(.58+(vTint.r-.93)*.76+(tex.r-.395)*.86+(green-.5)*.5,.14,.87);
 if(fir) hue=.22;
 vec3 cool=mix(vec3(.012,.065,.038),vec3(.043,.144,.059),hue);
 vec3 warm=mix(vec3(.146,.507,.066),vec3(.493,.871,.11),hue);
 vec3 shade=cool*(.59+.26*elev+.71*green)*mix(1.,1.127,under);
 vec3 beam=warm*(.59+.53*trans)*(.69+.38*abs(incidence));
 col=(shade+beam*lit)*vTint.g*pow(relief,1.77)*(.66+.51*dapple);
 float rim=(1.-smoothstep(.43,.98,tex.a))*trans*(1.-branch);
 col+=vec3(.169,.142,.044)*rim*(.124+.876*lit);
 float crown=1.-smoothstep(18.,47.,distance(vP.xz,vec2(${stop.p.x},${stop.p.z})+vec2(${Math.sin(heading)},${Math.cos(heading)})*73.));
 col*=mix(1.,.413+.59*smoothstep(.53,.84,dapple*green+.24*lit+.108*mass),crown*.88*uTints.x);
 float underCanopy=(1.-lit)*(.169+.116*under);
 col=mix(col,vec3(dot(col,vec3(.24,.68,.08))),underCanopy*.56);
 col.r*=.609+tex.r*.81;
 col.b*=clamp(vTint.b,.85,1.11)*(1.037+tex.b*.75);
 #ifndef RAIL_ECO
 col+=vec3(.076,.104,.064)*pow(abs(dot(n,normalize(look+uSun))),18.)*sun;
 #endif
 if(!fir){
   col*=1.+uTints.y*vec3(.56,.208,-.036);
   col+=uTints.x*rim*vec3(.137,.199,.024)*(.18+.88*lit);
   col*=vec3(.97,.993,1.04)+vec3(.065,.051,.019)*trans;
 }
 if(!fir&&uTints.z>0.){
   float toe=smoothstep(.25,.96,fract(4.*vUv.y));
   float seed=clamp(.61*family+.33*green+.087*(hue-.44)+.153*incidence+.17*toe+.058*sin(vP.x*.163+vP.z*.044)+.082*smoothstep(.5,9.,vP.y)-.13,.0,1.);
   vec3 autumn=mix(vec3(.374,.019,.005),vec3(.926,.149,.014),smoothstep(.23,.59,seed));
   autumn=mix(autumn,vec3(1.15,.731,.055),smoothstep(.73,.99,seed));
   col=mix(col,autumn*(.115+.91*lit)*(.6+.41*dapple)*pow(relief,1.33)*vTint.g,smoothstep(.014,.22,seed)*smoothstep(.0,1.,uTints.z*1.46-.36*family+.17*(toe-1.)));
 }
 if(uTints.w>.0){
   col*=1.-uTints.w*vec3(.32,.21,.236);
   col=mix(col,vec3(.477,.598,.681)*(.6+lit)*relief,uTints.w*(1.-.88*seaAir(vP))*smoothstep(.52,.91,.49*n.y+.44*tex.g+green*.43));
 }
 col=mix(col,vec3(.039,.022,.009)*(.51+sun*1.79),branch);
 `
     : ridge
       ? `
 float light=(.59+.71*green)*vTint.g*pow(tex.g*1.85,1.47);
 col=mix(vec3(.016,.084,.053),vec3(.113,.292,.103),smoothstep(.17,.87,green))*light;
 float fold=.19*sin(.076*vP.z+.031*vP.x)+.11*cos(.175*vP.x+.086*vP.z)+green+.073*n.y;
 float cedar=smoothstep(.31,.66,fold)*smoothstep(.28,.69,green+.175*sin(.29*vP.z-.13*vP.x));
 col+=uTints.y*vec3(.062,.082,.006)*light*cedar;
 col=mix(col,mix(vec3(.26,.034,.007),vec3(.747,.296,.022),smoothstep(.32,.79,fold))*light,cedar*.91*uTints.z);
 col=mix(col,mix(vec3(.027,.062,.07),vec3(.5,.614,.74),smoothstep(.54,.89,fold))*light,uTints.w*(.71-.55*seaAir(vP)));
 `
       : kind === 'wood'
         ? `
 vec3 b=(vTint.r>1.49?texture2D(uSugi,vUv):texture2D(uBark,vUv)).rgb;
 float moss=smoothstep(.54,.77,green+.088*n.y-.043*max(0.,vP.y-.6));
 float relief=clamp(b.r*1.82+(b.g-.5)*.46-(b.b-.5)*.21,.19,1.67);
 float edge=.19+.54*max(0.,n.y)+.22*max(0.,dot(n,-uSun));
 col=mix(vTint.r>1.49?vec3(.081,.048,.027):vec3(.104,.082,.063),vec3(.076,.14,.051),moss);
 col*=vTint.g*pow(relief,1.58)*(vec3(.81,1.,1.08)*edge+sun*diff*2.29+.126*elev);
 col*=.882+.304*clamp(b.g*1.57,.0,1.);
 col+=vec3(.0032,.0046,.004);
 `
         : kind === 'rock'
           ? `
 vec3 axes=pow(abs(n),vec3(3.));
 axes/=dot(axes,vec3(1.));
 vec3 stone=vP*.6;
 float crag=dot(axes,vec3(texture2D(uSoil,stone.yz).b,texture2D(uSoil,stone.xz).b,texture2D(uSoil,stone.xy).b));
 float grain=texture2D(uSoil,vec2(dot(vP,vec3(.16,.52,1.2)),dot(vP,vec3(.94,-.87,.24)))).b;
 float moss=smoothstep(.24,.72,green+n.y*.28+grain*.53-.36);
 col=mix(vec3(.165,.16,.13),vec3(.077,.135,.037),moss)*pow(crag*1.82,1.68)*(.45+grain)*(.24+sun*diff*1.86);
 `
           : kind === 'land'
             ? `
 vec3 grit=texture2D(uSoil,vUv*vec2(.254,.25),-1.32).rgb;
 float rock=texture2D(uSoil,vUv*.238).b;
 float soil=texture2D(uSoil,vUv*.389).g;
 vec3 ground=mix(vec3(.114,.078,.036),vec3(.059,.159,.032),smoothstep(.28,.69,green+rock*.51-.195));
 vec3 stone=vec3(.156,.15,.144)*pow(grit.r*2.21,2.97);
 float base=smoothstep(1.15,1.72,vTint.r+.55*(rock-.5)+.65*(grit.r-.38));
 col=mix(ground*pow(soil*1.83,2.)*(rock+.56),stone,base)*vTint.g*(.25+sun*diff*1.72);
 if(vUv.x>810.){float patchM=texture2D(uMoss,vP.xz*.27+vP.y*.21).r; col*=.66+.81*patchM; col=mix(col,stone*(.15+.47*diff*sun),.81*(1.-smoothstep(-6.6,-5.8,vP.y+green-.51)));}
 else if(abs(vUv.x)>14.){
    vec3 weights=max(abs(n),vec3(.001));
    weights/=dot(weights,vec3(1.));
    vec2 fp=field(vP);
    vec3 axes=vec3(fp.x,vP.y,fp.y)*vec3(.091,.117,.099906);
    vec3 sunlit=vec3(texture2D(uMoss,axes.zy).r,texture2D(uMoss,axes.xz).r,texture2D(uMoss,axes.xy).r);
    float grain=texture2D(uMoss,vec2(.17*fp.x+vP.y*.381,fp.y*.208137+vP.y*.181)).r;
    float flank=dot(sunlit,weights)+.62*(grain-.5);
    vec3 distant=mix(vec3(.014,.055,.047),vec3(.092,.227,.106),smoothstep(.235,.74,flank));
    col=mix(col,distant*(.74+.44*grain),smoothstep(14.,24.,abs(vUv.x)));
    if(abs(vUv.x)>142.){
      float fine=1.-smoothstep(183.,194.,length(vP.xz-cameraPosition.xz));
      col=vec3(.038,.138,.162)*(.85+.52*flank+fine*(flank*2.3-1.08));
    }
 }
 if(vP.x>460.&&abs(vP.z)<152.)col*=.81;
 if(vP.z>88.&&vP.x>310.&&vP.y<.35){
   vec2 outcrop=vec2(dot(vP.xz,vec2(.81,-.494)),vP.y);
   vec3 grit2=texture2D(uSoil,outcrop*.354).rgb;
   float steep=1.-smoothstep(.59,.916,abs(n.y));
   vec3 bed=mix(vec3(.087,.069,.05),vec3(.043,.089,.024),smoothstep(.31,.66,green));
   vec3 cliff=mix(bed,vec3(.107,.109,.093),smoothstep(.329,.62,grit2.b));
   col=mix(col*vec3(.83,.73,.71),cliff*pow(.22+grit2.r*1.52,1.79)*(.52+.62*sun),.86*steep);
 }
 if(abs(vUv.x)<1.39)col*=.61+.39*smoothstep(.01,.131,abs(fract(vUv.y*1.4986+.5)-.5)-.14);
 `
             : `
 float spec=pow(max(0.,dot(normalize(look+uSun),n)),21.);
 float grain=texture2D(uBark,vP.xz*vec2(.841,1.47),-1.).r;
 col=vTint*(.16+.31*max(n.y,0.)+1.38*diff*sun)*(.28+.45*green+grain)+spec*(sun+.14)*.44;
 if(abs(vTint.r-vTint.b)<.034&&vTint.r>.25)col+=vec3(.111,.124,.136)*max(0.,n.y);
 `
 }
 ${
   ridge || kind === 'land'
     ? `
 col*=1.+uTints.y*vec3(.163,.128,-.036);
 float stand=texture2D(uStrata,vP.xz*.011+vP.y*.026).g;
 float needle=smoothstep(.392,.67,.54*green+.46*stand+.061*n.z+.083*sin(vP.y*.31+vP.x*.17));
 float rough=texture2D(uMoss,(vP.xz+vP.y*1.6)*.52).r;
 float shelter=smoothstep(.212,.85,n.y-.18*n.x+.26*(rough-.5));
 col=mix(col,vec3(.035,.083,.064)*(.37+.9*rough+.37*sunlight),.47*needle*smoothstep(24.,58.,vD));
 if(uTints.z>.0) col=mix(col,col.grb*vec3(1.36,1.31,.64),smoothstep(.239,.626,green)*(.92-.85*needle)*uTints.z);
 if(uTints.w>.0)col=mix(col*(1.-vec3(.32,.24,.075)*uTints.w),vec3(.494,.64,.783)*(.54+.435*sunlight+.17*green),uTints.w*(1.-.91*seaAir(vP))*smoothstep(.44,.967,.46*green+.47*shelter+.49*rough-.52*needle));
 col*=mix(1.,.42+.64*sunlight,smoothstep(16.,37.,vD));
 `
     : ''
 }
 ${
   kind === 'rock' || kind === 'wood' || kind === 'rail'
     ? `
 if(uTints.w>.0)col=mix(col,vec3(.62,.756,.873)*(.39+.89*sun*diff),uTints.w*(1.-.79*seaAir(vP))*smoothstep(.58,1.02,n.y+.37*green));`
     : ''
 }
 vec3 air=vec3(.204,.414,.526)+back*.163;
 col=mix(col,air,(vP.x>416.?.24:.528)*fog);if(uTints.w>.0)col=mix(col,vec3(.53,.63,.745),uTints.w*.106*(1.-.64*seaAir(vP))*smoothstep(18.,133.,vD));
 if(vD>138.)col=mix(col,vec3(.278,.536,.763),(vP.x>416.?.128:.427)*smoothstep(138.,181.,vD));
 ${
   ridge
     ? `
 if(vTint.r>1.5){
   float t=1.-smoothstep(183.,194.,length(vP.xz-cameraPosition.xz));
   if(t<=.01)discard;
   col=mix(col,vec3(.171,.373,.405)*(.92+.33*light),(.41-.29*uTints.z)*t);
 }
 `
     : ''
 }
 ${
   ridge || kind === 'land'
     ? `
 if(uTier>.5&&vD>43.){
   vec2 v=(vP.xz+vec2(1.62,-.82)*uTime)/412.;
   float mist=smoothstep(.442,.809,texture2D(uStrata,v+vec2(.003,.021)*vP.y).b);
   float bank=1.-smoothstep(2.,23.,abs(vP.y-10.-3.*sin(vP.z*.057)));
   col=mix(col,vec3(.603,.762,.876),mist*bank*(vP.x>405.?.113:.41)*smoothstep(43.,123.,vD));
 }
 `
     : ''
 }
 col+=vec3(.028,.068,.069)*smoothstep(9.,52.,vD)*(.37+.58*back);
 col*=1.-uDrip.x*${kind === 'rock' ? '.43' : kind === 'wood' ? '.39' : kind === 'rail' ? '.19' : '.25'};
 col=airShade(col,vP,vD,clamp(vP.y*.019,0.,1.));
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
  })
  return mat
}

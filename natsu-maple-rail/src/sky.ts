import { aerial } from './almanac'
import * as T from 'three'
import type { Light } from './light'
import { deckGLSL } from './weather'

// One far-plane draw after the opaque world. No movement of the sky origin
// at sector boundaries. The inverse eye ray is independent of camera roll.
export function julySky(l: Light) {
  const shader = new T.ShaderMaterial({
    name: '盛夏',
    depthWrite: false,
    side: T.BackSide,
    uniforms: l,
    vertexShader: `
 varying vec3 vRay;
 void main(){
   vRay=position;
   vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
   gl_Position=clip.xyww;
 }`,
    fragmentShader: `
 varying vec3 vRay;
 uniform sampler2D uNyudo;
 uniform float uTime,uTier,uSeason;uniform vec4 uTints;
 uniform vec3 uSun;
 ${deckGLSL}
${aerial}
 void main(){
   vec3 dir=normalize(vRay);
   float h=max(.0,dir.y);
   float forward=max(0.,dot(dir,uSun));
   float halo=pow(forward,6.);
   vec3 horizon=mix(vec3(.345,.558,.836),vec3(.483,.692,.907),halo);
   vec3 sky=mix(vec3(.043,.179,.495),horizon,exp(-7.02*h));
   sky+=vec3(.019,.088,.182)*exp(-9.*(h-.21)*(h-.21))+
        vec3(.197,.203,.181)*halo+vec3(.90,.784,.546)*pow(forward,92.);
   vec2 slope=dir.xz/max(.04,h);
   float plane=1.-smoothstep(.43,.59,h);
   if(uTier>.5 && h>.06){
     vec2 p=(slope*6100.+cameraPosition.xz+vec2(19.,-5.)*uTime)/8620.;
     float w=texture2D(uStrata,p*vec2(.37,1.61)).b;
     float high=smoothstep(.09,.41,h)*smoothstep(.445,.822,w);
     sky=mix(sky,vec3(1.,1.25,1.44),.089*high);
   }
   // Distant buoyant towers. Never interpolate across the atan branch.
   if(h<.565){
     // Bound differential drift so the eye stays inside the cylindrical belt.
     vec2 xz=dir.xz+(cameraPosition.xz-vec2(118.,-170.))/5550.+
          vec2(.092*sin(.00991*uTime),-.083*sin(.00531*uTime));
     float az=atan(xz.x,xz.y)*.159154943+.488+.000143*uTime;
     float climb=(h+cameraPosition.y/5550.)/length(xz);
     vec2 uv=vec2(az,climb*1.635);
     vec2 warp=vec2(0.);
     if(uTier>.5){
       vec2 f=texture2D(uStrata,uv*vec2(3.,.43)+uTime*vec2(-.00035,.00082)).gb;
       warp=(f-.5)*vec2(.00175,.017);
       if(uTier>1.5)warp+=(texture2D(uStrata,uv*vec2(11.,1.62)-vec2(.0008,.001)*uTime).gb-.5)*vec2(.00094,.0076);
     }
     uv+=warp;
     uv.y=clamp(uv.y,.002,.996);
     vec2 dx=dFdx(uv),dy=dFdy(uv);
     dx.x-=round(dx.x);dy.x-=round(dy.x);
     vec3 cloud=textureGrad(uNyudo,uv,dx*.883,dy*.883).rgb;
     float optical=clamp(cloud.g,0.,1.);
     float illum=cloud.r/max(.03,optical);
     float rim=cloud.b/max(.03,optical);
     vec3 base=mix(vec3(.251,.351,.51),vec3(.452,.589,.768),smoothstep(.13,.42,h));
     vec3 top=base+vec3(1.24,1.184,1.08)*(pow(max(0.,illum),2.)+rim*.07)*(.54+.62*smoothstep(.127,.37,h));
     top+=vec3(.132,.14,.141)*pow(max(0.,illum),6.);
     sky=mix(sky,top,optical*plane*smoothstep(.016,.125,h));
   }
   // Lower cumulus fragments, sampled using the exact same intersection
   // that provides direct sunlight for this point on the ground.
   vec2 mid=deckUV(cameraPosition.xz+slope*(980.-cameraPosition.y)-980.*uSun.xz/max(.097,uSun.y));
   vec3 layer=texture2D(uStrata,mid).rgb;
   float alpha=smoothstep(.155,.494,h)*smoothstep(.16,1.,layer.r);
   sky=mix(sky,vec3(.31,.43,.61)+vec3(1.36,1.28,1.16)*layer.g,.768*alpha);
   if(uTier>.5&&h<.156){
     vec2 drift=(dir.xz*820.+cameraPosition.xz+vec2(1.62,-.82)*uTime)/766.;
     float strip=texture2D(uStrata,drift+vec2(.18,5.)*h).b;
     sky=mix(sky,vec3(.807,.933,1.013),.46*smoothstep(.395,.776,strip)*(1.-smoothstep(.028,.149,h)));
   }
   sky=mix(sky,vec3(.831,.903,1.04),.162*uTints.y);
   sky+=uTints.z*vec3(.077,.032,.001)*exp(-4.7*h);
   sky=mix(sky,vec3(.122,.252,.435)+.099*exp(-5.*h),.513*uTints.w);
   float haze=exp(-4.83*h);
   float bank=texture2D(uStrata,dir.xz/(.24+h)*.305+vec2(.001,-.00039)*uTime).g;
   vec3 overcast=vec3(.264,.322,.397)*(.62+haze+bank*.46)+sky*.126;
   sky=mix(sky,overcast,uStorm.x);
   float rim=pow(forward,4.);
   float moon=max(0.,dot(-uSun,dir));
   vec3 dusk=mix(vec3(.092,.162,.308),vec3(1.65,.44,.099),haze*(.27+.71*rim));
   dusk+=vec3(.82,.258,.061)*rim*(.24+.76*bank);
   vec3 dark=vec3(.0045,.010,.027)+vec3(.038,.059,.111)*haze;
   float clouds=clamp(uStorm.x+.47*alpha+.22*bank,0.,1.);
   vec3 points=floor(dir*490.);
   float star=fract(sin(dot(points,vec3(15.14,33.8,92.7)))*1331.);
   dark+=vec3(.33,.418,.53)*(smoothstep(.99945,1.,star)*smoothstep(.08,.44,h)+pow(moon,136.)*.36+smoothstep(.99988,.99997,moon)*4.)*(1.-clouds);
   dark+=sky*.012;
   sky=mix(dark,sky,uDay.x);
   sky=mix(sky,dusk*(.46+.44*length(sky)+.24*bank),uDay.y*(.32+.68*haze));
   sky+=vec3(.055,.116,.245)*exp(-pow(abs(uSun.y+.075)*13.,2.))*haze;
   sky+=vec3(4.,2.77,1.44)*smoothstep(.99986,.99996,forward)*smoothstep(-.031,.009,uSun.y)*(1.-clouds);
   sky=mix(sky,uMist,clamp(uStorm.y*(.27+1.11*haze),0.,.999));
   sky+=vec3(.61,.712,.93)*uDrip.z*(.78+.63*bank);
   gl_FragColor=vec4(sky,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`,
  })
  const dome = new T.Mesh(new T.SphereGeometry(1, 32, 16), shader)
  dome.frustumCulled = false
  dome.renderOrder = 9
  return dome
}

import type { LensSettings } from './calendar'
import { profiles } from './quality'
import * as T from 'three'
import type { Light } from './light'
// Reproject a 1/350 s shutter interval along the car's local -Z axis.
// Depth and the carriage envelope supply a foreground mask, including
// perfectly stationary seals, hand straps and thin uprights.
export function shutter(renderer: T.WebGLRenderer, light: Light, low: boolean) {
  const size = new T.Vector2()
  const useFloat = renderer.extensions.has('EXT_color_buffer_float')
  // Multisample the scene target only. The final fullscreen copy does
  // not need a second multisampled drawing buffer.
  const gl = renderer.getContext() as WebGL2RenderingContext
  const sampleCounts = gl.getInternalformatParameter?.(
    gl.RENDERBUFFER,
    useFloat ? gl.RGBA16F : gl.RGBA8,
    gl.SAMPLES,
  ) as Int32Array | undefined
  const maxSamples = sampleCounts?.length ? Math.min(4, sampleCounts[0], renderer.capabilities.maxSamples) : 0
  const buffer = new T.WebGLRenderTarget(2, 2, {
    type: useFloat ? T.HalfFloatType : T.UnsignedByteType,
    depthTexture: new T.DepthTexture(2, 2, T.UnsignedIntType),
    samples: low ? 0 : Math.min(4, maxSamples),
  })
  const mat = new T.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      tColor: { value: buffer.texture },
      optics: { value: new T.Vector3(0, 1, 1) },
      tZ: { value: buffer.depthTexture },
      invProj: { value: new T.Matrix4() },
      toBody: { value: new T.Matrix4() },
      motion: { value: new T.Vector4() },
      resolution: { value: size },
      uMotion: light.uMotion,
      uDrip: light.uDrip,
      uTime: light.uTime,
      uDoor: { value: 0 },
    },
    vertexShader: `
    varying vec2 vUv;
    void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
    varying vec2 vUv;
    uniform mat4 invProj,toBody;
    uniform vec4 motion;
    uniform vec2 resolution;
    uniform vec3 optics;
    uniform sampler2D tColor,tZ;
    uniform float uMotion,uTime,uDoor;
    uniform vec4 uDrip;
    float filmHash(vec2 p){vec3 v=fract(vec3(p.xyx)*vec3(.143,.177,.19));v+=dot(v,v.yzx+12.67);return fract((v.x+v.y)*v.z);}
    vec3 beads(vec2 pane,float freq,float wet,float slide){
      vec2 uv=pane*freq;
      float id=filmHash(vec2(floor(uv.x),.63));
      float phase=uTime*(.121+id*.195)*slide;
      uv.y+=phase*1.16+.2*sin(phase*4.);
      vec2 cell=floor(uv);float hash=filmHash(cell);
      vec2 off=fract(uv)-.5+.51*(vec2(hash,filmHash(cell+3.71))-.5);
      off.y*=1.-.23*slide;
      float rad=.055+.163*filmHash(cell-1.81)*(.46+wet);
      float cov=smoothstep(hash,hash+.16,wet*1.06)*smoothstep(.0,.36,wet*3.);
      float fill=(1.-smoothstep(.66,1.,length(off)/rad))*cov;
      float tail=(1.-smoothstep(.009,.046,abs(off.x)))*smoothstep(.08,.196,off.y)*(1.-smoothstep(.25,.55,off.y))*slide*cov;
      return vec3(off/rad*(fill+.2*tail), fill+tail*.36);
    }
    void main(){
      vec3 c=texture2D(tColor,vUv).rgb;
      #ifdef RAIL_ECO
      if(uMotion>.01){
      #endif
      float depth=texture2D(tZ,vUv).x;
      vec4 pt=invProj*vec4(vUv*2.-1.,depth*2.-1.,1.);
      pt/=pt.w;
      vec3 local=(toBody*pt).xyz;
      float d=length(pt.xyz);
      float outside=max(abs(local.x)-1.4,abs(local.z)-7.67);
      float span=uMotion*(1.-smoothstep(5.,16.,d))*smoothstep(0.,.39,outside);
      vec2 delta=(motion.xy-(vUv*2.-1.)*motion.w)*(.5*span/max(.3,-pt.z));
      delta*=min(1.,7.8/max(.01,length(delta*resolution)));
      if(span>.01){
        float total=1.;
        #ifdef RAIL_ECO
        for(int j=-2;j<=2;j+=2){
        #else
        for(int j=-3;j<=3;j++){
        #endif
          if(j==0)continue;
          vec2 t=vUv+delta*(float(j)/6.);
          float z=texture2D(tZ,t).r;
          float w=step(depth-(1.-depth)*.46,z)*(1.-.165*abs(float(j)));
          c+=w*texture2D(tColor,t).rgb;
          total+=w;
        }
        c/=total;
      }
      #ifdef RAIL_ECO
      }
      vec2 t=.45/resolution;
      vec3 mean=(texture2D(tColor,vUv+t).rgb+texture2D(tColor,vUv-t).rgb)*.5;
      c=mix(c,mean,.20);
      #else
      // A subpixel reconstruction filter softens thin, backlit silhouettes.
      vec2 t=.53/resolution;
      vec3 mean=(texture2D(tColor,vUv+t).rgb+texture2D(tColor,vUv-t).rgb+
        texture2D(tColor,vUv+vec2(t.x,-t.y)).rgb+texture2D(tColor,vUv+vec2(-t.x,t.y)).rgb)*.25;
      float edge=length(c-mean)/(length(c)+length(mean)+.05);
      c=mix(c,mean,.15+.34*smoothstep(.04,.39,edge));
      #endif
      // Gather a depth-aware aperture disc only in the camera mode.
      if(optics.x>.001){
        float z0=texture2D(tZ,vUv).r;
        vec4 eye=invProj*vec4(vUv*2.-1.,z0*2.-1.,1.);
        float metre=max(.07,-eye.z/eye.w);
        float coc=clamp(abs(1./metre-1./optics.y)*optics.z,0.,1.)*optics.x;
        if(coc>.49){
          vec2 ray=vec2(1.,0.);float weight=1.;
          for(int j=0;j<24;j++){
            ray=mat2(-.737369,.67549,-.67549,-.737369)*ray;
            vec2 at=vUv+ray*coc*sqrt((.5+float(j))/24.)/resolution;
            float z=texture2D(tZ,at).r;
            float w=1.-smoothstep(.00031,.0031,abs(z0-z))*.72;
            c+=texture2D(tColor,at).rgb*w;weight+=w;
          }
          c/=weight;
        }
      }
      // Intersect a world ray with the actual side or end plane of the coach.
      // The opaque depth rejects seats, pillars, the door jambs and hand straps.
      if(uDrip.y>.004){
        vec3 src=toBody[3].xyz;
        if(abs(src.x)<1.3&&abs(src.z)<7.45){
          vec4 dp=invProj*vec4(vUv*2.-1.,texture2D(tZ,vUv).x*2.-1.,1.);
          vec3 farP=mat3(toBody)*(dp.xyz/dp.w);
          vec2 fac=(sign(farP.xz)*vec2(1.26,7.23)-src.xz)/(farP.xz+.0000001);
          float s=min(fac.x,fac.y);
          vec3 hit=src+farP*s;
          bool side=fac.x<fac.y;
          float drift=side?uMotion*sign(hit.x)*.33:.0;
          if(s>.0&&s<.997&&hit.y>.735&&hit.y<2.09&&!(side&&abs(abs(hit.z)-5.135)<uDoor*.576)){
            vec2 uv=vec2(side?hit.z+sign(hit.x)*27.2:hit.x,hit.y);
            vec3 q=beads(uv,41.,uDrip.y,0.)+beads(vec2(uv.x+drift*uv.y,uv.y),14.,uDrip.y*.889,1.);
            if(q.z>.01){
              vec2 offset=q.xy*vec2(.007,.014)*min(1.52,1.68/length(farP*s));
              c=mix(c,texture2D(tColor,vUv+offset).rgb*.81+vec3(.069,.087,.095)*max(.0,q.y+q.x),min(.86,q.z));
              c+=vec3(.37,.39,.43)*pow(max(.0,-q.y*.81+q.x*.63),4.);
            }
          }
        }
      }
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
      gl_FragColor.rgb=gl_FragColor.rgb*vec3(.99,.999,.987)+vec3(.006,.009,.013)+noise*.013;
    }`,
  })
  const post = new T.Scene(),
    ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), mat)
  quad.frustumCulled = false
  post.add(quad)
  const v = new T.Matrix4()
  return (
    scene: T.Scene,
    camera: T.PerspectiveCamera,
    car: T.Object3D,
    level = low ? 0 : 2,
    photo?: LensSettings | null,
    upcoming?: T.Mesh,
  ) => {
    if ((level === 0) !== !!mat.defines.RAIL_ECO) {
      if (level === 0) mat.defines.RAIL_ECO = 1
      else delete mat.defines.RAIL_ECO
      mat.needsUpdate = true
    }
    // Recreate the multisample attachments only on a quality transition.
    const samples = Math.min(maxSamples, profiles[level].aa)
    if (buffer.samples !== samples) {
      buffer.dispose()
      buffer.samples = samples
    }
    renderer.getDrawingBufferSize(size)
    mat.uniforms.optics.value.set(
      (photo?.blur ?? 0) * Math.max(size.x, size.y) * 0.0075,
      photo?.focus ?? 1,
      ((photo?.mm ?? 35) / 24) ** 1.5,
    )
    if (size.x !== buffer.width || size.y !== buffer.height) buffer.setSize(size.x, size.y)
    renderer.setRenderTarget(buffer)
    // Match the linear HDR pass. Preparing these on the default framebuffer
    // would create the sRGB, tone-mapped variant a second time.
    if (upcoming) void renderer.compileAsync(upcoming, camera, scene).catch(() => {})
    renderer.render(scene, camera)
    const u = mat.uniforms
    u.uDoor.value = car.userData.door ?? 0
    u.invProj.value.copy(camera.projectionMatrixInverse)
    u.toBody.value.copy(car.matrixWorld).invert().multiply(camera.matrixWorld)
    v.copy(u.toBody.value).invert()
    u.motion.value.set(0, 0, 0.02288, 0).applyMatrix4(v).applyMatrix4(camera.projectionMatrix)
    renderer.setRenderTarget(null)
    renderer.render(post, ortho)
  }
}

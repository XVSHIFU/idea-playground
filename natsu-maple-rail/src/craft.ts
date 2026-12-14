import * as T from 'three'
import { sh, beta } from './path'
import { harbour, seaY } from './coast'
import { outer } from './lakeside'
import { az, dock } from './lakeside'
import { heading, toWorld } from './frame'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { V, rng, up } from './track'
import { gustGLSL } from './weather'
import { canopyGLSL, type Maps, type Light } from './light'
export const signs = [
  'shiomi',
  'tide',
  'tideBack',
  'toTide',
  'toMaple',
  'seaShop',
  'toSand',
  'toStation',
  'shut',
  'lineB',
  'tideBoard',
  'eki',
  'mizu',
  'mizuNext',
  'mizuBoard',
  'lakeWay',
  'lakeHome',
  'shelf',
  'ema',
  'kuji',
  'journeyPrint',
  'drink0',
  'drink1',
  'drink2',
  'poem0',
  'poem1',
  'poem2',
  'poem3',
  'station',
  'shrineSign',
  'way',
  'returnSign',
  'drinks',
  'board',
  'aomap',
  'nextStop',
]
export const localMaps = ['hinoki', 'hinokiN', 'hinokiR', 'andesite', 'andesiteN', 'andesiteR', ...signs]
export const pi = Math.PI
type Vec = T.Vector3
type Key =
  | 'pane'
  | 'cedar'
  | 'copper'
  | 'roof'
  | 'chalk'
  | 'ink'
  | 'paper'
  | 'moss'
  | 'vermilion'
  | 'bark'
  | 'brass'
  | 'stone'
  | 'mortar'
  | 'slate'
  | 'leaf'
  | 'dust'
  | 'steel'
  | 'gold'
  | 'white'
const colorTable: Record<Key, [number, number, number?]> = {
  pane: [0x243438, 0.25, 0.36],
  cedar: [0x603c25, 0.79],
  bark: [0x38261d, 0.8],
  vermilion: [0x9a391d, 0.59],
  roof: [0x343c3d, 0.59, 0.22],
  copper: [0x58605a, 0.54, 0.48],
  chalk: [0xeadfbe, 0.92],
  ink: [0x182323, 0.56],
  paper: [0xfff2ce, 0.94],
  moss: [0x657737, 0.94],
  stone: [0x8a8979, 0.83],
  mortar: [0xaaa897, 0.91],
  slate: [0x686b61, 0.76],
  leaf: [0x527e32, 0.74],
  dust: [0x998162, 0.96],
  steel: [0x99a199, 0.42, 0.71],
  brass: [0xaa8550, 0.41, 0.64],
  gold: [0xedb43a, 0.65],
  white: [0xe3ded0, 0.51, 0.12],
}
const box = new T.BoxGeometry(),
  rounded = mergeVertices(new RoundedBoxGeometry(1, 1, 1, 1, 0.047))
const post = new T.CylinderGeometry(1, 1, 1, 10),
  slope = new T.CylinderGeometry(0.52, 1, 1, 8),
  disk = new T.CylinderGeometry(1, 1, 1, 24)
const axis = new T.Quaternion()
export function palette(m: Maps, l: Light) {
  const cache = new Map<string, T.MeshStandardMaterial>()
  return (name: string) => {
    if (cache.has(name)) return cache.get(name)!
    const sign = signs.includes(name) || name.endsWith('Print')
    const [hex, roughness, metalness = 0] = colorTable[name as Key] ?? [0xf9f6ee, 0.87]
    const wood = ['cedar', 'vermilion', 'bark'].includes(name)
    const base = wood ? 'hinoki' : 'andesite'
    const mat = new T.MeshStandardMaterial({
      name,
      color: hex,
      roughness,
      metalness,
      side: T.DoubleSide,
      map: m[sign ? name : base],
      normalMap: sign ? null : m[base + 'N'],
      roughnessMap: sign ? null : m[base + 'R'],
      aoMap: sign ? null : m[base + 'R'],
      envMapIntensity: sign ? 0.3 : 0.25,
    })
    const n = wood ? 0.39 : ['mortar', 'stone', 'moss', 'slate', 'dust'].includes(name) ? 0.69 : 0.16
    mat.normalScale.setScalar(n)
    mat.customProgramCacheKey = () =>
      'mountain' +
      [
        sign,
        wood,
        name === 'paper',
        name === 'leaf',
        name === 'vermilion',
        name === 'roof',
        name === 'stone' || name === 'slate' || name === 'mortar',
      ].join()
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, l)
      s.vertexShader =
        'varying vec3 vSite; varying float upFace; uniform float uSeason;uniform vec4 uTints;\n' +
        (name === 'leaf' ? 'uniform float uTime;\n' + gustGLSL + '\n' : '') +
        s.vertexShader.replace(
          '#include <project_vertex>',
          `
        ${
          name === 'leaf'
            ? `
        #ifdef USE_INSTANCING
        vec2 p=(modelMatrix*instanceMatrix[3]).xz;
        float flex=gust(p,uTime)*smoothstep(.018,.7,length(position));
        float sw=flex*(.061+.027*sin(uTime*4.3+dot(p,vec2(1.37,2.18)))+.01*sin(uTime*7.2+position.x*3.1));
        transformed+=vec3(-.89,-.25,.446)*sw*mat3(modelMatrix*instanceMatrix);
        #endif`
            : ''
        }
        #include <project_vertex>
        vec4 site=vec4(transformed,1.);
        vec3 dim=vec3(1.);
        #ifdef USE_INSTANCING
        site=instanceMatrix*site;
        dim=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        #endif
        vSite=(modelMatrix*site).xyz;
        vec3 lifted=normal;
        #ifdef USE_INSTANCING
          lifted=mat3(instanceMatrix)*(normal/max(dim*dim,vec3(.000001)));
        #endif
        upFace=normalize(mat3(modelMatrix)*lifted).y;
        ${name === 'roof' ? `if(uTints.w>.0 && upFace>.48)gl_Position=projectionMatrix*viewMatrix*vec4(vSite+vec3(.0,.045*uTints.w,0.),1.);` : ''}
        ${
          sign
            ? ''
            : `
         vec3 local=position*dim;
         vec2 laid=abs(normal.y)>.66?local.xz:abs(normal.x)>.66?local.zy:local.xy;
         vec2 uvSite=laid*${wood ? 'vec2(.98,.36)' : 'vec2(.62)'}+.094*site.xz;
         vMapUv=uvSite; vRoughnessMapUv=uvSite; vNormalMapUv=uvSite;vAoMapUv=uvSite;
        `
        }
     `,
        )
      s.fragmentShader =
        'varying vec3 vSite; varying float upFace; uniform vec3 uInn;uniform sampler2D uMoss;\n' +
        canopyGLSL +
        '\n' +
        s.fragmentShader
          .replace(
            '#include <color_fragment>',
            `
      #include <color_fragment>
      ${sign ? '' : 'diffuseColor.rgb*=1.92;'}
      vec2 lobby=mat2(${Math.cos(az)},${Math.sin(az)},${-Math.sin(az)},${Math.cos(az)})*(vSite.xz-vec2(${dock.p.x},${dock.p.z}));
      vec2 lane=lobby+vec2(182.,1160.);
      vec2 lodge=lane+vec2(67.,-73.);
      bool tatami=abs(lodge.x)<4.12&&abs(lodge.y)<5.47&&vSite.y< .03;
      bool enclosed=tatami||abs(lane.x+30.)<4.27&&abs(lane.y+7.92)<3.82&&vSite.y<2.||abs(lobby.x+7.87)<2.04&&abs(lobby.y-4.23)<2.81&&vSite.y<2.82;
      if(${sign ? 'false' : 'true'} && tatami && abs(upFace)<.2 && diffuseColor.g>.25) {
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.19,1.08,.91),.65);
      }
      float coastWear=seaAir(vSite);float opening=leafLight(vSite); opening=mix(opening,opening*(.63+.37*opening),.78);
      vec2 ground=vSite.xz-uSun.xz*vSite.y/max(.097,uSun.y);
      float wind=gust(ground+uSun.xz*8.,uTime+.72);
      vec2 motion=wind*vec2(.068,-.033)*(.54+.46*sin(uTime*2.21+ground.x*.27));
      float screenLeaf=texture2D(uMoss,(ground+motion)*.167).r;
      float breaks=texture2D(uMoss,(ground+motion)*.056).r;
      float grain=texture2D(uMoss,vSite.xz*.601+vSite.y*.43).r;
      float scratch=texture2D(uMoss,vSite.xz*vec2(4.5,.64)+vSite.y*.47).b;
      ${wood ? `diffuseColor.rgb*=.841+.287*grain+.305*max(0.,scratch-.46);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.346,.297,.235),.27*coastWear*smoothstep(.29,.72,grain+.21*scratch));` : ''}
      ${name === 'vermilion' ? `diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.14,.062,.033),.66*smoothstep(.517,.806,grain+scratch*.27));` : ''}
      ${
        name === 'stone' || name === 'slate' || name === 'mortar'
          ? `
      // Dark, porous borders and a worn centre aisle, measured along the stair.
      vec2 aisle=vSite.xz-vec2(${toWorld(sh(0, 0)).x},${toWorld(sh(0, 0)).z});
      float edge=abs(dot(aisle,vec2(${Math.cos(heading + beta)},${-Math.sin(heading + beta)})));
      float mossy=smoothstep(.99,1.6,edge)*(1.-smoothstep(1.81,2.21,edge))*smoothstep(.508,.816,grain+.13*scratch);
      diffuseColor.rgb=mix(diffuseColor.rgb*(.88+.26*grain+.086*(1.-smoothstep(.2,1.4,edge))),vec3(.047,.079,.021),mossy*.89);`
          : ''
      }
      ${
        !sign && name !== 'paper'
          ? `
      if(uTints.w>0.){
        float roof=${name === 'roof' ? '1.' : '0.'};
        float pocket=grain*.55+.22*scratch+.22*opening+.11*breaks;
        float cover=(1.-.86*coastWear)*smoothstep(.467-.31*roof,.65-.19*roof,pocket)*smoothstep(.45,.87,upFace);
        vec2 local=mat2(${Math.cos(heading)},${Math.sin(heading)},${-Math.sin(heading)},${Math.cos(heading)})*(vSite.xz-vec2(${toWorld(V()).x},${toWorld(V()).z}));
        if(local.x< -2.66&&local.x> -11.6&&abs(local.y-.2)<9.88&&vSite.y<3.02)cover=0.;
        ${name === 'stone' || name === 'slate' || name === 'mortar' ? `cover*=.12+.88*smoothstep(.47,1.29,edge+.23*grain);` : ''}
        diffuseColor.rgb=mix(diffuseColor.rgb*(1.-vec3(.296,.215,.12)*uTints.w),vec3(.81,.922,1.05)*(.92+.25*grain),enclosed?0.:cover*uTints.w);
      }`
          : ''
      }
      ${
        name === 'slate' || name === 'stone'
          ? `
        vec2 walk=mat2(${Math.cos(heading)},${Math.sin(heading)},${-Math.sin(heading)},${Math.cos(heading)})*(vSite.xz-vec2(${toWorld(V()).x},${toWorld(V()).z}));
        float moist=smoothstep(.36,.73,grain*.47+.64*breaks+.11*(1.-opening))*smoothstep(.15,.87,upFace);
        diffuseColor.rgb*=1.-.33*moist;
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.55,.85,.39),smoothstep(.72,.96,moist)*.54);
      `
          : ''
      }
      float soak=pow(max(.0001,uDrip.x),${wood ? '.65' : name === 'steel' || name === 'copper' ? '2.2' : '1.'})*${sign ? '0.' : wood ? '.84' : '.94'};
       ${
         name === 'stone' || name === 'slate' || name === 'mortar'
           ? `
      float border=smoothstep(.33,1.5,edge+.31*(grain-.46));
      float level=vSite.y-(${outer(harbour).y + seaY})+.41*(grain-.51)+.064*(scratch-.4);
      float salt=coastWear*(1.-smoothstep(.29,.56,level))*(1.-smoothstep(.38,.89,upFace));
      diffuseColor.rgb*=mix(vec3(1.),vec3(.21,.315,.236),salt);
      soak=max(uStorm.z*.75,soak*mix(pow(soak,1.7),1.17-.21*opening,border));
      soak=clamp(soak+.19*uTints.w*(1.-border),0.,1.);
      `
           : ''
       }
      ${name === 'steel' || name === 'copper' ? `diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.135,.068),coastWear*.57*smoothstep(.631,.88,grain+.19*scratch));` : ''}
      diffuseColor.rgb*=1.-soak*.414;
      float patchy=smoothstep(.422,.698,screenLeaf+.64*(breaks-.5));
      // Preserve broad pools of shade and narrow sunflecks beneath the boughs.
      float lit=mix(.021,.976,smoothstep(.48,1.25,.672*opening+.796*patchy));
      vec2 delta=vSite.xz-vec2(80.,-190.);
      float underCrown=1.-smoothstep(9.,24.,length(delta));
      float shade=smoothstep(.31,.656,breaks+.27*(screenLeaf-.5));
      lit*=mix(1.,.163+.847*shade,underCrown);
      vec2 shrineWalk=vSite.xz-vec2(${toWorld(sh(0, 6)).x},${toWorld(sh(0, 6)).z});
      float groveShade=1.-smoothstep(7.,13.7,length(shrineWalk));
      lit*=1.-groveShade*(.56-.53*smoothstep(.48,.76,screenLeaf+.22*(breaks-.5)))*(.99-.62*uTints.w);
      float gaps=texture2D(uMoss,(ground+motion*1.7)*.58).r;
      float beamSpot=smoothstep(.55,.697,.51*screenLeaf+.28*breaks+.21*gaps+.13*(opening-.39));
      lit=mix(lit,lit*(.19+.61*beamSpot)+.749*beamSpot*beamSpot,groveShade*(1.-.8*uTints.w));
      lit=min(1.,lit);
      ${name === 'vermilion' ? 'diffuseColor.rgb*=mix(vec3(.66,.49,.54),vec3(1.07,.946,.84),lit);' : ''}
      ${name === 'stone' || name === 'slate' ? 'diffuseColor.rgb*=1.-groveShade*.24*border*smoothstep(.34,.6,grain);' : ''}
      lit*=1.+uTints.z*.118*smoothstep(.34,.71,screenLeaf);

      `,
          )
          .replace(
            '#include <roughnessmap_fragment>',
            `#include <roughnessmap_fragment>
             roughnessFactor=mix(roughnessFactor,.163,soak*(.39+.55*smoothstep(.408,.625,grain)));
             ${name === 'stone' || name === 'slate' || name === 'mortar' ? `roughnessFactor=clamp(roughnessFactor*(.79-.19*grain-.22*uTints.w),.24,.93);` : ''}`,
          )
          .replace(
            '#include <aomap_fragment>',
            `
      #include <aomap_fragment>
      reflectedLight.directDiffuse*=lit*${name === 'paper' ? '.263' : '.81'};
      reflectedLight.directSpecular*=lit*.69;
      reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.046,.058,.068);
      ${name === 'paper' ? 'reflectedLight.indirectDiffuse+=diffuseColor.rgb*(.048+.079*lit*uBeam);' : ''}
      reflectedLight.indirectDiffuse*=mix(.462,.994,lit*uBeam)*vec3(.963,1.,1.032);
      float mist=smoothstep(22.,122.,length(vViewPosition));
      `,
          )
          .replace(
            '#include <opaque_fragment>',
            `
      outgoingLight=mix(outgoingLight,vec3(.38,.542,.576)*uDay.z,mist*.8);
      float puddle=step(.5,uTier)*smoothstep(.948,.996,upFace)*smoothstep(.39,.88,soak)*smoothstep(.511,.607,grain+.24*(breaks-.5));
      if(enclosed)puddle=0.;
      if(tatami){
        float dy=vSite.y+3.88-${dock.p.y};
        vec3 toLamp=vec3(lodge-vec2(1.05,4.33),dy-.609);
        float glow=2.29/(1.+dot(toLamp,toLamp)*1.35);
        float bounce=(.14+.19*uInn.z)*uDay.z*exp(-.21*(lodge.x+4.));
        float weave=1.;
        vec2 table=lodge-vec2(-.89,1.);
        if(abs(dy)<.013 && upFace>.91) {
          vec2 uv=lodge+vec2(3.909,2.728);
          float warp=uv.y*363.;
          float weft=uv.x*985.+.39*sin(warp);
          weave=.97+.083*sin(warp)*(1.-smoothstep(.55,3.,fwidth(warp)))+.071*sin(weft)*(1.-smoothstep(.55,3.,fwidth(weft)));
          vec2 hem=abs(fract(uv/vec2(1.958,.955))-.5);
          weave*=1.-.32*smoothstep(.476,.5,hem.x);
        }
        if(upFace>.92&&abs(dy)<.01)outgoingLight=mix(outgoingLight,vec3(.49,.419,.253)*(.224+uDay.z*.369+glow*.33*uInn.x),abs(dy)<.003?.75:.03);
        if(abs(lodge.x+3.78)<.112&&dy>.25&&dy<2.29&&abs(lodge.y-1.)<3.68)outgoingLight+=diffuseColor.rgb*.28*uDay.z;
        outgoingLight=mix(outgoingLight,outgoingLight*vec3(.96,.91,.81)*weave,smoothstep(.9,.99,upFace));
        outgoingLight+=diffuseColor.rgb*(vec3(.96,1.,1.06)*bounce+vec3(1.,.55,.24)*glow*uInn.x);
        if(abs(dy)<.02) {
          outgoingLight*=1.-.57*exp(-dot(table*vec2(1.41,2.1),table*vec2(1.41,2.1)));
          vec2 leg=abs(table)-vec2(.58,.32);
          outgoingLight*=1.-.62*exp(-112.*dot(leg,leg));
          vec2 seat=abs(lodge-vec2(-1.235,1.8))-vec2(1.715,.0);
          outgoingLight*=1.-.49*exp(-6.*dot(seat,seat));
        }
        if(abs(dy-.37)<.035 && length(table)<1.){
          vec2 cup=vec2(abs(table.x+.107)-.247,table.y);
          outgoingLight*=1.-.59*exp(-128.*dot(cup,cup));
          outgoingLight+=vec3(.09,.044,.015)*uInn.x*exp(-dot(table-vec2(.67,.36),table-vec2(.67,.36))*2.);
        }
      }
      outgoingLight+=puddle*(uMist*.34+vec3(.033,.021,.012)*uDay.w)*pow(1.-abs(normalize(cameraPosition-vSite).y),1.74);
      if(uDay.w>.001){
        vec2 pos=mat2(${Math.cos(heading)},${Math.sin(heading)},${-Math.sin(heading)},${Math.cos(heading)})*(vSite.xz-vec2(${toWorld(V()).x},${toWorld(V()).z}));
        vec2 st=vSite.xz-vec2(${toWorld(sh(0, 0)).x},${toWorld(sh(0, 0)).z});
        st=mat2(${Math.cos(heading + beta)},${Math.sin(heading + beta)},${-Math.sin(heading + beta)},${Math.cos(heading + beta)})*st;
        vec2 lamp=vec2(abs(st.x)-2.12,mod(st.y+.62,1.28)-.64);
        float lantern=exp(-.62*dot(lamp,lamp))*smoothstep(-16.,-12.,st.y)*(1.-smoothstep(.0,1.6,st.y));
        float door=exp(-.23*pow(abs(pos.x+4.),2.))*(1.-smoothstep(10.,13.,abs(pos.y)));
        vec2 hall=mat2(${Math.cos(az)},${Math.sin(az)},${-Math.sin(az)},${Math.cos(az)})*(vSite.xz-vec2(${dock.p.x},${dock.p.z}));
        door+=exp(-.2*pow(abs(hall.x+4.),2.))*(1.-smoothstep(10.,13.,abs(hall.y)))*(.74+.26*cos(hall.y*1.21));
        vec2 chair=hall+vec2(7.64,-4.06);
        door+=exp(-.15*dot(chair,chair));
        vec2 road=hall+vec2(182.,1160.);
        float harbor=0.;
        if(abs(road.x+56.)<85.&&abs(road.y-67.)<114.){
          vec2 gate=road+vec2(4.,0.);
          door+=exp(-.24*gate.x*gate.x)*(1.-smoothstep(10.,13.,abs(gate.y)))*(.72+.28*cos(gate.y*1.57));
          vec2 shop=road+vec2(30.,8.);
          door+=exp(-.056*dot(shop,shop))*1.29*(.11+.89*uInn.y);
          door+=exp(-.33*dot(lodge-vec2(1.68,-6.12),lodge-vec2(1.68,-6.12)))*1.84;
          door+=exp(-.185*dot(lodge,lodge))*.36*uInn.x;
          float lane=road.y-8.*smoothstep(39.,65.,-road.x);
          float posts=mod(road.x+13.1,16.)-8.;
          harbor=exp(-.038*posts*posts-.095*lane*lane);
          vec2 basin=abs(road+vec2(102.,-130.));
          harbor+=exp(-.067*pow(abs(basin.y-25.),2.))*(.44+.56*cos(basin.x*.47))*step(basin.x,25.);
        }
        outgoingLight+=uDay.w*diffuseColor.rgb*vec3(1.06,.51,.18)*(lantern*.81+.54*door+.089+.654*harbor);
        ${sign ? 'outgoingLight+=uDay.w*diffuseColor.rgb*.51;' : name === 'paper' ? 'outgoingLight+=vec3(1.29,.582,.18)*uDay.w;' : name === 'pane' ? 'outgoingLight+=vec3(.703,.385,.141)*smoothstep(.09,.87,uDay.w+sin(vSite.x*.482+vSite.z*.221)*.185)*(.59+.35*sin(vSite.z*.82+vSite.x*.62));' : ''}
      }
      outgoingLight=mix(outgoingLight,uMist,1.-exp(-.015*uStorm.y*max(0.,length(vViewPosition)-5.)));
      #include <opaque_fragment>`,
          )
    }
    cache.set(name, mat)
    return mat
  }
}
export type Paint = ReturnType<typeof palette>
// Aggregate repeated construction profiles into an instanced draw per material.
export class Kit {
  root = new T.Group()
  rand = rng(29733)
  batches = new Map<string, { g: T.BufferGeometry; m: T.Material; items: [T.Matrix4, T.Color][] }>()
  constructor(
    public paint: Paint,
    parent: T.Object3D,
    x = 0,
    y = 0,
    z = 0,
    angle = 0,
  ) {
    this.root.position.set(x, y, z)
    this.root.rotation.y = angle
    parent.add(this.root)
  }
  part(m: string, g: T.BufferGeometry, p: Vec, scale: Vec, q = new T.Quaternion(), shade = 1) {
    const key = m + '_' + g.id
    if (!this.batches.has(key)) this.batches.set(key, { g, m: this.paint(m), items: [] })
    const c = shade * this.rand(0.924, 1.046)
    this.batches
      .get(key)!
      .items.push([
        new T.Matrix4().compose(p, q, scale),
        new T.Color(c, c * this.rand(0.973, 1.015), c * this.rand(0.95, 1.05)),
      ])
  }
  block(
    m: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    shade = 1,
    ry = 0,
    rx = 0,
    rz = 0,
    soft = false,
  ) {
    this.part(
      m,
      soft ? rounded : box,
      V(x, y, z),
      V(w, h, d),
      new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')),
      shade,
    )
  }
  beam(m: string, a: Vec, b: Vec, r: number, s = 1, form = 0) {
    const dir = b.clone().sub(a)
    const h = dir.length()
    this.part(
      m,
      [post, slope, disk, box][form],
      a.clone().lerp(b, 0.5),
      V(r, h, r),
      axis.setFromUnitVectors(up, dir.normalize()),
      s,
    )
  }
  post(m: string, x: number, z: number, y: number, h: number, r: number, s = 1) {
    this.beam(m, V(x, y, z), V(x, y + h, z), r, s)
  }
  finish(cast = true) {
    for (const { g, m, items } of this.batches.values()) {
      const mesh = new T.InstancedMesh(g, m, items.length)
      items.forEach(([a, c], i) => {
        mesh.setMatrixAt(i, a)
        mesh.setColorAt(i, c)
      })
      mesh.receiveShadow = true
      mesh.castShadow = cast
      mesh.computeBoundingSphere()
      this.root.add(mesh)
    }
    this.batches.clear()
    return this.root
  }
}
export function bench(k: Kit, x: number, y: number, z: number) {
  for (let a of [-0.79, 0.79]) {
    k.block('ink', x, y + 0.188, z + a, 0.43, 0.37, 0.074)
    k.block('ink', x - 0.212, y + 0.559, z + a, 0.048, 0.58, 0.06, 1, 0, 0, 0.12)
    k.block('steel', x, y + 0.385, z + a, 0.51, 0.055, 0.082)
  }
  for (let j = 0; j < 9; j++)
    k.block(
      'dust',
      x + 0.098 * ((j % 5) - 2),
      y + 0.461,
      z + 0.79 * Math.sin(j * 5.1),
      0.0023,
      0.0014,
      0.043 + 0.013 * j,
      0.64,
      0.08 * Math.sin(j),
    )
  for (let i = -2; i <= 2; i++)
    k.block('cedar', x + 0.098 * i, y + 0.432, z, 0.089, 0.057, 2.18, 1.4, 0, 0, 0, true)
  for (let i = 0; i < 3; i++)
    k.block(
      'cedar',
      x - 0.195 - i * 0.017,
      y + 0.595 + 0.113 * i,
      z,
      0.044,
      0.099,
      2.18,
      1.4,
      0,
      0,
      0.13,
      true,
    )
}
// Splayed tiled roof with separate valley, ridge, verge, apron and eave rolls.
export function roof(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  rise: number,
  tile = true,
) {
  const pitch = Math.atan2(rise, d / 2),
    len = Math.hypot(d * 0.5, rise)
  for (let s of [-1, 1]) {
    k.block('bark', x, y + rise * 0.5 - 0.111, z + s * d * 0.25, w, 0.145, len, 0.84, 0, pitch * s)
    k.block('roof', x, y + rise * 0.5, z + s * d * 0.25, w + 0.13, 0.112, len + 0.129, 1, 0, pitch * s)
    for (let j = 0; j <= Math.floor(w / 0.32); j++) {
      let u = x - w * 0.5 + 0.32 * j
      k.block('cedar', u, y + rise * 0.5 - 0.21, z + s * d * 0.25, 0.082, 0.123, len, 1, 0, pitch * s)
    }
    if (tile)
      for (let j = 0; j <= Math.ceil(w / 0.167); j++) {
        let u = x - w * 0.5 + (w * j) / Math.ceil(w / 0.167)
        k.beam(
          'roof',
          V(u, y + rise + 0.044, z),
          V(u, y + 0.027, z + s * (d * 0.5 + 0.081)),
          0.054,
          k.rand(1.02, 1.9),
        )
      }
    for (let j = 1; j < len / 0.268; j++)
      k.block(
        'roof',
        x,
        y + rise - j * 0.268 * Math.sin(pitch) + 0.055,
        z + s * j * 0.268 * Math.cos(pitch),
        w + 0.12,
        0.041,
        0.053,
        1.4,
        0,
        pitch * s,
      )
    k.block('bark', x, y - 0.083, z + s * d * 0.5, w + 0.112, 0.17, 0.084)
    k.block('copper', x, y - 0.009, z + s * (d * 0.5 + 0.068), w + 0.144, 0.066, 0.081)
    for (let e of [-1, 1])
      k.block(
        'chalk',
        x + e * (w * 0.5 + 0.015),
        y + rise * 0.5 - 0.098,
        z + s * d * 0.25,
        0.056,
        0.172,
        len + 0.132,
        0.67,
        0,
        pitch * s,
      )
  }
  k.block('roof', x, y + rise + 0.109, z, w + 0.274, 0.227, 0.224, 1.12)
  k.beam('roof', V(x - w / 2 - 0.18, y + rise + 0.24, z), V(x + w / 2 + 0.18, y + rise + 0.24, z), 0.12, 1.38)
}

import * as T from 'three'
import { chimePoint, pendulum } from './weather'

// One small glass fūrin suspended from the underside of the platform beam.
// The clapper and paper have their own pivot inside the open hemisphere.
export function furin(parent: T.Group) {
  const thread = new T.MeshStandardMaterial({ color: 0x702d18, roughness: 0.69 })
  const teal = new T.MeshStandardMaterial({ color: 0x156380, roughness: 0.23, metalness: 0.13 })
  const bell = new T.Group()
  parent.add(bell)
  bell.position.copy(chimePoint)
  const pendant = new T.Group()
  const clapper = new T.Group()
  bell.add(pendant)
  pendant.add(clapper)
  clapper.position.y = -0.223
  function part(parent: T.Group, g: T.BufferGeometry, m: T.Material, y: number) {
    const mesh = new T.Mesh(g, m)
    mesh.position.y = y
    parent.add(mesh)
    return mesh
  }
  part(pendant, new T.CylinderGeometry(0.0025, 0.0025, 0.195, 6), thread, -0.096)
  part(pendant, new T.SphereGeometry(0.0108, 12, 8), teal, -0.187)
  const profile = new T.SplineCurve(
    [
      [0.047, -0.04],
      [0.058, -0.023],
      [0.06, 0.002],
      [0.049, 0.031],
      [0.029, 0.049],
      [0.003, 0.055],
    ].map(([x, y]) => new T.Vector2(x, y)),
  )
  const glass = new T.MeshStandardMaterial({
    color: 0xbeebfa,
    roughness: 0.112,
    metalness: 0.336,
    envMapIntensity: 1.59,
    transparent: true,
    opacity: 0.42,
    side: T.DoubleSide,
    depthWrite: false,
  })
  glass.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
    float fres=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.65);
    diffuseColor.a=.213+.786*fres;
    outgoingLight+=vec3(.44,.65,.68)*fres;
    #include <opaque_fragment>`,
    )
  }
  part(pendant, new T.LatheGeometry(profile.getPoints(22), 28), glass, -0.247)
  part(pendant, new T.TorusGeometry(0.047, 0.0028, 6, 28), teal, -0.287).rotation.x = Math.PI / 2
  part(clapper, new T.CylinderGeometry(0.0019, 0.0019, 0.155, 6), thread, -0.077)
  part(clapper, new T.SphereGeometry(0.0142, 10, 8), thread, -0.07)
  const paper = new T.MeshStandardMaterial({ color: 0xd9ecdc, roughness: 0.93, side: T.DoubleSide })
  const slip = part(clapper, new T.PlaneGeometry(0.05, 0.192, 1, 8), paper, -0.246)
  const positions = slip.geometry.attributes.position
  for (let i = 0; i < positions.count; i++) positions.setZ(i, Math.sin(positions.getY(i) * 37) * 0.0038)
  slip.geometry.computeVertexNormals()
  const mark = part(clapper, new T.BoxGeometry(0.051, 0.022, 0.006), teal, -0.29)
  const f = new T.Vector3()
  return (eye: T.Vector3, t: number) => {
    bell.visible = bell.getWorldPosition(f).distanceToSquared(eye) < 28 ** 2
    if (!bell.visible) return
    const { w, swing } = pendulum(t)
    // Wind (-.89,+.45) transformed to the survey frame.
    pendant.rotation.z = -0.097 * swing
    pendant.rotation.x = -0.27 * swing
    clapper.rotation.x = -1.034 * swing
    clapper.rotation.z = -0.186 * swing
    mark.rotation.y = slip.rotation.y = -0.213 + w * (0.67 * Math.sin(t * 3.82) + 0.284 * Math.sin(t * 6.31))
  }
}

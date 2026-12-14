import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import type { Actor } from './traveller'
export const players = ['daytrip', 'counter', 'return'] as const
export type Name = (typeof players)[number]
export type Wardrobe = Partial<Record<Name, Actor>>
export async function openActor(data: ArrayBuffer) {
  if (new Uint8Array(data)[0] === 31)
    data = await new Response(
      new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip')),
    ).arrayBuffer()
  const gltf = await new GLTFLoader().parseAsync(data, '')
  const mesh = gltf.scene.children[0] as Actor
  if (!mesh.isSkinnedMesh || !mesh.skeleton || !mesh.userData.indices) throw Error('Missing costume data')
  const raw = Uint8Array.from(atob(mesh.userData.indices), (c) => c.charCodeAt(0))
  mesh.userData.far = Array.from(new Uint16Array(raw.buffer))
  delete mesh.userData.indices
  return mesh
}
export async function loadActor(name: Name) {
  const res = await fetch('./public/mori/' + name + '.glb.gz')
  if (!res.ok) throw Error('Missing ' + name)
  return openActor(await res.arrayBuffer())
}

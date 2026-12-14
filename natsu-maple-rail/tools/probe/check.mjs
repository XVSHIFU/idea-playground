import * as T from 'three'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'

// Exercise the real scene before making a single isolated pass of its sky.
// Pixel checksums are compared only inside one process on one device.
export function check(ride,gl,w,h){
  const {scene}=ride
  const dome=scene.children.find(o=>o.material?.name==='盛夏')
  const sun=scene.children.find(o=>o.isDirectionalLight)
  assert(dome&&sun)
  const uniforms=dome.material.uniforms
  const pixels=Buffer.alloc(w*h*4)
  let sunRay
  function draw(d,t,k=0,v=0,e){
    ride.draw(d,t,k,0,0,w/h,v,e,true)
    const direction=sun.position.clone().sub(sun.target.position).normalize()
    sunRay??=direction.clone()
    assert(direction.distanceTo(sunRay)<1e-6)
    assert(direction.distanceTo(uniforms.uSun.value)<1e-6)
    assert.equal(uniforms.uTime.value,t)
    gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
    assert.equal(gl.getError(),gl.NO_ERROR)
    return createHash('sha256').update(pixels).digest('hex')
  }
  for(let s=0;s<=12;s++){
    ride.changeQuality([0,1,2,1][s%4])
    draw(ride.length*s,s*15,s%4,20+s)
    draw(ride.length*s+.008,s*15+.001,s%4,25)
  }
  ride.changeQuality(1)
  const eye={p:new T.Vector3(2.4,1.8,67.66),pitch:.26,yaw:3.61,focal:28.5,outdoors:true,doors:1,shake:0}
  const still=draw(270,108,0,0,eye)
  assert.equal(still,draw(270,108,0,0,eye))
  assert.notEqual(still,draw(270,138,0,0,eye))
  // Same world eye, irrespective of which sector has been streamed nearby.
  for(const child of scene.children)if(!child.isDirectionalLight&&!child.isHemisphereLight&&child!==dome)child.visible=false
  const sky=draw(270,108,0,0,eye)
  assert.notEqual(sky,draw(270,138,0,0,eye))
  assert.notEqual(sky,draw(270,108,0,0,{...eye,yaw:2.24}))
  assert.equal(sky,draw(270,108,2,0,eye))
  assert.equal(sky,draw(270+ride.length*12,108,1,0,eye))
  assert.notEqual(sky,draw(270+ride.length*12,288,1,0,eye))
  console.log('Fixed solar vector across 12 sectors. Pause, time advance, yaw and complete-lap replays OK.',sunRay.toArray())
}

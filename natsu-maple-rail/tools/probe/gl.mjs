import K from 'koffi'
import { GL } from '@luma.gl/constants'
const eg = K.load('libEGL.so.1'),
  lib = K.load('libGLESv2.so.2')
export default function glinit(w, h, msaa = false) {
  process.env.EGL_PLATFORM = 'surfaceless'
  const egl = (f, s, ret = 'int') =>
    eg.func(
      'egl' + f,
      ret,
      s.split('').map((a) => (a == 'i' ? 'int' : 'void*')),
    )
  const disp = egl('GetDisplay', 'p', 'void*')(null)
  if (!egl('Initialize', 'ppp')(disp, null, null)) throw Error('init')
  let conf = [null],
    count = new Int32Array(1)
  if (
    !eg.func('int eglChooseConfig(void*,int*,_Out_ void** ,int,int*)')(
      disp,
      Int32Array.of(0x3033, 1, 0x3040, 64, 0x3024, 8, 0x3023, 8, 0x3022, 8, 0x3025, 24, 0x3038),
      conf,
      1,
      count,
    ) ||
    !count[0]
  )
    throw Error('config')
  const surf = egl('CreatePbufferSurface', 'ppp', 'void*')(
    disp,
    conf[0],
    Int32Array.of(0x3057, w, 0x3056, h, 0x3038),
  )
  const ctx = egl('CreateContext', 'pppp', 'void*')(disp, conf[0], null, Int32Array.of(0x3098, 3, 0x3038))
  if (!egl('MakeCurrent', 'pppp')(disp, surf, surf, ctx)) throw Error('egl')
  const gl = {
    ...GL,
    canvas: {
      width: w,
      height: h,
      style: {},
      addEventListener() {},
      removeEventListener() {},
      setAttribute() {},
    },
    drawingBufferWidth: w,
    drawingBufferHeight: h,
  }
  const types = {
    v: 'void',
    i: 'int',
    u: 'uint32_t',
    b: 'bool',
    f: 'float',
    p: 'void*',
    s: 'str',
    l: 'intptr_t',
  }
  const api = (n, s = '', r = 'v') =>
    lib.func(
      'gl' + n,
      types[r],
      [...s].map((c) => types[c]),
    )
  const call = (n, s, r) => {
    const fun = api(n, s, r)
    gl[n[0].toLowerCase() + n.slice(1)] = fun
    return fun
  }
  for (let line of 'ActiveTexture:i BindAttribLocation:iis BlendColor:ffff BlendEquation:i BlendEquationSeparate:ii BlendFunc:ii BlendFuncSeparate:iiii Clear:i ClearColor:ffff ClearDepthf:f ClearStencil:i ColorMask:bbbb CullFace:i DepthFunc:i DepthMask:b Disable:i DisableVertexAttribArray:i DrawArrays:iii DrawArraysInstanced:iiii Enable:i EnableVertexAttribArray:i Finish Flush FrontFace:i GenerateMipmap:i GetError::i Hint:ii LineWidth:f PolygonOffset:ff Scissor:iiii StencilFunc:iii StencilMask:i StencilOp:iii TexParameterf:iif TexParameteri:iii TexStorage2D:iiiii TexStorage3D:iiiiii TexImage2D:iiiiiiiip TexSubImage2D:iiiiiiiip TexImage3D:iiiiiiiiip TexSubImage3D:iiiiiiiiiip FramebufferTextureLayer:iiiii CheckFramebufferStatus:i:i ReadBuffer:i RenderbufferStorage:iiii RenderbufferStorageMultisample:iiiii BlitFramebuffer:iiiiiiiiii ReadPixels:iiiiiip VertexAttribDivisor:ii Viewport:iiii CopyTexSubImage2D:iiiiiiii'.split(
    ' ',
  ))
    call(...line.split(':'))
  gl.clearDepth = gl.clearDepthf
  const id = (o) => o?.id ?? o ?? 0
  for (const name of ['Buffer', 'Texture', 'Framebuffer', 'Renderbuffer', 'VertexArray']) {
    const gen = api('Gen' + name + 's', 'ip'),
      del = api('Delete' + name + 's', 'ip'),
      bind = api('Bind' + name, name === 'VertexArray' ? 'i' : 'ii')
    gl['create' + name] = () => {
      let a = new Int32Array(1)
      gen(1, a)
      return { id: a[0] }
    }
    gl['delete' + name] = (o) => del(1, Int32Array.of(id(o)))
    gl['bind' + name] = name === 'VertexArray' ? (o) => bind(id(o)) : (k, o) => bind(k, id(o))
  }
  for (const line of [
    'UseProgram:i',
    'CreateProgram::i',
    'CreateShader:i:i',
    'DeleteShader:i',
    'DeleteProgram:i',
    'CompileShader:i',
    'AttachShader:ii',
    'LinkProgram:i',
    'GetUniformLocation:is:i',
    'GetAttribLocation:is:i',
    'FramebufferTexture2D:iiiii',
    'FramebufferRenderbuffer:iiii',
    'ValidateProgram:i',
    'DetachShader:ii',
  ]) {
    const [n, s, r] = line.split(':'),
      fn = api(n, s, r)
    gl[n[0].toLowerCase() + n.slice(1)] = (...args) => {
      let v = fn(...args.map(id))
      return n === 'GetUniformLocation' && v < 0 ? null : v
    }
  }
  let ss = lib.func('void glShaderSource(uint32_t,int,const char**,int*)')
  gl.shaderSource = (o, s) => ss(o, 1, [s], null)
  let get = api('GetIntegerv', 'ip'),
    gs = api('GetString', 'i', 's')
  gl.getParameter = (n) => {
    if ([GL.VERSION, GL.VENDOR, GL.RENDERER, GL.SHADING_LANGUAGE_VERSION].includes(n)) return gs(n)
    let a = new Int32Array(64)
    get(n, a)
    return [GL.VIEWPORT, GL.SCISSOR_BOX].includes(n) ? a.slice(0, 4) : a[0]
  }
  console.error('renderer', gs(GL.RENDERER), gs(GL.VERSION))
  for (let t of ['Program', 'Shader']) {
    let g = api('Get' + t + 'iv', 'iip'),
      f = api('Get' + t + 'InfoLog', 'iipp')
    gl['get' + t + 'Parameter'] = (p, n) => {
      let a = new Int32Array(1)
      g(p, n, a)
      return a[0]
    }
    gl['get' + t + 'InfoLog'] = (p) => {
      let a = Buffer.alloc(65536)
      f(p, a.length, null, a)
      return a.toString().split('\0')[0]
    }
  }
  for (let t of ['Uniform', 'Attrib']) {
    const a = api('GetActive' + t, 'iiipppp')
    gl['getActive' + t] = (p, i) => {
      let b = Buffer.alloc(512),
        size = new Int32Array(1),
        type = new Int32Array(1)
      a(p, i, 512, null, size, type, b)
      return { name: b.toString().split('\0')[0], size: size[0], type: type[0] }
    }
  }
  for (let n = 1; n <= 4; n++) {
    for (let t of ['f', 'i', 'ui']) {
      call('Uniform' + n + t, 'i' + t[0].repeat(n))
      let f = api('Uniform' + n + t + 'v', 'iip'),
        arr = t == 'f' ? Float32Array : t == 'i' ? Int32Array : Uint32Array
      gl['uniform' + n + t + 'v'] = (loc, a) => f(loc, a.length / n, a instanceof arr ? a : new arr(a))
    }
    if (n > 1) {
      let f = api('UniformMatrix' + n + 'fv', 'iibp')
      gl['uniformMatrix' + n + 'fv'] = (loc, tr, a) =>
        f(loc, a.length / (n * n), !!tr, a instanceof Float32Array ? a : new Float32Array(a))
    }
  }
  const un = gl.uniform1i
  gl.uniform1i = (l, v) => un(l, +v)
  const store = api('PixelStorei', 'ii')
  gl.pixelStorei = (k, v) => {
    if (k < 37000) store(k, +v)
  }
  const data = api('BufferData', 'ilpi'),
    sub = api('BufferSubData', 'illp')
  gl.bufferData = (k, a, u) => data(k, a.byteLength ?? a, a.byteLength ? a : null, u)
  gl.bufferSubData = (k, o, a, start = 0, len) => {
    const d = a.subarray(start, len ? start + len : undefined)
    sub(k, o, d.byteLength, d)
  }
  let db = api('DrawBuffers', 'ip')
  gl.drawBuffers = (a) => db(a.length, Int32Array.from(a))
  for (let [n, s] of [
    ['VertexAttribPointer', 'iiibil'],
    ['VertexAttribIPointer', 'iiiil'],
    ['DrawElements', 'iiil'],
    ['DrawElementsInstanced', 'iiili'],
  ])
    call(n, s)
  const ext = gs(7939)
    .split(' ')
    .map((s) => s.slice(3))
  gl.getShaderPrecisionFormat = () => ({ rangeMin: 127, rangeMax: 127, precision: 23 })
  gl.getExtension = (n) =>
    ext.includes(n) &&
    [
      'EXT_color_buffer_float',
      'EXT_float_blend',
      'OES_texture_float_linear',
      'EXT_color_buffer_half_float',
      'EXT_texture_filter_anisotropic',
    ].includes(n)
      ? { TEXTURE_MAX_ANISOTROPY_EXT: 34046, MAX_TEXTURE_MAX_ANISOTROPY_EXT: 34047 }
      : null
  if (msaa) {
    const probe = api('GetInternalformativ', 'iiiip')
    gl.getInternalformatParameter = (a, b, c) => {
      let out = new Int32Array(8)
      probe(a, b, c, 8, out)
      return out
    }
  }
  gl.getContextAttributes = () => ({ antialias: msaa, alpha: false, depth: true, stencil: false })
  gl.isContextLost = () => false
  gl.getSupportedExtensions = () => ext
  return gl
}

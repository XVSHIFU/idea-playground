// A pointer request belongs to one click on the drawing surface. A late
// permission result after focus loss must not recapture a returning tab.
type Hooks = {
  enabled(): boolean
  clear(): void
  cursor(locked: boolean): void
  denied(): void
  move(x: number, y: number): void
}
export function mouseLock(surface: HTMLElement, hooks: Hooks) {
  let pending = false,
    owned = false,
    generation = 0
  const active = () => document.pointerLockElement === surface
  const failed = () => {
    if (!pending) return
    pending = false
    if (hooks.enabled()) hooks.denied()
  }
  function release() {
    pending = false
    owned = false
    hooks.clear()
    if (active()) document.exitPointerLock()
    hooks.cursor(false)
  }
  function request() {
    if (pending || document.pointerLockElement || !hooks.enabled() || document.hidden) return
    pending = true
    const current = ++generation
    try {
      if (typeof surface.requestPointerLock !== 'function') return failed()
      // Older implementations return void and dispatch pointerlockerror.
      surface.requestPointerLock()?.catch(() => {
        if (generation === current) failed()
      })
    } catch {
      failed()
    }
  }
  document.addEventListener('pointerlockerror', failed)
  document.addEventListener('pointerlockchange', () => {
    if (active()) {
      if (owned) return
      if (!pending || !hooks.enabled() || document.hidden) return release()
      pending = false
      owned = true
      hooks.cursor(true)
    } else if (owned) {
      // Native Esc may be handled entirely by the browser. Losing the lock
      // is never a menu action, even when no key event reaches the page.
      release()
    }
  })
  document.addEventListener('mousemove', (event) => {
    if (owned && active() && hooks.enabled()) hooks.move(event.movementX, event.movementY)
  })
  window.addEventListener('blur', release)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) release()
  })
  window.addEventListener('pagehide', release)
  return {
    request,
    release,
    escape() {
      if (!active() && !owned && !pending) return false
      release()
      return true
    },
  }
}

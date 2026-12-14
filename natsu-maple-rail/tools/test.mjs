import { execFileSync as run } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { build } from 'esbuild'
const base = mkdtempSync(join(tmpdir(), 'kaede-'))
try {
  for (const key of [
    'memo',
    'life',
    'atlas',
    'footfall',
    'pointer',
    'air',
    'coast',
    'resume',
    'weather',
    'comfort',
    'cabin',
    'stop',
    'return',
    'clearance',
    'soil',
    'crowns',
    'doors',
    'tour',
    'visit',
    'service',
    'lake',
    'circuit',
  ]) {
    const dest = join(base, key + '.cjs')
    await build({ entryPoints: ['tests/' + key + '.ts'], bundle: true, platform: 'node', outfile: dest })
    run(
      process.execPath,
      [dest, key === 'circuit' ? join(base, 'circuit') : process.argv[2] || join(base, 'journey')],
      { stdio: 'inherit' },
    )
  }
  run(process.execPath, ['--experimental-strip-types', 'tests/continuity.mjs'], { stdio: 'inherit' })
} finally {
  rmSync(base, { force: true, recursive: true })
}

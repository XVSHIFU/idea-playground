// Run after building for the hosted edition. Only prune disposable copies in dist.
// The historical files in public and all playable assets are kept intact.
// Keep 10.1 and 11.0 in the repository without duplicating the assets in the hosted build.
import { rmSync } from 'node:fs'
for (const name of ['carriage', 'models', 'station', 'third', '10.1', '11.0']) {
  rmSync('dist/versions/' + name + '.zip', { force: true })
}
for (const name of ['0', '1', '2', '3', 'july']) {
  rmSync('dist/film/' + name + '.mp4', { force: true })
}

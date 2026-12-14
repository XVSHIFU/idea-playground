// Two small original linocuts. No rasterised text. Each plate uses the current stock's ink colours.
const paths = {
  train:
    'M9 3V1.75h6V3 M7 3.5h10q3 0 3 3v10q0 2-3 2H7q-3 0-3-2v-10q0-3 3-3Z M4 7h16M4 13h16M12 7v6M7 15.65h1M16 15.65h1M8 19l-2 3M16 19l2 3M7 21h10',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2.3M12 20.7V23M1 12h2.3M20.7 12H23M4 4l1.8 1.8M18.2 18.2 20 20M4 20l1.8-1.8M18.2 5.8 20 4',
  sky: 'M4 14a4.8 4.8 0 1 1 8.8-3.8 M3 5l1 1M8 2.7v1.1M13 5l-1 1M1 10h1.1 M8 20h10a3.8 3.8 0 0 0 .5-7.6 5.2 5.2 0 0 0-10 1A3.34 3.34 0 1 0 8 20Z',
  moon: 'M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11ZM17 3v5M14.5 5.5h5',
  rain: 'M5 15a4 4 0 0 1 1-8 6 6 0 0 1 11.6 1A3.5 3.5 0 0 1 19 15M9 14l-2 5M14 14l-3 8M18 17l-1 3',
  map: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',
  camera:
    'M7 6l1.75-3h6.5L17 6h3q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M18.7 9h.2',
  photo:
    'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 17l5-5 3 3 5-6 5 6M10 8.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0 M11 15l3 3',
  mark: 'M5 20.8V4q0-1.5 1.5-1.5h11Q19 2.5 19 4v16.8l-7-4.4zM9 7h6',
  book: 'M2 4q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1ZM12 5v15M17 4v6l1.5-1L20 10V4',
  eye: 'M4 4l16 16M3 9l-1 3q5 8 13 6 M7 6q9-3 15 6l-3 4M9 9q-3 7 6 6',
  turn: 'M3 8h17l-4-4M21 16H4l4 4',
  door: 'M5 20V5q0-2 2-2h10q2 0 2 2v15M3 21h18M12 3v18M8 7v4M16 7v4',
  next: 'M9 5l7 7-7 7',
  back: 'M15 5l-7 7 7 7',
  close: 'M5 5l14 14M5 19 19 5',
  settings:
    'M2 5h4m4 0h12M6 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M2 12h12m4 0h4M14 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M2 19h6m4 0h10M8 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  check: 'M4 12l5 5 11-11',
  arrow: 'M3 12h18m-8-7 8 7-8 7',
  heart: 'M12 21 4.5 14C-3 7 7 0 12 7 17 0 27 7 19.5 14Z',
  view: 'M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  play: 'M7 4l12 8-12 8Z',
}
export type Mark = keyof typeof paths
export function glyph(n: Mark) {
  return `<svg aria-hidden="true" class="g g-${n}" viewBox="0 0 24 24"><path d="${paths[n]}"/></svg>`
}
const series = (n: number, fn: (i: number) => string) => Array.from({ length: n }, (_, i) => fn(i)).join('')
export function plate(coast = false) {
  let seed = 423
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const p = (d: string, c: string, o = 1) => `<path opacity="${o}" fill="var(--${c})" d="${d}"/>`
  const stroke = (d: string, c: string, w: number, o = 1) =>
    `<path opacity="${o}" fill="none" stroke="var(--${c})" stroke-width="${w}" d="${d}"/>`
  const ridge = (y: number, c: string, off: number, amp: number) =>
    p(
      'M-1 90' +
        series(91, (i) => {
          const h =
            y -
            amp *
              (1 +
                Math.sin(i / 8 + off) * 0.42 +
                Math.sin(i / 4 + off) * 0.22 +
                Math.cos(i / 23) * 0.65 +
                rnd() * 0.13)
          return 'L' + (i * 5 - 1) + ' ' + h.toFixed(1)
        }) +
        'V116H-1Z',
      c,
    )
  const pine = (x: number, y: number, h: number, c: string) =>
    `<g transform="translate(${x} ${y}) scale(${h / 100})">${p('M0-100 -10-74 -6-76 -14-61 -10-62 -18-44 -11-46 -22-28 -15-30 -27-10 -17-12 -27-1 -2-5 -2 5 2 5 2-5 23 0 17-8 28-6 14-27 23-24 11-47 17-44 9-64 13-60 6-78 10-75Z', c)}</g>`
  const train = series(
    2,
    (i) => `<g transform="translate(${119 + i * 77} 0)">
 ${p('M3 85v4h10v-4h45v4h10v-4z M20 85v3h26v-3z M9 64h23v-3H9ZM43 64v-3h18v3Z', 'ink')}
 ${p('M0 84V69Q0 64 4 64H70Q74 64 74 69V85H0', 'cream')}
 ${p('M0 80H74V85H0Z M0 67H74V69H0Z', 'ink')}
 ${p('M0 78H74V81H0Z M2 82H72V83H2Z', 'sun')}
 ${series(10, (k) => p('M' + (2 + k * 7.15) + ' 70h5.5v6.6h-5.5z', k % 4 ? 'ink' : 'mid'))}
 ${stroke('M8 84V69H16V84M58 84V69H66V84M0 84V69Q0 64 4 64H70Q74 64 74 69V85H0Z', 'ink', 0.86)}
 </g>`,
  )
  return `<svg class="plate" viewBox="0 0 400 122" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <circle cx="${coast ? 120 : 307}" cy="31" r="21" fill="var(--sun)"/>
 ${p('M6 23h31q6-6 12-2H93l-6 2H65l-8 2H6ZM260 21h50l7-2h16l11 3h40v2H274ZM232 35h77l9-3h21l8 2h34v2H232ZM89 9h32l9-2h26l7 2h31l-4 1H90Z', 'cream', 0.76)}
 ${stroke('M103 19q5-1 9 3 3-4 9-4M82 11q4 0 6 2 1-3 5-3M252 14q4-1 6 2 2-3 6-2', 'ink', 1.25)}
 ${ridge(60, 'distant', 2.1, 18)}
 ${
   coast
     ? p('M0 35l36 7 17 12 48 3 61 10h238V25l-57 11-12 14-22 1-21 12H0Z', 'mist')
     : p('M118 60Q160 47 192 15L208 14Q242 46 283 55L304 68H90Z', 'mid') +
       p('M166 45l26-30 16-1 31 25-24-10 10 9-18-8 4 8-16-9-17 16 7-13Z', 'cream') +
       p('M123 58L192 15 182 30 161 45 153 51ZM168 57l24-25-9 16 12-9-14 17Z', 'mist', 0.82) +
       p('M208 14l23 23 34 15 26 9-39 4-42-30 21 10-19-18 15 7Z', 'pine', 0.5)
 }
 ${ridge(68, 'mist', 4, 12)}
 ${p('M0 59H400V124H0Z', 'lake')}
 ${series(58, (i) => stroke('M' + (rnd() * 400).toFixed(1) + ' ' + (60 + rnd() * 62).toFixed(1) + 'h' + (6 + Math.floor(42 * rnd())), i % 3 ? 'cream' : 'mid', 0.6 + rnd(), 0.7))}
 ${
   coast
     ? p('M268 70l13-5 7-6h15l10 4 12 1 9 6Z M287 33h12v-9h-12Z M285 24l8-6 8 6Z', 'ink') +
       p('M289 25h8v6h-8ZM288 34h10l3 26h-16Z', 'cream') +
       p('M287 42h12l1 8h-14Z', 'sun') +
       stroke('M283 33h20M284 31h18', 'ink', 1.4)
     : series(38, (i) => pine(i * 5 + (i < 19 ? 0 : 204), 70, 8 + 29 * rnd(), 'mid'))
 }
 ${p('M0 89H400V96H0ZM0 98H400V99H0Z', 'ink')}
 ${series(6, (i) => p('M' + (i * 73 + 12) + ' 122v-16l-21-10h8l17 7 14-7h8l-18 10v16Z', 'ink'))}
 ${stroke('M22 52Q80 61 102 55Q186 62 279 55Q345 62 392 52 M102 90V50M98 55h18M279 90V50M270 55h16M137 64l-6-4 6-3h6l5 3-6 4', 'ink', 1.15)}
 ${train}
 ${
   coast
     ? p('M0 109l43-4 65 5 17 5-17 7H0ZM400 86l-86 7-33 8 11 4-9 8 11 9h106Z', 'pine') +
       stroke('M134 112q20 4 44-1l22 1q18 1 36-3', 'cream', 2)
     : p('M0 84l40 7 29 17 48 14H0ZM400 80l-49 9-22 17-45 16h116Z', 'pine')
 }
 ${series(6, (i) => pine(i * 15 - 6, 116, 110 - i * 10 - rnd() * 15, 'pine') + pine(404 - i * 15, 112, 94 - i * 10 + rnd() * 17, 'pine'))}
 ${series(6, (i) => pine(i * 14 - 9, 125, 105 - i * 12 + rnd() * 11, 'ink') + pine(404 - i * 14, 123, 113 - i * 12 - rnd() * 10, 'ink'))}
 </svg>`
}

/** The portable review HTML carries exactly the reference prints it displays. */
export function printSrc(n: number) {
  return document.getElementById('print-' + n)?.textContent || './public/album/sea' + n + '.webp'
}

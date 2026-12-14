// Brass, ivory and vermilion spot colours. Keep all interactive labels as live HTML.
const art = (body: string, frame = '0 0 76 54') =>
  '<svg aria-hidden="true" class="etch" viewBox="' + frame + '">' + body + '</svg>'

export const mon = art(
  `
  <circle cx="25" cy="25" r="23" stroke-width="1.45"/>
  <path d="M23 27 12 41m15-14 11 14M22 31h6m-9 4h12m-15 4.5h18"/>
  <path fill="currentColor" stroke="none" d="m25 30 .9-5 9 2-3.6-3.5 8.1-4.7-5.7.2 3.6-7.1-9.3 5.8.9-5.2-2 2L25 6l-2.7 8.5-2.5-2.2 1.2 5.6-9.2-6 3.6 7.1-6-.3 8.5 5-3.5 3.6 9.7-2.4z"/>
  <path d="M25 24V11m0 13-9-8m9 8 9-8" stroke="#684f2988" stroke-width=".8"/>`,
  '0 0 50 50',
)
const sunlines = Array.from(
  { length: 12 },
  (_, i) => '<path transform="rotate(' + i * 30 + ' 31 23)" d="M31 6V1"/>',
).join('')
export const enamel = {
  leaf: art(`
   <path d="M16 9l43-4 3 38-42 5Z" fill="#cbb27f"/><path d="M13 6h44v39H13Z" fill="#284e44"/>
   <path d="M19 6v39M25 12h25m-25 4h13" stroke-width="1.3"/>
   <path d="M24 35l12-10 4 4 5-3 7 7" fill="#c99e6b"/><circle cx="47" cy="19" r="3" fill="#d66743"/>
   <path d="M30 42v9l4-3 4 3v-9" fill="#d96945"/>`),
  map: art(`
    <path fill="#426459" d="M6 12 25 4l21 9 22-8v37l-22 8-21-9-19 8Z"/>
    <path fill="#172f32" opacity=".55" d="m25 4 21 9v37l-21-9Z" stroke="none"/>
    <g opacity=".48" stroke-width=".8"><path d="m6 31 12-13 7 4 4-2 7 12 10-1 12 5 10-6M6 36l12-14 7 6 5-2 7 9 9-1 13 7 9-6M25 4v37m21-28v37"/></g>
    <path d="m12 39 9-8 12 1 6-7 12 2 12-13" stroke="#ee8442" stroke-width="2.7"/>
    <g fill="#bd4426"><circle cx="21" cy="31" r="3"/><circle cx="39" cy="25" r="3"/><circle cx="63" cy="14" r="2.6"/></g>`),
  sky: art(`
    <g stroke="#efb450">${sunlines}<circle cx="31" cy="23" r="11.7" fill="#eba443"/></g>
    <path d="M3 41q0-9 9-9 1-9 12-8 6-1 10 5 3-10 13-9 10 0 11 10 13-2 13 11Z" fill="#ad9669"/>
    <g stroke="#f4d498" stroke-width="1"><path d="M9 41q2-9 11-6a9 9 0 0 1 17 0m0 5a10 10 0 0 1 20-1m-17 1a7 7 0 0 1 14-1m-11 1a4 4 0 0 1 8 0M60 38q1-5 6-2M4 45h59m-39 4h49M1 49h13"/></g>`),
  camera: art(`
    <rect x="7" y="12" width="61" height="35" rx="4" fill="#102224"/>
    <path fill="#e6c48b" d="M8 15q0-3 3-3h54q3 0 3 3v6H8ZM13 8h12v4H13zm39-2h10v6H52zM8 43h59v2H8z"/>
    <path d="M10 26h12m-12 3h12m-12 3h12m-12 3h12m-12 3h12m30-12h13m-13 3h13m-13 3h13m-13 3h13m-13 3h13" stroke-width=".6" opacity=".55"/>
    <path stroke="#213e40" stroke-width="3" d="M54 16h9m-49 0h4"/>
    <circle cx="37" cy="30" r="16" fill="#223232"/><circle cx="37" cy="30" r="12.7" stroke-width="2.3"/>
    <circle cx="37" cy="30" r="8" fill="#102224" stroke="#c19451"/><path d="M32 30q0-5 5-5"/><circle cx="25" cy="17" r="2.1" fill="#c7462a" stroke="none"/>`),
  photo: art(`
    <g transform="rotate(14 42 30)"><path fill="#d8bd8a" d="M24 10h46v35H24z"/><path fill="#5f8780" d="M27 13h40v27H27z"/></g>
    <g transform="rotate(-11 32 28)"><path fill="#f2d6a4" d="M7 6h48v38H7z"/><path fill="#6d938c" d="M10 9h42v30H10Z"/>
    <circle fill="#ecaa63" stroke="none" cx="19" cy="18" r="4"/><path stroke="none" fill="#254b4a" d="M10 32 34 13l18 16v10H10z"/><path fill="#ffedc7" stroke="none" d="m22 23 12-10 11 10-8-3-2 3-2-5-2 4-2-2Z"/>
    <path stroke-width=".7" d="M11 31h40m-36 3h18m4 0h7m-26 2h29"/></g>`),
}

export const car = art(
  `
  <g fill="#101f26" stroke="none">
    <path d="M6 35h88v4H6zM20 9h18V5H20zM61 9h15V5H61z"/>
    <circle cx="17" cy="38" r="4"/><circle cx="25" cy="38" r="4"/><circle cx="77" cy="38" r="4"/><circle cx="85" cy="38" r="4"/>
  </g>
  <rect x="2" y="8" rx="6" width="96" height="27" fill="#ffebbd" stroke="#38291d"/>
  <path stroke="none" fill="var(--paint,#dc5128)" d="M2 23h96v8q0 4-6 4H7q-5 0-5-4Z"/>
  <path stroke="#744424" d="M2 12h96M2 26h96" stroke-width="1.5"/>
  ${Array.from({ length: 9 }, (_, i) => '<rect x="' + (5 + i * 10.2) + '" y="14" rx="1.1" width="7.8" height="8.6" stroke="none" fill="#152f35"/>').join('')}
  <path d="M14 12v21h10V12m51 0v21h10V12" stroke="#684537" stroke-width="1"/>
  <circle cx="94" cy="29" r="2" fill="#fffbd2"/><circle cx="6" cy="29" r="1.5" fill="#ef4030" stroke="none"/>`,
  '0 0 100 42',
)

export const clouds = art(
  `
  <g stroke="none" fill="currentColor">
    <path d="M3 23q5-5 18-4Q24 5 40 11 53 0 67 15q12-4 15 5h28l-6 3Z"/>
    <path d="M35 28h50l27-1-5 3H45zM12 33h52l-4 2H8z"/>
    <path opacity=".7" d="M152 14q6-3 17-3 5-8 11-4 4-6 12-5 8 1 10 6 13-3 18 5Zm16 4h37l-5 2h-38z"/>
  </g>
  <path d="M37 20q4-12 15-6m-7 7q3-5 9-3m20 2q-5-4-11 0" stroke="#74583d" stroke-width=".75"/>`,
  '0 0 225 39',
)

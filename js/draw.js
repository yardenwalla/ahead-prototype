/* Ahead · one set of drawings for every guide (Dec 23, Yarden: "things should look like they're part of the same family").
   One crib, one bottle, one dresser. Each is a body on a 96 × 82 grid: white shapes, one tinted part, rounded lines.
   Line weight, size and the disc behind it come from css/finish.css, so a drawing never sets its own. */
window.AHEAD_DRAW = {
  // mattress: 0 (newborn) to 1 (lowest)
  crib: (t, low = .55) => `<path fill="#fff" d="M14 20h68v44H14Z"/><path d="M27.6 20v44M41.2 20v44M54.8 20v44M68.4 20v44"/><rect x="14" y="${28 + 27 * low}" width="68" height="9" fill="${t}"/><path d="M14 13v60M82 13v60M14 64h68"/>`,
  monitor: t => `<rect x="22" y="14" width="52" height="38" rx="7" fill="#fff"/><circle cx="48" cy="33" r="9" fill="${t}"/><path d="M48 52v14M34 68h28"/>`,
  medicine: t => `<rect x="31" y="10" width="34" height="13" rx="4" fill="${t}"/><path fill="#fff" d="M29 23h38v43a7 7 0 0 1-7 7H36a7 7 0 0 1-7-7Z"/><path d="M48 39v18M39 48h18"/>`,
  coins: t => `<path fill="${t}" d="M20 48v14c0 6 12 10 28 10s28-4 28-10V48"/><path d="M20 55c0 6 12 10 28 10s28-4 28-10"/><ellipse cx="48" cy="48" rx="28" ry="10" fill="#fff"/><circle cx="48" cy="20" r="12" fill="#fff"/>`,
  battery: t => `<circle cx="48" cy="41" r="30" fill="#fff"/><circle cx="48" cy="41" r="20" fill="${t}"/><path d="M48 33v16M40 41h16"/>`,
  dresser: t => `<path fill="#fff" d="M18 22h60v44H18Z"/><rect x="13" y="13" width="70" height="9" rx="2" fill="${t}"/><path d="M18 37h60M18 51h60M43 30h10M43 44h10M43 58h10M24 66v7M72 66v7"/>`,
  svg: (body, ink) => `<svg viewBox="0 0 96 82" fill="none" stroke="${ink}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`
};

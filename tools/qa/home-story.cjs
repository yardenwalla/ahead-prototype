// Home must draw the monthly story page, never the old layout underneath it. Home paints over the older page and swallows
// its own errors, so a break shows up as the old Home rather than a crash (Dec 27 to Jan 1). This looks at what was drawn.
const assert = require('node:assert/strict');
const boot = require('./content-runtime.cjs');
let checks = 0;
const check = (v, m) => { checks++; assert.ok(v, m); };
for (let age = 0; age < 12; age++) for (const feed of [['Breast milk', 'Formula', 'Both'][age % 3]]) for (const day of [21, 30]) {
  const errors = [], real = console.error; console.error = e => errors.push(e && e.message || String(e));
  let html;
  try {
    const a = boot({ name: 'Ari', dob: '2025-10-21', feed, pronouns: 'she' }, {}, {}, new Date(Date.UTC(2025, 9 + age, day, 20)).toISOString());
    // Home repaints the page it finds, so #main has to be a real element here, not the runtime's stub.
    a.run(`NodeFilter = {}; document.createTreeWalker = () => ({ nextNode: () => null });
      var qaMain = document.createElement('div'), qaFind = document.querySelector;
      document.querySelector = s => s === '#main' ? qaMain : qaFind.call(document, s);
      document.getElementById = id => id === 'main' ? qaMain : null; navigate('home'); render()`);
    html = a.run('qaMain.innerHTML');
    a.run("['roll','crawl','pull','regress','crying','sep','carseat','milk'].forEach(id => timelineChangeLive(id))");
  } finally { console.error = real; }
  const at = `${age} months, day ${day}, ${feed}`;
  check(!errors.length, `${at}: Home hit an error: ${errors[0]}`);
  check(/class="hg-page"/.test(html) && /ms-card/.test(html), `${at}: Home shows the monthly story card`);
  check(/on .{0,20}radar/i.test(html), `${at}: Home shows On your radar`);
  check(!/Browse by category/.test(html), `${at}: the old Home is not showing`);
}
console.log(`Home story: ${checks} checks passed`);

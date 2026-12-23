// "It goes where it says" checks: every save, answer and confirmation lands where its words promise,
// and nothing promises a place that doesn't show it (checkups live in Health, not Memories).
const assert = require('node:assert/strict');
const boot = require('./content-runtime.cjs');
let checks = 0;
const check = (v, m) => { checks++; assert.ok(v, m); };
const dob = '2025-10-21';
const at = (age, extraDays = 0) => new Date(Date.UTC(2025, 9 + age, 21 + extraDays, 12)).toISOString();
const family = (age, extraDays = 0) => {
  const a = boot({ name: 'Ari', dob, feed: 'Formula', pronouns: 'he', id: 'c', joined: dob }, {}, {}, at(age, extraDays));
  a.run(`window.__toasts = []; window.hubToast = hubToast = (t, b, act) => __toasts.push([t, b, act ? act[0] : ''].join(' · '));`);
  return a;
};
const toasts = a => JSON.parse(a.run('JSON.stringify(__toasts)')).join(' | ');
const open = (a, r) => { a.run(r === 'home' || r === 'timeline' ? `navigate('${r}')` : `openPage(${JSON.stringify(r)})`); return a.html(); };
const text = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
// The checkup parts of a page: its checkup pages whole, elsewhere only the sentences about a checkup or visit.
const checkupBits = (r, t) => /^(health-visit|visit-form|event-edit:visit)/.test(r) ? t : t.split(/(?<=[.?!])\s/).filter(x => /checkup|visit/i.test(x)).join(' ');

// 1. Checkups never claim to go in Memories: the checkup page, its forms, the edit page and every confirmation.
{
  const a = family(5);
  for (const r of ['health-visit:2', 'visit-form:2', 'visit-form:plan-6', 'topic:Health', 'home'])
    check(!/Memories/.test(checkupBits(r, text(open(a, r)))), `${r}: a checkup never says it goes in Memories`);
  a.run('hubVisitYes(4)');
  check(!/Memories/.test(toasts(a)), 'Marking a checkup done never says Memories');
  check(a.run('healthRecord(4) && healthRecord(4).status') === 'attended', 'Marking a checkup done saves it');
  check(/Done ·/.test(text(open(a, 'health-visit:4'))), 'A checkup marked done shows as Done in Health');
  check(a.run('journeyNotice') == null, 'Marking a checkup done shows one confirmation, not two');
  const edit = text(open(a, 'event-edit:visit-4'));
  check(!/Memories/.test(edit) && /Mark as not done/.test(edit), 'A checkup’s edit page says Mark as not done, not Remove from Memories');
  a.run(`document.querySelector('#editDate').value = '2026-02-25'; submitJourneyEdit({ preventDefault() {} }, 'visit-4')`);
  check(String(a.run('page')).startsWith('health-visit'), 'Changing a checkup’s date goes back to Health, not Memories');
}

// 2. A saved checkup date shows on Home as it gets close, the same day it's saved.
{
  const a = family(8, 15);
  open(a, 'home');
  a.run(`saveJourneyVisit(9, { date: '${at(8, 17).slice(0, 10)}', status: 'planned' })`);
  check(/9-month checkup/.test(text(open(a, 'home'))), 'A checkup saved for 2 days from now shows on Home right away');
}

// 3. Firsts saved in Memories show in the memory book and count where they say.
for (const [title, skill, age] of [['Sat up', 'Sits without support', 9], ['Rolls over', 'Rolls tummy to back', 6], ['Crawled', 'Crawls', 9]]) {
  const a = family(age);
  open(a, 'chg:Timeline:milestone');
  a.run(`document.getElementById = id => ({ firstTitle: { value: ${JSON.stringify(title)} }, firstDate: { value: '${at(age).slice(0, 10)}' } })[id]; hubSaveFirst()`);
  check(new RegExp(title).test(text(open(a, 'timeline'))), `“${title}” shows in Memories`);
  check(/in Memories/.test(toasts(a)) && /See it in Memories/.test(toasts(a)), `“${title}”: the confirmation says Memories and offers See it in Memories`);
  check(a.run(`skillSeen(${JSON.stringify(skill)})`), `“${title}” counts as seen for “${skill}” in Development`);
}

// 4. Photos: the toast says Memories, and Memories shows the month.
{
  const a = family(5);
  check(!/months photo/.test(open(a, 'timeline')), 'Photo labels read “the 4-month photo”, not “the 4 months photo”');
}

// 5. Nov 8 feedback: every "Seen it" counts in Memories, and the memory book sits above the months.
{
  const a = family(7);
  a.run(`hubSeen(journeySkillKey('Laughs')); hubSeen(journeySkillKey('Blows raspberries')); hubSeen(journeySkillKey('Squeals'))`);
  const t = text(open(a, 'timeline'));
  const h = open(a, 'timeline');
  check((h.match(/class="mem-ft"/g) || []).length >= 3, 'Memories shows every saved moment as a tile, not just the big firsts');
  check(/is \d+ months?!/.test(t) && !/mem-bookrow|mem-bookcard/.test(h), 'Memories leads with this month, and the separate memory book is gone (Nov 18)'); // Nov 13: order is then-and-now, months, then the book (was book first, Nov 8)
  check(/See it in Memories/.test(toasts(a)) && !/Change date/.test(toasts(a)), 'Seen it offers See it in Memories, the same as Save a first');
}

// 6. Everyday care: no shopping list, and the sun page is about sun, not water.
{
  const a = family(7);
  check(!/What you’ll need/.test(open(a, 'topic:Daily rhythm')), 'Everyday care has no What you’ll need link');
  const sun = text(open(a, 'chg:Daily rhythm:d:sun'));
  check(!/Sunscreen and water|4–8 ounces/.test(sun), 'The sun page doesn’t teach water; Feeding does');
}

// 7. Nov 8: Seen it has no dates, and a moment can move to another month of the book.
{
  const a = family(7);
  a.run(`hubSeen(journeySkillKey('Laughs'))`);
  check(!/· (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/.test(toasts(a)), 'Seen it confirms without a date');
  const id = a.run(`journeyData().records.find(r => r.type === 'milestone').id`);
  a.run(`memMoveTo(3, '${id}')`);
  check(a.run(`memMonthOf(journeyData().records.find(r => r.id === '${id}').date)`) === 3, 'Moving a moment puts it in that month of the book');
}

// 8. Home's "You might notice" rows: each tap opens its own page, written for that month, and says what Home says.
//    (Nov 9 QA: rows opened the newborn stomach-size page for a 6-month-old's first bites, the "getting enough"
//    page for spit-up, and quoted "8–10 tries" where Feeding says 10–15.)
{
  const src = require('node:fs').readFileSync(require('node:path').join(__dirname, '../../js/home-glance.js'), 'utf8');
  const MONTHS = new Function('return ' + src.match(/const MONTHS = (\{[\s\S]*?\n  \});/)[1])();
  const ranges = t => (t.match(/\d+[–-]\d+/g) || []).map(n => n.replace('-', '–'));
  for (const [m, M] of Object.entries(MONTHS)) {
    const a = family(+m, 10);
    for (const [title, why, , , go] of M.notice) {
      if (!go) continue;
      const cat = go.startsWith('chg:') ? go.split(':')[1] : null;
      const t = text(open(a, go));
      if (cat) check(t !== text(open(a, 'topic:' + cat)), `Month ${m} “${title}” opens its own page, not the ${cat} summary`);
      check(!(+m >= 2 && /Newborns can only|Day 1 1–2 tsp/.test(t)), `Month ${m} “${title}” doesn’t open a page written for newborns`);
      const there = cat ? t + text(open(a, 'topic:' + cat)) : t;
      for (const n of ranges(why)) check(there.includes(n), `Month ${m} “${title}” says ${n}, and so does ${cat || 'the page it opens'}`);
    }
  }
}

// 9. Home's rows follow the family's milk: a formula baby gets Feeding's bottle count, and no breastfed-only lines.
{
  const src = require('node:fs').readFileSync(require('node:path').join(__dirname, '../../js/home-glance.js'), 'utf8');
  const MONTHS = new Function('return ' + src.match(/const MONTHS = (\{[\s\S]*?\n  \});/)[1])();
  const W = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
  const digits = t => t.replace(/\b(Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|Eleven|Twelve) to (two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/gi, (_, x, y) => `${W[x.toLowerCase()]}–${W[y.toLowerCase()]}`);
  for (const feed of ['Breast milk', 'Formula', 'Both']) {
    const a = boot({ name: 'Ari', dob, feed, pronouns: 'he', id: 'c', joined: dob }, {}, {}, at(0, 10));
    const shown = m => MONTHS[m].notice.map(r => (r[5] && feed === 'Formula' ? r[5] : r).join(' ')).join(' ');
    const ft = text(open(a, 'topic:Feeding')), perDay = (ft.match(/Feeds a day (\d+–\d+)/) || ft.match(/(\d+–\d+)\s*Feeds\b/) || ft.match(/\bFeeds\s*(\d+–\d+)/i) || [])[1];   // Dec 18: the cohesive page reads "Feeds · 8–12"
      // Dec 5: the new Newborn glance reads "8–12 · Feeds"
    check(perDay && digits(shown(0)).includes(perDay), `${feed}: Home’s newborn feed count is Feeding’s ${perDay} a day`);
    check(text(open(a, 'home')).includes(perDay), `${feed}: the newborn month card says ${perDay} a day too`);
    if (feed === 'Formula') check(!/low milk|days between poops|breastfed/i.test(shown(0) + shown(1)), 'Formula: Home has no breastfed-only lines');
  }
}

// 10. Nov 13: Memories is a baby book. Checkups never show there, and a month with lots noticed stays short.
{
  const a = family(9);
  a.run(`(() => { const d = journeyData(); d.records.push({ id: 'v4', type: 'visit', status: 'attended', date: '2026-02-23', title: '4-month checkup' }); saveJourneyData(d); })()`);
  a.run(`(() => { const d = journeyData(); ['Copies sounds', 'Reaches for a toy', 'Brings things to mouth', 'Pushes up on arms', 'Looks at self in a mirror', 'Knows familiar people', 'Passes a toy hand to hand', 'Babbles'].forEach((t, i) => d.records.push({ id: 'n' + i, type: 'milestone', status: 'attended', date: '2026-04-25', title: t, skillKey: 'k' + i })); saveJourneyData(d); })()`);
  const tab = open(a, 'timeline');
  check(!/checkup/i.test(text(tab)), 'Memories never lists checkups');
  check(/class="mem-ft is-more"[^>]*><b>\+5<\/b>/.test(tab), 'A busy month shows three tiles, then “+5 more”');
  check(((tab.match(/<template class="mem-month-all">[\s\S]*?<\/template>/) || [''])[0].match(/event-edit:/g) || []).length >= 8, 'Its “more” list holds every moment, each opening to move or remove it');
  const book = open(a, 'chg:Timeline:firsts');
  check(!/class="bk-tag/.test(book), 'The memory book writes the smaller things as one line, not a chip each');
  check(/and \d+ more/.test(text(book)) && (book.match(/bk-noted-it is-extra/g) || []).length >= 1, 'A busy month shows five, then “and N more”');
  check((book.match(/openPage\('event-edit:/g) || []).length >= 8, 'Every moment in the book can still be opened to move or remove it');
}

// 11. Nov 14 full QA: words that read wrong for some families, and pages that broke for them.
{
  const fam = (o, age, extra = 0) => boot(Object.assign({ name: 'Ari', dob, feed: 'Formula', pronouns: 'he', id: 'c', joined: dob }, o), {}, {}, at(age, extra));
  // Guides-tab lines, Home's month card, the Timeline's month labels and Home's checkup news are drawn in the
  // browser, so they're checked in tools/qa/browser/home_checks.py (wording_checks).
  // Breast milk and formula: one iron rule, the AAP's (drops if more than half is breast milk).
  check(!/In the formula\. Choose one with iron\./.test(text(open(fam({ feed: 'Both', feedHow: 'Nursing' }, 5), 'chg:Feeding:mock:x_vitd'))), 'Both milks: the vitamin D page doesn’t say iron is simply in the formula');
}

// 12. Home's newborn story card follows the baby's pronouns. (Nov 17 QA: it said "Her first weeks" for boys and "they"
//     babies, and "Watch her first weeks" was turned into "Watch him first weeks" by the object-pronoun rule.)
{
  const src = require('node:fs').readFileSync(require('node:path').join(__dirname, '../../js/home-glance.js'), 'utf8');
  check(!/F\('Her first weeks'\)/.test(src), 'The newborn story eyebrow uses the baby’s pronoun, not a fixed “Her”');
  check(!/P\([^)]*'Watch her first weeks'/.test(src), 'The newborn story button says “Watch his/their first weeks”, not “Watch him first weeks”');
}

// 13. Nov 19: one task, two guides. Safety holds the fix, Sleep and Outings hold the when. Done in either place
//     shows in both, Undo takes back the shared answer, and each checklist row opens its own Safety page.
{
  const a = family(6);
  const page = r => open(a, r);
  check(/data-sf-step="bassinet"/.test(page('chg:Safety:d:step:bassinet')), 'Move to the crib opens its Safety page, not the room-sharing page');
  for (const id of ['seat', 'sleep', 'swaddle', 'mattress', 'mattress2']) check(new RegExp(`data-sf-step="${id}"`).test(page(`chg:Safety:d:step:${id}`)), `${id}: opens its own Safety page`);
  check(!/In Sleep|In Outings/.test(text(page('safety-stage:setup')) + text(page('safety-stage:rolling'))), 'Safety rows no longer say “In Sleep” or “In Outings”');
  a.run(`sfSet('mattress','done')`);
  check(/The mattress is lowered/.test(text(page('chg:Sleep:d:mattress'))), 'Done in Safety shows as done in Sleep');
  a.run(`sfSet('mattress','')`);
  check(/Done: it’s lowered/.test(text(page('chg:Sleep:d:mattress'))), 'Undo in Safety takes it back in Sleep too');
  a.run(`setAnswer('swaddleStopped','Yes')`);
  check(/Undo/.test(text(page('chg:Safety:d:step:swaddle'))), 'Done in Sleep shows as done in Safety');
  check(/chg:Safety:d:step:seat/.test(page('chg:Out and about:d:car')) && !/Setting it up/.test(text(page('chg:Out and about:d:car'))), 'The car seat fit lives in Safety, and Outings links to it');
}

// 14. Nov 19 (review): the care card is shared as a link with the details inside it, and the page used to say only
//     people you send it to could see it. Anyone with the link can open it, so the page must say so, not promise privacy.
{
  const a = family(4);
  a.run(`localStorage.setItem('ahead-carecard', JSON.stringify({ milk: 'Formula', saved: true }))`);
  const t = text(open(a, 'chg:Childcare:d:card'));
  check(!/Only people you send it to/.test(t), 'The care card makes no privacy promise it can’t keep');
  check(/Anyone with the link can open it/.test(t), 'The care card says plainly who can open the link');
}

// 15. Dec 6 (feeding QA): "he’s had a sip" was turned into "{s’s} had", which reads "they’re had" for a they family.
//     When "he’s" means "he has", the new feeding pages must use the have/has form ("they’ve had", "he’s had").
{
  const tpl = require('node:fs').readFileSync(require('node:path').join(__dirname, '../../js/feed-v3-tpl.js'), 'utf8');
  const bad = tpl.match(/\{[sS]’s\} (had|been|got)\b[^<]{0,30}/g) || [];
  check(!bad.length, `New feeding pages use “they’ve” where “he’s” means “he has”: ${bad.join(' | ')}`);
}

// 16. Dec 6 (feeding QA): lines that change by how a family feeds (pumping-only clog advice, formula cluster feeding...)
//     are swapped by their exact words. If a template's words change, the swap silently stops: check every one still matches.
{
  const fs = require('node:fs'), path = require('node:path');
  const W = {}; new Function('window', fs.readFileSync(path.join(__dirname, '../../js/feed-v3-tpl.js'), 'utf8'))(W);
  const js = fs.readFileSync(path.join(__dirname, '../../js/feed-v3.js'), 'utf8');
  const swaps = [...js.matchAll(/\['([a-z0-9_]+)', \(\) => [^,]+, '([^']+)'/g)];
  check(swaps.length >= 8, 'Feeding family swaps are found');
  for (const [, id, from] of swaps) check((W.FV3_TPL[id] || '').replace(/\u00a0/g, ' ').includes(from), `Feeding swap still matches its page (${id}): ${from.slice(0, 50)}`);
  // QA Dec 7: swaps written with double quotes (lines with an apostrophe) must still match too
  for (const [, id, from] of js.matchAll(/\['([a-z0-9_]+)', \(\) => [^,]+, "([^"]+)"/g)) check((W.FV3_TPL[id] || '').includes(from), `Feeding swap still matches its page (${id}): ${from.slice(0, 50)}`);
  // QA Dec 7: Milk feeds runs past 3 months, so any Milk feeds page with the under-3-months fever line needs its 3-month swap (AAP).
  for (const id of ['hub3', 'nt', 'hd_nurse', 'hd_bottle', 'supmf', 'fb', 'ryb', 'exmf_nurse', 'exmf_bottle'])
    if ((W.FV3_TPL[id] || '').includes('100.4°F')) check(new RegExp(`\\['${id}', \\(\\) => days\\(\\) >= 91, '[^']*100\\.4°F`).test(js), `Milk feeds page ${id} gives the fever line for 3 months and up`);
}

// 17. Dec 19 (childcare QA): "How's he doing without you?" read "How's they doing" for a they family. Any question that puts
//     "'s" before the baby's pronoun needs a they form, and every page that fills in pronouns must have the swap.
{
  const fs = require('node:fs'), path = require('node:path');
  const read = f => fs.readFileSync(path.join(__dirname, '../../js', f), 'utf8');
  for (const f of ['childcare-cohesive.js', 'childcare-subs.js']) check(read(f).includes("'How are they doing'"), `${f} says "How are they doing" for a they family`);
  for (const f of ['childcare-cohesive-data.js', 'childcare-subs.js']) {
    const bad = (read(f).match(/\b(How|What|Where|When|Who)’s \{s\}(?! doing)[^<']{0,30}/g) || []);
    check(!bad.length, `${f} has no "What’s they" style lines: ${bad.join(' | ')}`);
  }
}

// 18. Dec 21 (Development): Play ideas and Toys opened the NEXT stage's ideas (a 6-month-old got cruising toys), and
//     "How sitting develops" opened a page about four other things. A link on a stage page opens that stage, and that topic.
{
  const LABEL = { 2: 'NEWBORN', 4: '2–3 MONTHS', 6: '4–5 MONTHS', 9: '6–8 MONTHS', 12: '9–11 MONTHS' };
  for (const [age, ref] of [[1, 2], [3, 4], [5, 6], [7, 9], [10, 12]]) {
    const a = family(age), main = open(a, 'topic:Development');
    const more = (main.match(/chg:Development:d:more:\d+/) || [])[0];
    check(more && text(open(a, more)).includes(`PLAY IDEAS · ${LABEL[ref]}`), `Play ideas at ${age} months are the ones for ${LABEL[ref]}`);
    for (const [, r, label] of main.matchAll(/openPage\('(chg:Development:d:(?:sitting|moving)[^']*)'\)"><span class="fit">([^<]+)</g))
      check(open(a, r).toLowerCase().includes(label.toLowerCase()), `“${label}” opens a page about that (${age} months)`);
  }
  const b = family(7); open(b, 'chg:Development:d:sitting:9');
  check(/before he can sit without support/.test(text(b.html())), 'Sitting page: lower the crib mattress before he sits');
  b.run(`hubSeen('sits-without-support')`);
  check(/Time to lower his crib mattress/.test(text(open(b, 'chg:Development:d:sitting:9'))), 'Sitting page: once he sits, the crib card says to do it now');
}

// 19. Dec 21 (Development, "one page, one job"): every row on a stage page opens a story of its own, no two rows on a page
//     share one, no story shows an unfilled word, and the old area routes (Home, Timeline, search) open a story too.
{
  const ya = require('node:fs').readFileSync(require('node:path').join(__dirname, '../../js/year-ahead.js'), 'utf8');
  const nap = require('node:fs').readFileSync(require('node:path').join(__dirname, '../../js/sleep-subs.js'), 'utf8').split('window.slsNap =')[1].split('};')[0];
  check(/aria-pressed="true"[\s\S]*napI = lit\.dataset\.k[\s\S]*kind === 's'/.test(nap), 'Naps off plan: tapping Morning, Afternoon or Catnap first changes the answer');
  check(/Reaching while sitting builds balance', "openPage\('chg:Development:d:sitting:6'\)/.test(ya), 'Timeline: the sitting tip opens the sitting story');
  check(/A toy just out of reach helps', "openPage\('chg:Development:d:moving'\)/.test(ya), 'Timeline: the crawling tip opens How babies get moving');
  const eyebrow = h => ((h.match(/data-dev-story="[\s\S]*?<div class="eyebrow">([^<]+)</) || [])[1] || '');
  for (const [age, ref] of [[1, 2], [3, 4], [5, 6], [7, 9], [10, 12]]) {
    const a = family(age), main = open(a, 'topic:Development');
    const rows = [...main.matchAll(/class="r"[^>]*openPage\('(chg:Development:d:[^']+)'\)/g)].map(m => m[1]);
    check(rows.length >= 3, `Development at ${age} months has its rows`);
    const names = rows.map(r => eyebrow(open(a, r)));
    if (ref !== 2) check(new Set(names).size === names.length, `Development at ${age} months: every row opens its own story (${names.join(', ')})`);
    for (const r of rows) check(!/\{[^}]*\}|undefined/.test(text(open(a, r))), `${r} has no unfilled words`);
    for (const d of ['Social', 'Talking', 'Thinking', 'Movement']) check(/data-dev-story=/.test(open(a, `development-domain:${ref}:${d}`)), `The old ${d} page by ${ref} months opens a story`);
  }
}

// 20. Dec 22 (Development libraries): Toys opened Play ideas and scrolled down. Each of the three tiles opens its own page,
//     every idea and toy is in view and opens itself, every milestone is on the list, and nothing shows an unfilled word.
{
  for (const [age, ref] of [[1, 2], [3, 4], [5, 6], [7, 9], [10, 12]]) {
    const a = family(age), main = open(a, 'topic:Development');
    for (const k of ['more', 'toys', 'books']) check(main.includes(`chg:Development:d:${k}:${ref}'`), `Development at ${age} months links to its own ${k} page`);
    for (const [k, kid, n] of [['more', 'idea', 10], ['toys', 'toy', 6]]) {
      const pg = open(a, `chg:Development:d:${k === 'toys' ? 'toylist' : k}:${ref}`), l = [...new Set([...pg.matchAll(new RegExp(`chg:Development:d:${kid}:${ref}:[a-z-]+`, 'g'))].map(m => m[0]))];
      check(l.length >= n, `${k} at ${age} months shows all of them (${l.length})`);
      for (const r of l) { const h = open(a, r); check(!/\{[^}]*\}|undefined|<h1><\/h1>/.test(h.replace(/<style[\s\S]*?<\/style>|onclick="[^"]*"/g, '')) && h.includes(`data-dev-story="${kid}"`), `${r} opens its own finished page`); }
    }
    check(/Montessori/.test(text(open(a, `chg:Development:d:toys:${ref}`))), `Toys at ${age} months has its Montessori section`);
    if (ref >= 9) { const h = open(a, 'chg:Development:d:signs'), pics = [...h.matchAll(/<img src="([^"]*sign-[^"]*)"/g)].map(m => m[1]);
      check(pics.length >= 18 && pics.every(x => /gen\/sign-/.test(x) && require('node:fs').existsSync(require('node:path').join(__dirname, '../..', x))), 'Baby signs: every sign shows its arm photo, like the main page');
      check(/data-dev-story="sign"/.test(open(a, 'chg:Development:d:sign:sleep:day')), 'A sign opens its own page'); }
    for (const k of ['books', 'all', 'toys', 'toylist', 'more']) check(!/\{[^}]*\}|undefined/.test(text(open(a, `chg:Development:d:${k}:${ref}`))), `${k} at ${age} months has no unfilled words`);
    const seenIt = (open(a, `chg:Development:d:all:${ref}`).match(/onclick="hubSeen\(/g) || []).length;
    check(seenIt === { 2: 11, 4: 13, 6: 12, 9: 13, 12: 10 }[ref], `All milestones by ${ref} months keeps every "Seen it" (${seenIt})`);
  }
}

// 21. Dec 22 (Yarden: "we repeat a few toys are plenty on every stage"): the Good to know and heads-up cards on Play ideas, Toys
//     and Books say something new at every age. Play ideas shows four ideas for each of three moods, and Montessori is answered.
{
  const said = { more: [], toys: [], books: [] };
  for (const [age, ref] of [[1, 2], [3, 4], [5, 6], [7, 9], [10, 12]]) {
    const a = family(age);
    for (const k of Object.keys(said)) for (const m of open(a, `chg:Development:d:${k}:${ref}`).matchAll(/class="card (?:mint|peach) feature"[\s\S]*?<h2>([^<]+)</g)) said[k].push(m[1]);
    const play = open(a, `chg:Development:d:more:${ref}`);
    check((play.match(/onclick="dvlMood\(/g) || []).length === 3 && (play.match(/chg:Development:d:idea:/g) || []).length === 12, `Play ideas at ${age} months: three moods, four ideas each`);
    check(open(a, `chg:Development:d:toys:${ref}`).includes(`chg:Development:d:montessori:${ref}`), `Toys at ${age} months links to Montessori, explained`);
    const m = text(open(a, `chg:Development:d:montessori:${ref}`)); check(/is it better for/.test(m) && /no proof of that for babies/.test(m) && !/\{[^}]*\}|undefined/.test(m), `Montessori at ${age} months says what it is and whether it helps`);
  }
  for (const k of Object.keys(said)) check(new Set(said[k]).size === said[k].length, `${k}: no tip repeats from age to age (${said[k].join(' · ')})`);
}

// 22. Dec 22 (Yarden: "cohesive, and the same quality bar"): Toys was a catalog and every toy page had the same two headings. Toys
//     shows three picks and links to the rest; Play ideas, Toys and All milestones open with a different line at each age; each toy
//     page has its own headings; and no Development page says to wait for a checkup when a milestone is late.
{
  const lead = { more: [], toys: [], all: [] }, how = [], look = [], dv = require('node:fs').readFileSync(require('node:path').join(__dirname, '../../js/dev-stories.js'), 'utf8');
  for (const [age, ref] of [[1, 2], [3, 4], [5, 6], [7, 9], [10, 12]]) {
    const a = family(age), toys = open(a, `chg:Development:d:toys:${ref}`);
    check((toys.match(/dvl-best"/g) || []).length === 3 && toys.includes(`chg:Development:d:toylist:${ref}`), `Toys at ${age} months: three picks, then all of them a tap away`);
    for (const k of Object.keys(lead)) lead[k].push(...((open(a, `chg:Development:d:${k}:${ref}`).match(/class="herocopy">[\s\S]*?<p>([^<]+)</) || [])[1] || '').split(/(?<=[.?!]) /).filter(x => !/usually up for|Most babies do these|suits the moment/.test(x)));
    for (const m of new Set(open(a, `chg:Development:d:toylist:${ref}`).match(/toy:\d+:toy-[a-z-]+/g))) { const h = [...open(a, 'chg:Development:d:' + m).matchAll(/<h2>([^<]+)</g)].map(x => x[1]); how.push(h[0]); look.push(h[2]); check(h.length === 3, `${m} has its how, its trick and what to check`); }
  }
  for (const k of Object.keys(lead)) check(lead[k].length >= 5 && new Set(lead[k]).size === lead[k].length, `${k}: opens with a new line at every age (${lead[k].join(' · ')})`);
  check(new Set(how).size === how.length && new Set(look).size === look.length, 'Every toy page has its own headings');
  { const h = require('node:fs'), src = h.readdirSync(require('node:path').join(__dirname, '../../js')).includes('they-grammar.js'); check(src, 'they/them grammar file is there');
    const c = { window: {}, document: undefined }; require('node:vm').runInNewContext(h.readFileSync(require('node:path').join(__dirname, '../../js/they-grammar.js'), 'utf8').replace('render = function', 'function'), c);
    check(c.window.theyGrammar('Once they’re had it. They’re been busy. They’re done.') === 'Once they’ve had it. They’ve been busy. They’re done.', 'they/them: “they’ve had”, never “they’re had”'); }
  check(!/Bring it up at/.test(dv), 'A late milestone never waits for the next checkup');
}

// 23. Dec 22 (Yarden: "keep them as images for now... more on brand"): every milestone has Ahead's own photo, and none plays or
//     links to a CDC or YouTube video.
{
  const fs = require('node:fs'), path = require('node:path'), root = path.join(__dirname, '../..');
  for (const [age, ref] of [[1, 2], [3, 4], [5, 6], [7, 9], [10, 12]]) {
    const h = open(family(age), `chg:Development:d:all:${ref}`), pics = [...h.matchAll(/dv2-thumb[^>]*>\s*<img src="([^"?]+)/g)].map(m => m[1]), n = { 2: 11, 4: 13, 6: 12, 9: 13, 12: 10 }[ref];
    check(pics.length === n && pics.every(x => fs.existsSync(path.join(root, x))), `All milestones by ${ref} months: ${pics.length} of ${n} have our own photo`);
    check(!/dv2Open|Tap a picture/.test(h), `All milestones by ${ref} months: photos are just photos`);
    check(!/dv2-play|ytimg|youtube|cdc\.gov/i.test(h), `All milestones by ${ref} months has no videos`);
  }
}

// 24. Dec 22 (Yarden: photos instead of videos on Baby signs): every sign has two of our own photos, start and finish, and no video.
{
  const fs = require('node:fs'), path = require('node:path'), root = path.join(__dirname, '../..'), h = open(family(8), 'chg:Development:d:sign:milk:all'), cards = h.split('class="dvc-card"').slice(1);
  check(cards.length === 15, `All 15 signs open (${cards.length})`);
  for (const c of cards) { const w = (c.match(/<h1>([^<]+)/) || [])[1], pics = [...c.matchAll(/<img[^>]*src="([^"?]*gen\/sign-[^"?]+)/g)].map(m => m[1]);
    check(pics.length === 2 && pics.every(x => fs.existsSync(path.join(root, x))) && !/youtube|ytimg|hub-embed|Sign ’n Grow/i.test(c) && /version look like/.test(c), `The sign for ${w}: ${pics.length} photo(s), no video`); }
  check(!/to watch it/.test(open(family(8), 'chg:Development:d:signs')), 'Baby signs never says to watch');
}

// 25. Dec 22: every Sleep page opens in the one design at every age, old addresses land on the page that answers them,
// and the Crying page Home points to keeps its safety lines and the fever rule for the baby's age.
{
  const SL = ['settle', 'safe', ...[0, 1, 2, 3, 4].map(i => `d:method:${i}`), ...'steps0 yoursleep transfer swaddle safegrow daynight stretch routine swaddleoff regress naps bedtime wakes nightfeeds arms goodbye predictable day:2 catnap day:3 where mattress challenges away crying after rough crib lovey earlybed napsearly rolling hiccups nightwake props settle4 shortnap method cues day hiccup naphelp frequent skills wakefeed regular moves'.split(' ').map(x => 'd:' + x)];
  for (const age of [0.5, 2.5, 5, 7, 10]) { const a = family(age);
    for (const r of SL) { const h = open(a, `chg:Sleep:${r}`), plain = h.replace(/<style[\s\S]*?<\/style>|onclick="[^"]*"/g, '');
      check(/class="slx sls/.test(h) && !/\{[^}]*\}|undefined|NaN/.test(plain), `Sleep ${r} at ${age} months opens in the Sleep design with no unfilled words`);
      for (const [, to] of h.matchAll(/openPage\('(chg:Sleep:[^']+)'/g)) if (/:d:|settle|safe/.test(to)) check(/class="slx sls/.test(open(a, to)), `Sleep ${r}: its link ${to} opens a finished page`); } }
  for (const [age, f] of [[1, '100.4°F'], [4, '101°F'], [8, '103°F']]) { const t = text(open(family(age), 'chg:Sleep:d:crying'));
    check(t.includes(f) && /Never shake a baby/.test(t) && /Call 911/.test(t) && /on (his|her|their) back/.test(t), `Crying at ${age} months: fever rule ${f}, never shake, on the back, 911`); }
  // Dec 22 (Yarden): each main-page link opens a page that talks about what that card says.
  for (const [age, main, route, must, mustNot] of [
    [5.5, 3, 'd:predictable', /each one depends on when (he|she|they) last woke up/, /line up/],
    [8.5, 4, 'd:regular', /regular times help (his|her|their) body expect sleep/, null],
    [8.5, 4, 'd:moves', /learn to stand before they learn to sit back down/, /4-month/],
    [5.5, 3, 'd:naphelp:skip', /Fighting that last nap/, null], [8.5, 4, 'd:naphelp:skip', /No afternoon nap/, null],
    [4.6, 2, 'd:props', /Not hungry/, null], [4.6, 2, 'd:settle4', /drift off in the crib/, null],
    [0.5, 0, 'd:transfer', /Walk About 5 min[\s\S]*Sit 5–\u2060?8 min/, null]]) {
    const a = family(age), t = text(open(a, `chg:Sleep:${route}`));
    check(open(a, `chg:Sleep:s:${main}`).includes(`chg:Sleep:${route}`), `Sleep stage ${main} still links to ${route}`);
    check(must.test(t) && !(mustNot && mustNot.test(t)), `Sleep ${route} at ${age} months talks about what its link promised`); }
  // Dec 22 (Yarden: every page picks up where the main page left off): a page several cards share opens on the question of the card tapped.
  for (const [age, main, route, head] of [
    [5.5, 3, 'd:naphelp:skip', /No catnap today/], [5.5, 3, 'd:shortnap', /Not every short nap/], [5.5, 3, 'd:napwake', /Do you dare wake/], [5.5, 3, 'd:naphelp:fight', /not having it/], [5.5, 3, 'd:naps', /so what now/],
    [8.5, 4, 'd:shortnap', /That was the nap/], [8.5, 4, 'd:naphelp:skip', /long way to bedtime/], [8.5, 4, 'd:naps', /so what now/], [8.5, 4, 'd:hiccup:early', /Is it morning yet/],
    [4.6, 2, 'd:pause', /Can it wait a minute/], [4.6, 2, 'd:rolling', /Rolled onto (his|her|their) tummy/], [0.5, 0, 'd:fussy:young', /Same time every evening/]]) {
    const a = family(age), h1 = ((open(a, `chg:Sleep:${route}`).match(/class="slx sls[\s\S]*?<h1>([\s\S]*?)<\/h1>/) || [])[1] || '').replace(/&nbsp;|\u00a0/g, ' ');
    check(head.test(h1), `Sleep ${route} at ${age} months opens on its card's question ("${h1}")`);
    check([0, 1, 2, 3, 4].some(i => open(a, `chg:Sleep:s:${i}`).includes(`chg:Sleep:${route}`)), `A Sleep stage links to ${route}`); }
  // Dec 22 (Yarden): insider tips, and pages that fit the baby's age.
  for (const [age, route, tip] of [[0.5, 'd:transfer', /flops back down/], [2.2, 'd:daynight', /cold wipe[\s\S]*No need to tiptoe/], [1.5, 'd:crying', /hair can wrap/], [7, 'd:crying', /hair can wrap[\s\S]*Call right away/], [8.5, 'd:away', /pants hanger/], [0.5, 'd:fussy:young', /Eat dinner early/]])
    check(tip.test(text(open(family(age), `chg:Sleep:${route}`))), `Sleep ${route} at ${age} months has its insider tip`);
  { const g = text(open(family(8.5), 'chg:Sleep:d:safegrow')); check(!/ditch the swaddle|Soon (he|she|they)/.test(g) && /Which notch/.test(g), 'Safe sleep as the baby grows: past 7 months it leads with sitting and standing'); }
  // Dec 23 (Yarden: "too text dense like when to get help"): two short lists, never a paragraph; fussy evenings is its own page.
  for (const [age, route, f] of [[0.5, 'd:fussy:young', '100.4°F'], [1.5, 'd:crying', '100.4°F'], [4.5, 'd:crying', '101°F'], [8.5, 'd:challenges', '103°F']]) {
    const h = (open(family(age), `chg:Sleep:${route}`).split('card urg')[1] || '').split('</section>')[0], t = text(h);
    check(t.includes(f) && /Call 911/.test(t) && /Trouble breathing/.test(t) && /Blue lips/.test(t) && !/<p>/.test(h), `Sleep ${route} at ${age} months: short help card with ${f} and 911`); }
  check(!/struggling to stay asleep/.test(text(open(family(0.5), 'chg:Sleep:d:fussy:young'))), 'Fussy evenings is its own page, not Sleep challenges');
  // Dec 23: hard to wake is always a 911 sign, never an ordinary call; noisy breathing says when not to wait; each page keeps its own job.
  for (const age of [0.5, 2.5, 4.6]) for (const route of ['d:wakes', 'd:pause', 'd:crying']) {
    const h = (open(family(age), `chg:Sleep:${route}`).split('card urg')[1] || '').split('</section>')[0], [ped, now] = h.split('Call 911');
    check(!/wake/i.test(ped) && /Hard to wake/.test(now), `Sleep ${route} at ${age} months: hard to wake sits under 911`); }
  check(/ribs pull in/.test(text(open(family(0.5), 'chg:Sleep:d:wakes'))), 'Noisy sleeper: says which breathing needs 911');
  check(/fades/.test(text(open(family(4.6), 'chg:Sleep:d:pause'))) && !/Grunting/.test(text(open(family(4.6), 'chg:Sleep:d:pause'))), 'Give a moment is its own page');
  check(/Brush/.test(text(open(family(8.5), 'chg:Sleep:d:routine'))) && !/Brush/.test(text(open(family(2.2), 'chg:Sleep:d:routine'))), 'Bedtime routine: teeth join from 6 months, not before');
  // Dec 23: looking ahead (or back) works: a page opened from a stage tab speaks for that stage, keeps doing so one page deeper, and
  // goes back to the baby's own stage from anywhere else. Fever lines always follow the baby's real age.
  for (const [age, st, route, want, not] of [
    [7.2, 2, 'd:regress', /4-month sleep regression/i, /Night waking/i], [2.5, 4, 'd:shortnap', /That was the nap/, /Not every short nap/], [9.5, 3, 'd:shortnap', /Not every short nap/, /That was the nap/],
    [2.5, 4, 'd:mattress', /all the way/, null], [9.5, 0, 'd:wakes', /farmyard/, null], [7.2, 1, 'd:routine', /starting to feel like bedtime/, /Brush/], [2.5, 4, 'd:routine', /Brush/, /fussy evenings/]]) {
    const a = family(age); open(a, `chg:Sleep:s:${st}`); const t = text(open(a, `chg:Sleep:${route}`));
    check(want.test(t) && !(not && not.test(t)), `At ${age} months, ${route} opened from stage ${st} speaks for that stage`);
    check(/Looking (ahead|back) ·/.test(t), `At ${age} months, ${route} opened from stage ${st} says it's another stage`); }
  { const a = family(7.2); open(a, 'chg:Sleep:s:2'); open(a, 'chg:Sleep:d:pause'); const t = text(open(a, 'chg:Sleep:d:nightfeeds'));
    check(/Looking back · 4 months/.test(t), 'The stage carries one page deeper');
    a.run("navigate('home')"); check(!/Looking back/.test(text(open(a, 'chg:Sleep:d:regress'))), "From Home, Sleep goes back to the baby's own stage"); }
  { const a = family(7.2); open(a, 'health-visit:4'); check(/4-month sleep regression/i.test(text(open(a, 'chg:Sleep:d:regress'))), 'The 4-month checkup opens the 4-month regression, at any age'); }
  { const a = family(2.5); open(a, 'chg:Sleep:s:4'); check(/Fever of 100.4/.test(text(open(a, 'chg:Sleep:d:challenges'))), 'Looking ahead never changes the fever line'); }
  // Dec 22 (Yarden): up before 6, the first answer is to leave the baby there and see.
  { const e = text(open(family(8.5), 'chg:Sleep:d:hiccup:early'));
    check(/Before 6, it helps/.test(e) && /nothing to fix/.test(e) && e.indexOf('doze off again') < e.indexOf('blackout') && !/6:30/.test(e), 'Up before 6: still night, and waiting comes before any fixes');
    check(/crying for you/.test(e) && /Comfort (him|her|them)/.test(e) && /Cry it out/.test(e) && /Still go in for a feed, or if (he|she|they) seems? sick/.test(e) && /When to call/.test(e), 'Up before 6: says when to go in, and when to get help');
    check(/Bedtime turned into a battle/.test(text(open(family(8.5), 'chg:Sleep:d:bedtime'))), 'Bedtime trouble keeps its own opening'); }
  check(!/4-month sleep regression/.test(text(open(family(8.5), 'chg:Sleep:d:nightwake'))), 'Night waking at 8 months is not called the 4-month regression');
  check(/chg:Sleep:d:after/.test(open(family(10), 'chg:Sleep:s:4')), 'Two naps: "One big nap" opens its own page');
}

console.log(`Promise checks: ${checks} passed`);

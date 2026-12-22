/* Ahead · Plain-word topics for search (Dec 22). Page headings read like a friend's lines, so the words parents type ("growth chart",
   "vaccines") live here. Each row: [page, guide, topic, its one-line description, first month, last month]. Added in front of js/search-index.js,
   and never touched by tools/qa/build-search-index.cjs. */
(function () {
  if (!Array.isArray(window.SEARCH_DEEP)) return;
  const T = [
    ['health-detail:0:weight', 'Health', 'First-week weight loss', 'Why the scale dips, then climbs', 0, 1],
    ['health-detail:1:growth', 'Health', 'Growth chart and percentiles', 'How to read it, and what matters', 0, 12],
    ['health-detail:12:blood', 'Health', 'Blood tests for iron and lead', 'What they check, and why', 8, 12],
    ['health-detail:0:vaccines', 'Health', 'Vaccines and shots', 'What’s due at the first-week checkup', 0, 0],
    ['health-detail:2:vaccines', 'Health', 'Vaccines and shots', 'What’s due at the 2-month checkup', 1, 2],
    ['health-detail:4:vaccines', 'Health', 'Vaccines and shots', 'What’s due at the 4-month checkup', 3, 4],
    ['health-detail:6:vaccines', 'Health', 'Vaccines and shots', 'What’s due at the 6-month checkup', 5, 6],
    ['health-detail:9:vaccines', 'Health', 'Vaccines and shots', 'What’s due at the 9-month checkup', 7, 9],
    ['health-detail:12:vaccines', 'Health', 'Vaccines and shots', 'What’s due at the 12-month checkup', 10, 12],
    ['health-detail:2:after', 'Health', 'After shots: what’s normal', 'Fever, soreness and when to call', 1, 2],
    ['health-detail:4:after', 'Health', 'After shots: what’s normal', 'Fever, soreness and when to call', 3, 4],
    ['health-detail:6:after', 'Health', 'After shots: what’s normal', 'Fever, soreness and when to call', 5, 9],
    ['health-detail:12:after', 'Health', 'After shots: what’s normal', 'Fever, soreness and when to call', 10, 12],
    ['chg:Childcare:d:sitter', 'Childcare', 'Babysitters', 'Finding one, and the first night out', 0, 12],
    ['chg:Health:d:you', 'Health', 'Baby blues and postpartum depression', 'How are you doing, really?', 0, 12]
  ];
  const mask = (a, b) => { let m = 0; for (let i = a; i <= b; i++) m |= 1 << i; return m; };
  window.SEARCH_DEEP.unshift(...T.map(([r, g, t, d, a, b]) => [r, g, t, d, mask(a, b), 1]));
})();

/* Ahead · Timeline links (Yarden, Dec 26): the Timeline has no pages of its own. It shows what's coming and when, and every
   change opens the one guide page that tells its story. We tried separate pages for rolling, sitting, crawling, pulling up,
   first steps and separation anxiety; they read as a list of facts and repeated the Development pages, so they're gone. */
(function () {
  /* [route, onclick when the page needs its own opener] */
  const LINKS = {
    roll: ['chg:Development:d:rolling'], sit: ['chg:Development:d:sitting:9'], crawl: ['chg:Development:d:moving'],
    pull: ['chg:Development:d:steps'], steps: ['chg:Development:d:steps'], sep: ['chg:Development:d:goodbyes'],
    crying: ['chg:Sleep:d:crying'], smile: ['chg:Development:d:smiles:2'], nights: ['chg:Sleep:s:1'], regress: ['chg:Sleep:d:regress'],
    twonaps: ['chg:Sleep:s:4'], tooth: ['chg:Daily rhythm:d:gums'], carseat: ['chg:Out and about:d:car'], words: ['chg:Development:d:sounds:12'],
    milk: ['chg:Feeding:d:milk12'], ready: ['chg:Feeding:mock:dirD:2', '__fdxGo(2)'], solids: ['chg:Feeding:mock:dirD:3', '__fdxGo(3)'],
    finger: ['chg:Feeding:mock:dirD:3', '__fdxGo(4)'], meals: ['chg:Feeding:mock:dirD:4', '__fdxGo(5)']
  };
  const open = id => LINKS[id][1] || `openPage('${LINKS[id][0]}')`;
  window.__ya.C.forEach(c => { c.go = open(c.id); });
  window.__ya.open = open;   // Home's "coming soon" cards use the same destinations.

  const base = window.changesRoute;
  window.changesRoute = function (r) {
    const m = /^chg:Timeline:c:(\w+)$/.exec(String(r));
    if (m && LINKS[m[1]]) return window.changesRoute(LINKS[m[1]][0]);   // an old link to a page that moved into its guide
    return base.apply(this, arguments);
  };
})();

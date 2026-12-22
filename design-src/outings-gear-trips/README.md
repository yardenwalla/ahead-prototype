# Outings: gear and trip pages (Dec 21)

The last nine Outings subpages moved to the new style: Your gear (diaper bag), Car seat, Carrier, Stroller,
the trip packing list, and one page per trip with tabs (Flying, Going abroad, Pool or beach).

## How it's built
- `build_gt.py` writes `js/outings-gear-trips-data.js` (added to `window.OAX_DATA`) and copies `gt.css` to
  `css/outings-gear-trips.css`. It reuses the helpers in `../outings-cohesive/build_oa.py` (only the helper
  section, up to `P = {}`). Run it from the repo root: `python3 design-src/outings-gear-trips/build_gt.py`.
- Copy is written for a "he" baby named Theo; `js/outings-cohesive.js` swaps in the baby's name and pronouns.
- Lines for one age only: `<!--Aa:lo-hi-->` (birthday age, months) and `<!--Ac:lo-hi-->` (care age).
- Lines for one feeding method only: `<!--F:n-->` nursing, `<!--F:p-->` pumped milk, `<!--F:f-->` formula or both.
- The diaper bag and trip list stay live (checkboxes, counts, the trip questions). Their HTML comes from
  `oaBagHtml()` and `oaTripHtml()` in `js/out-and-about.js`; the top and Good to know cards come from the data file.
- `oaTripOpenFor('fly' | 'abroad' | 'water')` opens the trip list with that trip already switched on.
- The old `fly-more`, `abroad-more` and `water-more` links open the new trip pages, so nothing links to a dead page.

## Checks
- `limits.py` measures every string against the content editor's component limits.
- Run `tools/qa/consistency_check.py` at 390 and 430, `tools/qa/design_check.py`, and `tools/qa/check-all.cjs`
  in UTC and America/Los_Angeles before merging.

## For pediatric review
- When to move up from an infant seat (its height, weight and headroom limits).
- "Some work without the base. Check yours." for taxis and friends' cars.
- The flying, abroad (water for formula and bottles, tummy bugs) and pool or beach safety lines.

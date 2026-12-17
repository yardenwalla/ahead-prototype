# Outings and travel (Dec 16 redesign)

- `build_oa.py` builds the 390px mocks (reuses design-src/childcare-cohesive and health-cohesive). `MOCKAGE=0|3|6|12` previews an age; the default (6) also writes `site/<page>.raw.html` with every age version.
- `export_oa.py` turns the raw pages into `js/outings-cohesive-data.js` and `css/outings-cohesive.css`.
- Age versions: `ag((lo, hi, text), …)` by birthday age, `agc(…)` by care age (food and sitting). Sources: AAP (flying, sun), CDC (measles for travel, formula timing, breast milk in a cooler).

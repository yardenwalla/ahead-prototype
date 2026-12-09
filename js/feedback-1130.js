/* Ahead · Tester feedback round (Nov 30, 2026).
   One file for the new pages and the small fixes, layered on top like the other passes:
   - Feeding: "How to serve" food by food (each food by age, Huckleberry-style), simple recipes, and an allergen page
     where tapping an allergen shows how to give it. The Feeding stage page links to both from solids prep on.
   - Feeding: the "Every day" line says plainly why iron drops depend on breast milk versus formula.
   - Everyday care: how teething can change feeds and poop (every common rash now sits on the rash page, in care-v2.js).
   - Navigation: switching between a guide's age tabs no longer adds a step to Back, so Back goes to the page before. */
(function () {
  const H = () => window.__hub, F = s => (H() ? H().F(s) : String(s));
  const FCAT = 'Feeding';
  const ic = (n, cat) => (typeof hubArt === 'function' ? hubArt(n, cat || FCAT) : '');
  const go = r => `openPage('chg:${FCAT}:mock:${r}')`;
  const ageMo = () => (window.__fdx && window.__fdx.ageMo ? window.__fdx.ageMo() : (typeof actualMonth === 'function' ? actualMonth() : 7));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Feeding page pieces (the same look as the other Feeding guides) ---------- */
  const head = (art, label, title, why) => `<div class="dev-area-head ss-head" style="--area:#fbe4ec;--area-ink:#9b4766"><span class="dev-area-head-art sf-head-art">${ic(art)}</span><p class="hub-context">${F(label)}</p><h1>${F(title)}</h1>${why ? `<p class="hub-lead">${F(why)}</p>` : ''}</div>`;
  // Nov 30 (Yarden's inspiration): the food guide opens with a plain header, no colored card.
  const plainHead = (eyebrow, title, lead) => `<header class="fb-plain">${eyebrow ? `<p class="fb-eb">${F(eyebrow)}</p>` : ''}<h1>${F(title)}</h1>${lead ? `<p>${F(lead)}</p>` : ''}</header>`;
  const page = (top, body, cls) => `<div class="quiet-category hub-page hub-detail care-v2 fd-group fb-page ${cls || ''}" data-overview="${FCAT}" data-ss="1" style="${typeof yearTheme === 'function' ? yearTheme(FCAT) : ''};--ss-bg:#fbe4ec;--ss-ink:#9b4766">${typeof detailPageTop === 'function' ? detailPageTop(FCAT) : ''}${top}<div class="care-tpl is-howto">${body}</div></div>`;
  const h2 = t => `<h2 class="hub-h2">${F(t)}</h2>`;
  const img = (src, alt) => `<img src="assets/feeding/${src}.jpg?v=10" alt="${esc(alt || '')}" loading="lazy">`;
  const SPARK = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l1.9 6.1 6.1 1.9-6.1 1.9L12 18.5l-1.9-6.1L4 10.5l6.1-1.9z"/></svg>';
  const callout = (t, x) => `<section class="fd-callout"><span>${SPARK}</span><div><b>${F(t)}</b><p>${F(x)}</p></div></section>`;
  // Photo on the left, words on the right: the same card as "Peanut, the safe way".
  const photoCard = (items, notes) => `<div class="ct-stepcard fb-opts" style="--ct-ink:#2b2733;--ct-soft:#6b6573;--ct-purple:#884866;--ct-lav:#f9e4ec;--ct-line:#ece7e2"><ol class="ct-steps2">${items.map(([src, t, sub, label]) => `<li><span class="ct-th">${src ? img(src, t) : ''}</span><span class="ct-tx">${label ? `<em class="fb-opt-label">${F(label)}</em>` : ''}<b>${F(t)}</b><small>${F(sub)}</small></span></li>`).join('')}</ol>${notes ? `<div class="ct-notes">${notes.filter(Boolean).map(([t, d]) => `<p><b>${F(t)}</b> ${F(d)}</p>`).join('')}</div>` : ''}</div>`;
  const listCard = rows => `<section class="fd-list">${rows.filter(Boolean).map(([icon, t, x]) => `<div class="fd-list-r"><span class="fd-list-ic">${ic(icon)}</span><div><b>${F(t)}</b><span>${F(x)}</span></div></div>`).join('')}</section>`;
  const steps = xs => `<ol class="fb-steps">${xs.map((t, i) => `<li><i>${i + 1}</i><span>${Array.isArray(t) ? `<b>${F(t[0])}${/[.?!]$/.test(t[0]) ? "" : "."}</b> ${F(t[1])}` : F(t)}</span></li>`).join('')}</ol>`;
  // Age tabs inside one page: switching shows that age's block. Not a page change, so Back isn't affected.
  const ageTabs = (key, tabs, now) => `<div class="fb-tabs" role="tablist" data-tabs="${key}">${tabs.map(([v, label], i) => `<button role="tab" aria-selected="${v === now}" class="${v === now ? 'is-on' : ''}" onclick="fbTab(this,'${v}')">${F(label)}${v === now && i >= 0 ? '' : ''}</button>`).join('')}</div>`;
  window.fbTab = function (btn, v) {
    const wrap = btn.closest('.fb-tabwrap'); if (!wrap) return;
    wrap.querySelectorAll('[role=tab]').forEach(b => { const on = b === btn; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); });
    wrap.querySelectorAll('[data-tab]').forEach(p => { p.hidden = p.dataset.tab !== v; });
  };

  /* ---------- How to serve: food by food ---------- */
  // Each food: list photo, one line on why it's a good pick, then by age: options [photo, title, how, label] and an optional safety note.
  // Ages follow how most babies eat: around 6 months (soft and big enough to hold, or smooth), 9 months (small soft pieces once
  // the pincer grasp comes in, and lumpier mash), 12 months (most of what the family eats, cut small and soft).
  // Sources: AAP (HealthyChildren: starting solids, choking prevention), CDC (foods and drinks for 6–24 months), NIAID (allergens).
  const FOODS = [
    { id: 'avocado', n: 'Avocado', g: 'fruit', pic: 'opt-avocado', why: 'Soft, creamy and ready to serve without cooking.',
      a: { 6: [['opt-avocado', 'Thick, long wedges', 'Cut into pieces long enough to stick out of {p} fist.', 'Finger food'], ['tx-avo-2', 'Soft mash', 'Mash ripe avocado with a fork. Offer on a spoon.', 'Spoon-fed']],
        9: [['tx-avo-3', 'Small soft pieces', 'Chickpea-size cubes {s} can pinch between finger and thumb.', 'Finger food'], ['tx-avo-2', 'Lumpy mash', 'Mash it less, so {s} {get|gets} used to soft lumps.', 'Spoon-fed']],
        12: [['tx-avo-3', 'Pieces, or spread on toast', 'Small cubes, or mashed thin on a strip of toast.', '']] },
      safe: 'Remove the skin and pit. Choose ripe avocado soft enough to squish between your fingers.' },
    { id: 'banana', n: 'Banana', g: 'fruit', pic: 'opt-banana', why: 'Soft, sweet and easy to hold. No cooking needed.',
      a: { 6: [['opt-banana', 'A long spear', 'Cut the banana in half, then press a finger into the end. It splits into three easy spears.', 'Finger food'], ['tx-ban-1', 'Mashed smooth', 'Mash a ripe banana with a fork until there are no lumps.', 'Spoon-fed']],
        9: [['tx-ban-3', 'Small pieces', 'Chickpea-size pieces, or thin slices cut in half.', 'Finger food'], ['tx-ban-2', 'Lumpy mash', 'Leave some soft lumps in.', 'Spoon-fed']],
        12: [['tx-ban-3', 'Pieces or half-moons', 'Slices cut in half, or small pieces.', '']] },
      safe: 'Skip round banana coins for now. Long spears are easier to hold and safer to eat.' },
    { id: 'sweetpotato', n: 'Sweet potato', g: 'veg', pic: 'tx-sp-3', why: 'Naturally sweet, and soft once it’s cooked.',
      a: { 6: [['ff-spear', 'Soft wedges', 'Roast or steam until a fork slides in easily. Cut into finger-length wedges.', 'Finger food'], ['tx-sp-1', 'Smooth purée', 'Steam, then blend with a little water, breast milk or formula.', 'Spoon-fed']],
        9: [['tx-sp-3', 'Soft cubes', 'Small, soft cubes {s} can pick up.', 'Finger food'], ['tx-sp-2', 'Mashed', 'Mash with a fork, leaving soft lumps.', 'Spoon-fed']],
        12: [['tx-sp-3', 'Cubes or wedges', 'Soft cubes, or wedges from the family meal.', '']] },
      safe: 'It should squash easily between your thumb and finger.' },
    { id: 'strawberry', n: 'Strawberry', g: 'fruit', pic: 'sv-straw-whole', why: 'A juicy first fruit. The bigger the berry, the easier to hold.',
      a: { 6: [['sv-straw-whole', 'A large whole berry', 'A very ripe, large strawberry with the green top off. Bigger than {p} mouth, so {s} can gnaw and suck on it.', 'Finger food'], ['sv-straw-puree', 'Puréed', 'Blend ripe strawberries until smooth. Strain out the seeds if they bother {o}.', 'Spoon-fed']],
        9: [['sv-straw-pieces', 'Small pieces', 'Cut into quarters lengthwise, then into small pieces.', 'Finger food'], ['sv-straw-puree', 'Mashed', 'Mash with a fork and stir into yogurt or oatmeal.', 'Spoon-fed']],
        12: [['sv-straw-pieces', 'Quartered', 'Quarter small berries lengthwise. Cut big ones into pieces.', '']] },
      safe: 'Strawberries are acidic, so some redness around the mouth is common and fades on its own. Hives or swelling anywhere else: check in with your pediatrician.' },
    { id: 'apple', n: 'Apple', g: 'fruit', pic: 'sv-apple-wedges', why: 'A family favorite, as long as it’s cooked soft first.',
      a: { 6: [['sv-apple-wedges', 'Soft-cooked wedges', 'Peel and core, cut into wedges, then steam or bake until they squash easily.', 'Finger food'], ['sv-apple-puree', 'Applesauce', 'Unsweetened. Or blend cooked apple until smooth.', 'Spoon-fed']],
        9: [['sv-apple-pieces', 'Small soft pieces', 'Cooked apple cut small, or raw apple grated finely.', 'Finger food'], ['sv-apple-puree', 'Chunky applesauce', 'Mash cooked apple, leaving soft lumps.', 'Spoon-fed']],
        12: [['sv-apple-grated', 'Grated raw', 'Raw apple grated finely. Cooked pieces work too.', '']] },
      safe: 'Raw apple chunks and slices are a choking risk. Cook it soft, or grate it finely.' },
    { id: 'pear', n: 'Pear', g: 'fruit', pic: 'sv-pear-wedges', why: 'Mild and sweet. Very ripe or cooked, it turns soft enough for first bites.',
      a: { 6: [['sv-pear-wedges', 'Large soft wedges', 'Peel a very ripe pear and cut it into big wedges. Steam firm pears until they squash easily.', 'Finger food'], ['sv-pear-puree', 'Puréed', 'Steam peeled pear, then blend until smooth.', 'Spoon-fed']],
        9: [['sv-pear-pieces', 'Small soft pieces', 'Ripe pear cut into chickpea-size pieces, or grated.', 'Finger food'], ['sv-pear-puree', 'Lumpy mash', 'Mash ripe pear with a fork, leaving soft lumps.', 'Spoon-fed']],
        12: [['sv-pear-pieces', 'Small pieces', 'Ripe pear in small pieces. Skin on is fine now.', '']] },
      safe: 'Firm, raw pear is a choking risk. It should squash between your fingers.' },
    { id: 'peach', n: 'Peach', al: ['nectarine'], g: 'fruit', pic: 'sv-peach-slices', why: 'Juicy and soft when ripe. Nectarines and plums work the same way.',
      a: { 6: [['sv-peach-slices', 'Thick ripe slices', 'Peel a very ripe peach and cut it into thick slices, pit out.', 'Finger food'], ['sv-peach-puree', 'Puréed', 'Blend ripe peeled peach until smooth.', 'Spoon-fed']],
        9: [['sv-peach-pieces', 'Small soft pieces', 'Ripe peach in chickpea-size pieces.', 'Finger food'], ['sv-peach-puree', 'Mashed', 'Mash with a fork and stir into yogurt or oatmeal.', 'Spoon-fed']],
        12: [['sv-peach-pieces', 'Small pieces', 'Ripe peach in small pieces, skin on if {s} {handle|handles} it.', '']] },
      safe: 'Always take the pit out. Pick fruit soft enough to squish.' },
    { id: 'mango', n: 'Mango', g: 'fruit', pic: 'sv-mango-spears', why: 'Sweet and soft. Slippery, so the long spears are easier to grip.',
      a: { 6: [['sv-mango-spears', 'Large peeled spears', 'Long spears of ripe mango, skin off. Roll them in crushed cereal if they’re too slippery.', 'Finger food'], ['sv-mango-puree', 'Puréed', 'Blend ripe mango until smooth. No cooking needed.', 'Spoon-fed']],
        9: [['sv-mango-pieces', 'Small soft pieces', 'Ripe mango in chickpea-size pieces.', 'Finger food'], ['sv-mango-puree', 'Mashed', 'Mash with a fork, leaving soft lumps.', 'Spoon-fed']],
        12: [['sv-mango-pieces', 'Small pieces', 'Ripe mango in small pieces.', '']] },
      safe: 'Pick ripe mango that squishes easily. Skip the pit for gnawing.' },
    { id: 'blueberry', n: 'Blueberries', al: ['blueberry'], g: 'fruit', pic: 'sv-blue-flat', why: 'A great pincer-grasp food once they’re squashed flat.',
      a: { 6: [['sv-blue-flat', 'Squashed flat', 'Press each berry flat between your fingers. Cook firm berries first so they squash.', 'Finger food'], ['sv-blue-puree', 'Puréed', 'Blend into a purée, or stir mashed berries into yogurt or oatmeal.', 'Spoon-fed']],
        9: [['sv-blue-flat', 'Squashed flat', 'Press each berry flat so {s} can pinch it up.', 'Finger food'], ['sv-blue-puree', 'Mashed into food', 'Mash into yogurt, oatmeal or pancakes.', 'Spoon-fed']],
        12: [['sv-blue-flat', 'Squashed or halved', 'Squash them, or cut them in half, until {s} chews well.', '']] },
      safe: 'Never whole at this age. Small round foods can block a small airway.' },
    { id: 'raspberry', n: 'Raspberries', al: ['raspberry'], g: 'fruit', pic: 'sv-rasp-flat', why: 'Soft and easy to squish, so they’re ready with little prep.',
      a: { 6: [['sv-rasp-flat', 'Squished flat', 'Very ripe raspberries, pressed flat with a fork.', 'Finger food']],
        9: [['sv-rasp-flat', 'Squished or torn', 'Squish them flat, or tear each berry in half so {s} can pinch it.', 'Finger food']],
        12: [['sv-rasp-half', 'Whole or halved', 'Ripe raspberries, whole or halved.', '']] },
      safe: 'Pick soft, ripe berries. Firm ones can be squashed first.' },
    { id: 'melon', n: 'Melon', al: ['cantaloupe', 'honeydew'], g: 'fruit', pic: 'sv-melon-spears', why: 'Soft, juicy and cooling. Cantaloupe and honeydew work the same way.',
      a: { 6: [['sv-melon-spears', 'Large ripe spears', 'Rind off, about two fingers wide, so {s} can hold and gnaw.', 'Finger food']],
        9: [['sv-melon-pieces', 'Small soft pieces', 'Ripe melon in chickpea-size pieces.', 'Finger food']],
        12: [['sv-melon-pieces', 'Small pieces', 'Ripe melon in small pieces.', '']] },
      safe: 'Always cut the rind off. Wash the outside before cutting.' },
    { id: 'watermelon', n: 'Watermelon', g: 'fruit', pic: 'sv-water-sticks', why: 'Juicy and soft. Lovely for sore gums on warm days.',
      a: { 6: [['sv-water-sticks', 'Seedless sticks', 'Rind off, every seed out, in sticks about two fingers wide.', 'Finger food']],
        9: [['sv-water-pieces', 'Small pieces', 'Seedless watermelon in small pieces.', 'Finger food']],
        12: [['sv-water-pieces', 'Small pieces', 'Seedless watermelon in small pieces.', '']] },
      safe: 'Take out every seed, and cut off all the rind.' },
    { id: 'kiwi', n: 'Kiwi', g: 'fruit', pic: 'sv-kiwi-spears', why: 'Soft and tangy, and full of vitamin C.',
      a: { 6: [['sv-kiwi-spears', 'Peeled spears', 'Peel a ripe kiwi and cut it lengthwise into thick spears.', 'Finger food']],
        9: [['sv-kiwi-pieces', 'Small pieces', 'Ripe kiwi in chickpea-size pieces.', 'Finger food']],
        12: [['sv-kiwi-pieces', 'Small pieces', 'Ripe kiwi in small pieces.', '']] },
      safe: 'Kiwi is acidic, so some redness around the mouth is common. Hives or swelling elsewhere: check in with your pediatrician.' },
    { id: 'orange', n: 'Orange', al: ['clementine', 'mandarin', 'tangerine'], g: 'fruit', pic: 'sv-orange-seg', why: 'Juicy and fun to suck on. Clementines and mandarins work the same way.',
      a: { 6: [['sv-orange-seg', 'Large segments', 'A large segment, seeds out, for {o} to suck on.', 'Finger food']],
        9: [['sv-orange-pieces', 'Segments cut small', 'Membrane off, then cut into small pieces.', 'Finger food']],
        12: [['sv-orange-pieces', 'Small pieces', 'Segments cut in small pieces, membrane off.', '']] },
      safe: 'Take out the seeds. If {s} {pull|pulls} off a piece of membrane, take it away.' },
    { id: 'grapes', n: 'Grapes', al: ['grape'], g: 'fruit', pic: 'sv-grape-quarter', why: 'A favorite once they’re cut the safe way.',
      a: { 6: [['sv-grape-quarter', 'Quartered lengthwise', 'Cut each grape lengthwise into four. Squash big ones flat too.', 'Finger food']],
        9: [['sv-grape-quarter', 'Quartered lengthwise', 'Still cut into quarters, lengthwise.', 'Finger food']],
        12: [['sv-grape-quarter', 'Quartered lengthwise', 'Keep cutting them lengthwise.', '']] },
      safe: 'Whole grapes are one of the most common choking risks. Keep cutting them lengthwise until at least age 4.' },
    { id: 'cherry', n: 'Cherries', al: ['cherry'], g: 'fruit', pic: 'sv-cherry-quarter', why: 'Sweet and soft once the pit is out.',
      a: { 6: [['sv-cherry-quarter', 'Pitted and quartered', 'Take out the pit and stem, then cut each cherry into quarters.', 'Finger food']],
        9: [['sv-cherry-quarter', 'Pitted and quartered', 'Pit out, each cherry cut into quarters.', 'Finger food']],
        12: [['sv-cherry-quarter', 'Pitted and quartered', 'Pit out, each cherry cut into quarters.', '']] },
      safe: 'Always take out the pit. Whole cherries are round and the right size to block an airway.' },
    { id: 'pineapple', n: 'Pineapple', g: 'fruit', pic: 'sv-pine-pieces', why: 'Sweet and tangy. The core is too tough, so cut it out.',
      a: { 6: [['sv-pine-crushed', 'Crushed into yogurt', 'Ripe pineapple, core out, chopped very fine or crushed, then stirred into yogurt.', 'Spoon-fed']],
        9: [['sv-pine-pieces', 'Small pieces', 'Ripe pineapple in small, thin pieces, core out.', 'Finger food']],
        12: [['sv-pine-pieces', 'Small pieces', 'Ripe pineapple in small pieces.', '']] },
      safe: 'It’s stringy, so keep pieces small and thin. Some redness around the mouth is common.' },
    { id: 'papaya', n: 'Papaya', g: 'fruit', pic: 'sv-papaya-spears', why: 'Very soft when ripe, and gentle on the tummy.',
      a: { 6: [['sv-papaya-spears', 'Large ripe spears', 'Skin and seeds off, cut into long spears.', 'Finger food']],
        9: [['sv-papaya-pieces', 'Small soft pieces', 'Ripe papaya cut into chickpea-size pieces.', 'Finger food']],
        12: [['sv-papaya-pieces', 'Small pieces', 'Ripe papaya in small pieces.', '']] },
      safe: 'Pick papaya ripe enough to squash. Scoop out all the seeds.' },
    { id: 'broccoli', n: 'Broccoli', g: 'veg', pic: 'opt-broccoli', why: 'The stem makes a built-in handle.',
      a: { 6: [['opt-broccoli', 'Big florets with a stem', 'Steam until soft, about 6–8 minutes. The stem is the handle.', 'Finger food'], ['sv-broc-puree', 'Mashed into a purée', 'Steam, then blend or mash. Mix with potato or sweet potato.', 'Spoon-fed']],
        9: [['sv-broc-small', 'Small soft florets', 'Chop well-cooked florets into small pieces.', 'Finger food']],
        12: [['sv-broc-small', 'Pieces in meals', 'Small soft pieces, stirred into pasta or eggs.', '']] },
      safe: 'Cook it until a fork slides in easily. Raw broccoli is too hard.' },
    { id: 'carrot', n: 'Carrot', g: 'veg', pic: 'sv-carrot-sticks', why: 'Sweet and bright, and a good one for practicing the squish test.',
      a: { 6: [['sv-carrot-sticks', 'Soft-cooked sticks', 'Steam or roast finger-length sticks until they squash easily.', 'Finger food'], ['sv-carrot-puree', 'Smooth purée', 'Steam until soft, then blend.', 'Spoon-fed']],
        9: [['sv-carrot-pieces', 'Small soft pieces', 'Cooked carrot cut into small pieces.', 'Finger food']],
        12: [['sv-carrot-grated', 'Grated raw, or soft pieces', 'Cooked pieces, or raw carrot grated finely.', '']] },
      safe: 'Raw carrot sticks and coins are a choking risk for young children. Cook it soft, or grate it.' },
    { id: 'peas', n: 'Peas', g: 'veg', pic: 'sv-peas-flat', why: 'Sweet and soft. Frozen peas are just as good as fresh.',
      a: { 6: [['sv-peas-mash', 'Mashed', 'Cook until soft, then mash or blend with a little water, breast milk or formula.', 'Spoon-fed']],
        9: [['sv-peas-flat', 'Squashed flat', 'Press each cooked pea flat, so it’s easy to pinch and safe to swallow.', 'Finger food'], ['sv-peas-mash', 'Lumpy mash', 'Mash roughly, leaving some texture.', 'Spoon-fed']],
        12: [['sv-peas-flat', 'Squashed, or whole once chewing well', 'Keep squashing them until {s} {chew|chews} well.', '']] },
      safe: 'Whole peas are small and round. Squash them until {s} {chew|chews} well.' },
    { id: 'greenbeans', n: 'Green beans', g: 'veg', pic: 'sv-gbean-whole', why: 'Long and thin, so they’re easy for little fists to hold.',
      a: { 6: [['sv-gbean-whole', 'Whole and soft', 'Steam whole beans until they squash easily between your fingers.', 'Finger food']],
        9: [['sv-gbean-pieces', 'Small soft pieces', 'Steamed soft, then cut into short pieces.', 'Finger food']],
        12: [['sv-gbean-pieces', 'Small pieces', 'Cooked green beans cut into short pieces.', '']] },
      safe: 'Cook until soft. Raw or crunchy beans are a choking risk.' },
    { id: 'zucchini', n: 'Zucchini', g: 'veg', pic: 'sv-zuc-spears', why: 'Mild and soft once cooked. Leave the skin on for grip.',
      a: { 6: [['sv-zuc-spears', 'Soft spears', 'Steam or roast finger-length spears, skin on, until soft.', 'Finger food']],
        9: [['sv-zuc-pieces', 'Small soft pieces', 'Cooked zucchini cut into small pieces.', 'Finger food']],
        12: [['sv-zuc-pieces', 'Small pieces', 'Cooked zucchini in small pieces, or in family dishes.', '']] },
      safe: 'Cook it soft. Raw zucchini is too firm.' },
    { id: 'cauliflower', n: 'Cauliflower', g: 'veg', pic: 'sv-cauli-florets', why: 'The stem makes a handy handle.',
      a: { 6: [['sv-cauli-florets', 'Big florets with a stem', 'Steam large florets until a fork slides in easily. {S} {hold|holds} the stem.', 'Finger food']],
        9: [['sv-cauli-pieces', 'Small soft pieces', 'Steamed soft and cut into small pieces.', 'Finger food']],
        12: [['sv-cauli-pieces', 'Small pieces', 'Cooked cauliflower in small pieces.', '']] },
      safe: 'Cook until a fork slides in easily.' },
    { id: 'cucumber', n: 'Cucumber', g: 'veg', pic: 'sv-cuke-spears', why: 'Cool and soothing on sore gums. It stays raw, so the shape matters.',
      a: { 6: [['sv-cuke-spears', 'A long, thick spear', 'Peeled, longer than {p} fist, for gnawing.', 'Finger food']],
        9: [['sv-cuke-slices', 'Very thin slices', 'Peeled and sliced very thin, in half-moons.', 'Finger food']],
        12: [['sv-cuke-slices', 'Thin slices', 'Thin slices, skin on is fine now.', '']] },
      safe: 'Raw, so keep it big enough to gnaw or very thin. Never small, hard chunks.' },
    { id: 'spinach', n: 'Spinach', al: ['kale', 'greens'], g: 'veg', pic: 'sv-spin-egg', why: 'Easiest when it’s cooked and mixed into other foods. Kale works the same way.',
      a: { 6: [['sv-spin-puree', 'Cooked and puréed', 'Cook until wilted, then blend into a purée or stir into another mash.', 'Spoon-fed']],
        9: [['sv-spin-egg', 'Chopped into eggs', 'Finely chopped cooked spinach, folded into eggs or pasta.', 'Finger food']],
        12: [['sv-spin-egg', 'Chopped into meals', 'Finely chopped and cooked into family dishes.', '']] },
      safe: 'Raw leaves can stick to the roof of the mouth. Cook and chop it.' },
    { id: 'potato', n: 'Potato', g: 'veg', pic: 'sv-potato-wedges', why: 'Soft, filling and easy to make from what the family eats.',
      a: { 6: [['sv-potato-wedges', 'Soft roasted wedges', 'Roast peeled wedges until soft all the way through.', 'Finger food'], ['sv-potato-mash', 'Mashed', 'Boil and mash with a little milk or butter. No salt.', 'Spoon-fed']],
        9: [['sv-potato-cubes', 'Soft cubes', 'Boiled potato cut into small soft cubes.', 'Finger food'], ['sv-potato-mash', 'Mashed', 'Mash, leaving a few soft lumps.', 'Spoon-fed']],
        12: [['sv-potato-cubes', 'Cubes or mash', 'Soft cubes, mash or wedges from the family meal.', '']] },
      safe: 'Skip fries and chips. They’re salty and can be hard and crunchy.' },
    { id: 'tomato', n: 'Tomato', al: ['tomatoes'], g: 'veg', pic: 'sv-tomato-wedges', why: 'Juicy and soft. Big wedges for little hands, cherry tomatoes cut small.',
      a: { 6: [['sv-tomato-wedges', 'Large ripe wedges', 'Big wedges of a ripe tomato, for {o} to suck and gnaw on.', 'Finger food']],
        9: [['sv-tomato-quarter', 'Cherry tomatoes, quartered', 'Cut each cherry tomato lengthwise into four.', 'Finger food']],
        12: [['sv-tomato-quarter', 'Cherry tomatoes, quartered', 'Keep cutting cherry tomatoes lengthwise into four.', '']] },
      safe: 'Whole cherry tomatoes are round and slippery, like grapes. Always quarter them.' },
    { id: 'corn', n: 'Corn', g: 'veg', pic: 'sv-corn-cob', why: 'Fun to gnaw on, and sweet.',
      a: { 6: [['sv-corn-cob', 'A piece of cob to gnaw', 'A short, cooked piece of cob. {S} {gnaw|gnaws} the kernels off.', 'Finger food']],
        9: [['sv-corn-mash', 'Squashed kernels', 'Cooked kernels squashed with a fork, or mixed into another mash.', 'Spoon-fed']],
        12: [['sv-corn-cob', 'On the cob, or kernels in meals', 'A piece of cob, or kernels mixed into food.', '']] },
      safe: 'Loose whole kernels can be hard to chew at first. Skip popcorn until at least age 4.' },
    { id: 'squash', n: 'Butternut squash', al: ['squash', 'pumpkin'], g: 'veg', pic: 'sv-squash-wedges', why: 'Sweet and soft, a lot like sweet potato.',
      a: { 6: [['sv-squash-wedges', 'Soft roasted wedges', 'Peel, cut into finger-length wedges and roast until soft.', 'Finger food']],
        9: [['sv-squash-cubes', 'Small soft cubes', 'Roasted squash in small soft cubes.', 'Finger food']],
        12: [['sv-squash-cubes', 'Cubes or wedges', 'Soft cubes, or wedges from the family meal.', '']] },
      safe: 'Roast or steam until it squashes easily.' },
    { id: 'beets', n: 'Beets', al: ['beet', 'beetroot'], g: 'veg', pic: 'sv-beet-wedges', why: 'Sweet and earthy, and fun colors.',
      a: { 6: [['sv-beet-wedges', 'Soft roasted wedges', 'Peeled and roasted until a fork slides in easily.', 'Finger food']],
        9: [['sv-beet-cubes', 'Small soft cubes', 'Cooked beet cut into small soft cubes.', 'Finger food']],
        12: [['sv-beet-cubes', 'Small cubes', 'Cooked beet in small cubes, or grated raw.', '']] },
      safe: 'Beets can turn pee and poop red or pink. That’s harmless.' },
    { id: 'pepper', n: 'Bell pepper', al: ['pepper', 'peppers'], g: 'veg', pic: 'sv-pepper-strips', why: 'Sweet and full of vitamin C, once it’s cooked soft.',
      a: { 6: [['sv-pepper-strips', 'Soft roasted strips', 'Roast until soft, then peel off the skin and cut into wide strips.', 'Finger food']],
        9: [['sv-pepper-pieces', 'Small soft pieces', 'Cooked pepper, finely chopped.', 'Finger food']],
        12: [['sv-pepper-pieces', 'Small pieces', 'Cooked pepper in small pieces, or in family dishes.', '']] },
      safe: 'The skin is tough. Peel it, or cook until very soft.' },
    { id: 'asparagus', n: 'Asparagus', g: 'veg', pic: 'sv-asp-spears', why: 'Long spears are easy to hold. Cook them well.',
      a: { 6: [['sv-asp-spears', 'Soft-cooked spears', 'Trim the tough ends and steam until very soft.', 'Finger food']],
        9: [['sv-asp-pieces', 'Small soft pieces', 'Steamed soft and cut into short pieces.', 'Finger food']],
        12: [['sv-asp-pieces', 'Small pieces', 'Cooked asparagus in short pieces.', '']] },
      safe: 'Trim the woody ends. Cook until a fork slides through.' },
    { id: 'egg', n: 'Egg', g: 'iron', pic: 'opt-egg', why: 'Rich in iron and protein, and a common allergen worth starting early.',
      a: { 6: [['opt-egg', 'Omelet strips', 'Cook a beaten egg flat, all the way through, then cut into finger-size strips.', 'Finger food'], ['al-egg', 'Scrambled and mashed', 'Fully cooked scrambled egg, mashed with a little milk {s} already drinks.', 'Spoon-fed']],
        9: [['al-egg', 'Scrambled pieces', 'Small pieces of fully cooked scrambled egg.', 'Finger food']],
        12: [['sv-egg-boiled', 'Hard-boiled or scrambled', 'Hard-boiled and cut into small pieces, or scrambled.', '']] },
      safe: 'Always fully cooked, never runny. Egg is a common allergen, so offer it at home, then keep it coming a few times a week.' },
    { id: 'salmon', n: 'Salmon', g: 'iron', pic: 'al-fish', why: 'Soft fish cakes, and a great use for leftover salmon.',
      a: { 6: [['al-fish', 'Soft flakes', 'Bake or poach until it flakes easily. Pick out every bone, then flake it.', 'Finger food'], ['sv-salmon-mash', 'Mashed in', 'Mash flaked salmon into potato, sweet potato or yogurt.', 'Spoon-fed']],
        9: [['al-fish', 'Small flakes', 'Small boneless flakes, or soft salmon cakes cut into strips.', 'Finger food']],
        12: [['al-fish', 'Flakes and pieces', 'Small pieces from the family meal, bones out.', '']] },
      safe: 'Check for bones with your fingers. Salmon, cod and canned light tuna are low in mercury; skip shark, swordfish and king mackerel.' },
    { id: 'chicken', n: 'Chicken', g: 'iron', pic: 'plate-chicken', why: 'Iron and protein. Dark meat stays softest.',
      a: { 6: [['plate-chicken', 'Shredded and moist', 'Slow-cooked thigh meat, shredded finely and mixed with a little broth or purée.', 'Spoon-fed'], ['sv-chicken-strips', 'A long soft strip', 'A strip of very tender thigh meat {s} can suck and gnaw on.', 'Finger food']],
        9: [['plate-chicken', 'Small shreds', 'Finely shredded, moist pieces.', 'Finger food']],
        12: [['sv-chicken-pieces', 'Small pieces', 'Small, moist pieces from the family meal.', '']] },
      safe: 'Cook it all the way through. Dry, stringy pieces are hard to chew, so keep it moist.' },
    { id: 'beef', n: 'Beef', g: 'iron', pic: 'iron-meat', why: 'One of the best sources of iron for babies.',
      a: { 6: [['iron-meat', 'Ground and mixed in', 'Well-cooked ground beef, crumbled finely and stirred into a purée.', 'Spoon-fed'], ['sv-beef-meatballs', 'Soft meatball halves', 'Small, very soft meatballs, cut in half so {s} can hold them.', 'Finger food']],
        9: [['iron-meat', 'Small crumbles', 'Soft crumbles, or meatballs cut into pieces.', 'Finger food']],
        12: [['iron-meat', 'Small pieces', 'Ground beef or small pieces of a slow-cooked stew.', '']] },
      safe: 'Cook ground beef until there’s no pink left. Skip chewy steak pieces for now.' },
    { id: 'beans', n: 'Beans', g: 'iron', pic: 'plate-beans', why: 'Creamy avocado meets mashed beans for a satisfying little lunch.',
      a: { 6: [['iron-beans', 'Mashed smooth', 'Canned beans, rinsed, then mashed or blended.', 'Spoon-fed'], ['sv-beans-toast', 'Smeared on toast', 'Mashed beans spread on a toast strip.', 'Finger food']],
        9: [['plate-beans', 'Squashed whole beans', 'Soft beans, each one gently squashed flat.', 'Finger food']],
        12: [['plate-beans', 'Squashed beans', 'Soft beans, squashed or cut in half.', '']] },
      safe: 'Pick low-sodium beans, and rinse them well.' },
    { id: 'lentils', n: 'Lentils', g: 'iron', pic: 'iron-lentils', why: 'Quick to cook, soft, and full of iron.',
      a: { 6: [['iron-lentils', 'Cooked soft and mashed', 'Red lentils simmered until very soft, about 20 minutes, then mashed.', 'Spoon-fed']],
        9: [['iron-lentils', 'Thick and lumpy', 'Cooked a little thicker, mixed with mashed veg.', 'Spoon-fed']],
        12: [['sv-lentil-patty', 'Soft patties', 'Small, soft lentil patties, or in a soft stew.', '']] },
      safe: 'Cook them until they mash easily.' },
    { id: 'tofu', n: 'Tofu', g: 'iron', pic: 'iron-tofu', why: 'Soft, easy to hold, and it brings in soy, a common allergen.',
      a: { 6: [['iron-tofu', 'Long strips', 'Firm tofu cut into finger-size strips. Warm it, or bake it briefly so it’s easier to hold.', 'Finger food'], ['sv-tofu-mash', 'Mashed', 'Soft tofu mashed with a fork, or blended into a purée.', 'Spoon-fed']],
        9: [['al-soy', 'Small cubes', 'Soft cubes {s} can pinch.', 'Finger food']],
        12: [['al-soy', 'Cubes', 'Small cubes, plain or from a family stir-fry.', '']] },
      safe: 'Soy is a common allergen. Offer it at home, and keep it coming once it’s in.' },
    { id: 'turkey', n: 'Turkey', g: 'iron', pic: 'sv-turkey-pieces', why: 'Lean protein with iron. Dark meat stays moister.',
      a: { 6: [['sv-turkey-mash', 'Ground and mixed in', 'Well-cooked ground turkey, crumbled finely and stirred into a mash.', 'Spoon-fed']],
        9: [['sv-turkey-pieces', 'Small moist pieces', 'Tender turkey cut small. Add a little broth if it’s dry.', 'Finger food']],
        12: [['sv-turkey-pieces', 'Small pieces', 'Small, moist pieces from the family meal.', '']] },
      safe: 'Cook it all the way through. Skip deli turkey, which is high in salt.' },
    { id: 'pork', n: 'Pork', g: 'iron', pic: 'sv-pork-shred', why: 'Soft and tender when it’s slow-cooked.',
      a: { 6: [['sv-pork-shred', 'Slow-cooked and shredded', 'Slow-cook until it falls apart, then shred finely and keep it moist.', 'Spoon-fed']],
        9: [['sv-pork-shred', 'Small moist shreds', 'Finely shredded slow-cooked pork.', 'Finger food']],
        12: [['sv-pork-shred', 'Shreds or small pieces', 'Tender pork in shreds or small pieces.', '']] },
      safe: 'Skip ham, bacon and sausage for now. They’re high in salt.' },
    { id: 'whitefish', n: 'White fish', al: ['cod', 'tilapia', 'haddock', 'fish'], g: 'iron', pic: 'sv-cod-flakes', why: 'Mild and flaky. Cod, tilapia and haddock all work the same way.',
      a: { 6: [['sv-cod-flakes', 'Large soft flakes', 'Bake or poach until it flakes, then check every flake for bones.', 'Finger food']],
        9: [['sv-cod-flakes', 'Small flakes', 'Small boneless flakes, or mixed into potato.', 'Finger food']],
        12: [['sv-cod-flakes', 'Flakes', 'Boneless flakes from the family meal.', '']] },
      safe: 'Feel every flake for bones. Fish is a common allergen, so offer it at home and keep it coming.' },
    { id: 'tuna', n: 'Tuna', g: 'iron', pic: 'sv-tuna-flaked', why: 'Easy from a can, and a way to bring in fish.',
      a: { 6: [['sv-tuna-mash', 'Mashed into potato', 'Canned light tuna, drained, mashed into potato or avocado.', 'Spoon-fed']],
        9: [['sv-tuna-flaked', 'Flaked', 'Small flakes, plain or mixed with a little yogurt.', 'Finger food']],
        12: [['sv-tuna-flaked', 'Flaked', 'Small flakes, or in a soft tuna cake.', '']] },
      safe: 'Pick canned light tuna, which is lower in mercury, and limit it to a couple of times a week.' },
    { id: 'shrimp', n: 'Shrimp', al: ['prawn', 'prawns'], g: 'iron', pic: 'sv-shrimp-pieces', why: 'A way to bring in shellfish, a common allergen.',
      a: { 6: [['sv-shrimp-minced', 'Minced very finely', 'Cooked shrimp, minced or blended and stirred into a mash.', 'Spoon-fed']],
        9: [['sv-shrimp-pieces', 'Small pieces', 'Cooked shrimp chopped into small pieces.', 'Finger food']],
        12: [['sv-shrimp-pieces', 'Small pieces', 'Chopped small, never whole.', '']] },
      safe: 'Never whole: it’s springy and the right size to block an airway. Shellfish is a common allergen, so offer it at home.' },
    { id: 'chickpeas', n: 'Chickpeas', al: ['chickpea', 'garbanzo'], g: 'iron', pic: 'sv-chick-flat', why: 'Iron and protein, and the base of hummus.',
      a: { 6: [['sv-chick-mash', 'Mashed smooth', 'Canned chickpeas, rinsed, then mashed or blended smooth.', 'Spoon-fed']],
        9: [['sv-chick-flat', 'Squashed flat', 'Press each soft chickpea flat so {s} can pinch it.', 'Finger food']],
        12: [['sv-chick-flat', 'Squashed', 'Keep squashing them until {s} {chew|chews} well.', '']] },
      safe: 'Whole chickpeas are round and firm. Squash them. Pick low-sodium, and rinse well.' },
    { id: 'nutbutter', n: 'Nut butter', al: ['peanut', 'peanuts', 'peanut butter', 'almond butter', 'nut butter', 'nuts'], g: 'iron', pic: 'nutbutter', why: 'Protein and healthy fats, and a safe way to start nuts.',
      a: { 6: [['sv-nutbutter-oats', 'Thinned, stirred into food', 'Smooth nut butter thinned with water, stirred into oatmeal or yogurt.', 'Spoon-fed']],
        9: [['nutbutter', 'Spread thin on toast', 'Smooth nut butter in a thin layer. Never a lump.', 'Finger food']],
        12: [['nutbutter', 'Spread thin', 'Still spread thin, never by the spoonful.', '']] },
      link: ['See how to start allergens', 'z_allergens'],
      safe: 'Nuts are a common allergen. Offer them at home, and keep them coming once they’re in.' },
    { id: 'oatmeal', n: 'Oatmeal', g: 'grain', pic: 'iron-oats', why: 'An easy breakfast, and a good way to carry other foods in.',
      a: { 6: [['iron-oats', 'Smooth and runny', 'Cook quick oats, then blend or thin with breast milk or formula.', 'Spoon-fed']],
        9: [['rot-oats', 'Thicker, with a swirl', 'Thicker oatmeal, with thinned peanut butter or mashed fruit stirred in.', 'Spoon-fed']],
        12: [['rot-oats', 'Thick oatmeal', 'Regular oatmeal {s} can scoop, with fruit stirred in.', '']] },
      safe: 'Pick plain oats, with no added sugar.' },
    { id: 'rice', n: 'Rice', g: 'grain', pic: 'sv-rice-balls', why: 'Soft and filling. Sticky rice is easiest to pick up.',
      a: { 6: [['sv-rice-balls', 'Pressed into small balls', 'Soft, sticky rice squeezed into balls {s} can grab.', 'Finger food'], ['sv-rice-bowl', 'Soft and mashed', 'Overcooked soft rice, mashed with a little water, breast milk or formula.', 'Spoon-fed']],
        9: [['sv-rice-bowl', 'Soft rice', 'Soft rice, by the spoonful or the handful.', 'Finger food']],
        12: [['sv-rice-bowl', 'Rice with meals', 'Rice from the family meal.', '']] },
      safe: 'Rice can carry arsenic, so mix up the grains and don’t serve rice every day.' },
    { id: 'quinoa', n: 'Quinoa', g: 'grain', pic: 'sv-quinoa', why: 'Protein and iron, and it soaks up flavor.',
      a: { 6: [['sv-quinoa', 'Mixed into a mash', 'Cooked soft, then stirred into a purée or yogurt.', 'Spoon-fed']],
        9: [['sv-quinoa', 'Soft and loose', 'Cooked soft. {S} can scoop it, or pinch a little at a time.', 'Finger food']],
        12: [['sv-quinoa', 'With meals', 'In bowls, patties or family dishes.', '']] },
      safe: 'Rinse before cooking, and cook until soft.' },
    { id: 'cheese', n: 'Cheese', g: 'dairy', pic: 'sv-cheese-shred', why: 'An easy way to add dairy. Mild, soft cheeses work best.',
      a: { 6: [['sv-cheese-shred', 'Finely shredded', 'Mild pasteurized cheese, finely shredded, or melted into eggs.', 'Finger food']],
        9: [['sv-cheese-pieces', 'Very thin slices', 'Thin slices {s} can tear and pick up.', 'Finger food']],
        12: [['sv-cheese-pieces', 'Thin slices', 'Thin slices, or shredded into meals.', '']] },
      safe: 'Skip cubes of hard cheese at first. Pick lower-salt, pasteurized cheese.' },
    { id: 'cottage', n: 'Cottage cheese', g: 'dairy', pic: 'sv-cottage', why: 'Soft and mild, with plenty of protein.',
      a: { 6: [['sv-cottage', 'Plain, by the spoonful', 'Plain small-curd cottage cheese on a preloaded spoon.', 'Spoon-fed']],
        9: [['sv-cottage', 'Plain, or with fruit', 'Plain, or with mashed fruit stirred in.', 'Spoon-fed']],
        12: [['sv-cottage', 'Plain', 'By the spoonful, or as a dip.', '']] },
      safe: 'Pick a lower-salt one.' },
    { id: 'yogurt', n: 'Yogurt', g: 'dairy', pic: 'al-dairy', why: 'A colorful, creamy snack. No cooking needed.',
      a: { 6: [['al-dairy', 'Plain, on a preloaded spoon', 'Plain whole-milk yogurt. Load the spoon and hand it to {o}.', 'Spoon-fed']],
        9: [['sv-yogurt-fruit', 'With fruit stirred in', 'Plain yogurt with mashed berries or banana.', 'Spoon-fed']],
        12: [['sv-yogurt-fruit', 'Plain or with fruit', 'Still plain, with your own fruit for sweetness.', '']] },
      safe: 'Plain and whole milk, with no added sugar. Cow’s milk as a drink waits until 12 months.' },
    { id: 'pasta', n: 'Pasta', g: 'grain', pic: 'opt-pasta', why: 'A family dinner {s} can share, cooked extra soft.',
      a: { 6: [['opt-pasta', 'Big shapes, cooked soft', 'Fusilli or penne, cooked a few minutes past the package time.', 'Finger food']],
        9: [['sv-pasta-small', 'Small shapes', 'Small, soft pasta with a little sauce.', 'Finger food']],
        12: [['sv-pasta-small', 'Family pasta', 'Small shapes, or long pasta cut into short pieces.', '']] },
      safe: 'Cook it soft. Wheat is a common allergen, so offer it at home first.' },
    { id: 'toast', n: 'Toast', al: ['bread'], g: 'grain', pic: 'al-wheat', why: 'A great base for spreads.',
      a: { 6: [['al-wheat', 'Lightly toasted strips', 'Finger-wide strips, toasted just enough to hold their shape.', 'Finger food'], ['nutbutter', 'With a thin spread', 'Mashed avocado, beans, or nut butter spread thin.', 'Finger food']],
        9: [['sv-toast-squares', 'Small squares', 'Small squares with a thin spread.', 'Finger food']],
        12: [['nutbutter', 'Squares or strips', 'With a thin spread.', '']] },
      safe: 'Spread nut butters thin, never in a lump.' },
    { id: 'plum', n: 'Plum', al: ['plums', 'apricot', 'apricots'], g: 'fruit', pic: 'sv-plum-slices', why: 'Sweet and juicy when ripe. Apricots work the same way.',
      a: { 6: [['sv-plum-slices', 'Thick ripe slices', 'Very ripe and peeled, in thick slices, pit out.', 'Finger food']],
        9: [['sv-plum-pieces', 'Small soft pieces', 'Ripe plum in chickpea-size pieces.', 'Finger food']],
        12: [['sv-plum-pieces', 'Small pieces', 'Ripe plum in small pieces. Skin on is fine now.', '']] },
      safe: 'Always take the pit out. Pick fruit soft enough to squish.' },
    { id: 'raisins', n: 'Raisins', al: ['raisin', 'dried fruit', 'prunes'], g: 'fruit', pic: 'sv-raisins-whole', why: 'Sweet, but sticky. Soak and chop them first.',
      a: { 6: [['sv-raisins', 'Minced into food', 'Soak in hot water until plump, mince finely and stir into oatmeal or yogurt.', 'Spoon-fed']],
        9: [['sv-raisins', 'Soaked and chopped, in food', 'Plumped in hot water, chopped small and mixed into food.', 'Spoon-fed']],
        12: [['sv-raisins', 'Chopped', 'Chopped small, mixed into food or a few on their own.', '']] },
      safe: 'Dried fruit is sticky and hard to chew. Keep chopping it until {s} {chew|chews} well.' },
    { id: 'hummus', n: 'Hummus', al: ['tahini', 'sesame'], g: 'iron', pic: 'sv-hummus-toast', why: 'Iron and protein, and a way to bring in sesame, a common allergen.',
      a: { 6: [['sv-hummus-toast', 'Spread thin on toast', 'A thin layer on a toast strip.', 'Finger food'], ['sv-hummus-bowl', 'On a preloaded spoon', 'Plain hummus, a little at a time.', 'Spoon-fed']],
        9: [['sv-hummus-toast', 'On toast or soft veg', 'Spread on toast squares, or on soft-cooked veg.', 'Finger food']],
        12: [['sv-hummus-bowl', 'As a dip', 'With soft veg or toast to dip.', '']] },
      safe: 'It brings in sesame, a common allergen. Pick a lower-salt one.' },
    { id: 'puffs', n: 'Puffs and O-cereal', al: ['puff', 'puffs', 'cereal', 'cheerio', 'cheerios'], g: 'grain', pic: 'sv-puffs', why: 'Good practice for little fingers. Snacks, not a meal.',
      a: { 6: [['sv-puffs', 'Puffs that melt', 'Puffs that dissolve in the mouth, a few at a time.', 'Finger food']],
        9: [['sv-ocereal', 'Plain O-shaped cereal', 'A few pieces at a time, to practice the pinch.', 'Finger food']],
        12: [['sv-ocereal', 'A small handful', 'Plain O-shaped cereal or puffs as a snack.', '']] },
      safe: 'Pick ones with no added sugar.' },
    { id: 'honey', n: 'Honey', g: 'wait', after: 'sometimes', pic: 'sv-honey', why: 'Sweet, but it has to wait.',
      wait: { from: 12, label: '12 months', why: 'It can cause infant botulism, even baked in.' }, inst: ['tx-ban-1', 'Mashed banana', 'Stir into yogurt or oatmeal for sweetness.'],
      no: { 6: 'No honey yet, even baked into food.', 9: 'No honey yet, even baked into food.' },
      a: { 12: [['sv-honey', 'A little stirred in', 'A small drizzle in yogurt or oatmeal. Keep it occasional.', '']] },
      safe: 'Check labels before 12 months: honey turns up in cereals, crackers and baked goods.' },
    { id: 'cowsmilk', n: 'Cow’s milk', al: ['milk', 'cow', 'whole milk'], g: 'wait', after: 'dairy', pic: 'sv-milk-cup', why: 'Fine in cooking now. As a drink, it waits.',
      wait: { from: 12, label: '12 months', why: 'As a drink, it crowds out breast milk or formula.' }, inst: ['iron-oats', 'Milk in cooking', 'Fine now in oatmeal, eggs or pancakes.'],
      no: { 6: 'Not as a drink yet. Fine in cooking.', 9: 'Not as a drink yet. Fine in cooking.' },
      a: { 12: [['sv-milk-cup', 'Whole milk in an open cup', 'Plain whole milk with meals, up to 16–24 oz a day.', '']] },
      safe: 'Pick plain, whole, pasteurized milk. Too much can fill {o} up and crowd out iron-rich food.' },
    { id: 'juice', n: 'Juice', g: 'wait', after: 'sometimes', pic: 'sv-juice', why: 'Mostly sugar, and not needed at any age.',
      wait: { from: 12, label: '12 months', why: 'It’s mostly sugar, and hard on new teeth.' }, inst: ['sv-orange-pieces', 'Whole fruit', 'Soft fruit pieces, and water in a cup.'],
      no: { 6: 'No juice before 12 months.', 9: 'No juice before 12 months.', 12: 'If you offer it: 100% juice, 4 oz a day at most.' },
      a: {} },
    { id: 'popcorn', n: 'Popcorn', g: 'wait', pic: 'sv-popcorn', why: 'One of the top choking risks for little kids.',
      wait: { from: 48, label: 'age 4', why: 'One of the top choking risks for little kids.' }, inst: ['sv-puffs', 'Puffs that melt', 'The same crunch, without the risk.'],
      no: { 6: 'Not yet.', 9: 'Not yet.', 12: 'Not yet. Wait until at least age 4.' },
      a: {} },
    { id: 'nuts', n: 'Whole nuts', al: ['nut', 'nuts', 'almond', 'almonds', 'cashew', 'cashews', 'walnut', 'walnuts', 'pecan'], g: 'wait', pic: 'sv-nuts', why: 'Whole nuts wait until at least age 4.',
      wait: { from: 48, label: 'age 4', why: 'They’re the right size to block an airway.' }, inst: ['nutbutter', 'Smooth nut butter', 'Spread thin or stirred into food. It’s fine now.', 'serve-nutbutter'],
      no: { 6: 'Not yet.', 9: 'Not yet.', 12: 'Not yet.' },
      a: {} },
    { id: 'hotdogs', n: 'Hot dogs', al: ['hot dog', 'hotdog', 'sausage', 'sausages'], g: 'wait', after: 'sometimes', pic: 'sv-hotdog', why: 'Salty, and the classic choking shape when sliced into coins.',
      wait: { from: 12, label: '12 months', why: 'Very salty, and round slices can block an airway.' }, inst: ['sv-chicken-pieces', 'Soft chicken or turkey', 'Small moist pieces, without the salt.'],
      no: { 6: 'Not yet.', 9: 'Not yet.' },
      a: { 12: [['sv-hotdog', 'Quartered lengthwise, then small', 'Cut in quarters lengthwise, then into small pieces. Keep it occasional.', '']] },
      safe: 'Never in round coins, at any age. The same goes for sausages.' }
  ];
  const GROUPS = [['fruit', 'Fruits'], ['veg', 'Vegetables'], ['iron', 'Iron-rich foods'], ['grain', 'Grains'], ['dairy', 'Dairy'], ['sometimes', 'Now and then'], ['wait', 'Not yet']];
  const groupOf = f => (f.wait && f.after && ageMo() >= f.wait.from ? f.after : f.g);
  const bucket = () => { const m = ageMo(); return m >= 12 ? 12 : m >= 9 ? 9 : 6; };
  const AGE_TABS = [['6', '6–8 months'], ['9', '9–11 months'], ['12', '12+ months']];

  // Dec 1 (Yarden's mockup): every food in one grid, with chips to narrow it by kind; foods to wait on stay their own row.
  function servePage() {
    const tile = f => `<button class="fb-food" data-g="${groupOf(f)}" data-name="${esc(f.n.toLowerCase())}" data-al="${esc((f.al || []).join(' '))}" onclick="${go('serve-' + f.id)}"><span>${img(f.pic, '')}</span><b>${F(f.n)}</b></button>`;
    const ok = FOODS.filter(f => groupOf(f) !== 'wait'), wait = FOODS.filter(f => groupOf(f) === 'wait');
    const order = ['fruit', 'veg', 'iron', 'grain', 'dairy', 'sometimes'], list = ok.slice().sort((a, b) => order.indexOf(groupOf(a)) - order.indexOf(groupOf(b)));
    const CH = [['all', 'All'], ['fruit', 'Fruit'], ['veg', 'Veg'], ['iron', 'Iron-rich'], ['grain', 'Grains'], ['dairy', 'Dairy'], ['sometimes', 'Now and then']].filter(([k]) => k === 'all' || ok.some(f => groupOf(f) === k));
    return page(plainHead('How to serve', 'So much to taste.', 'Explore foods and see how to serve them as {s} {grow|grows}.'),
      `<label class="fb-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg><input type="search" placeholder="${esc('Try ‘strawberries’ or ‘hummus’')}" oninput="fbFoodFilter(this.value)" aria-label="${esc(F('Search foods'))}"></label>`
      + `<div class="fb-chips fb-foodchips" role="group" aria-label="${esc(F('Filter foods'))}">${CH.map(([k, t], i) => `<button class="${i ? '' : 'is-on'}" aria-pressed="${!i}" onclick="fbFoodKind('${k}', this)">${F(t)}</button>`).join('')}</div>`
      + `<section class="fb-group fb-allfoods is-open"><div class="fb-rhead"><h2 class="hub-h2" data-kind-title>${F('All foods')}</h2><span class="fb-count" data-kind-count>${F(ok.length + ' foods')}</span></div><div class="fb-foods">${list.map(tile).join('')}</div></section>`
      + (wait.length ? `<section class="fb-group fb-group-wait">${h2('Not yet')}<p class="fb-group-lead">${F('Foods to hold off on, and when they’re OK.')}</p><div class="fb-foods">${wait.map(tile).join('')}</div><button class="fb-showall" onclick="fbShowAll(this)" data-n="" data-wait="${wait.length}">${F('See ' + wait.length + ' foods to wait on')}</button></section>` : '')
      + `<div class="fb-none" hidden></div>`
      + `<div class="fb-serve-tip">${callout('There’s no perfect first food.', 'Start with what your family eats and include iron-rich foods every day.')}</div>`, 'fb-serve');
  }
  window.fbFoodKind = (k, btn) => { const pg = btn.closest('.fb-page'); btn.parentNode.querySelectorAll('button').forEach(b => { const on = b === btn; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
    const inp = pg.querySelector('.fb-search input'); if (inp && inp.value) { inp.value = ''; fbFoodFilter(''); }
    let n = 0; pg.querySelectorAll('.fb-allfoods .fb-food').forEach(b => { b.hidden = k !== 'all' && b.dataset.g !== k; if (!b.hidden) n++; });
    pg.querySelector('[data-kind-title]').textContent = k === 'all' ? F('All foods') : btn.textContent; pg.querySelector('[data-kind-count]').textContent = n + ' foods'; };
  // Nov 30 (Yarden: can the search find the other foods?): foods without their own page still get an answer, by age,
  // with the safety note that matters most for that food. Anything else gets the general rule for {p} age.
  // Sources: AAP (choking prevention; starting solids), CDC (foods and drinks for 6–24 months).
  const MORE = [
  ];
  const GENERAL = ['Soft enough to squash between your fingers, in big pieces to hold, or mashed.', 'Small, soft pieces about the size of a chickpea, or a lumpier mash.', 'Most of what the family eats, cut small and soft.'];
  const moreCard = (t, l6, l9, l12, safe) => { const now = bucket(); const row = (v, label, line) => `<div class="fb-more-r${String(now) === v ? ' is-now' : ''}"><em>${F(label)}</em><span>${F(line)}</span></div>`;
    const nowLine = { 6: l6, 9: l9, 12: l12 }[now] || ''; const notYet = /^Not yet/.test(nowLine);
    return `<section class="fb-more"><div class="fb-more-h"><b>${F(t)}</b>${notYet ? `<span class="fb-more-chip">${F('Not yet for Maya')}</span>` : ''}</div>${row('6', '6–8 months', l6)}${row('9', '9–11 months', l9)}${row('12', '12+ months', l12)}${safe ? `<p>${F(safe)}</p>` : ''}</section>`; };
  window.fbShowAll = btn => { const g = btn.closest('.fb-group'); const open = g.classList.toggle('is-open');
    btn.textContent = open ? 'Show fewer' : (btn.dataset.wait ? 'See ' + btn.dataset.wait + ' foods to wait on' : 'Show all ' + btn.dataset.n); if (!open) g.scrollIntoView({ block: 'start' }); };
  window.fbFoodFilter = q => { q = String(q || '').trim().toLowerCase(); let n = 0;
    document.querySelectorAll('#main .fb-food').forEach(b => { const on = !q || b.dataset.name.includes(q) || new RegExp('\\b' + b.dataset.name + 's?\\b').test(q); const al = (b.dataset.al || '').split(' ').filter(Boolean); const exactMore = MORE.some(([keys]) => keys.includes(q)); const on2 = on || (!exactMore && al.some(a => a.startsWith(q) || (q.length > 3 && q.includes(a)))); b.hidden = !on2; if (on2 && !on) n++; if (on) n++; });
    { const tip = document.querySelector('#main .fb-serve-tip'); if (tip) tip.hidden = !!q; }
    document.querySelectorAll('#main .fb-group').forEach(g => { g.classList.toggle('is-search', !!q); g.hidden = ![...g.querySelectorAll('.fb-food')].some(b => !b.hidden); });
    const none = document.querySelector('#main .fb-none'); if (!none) return;
    if (!q || n) { none.hidden = true; none.innerHTML = ''; return; }
    const hits = q.length < 3 ? [] : MORE.filter(([keys, name]) => keys.some(k => k.includes(q) || (k.length > 3 && q.includes(k))) || name.toLowerCase().includes(q));
    none.hidden = false;
    none.innerHTML = hits.length ? hits.slice(0, 3).map(([, t, a6, a9, a12, safe]) => moreCard(t, a6, a9, a12, safe)).join('')
      : moreCard('Any other food', ...GENERAL, 'Cook hard foods until soft, cut round foods lengthwise, and offer one new food at a time.'); };
  function foodPage(id) {
    const f = FOODS.find(x => x.id === id); if (!f) return null;
    const now = String(bucket());
    const tabs = `<div class="fb-tabs" role="tablist">${AGE_TABS.map(([v, label]) => `<button role="tab" aria-selected="${v === now}" class="${v === now ? 'is-on' : ''}" onclick="fbTab(this,'${v}')">${F(label)}</button>`).join('')}</div>`;
    const PAUSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';
    const waitBox = (isNow, title, line, eyebrow) => `<section class="fb-waitbar"><span>${PAUSE}</span><div><b>${F(title || ((f.wait.what ? f.wait.what + ': not' : 'Not') + ' until ' + f.wait.label))}</b><p>${F(line || f.wait.why)}</p></div></section>`;
    const instInner = f.inst ? `<span class="fb-way-img">${img(f.inst[0], f.inst[1])}</span><div><b>${F(f.inst[1])}</b><p>${F(f.inst[2])}</p></div>` : '';
    const instCard = f.inst ? h2('Try this instead') + `<section class="fb-ways fb-inst">${f.inst[3] ? `<button class="fb-way fb-way-go" onclick="${go(f.inst[3])}">${instInner}<svg class="fb-way-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg></button>` : `<div class="fb-way">${instInner}</div>`}</section>` : '';
    const blocks = AGE_TABS.map(([v]) => { const opts = f.a[v] || []; const none = (f.no || {})[v];
      const body = opts.length
        ? h2(opts.length > 1 ? 'Spoon or fingers?' : 'How to serve it') + `<section class="fb-ways">${opts.map(([src, t, how, label]) => `<div class="fb-way"><span class="fb-way-img">${img(src, t)}</span><div>${label ? `<em>${F(label)}</em>` : ''}<b>${F(t)}</b><p>${F(how)}</p></div></div>`).join('')}</section>`
        : (f.wait && Number(v) < f.wait.from ? waitBox(v === now) : waitBox(v === now, 'Not needed', none)) + instCard;
      const nowLine = opts.length ? (v === now ? `<p class="fb-now">${F('For Maya right now')}</p>` : Number(v) > Number(now) ? `<p class="fb-now">${F('Coming up for Maya')}</p>` : '<p class="fb-now" aria-hidden="true">&nbsp;</p>') : '';
      return `<div data-tab="${v}"${v === now ? '' : ' hidden'}>${nowLine}` + body + `</div>`; }).join('');
    // Whole nuts: there IS a way to serve at every age, so the wait sits above the tabs.
    const waitCard = f.wait && ageMo() < f.wait.from && (f.a[now] || []).length ? waitBox(true, '', '', 'Not yet for Maya') : '';
    const linkRow = f.link ? `<button class="fb-linkrow" onclick="${go(f.link[1])}"><b>${F(f.link[0])}</b><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg></button>` : '';
    const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg>';
    return page(plainHead('How to serve', f.n, f.why),
      waitCard + (f.wait && f.wait.from > 12 && !AGE_TABS.some(([v]) => (f.a[v] || []).length) ? `<div class="fb-tabwrap">${waitBox(true, '', '', 'Not yet for Maya') + instCard}</div>` : `<div class="fb-tabwrap">${tabs}${blocks}</div>`)
      + (f.safe ? `<section class="fd-callout fb-before"><span>${CHECK}</span><div><b>${F('Before you serve')}</b><p>${F(f.safe)}</p>${f.link ? `<button class="fb-inlink" onclick="${go(f.link[1])}">${F(f.link[0])} ›</button>` : ''}</div></section>` : '')
      + (() => { const rs = RECIPES.filter(r => (r.uses || []).includes(f.id)).slice(0, 3); if (!rs.length || f.g === 'wait') return '';
          return h2('More ways to enjoy ' + (f.id === 'nutbutter' ? 'nut butter' : f.n.toLowerCase()) + '.') + `<div class="hub-list fd-plist">${rs.map(r => `<button class="hub-row fd-prow" onclick="${go('recipe-' + r.id)}"><span class="fd-thumb">${img(r.pic, '')}</span><span class="hub-row-copy"><b>${F(r.n)}</b><small>${F(`From ${r.from} months · ${r.time}`)}</small></span><span class="hub-chev" aria-hidden="true">›</span></button>`).join('')}</div>`; })()
      + `<p class="fb-foot">${F('Always sit {o} upright and stay close while {s} {eat|eats}.')}</p>`, 'fb-food-page');
  }

  /* ---------- Simple recipes ---------- */
  // No added salt or sugar, no honey, everything cooked through. Times are hands-on plus cooking.
  const RECIPES = [
    { id: 'pancakes', m: 'b', al: ['egg'], uses: ['banana', 'egg', 'oatmeal'], n: 'Banana oat pancakes', pic: 'rc-pancakes', from: 6, time: '15 min', makes: 'Makes 8',
      why: 'Three ingredients. Little pancakes for little hands.',
      need: ['1 ripe banana', '1 egg', '¼ cup quick oats'],
      pics: ['rs-pan-1', 'rs-pan-2', 'rs-pan-3', 'rs-pan-4'],
      how: ['Mash the banana in a bowl, then add the egg and oats.', 'Whisk into a thick batter.', 'Spoon small rounds into a lightly oiled nonstick pan on medium-low. Cook 2–3 minutes a side, until set all the way through.', 'Cool, then cut into finger-size strips.'],
      serve: 'Strips at 6 months, small pieces from 9.', keep: 'Fridge 3 days, freezer 3 months.' },
    { id: 'lentil', m: 'm', al: [], uses: ['lentils', 'sweetpotato'], n: 'Lentil and sweet potato mash', pic: 'rc-lentil', from: 6, time: '25 min', makes: 'Makes 6',
      why: 'Naturally sweet, full of iron, and easy to make chunkier as {s} {grow|grows}.',
      need: ['¼ cup red lentils, rinsed', '1 small sweet potato, peeled and diced', '1½ cups water'],
      pics: ['rs-lentil-1', 'rs-lentil-2', 'rc-lentil'],
      how: ['Simmer the lentils and sweet potato in the water for about 20 minutes, until very soft.', 'Blend smooth, or mash with a fork for lumps. Thin with a little water if it’s thick.', 'Cool, then offer on a preloaded spoon.'],
      serve: 'Smooth at 6 months, lumpy from 7–8.', keep: 'Fridge 3 days, freezer in an ice cube tray for 3 months.' },
    { id: 'omelet', m: 'b', al: ['egg'], uses: ['egg', 'spinach'], n: 'Spinach omelet strips', pic: 'rc-omelet', from: 6, time: '10 min', makes: 'Makes 1–2',
      why: 'A fluffy omelet cut into easy-to-grab strips.',
      need: ['1 egg', 'A small handful of spinach, finely chopped', 'A little oil or butter'],
      pics: ['rs-omelet-1', 'rs-omelet-2', 'rc-omelet'],
      how: ['Whisk the egg with the chopped spinach.', 'Pour into an oiled pan on medium-low. Cook until set, flip, and cook until no runny egg is left.', 'Cool, then cut into finger-size strips.'],
      serve: 'Strips at 6 months, small pieces from 9.', keep: 'Fridge 2 days.' },
    { id: 'oats', m: 'b', al: ['peanut'], uses: ['oatmeal', 'nutbutter'], n: 'Peanut butter oatmeal', pic: 'rc-oats', from: 6, time: '5 min', makes: 'Makes 1',
      why: 'A cozy breakfast, and an easy way to keep peanut on the menu.',
      need: ['2 tbsp quick oats', '¼ cup water, or the milk {s} already drinks', '1 tsp smooth peanut butter'],
      pics: ['rs-oats-1', 'rs-oats-2', 'rc-oats'],
      how: ['Cook the oats and water for 2–3 minutes, stirring.', 'Stir in the peanut butter until it melts in.', 'Cool. Thin with a little milk if it’s thick.'],
      serve: 'Runny at 6 months, thicker from 8–9.', keep: 'Best made fresh.' },
    { id: 'yogurt', m: 's', al: ['dairy'], uses: ['yogurt', 'strawberry', 'raspberry'], n: 'Berry yogurt swirl', pic: 'rc-yogurt', from: 6, time: '5 min', makes: 'Makes 1',
      why: 'A colorful, creamy snack. No cooking needed.',
      need: ['3 tbsp plain whole-milk yogurt', 'A few ripe strawberries or raspberries'],
      pics: ['rs-yogurt-1', 'rc-yogurt', 'sv-al-yog-spoon'],
      how: ['Mash the berries with a fork.', 'Swirl them into the yogurt.', 'Preload a spoon and let {o} grab it.'],
      serve: 'Smooth at 6 months, with little bits of fruit from 9.', keep: 'Best made fresh.' },
    { id: 'beans', m: 'm', al: ['wheat'], uses: ['beans', 'avocado', 'toast'], n: 'Bean and avocado toast', pic: 'rc-beans', from: 6, time: '5 min', makes: 'Makes 1',
      why: 'Creamy avocado meets mashed beans for a satisfying little lunch.',
      need: ['2 tbsp low-sodium canned black beans, rinsed', '¼ ripe avocado', '1 slice of lower-sodium bread, lightly toasted'],
      pics: ['rs-beans-1', 'rs-beans-2', 'rc-beans'],
      how: ['Mash the beans and avocado together.', 'Spread a thin layer on the toast.', 'Cut into finger-wide strips.'],
      serve: 'Strips at 6 months, small squares from 9.', keep: 'Best made fresh.' },
    { id: 'salmon', m: 'm', al: ['fish', 'egg'], uses: ['salmon', 'potato'], n: 'Salmon and potato cakes', pic: 'rc-salmon', from: 6, time: '45 min', makes: 'Makes 8',
      why: 'Soft fish cakes, and a great use for leftover salmon.',
      need: ['1 small skinless salmon fillet (about 4 oz), or cooked leftovers', '1 medium potato, boiled and mashed', '1 egg'],
      pics: ['rs-salmon-1', 'rs-salmon-2', 'rc-salmon'],
      how: ['Heat the oven to 400°F. Bake the salmon for 12–15 minutes, until it flakes easily (145°F if you have a thermometer). Flake it and check for bones.', 'Mix the salmon, mashed potato and egg.', 'Shape small, flat cakes on a lined tray. Bake at 400°F for 15–18 minutes, until firm.', 'Cool, then cut into strips.'],
      serve: 'Strips at 6 months, small pieces from 9.', keep: 'Fridge 2 days, freezer 2 months.' },
    { id: 'meatballs', m: 'm', al: ['egg'], uses: ['beef', 'zucchini', 'oatmeal'], n: 'Beef and veggie meatballs', pic: 'rc-meatballs', from: 9, time: '30 min', makes: 'Makes 15',
      why: 'Tender, iron-rich and great for making ahead.',
      need: ['½ lb ground beef', '½ cup grated zucchini, squeezed dry', '1 egg', '2 tbsp quick oats'],
      pics: ['rs-meatballs-1', 'rs-meatballs-2', 'rc-meatballs'],
      how: ['Heat the oven to 400°F. Mix the beef, zucchini, egg and oats with your hands.', 'Roll into small balls on a lined tray. Bake at 400°F for 15–20 minutes, until no pink is left inside (160°F if you have a thermometer).', 'Cool, then squash each one flat or cut it into quarters.'],
      serve: 'Squashed flat or quartered, so nothing round is left.', keep: 'Fridge 3 days, freezer 3 months.' },
    { id: 'pasta', m: 'm', al: ['wheat'], uses: ['pasta', 'carrot', 'tomato'], n: 'Veggie tomato pasta', pic: 'rc-pasta', from: 9, time: '20 min', makes: 'Makes 2–3',
      why: 'A family dinner {s} can share, cooked extra soft.',
      need: ['½ cup small pasta shapes', '¼ cup steamed carrot or squash', '2 tbsp plain tomato sauce, no added salt'],
      pics: ['rs-pasta-1', 'rs-pasta-2', 'rc-pasta'],
      how: ['Cook the pasta a couple of minutes longer than the package says.', 'Blend the steamed veg with the tomato sauce.', 'Stir the sauce into the pasta.'],
      serve: 'Small soft shapes. Cut long pasta short.', keep: 'Fridge 3 days.' },
    { id: 'oatfingers', m: 'b', al: [], uses: ['oatmeal', 'banana'], n: 'Baked oat fingers', pic: 'rc-oatfingers', from: 6, time: '30 min', makes: 'Makes 12',
      why: 'Oatmeal you can hold. Just as good warm or cold.',
      need: ['1 cup quick oats', '1 ripe banana', '¾ cup milk (breast milk, formula, or whole milk for baking)'],
      pics: ['rs-oatfingers-1', 'rs-oatfingers-2', 'rc-oatfingers'],
      how: ['Heat the oven to 350°F. Mash the banana, then stir in the oats and milk.', 'Press into a lined dish, about ½ inch thick. Bake at 350°F for 20–25 minutes, until set.', 'Cool, then cut into fingers.'],
      serve: 'Fingers at 6 months, small squares from 9.', keep: 'Fridge 3 days, freezer 2 months.' },
    { id: 'eggybread', m: 'b', al: ['egg', 'wheat', 'dairy'], uses: ['egg', 'toast'], n: 'French toast fingers', pic: 'rc-eggybread', from: 6, time: '10 min', makes: 'Makes 1–2',
      why: 'French toast, made soft and baby-size.',
      need: ['1 egg', '2 tbsp of the milk {s} drinks, or whole milk', '1 slice of lower-sodium bread'],
      pics: ['rs-eggybread-1', 'rs-eggybread-2', 'rc-eggybread'],
      how: ['Whisk the egg and milk in a shallow dish.', 'Soak the bread on both sides, then cook in an oiled pan on medium-low, 2–3 minutes a side, until no wet egg is left.', 'Cool, then cut into finger-wide strips.'],
      serve: 'Strips at 6 months, small squares from 9.', keep: 'Best fresh. Freezer 1 month.' },
    { id: 'tofuscramble', m: 'b', al: ['soy'], uses: ['tofu', 'spinach'], n: 'Tofu and spinach scramble', pic: 'rc-tofuscramble', from: 6, time: '10 min', makes: 'Makes 2',
      why: 'A quick, egg-free scramble, and an easy way to serve soy.',
      need: ['¼ block firm tofu', 'A handful of spinach, finely chopped', '1 tsp olive oil'],
      pics: ['rs-tofu-1', 'rs-tofu-2', 'rc-tofuscramble'],
      how: ['Crumble the tofu with a fork.', 'Stir it with the spinach in a warm, oiled pan for 3–4 minutes, until the spinach wilts.', 'Cool. Serve soft crumbles, or press them into small clumps.'],
      serve: 'Soft clumps at 6 months, crumbles from 9.', keep: 'Fridge 2 days.' },
    { id: 'eggbites', m: 's', al: ['egg', 'dairy'], uses: ['egg', 'broccoli', 'cheese'], n: 'Broccoli and cheese egg bites', pic: 'rc-eggbites', from: 6, time: '25 min', makes: 'Makes 12',
      why: 'Make a batch on Sunday, and thank yourself all week.',
      need: ['4 eggs', '½ cup steamed broccoli, finely chopped', '¼ cup shredded low-salt cheese, like Swiss or mozzarella'],
      pics: ['rs-eggbites-1', 'rs-eggbites-2', 'rc-eggbites'],
      how: ['Heat the oven to 350°F. Whisk the eggs, then stir in the broccoli and cheese.', 'Fill a greased mini muffin pan two-thirds full. Bake at 350°F for 12–15 minutes, until set in the middle.', 'Cool, then cut in half.'],
      serve: 'Halved at 6 months, small pieces from 9.', keep: 'Fridge 3 days, freezer 2 months.' },
    { id: 'fritters', m: 'm', al: ['egg', 'wheat'], uses: ['zucchini', 'peas'], n: 'Zucchini and pea fritters', pic: 'rc-fritters', from: 6, time: '25 min', makes: 'Makes 10',
      why: 'Soft fritters packed with greens.',
      need: ['1 small zucchini, grated and squeezed dry', '½ cup peas, cooked and mashed', '1 egg', '¼ cup flour'],
      pics: ['rs-fritters-1', 'rs-fritters-2', 'rc-fritters'],
      how: ['Mix the zucchini, peas, egg and flour into a thick batter.', 'Cook spoonfuls in an oiled pan on medium-low, 3 minutes a side, until cooked through.', 'Cool, then cut into strips.'],
      serve: 'Strips at 6 months, small pieces from 9.', keep: 'Fridge 3 days, freezer 2 months.' },
    { id: 'shrimprice', m: 'm', al: ['shellfish', 'egg'], uses: ['shrimp', 'rice', 'peas', 'carrot'], n: 'Shrimp and veggie fried rice', pic: 'rc-shrimprice', from: 9, time: '15 min', makes: 'Makes 2–3',
      why: 'Turn leftover rice into a quick dinner, with shellfish in the mix.',
      need: ['1 cup cooked rice', '4 cooked shrimp, minced finely', '¼ cup peas and diced carrot, cooked soft', '1 egg'],
      pics: ['rs-shrimprice-1', 'rs-shrimprice-2', 'rc-shrimprice'],
      how: ['Warm the rice and veg in an oiled pan. Push to one side and scramble the egg until fully cooked.', 'Stir in the minced shrimp until hot. Skip soy sauce, which is very salty.', 'Cool, then press into small clumps {s} can pick up.'],
      serve: 'Small clumps from 9 months.', keep: 'Fridge 1 day. Cool and chill rice quickly.' },
    { id: 'chili', m: 'm', al: [], uses: ['beans', 'tomato', 'sweetpotato'], n: 'Mild bean chili', pic: 'rc-chili', from: 9, time: '30 min', makes: 'Serves 4',
      why: 'Mild for {o}. Spice up your own bowl at the table.',
      need: ['1 can low-sodium black or kidney beans, rinsed', '1 can no-salt diced tomatoes', '1 small sweet potato, diced', '½ tsp mild paprika or cumin'],
      pics: ['rs-chili-1', 'rc-chili', 'rs-chili-3'],
      how: ['Simmer everything with ½ cup water for 20–25 minutes, until the sweet potato is very soft.', 'Take out {p} portion, then season the rest for the grown-ups.', 'Mash {p} portion, with the beans squashed flat.'],
      serve: 'Mashed at 9 months. Keep squashing beans until {s} {chew|chews} well.', keep: 'Fridge 3 days, freezer 3 months.' },
    { id: 'stew', m: 'm', al: [], uses: ['chicken', 'carrot', 'potato'], n: 'Slow-cooker chicken stew', pic: 'rc-stew', from: 9, time: '15 min + 6 hr', makes: 'Serves 4',
      why: 'Let the slow cooker do the work. Tender chicken for everyone.',
      need: ['1 lb boneless chicken thighs', '2 carrots, chopped', '2 potatoes, chopped', '1 cup water or no-salt-added broth'],
      pics: ['rs-stew-1', 'rs-stew-2', 'rs-stew-3'],
      how: ['Put everything in a slow cooker. Cook on low for 6 hours, until the chicken falls apart (165°F if you have a thermometer).', 'Take out {p} portion before you add salt, and shred the chicken finely.', 'Mash the veg, or cut it into small soft pieces.'],
      serve: 'Shredded and mashed at 9 months, small pieces from 12.', keep: 'Fridge 3 days, freezer 3 months.' },
    { id: 'cottagepie', m: 'm', al: ['dairy'], uses: ['beef', 'carrot', 'potato', 'lentils'], n: 'Mini cottage pie', pic: 'rc-cottagepie', from: 9, time: '40 min', makes: 'Serves 4',
      why: 'Cozy, iron-rich comfort food in a baby-size portion.',
      need: ['½ lb ground beef, or 1 cup cooked lentils', '1 carrot, finely diced', '2 potatoes, boiled and mashed with a little milk', '2 tbsp no-salt tomato sauce'],
      pics: ['rs-cottagepie-0', 'rs-cottagepie-1', 'rs-cottagepie-2', 'rc-cottagepie'],
      how: ['Heat the oven to 400°F. Cook the beef in fine crumbles until no pink is left (160°F if you have a thermometer).', 'Add the carrot, tomato sauce and a splash of water. Simmer for 10 minutes.', 'Spoon into a dish and top with the mashed potato. Bake at 400°F for 15 minutes.', 'Cool, and serve by the spoonful.'],
      serve: 'Spoonfuls at 9 months, or let {o} scoop with {p} hands.', keep: 'Fridge 3 days, freezer 3 months.' },
    { id: 'muffins', m: 's', al: ['tree nuts', 'egg'], uses: ['banana', 'nutbutter', 'oatmeal'], n: 'Banana almond muffins', pic: 'rc-muffins', from: 6, time: '30 min', makes: 'Makes 12',
      why: 'Sweet from the banana alone. No sugar needed.',
      need: ['2 ripe bananas', '1 egg', '2 tbsp smooth almond butter', '1 cup quick oats'],
      pics: ['rs-muffins-1', 'rs-muffins-2', 'rc-muffins'],
      how: ['Heat the oven to 350°F. Mash the bananas, then mix in the egg, almond butter and oats.', 'Fill a greased mini muffin pan. Bake at 350°F for 15–18 minutes, until a toothpick comes out clean.', 'Cool, then cut in half.'],
      serve: 'Halved at 6 months, small pieces from 9.', keep: 'Fridge 3 days, freezer 3 months.' },
    { id: 'tahinibites', m: 's', al: ['sesame'], uses: ['oatmeal', 'banana', 'hummus'], n: 'Tahini oat bites', pic: 'rc-tahinibites', from: 6, time: '25 min', makes: 'Makes 12',
      why: 'Soft bites with sesame in every one.',
      need: ['1 cup quick oats', '1 ripe banana', '1 tbsp tahini', '¼ cup unsweetened applesauce'],
      pics: ['rs-tahini-1', 'rs-tahini-2', 'rc-tahinibites'],
      how: ['Heat the oven to 350°F. Mash the banana with the tahini and applesauce, then stir in the oats.', 'Press into finger-size bars on a lined tray. Bake at 350°F for 15 minutes, until set.', 'Cool before serving.'],
      serve: 'Bars at 6 months, small pieces from 9.', keep: 'Fridge 4 days, freezer 2 months.' }
  ];
  // Dec 1 (Yarden's 3-screen mockup): the recipe library ("Little meals"), the recipe page, and Cook with me.
  // For each recipe: its ingredients as picture tiles (key|amount and name|how it's prepped), a short title for
  // each step (used in Cook with me), and which ingredients each step uses.
  const RX = {
    pancakes: { ing: ['banana|1 ripe banana', 'egg|1 egg', 'oats|¼ cup quick oats'], t: ['Mash, then add egg and oats', 'Whisk it together', 'Cook the pancakes', 'Cool and cut'], use: [[0, 1, 2], [], [], []] },
    lentil: { ing: ['lentils|¼ cup red lentils|rinsed', 'sweetpotato|1 small sweet potato|peeled and diced', 'water|1½ cups water'], t: ['Simmer until soft', 'Blend or mash', 'Cool and serve'], use: [[0, 1, 2], [], []] },
    omelet: { ing: ['egg|1 egg', 'spinach|A small handful of spinach|finely chopped', 'oil|A little oil or butter'], t: ['Whisk egg and spinach', 'Cook it through', 'Cool and cut'], use: [[0, 1], [2], []] },
    oats: { ing: ['oats|2 tbsp quick oats', 'water|¼ cup water|or the milk {s} already drinks', 'peanutbutter|1 tsp smooth peanut butter'], t: ['Cook the oats', 'Stir in the peanut butter', 'Cool and thin'], use: [[0, 1], [2], []] },
    yogurt: { ing: ['yogurt|3 tbsp plain whole-milk yogurt', 'berries|A few ripe strawberries or raspberries'], t: ['Mash the berries', 'Swirl into the yogurt', 'Preload a spoon'], use: [[1], [0], []] },
    beans: { ing: ['beans|2 tbsp black beans|low-sodium canned, rinsed', 'avocado|¼ ripe avocado', 'bread|1 slice of bread|lower-sodium, lightly toasted'], t: ['Mash beans and avocado', 'Spread on the toast', 'Cut into strips'], use: [[0, 1], [2], []] },
    salmon: { ing: ['salmon|1 small salmon fillet|about 4 oz, or cooked leftovers', 'potato|1 medium potato|boiled and mashed', 'egg|1 egg'], t: ['Bake the salmon', 'Mix it together', 'Shape and bake', 'Cool and cut'], use: [[0], [0, 1, 2], [], []] },
    meatballs: { ing: ['beef|½ lb ground beef', 'zucchini|½ cup grated zucchini|squeezed dry', 'egg|1 egg', 'oats|2 tbsp quick oats'], t: ['Mix with your hands', 'Roll and bake', 'Cool and squash'], use: [[0, 1, 2, 3], [], []] },
    pasta: { ing: ['pasta|½ cup small pasta shapes', 'carrot|¼ cup steamed carrot or squash', 'tomatosauce|2 tbsp plain tomato sauce|no added salt'], t: ['Cook the pasta soft', 'Blend the sauce', 'Stir it together'], use: [[0], [1, 2], []] },
    oatfingers: { ing: ['oats|1 cup quick oats', 'banana|1 ripe banana', 'milk|¾ cup milk|breast milk, formula or whole'], t: ['Mix the batter', 'Press and bake', 'Cool and cut'], use: [[0, 1, 2], [], []] },
    eggybread: { ing: ['egg|1 egg', 'milk|2 tbsp milk|the milk {s} drinks, or whole', 'bread|1 slice of bread|lower-sodium'], t: ['Whisk egg and milk', 'Soak and cook', 'Cool and cut'], use: [[0, 1], [2], []] },
    tofuscramble: { ing: ['tofu|¼ block firm tofu', 'spinach|A handful of spinach|finely chopped', 'oil|1 tsp olive oil'], t: ['Crumble the tofu', 'Cook with the spinach', 'Cool and serve'], use: [[0], [1, 2], []] },
    eggbites: { ing: ['egg|4 eggs', 'broccoli|½ cup steamed broccoli|finely chopped', 'cheese|¼ cup shredded cheese|low-salt, like Swiss'], t: ['Mix the eggs', 'Fill and bake', 'Cool and halve'], use: [[0, 1, 2], [], []] },
    fritters: { ing: ['zucchini|1 small zucchini|grated and squeezed dry', 'peas|½ cup peas|cooked and mashed', 'egg|1 egg', 'flour|¼ cup flour'], t: ['Mix the batter', 'Cook the fritters', 'Cool and cut'], use: [[0, 1, 2, 3], [], []] },
    shrimprice: { ing: ['rice|1 cup cooked rice', 'shrimp|4 cooked shrimp|minced finely', 'peas|¼ cup peas and diced carrot|cooked soft', 'egg|1 egg'], t: ['Warm the rice, scramble the egg', 'Stir in the shrimp', 'Cool and clump'], use: [[0, 2, 3], [1], []] },
    chili: { ing: ['beans|1 can black or kidney beans|low-sodium, rinsed', 'tomatoes|1 can diced tomatoes|no salt added', 'sweetpotato|1 small sweet potato|diced', 'paprika|½ tsp mild paprika or cumin'], t: ['Simmer it all', 'Take out {p} portion', 'Mash {p} portion'], use: [[0, 1, 2, 3], [], []] },
    stew: { ing: ['chicken|1 lb boneless chicken thighs', 'carrot|2 carrots|chopped', 'potato|2 potatoes|chopped', 'broth|1 cup water or broth|no salt added'], t: ['Slow-cook it', 'Take out {p} portion', 'Mash or cut small'], use: [[0, 1, 2, 3], [], []] },
    cottagepie: { ing: ['beef|½ lb ground beef|or 1 cup cooked lentils', 'carrot|1 carrot|finely diced', 'potato|2 potatoes|mashed with a little milk', 'tomatosauce|2 tbsp tomato sauce|no salt added'], t: ['Brown the beef', 'Add the veg and simmer', 'Top and bake', 'Cool and serve'], use: [[0], [1, 3], [2], []] },
    muffins: { ing: ['banana|2 ripe bananas', 'egg|1 egg', 'almondbutter|2 tbsp smooth almond butter', 'oats|1 cup quick oats'], t: ['Mix the batter', 'Fill and bake', 'Cool and halve'], use: [[0, 1, 2, 3], [], []] },
    tahinibites: { ing: ['oats|1 cup quick oats', 'banana|1 ripe banana', 'tahini|1 tbsp tahini', 'applesauce|¼ cup applesauce|unsweetened'], t: ['Mix it together', 'Press into bars and bake', 'Cool and serve'], use: [[0, 1, 2, 3], [], []] }
  };
  const ingOf = r => (RX[r.id] ? RX[r.id].ing : []).map(s => { const [k, q, d] = s.split('|'); return { k, q, d: d || '' }; });
  const ingImg = k => `<img src="assets/feeding/ing-${k}.jpg?v=1" alt="" loading="lazy">`;
  const I = {
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    fork: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3v7a2 2 0 0 0 2 2v9M10 3v7a2 2 0 0 1-2 2M8 3v6"/><path d="M17 21V3c-2 1.5-3 4-3 7v3h3"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 6 6 6-6 6"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8.8v6.4l5-3.2z" fill="currentColor"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M5 10h14M9 6.5v1M9 13.5v2"/></svg>',
    heat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 3 4 4.5 4 9a4 4 0 0 1-8 0c0-2 1-3 1.5-4 .5 1.5 1.5 2 2.5 2-.5-3 0-5 0-7z"/></svg>',
    oven: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M3.5 8.5h17"/><rect x="7" y="11.5" width="10" height="6" rx="1"/><path d="M7 6h.01M10 6h.01"/></svg>',
    drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5c3.5 4.2 5.5 7.5 5.5 10.5a5.5 5.5 0 0 1-11 0c0-3 2-6.3 5.5-10.5z"/></svg>',
    snow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    spark: '<svg viewBox="0 0 40 30" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" aria-hidden="true"><path d="M6 4l3 9M17 2l-4 12M24 20l12-3"/></svg>'
  };
  const tipBox = (t, x) => `<section class="fb-tipbox"><b>${F(t)}</b><p>${F(x)}</p></section>`;
  const babyLine = () => { const m = Math.floor(ageMo()), age = typeof topicAge === 'function' ? topicAge(FCAT) : `${m} month${m === 1 ? '' : 's'}`; return 'For Maya · ' + age; };
  function recipesPage() {
    const m = ageMo();
    const meta = r => `${I.clock}<span>${F(r.time)}</span>${r.from > m ? `<em>${F('From ' + r.from + ' months')}</em>` : ''}`;
    const card = (r, extra) => `<button class="fb-lm-card${extra ? ' fb-extra' : ''}" data-q="${esc((r.n + ' ' + r.need.join(' ')).toLowerCase())}" onclick="${go('recipe-' + r.id)}"><span class="fb-lm-ph">${img(r.pic, '')}</span><span class="fb-lm-tx"><b>${F(r.n)}</b><span class="fb-lm-row"><small>${meta(r)}</small><i>${I.chev}</i></span></span></button>`;
    const MEALS = [['b', 'Breakfast'], ['m', 'Lunch & dinner'], ['s', 'Snacks']];
    const chips = `<div class="fb-chips fb-lm-chips" role="group" aria-label="${esc(F('Filter recipes'))}">${[['all', 'All']].concat(MEALS).map(([k, t], i) => `<button class="${i ? '' : 'is-on'}" aria-pressed="${!i}" onclick="fbRcFilter('${k}', this)">${F(t)}</button>`).join('')}</div>`;
    const favIds = (m < 9 ? ['pancakes', 'omelet', 'yogurt'] : ['meatballs', 'eggbites', 'shrimprice']).map(id => RECIPES.find(r => r.id === id)).filter(Boolean);
    const [f0, ...fRest] = favIds;
    const fav = f0 ? `<section class="fb-lm-fav" data-fav>${h2('Our favorites right now')}<button class="fb-lm-feat" data-q="${esc((f0.n + ' ' + f0.need.join(' ')).toLowerCase())}" onclick="${go('recipe-' + f0.id)}"><span class="fb-lm-ph">${img(f0.pic, '')}</span><span class="fb-lm-tx"><b>${F(f0.n)}</b><span class="fb-lm-row"><small>${I.clock}<span>${F(f0.time)}</span><span class="fb-lm-dot"></span>${I.fork}<span>${F(f0.need.length + ' ingredients')}</span></small><i>${I.chev}</i></span></span></button>`
      + `<div class="fb-lm-grid">${fRest.map(r => card(r)).join('')}</div></section>` : '';
    const groups = MEALS.map(([k, label]) => {
      const isFav = r => favIds.includes(r);
      const list = RECIPES.filter(r => r.m === k).sort((a, b) => (a.from > m) - (b.from > m) || isFav(a) - isFav(b));
      return `<section class="fb-group fb-rgroup" data-meal="${k}"><div class="fb-rhead">${h2(label)}${list.length > 2 ? `<button class="fb-seeall" onclick="fbRcAll(this)">${F('See all')} ›</button>` : ''}</div>`
        + `<div class="fb-lm-grid">${list.map((r, i) => card(r, i >= 2)).join('')}</div></section>`; }).join('');
    const top = `<header class="fb-lm-head"><h1>${F('Little meals')}<span class="fb-lm-spark">${I.spark}</span></h1><p class="fb-lm-for">${F(babyLine())}</p><p>${F('Simple, nutritious recipes for this stage.')}</p></header>`;
    const search = `<label class="fb-lm-search">${I.search}<input type="search" placeholder="${esc(F('Search recipes'))}" aria-label="${esc(F('Search recipes'))}" oninput="fbRcSearch(this)"></label>`;
    return page(top, search + chips + fav + groups + `<p class="fb-lm-none" hidden>${F('No recipes match. Try a food, like banana or egg.')}</p>`
      + tipBox('Good for every recipe', 'No added salt, sugar or honey. Let food cool before serving.'), 'fb-recipes fb-lm');
  }
  window.fbRcFilter = (k, btn) => { const pg = btn.closest('.fb-page'); btn.parentNode.querySelectorAll('button').forEach(b => { const on = b === btn; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
    const fav = pg.querySelector('[data-fav]'); if (fav) fav.hidden = k !== 'all';
    pg.querySelectorAll('.fb-rgroup').forEach(g => { g.hidden = k !== 'all' && g.dataset.meal !== k; if (k !== 'all' && !g.hidden) g.classList.add('is-open'); }); };
  window.fbRcAll = btn => { const g = btn.closest('.fb-rgroup'); const open = g.classList.toggle('is-open'); btn.innerHTML = F(open ? 'Show fewer' : 'See all') + (open ? '' : ' ›'); };
  // Typing searches every recipe by name and ingredient; matches show in their meal, with nothing tucked behind See all.
  window.fbRcSearch = inp => {
    const pg = inp.closest('.fb-page'), q = inp.value.trim().toLowerCase();
    pg.classList.toggle('is-searching', !!q);
    const chips = pg.querySelector('.fb-lm-chips'), fav = pg.querySelector('[data-fav]');
    if (chips) chips.hidden = !!q; if (fav) fav.hidden = !!q;
    let any = 0;
    pg.querySelectorAll('.fb-rgroup').forEach(g => { let n = 0;
      g.querySelectorAll('.fb-lm-card').forEach(c => { const hit = !q || c.dataset.q.includes(q); c.hidden = !hit; n += hit; });
      g.hidden = !n; any += n; });
    if (!q) { const on = chips && chips.querySelector('.is-on'); pg.querySelectorAll('.fb-rgroup').forEach(g => g.querySelectorAll('.fb-lm-card').forEach(c => c.hidden = false)); if (on) on.click(); }
    const none = pg.querySelector('.fb-lm-none'); if (none) none.hidden = !q || any > 0;
  };
  const alText = r => { const al = r.al && r.al.length ? r.al.join(', ').replace(/, ([^,]*)$/, ' and $1') : ''; return al ? `Contains ${al} · Try ${r.al.length > 1 ? 'each' : al} on its own first` : ''; };
  // Dec 1 (Yarden): how to serve each recipe at this baby's age, with the next change. [from month, how, short name for the next step]
  const SV = {
    pancakes: [[6, 'Finger-size strips {s} can hold.', 'Small pieces'], [9, 'Small pieces {s} can pick up.']],
    lentil: [[6, 'Smooth, on a preloaded spoon.', 'A little lumpier'], [7, 'A little lumpy, mashed with a fork.']],
    omelet: [[6, 'Finger-size strips {s} can hold.', 'Small pieces'], [9, 'Small pieces {s} can pick up.']],
    oats: [[6, 'Runny, on a preloaded spoon.', 'Thicker'], [8, 'Thicker, for {o} to scoop.']],
    yogurt: [[6, 'Smooth, on a preloaded spoon.', 'With little bits of fruit'], [9, 'With little bits of soft fruit stirred in.']],
    beans: [[6, 'Finger-wide toast strips {s} can hold.', 'Small squares'], [9, 'Small squares {s} can pick up.']],
    salmon: [[6, 'Finger-size strips {s} can hold.', 'Small pieces'], [9, 'Small pieces {s} can pick up.']],
    meatballs: [[9, 'Squashed flat or cut into quarters, so nothing round is left.']],
    pasta: [[9, 'Small, soft shapes. Cut long pasta short.']],
    oatfingers: [[6, 'Soft fingers {s} can hold.', 'Small squares'], [9, 'Small squares {s} can pick up.']],
    eggybread: [[6, 'Finger-wide strips {s} can hold.', 'Small squares'], [9, 'Small squares {s} can pick up.']],
    tofuscramble: [[6, 'Soft clumps {s} can grab.', 'Crumbles'], [9, 'Crumbles {s} can pick up.']],
    eggbites: [[6, 'Halved, for {o} to hold.', 'Small pieces'], [9, 'Small pieces {s} can pick up.']],
    fritters: [[6, 'Finger-size strips {s} can hold.', 'Small pieces'], [9, 'Small pieces {s} can pick up.']],
    shrimprice: [[9, 'Small, soft clumps {s} can pick up.']],
    chili: [[9, 'Mashed, with the beans squashed flat until {s} {chew|chews} well.']],
    stew: [[9, 'Shredded and mashed.', 'Small, soft pieces'], [12, 'Small, soft pieces {s} can pick up.']],
    cottagepie: [[9, 'By the spoonful, or let {o} scoop with {p} hands.']],
    muffins: [[6, 'Halved, for {o} to hold.', 'Small pieces'], [9, 'Small pieces {s} can pick up.']],
    tahinibites: [[6, 'Finger-size bars {s} can hold.', 'Small pieces'], [9, 'Small pieces {s} can pick up.']]
  };
  const serveFor = (r, m) => { const b = SV[r.id]; if (!b) return r.serve;
    if (m < b[0][0]) return b[0][1]; // the heading already says 'From N months'
    let i = 0; b.forEach((x, j) => { if (m >= x[0]) i = j; });
    const next = b[i + 1]; return b[i][1] + (next ? ` ${b[i][2]} from ${next[0]} months.` : ''); };
  // The recipe: photo, name, time and how many it makes; how it fits this baby; what's in it; the steps; Cook with me.
  function recipePage(id) {
    const r = RECIPES.find(x => x.id === id); if (!r) return null;
    const m = ageMo(), ing = ingOf(r), al = alText(r);
    const forLine = r.from > m ? `From ${r.from} months` : babyLine();
    const keep = r.keep.replace(/\.$/, '').split(/, /).map((s, i) => i ? s.charAt(0).toUpperCase() + s.slice(1) : s);
    return page(`<header class="fb-rp-head"><figure>${img(r.pic, r.n)}</figure><h1>${F(r.n)}</h1><p class="fb-rp-meta"><span class="fb-rp-mrow"><span class="fb-rp-mi">${I.clock}${F(r.time)}</span><span class="fb-rp-mi">${I.fork}${F(r.makes)}</span>${/freezer/i.test(r.keep) ? `<span class="fb-rp-mi">${I.snow}${F('Freezes well')}</span>` : ''}</span></p></header>`,
      `<section class="fb-rp-serve"><span class="fb-rp-sph"><img src="assets/feeding/rv-${r.id}.jpg?v=1" alt="" loading="lazy"></span><div><b>${F(forLine)}</b><p>${F(serveFor(r, m))}</p></div></section>`
      + (al ? `<p class="fb-rp-al">${I.drop}<span>${F(al)}</span></p>` : '')
      + h2('Ingredients') + `<div class="fb-rp-ing fb-rp-ing2" style="--n:${Math.min(ing.length, 4)}">${ing.map(x => `<div>${ingImg(x.k)}<b>${F(x.q)}</b>${x.d ? `<small>${F(x.d)}</small>` : ''}</div>`).join('')}</div>`
      // Dec 1 (Yarden): the full instruction for every step, so the page works without Cook with me.
      + `<div class="fb-rp-sh">${h2('Steps')}<button class="fb-rp-cookpill" onclick="fbCookOpen('${r.id}')">${I.play}<span>${F('Cook with me')}</span></button></div>`
      // Heating the oven is said once, above the steps, so the first step reads as short as the others.
      + (() => { const pre = /^Heat the oven to (\d+°F)\.\s*/.exec(r.how[0]); const how = pre ? [r.how[0].slice(pre[0].length)].concat(r.how.slice(1)) : r.how;
          return `<ol class="fb-rp-steps">${pre ? `<li class="fb-rp-pre">${I.oven}<span>${F('Heat the oven to ' + pre[1] + ' first.')}</span></li>` : ''}${how.map((t, i) => `<li><i>${i + 1}</i><span>${String(t).split(/(?<=\.)\s+(?=[A-Z])/).map(x => `<span class="fb-rp-l">${F(x)}</span>`).join('')}</span></li>`).join('')}</ol>`; })()
      + `<p class="fb-rp-store">${I.box}<span><b>${F('Store:')}</b> ${keep.map(F).join(' · ')}</span></p>`, 'fb-recipe fb-rp');
  }

  /* ---------- Recipes redesign (weaning-and-recipes brief, Dec 9): library and recipe page in the Feeding subpage pattern ---------- */
  const v3ok = tpl => !!(window.FV3_TPL && window.FV3_TPL[tpl]);
  const v3wrap = (tpl, body) => `<div class="quiet-category hub-page hub-detail fv3-page" data-overview="${FCAT}" style="${typeof yearTheme === 'function' ? yearTheme(FCAT) : ''}">${typeof detailPageTop === 'function' ? detailPageTop(FCAT) : ''}<div class="fv3 fv3-${tpl}" data-tpl="${tpl}">${body}</div></div>`;
  const icR = {
    clk: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    fork: '<svg viewBox="0 0 24 24"><path d="M6 3v7a2 2 0 0 0 2 2v9M10 3v7a2 2 0 0 1-2 2M8 3v6"/><path d="M17 21V3c-2 1.5-3 4-3 7v3h3"/></svg>',
    snow: '<svg viewBox="0 0 24 24"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/></svg>',
    oven: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M3.5 8.5h17"/><rect x="7" y="11.5" width="10" height="6" rx="1"/></svg>',
    egg: '<svg viewBox="0 0 24 24"><path d="M12 3c3.5 0 6.5 6 6.5 10.5a6.5 6.5 0 0 1-13 0C5.5 9 8.5 3 12 3z"/></svg>',
    play: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M10 8.8v6.4l5-3.2z" fill="#fff"/></svg>',
    srch: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>' };
  const MEAL = { b: 'Breakfast', m: 'Lunch and dinner', s: 'Snacks' };
  const freezes = r => /freezer/i.test(r.keep || '');
  const meta2 = (r, frz) => `<div class="x-mt"><i>${icR.clk}${F(r.time)}</i><i>${icR.fork}${F(r.makes)}</i>${frz && freezes(r) ? `<i>${icR.snow}${F('Freezes well')}</i>` : ''}</div>`;
  const pickFor = m => RECIPES.find(r => r.id === (m < 9 ? 'pancakes' : 'meatballs'));
  function recipesPage2() {
    const m = ageMo(), f0 = pickFor(m);
    const q = r => esc((r.n + ' ' + r.need.join(' ')).toLowerCase());
    const tile = (r, extra) => `<div role="button" tabindex="0" class="${extra ? 'rc-x' : ''}"${extra ? ' style="display:none"' : ''} data-q="${q(r)}" onclick="${go('recipe-' + r.id)}">${img(r.pic, '')}<div><b>${F(r.n)}</b><span>${F(r.from > m ? 'From ' + r.from + ' months · ' + r.time : r.time)}</span></div></div>`;
    const groups = Object.keys(MEAL).map(k => { const list = RECIPES.filter(r => r.m === k && r !== f0).sort((a, b) => (a.from > m) - (b.from > m));
      return `<section class="rc-g" data-meal="${k}"><div class="x-grp">${F(MEAL[k])}${list.length > 2 ? `<a role="button" tabindex="0" onclick="fbRc2All(this)">${F('See all')}</a>` : ''}</div><div class="x-g2">${list.map((r, i) => tile(r, i >= 2)).join('')}</div></section>`; }).join('');
    return v3wrap('rc_lib', `<div class="x-k">${F('Little meals')}</div><h1>${F('What shall we try next?')}</h1><p class="x-lead">${F('Simple recipes, cut right for {p} age.')}</p>`
      + `<label class="x-srch">${icR.srch}<input type="search" placeholder="${esc(F('Try “banana” or “egg”'))}" aria-label="${esc(F('Search recipes'))}" oninput="fbRc2Search(this)" style="border:0;outline:0;background:transparent;font:inherit;color:#3c3346;flex:1;min-width:0"></label>`
      + `<div class="x-chp" role="group" aria-label="${esc(F('Filter recipes'))}">${[['all', 'All'], ['b', 'Breakfast'], ['m', 'Lunch & dinner'], ['s', 'Snacks']].map(([k, t], i) => `<span role="button" tabindex="0" class="${i ? '' : 'x-on'}" aria-pressed="${!i}" onclick="fbRc2Filter('${k}',this)">${F(t)}</span>`).join('')}</div>`
      + (f0 ? `<div class="x-cmpc rc-pick" style="margin-top:14px" role="button" tabindex="0" onclick="${go('recipe-' + f0.id)}"><div class="x-ft">${img(f0.pic, '')}<div><small>${F('Our pick for Maya').toUpperCase()}</small><b>${F(f0.n)}</b><span>${F(f0.why)}</span>${meta2(f0)}</div></div></div>` : '')
      + groups + `<p class="rc-none" hidden style="margin:18px 4px;color:#6d5a62">${F('No recipes match. Try a food, like banana or egg.')}</p>`
      + `<div class="x-gtk x-gkb" style="margin-top:20px"><small>GOOD FOR EVERY RECIPE</small><b>${F('No added salt, sugar or honey.')}</b><span>${F('And let it cool before it goes on {p} tray.')}</span></div>`);
  }
  window.fbRc2All = a => { const g = a.closest('.rc-g'); const open = g.classList.toggle('is-open'); g.querySelectorAll('.rc-x').forEach(t => t.style.display = open ? '' : 'none'); a.textContent = F(open ? 'Show fewer' : 'See all'); };
  window.fbRc2Filter = (k, el) => { const pg = el.closest('.fv3'); el.parentNode.querySelectorAll('span').forEach(b => { const on = b === el; b.classList.toggle('x-on', on); b.setAttribute('aria-pressed', on); });
    const pk = pg.querySelector('.rc-pick'); if (pk) pk.hidden = k !== 'all';
    pg.querySelectorAll('.rc-g').forEach(g => { g.hidden = k !== 'all' && g.dataset.meal !== k; const open = k !== 'all'; g.querySelectorAll('.rc-x').forEach(t => t.style.display = open || g.classList.contains('is-open') ? '' : 'none'); const a = g.querySelector('.x-grp a'); if (a) a.style.display = open ? 'none' : ''; }); };
  window.fbRc2Search = inp => { const pg = inp.closest('.fv3'), q = inp.value.trim().toLowerCase(); let any = 0;
    const chips = pg.querySelector('.x-chp'), pk = pg.querySelector('.rc-pick'); if (chips) chips.hidden = !!q; if (pk) pk.hidden = !!q;
    pg.querySelectorAll('.rc-g').forEach(g => { let n = 0; g.querySelectorAll('[data-q]').forEach(t => { const hit = !q || t.dataset.q.includes(q); t.style.display = hit && (q || !t.classList.contains('rc-x') || g.classList.contains('is-open')) ? '' : 'none'; n += hit; }); g.hidden = !n; const a = g.querySelector('.x-grp a'); if (a) a.style.display = q ? 'none' : ''; any += n; });
    const none = pg.querySelector('.rc-none'); if (none) none.hidden = !q || any > 0; };
  function recipePage2(id) {
    const r = RECIPES.find(x => x.id === id); if (!r) return null;
    const m = ageMo(), ing = ingOf(r), x = RX[r.id] || { t: [] };
    const al = r.al && r.al.length ? (r.al.length > 1 ? `Has ${r.al.join(', ').replace(/, ([^,]*)$/, ' and $1')}. Try each on its own first.` : `Has ${r.al[0]}. Try ${r.al[0]} on its own first.`) : '';
    const pre = /^Heat the oven to (\d+°F)\.\s*/.exec(r.how[0]);
    const how = (pre ? [r.how[0].slice(pre[0].length)].concat(r.how.slice(1)) : r.how.slice()).filter(Boolean);
    // The serving shape for this baby's age lives in the last step (the age card is gone).
    const last = how.length - 1; how[last] = (/^cool/i.test(how[last]) ? 'Let it cool. ' : '') + serveFor(r, m);
    const keep = String(r.keep || '').replace(/^Fridge (\d)/, 'Fridge for $1').replace(/, freezer/, ', or freezer for').replace(/freezer for for/, 'freezer for');
    return v3wrap('rc_page', `<div class="x-k">${F(MEAL[r.m] || '')}</div><h1>${F(r.n)}</h1><p class="x-lead">${F(r.why)}</p>${meta2(r, 1)}<img class="x-hero" src="assets/feeding/${r.pic}.jpg?v=10" alt="">`
      + (r.from > m ? `<div class="x-alw" style="margin-top:12px">${icR.clk}<span>${F('From ' + r.from + ' months.')}</span></div>` : '')
      + (al ? `<div class="x-alw" style="background:#fdeef3;margin-top:12px">${icR.egg}<span>${F(al)}</span></div>` : '')
      + `<div class="x-mo" style="margin-top:16px"><div class="x-mi"><h2 style="margin-bottom:10px">${F('What you’ll need.')}</h2><div class="x-ig" style="grid-template-columns:repeat(${Math.min(ing.length, 4)},1fr)">${ing.map(i => `<div>${ingImg(i.k)}<b>${F(i.q)}</b>${i.d ? `<small>${F(i.d)}</small>` : ''}</div>`).join('')}</div></div></div>`
      + `<div class="x-mo" style="margin-top:16px"><div class="x-mi"><h2 style="margin-bottom:4px">${F('Let’s make it.')}</h2>${pre ? `<div class="x-pre">${icR.oven}<span>${F('Heat the oven to ' + pre[1] + ' first.')}</span></div>` : ''}<ol class="x-st" style="display:block">${how.map((t, i) => `<li><i>${i + 1}</i><div>${x.t[i] ? `<b>${F(x.t[i])}</b>` : ''}<span>${F(t)}</span></div></li>`).join('')}</ol></div></div>`
      + `<div class="x-cook" role="button" tabindex="0" onclick="fbCookOpen('${r.id}')">${icR.play}${F('Cook with me, step by step')}</div>`
      + `<div class="x-gtk x-gkb" style="margin-top:16px"><small>GOOD TO KNOW</small><b>${F(freezes(r) ? 'Make a batch, save some for later.' : 'How long it keeps.')}</b><span>${F(keep)}</span></div>`);
  }
  // Time and heat for this step, pulled from its words, so they're easy to find mid-cook.
  const facts = t => { const out = []; const tm = String(t).match(/(\d+(?:–\d+)?)\s*(minutes?|hours?)( a side)?/); if (tm) out.push([I.clock, `${tm[1]} ${tm[2].startsWith('h') ? (tm[1] === '1' ? 'hour' : 'hours') : 'min'}${tm[3] || ''}`]);
    const deg = String(t).match(/(\d{3})°F/); if (deg) out.push([I.oven, `Oven ${deg[1]}°F`]); else { const h = String(t).match(/on (medium-low|medium|low)(?! for)/); if (h) out.push([I.heat, `${h[1].charAt(0).toUpperCase() + h[1].slice(1)} heat`]); }
    return out; };
  // Cook with me: one step at a time, with its photo, what goes in, and what's next.
  const cookAt = {};
  window.fbCookOpen = id => { cookAt[id] = 0; openPage(`chg:${FCAT}:mock:cook-${id}`); };
  function cookInner(r, n) {
    const x = RX[r.id] || { t: [], use: [] }, N = r.how.length, ing = ingOf(r), last = n === N - 1;
    const title = i => x.t[i] || `Step ${i + 1}`;
    const chips = (x.use[n] || []).map(i => ing[i]).filter(Boolean);
    const fx = facts(r.how[n]);
    const up = last
      ? ''
      : '';
    return `<div class="fb-cook" data-id="${r.id}" data-n="${n}">
      <div class="fb-ck-top"><button class="fb-ck-x" onclick="back()" aria-label="${esc(F('Close'))}">${I.x}</button><p>${F(`Step ${n + 1} of ${N}`)}</p><span></span></div>
      <div class="fb-ck-prog" role="progressbar" aria-valuemin="1" aria-valuemax="${N}" aria-valuenow="${n + 1}">${r.how.map((_, i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</div>
      <figure class="fb-ck-ph">${img(r.pics[n] || r.pic, title(n))}</figure>
      <h1>${F(title(n))}</h1>
      ${fx.length ? `<p class="fb-ck-facts">${fx.map(([ic, t]) => `<span>${ic}${F(t)}</span>`).join('')}</p>` : ''}
      ${chips.length ? `<p class="fb-ck-chips">${chips.map(c => `<span>${ingImg(c.k)}<b>${F(c.q)}</b></span>`).join('')}</p>` : ''}
      <p class="fb-ck-text">${F(r.how[n])}</p>
      <div class="fb-ck-nav"><button class="fb-ck-back" ${n ? '' : 'disabled'} onclick="fbCookGo(-1)" aria-label="${esc(F('Previous step'))}">${I.left}</button>
      <button class="fb-ck-next" onclick="${last ? 'back()' : 'fbCookGo(1)'}">${last ? `<span>${F('Done')}</span>` : `<span class="fb-ck-n2"><small>${F(`Next · Step ${n + 2}`)}</small><b>${F(title(n + 1))}</b></span>`}${I.right}</button></div>
      ${up}</div>`;
  }
  function cookPage(id) {
    const r = RECIPES.find(x => x.id === id); if (!r) return null;
    const n = Math.max(0, Math.min(r.how.length - 1, cookAt[id] || 0));
    return `<div class="quiet-category hub-page hub-detail care-v2 fd-group fb-page fb-cookpage" data-overview="${FCAT}" style="${typeof yearTheme === 'function' ? yearTheme(FCAT) : ''}">${cookInner(r, n)}</div>`;
  }
  window.fbCookGo = d => { const el = document.querySelector('.fb-cook'); if (!el) return; const r = RECIPES.find(x => x.id === el.dataset.id);
    const n = Math.max(0, Math.min(r.how.length - 1, Number(el.dataset.n) + d)); cookAt[r.id] = n; el.outerHTML = cookInner(r, n); window.scrollTo(0, 0); };

  /* ---------- Allergens: tap one to see how to give it ---------- */
  const thinner = () => { const X = window.__fdx, b = X && X.isBreast ? X.isBreast() : true, f = X && X.formulaFam ? X.formulaFam() : false; return !b ? 'formula' : f ? 'breast milk or formula' : 'breast milk'; };
  const AL = [
    ['Peanut', 'al-peanut', 'Smooth peanut butter, thinned', () => [['About ½ teaspoon', 'Smooth peanut butter. Never whole nuts or a thick lump.', 'sv-al-pb-spoon'], ['Thinned until runny', 'With warm water or ' + thinner() + ', or stirred into oatmeal.', 'sv-nutbutter-oats']], 'Spread thin on toast, or swirled into yogurt.', 'nutbutter'],
    ['Egg', 'al-egg', 'Well cooked, never runny', () => [['A small spoonful', 'Fully cooked scrambled egg, mashed soft. Never runny.', 'sv-al-egg-spoon'], ['Or omelet strips', 'Cooked flat all the way through, cut into strips.', 'opt-egg']], 'Egg baked into pancakes or muffins counts too.', 'egg'],
    ['Dairy', 'al-dairy', 'Plain whole-milk yogurt', () => [['A spoonful of plain yogurt', 'Whole milk, with no added sugar.', 'sv-al-yog-spoon'], ['Or a little shredded cheese', 'Mild and pasteurized, or melted into eggs.', 'sv-cheese-shred']], 'Cow’s milk as a drink waits until 12 months.', 'yogurt'],
    ['Wheat', 'al-wheat', 'Soft toast or pasta', () => [['Soft toast strips', 'Lightly toasted and finger-wide.', 'al-wheat'], ['Or wheat cereal', 'Mixed with ' + thinner() + ' until smooth.', 'sv-al-wheat-cereal']], 'Toast, pasta and crackers soaked soft all count.', 'pasta'],
    ['Soy', 'al-soy', 'Soft tofu', () => [['A little soft tofu', 'Mashed with a fork.', 'sv-tofu-mash'], ['Or plain soy yogurt', 'Unsweetened.', 'sv-al-soy-yog']], 'Tofu in a stir-fry or mashed into veg.', 'tofu'],
    ['Fish', 'al-fish', 'Flaked, cooked salmon', () => [['A little flaked fish', 'Salmon or cod, with every bone picked out.', 'al-fish'], ['Mashed into something familiar', 'Potato, sweet potato or yogurt.', 'sv-salmon-mash']], 'Pick low-mercury fish like salmon, cod and canned light tuna.', 'salmon'],
    ['Shellfish', 'al-shellfish', 'Cooked shrimp, minced', () => [['Minced very finely', 'Cooked shrimp. Never whole.', 'sv-shrimp-minced'], ['Stirred into something soft', 'Rice, pasta or a mash.', 'sv-al-shrimp-rice']], 'Stirred into rice or pasta.', 'shrimp'],
    ['Sesame', 'al-sesame', 'Tahini, thinned', () => [['About ½ teaspoon tahini', 'Thinned with water, stirred into yogurt or a purée.', 'sv-al-tahini'], ['Or hummus on toast', 'Spread thin on a toast strip.', 'sv-hummus-toast']], 'Hummus is an easy way to keep it in.', 'hummus'],
    ['Tree nuts', 'al-treenuts', 'Smooth nut butter, thinned', () => [['About ½ teaspoon', 'Smooth almond or cashew butter, thinned. Never whole nuts.', 'sv-al-almond-spoon'], ['One nut at a time', 'Each tree nut is different. Start with the ones your family eats.', 'sv-nutbutter-oats']], 'Stirred into oatmeal or yogurt.', 'nutbutter']
  ];
  const alDone = () => { try { return JSON.parse(localStorage.getItem('ahead-fd-allergens') || '[]'); } catch (e) { return window.__alMem || []; } };
  let alPick = null;
  const TICK = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>';
  const CIRCLE_TICK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="m8.6 12.2 2.4 2.4 4.4-4.8"/></svg>';
  function alSection() {
    const done = alDone(), cur = AL.find(a => a[0] === alPick) || AL.find(a => !done.includes(a[0])) || AL[0];
    const [n, pic, short, how, keep, food] = cur, had = done.includes(n);
    const low = n === 'Tree nuts' ? 'tree nuts' : n.toLowerCase();
    const tried = AL.filter(a => done.includes(a[0])).length;
    const progress = `<div class="fb-al-prog"><div class="fb-al-row"><span class="fb-al-bar"><i style="width:${Math.round(tried / AL.length * 100)}%"></i></span><b>${F(tried + ' of ' + AL.length + ' tried')}</b></div><p>${F('One new allergen at a time, at home and earlier in the day, so you can watch for 2 hours.')}</p></div>`;
    const strip = `<div class="fb-al-strip fb-al-grid" role="tablist" aria-label="${esc(F('The 9 common allergens'))}">${AL.map(([a, p]) => `<button role="tab" aria-selected="${a === n}" class="fb-al-t${a === n ? ' is-on' : ''}${done.includes(a) ? ' is-done' : ''}" onclick="fbAlPick('${a}')"><span>${img(p, '')}${done.includes(a) ? `<i>${TICK}</i>` : ''}</span><b>${F(a)}</b></button>`).join('')}</div>`;
    const steps = had
      ? `<div class="fb-al-keep"><span>${CIRCLE_TICK}</span><div><b>${F('Keep it in a few times a week')}</b><small>${F(keep)}</small></div></div>`
      : `<ol class="fb-al-steps">${how().map(([t, d, ph], i) => `<li><span class="fb-al-ph">${img(ph, t)}</span><span><b>${F((i + 1) + '. ' + t)}</b><small>${F(d)}</small></span></li>`).join('')}</ol><p class="fb-al-then">${F('Once introduced, keep it in rotation a few times a week.')}</p>`;
    const card = (had ? '' : h2('How to start ' + low)) + `<section class="fb-al-card${had ? '' : ' is-steps'}">${had ? `<div class="fb-al-top">${img(pic, n)}<div><b>${F(`Maya has had ${low}`)}</b><em>${F(short)}</em></div></div>` : ''}${steps}`
      + (had ? '' : `<button class="fb-al-had" aria-pressed="false" onclick="fbAlHad('${n}')">${CIRCLE_TICK + F('Mark as tried')}</button>`)
      + `<div class="fb-al-links"><button class="fb-inlink" onclick="${go('serve-' + food)}">${F('See how to serve ' + (food === 'nutbutter' ? 'nut butter' : FOODS.find(x => x.id === food).n.toLowerCase()))} ›</button>${had ? `<button class="fb-al-undo" onclick="fbAlHad('${n}')">${F('Mark as not tried')}</button>` : ''}</div></section>`;
    return `<div id="fb-al">${h2('Choose an allergen')}${progress}${strip}${card}</div>`;
  }
  const alRedraw = () => { const el = document.getElementById('fb-al'); if (el) el.outerHTML = alSection(); };
  window.fbAlPick = a => { alPick = a; alRedraw(); const s = document.querySelector('#fb-al .fb-al-card'); if (s && s.getBoundingClientRect().top > innerHeight - 120) s.scrollIntoView({ block: 'start', behavior: 'smooth' }); };
  window.fbAlHad = a => { let d = alDone(); d = d.includes(a) ? d.filter(x => x !== a) : d.concat(a); window.__alMem = d; try { localStorage.setItem('ahead-fd-allergens', JSON.stringify(d)); } catch (e) { } alPick = a; alRedraw(); };
  // On the Common allergens page: the "Peanut, the safe way" steps and the tracker become one place to pick an allergen and see how.
  function allergensPage(html) {
    const box = document.createElement('div'); box.innerHTML = html;
    const hs = [...box.querySelectorAll('h2')];
    const first = hs.find(h => /safe way|How to introduce|Keep track|The 9 common/i.test(h.textContent));
    if (!first) return html;
    // Remove everything from that heading until "When to call".
    // Keep the "Keep them coming" box (with room above it) after the picker.
    const keepBox = [...box.querySelectorAll('.fd-callout')].find(x => /Keep them coming/i.test(x.textContent));
    let n = first; const ins = document.createElement('div'); ins.innerHTML = alSection(); first.before(...ins.childNodes);
    while (n && !(n.matches && n.matches('h2') && /When to call/i.test(n.textContent))) { const nx = n.nextElementSibling; if (n !== keepBox) n.remove(); n = nx; }
    if (keepBox) { keepBox.classList.add('fb-keepbox'); box.querySelector('#fb-al').after(keepBox); keepBox.parentElement.classList.add('fb-has-keep'); }
    return box.innerHTML;
  }

  // Dec 1 (Yarden's mockup): Ready for solids reads as getting ready. Milk, solids (not yet) and wet diapers at a glance;
  // three rows in the order a parent meets them (the signs, the set-up with first aid, allergens); one door to the foods;
  // and a reminder there's no rush.
  function readyStage(h) {
    const X = window.__fdx, bottle = X.isBottle && X.isBottle();
    h = h.replace(/<div style="--sm-bg:#fbe4ec;--sm-ink:#9b4766"><small>Feeds a day<\/small><b>([^<]*)<\/b><span>[^<]*<\/span><\/div>/, (m0, n) => `<div style="--sm-bg:#fbe4ec;--sm-ink:#9b4766"><small>${F('Milk')}</small><b>${n}</b><span>${F('Feeds a day')}</span></div>`)
      .replace(/<div style="--sm-bg:#fdeee6;--sm-ink:#9a5a3c"><small>Per bottle<\/small>[\s\S]*?<\/div>/, `<div style="--sm-bg:#e6f1e8;--sm-ink:#356651"><small>${F('Solids')}</small><b>${F('Not yet')}</b><span>${F('Until ready')}</span></div>`);
    const row = (id, pic, t, sub, extra) => `<button class="hub-row fd-prow"${extra || ''} onclick="${go(id)}"><span class="fd-thumb"><img src="assets/feeding/${pic}" alt="" loading="lazy"></span><span class="hub-row-copy"><b>${F(t)}</b><small>${F(sub)}</small></span><span class="hub-chev" aria-hidden="true">›</span></button>`;
    const rows = row('z_ready', 'sign-sits.jpg', 'Ready for solids?', 'The signs to look for') + row('z_start', 'tray.jpg', 'Get set up for the first bite', 'High chair, first foods and first aid') + row('z_plan', 'al-peanut.jpg', 'Allergens', 'What to ask at the checkup');
    h = h.replace(/(<div class="hub-list fd-plist">)[\s\S]*?(<\/div>)(?=<h2 class="hub-h2" data-fb-doors>|<button class="hub-rough-card)/, `$1${rows}$2`);
    h = h.replace(/<div class="fb-doors">[\s\S]*?<\/div>/, `<div class="hub-list fd-plist fb-door1">${row('serve', 'tx-avo-3.jpg', 'How to serve foods', 'Get ready for those first bites.')}</div>`);
    return h; // Dec 2 (Yarden): no 'No need to rush' card here.
  }

  /* ---------- the Feeding stage page: two doors once solids are close ---------- */
  function addDoors(html) {
    if (/data-fb-doors/.test(html)) return html;
    const doors = `<h2 class="hub-h2" data-fb-doors>${F('Food ideas')}</h2><div class="fb-doors"><button onclick="${go('serve')}"><span>${img('tx-avo-3', '')}</span><b>${F('How to serve foods')}</b><small>${F('See how to cut and prepare each food.')}</small></button><button onclick="${go('recipes')}"><span>${img('rot-pancake', '')}</span><b>${F('Simple recipes')}</b><small>${F('Easy meals with a few ingredients.')}</small></button></div>`;
    // Right after the "Right now" rows.
    const i = html.indexOf('<div class="hub-list fd-plist">'); if (i < 0) return html;
    let depth = 0, j = i;
    const re = /<\/?div\b[^>]*>/g; re.lastIndex = i; let m;
    while ((m = re.exec(html))) { depth += m[0][1] === '/' ? -1 : 1; if (depth === 0) { j = m.index + m[0].length; break; } }
    // Dec 1 (Yarden): Common allergens moves out of Right now to the bottom of Food ideas, as a full-width row.
    let head = html.slice(0, j), al = '';
    const mA = new RegExp(`<button class="hub-row fd-prow"[^>]*>(?:(?!</button>)[\\s\\S])*?${F('Common allergens')}(?:(?!</button>)[\\s\\S])*?</button>`).exec(head);
    if (mA) { al = mA[0]; head = head.replace(al, ''); }
    return head + doors + (al ? `<div class="hub-list fd-plist fb-al-door">${al}</div>` : '') + html.slice(j);
  }

  /* ---------- iron drops, said plainly ---------- */
  const ironLine = html => html.replace(new RegExp(`(${F(', and')} <button[^>]*>${F('iron drops')}</button>) ${F('if most of {p} milk is breast milk')}`), `${F('.')} <button class="hub-link" style="display:inline;padding:0;font:inherit;font-weight:650" onclick="openPage('chg:Feeding:mock:z_iron')">${F('Iron drops')}</button> ${F('too if {s} {get|gets} more breast milk than formula, since formula already has iron')}`);

  /* ---------- routes ---------- */
  const base = window.changesRoute;
  window.changesRoute = function (r, ...a) {
    const q = String(r).split(':');
    if (q[0] === 'chg' && q[1] === FCAT && q[2] === 'mock') {
      const id = q[3] || '';
      if (id === 'serve') return servePage();
      if (/^serve-/.test(id)) { const p = foodPage(id.slice(6)); if (p) return p; }
      if (id === 'recipes') return v3ok('rc_lib') ? recipesPage2() : recipesPage();
      if (/^recipe-/.test(id)) { const p = v3ok('rc_page') ? recipePage2(id.slice(7)) : recipePage(id.slice(7)); if (p) return p; }
      if (/^cook-/.test(id)) { const p = cookPage(id.slice(5)); if (p) return p; }
    }
    let h = base.call(this, r, ...a);
    if (typeof h !== 'string') return h;
    if (/^chg:Feeding:mock:(z_allergens|g_all)$/.test(String(r))) { alPick = null; h = allergensPage(h); }
    if (/^chg:Feeding:mock:dirD(:\d)?$/.test(String(r))) { h = ironLine(h); if (window.__fdx && window.__fdx.stg && window.__fdx.stg() >= 2) h = addDoors(h); }
    if (/^chg:Feeding:mock:dirD(:\d)?$/.test(String(r)) && window.__fdx && window.__fdx.stg && window.__fdx.stg() === 2) h = readyStage(h);
    if (/^chg:Feeding:mock:z_start$/.test(String(r)) && !/data-fd-choke/.test(h)) h = h.replace(/(<p class="[^"]*">[^<]*Milk is still (?:his|her|their) main food[^<]*<\/p>)/, `<div class="hub-list fd-plist" style="margin:4px 0 14px"><button class="hub-row fd-prow" data-fd-choke onclick="${go('z_gag')}"><span class="fd-thumb"><img src="assets/feeding/choke-chest.jpg?v=3" alt="" loading="lazy"></span><span class="hub-row-copy"><b>${F('Choking first aid, step by step')}</b><small>${F('Learn it before the first bite')}</small></span><span class="hub-chev" aria-hidden="true">›</span></button></div>$1`);
    return h;
  };

  const CCAT = 'Daily rhythm';
  /* ---------- Everyday care: teething and the tummy ---------- */
  const teethingTummy = html => html;   // Nov 30 (Yarden): no poop note on the teething page; teething doesn't cause it.
  const cbase = window.changesRoute;
  window.changesRoute = function (r, ...a) {
    let h = cbase.call(this, r, ...a);
    if (typeof h !== 'string') return h;
    if (String(r) === `chg:${CCAT}:d:p:teething`) h = teethingTummy(h);
    return h;
  };
  // Nov 30 (Yarden): rashes don't belong on the main page; they're all on the rash page instead (care-v2.js).

  /* ---------- Back goes to the page before, not the tab before ---------- */
  // A guide's age tabs (Development's ages, Feeding and Everyday care's stage pills, Sleep's tabs, Health's checkups) switch
  // the page in place. Tapping between them replaces the page instead of adding a step, so Back leaves the guide.
  const TABS = '.dvx-ages,.st-pills,.ssw-tabs,.h2-track,.hub-pills,.stages-nav,.dev-stage-tabs,.dv2-chips,.h2-track-line,.cc-pills';
  const fromTab = () => { const e = window.event, t = e && e.target; return !!(t && t.closest && t.closest(TABS) && t.closest('#main')); };
  const wrapNav = name => { const f = window[name]; if (typeof f !== 'function' || f.__fb) return;
    const w = function () { const tab = fromTab(), before = typeof historyStack !== 'undefined' ? historyStack.length : 0;
      const out = f.apply(this, arguments);
      if (tab && typeof historyStack !== 'undefined' && historyStack.length === before + 1) historyStack.pop();
      return out; };
    w.__fb = true; window[name] = w; try { if (name === 'openPage') openPage = w; if (name === 'chgGo') chgGo = w; } catch (e) { } };
  wrapNav('openPage'); wrapNav('chgGo');

  /* ---------- Timeline: the First foods read-ahead, from Yarden's mockup ---------- */
  // The signs as photo tiles in one row, What to do as icon rows, and the tip with a sprout.
  const ROW_IC = [[/Feeding:d:setup/, 'highchair'], [/Feeding:safe/, 'shield'], [/Feeding:d:approach/, 'bowl'], [/health-visit/, 'steth']];
  function solidsReadAhead(h) {
    // (Yarden, Nov 30: no photo in the header.)
    h = h.replace(/<section class="ph-rows">([\s\S]*?)<\/section>/, (m, inner) => {
      const tiles = [...inner.matchAll(/<img src="([^"]+)" alt="([^"]*)"[\s\S]*?<b>([^<]*)<\/b>/g)].map(x => `<div class="fb-sign"><span><img src="${x[1]}" alt="" loading="lazy"></span><b>${x[3]}</b></div>`).join('');
      return `<section class="fb-signs">${tiles}</section>`; });
    h = h.replace(/<section class="ph-rows ya-pr">([\s\S]*?)<\/section>/, (m, inner) => `<section class="hub-list fb-icrows">` + inner.replace(/<button class="ph-sign ya-go" onclick="([^"]*)"><span class="ph-thumb"><img[^>]*><\/span>/g, (q, oc) => {
      const icn = (ROW_IC.find(([re]) => re.test(oc)) || [0, 'bowl'])[1];
      return `<button class="hub-row fb-icrow" onclick="${oc}"><span class="hub-dot">${ic(icn)}</span>`; }).replace(/<span class="ph-sign-txt"><b>/g, '<span class="hub-row-copy"><b>').replace(/<\/b><span>([^<]*)<\/span><\/span><i class="ya-chev"[^>]*>›<\/i>/g, '</b><small>$1</small></span><span class="hub-chev" aria-hidden="true">›</span>') + `</section>`);
    h = h.replace('<div class="hub-tip"><b>No need to rush</b>', `<div class="hub-tip fb-tip-sprout"><span class="fb-sprout">${ic('leaf')}</span><div><b>${F('No need to rush')}</b>`).replace(/(fb-tip-sprout[\s\S]*?<\/b>[^<]*)(<\/div>)/, '$1</div>$2');
    return h;
  }
  { const tb = window.changesRoute; window.changesRoute = function (r, ...a) { const h = tb.call(this, r, ...a); return typeof h === 'string' && String(r) === 'chg:Timeline:c:solids' ? solidsReadAhead(h) : h; }; }

  /* ---------- search: the new pages can be found ---------- */
  try { if (Array.isArray(window.SEARCH_DEEP)) window.SEARCH_DEEP.push(['chg:Feeding:mock:serve', 'Feeding', 'How to serve foods', 'Food by food, at each age', 8191, 0], ['chg:Feeding:mock:recipes', 'Feeding', 'Simple recipes', 'Easy baby meals with a few ingredients', 8191, 0]); } catch (e) { }
  window.__fb = { FOODS, RECIPES, AL };
})();

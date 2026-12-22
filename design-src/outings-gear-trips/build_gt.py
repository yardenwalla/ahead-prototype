#!/usr/bin/env python3
"""Outings gear and trip pages (Dec 21): Yarden's mobile mock (ahead-outings-mobile.zip), with the voice-skill copy fixes,
rebuilt from the app's own Outings components (build_oa.py helpers) so they match the redesigned Outings subpages.
Copy is written for a boy named Theo and turned into pronoun tokens by export_oa.pron(), like every Outings page.
Age lines use <!--Aa:lo-hi--> (birthday age) and <!--Ac:lo-hi--> (care age). Feeding lines use <!--F:n|p|f-->
(nursing, pumped milk, formula)."""
import os, re, json, sys
HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(HERE + '/../..')
OA = REPO + '/design-src/outings-cohesive'
ns = {'__file__': OA + '/build_oa.py'}
exec(open(OA + '/build_oa.py').read().split('\nP = {}')[0], ns)
g = ns
card, rows, para, ag, agc, gk, act, hu, kits, path, cnote, svg, gart2, ART, DRAW = (g[k] for k in
    ['card', 'rows', 'para', 'ag', 'agc', 'gk', 'act', 'hu', 'kits', 'path', 'cnote', 'svg', 'gart2', 'ART', 'DRAW'])
exp = {'re': re}
exec(open(OA + '/export_oa.py').read().split('\ndef links')[0].split('used = set()')[1], exp)   # pron()
pron = exp['pron']
g['g']['TINTS'][:] = ['#fde3d3', '#e9ecf6', '#f6ebe4']
C = 'Out and about'
GO = lambda k: f"openPage('chg:{C}:d:{k}')"
WEB = lambda u: f"window.open('{u}','_blank')"

# ---------- new drawings (top cards, 112px, the Outings line style) ----------
DRAW['seat'] = gart2('<path d="M52 150c10 8 86 8 100-2" />'
                     '<path d="M60 92c-6 24 2 48 26 56h48c14-4 22-14 24-30l-34-4c-8 0-14-6-16-14l-4-14z" fill="#fffaf6"/>'
                     '<path d="M60 92c10-4 30-4 44 6" /><path d="M72 112c20 34 58 6 78-38" fill="none"/><path d="M92 118v18" />'
                     '<path d="M58 96c4-40 38-54 74-46 22 6 30 22 30 40" fill="none"/>', 21)
DRAW['stroller'] = gart2('<path d="M56 108a46 46 0 0 1 46-46v46z" fill="#f8d8cc"/><path d="M56 108h88l-12 26H68z" fill="#fffaf6"/>'
                         '<path d="M144 108l12-34h14"/><path d="M70 134l-4 10M130 134l4 10"/><circle cx="66" cy="152" r="10" fill="#fffaf6"/><circle cx="134" cy="152" r="10" fill="#fffaf6"/>', 22)
DRAW['carrier'] = gart2('<circle cx="100" cy="66" r="17" fill="#f8d8cc"/><path d="M72 84h56l-6 50a22 22 0 0 1-44 0z" fill="#fffaf6"/>'
                        '<path d="M78 84 66 50M122 84l12-34"/><path d="M62 126h76"/>', 23)
DRAW['bag'] = gart2('<rect x="62" y="70" width="76" height="86" rx="18" fill="#fffaf6"/><path d="M86 70v-8a14 14 0 0 1 28 0v8"/>'
                    '<path d="M62 100h76"/><rect x="78" y="116" width="44" height="26" rx="7" fill="#f8d8cc"/>', 24)
DRAW['case'] = gart2('<rect x="56" y="70" width="88" height="80" rx="12" fill="#fffaf6"/><path d="M84 70V56h32v14"/>'
                     '<path d="M80 70v80M120 70v80"/><circle cx="72" cy="158" r="5" fill="#fffaf6"/><circle cx="128" cy="158" r="5" fill="#fffaf6"/>', 25)
DRAW['ears'] = gart2('<path d="M44 138c30 0 36-60 64-62h20c20 2 26 62 48 62" fill="none"/><path d="M40 138h120" stroke-dasharray="6 8"/>'
                     '<circle cx="66" cy="112" r="9" fill="#f8d8cc"/><circle cx="154" cy="122" r="9" fill="#f8d8cc"/>', 26)

# ---------- new row icons (96×82, the app's icon style) ----------
ART['seat'] = svg('<path d="M18 64h60l-4-8H22z" fill="#fff"/><path d="M22 56c0-16 8-26 22-27h26c4 7 6 16 6 27z" fill="#fff"/><path d="M27 44c4-30 42-32 47-8"/><path d="M48 36v14M58 36v14"/>')
ART['stroller'] = svg('<path d="M18 42a24 24 0 0 1 24-24v24z" fill="#fde3d3"/><path d="M18 42h48l-6 14H24z" fill="#fff"/><path d="M66 42l6-18h8"/><circle cx="28" cy="66" r="6" fill="#fff"/><circle cx="58" cy="66" r="6" fill="#fff"/>')
ART['flat'] = svg('<path d="M14 46h58l-6 12H20z" fill="#fff"/><path d="M14 46a20 20 0 0 1 20-20v20z" fill="#fde3d3"/><path d="M72 46l8-22h8"/><circle cx="26" cy="68" r="6" fill="#fff"/><circle cx="62" cy="68" r="6" fill="#fff"/>')
ART['upright'] = svg('<path d="M30 20v32h40l-6 10H34" fill="#fff"/><path d="M30 20a18 18 0 0 1 22 0" /><path d="M70 52l6-30h8"/><circle cx="32" cy="70" r="6" fill="#fff"/><circle cx="64" cy="70" r="6" fill="#fff"/>')
ART['diaper'] = svg('<path fill="#fde3d3" d="M18 24 8 20v12l10 3ZM78 24l10-4v12l-10 3Z"/><path fill="#fff" d="M18 24h60c0 20-12 42-30 42S18 44 18 24Z"/><path d="M24 31h48" stroke-dasharray="3 5"/>')
ART['bus'] = svg('<rect x="20" y="12" width="56" height="50" rx="9" fill="#fff"/><path d="M20 38h56M20 26h56"/><path d="M30 50h6M60 50h6"/><circle cx="32" cy="68" r="5" fill="#fff"/><circle cx="64" cy="68" r="5" fill="#fff"/>')
ART['hand'] = svg('<path d="M34 62V34a5 5 0 0 1 10 0v-8a5 5 0 0 1 10 0v4a5 5 0 0 1 10 0v26c0 10-8 18-18 18h-2c-7 0-11-4-14-8l-9-12a5 5 0 0 1 8-6z" fill="#fff"/>')
ART['ice'] = svg('<rect x="30" y="22" width="36" height="36" rx="7" fill="#e7ebf8"/><path d="M38 32l6 6M18 70 78 12"/>')
ART['fruit'] = svg('<circle cx="48" cy="48" r="22" fill="#fde3d3"/><path d="M48 26c0-7 5-12 12-12"/><path d="M36 46c4 6 10 8 16 6" />')
ART['towel'] = svg('<rect x="22" y="16" width="52" height="54" rx="8" fill="#fff"/><path d="M22 30h52M22 58h52"/>')
ART['wipes'] = svg('<rect x="18" y="26" width="60" height="38" rx="8" fill="#fff"/><path d="M38 26c0-8 20-8 20 0" fill="#e9ecf6"/><path d="M30 44h36"/>')
ART['cloth'] = svg('<path d="M24 20h48v40c0 6-4 10-10 10H34c-6 0-10-4-10-10z" fill="#fff"/><path d="M24 34h48" stroke-dasharray="3 5"/>')
ART['scarf'] = svg('<path d="M22 22c16 10 36 10 52 0l-6 40c-12 6-28 6-40 0z" fill="#fff"/><path d="M40 62l-4 12M56 62l4 12"/>')
ART['paci'] = svg('<circle cx="48" cy="26" r="9" fill="#fff"/><path d="M22 44c0-6 52-6 52 0 0 8-12 12-26 12S22 52 22 44z" fill="#fde3d3"/><path d="M48 56v8"/><circle cx="48" cy="70" r="5"/>')
ART['tin'] = svg('<rect x="28" y="22" width="40" height="48" rx="8" fill="#fff"/><path d="M28 34h40"/><rect x="32" y="14" width="32" height="10" rx="4" fill="#fde3d3"/><path d="M40 50h16"/>')
ART['net'] = svg('<path d="M20 64V36a28 28 0 0 1 56 0v28z" fill="#fff"/><path d="M34 22v42M48 16v48M62 22v42M20 44h56"/>')

def tabs(keys, labels, on):
    return '<nav class="tabs" aria-label="Choose one">' + ''.join(
        f'<a role="button" tabindex="0" class="{"active" if i == on else ""}" onclick="{GO(k)}"{" aria-current=\"page\"" if i == on else ""}>{t}</a>'
        for i, (k, t) in enumerate(zip(keys, labels))) + '</nav>'
def opening(k, h, p, art):
    return g['opening'](k, h, p, art)
def link(t, on): return f'<button class="link" onclick="{on}"><span>{t}</span><b>›</b></button>'
def nx2(lab, h, key): return f'<button class="next" onclick="{GO(key)}"><small>{lab}</small><strong>{h}</strong><b>›</b></button>'
def nxt(h, key): return f'<button class="next" onclick="{GO(key)}"><small>Next</small><strong>{h}</strong><b>›</b></button>'
EXPLORE = f'<button class="explore" onclick="openPage(\'chg:{C}:s:0\')">Explore other outings ›</button>'
def pins(im, ps, pos='50% 50%', ratio=''):
    st = f'object-position:{pos}' + (f';aspect-ratio:{ratio}' if ratio else '')
    return (f'<div class="photo"><img src="assets/outings/{im}" style="{st}" alt="">'
            + ''.join(f'<span class="ah-pin is-{side}" style="left:{x}%;top:{y}%"><i></i><span>{t}</span></span>' for t, x, y, side in ps) + '</div>')
def pair(items):
    return '<div class="pair">' + ''.join(f'<figure class="{c}"><span class="tag">{tag}</span><img src="assets/outings/{im}" alt=""><b>{t}</b><small>{s}</small></figure>' for c, tag, im, t, s in items) + '</div>'
def ptiles(items, three=False):
    return f'<div class="ptiles{" three" if three else ""}">' + ''.join(
        f'<{"button" if on else "div"} class="pt"{f" onclick=\"{on}\"" if on else ""}><img src="assets/outings/{im}" alt="" style="object-position:{pos}"><b>{t}</b><small>{s}</small></{"button" if on else "div"}>'
        for im, pos, t, s, on in items) + '</div>'
def igrid(items):
    T = ['#fde3d3', '#e9ecf6', '#f6ebe4']
    return '<div class="gt-ig">' + ''.join(f'<div><span class="ic" style="background:{T[i % 3]}">{ART[a]}</span><b>{t}</b><small>{s}</small></div>' for i, (a, t, s) in enumerate(items)) + '</div>'
def bignum(n, unit, s): return f'<div class="gt-big"><b>{n}<span>{unit}</span></b><small>{s}</small></div>'
def label(t): return f'<div class="gt-label"><small>Look for this line</small><b>“{t}”</b></div>'
def F(n=None, p=None, f=None):
    return ''.join(f'<!--F:{k}-->{v}<!--/F-->' for k, v in (('n', n), ('p', p), ('f', f)) if v is not None)
def checklist(groups):
    out = ''
    for title, items in groups:
        out += f'<div class="gt-ckh">{title}</div><div class="gt-ck">'
        T = ['#fde3d3', '#e9ecf6', '#f6ebe4']
        for i, (a, t, s) in enumerate(items):
            if a == '@FEED':
                out += FEEDROW; continue
            out += f'<label class="ck"><span class="ic" style="background:{T[i % 3]}">{ART[a]}</span><span class="t"><b>{t}</b><small>{s}</small></span><input type="checkbox"><i></i></label>'
        out += '</div>'
    return out
def groups(items):
    T = ['#fde3d3', '#e9ecf6', '#f6ebe4']
    out = '<div class="gt-groups">'
    for i, (a, t, n, open_items) in enumerate(items):
        if open_items:
            out += (f'<div class="grp open"><div class="gh"><span class="ic" style="background:{T[i % 3]}">{ART[a]}</span><b>{t}</b><span class="chip">0 of {n}</span><span class="car">⌃</span></div>'
                    + ''.join(f'<label class="ck"><span class="t"><b>{it}</b>{f"<small>{sub}</small>" if sub else ""}</span><input type="checkbox"><i></i></label>' for it, sub in open_items) + '</div>')
        else:
            out += f'<div class="grp"><div class="gh"><span class="ic" style="background:{T[i % 3]}">{ART[a]}</span><b>{t}</b><span class="chip">0 of {n}</span><span class="car">⌄</span></div></div>'
    return out + '</div>'
def curve():
    return ('<div class="gt-curve"><svg viewBox="0 0 320 88" fill="none" stroke="#8a4a2c" stroke-width="2.6" stroke-linecap="round" aria-hidden="true">'
            '<path d="M8 80h304" stroke="#f0c8b0" stroke-dasharray="5 7" stroke-width="2"/><path d="M8 80c44 0 54-62 104-64h96c50 2 60 64 104 64"/>'
            '<circle cx="62" cy="50" r="9" fill="#fde3d3"/><path d="M62 45v10M57 50h10" stroke-width="2.2"/><circle cx="258" cy="50" r="9" fill="#fde3d3"/><path d="M258 45v10M253 50h10" stroke-width="2.2"/></svg>'
            '<div class="lbl"><div><b>Takeoff</b><small>Help him swallow</small></div><div><b>Cruise</b><small>Rest and play</small></div><div><b>Landing</b><small>Help him swallow</small></div></div></div>')

P = {}
# ---------------- Your gear ----------------
P['gear'] = (
 '<section class="hero cc gt-top"><div class="eyebrow">YOUR GEAR</div><h1>What are we taking today?</h1>'
 '<p class="lead">Each one has a few things worth knowing.</p>'
 + ptiles([('seat-infant.jpg', '50% 50%', 'Car seat', 'Which seat, and when to move up', GO('car')),
           ('gear-stroller.jpg', '50% 50%', 'Stroller', 'Harness, brakes and recline', GO('stroller')),
           ('carry-0.jpg', '50% 35%', 'Carrier', 'Fit, and which way he faces', GO('carry')),
           ('gear-bag2.jpg', '50% 50%', 'Diaper bag', 'What stays packed', GO('bag'))]) + '</section>'
 + gk('He’s growing faster than his gear.', 'The height and weight limits on each label, not his age, tell you when to move up.', 'eye')
 + EXPLORE)

# ---------------- Car seat ----------------
P['car'] = (
 opening('CAR SEAT', ag((0, 6, 'Rear-facing from the first ride.'), (6, 99, 'His next seat still faces back.')),
         ag((0, 6, 'In the back seat, every ride.'), (6, 99, 'Facing back protects his head and neck best.')), 'seat')
 + card(ag((0, 6, 'Infant seat or convertible?'), (6, 99, 'Outgrowing his infant seat?')), '', pair([('mid', 'FROM BIRTH', 'seat-infant.jpg', 'Infant seat', 'Carries in and out'),
                                                    ('mid', 'MORE ROOM TO GROW', 'seat-convertible.jpg', 'Convertible seat', 'Stays in the car')])
        + para('His seat’s height, weight and headroom limits tell you when to move up.'))
 + card('Ready to install it?', '', bignum('1', ' inch', 'The most it should move when you wiggle it at the belt.')
        + cnote('shield', 'Skip extras like head pillows. They weren’t crash-tested.')
        + link('Install it and check his fit', "openPage('chg:Safety:d:step:seat')") + link('Find a free car seat check', WEB('https://www.nhtsa.gov/car-seats-and-booster-seats')))
 + card('When can he face forward?', 'Usually well past age 2, when he outgrows its rear-facing limits. Bent legs are fine.', '', 'car')
 + card('Riding in someone else’s car?', '', rows([('car', 'A taxi or a friend’s car', 'Bring his seat. Some work without the base. Check yours.'),
                                                   ('shield', 'Borrowing a seat?', 'Never crashed, not expired or recalled, and no missing parts.')]))
 + gk('One last look before you walk away.', 'Never leave him in the car, even for a minute. It heats up fast.', 'eye')
 + EXPLORE)

# ---------------- Carrier ----------------
P['carry'] = (
 opening('CARRIER', 'Close enough to kiss?', ag((0, 3, 'High, snug and upright, head supported.'), (3, 99, 'Wear him high, snug and upright.')), 'carrier')
 + card('Can you see his face?', 'Keep his nose and mouth clear and his chin up, so he can breathe. Glance down often.',
        pins('carry-0.jpg', [('Face in view', 62, 30, 'r'), ('Knees up', 70, 76, 'r')], '50% 40%')
        + cnote('steth', 'Born early or has breathing concerns? Ask his pediatrician first.'))
 + card('When he wants to see everything.', 'Each position needs a carrier that allows it. Check its manual for the age and size limits.',
        ptiles([('carry-2.jpg', '50% 35%', 'Facing you', 'From birth, if it fits his size', ''),
                ('carry-out.jpg', '50% 30%', 'Facing out', 'Once his head is steady', ''),
                ('carry-back.jpg', '40% 35%', 'On your back', 'Once he sits steadily', '')], three=True))
 + card('And if he falls asleep?', 'When you can, lay him on his back somewhere firm and flat, so his chin can’t drop to his chest.', '', 'moon')
 + gk('Craving that coffee?', 'Save hot drinks for when he’s out of the carrier. A spill lands right on him.', 'cupx')
 + EXPLORE)

# ---------------- Stroller ----------------
P['stroller'] = (
 opening('STROLLER', 'All buckled in? Let’s go.', 'Buckle him in every ride, even a quick one.', 'stroller')
 + card('Use the canopy, not a blanket.', 'The canopy shades him and lets air move. A blanket over the top traps heat underneath.',
        pins('stroller.jpg', [('Canopy for shade', 38, 12, 'r'), ('Harness buckled', 56, 66, 'r')], '50% 45%'))
 + card('He won’t always be lying down.', '', kits([('flat', 'At first', 'Lying back flat, or his infant seat clicked on.'),
                                                       ('upright', 'Once he’s ready', 'Sitting up, once his head is steady and the stroller allows it.')]))
 + card('Going a little farther?', '', rows([('seat', 'His car seat on the frame', 'Listen for the click, then tug to check.'),
                                            ('bus', 'On a bus or train', 'Brakes on, and a hand on it the whole ride.')]))
 + gk('Stopping for coffee?', 'Put the brakes on and the bag in the basket. Hung on the handles, it can tip.', 'cupx')
 + card('What if the walk turns into a nap?', 'As soon as you can, move him onto his back in a firm, flat sleep space.', '', 'moon')
 + EXPLORE)

# ---------------- Diaper bag and trip list: top and closing cards (the lists themselves are drawn by js/out-and-about.js) ----------------
P['bag-top'] = opening('DIAPER BAG', 'Most of the bag can stay packed.', 'Keep the basics in it. Add a feed as you leave.', 'bag')
P['bag-end'] = F(p=gk('How long does pumped milk keep?', 'Up to 4 hours out, or a day in a cooler with ice packs. Use it within 2 hours of starting a feed.', 'clock'),
                 f=gk('Mixed a bottle before you left?', 'Use it within 2 hours of mixing, or within 1 hour once the feed starts.', 'clock'))
P['tripbag-top'] = opening('TRIP PACKING LIST', 'You don’t need the whole nursery.', 'Just what he uses every day, plus a little extra.', 'case')
P['tripbag-end'] = gk('Imagine arriving at bedtime.', 'Pack his sleep sack, pajamas, next feed and diapers on top, so nothing’s buried.', 'moon')

# ---------------- Flying (4 tabs) ----------------
FK, FL = ['fx-book', 'fx-airport', 'fx-board', 'fx-arrive'], ['Book', 'Airport', 'On board', 'Arrive']
FAA = WEB('https://www.faa.gov/travelers/fly_children/about-child-restraint-systems')
P['fx-book'] = (tabs(FK, FL, 0)
 + opening('BOOK THE FLIGHT', 'Does he need his own seat?', 'He can fly on your lap, but his own seat is safer.', 'fly')
 + card('Either way, add him to the booking.', '', pair([('ok', 'SAFEST CHOICE', 'seat-own.jpg', 'His own seat', 'In a plane-approved car seat'),
                                                                          ('mid', 'ANOTHER OPTION', 'seat-lap.jpg', 'On your lap', 'Often free under 2, less safe')]))
 + card('Flying with him on your lap?', '', rows([('idcard', 'Bring proof of his age', 'His birth certificate or passport.'),
                                                  ('crib', 'Ask about a bassinet', 'Some planes have one. Ask its weight limit and when it’s allowed.')]))
 + ag((0, 2, gk('Flying in the first weeks?', 'Ideally wait until 2 to 3 months. Flying sooner? Ask his pediatrician first.', 'steth')))
 + card('Can his car seat come too?', 'Look for this line on its sticker, usually on the side or back.', label('This restraint is certified for use in motor vehicles and aircraft.') + link('Car seats on planes', FAA))
 + card('Pack for a delay, not just the flight.', '', rows([('kit', 'In your carry-on', 'Feeds, diapers and spare clothes for him.'),
                                                           ('therm', 'A thermometer and fever medicine', 'One his pediatrician okayed, plus its syringe.')])
        + link('Full trip packing list', "oaTripOpenFor('fly')"))
 + gk('An outfit for you, too.', 'If his clothes need changing mid-flight, yours might as well.', 'shirt')
 + nxt('Getting through the airport', 'fx-airport') + EXPLORE)
SEC = F(n='Pumped milk and ice packs can go over the liquid limit. Just tell security.', p='His milk and ice packs can go over the liquid limit. Just tell security.', f='His formula, water and ice packs can go over the liquid limit. Just tell security.')
P['fx-airport'] = (tabs(FK, FL, 1)
 + opening('AT THE AIRPORT', 'Three quick stops before you board.', 'Security takes longer with a baby, so get there early.', 'fly')
 + card('Here’s how it usually goes.', '', path([('', 'Security', F(n='Bringing pumped milk?', p='His milk can come too', f='His formula can come too'), SEC),
                                                  ('', 'At the gate', 'Check the stroller at the gate', 'Ask where to pick it up when you land.'),
                                                  ('', 'Before boarding', 'A fresh diaper', 'One less change in that tiny bathroom.')])
        + link('Going through security with a baby', WEB('https://www.tsa.gov/travel/tsa-cares/traveling-children')))
 + gk('One pouch, not the whole bag.', 'Keep a diaper, wipes and a changing pad together, so changes on board are quick.', 'kit')
 + card('Time to buckle in.', 'His car seat usually goes by the window. Follow its instructions, and ask the crew if you’re unsure.', link('Car seats on planes', FAA))
 + nxt('You’re on board', 'fx-board') + EXPLORE)
P['fx-board'] = (tabs(FK, FL, 2)
 + opening('ON BOARD', 'Those little ears might need a hand.', 'Takeoff and landing change the pressure in his ears.', 'fly')
 + card('Swallowing helps his ears pop.', 'Offer a feed or a pacifier as you take off and land. Asleep? No need to wake him.', curve())
 + card('Can he stay in the carrier?', 'On your lap, take him out of the carrier for taxi, takeoff and landing.', '', 'plane')
 + card('And the rest of the flight?', '', rows([('moon', 'He’s fallen asleep', 'Keep him buckled in, or held on your lap.'),
                                               ('diaper', 'He needs a fresh diaper', 'Ask which bathroom has a changing table.')]))
 + gk('He’s allowed to be on that plane, too.', 'If he cries, comfort him however works. Most people get it.', 'heart')
 + nxt('You’ve landed', 'fx-arrive') + EXPLORE)
P['fx-arrive'] = (tabs(FK, FL, 3)
 + opening('AFTER LANDING', 'You made it.', 'Before anything else, get him settled.', 'away')
 + card('A few things before you unpack.', '', path([('', 'At the airport', 'Feed and change', 'Follow his cues, not the clock.'),
                                            ('', 'On the way', 'His ride', 'His car seat, ready before the first drive.'),
                                            ('', 'At your stay', 'His bed', 'A firm, flat, empty sleep space.')]))
 + card('A different time zone?', 'Let him nap when he’s tired. Get outside in daylight and shift bedtime a little each day.',
        link('Sleep in a new time zone', "openPage('chg:Sleep:d:away')"))
 + gk('Today doesn’t need a plan.', 'A feed, a nap and a quiet afternoon are plenty for day one.', 'heart')
 + nx2('Staying the night?', 'Same baby, different room.', 'away') + EXPLORE)

# ---------------- Going abroad (3 tabs) ----------------
AK, AL = ['ax-before', 'ax-arrive', 'ax-there'], ['Before you go', 'When you arrive', 'While you’re there']
P['ax-before'] = (tabs(AK, AL, 0)
 + opening('GOING ABROAD', 'Before you even start packing.', 'His passport can take weeks, so start there.', 'abroad')
 + card('A little countdown.', '', path([('', 'As soon as you can', 'Apply for his passport', 'He needs his own, and it can take weeks.'),
                                         ('', '4–6 weeks before', 'Ask about vaccines', 'A travel-health visit with his pediatrician.'),
                                         ('', 'Before you go', 'Save emergency info', 'The emergency number, a clinic and insurance.'), ('', 'Departure day', 'Keep the essentials close', 'His documents and next feed, within reach.')])
        + link('Passports for children', WEB('https://travel.state.gov/en/passports/apply/child/under-16.html')))
 + card('Just one parent going?', 'You may need a notarized letter from the other parent, or proof of sole custody.',
        link('Traveling with a child', WEB('https://travel.state.gov/en/international-travel/planning/personal-needs/minors.html')))
 + ag((0, 6, gk('Too young for some shots.', 'Measles shots start at 6 months. Ask his pediatrician what protects him on this trip.', 'therm')),
      (6, 12, gk('A shot he might get early.', 'Pediatricians recommend an early measles shot. He still gets the usual doses later.', 'therm')),
      (12, 99, gk('Both measles shots before you go.', 'Ask his pediatrician about giving the second dose early, at least 4 weeks after the first.', 'therm')))
 + F(n=card('His milk comes with you.', 'Nursing travels easily. Plan on safe water for washing your hands and anything he drinks from.', link('Trip packing list', "oaTripOpenFor('abroad')")),
     p=card('How will you keep his milk cold?', 'Pack a cooler with ice packs, and plan where you’ll wash and store pump parts.', link('Trip packing list', "oaTripOpenFor('abroad')")),
     f=card('Will you find his formula there?', 'Bring enough of his usual formula, or check it’s sold there.', link('Trip packing list', "oaTripOpenFor('abroad')")))
 + nxt('When you arrive', 'ax-arrive') + EXPLORE)
P['ax-arrive'] = (tabs(AK, AL, 1)
 + opening('WHEN YOU ARRIVE', 'A new place, a familiar routine.', 'His ride, bed and milk first. Exploring can wait.', 'away')
 + card('First things first.', '', path([('', 'Getting there', 'His ride', 'His car seat, ready before the first ride.'),
                                         ('', 'At your stay', 'His bed', 'A firm, flat, empty crib or travel crib.'),
                                         ('', 'Back to basics', 'His milk', F(n='A comfortable place to nurse.', p='Safe milk storage, and a place to wash parts.', f='His formula and safe water, ready to go.'))]))
 + card('Is the tap water safe?', 'If not, use sealed bottled water, or water boiled for a minute, ' + F(n='for anything he drinks.', p='for his bottles and pump parts.', f='for his formula and washing bottles.'), '', 'drop')
 + card('Mosquitoes where you’re going?', 'Tuck netting over his crib and stroller so he can’t pull it loose.', '', 'net')
 + gk('Keep day one simple.', 'A feed, a nap and a little walk might be plenty.', 'heart')
 + nxt('While you’re there', 'ax-there') + EXPLORE)
P['ax-there'] = (tabs(AK, AL, 2)
 + opening('WHILE YOU’RE THERE', 'A few small swaps at mealtimes.', 'Tummy bugs abroad mostly come from water and food.', 'abroad')
 + card('Where tap water isn’t safe.', '', igrid([('drop', 'Safe water', 'Bottled or boiled'), ('ice', 'No ice', 'It’s made from tap water'), ('fruit', 'Cook or peel', 'Hot food, or fruit you peel')])
        + para(agc((0, 6, 'These are for your meals for now.'), (6, 99, 'For him too, in textures he can manage.'))))
 + gk('One thing can stay the same.', 'His usual feeds and bedtime can make a new place feel like home.', 'moon')
 + card('And if he gets a tummy bug?', agc((0, 6, 'Keep offering his usual milk, since babies dry out fast. A doctor may suggest a rehydration drink.'), (6, 99, 'Keep offering his milk, and familiar foods if he wants them. A doctor may suggest a rehydration drink.')), '', 'bottle')
 + card('When to call a doctor.', '', rows([('phone', 'Call soon', 'Fewer wet diapers, a dry mouth, or diarrhea or vomiting that won’t stop.'),
                                          ('therm', 'Get care now', ag((0, 3, '100.4°F or higher, blood in his poop, or a fever after a malaria-risk area.'), (3, 99, 'Blood in his poop, or any fever after a malaria-risk area.')))])
        + link('Advice for where you’re going', WEB('https://wwwnc.cdc.gov/travel/')))
 + act('Get help right away.', 'Hard to wake, struggling to breathe, blue or gray lips, or very few wet diapers? Call the local emergency number.')
 + EXPLORE)

# ---------------- Pool or beach (2 tabs) ----------------
WK, WL = ['wx-pool', 'wx-beach'], ['Pool', 'Beach']
URGENT = act('Get help right away.', 'Blue or gray lips, trouble breathing or not responding? Call 911. Went under, even briefly? Get him checked.')
ENOUGH = lambda h: card(h, '', rows([('snow', 'Shivering or chilly?', 'Get out, dry him and warm him up.'),
                                     ('sun', 'Flushed and fussy?', 'Move somewhere cool and offer his usual milk.'),
                                     ('heart', 'Not enjoying it?', 'Dry off and call it a day.')]))
P['wx-pool'] = (tabs(WK, WL, 0)
 + opening('POOL DAY', 'His first dip is with you.', 'Hold him in the water, and stay within reach near it.', 'water')
 + card('What does he need for the pool?', '', rows([('diaper', 'Swim diapers, and a regular one', 'Most pools need them in the water.'),
                                                  ('towel', 'A hooded towel', 'Wrap him up as soon as he’s out.')]) + link('Full pool packing list', "oaTripOpenFor('water')"))
 + card('Floaties don’t replace your arms.', 'Arm bands and rings can slip or tip, so keep a hand on him the whole time.', pins('pool.jpg', [], '50% 40%'))
 + hu('“I’ve got him.”', 'Take turns watching him. Say out loud who’s taking over before you step away.', 'heartchat')
 + ENOUGH('A few minutes might be plenty.')
 + URGENT
 + EXPLORE)
P['wx-beach'] = (tabs(WK, WL, 1)
 + opening('BEACH DAY', 'The sea isn’t a bigger pool.', 'Go early, before the strongest sun, and home by nap time.', 'water')
 + card('What goes in the beach bag?', '', rows([('towel', 'A hooded towel and a dry outfit', 'Sand gets everywhere, so pack a spare.'),
                                                 ('diaper', 'Swim and regular diapers', 'Both, if he’ll go in the water.'),
                                                 ('bottle', 'His next feed and a hat', 'Sun and water make him hungry.')]) + link('Full beach packing list', "oaTripOpenFor('water')"))
 + card('Make a little base in the shade.', ag((0, 6, 'Under 6 months, shade, a hat and light clothes come first. Sunscreen only if there’s no shade.'),
                                               (6, 99, 'Shade and clothes come first. Then SPF 30 or higher, again every 2 hours.')),
        pins('beach-setup.jpg', [('Shade', 46, 10, 'r'), ('Sun hat', 35, 44, 'r'), ('In your arms', 26, 78, 'r')], '50% 50%'))
 + gk('That sand gets surprisingly hot.', 'Feel it before you set him down, and keep his feet on a towel or blanket.', 'sun')
 + card('Ready for a little dip?', 'Hold him the whole time, in calm, shallow water.', cnote('waves', 'Near a lake or the ocean, he needs a Coast Guard–approved life jacket for his weight.'))
 + ENOUGH('When he’s had enough.')
 + URGENT
 + nx2('Going out in the sun?', 'Hot days call for a little care.', 'weather')
 + EXPLORE)

FIX = {'#e3f0e6': '#fde3d3', '#e2efe6': '#fde3d3', '#e7effc': '#e9ecf6', '#f4dd8a': '#f6c39e', '#fff3dc': '#f6ebe4', '#fff6dc': '#f6ebe4', '#205c45': '#8a4a2c'}
def tidy(h):
    for a, b in FIX.items(): h = h.replace(a, b)
    return h.replace('<b class="chev">›</b>', '')
P['fly'], P['abroad'], P['water'] = P['fx-book'], P['ax-before'], P['wx-pool']
out = {k: pron(tidy(v)) for k, v in P.items()}
json.dump(out, open(HERE + '/pages.json', 'w'), ensure_ascii=False)
ICONS = {k: tidy(ART[k]) for k in ['diaper', 'wipes', 'shirt', 'hand', 'cloth', 'pump', 'bottle', 'scarf', 'tin', 'bottle2', 'bowl', 'cup', 'paci', 'sun', 'wind',
                                     'moon', 'therm', 'passport', 'plane', 'car', 'waves', 'stroller', 'heart']}
head = ('/* Ahead · Outings gear and trip pages (Dec 21): Yarden’s mobile mock, rebuilt from the Outings components.\n'
        '   Generated by design-src/outings-gear-trips/build_gt.py. Edit copy there, then run it again. One page per trip:\n'
        '   fly, abroad and water open the tabbed pages. <!--Aa/Ac:lo-hi--> age lines, <!--F:n|p|f--> feeding lines. */\n')
open(REPO + '/js/outings-gear-trips-data.js', 'w').write(head + 'Object.assign(window.OAX_DATA, ' + json.dumps(out, ensure_ascii=False) + ');\nwindow.OAX_ICONS = ' + json.dumps(ICONS) + ';\n')
open(REPO + '/css/outings-gear-trips.css', 'w').write(open(HERE + '/gt.css').read())
print('ok', {k: len(v) for k, v in out.items()})

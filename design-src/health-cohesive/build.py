#!/usr/bin/env python3
"""Builds the seven Health checkup pages in the approved 9-month visual direction."""
import os, shutil
OUT = os.path.dirname(os.path.abspath(__file__)) + '/site'
os.makedirs(OUT + '/img', exist_ok=True)
ASSETS = '/home/claude/yardenwalla/ahead-prototype/assets/health/'
for n in ['checkup-0', 'checkup-1', 'checkup-4', 'checkup-2', 'checkup-6', 'checkup-9', 'checkup-12']:
    shutil.copy(ASSETS + n + '.jpg', OUT + '/img/' + n + '.jpg')

G = '#205c45'
def svg(body, w=96, h=82, cls=''):
    return (f'<svg class="{cls}" viewBox="0 0 {w} {h}" fill="none" stroke="{G}" stroke-width="2.6" '
            f'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{body}</svg>')

SPARK = '<path d="M80 9l4-7M86 17l8-3M84 27l7 1" stroke-width="2.4"/>'
# ---------- illustrations (hand-drawn line style, soft fills) ----------
ART = {
 'chat': svg('<path fill="#e3f0e6" stroke="none" d="M8 32c0-12 10-19 23-19s23 7 23 19-10 19-23 19c-3 0-6 0-9-1l-9 6 2-9C10 44 8 39 8 32Z"/>'
             '<circle cx="22" cy="32" r="2.4" fill="'+G+'" stroke="none"/><circle cx="31" cy="32" r="2.4" fill="'+G+'" stroke="none"/><circle cx="40" cy="32" r="2.4" fill="'+G+'" stroke="none"/>'
             '<path fill="#fff" d="M44 30c0-11 9-18 21-18s21 7 21 18-9 18-21 18c-3 0-5 0-8-1l-8 6 2-8c-5-3-7-9-7-15Z"/>'
             '<path d="M65 39c-6-4-9-7-9-10 0-3 2-5 5-5 2 0 3 1 4 3 1-2 2-3 4-3 3 0 5 2 5 5 0 3-3 6-9 10Z"/>'
             '<path d="M78 6l3-5M85 11l6-3M87 19l6 0" stroke-width="2.2"/>', 100, 60),
 'heartchat': svg('<path fill="#e3f0e6" d="M14 28c0-11 9-18 21-18s21 7 21 18-9 18-21 18c-3 0-5 0-8-1l-8 6 2-8c-5-3-7-9-7-15Z"/><path d="M35 37c-6-4-9-7-9-10 0-3 2-5 5-5 2 0 3 1 4 3 1-2 2-3 4-3 3 0 5 2 5 5 0 3-3 6-9 10Z"/>'+'<path d="M60 8l3-5M66 13l6-3M68 21l6 0" stroke-width="2.2"/>', 80, 56),
 'scale': svg('<rect x="14" y="26" width="62" height="44" rx="12" fill="#e3f0e6"/><path d="M28 44a17 17 0 0 1 34 0"/><path d="M45 44l6-8"/><circle cx="45" cy="44" r="2.6" fill="'+G+'"/><path d="M30 70v4M60 70v4"/>'+SPARK),
 'bottle': svg('<path d="M38 8h14v8H38Z" fill="#fff"/><path d="M34 16h22v8H34Z" fill="#fdeee6"/><path fill="#fff" d="M33 24h24l3 9v32a7 7 0 0 1-7 7H37a7 7 0 0 1-7-7V33Z"/><path d="M30 40h13M30 50h10M30 60h13"/><path fill="#e3f0e6" stroke="none" d="M32 54h26v11a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6Z" opacity=".9"/>'+SPARK),
 'heart': svg('<path fill="#e3f0e6" d="M43 70C33 64 8 48 9 29 10 10 34 9 43 27 53 8 78 12 79 31c1 18-25 33-36 39Z"/><path d="M22 29q1-7 8-9"/><path d="M76 8l4-7M83 15l8-3" stroke-width="2.4"/>'),
 'syringe': svg('<g transform="rotate(40 46 41)"><rect x="34" y="20" width="22" height="34" rx="2" fill="#e3f0e6"/><path d="M40 6h10v14M33 6h24M30 20h30M45 54v22M34 30h8M34 38h7M34 46h8"/></g>'+SPARK),
 'drop': svg('<path fill="#e7ebf8" d="M44 8C34 25 18 43 18 56a26 26 0 0 0 52 0C70 43 54 25 44 8Z"/><path d="M29 56q0 10 10 13"/>'+SPARK),
 'shield': svg('<path fill="#e3f0e6" d="M44 8 72 18v20c0 18-12 30-28 36C28 68 16 56 16 38V18Z"/><path d="M44 30v20M34 40h20"/>'),
 'moon': svg('<path fill="#e7ebf8" d="M52 10C27 6 12 25 16 46c4 22 33 31 52 15-27 5-43-28-16-51Z"/><path d="M62 18l2 6 6 2-6 2-2 6-2-6-6-2 6-2Zm14 20 2 4 4 1-4 2-2 5-1-5-5-1 5-2Z" fill="#fff"/><path d="M70 10h7l-7 7h7" stroke-width="2.2"/>'),
 'bowl': svg('<path fill="#fdeee6" d="M14 40h62a31 25 0 0 1-62 0Z"/><path d="M30 72h30"/><path d="M58 40 78 10"/><ellipse cx="80" cy="8" rx="5" ry="3" transform="rotate(-55 80 8)" fill="#fff"/><path d="M24 50q4 6 10 8"/>'),
 'crawl': svg('<circle cx="24" cy="30" r="12" fill="#e3f0e6"/><circle cx="21" cy="29" r="1.5" fill="'+G+'"/><path d="M19 35q4 3 8 0"/><path fill="#fff" d="M36 34c8-6 26-6 34 2 6 6 4 16-4 18H44c-8 0-12-6-10-12"/><path d="M42 54l-4 14h-8M62 54l6 14h8"/><path d="M30 40l-4 12"/><path d="M8 20l-4-4M12 13l-2-6" stroke-width="2.2"/>'),
 'blocks': svg('<rect x="12" y="44" width="28" height="28" rx="4" fill="#fdeee6"/><rect x="46" y="44" width="28" height="28" rx="4" fill="#e7ebf8"/><rect x="29" y="14" width="28" height="28" rx="4" fill="#e3f0e6" transform="rotate(-6 43 28)"/><path d="M22 58h8M56 52v12M38 22l6 12 6-12"/>'+SPARK),
 'tooth': svg('<path fill="#fff" d="M26 14c-8 0-14 7-12 18 2 9 6 13 7 24 1 9 3 16 8 16 6 0 5-14 9-20 2-3 5-3 7 0 4 6 3 20 9 20 5 0 7-7 8-16 1-11 5-15 7-24 2-11-4-18-12-18-7 0-10 4-16 4s-9-4-15-4Z"/><path d="M26 24q4-4 9-3"/>'+SPARK),
 'video': svg('<rect x="10" y="16" width="60" height="44" rx="8" fill="#e3f0e6"/><path d="M34 29v18l15-9Z" fill="#fff"/><path d="M70 30l14-8v32l-14-8"/><path d="M22 66h36"/>'+SPARK),
 'eye': svg('<path fill="#fff6dc" d="M8 41s14-22 36-22 36 22 36 22-14 22-36 22S8 41 8 41Z"/><circle cx="44" cy="41" r="11" fill="#fff"/><circle cx="44" cy="41" r="4.5" fill="'+G+'"/>'),
 'steth': svg('<path d="M24 10v18a16 16 0 0 0 32 0V10"/><path d="M40 44v8a17 17 0 0 0 34 0v-6"/><circle cx="74" cy="40" r="7" fill="#e7ebf8"/><path d="M20 10h8M52 10h8"/>'),
 'face': svg('<circle cx="44" cy="42" r="28" fill="#fdeee6"/><circle cx="35" cy="38" r="2.6" fill="'+G+'"/><circle cx="53" cy="38" r="2.6" fill="'+G+'"/><path d="M34 52q10 6 20 0"/><path d="M14 22q6-6 12-6"/>'),
 'cup': svg('<path fill="#e7ebf8" d="M26 24h36l-4 44a6 6 0 0 1-6 5H36a6 6 0 0 1-6-5Z"/><path d="M62 34h6a8 8 0 0 1 0 16h-8M30 40h28"/><path d="M38 24v-8h12v8"/>'),
 'cake': svg('<rect x="16" y="42" width="58" height="28" rx="6" fill="#fdeee6"/><path d="M16 52q7 6 14 0t15 0 15 0 14 0"/><path d="M45 42V28" /><path fill="#fff6dc" d="M45 18c-4 4-4 8 0 10 4-2 4-6 0-10Z"/><path d="M24 28l-4-6M68 28l4-6M45 10V4" stroke-width="2.2"/>'),
 'growth': svg('<rect x="10" y="12" width="70" height="56" rx="10" fill="#e3f0e6"/><path d="M20 56c14-4 26-10 36-20 6-6 11-12 16-14"/><circle cx="34" cy="51" r="3.4" fill="#fff"/><circle cx="52" cy="40" r="3.4" fill="#fff"/><circle cx="70" cy="24" r="4" fill="'+G+'"/>'+SPARK),
 'sofa': svg('<path fill="#e7ebf8" d="M14 44a8 8 0 0 1 16 0v4h36v-4a8 8 0 0 1 16 0v18H14Z"/><path d="M22 44V32a10 10 0 0 1 10-10h32a10 10 0 0 1 10 10v12M20 62v6M76 62v6"/><path d="M66 14h6l-6 6h6" stroke-width="2.2"/>'),
 'bunny': svg('<path fill="#fff" d="M30 52c-7 5-9 16-4 23h40c5-7 3-18-4-23"/>'
              '<ellipse cx="33" cy="76" rx="8" ry="5" fill="#fff"/><ellipse cx="59" cy="76" rx="8" ry="5" fill="#fff"/>'
              '<path d="M36 62q-2 6 2 9M56 62q2 6-2 9"/>'
              '<path fill="#fff" d="M30 22C20 14 8 18 9 30c1 10 8 20 16 22 6 1 7-6 5-12Z"/><path fill="#fff" d="M62 22c10-8 22-4 21 8-1 10-8 20-16 22-6 1-7-6-5-12Z"/>'
              '<path d="M16 30q2 8 8 14M76 30q-2 8-8 14" stroke="#f3bfae" stroke-width="3"/>'
              '<ellipse cx="46" cy="36" rx="20" ry="18" fill="#fff"/>'
              '<circle cx="39" cy="35" r="2.3" fill="'+G+'" stroke="none"/><circle cx="53" cy="35" r="2.3" fill="'+G+'" stroke="none"/>'
              '<path d="M44 41h4l-2 2Z" fill="'+G+'"/><path d="M42 45q4 3 8 0"/><circle cx="34" cy="41" r="2.6" fill="#f8d3c6" stroke="none"/><circle cx="58" cy="41" r="2.6" fill="#f8d3c6" stroke="none"/>', 92, 84),
 'info': svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>', 24, 24),
 'pen': svg('<path d="m17 64 7-21L60 7q5-5 11 1l5 5q6 6 1 11L40 61l-23 3Zm9-22 15 15M55 14l15 15"/>', 96, 82),
 'paper': svg('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>', 24, 24),
 'save': '<svg class="save" viewBox="0 0 14 18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 1.5h10v15l-5-3.6-5 3.6Z"/></svg>',
}
TINT = ['c0', 'c1', 'c2']

def link(text, icon=None):
    ic = ART[icon].replace('class=""', 'class="linkart"') if icon else ''
    return f'<div class="link">{ic}<span>{text}</span><b>›</b></div>'
def bubbles(items):
    out = '<div class="prompts">'
    for i, (ic, t) in enumerate(items):
        out += (f'<button class="prompt" aria-pressed="false"><span class="qicon {TINT[i % 3]}">{ART[ic]}</span>'
                f'<span class="bubble">{t}</span></button>')
    return out + '</div>'
def card(h, p, inner='', corner=None, cls=''):
    c = f'<div class="corner">{ART[corner]}</div>' if corner else ''
    if cls == 'sparkc':
        c = f'<svg class="cspark" viewBox="0 0 30 30" fill="none" stroke="{G}" stroke-width="3" stroke-linecap="round"><path d="M6 4l5 8M16 3l1 9M22 12l7-3"/></svg>'
    return f'<section class="card {cls}"><h2>{h}</h2>{c}<p>{p}</p>{inner}</section>'
def feature(label, h, p, art):
    lab = f'<div class="eyebrow">{label}</div>' if label else ''
    return f'<section class="card mint feature"><div class="spot">{ART[art]}</div><div class="copy">{lab}<h2>{h}</h2><p>{p}</p></div></section>'
def note(icon, text):
    return f'<div class="note">{ART[icon]}<p>{text}</p></div>'
def pair(items):
    return '<div class="pair">' + ''.join(
        f'<div class="pairitem {TINT[i]}">{ART[a]}<div><strong>{b}</strong><small>{s}</small></div></div>' for i, (a, b, s) in enumerate(items)) + '</div>'
def symptoms(items):
    return '<div class="symptoms">' + ''.join(f'<div><span class="qicon {TINT[i]}">{ART[a]}</span><strong>{t}</strong></div>' for i, (a, t) in enumerate(items)) + '</div>'
def nxt(when, h, p, href):
    return f'<a class="next" href="{href}"><small>Next · {when}</small><strong>{h}</strong><p>{p}</p><b>›</b></a>'
NOTES = link('Your questions &amp; notes', 'pen')
DONE = '<button class="complete">We’ve been to this checkup</button>'

STAGES = ['week-1', 'month-1', 'month-2', 'month-4', 'month-6', 'month-9', 'month-12']
LABEL = {'week-1': '1st week', 'month-1': '1 month', 'month-2': '2 months', 'month-4': '4 months', 'month-6': '6 months', 'month-9': '9 months', 'month-12': '12 months'}

PAGES = {
 'week-1': dict(age='1st week', img='checkup-0', pos='50% 20%', k='FIRST CHECKUP · COMING UP', h='Is he settling in out here?',
   p='You’ve had a few days to figure each other out. This visit shows how he’s doing on the outside.',
   body=[
    card('First stop: the scale.', 'He may weigh a little less than at birth. That’s expected.', link('Why babies dip, then gain'), 'scale'),
    feature('GOOD TO KNOW', 'Those diapers tell a story.', 'Expect questions about feeds and diapers, plus a jaundice check.', 'bottle'),
    card('Before you head home…', 'Ask when they’d like to see him next.',
         bubbles([('bottle', 'Is he getting enough milk?'), ('scale', 'Do we need a weight recheck?'), ('eye', 'Is his jaundice anything to watch?')]) + NOTES, 'chat'),
    card('Any shots?', 'Usually none if he had hepatitis B at birth. Ask about protection from RSV, a common winter virus.', link('Vaccines &amp; screenings', 'shield'), 'shield'),
    note('paper', 'Bring his hospital papers. They have his birth weight, screenings and vaccines.'),
   ], next=('at 1 month', 'All those feeds add up.', 'A first real look at how he’s growing.', 'month-1.html')),
 'month-1': dict(age='1 month', img='checkup-1', pos='50% 10%', k='1-MONTH CHECKUP · COMING UP', h='All those feeds add up.',
   p='A month of feeds, diapers and not much sleep. Now you get to see how he’s growing.',
   body=[
    card('This time, there’s a little history.', 'They’ll weigh and measure him to see how he’s growing over time.', link('How to read his growth chart'), 'growth'),
    card('Now for all those little questions.', 'After the exam, bring up whatever’s on your mind.',
         bubbles([('moon', 'Can he sleep longer at night?'), ('face', 'Is this much fussiness normal?'), ('bottle', 'Is he eating enough?')]) + NOTES, 'heartchat'),
    feature('GOOD TO KNOW', 'And how are you doing?', 'Feeding struggles, worry, feeling overwhelmed: it’s all fair game.', 'heart'),
    card('Any shots?', 'Usually not. His next hepatitis B shot often comes with his 2-month shots.', link('Vaccines &amp; screenings', 'shield'), 'shield'),
   ], next=('at 2 months', 'His first big shot day.', 'Here’s how the day usually goes.', 'month-2.html')),
 'month-2': dict(age='2 months', img='checkup-4', pos='50% 30%', k='2-MONTH CHECKUP · COMING UP', h='His first big shot day.',
   p='The usual checkup, with one big new thing at the end. Here’s how the day usually goes.',
   body=[
    card('The first part will feel familiar.', 'Weighed, measured and checked, just like last time.',
         bubbles([('scale', 'Is his weight gain on track?'), ('moon', 'Can we stop waking him to feed?')]) + NOTES, 'steth'),
    card('Then comes the new part.', 'Some vaccines come combined, and one is by mouth.',
         pair([('syringe', '6 vaccines', 'Against 8 illnesses'), ('drop', '1 by mouth', 'The rest are shots')]) + link('What he’s getting &amp; why'), 'syringe'),
    feature('GOOD TO KNOW', 'The crying is the hard part.', 'Especially for you. Dress him in something easy to take off, have a feed ready and give him lots of cuddles.', 'heart'),
    card('When you get home…', 'He may be off for a day or two.',
         symptoms([('moon', 'Sleepier'), ('heart', 'Fussier'), ('syringe', 'Sore legs')]) + link('After shots: what’s normal &amp; when to call'), 'sofa'),
   ], next=('at 4 months', 'Round two. You know the drill.', 'A familiar visit, with more to talk about.', 'month-4.html')),
 'month-4': dict(age='4 months', img='checkup-2', pos='50% 30%', k='4-MONTH CHECKUP · COMING UP', h='Round two. You know the drill.',
   p='Same checkup, much more curious baby. And probably more questions from you.',
   body=[
    card('And what’s been on your mind?', 'By now, you’ve probably got a few questions of your own.',
         bubbles([('moon', 'Why has his sleep changed?'), ('bowl', 'When should we start solids?'), ('blocks', 'Should he be rolling yet?')]) + NOTES, 'heartchat'),
    feature('GOOD TO KNOW', 'Show them what he’s been up to.', 'A short video from home can show what you’re wondering about.', 'video'),
    card('Remember those shots?', 'Mostly second doses. This time, you know what to expect.',
         link('What he’s getting &amp; why') + link('After his shots: when to call'), 'syringe'),
    note('info', 'Mostly breastfed? Ask about iron. Babies born early may have a different plan.'),
   ], next=('at 6 months', 'Halfway to one!', 'Food, movement and maybe a little tooth.', 'month-6.html')),
 'month-6': dict(age='6 months', img='checkup-6', pos='50% 15%', k='6-MONTH CHECKUP · COMING UP', h='Halfway to one!',
   p='Remember when it was all about milk and diapers? There’s a whole lot more to talk about this time.',
   body=[
    card('So, has he tried food yet?', 'Expect this question. It’s okay if you haven’t started yet.',
         bubbles([('bottle', 'How much milk does he still need?'), ('drop', 'Does he need extra iron?'), ('bowl', 'When do we try allergens?')]) + NOTES, 'bowl'),
    card('Show off his new tricks.', 'Tell the doctor what he does at home. No performing needed.', '', 'blocks'),
    feature('GOOD TO KNOW', 'A little tooth already?', 'Mention it. They may brush on a quick fluoride coating to protect it.', 'tooth'),
    card('Another round, plus flu.', 'He can now get flu and COVID. A first flu season is two doses.',
         link('What he’s getting &amp; why') + link('After his shots: when to call'), 'syringe'),
   ], next=('at 9 months', 'A lot’s happened since last time.', 'Three months is a long time in baby world.', 'month-9.html')),
 'month-9': dict(age='9 months', img='checkup-9', pos='50% 15%', k='9-MONTH CHECKUP · COMING UP', h='A lot’s happened since last time.',
   p='Three months is a long time in baby world. He’s moving, eating and showing a lot more personality.',
   body=[
    card('So, how are things going?', 'You’ll have the usual weigh-in and exam, plus plenty to talk about.',
         bubbles([('crawl', 'Should he be crawling by now?'), ('bowl', 'Is he eating enough actual food?'), ('moon', 'Why is he waking up again?')]) + NOTES, 'chat'),
    feature('GOOD TO KNOW', 'He might not love the doctor this time.', 'He may have stronger opinions now, and want to stay in your arms.', 'bunny'),
    card('And the good news?', 'If he’s up to date on his vaccines, you might get a break from shots this time.', link('Vaccines &amp; screenings', 'shield'), None, 'sparkc'),
    note('info', 'You may fill out a short questionnaire. Just answer from what you see at home.'),
   ], next=('at 12 months', 'A whole year of growing.', 'The next visit is a step into toddlerhood.', 'month-12.html')),
 'month-12': dict(age='12 months', img='checkup-12', pos='50% 55%', k='12-MONTH CHECKUP · COMING UP', h='A whole year of growing.',
   p='Remember the tiny baby at his first weigh-in? A year later, you’re getting ready for toddlerhood.',
   body=[
    card('The big talk: food and milk.', 'After the usual exam, expect to talk about a big shift: food takes the lead, with milk alongside.',
         '<div class="transition"><div>' + ART['bottle'] + '<strong>Until now</strong><small>Milk first, food alongside</small></div><b>→</b><div>' + ART['bowl'] + '<strong>From here</strong><small>Meals and snacks, milk alongside</small></div></div>'
         + bubbles([('cup', 'How do we move on from bottles?'), ('bottle', 'How much milk does he need?')]) + NOTES),
    card('A different kind of poke.', 'There may be a quick blood test for iron or lead.', link('His first blood tests'), 'drop'),
    card('And some new vaccines, too.', 'Like measles, mumps and rubella. A mild fever or rash a week or two later is normal.',
         link('What he’s getting &amp; why') + link('After his shots: when to call'), 'syringe'),
   ], next=None, celebrate=('You grew a little this year, too.', 'Think how much you’ve learned since his first visit.', 'Next checkup · 15 months')),
}

CSS = open(os.path.dirname(os.path.abspath(__file__)) + '/style.css').read()

for i, key in enumerate(STAGES):
    d = PAGES[key]
    lo = max(0, min(i - 1, len(STAGES) - 4)); win = STAGES[lo:lo + 4]
    tabs = ''.join(f'<a href="{s}.html" class="{"active" if s == key else ""}">{LABEL[s]}</a>' for s in win)
    hero = (f'<section class="hero"><div class="herocopy"><div class="eyebrow">{d["k"]}</div><h1>{d["h"]}</h1><p>{d["p"]}</p></div>'
            f'<img class="heroimage" src="img/{d["img"]}.jpg" style="object-position:{d["pos"]}" alt="">'
            f'<svg class="spark" viewBox="0 0 30 30" fill="none" stroke="{G}" stroke-width="3" stroke-linecap="round"><path d="M5 12 8 3M13 15l8-7m-3 16 9-2"/></svg></section>')
    end = DONE
    if d.get('next'):
        end += nxt(*d['next'])
    if d.get('celebrate'):
        c = d['celebrate']
        end += f'<section class="celebrate">{ART["cake"]}<div><h2>{c[0]}</h2><p>{c[1]}</p><small>{c[2]}</small></div></section>'
    html = (f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>Ahead · Health · {LABEL[key]}</title><style>{CSS}</style></head><body><main class="phone"><header>'
            f'<div class="brand"><div class="logo">ahead<i>.</i></div><div class="avatar">T</div></div>'
            f'<div class="head"><span class="back">‹</span><strong>Health</strong><small>Theo · {d["age"]}</small></div>'
            f'<div class="seg"><span class="active">Checkups</span><span>Sick days</span></div><nav class="tabs">{tabs}</nav></header>'
            + hero + ''.join(d['body']) + end +
            '</main><script>document.querySelectorAll(".prompt").forEach(b=>b.onclick=()=>b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true"));'
            'const c=document.querySelector(".complete");c.onclick=()=>{c.classList.toggle("done");c.textContent=c.classList.contains("done")?"✓ Checkup complete":"We’ve been to this checkup"};</script></body></html>')
    open(f'{OUT}/{key}.html', 'w').write(html)
print('built', len(STAGES), 'pages in', OUT)

# ---------------- Sick days (9 months) ----------------
ART.update({
 'therm': svg('<rect x="38" y="8" width="16" height="52" rx="8" fill="#fbebdf" transform="rotate(30 46 34)"/><circle cx="34" cy="64" r="10" fill="#fbebdf"/><path d="M50 26l-14 26" stroke-width="3"/><path d="M58 20l6 2M60 30l6 0" stroke-width="2"/>'),
 'wind': svg('<path d="M12 30h42a10 10 0 1 0-10-10M12 44h56a10 10 0 1 1-10 10M12 58h30"/>'),
 'spots': svg('<circle cx="30" cy="28" r="4" fill="'+G+'"/><circle cx="52" cy="22" r="3.5" fill="'+G+'"/><circle cx="44" cy="42" r="4" fill="'+G+'"/><circle cx="64" cy="40" r="3.5" fill="'+G+'"/><circle cx="32" cy="54" r="3.5" fill="'+G+'"/><circle cx="56" cy="60" r="4" fill="'+G+'"/>'),
 'tummy': svg('<path fill="#fff" d="M38 10v10c0 6 6 9 14 9 12 0 22 8 22 20 0 14-12 22-26 22-12 0-20-7-20-15 0-7 5-11 11-11 6 0 9 4 9 8"/>'),
 'pulse': svg('<path fill="#fff" d="M44 72C33 66 8 50 9 30 10 10 35 9 44 27 54 8 79 12 80 31c1 19-25 35-36 41Z"/><path d="M14 40h16l6-10 8 20 6-14 4 4h20" stroke="#c4553f"/>'),
 'phone': svg('<path fill="#e3f0e6" d="M30 14l10 14-7 7c4 9 10 15 19 19l7-7 14 10-6 12c-24 2-50-24-49-49Z"/><path d="M60 14a20 20 0 0 1 14 14M58 4a30 30 0 0 1 24 24" stroke-width="2.4"/>'),
 'kit': svg('<rect x="12" y="26" width="66" height="44" rx="8" fill="#e3f0e6"/><path d="M34 26v-8h22v8M45 38v20M35 48h20"/><path d="M76 12l4-7M83 20l8-3" stroke-width="2.2"/>'),
 'sickbunny': svg('<path fill="#e3f0e6" stroke="none" d="M6 124c10-30 40-44 74-44s64 14 74 44Z"/><path d="M6 124c10-30 40-44 74-44s64 14 74 44"/>'
     '<ellipse cx="50" cy="50" rx="28" ry="13" transform="rotate(-28 50 50)" fill="#fff"/><ellipse cx="106" cy="50" rx="28" ry="13" transform="rotate(28 106 50)" fill="#fff"/>'
     '<path d="M36 52q10-8 22-6M120 52q-10-8-22-6" stroke="#f3bfae" stroke-width="3"/>'
     '<ellipse cx="78" cy="66" rx="27" ry="23" fill="#fff"/><circle cx="69" cy="64" r="2.8" fill="'+G+'" stroke="none"/><circle cx="87" cy="64" r="2.8" fill="'+G+'" stroke="none"/>'
     '<path d="M75 71h6l-3 3Z" fill="'+G+'"/><path d="M73 78q5 2 10 0"/><circle cx="63" cy="72" r="3.4" fill="#f8d3c6" stroke="none"/><circle cx="93" cy="72" r="3.4" fill="#f8d3c6" stroke="none"/>'
     '<ellipse cx="62" cy="90" rx="10" ry="6" fill="#fff"/><ellipse cx="94" cy="90" rx="10" ry="6" fill="#fff"/>'
     '<g transform="rotate(28 130 54)"><rect x="124" y="26" width="12" height="40" rx="6" fill="#fbebdf"/><circle cx="130" cy="68" r="7" fill="#fbebdf"/><path d="M130 40v24"/></g>'
     '<path d="M118 10l3-7M128 16l7-3M116 24l-6-3" stroke-width="2.4"/>', 160, 124),
})
def srow(ic, tint, t, s):
    return (f'<a class="srow"><span class="qicon {tint}">{ART[ic]}</span><span class="bubble two"><b>{t}</b><small>{s}</small></span><b class="chev">›</b></a>')
sick = (
 '<section class="hero sickhero"><div class="herocopy"><div class="eyebrow">SICK DAYS</div><h1>Not himself today?</h1>'
 '<p>You don’t have to know what’s wrong to know where to start.</p></div><div class="sickart">'+ART['sickbunny']+'</div></section>'
 '<a class="card urgent"><span class="spot">'+ART['pulse']+'</span><div class="copy"><div class="eyebrow">FIRST</div><h2>When not to wait.</h2><p>Trouble breathing, hard to wake or other urgent signs.</p></div><b class="chev">›</b></a>'
 '<section class="card"><h2>What are you noticing?</h2><div class="srows">'
 + srow('therm','c1','He feels warm.','Fever &amp; temperature')
 + srow('wind','c2','He’s stuffy or coughing.','Colds &amp; congestion')
 + srow('drop','c0','He’s not drinking much.','Feeding &amp; fluids')
 + srow('spots','c1','Something’s on his skin.','Rashes &amp; skin changes')
 + srow('tummy','c2','His tummy seems off.','Vomiting &amp; diarrhea')
 + srow('moon','c0','He’s just not himself.','Fussy or extra sleepy')
 + '</div></section>'
 + card('Thinking of calling the doctor?', 'You don’t need it all figured out. A few details help them understand.', link('What they’ll probably ask you'), 'phone')
 + '<a class="card mint feature"><div class="spot">'+ART['kit']+'</div><div class="copy"><div class="eyebrow">GOOD TO KNOW</div><h2>Build your sick day kit.</h2><p>A few simple things that make sick days easier.</p></div><b class="chev">›</b></a>'
)
html = (f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        f'<title>Ahead · Health · Sick days</title><style>{CSS}</style></head><body><main class="phone"><header>'
        f'<div class="brand"><div class="logo">ahead<i>.</i></div><div class="avatar">T</div></div>'
        f'<div class="head"><span class="back">‹</span><strong>Health</strong><small>Theo · 9 months</small></div>'
        f'<div class="seg"><a href="month-9.html">Checkups</a><span class="active">Sick days</span></div></header>' + sick + '</main></body></html>')
open(f'{OUT}/sick-days.html', 'w').write(html)
print('built sick-days')

# ---------------- Sick days v2: new styling, original content ----------------
ART.update({
 'therm2': svg('<g transform="rotate(30 46 40)"><rect x="38" y="6" width="16" height="50" rx="8" fill="#fff"/><circle cx="46" cy="62" r="11" fill="#fff"/><path d="M46 22v38" stroke="#c4553f" stroke-width="5"/><circle cx="46" cy="62" r="6" fill="#c4553f" stroke="none"/><path d="M54 18h6M54 28h6M54 38h6" stroke-width="2"/></g><path d="M72 10l4-7M80 18l7-3" stroke-width="2.4"/>'),
 'tissue': svg('<path fill="#fff" d="M14 40h62v28H14Z"/><path d="M30 40c0-10 6-16 15-20 9 4 15 10 15 20"/><path d="M14 52h62"/><path d="M14 22l-5-6M20 16l-2-7" stroke-width="2.2"/>'),
 'tummy2': svg('<path fill="#fff" d="M30 12c-4 16-16 22-16 38 0 14 12 22 30 22s30-8 30-22c0-16-12-22-16-38"/><circle cx="36" cy="46" r="1.6" fill="'+G+'"/><circle cx="52" cy="46" r="1.6" fill="'+G+'"/><path d="M40 56q4-3 8 0"/><path d="M72 18l5-5M76 28h7" stroke-width="2.2"/>'),
 'rash': svg('<path fill="#fff" d="M44 70C33 64 10 49 11 30 12 12 35 11 44 28 54 10 77 14 78 32c1 18-23 32-34 38Z"/><circle cx="32" cy="32" r="2.6" fill="#c4553f" stroke="none"/><circle cx="46" cy="40" r="2.6" fill="#c4553f" stroke="none"/><circle cx="58" cy="30" r="2.4" fill="#c4553f" stroke="none"/><circle cx="40" cy="52" r="2.4" fill="#c4553f" stroke="none"/><circle cx="56" cy="48" r="2.2" fill="#c4553f" stroke="none"/>'),
 'moon2': svg('<path fill="#fff" d="M50 10C26 8 12 28 17 48c5 20 32 28 50 14-26 4-40-30-17-52Z"/><path d="M64 20l2 6 6 2-6 2-2 6-2-6-6-2 6-2Zm12 22 2 4 4 1-4 2-2 4-1-4-5-2 5-1Z" fill="'+G+'" stroke="none"/>'),
 'bottle2': svg('<path d="M38 8h14v8H38Z" fill="#fff"/><path d="M34 16h22v8H34Z" fill="#fff"/><path fill="#fff" d="M33 24h24l3 9v32a7 7 0 0 1-7 7H37a7 7 0 0 1-7-7V33Z"/><path d="M30 42h12M30 52h9M30 62h12"/><path d="M66 18l5-5M70 28h7" stroke-width="2.2"/>'),
 'shieldsm': svg('<path fill="#fff" d="M12 2 20 5v6c0 5-3 9-8 11-5-2-8-6-8-11V5Z"/><path d="M12 8v7M8.5 11.5h7"/>', 24, 24),
 'bunnypeek': svg('<ellipse cx="50" cy="44" rx="28" ry="13" transform="rotate(-28 50 44)" fill="#fff"/><ellipse cx="106" cy="44" rx="28" ry="13" transform="rotate(28 106 44)" fill="#fff"/>'
     '<path d="M36 46q10-8 22-6M120 46q-10-8-22-6" stroke="#f3bfae" stroke-width="3"/>'
     '<ellipse cx="78" cy="60" rx="27" ry="23" fill="#fff"/><circle cx="69" cy="58" r="2.8" fill="'+G+'" stroke="none"/><circle cx="87" cy="58" r="2.8" fill="'+G+'" stroke="none"/>'
     '<path d="M75 65h6l-3 3Z" fill="'+G+'"/><path d="M73 72q5 2 10 0"/><circle cx="63" cy="66" r="3.4" fill="#f8d3c6" stroke="none"/><circle cx="93" cy="66" r="3.4" fill="#f8d3c6" stroke="none"/>'
     '<path d="M40 96c6-10 14-14 22-12M116 96c-6-10-14-14-22-12" />'
     '<ellipse cx="62" cy="86" rx="10" ry="6" fill="#fff"/><ellipse cx="94" cy="86" rx="10" ry="6" fill="#fff"/>'
     '<g transform="rotate(28 130 48)"><rect x="124" y="20" width="12" height="40" rx="6" fill="#fff"/><circle cx="130" cy="62" r="7" fill="#fff"/><path d="M130 34v26" stroke="#c4553f" stroke-width="4"/></g>'
     '<path d="M118 6l3-7M128 12l7-3" stroke-width="2.4"/>', 160, 100),
})
def sdrow(ic, bg, t, s):
    return f'<a class="sd-row"><span class="sd-ic" style="background:{bg}">{ART[ic]}</span><span class="sd-t"><b>{t}</b><small>{s}</small></span><b class="chev">›</b></a>'
sick2 = (
 '<section class="sd-hero"><div><h1>Not himself today?</h1><p>You don’t need to know what’s wrong to start.</p></div><img class="sd-art" src="img/hu-therm.svg" alt=""></section>'
 '<section class="sd-urgent"><div class="sd-ut">'+ART['shieldsm']+'<b>First, when not to wait.</b></div><p><strong>Call 911</strong> if he’s struggling to breathe, turning blue or can’t be woken.</p><a class="sd-ulink"><span>Other signs he needs urgent care</span><b class="chev">›</b></a></section>'
 '<section class="card sd-list"><h2>What are you noticing?</h2>'
 + sdrow('therm2','#e3f0e6','He feels warm','Fever &amp; temperature')
 + sdrow('tissue','#fbebdf','He’s stuffy or coughing','Colds &amp; congestion')
 + sdrow('bottle2','#e6e9f8','He’s not drinking much','Feeding &amp; hydration')
 + sdrow('rash','#e3f0e6','Something’s on his skin','Rashes &amp; skin changes')
 + sdrow('tummy2','#fbebdf','His tummy seems off','Vomiting &amp; diarrhea')
 + sdrow('moon2','#e6e9f8','He’s fussier or sleepier','Crying, energy &amp; behavior')
 + '</section>'
 + '<section class="card"><h2>Thinking of calling the doctor?</h2><div class="corner">'+ART['chat']+'</div><p>You don’t need to be sure something’s wrong. It’s okay to call and ask.</p>'+link('What they’ll probably ask you')+'</section>'
 + '<a class="card mint feature"><div class="spot">'+ART['kit']+'</div><div class="copy"><div class="eyebrow">GOOD TO KNOW</div><h2>Build your sick day kit.</h2><p>A few simple things that make sick days easier.</p></div><b class="chev">›</b></a>'
)
html = (f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        f'<title>Ahead · Health · Sick days</title><style>{CSS}</style></head><body><main class="phone"><header>'
        f'<div class="brand"><div class="logo">ahead<i>.</i></div><div class="avatar">T</div></div>'
        f'<div class="head"><span class="back">‹</span><strong>Health</strong><small>Theo · 9 months</small></div>'
        f'<div class="seg"><a href="month-9.html">Checkups</a><span class="active">Sick days</span></div></header>' + sick2 + '</main></body></html>')
open(f'{OUT}/sick-days.html', 'w').write(html)
print('built sick-days v2')

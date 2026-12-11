# Pumping day page v5 (Dec 11): fewer look-alike cards. Collide rows -> one trick -> two picture tiles. Good-to-know folded into row 1.
import build_day4 as d4
from build_night8 import TCSS
from build_night7 import CSS7
from build_night4 import CSS4 as CSSN4
PUMP = d4.PUMP
d4.build('day5_pumping.html', 'EXCLUSIVELY PUMPING', 'Feed. Pump. Wash. Repeat.', 'Feeding him is only part of the job.', PUMP,
  [('b', 'Bottles', ''), ('p', 'Pumps', 'p')], 'Two routines, one day.',
  [('When feeding and pumping collide.', [
     ('clock', 'It’s pump time, but he’s still eating.', 'Finish his feed, then pump. Regular matters more than exact.'),
     ('smile', 'He’s fussing and you’re nearly done.', 'A pacifier or your voice can buy you a few more minutes.'),
     ('hand', 'He needs picking up mid-pump.', 'Remove your flanges and set the bottles upright. Settle him, then finish pumping.')])])
AWAKE = ('<div class="art" style="background:#fdf0d8"><svg viewBox="0 0 120 52" width="120" height="52">'
  '<path d="M8 22h52l-5 18H13z" fill="#fff" stroke="#8f4a68" stroke-width="2" stroke-linejoin="round"/>'
  '<path d="M16 40l-4 9M52 40l4 9" stroke="#8f4a68" stroke-width="2" stroke-linecap="round"/>'
  '<circle cx="26" cy="17" r="8" fill="#f6dcc4" stroke="#8f4a68" stroke-width="2"/><circle cx="23.5" cy="16" r="1.3" fill="#2f2430"/><circle cx="28.5" cy="16" r="1.3" fill="#2f2430"/>'
  '<g transform="translate(78,4)"><path d="M2 0h22l-7 12H9z" fill="#fff" stroke="#8f4a68" stroke-width="2" stroke-linejoin="round"/>'
  '<path d="M8 12h10v4l3 4v24a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V20l3-4z" fill="#fff" stroke="#8f4a68" stroke-width="2"/><rect x="6.5" y="30" width="13" height="15" rx="1.5" fill="#f2b5cf"/></g></svg></div>')
SPLIT = ('<div class="art" style="background:#e7effc"><svg viewBox="0 0 120 52" width="120" height="52">'
  '<circle cx="36" cy="16" r="9" fill="#fff" stroke="#3d5f9e" stroke-width="2"/><path d="M20 48a16 16 0 0 1 32 0" fill="#fff" stroke="#3d5f9e" stroke-width="2"/>'
  '<circle cx="84" cy="16" r="9" fill="#fff" stroke="#8f4a68" stroke-width="2"/><path d="M68 48a16 16 0 0 1 32 0" fill="#fff" stroke="#8f4a68" stroke-width="2"/>'
  '<path d="M56 30h8M61 26l4 4-4 4M64 38h-8M59 34l-4 4 4 4" fill="none" stroke="#8a7a80" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>')
extra = (CSSN4 + CSS7 + TCSS.replace('</style>', '.ti span{flex:0}</style>'),
  '<div class="tr"><small>A LITTLE TRICK</small><b>Skip the wait for drying parts.</b><span>A second set of pump parts means a clean set is always ready.</span></div>'
  '<div class="th">More ways to get time back.</div><div class="tg">'
  f'<div class="ti">{AWAKE}<b>Pump with him close by.</b><span>Set him beside you. No need to wait for a nap.</span></div>'
  f'<div class="ti">{SPLIT}<b>Split the jobs.</b><span>Someone else feeds him while you pump.</span></div></div>')
h = open('day5_pumping.html').read()
h = h.replace('</head>', extra[0] + '</head>', 1).replace('</section><script>', extra[1] + '</section><script>', 1)
open('day5_pumping.html', 'w').write(h)
print('ok')

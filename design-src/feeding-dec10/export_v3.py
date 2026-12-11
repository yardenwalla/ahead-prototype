# Export the approved Dec 10 Feeding pages as static mock files for tools/feeding-v3/gen.py.
# One file per tab state (the app swaps templates when a tab is tapped). Run from this folder after the build_*.py scripts.
#   day4_nursing.html  -> ../feeding-dec5/dayn_0.html, dayn_1.html   (nursing families)
#   day4_pumping.html  -> ../feeding-dec5/dayp_0.html, dayp_1.html   (exclusively pumping)
#   night5_pump.html   -> ../feeding-dec5/ntp.html                   (Milk feeds nights, exclusively pumping)
import asyncio, os, re
from playwright.async_api import async_playwright
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'feeding-dec5')
JOBS = [('day4_nursing.html', '', 'dayn_0'), ('day4_nursing.html', '#b', 'dayn_1'),
        ('day4_pumping.html', '', 'dayp_0'), ('day4_pumping.html', '#b', 'dayp_1'),
        ('night5_pump.html', '', 'ntp')]
GRAB = '''() => {
  document.querySelectorAll('.apb,.aph,script').forEach(e => e.remove());
  document.querySelectorAll('[onclick]').forEach(e => e.removeAttribute('onclick'));
  const styles = [...document.querySelectorAll('style')].map(s => s.outerHTML).join('\\n');
  return [styles, document.querySelector('#P').innerHTML];
}'''
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 390, 'height': 844})
        for src, h, name in JOBS:
            await pg.goto('about:blank'); await pg.goto('file://' + os.path.abspath(src) + h); await pg.wait_for_timeout(1500)
            styles, body = await pg.evaluate(GRAB)
            html = f'<!doctype html><html><head><meta charset="utf-8">{styles}</head><body><section class="wph" id="P">{body}</section></body></html>'
            # .nv is the mock back bar in gen.py (dropped); the navy night card gets its own name
            html = re.sub(r'\.nv(?![\w-])', '.nvy', html); html = re.sub(r'class="nv"', 'class="nvy"', html)
            open(os.path.join(OUT, name + '.html'), 'w').write(html); print(name)
        await b.close()
asyncio.run(main())

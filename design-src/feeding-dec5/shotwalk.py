import asyncio
from playwright.async_api import async_playwright
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(viewport={'width':1300,'height':900},device_scale_factor=2)
        await pg.goto('http://localhost:8790/walk_v1.html'); await pg.wait_for_timeout(800)
        for s in 'NB':
            await (await pg.query_selector('#'+s)).screenshot(path=f'out/walk-{s}.png')
        await b.close()
asyncio.run(m())

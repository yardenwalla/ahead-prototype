import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        for s in ['n1','n2','n3','n4','n5','n6']:
            await pg.goto(f'http://localhost:8790/exp.html#{s}'); await pg.reload(); await pg.wait_for_timeout(500)
            el=await pg.query_selector('#'+s)
            await el.screenshot(path=f'out/{s}.png')
        await b.close()
asyncio.run(main())

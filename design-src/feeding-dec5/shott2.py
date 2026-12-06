import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        await pg.goto('http://localhost:8790/tiles2.html'); await pg.wait_for_timeout(700)
        await (await pg.query_selector('#T')).screenshot(path='out/tiles-page-bg.png')
        await pg.reload(); await pg.wait_for_timeout(700)
        await (await pg.query_selector('#T')).screenshot(path='out/T.png')
        await (await pg.query_selector('#S')).screenshot(path='out/S.png')
        await b.close()
asyncio.run(main())

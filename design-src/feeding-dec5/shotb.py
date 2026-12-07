import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg=await b.new_page(viewport={'width':3200,'height':1000},device_scale_factor=1.5)
        await pg.goto('http://localhost:8790/board.html'); await pg.wait_for_timeout(1200)
        await pg.screenshot(path='out/board.png',full_page=True)
        for k in ['newborn','milk','ready','first','finger','family','sheet']:
            await (await pg.query_selector('#s-'+k)).screenshot(path=f'out/b-{k}.png')
        await b.close()
asyncio.run(main())

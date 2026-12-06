import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        for n in ['flip-breast','flip-bottle']:
            await pg.goto(f'http://localhost:8790/{n}.html'); await pg.wait_for_timeout(700)
            await (await pg.query_selector('#D1b')).screenshot(path=f'out/{n}.png')
        await b.close()
asyncio.run(main())

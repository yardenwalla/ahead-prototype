import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        for s in ['L0','L1','L2','L3','L4']:
            await pg.goto(f'http://localhost:8790/lesson.html#{s}'); await pg.reload(); await pg.wait_for_timeout(600)
            await (await pg.query_selector('#'+s)).screenshot(path=f'out/{s}.png')
        await b.close()
asyncio.run(main())

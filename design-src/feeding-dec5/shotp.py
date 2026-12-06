import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        await pg.goto('http://localhost:8790/path.html'); await pg.wait_for_timeout(700)
        await (await pg.query_selector('#P1')).screenshot(path='out/P1.png')
        await pg.evaluate("()=>{P1.classList.remove('on');P2.classList.add('on')}")
        await pg.wait_for_timeout(300)
        await (await pg.query_selector('#P2')).screenshot(path='out/P2.png')
        await b.close()
asyncio.run(main())

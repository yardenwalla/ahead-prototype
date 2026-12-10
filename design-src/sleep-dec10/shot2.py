import sys,asyncio,os
from playwright.async_api import async_playwright
async def main(f,out,hash=''):
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file://'+os.path.abspath(f)+hash); await pg.wait_for_timeout(2500)
        el=await pg.query_selector('#P'); await el.screenshot(path=out)
        print(out,(await el.bounding_box())['height'],errs)
        await b.close()
asyncio.run(main(*sys.argv[1:]))

"""Builds js/childcare-subs.js from subs.js and icons.json. Run from anywhere: python3 design-src/childcare-subs/build.py"""
import json, pathlib
H = pathlib.Path(__file__).parent; R = H.parent.parent
(R / 'js/childcare-subs.js').write_text((H / 'subs.js').read_text().replace('__ICONS__', json.dumps(json.loads((H / 'icons.json').read_text()), ensure_ascii=False)))
(R / 'css/childcare-subs.css').write_text((H / 'subs.css').read_text())

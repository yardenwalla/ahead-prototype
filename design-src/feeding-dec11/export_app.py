"""Export the Dec 11 day-of-feeds mocks into design-src/feeding-dec5 as two files each (one per toggle state).
Both states stay stacked in the pink card (so it keeps one height); the file for state i shows state i."""
import re
from pathlib import Path
def inset_markers(t, pad=14):
    # Dec 12 (Yarden): dots, pump marks and bottles sat on the bar's rounded ends. Keep them inside the bar.
    def fix(m):
        x = float(m.group(2))
        return f'{m.group(1)}left:calc({pad}px + (100% - {2*pad}px) * {x/100:.4f})'
    return re.sub(r'(<(?:u|span class="bm")[^>]*?style="[^"]*?)left: ?([\d.]+)%', fix, t)
D=Path(__file__).parent; OUT=D.parent/'feeding-dec5'
for src,name in [('dayp_v4.html','dayp2'),('dayn_v5.html','dayn2'),('dayf_v7.html','exday2')]:
    s=(D/src).read_text()
    s=re.sub(r'<script>.*?</script>','',s,flags=re.S)
    s=re.sub(r'<div class="apb">.*?</div>\s*<div class="aph">.*?</small></div><span></span></div>','',s,flags=re.S)
    assert 'class="apb"' not in s and 'class="aph"' not in s, src
    s=s.replace('../../assets/','assets/').replace('url(../feeding-dec5/fonts/','url(fonts/')
    s=re.sub(r' onclick="T\(\d\)"','',s)
    # in the app: keep the stacked states inside the card's width, and keep the mock's 25px heading
    s=s.replace('</head>','<style>.stk{grid-template-columns:minmax(0,1fr)}.stk>div{min-width:0}.k+h1{font-size:25px;line-height:1.18}.flw figure{margin:0;min-width:0}</style></head>',1)
    # classes that other Feeding pages also use: rename so the app's shared rules can't override ours
    for old,new in [('fl','flw'),('cmp','cmpb'),('ar','arw')]:
        s=re.sub(r'(class="(?:[^"]*\s)?)'+old+r'(?=[\s"])',r'\1'+new,s)
        s=re.sub(r'\.'+old+r'(?![\w-])','.'+new,s)
    for i in (0,1):
        t=s
        t=re.sub(r'<div class="sw3"><button[^>]*>These first weeks</button><button[^>]*>As he grows</button></div>',
          f'<div class="sw3"><button{" class=\"on\"" if i==0 else ""}>These first weeks</button><button{" class=\"on\"" if i==1 else ""}>As he grows</button></div>',t)
        t=t.replace('<div class="st0">',f'<div class="st0{" off" if i==1 else ""}">').replace('<div class="st1 off">',f'<div class="st1{" off" if i==0 else ""}">')
        assert t.count('class="sw3"')==1
        t=inset_markers(t)
        (OUT/f'{name}_{i}.html').write_text(t)
        print(name,i,len(t))

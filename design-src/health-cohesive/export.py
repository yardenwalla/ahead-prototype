import sys; sys.path.insert(0, __import__("os").path.join(__import__("os").path.dirname(__file__), ".."))
from question_links import qlinks
import re, json, os, shutil
SITE='/home/claude/cohesive/site'; REPO='/home/claude/yardenwalla/ahead-prototype'
PAGES={0:'week-1',1:'month-1',2:'month-2',4:'month-4',6:'month-6',9:'month-9',12:'month-12'}
def pron(html):
    # pronoun tokens in text only (not inside tags)
    def fix(txt):
        R=[(r"\bHe’s\b","{S’s}"),(r"\bhe’s\b","{s’s}"),(r"\bHe’ll\b","{S’ll}"),(r"\bhe’ll\b","{s’ll}"),
           (r"\bhimself\b","{r}"),(r"\bHe\b","{S}"),(r"\bhe\b","{s}"),(r"\bHis\b","{P}"),(r"\bhis\b","{p}"),(r"\bhim\b","{o}")]
        for a,b in R: txt=re.sub(a,b,txt)
        return txt.replace('Theo','Maya')
    return re.sub(r'>([^<]+)<',lambda m:'>'+fix(m.group(1))+'<',html)
LINK={'Why babies dip, then gain':"openHealthDetail(0,'expect')",
 'How to read his growth chart':"openHealthDetail(1,'expect')",
 'His first blood tests':"openHealthDetail(12,'expect')",
 'Your questions &amp; notes':"openHealthDetail(@A,'questions')",
 'Vaccines &amp; screenings':"openHealthDetail(@A,'vaccines')",
 'What he’s getting &amp; why':"openHealthDetail(@A,'vaccines')",
 'After shots: what’s normal &amp; when to call':"openHealthDetail(@A,'vaccines')",
 'After his shots: when to call':"openHealthDetail(@A,'vaccines')",
 'What they’ll probably ask you':"openPage('chg:Health:d:ph-ask')",
 'He feels warm':"openPage('chg:Health:d:sick-fever')",
 'He’s stuffy or coughing':"openPage('chg:Health:d:cold')",
 'He’s not drinking much':"openPage('chg:Health:d:ph-drink')",
 'Something’s on his skin':"openPage('chg:Health:d:ph-skin')",
 'His tummy seems off':"openPage('chg:Health:d:sick-tummy')",
 'He’s fussier or sleepier':"openPage('chg:Health:d:ph-fussy')",
 'Other signs he needs urgent care':"openPage('chg:Health:d:ph-urgent')"}
used=set()
def links(h):
    # checkup link rows: <div class="link">[svg]<span>LABEL</span><b>›</b></div>
    def L(m):
        inner=m.group(1); lab=re.search(r'<span>(.*?)</span>',inner).group(1); used.add(lab)
        return f'<button class="link" onclick="{LINK[lab]}">{inner}</button>'
    h=re.sub(r'<div class="link">(.*?)</div>',L,h,flags=re.S)
    def R(m):
        attrs,inner=m.group(1),m.group(2)
        lab=(re.search(r'class="sd-t"><b>(.*?)</b>',inner) or re.search(r'<span>(.*?)</span>',inner)).group(1); used.add(lab)
        return f'<button{attrs} onclick="{LINK[lab]}">{inner}</button>'
    h=re.sub(r'<a( class="sd-(?:row|ulink)")>(.*?)</a>',R,h,flags=re.S)
    h=re.sub(r'<a class="card mint feature"[^>]*>(.*?)</a>',lambda m:f'<button class="card mint feature is-go" onclick="openPage(\'chg:Health:d:ph-kit\')">{m.group(1)}</button>',h,flags=re.S)
    h=h.replace('<button class="prompt" aria-pressed="false">','<button class="prompt" aria-pressed="false" onclick="this.setAttribute(\'aria-pressed\',this.getAttribute(\'aria-pressed\')!==\'true\')">')
    return h
data={'stages':{},'sick':''}
for a,f in PAGES.items():
    t=open(f'{SITE}/{f}.html').read()
    body=t.split('</header>',1)[1].split('<button class="complete"')[0]
    nxt=re.search(r'<a class="next"[^>]*>(.*?)</a>',t,flags=re.S)
    cele=re.search(r'</a>\s*(<section class="card mint feature celebrate.*?</section>)',t,flags=re.S) or re.search(r'(<section class="card[^"]*celebrate.*?</section>)',t,flags=re.S)
    body=body.replace('src="img/','src="assets/health/cohesive/')
    st={'body':qlinks(pron(links(body)))}
    if nxt: st['next']=pron(nxt.group(1))
    tail=t.split('<button class="complete"',1)[1].split('</button>',1)[1].split('</main>')[0]
    tail=re.sub(r'<a class="next".*?</a>','',tail,flags=re.S).strip()
    if tail: st['tail']=pron(links(tail))
    data['stages'][a]=st
t=open(f'{SITE}/sick-days.html').read()
sb=t.split('</header>',1)[1].split('</main>')[0].replace('src="img/','src="assets/health/cohesive/')
data['sick']=pron(links(sb))
missing=set(LINK)-used; print('unused labels',missing)
os.makedirs(f'{REPO}/assets/health/cohesive',exist_ok=True)
for fn in os.listdir(f'{SITE}/img'):
    if fn.startswith('checkup-') or fn=='hu-therm.svg': shutil.copy(f'{SITE}/img/{fn}',f'{REPO}/assets/health/cohesive/{fn}')
open(f'{REPO}/js/health-cohesive-data.js','w').write('/* Ahead · Health, Dec 16 (cohesive): page bodies generated from the approved 390px mocks. Edit copy in the mock generator, then re-export. */\nwindow.HC_DATA='+json.dumps(data,ensure_ascii=False)+';\n')
# CSS: scope every rule under #main .hc
css=open('/home/claude/cohesive/style.css').read()
css=re.sub(r'/\*.*?\*/','',css,flags=re.S)
out=[]
for m in re.finditer(r'([^{}]+)\{([^{}]*)\}',css):
    sel,body=m.group(1).strip(),m.group(2)
    if sel.startswith('@'): continue
    parts=[]
    for s in sel.split(','):
        s=s.strip()
        if s in('html','body','html,body'): continue
        if s=='.phone': continue
        if s in(':root','body'): parts.append('#main .hc'); continue
        if s=='*': parts.append('#main .hc,#main .hc *'); continue
        parts.append('#main .hc '+s)
    if parts: out.append(','.join(parts)+'{'+body+'}')
open(f'{REPO}/css/health-cohesive.css','w').write('/* Ahead · Health, Dec 16 (cohesive): the approved mock styles, scoped to .hc */\n'+'\n'.join(out)+'\n'
  +'/* Dec 17 consistency pass: the same 16px page gutter as the other guides */\n#main div.hc.hc{width:auto;max-width:none;margin:0 -4px!important;padding:0 0 8px!important}\n'
  +'#main .hc .feature .link{border-top-width:0;padding-top:0;margin-top:10px}\n#main .hc .feature .link+.link{border-top-width:1px;border-top-style:solid;padding-top:10px;margin-top:10px}\n')
print('ok', len(json.dumps(data)))

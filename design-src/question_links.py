"""Dec 18 (Yarden): every question bubble on a guide main page opens its answer.
Used by health-cohesive/export.py; the Childcare data was patched with the same map."""
import re
MAP={
"Is {s} getting enough milk?":"chg:Feeding:milk","Do we need a weight recheck?":"chg:Feeding:milk",
"Is {p} jaundice anything to watch?":"chg:Daily rhythm:d:look:0:yellow","Can {s} sleep longer at night?":"chg:Sleep:d:stretch",
"Is this much fussiness normal?":"chg:Sleep:d:crying","Is {s} eating enough?":"chg:Feeding:milk","Is {p} weight gain on track?":"chg:Feeding:milk",
"Can we stop waking {o} to feed?":"chg:Sleep:d:nightfeeds","Why has {p} sleep changed?":"chg:Sleep:d:regress",
"When should we start solids?":"chg:Feeding:signs","Should {s} be rolling yet?":"chg:Development:d:all:4",
"How much milk does {s} still need?":"chg:Feeding:d:food","Does {s} need extra iron?":"chg:Feeding:mock:z_iron",
"When do we try allergens?":"chg:Feeding:allergens","Should {s} be crawling by now?":"chg:Development:d:all:9",
"Is {s} eating enough actual food?":"chg:Feeding:s:5","Why is {s} waking up again?":"chg:Sleep:e:1",
"How do we move on from bottles?":"chg:Feeding:d:milk12","How much milk does {s} need?":"chg:Feeding:d:milk12",
"Will it work with my hours?":"chg:Childcare:d:compare","Can we afford it?":"chg:Childcare:d:pay","What if {s} gets sick?":"chg:Childcare:d:backup"}
PAT=re.compile(r'<button class="prompt" aria-pressed="false" onclick="this\.setAttribute\(\'aria-pressed\',this\.getAttribute\(\'aria-pressed\'\)!==\'true\'\)">(.*?)</button>',re.S)

def qlinks(h):
    def rep(m):
        q=re.search(r'<span class="bubble">(.*?)</span>',m.group(1)).group(1)
        if q not in MAP: return m.group(0)
        return f'<a class="prompt" role="button" tabindex="0" onclick="openPage(\'{MAP[q]}\')">{m.group(1)}</a>'
    return PAT.sub(rep,h)

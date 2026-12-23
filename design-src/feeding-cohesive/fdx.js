(function(){
const GOA=k=>(k&&window.FV3&&window.FV3.goAttr?window.FV3.goAttr(k):''), FM=()=>window.__fdxFM===true, N='assets/feeding_new/', O='assets/feeding/';
const INK='#883b5e',TINT='#f6dae7',PEACH='#fdeee6',LAV='#ecebf7',SUN='#f4dd8a',CREAM='#fff6dc',MINTF='#fbe3ea';
const MARKS='<path class="mk" d="M80 9l4-7M86 17l8-3M84 27l7 1" stroke-width="2.4"/>';
const art=(b,m=true)=>`<svg viewBox="0 0 96 82" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}${m?MARKS:''}</svg>`;
const A={
 bottle:f=>art(`<path fill="#fff" d="M38 20h20v6l4 6v34a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6V32l4-6Z"/><path fill="${f||TINT}" d="M34 46h28v20a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6Z"/><path d="M42 20v-6a6 6 0 0 1 12 0v6M42 38h8"/>`),
 bowl:f=>art(`<path fill="${f||CREAM}" d="M14 40h66a33 33 0 0 1-66 0Z"/><path d="M56 32 74 12"/><path d="M30 40q4-8 12-6q6-6 14 0"/>`),
 sun:f=>art(`<circle cx="46" cy="42" r="14" fill="${f||SUN}"/><path d="M46 14v8M46 62v8M18 42h8M66 42h8M26 22l6 6M60 56l6 6M66 22l-6 6M32 56l-6 6"/>`),
 moon:f=>art(`<path fill="${f||LAV}" d="M52 12a30 30 0 1 0 22 46A26 26 0 0 1 52 12Z"/>`),
 heart:f=>art(`<path fill="${f||LAV}" d="M43 70C33 64 8 48 9 29 10 10 34 9 43 27 53 8 78 12 79 31c1 18-25 33-36 39Z"/><path d="M22 29q1-7 8-9"/>`),
 clock:f=>art(`<circle cx="46" cy="42" r="27" fill="${f||CREAM}"/><path d="M46 27v16l10 6"/>`),
 face:f=>art(`<circle cx="46" cy="42" r="26" fill="${f||PEACH}"/><circle cx="37" cy="40" r="2.4" fill="${INK}"/><circle cx="55" cy="40" r="2.4" fill="${INK}"/><path d="M38 52q8 6 16 0"/>`),
 camera:f=>art(`<rect x="14" y="26" width="64" height="40" rx="8" fill="${f||PEACH}"/><path d="M32 26l5-8h18l5 8"/><circle cx="46" cy="46" r="11" fill="#fff"/><circle cx="66" cy="36" r="2" fill="${INK}"/>`),
 shield:f=>art(`<path fill="${f||TINT}" d="M46 10l26 10v18c0 18-12 30-26 36-14-6-26-18-26-36V20Z"/><path d="M34 42l9 9 16-18"/>`),
 cup:f=>art(`<path fill="${f||CREAM}" d="M24 22h40l-5 46a6 6 0 0 1-6 5H35a6 6 0 0 1-6-5Z"/><path d="M64 32h6a8 8 0 0 1 0 16h-8M27 40h34"/>`),
 grapes:f=>art(`<path d="M46 20q2-8 10-10"/><g fill="${f||TINT}"><circle cx="36" cy="32" r="9"/><circle cx="56" cy="32" r="9"/><circle cx="46" cy="47" r="9"/><circle cx="30" cy="50" r="8"/><circle cx="62" cy="50" r="8"/><circle cx="46" cy="66" r="9"/></g>`),
 nut:f=>art(`<path fill="${f||CREAM}" d="M46 12c16 8 24 22 24 36s-10 30-24 32c-14-2-24-18-24-32s8-28 24-36Z"/><path d="M46 22q-6 24 0 48"/>`),
 carrot:f=>art(`<path fill="${f||TINT}" d="M58 30 26 74q-6 4-4-4l24-40c4-8 10-6 12 0Z"/><path d="M58 30q6-12 14-14M58 30q10-2 16 4M56 26q0-10 4-16"/><path d="M40 52l6 4M34 62l5 3"/>`),
 drop:f=>art(`<path fill="${f||TINT}" d="M46 10C38 24 26 38 26 52a20 20 0 0 0 40 0c0-14-12-28-20-42Z"/><path d="M36 54q2 8 10 10"/>`),
 diaper:f=>art(`<path fill="${f||PEACH}" d="M16 24h60v10c0 20-14 34-30 34S16 54 16 34Z"/><path d="M16 34h12M64 34h12"/>`),
 mat:f=>art(`<rect x="12" y="44" width="70" height="24" rx="10" fill="${f||PEACH}"/><path d="M30 30a8 8 0 1 1 16 0M54 24l6 6M24 52h8M58 58h6"/><circle cx="44" cy="54" r="3" fill="${INK}"/>`),
 egg:f=>art(`<path fill="${f||CREAM}" d="M46 10c14 0 26 22 26 38a26 26 0 0 1-52 0c0-16 12-38 26-38Z"/><path d="M34 46q0 10 8 14"/>`),
 bra:f=>art(`<path fill="${f||TINT}" d="M14 34q16-4 32 14q16-18 32-14l-4 18q-14 10-28 0q-14 10-28 0Z"/><path d="M24 34 30 14M68 34l-6-20"/>`)
};
const nom=s=>s.replace(MARKS,'');
const SPARK=`<svg class="spark" viewBox="0 0 30 30" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12 8 3M13 15l8-7m-3 16 9-2"/></svg>`;
const link=([t,k])=>`<a class="link"${GOA(k)}><span>${t}</span><b>›</b></a>`;
const lanes=rows=>rows.map(([who,parts])=>`<div class="lane"><b>${who}</b><div class="bar">${parts.map(([k,fl,t])=>`<i class="${k}" style="flex:${fl}">${t||''}</i>`).join('')}</div></div>`).join('');
function tiles(list,cls){cls=cls||(list.length===2?"two":"three");return `<div class="tiles ${cls}">${list.map(t=>`<div class="t"><img src="${t[0]}" alt="" style="${t[3]||''}"><b>${t[1]}</b><small>${t[2]}</small></div>`).join('')}</div>`}
function card(c){
 if(c.tint){return `<section class="card ${c.tint==='gtk'?'mint':c.tint} feature"><div class="spot">${A[c.spot]('#fff')}</div><div class="copy"><div class="eyebrow">${c.eyebrow.toUpperCase()}</div><h2>${c.h}</h2><p>${c.p}</p>${c.p2?`<p class="p2">${c.p2}</p>`:''}${((FM()&&c.flinksF)?c.flinksF:(c.flinks||[])).map(link).join('')}</div></section>`}
 let i=`<h2>${c.h}</h2>`+(c.corner?`<div class="corner">${A[c.corner]()}</div>`:'')+(c.p?`<p>${c.p}</p>`:'');
 if(c.html) i+=c.html;
 if(c.label) i+=`<p class="lbl">${c.label}</p>`;
 if(c.day) i+=`<div class="fdday"><p class="vh">${c.day[0]}</p>${c.day[1].map(([t,...cs])=>`<div class="fdrow"><b>${t}</b>${cs.map(([k,x])=>`<span class="fdchip ${k}">${nom(A[k==='m'?'bottle':'bowl']())}${x}</span>`).join('')}</div>`).join('')}</div>`;
 if(c.pair) i+=`<div class="pair">${c.pair.map(([k,b,s])=>`<div class="pairitem">${nom(A[k]())}<div><strong>${b}</strong><small>${s}</small></div></div>`).join('')}</div>`;
 if(c.combo) i+=`<div class="combo">${nom(A[c.combo[0]]())}<div><strong>${c.combo[1]}</strong><small>${c.combo[2]}</small></div></div>`;
 if(c.combo2) i+=`<div class="combo c2">${nom(A[c.combo2[0]]())}<div><strong>${c.combo2[1]}</strong><small>${c.combo2[2]}</small></div><span class="chev">›</span></div>`;
  if(c.note) i+=`<p class="fnote">${c.note}</p>`;
 const bb=(FM()&&c.bubblesF)?c.bubblesF:c.bubbles;
 if(bb) i+=`<div class="prompts">${bb.map(([k,q,g],n)=>`<a class="prompt"${GOA(g)}><span class="qicon c${n}">${nom(A[k]('#fff'))}</span><span class="bubble">${q}</span></a>`).join('')}</div>`;
 if(c.qrows) i+=`<div class="rows">${c.qrows.map(([k,t,s,g],n)=>`<a class="r"${GOA(g)}><span class="ic c${n}">${nom(A[k]('#fff'))}</span><span class="t"><b>${t}</b><small>${s}</small></span><span class="chev">›</span></a>`).join('')}</div>`;
 if(c.steps) i+=`<div class="steps3">${c.steps.map((s,n)=>(n?'<span class="ar">›</span>':'')+`<div class="s${s[3]?' on':''}"><span class="ic">${nom(A[s[0]](s[3]?MINTF:undefined))}</span><b>${s[1]}</b><small>${s[2]}</small></div>`).join('')}</div>`;
 if(c.tiles) i+=tiles(c.tiles,c.tiles.length===2?'two':'three');
 if(c.comboA) i+=`<div class="combo">${nom(A[c.comboA[0]]())}<div><strong>${c.comboA[1]}</strong><small>${c.comboA[2]}</small></div></div>`;
 const fm=FM();const st=fm&&c.statsF?c.statsF:c.stats;const af=fm&&c.afterF?c.afterF:c.after;const vr=fm&&c.vitF?c.vitF:c.vit;
 if(st) i+=`<div class="stats">${st.map((s,n)=>`<div class="stat c${n}"><small>${s[0]}</small><strong>${s[1]}</strong><span>${s[2]}</span></div>`).join('')}</div>`;
 if(af) i+=`<p class="after">${af}</p>`;
 if(vr) i+=`<a class="vrow"${GOA('vitd')}><span class="ic">${nom(A.drop('#fff'))}</span><span class="t"><b>${vr[0]}</b><small>${vr[1]}</small></span><span class="chev">›</span></a>`;
 if(c.after2) i+=`<p class="fnote">${c.after2}</p>`;
 if(c.links) i+=c.links.map(link).join('');
 return `<section class="card">${i}</section>`;
}
const TABS=['Newborn','Milk feeds','Ready','First foods','Learning','Meals'];
window.FDX_card=card;window.FDX_ART=A;window.FDX_link=link;window.FDX_SPARK=SPARK;window.FDX_TABS=TABS;

window.fdxPage=function(v){const s=window.FDX_STAGES[v];
 const tabs=`<nav class="tabs ftabs">${TABS.map((l,i)=>`<a class="${i===v?'active':''}">${l}</a>`).join('')}</nav>`;
 const hero=`<section class="hero"><div class="herocopy"><div class="eyebrow">${s.eyebrow.toUpperCase()}</div><h1>${s.title}</h1><p>${s.lead}</p></div>${s.viz}${s.cap?`<p class="cap">${s.cap}</p>`:''}${s.link?link([s.link]):''}${SPARK}</section>`;
 const [when,t,sub]=s.next||[];
 const next=!s.next?'':`<a class="next${s.nextStatic?' static':''}"><small>Next · ${when}</small><strong>${t}</strong><p>${sub}</p><b>›</b></a>`;
 return `<div class="fdx">${tabs}${hero}${s.cards.map(card).join('')}${s.action?`<button class="complete">${s.action}</button>`:''}${next}<p class="foot">Ages are typical. Every baby moves at their own pace.</p></div>`;
};
window.FDX_ART=A;window.FDX_tiles=tiles;window.FDX_lanes=lanes;
})();

(function(){
  const FIT = [['.hero h1', null, 20], ['.card > h2', null, 16.5], ['.feature h2', null, 15], ['.next strong', null, 14.5],
    ['.tiles .t b', '.tiles', 12], ['.tiles .t small', '.tiles', 11.5], ['.symptoms strong', '.symptoms', 12], ['.symptoms small', '.symptoms', 11.5],
    ['.steps3 b', '.steps3', 12], ['.steps3 small', '.steps3', 11.5], ['.stat span', '.stats', 11.5], ['.stat strong', '.stats', 17],
    ['.bubble', '.prompts', 12.5], ['.link span', null, 12.5], ['.rows .r b', '.rows', 13], ['.rows .r small', '.rows', 12], ['.ask .bubble', null, 12.5], ['.vstats span', '.vstats', 11.5], ['.next p', null, 12], ['.pairitem small', '.pair', 11.5]];
  window.fdxFit = function () {
    const root = document.querySelector('#main .fdx'); if (!root || root.classList.contains('fw')) return; // subpages keep one size per kind of title; they wrap instead
    FIT.forEach(([sel, grp, min]) => {
      const groups = new Map();
      root.querySelectorAll(sel).forEach(el => {
        if (!el.offsetParent) return;
        el.style.fontSize = ''; el.style.whiteSpace = 'nowrap';
        const box = (el.matches('.bubble') && el.closest('.prompt')) || el;
        const over = () => box.scrollWidth > box.clientWidth + 1;
        let size = parseFloat(getComputedStyle(el).fontSize);
        while (over() && size > min) { size -= 0.5; el.style.fontSize = size + 'px'; }
        const fits = !over();
        if (!fits) { el.style.whiteSpace = ''; el.style.fontSize = ''; }
        const key = grp ? el.closest(grp) : el;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push([el, fits ? size : null]);
      });
      groups.forEach(list => { const s = list.map(x => x[1]).filter(x => x != null); if (!s.length) return; const m = Math.min(...s);
        list.forEach(([el, sz]) => { if (sz != null) el.style.fontSize = m + 'px'; }); });
    });
  };

})();

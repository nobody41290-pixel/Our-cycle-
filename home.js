// Pastel home screen. Reads what is already on the phone; changes no data.
(()=>{
const today=document.querySelector('section[data-v="today"]');if(!today)return;
const css=document.createElement('style');css.textContent=`
@media(prefers-color-scheme:light){body{background:#fff8f6!important}}
#home{display:flex;flex-direction:column;gap:12px;margin-bottom:12px;color:#4a2b3a}#home h2{margin:0;color:var(--ink,#4a2b3a)}
#home button{border:0!important;color:#4a2b3a!important;border-radius:30px!important;box-shadow:none;font:600 .95rem/1.4 inherit;font-family:inherit}
#home .hero{background:#f8d3e0;border-radius:32px;padding:22px;text-align:left}#home .hero b{display:block;font:600 2.1rem Georgia,serif}
#home .q{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}#home .q button{min-height:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:10px}
#home svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
#ring{display:none!important}
#cal#cal button.d.c:not(.p){background:#3fae7a1f!important;border:1.5px dashed #3fae7a!important}.key i.kc{background:#3fae7a1f;border:1.5px dashed #3fae7a}`;document.head.appendChild(css);
document.querySelector('.key')?.insertAdjacentHTML('beforeend','<span><i class="kc"></i>Caution day</span>');
const box=document.createElement('div');box.id='home';today.prepend(box);
const after=n=>n&&box.after(n);after(document.getElementById('inbox'));after(today.querySelector('.risk'));
const P={drop:'M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z',face:'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM8.500 14.500c2 2 5 2 7 0M9 9.500h.1M15 9.500h.1',heart:'M12 20s-7-4.400-7-10a4 4 0 0 1 7-2.600A4 4 0 0 1 19 10c0 5.600-7 10-7 10z',date:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',score:'M5 20V10M12 20V4M19 20v-7'};
const q=(go,icon,label,bg)=>`<button type="button" data-go="${go}" style="background:${bg}!important"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${P[icon]}"/></svg>${label}</button>`;
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return{}}};
let shown=false,was='';
function paint(){const him=localStorage.getItem('oc-role')==='him',now=new Date(),t=Date.parse(now.toISOString().slice(0,10));
 const d=read('ourcycle'),on=Object.keys(d).filter(k=>(d[k].p??d[k].hp)&&Date.parse(k)<=t).map(k=>Date.parse(k)).sort((a,b)=>b-a);
 let start=on[0];for(const x of on)if(start-x<=2*864e5)start=x;
 const phase=document.querySelector('#today h2')?.textContent||'',hi=now.getHours()<12?'Good morning':now.getHours()<17?'Good afternoon':'Good evening';
 const items=Object.values(read('oc-naughty-v1').items||{}).map(x=>x.v),mon=new Date();mon.setHours(0,0,0,0);mon.setDate(mon.getDate()-(mon.getDay()+6)%7);
 const score=[0,1].map(w=>items.filter(v=>v.type==='poop'&&!v.del&&v.who===w&&v.t>=+mon).length);
 const html=`<button type="button" class="hero" style="background:#f8d3e0!important;padding:22px 24px!important;color:#4a2b3a!important" data-go="${start?'show':'period'}">${him?'Her today':'Today'}<b>${start?'Day '+((t-start)/864e5+1):'No period yet'}</b>${!start?'Tap to log one':shown?phase.replace(/[<>&]/g,''):'Tap to show more'}</button>
 <div class="q">${him?q('need','heart','I need','#e8dff7')+q('us','date','Our dates','#d6eafb')+q('play','score',`Poop ${score[0]}–${score[1]}`,'#dcf1e6'):q('period','drop','Period','#f8d3e0')+q('period','face','Mood','#d6eafb')+q('need','heart','I need','#e8dff7')}</div>`;
 if(html!==was)box.innerHTML=was=html}
const nav=k=>document.querySelector(`nav [data-k="${k}"]`)?.click();
box.onclick=e=>{const go=e.target.closest('[data-go]')?.dataset.go;if(!go)return;
 if(go==='show'){shown=!shown;paint()}
 else if(go==='period'){nav('cal');document.querySelector('#cal button.t')?.click()}
 else if(go==='need'){const b=document.querySelector('[data-fold^="I need"]');b?.classList.remove('shut');b?.scrollIntoView({behavior:'smooth'})}
 else nav(go)};
document.addEventListener('visibilitychange',()=>{shown=false;paint()});paint();setInterval(paint,2000);
})();

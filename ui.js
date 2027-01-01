// Layout and feel layer: rearranges existing cards and changes no data or sync logic.
(()=>{
const css=document.createElement('style');css.textContent=`
button,summary{min-height:46px;transition:transform .12s,background-color .2s}button:active,.fold>h2:active{transform:scale(.95)}
section[data-v]:not([hidden]){animation:in .22s ease-out}@keyframes in{from{opacity:0;transform:translateY(8px)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
.fold>h2{display:flex;align-items:center;gap:10px;margin:0!important;cursor:pointer;min-height:44px}
.fold>h2 svg{width:22px;height:22px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.fold>h2::after{content:'⌄';margin-left:auto;opacity:.6;transition:transform .2s}.fold:not(.shut)>h2::after{transform:rotate(180deg)}
.fold:not(.shut)>h2{margin-bottom:10px!important}.fold.shut>:not(h2){display:none!important}.fold.shut{padding-top:12px!important;padding-bottom:12px!important}
body>h1+*{max-height:26px;overflow:hidden;opacity:.7}
#net{position:sticky;top:env(safe-area-inset-top,0px);z-index:7;text-align:center;font-size:.85rem;padding:8px;border-radius:14px;background:#6b5560;color:#fff}
#poop .big{width:100%;min-height:72px;font-size:1.4rem}`;document.head.appendChild(css);
const I={need:'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',req:'M4 5h16v11H9l-5 4z',log:'M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z',phone:'M8 3h8v18H8zM11 18h2',bell:'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',moon:'M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z',look:'M12 4a8 8 0 1 0 0 16zM12 4a8 8 0 0 1 0 16',lock:'M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3',sync:'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5',save:'M12 4v11M7 10l5 5 5-5M5 20h14',game:'M4 8h16v9H4zM8 11v3M6.500 12.500h3M15 12h.1M17 14h.1'};
const saved=JSON.parse(localStorage.getItem('oc-folds')||'{}');
function fold(box,icon,shut){const h=box?.querySelector(':scope>h2');if(!h)return;const key=h.textContent.trim();box.classList.add('fold');box.dataset.fold=key;
 h.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[icon]}"/></svg>`);h.tabIndex=0;h.setAttribute('role','button');
 const s=saved[key]??shut;box.classList.toggle('shut',s);h.setAttribute('aria-expanded',!s)}
const find=(v,t)=>[...document.querySelectorAll(`section[data-v="${v}"] .box`)].find(b=>b.querySelector(':scope>h2')?.textContent.includes(t));
fold(find('today','I need'),'need',false);fold(find('today','My requests'),'req',true);fold(document.getElementById('quick')?.closest('.box'),'log',true);
fold(find('hot','My naughty'),'req',true);
for(const [t,i] of [['This phone','phone'],['Alerts','bell'],['Naughty','moon'],['Appearance','look'],['Notifications','bell'],['App lock','lock'],['Partner sync','sync'],['Backup','save']])fold(find('set',t),i,t!=='Partner sync');
// Play: games first, Poop Count as one closed card underneath. Its title is redrawn, so wrap the card.
const poop=document.getElementById('poop');if(poop){const w=document.createElement('div');w.className='box';w.innerHTML='<h2>Poop Count 💩</h2>';poop.closest('section').appendChild(w);w.appendChild(poop);poop.className='';fold(w,'game',true)}
const toggle=h=>{const b=h.parentElement,s=b.classList.toggle('shut');h.setAttribute('aria-expanded',!s);saved[b.dataset.fold]=s;localStorage.setItem('oc-folds',JSON.stringify(saved))};
document.addEventListener('click',e=>{const h=e.target.closest('.fold>h2');if(h)toggle(h);if(e.target.closest('button'))navigator.vibrate?.(8)});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.fold>h2')){e.preventDefault();toggle(e.target)}});
const net=document.createElement('div');net.id='net';net.setAttribute('role','status');net.textContent='Offline. Changes are saved on this phone.';document.body.prepend(net);
const paint=()=>net.hidden=navigator.onLine;addEventListener('online',paint);addEventListener('offline',paint);paint();
})();

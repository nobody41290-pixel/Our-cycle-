// Poop Count: entries live in the shared "items" set, so they sync like everything else.
window.Poop=(()=>{
const NAMES=['Her','Him'],D=864e5,L=localStorage;let view='week',el,C,last;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const day0=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d};
const monday=t=>{const d=day0(t);d.setDate(d.getDate()-(d.getDay()+6)%7);return+d};
const month=t=>{const d=day0(t);d.setDate(1);return+d};
const items=()=>Object.entries(C.state?.items||{}).map(([k,x])=>({k,...x.v}));
const logs=()=>items().filter(x=>x.type==='poop'&&!x.del);
const get=k=>C.state?.items?.[k]?.v;
const count=(a,w,from,to)=>a.filter(x=>x.who===w&&x.t>=from&&x.t<to).length;
const paused=wk=>[0,1].some(w=>get('pp-'+w)?.paused===wk);
const winner=(a,b)=>a===b?(a?'Shared crown 👑👑':'No scores'):a>b?'Poop Queen 👑':'Poop King 👑';
const week=wk=>{const a=logs(),n=new Date(wk);n.setDate(n.getDate()+7);return[count(a,0,wk,+n),count(a,1,wk,+n),+n]};
function save(k,v,ping){C.save('items',k,v,ping);C.state=C.read()}
function add(t,rating){const key=`poop-${C.me}-${Date.now()}`;last={key,at:Date.now()};setTimeout(()=>draw(el,C),8100);const me=C.me,quiet=get('pp-'+(1-me))?.mute,sent=+L.getItem('oc-poopping')||0,ping=C.paired&&!quiet&&Date.now()-sent>3e5;
 if(ping)L.setItem('oc-poopping',Date.now());save(key,{type:'poop',who:me,t,rating:rating||''},ping)}
function party(){for(let i=0;i<28;i++){const s=document.createElement('span');s.textContent=['🎉','💩','👑','✨'][i%4];s.style.cssText=`position:fixed;top:-30px;left:${Math.random()*95}vw;font-size:22px;z-index:90;pointer-events:none`;document.body.appendChild(s);s.animate([{transform:'none'},{transform:`translateY(105vh) rotate(${Math.random()*720}deg)`}],{duration:1800+Math.random()*1400}).onfinish=()=>s.remove()}}
const btn=(a,v,t,on)=>`<button type="button" data-p="${a}" data-v="${esc(v)}" class="${on?'on':''}">${t}</button>`;
const bars=rows=>{const max=Math.max(1,...rows.flatMap(r=>r.slice(1)));return rows.map(([n,a,b])=>`<div style="display:flex;gap:6px;align-items:center;font-size:.8rem"><span style="width:34px">${n}</span><span style="flex:1">${[a,b].map((v,i)=>`<i style="display:block;height:6px;margin:2px 0;border-radius:3px;width:${v/max*100}%;background:${i?'#5b8bd0':'#d96a92'}"></i>`).join('')}</span><span>${a}–${b}</span></div>`).join('')};
function draw(node,ctx){el=node;C=ctx;C.state=C.read();if(!el)return;
 if(el.contains(document.activeElement)&&document.activeElement.matches('input'))return;
 const me=C.me,now=Date.now(),wk=monday(now),all=logs();
 const span=view==='week'?[wk,week(wk)[2]]:view==='month'?[month(now),now+D]:[+new Date(new Date().getFullYear(),0,1),now+D];
 const s=[0,1].map(w=>count(all,w,...span));
 let rows=[];
 if(view==='week')rows=[...'MTWTFSS'].map((n,i)=>{const a=new Date(wk);a.setDate(a.getDate()+i);const b=+a+D;return[n,count(all,0,+a,b),count(all,1,+a,b)]});
 else if(view==='month')for(let a=monday(span[0]);a<=now;){const [x,y,n]=week(a);rows.push([new Date(a).getDate(),count(all,0,Math.max(a,span[0]),n),count(all,1,Math.max(a,span[0]),n)]);a=n}
 else for(let m=0;m<=new Date().getMonth();m++){const y=new Date().getFullYear(),a=+new Date(y,m,1),b=+new Date(y,m+1,1);rows.push([new Date(a).toLocaleString('en',{month:'short'}),count(all,0,a,b),count(all,1,a,b)])}
 const times=[0,1].map(w=>{const h=all.filter(x=>x.who===w&&x.t>=span[0]).map(x=>new Date(x.t).getHours()),am=h.filter(x=>x<12).length,pm=h.filter(x=>x>=18).length;return!h.length?'–':am>pm?'morning person 🌅':pm>am?'night shift 🌙':'all-day'});
 // trophies: finished weeks and months
 const first=Math.min(now,...all.map(x=>x.t)),weeks=[],months=[];
 for(let a=monday(first);a<wk;){const [x,y,n]=week(a);if(!paused(a)&&x+y)weeks.push([a,x,y]);a=n}
 for(let a=month(first);a<month(now);){const d=new Date(a),b=+new Date(d.getFullYear(),d.getMonth()+1,1),x=count(all,0,a,b),y=count(all,1,a,b);if(x+y)months.push([d.toLocaleString('en',{month:'long',year:'numeric'}),x,y]);a=b}
 const d=new Date(),sunday=d.getDay()===0&&d.getHours()>=18,rw=sunday?wk:monday(wk-D),[ra,rb]=week(rw),best=[...Array(7)].map((_,i)=>{const a=new Date(rw);a.setDate(a.getDate()+i);return[a.toLocaleDateString('en',{weekday:'long'}),count(all,0,+a,+a+D)+count(all,1,+a,+a+D)]}).sort((a,b)=>b[1]-a[1])[0];
 const show=ra+rb&&!paused(rw),forfeit=get('pf-'+rw)?.text;
 const recent=all.filter(x=>x.t>=+day0(now)-6*D).sort((a,b)=>b.t-a.t).slice(0,8);
 const iso=t=>{const d=new Date(t);return new Date(t-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
 const prefs=get('pp-'+me)||{};
 el.innerHTML=`<h2>Poop Count 💩</h2>
 <div class="row">${['week','month','year'].map(v=>btn('view',v,v[0].toUpperCase()+v.slice(1),view===v)).join('')}</div>
 <p style="font-size:1.6rem;text-align:center;margin:10px 0">Her <b>${s[0]}</b> · <b>${s[1]}</b> Him</p>
 <p class="m" style="text-align:center">${paused(wk)&&view==='week'?'Paused this week':s[0]===s[1]?'Level':NAMES[s[0]>s[1]?0:1]+' is leading'}</p>
 ${me===undefined?'<p class="m">Choose whose phone this is in Settings to play.</p>':`<button type="button" class="on big" data-p="add" data-v="">+1 💩</button>
 <div class="row">${Date.now()-(last?.at||0)<8000?'<span class="m">Added. Rate it?</span>'+['Smooth','Struggle','Emergency 🚨'].map(r=>btn('rate',r,r)).join(''):''}${btn('undo','','Undo')}</div>`}
 ${bars(rows)}<p class="m">Pink: her, blue: him. Her: ${times[0]}. Him: ${times[1]}.</p>
 ${show?`<p><b>${sunday?'Sunday recap':'Last week'}:</b> Her ${ra}, him ${rb}. ${winner(ra,rb)}. Busiest: ${best[0]}.${forfeit&&ra!==rb?' Loser owes: '+esc(forfeit):''}</p>`:''}
 <p class="m">This week’s forfeit: ${esc(get('pf-'+wk)?.text||'none yet')}</p>
 ${!get('pf-'+wk)?.text||d.getDay()===1?`<div class="row"><input data-forfeit maxlength="80" placeholder="Snack, massage, movie pick…">${btn('forfeit','','Set')}</div>`:''}
 <details data-k="log"><summary>Latest and corrections</summary>${recent.map(x=>`<p>${NAMES[x.who]}, ${new Date(x.t).toLocaleString('en-GB',{weekday:'short',hour:'2-digit',minute:'2-digit'})} ${esc(x.rating)} ${esc(get('pr-'+x.k)?.e||'')}</p><div class="row">${x.who===me?btn('remove',x.k,'Remove'):me===undefined?'':['👏','😂','😷'].map(e=>btn('react',x.k+'|'+e,e,get('pr-'+x.k)?.e===e)).join('')}</div>`).join('')}
 ${me===undefined?'':`<div class="row"><input type="date" data-date min="${iso(now-6*D)}" max="${iso(now)}">${btn('past','','Add for that day')}</div>`}</details>
 <details data-k="cup"><summary>Trophy shelf</summary><p>Weeks won: her ${weeks.filter(w=>w[1]>w[2]).length}, him ${weeks.filter(w=>w[2]>w[1]).length}. All time: ${count(all,0,0,now+D)}–${count(all,1,0,now+D)}.</p>${months.slice(-6).reverse().map(([n,x,y])=>`<p>${n}: ${winner(x,y)} (${x}–${y})</p>`).join('')}</details>
 ${me===undefined?'':`<div class="row">${btn('mute','',prefs.mute?'Alerts off':'Alerts on')}${btn('pause','',prefs.paused===wk?'Resume my week':'Pause this week')}</div>`}`;
 for(const x of el.querySelectorAll('details')){x.open=!!el.open?.[x.dataset.k];x.ontoggle=()=>{el.open={...el.open,[x.dataset.k]:x.open}}}
 el.onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const {p,v}=b.dataset;
  if(p==='view')view=v;
  if(p==='add')add(Date.now(),v);
  if(p==='rate'&&last){save(last.key,{...get(last.key),rating:v});last=null}
  if(p==='undo'){const x=logs().filter(x=>x.who===me&&x.t>=+day0(Date.now())-6*D).sort((a,b)=>b.k.split('-')[2]-a.k.split('-')[2])[0];if(x){const {k,...o}=x;save(k,{...o,del:true})}}
  if(p==='remove'&&confirm('Remove this one?'))save(v,{...get(v),del:true});
  if(p==='past'){const val=el.querySelector('[data-date]').value,t=+new Date(val+'T12:00');if(!val||t<+day0(Date.now())-6*D||+day0(t)>Date.now())return alert('Pick a day from the last 7.');save(`poop-${me}-${Date.now()}`,{type:'poop',who:me,t,rating:''})}
  if(p==='react'){const [k,emoji]=v.split('|');save('pr-'+k,{type:'preact',e:emoji})}
  if(p==='forfeit'){const t=el.querySelector('[data-forfeit]').value.trim();if(t){document.activeElement.blur();save('pf-'+wk,{type:'pforfeit',text:t})}}
  if(p==='mute')save('pp-'+me,{...prefs,type:'pprefs',mute:!prefs.mute});
  if(p==='pause')save('pp-'+me,{...prefs,type:'pprefs',paused:prefs.paused===wk?0:wk});
  draw(el,C)};
 const key=String(monday(wk-D)),[a,b]=week(+key);if(a!==b&&!paused(+key)&&L.getItem('oc-poopcrown')!==key&&el.offsetParent){L.setItem('oc-poopcrown',key);party()}
}
return{draw}})();

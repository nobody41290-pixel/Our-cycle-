(function(w){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const day=(t=Date.now())=>{const d=new Date(t);return new Date(t-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
// type: [title, placeholder, date label]
const L={note:['Love notes','Write a note','Unlock on'],memory:['Memory jar','A moment worth keeping'],count:['Countdowns','What are we waiting for?','Date'],date:['Date ideas and bucket list','Something to do together'],coupon:['Coupons for your partner','One free massage'],remind:['Our reminders','Remind us to…','Date']};
const dirty=el=>[...el.querySelectorAll('textarea,input:not([type=date])')].some(x=>x.value);
function list(el,type,c){
 if(dirty(el))return;const [title,ph,dl]=L[type],today=day();
 const rows=Object.entries(c.state.items||{}).map(([id,x])=>({id,...x.v})).filter(x=>x.type===type&&!x.gone).sort((a,b)=>b.id.localeCompare(a.id));
 const open=el.querySelector('details')?.open;
 el.innerHTML=`<details${open?' open':''}><summary><b>${title}</b> (${rows.length})</summary><input data-t maxlength="300" placeholder="${ph}" aria-label="${title}">${dl?`<label class="m">${dl}<input type="date" data-d></label>`:''}<button class="on" data-add>Add</button>`+rows.map(x=>{
  const mine=x.by===c.who,locked=type==='note'&&x.date>today,n=x.date?Math.round((Date.parse(x.date)-Date.parse(today))/864e5):null;
  const text=locked&&!mine?'🔒 Opens on '+x.date:x.text;
  return `<p>${x.done?'<s>'+esc(text)+'</s>':esc(text)}<br><span class="m">${mine?'You':'Partner'}${type==='count'&&n!==null?', '+(n>0?n+' days to go':n===0?'today':-n+' days ago'):x.date?', '+x.date:''}</span><br>${type==='date'||type==='coupon'&&!mine?`<button data-done="${x.id}">${x.done?'Undo':type==='coupon'?'Redeem':'Done'}</button>`:''}${type==='remind'&&x.date?`<button data-cal="${x.id}">Add to calendar</button>`:''}${mine?`<button data-del="${x.id}">Remove</button>`:''}</p>`}).join('')+'</details>';
 const put=(id,v)=>{el.querySelectorAll('input').forEach(i=>i.value='');c.save('items',id,v)};
 const get=id=>c.state.items[id].v;
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('add' in d){const text=el.querySelector('[data-t]').value.trim(),date=el.querySelector('[data-d]')?.value||'';if(!text||type==='count'&&!date)return;put(Date.now()+'-'+c.who,{type,text,date,by:c.who})}
  if(d.done)put(d.done,{...get(d.done),done:!get(d.done).done});
  if(d.del&&confirm('Remove this for both of you?'))put(d.del,{type,gone:true});
  if(d.cal){const x=get(d.cal),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//us//EN\r\nBEGIN:VEVENT\r\nUID:${d.cal}\r\nDTSTAMP:${day().replace(/-/g,'')}T000000Z\r\nDTSTART:${x.date.replace(/-/g,'')}T090000\r\nSUMMARY:A reminder for us\r\nBEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:Reminder\r\nTRIGGER:PT0S\r\nEND:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR`],{type:'text/calendar'}));a.download='reminder.ics';a.click()}};
}
function pulse(el,c,tip){
 const s=c.state,has=d=>s.daily?.[d+'|0']&&s.daily?.[d+'|1'];let n=0,t=Date.now();if(!has(day(t)))t-=864e5;while(has(day(t))){n++;t-=864e5}
 const other=Object.values(s.items||{}).map(x=>x.v).filter(x=>x.type==='mood'&&x.by!==c.who&&x.day===day())[0];
 el.innerHTML=`<h2>Us today</h2><p>${n?'🔥 '+n+'-day question streak':'Answer the question together to start a streak.'}</p>${other?`<p>Partner feels <b>${esc(other.text)}</b></p>`:''}${tip?`<p class="m">${esc(tip)}</p>`:''}<p>${['Great','Okay','Tired','Low','Miss you'].map(m=>`<button data-m="${m}">${m}</button>`).join('')}</p><button class="on" data-poke>Thinking of you 💗</button>`;
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const mood=b.dataset.m;c.save('items','mood-'+c.who,{type:'mood',by:c.who,day:day(),text:mood||'close to you (thinking of you)'},true);b.textContent='Sent'};
}
function night(el){
 if(el.dataset.on)return;el.dataset.on=1;let n=0,timer;const LV=['Sweet','Playful','Romantic','Daring','Adventurous'];
 el.innerHTML='<h2>Game night</h2><p data-c>Three cards per level, getting bolder. Skip or stop any time.</p><button class="on" data-next>Next card</button><button data-time>60s timer</button><button data-stop>Start over</button>';
 const q=s=>el.querySelector(s);
 q('[data-next]').onclick=()=>{const l=LV[Math.min(4,Math.floor(n++/3))],p=OurCycleExtras.cards.filter(x=>x.level===l),x=p[Math.random()*p.length|0];q('[data-c]').textContent=l+': '+x.text};
 q('[data-time]').onclick=()=>{let s=60;clearInterval(timer);timer=setInterval(()=>{q('[data-time]').textContent=--s?s+'s':'Time!';if(!s){clearInterval(timer);navigator.vibrate?.(300)}},1000)};
 q('[data-stop]').onclick=()=>{n=0;clearInterval(timer);q('[data-time]').textContent='60s timer';q('[data-c]').textContent='Ready when you are.'};
}
function privacy(el){
 if(el.dataset.on)return;el.dataset.on=1;
 el.innerHTML='<h2>Privacy</h2><p class="m"><b>On this phone:</b> your records, saved without encryption. Anyone who can unlock the phone and browser could read them.</p><p class="m"><b>Online:</b> shared items are encrypted on your phone before upload. Locked notes and hidden answers are only hidden on screen.</p><p class="m"><b>Backup:</b> use the backup button here in Settings and keep the file somewhere private. It is not encrypted.</p><button data-wipe>Erase everything on this phone</button>';
 el.querySelector('button').onclick=async()=>{if(prompt('This removes all records on this phone. It does not delete the shared online copy. Type ERASE to continue.')!=='ERASE')return;localStorage.clear();for(const k of await caches.keys())await caches.delete(k);location.reload()};
}
w.More={list,pulse,night,privacy,types:Object.keys(L)};
})(window);

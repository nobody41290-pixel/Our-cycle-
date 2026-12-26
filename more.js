(function(w){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const day=(t=Date.now())=>{const d=new Date(t);return new Date(t-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
// type: [title, placeholder, date label]
const L={note:['Love notes','Write a note','Unlock on'],memory:['Memory jar','A moment worth keeping'],count:['Countdowns','What are we waiting for?','Date'],date:['Date ideas and bucket list','Something to do together'],coupon:['Coupons for your partner','One free massage'],remind:['Our reminders','Remind us to…','Date']};
const KIND={note:'Love note',memory:'Memory',count:'Countdown',date:'Date idea',coupon:'Coupon',remind:'Reminder'};
let add='note',show='all';
function feed(el,c){
 if([...el.querySelectorAll('[data-t]')].some(x=>x.value))return;
 const today=day(),all=Object.entries(c.state.items||{}).map(([id,x])=>({id,...x.v})).filter(x=>KIND[x.type]&&!x.gone).sort((a,b)=>b.id.localeCompare(a.id));
 const chips=(k,sel,list)=>`<div style="display:flex;overflow-x:auto;gap:4px">${list.map(([v,t])=>`<button style="flex:none" data-${k}="${v}" class="${v===sel?'on':''}">${t}</button>`).join('')}</div>`;
 const kinds=Object.entries(KIND);
 el.innerHTML='<h2>Our story</h2>'+chips('add',add,kinds)+`<input data-t maxlength="300" placeholder="New ${KIND[add].toLowerCase()}" aria-label="New ${KIND[add]}">`+(['note','count','remind'].includes(add)?`<label class="m">${add==='note'?'Unlock on (optional)':'Date'}<input type="date" data-d></label>`:'')+'<button class="on" data-new>Share it</button><hr>'+chips('show',show,[['all','Everything'],...kinds])+(all.filter(x=>show==='all'||x.type===show).map(x=>{
  const mine=x.by===c.who,left=x.date?Math.round((Date.parse(x.date)-Date.parse(today))/864e5):0;
  const text=x.type==='note'&&!mine&&x.date>today?'🔒 Opens on '+x.date:x.text;
  return `<div style="border-left:3px solid var(--plum);padding:2px 12px;margin:14px 0"><small class="m">${KIND[x.type]} from ${mine?'you':'your partner'} · ${new Date(+x.id.split('-')[0]).toLocaleDateString()}</small><p style="margin:4px 0;font-size:1.1rem">${x.done?'<s>'+esc(text)+'</s>':esc(text)}</p>${x.type==='count'?`<b>${left>0?left+' days to go':left?-left+' days ago':'Today'}</b><br>`:''}${x.type==='date'||x.type==='coupon'&&!mine?`<button data-done="${x.id}">${x.done?'Undo':x.type==='coupon'?'Redeem':'We did it'}</button>`:''}${x.type==='remind'&&x.date?`<button data-cal="${x.id}">Add to calendar</button>`:''}${mine?`<button data-del="${x.id}">Remove</button>`:''}</div>`}).join('')||'<p class="m">Nothing here yet. Start with a note.</p>');
 const get=id=>c.state.items[id].v;
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,t=el.querySelector('[data-t]');
  if(d.add||d.show){add=d.add||add;show=d.show||show;const keep=t.value;t.value='';feed(el,c);el.querySelector('[data-t]').value=keep;return}
  if('new' in d){const text=t.value.trim(),date=el.querySelector('[data-d]')?.value||'';if(!text||add==='count'&&!date)return;t.value='';c.save('items',Date.now()+'-'+c.who,{type:add,text,date,by:c.who})}
  if(d.done)c.save('items',d.done,{...get(d.done),done:!get(d.done).done});
  if(d.del&&confirm('Remove this for both of you?'))c.save('items',d.del,{type:get(d.del).type,gone:true});
  if(d.cal){const x=get(d.cal),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//us//EN\r\nBEGIN:VEVENT\r\nUID:${d.cal}\r\nDTSTAMP:${day().replace(/-/g,'')}T000000Z\r\nDTSTART:${x.date.replace(/-/g,'')}T090000\r\nSUMMARY:A reminder for us\r\nBEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:Reminder\r\nTRIGGER:PT0S\r\nEND:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR`],{type:'text/calendar'}));a.download='reminder.ics';a.click()}};
}
function pulse(el,c,tip){
 const s=c.state,has=d=>s.daily?.[d+'|0']&&s.daily?.[d+'|1'];let n=0,t=Date.now();if(!has(day(t)))t-=864e5;while(has(day(t))){n++;t-=864e5}
 const other=Object.values(s.items||{}).map(x=>x.v).filter(x=>x.type==='mood'&&x.by!==c.who&&x.day===day())[0];
 el.innerHTML=`<h2>Us today</h2><p>${n?'🔥 '+n+'-day question streak':'Answer the question together to start a streak.'}</p>${other?`<p>Partner feels <b>${esc(other.text)}</b></p>`:''}${tip?`<p class="m">${esc(tip)}</p>`:''}<p>${['Great','Okay','Tired','Low','Miss you'].map(m=>`<button data-m="${m}">${m}</button>`).join('')}</p><button class="on" data-poke>Thinking of you 💗</button>`;
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const mood=b.dataset.m;c.save('items','mood-'+c.who,{type:'mood',by:c.who,day:day(),text:mood||'close to you (thinking of you)'},true);b.textContent='Sent'};
}
function privacy(el){
 if(el.dataset.on)return;el.dataset.on=1;
 el.innerHTML='<h2>Privacy</h2><p class="m"><b>On this phone:</b> your records, saved without encryption. Anyone who can unlock the phone and browser could read them.</p><p class="m"><b>Online:</b> shared items are encrypted on your phone before upload. Locked notes and hidden answers are only hidden on screen.</p><p class="m"><b>Backup:</b> use the backup button here in Settings and keep the file somewhere private. It is not encrypted.</p><button data-wipe>Erase everything on this phone</button>';
 el.querySelector('button').onclick=async()=>{if(prompt('This removes all records on this phone. It does not delete the shared online copy. Type ERASE to continue.')!=='ERASE')return;localStorage.clear();for(const k of await caches.keys())await caches.delete(k);location.reload()};
}
w.More={feed,pulse,privacy};
})(window);

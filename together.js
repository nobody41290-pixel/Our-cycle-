/* Daily question and Yes/Maybe/No. Data lives in the shared games state (encrypted before upload). */
(function(w){
const Q=`What made you think of me today?|When did you last feel really close to me?|What is one thing I do that you never want me to stop?|What should our next date look like?|What is something you have been wanting to tell me?|Which small moment of ours do you replay?|What do you need more of from me this week?|What are you most proud of me for?|What scares you a little about the future, and how can I help?|Where do you want us to be in a year?|What song sounds like us right now?|What did you first find irresistible about me?|How do you like to be comforted?|What is a tradition we should start?|What made you laugh hardest with me?|What can we do for each other this week that costs nothing?|When do you find me most attractive?|What have you learnt about love from us?|What would a perfect lazy day together include?|What is one thing you want to try together?|What do you miss when we are apart?`.split('|');
const Y=['Slow full-body massage','Shower together','Kissing somewhere new','Blindfold play','Light teasing and making each other wait','Roleplay night','Flirty voice notes during the day','Slow dancing at home','Lingerie or a chosen outfit','Trying a new position','Using ice or warm oil','A night with phones off'];
if(w.Packs){Q.push(...Packs.daily);Y.push(...Packs.ymn)}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const day=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
function daily(el,{state,me,save}){
 if(el.contains(document.activeElement)&&document.activeElement.value)return;
 const d=day(),q=Q[Math.floor(Date.parse(d)/864e5)%Q.length],a=i=>state.daily?.[d+'|'+i]?.v;
 let h=`<h2>Today's question</h2><p style="font-size:1.15rem">${esc(q)}</p>`;
 if(me===undefined)h+='<p class="m">Pair your phones in Settings to answer together.</p>';
 else if(!a(me))h+='<textarea rows="3" maxlength="500" aria-label="Your answer" placeholder="Your answer"></textarea><button class="on">Send answer</button>';
 else if(!a(1-me))h+='<p class="m">Sent. Your partner’s answer unlocks when they reply.</p>';
 else h+=`<p><b>You:</b> ${esc(a(me))}</p><p><b>Partner:</b> ${esc(a(1-me))}</p>`;
 const past=Object.keys(state.daily||{}).filter(k=>k.endsWith('|0')).map(k=>k.slice(0,10)).filter(x=>x<d&&state.daily[x+'|1']).sort().reverse().slice(0,60);
 const open=el.querySelector('details')?.open;
 if(past.length&&me!==undefined)h+=`<details${open?' open':''}><summary>Our past answers (${past.length})</summary>${past.map(x=>`<p><small>${x}</small><br><b>${esc(state.daily[x+'|q']?.v||Q[Math.floor(Date.parse(x)/864e5)%Q.length])}</b><br>You: ${esc(state.daily[x+'|'+me].v)}<br>Partner: ${esc(state.daily[x+'|'+(1-me)].v)}</p>`).join('')}</details>`;
 el.innerHTML=h;
 const b=el.querySelector('button');if(b)b.onclick=()=>{const t=el.querySelector('textarea'),v=t.value.trim();if(!v)return;t.blur();t.value='';save('daily',d+'|q',q);save('daily',d+'|'+me,v)};
}
function ymn(el,{state,me,save}){
 let h='<h2>Yes, maybe, no</h2><p class="m">Only things you are both open to are revealed. A “no” is never shown.</p>';
 if(me===undefined){el.innerHTML=h+'<p class="m">Pair your phones to use this.</p>';return}
 const a=(i,p)=>state.ymn?.[i+'|'+p]?.v,open=v=>v==='Yes'||v==='Maybe';
 const both=Y.map((t,i)=>[t,a(i,me),a(i,1-me)]).filter(x=>open(x[1])&&open(x[2]));
 h+=both.length?'<ul>'+both.map(x=>`<li>${esc(x[0])}${x[1]==='Yes'&&x[2]==='Yes'?' ♥':' (maybe)'}</li>`).join('')+'</ul>':'<p class="m">No matches yet.</p>';
 const was=el.querySelector('details')?.open;
 h+=`<details${was?' open':''}><summary>Your private choices</summary>`+Y.map((t,i)=>`<p>${esc(t)}<br>${['Yes','Maybe','No'].map(v=>`<button data-i="${i}" data-v="${v}" class="${a(i,me)===v?'on':''}" aria-pressed="${a(i,me)===v}">${v}</button>`).join('')}</p>`).join('')+'</details>';
 el.innerHTML=h;
 el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>save('ymn',b.dataset.i+'|'+me,b.dataset.v));
}
w.Together={daily,ymn};
})(window);

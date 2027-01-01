/* Our Cycle Extras 2.0 — original, dependency-free couples games.
   mount(el,{me:0|1|undefined, names:[a,b], onChange(state)}) -> {getState,setState,destroy}
   No "me" = pass-the-phone mode. setState() merges remote state and never calls onChange.
   localStorage here is NOT encrypted; the host encrypts before upload. */
(function(w){
"use strict";
const KEY="oc-naughty-v1", LV=["Sweet","Flirt","Romantic","Daring","Adventurous"],
CATS=["Flirting","Connection","Dates","Questions","Challenges","Roleplay","Touch & affection"],
MODES=["Truth or Dare","Would You Rather","Never Have I Ever","Finish the Sentence","Guess My Answer","Spin the Wheel","Couple's Dice","Roleplay Builder","Real Life"],
SECRET=MODES.slice(1,5).concat("Real Life");
// level|category|kind|text
const B=`0|1|Truth|What small thing makes you feel especially loved?
0|2|Dare|Plan a simple date using only what you already have.
0|0|Truth|What was the first detail you noticed about me?
0|6|Dare|Offer a two-minute hand or shoulder massage.
1|3|Truth|Which harmless habit of mine secretly makes you smile?
1|4|Dare|Give me the most dramatic compliment you can manage.
1|0|Truth|Which look of mine do you like most?
1|0|Dare|Send a voice note in your most flirtatious voice.
2|1|Truth|Which memory of us would you happily relive?
2|4|Dare|Write three lines about what you appreciate in me.
2|6|Dare|Slow dance with me for one whole song.
2|6|Truth|Which kind of touch makes you feel closest to me?
3|0|Truth|When did you last find me impossible to resist?
3|6|Dare|Kiss me slowly, somewhere you choose that I am happy with.
3|4|Dare|Whisper what you want to do on our next night in.
3|3|Truth|What would you like me to initiate more often?
4|3|Truth|What fantasy would you feel safe telling me about?
4|6|Dare|Give me a slow massage and let me guide your hands.
4|5|Dare|Pick a role and stay in character while you seduce me.
4|4|Dare|Blindfold me, if I agree, and tease me with three different touches.
0|0|Truth|What is your favourite way that I say goodnight?
0|1|Dare|Tell me three things you like about today with me.
1|2|Dare|Plan a blind taste test for our next date.
1|3|Truth|When did I last make you blush?
2|0|Dare|Look into my eyes for one minute without talking.
2|3|Truth|When did you realise this was serious?
3|6|Dare|Trace a word on my back and let me guess it.
3|0|Truth|Which of my outfits tests your self-control?
4|6|Dare|Undress me as slowly as you can, if I say yes.
4|3|Truth|Where and how do you want to be touched tonight?`
.split("\n").map((l,i)=>{const [a,c,kind,text]=l.split("|");return{id:"builtin-"+(i+1),level:LV[a],category:CATS[c],kind,text}});
const POOL={
"Would You Rather":["A slow massage OR a long make-out","Stay in all weekend OR slip away to a hotel","Be teased OR do the teasing","Lights low OR lights off","A planned date night OR a spontaneous one"],
"Never Have I Ever":["…thought about you at a very inappropriate time.","…dressed to get your attention.","…pretended to be asleep to avoid a chore.","…replayed one of our kisses in my head.","…wanted to leave somewhere early to be alone with you."],
"Finish the Sentence":["I find you most attractive when…","One thing I want us to try is…","I feel closest to you when…","The quickest way to get my attention is…"],
"Guess My Answer":["My ideal night in","The compliment I like hearing most","Where I most like being kissed","What instantly puts me in the mood"],
"Spin the Wheel":["Winner picks the next date","Thirty-second kiss","Five-minute massage","Share a favourite memory","One flirty dare, their choice","Cook or order for the other"]};
const REAL=`Dumsor. The lights go off at 9pm and both phones are low.|Candles and stories|Straight to bed, not to sleep|Find somewhere with light
Heavy rain all Saturday and nowhere to be.|Cook together|Stay under the cover all day|A film marathon
We have just had a silly argument.|Talk it out now|Cool off, then talk|A long hug first
It is month end and money is tight, but we want a date.|Cook something special at home|An evening walk and kelewele|Games night, loser does chores
One of us has had a terrible day of lectures or work.|Listen without fixing|Food and quiet|Distract them with fun
We get a whole weekend alone.|Travel somewhere new|Never leave the room|Half out, half in
You catch me looking really good before we go out.|Say it out loud|Pull me in for a kiss|Suggest we arrive late
I am on my period and cramping.|Hot water and a massage|Snacks and a film|Give me space, but check in
Someone flirts with me right in front of you.|Join us, calmly|Watch and tease me later|Tell me how you felt
It is 1am and neither of us can sleep.|Deep talk|Something to tire us out|Midnight food`.split("\n").map(l=>l.split("|"));
const DICE=[["Kiss","Massage","Compliment","Whisper to","Tease","Cuddle"],["neck","shoulders","hands","back","lips","partner's choice"]];
const ROLE=[["a hotel bar","a bookshop at closing","a delayed flight","a masquerade"],["two strangers","old rivals","a photographer and muse","exes who never got over it"],["one of you has a secret","you have only ten minutes","someone has to make the first move"]];
if(w.Packs)Packs.extend({B,POOL,DICE,ROLE,REAL});
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const rnd=a=>w.Packs?Packs.pick(a):a[Math.floor(Math.random()*a.length)];
const fresh=()=>({version:2,custom:{},favs:{},history:{},game:null});

function migrate(s){
  if(!s)return fresh();
  const flirt=o=>{for(const [k,c] of Object.entries(o.custom))if(c.level==="Playful")o.custom[k]={...c,level:"Flirt"};return o};
  if(s.version===2)return flirt(Object.assign(fresh(),s,{custom:{...s.custom}}));
  const o=fresh();
  (s.custom||[]).forEach(c=>o.custom[c.id]={...c,at:0});
  (s.favourites||[]).forEach(id=>o.favs[id]={on:true,at:0});
  (s.history||[]).forEach((h,i)=>{const k=h.at+"-"+i;o.history[k]={...h,key:k}});
  return flirt(o);
}
// Per item the newest edit wins; deletes are tombstones so they don't come back.
function merge(x,y){
  const a=migrate(x),b=migrate(y),o=fresh();
  for(const f of ["custom","favs","history","daily","ymn","items"]){
    a[f]=a[f]||{};b[f]=b[f]||{};
    o[f]={...a[f]};
    for(const [k,v] of Object.entries(b[f]))if(!o[f][k]||(v.at||0)>(o[f][k].at||0))o[f][k]=v;
  }
  const g=a.game,h=b.game;
  if(!g||!h)o.game=g||h;
  else if(g.n!==h.n)o.game=g.n>h.n?g:h;
  else if(g.id!==h.id)o.game=g.id>h.id?g:h;
  else o.game={...g,answers:{...g.answers,...h.answers},...(h.pAt>g.pAt?{paused:h.paused,pAt:h.pAt}:{})};
  return o;
}

function mount(root,opts={}){
  const names=opts.names||["Partner 1","Partner 2"], shared=opts.me===0||opts.me===1;
  let S=fresh(),tab="play",level=localStorage.getItem("oc-heat")||"Sweet",libLevel="all",cat="all",q="",mode=MODES[0],kind="Truth",editing=null,covered=false,open=false;
  try{S=migrate(JSON.parse(w.localStorage.getItem(KEY)))}catch(_){}
  const persist=()=>{try{w.localStorage.setItem(KEY,JSON.stringify(S))}catch(_){}};
  const save=()=>{persist();opts.onChange?.(JSON.parse(JSON.stringify(S)));render()};
  const cards=()=>B.concat(Object.values(S.custom).filter(c=>!c.deleted));
  const fits=c=>libLevel==="all"||c.level===libLevel;
  const log=(action,text,m)=>{const k=uid();S.history[k]={key:k,action,text,kind:m,at:Date.now()}};
  // every mode draws only from the chosen intensity
  function pool(m,i){const L=w.Levels?.[m]||[],raw=(i&&i<3?L[i-1]:[]).concat(L[i]||[]),tame=a=>a.filter(t=>!/teas|hotel|mood|kiss|body/i.test(t)),
      // the big unrated set is shared across the three gentler levels
      third=a=>i<3?a.filter((_,n)=>n%3===i):[];
    if(m==="Real Life")return raw.map(r=>r.split(";")).concat(third(REAL.filter(r=>!/private|kiss|cuddl/i.test(r.join(" ")))),Object.values(S.items||{}).map(x=>x.v).filter(x=>x.type==="situation").map(x=>x.parts));
    const more=m==="Would You Rather"||m==="Guess My Answer"?tame(POOL[m].slice(5)):m==="Never Have I Ever"||m==="Finish the Sentence"?POOL[m].slice(m[0]==="N"?5:4):m==="Spin the Wheel"?POOL[m].slice(6):[];
    return [...new Set(raw.concat(third(more)))]}
  function deal(turn){
    let text,choices;const i=LV.indexOf(level);
    if(mode===MODES[0]){const p=cards().filter(c=>(c.level===level||i<3&&c.level===LV[i-1])&&c.kind===kind);text=p.length?rnd(p).text:"No "+kind+" cards at this level."}
    else if(mode==="Couple's Dice"){const half=k=>[...new Set((i&&i<3?[i-1,i]:[i]).flatMap(l=>w.Levels[mode][l][k].split(";")))],b=half(1);text=rnd(half(0).flatMap(x=>b.map(y=>x+" · "+y)))}
    else if(mode==="Real Life"){const r=rnd(pool(mode,i));text=r[0];choices=r.slice(1)}
    else text=rnd(pool(mode,i));
    S.game={id:uid(),n:(S.game?.n||0)+1,mode,text,choices,level,turn,answers:{},paused:false,pAt:0};
    covered=false;save();
  }
  const btn=(act,label,v="",on)=>`<button type="button" data-a="${act}" data-v="${esc(v)}"${on===undefined?"":` aria-pressed="${on}"`}>${esc(label)}</button>`;
  const select=(id,list,val,all)=>`<select data-s="${id}" aria-label="${id}">${(all?[["all",all]]:[]).concat(list.map(x=>[x,x])).map(([v,t])=>`<option value="${esc(v)}"${v===val?" selected":""}>${esc(t)}</option>`).join("")}</select>`;
  const INFO=[["Tell me, or show me","M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 2 2 3 3"],["Choose, then compare","M7 7h11l-3-3M17 17H6l3 3"],["Confessions, side by side","M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M8 12h8"],["Complete the thought","M5 18h14M7 14l9-9 3 3-9 9H7z"],["How well do you know me?","M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 18h0"],["Leave it to chance","M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 4v8l6 4"],["Roll an action and a spot","M5 5h14v14H5zM9 9h0M15 15h0M12 12h0"],["A scene for two","M4 5h16v6c0 5-4 8-8 8s-8-3-8-8zM9 10h0M15 10h0"],["Would we choose the same?","M4 11l8-7 8 7M6 10v10h12V10"]];
  const HEAT=[["Sweet","Sweet","Soft and warm"],["Flirt","Flirt","Cheeky and teasing"],["Romantic","Romantic","Close and slow"],["Daring","Daring","Turn it up"],["Adventurous","Adventurous","Bold, with a clear yes from both"]];
  const icon=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  function play(){
    const g=S.game,live=g&&!g.over,h=HEAT.find(x=>x[0]===level);
    let out=`<header><h3>Just the two of us</h3><p>Pick a game. Go as far as you both like.</p></header>`;
    if(live)out+=`<button type="button" class="resume" data-a="resume"><span>Still on the table</span><b>${esc(g.mode)}</b></button>`;
    out+=`<p class="lab">Intensity: <b>${h[2]}</b></p><div class="heat">${HEAT.map(x=>btn("heat",x[1],x[0],x[0]===level)).join("")}</div>`;
    out+=`<div class="tiles">${MODES.map((m,i)=>`<button type="button" class="tile t${i}" data-a="open" data-v="${esc(m)}">${icon(INFO[i][1])}<b>${esc(m)}</b><span>${INFO[i][0]}</span></button>`).join("")}</div>`;
    return out+(open&&g?table(g):"");
  }
  function table(g){
    const secret=SECRET.includes(g.mode),both=0 in g.answers&&1 in g.answers,mine=!shared||opts.me===g.turn;
    let body="",main="";
    if(g.over)body="<p>That round is over.</p>";
    else if(g.paused){body="<p>Paused. Take your time.</p>";main=btn("pause","Carry on")}
    else if(secret&&!both){
      const who=shared?opts.me:(g.turn in g.answers?1-g.turn:g.turn);
      if(who in g.answers)body=`<p>Your answer is sealed. Waiting for ${esc(names[1-who])}.</p>`;
      else if(covered){body=`<p>Hand the phone to ${esc(names[who])}.</p>`;main=btn("uncover","I’m "+names[who])}
      else if(g.choices){body="<p>What would you do? Choose in secret.</p>"+g.choices.map(o=>`<button type="button" class="main" data-a="answer" data-v="${who}" data-o="${esc(o)}">${esc(o)}</button>`).join("")}
      else{body=`<textarea data-ans maxlength="500" rows="3" placeholder="Only you can see this for now" aria-label="${esc(names[who])}, your answer"></textarea>`;main=btn("answer","Seal my answer",who)}
    }else{
      if(secret)body=[0,1].map(i=>`<blockquote><small>${esc(names[i])}</small>${esc(g.answers[i])}</blockquote>`).join("");
      if(g.choices){const n=Object.values(S.history).filter(x=>x.action==="matched").length;body+=g.answers[0]===g.answers[1]?`<p><b>In sync.</b> Seal it with a kiss. Matches so far: ${n+1}</p>`:`<p><b>Different.</b> Each of you argues your case. <button type="button" data-a="argue">Start 30s</button> Matches so far: ${n}</p>`}
      if(g.mode===MODES[0])body+=`<div class="pick">${btn("kind","Truth","Truth",kind==="Truth")}${btn("kind","Dare","Dare",kind==="Dare")}</div>`;
      if(mine)main=btn("done",secret?"Next round":"We did it");
      else body+=`<p>${esc(names[g.turn])} is playing this one.</p>`;
    }
    return `<div class="table" role="dialog" aria-modal="true" aria-label="${esc(g.mode)}"><div class="top">${btn("close","✕")}<b>${esc(g.mode)}</b>${g.over||g.paused?"<i></i>":btn("pause","❚❚")}</div>`
      +(g.over?"":`<p class="turn">${SECRET.includes(g.mode)?"Both answer":esc(names[g.turn])+", you’re up"}</p><div class="card" data-card="${g.id}"><p>${esc(g.text)}</p></div>`)
      +`<div class="act">${body}${main.replace('type="button"','type="button" class="main"')}`
      +(!g.over&&!g.paused&&mine?`<div>${btn("skip","Another card")}${btn("pass","Pass")}${btn("end","End game")}</div>`:"")+`</div></div>`;
  }
  function library(){
    const list=cards().filter(c=>fits(c)&&(cat==="all"||cat==="Favourites"&&S.favs[c.id]?.on||c.category===cat)&&c.text.toLowerCase().includes(q.toLowerCase()));
    return list.map(c=>`<article><small>${esc(c.level)}, ${esc(c.category)}, ${esc(c.kind)}</small><p>${esc(c.text)}</p>${btn("fav",S.favs[c.id]?.on?"★ Saved":"☆ Save",c.id)}${S.custom[c.id]?btn("edit","Edit",c.id)+btn("del","Delete",c.id):""}</article>`).join("")||"<p>No cards match. Try another filter.</p>";
  }
  function create(){
    const c=S.custom[editing]||{level:LV[0],category:CATS[0],kind:"Truth",text:""};
    return `<label>Card text<textarea data-text maxlength="500">${esc(c.text)}</textarea></label>${select("newlevel",LV,c.level)}${select("newcat",CATS,c.category)}${select("newkind",["Truth","Dare"],c.kind)}${btn("add",editing?"Save changes":"Add card")}`;
  }
  function deck(){const c=root.querySelector("[data-card]");if(c&&c.dataset.card!==shown){shown=c.dataset.card;c.classList.add("new")}}
  function render(){
    let body;
    if(tab==="play")body=play();
    else if(tab==="library")body=`<input data-q placeholder="Search cards" aria-label="Search cards" value="${esc(q)}">${select("cat",["Favourites",...CATS],cat,"All categories")}<div data-list>${library()}</div>`;
    else if(tab==="create")body=create();
    else body=Object.values(S.history).sort((a,b)=>b.at-a.at).slice(0,100).map(x=>`<article><small>${esc(x.action)}, ${esc(x.kind)}, ${esc(new Date(x.at).toLocaleString())}</small><p>${esc(x.text)}</p></article>`).join("")||"<p>No activity yet. Finish a turn to see it here.</p>";
    root.innerHTML=`<style>.ocx{color:var(--ink,#352638)}.ocx button,.ocx input,.ocx select,.ocx textarea{font:inherit;min-height:44px;margin:3px;padding:8px 12px;border:1px solid var(--line,#e5d8df);border-radius:12px;background:var(--card,#fff);color:inherit}.ocx input,.ocx textarea,.ocx select{width:100%;box-sizing:border-box;margin:6px 0}.ocx [aria-pressed=true]{background:var(--plum,#70465f);color:var(--bg,#fff)}.ocx article{border:1px solid var(--line,#e5d8df);border-radius:16px;padding:12px;margin:8px 0;background:var(--card,#fff)}.ocx :focus-visible{outline:3px solid var(--plum,#70465f)}.ocx .tabs{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid var(--line)}.ocx .tabs button{border:0;background:none;border-radius:0;margin:0;color:inherit}.ocx .tabs [aria-pressed=true]{background:none;color:var(--plum);box-shadow:inset 0 -3px var(--plum)}.ocx .modes{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.ocx .modes button{margin:0;min-height:64px;text-align:left;border-radius:16px;font-weight:700}.ocx article p{font-size:1.2rem;line-height:1.5}.ocx h3{font:700 2rem Fraunces,Georgia,serif;margin:0;color:var(--plum)}.ocx header p{margin:2px 0 14px;opacity:.8}.ocx .lab{margin:14px 0 4px}
.ocx .heat{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px}.ocx .heat button{flex:none;border-radius:30px;margin:0}
.ocx .tiles{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0}.ocx .tile{display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;text-align:left;margin:0;min-height:132px;padding:14px;border:0;border-radius:22px;color:#fff;background:linear-gradient(145deg,#c8234c,#7d0f38);box-shadow:0 8px 20px #7d0f3833}
.ocx .tile b{font:700 1.3rem/1.1 Fraunces,Georgia,serif}.ocx .tile span{font-size:.78rem;opacity:.9}.ocx svg{width:30px;height:30px;fill:none;stroke:#ffd98a;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;margin-bottom:auto}
.ocx .t0{grid-column:1/-1}.ocx .t1,.ocx .t6{background:linear-gradient(145deg,#d9546b,#a51d4e)}.ocx .t2,.ocx .t5{background:linear-gradient(145deg,#b8621b,#8a2f1d)}.ocx .t3,.ocx .t4{background:linear-gradient(145deg,#8e2a63,#5a1245)}
.ocx .resume{width:100%;display:flex;justify-content:space-between;align-items:center;border:2px solid #d9a441;margin:0}
.ocx .table{position:fixed;inset:0;z-index:60;overflow-y:auto;display:flex;flex-direction:column;gap:14px;padding:calc(12px + env(safe-area-inset-top)) 20px calc(20px + env(safe-area-inset-bottom));background:radial-gradient(circle at 50% 30%,#b01d4c,#5c0b2c);color:#fff6ea;text-align:center}
.ocx .top{display:flex;justify-content:space-between;align-items:center}.ocx .top i{width:44px}.ocx .table button{background:#ffffff1a;border:1px solid #ffffff40;color:#fff6ea}
.ocx .turn{margin:0;color:#ffd98a}.ocx .card{flex:1 0 240px;display:grid;place-items:center;padding:28px;border-radius:28px;background:#fffaf2;color:#3a0f22;border:2px solid #d9a441;box-shadow:inset 0 0 0 7px #fffaf2,inset 0 0 0 8px #d9a44188,0 20px 40px #0005}.ocx .card p{font:700 1.9rem/1.3 Fraunces,Georgia,serif;margin:0}
.ocx .table .main{display:block;width:100%;min-height:54px;margin:8px 0;border:0;border-radius:30px;background:#ffd98a;color:#3a0f22;font-weight:700}.ocx .table .pick [aria-pressed=true]{background:#fff6ea!important;color:#5c0b2c!important}
.ocx blockquote{margin:6px 0;padding:10px;border-radius:14px;background:#ffffff1a;text-align:left}.ocx blockquote small{display:block;color:#ffd98a}
body[data-p] #games.box{background:none!important;border:0!important;box-shadow:none!important;padding:0!important}
@media(prefers-reduced-motion:no-preference){.ocx .card.new{animation:deal .45s ease}@keyframes deal{from{transform:rotateY(70deg) scale(.92);opacity:0}}}</style><div class="ocx"><div class="tabs">${[["play","Play"],["library","Cards"],["create","Create"],["history","Memories"]].map(([v,t])=>btn("tab",t,v,v===tab)).join("")}</div>${tab==="library"?select("level",LV,libLevel,"All levels"):""}${body}<p><small>Either of you can skip, pause or stop at any time.</small></p></div>`;
    deck();
  }
  let shown="";
  root.onclick=e=>{
    const b=e.target.closest("[data-a]");if(!b)return;
    const a=b.dataset.a,v=b.dataset.v,g=S.game,val=k=>root.querySelector(`[data-s="${k}"]`).value;
    if(a==="argue"){let s=30;clearInterval(b.t);b.disabled=true;b.textContent="30s";const t=setInterval(()=>{if(!b.isConnected||--s<=0){clearInterval(t);b.disabled=false;b.textContent="Time! Again?";navigator.vibrate?.(300)}else b.textContent=s+"s"},1000);return}
    if(a==="tab"){tab=v;editing=null}
    else if(a==="mode"){mode=v;return g&&!g.over?deal(g.turn):render()}
    else if(a==="kind"){kind=v;return g&&!g.over?deal(g.turn):render()}
    else if(a==="open"){mode=v;open=true;return g&&!g.over&&g.mode===v&&g.level===level?render():deal(g&&!g.over?g.turn:0)}
    else if(a==="resume"){mode=g.mode;level=g.level||level;open=true}
    else if(a==="close")open=false;
    else if(a==="heat"){level=v;localStorage.setItem("oc-heat",v)}
    else if(a==="skip"){log("skipped",g.text,g.mode);return deal(g.turn)}
    else if(a==="done"||a==="pass"){log(a==="pass"?"passed":g.choices&&g.answers[0]===g.answers[1]?"matched":"completed",g.text,g.mode);return deal(1-g.turn)}
    else if(a==="pause"){g.paused=!g.paused;g.pAt=Date.now();return save()}
    else if(a==="end"){S.game={id:uid(),n:g.n+1,mode:g.mode,over:true,text:"",turn:0,answers:{},paused:false,pAt:0};return save()}
    else if(a==="uncover")covered=false;
    else if(a==="answer"){const t=b.dataset.o||root.querySelector("[data-ans]").value.trim();if(!t)return;g.answers[v]=t;covered=!shared;return save()}
    else if(a==="fav"){S.favs[v]={on:!S.favs[v]?.on,at:Date.now()};return save()}
    else if(a==="edit"){editing=v;tab="create"}
    else if(a==="del"){if(!w.confirm("Delete this card for both of you?"))return;S.custom[v]={...S.custom[v],deleted:true,at:Date.now()};return save()}
    else if(a==="add"){const text=root.querySelector("[data-text]").value.trim();if(!text)return;const id=editing||"custom-"+uid();S.custom[id]={id,text,level:val("newlevel"),category:val("newcat"),kind:val("newkind"),at:Date.now()};editing=null;tab="library";return save()}
    render();
  };
  root.onchange=e=>{const k=e.target.dataset.s;if(k==="level"){libLevel=e.target.value;render()}else if(k==="cat"){cat=e.target.value;render()}};
  root.oninput=e=>{if(e.target.matches("[data-q]")){q=e.target.value;root.querySelector("[data-list]").innerHTML=library()}};
  if(S.game&&SECRET.includes(S.game.mode)){mode=S.game.mode;covered=!shared&&Object.keys(S.game.answers).length===1}
  render();
  return{getState:()=>JSON.parse(JSON.stringify(S)),
    setState(r){if(!r||![1,2].includes(r.version))return;const was=S.game?.id;S=merge(S,r);persist();const g=S.game,t=w.document.getElementById('toast');if(t&&g&&!g.over&&g.id!==was&&opts.me!==undefined&&g.turn!==opts.me){t.textContent='Your partner started a game. Open Play and tap Resume.';t.hidden=false;setTimeout(()=>t.hidden=true,5000)}
      // don't wipe text someone is typing
      if(!root.querySelector("textarea")||!root.contains(w.document.activeElement))render()},
    destroy(){root.onclick=root.onchange=root.oninput=null;root.replaceChildren()}};
}
w.OurCycleExtras={mount,merge,version:"2.0.0",builtInCount:B.length,cards:B};
})(typeof window!=="undefined"?window:globalThis);

/* Our Cycle Extras 2.0 — original, dependency-free couples games.
   mount(el,{me:0|1|undefined, names:[a,b], onChange(state)}) -> {getState,setState,destroy}
   No "me" = pass-the-phone mode. setState() merges remote state and never calls onChange.
   localStorage here is NOT encrypted; the host encrypts before upload. */
(function(w){
"use strict";
const KEY="oc-naughty-v1", LV=["Sweet","Playful","Romantic","Daring","Adventurous"],
CATS=["Flirting","Connection","Dates","Questions","Challenges","Roleplay","Touch & affection"],
MODES=["Truth or Dare","Would You Rather","Never Have I Ever","Finish the Sentence","Guess My Answer","Spin the Wheel","Couple's Dice","Roleplay Builder"],
SECRET=MODES.slice(1,5);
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
const DICE=[["Kiss","Massage","Compliment","Whisper to","Tease","Cuddle"],["neck","shoulders","hands","back","lips","partner's choice"]];
const ROLE=[["a hotel bar","a bookshop at closing","a delayed flight","a masquerade"],["two strangers","old rivals","a photographer and muse","exes who never got over it"],["one of you has a secret","you have only ten minutes","someone has to make the first move"]];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const fresh=()=>({version:2,custom:{},favs:{},history:{},game:null});

function migrate(s){
  if(!s)return fresh();
  if(s.version===2)return Object.assign(fresh(),s);
  const o=fresh();
  (s.custom||[]).forEach(c=>o.custom[c.id]={...c,at:0});
  (s.favourites||[]).forEach(id=>o.favs[id]={on:true,at:0});
  (s.history||[]).forEach((h,i)=>{const k=h.at+"-"+i;o.history[k]={...h,key:k}});
  return o;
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
  let S=fresh(),tab="play",level="all",cat="all",q="",mode=MODES[0],kind="Truth",editing=null,covered=false;
  try{S=migrate(JSON.parse(w.localStorage.getItem(KEY)))}catch(_){}
  const persist=()=>{try{w.localStorage.setItem(KEY,JSON.stringify(S))}catch(_){}};
  const save=()=>{persist();opts.onChange?.(JSON.parse(JSON.stringify(S)));render()};
  const cards=()=>B.concat(Object.values(S.custom).filter(c=>!c.deleted));
  const fits=c=>level==="all"||c.level===level;
  const log=(action,text,m)=>{const k=uid();S.history[k]={key:k,action,text,kind:m,at:Date.now()}};
  function deal(turn){
    let text;
    if(mode===MODES[0]){const p=cards().filter(c=>fits(c)&&c.kind===kind);text=p.length?rnd(p).text:"No "+kind+" cards at this level."}
    else if(mode==="Couple's Dice")text=rnd(DICE[0])+" · "+rnd(DICE[1]);
    else if(mode==="Roleplay Builder")text="Setting: "+rnd(ROLE[0])+". You are "+rnd(ROLE[1])+". Twist: "+rnd(ROLE[2])+".";
    else text=rnd(POOL[mode]);
    S.game={id:uid(),n:(S.game?.n||0)+1,mode,text,turn,answers:{},paused:false,pAt:0};
    covered=false;save();
  }
  const btn=(act,label,v="",on)=>`<button type="button" data-a="${act}" data-v="${esc(v)}"${on===undefined?"":` aria-pressed="${on}"`}>${esc(label)}</button>`;
  const select=(id,list,val,all)=>`<select data-s="${id}" aria-label="${id}">${(all?[["all",all]]:[]).concat(list.map(x=>[x,x])).map(([v,t])=>`<option value="${esc(v)}"${v===val?" selected":""}>${esc(t)}</option>`).join("")}</select>`;
  function play(){
    const g=S.game;
    let h=`<div class="modes">${MODES.map(m=>btn("mode",m,m,m===mode)).join("")}</div>`;
    if(mode===MODES[0])h+=btn("kind","Truth","Truth",kind==="Truth")+btn("kind","Dare","Dare",kind==="Dare");
    if(!g||g.over)return h+`<p>${esc(names[0])} goes first.</p>`+btn("start","Start game");
    if(g.paused)return h+`<article><p>Game paused.</p>${btn("pause","Resume")}</article>`;
    h+=`<article><small>${esc(g.mode)}: ${esc(names[g.turn])}'s turn</small><p>${esc(g.text)}</p>`;
    const secret=SECRET.includes(g.mode),both=0 in g.answers&&1 in g.answers;
    if(secret&&!both){
      const who=shared?opts.me:(g.turn in g.answers?1-g.turn:g.turn);
      if(who in g.answers)h+=`<p>Answer locked in. Waiting for ${esc(names[1-who])}.</p>`;
      else if(covered)h+=`<p>Pass the phone to ${esc(names[who])}.</p>`+btn("uncover","I'm "+names[who]);
      else h+=`<label>${esc(names[who])}, answer privately<textarea data-ans maxlength="500"></textarea></label>`+btn("answer","Lock answer",who);
    }else if(secret)h+=[0,1].map(i=>`<p><b>${esc(names[i])}:</b> ${esc(g.answers[i])}</p>`).join("");
    const mine=!shared||opts.me===g.turn;
    h+="<div>"+(mine?((!secret||both)?btn("done","Done, next turn"):"")+btn("skip","Skip card")+btn("pass","Pass turn"):"")+btn("pause","Pause")+btn("end","End game")+"</div></article>";
    return h;
  }
  function library(){
    const list=cards().filter(c=>fits(c)&&(cat==="all"||cat==="Favourites"&&S.favs[c.id]?.on||c.category===cat)&&c.text.toLowerCase().includes(q.toLowerCase()));
    return list.map(c=>`<article><small>${esc(c.level)}, ${esc(c.category)}, ${esc(c.kind)}</small><p>${esc(c.text)}</p>${btn("fav",S.favs[c.id]?.on?"★ Saved":"☆ Save",c.id)}${S.custom[c.id]?btn("edit","Edit",c.id)+btn("del","Delete",c.id):""}</article>`).join("")||"<p>No cards match. Try another filter.</p>";
  }
  function create(){
    const c=S.custom[editing]||{level:LV[0],category:CATS[0],kind:"Truth",text:""};
    return `<label>Card text<textarea data-text maxlength="500">${esc(c.text)}</textarea></label>${select("newlevel",LV,c.level)}${select("newcat",CATS,c.category)}${select("newkind",["Truth","Dare"],c.kind)}${btn("add",editing?"Save changes":"Add card")}`;
  }
  function render(){
    let body;
    if(tab==="play")body=play();
    else if(tab==="library")body=`<input data-q placeholder="Search cards" aria-label="Search cards" value="${esc(q)}">${select("cat",["Favourites",...CATS],cat,"All categories")}<div data-list>${library()}</div>`;
    else if(tab==="create")body=create();
    else body=Object.values(S.history).sort((a,b)=>b.at-a.at).slice(0,100).map(x=>`<article><small>${esc(x.action)}, ${esc(x.kind)}, ${esc(new Date(x.at).toLocaleString())}</small><p>${esc(x.text)}</p></article>`).join("")||"<p>No activity yet. Finish a turn to see it here.</p>";
    root.innerHTML=`<style>.ocx{color:var(--ink,#352638)}.ocx button,.ocx input,.ocx select,.ocx textarea{font:inherit;min-height:44px;margin:3px;padding:8px 12px;border:1px solid var(--line,#e5d8df);border-radius:12px;background:var(--card,#fff);color:inherit}.ocx input,.ocx textarea,.ocx select{width:100%;box-sizing:border-box;margin:6px 0}.ocx [aria-pressed=true]{background:var(--plum,#70465f);color:var(--bg,#fff)}.ocx article{border:1px solid var(--line,#e5d8df);border-radius:16px;padding:12px;margin:8px 0;background:var(--card,#fff)}.ocx :focus-visible{outline:3px solid var(--plum,#70465f)}.ocx .tabs{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid var(--line)}.ocx .tabs button{border:0;background:none;border-radius:0;margin:0;color:inherit}.ocx .tabs [aria-pressed=true]{background:none;color:var(--plum);box-shadow:inset 0 -3px var(--plum)}.ocx .modes{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.ocx .modes button{margin:0;min-height:64px;text-align:left;border-radius:16px;font-weight:700}.ocx article p{font-size:1.2rem;line-height:1.5}</style><div class="ocx"><div class="tabs">${[["play","Games"],["library","Cards"],["create","Create"],["history","History"]].map(([v,t])=>btn("tab",t,v,v===tab)).join("")}</div>${select("level",LV,level,"All intensity levels")}${body}<p><small>Either of you can skip, pause or stop at any time.</small></p></div>`;
  }
  root.onclick=e=>{
    const b=e.target.closest("[data-a]");if(!b)return;
    const a=b.dataset.a,v=b.dataset.v,g=S.game,val=k=>root.querySelector(`[data-s="${k}"]`).value;
    if(a==="tab"){tab=v;editing=null}
    else if(a==="mode"){mode=v;return g&&!g.over?deal(g.turn):render()}
    else if(a==="kind"){kind=v;return g&&!g.over?deal(g.turn):render()}
    else if(a==="start")return deal(0);
    else if(a==="skip"){log("skipped",g.text,g.mode);return deal(g.turn)}
    else if(a==="done"||a==="pass"){log(a==="done"?"completed":"passed",g.text,g.mode);return deal(1-g.turn)}
    else if(a==="pause"){g.paused=!g.paused;g.pAt=Date.now();return save()}
    else if(a==="end"){S.game={id:uid(),n:g.n+1,mode:g.mode,over:true,text:"",turn:0,answers:{},paused:false,pAt:0};return save()}
    else if(a==="uncover")covered=false;
    else if(a==="answer"){const t=root.querySelector("[data-ans]").value.trim();if(!t)return;g.answers[v]=t;covered=!shared;return save()}
    else if(a==="fav"){S.favs[v]={on:!S.favs[v]?.on,at:Date.now()};return save()}
    else if(a==="edit"){editing=v;tab="create"}
    else if(a==="del"){if(!w.confirm("Delete this card for both of you?"))return;S.custom[v]={...S.custom[v],deleted:true,at:Date.now()};return save()}
    else if(a==="add"){const text=root.querySelector("[data-text]").value.trim();if(!text)return;const id=editing||"custom-"+uid();S.custom[id]={id,text,level:val("newlevel"),category:val("newcat"),kind:val("newkind"),at:Date.now()};editing=null;tab="library";return save()}
    render();
  };
  root.onchange=e=>{const k=e.target.dataset.s;if(k==="level"){level=e.target.value;render()}else if(k==="cat"){cat=e.target.value;render()}};
  root.oninput=e=>{if(e.target.matches("[data-q]")){q=e.target.value;root.querySelector("[data-list]").innerHTML=library()}};
  if(S.game&&SECRET.includes(S.game.mode)){mode=S.game.mode;covered=!shared&&Object.keys(S.game.answers).length===1}
  render();
  return{getState:()=>JSON.parse(JSON.stringify(S)),
    setState(r){if(!r||![1,2].includes(r.version))return;S=merge(S,r);persist();
      // don't wipe text someone is typing
      if(!root.querySelector("textarea")||!root.contains(w.document.activeElement))render()},
    destroy(){root.onclick=root.onchange=root.oninput=null;root.replaceChildren()}};
}
w.OurCycleExtras={mount,merge,version:"2.0.0",builtInCount:B.length,cards:B};
})(typeof window!=="undefined"?window:globalThis);

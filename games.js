(function(w){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),one=a=>a[Math.random()*a.length|0],mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const WORDS=`Fire station|fire, station, truck, water
Trotro|bus, car, mate, transport
Dumsor|light, electricity, power, off
Jollof|rice, tomato, party, Nigeria
Waakye|rice, beans, leaves, breakfast
Wedding|marry, ring, dress, church
Kiss|lips, mouth, love, peck
Exam|test, paper, study, school
Mobile money|MoMo, phone, send, cash
Rain|water, cloud, umbrella, wet
Hospital|doctor, nurse, sick, medicine
Airport|plane, fly, travel, passport
Jealousy|envy, angry, other, feel
Honeymoon|wedding, trip, married, night
Alarm clock|wake, morning, time, sleep
Barber|hair, cut, shave, salon
Kente|cloth, weave, wear, colour
Football|ball, goal, kick, team
Pillow|bed, head, sleep, soft
Birthday|cake, age, born, party
Ice cream|cold, sweet, milk, cone
Charger|phone, battery, power, cable
Landlord|rent, house, owner, pay
First date|meet, romantic, nervous, out
Massage|rub, back, hands, relax
Market|buy, sell, Kejetia, shop`.split('\n').map(l=>l.split('|'));
const ACTS='Pounding fufu|Squeezing into a full trotro|Trying to wake your partner|A lecturer who caught you on your phone|Dancing at a wedding|A very nervous proposal|Taking the perfect selfie|Your partner when hungry|Chasing a mosquito at 2am|A footballer faking an injury|Bargaining at the market|Walking in heels for the first time|Hearing “we need to talk”|Eating very hot soup|A baby refusing to sleep|Our first kiss|Driving in heavy traffic|Pretending not to be jealous|Sneaking food from a partner’s plate|Falling asleep in a lecture'.split('|').map(t=>[t]);
const PAY=['Cook or order the next meal','Give a ten-minute foot massage','Send data with a sweet note','Take over one of their chores','Sing them a whole song','Tell them three things you adore'];
const WIN=['A long, slow kiss','Slow dance to one song','Share something sweet','Cuddle with phones away','Plan your next date together'];
const STORIES=[{t:'The Lamplighter’s Letter',s:{
a:['A foggy old London night. A letter sealed in red wax is addressed to you both: “The last lamp knows.”',[['Follow the lamps to the river','b'],['Try the bookshop door','c']]],
b:['A ferryman wants a secret as your fare. His boat is tiny, so you sit very close.',[['Tell him something true','d'],['Pay with a kiss','e']]],
c:['A clerk straight out of Dickens guards a locked drawer. He wants proof you are a couple.',[['Tell him how you met','d'],['Slow dance between the shelves','e']]],
d:['The letter is yours, written years from now, thanking you for staying. Finale: each name one thing you want still true in ten years.'],
e:['The last lamp goes out and neither of you minds. Finale: lights low. Finish the story your own way.']}},
{t:'The Frog Who Owed Rent',s:{
a:['A frog in a tiny suit says he is a prince. He also owes his landlord three months.',[['Help him raise the money','b'],['Demand proof he is royal','c']]],
b:['His plan is to sell waakye outside the palace. He cannot cook.',[['Take over the kitchen','d'],['Let the frog try','e']]],
c:['He says only a kiss will prove it. You look at the frog. You look at each other.',[['Show him how, with each other','d'],['Make him dance instead','e']]],
d:['Business booms. The frog becomes a very short, very grateful prince. Finale: thumb war, loser cooks next.'],
e:['The landlord tastes something and evicts everyone, himself included. Finale: each act out his face.']}}];
let st,timer,versus=false;
if(w.Packs){WORDS.push(...Packs.words);ACTS.push(...Packs.acts)}
const own=(c,type)=>Object.values(c.state.items||{}).map(x=>x.v).filter(x=>x.type===type).map(x=>x.parts);
const close=()=>{clearInterval(timer);document.getElementById('stage')?.remove()};
function show(title,html){let s=document.getElementById('stage');if(!s){s=document.createElement('div');s.id='stage';s.setAttribute('role','dialog');document.body.appendChild(s)}
 s.innerHTML=`<div class="top"><button data-x="close" aria-label="Close">✕</button><b>${esc(title)}</b><i></i></div>${html}`;
 s.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.x==='close')close();else if(d.x==='reveal')reveal();else if(d.sec){secs=+d.sec;pass()}else if(d.x==='next'){++st.i<4?pass():end()}else if(d.x==='yes'||d.x==='no')mark(d.x==='yes');else if(d.x==='again')start(st.kind,st.c);else if(d.n)story(st.i,d.n,1-st.turn)}}
const title=()=>st.kind==='words'?'Forbidden Words':'Act It Out';
const board=()=>`<div class="gscore">${[0,1].map(i=>`<span>${st.names[i]}<b>${st.score[i]}</b></span>`).join('')}</div>`;
let secs=60,ac;
const beep=(f,d=.12)=>{try{const o=ac.createOscillator(),v=ac.createGain();o.frequency.value=f;v.gain.value=.15;o.connect(v).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch{}};
function start(kind,c){st={kind,c,i:0,k:0,got:0,score:[0,0],deck:(w.Packs?Packs.deck:mix)(kind==='words'?WORDS.concat(own(c,'word')):ACTS),names:c.paired?['Her','Him']:['Partner 1','Partner 2']};pass()}
function pass(){const p=st.i%2;show(title(),board()+`<div class="card"><h3>Phone to ${st.names[p]}</h3><p>${st.names[1-p]}, look away. Turn ${st.i+1} of 4. Get as many as you can.</p></div><div class="secs">${[30,60,90].map(n=>`<button data-sec="${n}" class="${n===secs?'go':''}">${n}s</button>`).join('')}</div><button class="go" data-x="reveal">Start my turn</button>`)}
function reveal(){clearInterval(timer);try{ac=ac||new AudioContext();ac.resume()}catch{}st.got=0;let n=3;
 const count=()=>{show(title(),`<div class="card pop"><h3>${n}</h3><p>Get ready</p></div>`);beep(440)};count();
 timer=setInterval(()=>{if(!document.getElementById('stage'))return clearInterval(timer);if(--n)return count();clearInterval(timer);beep(880,.25);run()},800)}
function card(){const [word,no]=st.deck[st.k%st.deck.length];w.Packs?.mark(st.deck[st.k%st.deck.length]);
 document.querySelector('#stage .card').innerHTML=`<h3>${esc(word)}</h3>${no?`<p class="no">${esc(no)}</p>`:''}`;document.querySelector('#stage [data-got]').textContent=st.got}
function run(){const p=st.i%2,end=Date.now()+secs*1000;let last=secs;
 show(title(),`<p class="clock" data-clock>${secs}</p><p>${st.kind==='words'?'Never say the word or the red ones.':'No words, no sounds.'} Got: <b data-got>0</b></p><div class="card"></div><button class="go" data-x="yes">${st.names[1-p]} got it ✓</button><button data-x="no">Skip ✗</button>`);card();
 timer=setInterval(()=>{const el=document.querySelector('#stage [data-clock]'),n=Math.ceil((end-Date.now())/1000);if(!el)return clearInterval(timer);
  if(n<=0){clearInterval(timer);st.k++;beep(220,.7);navigator.vibrate?.(500);return over()}if(n!==last){last=n;el.textContent=n;if(n<=5)beep(660)}},200)}
function mark(ok){if(ok){st.got++;st.score[1-st.i%2]++}st.k++;card()}
function over(){show(title(),board()+`<div class="card pop"><h3>Time!</h3><p>${st.got} guessed this turn</p></div><button class="go" data-x="next">${st.i<3?'Next turn':'See the result'}</button>`)}
function end(){const [a,b]=st.score,target=secs/15*4,winner=!versus||a===b?null:a>b?0:1;
 const head=versus?(winner===null?'A draw':st.names[winner]+' wins'):(a+b)+' together (target '+target+')';
 const stake=versus?(winner===null?'Call it even with a kiss':st.names[1-winner]+' pays: '+one(PAY)):(a+b>=target?'Reward: '+one(WIN):'Forfeit for you both: '+one(PAY));
 if(!versus&&a+b>=target||winner!==null)w.confetti?.({particleCount:140,spread:80,colors:['#c9a35c','#8c2547','#f4e7e2'],zIndex:130,disableForReducedMotion:true});
 st.c.save('items',Date.now()+'-'+st.c.who,{type:'result',winner,stake});
 show(title(),board()+`<div class="card pop"><h3>${head}</h3><p>${esc(stake)}</p></div><button class="go" data-x="again">Play again</button><button data-x="close">Done</button>`)}
function story(i,node,turn){st.i=i;st.turn=turn;const S=STORIES[i],n=S.s[node];
 show(S.t,`<div class="card pop"><p class="tale">${n[0]}</p></div>${n[1]?`<p>${st.names[turn]} chooses</p>`+n[1].map(([t,to])=>`<button class="go" data-n="${to}">${t}</button>`).join(''):'<button class="go" data-x="close">The end</button>'}`)}
function lobby(el,c){
 if([...el.querySelectorAll('[data-w],[data-l]')].some(x=>x.value))return;
 const res=Object.entries(c.state.items||{}).filter(x=>x[1].v.type==='result'),names=c.paired?['Her','Him']:['Partner 1','Partner 2'],open=[...el.querySelectorAll('details')].map(d=>d.open);
 el.innerHTML=`<h2>Face to face</h2><p class="m">One phone, both of you in the room.</p><div class="pt"><button data-g="words"><svg viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4zM8 9h8M8 12h5"/></svg><b>Forbidden Words</b><span>Describe it without saying it</span></button><button data-g="acts"><svg viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14v7a7 7 0 0 1-14 0zM9 9h0M15 9h0M9 13c2 2 4 2 6 0"/></svg><b>Act It Out</b><span>Not a single word</span></button>${STORIES.map((s,i)=>`<button data-s="${i}"><svg viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/></svg><b>${s.t}</b><span>Your choices change it</span></button>`).join('')}</div><button data-vs aria-pressed="${versus}" class="${versus?'on':''}">${versus?'Against each other':'As a team'}</button>
 <details><summary>Scorecard</summary><div class="gscore">${[0,1].map(i=>`<span>${names[i]}<b>${res.filter(x=>x[1].v.winner===i).length}</b>wins</span>`).join('')}<span>Real Life<b>${Object.values(c.state.history||{}).filter(h=>h.action==='matched').length}</b>matches</span></div>${res.filter(x=>!x[1].v.paid).map(([id,x])=>`<p>${esc(x.v.stake)} <button data-paid="${id}">Done ✓</button></p>`).join('')||'<p class="m">Nothing owed.</p>'}</details>
 <details><summary>Add your own</summary><input data-w placeholder="Word | banned, words" aria-label="Your word card"><input data-l placeholder="Situation | choice | choice | choice" aria-label="Your Real Life situation"><button class="on" data-add>Add</button></details>`;
 el.querySelectorAll('details').forEach((d,i)=>d.open=!!open[i]);
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.g)start(d.g,c);
  if(d.s){st={c,names};story(+d.s,'a',0)}
  if('vs' in d){versus=!versus;lobby(el,c)}
  if(d.paid)c.save('items',d.paid,{...c.state.items[d.paid].v,paid:true});
  if('add' in d){const q=s=>el.querySelector(s),split=s=>q(s).value.split('|').map(x=>x.trim()).filter(Boolean),word=split('[data-w]'),sit=split('[data-l]');
   if(!(word.length===2||sit.length===4))return alert('Use | between the parts, as the examples show.');
   q('[data-w]').value=q('[data-l]').value='';const id=Date.now();
   if(word.length===2)c.save('items',id+'-w',{type:'word',parts:word});
   if(sit.length===4)c.save('items',id+'-s',{type:'situation',parts:sit});alert('Added.')}};
}
const css=document.createElement('style');css.textContent=`.pt{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px}.pt button{display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:4px;min-height:138px;padding:16px;border:0;border-radius:24px!important;color:#fff;background:linear-gradient(145deg,#ff6b6b,#b01257)}.pt button:nth-child(2){background:linear-gradient(145deg,#f7971e,#c2410c)}.pt button:nth-child(3){background:linear-gradient(145deg,#2f80ed,#4338ca)}.pt button:nth-child(4){background:linear-gradient(145deg,#11998e,#166534)}.pt em{font-style:normal;font-size:2rem;margin-bottom:auto}.pt b{font:700 1.25rem/1.1 Fraunces,Georgia,serif}.pt span{font-size:.76rem}
#stage{position:fixed;inset:0;z-index:60;overflow-y:auto;display:flex;flex-direction:column;gap:14px;text-align:center;color:#fff;padding:calc(12px + env(safe-area-inset-top)) 20px calc(20px + env(safe-area-inset-bottom));background:radial-gradient(circle at 20% 0,#ff6b6b,transparent 55%),linear-gradient(160deg,#b01257,#43206b)}#stage .top{display:flex;justify-content:space-between;align-items:center}#stage i{width:48px}#stage button{min-height:52px;flex:none;border:1px solid #fff6;background:#ffffff1f;color:#fff;padding:0 18px;font:inherit}#stage .go{background:#ffe08a;color:#3a0f22;border:0;font-weight:700}
#stage .card{flex:1 0 220px;display:flex;flex-direction:column;justify-content:center;background:#fffaf2;color:#3a0f22;border-radius:30px;padding:24px;box-shadow:0 24px 50px #0006}#stage h3{font:700 2.4rem/1.15 Fraunces,Georgia,serif;margin:0}#stage .no{color:#b01238;font-weight:700;font-size:1.2rem}#stage .tale{font:700 1.45rem/1.45 Fraunces,Georgia,serif}.secs{display:flex;gap:8px;justify-content:center}.clock{font-size:2.6rem;font-weight:700;margin:0}.gscore{display:flex;gap:10px}.gscore span{flex:1;border-radius:18px;background:#8883;padding:8px;font-size:.8rem}.gscore b{display:block;font-size:1.8rem}
@media(prefers-reduced-motion:no-preference){#stage .card{animation:flip .4s ease}@keyframes flip{from{transform:rotateY(80deg);opacity:0}}}`;document.head.appendChild(css);
w.Party={lobby};
})(window);

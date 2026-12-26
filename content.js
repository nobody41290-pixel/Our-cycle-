(function(w){
const S=s=>s.split('|'),X=(a,b,f)=>a.flatMap(x=>b.map(y=>f(x,y)));
// [truths, dares] for each heat level
const T=[["What song makes you think of me?|What meal would you love me to make?|What did you think the day we met?|When do you feel proudest of me?|What small habit of mine do you love?|Which photo of us is your favourite?|What makes you feel safe with me?|What childhood memory have you never told me?|What do I do that calms you?|What are you grateful for about us this week?","Hold my hands and tell me one thing you admire|Recreate our first hello|Draw me in one minute|Sing a line that suits us|Give me a forehead kiss|Feed me a bite of something|Fix my hair gently|Tell me a joke until I laugh|Take a silly selfie with me|Hug me for thirty seconds"],["What is my funniest habit?|What did you pretend to like for me?|Which nickname do you secretly enjoy?|What is the silliest thing you have done to impress me?|Who flirts better, you or me?|What outfit of mine would you steal?|What do I do when I want attention?|What was our most awkward moment?|What would you name our reality show?|Which of my faces makes you laugh?","Imitate the way I text|Flirt with me like a stranger|Do your best runway walk|Speak only in compliments for two minutes|Win a staring contest or kiss me|Let me restyle your hair|Dance with no music|Give me your smoothest pick-up line|Act out how you fell for me|Tickle truce: negotiate with a kiss"],["When did you last miss me badly?|What do you picture when you think of our future home?|Which kiss of ours do you remember most?|What makes you feel chosen?|What would your perfect evening with me include?|What did I say that stayed with you?|How do you like to be held?|What do you wish we did more often?|When did you know you trusted me?|What part of loving me surprised you?","Slow dance with your eyes closed|Kiss my hand and say why you chose me|Write me a two-line note now|Brush my cheek and tell me what you see|Give me three slow kisses|Hold me from behind for a minute|Whisper your favourite memory of us|Plan our next anniversary aloud|Trace a heart on my palm|Look at me and say what you love"],["What look of mine gives you ideas?|Where do you most like to be kissed?|What do I do that you find irresistible?|What would you like me to wear tonight?|When did you want me at the worst possible time?|What is your favourite way to be teased?|Which of my touches do you replay?|What should I do more boldly?|What instantly changes your mood towards me?|What have you been too shy to ask for?","Kiss my neck slowly|Bite your lip and hold my gaze|Whisper what you like about my body|Give me a lingering kiss and stop early|Sit close and breathe by my ear|Remove one item of my choosing from yourself|Run your fingers down my back|Show me how you want to be kissed|Dance for me for one song|Tease me without using your hands"],["What fantasy would you try once?|What would you do with a whole night just for us?|Where would be thrilling and private?|Who should lead tonight and why?|What word from me gets you going?|What do you want slower?|What do you want rougher or gentler?|What memory of us turns you on?|What would you like to watch me do?|What is your boldest wish for this weekend?","Blindfold me with consent and surprise me|Give a massage that wanders|Use an ice cube where we both agree|Lead for five minutes while I follow|Undress down to your comfort line|Kiss a path I choose|Describe tonight as you want it|Put on something for me|Keep teasing until I ask nicely|Show me your favourite thing to do for me"]];
const LV=['Sweet','Playful','Romantic','Daring','Adventurous'];
const words=`Church|pray, pastor, Sunday
Fufu|pound, cassava, soup
Kenkey|fish, maize, pepper
Harmattan|dust, dry, cold
Chale wote|slippers, feet, rubber
Susu|money, save, collector
Funeral|death, black, cloth
Outdooring|baby, name, ceremony
Okada|motor, bike, ride
Hostel|room, students, campus
Deadline|date, submit, late
Lecture|class, teach, hall
Girlfriend|woman, love, date
Secret|hide, tell, whisper
Perfume|smell, spray, scent
Mirror|look, face, glass
Camera|photo, picture, lens
Radio|station, music, listen
Umbrella|rain, sun, cover
Refrigerator|cold, food, freeze
Blanket|bed, warm, cover
Toothbrush|teeth, mouth, paste
Candle|light, wax, flame
Ring|finger, marry, gold
Flower|rose, petal, garden
Chocolate|sweet, cocoa, brown
Plantain|banana, fry, ripe
Kelewele|plantain, spice, night
Beach|sea, sand, water
Cinema|movie, film, popcorn
Gym|exercise, weights, fit
Doctor|hospital, sick, nurse
Police|arrest, uniform, car
Pastor|church, preach, Bible
Tailor|sew, cloth, measure
Driver|car, steer, road
Farmer|crops, land, plant
Chef|cook, kitchen, food
Teacher|school, class, learn
Banker|money, account, loan
Snake|bite, long, crawl
Elephant|big, trunk, tusk
Mosquito|bite, malaria, net
Goat|animal, meat, bleat
Parrot|bird, talk, colour
Moon|night, sky, round
Rainbow|colours, rain, sky
River|water, flow, fish
Mountain|high, climb, hill
Bridge|cross, river, road
Passport|travel, visa, country
Suitcase|bag, pack, clothes
Calendar|date, month, day
Password|secret, login, phone
Selfie|photo, camera, self
Voice note|record, message, speak
Heartbreak|cry, love, break
Proposal|ring, knee, marry
Anniversary|year, celebrate, date
Cuddle|hug, hold, close
Snoring|sleep, noise, nose
Dream|sleep, night, imagine
Hiccups|throat, breathe, water
Sneeze|nose, cold, bless
Laundry|wash, clothes, soap
Broom|sweep, floor, dirt
Ladder|climb, steps, high
Key|door, lock, open
Wallet|money, pocket, purse
Sunglasses|eyes, sun, dark
Scholarship|school, fees, award
Graduation|gown, degree, school
Interview|job, questions, hire
Salary|pay, month, work
Traffic|cars, road, jam
Election|vote, party, president
Drum|beat, music, hit
Lipstick|lips, red, makeup
Pregnancy|baby, mother, belly
Twins|two, babies, same`.split('\n').map(l=>l.split('|'));
const acts=X(S('Cooking jollof|Riding a trotro|Taking a bucket bath|Proposing|Washing clothes|Asking for money|Dancing azonto|Writing an exam|Killing a cockroach|Braiding hair|Trying on clothes|Eating fufu|Sneaking in late|Making a phone call|Giving a speech|Changing a nappy|Kissing goodbye|Running for a bus|Taking a photo|Waking up'),S('|in slow motion|while very sleepy|while pretending to be rich|during a power cut|in the rain|while angry but polite|like a film star|with your mother watching|while very hungry'),(a,b)=>[(a+' '+b).trim()]);
const wyr=S('a week of massages|breakfast in bed for a month|a surprise trip|a quiet night in|dancing till late|a long walk and talk|matching outfits|a love letter every week|cooking together|being spoilt for a day|a kiss in the rain|a candlelit dinner|no phones for a weekend|a film marathon|choosing all the dates|being surprised every time|a slow morning|a late night drive|a gift you can wear|an experience to remember|hearing sweet words|feeling a long hug|a beach day|a hotel night|being teased all day|doing the teasing|a photo shoot for two|a game night with forfeits|a picnic|a spa day at home').flatMap((a,i,l)=>l.slice(i+1).map(b=>`${a[0].toUpperCase()+a.slice(1)} OR ${b}?`));
const never=(w.Cards?.never||'').split('\n').filter(Boolean).map(x=>'…'+x+'.');
const finish=(w.Cards?.finish||'').split('\n').filter(Boolean).map(x=>x);
const guess=(w.Cards?.guess||'').split('\n').filter(Boolean).map(x=>x);
const wheel=X(S('Kiss|Hug|Massage|Compliment|Serenade|Dance with|Feed|Tickle|Cuddle|Flirt with|Whisper to|Pamper'),S('your partner for ten seconds|your partner for one minute|your partner with eyes closed|your partner as a film star would|your partner until they smile|your partner, their rules|your partner, your rules|your partner in slow motion|your partner while humming|your partner, then swap'),(a,b)=>a+' '+b);
const real=`Your phone dies on the way to our date.|Borrow one and call|Go anyway and trust the plan|Head home and apologise
I cooked and it tastes terrible.|Eat it bravely|Tell me gently|Order food together
We are both broke this weekend.|Walk and talk|Cook from what we have|Sleep and cuddle
Your friends invite you out on our night.|Stay with me|Take me along|Go and make it up to me
You get a job far away.|Do long distance|Ask me to come|Turn it down
I forget our anniversary.|Remind me sweetly|Stay quiet and see|Plan a punishment
It is exam week and we miss each other.|Study together|Short calls only|One proper break
My family asks when we are marrying.|Laugh it off|Answer honestly|Let me handle it
We win a surprise sum of money.|Save most|Travel|Spoil each other
The trotro breaks down on our outing.|Walk and explore|Wait it out|Take a taxi home
You see me crying but I say I am fine.|Stay close quietly|Ask again|Give space
I post an unflattering photo of you.|Laugh|Ask me to delete it|Post a worse one of me
We disagree about money.|Make a budget|Each keeps their own|Talk later, calmly
It rains as we step out dressed up.|Dance in it|Run for cover|Go back and undress
You are sick in bed.|Want soup and care|Want to be left to sleep|Want me to distract you
An ex sends you a message.|Show me|Ignore it|Reply politely and tell me
We have the house to ourselves for one hour.|Kiss immediately|Cook something|Play a game
I want to try something new in private.|Say yes eagerly|Talk about it first|Suggest your own
You catch me singing badly.|Join in|Record it|Applaud
We planned to save, then see a great sale.|Resist|Buy one shared thing|Sneak a gift`.split('\n').map(l=>l.split('|'));
const daily=X(S('our first month|our funniest day|our last date|how we argue|how we make up|our mornings|our nights|our future|how we spend money|our friendship|our families|our distance apart|our affection|our plans this year|our quiet moments'),S('What do you love about|What would you change about|What surprised you about|What do you never want to lose about|What scares you about|What have you learnt from|What one word describes, and why,'),(a,b)=>b+' '+a+'?');
const ymn=S('Kissing for a full song|Feeding each other|Matching underwear|A candlelit bath|Love bites where hidden|Slow undressing|Being tied loosely with a scarf|Taking the lead all night|Following all night|A private dance|Morning intimacy|A hotel weekend|Sweet talk in Twi|Flirting by text all day|Kissing outdoors somewhere private|A sensual card game|Foot massage|Watching the sunrise in bed|Cooking in very little|A surprise night you plan');
let seen;try{seen=new Set(JSON.parse(localStorage['oc-seen']))}catch{seen=new Set}
const id=x=>{let h=0;for(const c of JSON.stringify(x.text||x))h=h*31+c.charCodeAt(0)|0;return h};
const mark=x=>{seen.add(id(x));try{localStorage['oc-seen']=JSON.stringify([...seen])}catch{}};
// nothing repeats until everything in that list has been shown
const pick=a=>{let f=a.filter(x=>!seen.has(id(x)));if(!f.length){a.forEach(x=>seen.delete(id(x)));f=a}const x=f[Math.random()*f.length|0];mark(x);return x};
const deck=a=>{if(a.filter(x=>!seen.has(id(x))).length<8)a.forEach(x=>seen.delete(id(x)));return a.map(x=>[seen.has(id(x))+Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1])};
w.Packs={words,acts,daily,ymn,pick,deck,mark,
extend({B,POOL,DICE,ROLE,REAL}){let n=0;T.forEach((l,i)=>l.forEach((s,k)=>S(s).forEach(text=>B.push({id:'builtin-p'+n++,level:LV[i],category:k?'Challenges':'Questions',kind:k?'Dare':'Truth',text}))));
 for(const [k,v] of Object.entries({"Would You Rather":wyr,"Never Have I Ever":never,"Finish the Sentence":finish,"Guess My Answer":guess,"Spin the Wheel":wheel}))POOL[k].push(...v);
 REAL.push(...real,...(w.Cards?.real||'').split('\n').filter(Boolean).map(l=>l.split('|')));
 (w.Cards?.truth||'').split('\n').filter(Boolean).forEach(text=>B.push({id:'card-t'+n++,level:LV[n%3+1],category:'Questions',kind:'Truth',text}));
 (w.Cards?.dare||'').split('\n').filter(Boolean).forEach(text=>B.push({id:'card-d'+n++,level:LV[n%3],category:'Challenges',kind:'Dare',text}));
 DICE[0].push(...S('Nibble|Stroke|Blow gently on|Trace|Massage slowly|Kiss twice'));DICE[1].push(...S('ears|cheek|collarbone|forehead|waist|fingers|thighs|shoulder blades'));
 ROLE[0].push(...S('a night market|a train cabin|a hotel lift|a library|a beach hut|a wedding reception|an office after hours'));ROLE[1].push(...S('boss and new hire|doctor and patient who is fine|chef and food critic|neighbours|celebrity and bodyguard|tailor and client'));ROLE[2].push(...S('the lights go out|you must whisper|someone knows your name already|the last bus has gone|you made a bet'))}};
})(window);

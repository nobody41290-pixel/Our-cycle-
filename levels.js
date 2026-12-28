// After dark cards by intensity. Each line is one level; cards are split by |
(function(){
const L=s=>s.trim().split('\n').map(l=>l.split('|'));
window.Levels={
"Would You Rather":L(`
A forehead kiss OR a long hug?|Cook together OR order in and cuddle?
A cheeky compliment in public OR a flirty text at work?|Be chased OR do the chasing?|A wink across the room OR a whisper in your ear?|A stolen kiss OR a slow build-up?|Me in my best outfit OR in your shirt?|Flirt like strangers OR tease like old lovers?|A naughty voice note OR a suggestive photo of your smile?
A candlelit bath OR a slow dance in the dark?|Love letters OR whispered confessions?|Wake up to kisses OR fall asleep to them?|A night under the stars OR a rainy day in bed?|Relive our first kiss OR our best date?|Be held all night OR talk until sunrise?|A long massage OR a long kiss?
Be kissed on the neck OR down the back?|Lead tonight OR be led?|Lights on OR off?|Be undressed slowly OR watch me undress?|Teasing for an hour OR no waiting at all?|Kissing against the wall OR on the sofa?|A blindfold OR soft restraints with a scarf?
Try a fantasy of yours OR one of mine?|Shower together OR a long night in bed?|Use ice OR warm oil?|You in control all night OR me?|A hotel with no plans OR home with a plan?|Say exactly what you want OR show me?|Morning round OR midnight round?`),
"Never Have I Ever":L(`
…saved your voice note to hear again
…flirted with you just to watch you blush|…checked you out when you were not looking|…sent a text hoping you would read between the lines|…brushed against you on purpose|…worn something to distract you|…pretended to need help just to be close|…wanted to interrupt you with a kiss
…imagined growing old beside you|…watched you sleep and felt lucky|…planned a whole evening around one kiss|…held back tears because I love you so much|…replayed something tender you said|…wished time would stop while holding you|…written you something I never sent
…had a daring thought about you in a quiet place|…wanted to leave an event early to get you alone|…kept thinking about your lips all day|…dreamt about you and woken up wanting you|…wanted to undress you the moment you arrived|…teased you knowing we could not continue|…replayed a night with you more than once
…had a fantasy about you that I have not shared|…wanted to try a role with you|…imagined us somewhere thrilling and private|…wanted you to take complete control|…searched for new ideas for our nights|…wanted a second round and stayed quiet|…thought of using something from the kitchen on you`),
"Finish the Sentence":L(`
The sweetest thing you do is…
You look dangerously good when…|If we were alone right now I would…|Your flirting works best when…|The thing that makes me blush is…|I cannot concentrate when you…|My favourite way to get your attention is…|If I could steal one kiss it would be…
I feel most cherished when you…|Our most tender moment was…|When you kiss me slowly I…|The love I want us to grow is…|Your touch tells me…|I would write in your letter that…|Home feels like you when…
The place I love being kissed is…|What I want you to do more boldly is…|I lose self-control when you…|Tonight I want you to start by…|The sound you make that gets me is…|I would like you to take off…|The tease I cannot resist is…
The fantasy I want to share is…|If there were no interruptions tonight I would…|The boldest thing I want to try with you is…|I want you to take charge by…|The role I want you to play is…|Somewhere private and thrilling I would pick is…|My favourite thing you have ever done to me is…`),
"Guess My Answer":L(`
My favourite way to be greeted
The look of yours that makes me weak|The pick-up line that would work on me|What I notice when you walk away|My idea of perfect flirting|Where I want you to touch me in public, politely|Which of your outfits I love most|What makes me blush fastest
The song for our slow dance|The moment I knew I loved you|My dream romantic night|How I most like to be held|The words I never tire of hearing|Where I would take you for a weekend|My favourite kind of kiss
The spot where a kiss melts me|What I want you to wear tonight|How fast or slow I like to start|The touch that always wakes me up|Who I want leading tonight|My favourite time to be seduced|What I find hardest to resist
The fantasy I am most curious about|The role I would pick for you|What I would try first with a blindfold|My favourite position to cuddle afterwards|The boundary I feel firm about|What I want more of in bed|The setting that would thrill me most`),
"Spin the Wheel":L(`
Share a favourite memory
Give your best flirty look|Whisper a compliment|Kiss their cheek, then pull back|Do a ten-second runway walk|Send them a flirty text now|Trace a letter on their arm to guess|Name what you find cute today
Slow dance for one song|Kiss their hand and say why you stay|Hold eye contact for a minute|Give three slow kisses|Describe your perfect future evening|Brush their hair gently|Say what you adore in three sentences
Kiss their neck for twenty seconds|Sit on their lap for one round|Let them choose one item you remove|Give a back massage under the top|Kiss without using hands|Whisper what you want later|Bite their lip gently
Lead for three minutes|Follow their instructions for three minutes|Kiss a path they choose|Use ice where you both agree|Give a slow teasing massage|Act out one shared fantasy opener|Undress each other to your comfort line`),
"Couple's Dice":L(`
Kiss;Hug;Stroke;Compliment|forehead;cheek;hand;hair
Wink at;Nuzzle;Tickle;Blow gently on|ear;neck;fingers;waist
Kiss slowly;Caress;Hold;Trace|lips;palm;back;collarbone
Kiss;Nibble;Massage;Tease|neck;thighs;lower back;chest
Lick;Ice;Oil massage;Lead anywhere on|neck;inner thigh;stomach;partner's choice`),
"Roleplay Builder":L(`
Two classmates sharing one umbrella|A baker and a very loyal customer|Neighbours who keep borrowing sugar
Strangers on a long bus ride, one seat left|A barista who writes notes on your cup|A photographer and a shy model at sunset
Old sweethearts meeting at a wedding|A soldier home on leave|Two dancers asked to share the last song
A hotel bar, two strangers with false names|A tailor taking very careful measurements|A boss working late and a bold new hire, both playing adults
A masseur and a client who booked the long session|A jewel thief caught by a very thorough detective|Royalty and the bodyguard who is off duty`),
"Real Life":L(`
We have a free Sunday morning.;Sleep in;Make breakfast;Go for a walk
You catch me staring across a room.;Stare back;Walk over;Pretend not to see|I send “guess what I am wearing”.;Guess boldly;Ask for a clue;Say you will check later
Power goes off during dinner.;Slow dance by candle;Hold hands and talk;Early to bed|It is our anniversary and money is tight.;Write letters;Cook at home;Recreate our first date
We get home and the door has barely closed.;Kiss right there;Make me wait;Carry this to the bedroom|I come out of the shower in only a towel.;Look and say nothing;Pull me close;Offer to help dry
We have a whole night, no interruptions.;Act out a fantasy;Take turns leading;Try something new|I hand you a blindfold.;Put it on;Put it on me;Ask what I have planned`)
};
})();
(function(){
// second set: rows are Flirt, Romantic, Daring, Adventurous
const add=(m,s)=>s.trim().split('\n').forEach((l,i)=>Levels[m][i+1].push(...l.split('|')));
add("Would You Rather",`
Send me a wink OR a cheeky riddle?|Steal my hoodie OR my heart again?|Flirt over text OR in my ear?|Be caught staring OR catch me?|A playful chase OR a pillow fight?|Compliment my smile OR my walk?
Dance barefoot at home OR under the rain?|Hear why I chose you OR when I knew?|A surprise letter OR a surprise meal by candle?|Watch old photos OR make new ones?|Kiss goodnight twice OR good morning thrice?|Hold hands all evening OR lie on my chest?
A slow kiss on the thighs OR the neck?|Undress me OR be undressed?|Whisper commands OR obey them?|A lap dance OR a full massage?|Tease over clothes OR under them?|Start on the sofa OR in the shower?
Be blindfolded OR do the blindfolding?|One long round OR two quick ones?|Mirror in view OR lights out?|Describe your wish OR act it out?|Use your mouth OR only your hands to start?|Plan tonight in detail OR improvise everything?`);
add("Never Have I Ever",`
…bitten my lip hoping you noticed|…found an excuse to touch your arm|…flirted back before I meant to|…sent a selfie just to tempt you|…laughed to hide that you made me blush|…copied a flirty line from a film
…kissed you in my head mid-conversation|…kept your scent on purpose|…felt my heart race at your voice|…wanted to propose a future out loud|…looked at you and forgotten my point|…saved a memory to tell our children
…thought about you in the shower|…wanted your hands on me during a call|…chosen underwear with you in mind|…started something just before you had to leave|…got weak from a kiss on my neck|…wanted you somewhere we could not
…wanted to be tied loosely and teased|…imagined us in front of a mirror|…wished you would take charge at once|…wanted to hear you describe what you like|…thought about a massage turning into more|…wanted to try ice or honey together`);
add("Finish the Sentence",`
The look I give when I want attention means…|You should be warned that I…|The easiest way to make me giggle is…|If I wink at you, it means…|I secretly show off when…|Your most distracting feature is…
The night I would frame forever is…|Loving you feels like…|When you hold my face I…|The quiet thing that says you love me is…|I want our old age to include…|I still get butterflies when…
The moment I want you most is…|A kiss there makes me…|Undressing you, I would start with…|When you breathe in my ear I…|The thing I want slower is…|I would like to hear you say…
The thing I have been too shy to request is…|If you took full control I would…|My boldest daydream about you starts with…|The place in our home we should not ignore is…|What I want to try with a blindfold is…|The word that means “more” for me is…`);
add("Guess My Answer",`
The emoji I use when I am flirting|What you wear that makes me stare|My go-to move for attention|The compliment I pretend not to love|Where I sit when I want to be close|What I find cutest when you are annoyed
The promise I most want from you|Our moment I would relive|The flower or gift that would melt me|What makes me feel most loved by you|The way I want to be woken on my birthday|Where I imagine our quiet future
The kind of touch I miss most|What I want you to take off first|The room I would pick tonight|What makes me lose focus fastest|Fast or slow for me tonight|The part of your body I love most
Who I want in control tonight|The prop I would be willing to try|The position I feel closest in|What I want you to say in the moment|The fantasy I would try this month|How I like things to end`);
add("Spin the Wheel",`
Do your flirtiest walk past them|Say their name three seductive ways|Steal a kiss in an unexpected place|Feed them something with a wink|Give a ten-second lap visit|Draw a heart on them with a finger
Kiss every fingertip|Tell them your favourite memory with eyes closed|Rest your foreheads together for a minute|Sway together with no music|Write “mine” on their palm|Name a dream you want with them
Unbutton one button with your teeth or lips|Kiss from shoulder to ear|Straddle their lap and hold eye contact|Run your nails lightly down their back|Whisper what you are wearing underneath|Kiss their inner wrist, then thigh
Let them blindfold you for two minutes|Give a kiss wherever they point|Take turns removing one item each|Follow one bold request you both accept|Massage with oil for two minutes|Show what you like by guiding their hand`);
add("Real Life",`
I change my clothes and ask your opinion.;Praise me dramatically;Help me change again;Say nothing and stare|We are stuck waiting somewhere boring.;Flirt like strangers;Play footsie;Whisper guesses|You find my flirty note in your bag.;Reply in kind;Call me at once;Make me wait
You see me asleep after a long day.;Cover me gently;Kiss my forehead;Lie close|We revisit where we first met.;Tell the story;Recreate the moment;Ask what we would change|I say I have felt distant lately.;Hold me first;Ask what I need;Plan a day for us
I pull you onto my lap while you work.;Close the laptop;Give me five minutes;Make me earn it|I send “come home quickly”.;Ask why in detail;Arrive with a plan;Tease me by delaying|We wake early with time to spare.;Start slowly;Shower together;Stay under the sheets
I suggest you be in charge tonight.;Accept with rules;Swap halfway;Let me lead instead|I bring warm oil to the bed.;Massage first;Skip ahead;Ask what I want|We try something new and one of us giggles.;Laugh then continue;Change the plan;Cuddle and talk`);
})();

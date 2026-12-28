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

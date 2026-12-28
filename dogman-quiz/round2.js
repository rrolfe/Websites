/* Round 2: he remembers the answer instead of picking it. Same facts as Round 1, in new words.
   a = answer shown, alt = also right, sp = spellings or sound-alikes to accept, x = wrong choices for the last hint,
   trap = looks like the answer but is not, near = gentle nudge that does not use up a try.
   The 4th one is a "why" question: any real sentence counts, then he compares it with m. */
var ROUND2 = {
1:[{q:"What lunch food came to life and marched around?",a:"hot dogs",alt:["hot dog","wieners","weenies"],sp:["hotdogz"],x:["tacos","pizza slices","meatballs"],w:"Tiny, angry, and hard to catch."},
 {q:"Who had the big idea for the operation that made Dog Man?",a:"the nurse",alt:["nurse lady","a nurse"],sp:["ners","nerse"],x:["Chief","the Mayor","Petey"],w:"The nurse saved the day before Dog Man ever did."},
 {q:"What was the dog’s name before he became Dog Man?",a:"Greg",sp:["gregg","craig","grag"],x:["Zuzu","Roscoe","Bub"],w:"Greg the dog plus Officer Knight."},
 {q:"Petey erased the words from the books. Why was that bad for the whole city?",m:"Because reading gives people power. Without words, nobody could learn anything."}],
2:[{q:"Who was the fish a present for?",a:"Chief",alt:["the chief"],sp:["cheef","chef","cheif"],x:["Petey","Sarah Hatoff","the Mayor"],w:"Not the calm little gift he was hoping for."},
 {q:"What is that super-smart fish called?",a:"Flippy",sp:["flipy","flippie","flippee","flipping"],trap:["flipper"],x:["Molly","Daryl","Dippy"],w:"Small fish, giant brain."},
 {q:"What fell into his bowl and made him so smart?",a:"Supa Brain Dots",alt:["brain dots","dots","super brain dots"],sp:["supa brane dots","brane dots"],x:["library books","a magic ring","a battery"],w:"Sound it out: SOO-pa brain dots."},
 {q:"Flat Petey and the fish both got new powers. Why did that turn into trouble?",m:"Because they used their powers to do bad things. It matters how you use a power."}],
3:[{q:"Who built the robot 80-HD?",a:"Petey",sp:["petie","pety","peety","peedy","pd","p d","pity","petee","petty"],trap:["lil petey","little petey","lil petie","little pd"],x:["Dr. Scum","Chief","Flippy"],w:"Then 80-HD became Li’l Petey’s best buddy."},
 {q:"Petey wanted a grown-up clone. What did he get instead?",a:"a kitten",alt:["kitty","baby cat","little cat","lil petey","little petey","baby petey","kitty cat","small cat"],sp:["kiten","kittin","kitin"],near:{cat:"Yes, but what kind of cat?"},x:["a dog","a robot","a giant"],w:"A small one, with a LOT of questions."},
 {q:"What came to life and started smashing up the city?",a:"buildings",alt:["building","beasty buildings","houses"],sp:["bildings","bilding"],x:["statues","trash cans","fire trucks"],w:"The Beasty Buildings!"},
 {q:"Li’l Petey is an exact copy of Petey. Why does he act so different? Start with: Because he…",m:"Because he makes his own choices. You can start the same and choose differently."}],
4:[{q:"What were people making about Dog Man?",a:"a movie",alt:["film","movies"],sp:["moovie","movy","muvie"],x:["a theme park","a video game","a statue"],w:"Lights, camera, chaos!"},
 {q:"Petey wore a disguise to get close to Li’l Petey. Who did he pretend to be?",a:"a nanny",alt:["babysitter","kitty sitter","sitter","baby sitter"],sp:["nany","nannie"],x:["a dentist","a pizza chef","a mail carrier"],w:"With a fancy accent, too."},
 {q:"What is Li’l Petey’s superhero name?",a:"Cat Kid",sp:["kat kid","cat kidd"],x:["Bark Knight","Lightning Dude","Captain Cuddles"],w:"Half the title of the book!"},
 {q:"Does Petey have to be bad forever? Say why or why not.",m:"No, because you get to choose who you want to be, and Petey starts choosing better."}],
5:[{q:"What animal was the robot dinosaur painted to look like?",a:"a squirrel",sp:["squirl","skwirl","squirle","squrl","squirrle","skwerl"],x:["a skunk","a cat","a rabbit"],w:"No dog can resist one."},
 {q:"Name one of the three F.L.E.A.S.",a:"Crunky",alt:["piggy","bub"],sp:["crunkie","crunchy","crunkey","piggie","bubb","bob"],near:{pig:"That’s what he is! What’s his name?"},x:["Flippy","Zuzu","Daryl"],w:"Piggy, Crunky, and Bub all count."},
 {q:"What glowing bugs did Li’l Petey catch with two of the bad guys?",a:"fireflies",alt:["firefly","lightning bugs","fire flies","lightning bug"],sp:["fireflys","firefles","fier flys"],x:["moths","bumblebees","ladybugs"],w:"For a little while, nobody was a bad guy."},
 {q:"Why did being friendly to them work better than fighting?",m:"Because they felt like friends instead of enemies, so they forgot about being bad."}],
6:[{q:"What did the fake Dog Man rob?",a:"a bank",sp:["banck","bangk"],x:["a pet shop","a museum","a bakery"],w:"And the real Dog Man got the blame."},
 {q:"What was the giant monster made of?",a:"clay",alt:["play dough","playdoh","play doh","claymation"],sp:["claye","klay"],x:["ice","paper","metal"],w:"That is why Dog Man could chomp him up."},
 {q:"There’s a word for making someone look guilty when they didn’t do it. Dog Man was ____.",a:"framed",alt:["frame","framing"],sp:["framd","fraimed"],x:["fired","cloned","tricked"],w:"Great word to know!"},
 {q:"How can you be different and still belong? Use Dog Man as your example.",m:"Dog Man is part dog and part man, but his friends love him just the way he is."}],
7:[{q:"After his training, what was Dog Man scared of?",a:"balls",alt:["ball","tennis balls","tennis ball"],sp:["bals","bawls"],x:["cats","baths","thunder"],w:"His training worked a little TOO well."},
 {q:"What is Big Jim’s superhero name?",a:"Commander Cupcake",sp:["comander cupcake","comandr cupcake","captain cupcake","commander cup cake"],near:{cupcake:"Yes! And what word comes before Cupcake?","big jim":"That’s his real name. What’s his hero name?"},x:["Captain Cuddles","Bark Knight","Lightning Dude"],w:"Ready to serve. Dessert, mostly."},
 {q:"What were Dr. Scum’s robber robots called?",a:"Burgle Balls",sp:["burgal balls","burger balls","burglar balls","bergle balls","gurgle balls","burble balls"],near:{"crime crabs":"Wow, that was their FIRST name! What did he call them after that?",balls:"What kind of balls? It’s a word for stealing."},x:["Vacuum Cats","Hot Dog Bots","Crime Cubes"],w:"To burgle means to break in and steal."},
 {q:"Petey’s father was not kind to him. What does Petey do differently, and why?",m:"Petey tries to be a loving papa, because he knows how bad it feels when your papa isn’t kind."}],
8:[{q:"Which tadpole became Li’l Petey’s good friend?",a:"Molly",sp:["moly","mollie","mali","mollee"],trap:["milly"],x:["Milly","Daryl","Dippy"],w:"She stopped being angry and made a friend."},
 {q:"How many tadpoles were there?",a:"22",alt:["twenty two","twentytwo"],sp:["twinty two","twenny two","twenty too","twenty to"],x:["2","12","100"],w:"It’s hiding in the title!"},
 {q:"Who did Grampa trade places with to get out of jail?",a:"Petey",sp:["petie","pety","peety","peedy","pd","p d","pity","petee","petty"],trap:["lil petey","little petey","lil petie","little pd"],x:["Big Jim","Chief","Piggy"],w:"Poor Petey woke up in the wrong cell."},
 {q:"The Fair Fairy broke everybody’s things. Why isn’t that really fair?",m:"Because everyone ends up sad with nothing. Being fair should help people, not hurt them."}],
9:[{q:"What animal did Dog Man pretend to be to get his job back?",a:"a cat",alt:["cat man","kitty","catman"],sp:["kat"],x:["a frog","a mouse","a robot"],w:"Meow. I mean, woof."},
 {q:"Who fired Dog Man?",a:"the Mayor",sp:["mayer","mare","major","mayur","mair"],x:["Chief","Petey","Nurse Lady"],w:"Chief was so sad about it that he cried."},
 {q:"What was Munchy before he came to life?",a:"a lunch bag",alt:["paper bag","bag","lunch sack","sack","lunchbag","paper lunch bag"],sp:["lunch bagg","lunsh bag"],x:["a sippy cup","a trash can","a teddy bear"],w:"A really, really big one."},
 {q:"Why was it good for Petey to let go of his hate for Grampa?",m:"Because the hate made him feel bad. He let it go, even though what Grampa did was not okay."}],
10:[{q:"What was Dog Man drinking out of when he got hurt?",a:"a toilet",alt:["potty","toilet bowl"],sp:["toilit","toylet","tolet","toilette"],x:["a puddle","a fishbowl","a fire hydrant"],w:"Not his proudest moment."},
 {q:"What came to life and wrecked Petey’s lab?",a:"sippy cups",alt:["cups","sippy cup","giant sippy cups","cup"],sp:["sipy cups","sippie cups","sipping cups","sippi cups"],x:["cupcakes","pumpkin pies","lunch bags"],w:"Full of apple juice, too."},
 {q:"Dog Man’s friends made his cone awesome. They called it the Cone of ____.",a:"Destiny",alt:["cone of destiny"],sp:["destany","desteny","destinee","destinie"],x:["Doom","Justice","Fury"],w:"Destiny means something that is meant to happen."},
 {q:"Dog Man got teased about his cone. How did his friends help, and why did it work?",m:"They made the cone into something awesome, so a weird thing became a super thing."}],
11:[{q:"What kind of bug is Piggy’s cheerful friend Daryl?",a:"a moth",sp:["mawth","mouth","mothe"],near:{butterfly:"So close! It’s a lot like a butterfly, but it likes the night."},x:["a bee","a beetle","a flea"],w:"Friendly, fuzzy, and a little bit clueless."},
 {q:"Nurse Lady added one letter to the sign. What did the word NO turn into?",a:"NOW",alt:["w","a w","now dogs allowed"],x:["NOT","NOD","NOR"],w:"NOW dogs allowed!"},
 {q:"What is the name of the machine that changes how big things are?",a:"Size-O-Tron",sp:["size a tron","sizotron","size tron","sizer tron","size otron","size of tron"],near:{"shrink ray":"That’s from Book 5! This one’s name starts with the word size."},x:["Shrink-A-Lot","Big-O-Matic","Zoom Machine"],w:"Keep it away from Piggy’s nose."},
 {q:"You see a wild headline. Why should you check the facts?",m:"Because a headline can be exciting and still be wrong. You should ask how they know."}],
12:[{q:"What color did Dog Man turn?",a:"red",alt:["scarlet","bright red"],sp:["read","redd"],x:["blue","green","pink"],w:"Scarlet is a fancy word for it."},
 {q:"What animal sprayed him?",a:"a skunk",sp:["skunck","scunk","skonk"],x:["a squirrel","a raccoon","a pig"],w:"P.U.!"},
 {q:"What kind of juice was in his bath?",a:"tomato",alt:["tomato juice","tomatoes"],sp:["tomatoe","tomatos","tamato","tomoto"],x:["apple","orange","grape"],w:"It didn’t even fix the smell!"},
 {q:"Petey made a deal with Dr. Scum. Why did he do it?",m:"Because he wanted to help Dog Man stay out of jail, even if it cost him something."}],
13:[{q:"Dog Man skipped the party cake because dogs can’t have something in it. What was it?",a:"chocolate",alt:["chocolate cake"],sp:["choclate","choclit","choklit","chocolit","choclet"],near:{potion:"There was potion in it too! But what is bad for every dog?","sleeping potion":"That was in there too! But what is bad for every dog?"},x:["peanuts","sprinkles","bananas"],w:"Never feed it to a real dog."},
 {q:"What did Grampa give the Space Cuties to beat them?",a:"hugs",alt:["hug","a hug","hugging"],sp:["hugz","huggs"],x:["cupcakes","medicine","haircuts"],w:"Grampa! Hugging! What a day."},
 {q:"What is Grampa’s sidekick name?",a:"Sprinkles",alt:["sprinkle"],sp:["sprinkels","sprincles","sprinkals"],x:["Frosting","Crumbs","Muffin Man"],w:"He loves it. (He does not.)"},
 {q:"Big Jim had hard days when he was little. How did imagining things help him?",m:"It helped him keep hope, because he could picture something better."}],
14:[{q:"What food rained down and cured everybody?",a:"cupcakes",alt:["cupcake","maple banana cupcakes","cup cakes","banana cupcakes"],sp:["cupcaks","cupkakes"],x:["pancakes","cookies","ice cream"],w:"Maple banana, to be exact."},
 {q:"What did Dog Man do to every Space Cutie?",a:"licked them",alt:["lick","licked","licks","licking","kissed them","kiss","kisses","kissed","doggy kisses","slobbered"],sp:["likt","lickt","licket"],near:{bite:"Friendlier than that!",hug:"That was the last book! What do dogs do with their tongues?"},x:["chased them","bit them","hugged them"],w:"Doggy kisses, their second weakness!"},
 {q:"What sweet stuff is Professor Puddin’ Pop made of?",a:"chocolate",sp:["choclate","choclit","choklit","chocolit","choclet"],near:{pudding:"Good guess from his name! What flavor?",candy:"What kind of candy?"},x:["vanilla","caramel","marshmallow"],w:"That’s why Dog Man couldn’t lick him."},
 {q:"How did Grampa’s bad luck turn into good luck?",m:"His cell got smashed, but he was out as a stuffie, so he didn’t get hurt."}],
15:[{q:"Who got kidnapped?",a:"Nurse Lady",alt:["nurse","the nurse"],sp:["ners lady","nerse lady"],x:["Zuzu","Sarah Hatoff","Big Jim"],w:"And the Supa Buddies raced to the rescue."},
 {q:"What is Petey’s spaceship called?",a:"Space Shark",alt:["the space shark","shark ship"],sp:["space sharc","spase shark"],near:{shark:"Yes, and what word comes first?"},x:["Cat Rocket","Moon Mouse","Star Fish"],w:"Best name for a spaceship ever."},
 {q:"Big Jim believed he was somebody special. He was the ____ One.",a:"Chosen",alt:["chosen one"],sp:["choosen","chozen","chose","choosing"],x:["Lucky","Brave","Golden"],w:"Chosen means picked."},
 {q:"Big Jim says he can “choose to be chosen.” What do you think that means?",m:"It means your own choices make you a hero. You don’t have to wait for someone to pick you."}]
};
var Match=(function(){
  function norm(t){return String(t).toLowerCase().replace(/[’'.]/g,'').replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(function(w){return w&&!/^(a|an|the|um|uh)$/.test(w);});}
  function dist(a,b){var d=[],i,j;for(i=0;i<=a.length;i++){d[i]=[i];for(j=1;j<=b.length;j++)d[i][j]=i?0:j;}
    for(i=1;i<=a.length;i++)for(j=1;j<=b.length;j++){var c=a[i-1]===b[j-1]?0:1;d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c);if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);}
    return d[a.length][b.length];}
  function chunks(w){var o=[],i,n;for(i=0;i<w.length;i++)for(n=1;n<=4&&i+n<=w.length;n++)o.push(w.slice(i,i+n).join(''));return o;}
  function key(t){return norm(t).join('');}
  function has(c,list){return (list||[]).some(function(x){return c.indexOf(key(x))>=0;});}
  /* 'ok' = right, 'spell' = right with a spelling to show, {near:msg}, or '' = not recognized */
  function check(text,q){
    var w=norm(text);if(!w.length)return '';
    var c=chunks(w),whole=w.join(''),k;
    if(has(c,q.trap))return '';
    if(has(c,[q.a].concat(q.alt||[])))return 'ok';
    if(has(c,q.sp))return 'spell';
    if(has(c,q.x))return '';
    var ok=[q.a].concat(q.alt||[]).some(function(x){var t=key(x),max=t.length<4||/^\d+$/.test(t)?0:(t.length<7?1:2);return max&&c.concat(whole).some(function(y){return dist(y,t)<=max;});});
    if(ok)return 'spell';
    for(k in (q.near||{}))if(c.indexOf(key(k))>=0||c.indexOf(key(k)+'s')>=0)return {near:q.near[k]};
    return '';
  }
  return {check:check};
})();
if (typeof module !== "undefined") module.exports = {ROUND2:ROUND2,Match:Match};

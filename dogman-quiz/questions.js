/* Question bank. In every "a" list the FIRST answer is the right one; the game shuffles them.
   core = 10 bones, stretch = 25, report = 30, clue = 10, big = 25, song = 20.
   Checked by a Dog Man fact reviewer and a 3rd grade teaching reviewer, Dec 2026.
   Progress is saved by position, so add new questions at the END of a list. */
var BOOKS = [
{n:1,t:"Dog Man",icon:"hotdog",c:"#2f7de1",qs:[
 {"k":"core","q":"How did Dog Man become Dog Man?","a":["Doctors sewed a dog’s head onto a cop’s body","A scientist cloned a police dog in a secret lab","A magic spray turned a cop halfway into a dog","A machine mixed up a dog and a robot"],"w":"A bomb hurt Greg the dog and Officer Knight. Greg had the smart head and Officer Knight had the strong body. Together they made a brand-new hero."},
 {"k":"core","q":"Whose idea was it to put Greg and Officer Knight together?","a":["The nurse’s","Chief’s","The Mayor’s","Petey’s"],"w":"The doctor thought both of them were goners. The nurse had the big idea."},
 {"k":"core","q":"Petey wanted to erase the words from all the books. Why?","a":["He found out that reading was making Dog Man smart","He was mad that nobody had written a book about him","He wanted to sell the blank books as notebooks","He hated how noisy the library was"],"w":"Petey spied on Dog Man and saw him reading. No words meant no smart hero!"},
 {"k":"core","q":"What lunch food came to life and caused a giant mess?","a":["Hot dogs","Tacos","Pizza slices","Meatballs"],"w":"An army of tiny, angry hot dogs. Not a relaxing lunch."},
 {"k":"stretch","q":"When the words disappeared, the whole city got into trouble. What is that story really telling us?","a":["Reading gives people power they need","Rules are what keep a city safe","Heroes can fix any problem alone","Machines can do our thinking for us"],"w":"The joke is silly but the idea is big. When nobody can read, nobody can learn, and the whole city falls apart."}],
 r:{"q":"Dog Man is part Greg and part Officer Knight. Which part helps him more when he is being a hero? Give an example from any book.","h":"Think about his nose, his ears, his kung fu, and the times being a dog got him in trouble."}},

{n:2,t:"Unleashed",icon:"fish",c:"#c9431d",qs:[
 {"k":"core","q":"How did Petey fool everyone and get out of Cat Jail?","a":["He left a paper Petey in his place","He dug a tunnel with a jail spoon","He hid inside a big birthday cake","He dressed up as Chief"],"w":"A flat Petey! It worked great, until the flat one came to life."},
 {"k":"core","q":"What made a pet fish super smart?","a":["Supa Brain Dots","A brain helmet","Reading library books","A bolt of lightning"],"w":"The dots fell into his fishbowl, and he got brain powers."},
 {"k":"core","q":"What can that fish, Flippy, do with his brain?","a":["Move things without touching them","Turn invisible when he wants to","Make a building shrink","See things before they happen"],"w":"Moving things with your mind has a great long name: telekinesis (or psychokinesis)."},
 {"k":"core","q":"Who was the fish a present for?","a":["Chief","Petey","Sarah Hatoff","The Mayor"],"w":"It was supposed to be a nice present for Chief. Oops."},
 {"k":"stretch","q":"Flat Petey and Flippy both started out harmless. What turned each of them into a problem?","a":["They got a new power and used it in a bad way","They were robots the whole time","They were trying to help Dog Man but messed up","They were hungry and could not find food"],"w":"This is a pattern to watch for in the whole series: power isn’t good or bad. It matters how you use it."}],
 r:{"q":"Dog Man has a lot of doggy habits. Pick one that gets him in trouble and one that helps him. What happens?","h":"Try this: One habit that gets him in trouble is… One that helps is… because…"}},

{n:3,t:"A Tale of Two Kitties",icon:"box",c:"#f0a51f",dark:1,qs:[
 {"k":"core","q":"Why did Petey make a clone of himself?","a":["He wanted a grown-up helper just like himself","He was lonely and wanted a friend to play with","He wanted someone to sit in jail for him","He wanted a twin for his birthday party"],"w":"One Petey was trouble. He thought two would be even better at being bad."},
 {"k":"core","q":"What went wrong with the clone?","a":["It came out as a little kitten","It came out as a dog","It came out ten feet tall","It came out invisible"],"w":"Surprise! A sweet little kitten with a LOT of questions."},
 {"k":"core","q":"Who built the robot 80-HD?","a":["Petey","Dr. Scum","Chief","Flippy"],"w":"Petey built him, but 80-HD became Li’l Petey’s best buddy."},
 {"k":"core","q":"What came to life and started smashing up the city?","a":["Buildings","Trash cans","Statues","Fire trucks"],"w":"The Beasty Buildings! Flippy controlled them with his brain powers."},
 {"k":"stretch","q":"Li’l Petey is an exact copy of Petey, but he acts totally different. What does that show?","a":["You can start the same and choose differently","A clone is always nicer than the real one","Kittens are kind, but grown-up cats are mean","You can only be good while you are little"],"w":"They have the same DNA (the instructions inside your body), but they make different choices. The books keep coming back to this idea."}],
 r:{"q":"Li’l Petey is kind to characters who are not kind back. Tell about one time his kindness changed somebody.","h":"You could write about Flippy, 80-HD, or Petey himself."}},

{n:4,t:"Dog Man and Cat Kid",icon:"clap",c:"#8a4fd0",qs:[
 {"k":"core","q":"What big thing were people making in this book?","a":["A movie about Dog Man","A Dog Man theme park","A Dog Man video game","A statue of Dog Man"],"w":"Lights, camera, chaos!"},
 {"k":"core","q":"What disguise did Petey use to get close to Li’l Petey?","a":["A nanny","A mail carrier","A dentist","A pizza chef"],"w":"A nanny with a fancy accent, and a sneaky plan."},
 {"k":"core","q":"Who is Cat Kid?","a":["Li’l Petey","Petey","Zuzu","80-HD"],"w":"Li’l Petey gets his own hero name."},
 {"k":"core","q":"What was Petey trying to teach Li’l Petey?","a":["How to be evil","How to drive","How to bake","How to act in movies"],"w":"It was not going well. Li’l Petey is terrible at being terrible."},
 {"k":"stretch","q":"Petey thinks being bad is just who he is. What does Li’l Petey think?","a":["You get to choose who you want to be","Good people never do anything bad","You should always do what Papa does","Being good only counts if people see it"],"w":"This is the heart of the book. It was inspired by a grown-up novel, East of Eden, that asks the same question."}],
 r:{"q":"Petey and Li’l Petey disagree about being good or bad. Who do you agree with? Give a reason from the book.","h":"Try this: I agree with… because in the book…"}},

{n:5,t:"Lord of the Fleas",icon:"firefly",c:"#2fa35a",qs:[
 {"k":"core","q":"What does F.L.E.A.S. stand for?","a":["Fuzzy Little Evil Animal Squad","Furry Loud Evil Army Soldiers","Four Little Evil Angry Snakes","Funny Lost Elephants And Squirrels"],"w":"When each letter stands for a word, it’s called an acronym."},
 {"k":"core","q":"Who are the three F.L.E.A.S.?","a":["Piggy, Crunky, and Bub","Piggy, Molly, and Daryl","Crunky, Flippy, and Zuzu","Bub, Big Jim, and Grampa"],"w":"A pig, an ape, and a crocodile walk into a jail…"},
 {"k":"core","q":"How did Petey know them from a long time ago?","a":["They were in Critter Scouts together","They were cousins","They were on the same baseball team","They were neighbors at Cat Jail"],"w":"A Critter Scout trip went very, very wrong, and Petey got the blame."},
 {"k":"core","q":"How did Cat Kid get Dog Man to attack the giant robot dinosaur?","a":["He painted it to look like a squirrel","He covered it in peanut butter","He tied a tennis ball to it","He taught it to meow"],"w":"One word every dog understands: SQUIRREL!"},
 {"k":"stretch","q":"Crunky and Bub forgot all about being bad while they caught fireflies with Li’l Petey. Why did that work?","a":["He treated them like friends, not enemies","He tricked them with a magic light show","He promised to share his money with them","He showed them he was a better fighter"],"w":"He didn’t beat them. He invited them to play. That’s a different kind of strong."}],
 r:{"q":"Petey was blamed for something long ago. How do you think that changed him?","h":"Think about what happened on the island with the Critter Scouts."}},

{n:6,t:"Brawl of the Wild",icon:"ticket",c:"#c23b3b",qs:[
 {"k":"core","q":"Why was Dog Man sent to Dog Jail?","a":["Someone who looked like him robbed a bank","He chased a cat into the Mayor’s office","He ate all of the money in the bank","He helped Petey break out of Cat Jail"],"w":"He was framed! That means someone made him look guilty when he didn’t do it."},
 {"k":"core","q":"What did the dogs in Dog Jail tease him about?","a":["Being part man","His smelly breath","Being afraid of balls","Being friends with cats"],"w":"They thought he was too much like a person to be one of them."},
 {"k":"core","q":"What happened to the movie tickets?","a":["Dog Man ate them","Petey stole them","Zuzu buried them","They blew out the window"],"w":"All of them. Gulp."},
 {"k":"core","q":"How did Dog Man beat the giant clay monster?","a":["He ate it","He froze it","He painted it","He melted it with a laser"],"w":"And then the clay came back up and put out the fire. Gross AND helpful."},
 {"k":"stretch","q":"People think Dog Man is too much dog. The dogs think he is too much man. What is this book mostly about?","a":["You can be different and still belong","You should try to act like everyone else","You need lots of friends to be a hero","You should hide what makes you different"],"w":"That’s called the theme: the big idea hiding under all the jokes."}],
 r:{"q":"Tell about a time in this book when Dog Man didn’t fit in. Who helped him feel like he belonged?","h":"Think about the seven dogs, 80-HD, and Li’l Petey."}},

{n:7,t:"For Whom the Ball Rolls",icon:"ball",c:"#8cb81f",dark:1,qs:[
 {"k":"core","q":"At the start, why do robbers keep getting away from Dog Man?","a":["He can’t stop chasing balls","He keeps falling asleep","He is wearing a cone","He lost his badge"],"w":"Throw a ball and the chase is over."},
 {"k":"core","q":"His training worked a little TOO well. How did he feel about balls after that?","a":["Scared of them","Hungry for them","Bored by them","Allergic to them"],"w":"He went from ball-crazy to ball-scared. That made Dr. Scum’s plan perfect."},
 {"k":"core","q":"What robots did Dr. Scum use to rob the city?","a":["Burgle Balls","Vacuum Cats","Hot Dog Bots","Crime Cubes"],"w":"First they were called Crime Crabs. To “burgle” means to break in and steal, so a Burgle Ball is just what it sounds like!"},
 {"k":"core","q":"What hero does Big Jim turn into?","a":["Commander Cupcake","Captain Cuddles","The Bark Knight","Lightning Dude"],"w":"Hero name: excellent. Snack choice: also excellent."},
 {"k":"stretch","q":"Petey’s own father was not kind to him. How does Petey break that pattern?","a":["He tries to be a loving papa himself","He pretends he never had a father","He raises Li’l Petey to be tough","He makes Grampa say he is sorry"],"w":"Petey can’t change his past, but he can change what happens next in his family."}],
 r:{"q":"Li’l Petey lives with Petey on weekdays and with Dog Man on weekends. What is good about having two homes? What might be hard?","h":"Try this: One good thing is… One hard thing is…"}},

{n:8,t:"Fetch-22",icon:"tadpole",c:"#159a9c",qs:[
 {"k":"core","q":"How does the Fair Fairy make things “fair”?","a":["She smashes everybody’s stuff","She gives everyone a prize","She lets kids vote","She flips a coin"],"w":"Now nobody has anything. That’s… one way to do it."},
 {"k":"core","q":"How many tadpoles thought the Fair Fairy was their mom?","a":["22","2","12","100"],"w":"Twenty-two, just like the number in the title."},
 {"k":"core","q":"Which tadpole made friends with Li’l Petey?","a":["Molly","Milly","Daryl","Dippy"],"w":"Molly stopped being angry and became one of his best friends."},
 {"k":"core","q":"How did Grampa sneak out of Cat Jail?","a":["He switched places with Petey","He hid in a cupcake box","He turned invisible","He rode out on a moth"],"w":"They look alike, so he traded places and Petey got stuck."},
 {"k":"stretch","q":"The Fair Fairy breaks both kids’ things so they are “even.” What is wrong with her idea of fair?","a":["Everyone loses and nobody gets helped","She only helps the kids she likes best","She forgets to smash her own things","She lets the older kids win each time"],"w":"Real fairness helps people get what they need. Hers just makes everyone equally sad."}],
 r:{"q":"What does “fair” mean to you? Use something from Fetch-22 to explain it.","h":"You could compare the Fair Fairy with how Petey and Dog Man share time with Li’l Petey."}},

{n:9,t:"Grime and Punishment",icon:"bag",c:"#6b7a3a",qs:[
 {"k":"core","q":"Who fired Dog Man?","a":["The Mayor","Chief","Petey","Nurse Lady"],"w":"After the rose garden, the hat, AND City Hall, the Mayor had had enough."},
 {"k":"core","q":"What disguise helped Dog Man get back on the police force?","a":["Cat Man","Mailman","Frog Man","Robot Man"],"w":"A dog dressed as a cat who works as a cop. Perfect. No problems here."},
 {"k":"core","q":"What was Munchy before he came to life?","a":["A lunch bag","A sippy cup","A trash can","A teddy bear"],"w":"He started as a giant paper lunch bag."},
 {"k":"core","q":"How did the friends stop Munchy?","a":["They drew things they love on him","They filled him with water","They folded him up flat","They shrank him"],"w":"It’s hard to be scary when you’re covered in happy drawings."},
 {"k":"stretch","q":"At the end, Petey tells Grampa he forgives him. What does forgiving mean in this story?","a":["Letting go of the hate he was carrying","Acting like nothing bad ever happened","Agreeing that Grampa did nothing wrong","Promising to be best friends from now on"],"w":"What Grampa did was still not okay. Forgiving doesn’t mean you have to trust someone again. Petey just stopped carrying the hate around."}],
 r:{"q":"This book has sad parts and silly parts. Tell about one sad part. Why do you think the author put jokes near it?","h":"Think about the chapter where Dog Man packs up, and how the cops cry so much the station floods."}},

{n:10,t:"Mothering Heights",icon:"cone",c:"#d84f94",qs:[
 {"k":"core","q":"How did Dog Man get hurt and end up in a cone?","a":["Drinking out of a toilet","Chasing a squirrel up a tree","Fighting a robot","Falling off a roof"],"w":"“In the line of duty” means while doing your job. This was… not that."},
 {"k":"core","q":"What did Li’l Petey and 80-HD turn his cone into?","a":["The Cone of Destiny","The Helmet of Doom","The Lampshade of Justice","The Funnel of Fury"],"w":"With an umbrella inside and a button that turns it into a mecha suit."},
 {"k":"core","q":"What came to life and wrecked Petey’s lab?","a":["Sippy cups","Hot dogs","Cupcakes","Pumpkin pies"],"w":"Giant sippy cups full of apple juice. Sticky AND scary."},
 {"k":"core","q":"Who beat the giant sippy cups?","a":["Molly","Zuzu","Chief","Big Jim"],"w":"She used her mind to run a robot meerkat body and became Mecha Molly."},
 {"k":"stretch","q":"Dog Man got teased for his cone. What did his friends do that really helped?","a":["They made the cone into something awesome","They told everyone to stop looking at it","They helped him hide until it came off","They got back at the mean officers"],"w":"Good friends can help you see a “weird” thing as a super thing."}],
 r:{"q":"The book says love lasts forever. Which part of the book shows that best?","h":"You could write about Petey and his mom, or Chief and Nurse Lady."}},

{n:11,t:"Twenty Thousand Fleas Under the Sea",icon:"sub",c:"#1f6fa8",qs:[
 {"k":"core","q":"The restaurant sign said “No Dogs Allowed.” Nurse Lady added ONE letter to fix it. Which letter?","a":["W","T","S","E"],"w":"NO + W = NOW Dogs Allowed. One letter changed everything!"},
 {"k":"core","q":"What kind of animal is Piggy’s cheerful friend Daryl?","a":["A moth","A frog","A crocodile","A mouse"],"w":"Daryl the moth wants to be friends with everyone, even Piggy."},
 {"k":"core","q":"Why wouldn’t anyone help Petey fix his lab?","a":["He used to be a villain","He had no money","The lab was haunted","They were all on vacation"],"w":"Petey had changed, but people still remembered the old Petey."},
 {"k":"core","q":"What does the Size-O-Tron do?","a":["Changes how big things are","Makes things invisible","Makes things fly around","Turns things into pumpkin pie"],"w":"Very useful. Also very dangerous near Piggy’s nose."},
 {"k":"stretch","q":"A reporter mixed up the facts and wrote “Twenty Thousand Fleas Under the Sea.” What can readers learn from that?","a":["An exciting headline can still be wrong","A long headline is more likely to be true","Reporters should never write about fleas","If it is in the news, it must be right"],"w":"Smart readers ask: How do they know? Where is the proof?"}],
 r:{"q":"Petey is trying to be good, but people don’t trust him yet. What would you tell him?","h":"Think about how long it takes to earn trust, and what Petey does by the end."}},

{n:12,t:"The Scarlet Shedder",icon:"tomato",c:"#d42a2a",qs:[
 {"k":"core","q":"Why did Dog Man’s fur turn red?","a":["He had a tomato juice bath","He fell in a can of paint","He ate too many strawberries","He got a sunburn"],"w":"Two hours in tomato juice, and he STILL stank. Now he was stinky AND red."},
 {"k":"core","q":"What animal made Dog Man so stinky?","a":["A skunk","A squirrel","A pig","A raccoon"],"w":"Always look twice before you chase something with a stripe."},
 {"k":"core","q":"Who took over as chief while Chief was on his honeymoon?","a":["Maude","Sarah Hatoff","Petey","The Mayor"],"w":"Maude caught Chief’s hat at the wedding, and she did NOT like Dog Man."},
 {"k":"core","q":"What did Petey swap Dog Man with to keep him out of jail?","a":["A robot copy","A stuffed animal","A red cat","A cardboard cutout"],"w":"A robot Dog Man went to jail in his place."},
 {"k":"stretch","q":"“Scarlet” means bright red. To “shed” means to lose fur. Why does the title fit Dog Man in this book?","a":["Dog Man sheds fur, and now he is red","Dog Man loses all of his red fur","The skunk’s real name is Scarlet","Petey builds a red robot named Shedder"],"w":"The title is also a joke on a famous old book, The Scarlet Letter."}],
 r:{"q":"Petey made a deal with Dr. Scum to help a friend. Was that a good choice? What would you have done?","h":"Try this: Petey made the deal because… I would have…"}},

{n:13,t:"Big Jim Begins",icon:"cupcake",c:"#a4469f",qs:[
 {"k":"core","q":"What is Grampa’s sidekick name?","a":["Sprinkles","Frosting","Crumbs","Muffin Man"],"w":"Commander Cupcake and Sprinkles. Grampa is thrilled. (He is not.)"},
 {"k":"core","q":"Why did the other heroes fall asleep at the party?","a":["The cake had sleeping potion in it","The movie was very long and boring","Someone sang them a lullaby","They had stayed up all night long"],"w":"Never trust free cake from strangers."},
 {"k":"core","q":"Why didn’t Dog Man eat the cake?","a":["Chocolate is bad for dogs","He was saving room for cupcakes","He got to the party too late","He thought it was a trap"],"w":"Chief stopped him just in time. It’s true in real life too! Chocolate can make dogs very sick."},
 {"k":"core","q":"What beat the Space Cuties in this book?","a":["Hugs","Lasers","Water balloons","Loud music"],"w":"Big Jim’s hug worked first. Then GRAMPA went on a hug attack!"},
 {"k":"stretch","q":"Big Jim’s stories about being little are part true and part made up. How did his imagination help him?","a":["It helped him keep hope on hard days","It helped him win prizes at school","It helped him forget his old friends","It helped him get out of his chores"],"w":"Big Jim had some very sad days. Imagining and helping others got him through."}],
 r:{"q":"Big Jim always looks for the bright side. Tell about one time he did that. Do you know anyone like him?","h":"Try this: Big Jim stayed hopeful when… He reminds me of…"}},

{n:14,t:"Big Jim Believes",icon:"heart",c:"#ef7d22",dark:1,qs:[
 {"k":"core","q":"What is the Space Cuties’ SECOND weakness?","a":["Doggy kisses","Belly rubs","Cat hair","Bubble gum"],"w":"One lick and POP go their heads."},
 {"k":"core","q":"Why couldn’t Dog Man lick Professor Puddin’ Pop?","a":["He is made of chocolate","He is too tall","He is invisible","He is covered in stinky spray"],"w":"It’s that same dog fact from Book 13. The author was planning ahead!"},
 {"k":"core","q":"What turned everybody back to normal?","a":["Maple banana cupcakes","Chocolate cake","A magic ring","Tomato juice"],"w":"The cure was baked right into them."},
 {"k":"core","q":"Why was Grampa still a stuffie at the end?","a":["He never ate a cupcake","He liked being cute","He got zapped twice","He was hiding from the Mayor"],"w":"He said no to the cupcakes and threw them into space. That’s how the cure rained down on everybody else!"},
 {"k":"stretch","q":"Grampa is stuck as a stuffie. Then they find out his jail cell got smashed while he was out. What is Big Jim’s point?","a":["Bad luck can turn into good luck","Being small keeps you safe","It is best to stay where you are told","Good luck only comes to good cats"],"w":"If things had gone Grampa’s way, he might have been in that cell!"}],
 r:{"q":"Big Jim and Grampa look at the same things and see them very differently. Pick one thing that happens and tell what each of them would say.","h":"Try this: Big Jim would say… but Grampa would say…"}},

{n:15,t:"A Sprinkle in Time",icon:"hourglass",c:"#4a53c9",qs:[
 {"k":"core","q":"Who did Professor Puddin’ Pop kidnap?","a":["Nurse Lady","Zuzu","Sarah Hatoff","Big Jim"],"w":"He bragged about it on live TV, too."},
 {"k":"core","q":"What is Petey’s spaceship called?","a":["The Space Shark","The Cat Rocket","The Moon Mouse","The Star Fish"],"w":"All aboard the Space Shark!"},
 {"k":"core","q":"Grampa visits a different timeline. What is strange about it?","a":["He was never there at all","Everyone is a dog","It is always raining","Nobody can talk"],"w":"A timeline is one way the world’s story could go. In this one, there was never a Grampa."},
 {"k":"core","q":"Why was Big Jim so upset?","a":["He might not be the Chosen One","He ran out of cupcakes to eat","He lost his Commander Cupcake cape","Grampa took his glasses away"],"w":"He had believed it since he was little."},
 {"k":"stretch","q":"Big Jim decides he can “choose to be chosen.” What does he mean?","a":["Your choices make you a hero, not luck","Somebody important has to pick you first","Only one person can be the real hero","You must win a fight to be a hero"],"w":"He has been choosing to help people all along. That’s what counts."}],
 r:{"q":"Imagine a world where one character was never there. Who would you pick, and what would be different?","h":"If there were no Petey, would there be a Dog Man at all? Hmm…"}}
];

/* Which book did it happen in? b = right book, x = three wrong books */
var CLUES = [
 {"b":10,"x":[6,9,12],"q":"Dog Man has to wear a cone, and the mean officers make fun of him."},
 {"b":1,"x":[2,7,9],"q":"The Mayor fires Chief and gives the job to a robot."},
 {"b":1,"x":[2,3,10],"q":"Petey builds a giant vacuum cleaner to scare Dog Man."},
 {"b":2,"x":[4,6,3],"q":"A flat paper Petey comes to life."},
 {"b":3,"x":[5,7,1],"q":"Li’l Petey shows up for the very first time."},
 {"b":3,"x":[10,9,8],"q":"Buildings come to life and attack."},
 {"b":4,"x":[6,8,2],"q":"Petey pretends to be a nanny."},
 {"b":5,"x":[11,8,6],"q":"We meet Piggy, Crunky, and Bub for the first time."},
 {"b":5,"x":[10,3,9],"q":"Dog Man dresses up as the Bark Knight and gets turned into a giant."},
 {"b":6,"x":[9,12,5],"q":"Dog Man meets seven grumpy dogs in Dog Jail."},
 {"b":6,"x":[4,10,11],"q":"Somebody gobbles up all the movie tickets."},
 {"b":7,"x":[10,5,2],"q":"Dog Man becomes terrified of balls."},
 {"b":7,"x":[13,14,9],"q":"Commander Cupcake appears for the very first time."},
 {"b":8,"x":[10,11,2],"q":"Angry tadpoles bring a tree to life.","w":"That’s Book 8, Fetch-22. The tree got a great name, too: Barky McTreeface."},
 {"b":8,"x":[3,9,7],"q":"“NOW IT’S FAIR!” SMASH!"},
 {"b":9,"x":[6,12,4],"q":"Dog Man pretends to be a cat to get his job back."},
 {"b":9,"x":[7,13,11],"q":"The police cry so much that the station floods."},
 {"b":10,"x":[8,11,12],"q":"Molly runs a robot meerkat body with her mind and saves everyone."},
 {"b":11,"x":[8,5,15],"q":"A flying submarine gets stuck in a pig’s nose."},
 {"b":11,"x":[10,12,14],"q":"Chief goes on a date at the Shark Shack."},
 {"b":12,"x":[10,11,13],"q":"Chief and Nurse Lady get married."},
 {"b":12,"x":[9,2,14],"q":"Skunk spray, then tomato juice."},
 {"b":13,"x":[14,15,11],"q":"Sleeping potion in the party cake!"},
 {"b":13,"x":[14,12,15],"q":"Grampa has to put on a Sprinkles costume for the first time."},
 {"b":14,"x":[13,15,9],"q":"Dog Man’s slobbery kisses defeat the Space Cuties."},
 {"b":14,"x":[13,10,15],"q":"It rains maple banana cupcakes."},
 {"b":15,"x":[13,14,11],"q":"Dog Man, Petey, and Chief blast off in the Space Shark."},
 {"b":15,"x":[14,12,13],"q":"Grampa sees a world where he never existed."}
];

/* Big Brain: thinking about the whole series */
var BIG = [
 {"id":"g1","q":"You read all of them, so you can answer this one. Are the books separate stories, or do they connect?","a":["Each has its own story, but they connect","Each has its own story, and none connect","They are all one story cut into 15 parts","They tell the same story over and over"],"w":"Each book has its own problem to solve. But characters change, families grow, and new books remember what happened before."},
 {"id":"g2","q":"Which clue best PROVES that the books connect?","a":["Li’l Petey joins in Book 3 and stays","Every book has the same main hero","Every book has jokes and silly pictures","Every book has “Dog Man” on the cover"],"w":"Separate stories could share a hero, too. But when someone new joins and stays, one book leads to the next. That’s strong evidence."},
 {"id":"g3","q":"Which character has changed the MOST since Book 1?","a":["Petey","Chief","Zuzu","The Mayor"],"w":"From the world’s most evil cat to a papa who tries his best."},
 {"id":"g4","type":"order","q":"Put these in order, from first to last.","o":["Dog Man gets his new head","Li’l Petey is cloned","The F.L.E.A.S. show up","Molly the tadpole joins in","Chief and Nurse Lady get married","The Space Cuties attack"],"w":"Books 1, 3, 5, 8, 12, and 13. That order is the big story growing."},
 {"id":"g5","q":"In the early books, which two kids are supposed to be making the Dog Man comics?","a":["George and Harold","Petey and Li’l Petey","Chief and Sarah","Big Jim and Grampa"],"w":"The same two friends from Captain Underpants! The real author is Dav Pilkey."},
 {"id":"g6","q":"A lot of the titles are jokes. What are they jokes about?","a":["The titles of famous older books","The names of real police dogs","The words of old folk songs","The names of faraway cities"],"w":"Your grown-ups may have read the famous ones in school. Ask them!"},
 {"id":"g7","q":"Which famous book does “Lord of the Fleas” play with?","a":["Lord of the Flies","Lord of the Rings","The Flea Circus","A Bug’s Life"],"w":"Lord of the Flies is about kids stuck on an island. Sound like a certain Critter Scout trip?"},
 {"id":"g8","q":"Which famous book does “A Sprinkle in Time” play with?","a":["A Wrinkle in Time","The Time Machine","Around the World in 80 Days","A Christmas Carol"],"w":"You could read A Wrinkle in Time in a few years. It has space and time travel too."},
 {"id":"g9","q":"What do the lunch bag, the buildings, and the sippy cups have in common?","a":["They all come to life and make trouble","They all belong to Chief at first","They are all built by Dr. Scum","They all turn into heroes later on"],"w":"You found a pattern! Dav Pilkey loves making boring things come alive."},
 {"id":"g10","q":"Fireflies. Drawings of things you love. Hugs. Doggy kisses. What is the pattern?","a":["Kindness and love stop the bad guys","They are all invented by Petey","They all happen in the same book","They are all tricks the villains use"],"w":"Look how often a fight ends with someone being kind instead of someone being strong."},
 {"id":"g11","q":"Grampa, Petey, and Li’l Petey are a family. What is the big change from one to the next?","a":["Each one is kinder than the one before","Each one is meaner than the one before","Each one is sneakier than the one before","Each one is lonelier than the one before"],"w":"Grampa was mean, Petey is learning, and Li’l Petey leads the way."},
 {"id":"g12","q":"Three of these characters were villains and then became good. Who is the odd one out?","a":["Dr. Scum","Petey","Flippy","Crunky"],"w":"Petey, Flippy, and Crunky all changed. Dr. Scum is still up to no good."},
 {"id":"g13","q":"Which is the best proof that Petey has changed?","a":["He helps keep Dog Man out of jail","He can build robots in his lab","He looks a lot like his father","He was once in the Critter Scouts"],"w":"He used to fight Dog Man. Now he takes risks to help him. What a character DOES is your best evidence."},
 {"id":"g14","q":"What happened to BOTH Petey in the Critter Scouts and Dog Man in Brawl of the Wild?","a":["They got blamed for what others did","They got lost a long way from home","They got turned into giants","They got prizes for being brave"],"w":"Two enemies, one same hurt. Comparing books helps you spot things like that."},
 {"id":"g15","q":"Dog Man was “framed” in Book 6. Which one of these is framing you?","a":["Someone eats a cookie and puts crumbs on you","You eat a cookie and then tell the truth","You see a cookie and ask if you can have it","You and a friend share the last cookie"],"w":"The crumbs make you look guilty when you didn’t do it. That’s being framed!"},
 {"id":"g16","q":"If Petey told the story of Book 1, what would he say?","a":["“That dog keeps wrecking my great plans!”","“That dog is the best hero in the city!”","“That dog is my very best friend!”","“That dog should read even more books!”"],"w":"That’s called point of view. The same story sounds different when someone else tells it."},
 {"id":"g17","q":"What if Petey’s clone had come out evil, just like he wanted?","a":["Petey might never have learned to be kind","Dog Man might never have become a cop","Flippy might never have become smart","Greg might never have met Officer Knight"],"w":"The other three happened before the clone. One “mistake” changed the rest of the series!"}
];

/* Sing-it stage: the game listens. kw = single words that show it is the right song, need = how many.
   loose = no sure words, so enough singing counts. */
var SONGS = [
 {"id":"s1","b":13,"q":"Big Jim’s wake-up song, “Wakey Wakey.” Loud enough to wake Grampa!","kw":["wakey","wake","waking","wiki"],"need":1},
 {"id":"s2","b":11,"q":"The “Friendly Friends” song that Piggy can’t stand.","kw":["friendly","friends","friend"],"need":1},
 {"id":"s3","b":12,"q":"What Li’l Petey and Molly sang at the wedding.","loose":1},
 {"id":"s4","b":14,"q":"The silly song that goes to the tune of “The Twelve Days of Christmas.”","kw":["day","days","first","second","third","fourth","fifth","christmas","twelve","two","three","four","five"],"need":2},
 {"id":"s5","b":10,"q":"One of the songs Li’l Petey and Molly used to interrupt Petey’s interview.","loose":1}
];

/* Poem time: brand-new "Roses are red" poems written for this quiz, one per book (not from the books).
   These are extra: they earn bones but do not change how full the monster is. */
var POEMS = [
 {"id": "p1", "b": 1, "v": ["Roses are red,", "this lunch has gone wrong.", "A mob of small ____", "is marching along!"], "a": ["hot dogs", "meatballs", "pickles", "burritos"], "w": "Tiny, angry, and covered in mustard."},
 {"id": "p2", "b": 2, "v": ["Roses are red,", "that fishbowl looks wet.", "Watch out for Flippy,", "the world’s smartest ____!"], "a": ["pet", "jet", "net", "vet"], "w": "All four words rhyme, but only one was a present for Chief."},
 {"id": "p3", "b": 3, "v": ["Roses are red,", "said Petey, “Oh, no!", "I wanted a grown-up.", "This kitten must ____!”"], "a": ["grow", "throw", "snow", "mow"], "w": "He hoped for a full-size Petey and got a little one."},
 {"id": "p4", "b": 4, "v": ["Roses are red,", "that nanny’s a fake!", "It’s ____ in a costume,", "for goodness’ sake!"], "a": ["Petey", "Grampa", "Chief", "Flippy"], "w": "Nice accent, Petey."},
 {"id": "p5", "b": 5, "v": ["Roses are red,", "that dino looks grim.", "Paint it up like a ____", "and Dog Man grabs him!"], "a": ["squirrel", "skunk", "football", "flower"], "w": "Cat Kid knew just what a dog can’t resist."},
 {"id": "p6", "b": 6, "v": ["Roses are red,", "the clay beast is beat!", "Dog Man just saw him", "as something to ____."], "a": ["eat", "heat", "seat", "greet"], "w": "Heating clay might work too, but that is not how Dog Man does things."},
 {"id": "p7", "b": 7, "v": ["Roses are red,", "he’s brave, he stands tall,", "but now he runs off", "when he sees a small ____."], "a": ["ball", "wall", "hall", "mall"], "w": "His training worked a little TOO well."},
 {"id": "p8", "b": 8, "v": ["Roses are red,", "that’s my chair! That’s my bear!", "SMASH goes the Fairy.", "“There! Now it’s all ____!”"], "a": ["fair", "hair", "rare", "square"], "w": "Is it really, though?"},
 {"id": "p9", "b": 9, "v": ["Roses are red,", "he can’t bark, that is that.", "To win back his job", "he must act like a ____."], "a": ["cat", "bat", "rat", "gnat"], "w": "Meow. I mean, woof. I mean, MEOW."},
 {"id": "p10", "b": 10, "v": ["Roses are red,", "don’t laugh, leave him alone!", "There’s an umbrella", "inside of that ____."], "a": ["cone", "phone", "bone", "throne"], "w": "It’s the Cone of Destiny!"},
 {"id": "p11", "b": 11, "v": ["Roses are red,", "dogs can come in! Wow!", "She fixed the word NO", "and made it say ____."], "a": ["NOW", "NOT", "NOD", "NOSE"], "w": "NOT and NOD also add one letter, but only NOW lets the dogs in. It rhymes with “wow,” too."},
 {"id": "p12", "b": 12, "v": ["Roses are red,", "the wedding bells chime.", "Chief marries ____.", "And it’s about time!"], "a": ["Nurse Lady", "Sarah Hatoff", "Maude", "Grace"], "w": "Maude only caught the hat."},
 {"id": "p13", "b": 13, "v": ["Roses are red,", "forget lasers and slugs.", "The way to beat Cuties", "is giving them ____."], "a": ["hugs", "mugs", "rugs", "bugs"], "w": "Their first weakness! The second one is slobberier."},
 {"id": "p14", "b": 14, "v": ["Roses are red,", "the cure’s on its way.", "It’s raining down ____", "all over today!"], "a": ["cupcakes", "pancakes", "milkshakes", "snowflakes"], "w": "Maple banana. Grampa missed out."},
 {"id": "p15", "b": 15, "v": ["Roses are red,", "the night sky is dark.", "Let’s rescue Nurse Lady", "aboard the Space ____!"], "a": ["Shark", "Park", "Lark", "Bark"], "w": "Hold on tight, Petey is driving."},
 {"id": "p16", "recite": 1, "q": "Your turn! Say a “Roses are red” poem from the Dog Man books by heart. The wedding one counts!", "kw": ["roses", "red", "violets", "blue"], "need": 2}
];
if (typeof module !== "undefined") module.exports = {BOOKS:BOOKS,CLUES:CLUES,BIG:BIG,SONGS:SONGS,POEMS:POEMS};

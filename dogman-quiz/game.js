(function(){
'use strict';
/* ---------- data set-up ---------- */
var PTS={core:10,stretch:25,report:30,clue:10,big:25,song:20,poem:15,write:5,why:5,finish:20};
var KEY='maxs-dogman-quiz-v1';
var ALL={},UNITS=0,GROUPS=[];
BOOKS.forEach(function(b){
  var ids=[];
  b.qs.forEach(function(q,i){q.id='b'+b.n+'q'+(i+1);q.book=b;ALL[q.id]=q;ids.push(q.id);});
  b.r.id='b'+b.n+'r';b.r.k='report';b.r.book=b;ALL[b.r.id]=b.r;ids.push(b.r.id);
  GROUPS.push({c:b.c,ids:ids});
});
function byN(n){return BOOKS[n-1];}
CLUES.forEach(function(c,i){c.id='c'+(i+1);c.k='clue';c.a=[c.b].concat(c.x).map(function(n){return byN(n).t;});c.w=c.w||('That’s Book '+c.b+', '+byN(c.b).t+'.');ALL[c.id]=c;});
BIG.forEach(function(g){g.k='big';ALL[g.id]=g;});
SONGS.forEach(function(s){s.k='song';ALL[s.id]=s;});
GROUPS.push({c:'#12b3a6',ids:CLUES.map(id)},{c:'#ff8fb3',ids:BIG.map(id)},{c:'#ffd21f',ids:SONGS.map(id)});
function id(x){return x.id;}
var MAIN=Object.keys(ALL);UNITS=MAIN.length;
/* poems are extra, so adding them never makes the monster less full */
POEMS.forEach(function(p){if(p.recite)p.k='song';else{p.k='poem';p.q='Which word is missing?';p.book=byN(p.b);}ALL[p.id]=p;});
/* Round 2 is extra too, for the same reason */
BOOKS.forEach(function(b){b.w=ROUND2[b.n];b.w.forEach(function(q,i){q.id='b'+b.n+'w'+(i+1);q.k=q.m?'why':'write';q.book=b;ALL[q.id]=q;});});

var RANKS=[[0,'Rookie Reader'],[.15,'Page Turner'],[.35,'Clue Sniffer'],[.55,'Super Sleuth'],[.8,'Book Boss'],[1,'Dog Man Expert']];
var WEAR=[{id:'bow',n:'Bow tie',p:60},{id:'party',n:'Party hat',p:100},{id:'shades',n:'Cool shades',p:150},{id:'board',n:'Skateboard',p:220},{id:'crown',n:'Royal crown',p:400}];
var PRIZES=[{n:'Pick tonight’s dessert',p:100},{n:'Stay up 15 minutes later to read',p:200},{n:'Dad plays any game you pick',p:250},{n:'Movie night, and you choose the movie',p:400},{n:'A new pack of cards',p:800},{n:'A new book of your choice',p:1200}];

/* ---------- saving ---------- */
var S={bones:0,ok:{},seen:{},miss:{},rep:{},wear:{},own:{},tix:[],name:'',prizes:PRIZES,st:{},rank:0,best:0,run:0,mute:false,first:{},kw:{},r1:{},w2:{},day:{},limit:true,v:1};
/* KEY must never change: it is where Max's progress lives. A spare copy covers a damaged save. */
function load(k){try{var r=JSON.parse(localStorage.getItem(k)||'null');return r&&r.ok?r:null;}catch(e){return null;}}
(function(){var raw=load(KEY),spare=load(KEY+'-spare'),k;
  if(raw){try{localStorage.setItem(KEY+'-spare',JSON.stringify(raw));}catch(e){}}else raw=spare;
  if(raw)for(k in S)if(raw[k]!==undefined)S[k]=raw[k];})();
/* one-time changes to an older save; nothing he earned is touched */
function today(){var d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/864e5);}
var SLEEPS=2;
(function(){
  if(S.v<2){S.v=2;S.prizes=S.prizes.map(function(p){return p.n==='30 extra minutes of game time'&&p.p===200?PRIZES[1]:p;});}
  BOOKS.forEach(function(b){if(!S.r1[b.n]&&r1Done(b))S.r1[b.n]=today()-SLEEPS+1;});   /* finished before Round 2 existed: opens tomorrow */
})();
function r1Done(b){return b.qs.every(function(q){return S.ok[q.id];});}
function r2Done(b){return b.w.every(function(q){return S.ok[q.id];});}
function r2Wait(b){return S.r1[b.n]===undefined?SLEEPS:Math.max(0,S.r1[b.n]+SLEEPS-today());}
function r2Ready(b){return r1Done(b)&&r2Wait(b)===0;}
function sleeps(n){return n===1?'tomorrow':'in '+n+' sleeps';}
function save(){try{var t=JSON.stringify(S);localStorage.setItem(KEY,t);localStorage.setItem(KEY+'-spare',t);}catch(e){}}

/* ---------- helpers ---------- */
var app=document.getElementById('app'),over=document.getElementById('over');
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function done(ids){return ids.filter(function(i){return S.ok[i];}).length;}
function frac(){return done(MAIN)/UNITS;}
function rankI(){var f=frac(),r=0;RANKS.forEach(function(x,i){if(f>=x[0]-1e-9)r=i;});return r;}
function mName(){return S.name||'Gulp';}
function monster(mood,cls,wear){
  return monsterSVG({bands:GROUPS.map(function(g){return{c:g.c,f:done(g.ids)/UNITS};}),wear:wear||S.wear,mood:mood,cls:cls,label:mName()+' the monster, '+Math.round(frac()*100)+' percent full'});
}
var AC=null;
function snd(kind){
  if(S.mute)return;
  try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
    var seq={yes:[523,659,784],half:[523,587],no:[196,165],big:[523,659,784,1047,784,1047],tap:[440]}[kind];
    seq.forEach(function(f,i){var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+i*.1;o.type=kind==='no'?'triangle':'square';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.09,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+.17);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.2);});
  }catch(e){}
}
function speak(t){try{var sy=window.speechSynthesis;sy.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.92;sy.speak(u);}catch(e){}}
function hush(){Sing.stop();Talk.stop();try{window.speechSynthesis.cancel();}catch(e){}}
function bones(n){S.bones+=n;save();var el=document.getElementById('bones');if(el)el.textContent=S.bones;}
function bar(title){
  return '<div class="bar"><button class="pill" data-go="home">Bookshelf</button><div class="grow"></div>'
   +'<button class="pill" data-act="mute" aria-pressed="'+S.mute+'">'+(S.mute?'Sound is off':'Sound is on')+'</button>'
   +'<button class="pill bones" data-go="prizes" aria-label="Bones. Open the prize shop">'+ICON('bone')+'<span id="bones">'+S.bones+'</span></button></div>';
}

/* ---------- pop-ups ---------- */
var queue=[];
function pop(html,party){queue.push([html,party]);if(over.hidden)nextPop();}
function nextPop(){
  var p=queue.shift();
  if(!p){over.hidden=true;over.innerHTML='';return;}
  var bits='';
  if(p[1]){for(var i=0;i<36;i++)bits+='<i class="bit" style="left:'+Math.random()*100+'%;background:'+BOOKS[i%15].c+';animation-delay:'+(Math.random()*1.2)+'s"></i>';snd('big');}
  over.innerHTML=bits+'<div class="pop" role="dialog" aria-modal="true">'+p[0]+'</div>';
  over.hidden=false;var b=over.querySelector('.go,input');if(b)b.focus();
}
var OKB='<button class="go" data-act="popok">Keep going</button>';

/* ---------- stickers ---------- */
function stickers(){
  var L=BOOKS.map(function(b){return{id:'bk'+b.n,icon:b.icon,c:b.c,n:b.t,how:'Get all 5 right',ok:r1Done(b),gold:r2Done(b)};});
  var reps=BOOKS.filter(function(b){return S.ok[b.r.id];}).length;
  var perfect=BOOKS.some(function(b){return b.qs.every(function(q){return S.first[q.id];});});
  return {books:L,extra:[
    {id:'clue',icon:'search',c:'#12b3a6',n:'Case cracker',how:'Solve every Which Book? clue',ok:done(CLUES.map(id))===CLUES.length},
    {id:'brain',icon:'brain',c:'#d9c8ff',n:'Big brain',how:'Finish all the Big Brain questions',ok:done(BIG.map(id))===BIG.length},
    {id:'mic',icon:'mic',c:'#ffb3a3',n:'Rock star',how:'Sing all 5 songs',ok:done(SONGS.map(id))===SONGS.length},
    {id:'poet',icon:'rose',c:'#c9f2c0',n:'Poet',how:'Finish all the poems',ok:done(POEMS.map(id))===POEMS.length},
    {id:'pen',icon:'pencil',c:'#bfeaff',n:'Author',how:'Do 5 book reports',ok:reps>=5},
    {id:'perf',icon:'star',c:'#8be39a',n:'Perfect book',how:'All 5 right on the first try',ok:perfect},
    {id:'hot',icon:'flame',c:'#fff3b8',n:'On fire',how:'10 right in a row',ok:S.best>=10},
    {id:'str',icon:'cupcake',c:'#ffd9ec',n:'Deep thinker',how:'Get 10 stretch questions',ok:BOOKS.filter(function(b){return b.qs.some(function(q){return q.k==='stretch'&&S.ok[q.id];});}).length>=10},
    {id:'mem',icon:'brain',c:'#ffd21f',n:'Super memory',how:'Finish Round 2 on 5 books',ok:BOOKS.filter(r2Done).length>=5},
    {id:'exp',icon:'bone',c:'#ffd21f',n:'Dog Man expert',how:'Fill the monster to the top',ok:frac()>=1}
  ]};
}
function checkAwards(){
  var st=stickers();
  st.books.concat(st.extra).forEach(function(s){
    if(s.ok&&!S.st[s.id]){S.st[s.id]=1;var isB=s.id.slice(0,2)==='bk';if(isB)S.bones+=PTS.finish;
      if(s.id!=='exp')pop(ICON(s.icon,'big')+'<h2>New sticker!</h2><p><b>'+esc(s.n)+'</b></p>'+(isB?'<p>'+PTS.finish+' bonus bones for finishing the book.</p>':'')+OKB,true);}
  });
  var r=rankI();
  if(r>S.rank){S.rank=r;
    if(r===RANKS.length-1)pop(monster('yay')+'<h2>Max is a Dog Man Expert!</h2><p>Every question. Every book. '+esc(mName())+' is full to the top.</p><button class="go" data-go="stickers">See my stickers</button>',true);
    else pop(monster('yay')+'<h2>You’re a '+RANKS[r][1]+'!</h2><p>'+esc(mName())+' is '+Math.round(frac()*100)+'% full.</p>'+OKB,true);
  }
  save();var el=document.getElementById('bones');if(el)el.textContent=S.bones;
}

/* ---------- home ---------- */
function home(){
  var f=frac(),r=rankI(),nx=RANKS[r+1],need=nx?Math.max(1,Math.ceil(nx[0]*UNITS-1e-9)-done(MAIN)):0;
  var fresh=f===0;
  var shelf=BOOKS.map(function(b){
    var d=b.qs.map(function(q){return S.ok[q.id];}),all=d.every(Boolean)&&S.ok[b.r.id];
    return '<div class="slot"><button class="book'+(all?' done':'')+(b.dark?' dark':'')+(b.t.length>30?' long':'')+'" style="background:'+b.c+'" data-go="book/'+b.n+'" aria-label="Book '+b.n+', '+esc(b.t)+', '+d.filter(Boolean).length+' of 5 right'+(r2Done(b)?', Round 2 done':r2Ready(b)?', Round 2 is open':'')+'"><span class="no">'+b.n+'</span>'+ICON(b.icon)+'<b>'+esc(b.t)+'</b>'+(r2Done(b)?'<span class="r2 gold">Gold!</span>':r2Ready(b)?'<span class="r2">Round 2!</span>':'<span class="pips">'+d.map(function(x){return '<i class="'+(x?'on':'')+'"></i>';}).join('')+'</span>')+'</button></div>';
  }).join('');
  app.innerHTML='<div class="wrap"><div class="bar"><div class="grow"></div><button class="pill" data-go="stickers">Stickers</button><button class="pill" data-go="reports">My reports</button><button class="pill bones" data-go="prizes" aria-label="Bones. Open the prize shop">'+ICON('bone')+'<span id="bones">'+S.bones+'</span></button></div>'
  +'<div class="home"><aside class="den">'+monster(fresh?'':'')+'<h2>'+esc(mName())+' is '+Math.round(f*100)+'% full</h2><p class="rank">Max: '+RANKS[r][1]+'</p><p class="next">'+(nx?need+' more right to be a '+nx[1]:'You did it. All of it!')+'</p><button class="link" data-act="name">'+(S.name?'Change my monster’s name':'Name my monster')+'</button></aside>'
  +'<main><h1>Max’s Dog Man Quiz</h1><p class="lead">'+(fresh?'This monster eats books, and he’s starving. Pick a book you know and feed him right answers.':(f>=1?esc(mName())+' ate every book on the shelf. Play any of them again just for fun.':'Pick a book and feed '+esc(mName())+' some more right answers.'))+'</p><div class="shelf">'+shelf+'</div>'
  +'<div class="posters">'
  +poster('clues','search','Which book?','We tell you what happened. You name the book.',done(CLUES.map(id)),CLUES.length)
  +poster('big','brain','Big Brain','Questions about ALL the books at once. Worth more!',done(BIG.map(id)),BIG.length)
  +poster('songs','mic','Sing it!','Remember the words? '+esc(mName())+' will listen to you sing.',done(SONGS.map(id)),SONGS.length)
  +poster('poems','rose','Poem time','Roses are red, and one word is missing. Can you find it?',done(POEMS.map(id)),POEMS.length)
  +'</div><p class="foot">A fan quiz made for Max by his dad. Dog Man was created by Dav Pilkey. <button class="link" data-go="grown">For grown-ups</button> <a href="../">More sites</a></p></main></div></div>';
}
function poster(go,ic,t,p,d,n){return '<button class="poster" data-go="'+go+'">'+ICON(ic)+'<h3>'+t+'</h3><p>'+p+'</p><p class="cnt">'+d+' of '+n+' done</p></button>';}

/* ---------- quiz engine ---------- */
var Q=null;
function start(items,title,again){Q={items:items,i:0,title:title,res:[],again:again,earned:0};ask();}
function bookQuiz(n){
  var b=byN(n);
  var left=b.qs.filter(function(q){return !S.ok[q.id];});
  if(!S.ok[b.r.id])left.push(b.r);
  if(!left.length)left=b.qs.slice();
  start(left,'Book '+n+': '+b.t,'book/'+n+'/1');
}
function round2(n){
  var b=byN(n);if(!r2Ready(b))return bookMenu(b);
  var left=b.w.filter(function(q){return !S.ok[q.id];});if(!left.length)left=b.w.slice();
  /* bring back one he missed from another book */
  var old=BOOKS.filter(function(x){return x!==b;}).map(function(x){return x.w.filter(function(q){return S.miss[q.id]&&!S.ok[q.id];})[0];}).filter(Boolean)[0];
  if(old)left.unshift(old);
  start(left,'Book '+n+', Round 2','book/'+n+'/2');
}
function bookMenu(b){
  var rep=S.ok[b.r.id],w=r2Wait(b),fin=r2Done(b);
  page('<h1>'+esc(b.t)+'</h1><p class="sub">Book '+b.n+'</p>'
  +'<div class="row"><div class="grow"><b>Round 1</b><small>'+(rep?'All done. Play it again just for fun.':'All 5 right! Your mini book report is still waiting.')+'</small></div><button class="go'+(rep?' alt':'')+'" data-go="book/'+b.n+'/1">'+(rep?'Play again':'Do my report')+'</button></div>'
  +'<div class="row"><div class="grow"><b>Round 2: from memory</b><small>'+(fin?'Done! This book has a gold ring.':w?'Opens '+sleeps(w)+'. Waiting makes your memory stronger.':'No choices to pick from. You say or type the answer, and there are hints if you get stuck.')+'</small></div>'+(w?'<button class="go" disabled>Opens '+sleeps(w)+'</button>':'<button class="go'+(fin?' alt':'')+'" data-go="book/'+b.n+'/2">'+(fin?'Play again':'Start Round 2')+'</button>')+'</div>');
}
/* one book round and one extra a day, so the game has a natural end. Grown-ups can change it. */
function day(){var t=today();if(S.day.d!==t)S.day={d:t};return S.day;}
function mayPlay(kind,key){
  if(!S.limit)return true;var d=day();
  if(kind==='book')return !d.book||(d.book===key&&!d.bookEnd);
  return !d.ex||(d.ex===key&&!d.exEnd);
}
function countPlay(end){
  var a=Q&&Q.again?Q.again.split('/'):[],d=day(),n=Q?Q.items.length:0;
  if(n<=2||(!end&&Q.i<2))return;   /* going back for one or two he missed is free */
  if(a[0]==='book'){d.book=a[1]+'/'+a[2];if(end)d.bookEnd=!Q.res.some(function(r){return r==='no';});}
  else if(/^(clues|big|songs|poems)$/.test(a[0])){d.ex=a[0];if(end)d.exEnd=1;}
  save();
}
var FULL='Burp! I’m full for today. Your bones are safe.';
function fullPage(kind){
  hush();var d=day(),other=kind==='book'?!d.ex:!d.book;
  app.innerHTML='<div class="wrap">'+bar()+'<div class="quiz"><div class="page"><h1>'+esc(mName())+' is full for today</h1><p class="sub">'+(kind==='book'?'You already did a book round today. ':'You already did an extra today. ')+'Come back tomorrow and he’ll be hungry again.</p><p>'+(other?(kind==='book'?'You can still do one extra today, like a song, some poems or clues.':'You can still do one book round today.'):'Want to go read a page of a real book?')+'</p><button class="go" data-go="home">Back to the bookshelf</button><br><button class="link" data-go="grown">Ask a grown-up for one more</button></div><div class="side">'+side('yay',FULL)+'</div></div></div>';window.scrollTo(0,0);
}
function pick(list,n){var l=shuf(list.filter(function(q){return !S.ok[q.id];}));if(!l.length)l=shuf(list);return l.slice(0,n);}
function verse(q,full){return '<p class="verse">'+q.v.map(function(l){return esc(l).replace('____',full?'<b>'+esc(q.a[0])+'</b>':'<span class="gap" aria-label="missing word"></span>');}).join('<br>')+'</p>';}
var LINES={ask:['Feed me!','Hmm, I wonder…','I’m listening.','You know this one.','Ooh, tasty question.'],yay:['Gulp! Delicious!','CHOMP! More!','That one was juicy.','You’re good at this.','Burp. Excuse me.'],oops:['Ooh, so close.','Not that one. Think!','Try again, you’ve got this.'],show:['Now we both know!','That was a tricky one.','We’ll get it next time.']};
function line(k){return LINES[k][Math.floor(Math.random()*LINES[k].length)];}
function side(mood,l,hop){return '<div class="bubble">'+l+'</div>'+monster(mood,hop?'hop':'');}
function track(){return '<div class="track" aria-hidden="true">'+Q.items.map(function(_,i){return '<i class="'+(Q.res[i]||(i===Q.i?'now':''))+'"></i>';}).join('')+'</div>';}
var SAYB='<button class="say" data-act="say" aria-label="Read it to me"><svg viewBox="0 0 24 24"><path d="M3 9h4l6-5v16l-6-5H3z" fill="#16130f"/><path d="M16 8c2 2 2 6 0 8M19 5c4 4 4 10 0 14" fill="none" stroke="#16130f" stroke-width="2.400" stroke-linecap="round"/></svg></button>';
function kindTag(q){
  var again=S.ok[q.id],half=S.miss[q.id];
  var p=again?0:(/^(report|song|write|why)$/.test(q.k)?PTS[q.k]:(half?Math.ceil(PTS[q.k]/2):PTS[q.k]));
  var n={core:'Question',stretch:'Stretch question',report:'Mini book report',clue:'Which book?',big:'Big Brain',song:q.recite?'By heart':'Song',poem:'Poem time',write:'From memory',why:'Tell me why'}[q.k];
  return '<span class="kind'+(q.k==='stretch'||q.k==='big'?' stretch':'')+'">'+n+': '+(p?p+' bones':'just for fun')+'</span>';
}
function ask(){
  hush();var q=Q.items[Q.i];Q.tries=0;Q.stried=0;Q.over=false;Q.opts=null;Q.step=0;Q.said='';Q.spoke=false;countPlay();
  var body;
  if(q.k==='report') body='<p class="help">'+esc(q.h)+'</p><textarea id="rep" maxlength="1500" aria-label="My answer" placeholder="Say it or type it">'+esc((S.rep[q.id]||{}).t||'')+'</textarea>'+talkB('rep')+'<br><button class="go" data-act="saverep">Save my report</button><button class="go alt" data-act="toldrep">I told a grown-up instead</button><p class="hint" id="msg" role="status"></p>';
  else if(q.k==='why') body='<p class="help">Use a whole sentence. There’s no one right answer.</p><textarea id="rep" class="short" maxlength="600" aria-label="My answer" placeholder="Say it or type it">'+esc(S.w2[q.id]||'')+'</textarea>'+talkB('rep')+'<br><button class="go" data-act="whydone">That’s my answer</button><p class="hint" id="msg" role="status"></p><div id="after"></div>';
  else if(q.k==='write') body='<div id="wr"></div><p class="hint" id="msg" role="status"></p><div id="after"></div>';
  else if(q.k==='song') body='<p class="help">Tap the button and '+(q.recite?'say':'sing')+' whatever you remember. '+esc(mName())+' listens, and close is good enough.</p><div id="sing">'+singStart()+'</div>';
  else if(q.type==='order'){Q.tiles=shuf(q.o);if(Q.tiles.join()===q.o.join())Q.tiles.reverse();Q.sel=[];body='<div id="ord"></div><p class="hint" id="msg" role="status"></p><button class="go" data-act="chkord" disabled id="chk">Check my order</button><button class="go alt" data-act="clrord">Start over</button><div id="after"></div>';}
  else {Q.opts=shuf(q.a);body='<div class="ans">'+Q.opts.map(function(a,i){return '<button data-ans="'+i+'">'+esc(a)+'</button>';}).join('')+'</div><p class="hint" id="msg" role="status"></p><div id="after"></div>';}
  app.innerHTML='<div class="wrap">'+bar()+'<h2 style="font-size:24px;margin-bottom:10px">'+esc(Q.title)+'</h2>'+track()
   +'<div class="quiz"><div class="page">'+SAYB+kindTag(q)+'<h2 class="q">'+esc(q.q)+'</h2>'+(q.v?verse(q):'')+body+'</div><div class="side" id="side">'+side('ask',line('ask'))+'</div></div></div>';
  if(q.type==='order')drawOrd();if(q.k==='write')drawWrite();
  window.scrollTo(0,0);
}
/* talking instead of typing */
function talkB(box){return '<button class="go alt talk" data-act="talk" data-box="'+box+'">'+ICON('mic')+'<span>Say it</span></button><p class="help talkmsg" role="status"></p>';}
function cap(t){t=t.trim();return t?t.charAt(0).toUpperCase()+t.slice(1)+(/[.!?]$/.test(t)?'':'.'):t;}
function talk(b){
  if(Talk.on()){Talk.stop();return;}
  var box=document.getElementById(b.dataset.box),long=box.tagName==='TEXTAREA',msg=b.nextElementSibling,lab=b.querySelector('span'),before=long?box.value.trim():'',got='';
  Sing.stop();try{window.speechSynthesis.cancel();}catch(e){}msg.textContent='Getting ready. If it asks to use the microphone, tap Allow.';
  Talk.start({
    ready:function(){lab.textContent='Stop';b.classList.add('on');msg.textContent=long?'I’m listening. Tap Stop when you’re done.':'I’m listening. Say your answer!';},
    text:function(t){got=t;box.value=(before?before+' ':'')+t;if(long)box.scrollTop=box.scrollHeight;},
    end:function(){lab.textContent=got?(long?'Say more':'Say it again'):'Say it';b.classList.remove('on');if(got){if(long)box.value=(before?before+' ':'')+cap(got);if(Q)Q.spoke=true;msg.textContent=long?'Read it over. You can fix any word by tapping it.':'Did I hear you right? Then tap Check it.';}else msg.textContent='I didn’t catch that. Try again, a little louder.';},
    fail:function(why){msg.textContent=why==='blocked'?'The microphone is turned off for this page. A grown-up can turn it on in the browser’s settings.':'Tap inside the box, then tap the little microphone on the keyboard and talk.';if(why!=='blocked')b.style.display='none';}
  },!long);
}
/* Round 2: open answer, then first letter, then choices */
function mask(a){var first=true;return a.replace(/^(a|an|the) /i,'').split('').map(function(c){if(c===' '){first=true;return '&nbsp;&nbsp; ';}if(!/[A-Za-z0-9]/.test(c))return c+' ';if(first){first=false;return '<b>'+c+'</b> ';}return '_ ';}).join('');}
function drawWrite(msg){
  var q=Q.items[Q.i],el=document.getElementById('wr'),h='';Talk.stop();
  if(Q.step<2){
    if(Q.step===1)h='<p class="mask" aria-label="Hint: it starts with '+esc(mask(q.a).replace(/<[^>]+>|_|&nbsp;/g,'').trim().charAt(0))+'">'+mask(q.a)+'</p>';
    h+='<input class="fld wr" id="wa" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="80" placeholder="Say it or type it" aria-label="My answer">'+talkB('wa')+'<button class="go" data-act="chkw">Check it</button><button class="go alt" data-act="stuck">'+(Q.step?'Show me choices':'Give me a hint')+'</button>';
  }else{Q.opts=shuf([q.a].concat(q.x));h='<div class="ans">'+Q.opts.map(function(a,i){return '<button data-pick="'+i+'">'+esc(a)+'</button>';}).join('')+'</div>';}
  el.innerHTML=h;document.getElementById('msg').textContent=msg||(Q.step===1?'Here’s the first letter.':Q.step===2?'Which one is it?':'');
}
function checkWrite(){
  if(Q.over)return;Talk.stop();var q=Q.items[Q.i],v=document.getElementById('wa').value.trim(),m=document.getElementById('msg');
  if(!v){m.textContent='Say or type an answer first. Stuck? Ask for a hint.';return;}
  var r=Match.check(v,q);
  if(r&&r.near){m.textContent=r.near;return;}
  if(r){endWrite(true,r==='spell'&&!Q.spoke);return;}
  Q.said=v;Q.step++;snd('no');singSay('oops','Hmm. Let’s think.');
  drawWrite('Hmm, I don’t know that one. '+(Q.step===1?'Here’s the first letter.':'Try it with choices.'));
}
function pickWrite(i){
  if(Q.over)return;var q=Q.items[Q.i],ok=Q.opts[i]===q.a;
  [].forEach.call(document.querySelectorAll('[data-pick]'),function(b,j){b.disabled=true;b.className=Q.opts[j]===q.a?'right':(j===i?'wrong':'dim');});
  endWrite(ok);
}
function endWrite(ok,spell,meant){
  var q=Q.items[Q.i],was=S.ok[q.id],p=0;Q.over=true;Talk.stop();
  if(ok){if(!was){p=PTS.write;S.ok[q.id]=1;S.bones+=p;Q.earned+=p;}Q.res[Q.i]=Q.step||meant?'half':'ok';}else{if(!was)S.miss[q.id]=1;Q.res[Q.i]='no';}
  save();if(Q.step<2)document.getElementById('wr').innerHTML='';document.getElementById('msg').textContent='';
  var praise=meant?'Got it. That counts!':Q.step===0?'Yes! You remembered that all by yourself.':Q.step===1?'Yes! One letter was all you needed.':'Yes! You found it.';
  afterBox('<h3>'+(ok?praise:'Here’s the answer')+(p?' +'+p+' bones':'')+'</h3><p class="big-a">'+esc(q.a)+'</p>'+(spell?'<p>That’s how it’s spelled.</p>':'')+'<p>'+esc(q.w)+'</p>'+(ok?'':'<p>Look for it in Book '+q.book.n+'. It’ll come back another day.</p>')
    +(!ok&&Q.said?'<button class="go alt" data-act="meant">That’s what I meant!</button>':''),ok);
}
function afterBox(html,ok){
  snd(ok?'yes':'no');var el=document.getElementById('bones');if(el)el.textContent=S.bones;
  singSay(ok?'yay':'ask',line(ok?'yay':'show'),ok);document.querySelector('.track').outerHTML=track();
  var a=document.getElementById('after');a.innerHTML='<div class="after">'+html+'<button class="go" data-act="next">'+(Q.i+1<Q.items.length?'Next':'Finish')+'</button></div>';
  var rc=a.getBoundingClientRect();if(rc.bottom>window.innerHeight)window.scrollBy(0,Math.min(rc.top-20,rc.bottom-window.innerHeight+24));
  if(ok)checkAwards();
}
function whyDone(){
  if(Q.over)return;Talk.stop();var q=Q.items[Q.i],el=document.getElementById('rep'),t=el.value.trim();
  if(t.split(/\s+/).length<5){document.getElementById('msg').textContent='Good start! Say a little more. Try using the word “because.”';return;}
  Q.over=true;S.w2[q.id]=t;var p=0;if(!S.ok[q.id]){p=PTS.why;S.ok[q.id]=1;S.bones+=p;Q.earned+=p;}Q.res[Q.i]='ok';save();
  document.getElementById('msg').textContent='';[].forEach.call(document.querySelectorAll('[data-act=whydone],[data-act=talk],.talkmsg'),function(b){b.style.display='none';});el.readOnly=true;
  afterBox('<h3>Good thinking!'+(p?' +'+p+' bones':'')+'</h3><p>Here’s one way to say it. How is yours the same or different?</p><p class="big-a">'+esc(q.m)+'</p>',true);
}
/* singing: the monster listens, no grown-up needed */
function singStart(again){var r=Q.items[Q.i].recite;return '<button class="go" data-act="listen">'+(again?(r?'Say it again':'Sing it again'):(r?'Start my poem':'Start singing'))+'</button><button class="go alt" data-act="skip">'+(again?'Skip for now':'Not yet')+'</button>';}
function singSay(mood,l,hop){var el=document.getElementById('side');if(el)el.innerHTML=side(mood,l,hop);}
function songFor(q){var own=(S.kw[q.id]||'').toLowerCase().replace(/[’']/g,'').split(/[^a-z0-9]+/).filter(Boolean);return own.length?{kw:own,need:Math.max(1,Math.ceil(own.length/3))}:q;}
function listen(){
  var q=Q.items[Q.i],box=document.getElementById('sing');
  Q.stried=Q.stried||0;box.innerHTML='<p class="hint" role="status">Getting ready. If it asks to use the microphone, tap Allow.</p>';
  Sing.start(songFor(q),Q.stried,{
    ready:function(){box.innerHTML='<p class="hint" role="status">'+ICON('mic')+' I’m listening. '+(q.recite?'Go!':'Sing!')+'</p><div class="ear"><i id="ear"></i></div><button class="go" data-act="sungit">I’m done</button>';singSay('ask',q.recite?'Nice and loud!':'Sing it loud!');},
    level:function(n){var e=document.getElementById('ear');if(e)e.style.width=n+'%';},
    end:function(r){
      if(r.ok){sangIt(q);return;}
      Q.stried++;snd('no');singSay('oops','I want to hear more!');
      box.innerHTML='<p class="hint" role="status">'+(r.mode==='words'?(r.words?'I only caught '+r.words+(r.words===1?' word':' words')+'. ':'I couldn’t hear any words. '):'I didn’t hear quite enough. ')+'Get closer, be louder, and do a bit more of it.</p>'+singStart(true);
    },
    fail:function(why){box.innerHTML='<p class="hint" role="status">'+(why==='blocked'?'The microphone is turned off for this page. A grown-up can turn it on in the browser’s settings. Or just do it out loud, then tap below.':'This device can’t listen. Do it out loud, then tap below.')+'</p><button class="go" data-act="sang">I did it!</button><button class="go alt" data-act="skip">Not yet</button>';}
  });
}
function sangIt(q){
  var was=S.ok[q.id];if(!was){S.ok[q.id]=1;S.bones+=PTS.song;Q.earned+=PTS.song;}
  Q.res[Q.i]='ok';save();snd('yes');singSay('yay','Bravo! Encore!',true);
  var el=document.getElementById('bones');if(el)el.textContent=S.bones;document.querySelector('.track').outerHTML=track();
  document.getElementById('sing').innerHTML='<div class="after"><h3>'+(was?'You still got it!':'You nailed it! +'+PTS.song+' bones')+'</h3><button class="go" data-act="next">'+(Q.i+1<Q.items.length?'Next':'Finish')+'</button></div>';
  checkAwards();
}
function drawOrd(show){
  document.getElementById('ord').innerHTML='<div class="ans order">'+Q.tiles.map(function(t,i){var p=Q.sel.indexOf(i),good=show&&show[i];return '<button data-tile="'+i+'" class="'+(show?(good?'right':''):(p>=0?'sel':''))+'"'+(Q.over?' disabled':'')+'><span class="num">'+(p>=0?p+1:'')+'</span><span>'+esc(t)+'</span></button>';}).join('')+'</div>';
}
function grade(right){
  var q=Q.items[Q.i],was=S.ok[q.id],first=right&&Q.tries===0,p=0;
  if(right){
    S.run=first?S.run+1:0;if(S.run>S.best)S.best=S.run;
    if(!was){p=(first&&!S.miss[q.id])?PTS[q.k]:Math.ceil(PTS[q.k]/2);if(first&&!S.miss[q.id])S.first[q.id]=1;S.ok[q.id]=1;Q.earned+=p;S.bones+=p;}
    Q.res[Q.i]=first?'ok':'half';
  }else{S.run=0;if(!was)S.miss[q.id]=1;Q.res[Q.i]='no';}
  if(q.book&&r1Done(q.book)&&S.r1[q.book.n]===undefined)S.r1[q.book.n]=today();
  Q.over=true;save();
  var el=document.getElementById('bones');if(el)el.textContent=S.bones;
  snd(right?(first?'yes':'half'):'no');
  document.getElementById('msg').textContent='';
  if(q.v)document.querySelector('.verse').outerHTML=verse(q,true);
  document.getElementById('side').innerHTML=side(right?'yay':'ask',line(right?'yay':'show'),right);
  document.querySelector('.track').outerHTML=track();
  var a=document.getElementById('after');
  a.innerHTML='<div class="after"><h3>'+(right?(p?'Yes! +'+p+' bones':'Yes! Still got it'):'Here’s the answer')+'</h3><p>'+esc(q.w)+'</p>'+(!right&&q.book?'<p>Peek at Book '+q.book.n+' and try this one again later.</p>':'')+'<button class="go" data-act="next">'+(Q.i+1<Q.items.length?'Next':'Finish')+'</button></div>';
  var nb=a.querySelector('.go');try{nb.focus({preventScroll:true});}catch(e){}
  var rc=nb.getBoundingClientRect();if(rc.bottom>window.innerHeight)window.scrollBy(0,rc.bottom-window.innerHeight+24);
  if(right)checkAwards();
}
function answer(i){
  if(Q.over)return;var q=Q.items[Q.i],bs=[].slice.call(document.querySelectorAll('[data-ans]')),ok=Q.opts[i]===q.a[0];
  if(ok){bs.forEach(function(b,j){b.disabled=true;if(j===i)b.className='right';else if(b.className!=='wrong')b.className='dim';});grade(true);}
  else{
    bs[i].className='wrong';bs[i].disabled=true;
    if(Q.tries===0){Q.tries=1;snd('no');document.getElementById('msg').textContent='Not that one. You get one more try for half the bones.';document.getElementById('side').innerHTML=side('oops',line('oops'));S.run=0;}
    else{bs.forEach(function(b,j){b.disabled=true;if(Q.opts[j]===q.a[0])b.className='right';else if(b.className!=='wrong')b.className='dim';});grade(false);}
  }
}
function checkOrder(){
  var q=Q.items[Q.i],show={},n=0;
  Q.sel.forEach(function(t,p){if(Q.tiles[t]===q.o[p]){show[t]=true;n++;}});
  document.getElementById('chk').disabled=true;
  if(n===q.o.length){Q.over=true;drawOrd(show);ordDone();grade(true);}
  else if(Q.tries===0){Q.tries=1;snd('no');document.getElementById('side').innerHTML=side('oops',line('oops'));document.getElementById('msg').textContent=(n?n+' in the right spot (the green ones). ':'None in the right spot yet. ')+'Tap Start over and try once more.';drawOrd(show);}
  else{Q.over=true;Q.tiles=q.o.slice();Q.sel=q.o.map(function(_,i){return i;});drawOrd();ordDone();grade(false);}
}
function ordDone(){[].forEach.call(document.querySelectorAll('[data-act=chkord],[data-act=clrord]'),function(b){b.style.display='none';});}
function report(how){
  Talk.stop();
  var q=Q.items[Q.i],el=document.getElementById('rep'),t=el.value.trim();
  if(how==='typed'&&t.split(/\s+/).length<6){document.getElementById('msg').textContent='Good start! Add a little more. Use a whole sentence and say why.';el.focus();return;}
  S.rep[q.id]={t:t,told:how==='told',d:new Date().toLocaleDateString('en-US',{month:'short',day:'numeric'})};
  var was=S.ok[q.id];if(!was){S.ok[q.id]=1;S.bones+=PTS.report;Q.earned+=PTS.report;}
  Q.res[Q.i]='ok';snd('yes');save();checkAwards();nextQ();
}
function nextQ(){Q.i++;if(Q.i<Q.items.length)ask();else results();}
function results(){
  hush();countPlay(true);var rb=(Q.again||'').split('/'),bk=rb[0]==='book'?byN(+rb[1]):null,stop=S.limit&&bk;
  var ok=Q.res.filter(function(r){return r==='ok'||r==='half';}).length,n=Q.items.length,miss=Q.res.filter(function(r){return r==='no';}).length;
  app.innerHTML='<div class="wrap">'+bar()+'<h2 style="font-size:24px;margin-bottom:10px">'+esc(Q.title)+'</h2>'+track()+'<div class="quiz"><div class="page"><h1>'+(miss?ok+' out of '+n+'!':(n===1?'Done!':'All '+n+' right!'))+'</h1><p class="sub">'+(Q.earned?'You earned '+Q.earned+' bones. ':'')+esc(mName())+' is now '+Math.round(frac()*100)+'% full.</p>'
   +(bk&&rb[2]==='1'&&r1Done(bk)&&!r2Done(bk)?'<p>'+(r2Wait(bk)?'Round 2 for this book opens '+sleeps(r2Wait(bk))+'. You’ll answer from memory!':'Round 2 for this book is open!')+'</p>':'')+(bk&&r2Done(bk)?'<p>This book has a gold ring now!</p>':'')
   +(miss?'<p>'+(miss===1?'One answer got':miss+' answers got')+' away. You can go back for '+(miss===1?'it':'them')+(S.limit&&!bk?' tomorrow.</p>':' any time.</p>')+(S.limit&&!bk?'':'<button class="go" data-act="again">Try the ones I missed</button>'):'')
   +'<button class="go'+(miss?' alt':'')+'" data-go="home">Back to the bookshelf</button>'+(!S.limit&&!miss&&(Q.again==='clues'||Q.again==='big'||Q.again==='poems')?'<button class="go alt" data-act="again">Play another round</button>':'')
   +'</div><div class="side">'+side('yay',stop&&!miss?FULL+' Want to go read a page of a real book?':'Good chewing!',true)+'</div></div></div>';window.scrollTo(0,0);
}

/* ---------- other pages ---------- */
function page(inner){app.innerHTML='<div class="wrap">'+bar()+'<div class="page">'+inner+'</div></div>';window.scrollTo(0,0);}
function stickerPage(){
  var s=stickers();
  function grid(l){return '<div class="stk">'+l.map(function(x){return '<div class="'+(x.ok?'got':'')+(x.gold?' gold':'')+'"><span class="disc" style="'+(x.ok?'background:'+x.c:'')+'">'+ICON(x.icon)+'</span><b>'+esc(x.n)+'</b>'+(x.gold?'<span>Gold ring!</span>':x.ok?'':'<span>'+x.how+'</span>')+'</div>';}).join('')+'</div>';}
  var n=s.books.concat(s.extra).filter(function(x){return x.ok;}).length;
  page('<h1>My stickers</h1><p class="sub">You have '+n+' of '+(s.books.length+s.extra.length)+'.</p>'+grid(s.extra)+'<h2 class="sec">One for every book</h2><p class="sub">Finish Round 2 to turn the ring gold.</p>'+grid(s.books));
}
function prizePage(){
  var tix=S.tix.filter(function(t){return !t.done;});
  page('<h1>Prize shop</h1><p class="sub">You have <b>'+S.bones+' bones</b> to spend. Spending bones never makes '+esc(mName())+' less full.</p>'
  +(tix.length?'<h2 class="sec" style="margin-top:0">Show these to Dad</h2>'+tix.map(function(t){return '<p class="tick">'+esc(t.n)+' <small>(earned '+esc(t.d)+')</small></p>';}).join(''):'')
  +'<h2 class="sec">Real prizes</h2>'+S.prizes.map(function(p,i){return '<div class="row"><div class="grow"><b>'+esc(p.n)+'</b><small>'+(S.bones>=p.p?'You can get this!':(p.p-S.bones)+' more bones to go')+'</small></div><button class="go" data-buy="'+i+'"'+(S.bones<p.p?' disabled':'')+'>'+p.p+' bones</button></div>';}).join('')
  +'<h2 class="sec">Stuff for '+esc(mName())+'</h2>'+WEAR.map(function(w){var o={};o[w.id]=1;return '<div class="row"><div class="thumb">'+monster('ask','',o)+'</div><div class="grow"><b>'+w.n+'</b></div>'+(S.own[w.id]?'<button class="go alt" data-wear="'+w.id+'">'+(S.wear[w.id]?'Take it off':'Put it on')+'</button>':'<button class="go" data-dress="'+w.id+'"'+(S.bones<w.p?' disabled':'')+'>'+w.p+' bones</button>')+'</div>';}).join(''));
}
function reportPage(){
  var l=BOOKS.filter(function(b){return S.rep[b.r.id];}),w2=BOOKS.filter(function(b){return S.w2[b.w[3].id];});
  page('<h1>My book reports</h1><p class="sub">'+(l.length?'By Max':'Nothing here yet. Pick a book and do the last question to write your first one.')+'</p>'
  +l.map(function(b){var r=S.rep[b.r.id];return '<div class="rep"><h3>'+b.n+'. '+esc(b.t)+'</h3><p>'+esc(b.r.q)+'</p>'+(r.t?'<q><b>'+esc(r.t)+'</b></q>':'')+(r.told?'<p><i>Told out loud to a grown-up on '+esc(r.d)+'.</i></p>':'')+'<button class="link" data-act="rewrite" data-n="'+b.n+'">Change my report</button></div>';}).join('')
  +(w2.length?'<h2 class="sec">Round 2 thinking</h2>'+w2.map(function(b){return '<div class="rep"><p>'+b.n+'. '+esc(b.w[3].q)+'</p><q><b>'+esc(S.w2[b.w[3].id])+'</b></q></div>';}).join(''):'')
  +(l.length||w2.length?'<button class="go" data-act="print">Print them</button>':''));
}
var gate=false;
function grownPage(){
  if(!gate){var a=12+Math.floor(Math.random()*8),b=6+Math.floor(Math.random()*4);page('<h1>For grown-ups</h1><p class="sub">What is '+a+' × '+b+'?</p><input class="fld" id="gate" inputmode="numeric" pattern="[0-9]*" data-v="'+a*b+'" aria-label="Answer"><br><button class="go" data-act="gate">Open</button><p class="hint" id="msg" role="status"></p>');return;}
  var pend=S.tix.map(function(t,i){return t.done?'':'<div class="row"><div class="grow"><b>'+esc(t.n)+'</b><small>Bought '+esc(t.d)+' for '+t.p+' bones</small></div><button class="go" data-given="'+i+'">Mark as given</button></div>';}).join('');
  var miss=Object.keys(S.miss).filter(function(i){return !S.ok[i]&&ALL[i]&&ALL[i].q;});
  page('<h1>For grown-ups</h1><p class="sub">Everything Max does is saved only in this browser, on this device.</p>'
  +'<h2 class="sec">Daily stopping point</h2><p>'+(S.limit?'On. After one book round and one extra (songs, poems, clues or Big Brain), '+esc(mName())+' says he’s full until tomorrow. It never cuts Max off in the middle.':'Off. Max can play as long as he likes.')+'</p>'+(S.limit?'<button class="go" data-act="more">Let him play more today</button>':'')+'<button class="go alt" data-act="limit">'+(S.limit?'Turn it off':'Turn it on')+'</button>'
  +'<h2 class="sec">Prizes to give</h2>'+(pend||'<p>None waiting.</p>')
  +'<h2 class="sec">Change the prizes</h2><p class="sub">Doing everything once earns up to '+maxBones()+' bones. Leave a name blank to remove that prize.</p><div id="ed">'+S.prizes.concat([{n:'',p:''}]).map(function(p){return '<div class="edit"><input value="'+esc(p.n)+'" placeholder="New prize" aria-label="Prize" maxlength="80"><input value="'+p.p+'" inputmode="numeric" placeholder="Bones" aria-label="Bones"></div>';}).join('')+'</div><button class="go" data-act="saveprizes">Save prizes</button><p class="hint" id="msg" role="status"></p>'
  +'<h2 class="sec">Worth talking about</h2>'+(miss.length?'<p>Questions Max has missed so far:</p>'+miss.map(function(i){var q=ALL[i];return '<div class="rep"><b>'+(q.book?'Book '+q.book.n+': ':'')+(q.v?esc(q.v.join(' ')):esc(q.q))+'</b><p>'+esc(q.o?q.o.join(', '):q.k==='write'?q.a:q.a[0])+'</p></div>';}).join(''):'<p>No missed questions right now.</p>')
  +'<h2 class="sec">Talking and singing</h2><p>He can say his book reports and Round 2 answers instead of typing, and the quiz listens to his songs. The browser turns his voice into words, which can mean sending the sound to Apple or Google. This site never saves it. On older devices it can only tell that he sang, not which words.</p><p class="sub">To make it pickier, type a few words from a song. He’ll need about a third of them.</p>'+SONGS.map(function(q){return '<p><b>'+esc(q.q)+'</b></p><input class="fld kw" data-kw="'+q.id+'" value="'+esc(S.kw[q.id]||'')+'" placeholder="Words to listen for" maxlength="200" aria-label="Words to listen for">';}).join('')+'<button class="go" data-act="savekw">Save words</button>'
  +'<h2 class="sec">Bonus bones</h2><p>For a great book report or a good talk about a book.</p><button class="go alt" data-act="bonus">Give 25 bones</button>'
  +'<h2 class="sec">Start over</h2><p>Erases points, stickers, reports and prizes on this device.</p><button class="go alt" data-act="reset">Erase everything</button>');
}
function maxBones(){var t=0;Object.keys(ALL).forEach(function(i){t+=PTS[ALL[i].k];});return t+BOOKS.length*PTS.finish;}

/* ---------- moving around ---------- */
function go(h){hush();if(location.hash==='#'+h)route();else location.hash=h;}
function route(){
  hush();
  var h=location.hash.slice(1)||'home',p=h.split('/');Q=null;
  if(p[0]!=='grown')gate=false;
  if(p[0]==='book'&&byN(+p[1])){
    var bk=byN(+p[1]),rd=p[2]||(r1Done(bk)?'':'1');
    if(!rd||(rd==='2'&&!r2Ready(bk)))bookMenu(bk);
    else if(!mayPlay('book',bk.n+'/'+rd))fullPage('book');
    else if(rd==='2')round2(bk.n);else bookQuiz(bk.n);
  }
  else if(/^(clues|big|songs|poems)$/.test(p[0])&&!mayPlay('ex',p[0]))fullPage('ex');
  else if(p[0]==='clues')start(pick(CLUES,7),'Which book?','clues');
  else if(p[0]==='big'){var l=BIG.filter(function(q){return !S.ok[q.id];});start((l.length?l:BIG).slice(0,6),'Big Brain','big');}
  else if(p[0]==='songs'){var s=SONGS.filter(function(q){return !S.ok[q.id];});start(s.length?s:SONGS.slice(),'Sing it!','songs');}
  else if(p[0]==='poems'){var o=POEMS.filter(function(q){return !S.ok[q.id];});start((o.length?o:POEMS).slice(0,8),'Poem time','poems');}
  else if(p[0]==='stickers')stickerPage();else if(p[0]==='prizes')prizePage();else if(p[0]==='reports')reportPage();else if(p[0]==='grown')grownPage();
  else {home();window.scrollTo(0,0);}
}
window.addEventListener('hashchange',route);
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.id==='gate')act('gate');if(e.key==='Enter'&&e.target.id==='mn')act('savename');if(e.key==='Enter'&&e.target.id==='wa')checkWrite();});
document.addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;var d=b.dataset;
  if(d.go){if(over.contains(b)){queue=[];nextPop();}snd('tap');go(d.go);}
  else if(d.ans!==undefined)answer(+d.ans);
  else if(d.tile!==undefined){if(Q.over)return;var t=+d.tile,p=Q.sel.indexOf(t);if(p>=0)Q.sel.splice(p,1);else Q.sel.push(t);snd('tap');drawOrd();document.getElementById('chk').disabled=Q.sel.length!==Q.tiles.length;}
  else if(d.buy!==undefined){var z=S.prizes[+d.buy];pop(ICON('gift','big')+'<h2>Spend '+z.p+' bones?</h2><p>'+esc(z.n)+'</p><button class="go" data-yes="'+d.buy+'">Yes, get it</button><button class="go alt" data-act="popok">Not yet</button>');}
  else if(d.yes!==undefined){var y=S.prizes[+d.yes];if(S.bones>=y.p){S.bones-=y.p;S.tix.push({n:y.n,p:y.p,d:new Date().toLocaleDateString('en-US',{month:'short',day:'numeric'})});save();nextPop();prizePage();pop(monster('yay')+'<h2>It’s yours!</h2><p>Go show Dad: <b>'+esc(y.n)+'</b></p>'+OKB,true);}}
  else if(d.dress){var w=WEAR.filter(function(x){return x.id===d.dress;})[0];if(S.bones>=w.p){S.bones-=w.p;S.own[w.id]=1;wearIt(w.id,true);save();snd('yes');prizePage();}}
  else if(d.wear){wearIt(d.wear,!S.wear[d.wear]);save();prizePage();}
  else if(d.given!==undefined){S.tix[+d.given].done=1;save();grownPage();}
  else if(d.pick!==undefined)pickWrite(+d.pick);
  else if(d.act)act(d.act,b);
});
function wearIt(i,on){if(on&&i==='crown')delete S.wear.party;if(on&&i==='party')delete S.wear.crown;if(on)S.wear[i]=1;else delete S.wear[i];}
function act(a,b){
  if(a==='popok')nextPop();
  else if(a==='talk')talk(b);
  else if(a==='chkw')checkWrite();
  else if(a==='stuck'){Q.step++;drawWrite();}
  else if(a==='meant')endWrite(true,false,true);
  else if(a==='whydone')whyDone();
  else if(a==='limit'){S.limit=!S.limit;save();grownPage();}
  else if(a==='more'){S.day={d:today()};save();b.textContent='Done. One more round is open.';b.disabled=true;}
  else if(a==='next')nextQ();
  else if(a==='skip'){Q.res[Q.i]='';nextQ();}
  else if(a==='again'){route();}
  else if(a==='mute'){S.mute=!S.mute;save();b.textContent=S.mute?'Sound is off':'Sound is on';b.setAttribute('aria-pressed',S.mute);}
  else if(a==='say'){var q=Q.items[Q.i],t=q.v?q.v.join(' ').replace('____','blank')+' … '+q.q:q.q;if(Q.opts&&q.a)t+=' … '+Q.opts.join('. … Or: ')+'.';speak(t);}
  else if(a==='saverep')report('typed');
  else if(a==='toldrep')report('told');
  else if(a==='sang')sangIt(Q.items[Q.i]);
  else if(a==='listen')listen();
  else if(a==='sungit')Sing.finish();
  else if(a==='savekw'){[].forEach.call(document.querySelectorAll('[data-kw]'),function(i){var v=i.value.trim();if(v)S.kw[i.dataset.kw]=v;else delete S.kw[i.dataset.kw];});save();b.textContent='Saved';}
  else if(a==='chkord')checkOrder();
  else if(a==='clrord'){Q.sel=[];document.getElementById('chk').disabled=true;document.getElementById('msg').textContent='';drawOrd();}
  else if(a==='name'){pop(monster('')+'<h2>What’s his name?</h2><input class="fld" id="mn" maxlength="14" value="'+esc(S.name)+'" aria-label="Monster name"><br><button class="go" data-act="savename">Save</button>');}
  else if(a==='savename'){S.name=document.getElementById('mn').value.trim();save();nextPop();home();}
  else if(a==='rewrite'){var bk=byN(+b.dataset.n);start([bk.r],'Book '+bk.n+': '+bk.t,'reports');}
  else if(a==='print')window.print();
  else if(a==='gate'){var g=document.getElementById('gate');if(+g.value===+g.dataset.v){gate=true;grownPage();}else document.getElementById('msg').textContent='That’s not it. Try again.';}
  else if(a==='saveprizes'){var out=[];[].forEach.call(document.querySelectorAll('#ed .edit'),function(r){var i=r.querySelectorAll('input'),n=i[0].value.trim(),p=Math.round(+i[1].value);if(n&&p>0)out.push({n:n,p:p});});out.sort(function(x,y){return x.p-y.p;});S.prizes=out;save();grownPage();document.getElementById('msg').textContent='Prizes saved.';}
  else if(a==='bonus'){bones(25);b.textContent='Given! Max has '+S.bones;}
  else if(a==='reset'){if(b.dataset.sure){try{localStorage.removeItem(KEY);localStorage.removeItem(KEY+'-spare');}catch(e){}location.hash='';location.reload();}else{b.dataset.sure=1;b.textContent='Tap again to erase it all';}}
}
S.rank=Math.max(S.rank,0);
route();
})();

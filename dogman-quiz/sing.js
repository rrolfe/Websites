/* Listens to a song and decides if it was close enough.
   1st choice: the browser's speech recognition, which gives us words to check.
   2nd choice (older iPads): the microphone's loudness, which only tells us he really sang.
   Nothing is recorded or saved here. */
var Sing=(function(){
  'use strict';
  var Rec=window.SpeechRecognition||window.webkitSpeechRecognition;
  var run=null,noWords=false;               /* noWords: recognition does not work on this device */
  function words(t){return t.toLowerCase().replace(/[’']/g,'').split(/[^a-z0-9]+/).filter(Boolean);}
  function near(a,b){                       /* same word, or one letter off for longer words */
    if(a===b)return true;if(b.length<4||Math.abs(a.length-b.length)>1)return false;
    var i=0,j=0,miss=0;
    while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue;}if(++miss>1)return false;if(a.length>b.length)i++;else if(a.length<b.length)j++;else{i++;j++;}}
    return miss+(a.length-i)+(b.length-j)<=1;
  }
  /* Generous on purpose: singing is hard for a computer to hear. tries = earlier misses on this song. */
  function judge(text,song,tries){
    var w=words(text),kw=song.kw||[],hits=kw.filter(function(k){return w.some(function(x){return near(x,k);});}).length;
    var need=song.need||1,ok;
    if(kw.length&&hits>=need&&w.length>=4)ok=true;
    else ok=w.length>=(song.loose?8:12)&&(song.loose||tries>=1);
    return {ok:ok,words:w.length,hits:hits};
  }
  function stop(){                          /* turn everything off without judging */
    var r=run;run=null;if(!r)return;
    clearInterval(r.timer);
    if(r.rec){r.rec.onend=r.rec.onresult=r.rec.onerror=null;try{r.rec.abort();}catch(e){}}
    if(r.stream)r.stream.getTracks().forEach(function(t){t.stop();});
    if(r.ctx)try{r.ctx.close();}catch(e){}
  }
  function finish(){
    var r=run;if(!r)return;
    var res=r.mode==='words'?judge(r.done+' '+r.live,r.song,r.tries):{ok:r.voiced>=6,secs:Math.round(r.voiced)};
    res.mode=r.mode;var cb=r.cb;stop();cb.end(res);
  }
  function fail(why){var r=run;if(!r)return;var cb=r.cb;stop();cb.fail(why);}
  function start(song,tries,cb){
    stop();var r=run={song:song,tries:tries,cb:cb,done:'',live:'',voiced:0,t0:Date.now(),last:Date.now()};
    if(Rec&&!noWords)byWords(r);else byLoudness(r);
  }
  function tick(r,passed,pct){
    r.cb.level(Math.min(100,pct));
    var now=Date.now();
    if((passed&&now-r.last>3000)||now-r.t0>60000)finish();
  }
  function byWords(r){
    r.mode='words';var rec=r.rec=new Rec(),alive=false;
    rec.lang='en-US';rec.continuous=true;rec.interimResults=true;
    rec.onstart=function(){if(run===r&&!alive){alive=true;r.cb.ready();}};
    rec.onresult=function(e){var f='',l='';for(var i=0;i<e.results.length;i++){if(e.results[i].isFinal)f+=' '+e.results[i][0].transcript;else l+=' '+e.results[i][0].transcript;}
      r.seg=f;r.live=(r.kept||'')+f+l;r.done='';r.last=Date.now();};
    rec.onerror=function(e){
      if(run!==r)return;
      if(e.error==='no-speech'||e.error==='aborted')return;
      if(e.error==='not-allowed'&&!alive&&!r.asked){r.asked=true;}
      noWords=true;r.rec.onend=null;try{rec.abort();}catch(x){}r.rec=null;clearInterval(r.timer);byLoudness(r);   /* fall back */
    };
    rec.onend=function(){if(run!==r)return;r.kept=r.live;try{rec.start();}catch(e){}};   /* phones stop early: carry on */
    try{rec.start();}catch(e){noWords=true;r.rec=null;byLoudness(r);return;}
    r.timer=setInterval(function(){if(run!==r)return;var j=judge(r.live,r.song,r.tries);tick(r,j.ok,j.ok?100:Math.min(90,j.words*9));},250);
  }
  function byLoudness(r){
    r.mode='sound';r.live='';
    var md=navigator.mediaDevices,AC=window.AudioContext||window.webkitAudioContext;
    if(!md||!md.getUserMedia||!AC){fail('none');return;}
    try{r.ctx=new AC();}catch(e){fail('none');return;}
    md.getUserMedia({audio:true}).then(function(st){
      if(run!==r){st.getTracks().forEach(function(t){t.stop();});return;}
      r.stream=st;if(r.ctx.state==='suspended')r.ctx.resume();
      var an=r.ctx.createAnalyser(),buf;an.fftSize=1024;buf=new Uint8Array(an.fftSize);r.ctx.createMediaStreamSource(st).connect(an);
      r.t0=r.last=Date.now();r.cb.ready();var prev=Date.now();
      r.timer=setInterval(function(){
        if(run!==r)return;an.getByteTimeDomainData(buf);var s=0,i,now=Date.now();for(i=0;i<buf.length;i++){var d=(buf[i]-128)/128;s+=d*d;}
        if(Math.sqrt(s/buf.length)>.03){r.voiced+=Math.min(.3,(now-prev)/1000);r.last=now;}prev=now;
        tick(r,r.voiced>=6,r.voiced/6*100);
      },100);
    },function(){if(run===r)fail('blocked');});
  }
  return {start:start,finish:finish,stop:stop,judge:judge,on:function(){return !!run;}};
})();

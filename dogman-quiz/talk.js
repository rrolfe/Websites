/* Voice to text for a text box. Nothing is recorded or saved here: the browser hands us words. */
var Talk=(function(){
  'use strict';
  var Rec=window.SpeechRecognition||window.webkitSpeechRecognition,run=null,broken=false;
  function stop(){var r=run;run=null;if(!r)return;r.rec.onend=r.rec.onresult=r.rec.onerror=null;try{r.rec.abort();}catch(e){}clearTimeout(r.quiet);r.cb.end();}
  /* cb.text(words so far), cb.ready(), cb.end(), cb.fail('none'|'blocked') */
  function start(cb,once){
    stop();if(!Rec||broken){cb.fail('none');return;}
    var rec=new Rec(),r=run={rec:rec,cb:cb,kept:'',now:'',up:false};
    rec.lang='en-US';rec.interimResults=true;rec.continuous=!once;
    rec.onstart=function(){if(run===r&&!r.up){r.up=true;cb.ready();}};
    rec.onresult=function(e){
      if(run!==r)return;var t='',fin=true;for(var i=0;i<e.results.length;i++){t+=(t?' ':'')+e.results[i][0].transcript.trim();if(!e.results[i].isFinal)fin=false;}
      r.now=t;cb.text((r.kept+' '+t).replace(/\s+/g,' ').trim());
      clearTimeout(r.quiet);r.quiet=setTimeout(function(){if(run===r)stop();},once?(fin?700:2200):12000);
    };
    rec.onerror=function(e){
      if(run!==r||e.error==='no-speech'||e.error==='aborted')return;
      run=null;clearTimeout(r.quiet);rec.onend=null;try{rec.abort();}catch(x){}
      var blocked=e.error==='not-allowed';if(!blocked&&e.error!=='network')broken=true;cb.end();cb.fail(blocked?'blocked':'none');
    };
    /* phones stop listening early: carry on until he taps Stop */
    rec.onend=function(){if(run!==r)return;r.kept=(r.kept+' '+r.now).trim();r.now='';if(once&&r.kept){stop();return;}try{rec.start();}catch(e){stop();}};
    r.quiet=setTimeout(function(){if(run===r)stop();},once?9000:20000);
    try{rec.start();}catch(e){run=null;clearTimeout(r.quiet);cb.end();cb.fail('none');}
  }
  return {start:start,stop:stop,on:function(){return !!run;},can:function(){return !!Rec&&!broken;}};
})();

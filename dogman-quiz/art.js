/* All drawings are original line art. */
var ICON = (function(){
  var s='stroke="#16130f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var P={
  hotdog:'<rect x="5" y="21" width="38" height="16" rx="8" fill="#e9b765" '+s+'/><rect x="2" y="16" width="44" height="12" rx="6" fill="#d6532f" '+s+'/><path d="M9 22l5-3 5 4 5-4 5 4 5-4 4 3" fill="none" stroke="#ffd21f" stroke-width="3" stroke-linecap="round"/><path d="M15 37v6M33 37v6" '+s+'/>',
  fish:'<path d="M34 24l11-9v18z" fill="#ffb02e" '+s+'/><ellipse cx="21" cy="24" rx="17" ry="12" fill="#ffb02e" '+s+'/><circle cx="13" cy="21" r="3" fill="#16130f"/><path d="M22 15v18M29 17v14" '+s+'/>',
  box:'<path d="M6 20h36v22H6z" fill="#d7a262" '+s+'/><path d="M6 20L2 12h18l4 8 4-8h18l-4 8" fill="#eec48b" '+s+'/><path d="M20 28c0-6 9-5 8 0-.5 3-4 2.500-4 6M24 38v.5" fill="none" '+s+'/>',
  clap:'<rect x="5" y="20" width="38" height="22" rx="2" fill="#fff" '+s+'/><path d="M4 12l37-7 2 9-38 7z" fill="#16130f" '+s+'/><path d="M13 11l5 7M23 9l5 7M33 7l5 7" stroke="#fff" stroke-width="4"/><path d="M20 26l9 5-9 5z" fill="#ffd21f" '+s+'/>',
  firefly:'<circle cx="24" cy="33" r="13" fill="#fff27a" opacity=".7"/><ellipse cx="24" cy="32" rx="7" ry="10" fill="#ffd21f" '+s+'/><circle cx="24" cy="18" r="6" fill="#4b3b2a" '+s+'/><path d="M18 24C6 14 4 24 6 29c4 3 9 1 12-1M30 24c12-10 14 0 12 5-4 3-9 1-12-1M21 13l-4-7M27 13l4-7" fill="none" '+s+'/>',
  ticket:'<path d="M4 14h40v7a4 4 0 000 8v7H4v-7a4 4 0 000-8z" fill="#ffd21f" '+s+'/><path d="M32 15v20" stroke="#16130f" stroke-width="3" stroke-dasharray="3 5"/><path d="M12 21h12M12 29h9" '+s+'/>',
  ball:'<circle cx="24" cy="24" r="19" fill="#cdea3a" '+s+'/><path d="M10 11c9 7 9 19 0 26M38 11c-9 7-9 19 0 26" fill="none" stroke="#fff" stroke-width="4"/>',
  tadpole:'<path d="M28 26c8 2 10 8 16 4-2 9-13 10-20 6" fill="#58c26a" '+s+'/><circle cx="18" cy="24" r="14" fill="#58c26a" '+s+'/><circle cx="13" cy="21" r="4" fill="#fff" '+s+'/><circle cx="24" cy="21" r="4" fill="#fff" '+s+'/><path d="M13 30c3 3 8 3 11 0" fill="none" '+s+'/>',
  bag:'<path d="M10 10l4 4 5-4 5 4 5-4 5 4 4-4v34H10z" fill="#d7a262" '+s+'/><circle cx="19" cy="25" r="2.500" fill="#16130f"/><circle cx="30" cy="25" r="2.500" fill="#16130f"/><path d="M16 33l4 3 4-3 4 3 4-3" fill="none" '+s+'/>',
  cone:'<path d="M4 10h40L31 40H17z" fill="#fff" '+s+'/><ellipse cx="24" cy="10" rx="20" ry="6" fill="#dfeaf0" '+s+'/><path d="M19 40h10" '+s+'/>',
  sub:'<path d="M18 16V6h8v10" fill="#ffd21f" '+s+'/><ellipse cx="22" cy="28" rx="19" ry="12" fill="#ffd21f" '+s+'/><circle cx="14" cy="28" r="4" fill="#bfeaff" '+s+'/><circle cx="27" cy="28" r="4" fill="#bfeaff" '+s+'/><path d="M41 28h4M45 20v16" '+s+'/>',
  tomato:'<circle cx="24" cy="28" r="17" fill="#ff5a3c" '+s+'/><path d="M24 14l-9 2 5-5-1-5 5 4 5-4-1 5 5 5z" fill="#36b34a" '+s+'/>',
  cupcake:'<path d="M10 26h28l-5 18H15z" fill="#7fd0f0" '+s+'/><path d="M19 28l2 14M29 28l-2 14" '+s+'/><path d="M8 26c-4-8 5-9 6-12 2-8 18-8 20 0 1 3 10 4 6 12z" fill="#ff9ecb" '+s+'/><path d="M18 17l3 2M29 14l2 3M24 21h3" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  heart:'<path d="M24 42C2 27 4 10 15 9c5 0 8 4 9 7 1-3 4-7 9-7 11 1 13 18-9 33z" fill="#ff6fa3" '+s+'/><path d="M13 17c-2 1-3 4-2 7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  hourglass:'<path d="M12 6h24c0 10-8 13-8 18s8 8 8 18H12c0-10 8-13 8-18S12 16 12 6z" fill="#dff4ff" '+s+'/><path d="M9 6h30M9 42h30" '+s+'/><path d="M17 14h14l-7 8zM15 40c2-6 6-8 9-8s7 2 9 8z" fill="#ff9ecb"/><path d="M21 36l1 1M27 36l1-1M24 28v2" stroke="#4a53c9" stroke-width="3" stroke-linecap="round"/>',
  search:'<circle cx="20" cy="20" r="14" fill="#bfeaff" '+s+'/><path d="M31 31l12 12" stroke="#16130f" stroke-width="7" stroke-linecap="round"/><path d="M12 18c1-4 4-6 8-6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  brain:'<path d="M23 8c-7-5-13 1-12 6-7 1-8 9-4 13-3 7 4 12 9 10 2 5 7 4 7 1zM25 8c7-5 13 1 12 6 7 1 8 9 4 13 3 7-4 12-9 10-2 5-7 4-7 1z" fill="#ff9ecb" '+s+'/><path d="M13 18c3 0 5 2 5 4M35 18c-3 0-5 2-5 4M13 30c2-1 4-1 5 1M35 30c-2-1-4-1-5 1" fill="none" '+s+'/>',
  mic:'<rect x="16" y="4" width="16" height="25" rx="8" fill="#ff5a3c" '+s+'/><path d="M9 21c0 20 30 20 30 0M24 36v8M16 44h16" fill="none" '+s+'/>',
  pencil:'<path d="M8 40l3-11L34 6l8 8-23 23z" fill="#ffd21f" '+s+'/><path d="M8 40l3-11 8 8zM29 11l8 8" fill="#f6dcb5" '+s+'/>',
  rose:'<path d="M24 26v18M24 37c-8 1-12-3-12-8 7 0 11 3 12 8zM24 41c7 0 11-3 11-8-6 0-10 3-11 8z" fill="#36b34a" '+s+'/><path d="M11 9c4 2 6-5 13-5s9 7 13 5c1 11-4 19-13 19S10 20 11 9z" fill="#f0432b" '+s+'/><path d="M17 13c2 6 12 6 14 0M19 20c3 2 7 2 10 0" fill="none" '+s+'/>',
  star:'<path d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z" fill="#ffd21f" '+s+'/>',
  flame:'<path d="M25 3c2 9 14 14 12 28-1 8-8 14-14 14S10 39 10 31c0-7 5-9 6-15 4 2 5 5 5 8 4-5 6-13 4-21z" fill="#ff7a1f" '+s+'/><path d="M24 41c-8-1-6-9 0-14 5 5 7 13 0 14z" fill="#ffd21f"/>',
  gift:'<path d="M7 20h34v24H7z" fill="#36b34a" '+s+'/><path d="M4 13h40v9H4z" fill="#58d06c" '+s+'/><path d="M21 13h6v31h-6z" fill="#ffd21f" '+s+'/><path d="M24 13C12 12 13 2 19 4c4 2 5 9 5 9s1-7 5-9c6-2 7 8-5 9z" fill="#ffd21f" '+s+'/>',
  bone:'<path d="M12 17c-7-3-11 5-5 8-3 6 5 10 8 4l17-9c6 3 12-4 6-8 2-7-7-9-9-3z" transform="translate(1 3)" fill="#fff" '+s+'/>'
  };
  return function(n,cls){return '<svg class="ic '+(cls||'')+'" viewBox="0 0 48 48" aria-hidden="true">'+(P[n]||P.star)+'</svg>';};
})();

/* The book-eating monster. bands = [{c:color,f:fraction}], total fraction 0..1 */
function monsterSVG(o){
  var s='stroke="#16130f" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"';
  var body='M200 62C292 62 322 128 326 205C331 290 394 372 366 448C350 504 50 504 34 448C6 372 69 290 74 205C78 128 108 62 200 62Z';
  var top=58,bot=498,H=bot-top,sum=0,levels=[],i;
  for(i=0;i<o.bands.length;i++){ if(o.bands[i].f>0){ sum+=o.bands[i].f; levels.push({c:o.bands[i].c,y:bot-H*sum}); } }
  var fill='';
  for(i=levels.length-1;i>=0;i--){ var y=levels[i].y, amp=sum>=.995&&i===levels.length-1?0:5;
    fill+='<path fill="'+levels[i].c+'" d="M0 '+y+'q25 '+(-amp)+' 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0V520H0z"/>'; }
  var p=sum, w=o.wear||{}, asleep=p<=0&&!o.mood, mood=o.mood;
  var id='m'+Math.floor(Math.random()*1e6);
  function eye(cx,cy,r){
    if(asleep||mood==='oops') return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="#fff" '+s+'/>'+(asleep?'<path d="M'+(cx-r+8)+' '+(cy+2)+'q'+(r-8)+' 12 '+(2*r-16)+' 0" fill="none" '+s+'/>':'<circle cx="'+cx+'" cy="'+(cy+r*.35)+'" r="'+(r*.32)+'" fill="#16130f"/>');
    if(mood==='yay') return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="#fff" '+s+'/><path d="M'+(cx-r+9)+' '+(cy+5)+'q'+(r-9)+' -20 '+(2*r-18)+' 0" fill="none" '+s+'/>';
    return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="#fff" '+s+'/><circle cx="'+(cx+r*.2)+'" cy="'+(cy+2)+'" r="'+(r*.42)+'" fill="#16130f"/><circle cx="'+(cx+r*.34)+'" cy="'+(cy-r*.16)+'" r="'+(r*.13)+'" fill="#fff"/>';
  }
  var mouth;
  if(asleep) mouth='<path d="M176 236q24 14 48 0" fill="none" '+s+'/>';
  else if(mood==='oops') mouth='<path d="M150 252q14-16 28 0t28 0t28 0t16 0" fill="none" '+s+'/>';
  else if(mood==='yay'||p>=.4) mouth='<path d="M124 216q76 22 152 0q-6 82-76 82t-76-82z" fill="#7c1c2e" '+s+'/><path d="M152 223l4 24 22-2 1-19zM222 226l3 20 20 0 3-23z" fill="#fff" '+s+'/><path d="M160 279q40-30 80 0q-18 19-40 19t-40-19z" fill="#ff8fb3"/><path d="M124 216q76 22 152 0q-6 82-76 82t-76-82z" fill="none" '+s+'/>';
  else mouth='<path d="M138 226q62 46 124 0" fill="none" '+s+'/><path d="M160 239l4 19 18-1 1-12" fill="#fff" '+s+'/>';
  var arms=mood==='yay'
    ?'<path d="M58 262C22 238 10 196 20 158M342 262C378 238 390 196 380 158" fill="none" stroke="#16130f" stroke-width="40" stroke-linecap="round"/><path d="M58 262C22 238 10 196 20 158M342 262C378 238 390 196 380 158" fill="none" stroke="'+(o.skin||'#c9b6f5')+'" stroke-width="26" stroke-linecap="round"/>'
    :'<path d="M66 262C24 286 4 326 12 366M334 262C376 286 396 326 388 366" fill="none" stroke="#16130f" stroke-width="40" stroke-linecap="round"/><path d="M66 262C24 286 4 326 12 366M334 262C376 286 396 326 388 366" fill="none" stroke="'+(o.skin||'#c9b6f5')+'" stroke-width="26" stroke-linecap="round"/>';
  var wear='';
  if(w.shades) wear+='<path d="M96 128h208l-6 40q-10 22-44 20-34 0-42-34h-24q-8 34-42 34-34 2-44-20z" fill="#16130f" '+s+'/><path d="M118 142l24 30M232 142l24 30" stroke="#fff" stroke-width="7" stroke-linecap="round"/>';
  if(w.bow) wear+='<path d="M200 330l-52-28v56zM200 330l52-28v56z" fill="#f0432b" '+s+'/><circle cx="200" cy="330" r="14" fill="#ffd21f" '+s+'/>';
  if(w.party) wear+='<path d="M156 74L206-28l42 100q-46 20-92 2z" fill="#36b34a" '+s+'/><path d="M170 44l64 4M184 14l40 6" stroke="#ffd21f" stroke-width="9"/><circle cx="206" cy="-28" r="15" fill="#f0432b" '+s+'/>';
  if(w.crown) wear+='<path d="M136 74L122 4l42 30 36-46 36 46 42-30-14 70q-64 20-128 0z" fill="#ffd21f" '+s+'/><circle cx="200" cy="50" r="10" fill="#f0432b" '+s+'/>';
  var board=w.board?'<path d="M40 528q14 14 34 14h252q20 0 34-14" fill="none" stroke="#16130f" stroke-width="24" stroke-linecap="round"/><path d="M40 528q14 14 34 14h252q20 0 34-14" fill="none" stroke="#f0432b" stroke-width="11" stroke-linecap="round"/><circle cx="110" cy="566" r="15" fill="#ffd21f" '+s+'/><circle cx="290" cy="566" r="15" fill="#ffd21f" '+s+'/>':'';
  return '<svg class="monster '+(o.cls||'')+'" viewBox="-12 -50 424 640" role="img" aria-label="'+(o.label||'Monster')+'"><defs><clipPath id="'+id+'"><path d="'+body+'"/></clipPath></defs>'
   +'<path d="M116 92C84 66 80 32 98 10C108 42 128 52 152 66zM284 92C316 66 320 32 302 10C292 42 272 52 248 66z" fill="#fff1c9" '+s+'/>'
   +board+'<path d="M96 486c-34 4-46 44-14 46h82c18-2 12-40-12-46zM304 486c34 4 46 44 14 46h-82c-18-2-12-40 12-46z" fill="'+(o.skin||'#c9b6f5')+'" '+s+'/>'
   +arms+'<path d="'+body+'" fill="#fff"/><g clip-path="url(#'+id+')"><g stroke="#cfe0e8" stroke-width="4"><path d="M0 130H400M0 175H400M0 220H400M0 265H400M0 310H400M0 355H400M0 400H400M0 445H400"/></g>'+fill+'</g>'
   +'<path d="'+body+'" fill="none" '+s+'/>'
   +eye(148,150,32)+eye(252,150,32)+eye(200,112,22)+mouth+wear+'</svg>';
}

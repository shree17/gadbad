(function(){
  'use strict';
  var THEMES=window.GADBAD_THEMES, STRINGS=window.GADBAD_STRINGS;
  var KEY='gadbad-v4', SEEN='gadbad-seen';
  var SITE='https://shree17.github.io/gadbad/';
  var LAUNCH=Date.UTC(2026,11,7); // puzzle #1
  var DIST_MAX=12;                // longest game shown in the distribution chart
  // Rules by puzzle number. Past days keep the rules they were played with so
  // old saved games still load. Practice (day 0) uses the current rules.
  //   #1: 5 items, 10 swaps   #2–#7: 6 items, 12 swaps   #8 on: 5 items, 10 swaps
  function rulesFor(day){return day>=2&&day<=7?{n:6,max:12}:{n:5,max:10}}
  // Days whose rules changed partway through the day: {day: item count before}.
  // Anyone who played the old version that day gets a fresh go, and that result
  // is taken back out of their stats so it isn't counted twice.
  var SWITCHED={2:5,8:6};
  function resetSwitchedDay(s,day){
    var td=s.today;
    if(!SWITCHED[day]||!td||td.day!==day||!td.cur||td.cur.length!==SWITCHED[day])return false;
    if(td.status==='won'){
      var old=s.streak;
      s.played=Math.max(0,s.played-1);s.wins=Math.max(0,s.wins-1);
      if(s.dist[td.seq.length])s.dist[td.seq.length]--;
      if(s.lastWin===day){s.streak=Math.max(0,old-1);s.lastWin=s.streak>0?day-1:0;if(s.best===old&&old>s.streak)s.best=Math.max(s.streak,old-1)}
    }else if(td.status==='lost'){
      s.played=Math.max(0,s.played-1);s.fails=Math.max(0,(s.fails||0)-1);
      // The loss zeroed the streak and the old value wasn't saved. If they won
      // yesterday, the best guess is their best streak (capped to the days possible).
      s.streak=s.lastWin===day-1?Math.max(1,Math.min(s.best,day-1)):0;
    }
    s.today=null;return true;
  }
  var $=function(id){return document.getElementById(id)};

  if(location.hash==='#reset'){try{localStorage.removeItem(KEY);localStorage.removeItem(SEEN)}catch(e){}history.replaceState(null,'',location.pathname+location.search)}

  /* ---------- language ---------- */
  var lang=(function(){
    var q=(new URLSearchParams(location.search).get('lang')||'').toLowerCase();
    if(q&&STRINGS[q])return q;
    var list=navigator.languages||[navigator.language||'en'];
    for(var i=0;i<list.length;i++){var b=String(list[i]).toLowerCase().split('-')[0];if(STRINGS[b])return b}
    return 'en';
  })();
  document.documentElement.lang=lang;
  var S=STRINGS[lang],EN=STRINGS.en;
  function t(k,v){var s=(S[k]!=null?S[k]:EN[k]);if(s==null)return k;if(v)for(var p in v)s=s.split('{'+p+'}').join(v[p]);return s}
  function applyText(root){
    root.querySelectorAll('[data-i18n]').forEach(function(el){el.textContent=t(el.getAttribute('data-i18n'),{max:MAX,total:N})});
    root.querySelectorAll('[data-i18n-label]').forEach(function(el){el.setAttribute('aria-label',t(el.getAttribute('data-i18n-label')))});
  }
  function themeName(th){var o=S.themes&&S.themes[th.id];return(o&&o.name)||th.name}
  function itemName(th,i){var o=S.themes&&S.themes[th.id];return(o&&o.items&&o.items[i])||th.items[i][1]}

  /* ---------- helpers ---------- */
  function dayNumber(){var d=new Date();return Math.max(1,Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-LAUNCH)/864e5)+1)}
  function themeFor(day){return THEMES[(day-1)%THEMES.length]}
  function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var x=a;x=Math.imul(x^(x>>>15),x|1);x^=x+Math.imul(x^(x>>>7),x|61);return((x^(x>>>14))>>>0)/4294967296}}
  function shuffle(a,r){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1));var x=a[i];a[i]=a[j];a[j]=x}return a}
  function same(a,b){for(var i=0;i<a.length;i++)if(a[i]!==b[i])return false;return true}
  function range(n){var a=[];for(var i=0;i<n;i++)a.push(i);return a}
  function blank(){return {played:0,wins:0,streak:0,best:0,lastWin:0,dist:range(DIST_MAX+1).map(function(){return 0}),fails:0,today:null}}
  function loadStats(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.dist)return s}catch(e){}return blank()}
  function saveStats(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
  function liveStreak(s){return s.lastWin>=dayNumber()-1?s.streak:0}
  function retrigger(el,cls){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
  // Same bands as the original 10-swap game (5/7/9), scaled to the swap limit.
  function rating(n){return n<=Math.floor(MAX*.5)?['🏆',t('r_genius')]:n<=Math.floor(MAX*.7)?['🔥',t('r_great')]:n<=Math.floor(MAX*.9)?['👍',t('r_good')]:['😅',t('r_phew')]}

  /* ---------- state ---------- */
  var N=5,MAX=10,theme,startScore=0,secret,cur,sel=null,over=false,seq=[],practice=false,els=[],dayNum=1,status='play';
  function score(){var c=0;for(var i=0;i<N;i++)if(cur[i]===secret[i])c++;return c}

  function build(){
    var st=$('stage');st.innerHTML='';els=[];st.classList.remove('celebrate','shake');
    st.style.setProperty('--n',N);
    for(var id=0;id<N;id++){
      var w=document.createElement('div');w.className='item';
      var b=document.createElement('button');b.type='button';
      var e=document.createElement('span');e.className='e';e.textContent=theme.items[id][0];e.setAttribute('aria-hidden','true');
      var n=document.createElement('span');n.className='n';n.textContent=itemName(theme,id);
      b.appendChild(e);b.appendChild(n);
      (function(i){b.onclick=function(){pick(i)}})(id);
      w.appendChild(b);st.appendChild(w);els[id]=w;
    }
    fitNames();
    var p=$('pips');p.innerHTML='';
    for(var k=0;k<N;k++){var pp=document.createElement('span');pp.className='pip';p.appendChild(pp)}
  }
  // Shrink long names (e.g. "Basketball") to fit narrow tiles instead of breaking them.
  function fitNames(){
    document.querySelectorAll('#stage .n').forEach(function(n){
      n.style.fontSize='';var size=parseFloat(getComputedStyle(n).fontSize),room=n.parentNode.clientWidth-4;
      while(n.scrollWidth>room&&size>7.5){size-=.5;n.style.fontSize=size+'px'}
    });
  }
  var fitTimer;window.addEventListener('resize',function(){clearTimeout(fitTimer);fitTimer=setTimeout(fitNames,150)});
  function place(){
    for(var s=0;s<N;s++){
      var el=els[cur[s]];el.style.transform='translateX('+(s*100)+'%)';el.classList.toggle('sel',sel===s);
      el.firstChild.setAttribute('aria-pressed',sel===s?'true':'false');
      el.firstChild.setAttribute('aria-label',itemName(theme,cur[s])+', '+(s+1)+'/'+N);
    }
  }

  function newRound(prac){
    practice=prac;dayNum=dayNumber();
    var rules=rulesFor(prac?0:dayNum);N=rules.n;MAX=rules.max;
    applyText($('help'));showRules();
    var r;
    if(prac){r=Math.random;theme=THEMES[Math.floor(Math.random()*THEMES.length)]}
    else{r=rng(dayNum*2654435761+12345);theme=themeFor(dayNum)}
    var ids=range(N);
    secret=shuffle(ids,r);
    do{cur=shuffle(ids,r)}while(same(cur,secret));
    startScore=score();seq=[];sel=null;over=false;status='play';
    if(!prac){
      var st=loadStats();
      if(resetSwitchedDay(st,dayNum))saveStats(st);
      var td=st.today;
      if(td&&td.day===dayNum&&td.cur&&td.cur.length===N){cur=td.cur.slice();seq=td.seq.slice();startScore=td.s0;status=td.status}
    }
    $('board').classList.remove('won');
    $('done').classList.remove('show');
    closeModal('results',true);
    build();place();feedback(seq.length?undefined:null);dots();header();
    $('practice').textContent=prac?t('backToDaily'):t('practice');
    if(status!=='play')finish(status,true);
  }
  function header(){
    var th=$('theme');th.textContent='';
    th.appendChild(document.createTextNode((practice?t('practiceSet'):t('todaySet'))+': '));
    var b=document.createElement('b');b.textContent=theme.icon+' '+themeName(theme);th.appendChild(b);
    if(practice){$('tag').textContent=t('practiceTag');return}
    var sk=liveStreak(loadStats());
    $('tag').textContent='#'+dayNum+(sk>0?'  🔥 '+sk:'');
  }
  function saveToday(){
    if(practice)return;
    var s=loadStats();
    s.today={day:dayNum,theme:theme.id,cur:cur.slice(),seq:seq.slice(),s0:startScore,status:status};
    saveStats(s);
  }
  function pick(id){
    if(over)return;
    var s=cur.indexOf(id);
    if(sel===null){sel=s;place();hint(t('hintPicked',{item:itemName(theme,id)}));return}
    if(sel===s){sel=null;place();hint(t('hintStart'));return}
    var a=sel,b=s,before=score();sel=null;
    var x=cur[a];cur[a]=cur[b];cur[b]=x;
    var c=score();seq.push(c);
    place();feedback(c-before);dots();floatDelta(a,b,c-before);
    retrigger($('stat'),'pulse');
    if(c===N)finish('won',false);
    else if(seq.length>=MAX)finish('lost',false);
    else saveToday();
  }
  function floatDelta(a,b,d){
    var el=document.createElement('div');
    el.className='pop '+(d>0?'up':d<0?'down':'flat');
    el.textContent=d>0?'+'+d:d<0?'−'+(-d):'0';
    el.style.left=(((a+b)/2+.5)*100/N)+'%';
    $('stage').appendChild(el);
    setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el)},950);
  }
  function feedback(d){
    var c=score();
    var ps=$('pips').children;for(var i=0;i<ps.length;i++)ps[i].classList.toggle('on',i<c);
    $('stat').textContent=c===N?t('allRight',{total:N}):t('nRight',{n:c,total:N});
    var ch=$('dchip');
    if(d===null||d===undefined){ch.textContent='';ch.className='dchip';hint(t('hintStart'))}
    else{
      ch.textContent=d>0?'▲ +'+d:d<0?'▼ −'+(-d):'= 0';ch.className='dchip '+(d>0?'up':d<0?'down':'');
      hint(d>0?t('hintUp',{d:d}):d<0?t('hintDown',{d:-d}):t('hintSame'));
    }
  }
  function hint(msg){$('hint').textContent=msg}
  function showRules(){
    $('rgoal').textContent=t('rulesGoal',{total:N});
    $('rhow').textContent=t('rulesHow',{max:MAX});
  }
  function dots(){
    var box=$('sdots');box.innerHTML='';
    for(var i=0;i<MAX;i++){
      var el=document.createElement('span');el.className='sd';
      if(i<seq.length){
        var c=seq[i],bef=i===0?startScore:seq[i-1];
        el.classList.add('f');
        if(c>bef)el.classList.add('up');else if(c<bef)el.classList.add('down');
      }
      box.appendChild(el);
    }
    $('left').textContent=t('swapsLeft',{n:MAX-seq.length});
  }
  function shareText(){
    var won=status==='won',sq='',prev=startScore;
    seq.forEach(function(c){sq+=c>prev?'🟩':c<prev?'🟧':'⬜';prev=c});
    var head='Gadbad '+(practice?'('+t('practiceTag').toLowerCase()+')':'#'+dayNum)+' '+theme.icon+' '+(won?seq.length:'X')+'/'+MAX+(won?' · '+rating(seq.length)[1]:'');
    return head+'\n'+sq+'\n'+SITE;
  }

  /* ---------- results window (Wordle-style) ---------- */
  function renderStats(){
    var s=loadStats(),box=$('resstats'),q=function(k){return box.querySelector('[data-k="'+k+'"]')};
    q('played').textContent=s.played;
    q('win').textContent=s.played?Math.round(s.wins/s.played*100):0;
    q('streak').textContent=liveStreak(s);q('best').textContent=s.best;
    $('nostats').style.display=s.played?'none':'';
    var td=s.today&&s.today.day===dayNumber()&&s.today.status!=='play'?s.today:null;
    var rows=[];for(var k=1;k<=DIST_MAX;k++)rows.push({label:String(k),v:s.dist[k]||0,today:td&&td.status==='won'&&td.seq.length===k});
    rows.push({label:'X',v:s.fails||0,today:td&&td.status==='lost'});
    // Hide the 1–3 swap rows until someone actually solves that fast.
    while(rows.length>8&&rows[0].v===0&&!rows[0].today&&Number(rows[0].label)<4)rows.shift();
    var mx=Math.max.apply(null,rows.map(function(r){return r.v}).concat([1]));
    var dist=$('dist');dist.innerHTML='';
    rows.forEach(function(r){
      var row=document.createElement('div');row.className='drow';
      var lb=document.createElement('span');lb.className='dl';lb.textContent=r.label;
      var bar=document.createElement('span');bar.className='db'+(r.today?' today':'');
      bar.style.width='calc(28px + '+(r.v/mx*100)+'% - '+(r.v/mx*28)+'px)';bar.textContent=r.v;
      row.appendChild(lb);row.appendChild(bar);dist.appendChild(row);
    });
  }
  function fillResults(){
    var finished=status!=='play';
    $('reshead').style.display=finished?'':'none';
    $('resfoot').style.display=finished||!practice?'':'none';
    $('resfoot').querySelector('.sharebtn').style.display=finished?'':'none';
    $('resfoot').querySelector('.next').style.display=practice?'none':'';
    if(finished){
      var won=status==='won',rt=rating(seq.length);
      $('rbadge').textContent=won?rt[0]:'🙈';
      $('restitle').textContent=won?rt[1]+'!':t('lostTitle');
      $('rsub').textContent=won?(seq.length===1?t('solvedIn1'):t('solvedInN',{n:seq.length})):t('lostSub');
      var rv=$('reveal');rv.innerHTML='';
      if(!won)secret.forEach(function(id){var sp=document.createElement('span');sp.textContent=theme.items[id][0];sp.title=itemName(theme,id);rv.appendChild(sp)});
    }
    renderStats();
    tick();
  }
  function openResults(){fillResults();openModal('results','resclose')}

  function finish(st,restored){
    over=true;sel=null;status=st;place();hint('');
    var won=st==='won';
    if(!practice&&!restored){
      var s=loadStats();
      s.played++;
      if(won){s.wins++;s.streak=(s.lastWin===dayNum-1)?s.streak+1:1;s.lastWin=dayNum;s.best=Math.max(s.best,s.streak);s.dist[seq.length]=(s.dist[seq.length]||0)+1}
      else{s.streak=0;s.fails=(s.fails||0)+1}
      saveStats(s);
    }
    if(!practice)saveToday();
    header();
    if(!won){
      $('stat').textContent=t('outOfSwaps');$('dchip').textContent='';
      setTimeout(function(){cur=secret.slice();place();var ps=$('pips').children;for(var i=0;i<ps.length;i++)ps[i].classList.add('on')},restored?0:800);
    }else $('board').classList.add('won');
    var rt=rating(seq.length);
    $('dline').textContent=won?rt[0]+' '+(seq.length===1?t('solvedIn1'):t('solvedInN',{n:seq.length})):'🙈 '+t('outOfSwaps');
    $('dnext').style.display=practice?'none':'';
    $('done').classList.add('show');
    if(!restored){
      if(won)celebrate();else retrigger($('stage'),'shake');
      setTimeout(openResults,won?1600:1400);
    }
  }
  function celebrate(){
    var stg=$('stage');stg.classList.add('celebrate');
    for(var s=0;s<N;s++)els[cur[s]].firstChild.style.animationDelay=(s*90)+'ms';
    setTimeout(function(){stg.classList.remove('celebrate')},1600);
    try{if(navigator.vibrate&&navigator.userActivation&&navigator.userActivation.hasBeenActive)navigator.vibrate([40,40,80])}catch(e){}
    rain();
  }
  function rain(){
    if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    var c=$('fx'),w=c.width=window.innerWidth,h=c.height=window.innerHeight,x=c.getContext('2d'),ps=[],i;
    for(i=0;i<46;i++)ps.push({x:Math.random()*w,y:-30-Math.random()*h*.6,vx:(Math.random()-.5)*1.5,vy:2+Math.random()*3,r:Math.random()*6,vr:(Math.random()-.5)*.12,e:theme.items[i%N][0],s:24+Math.random()*16});
    var t0=null;
    function f(ts){
      if(t0===null)t0=ts;
      x.clearRect(0,0,w,h);
      ps.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.font=p.s+'px serif';x.fillText(p.e,0,0);x.restore()});
      if(ts-t0<3500)requestAnimationFrame(f);else x.clearRect(0,0,w,h);
    }
    requestAnimationFrame(f);
  }
  function countdown(){
    var n=new Date(),m=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1),ms=m-n;
    if(ms<=0)return t('refresh');
    var sec=Math.floor(ms/1000),h=Math.floor(sec/3600),mi=Math.floor(sec%3600/60),s=sec%60,p=function(v){return(v<10?'0':'')+v};
    return p(h)+':'+p(mi)+':'+p(s);
  }
  function tick(){
    if(!practice&&dayNumber()!==dayNum&&!document.querySelector('.modal.show')){newRound(false);return}
    var txt=countdown();
    document.querySelectorAll('.countdown').forEach(function(el){el.textContent=txt});
  }

  /* ---------- modals ---------- */
  var lastFocus=null;
  function openModal(id,focusId){lastFocus=document.activeElement;$(id).classList.add('show');var f=$(focusId);if(f)f.focus({preventScroll:true})}
  function closeModal(id,quiet){
    if(!$(id).classList.contains('show'))return;
    $(id).classList.remove('show');
    if(id==='help'){try{localStorage.setItem(SEEN,'1')}catch(e){}}
    if(!quiet&&lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true});
  }
  $('helpbtn').onclick=function(){openModal('help','helpok')};
  $('helpok').onclick=function(){closeModal('help')};
  $('statsbtn').onclick=openResults;
  $('seeresults').onclick=openResults;
  $('resclose').onclick=function(){closeModal('results')};
  ['help','results'].forEach(function(id){$(id).addEventListener('click',function(e){if(e.target===$(id))closeModal(id)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')['help','results'].forEach(function(id){closeModal(id)})});

  /* ---------- sharing: one button, like Wordle ---------- */
  var toastTimer;
  function toast(msg){var el=$('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(function(){el.classList.remove('show')},2200)}
  function copyText(txt){
    function legacy(){
      var ta=document.createElement('textarea');ta.value=txt;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;left:0;opacity:0';
      document.body.appendChild(ta);ta.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}ta.remove();
      toast(ok?t('copied'):t('copyFail'));
    }
    if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(txt).then(function(){toast(t('copied'))},legacy);
    else legacy();
  }
  // Phones and tablets get the system share sheet (WhatsApp, Messages, etc.).
  // Computers copy the result to the clipboard, as Wordle does.
  var useSheet=!!navigator.share&&window.matchMedia&&window.matchMedia('(pointer:coarse)').matches;
  function share(){
    var txt=shareText();
    if(useSheet)navigator.share({text:txt}).catch(function(err){if(!err||err.name!=='AbortError')copyText(txt)});
    else copyText(txt);
  }
  document.querySelectorAll('.sharebtn').forEach(function(b){b.onclick=share});

  $('practice').onclick=function(){newRound(!practice);window.scrollTo({top:0,behavior:'smooth'})};
  document.addEventListener('visibilitychange',function(){if(!document.hidden)tick()});

  /* ---------- start ---------- */
  applyText(document);
  newRound(false);tick();setInterval(tick,1000);
  var seen=false;try{seen=!!localStorage.getItem(SEEN)}catch(e){}
  if(!seen)openModal('help','helpok');
  else if(status!=='play'&&!practice)openResults();

  if('serviceWorker' in navigator&&location.protocol==='https:'){
    window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
  }
})();

// 게임이 끝나면 '기록 자랑하기'와 '다른 게임' 버튼을 보여 준다. 페이지가 window.gameResult()로 끝난 결과 문장을 준다(진행 중이면 '').
// 다른 게임은 비슷한 것 가운데 이 기기에 기록이 없는 게임을 이름으로 권한다. 권할 것이 없으면 전처럼 data-more 주소로 간다. 게임을 새로 더하면 N과 G에 넣는다.
(function(){
var me=document.currentScript,en=document.documentElement.lang==='en',url=me.getAttribute('data-url'),title=me.getAttribute('data-title');
var T=en?{s:'Share my score',c:'Copied. Paste it anywhere!',f:'Copy the address bar',m:'Another game'}:{s:'기록 자랑하기',c:'복사했어요. 붙여 넣으세요!',f:'주소창의 주소를 복사하세요',m:'다른 게임'};
var st=document.createElement('style');st.textContent='#more{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9;display:flex;gap:8px;width:max-content;max-width:96vw}#more[hidden]{display:none!important}#more button,#more a{font:700 16px/1.2 "Malgun Gothic","Apple SD Gothic Neo",system-ui,sans-serif;color:#fff;background:rgba(20,16,52,.94);border:2px solid rgba(255,255,255,.55);border-radius:24px;padding:12px 17px;text-decoration:none;cursor:pointer;white-space:nowrap;touch-action:manipulation}#more button{background:#ffdc4a;color:#1a1730;border-color:#ffdc4a}@media(max-width:380px){#more{gap:6px}#more button,#more a{font-size:15px;padding:12px 11px}}@media(max-width:340px){#more button,#more a{font-size:14px;padding:12px 9px}}#more :focus-visible{outline:3px solid #fff;outline-offset:2px}';
document.head.appendChild(st);
var N={'dawn-store':['새벽 편의점','Dawn Store','dawnstore_best'],'space-cat':['우주 고양이','Space Cat','spaceCatSave1'],'gulp-blob':['꿀꺽 몽글이','Gulp Blob','gulpSave1'],'moon-merge':['보름달 만들기','Moon Merge','moonMergeSave1'],'one-pop':['딱 한 번 팡','One Tap Pop','onePopSave1'],'brick-neon-2':['네온 벽돌깨기 2','Neon Bricks 2','neon2Best'],'omok':['오목','Gomoku','omok1'],'ox-survival':['OX 서바이벌','OX Survival','oxSave1'],'mole':['두더지 잡기','Mole Bop','moleSave2'],'runner':['점프 러너','Robot Dash','runnerSave2'],'maze':['밤의 정원 미로','Garden Maze','mazeSave1'],'rhythm':['동물 합창단','Animal Choir','rhythmSave2']};
var G={'dawn-store':'gulp-blob brick-neon-2 space-cat','space-cat':'runner gulp-blob dawn-store','gulp-blob':'dawn-store moon-merge space-cat','moon-merge':'one-pop gulp-blob omok','one-pop':'moon-merge brick-neon-2 gulp-blob','brick-neon':'brick-neon-2 one-pop dawn-store','brick-neon-2':'dawn-store one-pop space-cat','omok':'ox-survival moon-merge one-pop','ox-survival':'omok mole one-pop','mole':'gulp-blob one-pop runner','runner':'space-cat maze dawn-store','maze':'dawn-store runner moon-merge','rhythm':'mole one-pop moon-merge'};
function next(){var id=url.split('/').pop().replace(/(-en)?\.html$/,''),l=(G[id]||'').split(' ').concat(Object.keys(N));for(var i=0;i<l.length;i++){var g=N[l[i]];if(!g||l[i]===id)continue;try{if(localStorage.getItem(g[2])!==null)continue}catch(e){}return l[i]}return ''}
function aim(){var g=next();a.href=g?g+(en?'-en':'')+'.html':me.getAttribute('data-more');a.textContent=g?(en?'Play '+N[g][1]:'다음은 '+N[g][0]):T.m}
var d=document.createElement('div');d.id='more';d.hidden=true;var b=document.createElement('button');b.type='button';b.textContent=T.s;var a=document.createElement('a');d.appendChild(b);d.appendChild(a);aim();document.body.appendChild(d);
['keydown','keyup','pointerdown','pointerup'].forEach(function(k){d.addEventListener(k,function(e){e.stopPropagation();});});
var text='',busy=false;
b.onclick=async function(){if(busy)return;busy=true;var t=text;try{
  if(navigator.share&&matchMedia('(pointer: coarse)').matches){try{await navigator.share({title:title,text:t,url:url});return;}catch(e){if(e&&e.name==='AbortError')return;}}
  try{await navigator.clipboard.writeText(t+'\n'+url);b.textContent=T.c;}catch(e){b.textContent=T.f;}
  setTimeout(function(){b.textContent=T.s;},2200);}finally{busy=false;}};
var since=0;setInterval(function(){var r='';try{r=window.gameResult();}catch(e){}if(r){text=r;if(!since){since=Date.now();aim()}d.hidden=Date.now()-since<900;}else{since=0;d.hidden=true;}},200);
})();

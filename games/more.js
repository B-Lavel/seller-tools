// 게임이 끝나면 '기록 자랑하기'와 '다른 게임' 버튼을 보여 준다. 페이지가 window.gameResult()로 끝난 결과 문장을 준다(진행 중이면 '').
(function(){
var me=document.currentScript,en=document.documentElement.lang==='en',url=me.getAttribute('data-url'),title=me.getAttribute('data-title');
var T=en?{s:'Share my score',c:'Copied. Paste it anywhere!',f:'Copy the address bar',m:'Another game'}:{s:'기록 자랑하기',c:'복사했어요. 붙여 넣으세요!',f:'주소창의 주소를 복사하세요',m:'다른 게임'};
var st=document.createElement('style');st.textContent='#more{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9;display:flex;gap:8px;width:max-content;max-width:96vw}#more[hidden]{display:none!important}#more button,#more a{font:700 16px/1.2 "Malgun Gothic","Apple SD Gothic Neo",system-ui,sans-serif;color:#fff;background:rgba(20,16,52,.94);border:2px solid rgba(255,255,255,.55);border-radius:24px;padding:12px 17px;text-decoration:none;cursor:pointer;white-space:nowrap;touch-action:manipulation}#more button{background:#ffdc4a;color:#1a1730;border-color:#ffdc4a}#more :focus-visible{outline:3px solid #fff;outline-offset:2px}';
document.head.appendChild(st);
var d=document.createElement('div');d.id='more';d.hidden=true;var b=document.createElement('button');b.type='button';b.textContent=T.s;var a=document.createElement('a');a.href=me.getAttribute('data-more');a.textContent=T.m;d.appendChild(b);d.appendChild(a);document.body.appendChild(d);
['keydown','keyup','pointerdown','pointerup'].forEach(function(k){d.addEventListener(k,function(e){e.stopPropagation();});});
var text='',busy=false;
b.onclick=async function(){if(busy)return;busy=true;var t=text;try{
  if(navigator.share&&matchMedia('(pointer: coarse)').matches){try{await navigator.share({title:title,text:t,url:url});return;}catch(e){if(e&&e.name==='AbortError')return;}}
  try{await navigator.clipboard.writeText(t+'\n'+url);b.textContent=T.c;}catch(e){b.textContent=T.f;}
  setTimeout(function(){b.textContent=T.s;},2200);}finally{busy=false;}};
var since=0;setInterval(function(){var r='';try{r=window.gameResult();}catch(e){}if(r){text=r;if(!since)since=Date.now();d.hidden=Date.now()-since<900;}else{since=0;d.hidden=true;}},200);
})();

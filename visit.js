// 이 페이지가 몇 번 열렸는지만 센다. 작은 파일을 한 번 받으면 GitHub가 받은 횟수를 하나 올린다. 이름표나 쿠키를 만들지 않고, 적은 내용이나 파일은 보내지 않는다.
// 새벽 편의점, 오목, 우주 고양이, 꿀꺽 몽글이, 딱 한 번 팡은 판을 시작했는지(.start), 끝까지 갔는지(.end)도 같은 방법으로 한 번씩만 센다.
// 같은 창에서 다시 열면 세지 않는다. 주소 뒤에 ?nocount 를 붙여 한 번 열면 그 브라우저는 앞으로 세지 않는다.
(function(){try{if(location.hostname!=='b-lavel.github.io'||navigator.webdriver||/Headless|bot|crawl|spider/i.test(navigator.userAgent))return;
if(/[?&]nocount\b/.test(location.search))localStorage.setItem('nocount','1');if(localStorage.getItem('nocount'))return;
var p=location.pathname.replace(/index\.html$/,''),n=(p==='/'?'home':p.replace(/^\/|\/$|\.html$/g,'').replace(/\//g,'.')),k='seen.'+n;
var hit=function(x){if(sessionStorage.getItem(k+x))return;sessionStorage.setItem(k+x,'1');
fetch('https://github.com/B-Lavel/seller-tools/releases/download/visits/'+n+x+'.txt',{mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'}).catch(function(){})};hit('');
if(/games\/(dawn-store|omok|space-cat|gulp-blob|one-pop)(-en)?(\.html)?$/.test(p)){var t=setInterval(function(){try{var s=window.__game.state(),f=s.phase,o=f==='over'||f==='result';if(o||f!=='menu'&&!(s.n<2))hit('.start');if(o){hit('.end');clearInterval(t)}}catch(e){}},700)}}catch(e){}})();

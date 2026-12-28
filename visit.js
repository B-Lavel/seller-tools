// 이 페이지가 몇 번 열렸는지만 센다. 작은 파일을 한 번 받으면 GitHub가 받은 횟수를 하나 올린다. 이름표나 쿠키를 만들지 않고, 적은 내용이나 파일은 보내지 않는다.
// 같은 창에서 다시 열면 세지 않는다. 주소 뒤에 ?nocount 를 붙여 한 번 열면 그 브라우저는 앞으로 세지 않는다.
(function(){try{if(location.hostname!=='b-lavel.github.io'||navigator.webdriver||/Headless|bot|crawl|spider/i.test(navigator.userAgent))return;
if(/[?&]nocount\b/.test(location.search))localStorage.setItem('nocount','1');if(localStorage.getItem('nocount'))return;
var p=location.pathname.replace(/index\.html$/,''),n=(p==='/'?'home':p.replace(/^\/|\/$|\.html$/g,'').replace(/\//g,'.')),k='seen.'+n;
if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,'1');
fetch('https://github.com/B-Lavel/seller-tools/releases/download/visits/'+n+'.txt',{mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'}).catch(function(){})}catch(e){}})();

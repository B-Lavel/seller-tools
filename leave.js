// 적은 내용을 저장하지 않는 도구에서, 적어 둔 채 실수로 새로 고침하거나 나가려 하면 브라우저가 한 번 물어보게 한다. 내용은 어디에도 저장하거나 보내지 않는다.
// 인쇄하거나 받거나 복사한 뒤에는 묻지 않는다. 다시 고쳐 적으면 또 묻는다.
(function(){var typed=false;
function long(){var n=0;document.querySelectorAll('textarea,input').forEach(function(e){if((e.tagName==='TEXTAREA'||!e.type||e.type==='text')&&e.value!==e.defaultValue)n+=e.value.trim().length});return n>=10}
addEventListener('input',function(e){if(e.isTrusted&&/^(TEXTAREA|INPUT)$/.test(e.target.tagName))typed=true},true);
addEventListener('afterprint',function(){typed=false});
addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button,a[download]');if(b&&/인쇄|저장|받기|복사|print|download|copy|save/i.test(b.textContent))setTimeout(function(){typed=false},0)},true);
addEventListener('beforeunload',function(e){if(typed&&long()){e.preventDefault();e.returnValue=''}})})();

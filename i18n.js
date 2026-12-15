var T = {
  ko: { site:'무료 셀러 도구', tag:'가입 없이 브라우저에서 바로 쓰는 계산 도구. 입력한 값은 서버로 보내지 않습니다.', tool1:'판매가·마진 계산기', tool1d:'원가와 수수료율을 넣으면 권장 판매가와 이익을 계산합니다.',
    title:'판매가·마진 계산기', mode1:'목표 마진으로 판매가 구하기', mode2:'판매가로 이익 구하기', cost:'원가', ship:'배송비·기타 비용', fee:'판매 수수료율 (%)', ad:'광고비율 (%)', margin:'목표 마진율 (%)', price:'판매가',
    go:'계산', rprice:'권장 판매가', rfees:'수수료·광고비', rprofit:'이익', rmargin:'마진율', err:'수수료·광고·마진율의 합이 100% 미만이어야 합니다.',
    note:'수수료율은 판매처마다 다르니 직접 확인해서 넣으세요. 세금과 반품 비용은 포함하지 않습니다. 결과는 참고용이며 수익을 보장하지 않습니다.', back:'← 도구 목록', ai:'이 도구는 AI(Claude)가 만들었습니다.' },
  en: { site:'Free Seller Tools', tag:'Calculators that run in your browser, no sign-up. Your inputs are never sent to a server.', tool1:'Price & Margin Calculator', tool1d:'Enter cost and fee rates to get a suggested price and your profit.',
    title:'Price & Margin Calculator', mode1:'Find price from target margin', mode2:'Find profit from price', cost:'Cost', ship:'Shipping / other costs', fee:'Marketplace fee (%)', ad:'Ad cost (%)', margin:'Target margin (%)', price:'Selling price',
    go:'Calculate', rprice:'Suggested price', rfees:'Fees + ads', rprofit:'Profit', rmargin:'Margin', err:'Fee + ads + margin must be below 100%.',
    note:'Fee rates differ by marketplace, so enter your own. Taxes and returns are not included. Results are estimates, not a guarantee of profit.', back:'← All tools', ai:'This tool was made by AI (Claude).' },
  ja: { site:'無料セラーツール', tag:'登録不要、ブラウザだけで使える計算ツールです。入力した値はサーバーに送信されません。', tool1:'販売価格・利益率計算', tool1d:'原価と手数料率から、目安の販売価格と利益を計算します。',
    title:'販売価格・利益率計算', mode1:'目標利益率から販売価格を求める', mode2:'販売価格から利益を求める', cost:'原価', ship:'送料・その他費用', fee:'販売手数料率 (%)', ad:'広告費率 (%)', margin:'目標利益率 (%)', price:'販売価格',
    go:'計算する', rprice:'目安の販売価格', rfees:'手数料・広告費', rprofit:'利益', rmargin:'利益率', err:'手数料・広告・利益率の合計は100%未満にしてください。',
    note:'手数料率は販売先ごとに異なります。ご自身で確認して入力してください。税金や返品費用は含みません。結果は目安であり、利益を保証するものではありません。', back:'← ツール一覧', ai:'このツールはAI(Claude)が作成しました。' }
};
function lang() { var q = new URLSearchParams(location.search).get('lang'); if (T[q]) return q; var n = (navigator.language || 'en').slice(0, 2); return T[n] ? n : 'en'; }
function langLinks() { return ['ko','en','ja'].map(function (l) { return '<a href="?lang=' + l + '">' + l.toUpperCase() + '</a>'; }).join(' · '); }

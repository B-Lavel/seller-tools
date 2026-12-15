var X = {
 ko:{vat:'부가세 계산기',vatd:'공급가액과 합계금액을 서로 바꿔 계산합니다.',quote:'견적서 만들기',quoted:'품목을 넣으면 합계와 부가세가 계산된 견적서를 인쇄·PDF로 저장합니다.',fee:'판매처 수수료 비교',feed:'판매처별 수수료를 넣어 실제로 받는 금액을 비교합니다.',
  rate:'부가세율 (%)',amt:'금액',m1:'공급가액 → 합계',m2:'합계 → 공급가액',supply:'공급가액',vatv:'부가세',total:'합계',
  qh:'견적서',qto:'받는 분',qfrom:'보내는 분',qdate:'견적일',item:'품목',qty:'수량',unit:'단가',line:'금액',add:'품목 추가',del:'삭제',print:'인쇄 / PDF 저장',qnote:'비고',qv:'유효기간은 견적일로부터 14일입니다.',
  market:'판매처',feepct:'수수료율 (%)',fixed:'건당 고정비',net:'실수령액',sprice:'판매가',addm:'판매처 추가',example:'아래 수수료율은 예시입니다. 실제 요율은 각 판매처에서 확인해 직접 고치세요.',mine:'내 판매처'},
 en:{vat:'VAT Calculator',vatd:'Convert between net amount and gross total.',quote:'Quote Maker',quoted:'Enter items to get a quote with totals and tax, then print or save as PDF.',fee:'Marketplace Fee Comparison',feed:'Enter each marketplace fee to compare what you actually receive.',
  rate:'Tax rate (%)',amt:'Amount',m1:'Net → Gross',m2:'Gross → Net',supply:'Net',vatv:'Tax',total:'Total',
  qh:'Quote',qto:'To',qfrom:'From',qdate:'Date',item:'Item',qty:'Qty',unit:'Unit price',line:'Amount',add:'Add item',del:'Delete',print:'Print / Save PDF',qnote:'Notes',qv:'This quote is valid for 14 days.',
  market:'Marketplace',feepct:'Fee (%)',fixed:'Fixed fee per order',net:'You receive',sprice:'Selling price',addm:'Add marketplace',example:'The rates below are examples. Check each marketplace and edit them.',mine:'My shop'},
 ja:{vat:'消費税計算',vatd:'税抜金額と税込合計を相互に計算します。',quote:'見積書作成',quoted:'品目を入力すると合計と税額入りの見積書を印刷・PDF保存できます。',fee:'販売先手数料の比較',feed:'販売先ごとの手数料を入れて、実際の受取額を比べます。',
  rate:'税率 (%)',amt:'金額',m1:'税抜 → 税込',m2:'税込 → 税抜',supply:'税抜金額',vatv:'税額',total:'合計',
  qh:'見積書',qto:'宛先',qfrom:'発行者',qdate:'見積日',item:'品目',qty:'数量',unit:'単価',line:'金額',add:'品目を追加',del:'削除',print:'印刷 / PDF保存',qnote:'備考',qv:'有効期限は見積日から14日間です。',
  market:'販売先',feepct:'手数料率 (%)',fixed:'1件あたり固定費',net:'受取額',sprice:'販売価格',addm:'販売先を追加',example:'以下の手数料率は例です。各販売先で確認して書き換えてください。',mine:'自社ショップ'}};
Object.keys(X).forEach(function(k){for(var p in X[k])T[k][p]=X[k][p];});
var Y={ko:{roas:'손익분기 ROAS 계산기',roasd:'광고비를 써도 손해가 없는 최소 ROAS를 구합니다.',cnt:'글자 수 세기',cntd:'상품명·제목·소개글의 글자 수와 바이트를 셉니다.',ph:'여기에 글을 붙여 넣으세요',c1:'글자 수(공백 포함)',c2:'글자 수(공백 제외)',c3:'바이트(UTF-8)',c4:'바이트(한글 2바이트 방식)',c5:'단어 수',c6:'줄 수'},
en:{roas:'Break-even ROAS Calculator',roasd:'Find the minimum ROAS where ads still break even.',cnt:'Character Counter',cntd:'Count characters and bytes for titles and descriptions.',ph:'Paste your text here',c1:'Characters (with spaces)',c2:'Characters (no spaces)',c3:'Bytes (UTF-8)',c4:'Bytes (2 per Korean char)',c5:'Words',c6:'Lines'},
ja:{roas:'損益分岐ROAS計算',roasd:'広告費をかけても赤字にならない最低ROASを計算します。',cnt:'文字数カウント',cntd:'タイトルや説明文の文字数とバイト数を数えます。',ph:'ここに文章を貼り付けてください',c1:'文字数(空白含む)',c2:'文字数(空白除く)',c3:'バイト(UTF-8)',c4:'バイト(全角2バイト方式)',c5:'単語数',c6:'行数'}};
Object.keys(Y).forEach(function(k){for(var p in Y[k])T[k][p]=Y[k][p];});

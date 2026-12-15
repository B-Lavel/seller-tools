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

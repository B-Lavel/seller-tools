(function (root) {
  function r(n) { return Math.round(n); }
  // 부가세 10%: 공급가액 → 합계
  function vatAdd(supply, rate) { var v = r(supply * rate / 100); return { supply: supply, vat: v, total: supply + v }; }
  // 합계(부가세 포함) → 공급가액·부가세 (원 단위 반올림, 합계가 항상 일치하도록 부가세는 합계-공급가액)
  function vatSplit(total, rate) { var s = r(total / (1 + rate / 100)); return { supply: s, vat: total - s, total: total }; }
  // 견적서: items=[{name,qty,price}], 부가세 별도
  function quote(items, rate) {
    var sum = 0; var rows = items.map(function (i) { var amt = (i.qty || 0) * (i.price || 0); sum += amt; return { name: i.name, qty: i.qty, price: i.price, amount: amt }; });
    var v = r(sum * rate / 100); return { rows: rows, supply: sum, vat: v, total: sum + v };
  }
  // 판매처별 실수령: 판매가에서 수수료(%)와 고정비를 뺌
  function payout(price, feePct, fixed) { var fee = r(price * feePct / 100) + (fixed || 0); return { fee: fee, net: price - fee }; }
  var api = { vatAdd: vatAdd, vatSplit: vatSplit, quote: quote, payout: payout };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Calc2 = api;
})(this);

// 판매가·이익 계산 (수수료율 등은 사용자가 직접 입력한다. 값은 예시이며 실제 요율은 각 판매처에서 확인)
(function (root) {
  function round(n) { return Math.round(n * 100) / 100; }
  // 목표 마진율(판매가 대비 %)을 얻기 위한 판매가
  function priceForMargin(cost, ship, feePct, adPct, marginPct) {
    var rest = 1 - (feePct + adPct + marginPct) / 100;
    if (rest <= 0) return null;
    return round((cost + ship) / rest);
  }
  // 판매가를 알 때의 이익과 마진율
  function profitAtPrice(price, cost, ship, feePct, adPct) {
    var fees = price * (feePct + adPct) / 100;
    var profit = price - fees - cost - ship;
    return { fees: round(fees), profit: round(profit), marginPct: price > 0 ? round(profit / price * 100) : null };
  }
  var api = { priceForMargin: priceForMargin, profitAtPrice: profitAtPrice };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SellerCalc = api;
})(this);

(function (root) {
  function round(x) { return Math.round(x * 100) / 100; }
  // 손익분기 ROAS: 광고비를 빼기 전 마진율(수수료·원가·배송비만 뺀 값)로 역산. 광고 전 마진이 0 이하이면 null.
  function breakEvenRoas(price, cost, ship, feePct) {
    if (!(price > 0)) return null;
    var profitBeforeAd = price - price * feePct / 100 - cost - ship;
    var m = profitBeforeAd / price * 100;
    if (!(m > 0)) return null;
    return { profitBeforeAd: round(profitBeforeAd), marginBeforeAdPct: round(m), roasPct: round(10000 / m), maxAdPerOrder: round(profitBeforeAd) };
  }
  var api = { breakEvenRoas: breakEvenRoas };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.RoasCalc = api;
})(typeof self !== 'undefined' ? self : this);

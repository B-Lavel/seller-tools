(function (root) {
  // 글자 수(공백 포함/제외), 바이트(UTF-8, 한글 3바이트), EUC-KR식(한글 2바이트·영문 1바이트), 단어 수, 줄 수
  function count(t) {
    var chars = Array.from(t), noSpace = chars.filter(function (c) { return !/\s/.test(c); }).length;
    var utf8 = 0, euc = 0;
    chars.forEach(function (c) { var cp = c.codePointAt(0); utf8 += cp < 0x80 ? 1 : cp < 0x800 ? 2 : cp < 0x10000 ? 3 : 4; euc += cp < 0x80 ? 1 : 2; });
    var words = t.trim() ? t.trim().split(/\s+/).length : 0;
    return { chars: chars.length, noSpace: noSpace, utf8: utf8, euc: euc, words: words, lines: t ? t.split(/\r?\n/).length : 0 };
  }
  var api = { count: count };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Calc3 = api;
})(this);

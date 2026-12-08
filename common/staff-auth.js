// スタッフ専用URL（#k=合言葉）の共通認証処理
// 合言葉はURLの「#」以降にあり、このページのサーバー（GitHub）には送信されない。
// 照合は Apps Script 側で行い、ハッシュ値のみ保存している。
(function () {
  function readToken() {
    var m = (location.hash || '').match(/k=([a-f0-9]{64})/);
    return m ? m[1] : '';
  }
  function call(api, action, token, input) {
    return fetch(api, {
      method: 'POST',
      headers: {'Content-Type': 'text/plain;charset=utf-8'}, // 事前確認通信を発生させないため
      body: JSON.stringify({action: action, token: token, input: input})
    }).then(function (r) { return r.json(); });
  }
  window.FrontierAuth = {
    readToken: readToken,
    call: call,
    verify: function (api, token) { return call(api, 'verify', token); }
  };
})();

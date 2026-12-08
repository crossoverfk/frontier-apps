// Apps Script の google.script.run を、外部ページから使えるように置き換える共通部品
// 親ページ（各システムの index.html）が window.FRONTIER_SESSION = {api, token, shop} を用意する前提。
(function () {
  var session = (window.parent && window.parent.FRONTIER_SESSION) || {};
  if (session.shop) document.documentElement.setAttribute('data-allowed-shops', session.shop);
  var ACTIONS = {saveApproved: 'save'}; // 画面側の関数名 → Apps Script 側の処理名
  function runner(ok, ng) {
    return new Proxy({}, {
      get: function (_, name) {
        if (name === 'withSuccessHandler') return function (fn) { return runner(fn, ng); };
        if (name === 'withFailureHandler') return function (fn) { return runner(ok, fn); };
        return function (input) {
          window.parent.FrontierAuth.call(session.api, ACTIONS[name] || name, session.token, input)
            .then(function (j) {
              if (j && j.ok) { if (ok) ok({duplicate: !!j.duplicate, url: ''}); }
              else if (ng) ng(new Error((j && j.error) || '処理に失敗しました。'));
            })
            .catch(function () { if (ng) ng(new Error('通信エラーです。電波の良い場所で再度お試しください。')); });
        };
      }
    });
  }
  window.google = {script: {run: runner(null, null)}};
})();

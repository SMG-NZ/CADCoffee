// Screen 3: History (T6). The last 10 coffees and top-ups, newest first.
CAD.screens.history = function (el) {
  var log = CAD.data.log;
  var rows = log.map(function (x) {
    return '<div><span>' + (x.type === 'coffee' ? 'Coffee' : 'Top up') + ' · ' + CAD.when(x.at) + '</span>' +
      '<b>' + (x.n > 0 ? '+' + x.n : '−' + Math.abs(x.n)) + '</b></div>';
  }).join('');
  el.innerHTML = CAD.subhead('History') +
    '<main>' +
      (log.length
        ? '<div class="small">Your last 10, newest first</div><div class="list">' + rows + '</div>'
        : '<div class="note">No coffees yet. Tap <b>Had a coffee</b> on Home after each one.</div>') +
    '</main>' + CAD.tabbar('history');
};

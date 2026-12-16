// Screen 1: Home. Tickets T1 (log a coffee), T2 (status strip), T5 (Undo), T8 (Top up now tile).
CAD.screens.home = function (el) {
  var d = CAD.data;
  var owe = d.credits < 0, n = Math.abs(d.credits);
  var lastCoffee = d.log.filter(function (x) { return x.type === 'coffee'; })[0];

  // T2: the status strip says it in words and colour.
  var state, words;
  if (owe) {
    state = 'owe';
    words = 'You owe ' + CAD.money(n * d.price) + ' (' + n + (n === 1 ? ' coffee)' : ' coffees)');
  } else if (d.credits === 0 && !d.log.length) {
    state = 'low'; words = 'Top up to get started';
  } else if (d.credits <= 2) {
    state = 'low'; words = 'Running low: top up soon';
  } else {
    state = ''; words = 'All good';
  }
  var label = owe ? (n === 1 ? 'coffee in arrears' : 'coffees in arrears') : (n === 1 ? 'coffee left' : 'coffees left');

  el.innerHTML =
    '<div class="header"><div><div class="wordmark">CAD<span>Coffee</span></div><div class="sub">Learning prototype</div></div>' +
      '<button class="iconbtn" type="button" data-go="settings" aria-label="Settings">' + CAD.icon('gear') + '</button></div>' +
    '<main>' +
      '<div class="statuscard ' + state + '">' +
        '<div class="strip" role="status">' + CAD.icon(state ? 'alert' : 'tick') + '<span>' + words + '</span></div>' +
        '<div class="count"><div class="big" id="count">' + n + '</div>' +
        '<div><b>' + label + '</b><div class="small">Last coffee: ' + (lastCoffee ? CAD.when(lastCoffee.at) : 'none yet') + '</div></div></div>' +
      '</div>' +
      '<div class="tiles">' +
        '<button class="tile espresso" type="button" id="had">' + CAD.icon('cup') + '<b>Had a coffee</b><span class="badge">−1 credit</span></button>' +
        '<button class="tile caramel" type="button" data-go="topup">' + CAD.icon('plus') + '<b>Top up</b><span class="badge">Pack of ' + d.pack + '</span></button>' +
        '<button class="tile latte" type="button" data-go="history">' + CAD.icon('list') + '<b>History</b><span class="badge">Last 10</span></button>' +
        '<button class="tile owe" type="button" id="pay"' + (owe ? '' : ' disabled') + '>' + CAD.icon('bank') + '<b>Top up now</b></button>' +
      '</div>' +
      '<div class="pills"><button class="pill" type="button" id="undo"' + (d.undos.length ? '' : ' disabled') + '>' + CAD.icon('undo') + 'Undo' + (d.undos.length > 1 ? ' (' + d.undos.length + ')' : '') + '</button></div>' +
    '</main>' + CAD.tabbar('home');

  // T1: Had a coffee takes off 1, and it's saved on this phone.
  document.getElementById('had').onclick = function () {
    CAD.remember();
    d.credits -= 1;
    CAD.addToLog('coffee', -1);
    CAD.save();
    CAD.go('home');
  };

  // T5: Undo puts back the last coffee or top-up, up to 10 steps back.
  document.getElementById('undo').onclick = function () {
    var before = d.undos.pop();
    if (!before) return;
    d.credits = before.credits;
    d.log = before.log;
    CAD.save();
    CAD.go('home');
  };

  // T8: in arrears, Top up now opens the bank.
  document.getElementById('pay').onclick = function () { CAD.bank.open(); };
};

// Screen 2: Top up. Tickets T3 (top up) and T4 (wrong number).
CAD.screens.topup = function (el) {
  var d = CAD.data;
  el.innerHTML = CAD.subhead('Top up') +
    '<main>' +
      '<div class="field" id="field"><label for="q">How many coffees did you buy?</label>' +
        '<input id="q" type="number" inputmode="numeric" min="1" max="50" value="' + d.pack + '">' +
        '<div class="error-text" id="err" hidden>' + CAD.icon('alert') + 'Enter a number from 1 to 50</div></div>' +
      '<div class="pills"><button class="pill" type="button" id="pack">Use my pack (' + d.pack + ')</button></div>' +
      '<div class="note" id="note"' + (d.credits < 0 ? '' : ' hidden') + '></div>' +
      '<div style="flex:1"></div>' +
      '<button class="btn-main" type="button" id="add">Add coffees</button>' +
      '<button class="pill" type="button" data-go="home" style="justify-content:center">Cancel</button>' +
    '</main>';

  var q = document.getElementById('q');

  // T3: in arrears, explain that what's owed is paid off first.
  function explain() {
    if (d.credits >= 0) return;
    var owed = -d.credits, n = parseInt(q.value, 10) || 0, after = d.credits + n;
    document.getElementById('note').innerHTML = '<b>You owe ' + owed + (owed === 1 ? ' coffee.' : ' coffees.') + '</b><br>' +
      'They\'re paid off first, so after ' + n + ' you\'ll ' +
      (after >= 0 ? 'have <b>' + after + (after === 1 ? ' coffee' : ' coffees') + ' left</b>.' : 'still owe <b>' + (-after) + '</b>.');
  }
  q.oninput = function () {
    document.getElementById('field').classList.remove('error');
    document.getElementById('err').hidden = true;
    explain();
  };
  document.getElementById('pack').onclick = function () { q.value = d.pack; q.oninput(); };
  explain();

  document.getElementById('add').onclick = function () {
    var n = Number(q.value);
    // T4: a wrong number is caught, and nothing is added.
    if (!Number.isInteger(n) || n < 1 || n > 50) {
      document.getElementById('field').classList.add('error');
      document.getElementById('err').hidden = false;
      q.focus();
      return;
    }
    CAD.remember();
    d.credits += n;
    CAD.addToLog('topup', n);
    CAD.save();
    CAD.go('home');
  };
};

// Moving between screens. Each feature file adds itself to CAD.screens:
//   CAD.screens.home = function (el) { el.innerHTML = '...'; };
// and any screen can call CAD.go('topup') to change screen.
window.CAD = window.CAD || {};
CAD.screens = {};
CAD.order = ['home', 'topup', 'history', 'settings'];

CAD.go = function (name) {
  var el = document.getElementById('screen');
  CAD.current = name;
  el.innerHTML = '';
  (CAD.screens[name] || CAD.screens.home)(el);
  window.scrollTo(0, 0);
};

// A plain box for a screen that isn't built yet: its name, its owner, and Next.
CAD.placeholder = function (el, title, ticket) {
  var i = CAD.order.indexOf(CAD.current);
  var next = CAD.order[(i + 1) % CAD.order.length];
  el.innerHTML =
    '<main>' +
      '<div class="small">Learning prototype</div>' +
      '<div class="card"><h1>' + title + '</h1>' +
      '<p class="small">Not built yet: ' + ticket + ' (Sam)</p></div>' +
      '<button class="btn-main" type="button" id="next">Next</button>' +
    '</main>';
  document.getElementById('next').onclick = function () { CAD.go(next); };
};

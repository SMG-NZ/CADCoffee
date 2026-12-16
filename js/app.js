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

// ---- Shared pieces every screen uses ----

// Simple drawn icons (no emojis).
CAD.icons = {
  cup: '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 10h2a2 2 0 0 1 0 4h-2"/><path d="M8 3v3M12 3v3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  undo: '<path d="M9 7L4 12l5 5"/><path d="M4 12h9a6 6 0 0 1 0 12"/>',
  bank: '<path d="M3 10l9-6 9 6z"/><path d="M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
  tick: '<path d="M5 12l4 4 10-10"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>',
  back: '<path d="M15 5l-7 7 7 7"/>'
};
CAD.icon = function (name) {
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + CAD.icons[name] + '</svg>';
};

// Header for a screen other than Home: a Back button and its name.
CAD.subhead = function (title) {
  return '<div class="subhead"><button class="iconbtn" type="button" data-go="home" aria-label="Back">' +
    CAD.icon('back') + '</button><h1>' + title + '</h1></div>';
};

// Tab bar along the bottom.
CAD.tabbar = function (on) {
  return '<nav class="tabbar">' + [['home', 'Home', 'home'], ['history', 'History', 'list'], ['settings', 'Settings', 'gear']]
    .map(function (t) {
      return '<button class="tab' + (t[0] === on ? ' on' : '') + '" type="button" data-go="' + t[0] + '">' +
        '<span class="ic">' + CAD.icon(t[2]) + '</span>' + t[1] + '</button>';
    }).join('') + '</nav>';
};

// Any button with data-go="screen" goes to that screen.
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-go]');
  if (b) CAD.go(b.getAttribute('data-go'));
});

// Money: $6 or $7.50
CAD.money = function (dollars) {
  return '$' + (Math.round(dollars * 100) % 100 ? dollars.toFixed(2) : String(Math.round(dollars)));
};

// "today 9:12 am", "yesterday 2:40 pm" or "Mon 14 Dec 8:05 am"
CAD.when = function (ms) {
  var d = new Date(ms), now = new Date();
  var time = d.toLocaleTimeString('en-NZ', { hour: 'numeric', minute: '2-digit' });
  var day = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  if (ms >= day) return 'today ' + time;
  if (ms >= day - 864e5) return 'yesterday ' + time;
  return d.toLocaleDateString('en-NZ', { weekday: 'short', day: 'numeric', month: 'short' }) + ' ' + time;
};

// Remember how things were, so Undo can put them back. Keeps the last 10 changes.
CAD.UNDO_LIMIT = 10;
CAD.remember = function () {
  CAD.data.undos.push({ credits: CAD.data.credits, log: CAD.data.log.slice() });
  CAD.data.undos = CAD.data.undos.slice(-CAD.UNDO_LIMIT);
};
CAD.addToLog = function (type, n) {
  CAD.data.log.unshift({ type: type, n: n, at: Date.now() });
  CAD.data.log = CAD.data.log.slice(0, 10);
};

// Android phones can't use iPhone Shortcuts. Add #android to the link to try the Android version.
CAD.isAndroid = /Android/i.test(navigator.userAgent) || location.hash === '#android';

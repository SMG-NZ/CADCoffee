// CADCoffee data, saved on this phone only (localStorage). Nothing is sent anywhere.
// Shared by every screen: read and change CAD.data, then call CAD.save().
window.CAD = window.CAD || {};

CAD.KEY = 'cadcoffee';

CAD.defaults = function () {
  return {
    credits: 0,           // coffees left; below 0 means in arrears
    price: 3,             // dollars per coffee
    pack: 10,             // usual top-up pack
    shortcut: 'Open bank',// iPhone Shortcut that opens the bank app
    bank: '',             // Android: bank website link
    log: [],              // newest first: { type: 'coffee' | 'topup', n: -1 | +10, at: time in ms }
    undos: []             // up to 10 earlier states (credits and log), newest last, for Undo
  };
};

CAD.load = function () {
  var saved = null;
  try { saved = JSON.parse(localStorage.getItem(CAD.KEY)); } catch (e) { saved = null; }
  CAD.data = Object.assign(CAD.defaults(), saved || {});
  // Older saves kept one undo; now there's a list.
  if (!Array.isArray(CAD.data.undos)) CAD.data.undos = CAD.data.undo ? [CAD.data.undo] : [];
  delete CAD.data.undo;
};

CAD.save = function () {
  try { localStorage.setItem(CAD.KEY, JSON.stringify(CAD.data)); } catch (e) { /* private mode: keeps working until the page closes */ }
};

CAD.load();

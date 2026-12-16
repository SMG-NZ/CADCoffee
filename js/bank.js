// Top up now (T8): opens the bank. CADCoffee never sees or keeps bank details.
window.CAD = window.CAD || {};

CAD.banks = [
  ['Kiwibank', 'https://www.kiwibank.co.nz'],
  ['ANZ', 'https://www.anz.co.nz'],
  ['ASB', 'https://www.asb.co.nz'],
  ['BNZ', 'https://www.bnz.co.nz'],
  ['Westpac', 'https://www.westpac.co.nz']
];

CAD.bank = {
  open: function () {
    var d = CAD.data;
    if (CAD.isAndroid) {
      // Android: open the bank website chosen in Settings.
      if (!d.bank) { CAD.go('settings'); return; }
      window.location.href = d.bank;
    } else {
      // iPhone: run the Shortcut that opens the bank app.
      window.location.href = 'shortcuts://run-shortcut?name=' + encodeURIComponent(d.shortcut || 'Open bank');
    }
  }
};

// Screen 4: Settings. Tickets T7 (price and pack size) and T9 (choose your bank).
CAD.screens.settings = function (el) {
  var d = CAD.data;
  var chosen = CAD.banks.filter(function (b) { return b[1] === d.bank; })[0];
  var isOther = d.bank && !chosen;

  function field(id, label, value, extra) {
    return '<div class="field" id="f-' + id + '"><label for="' + id + '">' + label + '</label>' +
      '<input id="' + id + '" value="' + value + '"' + (extra || '') + '>' +
      '<div class="error-text" hidden>' + CAD.icon('alert') + '<span></span></div></div>';
  }

  // T9: iPhone gets the Shortcut and its guide. Android picks a bank website instead.
  var bankPart = CAD.isAndroid
    ? '<div class="field" id="f-bank"><label for="bank">Your bank</label><select id="bank">' +
        '<option value="">Choose your bank</option>' +
        CAD.banks.map(function (b) { return '<option value="' + b[1] + '"' + (chosen && chosen[1] === b[1] ? ' selected' : '') + '>' + b[0] + '</option>'; }).join('') +
        '<option value="other"' + (isOther ? ' selected' : '') + '>Other: paste a link</option></select></div>' +
      '<div id="other-wrap"' + (isOther ? '' : ' hidden') + '>' + field('link', 'Your bank\'s website', isOther ? d.bank : '', ' type="url" placeholder="https://"') + '</div>'
    : field('shortcut', 'Shortcut that opens your bank app', d.shortcut) +
      '<div class="guide"><b>Set up the Shortcut (iPhone)</b><ol>' +
        '<li>Open the Shortcuts app, tap +</li><li>Add "Open App", pick your bank</li>' +
        '<li>Name it "Open bank" (as in the box above)</li></ol></div>';

  el.innerHTML = CAD.subhead('Settings') +
    '<main>' +
      field('price', 'Price per coffee ($)', d.price.toFixed(2), ' type="number" inputmode="decimal" step="0.10" min="0.10"') +
      field('pack', 'Usual top-up pack (coffees)', d.pack, ' type="number" inputmode="numeric" min="1" max="50"') +
      bankPart +
      '<button class="btn-main" type="button" id="save">Save</button>' +
      '<button class="btn-reset" type="button" id="reset">Reset coffees and history</button>' +
    '</main>' + CAD.tabbar('settings');

  function $(id) { return document.getElementById(id); }
  function wrong(id, text) {
    var f = $('f-' + id);
    f.classList.add('error');
    f.querySelector('.error-text').hidden = false;
    f.querySelector('.error-text span').textContent = text;
  }

  if (CAD.isAndroid) {
    $('bank').onchange = function () { $('other-wrap').hidden = this.value !== 'other'; };
  }

  // Reset: back to 0 coffees with no history. Price, pack and bank settings are kept.
  $('reset').onclick = function () {
    if (!confirm('Reset to 0 coffees and clear your history? This can\'t be undone.')) return;
    d.credits = 0;
    d.log = [];
    d.undos = [];
    CAD.save();
    CAD.go('home');
  };

  $('save').onclick = function () {
    el.querySelectorAll('.field').forEach(function (f) { f.classList.remove('error'); f.querySelector('.error-text') && (f.querySelector('.error-text').hidden = true); });
    var ok = true;
    // T7: price and pack must be sensible numbers.
    var price = Number($('price').value), pack = Number($('pack').value);
    if (!$('price').value || !(price > 0) || price > 20) { wrong('price', 'Enter a price from $0.10 to $20'); ok = false; }
    if (!Number.isInteger(pack) || pack < 1 || pack > 50) { wrong('pack', 'Enter a number from 1 to 50'); ok = false; }
    var bank = d.bank, shortcut = d.shortcut;
    if (CAD.isAndroid) {
      bank = $('bank').value;
      if (bank === 'other') {
        bank = $('link').value.trim();
        if (!/^https:\/\/\S+\.\S+/.test(bank)) { wrong('link', 'Paste a link that starts with https://'); ok = false; }
      }
    } else {
      shortcut = $('shortcut').value.trim();
      if (!shortcut) { wrong('shortcut', 'Type the name of your Shortcut'); ok = false; }
    }
    if (!ok) return;
    d.price = Math.round(price * 100) / 100;
    d.pack = pack;
    d.bank = bank;
    d.shortcut = shortcut;
    CAD.save();
    CAD.go('home');
  };
};

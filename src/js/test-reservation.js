/* Page de test de la réservation (accès réservé) : déchiffre le réglage du formulaire Nuitrésa avec le mot de passe
   saisi (PBKDF2-SHA-256 → AES-GCM, Web Crypto), puis charge le formulaire. Un mauvais mot de passe ne déchiffre rien. */
(function () {
  'use strict';
  var gate = document.getElementById('test-gate');
  var box = document.getElementById('test-widget');
  var msg = document.getElementById('test-msg');
  if (!gate || !box) return;

  function bytes(b64) {
    var bin = atob(b64), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function open(password) {
    var enc = new TextEncoder();
    return crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey'])
      .then(function (base) {
        return crypto.subtle.deriveKey(
          { name: 'PBKDF2', salt: bytes(box.dataset.salt), iterations: Number(box.dataset.iter), hash: 'SHA-256' },
          base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      })
      .then(function (key) {
        return crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(box.dataset.iv) }, key, bytes(box.dataset.ct));
      })
      .then(function (plain) { return JSON.parse(new TextDecoder().decode(plain)); });
  }

  gate.addEventListener('submit', function (e) {
    e.preventDefault();
    msg.textContent = 'Vérification…';
    open(document.getElementById('test-pw').value).then(function (cfg) {
      var w = document.createElement('div');
      w.className = 'nuit-resa-widget';
      w.setAttribute('data-nr-version', 'v2');
      w.setAttribute('data-nr-key', cfg.key);
      w.setAttribute('data-nr-lang', cfg.lang);
      w.setAttribute('data-nr-aggregate-availability', '1');
      w.setAttribute('data-nr-param-ad', '1');
      w.setAttribute('data-nr-params', 'ad=1');
      box.appendChild(w);
      var s = document.createElement('script');
      s.async = true;
      s.src = cfg.script;
      box.appendChild(s);
      box.hidden = false;
      gate.hidden = true;
      gate.style.display = 'none'; // le style en ligne (display:flex) l'emporte sur l'attribut hidden
      msg.textContent = 'Formulaire ouvert. Une seule demande test, au nom de Marc, puis la refuser dans Nuitrésa.';
    }).catch(function () {
      msg.textContent = 'Mot de passe incorrect.';
    });
  });
})();

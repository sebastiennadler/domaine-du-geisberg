/* Domaine du Geisberg — appliqué avant le premier affichage : classe js + thème clair/sombre mémorisé (évite un flash). */
(function () {
  var d = document.documentElement;
  d.className = d.className.replace('no-js', 'js');
  try {
    var t = localStorage.getItem('geisberg-theme');
    if (t === 'dark' || t === 'light') d.setAttribute('data-theme', t);
  } catch (e) {}
  /* Retour du formulaire Nuitrésa après une demande (#demande-envoyee ou ?demande=envoyee) : le compte n'a qu'une
     adresse de retour pour toutes les langues, l'accueil français. La page Réservation a retenu la langue du visiteur
     pour cet onglet (site.js) : on l'envoie sur l'accueil de sa langue, où s'ouvre la fenêtre de confirmation. */
  try {
    if (d.lang === 'fr' && (location.hash === '#demande-envoyee' || /[?&]demande=envoyee(&|$)/.test(location.search))) {
      var l = sessionStorage.getItem('geisberg-lang');
      sessionStorage.removeItem('geisberg-lang');
      if (/^(en|de|es|pt|nl|zh)$/.test(l)) location.replace(l + '/index.html#demande-envoyee');
    }
  } catch (e) {}
})();

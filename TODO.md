# TODO — ce qu'il reste à faire

Mis à jour le 27/12/2026. Mode « Notes pour Marc » retiré du site de travail le 01/11 (réactivable : `build.py --notes`) ; ce fichier reste la référence. Cocher au fur et à mesure ; une ligne terminée reste cochée (historique).
Règles et décisions : `CLAUDE.md`. Plan complet : `docs/PLAN-DU-SITE.md`.

## 0. À confirmer par Sébastien (avant de commencer la v2)

- [x] Accueil = page de présentation, plus de page « Les gîtes » séparée (20/10).
- [x] Calendriers des deux gîtes sur la page Réservation, au-dessus du formulaire (20/10).
- [x] Texte « gîtes jumeaux » : « Deux gîtes identiques. Réservez l'un des deux, ou les deux pour un groupe. » (20/10).
- [x] Couchage d'appoint : une ligne discrète dans la fiche (20/10).
- [x] Caution : 300 € (ancien site) ; règle générale : ce qui n'est pas dans les directives de Marc vient de l'ancien site (20/10).
- [x] Couleurs : accent aligné sur le bordeaux du logo (20/10).
- [x] Licence : aucune — tout « tous droits réservés » (20/10).
- [x] Menu : « Le domaine & alentours » et « En images » (20/10) ; **réunies en une seule entrée le 27/12** (menu à 4 entrées).
- [x] Bandeau d'accueil : inclinaison 3D à la souris, à l'essai, avec interrupteur pour revenir en arrière (20/10).

## 1. Sauvegarde et structure (étape 1)

- [x] Sauvegarde du site v1 avant toute modification (20/10) : archive `SiteDomaineDuGeisberg-v1-2026-10-20.tar.gz`
      sur le Bureau (104 Mo, sans .git ni vidéos sources), tag git local `v1-2026-10-20` et branche GitHub
      `sauvegarde-v1-2026-10-20` (commit 9b48899).
- [x] Nouvelle structure (`src/`, `assets/`, `tools/`, `tests/`, `dist/`) — pages générées identiques à la v1 (20/10).
- [x] `build.py` : sortie dans `dist/`, option `--prod` (sans notes) (20/10). `.htaccess` et 404 : étape 3 / plus tard.
- [x] `pages.yml` : construit, vérifie (`check.py`), teste (`tests/run.sh`) puis déploie `dist/` (20/10).
- [x] `tools/package.py` : zip de livraison pour DECLIC dans `livraison/` (20/10).
- [x] Tests dans `tests/` (`run.sh`, codes de retour) et documentés dans le README (20/10).
- [x] Resynchroniser le dossier du Mac avec GitHub (autorisation de suppression accordée le 20/10 pour ce dossier).

## 2. Contenu et pages (étape 2 — v2) — fait le 20/10, en ligne sur le site de travail

- [x] Logo intégré (recadré, version pour le mode sombre, favicon, icône Apple, JSON-LD `logo`).
- [x] Photo de nuit retirée partout ; chambre à deux lits ajoutée ; photo des hôtes en tête du bandeau.
- [x] Bandeau : 4 s fixes sur les hôtes puis zoom + déplacement (départ de loin), durée par photo,
      inclinaison à la souris et parallaxe avec interrupteurs `hero_tilt` / `hero_parallax` (`shared.json`).
- [x] Calendriers Nuitrésa uniquement sur Réservation ; bouton « Diaporama » sur le bandeau qui ouvre le
      diaporama complet en superposition (même composant que la page En images).
- [x] Notes pour Marc alimentées par `TODO.md` (clés de page), textes `notes` retirés de `fr.json`.
- [x] Accueil = page de présentation : chiffres clés, galerie 8 photos, fiche unique, tiroir équipement,
      un avis, hôtes et coordonnées, aperçus. Doublons supprimés (tarifs, hôtes, inclus, labels, surfaces).
- [x] Capacité « de 1 à 4 personnes », appoint discret, induction, Wi-Fi fibre, chevaux à la retraite,
      « Deux gîtes identiques ».
- [x] Réservation : calendriers, grille 300 / 350 / 300 / 420, inclus / non fourni, formulaire, accès.
- [x] « En images » à trois onglets ; « Le domaine & alentours » fusionnée ; 7 redirections. Depuis le 27/12 : une seule page « Le domaine & alentours » à cinq onglets (Visite virtuelle, Photos, Vidéos, Le domaine, Aux alentours) ; 8 redirections.
- [x] Traductions des 6 langues faites et relues ; test « aucune clé ne retombe sur le français ».
- [x] Modes clair et sombre vérifiés page par page (test de contraste ≥ 4,5:1).
- [x] 543 tests verts, balayage sans débordement, mise en ligne sur GitHub. Pas de mail à Marc.
- [x] Photos reçues le 27/12 (nuit) et intégrées : deux chambres, le coin salon, la douche (deux vues), le jardin au printemps, la forêt à l'automne. Reste souhaitée : une façade en été.
- [ ] Vérifier les effets du bandeau (zoom, inclinaison, parallaxe) sur un vrai écran ; garder ou non
      l'inclinaison (`hero_tilt` dans `shared.json`, une ligne).

## 3. Référencement (étape 3) — seulement ce qui se fait de notre côté, pour préparer le terrain — fait le 20/10

- [x] Titres (≤ 70 caractères) et descriptions (≤ 160) par page et par langue, un `<h1>` par page, `alt`
      sur toutes les photos ; cartes Twitter ; test automatique des longueurs.
- [x] JSON-LD enrichi : `LodgingBusiness` (logo, offres 300 / 350 / 300 / 420, équipements), fil d'Ariane
      (`BreadcrumbList`), `FAQPage`. `aggregateRating` et `VideoObject` : non ajoutés (les notes des
      plateformes doivent d'abord être rafraîchies et sourcées — § 4 `{ratings}`).
- [x] Page « Questions fréquentes » (12 questions, 7 langues) ; pages de fond en FR, EN, DE : gîte accessible
      PMR Moselle, lac de Creutzwald, entre Saint-Avold et Sarrebruck (textes à faire valider par Marc,
      § 4 `{landing}` et `{faq}`) ; liens en pied de page.
- [x] Page 404 (liens absolus, non indexée) ; sitemap avec les versions linguistiques (`xhtml:link`) ;
      `robots.txt` : interdit sur le site de travail, ouvert dans la version livrée.
- [ ] **Plus tard** (pas dans l'étape 3 — Sébastien, 20/10) : redirections 301 des adresses de l'ancien
      site (liste dans `ancien-site/`) — l'emplacement est prêt dans `src/htaccess` (bloc « À COMPLÉTER »).
- [ ] Après bascule : Search Console + sitemap, Bing, fiche Google Business (Marc), lien vers le site
      depuis Gîtes de France, Clévacances, Airbnb, Abritel.

## 3 bis. Sécurité (audit du 20/10, demandé par Sébastien) — corrections faites le 20/10

- [x] Fragment du mot de passe Nuitrésa retiré du test `tests/test_site.py` (il y figurait depuis le 18/10,
      donc dans l'historique git public — d'où le changement de mot de passe obligatoire, § 5).
- [x] Polices auto-hébergées (`assets/fonts`, licence OFL) : plus aucun appel à Google Fonts (RGPD, vitesse).
- [x] Politique de sécurité de contenu (CSP) en `<meta>` sur chaque page, aucun script en ligne
      (`theme.js`, bloc JSON pour les textes de l'interface, onglets dans `site.js`) ; `referrer` strict.
- [x] `src/htaccess` livré dans le zip : HTTPS forcé + www, HSTS, `frame-ancestors`, `X-Frame-Options`,
      `nosniff`, `Referrer-Policy`, `Permissions-Policy`, versions masquées, fichiers cachés interdits,
      page 404, compression, cache.
- [x] Garde-fous de `tools/package.py` : refus de livrer si notes, `noindex`, `github.io`, script en ligne,
      page sans CSP, ou `.htaccess` / 404 / sitemap / polices manquants.
- [x] Tests : CSP sur chaque page, aucun script ni police externe (hors Nuitrésa), polices servies par le site.
- [ ] Décision Sébastien : réécrire l'historique git pour effacer le fragment de mot de passe (force-push ;
      casse les clones existants) — ou s'en tenir au changement de mot de passe.
- [ ] Optionnel : épingler les actions GitHub sur un SHA ; `sandbox` sur les cadres des calendriers Nuitrésa.
- [ ] Après la bascule : vérifier en ligne les en-têtes (securityheaders.com, observatory.mozilla.org) et
      le HTTPS (ssllabs.com) ; demander à DECLIC de **retirer l'ancien WordPress de la ligne** (fichiers,
      base, extensions) en **gardant une sauvegarde** (archive hors ligne — Sébastien, 20/10) : le laisser en
      ligne, même sans lien, reste une porte d'entrée.

## 4. À demander à Marc (questions ouvertes — Sébastien lui transmet quand il le décide)

Chaque ligne commence par `{clé}` : la clé désigne l'endroit du site où la question s'affiche en mode
« Notes pour Marc » (accueil : hero, h1, facts, gites, fiche, equip, review, hosts, todo · réservation : dispo,
prices, included, widget, access · domaine : domaine_txt, domaine_gal, around, around_gal, leisure, links ·
médias : diapo, videos, visite · avis : ratings, reviews, labels, platforms · mentions : legal).
Sans clé, la ligne va dans la vue d'ensemble de l'accueil.

- [ ] {hero} Le bandeau commence par votre photo (7 s) avec « Agnès et Marc vous accueillent » (fait le 22/10), puis la maison depuis la prairie, les chevaux au soir, le coucher de soleil avec l'accroche des gîtes. Cet ordre vous convient-il ? Avez-vous une photo récente de la façade en été ?
- [x] {facts} Le site affiche « de 1 à 4 personnes » ; la fiche dit, avec la formule de Marc du 27/12 : « Une chauffeuse est transformable en lit de 90 cm dans le séjour ».
- [ ] {gites} 11 photos communes aux deux gîtes depuis le 27/12 (nuit) : deux chambres à deux lits (nouvelle literie), le séjour (trois vues), la cuisine, la salle d'eau (trois vues), le jardin au printemps et la terrasse le soir. L'ancienne chambre et l'ancienne vue de la salle d'eau, qui faisaient double emploi, sont retirées (Sébastien, 27/12). Les photos envoyées le 18/10 sont-elles toutes intégrées ?
- [ ] {fiche} Fiche de l'essentiel : vérifiez chaque ligne (induction, Wi-Fi fibre, horaires 16 h / 10 h, 2 animaux maximum, boulangerie 300 m, restaurant 1 km, supérette 3 km).
- [ ] {review} Quel avis mettre en avant sur l'accueil (parmi les six de la page Avis) ? Celui de Nicolas est affiché en attendant.
- [ ] {hosts} Votre texte « Depuis 2007 » est en place avec la photo d'Agnès, Marc et Urielle. Coordonnées affichées : Marc 07 89 56 74 91, Agnès 06 73 42 05 89, gitevarsberg@hotmail.com — à vérifier.
- [ ] {prices} Tarifs : 300 € (week-end 2 nuits), 350 € (3 nuits), 300 € (4 nuits en semaine), 420 € (5 à 7 nuits), d'après vos réponses du 20/10. Y a-t-il des tarifs par saison (Noël, été) ? Montant de la taxe de séjour ? Caution : chèque à l'arrivée ou empreinte bancaire via Nuitrésa ?
- [x] {included} Inclus / non fourni : corrigé par Marc le 27/12 — « Ménage de finition offert » tout court ; sous « Non fourni » : serviettes de bain, taxe de séjour (touristes adultes uniquement ; pas pour les professionnels en déplacement, sur justificatif de l'employeur), puis « À la fin du séjour, le gîte doit être rendu propre, vaisselle lavée, séchée et rangée. » Depuis le 27/12 (nuit, Sébastien) : la taxe de séjour a sa propre rubrique, à côté de « Inclus dans le prix » et « Non fourni », et la consigne, dans un encadré, est complétée par « Nous réalisons néanmoins un ménage de finition après toute prestation. »
- [ ] {access} Itinéraire correct ? Une consigne d'arrivée (clés, stationnement) à ajouter ?
- [ ] {domaine_txt} Texte « Le domaine » repris de l'ancien site, dernier paragraphe adapté (plus d'équitation, chevaux à la retraite). Garder, raccourcir, réécrire ?
- [ ] {around} Distances : zoo d'Amnéville 55 km, Sainte-Croix 60 km, boucle de la Sarre 80 km restent à confirmer. Vos 4 incontournables ?
- [ ] {links} Liens utiles repris de l'ancien site : lesquels garder ? Ajouter la mairie de Varsberg et l'office de tourisme ?
- [ ] {videos} Titres des trois vidéos à valider. D'autres vidéos (drone, saisons, intérieur) ?
- [ ] {visite} La visite virtuelle date de 2015 : on la garde, comme convenu. Prévoir de nouvelles photos à 360° un jour ?
- [ ] {ratings} Notes des plateformes relevées le 18/10 (à rafraîchir avant la mise en ligne). Mention Airbnb et « Superhôte » : vous gardez tout (réponse du 27/12).
- [ ] {labels} Labels affichés : Gîtes de France, Clévacances, Tourisme & Handicap — toujours valables ? Comme demandé (22/10), plus aucun lien vers ces sites ni vers Airbnb / Abritel : les logos et les notes restent, sans lien. Faut-il aussi retirer les liens vers les sites touristiques (page Le domaine & alentours : lac, Völklingen, offices de tourisme…) ? Pour l'instant ils restent, ouverts dans la même fenêtre.
- [x] Livre d'or Nuitrésa : vide, retiré de la page Avis le 27/12 (Sébastien). À remettre le jour où des avis y sont déposés (commentaire dans `src/templates/pages/avis.html`).
- [ ] {legal} Qui a créé le logo (Synchro, 2014 ?) pour le créditer dans les mentions légales ? Forme juridique à préciser (le SIRET 478 447 790 00013 et le code APE 5520Z sont affichés depuis le 27/12). L'hébergeur affiché est DECLIC : ses coordonnées exactes sont à obtenir (voir section 6).
- [ ] {faq} Page « Questions fréquentes » : 12 réponses écrites d'après vos directives et l'ancien site (animaux, bébés, horaires, caution 300 €, acompte 25 %, Wi-Fi, commerces). À relire et corriger.
- [ ] {landing} Trois pages de fond pour Google (gîte accessible PMR, lac de Creutzwald, entre Saint-Avold et Sarrebruck), en français, anglais et allemand : à relire ; signalez toute inexactitude (distances, activités, labels).
- [ ] Photos : une photo de la façade en été serait bienvenue (séjour, chambres, douche et jardin reçus le 27/12).
- [ ] DECLIC : Sébastien n'a pas leur adresse ; il vous a envoyé la liste des points à voir avec votre ami (coordonnées pour les mentions légales, type d'hébergement, accès pour les mises à jour, sauvegarde puis retrait de l'ancien site à la bascule, collaboration possible). À vous de lui écrire à votre façon, avec Sébastien en destinataire direct pour les réponses techniques.
- [ ] Sécurité de l'ancien site (constaté le 20/10, en lecture seule) : WordPress 5.3 de 2019 avec PHP 7.4 (plus aucun correctif de sécurité depuis novembre 2022), extensions anciennes à failles connues (Slider Revolution 5.4, Contact Form 7 5.1, Photo Gallery 1.5), pas de HTTPS forcé, aucun en-tête de sécurité, Google Analytics sans bandeau de consentement (RGPD). C'est le type de site le plus visé par les piratages automatiques : une raison de plus pour basculer vite, puis de faire retirer l'ancien site de la ligne par DECLIC (en gardant une sauvegarde). Le nouveau site, statique, n'a aucune de ces faiblesses.

## 4 bis. Réponses de Marc du 27/12 (questionnaire « Points à valider ») et questions en suspens

Réponses reçues (document Word rempli par Marc) et ce qui en a été fait :

- [x] Point 1, tarifs : grille du 20/10 confirmée ; 2 et 3 nuits réservées au week-end → § 5 (règle week-end).
- [x] Point 2, week-ends et semaine : « demander à Nuitrésa d'adapter le logiciel » → § 5.
- [x] Point 3, carte bancaire : oui, avec Stripe (compte à créer avec Sébastien) — **abandonné le 27/12 (soir)
      par Sébastien** : ni Stripe ni paiement en ligne.
- [x] Point 4, caution : 300 € par empreinte bancaire, non obligatoire (pas de caution pour les clients habituels)
      — l'empreinte bancaire supposait Stripe : abandonnée le 27/12 (soir) ; la caution reste « non obligatoire ».
- [x] Point 5, personnes et bébés : 1 à 5 personnes ; « pas de limitation du nombre de bébés ni d'enfants ».
- [x] Points 6 et 11, taxe de séjour : 1,50 € à jour, affichée sur le site, encaissée avec le séjour.
- [x] Point 7, contrat : remettre la phrase d'annulation sans frais et « laisser le texte sur le Covid » ; pas
      d'acompte pour les clients habituels.
- [x] Point 9, solde : 15 jours avant l'arrivée ; l'acompte valide la réservation ; clients habituels : paiement
      sur place.
- [x] Point 10, Airbnb : tout garder.
- [ ] Point 8, photos des fiches : pas de réponse (« je ne vois pas le module de réservation sur le site ») — à
      revoir maintenant que le formulaire est affiché sur la page Réservation.

Remarques de Marc du 27/12 (soir), après relecture du site, et ce qui en a été fait (7 langues) :

- [x] « Moins de 4 nuits uniquement les week-ends », en grand : encart en tête des tarifs de la page Réservation
      (pas de clignotement : lisibilité et accessibilité).
- [x] Capacité : « Une chauffeuse est transformable en lit de 90 cm dans le séjour » (fiche, équipements, FAQ).
- [x] VTT : retirés partout (ils ne sont pas à disposition). Cuisine « ouverte sur le salon ».
- [x] « Ménage de finition offert » tout court ; après « Non fourni » : « À la fin du séjour, le gîte doit être
      rendu propre, vaisselle lavée, séchée et rangée. »
- [x] Taxe de séjour : « payable sur place : elle apparaît sur la facture et s'ajoute au montant de la
      location » ; « touristes adultes uniquement » ; « Pour les professionnels en déplacement, la taxe de séjour
      ne s'applique pas (justificatif de l'employeur à fournir) » — confirmé par Sébastien malgré le doute signalé
      (la loi ne cite pas les salariés en déplacement parmi les exonérations).
- [x] Tarifs week-end : « vendredi-samedi 300 €, samedi-dimanche 300 €, samedi-dimanche-lundi 350 € » = des
      nuits (Sébastien) → le site dit « 2 nuits — vendredi et samedi, ou samedi et dimanche : 300 € » et
      « 3 nuits — samedi, dimanche et lundi : 350 € » ; la fiche de l'accueil ne dit plus « à partir de 300 € ».
      **La ligne des 3 nuits a été corrigée dans la nuit du 27/12 (Sébastien) : voir plus bas.**
- [x] Photos retirées : « Chambre à deux lits » (2e photo des gîtes, 11e du diaporama) et « La grotte de Lourdes
      de Varsberg » (alentours). Livre d'or Nuitrésa (vide) retiré de la page Avis.
- [x] Non retenu, à la demande de Sébastien : l'itinéraire (inchangé) et la ligne « Gîtes ruraux · Varsberg ·
      Moselle » (inchangée). Ces remarques venaient de la version allemande retraduite par le navigateur de Marc
      (« Walsberg », « Saint-Avorde », « manoir », « appartements de vacances »…).
- [x] Sébastien (27/12 soir) — la dernière liste de Marc fait foi : le week-end de 3 nuits est celui des nuits
      du samedi, du dimanche et du lundi (350 €) ; celui du vendredi au lundi est retiré du site. 3 nuits de
      week-end coûtent plus cher que 4 nuits en semaine : c'est voulu. **Remplacé par la ligne suivante.**
- [x] Sébastien (27/12, nuit) — **correction du week-end** : « il faut mettre vendredi/samedi/dimanche, ou
      vendredi/samedi ou samedi/dimanche », aux mêmes prix ; « la combinaison avec le lundi n'est pas la bonne ».
      Donc : nuits du vendredi, du samedi et du dimanche 350 € (arrivée le vendredi, départ le lundi) ; du
      vendredi et du samedi 300 € ; du samedi et du dimanche 300 €. Corrigé sur le site dans les 7 langues
      (grille, exemples, texte du formulaire, FAQ, fiche de l'accueil) et dans le document pour Marc (§ 4 ter,
      section 1 et question 2). Rien à changer dans Nuitrésa (prix selon la durée : 3 nuits = 350 €).
- [x] Sébastien (27/12, nuit) — page Réservation : rubrique « Taxe de séjour » à part, comme « Inclus dans le prix »
      et « Non fourni » ; consigne de fin de séjour « légèrement plus en évidence » (encadré) et complétée :
      « Nous réalisons néanmoins un ménage de finition après toute prestation. » Fait dans les 7 langues.
- [x] Sébastien (27/12, nuit) — « la possibilité d'appeler mon papa sur le téléphone peut être mieux mise en avant,
      surtout sur mobile » : bouton rond vert « Appeler » dans l'en-tête de toutes les pages, barre du bas « Réserver »
      et « Appeler » à égalité, deux grands boutons (Marc, Agnès) au-dessus du formulaire, téléphones cliquables en
      pied de page.
- [x] Sébastien (27/12, nuit) — après l'envoi d'une demande, « revenir à l'état initial du site (avec un popup
      éventuellement) » : la fenêtre « Votre demande est bien envoyée » de l'accueil est en place (7 langues) et la
      redirection est réglée dans Nuitrésa (§ 5) ; reste l'essai de bout en bout (§ 5 bis).
- [x] Sébastien (27/12 soir) — taxe de séjour : « applique ce que je t'ai confirmé » (le texte de la communauté
      de communes du Warndt n'a pas été trouvé en ligne).

Questions en suspens (reprises dans le récapitulatif pour Marc du 27/12) :

- [x] Enfants au-delà de 5 personnes dans un gîte : **on ne précise pas** (Sébastien, 27/12 soir). Nuitrésa
      compte les enfants de 2 à 17 ans dans la capacité (1 à 5).
- [ ] Marc — **formule décidée par Sébastien le 27/12 (soir)** : le formulaire du site n'envoie qu'une demande,
      sans paiement (2 nuits minimum) ; lui ou Agnès répondent sous 48 h et la réservation se finalise par
      téléphone ou par e-mail ; ni carte bancaire ni Stripe ; arrivée dans moins de 48 h : par téléphone
      seulement. Lui convient-elle ? Il continue donc à refuser lui-même les demandes hors règle (2 ou 3 nuits
      hors week-end, moins de 4 nuits en semaine).
- [ ] Marc — moyens de paiement annoncés sur le site depuis le 27/12 : virement, chèque, chèques-vacances ANCV,
      espèces (ceux de Nuitrésa et du contrat type). La liste est-elle la bonne ?
- [ ] Marc — contrat : valider le texte exact des passages sur le solde ; fournir le passage Covid s'il l'a ;
      CGV § 4 bis (un appel téléphonique avant toute réservation en ligne) : à garder ? CGV § 19 (caution versée
      à l'arrivée) : à adapter à l'empreinte bancaire ?
- [x] Caution : sans Stripe, plus d'empreinte bancaire. Le site dit seulement « une caution de 300 € peut être
      demandée » ; **ne pas en préciser la forme pour l'instant** (Sébastien, 27/12 soir).
- [ ] Marc — photos du formulaire (point 8) ; taxe de séjour : le tarif 2027 est-il toujours de 1,50 € ?
- [x] Compte Stripe et paiement en ligne de l'acompte : **abandonnés le 27/12 (soir)** (Sébastien : pas de
      facturation ni de paiement automatiques, « trop compliqué »).
- [x] Sébastien — durée maximale : **ne rien plafonner dans Nuitrésa** (27/12 soir).
- [ ] Sébastien — qui écrit à l'assistance Nuitrésa pour la règle week-end : Marc (avec les points à aborder)
      ou lui ?
- [x] Sébastien — session Nuitrésa : « pour l'instant tu ne te déconnectes pas » (27/12 soir). Elle reste ouverte
      dans le navigateur intégré de son Mac.
- [x] Sébastien — nouvelle date de bascule : **on ne précise pas pour l'instant** (27/12 soir).
- [x] Sébastien — anciennes photos à retirer : **validé le 27/12 (nuit)** (« oui, tu peux retirer les deux photos que
      tu proposes de retirer »). L'ancienne chambre (ancienne literie) et l'ancienne vue de la salle d'eau (« La
      salle d'eau, douche à l'italienne ») sont retirées de la galerie des gîtes et du diaporama : 11 et 20 photos.
      La légende « Chambre, lit double ou deux lits séparés » passe sur la nouvelle photo de chambre ; les
      originaux restent dans `assets/photos-sources/`.
- [ ] Sébastien — photo de forêt (`arbre.jpg`) : qui l'a prise, et où ? (crédit, légende plus précise).
- [ ] Sébastien — fiches Nuitrésa : elles gardent leurs 7 photos d'avant ; y mettre aussi les nouvelles ?

## 4 ter. Document « Reste à faire » remis à Sébastien pour Marc le 27/12 (soir)

Word à remplir (cases à cocher, lignes à compléter) et copie PDF, 7 pages, signé « Biz, Sébastien ». Il rappelle
ce qui a changé, ce qu'il reste à faire (relire le site ; dans Nuitrésa : 1 nouvelle demande, 7 acomptes en
attente, 23 factures à éditer, 3 questionnaires à envoyer ; passage Covid et photos à fournir ; DECLIC) et pose
22 questions. Il ne parle ni du mot de passe Nuitrésa, ni d'une limite pour les enfants, ni d'une date de bascule.
**Version corrigée dans la nuit du 27/12** (week-end : 3 nuits = vendredi, samedi et dimanche) : la section 1 et
la question 2 disent la nouvelle règle. Mise à jour une dernière fois le même soir : rubrique « Taxe de séjour »,
consigne de fin de séjour complétée, boutons « Appeler », retour à l'accueil avec un message après une demande, et
les deux demandes d'essai « NADLER TEST » à refuser puis supprimer. Puis, dans la nuit, la question 20 : elle ne
demande plus le SIRET (affiché, avec le code APE 5520Z), seulement le créateur du logo et la forme juridique.
C'est cette dernière version qui est à envoyer.

- [ ] Q1 formule de réservation (simple demande, 48 h, téléphone ou e-mail) · Q2 tarifs du week-end tels qu'affichés ·
      Q3 moyens de paiement · Q4 taxe de séjour 2027 · Q5 tarifs selon la saison · Q6 clients habituels.
- [ ] Q7 contrat, solde à 15 jours (trois passages) · Q8 passage Covid · Q9 dépôt de garantie, art. 19 ·
      Q10 appel avant réservation en ligne, art. 4 bis.
- [ ] Q11 coordonnées · Q12 fiche « L'essentiel » · Q13 avis mis en avant · Q14 trois distances · Q15 liens
      touristiques · Q16 labels · Q17 texte « Le domaine » · Q18 vidéos · Q19 photos des fiches Nuitrésa ·
      Q20 mentions légales (logo, forme juridique ; SIRET et code APE affichés, donnés par Sébastien le 27/12) · Q21 relectures (FAQ, pages pour Google, bandeau).
- [ ] Q22 qui écrit à l'assistance Nuitrésa pour la règle du week-end.
- [ ] À la réception des réponses : les reporter ici, dans `CLAUDE.md`, sur le site et, pour le contrat type,
      seulement après validation écrite de Sébastien.

## 5. Nuitrésa

État relevé dans le compte le 06/12/2026. Marc s'en sert déjà comme planning (réservations saisies depuis août,
calendriers Airbnb, Belvilla et Gîtes de France synchronisés par lui).

- [x] Capacité de chaque gîte : mini 1, maxi 5 (fait par Claude le 06/12, accord de Sébastien).
- [x] Bébés : 10 par gîte (le maximum de Nuitrésa, qui n'a pas de choix « illimité »), en supplément de la
      capacité — Marc ne veut pas de limite (27/12 ; c'était 3 depuis le 06/12).
- [x] Nuits minimum = 2 sur les deux gîtes (06/12). Passé à 5 pendant quelques heures le 27/12 (formule « en
      ligne à partir de 5 nuits »), puis remis à 2 le soir même sur décision de Sébastien : le formulaire n'envoie
      plus qu'une demande.
- [x] Réservation tardive : « La veille, jusqu'à 1h00 » sur les deux gîtes (27/12, Sébastien ; c'était « le jour J,
      jusqu'à 21h00 » depuis le 18/10). C'est le choix le plus strict de Nuitrésa : une demande reste possible
      jusqu'à environ 39 h avant une arrivée à 16 h, pas 48 h → demande au concepteur : un choix « 2 jours avant ».
      Les réservations de dernière minute se font par téléphone (le site le dit).
- [x] Grille n° 1 : 5, 6 ou 7 nuits 420 €, puis 60 € par nuit (déjà en place jusqu'à 16 nuits) ; cases de 17 à
      30 nuits remplies le 27/12 sur les deux gîtes (1 020 € … 1 800 €). Cases de 1 à 4 nuits inchangées (300,
      300, 350, 300 €), utiles aux séjours saisis à la main.
- [x] Au-delà de 30 nuits, la grille n'a pas de case : **ne rien plafonner** (Sébastien, 27/12 soir) ; « Nombre de
      nuits maximum par location » reste « Pas de limitation ».
- [x] **Grille n° 2 nettoyée le 27/12 (soir)** (Sébastien : « nettoie »). Nuitrésa n'a que deux grilles, fixes ; la
      n° 2 n'a pas de dates (« Période inactive ») et ne se supprime pas. Ses anciens prix (3 nuits 300 €, 5 nuits
      300 €, 6 nuits 360 €, 17 à 30 nuits à 0 €) ont été remplacés par ceux de la grille n° 1 sur les deux gîtes :
      34 cases modifiées, vérifié après rechargement, grille n° 1 et dates inchangées. Les deux grilles sont
      maintenant identiques ; la n° 2 reste sans dates.
- [x] Caution : 300 € sur les deux fiches (06/12). Empreinte bancaire : seulement avec Stripe (ci-dessous).
- [x] Descriptifs : Gîte 1 « De 1 à 4 personnes » (capacité affichée voulue par Marc) ; Gîte 2 : la ligne
      « Gîte 1 » en tête est retirée (06/12).
- [x] Photos des fiches : les 8 photos des gîtes du site (1200 × 800) ajoutées aux deux fiches le 06/12 (demande
      de Sébastien, pour le formulaire de réservation) ; à faire valider par Marc. Le 27/12 (soir), la photo
      « chambre à deux lits » en a été retirée, comme sur le site (accord de Sébastien) : 7 photos par gîte.
      Le 27/12 (nuit), le site passe à 11 photos des gîtes (6 nouvelles, 2 anciennes retirées) : les fiches gardent
      les 7 d'avant, dont ces deux anciennes ; leur mise à jour est à décider par Sébastien.
- [ ] **Règle week-end** : Marc veut que 2 et 3 nuits ne soient possibles qu'avec une arrivée le vendredi (ou le samedi pour 2 nuits, celles du samedi et du dimanche : règle fixée par Sébastien dans la nuit du 27/12), 4 nuits
      minimum sinon, et demande que Nuitrésa adapte son logiciel (27/12). **Limites de Nuitrésa relevées le 27/12**
      (fiche d'un gîte et centre d'aide du compte) : un seul minimum de nuits par gîte ; « Arrivée possible… » se
      règle par jour de la semaine, mais pour tous les séjours à la fois ; d'après l'aide, minimum de nuits et
      jours d'arrivée peuvent varier par saison (période de l'année ; aucune saison n'est configurée), pas par
      jour de la semaine ; un seul mode de calcul du prix par gîte, et l'aide précise : « jour de semaine ou date
      + autre critère : ces deux modes s'utilisent seuls » (donc pas de prix selon la durée ET le jour
      d'arrivée) ; remises seulement selon le nombre de nuits, une saison ou une période. → demande au concepteur
      (menu Assistance → Nous contacter) : durée minimale selon le jour d'arrivée ; prix selon la durée et le
      jour d'arrivée ; à défaut, une astuce (une « saison » posée sur chaque vendredi ?). En attendant : 2 nuits
      minimum, arrivée tous les jours, Marc filtre. Le prix ne dépend que du nombre de nuits : d'après les
      réglages, 2 nuits du mardi au jeudi passent à 300 € et 4 nuits du vendredi au mardi coûtent 300 €, moins que
      le week-end de 3 nuits à 350 € ; seule la validation par Marc ou Agnès fait respecter la règle.
      **Depuis le 27/12 (soir)** : le formulaire n'envoie qu'une demande, sans paiement ; la règle est écrite sur
      le site (2 ou 3 nuits = un week-end au tarif week-end, 4 nuits minimum en semaine) et Marc ou Agnès la font
      respecter en répondant. La demande au concepteur reste utile si l'on veut un jour que le formulaire refuse
      lui-même les demandes hors règle.
- [x] **Validation de chaque réservation par un propriétaire** (Sébastien, 27/12) : Configuration → Établissement
      → Comptabilité, « Après paiement, enregistrer la réservation… » = « Une nouvelle demande à accepter »
      (c'était « Validée et acceptée ») ; fait par Claude le 27/12, seul champ modifié. Sans paiement en ligne,
      une demande du formulaire arrive de toute façon dans « Nouvelles demandes ».
- [x] **Pas de paiement en ligne ni de Stripe** (Sébastien, 27/12 soir ; remplace les formules essayées le même
      jour). État du compte relu le 27/12 : « Activer le paiement pour les… » vide, clés Stripe et PayPal vides,
      cautions bancaires désactivées ; « Stripe » retiré des moyens de paiement acceptés (restent chèque,
      chèques-vacances, espèces, virement bancaire). Le formulaire n'envoie donc qu'une demande, qui arrive dans
      « Nouvelles demandes ». Pour mémoire, relevé le même jour : le paiement en ligne de Nuitrésa se fait sur le
      formulaire, au moment de la demande (l'acompte ou la totalité), sans condition de durée ; les e-mails types
      n'ont pas de lien de paiement de l'acompte, seulement `[PAIEMENT_SOLDE_LIEN]` et `[CAUTION_LIEN]`.
- [x] **Redirection après envoi d'une demande** (Configuration → Formulaires → Personnaliser → « Pages de votre
      site ») : champ vide jusqu'au 27/12. Constat après l'essai de Sébastien (§ 5 bis) : sans redirection, le
      formulaire se vide et n'affiche sa confirmation (« Votre demande a bien été envoyée… ») que dans une petite
      fenêtre au milieu du cadre, souvent hors de l'écran — d'où « une page blanche avec un formulaire vide ». La
      demande, elle, est bien enregistrée. **Réglé le 27/12 (nuit) avec l'accord de Sébastien** :
      `https://sebastiennadler.github.io/domaine-du-geisberg/index.html#demande-envoyee` (le site ouvre alors sa
      fenêtre de confirmation sur l'accueil, dans la langue du visiteur). Seul champ modifié, vérifié après
      rechargement et sur le formulaire public (`url_retour`). Autres champs de l'onglet, tous vides et laissés
      tels quels : page contenant le formulaire, redirection après paiement, pages par hébergement, contrat,
      cadeaux, questionnaires.
- [ ] Non vérifié : une demande en attente bloque-t-elle les dates sur les calendriers publics ? Que reçoit le
      voyageur après l'envoi de sa demande ? (Sébastien, 27/12 : « le mail a bien été envoyé à la fin de la
      procédure » ; les e-mails types de Nuitrésa ne montrent pas d'accusé de réception automatique au voyageur.)
- [x] Alertes (relevé le 27/12, Configuration → Établissement → Notifications) : deux canaux, e-mail et
      notification ; pas de SMS. « Nouvelle réservation » : les deux sont activés, l'e-mail part à l'adresse
      principale de l'établissement. « Paiement en ligne reçu » et « Contrat signé » : notification seulement.
      Chaque utilisateur active les notifications sur son appareil (Mon compte → Mes notifications) : un appareil
      actif pour le compte de Marc ; celui d'Agnès est à vérifier depuis son propre compte.
- [ ] Autres limites de Nuitrésa relevées le 27/12 : bébés de 0 à 10 (pas d'« illimité ») ; enfants de 2 à 17 ans
      comptés dans la capacité ; acompte et caution réglés par gîte, identiques pour tous les clients du
      formulaire (montants modifiables à la main sur une réservation saisie par Marc) ; caution bancaire avec
      Stripe seulement, autorisation de 7 jours ; contrat type unique, en français (EN, DE, ES vides) ;
      formulaire en FR, EN, DE, ES (les pages PT, NL, ZH du site l'affichent en anglais).
- [ ] Relance automatique du solde (Configuration → Emails types) : désactivée ; réglable de 1 à 31 jours avant
      l'arrivée → à mettre à 15 jours si Marc et Sébastien sont d'accord.
- [x] Taxe de séjour : 1,50 € confirmé par Marc (27/12), encaissée avec le séjour (réglage Nuitrésa : « recouvrée
      au réel, s'ajoute au prix de la nuitée ») ; le site l'affiche « par adulte et par nuit, ajoutée au total ».
- [ ] Taxe de séjour : vérifier que Nuitrésa ne compte que les adultes (les mineurs sont exonérés, art.
      L. 2333-31 du CGCT) — sinon le site et le formulaire divergent.
- [ ] **Contrat type : ne rien modifier sans validation écrite du texte exact par Sébastien** (27/12 soir).
      Rien n'y a été changé le 27/12. Le tableau « texte actuel → texte proposé » pour le solde à 15 jours
      (« Modalités de réservation », CGV § 5 et § 26) a été remis à Sébastien le 27/12 (soir) et repris dans le
      document pour Marc (§ 4 ter, question 7) : en attente de leur validation.
- [ ] Contrat type : **Marc veut garder le passage Covid** (27/12 : « le covid est encore présent ») ; il a été
      retiré le 06/12 à la demande de Sébastien (« supprime les mesures covid, ce n'est plus d'actualité ») et
      est donc à remettre, **après validation**. Le texte retiré commençait par « MESURES A ADOPTER EN PERIODE DE
      CORONAVIRUS » et contenait « en cas de restrictions de déplacement ordonnées par le gouvernement,
      l'annulation des réservations se fera sans frais ». Il n'a pas été enregistré dans le dépôt et la recherche
      dans la conversation du 06/12 (« Reprise du site Nuirésa ») ne rend pas les sorties d'outils : le texte
      complet est à redemander à Marc (ancien contrat signé, ancien site).
- [ ] Contrat type : **solde à 15 jours** (Marc, 27/12 : « corriger le contrat type »). Relevé le 27/12, trois
      passages se contredisent : « Modalités de réservation » (solde à l'arrivée), CGV § 5 (un mois avant) et
      CGV § 26 (30 jours avant, totalité si réservation à moins de 30 jours). À corriger ensemble, texte exact à
      valider ; ne pas toucher au barème d'annulation du § 9. À voir aussi avec Marc : § 4 bis (réservation en
      ligne seulement après un appel téléphonique), § 19 (caution versée à l'arrivée, alors qu'il choisit
      l'empreinte bancaire) ; les versions EN, DE et ES du contrat sont vides.
- [x] Contrat type : moyens de paiement cités = virement, chèque, chèques-vacances, espèces (pas de carte). Le
      site annonce la même liste depuis le 27/12 (soir), Stripe étant abandonné.
- [x] Formulaire Nuitrésa testé le 06/12 jusqu'à l'étape 4 (sans envoi) puis ajusté : couleurs au bordeaux du
      site, texte d'intro par défaut masqué, champs « Bon cadeau » et « Code promotionnel » masqués,
      hébergements renommés « n° 1 » et « n° 2 » (Nuitrésa affiche le type devant : « Gîte n° 1 »).
- [x] Constats du test du 06/12, tranchés par Marc le 27/12 : taxe de séjour ajoutée au total (site corrigé) ;
      « 1-5 personnes » accepté ; caution par empreinte bancaire ; 3 nuits en semaine à 350 € → règle week-end.
- [ ] La page d'essai ne ferme que l'entrée depuis le site : le formulaire reste joignable par son adresse
      publique Nuitrésa (clé publique). Fermeture complète = couper « Réservation » par gîte dans Nuitrésa.
- [x] Bons cadeaux Nuitrésa : la fonction ne sera pas utilisée (Sébastien, 06/12 ; « enlève l'histoire des bons
      cadeaux », 27/12). « Bon cadeau » est décoché sur les deux gîtes depuis le 27/12 (soir), vérifié après
      rechargement. Dans Configuration → Établissement, aucun paiement n'est activé pour les « Bons & chèques
      cadeaux » ; le réglage « Cadeaux proposés sur le formulaire client » n'a pas de choix « aucun » et reste sur
      « Bons cadeaux séjour uniquement », sans effet puisqu'aucun gîte n'en propose. Les champs « Bon cadeau » du
      formulaire étaient déjà masqués (06/12).
- [ ] Suivi des paiements : 8 réservations en « acompte en attente » (dont des séjours terminés), 7 factures
      émises (3 255 € sur 2026), 19 à éditer — à pointer par Marc s'il veut suivre les paiements dans Nuitrésa.
- [x] **Grille tarifaire alignée sur les directives de Marc du 20/10** (décision de Sébastien le 06/12 : « la
      grille donnée par mon papa prévaut, et doit être la même dans Nuitrésa ») : dans Nuitrésa, 3 nuits
      300 → 350 €, 5 nuits 300 → 420 €, 6 nuits 360 → 420 € sur les deux gîtes ; inchangés : 2 nuits 300 €,
      4 nuits 300 €, 7 nuits 420 €, puis 60 € par nuit. Limite : Nuitrésa ne distingue pas week-end et semaine.
- [x] Réponses de Marc reçues le 27/12 (questionnaire Word rempli) : voir § 4 bis.
- [ ] TVA 10 % à vérifier avec le comptable (Nuitrésa : non assujetti).
- [x] Paiement par carte et empreinte de caution avec Stripe : **abandonnés le 27/12 (soir)**, ni Stripe ni
      PayPal. Pour mémoire, ce qui était prévu : pas de PayPal (Sébastien, 06/12). Relevé le
      06/12 : service de paiement = PayPal sans clé (rien ne fonctionne en ligne), « Stripe » figure dans les
      moyens acceptés, cautions bancaires désactivées. À faire : (1) Marc ou Sébastien crée un compte Stripe au
      nom des gîtes ; (2) Configuration → Établissement → Comptabilité : service = Stripe, coller la clé secrète
      (par Marc ou Sébastien, jamais par Claude), « Gestion des cautions » = activée ; (3) test depuis la page
      de test du site (§ 5 bis). Acompte demandé : 25 % (déjà réglé). Depuis le 27/12 : « Activer le
      paiement pour les… » = « Acomptes des réservations » seulement après cet essai, le formulaire étant limité
      aux séjours de 5 nuits et plus (ci-dessus).
- [ ] Identifiants Nuitrésa : ils sont dans le Word de Marc `CONTRIBUTIONS GITE` (dossier Téléchargements du Mac
      de Sébastien, deux copies), **pas** dans `Reponses-de-Marc-nouveau-site.docx` (questionnaire vide).
- [ ] **Changer le mot de passe Nuitrésa** (Configuration → Mon compte) et le retirer des documents Word : il a
      circulé par mail et un fragment est resté dans l'historique du dépôt public. Pas encore fait au 06/12.
- [ ] Adresse du site dans les fiches : à changer à la bascule seulement.

## 5 bis. Réservation en ligne : fermée le 06/12, rouverte le 27/12

- [x] Formulaire Nuitrésa retiré des pages publiques (`booking_online: false`), message « bientôt » en 7 langues.
- [x] Page de test protégée par mot de passe (`essai-reservation.html`), réservée à Sébastien et Marc.
- [x] Lien « Accès propriétaires (essai) » sur la page Réservation vers la page de test (affiché seulement quand
      elle existe) (06/12).
- [x] Sébastien : créer le secret GitHub `TEST_PAGE_PASSWORD` (Settings → Secrets and variables → Actions),
      fait le 06/12 : la page de test et son lien sont en ligne. (Claude ne peut pas créer de secret GitHub :
      accès refusé par son proxy.)
- [x] Essai d'une demande fait le 27/12 (nuit) depuis le site de travail : la demande arrive bien dans « Nouvelles
      demandes » (n° 52, au nom « NADLER TEST », janvier 2028, 441 € taxe de séjour comprise pour 2 adultes) et un
      e-mail part. Constat : après l'envoi, « une page blanche avec un formulaire vide » → redirection à régler (§ 5).
- [ ] Nouvel essai de bout en bout, par Sébastien ou Marc (Claude n'envoie jamais de demande) : envoyer une demande
      depuis la page Réservation et vérifier le retour à l'accueil avec la fenêtre « Votre demande est bien
      envoyée » ; refaire l'essai une fois depuis une autre langue (la fenêtre doit s'ouvrir dans cette langue).
- [ ] À refuser puis supprimer dans Nuitrésa, par Marc ou Sébastien : les deux demandes d'essai « NADLER TEST » de
      « Nouvelles demandes » (n° 51, plus ancienne, pour octobre 2026, et n° 52). Regarder au passage si une demande
      en attente bloque les dates sur les calendriers publics.
- [x] 27/12 (Sébastien) : formulaire de nouveau affiché sur la page Réservation (`booking_online: true`), pour
      essayer sans mot de passe. La page de test protégée n'est plus générée tant que la réservation est
      ouverte. Retour arrière : `booking_online: false`. À garder à `true` à la bascule.

## 5 ter. Finitions après relecture critique du 06/12

- [x] Titre principal de l'accueil : la ligne « Gîtes ruraux · Varsberg · Moselle » fait partie du `<h1>`
      (mots-clés), l'accroche de Marc est inchangée.
- [x] Titres des pages En images et Avis enrichis (7 langues) ; image de partage en JPEG 1200 × 630
      (`assets/img/partage.jpg`) ; exemple de tarifs sous la grille ; prix insécables sur mobile.
- [x] FAQ « Comment réserver et payer ? » réécrite le 27/12 d'après les réponses de Marc (acompte 25 % qui valide
      la réservation, solde 15 jours avant l'arrivée, caution par empreinte bancaire), dans les 7 langues.
- [x] Mention « Superhôte Airbnb » (page Avis) : Marc garde tout (27/12).
- [ ] Pages de fond (≈ 250 mots chacune) : à étoffer ; synthèse des avis sur l'accueil ; pied de page à alléger ;
      notes des plateformes à rafraîchir puis à transmettre à Google (`aggregateRating`).

## 6. À demander à DECLIC (l'entreprise de l'ami de Marc, qui hébergera le site)

- [ ] Quelle société et quel hébergeur exactement (raison sociale, adresse, téléphone) pour les mentions légales
      « Hébergement » — le site dit « DECLIC (coordonnées à compléter) » en attendant.
- [ ] Souhaitent-ils être mentionnés pour la mise en ligne / le déploiement du site (pied de page ou mentions légales) ?
- [ ] Type d'hébergement (statique suffit), Apache ou autre, HTTPS, accès FTP/SFTP pour Sébastien ; ne rien
      couper avant le feu vert.
- [ ] Le `.htaccess` livré (HTTPS forcé, en-têtes de sécurité, cache, 404) est-il pris en compte
      (`AllowOverride`, modules `rewrite`, `headers`, `expires`, `deflate`) ? Le certificat HTTPS couvre-t-il
      `domainedugeisberg.fr` et `www.` ? (HSTS n'est à activer qu'à cette condition.)
- [ ] À la bascule : retirer l'ancien WordPress de la ligne (fichiers, base de données, PHP) en en gardant une
      sauvegarde hors ligne (archive) — voir § 3 bis.
- [ ] Sébastien n'a pas l'adresse de DECLIC : le mail de questions passe par Marc, qui le fait suivre à son ami
      (points envoyés à Marc le 20/10 ; il rédige lui-même).
- [ ] Bouteille à la mer : Sébastien aimerait proposer ses services (développement, sites, automatisation)
      pour des missions ponctuelles — à glisser dans le mail de livraison ou dans un mail séparé.

## 7. Avant la mise en ligne définitive (étape 4)

- [ ] Mentions légales, à corriger avant la livraison — **signalé à Sébastien le 27/12 (nuit), en attente de sa
      réponse** : le paragraphe « Crédits » dit encore « hébergé par GitHub Pages » (l'hébergeur affiché doit être
      DECLIC) et « Google Fonts » (les polices sont hébergées sur le site) ; « Données personnelles » ne parle que
      de l'e-mail, pas du formulaire de demande Nuitrésa ni de la visite virtuelle (hdmedia).
- [ ] `build.py --prod` ; `check.py` 0 erreur ; tests verts ; balayage ; relecture des 7 langues.
- [ ] `tools/package.py` → zip ; livraison à DECLIC ; mise en ligne par DECLIC ; vérification en ligne
      (HTTPS, langues, formulaire, calendriers, redirections, 404).
- [ ] **Plus tard** : le mail à DECLIC pour la livraison (Sébastien, 20/10) — pas avant que le site soit prêt.
- [ ] Adresse du nouveau site dans Nuitrésa (fiches des gîtes) et sur les plateformes.
- [ ] Nuitrésa, « Redirection après envoi d'une demande » (Configuration → Formulaires → Personnalisation) : remplacer
      l'adresse du site de travail par `https://www.domainedugeisberg.fr/index.html#demande-envoyee`, puis vérifier
      que la fenêtre de confirmation s'ouvre sur l'accueil après une demande.
- [ ] Site de travail GitHub : `noindex` ou conservation en préproduction (décider).
- [ ] Mettre à jour `docs/PLAN-DU-SITE.md` (registre) et archiver la v2 (tag `v2-<date>`).

## Fait

- [x] 18/10 — Nuitrésa intégré (calendriers par gîte, formulaire avec estimation globale, livre d'or) ;
      réservation tardive 21 h ; notes pour Marc exhaustives ; 495 tests ; Urielle dans les légendes.
- [x] 19/10 — Mails préparés (notes, nom de domaine — caduc, plan de simplification) ; SMS calendriers.
- [x] 20/10 — Réponses de Marc intégrées dans `CLAUDE.md` et `docs/PLAN-DU-SITE.md` ; `TODO.md` créé.
- [x] 20/10 — Étape 1 (structure) et étape 2 (v2 du contenu) en ligne sur le site de travail.
- [x] 20/10 — Étape 3 (référencement côté site : titres, descriptions, JSON-LD, FAQ, 3 pages de fond, 404,
      sitemap) et audit de sécurité (CSP, polices locales, `.htaccess`, garde-fous de livraison).
- [x] 06/12 — Réglages Nuitrésa, réservation en ligne fermée, page de test, relecture critique, PDF pour Marc.
- [x] 27/12 — Réponses de Marc intégrées : textes du site (taxe de séjour, solde, caution) dans les 7 langues,
      formulaire rouvert sur la page Réservation, bébés à 10 dans Nuitrésa ; récapitulatif pour Marc.
- [x] 27/12 — Nuitrésa : chaque réservation est validée par un propriétaire (réglage « Après paiement ») ;
      alertes et paiement avant validation vérifiés (§ 5).
- [x] 27/12 — Formule « en ligne à partir de 5 nuits » : dans Nuitrésa, minimum de 5 nuits, réservation tardive
      « la veille, jusqu'à 1h00 », grille complétée de 17 à 30 nuits ; sur le site (7 langues), page Réservation
      et FAQ réécrites (5 nuits et plus en ligne, confirmation sous 48 h, week-ends et 4 nuits par téléphone ou
      e-mail, dernière minute par téléphone), téléphones au-dessus du formulaire, ligne « nuit supplémentaire :
      60 € » dans la grille ; 1041 tests.
- [x] 27/12 (soir) — Formule abandonnée le jour même : plus de paiement en ligne ni de Stripe. Dans Nuitrésa,
      minimum remis à 2 nuits, « Stripe » retiré des moyens de paiement acceptés (réservation tardive « la veille,
      jusqu'à 1h00 » et grille conservées). Sur le site (7 langues) : « Demande de réservation » à la place de
      « Réserver en ligne », simple demande sans paiement finalisée par téléphone ou par e-mail, 2 ou 3 nuits =
      week-end au tarif week-end, plus de carte ni d'empreinte bancaire dans les textes.
- [x] 27/12 (soir) — Remarques de Marc après relecture (§ 4 bis) appliquées dans les 7 langues : encart « Moins de
      4 nuits : uniquement le week-end », chauffeuse, VTT retirés, cuisine ouverte sur le salon, ménage de
      finition, consigne de fin de séjour, taxe de séjour (payable sur place, touristes adultes, professionnels
      exonérés), week-end avec arrivée le vendredi ou le samedi ; deux photos retirées (chambre à deux lits,
      grotte de Lourdes) ; livre d'or Nuitrésa retiré de la page Avis.
- [x] 27/12 (soir) — « En images » et « Le domaine & alentours » réunies : menu à 4 entrées, page à cinq onglets
      avec la visite virtuelle en premier (lancée au clic), bouton « Visite virtuelle 360° » sur l'accueil,
      anciennes adresses redirigées, 7 langues. Dans Nuitrésa : photo « chambre à deux lits » retirée des deux
      fiches, « Bon cadeau » décoché sur les deux gîtes, grille n° 2 alignée sur la n° 1 ; rien n'est plafonné ;
      contrat type non touché (validation écrite exigée).
- [x] 27/12 (nuit) — Document « Reste à faire » pour Marc (Word à cases cliquables et PDF, 22 questions) ; session
      Nuitrésa laissée ouverte à la demande de Sébastien. Week-end corrigé sur le site (7 langues) et dans le
      document : 3 nuits = nuits du vendredi, du samedi et du dimanche (350 €), 2 nuits = vendredi et samedi, ou
      samedi et dimanche (300 €) ; la combinaison samedi-dimanche-lundi est retirée.
- [x] 27/12 (nuit) — Page Réservation : rubrique « Taxe de séjour » à part, consigne de fin de séjour en encadré et
      complétée ; boutons « Appeler » mis en avant (en-tête, barre du bas, au-dessus du formulaire, pied de page) ;
      accueil : fenêtre « Votre demande est bien envoyée » pour le retour du formulaire Nuitrésa, dans les 7 langues.
- [x] 27/12 (nuit) — Mentions légales : code APE 5520Z ajouté à côté du SIRET (« Éditeur du site », 7 langues) ;
      valeurs de référence dans `shared.json`, test ; question 20 du document pour Marc mise à jour.
- [x] 27/12 (nuit) — Nouvelles photos en ligne (dix fichiers reçus) : galerie des gîtes 13 photos, diaporama 22,
      alentours 6 (la forêt à l'automne), douche et barres d'appui sur la page « gîte accessible PMR » ; deux
      photos déjà en ligne remplacées par leurs versions plus grandes. Puis, avec l'accord de Sébastien, deux
      anciennes photos retirées (ancienne chambre, ancienne vue de la salle d'eau) : 11 photos des gîtes, 20 au
      diaporama.

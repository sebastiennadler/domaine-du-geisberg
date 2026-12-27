# Plan du site — Domaine du Geisberg

Ce document décrit le site **en entier**, assez précisément pour le **recréer de zéro** : identité,
contenus, pages, structure du code, génération, référencement, tests, livraison. Les règles et décisions
qui priment sont dans `CLAUDE.md` ; ce qu'il reste à faire est dans `TODO.md`. La partie 9 est le
**registre daté des directives** reçues depuis le début du projet.

Versions : v1 (site actuel, octobre 2026) → **v2** (structure cible décrite ici, à construire).

---

## 1. Identité

| Élément | Valeur |
|---|---|
| Nom | Domaine du Geisberg — Gîtes ruraux, Varsberg |
| Propriétaires / hôtes | Agnès et Marc Nadler, hôtes depuis 2007 ; Urielle, leur malinoise ; chevaux à la retraite |
| Adresse | 6 rue du Geisberg, 57880 Varsberg (Moselle, Grand Est) — GPS 49.1712729, 6.6259474 |
| Contact | Marc 07 89 56 74 91 · Agnès 06 73 42 05 89 · gitevarsberg@hotmail.com |
| Site | `https://www.domainedugeisberg.fr` (DECLIC) ; site de travail `https://sebastiennadler.github.io/domaine-du-geisberg/` |
| Labels | Gîtes de France, Clévacances, Tourisme & Handicap |
| Plateformes | Gîtes de France, Clévacances, Airbnb (gîte 1 et 2), Abritel / Expedia (gîte 1 et 2) ; Superhôte Airbnb |
| Réservation | Nuitrésa (clé publique `e8dc8870f783d664870e89ac71801620`, gîtes 1100 et 1101) |
| Logo | `assets/photos-sources/logo/logo-geisberg.png` — maison dessinée, bordeaux `#7a1f2b` env., vert olive `#5b6b2f` env., vert clair `#a8c45a` env. |
| Accroche | « Au cœur de la nature, deux gîtes d'exception à proximité immédiate de la forêt » |
| Mentions légales | SIRET 478 447 790 00013 · code APE 5520Z · TVA FR44 478447790 · éditeur Marc Nadler · hébergeur DECLIC (GitHub Pages pour le site de travail) |

**Direction artistique (v1, à conserver sauf décision)** : naturel, calme, chaleureux. Fond crème
`#f5f2ea`, vert profond `#2b5240` (accent), cuivre `#a2652f` (accent secondaire), thème sombre
automatique. Titres *Playfair Display* (600/700), texte *Nunito Sans* (400/700/800). Coins arrondis
14 px, ombres douces, animations discrètes (désactivées si `prefers-reduced-motion`).
**Décidé le 20/10** : l'accent cuivre est remplacé par le bordeaux du logo (le logo doit s'intégrer).

## 2. Contenus (source : `src/content/`)

- `shared.json` : données communes à toutes les langues (nom, adresse, téléphones, e-mail, GPS, tarifs,
  capacité, SIRET, listes de photos par section, labels, plateformes et notes, avis, distances, liens,
  crédits, Nuitrésa, visite virtuelle, vidéos).
- `fr.json` : tous les textes en français (référence) + les notes pour Marc. `en/de/es/pt/nl/zh.json` :
  traductions, mêmes clés ; toute clé absente **retombe sur le français** (`deep_merge`).
- `images.json` : généré par `tools/photos.py` (tailles, fichiers, point focal).

### 2.1 Textes de référence validés
- Accroche (ci-dessus). Phrase hôtes : « Depuis 2007, année d'ouverture de nos gîtes, nous avons aimé
  partager avec nos hôtes de toutes nationalités, notre façon de vivre et de découvrir la leur. C'est un
  moyen pour nous de découvrir d'autres pays et cultures et de faire découvrir à d'autres les richesses de
  notre région et pays. L'usage régulier des langues allemandes et anglaises est un exercice plaisant et
  dépaysant. »
- Gîtes jumeaux : « Deux gîtes identiques. Réservez l'un des deux, ou les deux pour un groupe. » (validé)
- Capacité : « de 1 à 4 personnes » (+ « Une chauffeuse est transformable en lit de 90 cm dans le séjour », formule de Marc du 27/12).

### 2.2 Fiche d'un gîte (une seule, les deux sont identiques)
Séjour avec cuisine ouverte sur le salon · 2 chambres, 2 lits de 90 × 190 chacune · salle d'eau accessible PMR
(douche à l'italienne, WC) · 60 m² · terrasse privée, salon de jardin, barbecue · parking privé ·
Wi-Fi fibre · chauffage au sol par géothermie · plaque à induction, four, micro-ondes, lave-vaisselle,
lave-linge, congélateur · téléviseur écran plat · équipement bébé sur demande (lit, baignoire, chaise
haute) · animaux acceptés (2 max, sans supplément) · non fumeur · arrivée 16 h,
départ 10 h · boulangerie 300 m, restaurant 1 km, supérette 3 km.
**Inclus** : lits faits à l'arrivée, draps, toutes charges (électricité, eau, chauffage), ménage de
finition offert. **Non fourni** : serviettes de bain ; taxe de séjour (touristes adultes uniquement, pas pour les
professionnels en déplacement sur justificatif de l'employeur). Puis : « À la fin du séjour, le gîte doit être
rendu propre, vaisselle lavée, séchée et rangée. » Pas de VTT à disposition (Marc, 27/12).

### 2.3 Tarifs (par gîte)
Week-end 2 nuits (vendredi et samedi, ou samedi et dimanche) 300 € · week-end 3 nuits (vendredi, samedi et
dimanche, départ le lundi) 350 € · semaine 4 nuits (arrivée dimanche à jeudi, minimum 4 nuits hors week-end) 300 € · 5 à 7 nuits 420 € · nuit
supplémentaire au-delà de 7 nuits 60 €. En grand sur la page : « Moins de 4 nuits : uniquement le week-end ».
Acompte 25 % (il valide la réservation), solde 15 jours avant l'arrivée. Taxe de séjour : 1,50 € par adulte et
par nuit, payable sur place, portée sur la facture. Règlement par virement, chèque, chèques-vacances ANCV ou
espèces ; ni carte ni paiement en ligne (Sébastien, 27/12 soir). Caution : 300 €, « peut être demandée ».

### 2.4 Autour
Distances validées : lac de Creutzwald 6 km (base nautique, pêche, tennis), piscine de Creutzwald 7 km,
gare de Saint-Avold 15 km, cimetière américain 15 km, golf 15 km, Völklingen 28 km, musée des mineurs
31 km, Calypso 35 km, Centre Pompidou-Metz 40 km, Bliesbruck 61 km. À confirmer : zoo d'Amnéville,
Sainte-Croix, boucle de la Sarre. Sur place : randonnée, forêts, commerces à proximité (plus d'équitation).

### 2.5 Photos
- `photos-sources/` (originaux, suivis par git) → `tools/photos.py` → `img/<section>/<nom>-<largeur>.webp`
  (800 / 1280 / 1920 px) + `images.json`. Chaque photo a un identifiant `section/nom` utilisé dans `shared.json`.
- Sections : `hero` (bandeau d'accueil), `domaine`, `gites` (communes aux deux gîtes), `autour`, `logos`,
  `videos` (vignettes). **Retirée** : `hero/maison-neige-soir` (mur sali). Photo des hôtes : `domaine/agnes-marc`.
- Légendes dans `fr.json` (`captions`), dans l'ordre des listes de `shared.json`.
- Catalogue `src/catalog/photos.json` : pour chaque photo, `id`, `src` et, au besoin, `widths`, `crop` (recadrage en
  fractions), `pos` (point gardé visible dans les vignettes) et `quality`. Depuis le 27/12 (nuit) : 11 photos des
  gîtes (deux chambres, trois vues du séjour, cuisine, trois vues de la salle d'eau, jardin au printemps,
  terrasse le soir), 20 au diaporama, 6 aux alentours (dont la forêt à l'automne) ; `shared.json` →
  `landing_photo3` ajoute une photo à une page de fond (la douche et ses barres d'appui sur la page PMR).
- Vidéos : `videos-sources/` (non suivi) → `tools/videos.py` → `videos/*.mp4` + vignettes. Trois clips :
  chant des oiseaux, balade avec les chevaux et Urielle, chevreuil. Audio du diaporama : `audio/chants-oiseaux.mp3` (Wikimedia Commons).

## 3. Pages et navigation (v2 cible)

Notes pour Marc : elles viennent de `TODO.md` (`- [ ] {clé} texte` dans les sections 4 et 5) ; `build.py` les injecte via la macro `note('clé')` des gabarits (`partials/_macros.html`), en FR et hors `--prod`.

Principe : **simple en surface, complet en profondeur**. Chaque information n'a qu'un seul « chez-soi » ;
les autres pages y renvoient. L'essentiel (quoi, combien, réserver) tient en trois écrans ; le détail
est dans des tiroirs (`<details>`) ou des pages de fond.

Menu (4 entrées depuis le 27/12 + bouton « Réserver » toujours visible + langues + thème) :

| # | Page | Fichier | Contenu, dans l'ordre |
|---|---|---|---|
| 1 | **Accueil** (présentation) | `index.html` | Bandeau : photo d'Agnès, Marc et Urielle 7 s avec « Agnès et Marc vous accueillent », puis photos de la maison (fondu) avec l'accroche des gîtes. Accroche + 2 boutons (Voir les gîtes / Réserver). Chiffres clés : 2 gîtes identiques · 60 m² · de 1 à 4 personnes · accessible PMR · animaux. Galerie des gîtes (11 photos communes depuis le 27/12, 7 auparavant) + 2 phrases. Fiche unique (9 lignes, dont les tarifs du week-end et de la semaine) + tiroir « Tout l'équipement » (5 groupes). Un seul avis (`featured_review` dans shared.json) + lien Avis. Hôtes « depuis 2007 » + coordonnées. Aperçus (photo + 2 lignes + lien) : Visite virtuelle, Le domaine & alentours (depuis le 27/12). Bouton « Visite virtuelle 360° » à côté du titre « Deux gîtes identiques » (27/12). Bouton « Diaporama » sur le bandeau (superposition). **Fait le 20/10.** Depuis le 27/12 : fenêtre « Votre demande est bien envoyée » (`<dialog id="fenetre-demande">`), fermée par défaut, ouverte par `site.js` quand l'adresse porte `#demande-envoyee` — c'est là que le formulaire Nuitrésa renvoie après l'envoi d'une demande. |
| 2 | **Réservation** | `reservation.html` | Disponibilités : 2 calendriers Nuitrésa (Gîte 1, Gîte 2). Tarifs (grille 2.3) + trois rubriques : inclus, non fourni, taxe de séjour (à part depuis le 27/12), puis la consigne de fin de séjour en encadré. Question « Vous préférez nous appeler ? » et deux grands boutons (Marc, Agnès). Formulaire Nuitrésa unique (option estimation globale). Accès (itinéraire, train, carte, coordonnées). **Fait le 20/10.** |
| 3 | **Le domaine & alentours** | `le-domaine.html` | **Depuis le 27/12, une seule page avec « En images ».** Titre et phrase d'introduction, puis cinq onglets en pastilles : **Visite virtuelle** (ouverte par défaut : photo du séjour et bouton « Lancer la visite virtuelle », cadre hdmedia chargé au clic), **Photos** (diaporama plein écran, 5 s, pause, chants d'oiseaux), **Vidéos** (3 clips), **Le domaine** (texte, photo d'Urielle, galerie de 6 photos), **Aux alentours** (bandeau panorama, 9 sites avec distances et photos, galerie de 6 photos, loisirs, liens utiles). Le même diaporama s'ouvre en superposition depuis le bouton du bandeau d'accueil. |
| — | ~~En images~~ | `medias.html` | **Fusionnée le 27/12** dans « Le domaine & alentours » : `medias.html` redirige vers `le-domaine.html#diaporama`. |
| 5 | **Avis** | `avis.html` | Notes des plateformes, 6 avis, labels, « où réserver ». Le livre d'or Nuitrésa, vide, a été retiré le 27/12. |
| — | Mentions légales | `mentions-legales.html` | Éditeur, hébergeur, propriété intellectuelle, données, crédits. Lien en pied de page seulement. |
| — | Redirections | `gites.html`, `diaporama.html`, `videos.html`, `visite.html`, `autour.html`, `gite-1.html`, `gite-2.html` | Pages de redirection (meta refresh + lien) vers leur nouveau « chez-soi », pour ne casser aucun lien existant. |
| — | Questions fréquentes | `questions.html` | 12 questions / réponses en tiroirs (`t.faq.items`), données structurées `FAQPage`, 7 langues. Lien en pied de page. **Fait le 20/10.** |
| — | Pages de fond (référencement) | `gite-accessible-pmr-moselle.html`, `gite-lac-de-creutzwald.html`, `gites-saint-avold-sarrebruck.html` | Un gabarit (`pages/landing.html`), contenu `t.landing[page]` : titre, accroche, photo de bandeau, 3 sections, photo secondaire, faits (dl), boutons. **FR, EN, DE seulement** (`PAGE_LANGS` dans `build.py`). Liens en pied de page. **Fait le 20/10.** |
| — | Page 404 | `404.html` (racine) | Français, liens absolus (racine du site de travail ou « / » en `--prod`) vers l'accueil de chaque langue, `noindex`, sans canonical. GitHub Pages la sert automatiquement, Apache via `ErrorDocument` (`.htaccess`). **Fait le 20/10.** |

Pied de page (toutes pages) : logo, adresse, téléphones, e-mail, labels (petits), langues, mentions
légales, « Notes pour Marc » (FR).

Pied de page : lien « Questions fréquentes » dans toutes les langues ; liens vers les trois pages de fond
en FR, EN et DE.

## 4. Structure du code (v2 cible, claire et réutilisable)

```
CLAUDE.md                 directives (source de vérité)       README.md   doc technique
TODO.md                   reste à faire                        docs/       plan, rapports, guide PDF
src/
  content/                shared.json, fr.json, en.json, … (textes et données)
  templates/
    base.html             squelette commun (head SEO, en-tête, pied, notes, scripts)
    partials/             _hero.html, _fiche.html, _calendriers.html, _widget.html, _reviews.html, _redirect.html
    pages/                index.html, reservation.html, le-domaine.html, avis.html, mentions-legales.html
  css/style.css           une feuille, sections commentées (variables → composants → pages → notes → effets)
  js/site.js              un script, sections commentées (thème, menu, bandeau, galerie, notes, calendriers, effets)
assets/
  photos-sources/         originaux (dont logo/)              img/   dérivés webp générés (suivis par git)
  videos-sources/         originaux (non suivis)              videos/ audio/
tools/
  build.py                génère dist/ : 7 langues × pages, sitemap.xml, robots.txt, redirections, .htaccess
  check.py                vérifie dist/ : liens, images, dimensions, poids, canonical/hreflang, JSON-LD
  photos.py  videos.py    dérivés d'images / de vidéos          fetch_commons.py, fetch_audio.py : médias libres
  package.py              crée la livraison pour DECLIC : zip de dist/ horodaté
tests/
  run.sh                  serveur local sur dist/ + les deux scripts (code de retour non nul en cas d'échec)
  test_site.py            tests fonctionnels Playwright (≈ 500, réseau coupé)
  sweep.py                balayage des débordements, toutes pages, 320 → 1366 px
dist/                     généré, NON suivi par git ; c'est ce qui est publié (GitHub Pages) et livré (DECLIC)
.github/workflows/        pages.yml (build + tests + déploiement de dist/), liens.yml (lundi : liens externes),
                          photos-commons.yml, audio-commons.yml
```

Règles : contenu ≠ gabarit ≠ style ≠ script (jamais de texte en dur dans un gabarit) ; une page = un
gabarit ; un composant réutilisé = un partial ; toute donnée = `shared.json` ; tout texte = `<langue>.json`.
Le HTML généré ne se modifie jamais à la main. Python 3 + Jinja2 + Pillow ; Node uniquement pour Playwright.

Migration v1 → v2 : **faite le 20/10** (étape 1) — pages générées identiques à la v1 octet pour octet.

## 5. Génération (`tools/build.py`)

Pour chaque langue (FR à la racine, autres dans `/en/`, `/de/`… ) et chaque page : rendu Jinja2 de
`base.html` + gabarit de page avec `t` (textes de la langue, repli FR), `s` (données), `images`, helpers
`pic()` (balise `<picture>` responsive avec `srcset`, dimensions, `loading="lazy"` sauf le bandeau),
`src()`/`url()`, `nr_lang` (langue des cadres Nuitrésa : FR, EN, DE, ES, sinon EN), `csp` (politique de
sécurité, partie 8 bis), `prod`. Empreinte des fichiers CSS/JS dans l'URL (`?v=<hash>`) pour le cache. Puis
`sitemap.xml` (toutes langues, `xhtml:link` hreflang par page, sans mentions légales), `robots.txt`
(`Disallow: /` sur le site de travail, `Allow` en `--prod`), pages de redirection, `404.html`, et en `--prod`
`.htaccess` (copie de `src/htaccess`). `PAGES`, `PAGE_LANGS` (pages limitées à certaines langues),
`PAGE_TEMPLATE` (gabarit partagé) et `NO_SITEMAP` pilotent la liste des pages.

Le `head` de chaque page : `<title>` et `meta description` par page et par langue (`meta` dans
`<langue>.json`), `canonical`, `hreflang` × 7 + `x-default`, Open Graph (titre, description, image = logo
ou photo de la maison, locale), cartes Twitter, icônes, préchargement de la première photo du bandeau,
`referrer` strict, **CSP**, **JSON-LD** `LodgingBusiness` (nom, adresse, GPS, téléphone, e-mail, horaires,
équipements, images, fondateurs, logo, offres 300 / 350 / 300 / 420) + `BreadcrumbList` (hors accueil) ;
bloc `jsonld` par page (`FAQPage` sur la FAQ). Aucun script en ligne : `js/theme.js` (bloquant, minuscule)
puis la feuille de style ; les textes de l'interface vont dans `<script type="application/json" id="ui-strings">`.

## 6. Référencement (plan — carte blanche) — points 1 à 3 faits côté site le 20/10 (sauf redirections 301)

1. **Technique** : un `<title>` unique par page (« Gîtes ruraux à Varsberg, Moselle — Domaine du
   Geisberg »), descriptions de 150 caractères, un seul `<h1>` par page, hiérarchie h2/h3, `alt`
   descriptifs sur toutes les photos, canonical + hreflang, sitemap, robots, pages rapides (déjà :
   webp responsive, ≈ 350 Ko avant photos), HTTPS, 404 propre, redirections 301 des anciennes adresses.
2. **Données structurées** : `LodgingBusiness` enrichi (`priceRange`, `amenityFeature` complets,
   `aggregateRating` à partir des plateformes si on cite la source, `makesOffer` pour les tarifs) ;
   `BreadcrumbList` ; `VideoObject` pour les vidéos ; `FAQPage` sur une page questions fréquentes.
3. **Contenu** : mots-clés naturels dans les titres et premiers paragraphes — gîte Varsberg, gîte Moselle,
   gîte accessible handicap / PMR, gîte près de Saint-Avold, Creutzwald, Sarrebruck, lac de Creutzwald,
   forêt du Warndt, Gîtes de France Moselle. Pages de fond dédiées (partie 3). Page « Questions
   fréquentes » (animaux, bébés, arrivée, caution, accessibilité, week-end). Textes en 7 langues avec
   `hreflang` : visibilité en Allemagne, Luxembourg, Belgique, Pays-Bas.
4. **Local** : fiche Google Business Profile à jour et reliée au site (Marc), même nom / adresse /
   téléphone partout (site, Google, Gîtes de France, Clévacances, Airbnb, Abritel), lien vers le site
   depuis chaque fiche de plateforme et depuis la mairie / l'office de tourisme si possible.
5. **Suivi** : Google Search Console (propriété `domainedugeisberg.fr`, envoi du sitemap) et Bing
   Webmaster, après la bascule ; vérification trimestrielle des liens (déjà automatisée).

## 7. Hébergement, livraison et bascule

- **Site de travail** : GitHub Pages, déployé à chaque push sur `main` (`pages.yml`). Marc relit là.
- **Livraison à DECLIC** : `tools/package.py` produit `livraison/domainedugeisberg-<date>.zip` = contenu
  de `dist/` (HTML des 7 langues, css, js, img, videos, audio, sitemap, robots, `.htaccess`, 404).
  Avant de livrer : `SITE_URL` = `https://www.domainedugeisberg.fr`, retirer le bouton « Notes pour Marc »
  (option `--prod` du build), contrôles de la partie 8.
- **`.htaccess`** (`src/htaccess`, livré en `--prod` ; si DECLIC est sous Apache — à leur demander) :
  redirection HTTP → HTTPS et `domainedugeisberg.fr` → `www`, en-têtes de sécurité (HSTS, `frame-ancestors`,
  `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, versions masquées), fichiers cachés
  interdits, page 404, cache long pour `img/css/js/fonts` (empreintes dans les URL), compression ; les
  redirections 301 des anciennes adresses du site 2014 y seront ajoutées plus tard (bloc « À COMPLÉTER »).
- **À demander à DECLIC** : type d'hébergement (statique suffit), Apache ou autre, HTTPS (Let's Encrypt),
  un accès FTP/SFTP pour Sébastien (sinon livraison par zip à chaque mise à jour), ne rien couper avant
  le feu vert.
- **Checklist de bascule** : (1) tout `TODO.md` « avant mise en ligne » coché ; (2) Nuitrésa = planning
  de référence, réglages faits, une demande test par Marc ; (3) livraison à DECLIC et mise en ligne ;
  (4) vérifier en ligne : HTTPS, 7 langues, formulaire, calendriers, redirections ; (5) Search Console +
  sitemap ; (6) mettre l'adresse du nouveau site dans Nuitrésa et sur les plateformes ; (7) retirer
  GitHub Pages de l'index (`robots` noindex sur le site de travail) ou le laisser en préproduction.

## 8. Tests et contrôles

- `tools/check.py` : liens internes, fichiers référencés, dimensions des images, poids de l'accueil,
  pages générées seulement. 0 erreur exigé.
- `tests/test_site.py` (Playwright, Chromium, réseau externe coupé, serveur local `python3 -m http.server`
  servant `dist/` sous `/domaine-du-geisberg/`) : contenu et traductions, pages des 7 langues (menu, hreflang,
  CSP, aucun script ni police externe, longueurs titre/description), polices locales, menu et tiroir mobile,
  bandeau, galerie / visionneuse, diaporama, vidéos, cadres Nuitrésa par langue, boutons Réserver,
  notes pour Marc (présence, panneau, absence de secrets), langues, contrastes clair/sombre, FAQ, pages de fond,
  sitemap, 404, redirections, audit d'accessibilité axe-core (WCAG 2.1 A/AA, deux thèmes, FR et DE, zéro
  violation). 1 074 tests au 27/12 (nuit), tous verts (≈ 980 après la fusion des pages du même jour).
- `tests/sweep.py` : aucune largeur de 320 à 1366 px ne provoque de défilement horizontal.
- Vérification visuelle dans le navigateur (ordinateur + mobile) après chaque mise en ligne.
- Automatique : liens externes chaque lundi (`liens.yml`, rapport `docs/liens-rapport.md`).

## 8 bis. Sécurité (audit du 20/10)

Règles : aucun secret dans le dépôt public (ni fragment : un test en contenait un du 18 au 20/10 → mot de
passe Nuitrésa à changer par Marc) ; aucun script en ligne ; CSP générée par `build.py` (`default-src 'self'` ;
scripts et cadres : site + `public.nuit-resa.com` + `www.hdmedia.fr` ; styles en ligne tolérés pour les attributs
`style` et la feuille injectée par le widget Nuitrésa ; `object-src 'none'`, `base-uri`, `form-action`,
`upgrade-insecure-requests`) ; polices auto-hébergées (`assets/fonts`, OFL, sous-ensembles latin + latin-ext,
`@font-face` dans `style.css`) ; `.htaccess` (partie 7) ; `tools/package.py` refuse de livrer si une page
manque de CSP, contient un script en ligne, une note, `noindex` ou `github.io`, ou s'il manque `.htaccess`,
`404.html`, `sitemap.xml` ou `fonts/`. Le formulaire Nuitrésa (cadre externe) ne peut pas être filtré par le
site : ses plafonds (1 à 5 personnes ; bébés : 10, le maximum de Nuitrésa, depuis le 27/12) se règlent dans les fiches de Marc. Ancien site : WordPress 5.3 /
PHP 7.4, extensions à failles connues, pas de HTTPS forcé, Analytics sans consentement → à faire retirer de la ligne par
DECLIC après la bascule, avec une sauvegarde hors ligne (note pour Marc dans `TODO.md` § 4).

## 9. Registre des directives (chronologique)

**Sébastien — règles permanentes** : expliquer avant d'agir sur son Mac ; jamais de suppression sans
double confirmation ; le tenir informé ; messages à son père signés « Biz » ; demander confirmation en
cas de doute ou de contradiction et tenir `CLAUDE.md` à jour.

| Date | Source | Directive |
|---|---|---|
| 18/10 | Marc | Accroche « Au cœur de la nature… » ; 60 m², 4 personnes (2 par chambre) ; distances lac 6, gare 15, piscine 7 ; texte hôtes « Depuis 2007… » ; photos envoyées ; pas de nom pour les gîtes (permutés parfois) ; Bed Booking remplacé par Nuitrésa ; onglet « Visite du gîte » ; incontournables : lac 6, cimetière américain 15, musée des mineurs 31, Völklingen 28, Bliesbruck 61, Pompidou 40 km. |
| 18/10 | Sébastien | Réservation tardive 21 h sur les deux gîtes (seule modification Nuitrésa autorisée) ; ne rien toucher d'autre dans Nuitrésa ; week-ends acceptés ; notes pour Marc exhaustives, y compris les problèmes et la sécurité ; garder le lien vers l'ancien site dans Nuitrésa ; fichiers hors site déplacés sur le Bureau ; aucune demande de réservation test. |
| 18/10 | Sébastien | Le chien s'appelle Urielle. Mails préparés, jamais envoyés par Claude. |
| 19/10 | Marc | Photos des gîtes : ne pas insister sur le lit du salon (exceptionnel) ; 4 personnes ; il corrigera Nuitrésa ; plaque à induction ; pas de surfaces par pièce ; Wi-Fi fibre ; textes « gîtes jumeaux » (2 variantes) ; une page disponibilité avec les deux gîtes ; « Agnès et Marc vous accueillent » en accueil, puis photos de la maison et des gîtes ; Nuitrésa référence début 2027 ou à la bascule. |
| 19/10 | Sébastien | Hébergement : analyse GitHub ; code ouvert envisagé (contenus protégés) ; surfaces par pièce retirées ; visite 360° conservée ; mails à Marc et au prestataire préparés (devenus caducs le 20/10 pour le domaine). |
| 20/10 | Marc | Accueil : photo Agnès-Marc-Urielle ≈ 4 s puis maison, puis photos + description des gîtes sur la même page, équipements possibles sur la même page ; induction ; OK 5 entrées (à voir monté) ; 4 personnes + 1 appoint 90 cm (chauffeuse) ; plus d'équitation, chevaux à la retraite ; grille tarifaire (300/350/300/420) ; page Avis inchangée ; rester chez DECLIC (facturé jusqu'au 30/11/2027), bascule faite par DECLIC ; inclus : lits faits, charges, ménage de finition (logement rendu propre), serviettes non fournies ; référencement : carte blanche, plusieurs pages si utile ; utiliser le logo. |
| 20/10 | Sébastien (soir) | Calendriers uniquement sur Réservation ; notes pour Marc alimentées par `TODO.md` (référence unique, « au bon endroit ») ; vérifier toutes les langues et la qualité des traductions ; vérifier modes sombre et clair ; bandeau : partir de loin puis zoomer, zoom + déplacement, 4 s fixes sur la photo des hôtes, parallaxe légère (3D) ; pas de licence ; caution 300 € (repli ancien site) ; accent bordeaux ; pas de mail à Marc pour l'instant ; référencement côté site seulement ; redirections et mail DECLIC plus tard. |
| 20/10 | Sébastien | Retirer la photo de nuit de la maison (mur sali) ; on garde l'hébergeur, on fournit le site, DECLIC le met en ligne ; GitHub reste le site de travail ; un gîte doit être réservable pour une personne seule ; `CLAUDE.md` = source de vérité, `TODO.md`, plan complet, structure de code claire et réutilisable ; demander confirmation avant de corriger une directive contredite. |
| 20/10 | Sébastien (nuit) | Les 60 personnes / 12 bébés du formulaire viennent de Nuitrésa : limiter à 5 personnes et 3 bébés par gîte (réglage des fiches par Marc) ; audit complet de la sécurité du site ; mettre en avant les failles de l'ancien site dans les notes pour Marc si elles sont plus critiques (pour accélérer la bascule) ; l'adresse e-mail de Sébastien reste en clair dans le pied de page ; mentions légales : l'hébergeur affiché est DECLIC, jamais GitHub ; questions à poser à DECLIC (hébergeur, mention, collaboration). |
| 22/10 | Marc (via Sébastien) | Plus de liens vers les plateformes et labels (logos et notes sans lien) ; tout lien restant dans la même fenêtre ; texte du bandeau selon la photo (« Agnès et Marc vous accueillent » sur la photo des hôtes, accroche des gîtes ensuite) ; 7 s sur la première photo (4 + 3). |
| 27/12 | Marc (questionnaire « Points à valider » rempli) | Grille du 20/10 confirmée, 2 et 3 nuits réservées au week-end : demander à Nuitrésa d'adapter son logiciel ; carte bancaire oui, avec Stripe ; caution 300 € par empreinte bancaire, non obligatoire (pas pour les clients habituels) ; 1 à 5 personnes, pas de limite pour les bébés ni les enfants ; taxe de séjour 1,50 € à afficher, encaissée avec le séjour ; garder le texte Covid du contrat ; acompte qui valide la réservation, solde 15 jours avant l'arrivée (contrat type à corriger), clients habituels : paiement sur place sans acompte ; mentions Airbnb conservées ; photos des fiches : pas de réponse (module de réservation non trouvé). |
| 27/12 | Sébastien | Avancer sans attendre toutes les réponses, quitte à revenir en arrière ; formulaire de réservation de nouveau affiché directement, sans mot de passe (remplace la directive du 06/12) ; accord pour se connecter à Nuitrésa ; récapitulatif pour Marc de ce qui a été fait et des questions en suspens. |
| 27/12 | Sébastien (après-midi) | Chaque réservation est validée par un propriétaire, Marc ou Agnès (réglage Nuitrésa « Après paiement » = « Une nouvelle demande à accepter ») ; pas de paiement avant la validation, donc pas de paiement en ligne des réservations sur le formulaire (à confirmer : l'acompte sans carte, ou un lien de paiement de l'acompte à demander à Nuitrésa). |
| 27/12 | Sébastien (après-midi, suite) | Réservation en ligne à partir de 5 nuits seulement (minimum de 5 nuits dans Nuitrésa) ; week-ends (2 ou 3 nuits) et séjours de 4 nuits hors formulaire, par téléphone ou e-mail, saisis à la main par Marc ou Agnès ; 5, 6 ou 7 nuits 420 €, puis 60 € par nuit à partir de la 8e (grille complétée jusqu'à 30 nuits) ; toute réservation en ligne reste validée par un propriétaire, réponse sous 48 h ; pas de réservation en ligne pour une arrivée dans moins de 48 h (réglage le plus strict de Nuitrésa : la veille jusqu'à 1 h ; remplace la directive du 18/10), mais dernière minute possible en appelant directement, et le site le dit ; paiement en ligne envisagé pour ces seuls séjours une fois Stripe relié (remplace « pas de paiement avant la validation »). |
| 27/12 | Sébastien (soir) | On arrête la facturation et le paiement automatiques : pas de Stripe, pas de carte, pas d'empreinte bancaire (« trop compliqué » ; remplace les formules de l'après-midi et les réponses de Marc sur la carte et l'empreinte) ; plus de « réservation en ligne » mais seulement une « demande de réservation » par le formulaire, sans paiement, finalisée par téléphone ou par e-mail avec Marc ou Agnès ; minimum du formulaire remis à 2 nuits, en précisant sur le site que 2 ou 3 nuits = un week-end au tarif week-end ; « Stripe » retiré des moyens de paiement acceptés dans Nuitrésa. Restent du même jour : réponse sous 48 h, arrivée dans moins de 48 h par téléphone, 60 € par nuit au-delà de 7 nuits. |
| 27/12 | Marc (remarques après relecture, soir) | En grand : « Moins de 4 nuits uniquement les week-ends » ; « Une chauffeuse est transformable en lit de 90 cm dans le séjour » ; pas de VTT ; cuisine ouverte sur le salon ; « Ménage de finition offert » tout court, et après « Non fourni » : « À la fin du séjour le gîte doit être rendu propre, vaisselle lavée séchée et rangée » ; taxe de séjour payable sur place, portée sur la facture, touristes adultes uniquement, pas pour les professionnels en déplacement (justificatif de l'employeur) ; tarifs week-end : vendredi-samedi 300 €, samedi-dimanche 300 €, samedi-dimanche-lundi 350 € ; retirer la photo « chambre à deux lits » (2e des gîtes, 11e du diaporama) et la 1re de la 2e ligne des alentours. Une partie de ses remarques venait de la version allemande retraduite par son navigateur (« Walsberg », « manoir »…). |
| 27/12 | Sébastien (soir, suite) | Appliquer les remarques de Marc, sauf l'itinéraire (« garde celui existant ») et la ligne « Gîtes ruraux · Varsberg · Moselle » (inchangée, « surtout pas Walsberg ») ; les jours des tarifs week-end sont des nuits (arrivée possible le samedi) ; l'exonération de taxe de séjour des professionnels est confirmée (« communauté de communes du Warndt ») ; photo à retirer des alentours : la grotte de Lourdes ; la photo « chambre à deux lits » sort aussi des deux fiches Nuitrésa ; retirer le livre d'or Nuitrésa, vide ; « En images » et « Le domaine & alentours » dans une même entrée de menu, nommée « Le domaine & alentours », avec la visite virtuelle mise en avant, navigation simple et claire. |
| 27/12 | Sébastien (soir, réponses aux dernières questions) | Week-end : la dernière liste de Marc fait foi (3 nuits = samedi, dimanche et lundi ; plus de 3 nuits du vendredi au lundi) ; 3 nuits de week-end plus chères que 4 nuits en semaine, c'est voulu ; taxe de séjour : appliquer ce qui est confirmé ; ne rien plafonner dans Nuitrésa ; nettoyer Nuitrésa (grille n° 2) et « enlever l'histoire des bons cadeaux » ; ne pas préciser la forme de la caution pour l'instant ; contrat type : « fais ce qui est défini et au mieux » ; ni limite pour les enfants ni date de bascule à préciser. |
| 27/12 | Sébastien (soir, fin) | Contrat type : ne rien modifier sans validation écrite du texte exact (« surtout si quelque chose a déjà été fait ») — remplace « fais ce qui est défini et au mieux » ; commencer par le site, Nuitrésa à la fin. Fusion faite : menu à 4 entrées, page « Le domaine & alentours » à cinq onglets (Visite virtuelle, Photos, Vidéos, Le domaine, Aux alentours), visite virtuelle lancée au clic, bouton « Visite virtuelle 360° » sur l'accueil. |
| 27/12 | Sébastien (soir, document pour Marc) | Un fichier Word ou PDF pour informer Marc de ce qu'il reste à faire, avec des questions à choix multiples et des paragraphes à compléter : document « Reste à faire » (Word à cases cliquables et copie PDF, 7 pages, 22 questions, liste dans `TODO.md` § 4 ter), remis à Sébastien qui l'envoie lui-même ; il ne parle ni du mot de passe Nuitrésa, ni d'une limite pour les enfants, ni d'une date de bascule. « Pour l'instant tu ne te déconnectes pas de Nuitrésa » : la session reste ouverte jusqu'à nouvel ordre (exception à la déconnexion en fin de session). |
| 27/12 | Sébastien (nuit) | Week-end : « il faut mettre vendredi/samedi/dimanche, ou vendredi/samedi ou samedi/dimanche », « avec le même prix que l'on a précisé » (3 nuits 350 €, 2 nuits 300 €) ; « la combinaison avec le lundi n'est pas la bonne » — remplace « la dernière liste de Marc fait foi » du même soir. Site corrigé dans les 7 langues (grille, exemples, texte du formulaire, FAQ, fiche de l'accueil) ; document pour Marc corrigé (section 1 et question 2) ; rien à changer dans Nuitrésa (prix selon la durée). |
| 27/12 | Sébastien (nuit, après son essai du formulaire) | Après l'envoi d'une demande, « une page blanche avec un formulaire vide » au lieu d'un message de confirmation : « revenir à l'état initial du site après la demande de réservation (avec un popup éventuellement) » → fenêtre « Votre demande est bien envoyée » sur l'accueil, ouverte au retour du formulaire (réglage Nuitrésa « Redirection après envoi d'une demande », à faire sur son accord). Taxe de séjour : « une rubrique à part comme Inclus dans le prix et Non fourni ». Consigne de fin de séjour « légèrement plus en évidence », complétée par « Nous réalisons néanmoins un ménage de finition après toute prestation. » « La possibilité d'appeler mon papa sur le téléphone peut être mieux mise en avant, surtout sur mobile » → bouton Appeler dans l'en-tête, barre du bas à égalité avec Réserver, deux grands boutons au-dessus du formulaire. |
| 27/12 | Sébastien (nuit) | « À rajouter pour les mentions légales : SIRET / 47844779000013, CODE APE / 552OZ » : le SIRET y était déjà (même numéro, écrit 478 447 790 00013) ; le code APE est ajouté dans « Éditeur du site », dans les 7 langues, écrit 5520Z (« 552OZ » lu avec un zéro : quatre chiffres et une lettre ; non vérifié au répertoire Sirene). Valeurs de référence dans `shared.json`, test ajouté ; question 20 du document pour Marc mise à jour. Signalé à Sébastien, sans rien corriger : « Crédits » dit encore « hébergé par GitHub Pages » et « Google Fonts », et « Données personnelles » ne parle pas du formulaire Nuitrésa (`TODO.md` § 7). |
| 27/12 | Sébastien (nuit, dix photos jointes) | « J'aimerais que tu mettes ces nouvelles photos sur le site aux bons emplacements (en reconnaissant bien de quoi il s'agit) » ; « tu peux éventuellement supprimer d'anciennes photos s'il y en a de trop ; demande-moi tout de même en validation ce que tu peux supprimer ». Reconnues : la forêt à l'automne, le jardin au printemps (salon de jardin, barbecue), le coin salon et son téléviseur, deux chambres à deux lits (dont une reçue en double), le séjour vers la terrasse et la salle d'eau accessible (déjà en ligne, fichiers remplacés par ces versions plus grandes), deux vues de la douche et de ses barres d'appui. Placées dans la galerie des gîtes (13 photos), le diaporama (22), la galerie des alentours (6) et la page « gîte accessible PMR ». Rien de retiré : deux anciennes photos proposées à Sébastien (ancienne chambre, ancienne vue de la salle d'eau). Les fiches Nuitrésa ne sont pas touchées. |
| 27/12 | Sébastien (nuit) | « Oui, tu peux retirer les deux photos que tu proposes de retirer » : l'ancienne chambre et l'ancienne vue de la salle d'eau sortent de la galerie des gîtes et du diaporama (11 et 20 photos) ; leurs originaux restent dans `assets/photos-sources/` ; la légende « Chambre, lit double ou deux lits séparés » passe sur la nouvelle photo de chambre. Les fiches Nuitrésa gardent leurs 7 photos d'avant, dont ces deux-là. |

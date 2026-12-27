# CLAUDE.md — Directives du projet (source de vérité)

Ce fichier est lu automatiquement par Claude Code au début de chaque session de travail sur ce dépôt.
C'est la **référence unique** des règles et des décisions du projet : en cas de conflit avec un autre
document, c'est ce fichier qui fait foi, et c'est ici qu'on met à jour une décision.

- `README.md` : documentation technique (comment modifier, régénérer, publier).
- `docs/PLAN-DU-SITE.md` : plan complet du site, instructions pour le recréer de zéro, registre daté des directives.
- `TODO.md` : tout ce qu'il reste à faire, par priorité.

**Règle n° 1 — en cas de contradiction ou de doute, demander avant de corriger.** Si une nouvelle demande
contredit une directive ci-dessous, le signaler explicitement (« ceci contredit la directive X du … »),
demander confirmation à Sébastien, puis mettre ce fichier à jour. Les points marqués **[À CONFIRMER]**
sont des interprétations en attente de validation.

---

## 1. Le projet

- Refonte du site des gîtes des parents de Sébastien, **Marc et Agnès Nadler** : *Domaine du Geisberg*,
  6 rue du Geisberg, 57880 Varsberg (Moselle). Deux gîtes identiques de 60 m², 4 personnes, accessibles PMR.
- Ancien site : `http://www.domainedugeisberg.fr`, réalisé et hébergé par **DECLIC** (société d'un ami de Marc).
  Hébergement déjà facturé jusqu'au **30/11/2027**.
- Rôles : **Sébastien** = développeur, décideur technique, seul interlocuteur de Claude ;
  **Marc** = propriétaire, valide les contenus, règle Nuitrésa ; **Claude** = exécute, documente, alerte.
- **Site de travail** : GitHub Pages — `https://sebastiennadler.github.io/domaine-du-geisberg/`
  (dépôt `sebastiennadler/domaine-du-geisberg`). C'est là que Marc relit et valide.
- **Mentions légales** : l'hébergeur affiché est **DECLIC** (jamais GitHub, qui n'est que le site de travail) ;
  ses coordonnées exactes et sa mention éventuelle pour le déploiement sont à lui demander (`TODO.md` § 6).
  Sébastien souhaite aussi lui proposer ses services (missions ponctuelles) — à mentionner dans le mail.
- **SIRET et code APE** (Sébastien, 27/12, nuit : « à rajouter pour les mentions légales ») : le paragraphe
  « Éditeur du site » affiche **SIRET 478 447 790 00013** (il y était déjà, c'est le même numéro) et
  **code APE 5520Z** (ajouté le 27/12), dans les 7 langues. Sébastien avait écrit « 552OZ », avec la lettre O :
  lu comme 5520Z, un code APE s'écrivant avec quatre chiffres et une lettre (55.20Z : hébergement touristique
  et autre hébergement de courte durée) ; non vérifié au répertoire Sirene, que Claude n'a pas pu consulter.
  Valeurs de référence dans `shared.json` (`siret`, `ape`, `tva`) ; un test vérifie que les 7 pages les
  affichent. La forme juridique reste à demander à Marc.
- **Mise en ligne définitive** : l'hébergeur actuel (DECLIC) est conservé. Sébastien lui **fournit le site**
  (dossier de fichiers statiques) et DECLIC le met en ligne sur `domainedugeisberg.fr`. **Pas de transfert
  de nom de domaine** ni de changement d'hébergeur pour l'instant (« plus tard on verra »).
- Objectif de bascule : **entre fin novembre et fin décembre 2026**. Nuitrésa devient le planning de
  référence de Marc au plus tard à la bascule (début 2027 sinon).

## 2. Règles de travail (demandées par Sébastien)

### Sur son ordinateur et sur le dépôt
- **Expliquer avant d'agir** sur son Mac et obtenir sa permission ; le tenir régulièrement informé de
  l'avancement ; le prévenir quand une tâche est interrompue.
- **Ne jamais supprimer** un fichier ou un dossier sur son Mac sans **double confirmation explicite**.
  À défaut : déplacer (sur le Bureau, ou dans `_to_delete/`).
- **Dépôt** : la branche `main` sur GitHub est la référence ; Claude travaille dans son clone cloud, commite
  et pousse (messages de commit en français). Le dossier du Mac (`~/Desktop/SiteDomaineDuGeisberg`) est une
  copie de travail à resynchroniser (`git pull`) — ce qui exige l'autorisation de supprimer des fichiers dans
  ce dossier (git l'exige pour ses verrous et pour remplacer des fichiers) : à demander avec la double
  confirmation. Tant qu'elle n'est pas accordée, les fichiers sont recopiés dans le dossier sans git.
- Un changement important se fait sur une **branche** (`etape-N-…`), fusionnée dans `main` seulement quand
  `check.py` et les tests sont verts : le site de travail n'est jamais cassé.
- Les fichiers sans rapport avec le site ne restent pas dans le dossier du site (déplacés sur le Bureau).
- Outils ponctuels (scripts de migration) : dans `archives/outils-ponctuels/` (non suivi par git).
- **Sauvegarde avant toute série de modifications importantes** : archive `.tar.gz` du dossier sur le
  Bureau + branche `sauvegarde-<version>-<date>` sur GitHub (les tags ne passent pas par le proxy).
  Sauvegarde v1 faite le 20/10 : `SiteDomaineDuGeisberg-v1-2026-10-20.tar.gz`, branche `sauvegarde-v1-2026-10-20`.

### Nuitrésa (compte de Marc — identifiants transmis par Sébastien)
- **Ne JAMAIS envoyer de demande de réservation**, test ou non, par le formulaire Nuitrésa. La seule
  demande test sera faite par Marc, à son nom, une seule fois, puis refusée par lui.
- **Ne RIEN modifier dans le compte Nuitrésa** sans accord explicite de Sébastien. Seule modification
  autorisée et faite (18/10) : « réservation tardive » = le jour J jusqu'à 21 h, pour les deux gîtes
  (remplacée le 27/12, voir « Réservation tardive » plus bas).
  Tout le reste (capacité, nuits minimum, tarifs, caution, TVA, photos…) est **à faire par Marc** ; le site
  se contente de le signaler dans les notes.
  **Exception du 06/12 (accord explicite de Sébastien)** : Claude a réglé lui-même, sur les deux gîtes, la
  capacité (1 à 5), les bébés (3, en supplément), les nuits minimum (2), la caution (300 €) et les descriptifs
  (Gîte 1 : « De 1 à 4 personnes » ; Gîte 2 : ligne « Gîte 1 » retirée). La grille tarifaire de Nuitrésa a été alignée
  sur celle de Marc du 20/10 (3 nuits 350 €, 5 et 6 nuits 420 €). **Non touchés** : le paiement (Stripe à créer), la TVA, les
  réservations existantes, et la **synchronisation des calendriers** des plateformes (Airbnb, Belvilla, Gîtes
  de France, déjà reliées par Marc) : **ne relier ni délier aucune plateforme** (Sébastien, 06/12).
- **Les instructions de Marc prévalent** (Sébastien, 06/12) : quand ses directives (réponses du 20/10) et un
  réglage de Nuitrésa divergent, ce sont ses directives qui font foi, le site et Nuitrésa doivent dire la même
  chose, et chaque point sensible lui est soumis avec ses options (PDF « Points à valider »).
- **Pas de PayPal** comme moyen de paiement (Sébastien, 06/12) : le paiement par carte passera par Stripe.
  **Depuis le 27/12 (soir) : ni PayPal ni Stripe, aucun paiement en ligne** (voir plus bas).
- Laisser le lien vers **l'ancien site** dans les fiches Nuitrésa jusqu'à la bascule.
- Le **mot de passe** Nuitrésa ne doit apparaître nulle part (notes, dépôt, docs, messages, **tests**) — pas
  même un fragment : un test en contenait un du 18 au 20/10 (dépôt public, historique conservé), d'où le
  changement de mot de passe rendu obligatoire pour Marc (`TODO.md` § 5). Se déconnecter de Nuitrésa en fin
  de session — **sauf décision contraire de Sébastien : le 27/12 (soir), « pour l'instant tu ne te déconnectes
  pas de Nuitrésa »** (la session reste ouverte dans le navigateur intégré de son Mac, il n'a plus le mot de
  passe sous la main). Ne pas se déconnecter tant qu'il ne le demande pas.
- Le formulaire Nuitrésa est un cadre d'un autre domaine : le site ne peut pas filtrer ses champs (personnes,
  bébés). Les plafonds viennent des fiches de Marc : **1 à 5 personnes** par gîte (enfants de 2 à 17 ans
  compris) ; bébés : **pas de limite voulue par Marc** (27/12) — Nuitrésa n'a pas de choix « illimité », son
  maximum (10, en supplément de la capacité) est réglé sur les deux gîtes depuis le 27/12.
- **Réglage du 27/12 (accord de Sébastien)** : bébés 3 → 10 sur les deux gîtes, rien d'autre. Le **contrat type**
  n'a pas été touché : ses corrections (solde à 15 jours, passage Covid à remettre, caution, carte bancaire)
  attendent la validation du texte exact par Sébastien et Marc (`TODO.md` § 4 bis).
- **Chaque réservation est validée par un propriétaire** (Sébastien, 27/12) : aucune réservation n'est acceptée
  d'office ; toute demande arrive dans « Nouvelles demandes » et c'est Marc ou Agnès qui l'accepte ou la refuse,
  **sous 48 h** (délai annoncé sur le site ; Nuitrésa n'a pas de réglage pour cela). Réglage fait le 27/12 avec
  son accord (Configuration → Établissement → Comptabilité) : « Après paiement, enregistrer la réservation… » =
  « Une nouvelle demande à accepter » (c'était « Validée et acceptée »). Alertes : « Nouvelle réservation » part
  par e-mail (adresse principale de l'établissement) et par notification sur les appareils où Nuitrésa est
  installé ; Nuitrésa n'envoie pas de SMS.
- **Aucun paiement ni facturation automatiques, pas de Stripe** (Sébastien, 27/12 soir : « trop compliqué », avec
  des cas particuliers comme la taxe de séjour due par les touristes et non par les travailleurs). Ceci
  **remplace** les formules essayées le même jour (« pas de paiement avant la validation », puis « réservation
  et paiement en ligne à partir de 5 nuits ») et les réponses de Marc du 27/12 sur la carte bancaire et
  l'empreinte de caution (points 3 et 4), qui supposaient Stripe. Dans Nuitrésa : aucun paiement en ligne
  n'est activé (« Activer le paiement pour les… » vide, clés Stripe et PayPal vides, cautions bancaires
  désactivées) et « Stripe » a été retiré des moyens de paiement acceptés le 27/12 (restent chèque,
  chèques-vacances, espèces, virement). **Ne rien activer de tout cela sans nouvelle décision de Sébastien.**
- **Le formulaire n'envoie qu'une demande** (Sébastien, 27/12 soir) : sans paiement, elle arrive dans « Nouvelles
  demandes » et n'engage rien ; la réservation se **finalise par téléphone ou par e-mail** avec Marc ou Agnès,
  qui l'acceptent ensuite dans Nuitrésa. Durée minimale du formulaire : **2 nuits** (remise le 27/12 soir ;
  5 nuits pendant quelques heures le même jour). Le site doit **préciser que 2 ou 3 nuits = un week-end**
  (arrivée le vendredi, ou le samedi pour 2 nuits seulement : voir « Tarifs ») au tarif week-end, et 4 nuits
  minimum en semaine : Nuitrésa ne sait pas l'imposer, c'est la réponse de Marc ou Agnès qui fait respecter la
  règle.
- **Photos des fiches** (accord de Sébastien, 27/12 soir) : la photo « Chambre à deux lits », que Marc a fait
  retirer du site, est **retirée des deux fiches Nuitrésa** depuis le 27/12 (il en reste 7 par gîte).
- **Réservation tardive** (Sébastien, 27/12 ; remplace la directive du 18/10) : pas de réservation en ligne pour
  une arrivée dans moins de 48 h ; une réservation de dernière minute reste possible en appelant directement
  Marc ou Agnès, et le site le dit. Réglage du 27/12 sur les deux gîtes : « La veille, jusqu'à 1h00 », le choix
  le plus strict de Nuitrésa, soit environ 39 h avant une arrivée à 16 h (48 h exactes : à demander au
  concepteur).
- **Grille** (Sébastien, 27/12) : 5, 6 ou 7 nuits 420 €, puis 60 € par nuit à partir de la 8e. Déjà en place
  jusqu'à 16 nuits ; cases de 17 à 30 nuits remplies le 27/12 sur les deux gîtes (1 020 € … 1 800 €). Au-delà
  de 30 nuits la grille n'a pas de case, et la durée maximale reste « pas de limitation » : **ne rien
  plafonner dans Nuitrésa** (Sébastien, 27/12 soir).
- **Ménage dans Nuitrésa** (Sébastien, 27/12 soir : « nettoie, et enlève l'histoire des bons cadeaux ») :
  « Bon cadeau » est **décoché sur les deux gîtes** depuis le 27/12 ; la grille n° 2 (sans dates, « période
  inactive », non supprimable) a reçu les prix de la grille n° 1 à la place de ses anciens prix (34 cases, les
  deux gîtes) : les deux grilles sont identiques. Détail dans `TODO.md` § 5.
- **Redirection après envoi d'une demande** (accord de Sébastien du 27/12, nuit, donné sur la question posée) :
  dans Configuration → Formulaires → Personnaliser → « Pages de votre site », le champ « Redirection après envoi
  d'une demande » vaut `https://sebastiennadler.github.io/domaine-du-geisberg/index.html#demande-envoyee`. Il était
  vide, et c'est le seul champ modifié (vérifié après rechargement, puis sur le formulaire public : son champ
  caché `url_retour` porte cette adresse, en français comme en allemand). Les autres adresses de l'onglet restent
  vides. **À remplacer par l'adresse du site définitif à la bascule.**
- **Contrat type : ne RIEN y modifier sans validation écrite du texte exact par Sébastien** (27/12 soir :
  « Fais absolument valider pour le contrat type, ne fais rien toi-même surtout sans validation ! Surtout si
  quelque chose a déjà été fait ! » ; ceci remplace son « fais ce qui est défini et au mieux » du même soir).
  Rien n'y a été changé le 27/12. Seule modification passée : le 06/12, à sa demande (« supprime les mesures
  covid, ce n'est plus d'actualité »), le passage final « MESURES A ADOPTER EN PERIODE DE CORONAVIRUS » a été
  retiré, et avec lui la phrase « en cas de restrictions de déplacement ordonnées par le gouvernement,
  l'annulation des réservations se fera sans frais » ; Marc veut garder ce passage (27/12). Claude prépare en
  lecture seule un tableau « texte actuel → texte proposé » (solde à 15 jours, passage Covid) à faire valider.

### Sécurité (audit du 20/10, règles permanentes)
- **Aucun secret dans le dépôt** (public) : ni mot de passe, ni fragment, ni jeton ; les seules valeurs
  présentes sont publiques par nature (clé Nuitrésa, coordonnées des gîtes, adresse de Sébastien — qu'il a
  choisi de laisser en clair dans le pied de page, 20/10).
- **Aucun script en ligne** dans les gabarits : tout script est un fichier de `src/js/` (ou le chargeur
  Nuitrésa) ; les données passent par des blocs `application/json`. La **CSP** générée par `build.py`
  (balise `<meta>`) n'autorise que le site, `public.nuit-resa.com` et `hdmedia.fr` ; tout nouveau service
  externe doit y être ajouté (et justifié). `tools/package.py` refuse de livrer sinon.
- **Polices auto-hébergées** (`assets/fonts`, OFL) : jamais de Google Fonts ni d'autre ressource tierce qui
  transmettrait l'adresse des visiteurs (RGPD) ; pas de statistiques (Analytics) sans décision explicite et
  bandeau de consentement.
- `src/htaccess` (livré dans `dist/.htaccess` par `--prod`) porte HTTPS forcé, HSTS, `frame-ancestors`, etc. ;
  les redirections de l'ancien site y seront ajoutées plus tard (bloc « À COMPLÉTER »).
- Ancien site (WordPress 5.3 / PHP 7.4, extensions à failles connues, pas de HTTPS forcé, Analytics sans
  consentement) : constats consignés dans `TODO.md` § 4 (note pour Marc) ; à faire **retirer de la ligne** par
  DECLIC après la bascule, **en gardant une sauvegarde** hors ligne (Sébastien, 20/10).

### Qualité, avant toute mise en ligne (GitHub ou DECLIC)
- `python3 tools/build.py` puis `python3 tools/check.py` : **0 erreur**.
- `bash tests/run.sh` : tests Playwright (`tests/test_site.py`) tous verts, balayage des débordements
  (`tests/sweep.py`) de 320 à 1366 px sans débordement ; vérification visuelle dans le navigateur
  (ordinateur et mobile). Le workflow GitHub refait ces contrôles et ne publie que s'ils passent.
- **Toutes les langues** : chaque page vérifiée dans les 7 langues ; les 6 traductions relues pour être
  irréprochables (naturelles, idiomatiques, cohérentes avec le français validé) ; un test signale toute clé
  qui retombe sur le français par oubli (Sébastien, 20/10).
- **Mode sombre et mode clair** : vérifiés page par page (captures dans les deux modes, contrastes du texte,
  des boutons, des cadres Nuitrésa et du logo) (Sébastien, 20/10).
- **Accessibilité** : audit axe-core (WCAG 2.1 A/AA) intégré aux tests, zéro violation exigée ; `alt` sur
  toutes les images, structure sémantique, clavier, contrastes ≥ 4,5:1 dans les deux thèmes (Sébastien, 20/10).
- Rien ne part en ligne sans ces contrôles.

### Communication
- Messages rédigés pour Sébastien à son père : tutoiement, « Papa », signature **« Biz »** (jamais
  « Je t'embrasse »). Mails à des tiers : vouvoiement, sauf indication.
- Tout ce qui est dit à Marc par mail à propos du site doit **aussi** figurer dans les notes du site.
- Ne pas envoyer de mail à la place de Sébastien : préparer le texte, il envoie.
- Quand Marc doit écrire à un tiers (DECLIC…), **ne jamais lui dicter le texte** : lui donner les points à
  aborder et le laisser rédiger à sa façon (Sébastien, 20/10).
- **Pas de nouveau mail à Marc pour l'instant** (20/10) : on le laisse tranquille jusqu'à ce que Sébastien
  décide de lui montrer la v2. Les notes du site continuent d'être tenues à jour. Exception décidée par
  Sébastien le 20/10 (soir) : un court mail à Marc contenant le texte à faire suivre à DECLIC (Sébastien n'a
  pas l'adresse de l'entreprise).
- Étape référencement : seulement ce qui se fait côté site maintenant (préparer le terrain) ; les
  redirections de l'ancien site et le mail de livraison à DECLIC sont pour plus tard (20/10). Fait le 20/10 :
  titres/descriptions, JSON-LD (offres, fil d'Ariane, FAQ), page Questions fréquentes (7 langues), trois pages
  de fond (FR/EN/DE), 404, sitemap multilingue.
- Mettre en avant les failles de l'ancien site dans les notes pour Marc, si elles sont plus critiques que
  celles du nouveau — pour accélérer la bascule (Sébastien, 20/10).
- **Documents pour Marc** : en Word (il les remplit à l'écran) avec une copie PDF, au ton de Sébastien
  (« Papa », tutoiement, « Biz »), pédagogiques, avec l'adresse complète du site, des cases à cocher et des
  lignes à compléter ; **ne pas y parler du mot de passe Nuitrésa** (Sébastien, 06/12). Dernier en date :
  « Reste à faire » du 27/12 (22 questions, voir `TODO.md` § 4 ter).
- **Remarques de Marc : vérifier sur la version française.** Le 27/12, une partie de ses remarques venait de
  la version allemande du site, retraduite en français par son navigateur (« Walsberg », « Saint-Avorde »,
  « manoir », « VTT disponibles à la location », « cuisine connectée »…) : ces mots n'existent pas dans la
  version française. Avant d'appliquer une remarque de vocabulaire, la retrouver dans le texte français.

## 3. Notes pour Marc (mode « Notes ») et TODO.md

- **`TODO.md` est la référence unique** de ce qu'il reste à faire (décidé le 20/10), avec deux sections
  dédiées à Marc : « À demander à Marc » (questions ouvertes) et « À faire par Marc dans Nuitrésa ».
- Le mode « Notes pour Marc » du site (bouton en bas à droite, **en français seulement**, inactif par
  défaut, pastilles numérotées sur les éléments concernés + panneau récapitulatif) **affiche les points du
  TODO, au bon endroit de la page** : à partir de l'étape 2, chaque point de la section « À demander à
  Marc » porte une étiquette de page/élément et `build.py` les injecte dans les gabarits — plus de textes
  de notes en double dans `fr.json`. Jusque-là, les notes existantes (`src/content/fr.json` → `notes`)
  restent telles quelles.
- **Depuis le 01/11 (Sébastien) : le mode « Notes pour Marc » n'est plus affiché**, même sur le site de travail,
  pour tendre vers la version finale. Le mécanisme reste dans le code (`build.py --notes` le réactive, FR
  seulement) ; `TODO.md` reste la référence unique. La version à livrer (`--prod`) ne le contient jamais.

## 4. Décisions de contenu validées (par Marc, sauf mention)

### Identité
- **Logo officiel** fourni le 20/10 (maison dessinée, bordeaux et verts, « Domaine du Geisberg — Gîtes
  ruraux Varsberg ») : **à utiliser**, « sans abuser, mais à mettre en avant » — en-tête, favicon, pied de
  page, image de partage. Source : `assets/photos-sources/logo/logo-geisberg.png` (recadré et version pour
  le mode sombre à côté). **Crédit du créateur du logo** : inconnu (l'ancien site ne crédite que Synchro,
  2014, pour l'hébergement) — question posée à Marc dans `TODO.md`, à publier dans les mentions légales
  dès qu'on le sait (Sébastien, 20/10).
- Accroche : **« Au cœur de la nature, deux gîtes d'exception à proximité immédiate de la forêt »**.
- Texte des hôtes « Depuis 2007, année d'ouverture de nos gîtes… » (texte de Marc, 18/10), avec la photo
  d'Agnès, Marc et **Urielle** (la chienne, une malinoise). Les chevaux sont **à la retraite** : il n'y a
  **plus d'équitation** sur place.
- **Pas de nom pour les gîtes** (Marc les permute parfois) : « Gîte 1 » et « Gîte 2 », comme dans
  Nuitrésa. Les photos sont communes et ne doivent pas différencier les gîtes.

### Les gîtes
- 60 m², 2 chambres (2 lits de 90 × 190 chacune), salle d'eau accessible (douche à l'italienne, WC),
  séjour avec cuisine **ouverte sur le salon** (formule de Marc, 27/12 ; « intégrée au séjour » auparavant),
  terrasse privée. **Capacité affichée : 4 personnes.**
- Couchage d'appoint : la formule de Marc du 27/12, **« Une chauffeuse est transformable en lit de 90 cm dans
  le séjour »**, remplace « un couchage d'appoint dans le salon est possible sur demande ». Toujours **à ne
  pas mettre en avant** (« doit rester exceptionnel ») : une ligne dans la fiche, une dans le tiroir des
  équipements, une dans la FAQ, jamais dans les chiffres clés.
- **Un gîte doit pouvoir être réservé même pour une personne seule** (Sébastien, 20/10) : la capacité
  affichée (4) est un maximum, pas un minimum. Le site le dit (« de 1 à 4 personnes ») et Nuitrésa sera
  réglé ensuite par Marc : réservable de **1 à 5 personnes** (bébés en plus, à discuter).
- Équipements : **plaque à induction** (pas vitrocéramique), four, micro-ondes, lave-vaisselle, lave-linge,
  congélateur, téléviseur écran plat, **Wi-Fi fibre**, chauffage au sol par géothermie, salon de jardin,
  barbecue, équipement bébé (lit, baignoire, chaise haute sur demande), parking privé,
  animaux acceptés (2 maximum, sans supplément), gîte non fumeur.
- **Pas de VTT à disposition** (Marc et Sébastien, 27/12) : la mention est retirée partout (fiche, tiroir des
  équipements, page de fond du lac de Creutzwald). Les chemins de VTT des alentours restent cités.
- **Pas de surfaces par pièce** (« n'apporte rien ») : supprimées, pas même dans un tiroir.
- Les équipements **peuvent rester sur la même page** que les photos et la description.
- Inclus dans le prix : **lits faits à l'arrivée**, draps fournis, **toutes charges incluses** (électricité,
  eau, chauffage au sol), **« Ménage de finition offert »** tout court (Marc, 27/12), **serviettes de bain NON
  fournies**. Sous les rubriques, la phrase de Marc : **« À la fin du séjour, le gîte doit être rendu
  propre, vaisselle lavée, séchée et rangée. »** (`reservation.leave_note` ; reprise dans la FAQ), complétée par
  Sébastien le 27/12 (nuit) : **« Nous réalisons néanmoins un ménage de finition après toute prestation. »**
  (`reservation.leave_more`). Le tout dans un encadré, « légèrement plus en évidence » qu'une note (`.leave-note`,
  première phrase en gras).
- Texte « gîtes jumeaux » (validé par Sébastien le 20/10) : **« Deux gîtes identiques. Réservez l'un des
  deux, ou les deux pour un groupe. »**
- Horaires : arrivée à partir de 16 h, départ avant 10 h (comme dans Nuitrésa).

### Tarifs (Marc, 20/10) — par gîte
| Séjour | Conditions | Prix |
|---|---|---|
| Week-end, 2 nuits | nuits vendredi + samedi, ou samedi + dimanche (arrivée vendredi ou samedi) | 300 € |
| Week-end, 3 nuits | nuits vendredi + samedi + dimanche (arrivée vendredi, départ lundi) ; jamais samedi + dimanche + lundi (Sébastien, 27/12, nuit) | 350 € |
| Semaine, 4 nuits | arrivée dimanche, lundi, mardi, mercredi ou jeudi ; **minimum 4 nuits hors week-end** | 300 € |
| 5, 6 ou 7 nuits | — | 420 € |
| Nuit supplémentaire, au-delà de 7 nuits (Sébastien, 27/12) | — | 60 € |

- **Grille confirmée par Marc le 27/12.** Il veut que les séjours de 2 et 3 nuits ne soient possibles que le
  week-end (questionnaire du matin : arrivée le vendredi, 3 nuits = départ le lundi ; règle en vigueur
  ci-dessous) et demande que **Nuitrésa adapte son logiciel** :
  aujourd'hui, Nuitrésa ne règle les jours d'arrivée que globalement par hébergement et n'a qu'un seul minimum
  de nuits. Depuis le 27/12 (soir, Sébastien) : le formulaire n'envoie qu'une demande, à partir de 2 nuits ;
  le site précise que 2 ou 3 nuits = un week-end au tarif week-end et 4 nuits minimum en semaine ; Marc ou
  Agnès font respecter la règle en répondant (section 2, Nuitrésa).
- **Week-end (Sébastien, 27/12, nuit : « il faut mettre vendredi/samedi/dimanche, ou vendredi/samedi ou
  samedi/dimanche », « avec le même prix », « la combinaison avec le lundi n'est pas la bonne »)** — nuits du
  **vendredi, du samedi et du dimanche : 350 €** (arrivée le vendredi, départ le lundi) ; du **vendredi et du
  samedi : 300 €** ; du **samedi et du dimanche : 300 €** (arrivée le samedi, départ le lundi). Ce sont des
  nuits (Sébastien). Ceci **remplace** la directive du même soir (« la dernière liste de Marc fait foi »), qui
  avait fait afficher pendant quelques heures un week-end des nuits du samedi, du dimanche et du lundi : cette
  combinaison **n'existe pas**, et on ne peut arriver le samedi que pour 2 nuits. Le site le dit partout,
  dans les 7 langues : grille, exemples (« du vendredi au lundi, 350 € »), texte du formulaire, FAQ, fiche de
  l'accueil (qui ne dit plus « à partir de 300 € »). 3 nuits de week-end (350 €) coûtent plus cher que 4 nuits
  en semaine (300 €) : c'est voulu (Sébastien). Dans Nuitrésa le prix ne dépend que de la durée (3 nuits =
  350 €) : rien à y changer. **[À CONFIRMER par Marc : question 2 du document « Reste à faire »]**
- **« Moins de 4 nuits : uniquement le week-end »** s'affiche **en grand** en tête des tarifs de la page
  Réservation (`reservation.rule_big`, classe `.callout`). Marc proposait « en grand ou en message
  clignotant » : en grand, sans clignotement (lisibilité, accessibilité).
- **Acompte : 25 %**, il valide la réservation ; **solde 15 jours avant l'arrivée** (Marc, 27/12). Clients
  habituels : arrangement direct avec Marc (paiement sur place, ni acompte ni caution), non affiché sur le
  site **[À CONFIRMER]**.
- **Taxe de séjour : 1,50 € par adulte et par nuit** (montant confirmé par Marc le 27/12), **encaissée avec le
  séjour** : Nuitrésa l'ajoute au total, le site le dit. Les mineurs en sont exonérés par la loi (art.
  L. 2333-31 du CGCT), d'où « par adulte » **[À CONFIRMER : vérifier que Nuitrésa ne compte que les adultes]**.
  Marc l'applique aux touristes, pas aux travailleurs. **Depuis le 27/12 (soir), le site le dit**, avec les
  formules de Marc : « payable sur place : elle apparaît sur la facture et s'ajoute au montant de la location »
  (note des tarifs), « touristes adultes uniquement » et « Pour les professionnels en déplacement, la taxe de
  séjour ne s'applique pas (justificatif de l'employeur à fournir) ». **Depuis le 27/12 (nuit, Sébastien), ces
  informations ont leur propre rubrique « Taxe de séjour »**, à côté de « Inclus dans le prix » et « Non fourni »
  (`reservation.tax_h` et `tax_items`, trois lignes à puces neutres) : elles ne sont plus ni dans la note des
  tarifs ni dans la liste « Non fourni », qui ne garde que les serviettes de bain. Claude a signalé un
  doute : la loi ne prévoit que quatre exonérations (mineurs, saisonniers employés dans la commune, hébergement
  d'urgence, loyer inférieur à un seuil), pas les salariés en déplacement. Sébastien a confirmé (« c'est exonéré
  dans la communauté de communes du Warndt », puis « applique ce que je t'ai confirmé ») ; le texte de la
  communauté de communes n'a pas été trouvé en ligne.
- **Pas de carte bancaire ni de Stripe** (Sébastien, 27/12 soir ; remplace « carte bancaire : oui, avec Stripe »,
  réponse de Marc du même jour). Le site annonce : règlement par virement, chèque, chèques-vacances ANCV ou
  espèces (les moyens cochés dans Nuitrésa et cités au contrat type), pas de paiement en ligne
  **[À CONFIRMER par Marc : la liste des moyens]**.
- **Caution : 300 €, non systématique** (Marc, 27/12). L'empreinte bancaire qu'il avait choisie supposait
  Stripe : abandonnée le 27/12 (soir). Le site dit « peut être demandée » ; **ne pas préciser sa forme pour
  l'instant** (Sébastien, 27/12 soir).
- Le site affiche cette grille ; elle est reportée dans Nuitrésa depuis le 06/12 (prix selon la durée).

### Pages et structure
- **Menu à 4 entrées** (Sébastien, 27/12 soir ; remplace le menu à 5 entrées du 20/10) : Accueil ·
  Réservation · **Le domaine & alentours** · Avis, plus le bouton Réserver. « En images » et « Le domaine &
  alentours » ne font plus qu'une page (`le-domaine.html`), qui garde le nom « Le domaine & alentours »
  (choix de Sébastien ; Marc proposait « Les gîtes et leurs paysages »).
- **Page « Le domaine & alentours »** (27/12) : cinq onglets en pastilles, dans cet ordre — **Visite virtuelle**
  (ouverte par défaut), Photos (le diaporama), Vidéos, Le domaine, Aux alentours. Sur téléphone, « Visite
  virtuelle » occupe toute la largeur et les quatre autres vont deux par deux. L'ancre ouvre l'onglet
  (`#visite`, `#diaporama`, `#videos`, `#domaine`, `#alentours`, ou l'identifiant d'un élément d'un onglet).
  Aucun panneau n'est masqué dans le HTML : c'est `site.js` qui masque les autres ; sans JavaScript les cinq
  blocs se lisent à la suite. `medias.html`, `diaporama.html`, `videos.html`, `visite.html` et `autour.html`
  redirigent vers la page et son onglet.
- **Visite virtuelle mise en avant** (Sébastien, 27/12 : « plus en avant ») : premier onglet de la page, grand
  bouton « Lancer la visite virtuelle » sur une photo du séjour ; sur l'accueil, un bouton « Visite virtuelle
  360° » à côté du titre « Deux gîtes identiques » et le premier des deux aperçus du bas de page. Le cadre
  hdmedia n'est chargé **qu'au clic** (rien n'est demandé à hdmedia.fr avant ; la page le dit) ; sans
  JavaScript, le bouton est un lien vers la visite. Navigation « ergonomique, simple et claire » (Sébastien).
- **Appeler, mieux mis en avant, surtout sur téléphone** (Sébastien, 27/12, nuit : « la possibilité d'appeler mon
  papa sur le téléphone peut être mieux mise en avant, surtout sur mobile ») : un bouton rond vert « Appeler » (le
  numéro de Marc) dans l'en-tête de toutes les pages, avec le numéro affiché à côté à partir de 1400 px ; sur
  téléphone, la barre du bas met « Réserver » et « Appeler » à égalité (deux boutons pleins de même largeur) ; sur la
  page Réservation, où le formulaire Nuitrésa pose sa propre barre, la question « Vous préférez nous appeler ? »
  (`reservation.call_h`) et deux grands boutons (Marc, Agnès) au-dessus du formulaire ; téléphones cliquables en
  pied de page. Le combiné est la macro `tel_icon()` de `partials/_macros.html` (dessin maison).
- **Accueil** : d'abord la photo d'Agnès, Marc et Urielle (environ 4 secondes, « à voir »), puis les photos
  de la maison, puis les **photos et la description des gîtes sur la même page** ; les équipements peuvent
  y rester. → **Validé par Sébastien le 20/10** : l'accueil devient la page de présentation
  (hôtes → maison → gîtes → fiche → tiroir « Tout l'équipement » → bouton Réserver) et il n'y a plus de
  page « Les gîtes » séparée (`gites.html` redirige vers l'accueil).
- **Disponibilités** : les deux calendriers (un par gîte) sur la page **Réservation**, au-dessus du
  formulaire unique (validé 20/10) — **et nulle part ailleurs** : ni sur l'accueil ni sur une page Gîtes
  (Sébastien, 20/10).
- **Diaporama** : « les deux, sans doublon » (20/10) — le bandeau de l'accueil est le diaporama d'ambiance ;
  un bouton « Diaporama » sur le bandeau ouvre le diaporama complet (lecture/pause, précédent/suivant,
  chants d'oiseaux, plein écran, clavier, gestes) en superposition, photos chargées au clic ; la page
  « Le domaine & alentours » le propose aussi, dans l'onglet « Photos » (il démarre quand on ouvre l'onglet et
  se met en pause quand on le quitte). Un seul composant (`partials/_diapo.html` + `site.js`).
- **Page Avis : ne rien changer** (Marc l'aime bien) — sauf les liens, retirés le 22/10 (voir « Liens »).
  La mention « Superhôte Airbnb » et la note Airbnb **restent** (Marc, 27/12 : « tout garder »).
  **Exception du 27/12 (Sébastien)** : le **livre d'or Nuitrésa**, vide, est retiré de la page.
- **Liens** (Marc, 22/10) : **aucun lien vers les plateformes de réservation ni vers les sites des labels**
  (Gîtes de France, Clévacances, Airbnb, Abritel…) — logos et notes affichés sans lien. Les liens utiles au
  visiteur (sites touristiques, mairie, carte, visite 360°) restent, et **tout lien s'ouvre dans la même
  fenêtre** (pas de `target="_blank"`), pour pouvoir revenir en arrière. Les liens sortants n'apportent
  rien au référencement (seuls les liens entrants comptent). Question ouverte à Marc : retirer aussi les
  liens touristiques ? (`TODO.md` § 4 `{labels}`).
- **Visite 360°** (hdmedia, 2015) : conservée ; onglet « Visite virtuelle », titre « Visite virtuelle 360° »
  (« Visite du gîte » jusqu'au 27/12).
- Photos : **retirer la photo de nuit de la maison sous la neige** (mur sali) partout — bandeau d'accueil,
  diaporama, partage. Ne pas insister sur le lit du salon dans les photos. Marc a envoyé des photos
  récentes (à abonder). **Retirées le 27/12 (Marc)** : « Chambre à deux lits » (galerie des gîtes et
  diaporama, soit 7 et 16 photos) et « La grotte de Lourdes de Varsberg » (galerie des alentours ; son crédit
  est retiré des mentions légales). L'original de la première reste dans `assets/photos-sources/`.
- **Nouvelles photos du 27/12 (nuit ; Sébastien : « mets ces nouvelles photos sur le site aux bons
  emplacements, en reconnaissant bien de quoi il s'agit »)** : dix fichiers reçus, soit sept photos nouvelles,
  deux déjà en ligne et un doublon. **Galerie des gîtes** (accueil) et diaporama : deux chambres à deux lits
  (nouvelle literie), le coin salon et son téléviseur, deux vues de la douche à l'italienne avec ses barres
  d'appui, le jardin au printemps (salon de jardin et barbecue). **Galerie des alentours** : la forêt à
  l'automne. **Page « gîte accessible PMR »** : la douche et ses barres d'appui (`shared.json` →
  `landing_photo3`). « Le séjour, ouvert sur la terrasse » et « Salle d'eau accessible » étaient déjà en ligne :
  leurs fichiers sont remplacés par les versions reçues, plus grandes, au même rendu. IMG_2828, reçue deux fois,
  n'est utilisée qu'une fois. Recadrages : salon (premier plan flou), jardin (porte, extincteur et dessous du
  balcon hors champ).
  **Aucune ancienne photo n'est retirée sans la validation de Sébastien** (« demande-moi tout de même en
  validation ce que tu peux supprimer »). Deux retraits proposés puis **validés par lui le 27/12 (nuit : « oui,
  tu peux retirer les deux photos que tu proposes de retirer »)** et faits : l'ancienne chambre (ancienne
  literie) et l'ancienne vue de la salle d'eau (« La salle d'eau, douche à l'italienne »). La légende
  « Chambre, lit double ou deux lits séparés » passe sur la nouvelle photo de chambre. Soit **11 photos des
  gîtes, 20 au diaporama, 6 aux alentours** ; les originaux retirés restent dans `assets/photos-sources/`.
  Les fiches Nuitrésa gardent leurs 7 photos d'avant : rien n'y est changé sans son accord.
  **[À CONFIRMER : l'auteur et le lieu de la photo de forêt, `arbre.jpg`]**
- **Ne pas modifier l'itinéraire pour aller à Varsberg** (Sébastien, 27/12) ; la ligne « Gîtes ruraux ·
  Varsberg · Moselle » reste telle quelle (« surtout pas Walsberg »).
- **Bandeau d'accueil** (Sébastien, 20/10) : d'abord **7 secondes fixes** (4 + 3, Sébastien 22/10) sur la photo d'Agnès, Marc et
  Urielle, puis les autres photos avec **zoom + déplacement** (effet Ken Burns) : chaque photo **part de
  loin** (échelle 1, photo entière) puis zoome lentement en glissant vers son point focal, quitte à zoomer
  plus qu'aujourd'hui — jamais l'inverse. Durée réglable par photo. Effet 3D : **parallaxe légère** du
  bandeau (plans photo / voile / titre à vitesses différentes) retenue ; **inclinaison à la souris
  acceptée à l'essai** (20/10) — Sébastien teste, donc **retour arrière facile** : un interrupteur
  `hero_tilt` (et `hero_parallax`) dans `shared.json`, une ligne à passer à `false` ; vraie 3D par carte de
  profondeur écartée.
- **Texte du bandeau selon la photo** (Marc, 22/10) : sur la photo d'Agnès, Marc et Urielle, « Agnès et
  Marc vous accueillent » + une ligne ; sur les autres photos, l'accroche des gîtes. Le `<h1>` reste
  l'accroche (unique, toujours dans la page) ; le texte des hôtes est un paragraphe stylé. Diapositive
  marquée `copy: "hosts"` dans `shared.json` ; sans JavaScript, l'accroche s'affiche.
- Distances validées : lac de Creutzwald 6 km, piscine de Creutzwald 7 km, gare de Saint-Avold 15 km,
  cimetière américain 15 km, Völklingen 28 km, musée des mineurs 31 km, Centre Pompidou-Metz 40 km,
  Bliesbruck 61 km. Restent à confirmer : zoo d'Amnéville, Sainte-Croix, boucle de la Sarre.
- Chaque information n'existe **qu'à un seul endroit** du site (son « chez-soi ») ; ailleurs, un lien.
  Simple en surface, complet en profondeur : l'essentiel en trois écrans, le détail dans des tiroirs.

### Réservation et Nuitrésa (côté site)
- Nuitrésa remplace Bed Booking. Le site intègre : le **formulaire v2** (un seul pour les deux gîtes,
  option « estimation globale des disponibilités ») et les **calendriers publics** par gîte (ids 1100 et
  1101). Le **livre d'or** Nuitrésa, vide, a été retiré le 27/12 (un commentaire dans `avis.html` dit comment
  le remettre). Clé et identifiants dans `src/content/shared.json`.
- Le site reste **100 % statique** : aucune donnée client, aucun paiement ne transite par lui.
- **Réservation en ligne rouverte sur le site de travail le 27/12** (Sébastien : « redonner la possibilité
  d'afficher le formulaire de réservation directement, pour pouvoir essayer sans code » ; Marc ne trouvait pas
  le module). Ceci **remplace la directive du 06/12** (« fermée tant que le site n'est pas mis en service ») :
  `shared.json` → `booking_online: true`, le formulaire Nuitrésa est de nouveau sur la page Réservation, dans
  les 7 langues. Conséquence acceptée : une demande envoyée depuis le site de travail (non référencé) est une
  vraie demande dans Nuitrésa, à refuser puis supprimer après un essai. **Retour arrière en une ligne** :
  `booking_online: false` remet le message « bientôt ». `tools/package.py` refuse de livrer un site fermé.
- **Page de test protégée** (`essai-reservation.html`, lien « Accès propriétaires (essai) », mot de passe =
  secret GitHub `TEST_PAGE_PASSWORD`, jamais dans le dépôt ; réglage du formulaire chiffré, AES-GCM / PBKDF2) :
  générée **seulement quand la réservation en ligne est fermée** (depuis le 27/12) ; hors sitemap, non indexée,
  jamais livrée à l'hébergeur. Les tests de réservation et de paiement sont faits **par Sébastien ou Marc**,
  jamais par Claude.
- **Ce que la page Réservation annonce depuis le 27/12 (soir)** (Sébastien), dans les 7 langues : le bloc du
  formulaire s'intitule « Demande de réservation » ; le formulaire envoie une simple demande, sans paiement ;
  réponse sous 48 h, la réservation se finalise par téléphone ou par e-mail ; 2 ou 3 nuits = un week-end
  (arrivée le vendredi, ou le samedi pour 2 nuits) au tarif week-end, 4 nuits minimum en semaine ; en grand, « Moins de
  4 nuits : uniquement le week-end » ; arrivée dans moins de 48 h : appeler
  directement ; juste au-dessus du formulaire, la question « Vous préférez nous appeler ? » et deux grands boutons
  (Marc, Agnès) ; la grille a une ligne « Nuit
  supplémentaire, au-delà de 7 nuits : 60 € » (`shared.json` → `prices`, clé `extra`) ; acompte de 25 %, solde
  15 jours avant l'arrivée, règlement par virement, chèque, chèques-vacances ANCV ou espèces, pas de paiement
  en ligne ; caution de 300 € « peut être demandée ». La FAQ dit la même chose.
- **Après l'envoi d'une demande : retour à l'accueil, avec une fenêtre de confirmation** (Sébastien, 27/12, nuit :
  « revenir à l'état initial du site après la demande de réservation (avec un popup éventuellement) »). Constat du
  27/12, après l'essai de Sébastien : dans Nuitrésa, « Redirection après envoi d'une demande » était vide ; dans ce
  cas le formulaire se vide et n'affiche sa confirmation que dans une petite fenêtre au milieu du cadre, souvent
  hors de l'écran (la demande, elle, est bien enregistrée). Mécanisme mis en place : ce réglage Nuitrésa
  (Configuration → Formulaires → Personnalisation, onglet des liens) reçoit l'adresse de l'accueil suivie de la
  marque `#demande-envoyee` (`?demande=envoyee` marche aussi) ; `site.js` ouvre alors la fenêtre
  `<dialog id="fenetre-demande">` de `index.html` (textes `home.sent` : « Votre demande est bien envoyée », réponse
  sous 48 h, téléphones, bouton « Continuer la visite ») et retire la marque à la fermeture. La fenêtre porte
  `hidden` : sans la marque, ou sans JavaScript, elle ne s'affiche jamais (on n'annonce pas un envoi qui n'a pas eu
  lieu). Nuitrésa n'a qu'une adresse de retour pour toutes les langues : la page Réservation retient la langue du
  visiteur (`sessionStorage`, clé `geisberg-lang`, pour l'onglet seulement) et `theme.js` renvoie l'accueil français
  vers l'accueil de cette langue. Réglage Nuitrésa fait le 27/12 (nuit) avec l'accord de Sébastien (section 2,
  Nuitrésa) ; reste l'essai de bout en bout, par Sébastien ou Marc (`TODO.md` § 5 bis). **À la bascule : remplacer
  dans Nuitrésa l'adresse du site de travail par celle du site définitif** (`TODO.md` § 7).
- Réglages Nuitrésa (`TODO.md` § 5) : capacité 1–5 ; nuits minimum 2 ; bébés ; caution ; TVA (avec le
  comptable) ; photos et descriptif des fiches ; adresse du site à la bascule. Paiement par carte et empreinte
  de caution (Stripe) : **abandonnés le 27/12** (constaté ce jour-là : PayPal sans clé, cautions désactivées).

### Référencement
- **Carte blanche** à Claude ; plusieurs pages si utile au référencement.
- Langues : FR (référence), EN, DE, ES, PT, NL, ZH, avec repli FR pour les textes non traduits.
- Pages de fond (`landing`) : FR, EN et DE seulement (marchés visés) ; FAQ et 404 : toutes les langues.
  Titres ≤ 70 caractères, descriptions ≤ 160 (test automatique). `mentions-legales` hors sitemap.

### Code et licence
- **Pas de licence** (validé 20/10) : le dépôt est public (site de travail) mais **tout est « tous droits
  réservés »** — code, photos, vidéos, textes, logo et nom. Ne pas ajouter de fichier `LICENSE` ; une
  mention « © Agnès et Marc Nadler — tous droits réservés » dans le README et les mentions légales.

### Règle de repli pour les contenus
- **Si une information n'est pas dans les directives de Marc, prendre celle de l'ancien site**
  (`ancien-site/`), et la signaler dans les notes pour qu'il la valide (Sébastien, 20/10).

### Couleurs
- **Aligner l'accent du site sur le bordeaux du logo** (validé 20/10) : le cuivre `#a2652f` est remplacé
  par le bordeaux du logo ; les verts du site restent (ils sont proches de ceux du logo).

## 5. Questions ouvertes

Voir `TODO.md`. Depuis les réponses de Marc du 27/12, restent à trancher (`TODO.md` § 4 bis) : le texte exact
des corrections du contrat type Nuitrésa, la règle week-end (réponse de Nuitrésa), la limite pour les enfants,
l'avis de Marc sur la formule du 27/12 (simple demande par le formulaire, réservation finalisée par téléphone ou
e-mail, ni carte ni Stripe), les moyens de paiement et la caution à annoncer, la durée maximale (30 nuits ?)
et la date de bascule (objectif initial : fin décembre 2026). **Réponses de Sébastien du 27/12 (soir)** : on
ne précise ni limite pour les enfants ni date de bascule pour l'instant ; pas de plafond de durée dans
Nuitrésa ; la forme de la caution n'est pas précisée ; la liste des moyens de paiement reste à faire confirmer
par Marc. Restent aussi les questions à Marc de la
section 4 du TODO et le verdict sur l'inclinaison 3D du bandeau.

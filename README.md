# Site portfolio de Kabir (projet 20 du programme) ⭐

## Objectif
Un site bilingue (FR/EN) qui présente tous les projets du labo, avec une version adaptée aux candidatures de doctorat.
Fil conducteur : *la technologie au service de la gestion de projet, du suivi-évaluation et du développement durable.*

## Outils / technos
- **Astro** (générateur de site statique), modèle `minimal`
- Node.js + npm
- Git, puis GitHub Pages pour la mise en ligne (gratuit)

## Structure prévue
| Page | FR | EN |
|---|---|---|
| Accueil | `/` | `/en/` |
| À propos | `/a-propos` | `/en/about` |
| Projets | `/projets` | `/en/projects` |
| Version doctorat | `/doctorat` | `/en/phd` |
| Contact | `/contact` | `/en/contact` |

## Commandes
| Commande | Ce qu'elle fait |
|---|---|
| `npm run dev` | Lance le site sur le PC → http://localhost:4321 |
| `npm run build` | Fabrique le site final dans `dist/` |
| `npm run preview` | Affiche le site final avant la mise en ligne |

## Étapes
- [x] **Étape 1** : création du projet Astro (2026-12-05) — capture `captures/01-astro-demarrage.png`
- [x] **Étape 2** : structure bilingue (i18n) + mise en page commune (en-tête, menu, pied de page) (2026-12-05) — captures `02` et `03`
- [x] **Étape 3** : contenu des pages (accueil, à propos, contact) (2026-12-05) — captures `05` à `08`
  - Infos reprises de mes CV (nom, e-mail, LinkedIn, parcours, art oratoire, prix) ; le CV anglais est dans `public/`.
  - Volontairement non publiés : téléphone, adresse, références (données d'autres personnes).
  - Chaque domaine de l'accueil liste des exemples de projets avec un statut : Réalisé / En cours / À venir.
  - Section « Mes structures » sur l'accueil : NGI (acquisition de matériel pour les entreprises) et K-Study (études en Chine).
  - ⏳ À compléter : chiffres exacts NGI / K-Study, photos du matériel livré, des étudiants et des conférences, photos/vidéos d'art oratoire et de coaching (à déposer dans `medias-a-trier/`), GitHub, CV en français.
- [x] **Étape 3 bis** : médias reçus via WeChat (2026-12-05) — captures `09` et `10`
  - Portrait sur l’accueil ; galerie « Prix & distinctions » (8 trophées + photo de groupe) sur « À propos ».
  - Images placées dans `src/assets/` : Astro les convertit en WebP (18 Mo de PNG → moins de 400 Ko).
  - Carte NGI enrichie à partir des devis (types de matériel seulement : jamais de prix ni de noms de clients).
  - Jury AEBM (Rabat, 2026) ajouté dans « Art oratoire ».
- [x] **Étape 4** : page « Projets » (2026-12-05) — captures `12` et `13`
  - 9 fiches dans `src/content/projets/` : portail captif (labo + CODEC), cloud privé, 1CA, MT180, VR Master, 2 vlogs, ce site.
  - Filtres par domaine, badges Réalisé / En cours, projets vedettes (★) en premier.
  - Une page par fiche, en FR (`/projets/<id>/`) et en EN (`/en/projects/<id>/`) ; le bouton de langue garde la même fiche.
  - « Feuille de route 2027 » : les projets à venir du programme (dans `profil.ts`).
  - **Ajouter un projet terminé** : copier une fiche `.md`, changer le texte et le `statut`, mettre l’image dans `images/`, puis `npm run build`.
- [x] **Étape 4 bis** : galerie « Formations & coaching » sur « À propos » (2026-12-05) — capture `11`
  - Un seul composant `Galerie.astro` sert pour les trophées (vignettes en hauteur) et les formations (vignettes en largeur).
  - Légendes volontairement sans lieu ni année (dates inconnues). ⏳ À compléter : vidéos.
- [x] **Étape 4 ter** : nouveaux médias WeChat + Facebook (2026-12-05) — captures `14` et `15`
  - 97 images récupérées en clair depuis WeChat (historique « Media » → Select → Save), triées dans `medias-a-trier/`.
  - Galerie NGI sur l’accueil (8 exemples de matériel sourcé + visite fournisseur) ; galerie « Conférences & interventions » (affiches entières, format `affiche`) sur « À propos ».
  - Palmarès complet repris des anciens CV et de l’affiche « Qui est Cheick Abdoul-Kabir ? ».
- [x] **Étape 5** : version doctorat (2026-12-05) — captures `16` (FR) et `17` (EN)
  - Pensée pour un futur directeur de thèse : positionnement, 3 pistes de recherche (présentées comme des directions, pas un sujet figé), expérience de recherche et de terrain, communication scientifique et enseignement, compétences méthodologiques (avec ce qui est « en apprentissage » ou « prévu »), distinctions, CV à télécharger.
  - Contenu dans `doctorat` (`profil.ts`), composant `Doctorat.astro`.
- [x] **Étape 5 bis** : finitions (2026-12-05)
  - Aperçu de partage (LinkedIn, WhatsApp, Facebook) : `public/og-image.png` (1200×630) + balises `og:` dans `Base.astro`. Les adresses deviendront complètes quand `site` sera rempli à l’étape 6.
  - Icône d’onglet « K » (`favicon.svg` + `favicon.ico`).
  - Page 404 bilingue (`src/pages/404.astro`).
  - Vidéos compressées pour le web (`public/videos/`, H.264, lecture au clic) : section « En vidéo » sur « À propos » et lecteur dans les fiches des 2 vlogs.
- [x] **Étape 6** : mise en ligne sur GitHub Pages (2026-12-05) — **https://pastormajor16.github.io**
  - Dépôt public : https://github.com/PastorMajor16/PastorMajor16.github.io (compte GitHub de Kabir)
  - Déploiement automatique : `.github/workflows/deploy.yml` construit et publie le site à chaque `git push` sur `main` (1 à 2 minutes).
  - `site` rempli dans `astro.config.mjs` → plan du site (`/sitemap-index.xml`), `robots.txt` et aperçu de partage avec adresses complètes.

- [x] **Étape 7** : motion design « dynamique et spectaculaire » (2026-12-05)
  - Moteur unique `src/scripts/motion.ts` (GSAP 3.15 : ScrollTrigger, SplitText, Flip) + styles `src/styles/motion.css`.
  - Intro « K » (1re visite), titres qui montent lettre par lettre, portrait à anneau tournant, formes floues animées, bandeau de mots-clés réactif au défilement, compteurs, apparitions en cascade, images en rideau, frise qui se dessine, cartes en 3D et boutons aimantés (ordinateur), curseur personnalisé, barre de progression, en-tête qui se cache, galerie NGI en défilement horizontal (ordinateur), filtre des projets animé (Flip), transitions entre pages (`ClientRouter`).
  - Accessibilité : rien ne bouge si l’appareil demande « réduire les animations » ; contenu toujours lisible sans JavaScript.

- [x] **Étape 8** : version « waouh » (2026-12-05)
  - **Globe 3D interactif** (Three.js, `src/scripts/globe.ts`) : le monde en 4 338 points (`scripts/generer-globe.mjs` + `world-atlas`), arcs de lumière Ouagadougou → Chine (AHUT, NGI, K-Study) et Beyrouth, ondes sur les villes, étiquettes, étoiles ; se tourne à la souris ; chargé seulement sur l’accueil.
  - Nouvelle **palette NGI** : bleu nuit, rouge, jaune (variables dans `global.css`).
  - Nouvelle présentation : « Étudiant-entrepreneur entre le Burkina Faso et la Chine… » + rôles qui défilent.
  - **« Mon parcours »** 2018 → 2027 en défilement horizontal (`Parcours.astro`), **appel final** géant, **réseau de particules** sur la page Doctorat, **transition rideau** rouge entre les pages, **reflet lumineux** sur les cartes.

- [x] **Étape 9** : expérience cinématique (2026-12-05)
  - `src/scripts/experience.ts` : une seule scène 3D plein écran derrière l’accueil — vitesse lumière à l’arrivée, globe holographique (grille, anneaux de scan, satellites, arcs, ondes), 7 000 particules qui se métamorphosent (sphère → « K » → nœud de données → trophée → galaxie), tunnel de lumière, post-effets cinéma (halo lumineux, aberration chromatique, grain, vignettage).
  - Scénario : chaque section porte `data-scene` ; en l’atteignant, la caméra passe au « plan » suivant (`ETATS` dans `motion.ts`) : plongée sur le Burkina, tunnel, « K », voyage vers la Chine, galaxie finale.
  - Accueil en mode sombre (`src/styles/cine.css`) : panneaux en verre, coins de visée, étiquettes HUD, chiffres holographiques ; titres « glitch », curseur en viseur.
  - **Son** (`src/scripts/son.ts`) : nappe futuriste et effets synthétisés en direct (Web Audio, aucun fichier), coupé par défaut, bouton 🔊 en bas à gauche, choix mémorisé.

- [x] **Étape 10** : logo personnel C · A · K (2026-12-05)
  - Médaillon « 4B » : C rouge, A et K bleu nuit qui partagent la même tige, le A traverse le C et l’anneau (espaces aux croisements), barre du A gravée.
  - Fichiers officiels dans `marque-kabir/` : SVG maître + variantes fond bleu nuit et fond rouge, PNG transparents (512, 1024, 2048), photos de profil Facebook 1080 × 1080 (blanc et bleu nuit).
  - Sur le site : icône d’onglet, en-tête, intro d’ouverture (`public/marque/logo-cak.svg`).
  - Toutes les propositions intermédiaires sont gardées dans `medias-a-trier/logo-propositions/` (hors Git).

- [x] **Étape 11** : nouveau thème « Nuit-Mosaïque » choisi sur prototypes (2026-12-05) — captures `37` à `40`
  - 3 maquettes (clair, nuit, mosaïque) → Kabir garde **nuit + mosaïque fusionnés** : fond nuit, tuiles rouge / jaune / bleu, coins très arrondis, textes grands.
  - Inspiration : vidéos TikTok de motion design regardées ensemble (particules, mots géants, scènes par couleur, carrousels 3D).
  - Prototypes de travail dans `medias-a-trier/design-propositions/` (hors Git).
- [x] **Étape 12** : transitions et effets spectaculaires (2026-12-05) — captures `40` et `42`
  - Boîte à effets `src/scripts/nuit/effets.js` : 8 entrées (tombe « BIM », fusée, avion, tampon, explosion de lettres, panneau d’aéroport, rideau, décodage) ; chaque bloc **entre** en arrivant et **sort** en partant.
  - Intro 3D `intro3d.js` : 500 fragments qui se reconstituent en logo C·A·K métallique, flash, nom dans un cadre tricolore (police **Unbounded**).
  - Mots géants Entrepreneur → Ingénieur → Orateur (3 transitions différentes), **salle des trophées** sur plateau 3D, **galerie** en carrousel 3D qu’on fait tourner à la souris, affiches de conférences en **éventail**.
- [x] **Étape 13** : globe « Mes trajets » (2026-12-05) — capture `43`
  - `globe-trajets.js` : vraies cartes du **Burkina** (41 villes) et de la **Chine** (84 villes, région par région), chaque ville avec sa spécialité, **avion** sur la ligne rouge Ouaga → Shanghai.
  - Cartes tirées de Natural Earth par `scripts/generer-carte-pays.mjs` (vérifie aussi que chaque ville tombe dans son pays) ; villes FR/EN dans `src/data/villes.json`.
- [x] **Étape 14** : contenu réécrit et « Sept métiers » (2026-12-05) — capture `44`
  - Nouvelle accroche : « Je conçois des solutions, je porte des idées, je relie deux mondes. »
  - 7 métiers tirés du CV (réseaux & cybersécurité, VR & numérique, technico-commercial, achats & sourcing, management de projet & S&E, marketing & communication, art oratoire & accompagnement), chacun avec une **mini-vidéo animée** dessinée en code (`animations-metiers.js`).
  - 12 chiffres, toujours au format « plus de » (règle de Kabir) : 500+ formés, 50+ conférences, 10+ jurys, 50+ étudiants, 100+ commandes, 50+ clients…
- [x] **Étape 15** : intégration au site et mise en ligne (2026-12-05)
  - Accueil : gabarit `layouts/Nuit.astro` (sans `ClientRouter`, chargement complet) + `components/contenu/AccueilNuit.astro` ; tous les textes FR/EN dans `src/data/accueil.ts`.
  - Autres pages passées au même thème : `styles/nuit-pages.css`, en-tête en pilule, page **Contact** en tuiles.
  - Contacts publiés à la demande de Kabir : e-mail, Facebook personnel (à son nom), WhatsApp Burkina et Chine. Comptes d’entreprise retirés.
  - ⏳ À venir : TikTok personnel, autres affiches, témoignages, événements comme maître de cérémonie.

## Mettre le site à jour (après une modification)
```
npm run build          # vérifier qu’il n’y a pas d’erreur
git add -A
git commit -m "Ce que j’ai changé"
git push               # GitHub republie le site tout seul
```
Suivre la publication : onglet **Actions** du dépôt sur GitHub.

## Ce que j'ai appris
- Étape 1 : `npm create astro` crée un projet prêt à l'emploi ; chaque fichier de `src/pages/` devient une page du site.
- Étape 2 :
  - `astro.config.mjs` → bloc `i18n` : le français est la langue par défaut (`/`), l'anglais est sous `/en/`.
  - `src/i18n/ui.ts` → tous les textes communs FR/EN + la table des adresses de chaque page ; la fonction `t('nav.home')` donne le bon texte selon la langue.
  - `src/layouts/Base.astro` → la **mise en page** commune : chaque page l'utilise et place son contenu dans le `<slot />`.
  - `src/components/` → **composants** réutilisables (`Header`, `Footer`).
  - Le bouton de langue envoie vers **la même page** dans l'autre langue (ex. `/a-propos/` ↔ `/en/about/`).
  - Une règle CSS `@media` adapte le menu aux téléphones.
- Étape 3 :
  - **Séparer le contenu de la présentation** : tous mes textes (FR/EN) sont dans `src/data/profil.ts` ; les composants de `src/components/contenu/` les affichent.
  - Une page FR et sa page EN utilisent **le même composant** avec `lang="fr"` ou `lang="en"` : la mise en forme n'est écrite qu'une fois.
  - `.map()` sert à afficher une liste (cartes, frise, pastilles) à partir d'un tableau de données.
  - Si un lien de contact est vide, la page affiche « Bientôt disponible » au lieu d'un lien cassé.

- Étape 3 bis :
  - Une image mise dans `src/assets/` et affichée avec `<Image />` (de `astro:assets`) est **optimisée automatiquement** : redimensionnée et convertie en WebP.
  - `import.meta.glob` charge toutes les photos d’un dossier d’un coup ; le nom du fichier relie chaque photo à son texte dans `profil.ts`.
  - Un **composant réutilisable** reçoit ses données en paramètre (`donnees`, `format`) : une seule mise en forme pour plusieurs galeries.
- Étape 4 :
  - Une **collection de contenu** (`src/content.config.ts`) : chaque fichier `.md` est une fiche, et un **schéma** (zod) vérifie qu’il ne manque rien (titre FR/EN, statut, domaine…). Une faute dans une fiche bloque la construction avec un message clair.
  - `getStaticPaths()` dans `src/pages/projets/[id].astro` crée **une page par fiche** automatiquement.
  - Un petit `<script>` suffit pour les filtres : il masque les cartes qui ne correspondent pas au domaine choisi.
  - Après avoir ajouté `content.config.ts`, il faut **redémarrer** `npm run dev` pour que la collection soit vue.
- Étape 5 :
  - Une même personne, deux publics : la page Doctorat réutilise les données du site mais **change l’ordre** (recherche d’abord, preuves ensuite) et le ton.
  - L’attribut `download` sur un lien propose directement le téléchargement du PDF.
- Étape 5 bis :
  - Les balises **Open Graph** (`og:title`, `og:image`…) décident de ce qui s’affiche quand on partage un lien.
  - `preload="none"` : la vidéo ne se télécharge que si on clique dessus, la page reste rapide.
  - `-movflags +faststart` (ffmpeg) : la vidéo peut commencer avant d’être entièrement téléchargée.
- Étape 6 :
  - **GitHub Pages** héberge gratuitement un site statique ; un dépôt nommé `<compte>.github.io` donne l’adresse courte à la racine.
  - **GitHub Actions** : un fichier `.yml` décrit les étapes (récupérer le code → construire avec Astro → publier) qui s’exécutent à chaque envoi.
  - Les dossiers `medias-a-trier/` et `notes/` restent sur le PC (`.gitignore`) : rien de privé n’est publié.
- Étape 7 :
  - `gsap.matchMedia()` permet d’activer un effet seulement sur grand écran ou avec une souris, et de l’annuler proprement sinon.
  - Avec les transitions de page d’Astro, les scripts se relancent sur l’événement `astro:page-load` (et on nettoie tout sur `astro:before-swap`).
  - `prefers-reduced-motion` : respecter ce réglage est une règle d’accessibilité de base.
- Étape 8 :
  - Three.js : une **scène**, une **caméra**, un **rendu** ; les points du globe sont dessinés par un petit programme (shader) exécuté par la carte graphique.
  - `import()` dynamique : le code 3D n’est téléchargé que s’il est utile, après l’affichage de la page.
  - Deux animations ne doivent jamais viser le même élément (sinon elles se contrarient) : l’apparition et l’effacement du globe sont sur deux éléments différents.
- Étape 9 :
  - **Post-traitement** (EffectComposer) : l’image 3D passe par des filtres comme au cinéma ; l’ordre compte (le grain doit venir après la conversion des couleurs, sinon voile gris).
  - **Web Audio** : on fabrique le son avec des oscillateurs, des filtres et du bruit ; les navigateurs exigent un clic avant de jouer un son.
  - Un navigateur en arrière-plan (onglet masqué, capture « headless ») met les animations en pause : il faut tester avec la page visible.
- Étapes 11 à 15 :
  - **Prototyper avant de coder** : une page HTML seule permet de tester un thème en quelques minutes, puis on le transpose dans Astro une fois validé.
  - Une **timeline GSAP pilotée par le défilement** (`scrub`) transforme la molette en télécommande : on avance ou recule dans l’animation.
  - Une **carte réelle sur un globe** : on convertit latitude/longitude en coordonnées 3D, et un test « point dans un polygone » vérifie qu’une ville est bien dans son pays.
  - Le **canvas 2D** suffit pour de petites « vidéos » légères, à mes couleurs et traduisibles, au lieu de fichiers vidéo lourds.
  - Une page sans `ClientRouter` est chargée en entier par Astro : plus simple et plus sûr pour une page très riche en 3D.

## Captures
Voir le dossier [`captures/`](captures/).

# CLAUDE.md — Portail web Ezaria HealthCare System

Règles, conventions et décisions du projet. À lire avant toute modification et à
mettre à jour à chaque décision structurante.

## 1. Le projet

Portail institutionnel bilingue (FR par défaut, EN complet) de **Ezaria HealthCare
System**, deeptech en intelligence artificielle médicale. Il présente la vision,
les trois cofondateurs, l'approche et le produit en conception **EZARIA**, un
assistant de recherche clinique dont la première application envisagée est la préparation de
la revue des critères d'essais cliniques en oncologie (cancer du sein en premier
exemple).

**Nommage (décision de Louis, 2026-12-10, graphie « Ezaria HealthCare System » au singulier)** : l'entreprise s'appelle **Ezaria
HealthCare System** et le produit (l'assistant d'IA) **EZARIA**. L'ancien nom
**TEVUNOR AI** n'est plus utilisé, nulle part dans le site. Le brief et le kit
graphique d'origine portent encore l'ancien nom : leurs textes sont repris en
remplaçant TEVUNOR AI par Ezaria HealthCare System et le nom de produit
d'origine par EZARIA.

Publics : cliniciens, chercheurs, partenaires, incubateurs, investisseurs, presse.

## 2. Règles non négociables

1. **Aucune mise en production sans l'accord explicite et écrit de Louis.**
   Les prévisualisations privées sont autorisées ; la production non.
2. **Aucun commit direct sur `main`.** Tout passe par une branche et une pull
   request avec CI verte.
3. **Le dépôt est public** : jamais de secret, de lien privé de travail, de nom
   de fichier de travail, ni de donnée personnelle non validée.
4. **Prévisualisations hors indexation** (`noindex` via `preview: true` dans
   `src/config/site.ts`, en-tête `X-Robots-Tag` dans `netlify.toml` et
   `robots.txt`) tant que Louis n'a pas autorisé par écrit la mise en ligne.
   Domaine validé : **https://ezariahealth.com** (URL canoniques, hreflang
   absolus et sitemap générés à partir de ce domaine).

## 3. Règles de contenu (crédibilité scientifique)

- Signatures exactes, à ne jamais modifier :
  - FR : « L'intelligence qui éclaire la médecine. » (italique sur « la médecine. »)
  - EN : “Intelligence that illuminates medicine.” (italique sur “medicine.”)
- Toujours distinguer l'entreprise **Ezaria HealthCare System** du produit
  **EZARIA** : le contexte doit lever toute ambiguïté. « EZARIA » seul
  désigne toujours le produit.
- Corpus de référence : contenu v2 de Louis (2026-12-10), qui décrit EZARIA et
  ses usages **au présent**. EZARIA reste **en conception** : une mention
  discrète est conservée (pastille « Projet en conception » de l'accueil et du
  pied de page, phrase dans Informations), décision de Louis du 2026-12-10.
  Ne jamais écrire que le produit traite ou guérit, pose un diagnostic,
  prescrit, détermine l'éligibilité à un essai ou remplace un professionnel.
- Ne rien inventer : ni chiffres d'impact, résultats, témoignages, clients,
  hôpitaux partenaires, financement, siège, intégration hospitalière,
  incubateur, certification ou conformité réglementaire.
- Contenus fictifs (tableau des critères d'une étude, chronologie du rapport
  corrigé, messages d'exemple) toujours signalés comme illustratifs.
- Photos : uniquement des fichiers déposés dans le projet. Ne jamais publier
  de lien privé (bibliothèque ChatGPT ou autre).
- Cofondateurs, dans cet ordre (FR et EN) et avec le même poids visuel :
  Raissa Nzouadjeu, MSc — Cofondatrice · Scientifique en biologie ·
  Gael Kamdem, PhD — Cofondateur · Chercheur en IA générative et ingénieur R&D ·
  Jordan Yiyueme, MSc — Cofondateur · Ingénieur en apprentissage automatique,
  MLOps et plateforme. Initiales RN, GK, JY. Noms, diplômes et fonctions sur
  l'accueil ; contribution de chacun sur la page Équipe. Aucun faux portrait
  ni parcours inventé.
- Les photos d'illustration (équipe sur tablette, consultation vocale,
  imagerie) portent la légende « Illustration… ni les fondateurs ni des
  partenaires » et ne sont jamais associées aux fondateurs.
- Adresse de contact **réelle**, validée par Louis le 2026-12-10 :
  `contact@ezariahealth.com` (définie dans `src/config/site.ts`, `demoContact:
  false`). Lien `mailto` autorisé ; le site ne transmet aucune donnée : la page
  Contact prépare un message à ouvrir dans la messagerie ou à copier.
- Ton humain, précis et sobre ; termes scientifiques expliqués ; pas de
  superlatifs ni de slogans supplémentaires.
- Aucun mélange de langues : chaque texte, titre, alt, message et état existe
  en FR et en EN.

## 4. Charte graphique

Source des valeurs : `src/styles/tokens.css` (repris de `marque/charte.css`).
Aucune couleur en dur hors de ce fichier.

Palette du logo officiel (décision de Louis, 2026-12-10 : marine + turquoise ;
l'or de l'ancienne charte est abandonné).

| Jeton | Valeur | Usage |
| --- | --- | --- |
| `--ez-nuit` | #06273A | Fond principal (marine du logo), ouverture, navigation, pied de page |
| `--ez-encre` | #06273A | Titres sur clair, texte sur bouton turquoise |
| `--ez-texte` | #40536A | Paragraphes sur blanc |
| `--ez-turquoise` | #14B89A | Symbole, accents et détails **sur fond marine uniquement** |
| `--ez-turquoise-fonce` | #0A7563 | Accents et intertitres sur fond clair (≥ 4,5:1) |
| `--ez-marine-symbole` | #0A3550 | Marine du symbole (fichiers du logo) |
| `--ez-blanc` | #FFFFFF | Surfaces, texte sur marine |
| `--ez-brume` | #EEF4F7 | Sections secondaires |
| `--ez-ligne` | #D1DCE4 | Séparateurs, bordures |
| `--ez-documente` | #126454 | Statut « Documenté » |
| `--ez-a-verifier` | #85601E | Statut « À vérifier » |
| `--ez-focus` | #2892EB | Indicateur de focus |
| `--ez-cta` | linear-gradient(110deg, #3FD9BB, #14B89A) | Bouton principal, texte marine |

- Titres : `'Times New Roman', Times, serif`, graisse normale, interlignage ~1,06.
- Interface : `'Segoe UI', system-ui, Arial, sans-serif`, corps 17–20 px,
  interlignage 1,55–1,7, libellés ≥ 14 px.
- Titre principal 64–96 px (36–52 px mobile), sans césure.
- Grille 12 colonnes (4 sur mobile), largeur max 1 350 px, marges 6–7 %,
  espacements multiples de 8 px. Boutons 48–56 px, rayon 6 px ; photos rayon 8–10 px.
- Transitions 180–250 ms, désactivées avec `prefers-reduced-motion`.
- À éviter : murs de cartes, néon, robots, cerveaux holographiques, compteurs décoratifs.
- Pas de texte en turquoise clair (#14B89A) sur fond blanc : utiliser `--ez-turquoise-fonce`.

### Logo

- Logo officiel fourni par Louis le 2026-12-10 : symbole « E » en trois vagues
  (deux marine, une turquoise) et mot-symbole « Ezaria / HealthCare System ».
  Fichiers vectoriels dans `public/marque/` (horizontal, vertical, symbole,
  icône d'application, monochromes noir et blanc) ; composant `Logo.astro`.
- Couleurs du logo : marine #06273A (nom), marine #0A3550 (symbole),
  turquoise #14B89A ; ce sont aussi les couleurs du site.
- Sur sombre : symbole blanc et turquoise, nom en blanc. Sur clair : symbole
  marine et turquoise, nom marine. Monochrome : la vague centrale disparaît.
- Zone libre ≥ 1/4 de la hauteur du symbole ; sous 140 px de large, symbole seul
  avec nom accessible. Ni déformation, ni ombre, ni contour, ni changement de police.

### Icônes

Lucide uniquement, grille 24 px, trait 1,75–2 px. Sens stables :
FileText (dossier), Search (recherche d'essais), Columns2 (comparaison),
BookOpenCheck (source), CircleCheck (documenté), CircleHelp (à vérifier),
Stethoscope (revue humaine), Microscope (recherche), ShieldCheck
(confidentialité), Users (équipe), Handshake (partenariats), Globe (langue),
Mail et Copy (contact, copie), Route (parcours), Mic (dialogue vocal),
ScanLine (imagerie), Activity (suivi opératoire), Network (interopérabilité). Statuts = icône + texte. Icônes décoratives
masquées aux lecteurs d'écran.

## 5. Architecture technique

- **Astro** (site statique) + **TypeScript strict**, CSS natif à jetons.
- Textes centralisés : `src/i18n/fr.json`, `src/i18n/en.json` ; aucun texte en
  dur dans les composants.
- Configuration centrale `src/config/site.ts` : adresse de contact, mode
  démonstration, logo, mentions légales.
- Routes : `/fr/…` et `/en/…` avec slugs traduits ; `/` redirige vers `/fr/`.
  Huit pages : accueil, EZARIA, Parcours en oncologie (clé `workflow`, route
  conservée `/fr|en/ezaria/demo/`), approche, équipe, partenariats, contact,
  informations.
  Le sélecteur de langue conserve la page consultée.
- JavaScript uniquement en îlots (menu, contact), sans appel réseau.
- Contact : aucun formulaire d'envoi serveur ; la page compose un message (nom,
  courriel, établissement, sujet, message) à ouvrir via `mailto` ou à copier.
- Images via `astro:assets` (AVIF/WebP) ; originaux hors du site servi ; seul le
  visuel d'ouverture est préchargé.
- Hébergement visé : Netlify (prévisualisation par PR, production depuis `main`).
- Hors périmètre : espace patient, connexion, base de données médicales,
  appel à un service d'IA.

## 6. Conventions de code et Git

- Branches : `feat/…`, `fix/…`, `content/…`, `chore/…` ; PR courtes liées à un
  ID du backlog (F01…F22).
- Commits : Conventional Commits, en français (`feat(demo): …`).
- Fusion en squash ; versions étiquetées (`v0.1.0` = première prévisualisation complète).
- Composants Astro en PascalCase, fichiers utilitaires en kebab-case.
- HTML sémantique, un seul `h1` par page, attributs ARIA uniquement si nécessaires.

## 7. Qualité et recette

Une PR n'est prête que si :

- `astro check`, lint et build passent ;
- la parité des clés FR/EN est complète et les signatures sont exactes ;
- les tests Playwright passent à 360, 390, 768, 1 024 et 1 440 px : retour à
  l'accueil, liens directs, menu mobile (jusqu'à 1 180 px), bascule FR/EN,
  ordre des cofondateurs et liens vers l'équipe, figures Parcours et EZARIA,
  3 sujets de contact, copie, lien messagerie, absence d'envoi réseau ;
- axe ne relève aucune violation WCAG 2.2 AA ; focus visible ; Échap ferme une
  modale et rend le focus ; zoom 200 % utilisable ;
- Lighthouse mobile ≥ 95 (performance, accessibilité, bonnes pratiques, SEO).
  Tant que le site est en prévisualisation, le score SEO reste bas par
  construction (`noindex`) : c'est attendu.

Commande unique : `npm run verify` (types, parité FR/EN, build, Playwright + axe).

## 8. Journal des décisions

| Date | Décision | Statut |
| --- | --- | --- |
| 2026-12-10 | Plan validé par Louis : site statique Astro + TypeScript, hébergement Netlify | Actée |
| 2026-12-10 | Pages dédiées par rubrique plutôt qu'une page unique | Actée |
| 2026-12-10 | Logo officiel de Louis intégré (remplace les pistes A/B/C) | Actée |
| 2026-12-10 | Charte du site alignée sur le logo : marine + turquoise, abandon de l'or | Actée |
| 2026-12-10 | Contenu v2 de Louis intégré (8 pages, figures, ordre des cofondateurs) ; démo A/B retirée | Actée |
| 2026-12-10 | Texte au présent avec mention discrète « en conception » | Actée |
| 2026-12-10 | Trois photos de Louis intégrées (accueil, consultation vocale, imagerie) ; photo « research » du kit retirée | Actée |
| 2026-12-09 | Aucune production sans accord écrit de Louis | Actée |
| 2026-12-10 | Entreprise renommée Ezaria HealthCare System ; le produit reste EZARIA ; abandon de TEVUNOR AI | Actée |
| 2026-12-10 | Domaine ezariahealth.com acheté par Louis, configuré dans le site | Actée |
| 2026-12-10 | Adresse de contact réelle : contact@ezariahealth.com | Actée |
| 2026-12-10 | Mise en production sur ezariahealth.com validée par écrit par Louis | Actée |
| 2026-12-09 | Mentions légales (éditeur, hébergeur) | En attente |
| 2026-12-10 | Renommage éventuel du dépôt `tevunor-ai` | En attente |
| 2026-12-09 | Visibilité du dépôt (public ou privé) | En attente |

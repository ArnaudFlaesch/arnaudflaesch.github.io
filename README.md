# arnaudflaesch.github.io

[![CI](https://github.com/ArnaudFlaesch/arnaudflaesch.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/ArnaudFlaesch/arnaudflaesch.github.io/actions)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=ArnaudFlaesch_arnaudflaesch.github.io&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=ArnaudFlaesch_arnaudflaesch.github.io)
[![Codacy Badge](https://app.codacy.com/project/badge/Grade/2b43b4cf025046198a6d333eb2a4c346)](https://app.codacy.com/gh/ArnaudFlaesch/arnaudflaesch.github.io/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade)
[![Known Vulnerabilities](https://snyk.io/test/github/ArnaudFlaesch/arnaudflaesch.github.io/badge.svg)](https://snyk.io/test/github/ArnaudFlaesch/arnaudflaesch.github.io)
[![Cypress.io](https://img.shields.io/badge/tested%20with-Cypress-04C38E.svg)](https://www.cypress.io/)

Mon site personnel, publié sur [arnaudflaesch.github.io](https://arnaudflaesch.github.io) : CV, projets personnels,
blog et formulaire de contact, en français et en anglais.

## Fonctionnalités

- Pages : accueil (sous forme de terminal), CV avec CV PDF téléchargeables, certifications, projets GitHub, blog et
  formulaire de contact
- Langages et outils de chaque expérience, formation et projet affichés en pastilles avec leur logo
- Capture d'écran de chaque projet en haut de sa carte, et icône pour chaque catégorie de compétences du CV
- Captures des projets et images des articles agrandies dans une fenêtre au clic
- Français par défaut, anglais sous `/en`
- Thèmes clair et sombre, selon la préférence du système puis mémorisés, sans flash au chargement
- Mise en page responsive, du téléphone (375 px) à l'ordinateur
- Installable comme une application et consultable hors ligne (manifeste et service worker)
- Flux RSS, sitemap et métadonnées SEO sur chaque page

## Technologies

- [Next.js](https://nextjs.org/) 16 (App Router) et React 19, en TypeScript, exporté en site statique
- [Sass](https://sass-lang.com/) pour les styles, [MUI](https://mui.com/) pour les icônes
- Articles en Markdown lus avec [gray-matter](https://github.com/jonschlinkert/gray-matter) et
  [marked](https://marked.js.org/), code coloré au build avec [highlight.js](https://highlightjs.org/)
- [Cypress](https://www.cypress.io/) pour les tests de bout en bout, avec [cypress-axe](https://github.com/component-driven/cypress-axe)
  pour l'accessibilité
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) pour les performances (Core Web Vitals),
  l'accessibilité, les bonnes pratiques et le SEO
- ESLint, Stylelint, Prettier et markdownlint ; les imports nommés sont triés par ordre alphabétique, sans tenir compte
  de la casse

## Démarrage

Prérequis : Node.js 26 et npm 11 ou plus récent.

```bash
npm ci
npm run dev
```

Le site est alors disponible sur <http://localhost:3000>.

La page Projets récupère les langages de chaque dépôt via l'API GitHub. Sans jeton, elle utilise les répartitions
enregistrées dans `src/utils/github.ts` (tailles en octets renvoyées par l'API GitHub, à mettre à jour de temps en
temps). Pour utiliser l'API, définir un jeton GitHub dans `PORTFOLIO_GITHUB_TOKEN`.

## Scripts

| Commande              | Description                                                    |
| --------------------- | -------------------------------------------------------------- |
| `npm run dev`         | Serveur de développement avec rechargement à chaud             |
| `npm run build`       | Build de production (`STATIC_EXPORT=true` exporte dans `out/`) |
| `npm start`           | Sert le build de production                                    |
| `npm run clean`       | Supprime `.next/` et `out/`                                    |
| `npm run eslint`      | Analyse le code TypeScript (`eslint:fix` pour corriger)        |
| `npm run lint:styles` | Analyse le SCSS (`lint:styles:fix` pour corriger)              |
| `npm run lint:md`     | Analyse les fichiers Markdown (`lint:md:fix` pour corriger)    |
| `npm run code:check`  | Vérifie le formatage (`code:format` pour formater)             |
| `npm run cy:open`     | Ouvre Cypress                                                  |
| `npm run cy:run`      | Lance les tests Cypress sans interface (après `npm start`)     |
| `npm run lighthouse`  | Lance Lighthouse CI sur le build de production (avec Chrome)   |
| `npm run images`      | Crée les versions WebP des images en plusieurs largeurs        |

## Structure du projet

```text
content/blog/      Articles du blog, un dossier par article
cypress/           Tests de bout en bout
public/            Fichiers statiques : CV PDF, images, logos, icônes, captures des projets, service worker
scripts/           Script des versions WebP des images
src/app/           Routes, layout, manifeste, flux RSS, sitemap et robots.txt
src/components/    Composants React, un dossier par page (home, blog, cv, projects, contact, not-found) avec
                   sa feuille SCSS, plus layout/ (en-tête, pied de page, profil, thème) et ui/ (composants partagés)
src/data/          Contenu des pages : expériences, formation, compétences, certifications, projets…, et liste
                   des versions WebP des images
src/locales/       Textes de l'interface en français et en anglais
src/model/         Types TypeScript
src/styles/        SCSS globaux : variables, mixins, styles de base et mise en page commune
src/utils/         Lecture du Markdown, i18n, SEO, API GitHub, thème, classes CSS conditionnelles
```

## Compétences et logos

- `src/data/SkillsData.ts` liste les compétences de la section « Langages et technologies » du CV, par catégorie
  (Frontend, Backend, Tests, Versionnage & CI/CD, Cloud & conteneurs, Qualité & sécurité, IA) et triées par
  importance, comme sur le [profil GitHub](https://github.com/ArnaudFlaesch/ArnaudFlaesch)
- `icon` donne à chaque catégorie l'icône [MUI](https://mui.com/material-ui/material-icons/) affichée au-dessus de son
  titre
- Le logo d'une compétence est cherché dans `public/icons/<catégorie>/`, au nom de la compétence en minuscules et sans
  espaces, en SVG ; `path` et `extension` indiquent un autre nom de fichier ou un PNG
- Les expériences (`WorkData.ts`), formations (`EducationData.ts`) et projets (`ProjectsData.ts`) citent leurs
  compétences par nom ; un nom inconnu s'affiche sans logo
- `unlistedSkills` donne un logo aux compétences des anciennes expériences et des formations, sans les afficher dans la
  section des compétences
- La stack de chaque projet suit son dépôt : `package.json` ou `build.gradle.kts`, `Dockerfile` et workflows de CI

## Captures des projets

- `screenshot`, dans `src/data/ProjectsData.ts`, indique la capture affichée en haut de la carte de chaque projet
- Les captures sont dans `public/projects/`, en WebP de 2400 × 1500 px (format 16:10), pour rester nettes sur les
  écrans haute densité et dans la fenêtre d'agrandissement ; les cartes chargent leurs versions de 800 ou 1200 px
  (voir [Images](#images)), et la fenêtre ne charge la capture en taille d'origine qu'à son ouverture
- Un clic sur une capture l'ouvre en grand dans une fenêtre modale (`<dialog>`, dans `src/components/ui/ImageDialog.tsx`),
  fermée avec Échap, son bouton de fermeture ou un clic à côté ; le focus revient ensuite sur la capture
- Elles ont été prises sur les applications lancées en local avec leurs données de test : tableau de bord de Dash-Web
  (mini widgets météo de plusieurs villes, météo, Airparif et flux RSS du blog), documentation Swagger de
  Dash-WebServices, dépenses du mois de CashManager et page d'accueil du site
- Pour les refaire, capturer une fenêtre de 1200 × 750 px à l'échelle 2 (1100 × 688 px à l'échelle 2,182 pour
  Dash-Web, qui garde ainsi ses trois colonnes), par exemple avec `cy.screenshot()` dans Electron lancé en mode
  `--headed` avec `ELECTRON_EXTRA_LAUNCH_ARGS=--force-device-scale-factor=2` (l'échelle est ignorée sans interface)

## Écrire un article

Ajouter dans `content/blog/` un dossier nommé comme l'URL de l'article, avec un fichier `index.md` commençant par :

```markdown
---
title: Titre de l'article
date: "2026-12-26T18:00"
description: Résumé affiché dans la liste des articles et dans les métadonnées.
image: 2026/1-article/illustration.png
imageSubtitle: Légende de l'illustration
tags: ["Tag", "Autre tag"]
---
```

Les images vont dans `public/blog/`, au chemin indiqué dans `image`. Après avoir ajouté une image, lancer
`npm run images` (voir [Images](#images)).

L'illustration et chaque image de l'article s'ouvrent en grand au clic, dans la même fenêtre que les captures des
projets, à leur taille d'origine au plus (`ZoomableImages.tsx`). L'article est rendu sur le serveur, en partie depuis
le HTML du Markdown : ses images sont entourées d'un bouton au chargement de la page ; sans JavaScript, elles restent
de simples images.

## Images

`npm run images` (`scripts/responsive-images.mjs`) crée les versions WebP des images en plusieurs largeurs, selon
leur taille affichée, et les liste dans `src/data/responsiveImages.json` :

| Images                                    | Largeurs                                 |
| ----------------------------------------- | ---------------------------------------- |
| Blog (`public/blog/`)                     | 480, 800 et 1200 px, et taille d'origine |
| Captures des projets                      | 800 et 1200 px, et taille d'origine      |
| Photo de profil                           | 128 et 220 px                            |
| Badges des certifications                 | 160, 320 et 800 px                       |
| Logos des entreprises, écoles, organismes | 160 et 320 px                            |

Le composant `ResponsiveImg` (et, pour le Markdown des articles, `src/utils/content.ts`) les donne au navigateur
dans l'attribut `srcset`, avec la largeur affichée dans `sizes` : il charge la plus petite version suffisante pour
l'écran. La fenêtre agrandie montre la plus grande. Les GIF animés restent tels quels (en WebP, ils étaient plus
lourds), et une image sans versions WebP est affichée telle quelle.

Le manifeste donne aussi la taille de chaque image de `public/` (SVG, GIF et icônes compris) : `ResponsiveImg` et
les articles en tirent les attributs `width` et `height` (la hauteur suivant la largeur donnée, au même format),
pour que le navigateur réserve sa place avant le chargement. Relancer le script après avoir ajouté ou remplacé une
image.

## Styles et thèmes

- `src/styles/_variables.scss` contient les couleurs de chaque thème, les polices, les espacements et les points de
  rupture
- Les couleurs ne sont lues qu'avec `theme-color()` dans le mixin `themed`, qui écrit la règle une fois par thème
- `src/styles/_mixins.scss` contient les points de rupture (`from`, `below`), des utilitaires de mise en page et les
  composants partagés (cartes, barres de fenêtre, boutons)
- Chaque thème a deux accents, `accent` et `accent-2`, dont le dégradé (`accent-gradient`) est réservé à quelques
  éléments : filet de l'en-tête, lien actif, barre sous les titres de section (`section-title`), bandeau en haut de
  certaines cartes (`accent-top-strip`) et boutons principaux (`gradient-button`)
- Les animations (apparition du contenu avec `fade-in-up`, survol des cartes) sont désactivées quand le système demande
  de réduire les animations
- `base.scss` et `layout.scss` sont importés dans `src/components/layout/RootDocument.tsx`, avant les styles des
  pages ; chaque page importe sa propre feuille (`src/components/cv/cv.scss` dans `CvPage.tsx`, par exemple)
- Les couleurs de texte gardent un contraste d'au moins 4,5:1 avec leur fond, dans les deux thèmes
- Le favicon (`public/favicon.ico` et `public/icon.svg`) et les icônes de l'application (`public/pwa/`) reprennent le
  bleu nuit de l'en-tête, avec le monogramme AF dans le bleu d'origine du site

## Tests

Les tests Cypress s'exécutent sur le build de production :

```bash
npm run build
npm start
npm run cy:run
```

La CI les lance dans Firefox avec `cypress-test.config.ts`, qui ajoute des captures d'écran en cas d'échec et un
rapport de tests.

`cypress/e2e/accessibility.spec.ts` analyse chaque page (articles et page 404 compris) avec
[axe](https://github.com/dequelabs/axe-core), dans les deux thèmes, selon les critères WCAG 2.2 de niveaux A et AA.
Chaque violation est affichée dans le terminal avec les éléments concernés.

Lighthouse CI (`npm run lighthouse`, configuré dans `lighthouserc.json`) lance le build de production et mesure trois
fois l'accueil, le CV, le blog, ses deux articles, les projets et le contact. Un score d'accessibilité sous 95 ou de
SEO sous 90 fait échouer la CI ; les performances, les bonnes pratiques et les Core Web Vitals (LCP, CLS, TBT) ne
donnent qu'un avertissement. Les rapports sont dans `.lighthouseci/reports/`, et en artefact « Lighthouse reports »
de chaque exécution de la CI.

## CI et déploiement

Le [workflow de CI](.github/workflows/ci.yml) analyse, construit et teste chaque pull request et chaque push sur
`master`, le mesure avec Lighthouse, puis envoie le code à SonarQube Cloud et la taille des bundles à Codecov. Le
[workflow CodeQL](.github/workflows/codeql.yml) analyse le code TypeScript et les workflows GitHub Actions sur `master`,
sur les pull requests et chaque lundi.

Le site est déployé sur GitHub Pages :

- automatiquement après chaque push sur `master`
- depuis n'importe quelle branche, en lançant le workflow manuellement depuis l'onglet Actions avec « deploy » coché
- depuis une pull request, en lui ajoutant le label `deploy` : elle est alors déployée à chaque nouveau commit, jusqu'au
  retrait du label

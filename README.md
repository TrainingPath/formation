# Mes formations

Un site de formation statique : programmation, système d'exploitation, bureautique et langues.
Chaque leçon avance par petites étapes : on découvre, on essaie tout de suite, on s'entraîne, et ce qui
est appris revient en révision au bon moment.

## Contenu

| Catégorie | Cours | Contenu |
| --- | --- | --- |
| 💻 Programmation | 39 | Algorithmique, langages (Java, C#, PHP, Python, C, C++, assembleur), frameworks, bases de données, projets full-stack, outillage et sécurité |
| 🧠 Analyse | 4 | Merise · UML (31 jours, les 14 diagrammes, fil rouge Ludothèque) · patrons de conception et SOLID (28 leçons, du vrai Java dans la page) · maquettes, ergonomie et accessibilité (28 leçons, des écrans à dessiner et de vraies pages à réparer) |
| 📋 Gestion de projet | 2 | Trello, puis Jira, de novice à expérimenté, avec des tableaux et des recherches à faire dans la page |
| 🖥️ Système d'exploitation | 3 | Linux · Active Directory (interface graphique et scripts PowerShell) |
| 🌐 Réseau | 10 | Fondamentaux, routage, transport, services, sécurité, réseau avancé · les certifications Cisco, du CCST au CCIE |
| 📊 Office | 4 | Excel (débutant et avancé/pro), Word, PowerPoint |
| 🗣️ Langues | 16 | Anglais, néerlandais, espagnol, allemand — de A1 à B2, avec lexiques et ateliers d'exercices. Un **test de placement** par langue conseille le palier d'entrée (`test-<langue>.html`). Un onglet **Vocabulaire** (`vocabulaire-<langue>.html`) interroge sur 553 à 667 mots par langue, en QCM générés, avec révision espacée à trois boîtes |
| 🎓 Spécialisations | 14 | Terminal, TypeScript, Angular, application pour téléphone, SGBD avancé, NoSQL (MongoDB et Redis, 28 leçons, des bases qui répondent dans la page), cloud et Kubernetes (28 leçons, un cluster qui répond dans la page), hacking éthique (27 leçons, un site à examiner qui tourne dans la page), enquête après une attaque (28 leçons, quatre jours de journaux à fouiller dans la page), Python pour la sécurité (28 leçons, 28 outils de défense lancés dans la page avec le vrai Python), Git (bases et avancé), GitHub (débutant et avancé) |
| 📚 Cours | 3 | Initiation aux bases de données, projet SGBD en Java et en C# |

## Par où commencer ? (un parcours à la fois)

Le site contient des milliers de leçons : **n'essaie pas de tout faire.** La bonne méthode est de suivre
**un seul parcours à la fois** (par exemple le parcours Python, de l'algorithmique jusqu'au projet outillé),
et de traiter tout le reste — réseau, Cisco, langues, Office, les autres langages — comme une **bibliothèque**
dans laquelle tu piocheras selon tes besoins ponctuels.

La page **`orientation.html`** (lien « Trouver mon parcours » sur l'accueil) pose 3 questions et recommande
un parcours unique avec un planning réaliste. Reviens-y quand ton objectif change.

## Une leçon, étape par étape

| Étape | Ce qu'on y fait |
| --- | --- |
| ⚡ Échauffement | trois questions des leçons d'avant |
| 📘 Découverte | la théorie, un écran à la fois, avec une question juste après |
| ✅ Vérification | les autres questions, une par une ; celles qu'on rate reviennent une fois |
| 🎵 Gammes | relier, compléter, reconstruire, puis retrouver de mémoire les exemples de la leçon |
| 🏆 Défi | l'exercice final |
| ✍️ Pratique | les exercices d'écriture, l'entraînement et le fil rouge |
| 🐉 Jeu | en SQL, algorithmique, Java, C#, Python, web, PHP, TypeScript, C, C++, assembleur, Git, tests, API, MySQL, Django et son ORM, ASP.NET Core, EF Core, Laravel, SQL Server, Eloquent, Spring, Hibernate, Docker, déploiement, sécurité, Merise, UML, Linux, des projets Java, C#, PHP, Python, C et C++ et de leurs versions pro, du projet assembleur, et dans une leçon d'anglais : un épisode d'histoire où l'on n'avance qu'avec le geste de la leçon |
| 🎯 Bilan | les étoiles, l'essentiel à retenir, une fiche à imprimer |

On reprend là où on s'était arrêté. « Voir la leçon sur une seule page », en bas, rend l'ancienne présentation.

Autour des leçons : la **révision du jour** (`revision.html`) ramène chaque élément après 1, 2, 4, 8 puis
16 jours, **Mes progrès** (`progres.html`) montre le chemin, les badges et les leçons à retravailler, et chaque
semaine d'un cours se termine par un **défi** (`defi.html`). Le bouton en haut à droite passe du **thème clair au
thème sombre** ; au départ, le site suit le réglage de l'appareil.

Tout cela tient dans quelques fichiers partagés, sans rien changer aux leçons :

| Fichier | Rôle |
| --- | --- |
| `commun.css`, `commun.js` | les deux thèmes, la barre du haut, la mémoire des progrès ; une ligne dans chaque page |
| `parcours.js` | range en étapes ce que le moteur du cours a construit |
| `exercices.js` | fabrique les gammes à partir des exemples de la théorie |
| `jeu.js` | joue l'épisode d'une leçon (`cours-xxx/jeuNN.js`) ; chargé seulement là où il y en a un |
| `pseudo.js` | exécute le pseudocode du cours d'algorithmique, dans la page et dans la vérification |
| `python.js` | fait tourner le Python des jeux, et dit ses erreurs en français |
| `web.js` | dessine les pages des jeux du cours Web dans un cadre à part, et dit leurs fautes en français |
| `tableau.js`, `tableau.css` | un petit tableau de cartes, dessiné dans la théorie et manipulé dans la pratique (Trello, Jira) |
| `jql.js` | la langue de recherche de Jira, exécutée dans la page sur `cours-jira/tickets.js`, et les graphiques de ses rapports |
| `pratique.js` | la pratique de Trello et de Jira : manipuler, chercher, construire une règle ou un workflow, et vérifier ; celle des ateliers de code aussi |
| `atelier.js`, `atelier.css` | un petit éditeur, plusieurs fichiers, et l'application qu'ils font tourner dans la page, avec un serveur d'essai (Angular, téléphone, Java) |
| `angular.js`, `angular-licences.txt` | le vrai Angular, réuni en un fichier par `_outils/angular/fabriquer.sh`, et les licences de ce qu'il contient |
| `telephone.js` | le téléphone d'essai des cours « Une application pour téléphone » et « Maquettes, ergonomie et accessibilité » : de vraies pages, dans un appareil qui imite la position, le réseau, les appels, le service worker, l'installation, les notifications, la touche Tab et ce qu'annonce un lecteur d'écran |
| `leaflet/` | Leaflet 1.9.4, la bibliothèque de cartes, et sa licence. La carte des leçons est dessinée par `telephone.js` : aucune n'est demandée à OpenStreetMap |
| `java.js`, `java-moteur.js`, `java-licences.txt` | du vrai Java dans la page : `java.js` lance les programmes et explique les erreurs en français ; `java-moteur.js` réunit javac et TeaVM (`_outils/java/fabriquer.sh`), 5,9 Mo chargés au premier essai seulement ; puis leurs licences |
| `schema.js` | un schéma de classes, dessiné dans la leçon depuis quelques lignes de texte |
| `nosql.js`, `mongo.js`, `redis.js`, `mingo.js` | les bases du cours NoSQL, dans la page : `mongo.js` répond comme MongoDB 9 et mongosh, `redis.js` comme Redis 8 et redis-cli ; `nosql.js` les fait tourner à part, avec leurs pilotes pour Node et les noms de méthodes de Spring Data ; `mingo.js` est la bibliothèque libre mingo (licence MIT), pour les calculs (`_outils/nosql/fabriquer.sh`) |
| `kube.js`, `kube-cluster.js`, `kube-ctl.js`, `kube-yaml.js`, `kube-champs.js` | le cluster du cours Kubernetes, dans la page : `kube-cluster.js` est le cluster de trois machines, `kube-ctl.js` le terminal et kubectl, `kube-yaml.js` lit le YAML comme eux, `kube-champs.js` est la liste des champs de Kubernetes 1.37 (`_outils/kube/champs.js`), et `kube.js` les fait tourner à part, avec la vraie billetterie du cours (`cours-kubernetes/billetterie.mjs`) |
| `audit.js`, `audit-node.js`, `audit-rapport.js` | le site du cours « Hacking éthique », dans la page : `audit-node.js` est un petit Node avec Express 5, `audit-rapport.js` calcule la gravité d'un constat (CVSS 3.1) et répond comme npm 11, et `audit.js` les fait tourner à part, avec `terminal.js`, un petit curl et un petit navigateur. Le site lui-même est du vrai code, dans `cours-hacking/bagavelle/` |
| `enquete.js`, `enquete-outils.js` | la machine d'enquête du cours « Enquête après une attaque », dans la page : `terminal.js`, avec jq, sha256sum, stat, zgrep, strings, xxd, comm et diff. Les traces sont fabriquées par `cours-enquete/poudrin.js` et `cours-enquete/parapluie.js`, toujours les mêmes |
| `guet.js` | les outils que l'on écrit en Python dans « Python pour la sécurité », lancés dans la page : `terminal.js`, la trousse d'`enquete-outils.js` et le vrai Python (Pyodide, comme `exo-ecriture.js`), sur un même petit disque. Le réseau, l'heure et le courrier y sont inventés. Le monde d'un cours est dans son dossier (`cours-python-securite/beffroi.js`) |
| `maquette.js` | une maquette d'écran, dessinée depuis quelques lignes de texte, que l'on change et que l'on essaie dans la leçon |
| `sommaire.js` | où reprendre, les étoiles et les défis sur le sommaire d'un cours |
| `catalogue.js` | la liste des cours, écrite par `_dates.js` |

## Qualité vérifiée automatiquement (intégration continue)

À **chaque push et chaque pull request**, une **GitHub Action** (`.github/workflows/verify.yml`) vérifie le site :

- **Les solutions de référence sont réellement exécutées contre leurs propres tests** — Python, JavaScript,
  SQL (SQLite, **MySQL et PostgreSQL**), PHP, Bash, et aussi **C, C++, Java, C# et assembleur**, compilés sur
  le runner. Un exercice dont la solution ne passe plus ses tests fait **échouer le build** ; un exercice
  qu'une réponse vide suffirait à valider aussi.
- **Chaque page s'ouvre dans un vrai navigateur** : `_check_navigateur.js` les visite toutes dans Chrome et
  refuse la première erreur JavaScript, comme le premier fichier réclamé et absent. Dans chaque leçon, il
  s'assure que le parcours contient toute la théorie et toutes les questions, une fois chacune, et que
  chaque question accepte sa bonne réponse.
- **Ce que l'élève lit est contrôlé**, pas seulement ce que contiennent les fichiers : `_check_affichage.js`
  refuse un `<` pris pour une balise, un `\` mangé, un texte français sans accents, un script illisible, une
  gamme sans réponse ou avec deux réponses possibles.
- **Chaque jeu se gagne, et refuse le faux** : `_verify_jeu.js` exécute ses requêtes et ses programmes, donne à
  chaque étape la bonne réponse, une réponse vide et des réponses fausses, et refuse un indice qui dirait la
  réponse. `_check_navigateur.js` le joue ensuite de bout en bout dans Chrome.
- **Chaque atelier de code se gagne aussi** : `_check_navigateur.js` lance la solution, le départ et des fautes, et relit les
  écrans dessinés dans la théorie. `_verify_angular.js` repasse tout le code par le vrai compilateur d'Angular.
  `_verify_mobile.js` refait les exercices du téléphone d'essai dans le vrai Chrome, avec un vrai service worker, de vraies touches et le réseau coupé pour de bon.
  `_verify_java.js` fait tourner chaque programme Java des leçons par le vrai JDK, puis par le Java de la page, et compare.
  `_verify_nosql.js` rejoue chaque ordre du cours NoSQL dans un vrai MongoDB, un vrai Redis, leurs vrais pilotes et un vrai Spring, et compare avec les bases de la page.
  `_verify_kube.js` tape chaque commande du cours Kubernetes dans un vrai cluster de trois machines, et compare avec celui de la page.
  `_verify_audit.js` lance le site du cours « Hacking éthique » avec le vrai Node et le vrai Express, y tape chaque commande avec le vrai curl et le vrai npm, et lui pose les mêmes objectifs que dans la page.
  `_verify_enquete.js` pose les traces du cours « Enquête après une attaque » sur un vrai disque, y tape chaque commande avec les vrais outils d'Ubuntu, et compare.
- **La cohérence structurelle** est contrôlée par `_coherence.js` : tout lien interne pointe vers une page qui
  existe, les compteurs de l'accueil et des parcours correspondent aux dossiers réels, et pour chaque cours le
  nombre de leçons se recoupe (titres = fichiers = borne de navigation = semaines). Un lien mort, un compteur faux
  ou une structure de cours incohérente fait **échouer le build**.
- **L'intégrité des QCM** est contrôlée : index de bonne réponse valide, options ni vides ni identiques une fois
  affichées, et le mélange déterministe des options préserve bien la bonne réponse. La part des questions où la
  bonne réponse est la plus longue ne peut plus que **baisser** (`_seuils-qcm.js`).
- **Les banques de vocabulaire** sont contrôlées par `_verify_vocab.js`. Chaque mot des lexiques des cours doit
  se retrouver dans la banque **avec la même traduction** : le cours et le QCM ne peuvent pas diverger. Puis le
  vérificateur fait tourner le vrai moteur et **génère les ~5 100 questions possibles**, dans les deux sens, pour
  s'assurer qu'aucune n'a deux réponses défendables — ni par traduction identique, ni par **synonymie**
  (« salaire » et « paie » sont deux chaînes différentes mais une seule bonne réponse ; voir `vocab-synonymes.js`).
- Un **filet anti-artefact** vérifie qu'aucune exécution n'a laissé de fichier dans le dépôt.

Autrement dit, `_verify.js` n'est plus un audit manuel : c'est un garde-fou. Un commit qui casse une solution
est bloqué avant d'atteindre le site en ligne.

## Utilisation

Le site est entièrement statique : **aucune installation** à faire.
Ouvre `index.html` dans un navigateur, ou consulte la version en ligne publiée avec GitHub Pages.

La progression est enregistrée localement dans le navigateur. `progres.html` permet d'en télécharger une
sauvegarde et de la recharger sur un autre appareil.

Chaque page affiche en bas la **date de sa dernière modification**. `_dates.js` la tient à jour, et ajoute à une
page neuve la ligne qui charge le thème et la barre du haut : `publier.bat` le lance avant chaque envoi.

### Connexion Internet : quand est-elle nécessaire ?

Presque tout fonctionne **hors ligne** : lire les leçons, répondre aux exercices auto-corrigés,
suivre sa progression. **Une seule fonctionnalité a besoin d'Internet** : l'exécution du code
directement dans le navigateur (bouton ▶ des exercices d'écriture, étapes de jeu où l'on écrit du SQL ou du Python),
car l'interpréteur est chargé depuis un CDN au premier clic. Sans connexion, la page le dit clairement
et tout le reste continue de marcher normalement. Le pseudocode des jeux d'algorithmique, les pages des jeux du cours Web,
les applications du cours Angular, celles du téléphone d'essai et les programmes Java du cours de patrons s'exécutent sans connexion :
`pseudo.js`, `web.js`, `angular.js`, `telephone.js`, `leaflet/` et `java-moteur.js` font partie du site.

### Ouvrir le site en local

Ouvrir un simple fichier (`file://`) suffit pour lire les leçons. En revanche, le **mode examen** et les
**défis** lisent les autres leçons via `fetch()`, ce que les navigateurs bloquent en `file://`. Pour l'utiliser
en local, lance un petit serveur dans le dossier du site puis ouvre l'adresse indiquée :

```
python -m http.server
# puis http://localhost:8000
```

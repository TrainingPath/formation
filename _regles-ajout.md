# fable 5 — règles à respecter pour tout ajout

Extrait de `_coherence.js` (scanner de cohérence structurelle, exécuté par la GitHub
Action `.github/workflows/verify.yml` à chaque push et chaque pull request).
**Un écart fait échouer le build.**

Ce mémo transforme en checklist ce qui n'existait jusqu'ici que sous forme de code
de validation.

---

## 1. Ajouter une leçon à un cours existant

Quatre éléments doivent rester synchronisés. Le **nombre de fichiers de leçon** sert
de référence : tout le reste s'aligne dessus.

| # | Élément | Emplacement | Contrainte |
|---|---------|-------------|------------|
| 1 | Le fichier de leçon | `cours-X/` | Nommé `lecon##.html` **ou** `jour##.html` — le préfixe est imposé par le cours, numéro sur 2 chiffres (`pad`) |
| 2 | `var TITLES = [ ... ]` | `cours-X/index.html` | Autant de chaînes que de fichiers de leçon |
| 3 | Borne de navigation `DAY.num < N` | `cours-X/engine.js` | `N` == nombre de fichiers de leçon |
| 4 | `var WEEKS = [{from:…, to:…}, …]` | `cours-X/index.html` | Couvre `1..N` **sans trou ni chevauchement**, et `max(to) == N` |

**Comment connaître le préfixe d'un cours** — il se lit dans `engine.js`, dans le
motif `href="lecon' + pad(...)` ou `href="jour' + pad(...)`. Ne pas le deviner :
un cours en `jour` qui reçoit un `lecon12.html` verra ce fichier ignoré du compte,
et les quatre compteurs divergeront.

**Ce qui se fait tout seul** — une leçon s'écrit comme avant : `parcours.js` la range en
étapes à l'ouverture. Deux habitudes rendent le résultat meilleur :

- un `<h3>` par notion : chaque `<h3>` de la théorie devient un écran, suivi de la
  question qui lui ressemble le plus ;
- dans les exemples, une ligne, deux espaces, puis son explication :
  `git status   # montre les fichiers modifiés`. Les gammes viennent de là. Pour une
  langue, `das Haus   la maison` suffit. Cinq lignes de ce genre au moins par leçon,
  sinon les gammes puisent dans les questions.

**Contiguïté des semaines** — `WEEKS` est vérifié séquentiellement : la première
entrée doit démarrer à `from: 1`, chaque entrée suivante à `to + 1` de la
précédente, et la dernière doit finir exactement sur `N`.

---

## 2. Créer un nouveau cours

En plus des quatre points ci-dessus :

- **Nom du dossier** : doit commencer par `cours-` et contenir un `index.html`.
  Sans `index.html`, le dossier est purement et simplement ignoré.
- **Emplacement de signalement** : `cours-X/index.html` doit contenir
  `data-signalement="cours-X"` (le nom exact du dossier) **et** charger le script
  `<script src="../signalement.js">`. Un emplacement sans le script resterait vide
  indéfiniment, sans que rien ne le signale — le contrôle bloque ce cas.
- **Rattachement à une catégorie** : le cours doit être atteignable depuis
  `index.html`, et listé **directement par une seule** catégorie. Deux catégories
  qui le listent en direct = erreur `COMPTEUR`.
- **Compteurs de l'accueil** : le `<span class="count">N cours</span>` de la carte
  de catégorie concernée doit être incrémenté, et **la somme de tous les compteurs
  doit égaler le nombre de dossiers `cours-*`**.
- **Pied des parcours** : si le cours est ajouté à un `parcours-*.html`, le
  « N cours » de son `<footer>` doit égaler le nombre de cartes de cours de la page.

---

## 3. Règles valables partout

- **Liens internes** : tout `href="….html"` ou `src="….html"` présent dans le
  markup doit pointer vers un fichier existant. Les liens situés dans `<script>`,
  `<pre>` ou `<code>` sont exclus de l'analyse — les exemples de code enseigné et
  les liens construits en JS (`'lecon' + pad(n) + '.html'`) ne sont donc pas
  concernés.
- **Ce qui s'affiche passe par du HTML et du JavaScript.** Dans une leçon, on écrit
  `List&lt;int&gt;` (sinon « <int> » disparaît), `"C:\\Windows"` (sinon « \ »
  disparaît), et les accents partout. `_check_affichage.js` refuse le reste.
- **Les couleurs passent par les variables** (`var(--card)`, `var(--ink)`, `var(--trait)`,
  `var(--accent-fond)`…), définies pour les deux thèmes dans `commun.css`. Une couleur
  écrite en dur est lisible dans un thème et pas dans l'autre.
- **Aucun lien vers une issue GitHub.** Le site est public ; obliger un visiteur à
  créer un compte GitHub pour signaler une erreur a été écarté. Le canal unique est
  le formulaire configuré dans `signalement.js`.

---

## 4. Vérifier avant de pousser

```powershell
cd "C:\Users\DELL\Desktop\bachelier en informatique\Cours\Claude-site-Formation"
node _dates.js
node _coherence.js
node _check_affichage.js
node _check_qcm.js
node _verify_all.js
node _verify_jeu.js
```

Code retour 0 : tout va bien. Sinon, chacun donne la liste de ses écarts ; celle de
`_coherence.js` est préfixée par sa catégorie — `[LIEN]`, `[COMPTEUR]`,
`[STRUCT]`, `[ORPHELIN]`, `[SIGNALEMENT]`, `[DATE]` — ce qui pointe directement la section
concernée de ce mémo.

| Commande | Ce qu'elle garantit | Durée |
|---|---|---|
| `_dates.js` | finit les pages : date du jour en bas de celles qui ont changé, ligne commune en tête des neuves, `catalogue.js` ; à lancer juste avant `git add` | 2 s |
| `_coherence.js` | liens, compteurs, structure des cours | 1 s |
| `_check_affichage.js` | ce que l'élève lit : balises, `\`, accents, syntaxe des scripts, gammes | 10 s |
| `_check_qcm.js` | options affichées, mode examen, bonne réponse trop souvent la plus longue | 1 s |
| `_verify_all.js` | exercices d'écriture : chaque corrigé est exécuté | 1 min |
| `_verify_entrainement.js` | entraînements : indices, fuites, corrigés exécutés ou compilés | 1 à 3 min |
| `_verify_jeu.js` | jeux : chacun se gagne, refuse le faux, et tout son code est exécuté | 1 min |
| `_check_navigateur.js` | chaque page s'ouvre dans Chrome sans erreur, chaque leçon se parcourt en entier, chaque jeu se gagne (Node 22) | 3 à 5 min |

Un outil absent du poste (nasm, .NET, MySQL…) fait ignorer ses exercices, et le
rapport le dit. GitHub, lui, les a tous : le vert n'y laisse rien de côté.

Le format des tests d'un exercice d'écriture est décrit en tête de `_verify.js`.
**En SQL, un test compare le résultat de l'élève** : l'énoncé doit donc nommer les
colonnes attendues, et `ordreLibre: true` s'ajoute quand aucun tri n'est demandé.

---

## 5. Réflexe avant d'écrire du code

Le dépôt contient déjà des helpers redéfinis dans de nombreux fichiers d'exercices
— `el()` et `runSql()` apparaissent chacun une bonne dizaine de fois avec une
structure identique. Avant d'en écrire un nouveau :

1. Est-ce que ça a besoin d'exister ?
2. Est-ce que ça existe déjà ailleurs dans le dépôt ?
3. Le navigateur ou une dépendance déjà présente le fait-il ?
4. Est-ce faisable en une ligne ?

Le graphe Graphify répond à la question 2 en une requête, sans ouvrir un fichier.

---

## 6. Un tableau à manipuler (cours Trello et Jira), un atelier de code (Angular, téléphone, Java, NoSQL, Kubernetes, audit, enquête), une maquette

La page charge `../tableau.css`, puis `../tableau.js` avant `engine.js`, et `../pratique.js` à la place d'`exo-ecriture.js`. Les leçons de Jira chargent en plus `../jql.js` et `tickets.js`, dans cet ordre, avant `engine.js`.

**Un tableau s'écrit en texte**, le même partout. `# ` commence une liste ; `(max 3)` la limite ; `# 🗄 À faire` contient des cartes déjà archivées, qui viennent de « À faire ». Une ligne, une carte, et ses traits séparés par ` | ` :

```
# À faire
Louer une sono | rouge Urgent | @Inès | >08/03 | !12/03 | = Pour 60 personnes | Matériel : ☐ Câbles; ☑ Micros | Budget : 120
# Terminé
Choisir la date | !01/03 ✓
```

Dans l'ordre : étiquette (une couleur de `TEINTES`, puis son nom), membre, début, échéance (`✓` : terminée), description, checklist, champ. Aussi : `« un commentaire »`, `📎 devis.pdf`, `🎨 bleu` (couverture). L'année est 2027, et aujourd'hui le mercredi 10 mars.

Pour Jira : une clé devant le titre (`LUD-17 Page blanche | Type : Bug | Priorité : High | Points : 3`), une seule personne par ticket, et `# Sprint 3 (en cours)` pour un sprint déjà démarré.

- **Dans la théorie**, une boîte `<div class="tb-texte">` : le tableau est dessiné. Pour Jira, une boîte `<div class="graphe-texte">` : un graphique de rapport. Première ligne, son genre (`burndown`, `courbes`, `flux`, `barres`) ; deuxième, son titre ; puis `x : 1 2 3`, et une ligne `Nom : 4 8 5` par série.
- **Dans la pratique**, un exercice d'`ECRITURE.items` a une de ces formes, en plus de `id`, `title`, `level`, `statement`, trois `hints` et `solution` :

| Champ | Ce que c'est |
| --- | --- |
| `tableau: { depart, outils, plus, but }` | un tableau à manipuler. `outils` : les gestes offerts, seulement ceux que les leçons ont vus (`deplacer ajouter renommer decrire etiquettes membres dates checklist commenter joindre couvrir copier archiver liste limiter demarrer`). `plus` : ce que le texte ne dit pas (`membres`, `etiquettes`, `champs`, où `"ticket"` propose les autres tickets, `cle`, `transitions` : les passages permis d'un état à l'autre). `but` : `[["ce qu'on doit voir", t => t.ou("Affiche") === "En cours"], …]` |
| `tableau: { depart, offre, essais }` | une règle à construire. `offre: { quand, alors, si }` : ce qui est proposé. `essais` : `[["ce qu'on doit voir", "gestes joués", t => …], …]`, dont un où la règle doit rester tranquille |
| `recherche: { depart, moi, dit, faux }` | une recherche de Trello ; `faux` : au moins deux recherches plausibles qui trouvent autre chose |
| `jql: { dit, faux }` | une recherche de Jira, comparée au corrigé sur deux projets : une phrase qui recopie des numéros échoue sur le second |
| `workflow: { etats, depart, but }` | un workflow à écrire, un passage par ligne (`En revue > Terminé : Malik`, `* > Annulé`). `but` : `w => w.peut("Tom", "À faire > En cours", "commentaire")` |
| `message: { tickets, but }` | le message d'une règle, avec ses `{{issue.key}}`, rempli pour deux tickets. `but` : `(message, ticket, texte) => …` |
| `maquette: { depart, buts, faux }` | un écran à dessiner, une ligne par bloc : voir plus bas |
| rien de tout cela | un texte à écrire : la page ne le note pas ; `checklist` aide à le relire |

`solution` est lue par l'élève **et** rejouée par la vérification : une ligne par geste, avec les phrases de `GESTES` dans `tableau.js` (« Déplacer « Affiche » vers « En cours » »). `vrai: { etapes, voir }` dit ce qu'on refait dans le vrai outil ; la page ne peut pas le contrôler, et l'écrit.

`_verify_pratique.js`, appelé par `_verify_all.js`, refuse : un corrigé qui n'atteint pas tous les objectifs, une ligne du corrigé dont on peut se passer, un tableau déjà fini au départ, un geste qu'aucun outil n'offre, une règle qui marche aussi sans une de ses actions ou avec un autre déclencheur, une recherche fausse qui trouve la même chose, un workflow qui permet tout, un message écrit en dur.

### Un atelier de code (cours Angular)

La page charge `../tableau.css`, `../atelier.css`, puis `../atelier.js` avant `engine.js`, et `../pratique.js` à la place d'`exo-ecriture.js`. `atelier.js` ouvre les fichiers dans un cadre à part et y fait tourner **le vrai Angular** (`angular.js`, chargé au premier essai, sans connexion). Il ne contrôle pas les types : `_verify_angular.js` le fait, avec le vrai compilateur.

**Dans la pratique**, un exercice a `atelier: { … }`, trois `hints`, et une `solution` par fichier : `{ "app.ts": "…" }`.

| Champ | Ce que c'est |
| --- | --- |
| `depart`, `lecture` | les fichiers, et ceux que l'on peut lire sans les changer. `app.ts` exporte `App` ; `app.config.ts`, facultatif, exporte `appConfig` |
| `buts` | `[["ce qu'on doit voir", async e => …], …]`. Chaque but repart d'une application neuve. `e` a des mains et des yeux : `e.clic("Emprunter")`, `e.ecrire("Nom", "Zoé")`, `e.cocher(…)`, `e.choisir(…)`, `e.quitter(…)`, `e.aller("/jeux/2")`, `e.recharger()`, `e.attendre(300)` ; `e.voit("Épuisé")`, `e.texte("h1")`, `e.tous("li")`, `e.bouton("Suivante")`, `e.adresse()`, `e.console()`, `e.journal()` (les demandes reçues par le serveur), `e.serveur.donnees`. `e.code("app.ts")` ne sert que pour ce qui ne se voit pas à l'écran |
| `faux` | `[["app.ts", "le bout juste", "le bout faux"], …]` : des fautes plausibles, que les buts doivent refuser |
| `serveur`, `reglages` | un serveur d'essai, `{ jeux: [{ id: 1, … }] }`, qui répond à `/api/jeux`, `/api/jeux/1`, `?titre=…`, `GET`, `POST`, `PATCH`, `PUT`, `DELETE`. `reglages` : `{ delai: 300 }`, `{ panne: true }`, `{ pages: 3 }` (des pages comme celles de Spring), `{ jeton, comptes, proteges }` (une connexion) |
| `appareil: { position, refus, delai }` | une position d'essai pour une application Angular ; `e.appareil.demandes` compte les questions, `e.appareil.refus = 1` refuse |
| `adresse: true`, `depart_adresse` | une barre d'adresse au-dessus de l'écran, pour le routeur |
| `tests: true`, `pannes` | l'élève écrit les tests : ils passent sur le vrai code, et voient chaque panne de `[["jeux.ts", "le bout juste", "le bout cassé", "ce qui est cassé"], …]` |

**Dans la théorie**, un exemple est une boîte `<div class="exemple">` : un `<pre class="pseudo" data-f="app.ts">` par fichier (`hidden` s'il est montré ailleurs), puis `<div class="at-vu" data-dit="À l'écran">`, son écran copié du vrai par `_outils/angular/figer.js`. `data-gestes` dit les gestes faits avant la copie, `data-regle` le serveur ou l'adresse, `data-faux="NG8001"` une faute voulue. Le bouton `<button type="button" class="at-essayer">` ouvre l'exemple dans l'éditeur.

`_check_navigateur.js` joue chaque atelier dans Chrome (le départ perd, chaque faute perd, la solution gagne sans une erreur) et refait chaque écran dessiné. `node _verify_angular.js 12` compile la leçon 12. Changer de version d'Angular : les numéros en tête de `_outils/angular/fabriquer.sh`, puis `bash _outils/angular/fabriquer.sh`, et relancer les deux contrôles.

### Des pages dans un téléphone d'essai (cours « Une application pour téléphone » et « Maquettes, ergonomie et accessibilité »)

La page charge en plus `../web.js` et `../telephone.js`, avant `../atelier.js`. Avec `telephone: { … }`, l'atelier n'est plus une application Angular mais un petit site (`index.html`, `style.css`, `app.js`, `sw.js`, `manifest.webmanifest`) ouvert dans un téléphone de 360 pixels, à l'adresse `https://roue-libre.example/`. Le HTML, le CSS et le JavaScript y sont vrais. Le reste est imité, et rien ne sort de la page : le GPS et sa question, le réseau, l'horloge, les claviers, l'appel et le partage, la réserve et le service worker, l'installation, les notifications. Deux feuilles communes sont toujours là : `roue-libre.css`, et `guichet.css` pour le cours d'ergonomie (`site: 'guichet.example'` change l'adresse affichée).

| Réglage de `telephone` | Ce que c'est |
| --- | --- |
| `position`, `precision`, `permission`, `gps` | où l'on est (`[50.5, 4]`, le centre de la ville inventée), à combien de mètres près ; `'accordée'`, `'refusée'`, ou rien : le téléphone pose la question ; `gps: 2` introuvable, `3` trop long |
| `maintenant`, `reseau`, `systeme` | `'2027-01-12T22:40'` ; `'lent'` ou `'coupé'` ; `'iphone'` |
| `largeur`, `hauteur`, `bureau: true` | 360 sur 560 sans rien dire ; un écran d'ordinateur |
| `images` | `{ 'atelier.jpg': { l: 800, h: 450, ko: 90 } }` : des images dessinées, avec leur poids |
| `oreille: true` | la page parle comme à un lecteur d'écran : « Écouter la page » dit aussi les repères, les listes, « obligatoire », « non valide » et le texte d'aide ; ce qui change dans une zone vivante (`role="status"`, `role="alert"`) est annoncé dans la console |
| `commandes` | les boutons offerts autour du téléphone : `reseau position heure tourner largeur texte sombre ecouter fermer installer pousser`, `clavier` (Tab, Entrée, Échap), `yeux` (vue nette, floue, ou celle d'un daltonien). `largeurs: [360, 700]` : les largeurs que propose `largeur` |

`e` a des mains de plus. Le téléphone : `e.repondre("Autoriser")`, `e.feuille()` (ce qu'il demande), `e.presser("Trouver")` (sans attendre la suite), `e.position(50.51, 4.01)`, `e.gps(2)`, `e.heure("2027-01-13T09:05")`, `e.reseau("coupé")`, `e.recharger()`, `e.rouvrir()`, `e.tourner()`, `e.largeur(320)`, `e.texteAgrandi(2)`, `e.sombre(true)`, `e.iphone()`, `e.sansPartage()`. Ce qu'il en reste : `e.sorties()` (appels, messages, partages), `e.copie()`, `e.memoire()`, `e.demandes()`, `e.suivis()`, `e.poids()`, `e.journal()`. L'écran : `e.taille("Appeler")` (`l`, `h`, `x`, `y`, `bas`), `e.deborde()`, `e.contraste("h1")` (ou `e.contraste(champ, "border-top-color")` : un bord avec la page), `e.ligne("p")` (les lettres de la première ligne), `e.style(…)`, `e.clavier("Téléphone")`, `e.lu()` (ce que dirait un lecteur d'écran), `e.annonces()` (ce qu'il dirait sans qu'on le lui demande). Le clavier : `e.tab(3)`, `e.arriere()`, `e.presse("Enter")` (`Espace`, `Escape`), `e.focus()` (le nom de ce qui est choisi), `e.anneau()` (cela se voit-il ?), `e.arrets()` (toute la file de Tab). L'application : `e.installable()` (ce qui manque), `e.installer()`, `e.lancerIcone()`, `e.autonome()`, `e.horsLigne()`, `e.reserves()`, `e.etatOuvrier()`, `e.enAttente()`, `e.pousser({ … })`, `e.message()`, `e.toucherMessage()`, `e.carte()`.

**Dans la théorie**, l'écran d'un exemple est un téléphone qui marche : `<div class="at-vif" data-dit="…" data-gestes="…">`, allumé quand on arrive dessus. `data-console` montre aussi la console, `data-panne` annonce une erreur voulue, `data-averti` un avertissement voulu. Un `<pre data-f="index.html" data-tout="…">` montre un morceau de `<body>`, et garde la page entière dans `data-tout`.

`node _verify_mobile.js cours-mobile 19` refait la leçon 19 dans le vrai Chrome : un vrai serveur, un vrai service worker, de vraies touches, le réseau coupé pour de bon, et les mêmes buts. Ce qui demande un vrai téléphone (répondre à une question, la feuille d'appel, l'installation) est compté à part. Il compare aussi « Écouter la page » à l'arbre d'accessibilité de Chrome, et la file de Tab à la sienne. `--java` : le code de la leçon 16, dans un vrai Spring, sur un vrai MySQL.

### Une maquette d'écran (cours « Maquettes, ergonomie et accessibilité »)

La page charge `../maquette.js`, et `../atelier.css` pour les styles. Une maquette s'écrit en texte, une ligne par bloc : le genre, puis ce qui s'y lit. Les genres et le détail du format sont en tête de `maquette.js`.

```
=== Signaler
titre Signaler un lampadaire
champ Rue | rue des Ormes | aide : Celle où tu te trouves
choix Que se passe-t-il ? | Il est éteint | Il clignote
bouton Annuler → Accueil // action Envoyer → Merci

=== Merci
reussi C'est reçu.
```

`|` sépare ce qui est déjà dans la case, ou les réponses ; `//` met deux blocs côte à côte ; `→` mène à un autre écran ; `①` à `⑨`, en fin de ligne, pose un repère.

- **Dans la théorie** : `<pre class="mq-texte" data-dit="la légende">` (et `data-bureau` pour un écran large). Le dessin remplace le texte, avec un bouton pour le changer.
- **Dans la pratique** : `maquette: { depart, buts, faux, outils, bureau }`, et `solution`, le texte du corrigé. `outils` : les genres proposés en boutons. `faux` : `[["ce qu'on remplace dans le corrigé", "par quoi"], …]`. `buts` : `[["ce qu'on doit voir", m => m.combien("action") === 1], …]`, où `m` sait `m.tous("champ")`, `m.un("titre")`, `m.combien(…)`, `m.dit(/jour|date/)`, `m.avant("plan", "image")`, `m.cote("bouton", "action")`, `m.dans("Merci")`, `m.gestes("Accueil", "Merci")` (combien de touches d'un écran à l'autre), `m.questions` et `m.ecrans`. Un bloc a `texte`, `options`, `aide`, `erreur`, `vers`, et `nu`, tout son texte sans majuscules ni accents.

`_verify_pratique.js` refuse un corrigé qui rate un but, un départ déjà fini, une faute qui passe, et un but que rien ne met en échec.

### Du Java dans la page, et des schémas de classes (cours « Patrons de conception et SOLID »)

La page charge `../java.js`, `../schema.js`, puis `../atelier.js`. Avec `java: true`, l'atelier est un petit programme de plusieurs fichiers `.java`, sans paquet, compilé et lancé dans la page par `java-moteur.js` (javac et TeaVM en WebAssembly, 5,9 Mo, chargés au premier essai). Il faut un navigateur à jour (WebAssembly GC : Chrome 119, Firefox 120, Safari 18.2) ; sur un autre, la page le dit.

| Champ | Ce que c'est |
| --- | --- |
| `depart`, `lecture`, `faux` | comme pour Angular. `Main.java` est lancé, et ce qu'il affiche se voit |
| `buts` | `["ce qu'on doit voir", "return …;"]` : du Java qui répond vrai ou faux, à côté des classes de l'élève. Un troisième texte ajoute des classes : c'est **la demande du lendemain**, `"static class TarifNuit implements Tarif { … }"`, qui doit se brancher sans rien rouvrir. `proche(a, b)` compare deux `double`, `ecrit(() -> …)` rend ce qui s'affiche |
| `buts`, en JavaScript | `["…", e => …]` lit le code : `e.code("Caisse.java")` sans commentaires ni textes entre guillemets, `e.fichiers["Caisse.java"]` tel quel, `e.sortie` ce que `Main` affiche. Pour ce qu'aucun essai ne montre (« plus de `static` ») |

Le Java de la page n'a ni fichiers, ni réseau, ni fenêtres. Trois différences avec le vrai, à éviter dans un but : un appel sur `null`, une case hors d'un tableau et une pile trop haute arrêtent le programme sans qu'un `catch` les voie ; un mauvais changement de type rend `null` au lieu d'une `ClassCastException` ; une liste modifiée pendant son parcours ne tombe pas toujours au même moment.

**Dans la théorie**, un exemple est `<div class="exemple" data-regle='{"java":true}'>` : un `<pre class="pseudo" data-f="Caisse.java">` par fichier, puis `<div class="at-vu at-java" data-dit="Ce que Main affiche"><pre class="at-terminal">`, la sortie du vrai JDK. Un schéma est `<pre class="sc-texte" data-dit="la légende">`, une ligne de boîtes par rangée, puis les traits (le format est en tête de `schema.js`) :

```
Caisse : + total(age: int): int
Tarif (i) : + prix(age: int): int
TarifPlein | TarifNuit (+)
Caisse o--> Tarif
TarifPlein ..|> Tarif
TarifNuit ..|> Tarif
```

`node _verify_java.js 12` refait la leçon 12 par le vrai JDK (21 ou plus), puis par le Java de la page, dans Chrome, et compare tout : ce que chaque exemple affiche, et chaque but, pour le départ, les fautes et la solution. Changer de version du moteur : le numéro en tête de `_outils/java/fabriquer.sh`, puis `bash _outils/java/fabriquer.sh`, et relancer ce contrôle.

### Des ordres pour MongoDB et Redis (cours NoSQL)

La page charge `carnet.js` (les données du cours), `../nosql.js`, puis `../atelier.js`. Avec `nosql: { … }`, les fichiers sont des ordres, et la page répond comme les vraies bases. Le nom du fichier dit qui parle :

| Fichier | Ce qu'il contient |
| --- | --- |
| `mongosh` | des ordres de mongosh. Une suite s'écrit `find(…).sort(…)`, jamais une ligne qui commence par un point : le vrai mongosh ne la lirait pas |
| `redis-cli` | une commande par ligne. `# …` est un commentaire, `Nour> SUBSCRIBE alertes` se passe dans la fenêtre de Nour, `(attendre 61)` fait avancer l'horloge |
| `app.js`, et ses voisins | un programme Node, avec les paquets `mongodb` et `redis`, `node:crypto` (`randomUUID`) et `node:timers/promises` |
| `*.java` | un `record` annoté `@Document`, une interface qui étend `MongoRepository`, et des appels `montrer(observations.…)`. La page traduit le nom de chaque méthode, `@Query` et `@Update`. Le reste du Java n'est pas lu |

| Réglage de `nosql` | Ce que c'est |
| --- | --- |
| `donnees` | `"carnet"` (sans rien dire), `"vide"`, `"mesures"` (1 440 températures), `"carnet+mesures"`, ou `{ collection: […] }` |
| `avant`, `redis` | des ordres mongosh, des commandes Redis, joués en silence avant ceux de l'élève |
| `maintenant` | l'heure qu'il est : `"2026-11-08T09:00"` |
| `lenteurs` | `{ mongo: 40, redis: 1 }`, en millisecondes, pour montrer ce qu'un cache fait gagner |
| `erreur: true` | la solution a le droit d'afficher une erreur |

Un but est `["ce qu'on doit voir", e => …]`. `e.trouve(db => db.observations.find({ … }).sort({ … }), 2)` : l'une des réponses de l'élève est celle de cette requête ; le numéro sert au message, et la requête est rejouée sur un second carnet, mélangé, pour démasquer une réponse recopiée. L'ordre des documents ne compte que si la requête attendue trie. `e.db` : la base, comme dans mongosh. `e.redis("GET", "a")`. `e.valeurs`, `e.ordres`, `e.sortie`, `e.code("mongosh")`. Pour un programme : `await e.importer("depot.js")`, `e.pilote()` (la base, par le pilote), `await e.redisNode()`, `await e.attendre(60)`, `e.dormir(20)`, `e.appels("mongo")`, `e.compte("observations", { … })`.

**Dans la théorie**, un exemple est `<div class="exemple" data-regle='{"nosql":{…}}'>` : un `<pre class="pseudo" data-f="mongosh">` par fichier, puis `<div class="at-vu at-java at-nosql" data-dit="…">` avec la réponse, une fois pour un écran large (`at-terminal bd-large`), une fois pour un téléphone (`bd-etroit`). `data-panne` annonce une erreur voulue.

`node _verify_nosql.js 12` refait la leçon 12 : ce qu'elle montre est ce que la page répond, le départ perd, chaque faute perd, la solution gagne, dans Node puis dans Chrome. `--vrai` rejoue exemples et solutions dans le vrai MongoDB, le vrai Redis et leurs vrais pilotes, avec Docker, puis des centaines d'ordres (`_outils/nosql/essais-mongo.txt`, `essais-redis.txt`). `--java` : la leçon 20, dans un vrai Spring. Ajouter un ordre que la page ne connaissait pas, c'est donc ajouter sa ligne dans ces fichiers.

### Un cluster Kubernetes (cours Cloud et Kubernetes)

La page charge `../kube.js`, puis `../atelier.js`. Avec `kube: { … }`, les fichiers `*.yaml` sont des objets, le fichier `terminal` est une suite de commandes, et la page répond comme un cluster `kind` de trois machines, nommé `quai`. Trois images seulement : `billetterie` (1.0, 1.1, et 1.2 qui s'arrête sans `PRIX`), `redis:8`, `busybox:1.37`. La billetterie est un vrai programme, `cours-kubernetes/billetterie.mjs`, que la page exécute tel quel ; après l'avoir changé : `node _verify_kube.js --ecrire`.

Le temps est celui de la leçon. Entre deux commandes, la page attend que le cluster se calme, sauf avant `sleep`, `-w`, `rollout status` et `wait`, et juste après un `sleep` : on a choisi son moment.

| Réglage de `kube` | Ce que c'est |
| --- | --- |
| `avant`, `caches` | des commandes jouées en silence avant celles de l'élève, et des fichiers qu'il ne voit pas |
| `maintenant` | l'heure qu'il est : `"2027-06-05T09:55+02:00"` |
| `charge` | une foule : `{ service: "billetterie", par: [[0, 10], [60, 400]] }`, soit 400 demandes par seconde à partir de la soixantième. Elle est calculée par la page : un vrai cluster ne la rejoue pas |
| `erreur: true`, `sansConseil: true` | la solution a le droit d'afficher une erreur, ou un conseil |
| `vue: false` | ne pas dessiner le port sous la réponse |
| `hasard: true` | un vrai cluster ne répond pas toujours pareil ici : la comparaison joue l'exemple sans exiger la même réponse |
| `{ fiche: "reponses.yaml" }`, `{ machine: "machine.yaml" }` | sans cluster : des réponses en YAML, ou une machine qui démarre avec cloud-init |

Un but est `["ce qu'on doit voir", e => …]`. `e.prets("app=billetterie")` est un nombre, `e.pods(…)` et `e.objets("pvc")` des listes, `e.objet("deployment", "billetterie")` un objet. Mieux vaut essayer que lire le fichier : `await e.demander("http://billetterie/")` depuis un pod, `await e.visiter("/", "billets.exemple")` par la porte, `await e.charger("billetterie", 300, 60)` pour une foule (elle rend `perdues`), `e.debrancher("quai-worker")`, `await e.jouer("kubectl …")`, `await e.attendre(30)`. Le reste est en tête de `kube.js`.

**Dans la théorie**, un exemple est `<div class="exemple" data-regle='{"kube":{…}}'>` : un `<pre class="pseudo" data-f="pod.yaml">` par fichier, puis `<div class="at-vu at-java at-kube" data-dit="…">` avec la réponse, et parfois `<figure class="kb-port">`, le port dessiné.

`node _verify_kube.js 12` refait la leçon 12 : ce qu'elle montre est ce que la page répond, le départ perd, chaque faute perd, la solution gagne sans un conseil, dans Node puis dans Chrome. `--vrai` tape exemples et solutions dans un vrai cluster de trois machines, que `kind` démarre dans Docker, puis les suites de commandes de `_outils/kube/essais/` ; ce qui touche aux machines ou à tout le cluster se joue à part, avec `--machines` (les leçons), `--essais` et `--pannes` (ce qui en arrête une). Ce qui diffère est rejoué une fois : un vrai cluster a ses hasards. Ajouter une commande que la page ne connaissait pas, c'est donc l'ajouter aussi dans un de ces essais. `--cloud-init` fait relire les fichiers de la leçon 3 par le vrai cloud-init. Changer de version de Kubernetes : les numéros en tête de `_outils/kube/banc.js`, la liste des champs avec `_outils/kube/champs.js`, puis `--vrai`, qui dira ce qui a bougé.

### Un site à examiner, puis à réparer (cours Hacking éthique)

La page charge `bagavelle.js`, `../audit.js`, puis `../atelier.js`. Avec `audit: { … }`, les fichiers de l'exercice remplacent ceux du site, le site démarre (`node serveur.js`, sur le port 3000), et le fichier `terminal` est une suite de commandes : le petit Bash de `terminal.js`, avec `curl`, `node`, `npm` et `sha256sum`. L'élève a aussi un petit navigateur, qui garde ses cookies.

**Le site est du vrai code**, dans `cours-hacking/bagavelle/`. Chaque leçon le reçoit tel que les leçons d'avant l'ont réparé. Après avoir changé le site ou une solution : `node _verify_audit.js --ecrire`. Il refait aussi `bagavelle.zip`, le site tel qu'on l'a reçu, que l'élève peut emporter. Il y garde toutes ses failles : il n'écoute donc que `127.0.0.1`.

**Ce que ce cours s'interdit** : ni programme malveillant, ni attaque prête à l'emploi, ni fausse page de connexion. Une faille se prouve avec deux comptes d'essai et un témoin sans danger (une apostrophe, un mot en gras, un fichier déjà public), puis se répare. Aucune donnée réelle, et des noms de domaine en `.example`.

| Réglage de `audit` | Ce que c'est |
| --- | --- |
| `lecon: 0` | le site tel qu'on l'a reçu, au lieu de celui du début de la leçon |
| `caches`, `binaires` | des fichiers que l'élève ne voit pas, et des images, en base64 |
| `page`, `dabord: "terminal"` | la page ouverte d'abord, et le volet montré en premier |
| `voisins` | d'autres machines : `{ "photos.example": { "/a.png": [200, { "Content-Type": "image/png" }, "…"], "/lente": null } }`. `null` ne répond jamais |
| `avant: 0` | un deuxième site pour les objectifs, tel qu'on l'a reçu : `e.jadis()`, `e.avant["factures.js"]`, `e.avec({ "factures.js": … })` |
| `sql: true` | `node:sqlite` répond, avec le SQLite des exercices d'écriture, téléchargé au premier essai |
| `sansSite: true`, `base: {}` | pas de serveur, ou pas de fichiers du site |
| `registre`, `avis`, `installe` | des paquets npm inventés : voir en tête d'`audit-rapport.js` |
| `garder: false` | la solution ne sert pas aux leçons suivantes |
| `{ fiche: "notes.txt", montrer: r => "…" }` | sans site : des réponses, « clé : valeur ». `CVSS(vecteur)` rend la note |

Un but est `["ce qu'on doit voir", async e => …]`, joué sur un site tout neuf. Mieux vaut essayer que lire le code : `await e.demander("GET /factures/119", { avec: "alba" })` rend `code`, `texte`, `entetes`, `vers` et `duree` ; `await e.entrer("ines")` rend un visiteur connecté, qui sait `voir`, `poster` et `remplir` un formulaire ; `await e.attendre(900)` fait passer un quart d'heure ; `await e.taper("…")` tape une commande ; `e.tirages()` et `e.ordres()` disent ce que le code a demandé au hasard, à scrypt et à la base. Une erreur lancée par un but s'affiche à côté de lui. Le reste est en tête d'`audit.js`.

`node _verify_audit.js 15` refait la leçon 15 : ce qu'elle montre est ce que la page répond, le départ perd, chaque faute perd, la solution gagne, dans Node puis dans Chrome (`HORS_LIGNE=1` sans connexion). `--vrai` lance le même site avec le vrai Node et le vrai Express, compare chaque réponse, et pose les mêmes buts à ce vrai site. C'est lui qui a trouvé que Node range déjà la prise réseau dans `req.client` : sans lui, la leçon 13 aurait enseigné une faille.

### Des traces à fouiller (cours Enquête après une attaque)

La page charge `../enquete.js`, puis `../atelier.js`. Avec `enquete: { … }`, le fichier `terminal` est une suite de commandes, tapées sur la machine d'enquête (`loupe`, à l'heure UTC) : le petit Bash de `terminal.js`, avec en plus `jq`, `sha256sum`, `stat`, `zcat`, `zgrep`, `strings`, `xxd`, `comm` et `diff` (`enquete-outils.js`). Les réponses vont dans un fichier `carnet.txt`, une par ligne : « clé : valeur ».

**Les traces sont fabriquées**, jamais recopiées. `cours-enquete/poudrin.js` raconte la nuit, puis en tire chaque journal ; il rend aussi `V`, ce qui s'est vraiment passé, que les buts et les leçons relisent. Changer une heure là-bas la change donc partout. Les pièces arrivent leçon après leçon (`V.arrive`). Après avoir touché aux journaux compressés : `node _verify_enquete.js --ecrire`.

**Ce que ce cours s'interdit** : aucun programme malveillant, pas même un morceau. Le contenu d'un fichier de l'intrus est « retiré par le labo » : restent son nom, sa taille, sa date et son premier octet. Les adresses sont celles que les normes réservent aux exemples (`192.0.2.*`, `198.51.100.*`, `203.0.113.*`, `2001:db8:…`), les sites finissent par `.example`.

| Réglage de `enquete` | Ce que c'est |
| --- | --- |
| `affaire: "parapluie"` | l'autre affaire (`cours-enquete/parapluie.js`), celle de la leçon 28 |
| `plus: { "releve.txt": "…" }` | des fichiers de plus, à côté des pièces |
| `maintenant: "2027-02-08 12:30:00"` | l'heure de la machine d'enquête, en UTC |
| `flocon: true` | le terminal est celui du serveur attaqué, le matin de la photo (leçon 3) |
| `{ fiche: "plan.txt", montrer: (r, V, F) => "…" }` | sans terminal : des réponses, et ce que la page en raconte |

Un but est `["ce qu'on doit trouver", e => …]`. `e.r` contient les réponses, `e.V` la vérité. `e.heure(e.r["il entre, en utc"], e.V.entree)` et `e.nombre(…)` comparent, et disent ce qui cloche : une heure de Bruxelles au lieu d'UTC, l'horloge qui avance, une ligne de trop. `e.essai("bash veilleur.sh …")` lance un script sur un disque tout neuf. `e.ligne("preuves/…", 12)` rend une ligne d'une pièce. `e.rate("…")` explique un refus. Le reste est en tête d'`enquete.js`.

`node _verify_enquete.js 12` refait la leçon 12 : ce qu'elle montre est ce que la page répond, le départ perd, chaque faute perd, la solution gagne, dans Node, puis dans Chrome, avec le vrai bouton. `--vrai` pose les mêmes pièces sur un vrai disque, avec leurs dates, et tape les mêmes commandes dans un vrai Bash (Ubuntu 24.04), puis celles de `_outils/enquete/essais.txt`. Un outil qui apprend une option gagne donc une ligne dans ce fichier. Ce que la page ne sait pas faire, elle le dit (« 🔧 … »).

---

### Des outils en Python, lancés dans la page (cours Python pour la sécurité)

La page charge `../guet.js`, avec `data-monde="cours-…/…"`, puis `../atelier.js`. Avec `guet: { … }`, le fichier `terminal` est une suite de commandes, et `python3` y est le vrai Python (Pyodide). Bash et Python voient le même disque. Le monde du cours (`cours-python-securite/beffroi.js`) rend ses fichiers, leçon après leçon (`arrive`), ses serveurs, son heure, et `V`, ce qui s'y passe vraiment.

**Ce que ces cours s'interdisent** : aucun programme malveillant, aucun outil d'attaque. Chaque outil surveille, vérifie ou répare une machine à soi. Adresses réservées aux exemples, sites en `.example`.

| Réglage de `guet` | Ce que c'est |
| --- | --- |
| `plus: { "notes.txt": "…" }` | des fichiers de plus sur le disque, sans onglet |
| `maintenant: "2027-03-01 07:10:00"` | l'heure, en UTC (sinon, le jour de la leçon à 7 h 10) |
| `env: { GUET_CLE: "…" }` | des variables d'environnement |
| `openssl: true` | pour `hashlib.scrypt` et `pbkdf2_hmac`, quand le code de départ n'en parle pas encore |
| `erreur: true` | la solution montre une erreur, exprès |

Un but est `["ce que l'outil doit faire", e => …]`. `e.py("from compter import compter\ncompter(C)", { C: "a.log" }, { "a.log": "…" })` rend la valeur de la dernière ligne, sur un disque tout neuf. `e.essai("python3 compter.py a.log")` tape une commande, et rend `code`, `sortie`, `lire(fichier)`, `mode(fichier)`, `liste(dossier)`. `e.courrier` contient les lettres parties, `e.V` la vérité. `e.rate("…")` explique un refus ; une panne de Python s'explique toute seule, avec son fichier et sa ligne. Le reste est en tête de `guet.js`.

`node _verify_guet.js cours-python-securite 12` refait la leçon 12 : ce qu'elle montre est ce que la page répond, le départ perd, chaque faute perd, la solution gagne. `--chrome` refait le même travail dans Chrome, puis tape la solution et presse le vrai bouton. `--vrai` rejoue tout avec le vrai `python3`, à la date de l'histoire (`faketime`), face à de vrais serveurs (`_outils/guet/serveurs.py`), puis tape les commandes de `_outils/guet/essais.txt` : il lui faut un Ubuntu 24.04, et être root.

## 7. Ajouter un jeu à une leçon

Un jeu est un épisode d'histoire où l'on n'avance qu'avec le geste de la leçon. Il tient dans un seul fichier,
`cours-X/jeuNN.js`, qui porte le numéro de la leçon : `jeu04.js` pour `lecon04.html` ou `jour04.html`.
**La leçon elle-même ne change pas.** `node _dates.js` note le jeu dans `catalogue.js`, et l'étape « 🐉 Jeu »
apparaît juste avant le bilan. Sans fichier, pas d'étape. Supprimer le fichier retire le jeu.

L'univers, les personnages et ce que chaque épisode a promis au suivant sont dans `_outils/jeu/HISTOIRE.md`.
Où en est le chantier : `node _outils/jeu/inventaire.js`.

### L'épisode

| Champ | Ce que c'est |
|---|---|
| `livre`, `titre` | l'histoire du cours, puis le nom de l'épisode, unique dans tout le site |
| `decor` | le nom d'un dessin ; `decorFin`, facultatif, le remplace à la fin. Les dessins d'un livre sont dans `cours-X/decors.js`, bâti sur la trousse que donne `Jeu.dessiner` (les plus anciens sont restés dans `jeu.js`). Un décor de plus demande aussi, dans `commun.css`, un fond et une couleur `--nuit` : le titre se lit dessus |
| `avant` | une phrase de rappel ; obligatoire sauf pour la première leçon |
| `debut`, `but` | la situation, puis ce qu'il faut réussir |
| `base` | SQL seulement : les tables, en `CREATE` et `INSERT` que SQLite comprend |
| `projet` | facultatif : les fichiers que partagent toutes les preuves de l'épisode, une chaîne par ligne, avec leurs `// Fichier.java`. L'étape qui ouvre le même fichier garde le sien. La page n'en fait rien |
| `etapes` | trois à cinq, et la dernière demande d'écrire le geste principal de la leçon |
| `fin`, `acquis`, `suite` | le dénouement, ce qu'on sait faire, et le suspense qui fait désirer la leçon suivante |

### Une étape

Toutes ont `type`, `recit`, `demande`, `indices` (trois, du plus vague au plus précis, jamais la réponse) et
`reussite`. Toutes sauf la dernière ont `trouve`, ce qui s'écrit dans le carnet et servira plus loin. Toutes
peuvent avoir `tables` (le rappel des colonnes sous la consigne, et les touches proposées au téléphone),
`compare` (une table à côté) et `base` (des ordres ajoutés à la base de l'épisode, pour cette étape seulement).

| `type` | On fait | Champs requis | Champs possibles |
|---|---|---|---|
| `requete` | écrire du SQL, exécuté dans la page | `solution`, `attendu: { colonnes, lignes }`, `faux: [{ t: "SELECT…", non }]` | `nomme: true` si le nom des colonnes compte, `trie: true` si l'ordre des lignes compte, `exige: { motif, non }` si un mot doit figurer dans l'ordre ; `voir` et `ensuite`, ci-dessous |
| `ecrire` | écrire un mot, une ligne de code ou un affichage | `reponses: […]`, `faux: [{ t, non }]` | `comme` : `"code"`, `"sql"` (sans regarder les majuscules), `"sortie"`, ou rien pour des mots ; `montre` : le programme affiché, une chaîne par ligne ; `preuve` ; `exige: { motif, non }`, si une réponse juste doit contenir un geste précis (dans un terminal, `&&`, `;` et un retour à la ligne se valent, sauf ainsi) |
| `toucher` | choisir une phrase, une ligne de code ou un enregistrement | `choix: [{ t, non }, { t, oui: true }]` | `code: true`, avec `preuve` : les choix remplissent le trou de `montre`, ou sont les lignes d'un seul programme ; ou `colonnes`, avec `titre` |
| `taper` | taper des ordres dans un terminal qui répond | `solution: ["…"]`, `but`, `faux: [{ t, non }]` ; l'épisode a un `monde` | `aussi`, `exige`, `place`, `monde`, `montre` ; voir « Un terminal » |
| `ordonner` | remettre des morceaux en ordre | `morceaux: […]` | `code: true`, avec `preuve` ; `montre` ; `intrus: [{ t, non }]` |

`non` est le message d'une réponse fausse : il dit quoi corriger. Dans `faux`, on peut l'omettre quand le jeu
sait déjà le dire (majuscules, point-virgule, retour à la ligne, nombre de lettres…) ; la vérification le vérifie.
Dans une `requete`, il s'affiche dès que le résultat est le même que celui de l'ordre `t`, écrit autrement ou non :
« Toutes les portes noires de la tour ! Il manque des parenthèses. » C'est lui qui apprend le plus.

**Un ordre qui n'affiche rien** (`CREATE`, `INSERT`, `UPDATE`, `DELETE`…) a besoin de `voir` : ce qu'on lance après
lui, et dont le dernier résultat est montré et comparé à `attendu`. `ensuite: { titre, ordres: [{ nom, t }] }` lance
d'abord d'autres ordres, que le registre accepte ou refuse : c'est ainsi que la Main grise attaque une table, et que
les règles manquantes se voient (épisode SQL 2). Un `ROLLBACK` lancé dans `ensuite` défait ce qui n'est pas validé (épisode SQL 19).

### Le code et sa preuve

**Une page exécute quatre choses : le SQL d'une `requete`, le pseudocode**, avec `pseudo.js`, **Python**, avec `python.js`, **et le
HTML, le CSS et le JavaScript**, avec `web.js`. Tout autre code est comparé à la bonne réponse, et le jeu ne fait pas semblant. Dans tous les cas, `_verify_jeu.js` le joue pour de vrai, d'après `preuve` :

| `preuve` | Ce que c'est |
|---|---|
| `lang` | `"java"`, `"csharp"`, `"php"`, `"typescript"`, `"pseudo"`, `"python"`, `"web"`, `"c"`, `"cpp"`, `"asm"` (NASM), `"att"`, `"arm64"`, `"c-asm"` (du C, dont on demande l'assembleur), `"bash"` (le terminal, Git compris), `"gitignore"` (les lignes d'un `.gitignore` : joué comme le terminal, mais un commentaire au bout d'un nom en fait partie), `"atelier"`, `"dockerfile"`, `"compose"`, `"actions"` (Docker, Maven et GitHub Actions, voir plus bas), `"django"`, `"django-html"`, `"dotnet"`, `"razor"`, `"spring"`, `"thymeleaf"`, `"http"` (une requête ou une commande curl), `"merise"` et `"uml"` (avec `file`, voir plus bas), `"terminal"` (voir « Un terminal »), `"yaml"`, `"mysql"` (avec `voir`), `"sql"` (avec `voir` et `attendu`) |
| `sortie` | ce que le programme affiche. Inutile avec `comme: "sortie"` : c'est la réponse. Quand on répond par un mot ou un nombre (sans `comme`), la réponse doit s'y lire |
| `desordre: true` | l'ordre des lignes de `sortie` ne compte pas : une requête sans `ORDER BY` les rend comme elle veut |
| `dans` | la partie du programme que la page ne montre pas, une chaîne par ligne |
| `entree` | ce qu'on tape au clavier, une réponse par ligne ; avec `"web"`, les largeurs d'écran où jouer la page |
| `essai` | avec `"web"` : des lignes de JavaScript, jouées une à une quand la page est là, qui l'interrogent avec `console.log` |
| `fichiers`, `reseau` | avec `"web"` : `{ "style.css": "…" }`, et ce que répond `fetch` : `{ "https://…": données }`, `404` ou `null` pour une panne |
| `exception` | un bout du message qui arrête le programme, quand il doit s'arrêter |
| `requetes` | avec `"php"` : `["GET ?plat=soupe", "POST nom=Persil"]` ; la page est servie, une demande après l'autre, au même visiteur |
| `options` | avec `"typescript"` : des options de `tsconfig.json`, par-dessus `strict` : `{ noUncheckedIndexedAccess: true }` ; `{ noCheck: true }` pour du JavaScript, que personne ne contrôle. Avec `"c"` ou `"cpp"` : `{ averti: true }`, un avertissement de `gcc -Wall -Wextra` compte alors comme un refus. Avec `"asm"` : `{ code: true }` écrit le code de sortie même s'il vaut 0 ; `{ prog: [lignes] }` donne le `prog.asm` sur lequel jouer des commandes de terminal. Avec `"c-asm"` : `{ niveau: "-O2" }` |
| `refuse: true` | le programme est refusé, à la ligne du bon choix ; `refuse: 2` quand l'outil ne le dit qu'à la ligne d'après (le point-virgule oublié) |
| `ecran`, `avant` | avec `"bash"` : quand `montre` est un écran et non du code, les commandes qui l'affichent vraiment, et celles qui préparent le terrain. `dans`, s'il y est aussi, prouve la réponse |
| `affiche: true` | montrer l'affichage après la réussite, même quand il y a un `dans` |
| `page: true` | pour un framework : après la réussite, dessiner la page HTML que donne `sortie`, comme dans un navigateur |
| `corrige` | « touche la ligne fautive » : la ligne à mettre à la place du bon choix. Le programme montré doit rater, et le même, une fois corrigé, doit donner `sortie` |
| `moteur` | `"mysql"` ou `"postgresql"`, pour un ordre que SQLite ne connaît pas (`DROP CONSTRAINT`, `MODIFY`…) |

**Une petite table en commentaire** (`// joueurs`, puis une ligne par ligne) tient en 33 signes de large : au-delà, un téléphone la casse, et la vérification la refuse.

**Le trou.** `@`, dans `montre` ou dans `dans`, marque la place de la réponse. La page y met un ✏️. `@Override`, `@{/louer}` et `@"…"`
restent ce qu'ils sont.

**Rien d'ambigu ne passe.** Chaque réponse fausse est jouée elle aussi, et doit rater ; si elle marche sans être ce qu'on
demande, on l'écrit : `marche: true`. Avec un trou, un seul choix peut marcher. Pour des morceaux, tous les ordres sont
essayés jusqu'à cinq ; au-delà, on en échange deux à la fois. `node _verify_jeu.js --voir cours-X/jeuNN.js` montre ce que
donne chaque réponse : c'est le meilleur endroit pour écrire un `non` juste.

**Java et C#** sont compilés et lancés par `_outils/jeu/Banc.java` et `Banc.cs`, chaque programme dans un dossier vide.
Sans `main`, le texte est mis dans une classe toute faite, bibliothèques comprises. Une classe de test qui `extends Essais`
reçoit `@Test` et `assertEquals` ; en C#, écrire `Assert.` suffit pour recevoir `[Fact]` et `[Theory]`.

**PHP** est lancé par `_outils/jeu/banc.php`, chaque programme dans son processus et un dossier vide, sans `<?php` à écrire.
Avec `requetes`, c'est un vrai serveur qui répond : cookies et sessions gardés d'une demande à l'autre, code de statut s'il
n'est pas 200, « → salle.php » pour une redirection. Une base se crée dans `dans`, en mémoire (`sqlite::memory:`). Un
programme qui nomme `PHPUnit\Framework` reçoit `TestCase`. Un `echo` ne va jamais à la ligne : l'étape doit le montrer, ou
l'écrire dans `dans`. La page ne compte ni les commentaires, ni le guillemet choisi quand il ne change rien.

**TypeScript** est contrôlé puis lancé par `_outils/jeu/banc-ts.js`, avec le paquet npm `typescript`, version 5 ou 6 (`npm install --global typescript@6`,
ou son dossier dans `TYPESCRIPT`). « Touche la ligne que TypeScript refuse » se prouve avec `refuse: true` : une ligne refusée, et une seule. Pour prouver
qu'un type refuse ce qu'il doit refuser, `dans` finit par `// @ts-expect-error`, puis la ligne fautive. Pour « quel type est deviné ? », `Egal` est toujours là :
`const juste: Egal<typeof x, @> = true;`. Un programme de plusieurs fichiers se découpe avec `// --- jeu.ts ---`, et c'est le dernier qui est lancé. Les
minuteries n'attendent pas pour de vrai. Il n'y a pas de page : ce qui touche à `document` se met dans une fonction qu'on n'appelle pas, elle sera
contrôlée quand même. La page ne compte ni les commentaires, ni le guillemet choisi, ni `;` ou `,` entre deux cases.

**Le C et le C++** sont compilés puis lancés par `_outils/jeu/banc-c.js`, chaque programme dans un dossier vide, avec `-Wall -Wextra`, en C17 ou en C++17, et ses deux surveillants : une
case de trop, une place rendue deux fois ou jamais rendue, un pointeur nul suivi, et le programme s'arrête en le disant (`exception: "out of bounds"`,
`"use-after-free"`, `"double-free"`, `"null pointer"`). Une fuite fait donc rater une réponse. Sans `main`, le texte est mis dans un `main` ; sans `#include`, il reçoit
ceux de tous les jours. Plusieurs fichiers se découpent avec `// --- tarif.h ---` ; une ligne `gcc main.c tarif.c -o app` dit lesquels compiler. En C++, une exception que
personne n'attrape donne son nom (`exception: "out_of_range"`). La page ne compte ni les espaces, ni les commentaires ; `i++` seul vaut `++i`, et
`std::endl` vaut `"\n"`.
`#include "base.h"` ouvre le vrai MySQL au programme, par sa bibliothèque pour le C, ou pour le C++ : il a sa base à lui, qu'une partie `// --- base.sql ---` crée et remplit, et `ouvrir()` lui rend la connexion (en C++, un `std::unique_ptr<sql::Connection>`).
Il faut `libmysqlclient-dev`, ou `libmysqlcppconn-dev`, et `MYSQL_MDP` (ou `MYSQL_PRISE`) ; sans eux, ces programmes sont ignorés, et la vérification le dit. `#include <sodium.h>`, `<gtest/gtest.h>` et `<catch2/catch_test_macros.hpp>` appellent les vraies bibliothèques, de la même façon. Une étape `comme: "sql"` dont la preuve est en C écrit la requête avec `#define TEXTE(...) #__VA_ARGS__`, puis `const char *sql = TEXTE(@);`.

**L'assembleur** est traduit, lié et lancé par `_outils/jeu/banc-asm.js` : `nasm` et `ld` (ou `gcc`, dès qu'il y a un `main`), l'outil GNU pour l'écriture AT&T, et, pour
ARM64, `aarch64-linux-gnu-as` et `qemu-aarch64`. Un code de sortie autre que 0 s'écrit à la fin de l'affichage, comme le ferait `echo $?` ; un programme qui tombe dit ce qu'en
dirait le terminal (`exception: "Segmentation fault"`, `"Floating point exception"`), ou `"sans fin"`. Des instructions seules, sans `_start` ni `main`, sont mises dans un
programme qui écrit à la fin `rax` (ou `x0`) en chiffres ; dans `dans`, `jmp montrer` y va tout de suite. `"c-asm"` rend l'assembleur que `gcc -S` fait d'une fonction, sans
ses lignes de service. La page ne compte ni les notes, ni les majuscules, ni l'ordre de deux `mov` de suite qui ne se touchent pas ; `xor rax, rax` y vaut `mov rax, 0`, et
`add rax, 1`, `inc rax`. Une instruction par ligne.

**Le terminal** (`"bash"`) est joué par `_outils/jeu/banc-bash.js` : chaque programme dans un dossier vide et une maison vide, avec le vrai Git. La première commande qui échoue
arrête tout, et sa plainte est l'`exception`. La date et l'auteur sont fixés : les commits portent toujours les mêmes numéros, qu'on peut donc montrer. Pour préparer un dépôt sans
le montrer, trois mots : `carnet` (un dépôt neuf), `page dragon.txt "ailes : 2" "queue : 1"` (écrire un fichier, une ligne par texte), `photo "message"` (tout ajouter,
puis commit). La page ne compte ni les notes, ni le guillemet choisi, ni ceux d'un simple mot, ni `;` ou `&&` au lieu d'un retour à la ligne ; une espace, elle, compte : `git add.` n'est pas `git add .` ;
et `'$X'` n'est pas `"$X"`.

**L'atelier** est le même banc, avec des fichiers et de vrais outils : Docker, Docker Compose, Maven, `act` (qui rejoue sur place un workflow de GitHub Actions), gitleaks, GPG. Dans la preuve, `# compose.yaml`, `# Dockerfile`, `# src/App.java`, `<!-- page.html -->`
ou `// x.js` ouvre un fichier (il faut un point dans le nom, ou `Dockerfile`), et `# terminal` donne les commandes. Le `lang` dit comment comparer la réponse : `"compose"`, `"actions"` et `"yaml"` comme du YAML, `"dockerfile"`, et `"atelier"` pour une commande. Ces quatre-là ne tournent que
là où Docker répond ; `"bash"` avec `# terminal` se passe de Docker. Trois minutes au plus par programme ; `$COMPOSE_PROJECT_NAME` est un nom à lui (`docker build -t $COMPOSE_PROJECT_NAME .`), et ses conteneurs s'en vont à la fin. Sur GitHub, c'est la partie « projets ».
- `mysql` et `mysqldump` parlent au MySQL de la machine, sans mot de passe.
- `act` ne regarde pas les filtres de `on.push` (`branches`, `tags`) : `act push` part quand même. Il ne copie le dossier dans un travail que si une étape fait `actions/checkout`. `act pull_request -l` dit quels travaux un évènement réveille.
- Un extrait montré avec un trou doit tenir entier dans le fichier caché : pour Compose, l'extrait est `# compose.yaml`, et le reste va dans `# compose.override.yaml`.
- `options: { seul: true }` attend que les autres programmes aient fini : il le faut pour parler du cache de Docker, que deux constructions lancées ensemble se font manquer. Il range aussi derrière lui : conteneurs, volumes, réseaux et images qui n'étaient pas là avant.
- Les options d'une commande `docker` (ou `docker compose`) se donnent dans l'ordre qu'on veut, courtes ou longues : `-d --name pain` et `--name pain --detach` sont la même réponse. Une seule suffit dans `reponses`.
- En YAML, l'espace après « : » ou « - » compte ; les guillemets d'un simple mot, non ; une liste s'écrit entre crochets, ou un mot par ligne. Dans un Dockerfile, `['a']` n'est pas `["a"]`.

**Les tests en Python** se jouent dans la page, avec un petit pytest écrit dans `python.js` (`raises`, `fixture`, `parametrize`, `approx`, `monkeypatch`, `tmp_path`, et
`@patch`). `_outils/jeu/essai_pytest.py` passe par lui et par le vrai pytest à chaque vérification : les deux doivent dire la même chose. Dans `dans`, quatre mots :
`essayer("la règle", prix=vrai)` remplace `prix`, joue les tests et affiche « la règle : vert » ou « : rouge » ; `lancer()` affiche le compte rendu ; `module("tour", "ligne 1",
"ligne 2")` crée un fichier qu'on peut importer. On demande donc une fiche, et l'on vérifie qu'elle est verte pour la règle et rouge pour celui qui se trompe : toute fiche
juste est acceptée.

**Django** (`"django"`, et `"django-html"` quand la réponse est un template) ne tourne pas dans la page : elle compare. La preuve, elle, est jouée par `_outils/jeu/banc-django.py`, avec le vrai
Django et une base SQLite en mémoire. Une ligne `# port/models.py` ouvre un fichier du projet (ou y revient), et dans un template `{# templates/page.html #}` ; `# console` le referme ; ce qui n'est dans aucun fichier est joué à la fin, et dispose de
six mots : `ensemble(f, g)` joue les deux à la même seconde, chacun avec sa connexion ; `dire(qs)` écrit le SQL d'un QuerySet, abrégé comme dans les leçons ; `essayer("le vrai")` joue les tests ; `visiter("GET /salon/", "POST /diner/ plat=soupe", "ACTUALISER")` affiche ce que reçoit un navigateur, qui garde ses cookies et renvoie le jeton
du dernier formulaire (« → /salon/ » pour une redirection, le code s'il n'est pas 200) ; `lire(…)` n'en garde que le texte ; `chrome("https://salon.example/", …)` ouvre les pages, l'une après l'autre, dans le vrai Chrome, en http ou en https (toutes les adresses en `.example` mènent au projet ; `request.get_host()` dit laquelle), et affiche ce qu'on y lit. En Python, le décalage des lignes compte, pas le nombre d'espaces ; dans un
template, non. Dans le terminal (`"bash"`), `django-admin` et `python manage.py …` sont les vrais ; `runserver` s'ouvre, écrit le titre de sa page, et se referme.
Une ligne `# mysql` : le vrai MySQL, dans une base à soi, là où `MYSQL_MDP` (root, sur cette machine) ou `MYSQL_PRISE` (le chemin de sa prise) y mène ; ailleurs, le programme est compté « ignoré ». Il le faut pour un verrou, et pour un nombre trop grand : SQLite laisse passer les deux.

**ASP.NET Core et EF Core** (`"dotnet"`, et `"razor"` quand la réponse est un morceau de page `.cshtml`) ne tournent pas dans la page : elle compare. La preuve est jouée par `_outils/jeu/BancWeb.cs` : chaque
réponse est compilée avec le compilateur du SDK, puis servie pour de vrai par Kestrel, avec une vraie base SQLite et de vrais jetons signés. Une ligne `// Controllers/PlacesController.cs` ouvre un fichier du
projet (`.cs`, `.json`, `.cshtml`), `// env NOM=valeur` pose une variable d'environnement. Sans `Program.cs`, le banc fournit le plus simple ; `// services` et `// app` y ajoutent leurs lignes. `// console` est
joué une fois le serveur ouvert, et dispose de `Visiter("GET /api/x", "POST /api/x {…}")` (le code et la réponse), `Lire(…)` (la réponse seule, sans balises), `Texte(…)` (la même, rendue au programme),
`Frapper(…)` (sans rien écrire), `Porter(Jeton("7", "Nom", "role"))`, `Service<T>()`, `Sql(requête)`, `Essais.Jouer(typeof(X))` et `Essais.Couleur(typeof(X))`. Les `using` habituels sont déjà là. EF Core, les
jetons et l'usine de tests viennent de NuGet, une fois, dans un dossier à part ; `DOTNET_PAQUETS` peut en désigner un tout prêt. Dans un template Razor, le trou est un `@` seul. Dans le terminal, `dotnet ef`
est le vrai outil de migrations, et `dotnet new` crée le vrai projet. `UseSqlServer("Server=…;Database=X")` ouvre une base SQLite nommée X ;
avec une ligne `// sqlserver` en tête, c'est le vrai SQL Server sur GitHub (partie « sqlserver »), dans une base créée pour ce programme et effacée après lui, et toujours SQLite ici. De même, `UseMySql("Server=…;Database=X", null)` et une ligne `// mysql` : le vrai MySQL, par Pomelo, là où
`MYSQL_MDP` donne son mot de passe (parties « projets »), et SQLite ici, qui se passe de `FOR UPDATE`. Identity, les doublures de Moq, `Should()` de FluentAssertions et les vues MVC (`// Views/Vents/Index.cshtml`) sont là aussi. `Ecouter()`, à la suite d'un
`UseSqlite`, d'un `UseSqlServer` ou d'un `UseMySql`, range dans `Ordres` le SQL que la base reçoit, abrégé comme dans les leçons.

**Laravel et Eloquent** (`"laravel"`, et `"blade"` quand la réponse est un morceau de vue) ne tournent pas dans la page : elle compare, comme pour PHP. La preuve est jouée par `_outils/jeu/banc-laravel.php`, dans un vrai projet
Laravel, neuf à chaque programme, avec une vraie base SQLite. Une ligne `// routes/web.php`, `{{-- resources/views/x.blade.php --}}` ou `# .env` ouvre un fichier du projet ; `// console` referme, et la suite est jouée une fois
les tables créées. L'espace de noms et les `use` habituels sont mis tout seuls ; une migration peut se réduire à ses `Schema::create`, un contrôleur, un modèle, un middleware ou un test à ses méthodes. On dispose de
`visiter("GET /x", "POST /x a=1&b=2", "ACTUALISER")` (un navigateur qui garde ses cookies, son jeton, et suit une redirection quand on actualise), `lire(…)` (le texte seul), `page("GET /x")` (la page, sans l'écrire),
`comme($user)`, `dire($requete)` (son SQL), `ordres(fn () => …)` (la liste des requêtes envoyées), `ensemble(fn () => …, fn () => …)` (deux personnes à la même seconde, chacune dans son processus) et `essayer("le vrai")` (les tests, « vert » ou « rouge »).
Une ligne `// mysql` : le vrai MySQL, dans une base à soi, là où `MYSQL_MDP` (root, sur cette machine) ou `MYSQL_PRISE` (le chemin de sa prise) y mène ; ailleurs, le programme est compté « ignoré ». Il le faut pour un verrou : SQLite ne connaît pas `FOR UPDATE`. Un corps qui s'ouvre par `{` est envoyé en JSON. Un épisode peut écrire son propre `app/Models/User.php` et son `app/Providers/AppServiceProvider.php` ;
une Form Request, une Resource, une Policy ou un service peuvent se réduire à leurs méthodes. Dans une vue, le trou est
un `@` seul. Dans le terminal, `php artisan` est le vrai, et `composer create-project laravel/laravel x` copie un projet déjà téléchargé ; `composer install`, `./vendor/bin/pint` et `php artisan test --coverage` (avec `XDEBUG_MODE=coverage`) sont les vrais. La vérification installe Laravel une fois, avec composer ; `LARAVEL` peut désigner un projet tout prêt.

**Spring** (`"spring"`, et `"thymeleaf"` quand la réponse est un morceau de page) ne tourne pas dans la page : elle compare. La preuve est jouée par `_outils/jeu/BancSpring.java` : chaque programme devient une vraie application Spring Boot, avec son conteneur,
son Tomcat et sa base H2. `// pom : web, data-jpa, h2` dit ses briques (`web` si rien n'est dit ; aussi `validation`, `security`, `thymeleaf`, `actuator`, `test`, ou un vrai `<artifactId>` dans `// pom.xml`). Une ligne `// Guichet.java`, `# application.properties`
ou `<!-- page.html -->` ouvre un fichier du projet, dans le paquet `bureau`, sauf dossier (`// dehors/Galanthe.java`) ; les `import` se mettent tout seuls. `// terminal` donne la ligne qui lance l'application, options et variables d'environnement comprises.
`// console` referme : la suite est jouée quand l'application tourne, avec `visiter("GET /x", "POST /x {…}")`, `codes(…)`, `lire(…)`, `comme("nom", "mot")`, `bean(X.class)`, `champ(o, "nom")`, `porte()`, `tables()`, `essayer(XTest.class)` et `couleur(XTest.class)`.
Avec `flyway` et `mysql(maison)` parmi les briques, l'application parle au vrai MySQL, dans une base à elle seule, à l'adresse `localhost:3306/maison` ; `${DB_USER}` et `${DB_PASSWORD}` sont les bons. Une ligne `-- V1__tables.sql` ouvre une migration, `-- registre.sql` remplit la base avant le démarrage. `sql("SELECT …")` lit la base, `dits()` et `combien()` disent les ordres partis.
Une commande `mvn` dans `// terminal` construit un vrai projet, d'après `// pom.xml` et des fichiers écrits en entier : la sortie est celle des commandes suivantes (`ls target/*.jar`). Un démarrage raté rend l'explication de Spring. Un test qui n'a pas pu commencer n'est pas « rouge » : `couleur(XTest.class)` s'arrête et dit pourquoi ; `--voir` donne la raison de chaque test rouge. Les bibliothèques viennent de Maven, une fois ; `SPRING` peut désigner un dossier tout prêt. Sans Maven, les programmes sont comptés « ignorés » : sur GitHub, une machine les joue tous.

**Hibernate seul** (`"spring"`, avec `// pom : hibernate`) passe par le même banc, sur le vrai MySQL : chaque programme reçoit sa base, effacée après lui. `// registre.sql` crée et remplit les tables ; `// persistence.xml` donne les réglages, et l'unité `maisonPU` a pour base `maison` (`localhost:3306/maison`, `root`, `secret` :
le banc met les vrais). Il ajoute les `<class>`, qu'`hibernate-core` 7 ne cherche plus tout seul. La console dispose de `emf`, `em` et `tx`, déjà ouverts si le programme ne les crée pas ; de `dits()`, les ordres envoyés depuis le dernier appel, abrégés comme dans les leçons, et `combien()`, leur nombre ;
de `lire("SELECT …")`, qui prend une autre connexion, et voit donc ce que voit le reste du monde ; de `jdbc()`, une connexion nue, et de `tables()`. Les entités disent toujours leur `@Table(name = "…")` : sous Linux, MySQL distingue `Occupant` et `occupant`.

**Une requête HTTP** (`"http"`), écrite en toutes lettres ou avec curl, reçoit une vraie réponse, dans la page : `http.js` est un tout petit serveur, dont l'épisode décrit les données et les
règles dans `serveur` (sur l'épisode, et l'étape peut en changer un morceau dans `preuve.serveur`). Tout ce qu'il sait faire est décrit en tête de `http.js`. `enveloppe: true` évite de
faire recopier `HTTP/1.1`, `Host` et `Content-Type`. Dans `dans`, une ligne `###` sépare deux requêtes. On n'écrit pas la réponse attendue : c'est celle que reçoit la solution, et l'on
annonce ses codes, `codes: "201 200"`. À chaque vérification, `_outils/jeu/banc-http.js` renvoie les mêmes requêtes à un vrai serveur, avec un vrai client et le vrai curl, et compare.

**MySQL** : un épisode qui dit `moteur: "mysql"` parle à `mysql.js`, un petit MySQL écrit pour les leçons, sans réseau. SQLite ne connaît ni `AUTO_INCREMENT`, ni `CALL`, ni
les décimales de MySQL ; lui, si, jusqu'aux messages d'erreur. Rien ne change dans le format, sauf deux choses : une `requete` n'a pas d'`attendu` (c'est ce que rend sa `solution` ; voir
avec `--voir`), et le code des autres étapes a pour preuve `{ lang: "mysql" }`, avec `voir` s'il n'affiche rien, `exception` s'il doit être refusé. `NOW()` répond toujours le 15 janvier 2027,
à 9 heures. À chaque vérification, `_outils/jeu/banc-mysql.js` rejoue tous les ordres, justes et faux, sur un vrai serveur, et compare lignes, noms de colonnes, comptes et refus. Ce que
`mysql.js` ne connaît pas (`EXPLAIN`, les curseurs, les droits…), il le dit ; ces leçons-là se jouent autrement.

**Merise** (`"merise"`) : la page fait passer une petite file de faits dans le modèle qu'on écrit, et le modèle répond à chacun, « ✓ » ou « ⛔ » avec la raison. `merise.js` lit la notation des leçons (MCD, contraintes X et T, MLD), en fait des
tables avec `mysql.js`, et `_outils/jeu/banc-mysql.js` rejoue les mêmes ordres sur le vrai MySQL. Tout ce qu'il sait lire est en tête de `merise.js`. Un `#` au début d'une table est dans la clé ; un `#` plus loin est une clé étrangère, et il lui faut sa flèche.
Dans la preuve, `file: [ … ]`, un fait par ligne : `{ dit: "Gaspard garde le pont 3", dans: "GARDER", CREATURE: "Gaspard", PONT: 3 }` ajoute une ligne (plusieurs, avec des tableaux : `numero: [1, 2]`) ; `{ dit, sans: "GARDER", CREATURE: "Onyx" }` demande si le modèle permet de n'en avoir aucune
(le mini ; `sans: ["A", "B"]` pour un T) ; `{ dit, efface: "PONT", idPont: 3 }` efface ; `{ dit, compte: "PONT" }` compte. Un fait que le bon modèle doit refuser porte `non: true` : la vérification compare. On n'écrit pas la sortie attendue : c'est ce que répond le modèle de la solution (sauf avec `corrige`, où l'on écrit `sortie`).
Avant de finir, abîme la solution d'un signe (un `#` de moins, une flèche, un mini) et regarde ce qui passe encore : s'il manque un fait à la file, la page dirait « juste » à une erreur.

**UML** (`"uml"`) : la page lit le plan qu'on écrit, en PlantUML, comme dans les exercices du cours, et le joue. `uml.js` connaît les quatorze diagrammes ; la liste des questions qu'on peut lui poser est en tête du fichier : qui a le droit de lire un attribut, jusqu'où va un vœu, combien de tiroirs, quel jeton attend, quel état après quel évènement, qui fournit l'interface.
Dans la preuve, `file: [ … ]`, un fait par ligne, avec son `dit` ; le plan répond, « ✓ », une valeur ou « ⛔ » avec la raison, et `non: true` annonce un refus. Dès qu'une réponse porte une valeur, écris aussi la réponse entière dans `sortie`, et relis-la : la solution ne doit pas faire sa propre loi. Une activité, une séquence, une machine à états ou un diagramme de temps n'ont qu'un fait, qui les fait tourner : `joue`, `messages`, `arrive`, `durees`. Avec `classes: "…"`, une séquence n'envoie que des messages que la classe sait recevoir ; `sequence: "…"` fait l'inverse : on écrit les classes.
À chaque vérification, `_outils/jeu/banc-uml.js` donne les mêmes plans au vrai PlantUML (`PLANTUML` : le chemin de son `.jar`, version 1.2026.8 ; il faut Java) et compare les éléments, les liens, les nombres, les messages ; les machines à états sont rejouées par `sismic` (Python). Sans eux, sur un poste, ces plans sont comptés « ignorés » ; sur GitHub, ils échouent.
Un trait nu, une flèche et un losange ne disent pas la même chose : `uml.js` montre la différence dans sa réponse, ou refuse. Comme pour Merise, abîme chaque solution d'un signe avant de finir, et regarde ce qui passe encore.

**Un terminal** (`type: "taper"`) : la page est un petit Linux. On y tape des ordres, les fichiers changent, la machine répond, et l'on est jugé sur ce qui en reste, pas sur la façon de l'écrire. `terminal.js` (à la racine, sans réseau) joue Bash, ses tubes, ses boucles, ses droits, ses processus, et les commandes des leçons ; les autres répondent « 🔧 », jamais un faux résultat.
L'épisode décrit son `monde` : `machine`, `heure`, `fichiers` (un texte, une liste de lignes, `{ t, mode, a: "qui:groupe", le }`, `{ vers }` pour un raccourci, `"dossier/": { … }`), `comptes`, `groupes`, `processus`, et, au besoin, `crontab`, `paquets`, `services`, `hotes`, `manuel` ; tout est en tête de `terminal.js` et de ses parties. Une étape peut ajouter le sien. Elle reprend le monde là où les solutions des précédentes l'ont laissé ; `place` tape encore quelques ordres, sans les montrer.
`solution: ["ordre", "ordre"]` ; une réponse tapée à un ordre s'écrit à la suite : `"rm -i x\ny"`, `"tail -f f\n^C"`. `but` dit ce qui doit être vrai : `affiche` (l'écran, exactement), `vu` (des bouts d'écran), `noms` (ce que `ls` montrerait), ou `voir: "ordre caché"` et `donne: "sa réponse"`. `aussi` : d'autres façons de faire, `exige` : un geste obligatoire, `faux` : `[{ t: "ordre", non }]`.
Un script s'écrit dans une étape `ecrire`, avec `preuve: { lang: "terminal", fichier: "x.sh", lancer: ["bash x.sh"], sortie }` : le jeu l'enregistre et le lance. Une ligne de crontab : `preuve: { lang: "terminal", cron: { de, n, voir } }`, qui donne ses prochains passages.
À chaque vérification, `_outils/jeu/banc-terminal.js` retape tous ces ordres, les faux compris, dans un vrai Bash, sur de vrais fichiers, avec de vrais comptes et de vrais processus, et compare ce qui s'affiche ; les horaires sont recalculés par `croniter` (Python). Il faut être root, ou `sudo` sans mot de passe ; sinon, sur un poste, ces ordres sont comptés « ignorés ». `UBUNTU` désigne une racine d'Ubuntu. Les paquets, les services, leurs journaux et le réseau n'ont pas de vrai ici : ils sont simulés, et ne sont pas comparés.
Ce que le petit terminal ne sait pas, ou dit autrement que le vrai : ajoute l'ordre à `_outils/jeu/essais-terminal.js`, puis corrige.

**SQL Server** : la même chose, avec `moteur: "sqlserver"` et `{ lang: "sqlserver" }`. `sqlserver.js` est bâti sur `mysql.js` : les nombres exacts, les jointures et les fenêtres viennent de là ; la langue (T-SQL, `GO`, variables,
procédures, déclencheurs, `TRY … CATCH`, `MERGE`), les types, les contraintes et les refus sont à lui. `PRINT` compte dans la sortie d'un programme. Le vrai SQL Server ne tourne que sur GitHub, dans sa boîte Docker (partie « sqlserver » de la
vérification) : `_outils/jeu/banc-sqlserver.js` y rejoue tous les ordres des jeux, plus les 570 essais de `essais-sqlserver.sql`, et compare tout, jusqu'aux numéros de ligne des refus. Un défaut trouvé : ajoute-le aux essais, puis corrige.
Il refuse, en le disant, ce que les leçons n'emploient pas (`APPLY`, tables temporaires, `RAISERROR`, colonnes calculées, `IF UPDATE(…)`…). Dans `montre`, « @variable » et « @@ROWCOUNT » ne sont pas des trous : seul un « @ » isolé en est un.

**YAML** (`"yaml"`) : la page compare, le décalage compte. `sortie` est ce que la machine y lit, en JSON, clés rangées.

**Le pseudocode** est celui du cours d'algorithmique. La page joue la réponse, montre ce qu'elle fait, juste ou fausse, et
juge cet affichage : la façon de l'écrire ne compte pas (`<-` ou `←`, avec ou sans majuscules et accents dans les mots-clés).
Trois conseils. Que `dans` essaie plusieurs cas et écrive des phrases (« 4 rangs : 10 lampes ») : l'élève les lit. S'il faut un
geste précis, `exige: { motif, non }` le vérifie sur la réponse en capitales, sans accents. Et `t : [ 5 ][ 2 ]` donne un tableau
tout rempli, comme dans les leçons.

**Python** tourne dans la page avec l'interpréteur des exercices d'écriture (Pyodide, à la même adresse) ; la vérification
lance le même harnais avec python3. Les conseils du pseudocode valent ici aussi, et trois choses changent. Un `@` seul sur sa
ligne donne son décalage à toute la réponse. `exige` se vérifie sur la réponse telle qu'on l'a écrite, sans ses commentaires.
Deux morceaux d'un `ordonner` ne peuvent pas différer seulement par leur décalage. Sans connexion, la page le dit et ne déclare rien.

**Le web** se joue sans connexion : `web.js` dessine une vraie page dans un cadre qui ne va rien chercher dehors, la montre, et juge
ce qu'elle écrit dans sa console. Une page de HTML ou de CSS ne dit rien toute seule : c'est `essai` qui la fait parler, et l'élève lit ses
phrases (« Fond de la page : navy »). Trois conseils. `$(sélecteur)` et `$$(sélecteur)` y existent, et `$` ne tombe pas sur ce qui manque.
Mesurer des boîtes dont on a fixé la taille, jamais celle d'un texte : elle change d'un navigateur à l'autre. Et ne pas faire dire à la page ce
qu'elle ne sait pas. Avant de jouer, `web.js` relit ce que le navigateur répare ou ignore en silence : balise pas refermée, `li` hors
d'une liste, `img` sans `alt`, deuxième `h1`, propriété ou valeur CSS inconnue, point-virgule oublié ; `refuse: true` attend une de ces
fautes à la ligne du bon choix. Un script sans `<` au début est joué tel quel ; sinon, il lui faut ses balises, dans `dans` ou dans `montre`.

**Dans un texte**, un chevron s'écrit `&lt;` : `<code>List&lt;String></code>`. Sinon la page avale la suite ;
`_check_affichage.js` le voit. Dans `t`, `montre`, `morceaux` et `reponses`, c'est du code : rien à changer.

### Avant d'en écrire un

- **Retire l'histoire en pensée.** S'il reste la liste de questions de la « Vérification », ce n'est pas un jeu.
- Rien de nouveau à apprendre : seulement cette leçon et les précédentes.
- Un indice trouvé à une étape sert à la suivante ; la réponse ne se devine ni ne se recopie.
- Des textes courts : la vérification compte les mots.
- Personnages inventés, aucune marque, aucune personne réelle ; on tutoie, sans deviner fille ou garçon.
- L'erreur fait sourire ou renseigne. Elle ne gronde pas, et il n'y a pas de chronomètre.

### Un exemple complet

`_verify_jeu.js` le vérifie comme les autres. Recopié dans `cours-sql/jeu02.js`, il se joue tel quel.

```js
var JEU = {
  livre: "Le Registre",
  titre: "La trappe de cuivre",
  decor: "tour",
  avant: "Une main grise efface le registre. Tison et toi, vous la suivez.",
  debut: "La trace grise s'arrête sous une trappe de cuivre. Là-haut, quelque chose gratte.",
  but: "Trouve le mot qui ouvre la trappe.",
  base: "CREATE TABLE CLE (mot TEXT, metal TEXT); INSERT INTO CLE VALUES ('givre', 'argent'), ('orage', 'cuivre');",
  etapes: [
    {
      type: "toucher",
      recit: "Une page du registre dépasse du mur. Tison la tire avec ses dents.",
      demande: "Touche l'enregistrement de la clé de cuivre.",
      colonnes: ["numero", "metal"],
      choix: [{ t: [1, "argent"], non: "Celle-là est en argent." }, { t: [2, "cuivre"], oui: true }],
      indices: ["Un enregistrement, c'est une ligne.", "Regarde la colonne <code>metal</code>.", "C'est la dernière ligne."],
      reussite: "La clé numéro 2. Mais son mot a été gratté.",
      trouve: "Il faut la clé de cuivre, et son mot."
    },
    {
      type: "ecrire",
      recit: "« Quelle commande ? » demande le registre, d'une voix de vieux papier.",
      demande: "Écris le nom de la commande qui lit une table.",
      reponses: ["SELECT"],
      faux: [{ t: "INSERT", non: "<code>INSERT</code> ajoute des lignes." }, { t: "LIRE", non: "Le registre ne comprend que le SQL." }],
      indices: ["Elle ne modifie rien.", "Six lettres.", "En anglais, elle veut dire « sélectionner »."],
      reussite: "Les pages se mettent à tourner toutes seules.",
      trouve: "Le registre écoute."
    },
    {
      type: "requete",
      recit: "Le grattement s'arrête. Quelque chose a compris que tu arrivais.",
      demande: "Affiche toute la table <code>CLE</code>.",
      solution: "SELECT * FROM CLE;",
      attendu: { colonnes: ["mot", "metal"], lignes: [["givre", "argent"], ["orage", "cuivre"]] },
      faux: [{ t: "SELECT metal FROM CLE;" }],
      indices: ["Toutes les colonnes d'un coup.", "Un signe veut dire « toutes » : l'étoile.", "La commande, l'étoile, <code>FROM</code>, la table."],
      reussite: "Cuivre, orage. Tu dis le mot, et la trappe s'ouvre."
    }
  ],
  fin: "Un œuf énorme roule jusqu'à tes pieds. Il est tiède.",
  acquis: "Tu sais lire une table entière.",
  suite: "Sur la coquille, une fissure. Et dans la fissure, un œil te regarde."
};
```

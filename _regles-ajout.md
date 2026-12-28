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
| `_check_navigateur.js` | chaque page s'ouvre dans Chrome sans erreur, chaque leçon se parcourt en entier (Node 22) | 3 à 5 min |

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

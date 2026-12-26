# Prompt — Générer « Entraînement du jour » là où il manque

> **À copier-coller tel quel, sans rien remplir.** Le prompt commence par faire
> l'inventaire du dépôt et choisit lui-même le prochain lot. Relance-le à l'identique
> autant de fois que nécessaire : il reprendra là où il s'est arrêté.

---

## ÉTAPE 0 — DÉTERMINE TOI-MÊME LE LOT À TRAITER

**Ne me demande pas quoi faire. Constate-le.**

### 1. Fais l'inventaire

```powershell
cd "C:\Users\DELL\Desktop\bachelier en informatique\Cours\Claude-site-Formation"
node -e "const fs=require('fs'),p=require('path');for(const d of fs.readdirSync('.').filter(x=>x.startsWith('cours-')&&fs.existsSync(p.join(x,'entrainement.js')))){const f=fs.readdirSync(d).filter(x=>/^(lecon|jour)\d+\.html$/.test(x)).sort();const m=f.filter(x=>!fs.readFileSync(p.join(d,x),'utf8').includes('var ENTRAINEMENT'));console.log(d.padEnd(22)+(f.length-m.length)+'/'+f.length+(m.length?'  manquantes: '+m.join(' '):''))}"
```

Ce relevé est la **seule** source de vérité sur l'état d'avancement. Le `CHANGELOG-IA.md`
raconte ce qui a été tenté ; il a déjà été pris en défaut sur l'état réel. Ne t'y fie pas
pour décider.

### 2. Choisis le prochain lot, dans cet ordre

| Rang | Règle | Cours concernés |
|---|---|---|
| 1 | **Combler les trous** d'un cours déjà équipé | celui que l'inventaire signale |
| 2 | Puis `cours-cpp-bas`, `cours-cpp-moderne` | brancher `g++` d'abord (§ C++) |
| 3 | Puis `cours-asm` | sans tests, note de transparence (§ Assembleur) |
| 4 | Puis les `cours-projet-*` du même langage | selon le tableau des langages |

**Un seul cours à la fois. Un cours n'est jamais abandonné en cours de route** — c'est la
règle qui a produit le trou actuel. Ne passe au rang suivant que lorsque le rang courant
affiche `N/N`.

### 3. Découpe

Le lot = les **3 ou 4 premières leçons manquantes consécutives**, jamais plus. C'est la
longueur d'une mini-série, et c'est ce qui tient dans une session sans que la qualité
s'effondre. Aligne les bornes du lot sur celles de la mini-série, pas l'inverse.

### 4. Annonce, puis exécute

Écris en une ligne : `Lot retenu : <cours>, leçons X à Y, lang "<lang>", mini-série
« <nom> » (N jours).` Puis applique tout ce qui suit, sans t'interrompre pour valider.

### 5. Quand le lot est fini et vérifié

Reviens à l'étape 0 et enchaîne sur le lot suivant. Arrête-toi seulement quand le
relevé de l'étape 1 n'affiche plus aucune leçon manquante — ou quand tu approches de la
limite de session, auquel cas termine proprement le lot en cours, vérifie, et dis
exactement où tu t'es arrêté.

---

## CONTEXTE

Site de formation **100 % statique** (HTML/CSS/JS, aucun framework, aucun build),
**entièrement en français**, publié via GitHub Pages. 82 cours, chaque leçon est un
fichier autonome `lecon<NN>.html` ou `jour<NN>.html` contenant des objets JavaScript
en clair.

La section « Entraînement du jour » existe déjà, elle est **complète sur plusieurs cours**
et le moteur `entrainement.js` est écrit. Ta mission n'est pas de la concevoir : c'est
d'**écrire les leçons manquantes en imitant l'existant**, sans rien réinventer du format.
L'inventaire de l'étape 0 te dit lesquelles.

**Avant d'écrire une ligne :**

1. Lis `_outils/entrainement/plan-domaines.md` — la règle de rotation des sujets.
2. Lis `_verify_entrainement.js` en entier — c'est le contrat exécutable, il refuse
   le commit sur 7 familles de contrôles.
3. Ouvre **deux leçons déjà écrites du même cours** (ou du cours le plus proche si le
   cours est neuf) et lis-les intégralement. C'est ton calibrage de ton, de longueur
   et de difficulté.
4. Lis la **leçon cible** en entier — théorie, QCM, exercice d'écriture, fil rouge.
   Les 3 exercices doivent appliquer **ce que cette leçon vient d'enseigner**, et rien
   qu'elle (plus les leçons précédentes).

---

## LA RÈGLE PÉDAGOGIQUE CENTRALE

Chaque leçon reçoit **exactement 3 exercices**, de difficulté croissante :

| # | `niveau` | Rôle | Domaine |
|---|---|---|---|
| 1 | 1 | **Application directe** — une seule notion du jour, isolée | libre, nouveau |
| 2 | 2 | **Combinaison** — la notion du jour + une notion des leçons précédentes | libre, nouveau |
| 3 | 3 | **Transfert filé** — contexte nouveau, sous-questions en cascade | **mini-série** |

**L'exercice 3 est le cœur du dispositif.** Il appartient à une **mini-série de 3 ou 4
jours consécutifs** : le même sujet est repris chaque jour, mais retravaillé avec les
nouveaux apprentissages du jour. Jour 1 de la série : on construit une première version
avec ce qu'on sait. Jour 2 : la même chose, mais la notion du jour permet de faire ce
qu'on ne savait pas faire, ou de refaire proprement ce qui était bricolé. Jour 3 (et 4) :
idem, jusqu'à un objet fini.

Exemple existant (`cours-c`, leçons 4→6) : « Le pesage de la déchetterie communale ».
Jour 1 la borne **lit** ; jour 2 elle **décide** (conditions) ; jour 3 elle **répète**
(boucles). Un verbe par leçon, le même objet.

Trois interdits sur la mini-série :

- **Jamais plus de 4 jours.** Au-delà, ce n'est plus une mini-série, c'est un fil rouge
  déguisé — et le fil rouge existe déjà comme bloc séparé. Le vérificateur le refuse.
- **Elle est autonome.** Elle démarre d'une page blanche à son jour 1 et se termine à
  son dernier jour. Une élève qui rejoint le cours en route n'a jamais plus de 3 jours
  à rattraper.
- **Chaque jour est jouable seul.** L'énoncé du jour 2 rappelle en une phrase ce que le
  jour 1 a produit, et propose de « repartir de la solution d'hier ».

**Rotation des domaines (exercices 1 et 2).** Un domaine (météo, cuisine, apiculture,
horlogerie, brasserie…) ne peut pas resservir avant **4 leçons d'écart dans le même
cours**, et les 3 exercices d'une même leçon portent sur **3 domaines distincts**. Le
réservoir est dans `_outils/entrainement/plan-domaines.md` — ajoutes-y les nouveaux
domaines que tu inventes. Le vérificateur contrôle mécaniquement les deux règles.

**Commence le lot par le plan de la mini-série** : nom, nombre de jours, ce que chaque
jour ajoute, et quel apprentissage de la leçon justifie cet ajout. Si tu ne sais pas
écrire ce tableau, tu ne sais pas encore ce que tu vas écrire.

---

## LES 5 INDICES : UNE GRADATION, PAS CINQ REFORMULATIONS

C'est le point où une IA échoue le plus souvent : cinq fois la même chose en changeant
les mots. Ordre imposé, une marche par indice :

| # | Rôle | Donne | Ne donne pas |
|---|---|---|---|
| ① | **Recadrer** | Reformule ce qui est réellement demandé, écarte la fausse piste évidente | Aucune piste de résolution |
| ② | **La démarche** | Le raisonnement, en langage courant | Aucun nom d'outil du langage |
| ③ | **L'outil** | *Quelle* construction employer (boucle, dictionnaire, `try`…) | Comment l'écrire |
| ④ | **La structure** | Le squelette en pseudocode ou en commentaires numérotés | Aucune ligne exécutable |
| ⑤ | **L'amorce** | Les une ou deux premières lignes réelles, celles qui débloquent | La suite, et surtout pas la fin |

Test à t'appliquer : **supprime l'indice ③ — l'indice ④ doit devenir plus difficile à
comprendre.** Si ce n'est pas le cas, tes indices sont des paraphrases, réécris-les.

Le vérificateur mesure le recouvrement de vocabulaire entre chaque paire d'indices et
**refuse à partir de 72 %**.

L'indice ⑤ ne contient **jamais** la ligne qui résout le problème. Pour un tri : la
déclaration du tableau, pas la comparaison. Pour une récursivité : la signature, pas le
cas d'arrêt. En pratique, l'indice ⑤ est celui qui déclenche le plus de rejets
anti-fuite — masque par `…` la partie décisive de chaque ligne montrée.

---

## L'ÉNONCÉ

- **En prose. Aucun squelette de code à compléter.** Pas de `def f(a, b):`, pas de
  `// TODO ici`. Un exercice à trous n'est pas un exercice d'application, c'est une
  dictée. L'élève part de la feuille blanche.
- **120 caractères minimum** hors balises (le vérificateur refuse en dessous), mais vise
  beaucoup plus : les énoncés existants font 600 à 2 000 caractères et posent une
  situation, des données chiffrées et un résultat attendu observable.
- **Au moins un des 3 exercices** porte des **sous-questions `a`, `b`, `c`, `d`** qui
  s'enchaînent et se construisent (« écris `setTitre()` → déduis-en les autres → adapte
  l'application → est-il nécessaire de créer `setCode()` ? pourquoi ? »).
- **Au moins un des 3** porte une **question réflexive** (`reflexion`) qui ne demande pas
  de code mais une explication : « que se passe-t-il à la compilation ? pourquoi ? ».
  Sa solution est une explication rédigée, pas du code.
- Le champ `principe` donne **la règle** que l'élève ne peut pas deviner (« PGCD(a,0)=a
  et PGCD(a,b)=PGCD(b, a mod b) »), **jamais l'algorithme**. Laisse-le vide sinon.

---

## LA SOLUTION

- Code **commenté ligne à ligne** sur tout ce qui n'est pas trivial : le commentaire
  explique **pourquoi** la ligne est là, pas ce qu'elle fait.
- Suivie du champ `pourquoi` : le choix de conception, et ce qui se passerait autrement.
- **Interdiction absolue de fuite.** Aucune ligne de code de la solution ne doit se
  retrouver dans l'énoncé, le `principe`, la `remarque`, un indice ou la checklist. Le
  site a déjà eu ce défaut : des encadrés qui donnaient la réponse au-dessus de la zone
  de saisie, et l'élève ne cherchait plus. **C'est le contrôle le plus important du
  vérificateur.**
- Exception : un exercice qui consiste à **analyser du code fourni** (« voici trois
  versions, laquelle est correcte ? ») déclare le champ `analyseDeCode` avec sa
  justification écrite. Cela ne lève le contrôle **que sur l'énoncé** — indices,
  principe et checklist restent couverts.
- La **checklist** vérifie un **résultat observable**, elle ne souffle pas la méthode.
  Jamais « As-tu utilisé une boucle `while` ? » quand la solution est une boucle `while`.

---

## HONNÊTETÉ DES TESTS — NON NÉGOCIABLE

La règle tient en une phrase : **le champ `tests` est présent si et seulement si le
langage figure dans la constante `EXECUTABLES` de `_verify_entrainement.js`.** Un test
qui ne tourne jamais est un mensonge affiché à l'élève ; le vérificateur refuse les deux
sens de la faute (tests manquants sur un langage exécuté, tests inventés sur un langage
qui ne l'est pas).

### Tableau des langages

| `lang` | Exécuté ? | Outil | Ce que tu dois faire |
|---|---|---|---|
| `python` | ✅ | `python3` | `tests` obligatoires |
| `java` | ✅ | JDK 21 | `tests` obligatoires |
| `php` | ✅ | `php` CLI | `tests` obligatoires |
| `c` | ✅ | `gcc` | `tests` obligatoires |
| `cpp` | ⚠️ **à brancher** | `g++` | voir ci-dessous — g++ est **déjà** sur le runner |
| `asm` | compilé seulement | `nasm` | **aucun `tests`** + `note` de transparence |
| `csharp` | compilé seulement | .NET 10 | **aucun `tests`** + `note` de transparence |
| `pseudocode` | ❌ | — | **aucun `tests`** + `note` de transparence |
| `sql`, `js` | ❌ ici | — | **aucun `tests`** (exécutés par `_verify.js`, pas par celui-ci) |

Les assertions sont écrites **en Python** quel que soit le langage ; la sortie standard
du programme est exposée sous le nom `__output__`. Une saisie clavier se déclare par
`stdin: ["…", "…"]`.

### Contraintes propres à chaque langage compilé

- **C** — compilé `-std=c17 -Wall -Wextra`, et **le moindre avertissement fait refuser
  le corrigé**, y compris les versions volontairement fautives. Un défaut pédagogique
  doit donc être **silencieux** pour le compilateur : le `&` oublié, le mauvais marqueur
  de format ou le `case` non fermé sont signalés par `-Wall`/`-Wextra`, donc inutilisables.
- **PHP** — tout `Warning`, `Deprecated` ou `Notice` fait refuser le corrigé.
- **Java** — JDK 21 exigé (collections séquencées : `getFirst`, `reversed`…).

### C++ — `cours-cpp-bas`, `cours-cpp-moderne`, `cours-projet-cpp`, `cours-projet-cpp-pro`

`g++` est **déjà installé** sur le runner GitHub Actions et **déjà utilisé** par
`_verify.js` (mode `cpp`, C++17, lot 5). Il ne manque que le branchement dans le
vérificateur d'entraînement. Avant d'écrire le premier exercice C++ :

1. Ajouter à `EXECUTABLES` :
   `cpp: { outil: "g++", sonde: ["g++", ["--version"]] }`.
2. Ajouter un `RUNNER_CPP`, **copie de `RUNNER_C`** avec trois substitutions : `prog.c` →
   `prog.cpp`, `gcc` → `g++`, `-std=c17` → `-std=c++17`. Ne pas réécrire la logique — le
   fichier a déjà quatre lanceurs qui se ressemblent, un cinquième divergent serait une
   régression (voir `_regles-ajout.md`, § 5).
3. L'inscrire dans `RUNNERS`.
4. Vérifier que le premier corrigé C++ échoue bien quand on le casse volontairement.
   Un contrôle qui n'a jamais échoué n'a jamais été testé.

Même règle sur les avertissements qu'en C : `-Wall -Wextra`, zéro avertissement toléré.
Attention aux fonctionnalités **C++20 et au-delà** : le runner est en C++17, elles ne
compilent pas. Si la leçon les enseigne, l'exercice se passe de `tests` et le dit.

### Assembleur — `cours-asm`, `cours-projet-asm`

**Décision prise : les corrigés assembleur ne sont pas exécutés, et le site le dit.**
`nasm` n'est installé ni dans le sandbox ni sur le runner, et le CHANGELOG (lot 7) acte
déjà cette limite pour les encadrés « À toi de jouer ». On ne la contredit pas ici.

- **Aucun champ `tests`** sur `lang: "asm"`. Le vérificateur le refuserait de toute façon.
- **Champ `note` obligatoire**, et il ne se contente pas d'un avertissement générique :
  il donne **la chaîne d'assemblage réelle** que l'élève doit lancer chez elle, et la
  sortie ou le code de retour attendu. Le format employé par le lot 7 est le modèle :

  ```
  nasm -felf64 prog.asm -o prog.o && ld prog.o -o prog && ./prog ; echo $?
  ```

  ou, si le corrigé passe par la libc : `gcc -no-pie prog.o -o prog`.
- **Reste sur du sûr et de l'observable** : une chaîne écrite littéralement via `write`,
  un code de retour via `exit`. Un corrigé dont le résultat dépend de l'environnement ne
  peut être vérifié par personne, ni par la machine ni par l'élève.
- Un **fragment** non autonome (une routine sans point d'entrée) reçoit sa petite
  terminaison — `mov rax, 60` / `syscall` — pour rester exécutable tel quel.
- La `checklist` porte le poids que les tests ne portent pas : elle doit énumérer des
  résultats **observables à l'écran**, assez précis pour que l'élève sache seule si elle
  a réussi.

Si `nasm` est un jour ajouté au workflow, ce paragraphe saute et l'assembleur rejoint le
tableau des langages exécutés — mais **cela se décide et se code d'abord**, jamais en
écrivant des tests par anticipation.

---

## CONTRAT DE DONNÉES

Dans chaque leçon, ajouter un bloc `<script>` déclarant `ENTRAINEMENT`, **suivi de**
`<script src="entrainement.js"></script>` (sans quoi la section reste invisible et le
vérificateur le signale). **Aucun bloc existant n'est modifié.**

```js
var ENTRAINEMENT = {
  cours: "c",                        // nom court du dossier, SANS le préfixe "cours-"
  jour: 7,                           // numéro de leçon
  lang: "c",                         // python | java | php | c | csharp | pseudocode | …
  placeholder: "Écris ton programme C ici…",
  items: [                           // EXACTEMENT 3
    {
      num: "7.1",                    // "<jour>.<rang>", unique dans tout le site
      titre: "…",
      niveau: 1,                     // 1, puis 2, puis 3 — dans cet ordre
      domaine: "apiculture",         // obligatoire ; rotation ≥ 4 leçons
      enonce: "…",                   // prose, ≥ 120 car. hors balises, aucun squelette
      principe: "…",                 // facultatif : la règle, jamais l'algorithme
      remarque: "…",                 // facultatif
      sousQuestions: [               // ≥ 1 des 3 items en porte
        { ref: "a", texte: "…" },
        { ref: "b", texte: "…" }
      ],
      reflexion: "…",                // ≥ 1 des 3 items en porte
      indices: ["…","…","…","…","…"],// EXACTEMENT 5, ≥ 30 car. chacun, gradation ci-dessus
      solution: "…",                 // code commenté, ou explication rédigée
      pourquoi: "…",                 // le choix de conception
      stdin: ["…"],                  // facultatif : les saisies clavier du corrigé
      tests: [{ code: "assert … in __output__", label: "[C7] …" }],  // SSI lang exécutable
      checklist: ["…","…","…"],      // ≥ 3 critères OBSERVABLES
      note: "…",                     // facultatif ; obligatoire si pas de `tests`
      serie: { nom: "…", jour: 1, sur: 3 }   // OBLIGATOIRE sur l'item 3 uniquement
    }
  ]
};
```

**localStorage** : la clé est calculée par le moteur, `entr-<cours>-<jour>-<rang>`.
**Aucune clé existante ne doit être lue, écrite ou renommée** — les scores déjà
enregistrés par l'élève doivent survivre.

**Statique** : aucun `fetch`, aucune dépendance, aucun CDN nouveau. Le site doit
continuer à fonctionner ouvert en `file://`.

**Français** : interface, énoncés, indices, commentaires de code, tout.

---

## SI LE COURS N'EST PAS ENCORE ÉQUIPÉ

Un cours n'a la section que s'il contient `entrainement.js`. Pour l'équiper :

1. **Copier** `entrainement.js` et le bloc de styles associé depuis le cours le plus
   proche (`cours-c` pour un langage compilé, `cours-php` pour un langage interprété,
   `cours-algorithmes` pour un cours sans exécution). **Ne pas le réécrire** — le fichier
   est identique d'un cours à l'autre, un helper de plus est un helper de trop
   (voir `_regles-ajout.md`, § 5).
2. Si le langage doit devenir **exécutable**, ajouter son entrée dans `EXECUTABLES` et
   son `RUNNER_*` dans `_verify_entrainement.js`, **et** l'outil correspondant dans
   `.github/workflows/verify.yml`. Sinon, s'abstenir de tout champ `tests`.
3. Créer la section « Mini-séries » du cours dans `_outils/entrainement/plan-domaines.md`
   **avant** d'écrire les exercices.
4. Écrire **une seule leçon** en démonstration, la faire valider, puis continuer.

---

## VÉRIFICATION — OBLIGATOIRE AVANT DE RENDRE LA MAIN

```powershell
cd "C:\Users\DELL\Desktop\bachelier en informatique\Cours\Claude-site-Formation"
node _verify_entrainement.js
node _dates.js
node _coherence.js
```

Attendu : `✅ Entraînements conformes` (code retour 0) et `✅ Aucune incohérence détectée`.

Le vérificateur affiche un **avertissement de couverture** si un outil manque sur la
machine (ex. `gcc` absent → les corrigés C ne sont pas rejoués). **Un vert accompagné de
cet avertissement n'est pas un vert.** Si tu ne peux pas exécuter, écris-le.

Puis compléter `CHANGELOG-IA.md` avec une entrée fidèle : ce qui a été ajouté, la
mini-série et son plan, **et ce qui n'a pas marché** — les corrections faites à
l'exécution, les défauts pédagogiques écartés parce qu'ils déclenchaient un
avertissement, les indices ⑤ qu'il a fallu masquer. Les entrées existantes sont le
modèle : elles racontent les échecs.

---

## CE QUE TU NE DOIS PAS FAIRE

- Donner un squelette de code à compléter dans l'énoncé.
- Écrire cinq indices qui disent la même chose.
- Laisser une ligne de solution transparaître dans l'énoncé, un indice ou la checklist.
- Inventer un champ `tests` pour un langage que la CI n'exécute pas — en particulier
  pour l'assembleur, où la tentation est forte parce que la sortie *semble* prévisible.
- Écrire un exercice C++ **avant** d'avoir branché `RUNNER_CPP` et prouvé qu'il refuse
  un corrigé cassé.
- Étendre une mini-série au-delà de 4 jours.
- Réutiliser un domaine à moins de 4 leçons d'écart.
- Traiter plus de 4 leçons dans une session : la qualité s'effondre après, et le lot
  précédent l'a déjà montré.
- Annoncer « vérifié » ce qui ne l'est pas.

---

## RENDU ATTENDU, POUR CHAQUE LOT

1. La ligne d'annonce du lot (étape 0.4).
2. Le **plan de la mini-série** (tableau jour → verbe → notion), avant tout code.
3. Les fichiers de leçon modifiés, un bloc `ENTRAINEMENT` chacun.
4. La sortie **complète et non tronquée** de `node _verify_entrainement.js`.
5. L'entrée `CHANGELOG-IA.md`.
6. **Un commit par lot**, jamais un commit pour plusieurs. Aucun artefact d'exécution
   commité.
7. Puis retour à l'étape 0 — sans me redemander l'autorisation.

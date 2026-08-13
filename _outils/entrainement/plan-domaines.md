# Plan de rotation des domaines — Entraînement du jour

## Pourquoi ce fichier

Trois exercices par leçon, 21 leçons pour `cours-python` seul : sans plan, les énoncés retombent
inévitablement sur les deux ou trois mêmes univers. Le fil rouge Ludothèque du site avait le mérite
de la cohérence, mais 63 exercices sur les jeux de société lassent avant la moitié.

Règle retenue : **les exercices 1 et 2 changent de domaine à chaque fois**, l'exercice 3 seul garde
une continuité — mais **courte, 3 à 4 jours**, puis change complètement de sujet.

`_verify_entrainement.js` contrôle mécaniquement le respect de ce plan : chaque exercice porte un
champ `domaine`, et le vérificateur refuse deux domaines identiques dans une même leçon ou un domaine
déjà servi dans les quatre leçons précédentes.

## Réservoir de domaines (exercices 1 et 2)

météo · sport · cuisine · musique · astronomie · banque et budget · transports · jardinage ·
bibliothèque et lecture · cinéma · santé et pharmacie · voyages · photographie · élevage et animaux ·
géographie · commerce de quartier · école et notes · bricolage · pêche · météorologie marine ·
horlogerie · archéologie · brasserie · apiculture · cartographie · théâtre · randonnée · informatique
elle-même (fichiers, réseau, journalisation)

Aucun domaine n'est réutilisé avant quatre leçons d'écart. Le vérificateur le fait respecter ; ce
réservoir sert à s'assurer qu'il en reste toujours assez pour tenir la distance.

## Mini-séries de l'exercice 3 — `cours-python` (21 leçons)

| Jours | Série | Ce qu'on construit | Notions couvertes |
|---|---|---|---|
| 1 → 3 | **Le panneau d'un cinéma** | l'affichage d'entrée, puis les tarifs et la recette | affichage, variables, opérateurs |
| 4 → 7 | **Le carnet de recettes** | saisie des ingrédients, conversions de portions, liste de courses | `input`, conditions, boucles, listes |
| 8 → 11 | **Le carnet d'entraînement** | séances, allures, statistiques de la semaine | fonctions, chaînes, tuples, traduction d'algorithmes |
| 12 → 14 | **La station météo** | relevés, capteurs, familles de capteurs | classes, `__init__`, héritage |
| 15 → 18 | **Le journal d'observation** | modules, pannes, sauvegarde sur disque, index | modules, exceptions, fichiers, dictionnaires |
| 19 → 21 | **Le budget d'un festival** | plannings, tirage au sort, bilan complet | dates et `random`, projet guidé, examen |

Chaque série est **autonome** : elle démarre d'une page blanche au premier de ses jours et se termine
au dernier. Une élève qui rejoint le cours en cours de route n'a jamais plus de trois jours de retard
à rattraper, et le lien « pars de la solution d'hier » couvre le cas où elle a sauté une leçon.

## Mini-séries de l'exercice 3 — `cours-c` (21 leçons)

| Jours | Série | Ce qu'on construit | Notions couvertes |
|---|---|---|---|
| 1 → 3 | **La borne de comptage du parc naturel** | l'affichage des passages, les calculs, les types | affichage, variables, types et opérateurs |
| 4 → 6 | **Le pesage de la déchetterie communale** | la borne lit, puis décide, puis répète | saisie, conditions, boucles |
| 7 → 9 | **Le relevé du verger conservatoire** | la grille des récoltes, les calculs nommés, les variétés appelées par leur nom | tableaux, fonctions, chaînes |
| 10 → 12 | **Le poste de contrôle des écluses** | des fonctions qui manœuvrent vraiment, le canal confié en bloc, le nombre d'écluses saisi au lancement | pointeurs, tableaux et fonctions, allocation dynamique |
| 13 → 15 | **Le registre des refuges de montagne** | un type pour ce que les tableaux ne savaient pas dire, six algorithmes traduits, les décisions nommées | structures, traduction du pseudocode, préprocesseur |
| 16 → 18 | **Le journal de bord de la capitainerie** | les données survivent enfin à l'arrêt du programme, le mouvement devient un type, le classement devient une donnée | fichiers, enum/union/typedef, pointeurs de fonctions |

Le verger reprend exactement le reproche que la déchetterie laissait ouvert : douze variables séparées
et un aiguillage à quatre cas pour les relire. Jour 1, la grille et les tableaux d'accumulateurs les
suppriment ; jour 2, les trois calculs recopiés deviennent trois fonctions ; jour 3, les variétés
cessent d'être des lettres. Chaque jour rappelle en une phrase ce que la veille a produit et propose
de repartir de sa solution.

### Domaines déjà servis dans `cours-c` (exercices 1 et 2)

| Leçon | Exercice 1 | Exercice 2 |
|---|---|---|
| 1 | panneau d'affichage | affiche du club |
| 2 | fiche technique | bon de commande |
| 3 | devis du menuisier | tarifs de la piscine |
| 4 | tournoi de badminton | refuge animalier |
| 5 | parking souterrain | salle de sport |
| 6 | fête de l'école | club de course |
| 7 | rucher communal | horlogerie |
| 8 | brasserie artisanale | cartographie |
| 9 | théâtre | météorologie marine |
| 10 | boulangerie | archéologie |
| 11 | photographie argentique | pisciculture |
| 12 | lutherie | observatoire astronomique |
| 13 | fromagerie | atelier de reliure |
| 14 | verrerie | scierie |
| 15 | station de ski | imprimerie |
| 16 | graineterie | atelier de cordonnerie |
| 17 | téléphérique | conserverie |
| 18 | salle des ventes | pépinière |

Domaines ajoutés par le lot 22 : **graineterie**, **atelier de cordonnerie**, **téléphérique**,
**conserverie**, **salle des ventes**, **pépinière**, **capitainerie du port**.

Domaines ajoutés au réservoir par les lots 19 à 21 : **fromagerie**, **atelier de reliure**,
**verrerie**, **scierie**, **station de ski**, **imprimerie**, **refuges de montagne**, et ceux
des lots 19 et 20 : **rucher communal**, **horlogerie**,
**brasserie artisanale**, **cartographie**, **théâtre**, **météorologie marine**, **verger
conservatoire**, **boulangerie**, **archéologie**, **photographie argentique**, **pisciculture**,
**lutherie**, **observatoire astronomique**, **écluses du canal**.

Le verger et les écluses ne sont pas soumis à la rotation : ce sont les domaines des exercices 3,
donc de mini-séries, et le vérificateur les exempte de la règle des quatre leçons. Ils figurent dans
la liste pour éviter qu'un futur exercice 1 ou 2 ne les reprenne par mégarde.

## Ce que le champ `serie` déclare

```js
serie: { nom: "Le panneau d'un cinéma", jour: 2, sur: 3 }
```

Le vérificateur contrôle que `jour` va de 1 à `sur` sans trou ni doublon sur des leçons consécutives,
et qu'aucune série ne dépasse **4 jours** — au-delà, ce n'est plus une mini-série, c'est un fil rouge
déguisé, exactement ce qu'on cherchait à éviter.

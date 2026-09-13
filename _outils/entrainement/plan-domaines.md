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
| 19 → 21 | **Le registre du service technique** | le squelette mémoire et ses compteurs, le programme piloté au clavier, le cycle complet mémoire-disque-mémoire | discipline mémoire, projet guidé, examen |

**`cours-c` est complet : 21 leçons sur 21, sept mini-séries.**

## Mini-séries de l'exercice 3 — `cours-cpp-moderne` (21 leçons)

| Jours | Série | Ce qu'on construit | Notions couvertes |
|---|---|---|---|
| 1 → 3 | **L'ardoise du bistrot** | le panneau affiche, puis les prix portent un nom, puis ils se partagent sans copie | flux de sortie, variables et `auto`, références et `const` |
| 4 → 6 | **Le comptoir de la quincaillerie** | la commande entre au clavier, puis se range par rayon, puis devient un ticket composé | `cin`/`getline`, conditions et `for-range`, `std::string` |
| 7 → 9 | **La consigne de la gare** | les dépôts se rangent, puis la grille tarifaire se factorise, puis elle devient inatteignable | `std::vector`, fonctions surchargées, classes et encapsulation |
| 10 → 12 | **La régie du théâtre** | les projecteurs naissent valides, puis leur copie se mesure, puis chaque type porte sa règle | constructeurs et RAII, copie et passage, héritage et polymorphisme |
| 13 → 15 | **Le fablab municipal** | un contrat unifie les prestations, puis un patron sert tous les types, puis les tables suppriment les recherches | classes abstraites, templates, `map` et `set` |
| 16 → 18 | **Le poste de garde du barrage** | les relevés se trient sans boucle, puis les capteurs se possèdent seuls, puis les refus se signalent | algorithmes et lambdas, pointeurs intelligents, exceptions |
| 19 → 21 | **Le gîte d'étape** | les nuitées s'enregistrent, puis tout s'assemble derrière une porte unique, puis un banc d'essai éprouve la classe | `fstream`, projet guidé, examen final |

**`cours-cpp-moderne` est complet : 21 leçons sur 21, sept mini-séries.**

## Mini-séries de l'exercice 3 — `cours-asm` (21 leçons)

| Jours | Série | Ce qu'on construit | Notions couvertes |
|---|---|---|---|
| 1 → 3 | **La borne d'appel du quai** | elle nomme ses valeurs, puis compte, puis annonce | les trois cibles, registres et `exit`, `write` |
| 4 → 6 | **Le pont-bascule de la carrière** | il pèse un camion, puis cinq, puis rend leur moyenne | `mov`/`add`/`sub`, sections et crochets, `imul`/`idiv` |
| 7 → 9 | **Le vestiaire de la piscine** | il décide, puis parcourt ses cabines, puis empile les libres | `cmp`/sauts, étiquette et saut arrière, `push`/`pop` |
| 10 → 12 | **Le laboratoire de la station d'épuration** | il délègue à une fonction, la fait grossir, l'appelle en boucle | `call`/`ret`, prologue et registres préservés, adressage indexé |
| 13 → 15 | **L'annuaire du club d'échecs** | il mesure un nom déclaré, en reçoit un, puis en tient une liste | chaînes et marqueur, `read`, double indirection |
| 16 → 18 | **L'imprimerie du journal local** | le même programme parle, se transcrit, puis se confronte à un compilateur | `printf` et la libc, les deux syntaxes, `gcc -S` |
| 19 → 21 | **Le comptoir de la coopérative fruitière** | il se mesure à un outil, devient un utilitaire, puis rend compte de lui-même | optimisation, trois canaux, bilan du cours |

**`cours-asm` est complet : 21 leçons sur 21, sept mini-séries.**

L'arc est **NOMMER → COMPTER → DIRE**. Le jour 1 produit un fichier qui **ne s'exécute pas** —
il n'a ni point d'entrée ni fin, et c'est dit en toutes lettres ; le jour 2 lui donne les deux et
rend un nombre par le code de sortie ; le jour 3 lui apprend à parler. Le fichier du jour 3 se
clôt sur le **manque nommé** : la borne sait dire une phrase, pas un nombre, et la réflexion fait
détailler les six étapes qu'exigerait la conversion.

L'arc du **pont-bascule** est **CALCULER → RANGER → DIVISER**, et la série est **close (3/3)**. Son
principe organisateur est le **manque nommé**, hérité de la borne mais systématisé : chaque jour se
clôt sur un bloc « ce que le pont ne sait pas encore faire », qui désigne la leçon qui le lui
apprendra. Le jour 1 ne sait pas traiter plusieurs pesées, faute de mémoire — leçon 5. Le jour 2 ne
sait pas répéter, faute de saut — leçon 7 — et recopie donc cinq fois le même bloc de trois lignes,
délibérément, pour que la boucle devienne désirable plutôt qu'abstraite. Le jour 3 ferme la série
sur **trois manques classés par horizon** : un qu'une leçon corrigera, un qui en demandera
plusieurs, et un qu'**aucune ne corrigera jamais** — le code de sortie fait huit bits, c'est une
propriété de l'interface du système, et la seule réponse est de changer de canal.

Le fil arithmétique de la série est la **vérification croisée** : le total des cinq nets (429) est
obtenu deux fois par deux chemins qui ne partagent aucune étape — la chaîne d'additions des nets, et
la différence des totaux de colonnes brutes/tares. Au jour 3 s'y ajoute l'identité de la division,
écrite deux fois : en commentaire, puis **en instructions** — que le programme calcule sans pouvoir
la constater, faute de savoir comparer. C'est le premier endroit du cours où un corrigé renvoie à
`gdb`.

L'arc du **vestiaire** est **DÉCIDER → PARCOURIR → EMPILER**, et la série est **close (3/3)**. Elle
renverse le dispositif du pont-bascule sur deux points. D'abord, elle ne nomme pas seulement ce qui
manque mais **ce que le programme porte déjà sans l'employer** : le jour 1 constate que le vestiaire
possède depuis la leçon 5 de quoi ranger ses huit cabines et ne s'en sert pas, faute de savoir
parcourir — et le jour 2 **règle explicitement cette dette**, en disant que le saut arrière donne
rétrospectivement son emploi à un outil vieux de trois leçons. La formule retenue : *les outils ne
servent pas dans l'ordre où on les apprend.*

Ensuite, le jour 3 ne se clôt pas sur un manque mais sur une **capacité non reconnue** : la pile que
le vestiaire emploie est celle dont les fonctions sont faites — même registre, mêmes deux
instructions — et il ne lui manque *exactement une chose, pas davantage*, pour savoir appeler : que
l'adresse de retour soit empilée et dépilée automatiquement. `call` et `ret` n'ajoutent aucun
concept, ils automatisent un `push` et un `pop` qu'il sait déjà écrire. Le bloc se termine sur le
basculement de statut de l'équilibre de la pile : discipline gratuite au jour 3, condition de
correction au jour 4.

Le fil méthodologique de cette série n'est plus arithmétique mais **structurel** : on n'y vérifie
pas des nombres, on y compte des chemins. Chaque étiquette des neuf exercices porte le nombre de
flèches qui y arrivent, et les trois jours font tous constater qu'une exécution n'observe qu'une
partie du fichier — 20 % des lignes du jour 1 ne sont jamais atteintes par l'essai qu'on en fait.

L'arc du **laboratoire** est **DÉLÉGUER → CONFIER → BALAYER**, et la série est **close (3/3)**. Son
fil n'est ni le manque ni le chemin mais le **contrat de la fonction**, écrit juste au-dessus d'elle
et dont on compte les lignes : **3 au jour 1, 5 au jour 2, 7 au jour 3**, pendant que le corps
quadruple. Le jour 1 l'annonce (« le contrat du jour 3 en fera sept »), et les deux jours suivants
doivent tenir cette promesse — c'est la première fois du chantier qu'un exercice engage les
suivants sur un chiffre vérifiable. Ce que les trois jours construisent : **le contrat ne grandit
pas avec la taille du travail mais avec l'étendue des effets.** Une fonction de mille lignes qui
n'emprunte aucun registre a un contrat plus court qu'une fonction de dix qui en emprunte deux.

Le jour 3 pose la conséquence en chaîne : une boucle qui appelle ne peut pas loger ses variables
n'importe où — tout registre que l'appelée a le droit d'écraser est perdu à chaque tour — donc elle
les emprunte à la famille préservée, et **contracte à son tour l'obligation de les rendre**. Toute
fonction qui appelle devient, pour cette raison même, une fonction qui doit sauvegarder.

L'arc de l'**annuaire** est **ÉPELER → RECEVOIR → POINTER**, série **close (3/3)**. Son fil est le
**journal des provenances** : un bloc disant, pour chaque donnée, d'où elle vient — déclarée par
nous, fournie par le système, saisie par quelqu'un — avec une colonne « vérifiable par le
programme ». Une ligne au jour 1, et la question paraît oiseuse tant qu'il n'y a qu'une réponse.
**Quatre au jour 2**, et la colonne cesse de répondre oui partout : le programme ne peut rien
établir sur le contenu de ce qu'il a reçu. Le jour 3 ajoute une seconde colonne, le **niveau
d'indirection**, et fait apparaître que provenance et indirection sont deux axes indépendants.

La leçon 14 introduit une rupture méthodologique qui déborde la série : **un programme qui lit
cesse d'être une fonction de son texte**. Les trois exercices remplacent donc le « nombre attendu »
par un **tableau de commandes reproductibles** — `printf 'CMD42' | ./drive` plutôt qu'une consigne
de frappe. En 14.2 l'entrée de référence est fixée en en-tête et vaut pour les quatre variantes,
sans quoi leurs résultats ne se compareraient pas : c'est la définition d'une expérience, on ne
fait varier qu'un facteur.

### Le classement à trois valeurs, leçons 7 à 9

Le tri binaire des leçons 5 et 6 ne suffit plus et **éclate en trois**, différemment à chaque leçon :

- **7.2** : *calculable* / *non calculable* / **ne s'assemble pas** — la faute trouvée par un outil
  avant que rien ne tourne, seule catégorie du cours dont on puisse affirmer qu'aucun programme ne
  la portera en production.
- **8.2** : *calculable et observable* / **calculable mais inobservable** (2⁶⁴ tours : le résultat
  existe, se calcule, et personne ne le verra) / **ne finit jamais** (aucun état ne mène à la
  sortie). La distinction entre les deux dernières est le cœur de l'exercice, et la liste de
  contrôle **interdit** de lancer les deux variantes concernées — second refus d'essai du cours
  après 3.2.
- **9.2** : la catégorie nouvelle n'est pas un classement mais une **source de garantie**. Un
  dépilement de trop lit `argc`, déposé par le système avant l'entrée du programme (ABI ELF
  x86-64). Le corrigé compare explicitement cette garantie à celle de 5.2 : l'une porte sur un
  contenu fixe (pages à zéro), l'autre sur un emplacement dont le contenu varie avec la ligne de
  commande. C'est la première faute du cours dont le résultat dépend de **la façon de lancer** le
  programme et non de son texte.

### Ce qui change radicalement dans ce cours

**Aucun corrigé n'est exécuté par le vérificateur.** Il compile et exécute cinq langages — C, C++,
Java, PHP, Python — et l'assembleur n'en fait pas partie. Trois conséquences, tenues sur les trois
exercices du lot :

1. **Aucun champ `tests`.** Pas un seul, pas même vide. La liste de contrôle prend leur place, et
   elle devient beaucoup plus précise qu'ailleurs : elle donne les commandes à taper et le nombre
   à obtenir.
2. **Une note de transparence sur chaque exercice**, qui dit ce qui n'a pas été vérifié et ce que
   l'élève doit vérifier à la place. Elle n'est pas générique : chaque note nomme ce qui est
   fragile dans *cet* exercice — un compte d'octets, une transposition AT&T, une valeur laissée
   par un appel système.
3. **La distinction déterminé / non déterminé devient le principe organisateur.** En 2.2, deux
   variantes fautives sur trois sont chiffrées par le raisonnement et la troisième est refusée ;
   en 3.2, quatre défauts sur cinq sont décrits et le cinquième — une longueur d'écriture trop
   grande — est nommé sans être décrit. La liste de contrôle de 3.2 demande explicitement à
   l'élève de **ne pas** l'essayer.

**Les trois écritures** — NASM, AT&T, ARM64 — accompagnent chaque opération, et chaque fichier
compte séparément les différences qui ne tiennent qu'à la façon d'écrire et celles qui tiennent à
la machine. Ce compte est le fil de la série : 3 contre 2 au jour 1, 3 contre 3 au jour 2, 3 contre
4 au jour 3 — la dernière étant le chargement d'une adresse, que les trois cibles écrivent de trois
façons.

### Domaines déjà servis dans `cours-asm` (exercices 1 et 2)

| Leçon | Exercice 1 | Exercice 2 |
|---|---|---|
| 1 | panneau de la gare routière | atelier d'horlogerie |
| 2 | pesée du silo | compteur d'essieux |
| 3 | plaque du belvédère | répondeur de la mairie |
| 4 | distributeur de jetons | péage du bac |
| 5 | réserve de la pharmacie | casier à clés de l'hôtel |
| 6 | coupe du bois de chauffage | partage de la tontine |
| 7 | tourniquet du parking | thermostat de la serre |
| 8 | comptage des fûts de la brasserie | métronome du conservatoire |
| 9 | chargeur de l'agrafeuse | bulletins du bureau de vote |
| 10 | monte-charge de la scierie | portillon du musée |
| 11 | teinturerie du quartier | four du boulanger |
| 12 | étal du poissonnier | carnet de tournée du facteur |
| 13 | étiqueteuse de la pépinière | registre des licences du judo |
| 14 | digicode de l'immeuble | borne de retrait du drive |
| 15 | chariot de l'entrepôt | ruban de la machine à affranchir |
| 16 | balance du primeur | tableau d'affichage du gymnase |
| 17 | atelier de réparation de vélos | carillon de l'église |
| 18 | machine à café du hall | sas de la salle blanche |
| 19 | tapis roulant du tri postal | pompe du forage |
| 20 | stand de la brocante | registre des entrées du chantier |
| 21 | caisse de la cantine scolaire | relevé du compteur de gaz |

Domaines ajoutés au réservoir : **panneau de la gare routière**, **atelier d'horlogerie**, **borne
d'appel du quai**, **pesée du silo**, **compteur d'essieux**, **plaque du belvédère**, **répondeur
de la mairie**, **distributeur de jetons**, **péage du bac**, **pont-bascule de la carrière**,
**réserve de la pharmacie**, **casier à clés de l'hôtel**, **coupe du bois de chauffage**,
**partage de la tontine**, **tourniquet du parking**, **thermostat de la serre**, **vestiaire de la
piscine**, **comptage des fûts de la brasserie**, **métronome du conservatoire**, **chargeur de
l'agrafeuse**, **bulletins du bureau de vote**, **monte-charge de la scierie**, **portillon du
musée**, **laboratoire de la station d'épuration**, **teinturerie du quartier**, **four du
boulanger**, **étal du poissonnier**, **carnet de tournée du facteur**, **étiqueteuse de la
pépinière**, **registre des licences du judo**, **digicode de l'immeuble**, **borne de retrait du
drive**, **annuaire du club d'échecs**, **chariot de l'entrepôt**, **ruban de la machine à
affranchir**.

Plus, pour les leçons 16 à 18 : **balance du primeur**, **tableau d'affichage du gymnase**,
**imprimerie du journal local**, **atelier de réparation de vélos**, **carillon de l'église**,
**machine à café du hall**, **sas de la salle blanche**.

Et pour les leçons 19 à 21 : **tapis roulant du tri postal**, **pompe du forage**, **comptoir de la
coopérative fruitière**, **stand de la brocante**, **registre des entrées du chantier**, **caisse de
la cantine scolaire**, **relevé du compteur de gaz**.

**Quarante-neuf domaines pour vingt et une leçons** — aucune répétition, et les sept séries occupent
chacune trois leçons consécutives en tant que séries.

### Les cinq classements, récapitulés

`cours-asm` aura construit, exercice de niveau 2 après exercice de niveau 2, une échelle du
« qu'est-ce qu'on peut affirmer ». Elle a fini à cinq valeurs, et 21.3 la récapitule comme le vrai
acquis du cours — celui qui sert quand on a tout oublié de l'assembleur :

| Classement | Introduit en | Ce qui manque |
|---|---|---|
| **calculable** | 2.2 | rien : tout est écrit dans le programme |
| **ne s'assemble pas / ne se lie pas** | 7.2, 16.2 | rien non plus — un outil attrape la faute avant l'exécution |
| **calculable en pratique, non garanti** | 10.2 | l'engagement : le système le fait toujours sans l'avoir promis |
| **non calculable, faute de posséder ce qu'on lit** | 5.2 | la valeur existe, personne ne s'est engagé dessus |
| **non calculable, contrat rompu** | 16.2 | il n'y a pas de valeur : un accord ne tient plus, et la convention ne promet rien — *pas même que ça rate* |
| **non calculable, indéterminé par le langage source** | 18.2 | l'indétermination remonte jusque dans le compilateur : l'assembleur produit lui-même devient non annonçable |

La distinction qui a coûté le plus cher à établir est celle entre les deux dernières « non
calculable » et le troisième classement : **un programme qui marche toujours n'est pas un programme
garanti**. 16.2 variante A en est le cas pur — elle fonctionnera presque certainement, et le corrigé
refuse quand même de lui donner un nombre.

### L'arc du comptoir (19 → 21)

**COMPARER → CONSTRUIRE → RENDRE COMPTE**, série close. Son fil est le **registre des acquis** : un
tableau qui, pour chaque leçon du cours effectivement mobilisée, donne l'endroit précis du programme
où elle sert. **5 leçons au jour 1, 10 au jour 2, 14 au jour 3** — et le jour 3 nomme aussi les sept
qui ne servent pas, « parce qu'un programme n'est pas un catalogue ».

Trois choses closent le cours :

1. **Un aveu, au jour 1.** Le compilateur a vu que le programme était une constante, et pas l'auteur,
   qui avait pourtant toutes les informations sous les yeux. Écrit sans être adouci : « ce n'est pas
   une question de vitesse d'exécution mais de lecture du problème. »
2. **Le manque de registres, au jour 3.** Première et dernière fois du cours : cinq registres
   préservés sont pris, et le sixième compteur va en mémoire. La réponse est celle de la leçon 5 —
   quand les registres ne suffisent plus, on va en mémoire — et elle arrive seize leçons après.
3. **Une liste de ce qu'on ne sait toujours pas faire**, avec pour chaque entrée l'endroit où
   l'apprendre. Cinq entrées, dont la dernière : *savoir si mes corrigés sont justes — aucun
   programme de ce cours n'a été exécuté par le vérificateur.*

Et 21.2 ferme sur une quatrième famille de fautes que le cours n'a jamais enseignée et qu'il a
rencontrée plusieurs fois : **le programme fait exactement ce qu'il dit, et ce n'est pas ce qu'on
voulait**. Aucun outil ne l'attrape — ni l'assembleur, ni l'éditeur de liens, ni l'exécution, ni la
comparaison des résultats — parce que rien n'est faux au sens technique. Seule une relecture par
quelqu'un qui connaît le métier peut la révéler. C'est exactement la catégorie de défaut que ce
chantier a lui-même produite au lot 37 (énoncé/corrigé incohérents) et au lot 45 (indice ne
correspondant pas au corrigé).

### La rupture des leçons 16 à 18

L'arc de l'**imprimerie** est **PARLER → TRANSCRIRE → CONFRONTER**, série **close (3/3)**. Elle
n'est pas bâtie sur une notion mais sur un **invariant chiffré** : le même programme, écrit trois
fois par trois moyens, doit rendre **115** les trois jours. Chaque fichier porte un « bloc
invariant » qui rappelle ce nombre et énumère ce qui a changé autour de lui.

Ce que la série établit, et qui est la conclusion de tout `cours-asm` : il existe **deux degrés de
« c'est le même programme »**, et ils ne se prouvent pas de la même façon.

- **L'identité** (jours 1 et 2) — mêmes instructions, mêmes octets. Elle se *prouve*, par
  comparaison des désassemblages, et la preuve est mécanique.
- **L'équivalence** (jour 3) — même comportement observable, code sans aucun rapport. Elle ne se
  prouve pas : elle se *constate* sur un jeu de valeurs, et un seul jeu ne prouve rien.

C'est la distinction la plus importante des dix-huit leçons, et elle justifie rétrospectivement la
méthode suivie depuis le lot 42 : **la vérification croisée plutôt que l'essai**. Un essai constate
une équivalence en un point ; il en faudrait une infinité pour établir la chose.

Trois autres nouveautés du lot, qui débordent la série :

1. **Deux classements supplémentaires.** « Non calculable — comportement non défini par la
   convention » (16.2) : il ne s'agit plus de lire des octets qu'on ne possède pas, mais de rompre
   un accord ; personne n'a rien promis, *pas même que ça rate*. Et « non calculable — indéterminé
   par le langage source » (18.2), le seul cas du cours où l'indétermination remonte en amont de
   l'exécution, jusque dans l'outil de traduction — au point que l'assembleur produit lui-même
   devient non annonçable.
2. **« Ne se lie pas »**, troisième catégorie attrapée avant l'exécution après « ne s'assemble
   pas ». 16.2 variante B insiste sur l'étape exacte : ni à l'assemblage — la déclaration d'un
   symbole externe est une promesse pour plus tard — ni à l'exécution, qu'on n'atteint pas.
3. **Un corrigé qui se corrige.** En 18.3, le compilateur emploie l'extension de signe là où les
   deux versions manuscrites vidaient le registre haut — et il a raison contre elles : leur version
   n'est juste que parce que le dividende est positif. C'est la seule fois du chantier où un corrigé
   constate qu'un outil a mieux fait que lui.

La règle des quatre leçons est tenue : aucun domaine de 4/5/6 ne reparaît avant la leçon 8 au plus
tôt, aucun domaine de 7/8/9 n'est un rappel d'un domaine antérieur, et les deux séries — le
pont-bascule sur 4→6, le vestiaire sur 7→9 — occupent trois leçons consécutives en tant que
**séries**, la seule réutilisation autorisée.

### Le classement calculable / non calculable, leçons 4 à 6

Le tri hérité de 2.2 et 3.2 devient en 5.2 et 6.2 une **colonne de tableau** que chaque variante
fautive doit remplir avant de recevoir un chiffre. Le critère s'est précisé de leçon en leçon :

- **5.2** : *le programme possède-t-il les octets qu'il lit ?* Deux variantes sur quatre restent
  **sans code de sortie** — l'indice hors tableau, et les crochets omis, dont le résultat dépend de
  la disposition choisie par l'éditeur de liens. La case `.bss` jamais écrite, elle, est calculable
  — non par habitude observée, mais parce que le système **garantit** des pages à zéro.
- **6.2** : les quatre variantes sont calculables, et la difficulté se déplace : la variante A ne se
  distingue de la version correcte par **aucun signe observable**. Elle passe à un cheveu de
  l'exception — le quotient tient de justesse — et un diviseur de 3 au lieu de 5 l'aurait tuée.

C'est la première fois du cours qu'un exercice de niveau 2 se conclut sur « toutes calculables » :
le tri n'est plus la difficulté, le silence l'est.

L'arc est **AFFICHER → NOMMER → PARTAGER**, et la série est **close (3/3)**. Le jour 1 se passe
entièrement de variables — le cours ne les a pas encore introduites — et se ferme en **comptant**
ce que cela coûte : le prix du plat figure **cinq fois** dans le fichier, celui de l'entrée
quatre. Le jour 2 ramène ce nombre à **un**, et le corrigé insiste sur la nature de ce un : il
n'y a plus d'autre ligne à modifier, donc aucune ne peut rester en arrière — le risque n'a pas
diminué, il a disparu. Le jour 3 fait tomber à **zéro** le nombre de valeurs à recopier pour les
faire lire ailleurs, et **les fonctions le prouvent elles-mêmes** en comparant les emplacements.

Le jour 3 se ferme sur **deux** manques dont un seul a une échéance : la saisie au clavier (leçon
4), et le fait que les quatre prix restent quatre valeurs séparées — celui-là attendra le moment
où le cours saura les ranger ensemble, et il n'a pas de date. Nommer un manque sans échéance est
plus honnête que de n'annoncer que ceux qu'on va traiter.

**Ce cours n'est pas le jumeau de `cours-cpp-bas`.** Sa leçon 1 traite du même sujet apparent —
le premier programme — mais l'angle est celui que sa théorie souligne : ce que l'opérateur d'envoi
fait *que le format du C ne fait pas*. L'exercice 1.1 envoie cinq sortes de valeurs et affiche
« indications de format écrites : 0 », ce qui rend visible une absence. Les défauts de 1.2 sont
propres au flux et n'ont aucun recoupement avec ceux de `cpp-bas` : la fonction qui affiche au
milieu d'un enchaînement d'envois, le texte auquel on ajoute un nombre (l'adresse avance), et le
caractère auquel on ajoute un nombre (le code devient un entier).

### Domaines déjà servis dans `cours-cpp-moderne` (exercices 1 et 2)

| Leçon | Exercice 1 | Exercice 2 |
|---|---|---|
| 1 | boutique de thés | bureau des guides |
| 2 | papeterie | brocante |
| 3 | crêperie | refuge du col |
| 4 | guichet de la piscine | pesage du club d'aviron |
| 5 | serre municipale | tournée du boulanger |
| 6 | atelier de reliure | station de radio locale |
| 7 | vestiaire du gymnase | relevé des compteurs d'eau |
| 8 | fromagerie | club de plongée |
| 9 | pépinière | laboratoire d'analyses |
| 10 | chaufferie de l'école | prêt de matériel du club photo |
| 11 | coopérative de miel | imprimerie du journal local |
| 12 | flotte de véhicules communaux | refuge animalier |
| 13 | salle des fêtes | service de portage de repas |
| 14 | graineterie | station de compostage |
| 15 | bibliothèque sonore | club d'échecs |
| 16 | rayon fruits et légumes | tournoi de badminton |
| 17 | auto-école | magasin de musique |
| 18 | caisse du cinéma | distributeur de billets |
| 19 | poulailler collectif | stand de tir à l'arc |
| 20 | savonnerie artisanale | rucher école |
| 21 | teinturerie | conserverie |

Domaines ajoutés au réservoir : **boutique de thés**, **bureau des guides**, **ardoise du
bistrot**, **papeterie**, **brocante**, **crêperie**, **refuge du col**, **guichet de la
piscine**, **pesage du club d'aviron**, **comptoir de la quincaillerie**, **serre municipale**,
**tournée du boulanger**, **atelier de reliure**, **station de radio locale**, **vestiaire du
gymnase**, **relevé des compteurs d'eau**, **consigne de la gare**, **fromagerie**, **club de
plongée**, **pépinière**, **laboratoire d'analyses**.

L'arc de la troisième série est **RANGER → FACTORISER → ENFERMER**, et son fil conducteur est un
**compteur affiché par le programme lui-même** : le nombre d'endroits où la grille tarifaire est
écrite. Il vaut **2** au jour 1 — une fois pour calculer, une fois pour afficher la grille du
guichet —, **1** au jour 2 grâce à une fonction, et **1 encore** au jour 3. Le troisième pas ne
fait pas baisser le compte, et c'est le sujet de sa réflexion : il rend la grille *privée*, donc
inatteignable. On passe d'un accord qui dépendait de la discipline à un contournement qui n'a plus
de forme.

Le jour 3 pose aussi le critère qui dit si une encapsulation est réelle ou décorative : **le
programme principal ne calcule plus rien**. Il lit, soumet, et affiche ce qu'on lui rend. Sa
réflexion nomme en revanche les trois manques que l'encapsulation ne répare pas — pas de
constructeur, donc un objet qui peut naître incomplet ; aucune limite au nombre de casiers ; et une
grille figée dans le code, alors qu'un tarif est précisément ce qui bouge.

L'arc de la quatrième série est **NAÎTRE → SE COPIER → SE SPÉCIALISER**, et elle reprend
explicitement le manque annoncé à la fin de la précédente : le jour 1 donne enfin un constructeur,
et le contrôle de validité passe **avant** la construction plutôt que dedans, de sorte qu'un
projecteur invalide n'existe jamais — au lieu d'exister puis d'être corrigé.

Le jour 2 mesure ce que coûte un déplacement d'objet, au moyen d'un constructeur de copie qui
augmente un compteur extérieur. Copier la régie coûte **quatre** copies de projecteur, la passer
par valeur **quatre**, par second nom **zéro** — et la régie n'écrit aucun constructeur de copie :
tout le coût vient de ce qu'elle contient. La réflexion fait calculer le cas d'un passage par
valeur dans une boucle, soit le **carré** du nombre d'éléments, et explique pourquoi ce coût passe
inaperçu tout le long du développement.

Le jour 3 déplace la règle de consommation du traitement vers les types. Le programme constate
lui-même **zéro aiguillage sur le type**, et sa réflexion nomme le prix payé : les projecteurs ne
peuvent plus être rangés par valeur dans une liste. La conclusion de la série tient en une phrase —
chacun des trois jours a ajouté une garantie et retiré une liberté, et à chaque fois **la liberté
perdue était celle de se tromper**.

Le jour 3 renonce aussi à la lecture au clavier, présente depuis le jour 1 des deux séries
précédentes. C'est un recul assumé et dit dans la note : fabriquer à la demande des objets de types
différents réclame un outil de gestion de durée de vie que le cours n'a pas encore donné, et le
contourner aurait défait la leçon.

L'arc de la deuxième série est **SAISIR → TRIER → ÉDITER**, et son fil conducteur n'est pas le
comptoir mais une phrase répétée trois fois : *un outil nouveau ne rachète que le travail qu'il
vise*. La ligne qui jette un caractère avant chaque lecture de désignation est écrite au jour 1,
signalée comme la plus laide du fichier, et se retrouve **identique** aux jours 2 et 3. Ni les
conditions, ni la boucle par intervalle, ni le type texte ne la touchent. Le gain se déplace
chaque jour d'un cran vers l'aval — ranger, puis composer — et jamais vers l'amont.

Le jour 2 introduit la vérification par **deux chemins indépendants** : le total général est
calculé par un parcours sans indice de la liste des totaux de ligne, les totaux par rayon par un
parcours indexé avec aiguillage, et les deux sont comparés. Sa réflexion fait dire à l'élève ce
qui se passerait sans cas par défaut — une ligne comptée nulle part, un rapport d'apparence
normale, et la seule chose qui l'aurait signalé est cette comparaison.

Le jour 3 interdit les manipulateurs de flux pour les montants et fait composer l'écriture à la
main depuis les centimes entiers. La raison est donnée sans détour dans la remarque : les outils
de mise en forme empruntent leur convention aux réglages de la machine, et un ticket doit être
identique chez tout le monde.

## Mini-séries de l'exercice 3 — `cours-cpp-bas` (21 leçons)

| Jours | Série | Ce qu'on construit | Notions couvertes |
|---|---|---|---|
| 1 → 3 | **Le tableau de la halle aux grains** | le panneau affiche, puis se saisit, puis se laisse modifier | flux de sortie, types et saisie, pointeurs bruts |
| 4 → 6 | **Le registre de la criée** | les manœuvres deviennent lisibles, les espèces se rangent, les noms deviennent des données | références, tableaux et arithmétique de pointeurs, chaînes |
| 7 → 9 | **Le registre du parc éolien** | le travail se découpe, le nom et la production se relient, les machines se fabriquent à la demande | modes de passage, struct/class et encapsulation, new et delete |
| 10 → 12 | **Le relevé de la piste cyclable** | la taille vient du clavier, un type possède le tableau, la copie duplique vraiment | new[]/delete[], constructeur et destructeur, constructeur de copie |
| 13 → 15 | **Le registre de la jardinerie** | la règle de trois s'achève, chaque sorte répond pour elle-même, l'interface se détache | opérateur d'affectation, héritage et fonctions virtuelles, .h/.cpp |
| 16 → 18 | **Le journal du moulin** | les données survivent à l'arrêt, les compteurs se révèlent sans valeur, les questions viennent de l'extérieur | fichiers, outils mémoire, pointeurs de fonctions et lambdas |
| 19 → 21 | **Le gestionnaire de l'atelier partagé** | les réglages se figent, le gestionnaire s'assemble autour d'eux, les sortes et la sauvegarde l'éprouvent | préprocesseur et constexpr, projet guidé, examen |

**`cours-cpp-bas` est complet : 21 leçons sur 21, sept mini-séries.**

La série de l'atelier partagé a pour arc **FIGER → ASSEMBLER → ÉPROUVER**, et elle est **close
(3/3)**. Son jour 1 est le plus inhabituel du cours : il ne fait rien. Il pose trois constantes
calculables avant l'exécution et trois contrôles vérifiés à la compilation, et il le dit — aucune
de ces valeurs ne sert encore à quoi que ce soit. Le jour 2 les emploie et **compte les emplois de
chacune** (2, 1, 3), pour établir qu'aucune n'est restée morte et qu'aucun nombre n'a été récrit
en clair à côté.

Le jour 3 tranche une question que le cours avait posée cinq fois sans y répondre : une classe qui
possède doit-elle toujours fournir les trois fonctions de la règle de trois ? **La quatrième
réponse est de supprimer la copie** — deux gestionnaires identiques sur les mêmes travaux n'ont
aucun sens, l'un des deux serait forcément périmé. Elle n'est donnée qu'au dernier jour, et pour
une raison assumée à l'écran : il fallait avoir écrit les trois fonctions pour mesurer ce que leur
suppression épargne.

La série du moulin a pour arc **CONSERVER → VÉRIFIER → CONFIER**, et elle est **close (3/3)**.
Son jour 2 est le plus inhabituel du chantier : **il démolit un outil que tout le site employait
depuis le lot 24**. Les compteurs de réservations et de restitutions, présents dans presque tous
les corrigés C++, sont écrits, incrémentés et lus par le programme qu'ils surveillent — ils
rendent un mécanisme observable, ils ne valident rien. Le corrigé le démontre sur lui-même, puis
nomme et imprime les commandes de ce qui prouverait.

**Correction apportée en cours de lot :** le corrigé de 15.3 annonçait les templates comme
« leçon 16 », en suivant la théorie du site qui dit « leçon suivante » à leur sujet. C'est faux —
`cours-cpp-bas` n'a pas de leçon templates, et la leçon 16 est celle des fichiers. Le manque de
15.3 nomme désormais la persistance, ce qui est à la fois exact et le vrai point d'accroche.

La série de la jardinerie a pour arc **AFFECTER → SPÉCIALISER → SÉPARER**, et elle est **close
(3/3)**. Le jour 1 achève la règle de trois — donc la dernière règle que la piste cyclable
s'imposait encore — puis ouvre une difficulté d'un autre ordre en la comptant : **3 aiguillages**
sur un entier « sorte ». Le jour 2 les fait tomber à **0**, et chiffre honnêtement ce qui reste :
une sorte de plus demande **1** endroit, celui de la classe nouvelle, et celui-là ne peut pas
disparaître.

Le jour 3 se heurte à une contrainte de l'outillage — le lanceur compile exactement un fichier —
et l'assume à l'écran : le découpage est **organisé et imprimé**, jamais simulé. Le corrigé dit
ce qui est acquis (l'organisation) et ce qui est perdu (la recompilation partielle). Bonne
surprise d'écriture : les **gardes d'inclusion se démontrent entièrement dans un fichier unique**,
en écrivant le bloc gardé deux fois — le compteur de macro dit combien de passages ont eu lieu, et
le fait que le fichier compile le prouve une seconde fois.

La série de la piste cyclable a pour arc **DIMENSIONNER → POSSÉDER → DUPLIQUER**, et elle est
**close (3/3)**. Elle reprend les deux manques que le parc éolien laissait ouverts — le dernier
nombre figé, et l'obligation de rendre qui pèse sur tous les chemins de sortie — et poursuit la
méthode du chiffrage : jour 1, deux sorties sur deux doivent contenir une restitution ; jour 2,
zéro sur deux, **et ce zéro tient pour les sorties futures** ; jour 3, la copie passe de un
tableau partagé à deux tableaux distincts.

Le jour 2 se ferme sur un aveu volontaire : il supprime une obligation en en réintroduisant une
autre — l'interdiction de copier, c'est-à-dire une règle qu'il faut connaître. C'est le meilleur
argument possible pour le jour 3, et cela évite la progression où chaque étape n'apporte que des
gains.

La série du parc éolien a pour arc **DÉCOUPER → RELIER → CONFIER**, et elle est **close (3/3)**.
Elle reprend le manque que la criée laissait ouvert — deux tableaux parallèles que rien ne
synchronise — et le **chiffre** au lieu de le décrire : le jour 1 affiche 12 appariements faux
possibles sur 16, le jour 2 les fait tomber à 0. C'est le premier endroit du site où un manque
est mesuré, et le nombre a une propriété qu'aucune recommandation de prudence n'a : il ne bouge
pas quand on fait attention.

Contrainte de calendrier notée à l'écriture : `new[]` appartient à la leçon 10, donc le jour 3
ne dispose que de l'allocation d'un objet à la fois. L'arc ne pouvait pas être « dimensionner » —
il est devenu « confier », c'est-à-dire donner aux fiches une durée de vie affranchie des blocs.
Le manque restant est en conséquence le dernier nombre figé du programme : les quatre cases du
tableau d'adresses.

La série de la criée a pour arc **ALIASER → RANGER → NOMMER**, et elle est **close (3/3)**. Elle
reprend en le nommant le reproche que la halle aux grains laissait ouvert : quatre variables
séparées, et rien qui relie un nom à une quantité. Le jour 2 range les espèces mais fait perdre
les noms — le tableau n'affiche plus que des rangs — et ce **recul est assumé à l'écran** plutôt
que masqué : c'est ce qui justifie le jour 3. Les trois jours produisent **volontairement le même
résultat** (mêmes ventes, total 107, invendu 2 621,50 €) : ce qui change n'est pas ce que le
programme calcule mais le nombre d'endroits à retoucher pour ajouter une espèce.

Le jour 3 se ferme sur deux tableaux parallèles reliés par la seule convention que le rang *i*
désigne la même chose des deux côtés — point d'accroche direct des structures.

L'arc de la halle aux grains est **AFFICHER → LIRE → DÉSIGNER**, et la série est **close (3/3)**. Le jour 1 se passe
entièrement de variables — la leçon ne les a pas encore introduites — et se ferme en nommant
précisément les deux manques que cela crée : chaque quantité apparaît deux fois dans le fichier
(leçon 2), et rien ne peut la modifier (leçon 3). Le jour 2 lève le premier en donnant un nom à
chaque quantité et en lisant le stock du matin au clavier ; le jour 3 lève le second avec deux
fonctions de manœuvre qui reçoivent l'adresse d'un stock. Le panneau garde exactement la même
forme les trois jours : seule change la provenance des nombres.

Chaque jour se ferme sur ce que le programme ne sait toujours pas faire, en nommant la notion
qui le lèvera. Le jour 3 en laisse trois ouverts — parcourir les grains (tableaux), relier un
nom à une quantité (structures), et faire respecter une règle ailleurs que dans la fonction qui
la porte (encapsulation) — ce qui donne leurs points d'accroche aux mini-séries suivantes.

### Domaines déjà servis dans `cours-cpp-bas` (exercices 1 et 2)

| Leçon | Exercice 1 | Exercice 2 |
|---|---|---|
| 1 | fanfare municipale | atelier de poterie |
| 2 | torréfaction artisanale | atelier de vannerie |
| 3 | savonnerie | école de voile |
| 4 | club d'aviron | station de lavage |
| 5 | station de compostage | refuge à hérissons |
| 6 | atelier de sérigraphie | marché aux fleurs |
| 7 | fournil du village | école de cirque |
| 8 | ferme pédagogique | club d'échecs |
| 9 | coopérative laitière | stand de tir à l'arc |
| 10 | salle de concert | cidrerie |
| 11 | forge du village | studio d'enregistrement |
| 12 | boutique de cerfs-volants | glacier artisanal |
| 13 | atelier de tapisserie | club de plongée |
| 14 | conservatoire de musique | ligne de bus scolaire |
| 15 | observatoire des marées | centre équestre |
| 16 | comptoir des épices | club d'astronomie |
| 17 | fabrique de bougies | scierie mobile |
| 18 | marché aux puces | halle aux tissus |
| 19 | miroiterie | fromagerie de ferme |
| 20 | pressing | salle des fêtes |
| 21 | magasin de jouets | ferronnerie |

Domaines ajoutés au réservoir : **fanfare municipale**, **atelier de poterie**, **halle aux
grains**, **torréfaction artisanale**, **atelier de vannerie**, **savonnerie**, **école de
voile**, **club d'aviron**, **station de lavage**, **criée**, **station de compostage**,
**refuge à hérissons**, **atelier de sérigraphie**, **marché aux fleurs**, **fournil du
village**, **école de cirque**, **parc éolien**, **ferme pédagogique**, **club d'échecs**,
**coopérative laitière**, **stand de tir à l'arc**, **salle de concert**, **cidrerie**, **piste cyclable**, **forge du village**, **studio d'enregistrement**, **boutique de cerfs-volants**, **glacier artisanal**, **atelier de tapisserie**, **club de plongée**, **jardinerie**, **conservatoire de musique**, **ligne de bus scolaire**, **observatoire des marées**, **centre équestre**, **comptoir des épices**, **club d'astronomie**, **moulin**, **fabrique de bougies**, **scierie mobile**, **marché aux puces**, **halle aux tissus**, **miroiterie**, **fromagerie de ferme**, **atelier partagé**, **pressing**, **salle des fêtes**, **magasin de jouets**, **ferronnerie**. La rotation se juge à l'intérieur d'un parcours : un domaine servi dans `cours-c`
peut resservir ici sans conflit, mais on l'évite par souci de variété.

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
| 19 | chocolaterie | atelier de vitrail |
| 20 | auberge de jeunesse | coopérative de pêcheurs |
| 21 | cave à vin | atelier de couture |

Domaines ajoutés par le lot 23 : **chocolaterie**, **atelier de vitrail**, **auberge de
jeunesse**, **coopérative de pêcheurs**, **cave à vin**, **atelier de couture**, **service
technique**.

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

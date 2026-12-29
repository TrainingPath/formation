# Carnet de mécaniques

Visite du 29 décembre 2026. On y cherche **comment un jeu fait apprendre**, pas quoi copier :
noms, personnages, histoires, textes, données, images et code restent à leurs auteurs.

Les trois pages de départ, relues ce jour-là :
[SQL Noir, le blog](https://www.sqlnoir.com/blog/games-to-learn-sql) (qui vante aussi le jeu de son auteur),
[Apprendre avec le jeu](https://apprendre-avec-le-jeu.com/apprendre-la-programmation-informatique-en-jouant/),
[Code-Garage](https://code-garage.com/blog/les-meilleurs-sites-entrainement-programmation).

## Étudiés de près

### 1. SQL Island — joué
<https://sql-island.informatik.uni-kl.de/?lang=fr>, en français, sans compte. Introduction, une bonne
réponse, quatre mauvaises.

- **On fait** : lire une bulle d'une phrase, écrire la requête dont le personnage a besoin.
- **Le jeu répond** : il montre toujours ce que la requête a renvoyé, puis dit ce qui cloche (« les colonnes
  ne sont pas les bonnes », « il manque quelques lignes »). Une réponse vide ne fait rien.
- **On continue** parce que chaque résultat amène un personnage, et donc le besoin suivant.
- **Ici** : montrer le résultat même faux, et nommer l'écart. Toute la famille SQL.

### 2. SQL Noir — joué, première enquête en entier
<https://www.sqlnoir.com/cases/001-The-Vanishing-Briefcase>, en anglais, sans compte pour celle-ci.

- **On fait** : fouiller librement trois tables, prendre des notes, puis donner un nom.
- **Le jeu répond** : aux requêtes, par leur résultat ; au nom, par « affaire classée » ou « la piste a refroidi ».
- **On continue** pour l'accusation finale, puis l'explication du chemin qui y menait.
- **Ici** : le carnet d'indices, et la preuve qui se lit dans le résultat.
- **À ne pas refaire** : une requête sans résultat affiche le même message que pas de requête du tout.

### 3. SQL Murder Mystery — joué, le début
<https://mystery.knightlab.com/>, en anglais, sans compte. Tables, rapport de police, erreur, fausse accusation.

- **On fait** : lire un rapport qui nomme deux témoins, aller voir leur table, et ainsi de suite.
- **Le jeu répond** : c'est la base elle-même qui rend le verdict quand on y range le nom du coupable.
- **On continue** parce que chaque ligne trouvée nomme la table suivante.
- **Ici** : l'indice EST le résultat ; on découvre les noms des tables et des colonnes en jouant.

### 4. VIM Adventures — joué, le début du premier niveau
<https://vim-adventures.com/>, en anglais, premiers niveaux sans compte.

- **On fait** : déplacer un personnage avec les touches qu'on apprend.
- **Le jeu répond** : le personnage bouge ou non ; aux flèches du clavier, il explique pourquoi s'en passer.
- **On continue** parce qu'on voit le coffre et le labyrinthe avant de pouvoir y entrer.
- **Ici** : la commande est le geste ; montrer tôt ce qu'on ne peut pas encore atteindre. Linux, terminal, raccourcis.

### 5. Untrusted — lu, non joué
<https://github.com/AlexNisnevich/untrusted> (sa présentation). Je n'ai pas eu l'accord pour l'ouvrir dans le navigateur.

- **On fait** : le code du niveau est affiché, presque tout est verrouillé, on change la ligne permise.
- **On continue** parce qu'un niveau infranchissable s'ouvre en une ligne.
- **Ici** : LA ligne à trouver, puis à réparer. Java, C, C++, C#, PHP, assembleur : peu à taper, un seul geste.

### 6. CodeCombat — lu, non joué
<https://web.cs.wpi.edu/~rich/courses/imgd4600-c15/analyses/code-combat/index.html> (une analyse universitaire).

- **On fait** : écrire les ordres d'un héros dans un donjon.
- **Le jeu répond** : le héros agit sous nos yeux ; bloqué, on reçoit un conseil. L'aide s'efface ensuite, et
  revient avec chaque notion nouvelle.
- **Ici** : un programme est un ordre donné à une créature. Le voir bouger demanderait un interpréteur : non construit.

### 7. Ruby Warrior — lu, non joué
<https://github.com/ryanb/ruby-warrior> (sa présentation).

- **On fait** : grimper une tour, étage par étage, en écrivant ce que fait le guerrier à chaque tour.
- **On continue** parce que chaque étage donne un pouvoir, et qu'on rejoue tout à la fin avec le même programme.
- **Ici** : un épisode par leçon, une capacité par épisode.

## Survolés, d'après les trois pages

CSSBattle (reproduire une image avec peu de code : bonne piste pour `cours-web`), Leek Wars (programmer un
combattant), CodinGame, Codewars, HackerRank, Frontend Mentor, Root Me (défis de sécurité par niveaux), SQL Police
Department (payant), SQLZoo, Bitburner, CheckIO, Citizen Code Python, Rabbids Coding, Schemaverse, Swift Playgrounds.
Hors écran : Code Campus, Code en Bois, Kibo, Puzzlets, Turing Tumble. Deux ressources Python : un livre, un site.

## Ce qu'on en garde

| # | Mécanique | Vue dans | Se transpose | Ne se transpose pas |
|---|---|---|---|---|
| M1 | Le résultat est l'indice suivant | 1, 2, 3 | partout où la page calcule : SQL, JavaScript, Python | aux cours où rien n'est exécuté |
| M2 | On dit l'écart, pas « faux » | 1 | à toute réponse qui se compare, langues comprises | |
| M3 | Un seul endroit à réparer | 5 | aux langages, aux configurations réseau, aux formules | aux cours de notions pures |
| M4 | Le carnet se remplit tout seul | 2 | partout | |
| M5 | La dernière étape se fait sans modèle | 2, 6 | partout | |
| M6 | On voit le coffre avant d'avoir la clé | 4 | à l'histoire : la fin d'un épisode fait désirer la leçon suivante | |
| M7 | Une capacité par épisode | 7 | aux cours qui progressent | aux cours-catalogues (raccourcis, menus) |
| M8 | Une créature obéit à la lettre | 4, 6 | aux langues : elle fait exactement ce qu'on a dit | |

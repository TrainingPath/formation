/* Jour 15 — « Le Vol des étoiles », épisode 15 : parcourir un tableau, sommer, compter, comparer des voisines, n - 1.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Case après case",
  decor: "observatoire20",
  avant: "Le registre de Zénith a 464 cases, une par étoile. Le dessin des nuits en réclame 465. Nadir, lui, est toujours enfermé.",
  debut: "Zénith a recopié les disparues sur une longue bande de papier, dans l'ordre de leur départ. Elle traverse la pièce, descend l'escalier, ressort par la cuisine. « Il y a une règle là-dedans, dit-elle. Il y a toujours une règle. » Le cuisinier demande qu'on ne marche pas dans la soupe.",
  but: "Parcours la liste des disparues, d'un bout à l'autre, et trouve sa règle.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Premier passage : combien de géantes parmi les disparues ? Il faut un éclat d'au moins 10. Les lucioles marchent le long de la bande, en file.",
      demande: "Qu'écrivent les lucioles ?",
      montre: ["t : [ 7 ][ 12 ][ 5 ][ 20 ]", "nb ← 0", "POUR i DE 1 A 4 FAIRE", "    SI t[i] >= 10 ALORS", "        nb ← nb + 1", "    FINSI", "FINPOUR", "Écrire(nb)"],
      reponses: ["2"],
      faux: [
        { t: "32", non: "Ça, c'est la somme des deux géantes. Ici, on ajoute 1 à chaque fois." },
        { t: "4", non: "Quatre cases, mais toutes ne passent pas le <code>SI</code>." },
        { t: "44", non: "Personne n'additionne les éclats. On compte des étoiles." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "<code>t[i]</code>, c'est la case du tour en cours.",
        "Pose la question à chaque case : au moins 10 ?",
        "Le compteur ne bouge que si la réponse est oui."
      ],
      reussite: "Deux géantes sur quatre. « Elles sont plutôt vers le début », remarque Dernière. Tout le monde l'entend, cette fois. Personne ne le dit, mais tout le monde l'entend.",
      trouve: "<code>POUR i DE 1 A n</code>, et <code>t[i]</code> dedans : on passe partout."
    },
    {
      type: "ordonner", code: true,
      recit: "Deuxième passage : toute la lumière perdue, additionnée. Zénith n'est pas sûre de vouloir connaître le total. Elle le demande quand même.",
      demande: "Remets dans l'ordre : on additionne les <code>n</code> cases de <code>t</code>, puis on écrit le total.",
      morceaux: ["somme ← 0", "POUR i DE 1 A n FAIRE", "    somme ← somme + t[i]", "FINPOUR", "Écrire(\"Lumière perdue : \", somme)"],
      preuve: { lang: "pseudo", dans: ["t : [ 99 ][ 95 ][ 91 ][ 88 ][ 80 ]", "n ← TAILLE(t)", "@"], sortie: "Lumière perdue : 453" },
      indices: [
        "Le total part de rien, avant la boucle.",
        "Une seule ligne se répète : celle qui ajoute une case.",
        "On n'annonce le total qu'une fois la boucle refermée."
      ],
      reussite: "Quatre cent cinquante-trois, rien que pour les cinq premières. « Ce n'est pas perdu, dit Tison. C'est juste… ailleurs. » Il ne sait pas pourquoi il a dit ça.",
      trouve: "L'accumulateur du jour 12, avec <code>t[i]</code> à la place de la valeur."
    },
    {
      type: "toucher", code: true,
      recit: "« Est-ce qu'elles partent toujours de la plus grande à la plus petite ? » Pour le savoir, chaque luciole se compare à sa voisine de droite. La toute dernière, elle, n'a pas de voisine.",
      demande: "Choisis jusqu'où va la boucle.",
      montre: ["ordre ← VRAI", "@", "    SI t[i] < t[i + 1] ALORS", "        ordre ← FAUX", "    FINSI", "FINPOUR", "Écrire(\"De la plus grande à la plus petite ? \", ordre)"],
      choix: [
        { t: "POUR i DE 1 A n FAIRE", non: "La dernière case chercherait une voisine qui n'existe pas : débordement." },
        { t: "POUR i DE 1 A n + 1 FAIRE", non: "Encore pire : deux cases de trop." },
        { t: "POUR i DE 1 A n - 1 FAIRE", oui: true },
        { t: "POUR i DE 2 A n FAIRE", non: "On oublie la première paire, et on déborde à la fin." }
      ],
      preuve: { lang: "pseudo", dans: ["t : [ 99 ][ 95 ][ 91 ][ 88 ][ 80 ]", "n ← TAILLE(t)", "@"], sortie: "De la plus grande à la plus petite ? VRAI" },
      indices: [
        "Au dernier tour, <code>t[i + 1]</code> doit encore exister.",
        "Cinq cases, mais seulement quatre paires de voisines.",
        "Il faut s'arrêter une case avant la fin."
      ],
      reussite: "VRAI. Sans une seule exception. « Un voleur qui trie, dit Zénith. Mais qui trie ce qu'il vole ? » Elle ne dit plus « voleur » tout à fait de la même façon.",
      trouve: "Avec <code>t[i + 1]</code>, on s'arrête à <code>n - 1</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il est tard. Zénith pose son crayon. « Appelle-les, dit-elle. Par leur nom. » Mais elles ne répondront pas ! « Ça ne fait rien. »",
      demande: "Écris la boucle qui affiche les <code>n</code> cases de <code>noms</code>, de la première à la dernière. Trois lignes.",
      reponses: ["POUR i DE 1 A n FAIRE\n    Écrire(noms[i])\nFINPOUR", "POUR i DE 1 A TAILLE(noms) FAIRE\n    Écrire(noms[i])\nFINPOUR"],
      faux: [
        { t: "POUR i DE 1 A n - 1 FAIRE\n    Écrire(noms[i])\nFINPOUR", non: "« Il en manque une ! » crie Dernière. La dernière case aussi porte un nom." },
        { t: "POUR i DE 1 A n FAIRE\n    Écrire(i)\nFINPOUR", non: "Tu appelles des numéros. Elles ont des noms." },
        { t: "POUR i DE 1 A n FAIRE\n    Écrire(noms[n])\nFINPOUR", non: "Tu appelles toujours la même, encore et encore." },
        { t: "POUR i DE 1 A n FAIRE\n    Écrire(noms(i))\nFINPOUR", non: "Une case se désigne avec des crochets, pas avec des parenthèses." }
      ],
      preuve: { lang: "pseudo", dans: ["noms : [ \"la Veilleuse\" ][ \"l'Aînée\" ][ \"la Boiteuse\" ][ \"Petit-Clou\" ][ \"la Fileuse de brume\" ][ \"Presque-Rien\" ]", "n ← TAILLE(noms)", "@"], sortie: "la Veilleuse\nl'Aînée\nla Boiteuse\nPetit-Clou\nla Fileuse de brume\nPresque-Rien" },
      indices: [
        "Une boucle <code>POUR</code>, de la case 1 à la dernière comprise.",
        "Dedans, on écrit une seule case : celle du tour.",
        "Le nom du tableau, et <code>i</code> entre crochets."
      ],
      reussite: "La Veilleuse. L'Aînée. La Boiteuse. Petit-Clou. La Fileuse de brume. Presque-Rien. Les noms montent dans le noir, un par un, comme des bulles."
    }
  ],
  fin: "Après le dernier nom, un silence. Et dans ce silence, très loin, très haut, quelque chose répond. Un son grave, immense, comme une cloche sous l'eau. Tout le monde l'a entendu. Même le capitaine Verrou, qui dira que non, et qui a fermé toutes ses fenêtres.",
  acquis: "Tu sais parcourir un tableau pour l'afficher, l'additionner, y compter, et comparer des cases voisines.",
  suite: "Nadir saurait expliquer ce bruit. Mais il est enfermé derrière l'une des mille portes du capitaine. Laquelle ? C'est écrit dans son grand livre. Dans le désordre, évidemment."
};

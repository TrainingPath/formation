/* Leçon 1 — « Qui a mangé l'âge du capitaine ? », épisode 1 : « fini » ou « pas fini », tests/Feature, le .env reste à la maison, une branche courte.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Une feuille de laitue",
  decor: "age-boutique",
  decorFin: "age-boite",
  debut: "Ridule-les-Bains, un lac tiède, une pâtisserie. Ici, un gâteau, c'est un âge : tu souffles les bougies, et tu l'as. Sept jours si tu loues, pour de bon si tu achètes. Le tien t'attend au frais, dans une boîte. La pâtissière s'appelle Frangipane. « Quel âge avez-vous ? — Vilain. »",
  but: "Poser le projet : ce qui est fini, ce qui se range où, et ce qui ne sort pas.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Les âges sont notés dans un cahier taché de beurre. Tu vas en faire un vrai programme. « Ce sera fini quand ? » Tu accroches la règle au-dessus du four. C'est tout, ou rien.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["$fait = [", "    'code'   => true,", "    'tests'  => true,", "    'format' => false,", "    'image'  => true,", "    'revue'  => true,", "];", "echo in_array(false, $fait) ? 'pas fini' : 'fini';"],
      reponses: ["pas fini"],
      faux: [
        { t: "fini", non: "Quatre cases sur cinq. Il en manque une, et une seule suffit." },
        { t: "false", non: "C'est ce qu'il cherche dans la liste. Ce qu'il affiche, c'est un des deux textes de la fin." },
        { t: "format", non: "C'est bien la case qui manque. Mais il n'écrit pas son nom." }
      ],
      preuve: { lang: "php" },
      indices: [
        "<code>in_array</code> cherche une valeur dans la liste, et répond vrai ou faux.",
        "Il cherche <code>false</code>. Y en a-t-il un ?",
        "Oui, un seul. Alors c'est le premier des deux textes."
      ],
      reussite: "« Ça marche chez moi » n'est pas sur la liste. Frangipane l'ajoute au crayon. Tu l'effaces. Elle le remet. La clochette de l'entrée tinte.",
      trouve: "« Fini » : le code, ses tests, le format, l'image, la relecture. Tout, ou rien."
    },
    {
      type: "toucher",
      recit: "Un jeune homme à casquette, une très grosse voix : « Capitaine Clapot, pédalo numéro 4 ! Je rends ces trente ans, et je reprends les miens. Boîte 42 ! » On ouvre la boîte 42. Des miettes. Et une feuille de laitue.",
      demande: "Plus jamais ça. Un essai demandera toute la page de la boîte, comme un vrai client. Où le ranges-tu ?",
      choix: [
        { t: "<code>tests/Unit</code>", non: "Là, on essaie une pièce toute seule. Ni page, ni client, ni boîte." },
        { t: "<code>tests/Feature</code>", oui: true },
        { t: "<code>app/Services</code>", non: "Le métier est là. Pas ses essais : on ne range pas la balance dans le gâteau." },
        { t: "<code>resources/views</code>", non: "Ce sont les vitrines. On y dessine la page, on ne l'essaie pas." }
      ],
      indices: [
        "Deux dossiers portent des essais : l'un pour une pièce seule, l'autre pour toute la chaîne.",
        "Les uns sont « unitaires », les autres « fonctionnels ».",
        "Ici, on traverse tout : l'adresse, la cuisine, la base."
      ],
      reussite: "« Volé ! tonne le capitaine. Soixante-dix-neuf ans ! Presque neufs ! » Il a l'air très triste. Enfin, il fait de son mieux.",
      trouve: "<code>tests/Unit</code> : une pièce seule. <code>tests/Feature</code> : toute la page, comme un client."
    },
    {
      type: "toucher",
      recit: "Frangipane te glisse un papier plié en huit. C'est la clé de la chambre froide, et c'est son âge. « Si quelqu'un le lit, je vous change en éclair. Au café. » Quatre fichiers attendent de partir dans le dépôt.",
      demande: "Lequel garde les secrets, et ne part jamais ?",
      choix: [
        { t: "<code>.env.example</code>", non: "Il montre la liste des clés, sans rien dedans. Il part, et c'est exprès." },
        { t: "<code>composer.json</code>", non: "Il dit de quelles bibliothèques on a besoin. Tout le monde doit le savoir." },
        { t: "<code>.env</code>", oui: true },
        { t: "<code>compose.yaml</code>", non: "Il décrit les conteneurs. Toute l'équipe veut les mêmes." }
      ],
      indices: [
        "Un dépôt se partage. Ce qu'on y met, toute l'équipe le lit.",
        "Cherche la configuration : les mots de passe, les clés.",
        "Il a un jumeau, qui montre la liste sans les valeurs."
      ],
      reussite: "Tu écris son nom dans la liste de ce que Git ne regarde pas. Frangipane range sa baguette magique. C'est un fouet.",
      trouve: "Le <code>.env</code> garde les secrets, et reste hors de Git. Son modèle vide, lui, y va."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le capitaine regarde la boîte vide. « Toujours rien ? » demande-t-il, au bout d'une minute. On n'entre pas dans <code>main</code> sans frapper : une branche courte, pour ça, et rien que ça. C'est une réparation, pas une nouveauté.",
      demande: "Crée la branche boite-42, avec le bon mot devant, et passe dessus.",
      montre: ["# dans le dossier de la boutique", "@"],
      reponses: ["git switch -c fix/boite-42", "git checkout -b fix/boite-42"],
      faux: [
        { t: "git switch -c feature/boite-42", non: "<code>feature/</code>, c'est pour ce qu'on invente. Une boîte vide, personne n'en voulait." },
        { t: "git switch fix/boite-42", non: "On ne passe pas sur une branche qui n'existe pas encore. Il manque une petite lettre." },
        { t: "git branch fix/boite-42", non: "Elle est créée. Mais tu es toujours sur <code>main</code>." },
        { t: "git switch -c boite-42", non: "On la crée, et l'on y est. Mais personne ne saura si c'est du neuf ou du réparé." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git switch -q -c main; page cahier.txt \"boîte 42 : vide\"; photo \"chore: le cahier de Frangipane\"", "@", "git branch --show-current"], sortie: "fix/boite-42" },
      indices: [
        "Deux mots se partagent les branches courtes : l'un pour le neuf, l'autre pour le réparé.",
        "Le mot, une barre, puis le nom. Comme un dossier.",
        "<code>git switch</code>, l'option qui crée, puis le nom entier."
      ],
      reussite: "« Ne vous donnez pas de mal, dit le capitaine. Je reprends trente ans pour la semaine. Faute de mieux. » Il sort. Dehors, il siffle."
    }
  ],
  fin: "Un âge ne s'envole pas. Ça se <em>mange</em>. Et celui qui mange un âge le prend, avec les miettes. Tout le monde se tourne vers Tison. Il a du sucre sur le museau. « C'était une tarte. » Près du poêle, la petite tortue de la maison remonte son châle.",
  acquis: "Tu sais quand une chose est finie, où va un essai, et commencer par une branche.",
  suite: "Cette nuit, dans cette ville, quelqu'un a pris soixante-dix-neuf ans d'un coup. Frangipane ouvre un gros livre. « On a vingt et un jours. Après, un âge mangé prend. Comme une crème. Pour toujours. » Elle tourne la clé dans la porte. « Personne ne sort. »"
};

/* Leçon 1 — « Le client d'en bas », épisode 1 : ce qu'on pose avant le code, .gitignore et ses commentaires, ce que Git garde, deux motifs à écrire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "Quatre mille parapluies",
  decor: "bas-boutique",
  decorFin: "bas-depart",
  debut: "À Port-au-Sec, il n'a pas plu depuis trois ans. Mme Embellie y loue des parapluies : elle en a quatre mille. Lundi, une bouteille tombe sur le toit. Dedans, une lettre. <em>Bonjour. Je voudrais louer un parapluie.</em> Et, sur l'étiquette, deux lignes : <em>Aux Quatre Mille Parapluies. Au fond de la mer.</em>",
  but: "Préparer le voyage, avant la première ligne de code.",
  etapes: [
    {
      type: "toucher",
      recit: "« Pour nous, lit Mme Embellie. De quelqu'un qui habite au fond de la mer. Un client est un client. » Elle a un sous-marin : une énorme cocotte en cuivre. À bord, une machine. Il faut la programmer.",
      demande: "Par quoi commence-t-on ?",
      choix: [
        { t: "Le programme, vite. On rangera après", non: "Après, c'est-à-dire jamais. Et à deux mille brasses, il sera un peu tard." },
        { t: "Le dépôt Git, la boîte, et le contrôle à chaque envoi", oui: true },
        { t: "Le mot de passe de la base, bien en vue dans le dépôt", non: "En vue de qui ? Voilà toute la question." },
        { t: "Un grand essai, le dernier jour", non: "Le dernier jour, tu seras sous l'eau. Ce n'est pas le moment de découvrir une fuite." }
      ],
      indices: [
        "On ne construit pas un sous-marin en mer.",
        "Il faut se souvenir de tout, retrouver partout la même chose, et vérifier sans y penser.",
        "Trois outils, posés le premier jour, avant le métier."
      ],
      reussite: "Un carnet qui n'oublie rien, une boîte pareille partout, un contrôle qui passe à chaque fois. « On dirait que vous avez déjà coulé », dit le capitaine Tirandeau. Dans sa bouche, c'est un compliment.",
      trouve: "Le premier jour : Git, le conteneur, la CI. Le métier vient après."
    },
    {
      type: "toucher", code: true,
      recit: "On laisse à terre ce qu'on saura refaire, et ce que personne ne doit lire. La combinaison du coffre est dans <code>.env</code>. Maître Beaufixe, le magicien, s'est chargé de la liste. Il aime bien expliquer.",
      demande: "Quelle ligne laisse vraiment <code>.env</code> à terre ?",
      montre: ["# ce qui reste à terre", "*.o", "@"],
      choix: [
        { t: ".env", oui: true },
        { t: ".env     # la combinaison du coffre", non: "Pour Git, toute la ligne est un nom de fichier, explication comprise. Il n'en trouve aucun qui s'appelle comme ça." },
        { t: "# .env", non: "Une ligne qui commence par un dièse est un commentaire. Git passe dessus sans la lire." },
        { t: ".env.example", non: "Celui-là vient avec nous : il dit quoi remplir, et ne contient pas une seule valeur." }
      ],
      preuve: { lang: "gitignore", dans: ["git init -q .", "cat > .gitignore <<'FIN'", "@", "FIN", "touch main.c main.o .env .env.example", "git add .", "git ls-files"], sortie: ".env.example\n.gitignore\nmain.c" },
      indices: [
        "Git lit chaque ligne d'un bout à l'autre.",
        "Le commentaire n'est un commentaire que s'il commence la ligne.",
        "Un nom, et rien derrière."
      ],
      reussite: "« J'avais pourtant tout bien expliqué », dit Maître Beaufixe. « Justement », dit Tison. Dans ce fichier-là, une explication a sa ligne à elle, ou elle se tait.",
      trouve: "<code>.gitignore</code> : un nom par ligne, et rien derrière. L'explication, sur sa propre ligne."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le carnet est prêt. On embarque tout le reste d'un seul geste : <code>git add .</code>, et Git trie. Le capitaine veut la liste exacte de ce qui part. Il veut toujours la liste exacte.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["printf '*.o\\napp\\n' > .gitignore", "touch app main.c main.o tests.c", "git add .", "git ls-files"],
      reponses: [".gitignore\nmain.c\ntests.c"],
      faux: [
        { t: "main.c\ntests.c", non: "Et la liste elle-même ? Elle part aussi : tout le monde doit laisser les mêmes choses à terre." },
        { t: ".gitignore\napp\nmain.c\ntests.c", non: "<code>app</code> est dans la liste. C'est le programme : on le refabrique quand on veut." },
        { t: "main.c", non: "<code>tests.c</code>, c'est du code écrit par quelqu'un. On ne laisse pas cela sur un quai." }
      ],
      preuve: { lang: "bash", dans: ["git init -q .", "@"] },
      indices: [
        "Cinq fichiers, en comptant celui que la première ligne vient d'écrire.",
        "Deux sont sur la liste : un par son nom, un par sa fin.",
        "Il en reste trois, dans l'ordre alphabétique. Le point passe avant les lettres."
      ],
      reussite: "« 11 h 40, écrit le capitaine dans son journal. Embarqué : trois fichiers. » Il commandait un bateau de rivière. La rivière est partie il y a trois ans. Lui, il est resté assis dedans.",
      trouve: "On embarque ce qu'on a écrit. On laisse ce qui se refabrique."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste deux choses à laisser. Les journaux du programme : il en pousse un par jour. Et <code>tests</code>, sans rien au bout : le programme des essais, une fois fabriqué.",
      demande: "En deux lignes : ignore tous les fichiers qui finissent par .log, puis celui qui s'appelle tests.",
      reponses: ["*.log\ntests", "*.log\n/tests"],
      faux: [
        { t: ".log\ntests", non: "Un fichier qui s'appelle <code>.log</code>, tout court ? Il manque le signe qui veut dire : n'importe quoi, puis…" },
        { t: "*.log   # les journaux\ntests", non: "L'explication vient de s'inviter dans le nom. Les journaux embarquent." },
        { t: "*.log\ntests.c", non: "Tu laisses à terre le code des essais. C'est le programme fabriqué qui reste." },
        { t: "*.log\n*tests*", non: "Une étoile de chaque côté, et tout ce qui contient ce mot reste à quai, <code>tests.c</code> compris." }
      ],
      preuve: { lang: "gitignore", dans: ["git init -q .", "cat > .gitignore <<'FIN'", "@", "FIN", "touch main.c tests tests.c lundi.log mardi.log", "git add .", "git ls-files"], sortie: ".gitignore\nmain.c\ntests.c" },
      indices: [
        "Un motif par ligne.",
        "L'étoile tient lieu de n'importe quel début.",
        "Et pour le second, son nom suffit. Rien devant, rien derrière."
      ],
      reussite: "La liste est faite. À bord : le code, le carnet, et le modèle vide des réglages. À terre : les secrets, le fouillis, et trois mille neuf cent quatre-vingt-dix-neuf parapluies."
    }
  ],
  fin: "Pour descendre, il faut une corde. On a noué toutes les cordes à linge du port : deux mille cent brasses, avec les pinces. Depuis trois ans, plus personne ne rentre son linge. « Pas une goutte, dit Maître Beaufixe. Mon chef-d'œuvre ! — Et la pluie, demande Tison, elle est partie où ? — Dehors. »",
  acquis: "Tu sais ce qu'on pose avant le code, et ce qu'on ne met jamais dans le carnet.",
  suite: "La mer s'appelle la Doublure. Personne ne sait pourquoi. Le couvercle se visse. Pschit. Tu relis la lettre. <em>P.-S. Excusez les taches : ici, tout est mouillé.</em> « Une lettre qui vient du fond, dis-tu, et qui tombe sur le toit ? — C'est la pression », dit Maître Beaufixe."
};

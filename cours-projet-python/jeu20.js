/* Leçon 20 — « Pas l'ombre d'un dragon », épisode 20 : bool("0"), la liste de mise en ligne, gunicorn projet.wsgi:application, git tag et push --tags.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "Le seau du soir",
  decor: "cagnard-veille",
  decorFin: "cagnard-pied",
  avant: "C'est ta règle qui a éteint la grande ombre. Elle vient de l'an 2327. Et le dragon qui la porte est encore dans son œuf.",
  debut: "« On la fait revenir », dit la mairesse. Il suffit de remettre en ligne une boutique sans la règle. Mais demain, à midi, toutes les ombres s'en vont. Celles qui tiennent à quelque chose reviennent. « Et si rien ne la tient ? » demande Prune. Personne ne répond.",
  but: "Mettre en ligne sans rien casser, et savoir ce qui tourne.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Sur le serveur, tu as posé <code>DJANGO_DEBUG=0</code> : devant les clients, une erreur ne raconte pas sa vie. Tison a simplifié la ligne des réglages. « <code>bool</code>, dit-il, c'est fait pour ça. »",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["reglage = os.environ[\"DJANGO_DEBUG\"]", "", "print(bool(reglage))", "print(reglage == \"1\")"],
      reponses: ["True\nFalse"],
      faux: [
        { t: "False\nFalse", non: "Ce zéro-là est un <em>texte</em>. Et pour <code>bool</code>, un texte n'est faux que s'il est vide." },
        { t: "False\nTrue", non: "La seconde ligne compare « 0 » et « 1 ». Ils ne se ressemblent pas tant que ça." },
        { t: "True\nTrue", non: "La première, oui, hélas. La seconde demande si c'est exactement « 1 »." }
      ],
      preuve: { lang: "python", dans: ["import os", "os.environ[\"DJANGO_DEBUG\"] = \"0\"", "@"] },
      indices: [
        "Ce qui vient de l'environnement est toujours du texte.",
        "Quand un texte est-il « faux », pour Python ? Seulement quand il n'y a rien dedans.",
        "Ici, il y a un signe. La seconde ligne, elle, compare vraiment."
      ],
      reussite: "Avec sa ligne, la boutique aurait tout raconté au premier faux pas : les fichiers, les réglages, les mots. « C'était plus court », dit Tison. Tu remets la comparaison.",
      trouve: "Une variable d'environnement est un texte. On la compare : <code>== \"1\"</code>."
    },
    {
      type: "ordonner",
      recit: "« Et l'on appuie sur quoi ? » demande la mairesse. Sur rien. On suit une liste, toujours la même, toujours dans le même ordre. Elle est ennuyeuse. C'est pour cela qu'elle marche.",
      demande: "Range la mise en ligne. L'une de ces lignes n'a rien à faire là.",
      morceaux: ["Jouer tous les essais", "Coller une étiquette Git sur cette version", "Sur le serveur, appliquer les migrations", "Ouvrir aux clients, avec gunicorn"],
      intrus: [{ t: "Ouvrir aux clients, avec <code>runserver</code>", non: "C'est un serveur d'essai, pour une personne : toi. À la dixième, il s'endort." }],
      indices: [
        "Si un essai est rouge, on ne fait rien de tout le reste.",
        "On note d'abord <em>quelle</em> version part. Puis on prépare la maison où elle arrive.",
        "On n'ouvre la porte qu'à la fin."
      ],
      reussite: "Les essais sont verts, tous. Même celui que Tison avait mal orthographié. Mme Persienne raye la première ligne, avec une règle.",
      trouve: "Essais, étiquette, migrations, puis gunicorn. Dans cet ordre, à chaque fois."
    },
    {
      type: "ecrire", comme: "code",
      recit: "gunicorn, lui, ne dort jamais. Trois serveurs qui se relaient. Il suffit de lui dire où est l'application : dans quel module, et sous quel nom. Le projet s'appelle <code>ombres</code>.",
      demande: "Désigne l'objet application, dans le fichier wsgi.py du projet.",
      montre: ["gunicorn @ --bind 0.0.0.0:8000 --workers 3"],
      reponses: ["ombres.wsgi:application"],
      faux: [
        { t: "ombres/wsgi.py:application", non: "C'est un chemin de fichier. Il veut un module, comme dans un <code>import</code> : un point, et pas d'extension." },
        { t: "ombres.wsgi.application", non: "Entre le module et ce qu'il y a dedans, gunicorn met deux points." },
        { t: "wsgi:application", non: "Il cherche juste à côté de toi. Le fichier est rangé dans le dossier du projet." }
      ],
      preuve: { lang: "bash", dans: ["django-admin startproject ombres .", "gunicorn() { command gunicorn --check-config \"$@\"; }", "@", "echo \"trois serveurs, prêts\""], sortie: "trois serveurs, prêts" },
      indices: [
        "Un module s'écrit comme dans un <code>import</code> : le dossier, un point, le fichier.",
        "Puis deux points, et le nom de l'objet.",
        "Le fichier s'appelle <code>wsgi</code>, l'objet <code>application</code>."
      ],
      reussite: "Prêts. Mme Persienne ouvre toutes ses lames, et regarde à ses pieds. Il y a une tache, grande comme un bouton. « Tiens, dit-elle. Elle repousse. »",
      trouve: "<code>gunicorn projet.wsgi:application</code> : le module, deux points, l'objet."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La version en ligne a la règle. Celle-ci ne l'a plus. Quoi qu'il arrive demain, on devra savoir exactement laquelle tournait ce soir. Il lui faut un nom, et que tout le monde le voie.",
      demande: "Colle l'étiquette v1.0.2 sur ce code, puis envoie les étiquettes.",
      montre: ["# v1.0.1 : avec la règle. Déjà en ligne.", "@"],
      reponses: ["git tag v1.0.2\ngit push --tags", "git tag v1.0.2\ngit push origin v1.0.2", "git tag v1.0.2\ngit push origin --tags", "git tag v1.0.2\ngit push --tags origin"],
      faux: [
        { t: "git tag v1.0.2\ngit push", non: "Tu envoies le code, pas les étiquettes. Celles-là, il faut les demander." },
        { t: "git tag v1.0.1\ngit push --tags", non: "Celle-là est déjà collée ailleurs. Git refuse : une étiquette ne change pas de pot." },
        { t: "git push --tags\ngit tag v1.0.2", non: "Tu envoies, puis tu colles. La nouvelle reste chez toi." }
      ],
      preuve: { lang: "bash", dans: ["git init -q --bare ../serveur.git", "carnet; page regles.txt \"On ne rend pas avant d'avoir loué\"; photo \"la règle\"; git tag v1.0.1; git remote add origin ../serveur.git; git push -q -u origin master --tags", "page regles.txt \"aucune\"; photo \"sans la règle\"", "@", "echo \"le serveur connaît :\" $(git ls-remote --tags origin | sed 's|.*refs/tags/||')"], sortie: "le serveur connaît : v1.0.1 v1.0.2" },
      indices: [
        "Deux commandes : coller, envoyer.",
        "« Étiquette », en anglais, en trois lettres.",
        "<code>git push</code> ne les prend pas tout seul. Une option le lui demande : le même mot, au pluriel."
      ],
      reussite: "C'est parti. Tu fermes ta machine. Vous sortez tous, sans vous être rien dit, et vous attendez, debout, sur la place. Au bout de la route, le professeur n'a pas avancé. Le soleil descend."
    }
  ],
  fin: "Elle ne tombe pas du ciel. Elle monte du sol, d'un seul point, là où dort le chat. Un cou. Une aile, puis l'autre. La place fraîchit. Personne n'applaudit. « Demain, à midi, dit le capitaine Arrosoir, il vous faudra un feu. » Il ne dit pas oui. Il ne dit pas non.",
  acquis: "Tu sais mettre une application en ligne, et dire exactement laquelle.",
  suite: "Il reste seul, avec son seau de la journée. Il le vide, au même endroit que toujours. Plouf. Et là, tout près, dans l'ombre : <em>plouf</em>. Dans trois cents ans, quelqu'un vide encore un seau, ici, chaque soir. Le capitaine enlève son casque."
};

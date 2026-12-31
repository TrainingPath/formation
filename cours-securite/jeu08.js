/* Leçon 8 — « Dragon méchant », épisode 8 : un secret effacé la veille, le premier geste, les filets dans l'ordre, fouiller toute l'histoire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "Effacé le lendemain",
  decor: "frousse-gomme",
  decorFin: "frousse-geranium",
  avant: "Le monsieur du casier 41 a lu les factures de Maître Fumiste : douze kilos de clous, quarante mètres de toile.",
  debut: "Mercredi. Le mot qui ouvre les grandes portes est un secret. Maître Fumiste l'avait écrit dans le programme de la tour, « juste pour essayer ». Il l'a effacé dès le lendemain. C'était en juillet. Ce matin, devant les portes, un inconnu a murmuré ce mot-là. Elles ont bougé d'un doigt.",
  but: "Savoir quoi faire d'un secret qui s'est échappé.",
  etapes: [
    {
      type: "toucher",
      recit: "« Mais puisque je l'ai <em>effacé</em> ! » dit Fumiste. Il ouvre la page. Elle est propre, c'est vrai. Il ouvre la page de juin. Propre aussi. Tison, lui, ouvre celle du 14 juillet, un peu avant minuit.",
      demande: "Où le mot est-il encore ?",
      choix: [
        { t: "Nulle part : il l'a effacé au commit suivant", non: "Le commit d'après ne détruit pas celui d'avant. Git garde les deux." },
        { t: "Dans l'histoire du dépôt, et dans toutes les copies qu'on en a faites depuis", oui: true },
        { t: "Dans la mémoire de Fumiste, et c'est tout", non: "S'il n'était que là, on serait tranquilles. Il oublie jusqu'à son chapeau." },
        { t: "Dans la corbeille de l'ordinateur", non: "Git n'a pas de corbeille. Il ne jette rien." }
      ],
      preuve: { lang: "bash", dans: ["cat > /dev/null <<'FIN'", "@", "FIN", "carnet; page portes.py 'print(\"portes fermées\")'; photo \"les portes\"", "page portes.py 'MOT = \"aube-grise-71\"'; photo \"juste pour essayer\"", "page portes.py 'print(\"portes fermées\")'; photo \"oups\"", "echo \"aujourd'hui : $(cat portes.py | grep -c aube-grise || true)\"", "git clone -q . copie; cd copie; echo \"dans une copie, un commit plus tôt : $(git show HEAD~1:portes.py | grep -c aube-grise)\""], sortie: "aujourd'hui : 0\ndans une copie, un commit plus tôt : 1" },
      indices: [
        "Un dépôt n'est pas une page. C'est toutes les pages, à toutes les dates.",
        "Combien de personnes l'ont cloné, depuis juillet ?",
        "On efface la dernière version. Et les autres ?"
      ],
      reussite: "14 juillet, 23 h 52. Il est là, entre deux lignes de fumée. Et depuis, on a copié ce dépôt vingt-trois fois. « Le jardinier l'a, dit Tison. Il trouve ça joli. »",
      trouve: "Git n'oublie rien : un secret effacé reste dans l'histoire, et dans chaque copie."
    },
    {
      type: "toucher",
      recit: "Fumiste sort une gomme énorme : « J'efface l'histoire ! » La régente court : « Je cherche qui l'a lu ! » Tison saute sur place : « J'invente un autre mot ! » Dehors, une charnière grince.",
      demande: "Par quoi commence-t-on ?",
      choix: [
        { t: "Effacer l'histoire : que plus personne ne puisse le lire", non: "Il y a vingt-trois copies dans la nature. Ta gomme ne va pas jusque-là." },
        { t: "Chercher qui l'a lu", non: "Oui. Mais en dernier. Pendant que tu cherches, il murmure." },
        { t: "Faire que ce mot-là n'ouvre plus rien, tout de suite", oui: true },
        { t: "Annoncer partout que le mot est faux", non: "Il essaiera quand même. Et il sera content." }
      ],
      indices: [
        "Chaque minute compte. Laquelle de ces choses arrête le murmure ?",
        "Il sait le mot. On ne peut pas le lui faire oublier.",
        "On peut faire que ce qu'il sait ne serve à rien."
      ],
      reussite: "On change la serrure avant de changer la clé. Dehors, l'inconnu murmure encore. Il murmure mieux. Il murmure avec les mains. Rien. On a enfin le temps de respirer.",
      trouve: "Secret exposé, secret grillé : révoquer d'abord, puis en créer un autre, le ranger, vérifier, enquêter."
    },
    {
      type: "ordonner",
      recit: "« Et pour que ça n'arrive plus ? » demande la régente. On tend trois filets, l'un derrière l'autre. Un secret distrait, qui voudrait entrer dans le dépôt, doit tomber dans le premier. Ou dans le deuxième.",
      demande: "Range-les, dans l'ordre où il les rencontre.",
      morceaux: ["Le <code>.gitignore</code> : le fichier n'est même pas proposé", "Le <em>hook</em> pre-commit : le commit est refusé", "Le scan, dans la chaîne : la fusion est bloquée"],
      intrus: [
        { t: "La gomme de Fumiste : on l'efface plus tard", non: "Ce n'est pas un filet. C'est ce qu'il a fait en juillet." }
      ],
      indices: [
        "Avant même de l'ajouter. Puis au moment d'enregistrer. Puis au moment de partager.",
        "Un <em>hook</em> pre-commit se réveille juste avant que le commit existe.",
        "La chaîne, elle, ne voit que ce qu'on a déjà poussé."
      ],
      reussite: "Trois filets. Fumiste passe devant avec un papier dans la main, l'air de rien. Le deuxième filet lui tombe dessus. « C'était un <em>essai</em> ! » dit une voix, dessous.",
      trouve: "Le plus rentable est le <em>hook</em> pre-commit : il arrête le secret avant qu'il entre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste une question désagréable. Et s'il y en avait d'autres ? Huit ans d'histoire, quatre mille commits, tous de Fumiste. On ne va pas les lire à la main. <code>gitleaks</code>, lui, a de bons yeux, et il ne dort pas.",
      demande: "Fais chercher des secrets par <code>gitleaks</code> dans toute l'histoire du dossier où l'on est.",
      montre: ["@"],
      reponses: ["gitleaks detect --source ."],
      faux: [
        { t: "gitleaks detect --source . --no-git", non: "Là, il ne lit que les pages d'aujourd'hui. Elles sont propres. C'est la réponse que Fumiste préfère." },
        { t: "grep -rn \"MOT\" .", non: "Tu sais déjà ce que tu cherches, et tu ne lis que les pages d'aujourd'hui. Lui connaît les secrets à leur allure." }
      ],
      preuve: { lang: "atelier", dans: ["# terminal", "carnet; echo 'print(\"portes fermées\")' > portes.py; photo \"les portes\"", "printf 'api_key = \"%s\"\\n' \"$(printf \"sous le pot\" | sha1sum | cut -c1-40)\" > portes.py; photo \"juste pour essayer\"", "echo 'print(\"portes fermées\")' > portes.py; photo \"oups\"", "{", "@", "} > ../rapport 2>&1 || true", "grep -q \"leaks found: 1\" ../rapport && echo \"un secret, dans un vieux commit\" || echo \"rien\""], sortie: "un secret, dans un vieux commit" },
      indices: [
        "Une commande, une action, et le dossier à regarder.",
        "L'action, c'est <code>detect</code>.",
        "Le dossier se donne avec <code>--source</code>. Celui où l'on est s'écrit d'un point."
      ],
      reussite: "Une ligne rouge. Un nom de fichier, une date, un numéro de commit. Puis une deuxième. Puis onze. Fumiste s'assied. « J'essayais <em>beaucoup</em>, à l'époque », dit-il."
    }
  ],
  fin: "On change onze serrures. Dans le jardin, la jardinière dépote un géranium, qui avait soif. Dessous, il y a un petit papier plié en quatre, de l'écriture de Fumiste. « Celui-là, je l'avais oublié », dit-il. Elle le lui rend, sans le lire. Enfin, presque.",
  acquis: "Tu sais qu'un secret échappé ne se cache pas : il se remplace, tout de suite.",
  suite: "Le soir, Primo crie les nouvelles dans le tuyau qui va de la grille à la tour. Deux cents mètres de tuyau, au ras des jardins. « Onze serrures changées ! Et la régente a peur des souris ! » Quelque part, au milieu, sous un pommier, quelqu'un a collé son oreille."
};

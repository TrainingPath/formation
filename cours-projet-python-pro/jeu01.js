/* Leçon 1 — « Frapper avant d'entrer », épisode 1 : dépendance épinglée, branche courte et main intact, image et conteneurs, « définition de fini ».
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "Personne",
  decor: "toc-boutique",
  decorFin: "toc-verte",
  debut: "Vent-Coulis, lundi 11 octobre. Il pleut. Une seule rue, qui monte : la rue des Battants, trois cents portes de toutes les couleurs. Tout en haut, au 1, une boutique : <em>À la Porte d'à côté</em>. On y loue des portes. On en pose une contre un mur, on tourne la clenche, et l'on est ailleurs.",
  but: "Mettre le projet sur ses gonds, avant d'écrire la première ligne.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« À la mer. Au grenier. Quai numéro 3 », récite Mme Chambranle, la patronne, haute et droite. Hier, elle a fait poser une entrée neuve : étroite, brillante, automatique. Elle en veut une autre pour la cave. La même. Au millimètre.",
      demande: "Pour ton projet aussi. Quelle ligne donnera encore exactement la même boîte, dans un an ?",
      montre: ["# requirements.txt", "gunicorn==27.0.1", "@"],
      choix: [
        { t: "django>=6.1", non: "« Au moins 6.1. » Dans un an, il en sortira une 7, et elle fera l'affaire. Pas la tienne." },
        { t: "django==6.1.4", oui: true },
        { t: "django", non: "« Une porte, s'il vous plaît. » On te donnera la dernière. Celle du jour où tu demandes." }
      ],
      preuve: { lang: "bash", dans: ["@", "# terminal", "python3 - <<'FIN'", "from packaging.requirements import Requirement", "voulu = [Requirement(l) for l in open(\"requirements.txt\").read().split(\"\\n\") if l.startswith(\"django\")][0]", "print(\"dans un an :\", *[v for v in (\"6.0\", \"6.1.4\", \"6.2\", \"7.0\") if v in voulu.specifier])", "FIN"], sortie: "dans un an : 6.1.4" },
      indices: [
        "Un signe dit « au moins ». Un autre dit « exactement ».",
        "Sans numéro du tout, on reçoit la dernière sortie.",
        "Regarde la ligne d'au-dessus : elle sait déjà faire."
      ],
      reussite: "La même, au millimètre, sur n'importe quelle machine. « Voilà quelqu'un qui sait commander une porte », dit Mme Chambranle.",
      trouve: "<code>==</code> dans <code>requirements.txt</code> : la même version, partout, et longtemps."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "L'ancienne entrée est dehors, adossée au mur, sous la gouttière. Verte, écaillée. Une plaque : <em>Frapper avant d'entrer</em>. Les encombrants passent le 31. Tu commences petit : un seau sous la gouttière. Mais jamais tout droit dans <code>main</code>.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# dans main, un seul fichier : boutique.txt", "git switch -q -c fix/gouttiere", "echo \"un seau\" > seau.txt", "git add . && git commit -q -m \"fix: un seau\"", "git switch -q main", "ls"],
      reponses: ["boutique.txt"],
      faux: [
        { t: "boutique.txt\nseau.txt", non: "Le seau est bien quelque part : sur sa branche. Toi, tu viens de la quitter." },
        { t: "seau.txt", non: "Celui-là, c'est l'autre branche qui l'a. Que reste-t-il, une fois revenu ?" }
      ],
      preuve: { lang: "bash", dans: ["carnet; git switch -q -c main; page boutique.txt \"ouverte\"; photo \"chore: la boutique\"", "@"] },
      indices: [
        "Le seau a été photographié. Sur quelle branche ?",
        "Changer de branche, c'est changer ce qu'il y a dans le dossier.",
        "<code>main</code> n'a rien reçu : elle est comme avant."
      ],
      reussite: "Pas de seau. <code>main</code> n'en sait rien, et c'est très bien : elle doit pouvoir ouvrir à toute heure. Le seau attendra qu'on l'ait relu.",
      trouve: "Une branche courte par changement. <code>main</code>, elle, ne bouge pas."
    },
    {
      type: "ecrire",
      recit: "« Les portes se font au gabarit, dit-elle. Un gabarit, autant de portes qu'on veut. — Quel gabarit ? — Oh, un vieux. » Docker fait pareil : une image, des conteneurs. Dans l'image <code>porte</code>, couleur.txt dit « verte ».",
      demande: "Combien de conteneurs disent « rouge » ? En chiffres.",
      montre: ["docker run -d --name mer porte sleep 99", "docker run -d --name quai porte sleep 99", "docker run -d --name cave porte sleep 99", "docker exec mer sh -c 'echo rouge > couleur.txt'"],
      reponses: ["1"],
      faux: [
        { t: "3", non: "Tu n'as repeint ni le gabarit, ni les deux autres. Ils ne se connaissent même pas." },
        { t: "0", non: "Si, si. <code>exec</code> est entré dans <code>mer</code>, avec un pinceau." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# Dockerfile", "FROM alpine", "RUN echo verte > /couleur.txt", "# terminal", "docker rm -f mer quai cave > /dev/null 2>&1 || true", "docker build -q -t porte . > /dev/null 2>&1", "{", "@", "} > /dev/null", "for x in mer quai cave; do docker exec $x cat couleur.txt; done | grep -c rouge", "docker rm -f mer quai cave > /dev/null 2>&1"], sortie: "1" },
      indices: [
        "Trois conteneurs, faits sur la même image.",
        "On n'a touché ni à l'image, ni à toute la famille.",
        "Dans lequel <code>exec</code> est-il entré ?"
      ],
      reussite: "Un seul. Chacun a la sienne, et le gabarit n'a pas bougé. « On n'y touche jamais, dit Mme Chambranle. Je ne sais même plus où il est. »",
      trouve: "L'image est le gabarit. Le conteneur est la porte."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« C'est fini ? » demande-t-elle, toutes les dix minutes. Désormais, un automate répondra : le Portier. Une lampe, deux bras, aucun humour. Il lit cinq cases, dont « relue par quelqu'un ». Une seule vide, et c'est non.",
      demande: "Écris la fonction finie(cases) : True si toutes les valeurs du dictionnaire sont vraies, False sinon.",
      montre: ["cases = {\"code\": True, \"tests\": True, \"lint\": True,", "         \"image\": True, \"relue\": False}", "", "@"],
      reponses: ["def finie(cases):\n    return all(cases.values())"],
      faux: [
        { t: "def finie(cases):\n    return any(cases.values())", non: "<code>any</code> se contente d'une seule case cochée. Le Portier, lui, les veut toutes." },
        { t: "def finie(cases):\n    return cases[\"code\"]", non: "« Le code est écrit. » C'est la première case. Il y en a quatre autres." },
        { t: "def finie(cases):\n    return len(cases) == 5", non: "Elles sont cinq, c'est vrai. Mais sont-elles cochées ?" }
      ],
      preuve: { lang: "python", dans: ["@", "def le_portier(quoi, **autres):", "    c = dict(cases, relue=True); c.update(autres)", "    print(quoi, \": finie\" if finie(c) is True else \": pas finie\" if finie(c) is False else \": ?\")", "le_portier(\"tout est coché\")", "le_portier(\"personne ne l'a relue\", relue=False)", "le_portier(\"les essais sont rouges\", tests=False)", "le_portier(\"rien n'est fait\", code=False, tests=False, lint=False, image=False, relue=False)"], sortie: "tout est coché : finie\npersonne ne l'a relue : pas finie\nles essais sont rouges : pas finie\nrien n'est fait : pas finie" },
      indices: [
        "<code>cases.values()</code> donne les cinq réponses, sans leurs noms.",
        "Un mot de Python répond « toutes ? ». Un autre répond « au moins une ? ».",
        "Le premier s'écrit en trois lettres, comme l'anglais « tous »."
      ],
      reussite: "« Pas finie, dit le Portier. Personne ne l'a relue. » C'est la première fois qu'on dit non à Mme Chambranle. Elle se redresse encore."
    }
  ],
  fin: "22 h 14. Dehors, dans le noir, on frappe. Toc, toc, toc. « C'est pour moi ! » crie Tison. Il ouvre l'entrée toute neuve. Le vent s'engouffre. « Qui est là ? — La porte ! » crie Mme Chambranle, du fond. Il la referme. Il n'y avait personne.",
  acquis: "Tu sais dire quand un travail est fini. Et <code>main</code> n'en saura rien avant.",
  suite: "Toc, toc, toc. Cela vient de plus à gauche. De la vieille porte, sous la gouttière. Tison sort, et l'ouvre d'un coup. Derrière, il y a le mur. Il referme. Il attend, l'oreille contre le bois. Toc, toc, toc."
};

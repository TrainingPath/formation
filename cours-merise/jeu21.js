/* Leçon 21 — « Ça vient d'en haut », épisode 21, le dernier : interroger, reconnaître une forme normale cassée, trouver la ligne que rien ne retient, un mini à sa place.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "Au moins un",
  decor: "cases-chantier",
  decorFin: "cases-village",
  avant: "Une case, c'était une maison. On bâtit le village, avec trente ans de formulaires. Et M. Point dit qu'il reste une fiche libre.",
  debut: "Mardi 25 avril, dix heures du soir. Des rues entières, en carton, huit épaisseurs. Le Kraken cloue. Le Cyclope vérifie que c'est droit. L'Hydre tient sept échelles. Il ne manque plus qu'une case, tout au bout, et personne ne sait comment la dessiner. C'est celle d'Autre.",
  but: "Tout ce que tu sais, avant minuit.",
  etapes: [
    {
      type: "toucher",
      recit: "On a un plan pour les trolls, un pour les fées, un pour les dragons. « Et pour… », commence le Loup-garou. Il ne sait pas comment finir. Autre regarde ses pieds. Elle en a trois.",
      demande: "Par où commence-t-on ?",
      choix: [
        { t: "Par le plan des fées : c'est le plus petit", non: "La porte est à la bonne taille. Les plumes ne passent pas." },
        { t: "Par lui demander d'être un peu plus fée", non: "Dans cette tour, on ne demandera plus jamais cela à personne." },
        { t: "Par lui demander ce qu'il lui faut", oui: true },
        { t: "Par une tente, en attendant", non: "En attendant quoi ? Cela fait sept ans." }
      ],
      indices: [
        "Comment a commencé la toute première journée ?",
        "Un crayon, une feuille, et des yeux. Et des oreilles.",
        "C'est elle qui sait."
      ],
      reussite: "« Une porte de quatre-vingt-quinze. Une fenêtre au moins, et autant qu'on peut. Et pas de toit au-dessus du lit. » Cela tient en trois lignes. Personne n'avait jamais posé la question.",
      trouve: "Un modèle commence par une question, posée à la personne qu'il décrit."
    },
    {
      type: "ecrire",
      recit: "Onze heures. M. Point tient la lanterne. On ne le lui a pas demandé. Il relit les derniers plans. « Celui-ci n'est pas au propre. Celui-là non plus. » Il ne dit pas cela pour freiner. Il aide.",
      demande: "Pour chacun, la forme normale qui est cassée : 1, 2 ou 3. Et 0, si tout va bien.",
      montre: ["# 1  clé : idCase", "#    idVillage, nomDuVillage", "# 2  clé : idCase", "#    vitres : « ronde, carrée »", "# 3  clé : (idCase, billet)", "#    heures, couleurPorte", "# 4  clé : idCase", "#    couleurPorte"],
      reponses: ["3120", "3 1 2 0", "3, 1, 2, 0"],
      faux: [
        { t: "3100", non: "La couleur de la porte dépend de la case. Le billet n'y est pour rien. Et la clé, là, est double." },
        { t: "2130", non: "Dans le premier, la clé est simple : on ne peut pas dépendre d'une « partie ». Le nom dépend du village, qui n'est pas la clé." }
      ],
      preuve: { lang: "python", dans: ["import re", "def cassee(plan):", "    if re.search(r\"« .*,.* »\", plan): return \"1\"", "    if \"(\" in plan and \"couleurPorte\" in plan: return \"2\"", "    if \"idVillage\" in plan and \"nomDuVillage\" in plan: return \"3\"", "    return \"0\"", "print(\"\".join(cassee(p) for p in re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]))"], sortie: "3120" },
      indices: [
        "1FN : une seule valeur par case. Cherche une liste.",
        "2FN : dépendre de toute la clé. Cela ne concerne que les clés doubles.",
        "3FN : ne pas dépendre d'une autre propriété."
      ],
      reussite: "On déplace un nom, on sépare deux vitres, on rend sa couleur à une porte. « C'est au propre », dit M. Point. La dernière porte est posée. Elle fait quatre-vingt-quinze centimètres.",
      trouve: "1FN, des cases à une valeur. 2FN, toute la clé. 3FN, rien que la clé."
    },
    {
      type: "ecrire",
      recit: "Minuit moins cinq. Il pose la boîte noire sur une table, au milieu de la rue. « Toutes les fiches. Les nôtres aussi. C'est l'ordre. » On cherche, avec le doigt. Laquelle n'est montrée par personne ?",
      demande: "Écris le numéro de la fiche que rien ne retient.",
      montre: ["FICHE( #numero, nom )", "# 8, Gaspard", "# 412, Autre", "# 413, la Licorne", "# 425, M. Point", "", "TENIR( #qui, #numero -> FICHE RESTRICT )", "# un autre Gaspard, 8", "# la Sphinge, 413", "# Tison, 412", "# la Sirène, 413", "# la vieille dame, 412"],
      reponses: ["425"],
      faux: [
        { t: "412", non: "Autre ? On tient à elle deux fois. Regarde bien." },
        { t: "413", non: "La Sphinge tient à la Licorne. La Sirène aussi. C'est nouveau, elles en ont été surprises." },
        { t: "8", non: "Un Gaspard tient à un Gaspard. Depuis samedi, c'est écrit." }
      ],
      preuve: { lang: "python", dans: ["import re", "fiches, tenir = \"\"\"", "@", "\"\"\".split(\"TENIR(\")", "print(*sorted({int(n) for n in re.findall(r\"# (\\d+), \", fiches)} - {int(n) for n in re.findall(r\", (\\d+)$\", tenir, re.M)}))"], sortie: "425" },
      indices: [
        "Pour chaque fiche, cherche son numéro dans la seconde liste.",
        "Il y en a trois qu'on y retrouve.",
        "La quatrième, tout le monde l'a oubliée. Lui, non."
      ],
      reussite: "La sienne. « Vous voyez, dit-il. Il ne reste que moi. C'est très propre. » Il prend le tampon à deux mains, et le lève au-dessus de sa propre fiche. « Point. »",
      trouve: "Une clé étrangère en <code>RESTRICT</code> protège la ligne qu'elle montre. Sans elle, rien ne la retient."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Attendez ! dit la vieille dame. J'ai récrit l'article 1. Relisez-moi, je suis fatiguée. » <em>Chacun a quelqu'un qui tient à lui, au moins un, sans exception. On tient à qui l'on veut, même à personne : cela ne se commande pas.</em>",
      demande: "Écris les deux pattes, une par ligne : <code>côté tenu</code>, puis <code>côté tient</code>, avec leurs cardinalités.",
      montre: ["FICHE --( TENIR )-- FICHE", "  @"],
      reponses: ["côté tenu 1,n\ncôté tient 0,n"],
      faux: [
        { t: "côté tenu 0,n\ncôté tient 0,n", non: "Mini 0 : quelqu'un pourrait n'avoir personne. Il est minuit moins une." },
        { t: "côté tenu 1,1\ncôté tient 0,n", non: "Au moins un, oui. Mais au plus un ? Autre en a déjà deux." },
        { t: "côté tenu 1,n\ncôté tient 1,n", non: "On ne peut pas obliger Onyx. Cela ne se commande pas." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "Tison tient à Autre", dans: "TENIR", tient: "Tison", tenu: "Autre" },
        { dit: "la vieille dame tient aussi à Autre", dans: "TENIR", tient: "la vieille dame", tenu: "Autre" },
        { dit: "Tison tient aussi à la vieille dame", dans: "TENIR", tient: "Tison", tenu: "la vieille dame" },
        { dit: "Onyx ne tient à personne", sans: "TENIR", tient: "Onyx" },
        { dit: "« Et à M. Point ? — Personne. »", sans: "TENIR", tenu: "M. Point", non: true },
        { dit: "« Moi », dit Autre", dans: "TENIR", tient: "Autre", tenu: "M. Point" },
        { dit: "« Et à M. Point ? »", sans: "TENIR", tenu: "M. Point" }
      ] },
      indices: [
        "C'est la même forme que l'organigramme : deux rôles, deux lignes.",
        "« Au moins un, sans exception » : cette fois, le 1 est à sa place.",
        "« Même à personne » : et là, c'est un 0."
      ],
      reussite: "« Moi, dit Autre. Je tiens à lui. » Minuit sonne. Le tampon descend, et s'arrête à un cheveu de la fiche. « Vous… » dit M. Point. Et il ne met pas de point."
    }
  ],
  fin: "L'escalier a maintenant un haut. La tartine l'apprend en arrivant : elle se pose sur ton bureau, doucement. Côté pain. Tison n'y croit pas. Dehors, au bout du village, la dernière case est finie. Sur la porte, une plaque, et sur la plaque, une case « nom ». Quelqu'un a écrit : Autre. Avec une majuscule.",
  acquis: "Tu sais mener un modèle du premier regard jusqu'à la dernière porte.",
  suite: "Le matin, la vieille dame plante son petit arbre au milieu. « C'est quoi, comme arbre ? — Un merisier. — Et vous, c'est comment, votre nom ? » En trente ans, on ne le lui avait pas demandé. « Merise. » Des pétales blancs tombent sur les toits. « Ça vient d'où ? — D'en haut », dit Tison."
};

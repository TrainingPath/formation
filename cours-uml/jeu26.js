/* Jour 26 — « Il ne manque rien », épisode 26 : quatre contrôles croisés, un message sans opération, ce qui est partout et nulle part, la photo complète.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Relis tes notes",
  decor: "voeux-tapis",
  decorFin: "voeux-coucou",
  avant: "Désiré a sept ans, et il est ici tous les jours. Sur chaque plan, un petit bonhomme. Et personne ne l'a jamais vu.",
  debut: "Dimanche. Le hall est couvert de plans, du comptoir à la porte. On marche entre les feuilles, en chaussettes. Chacune est juste. C'est l'ensemble qui cloche, comme une phrase où il manquerait un mot. « On les relit toutes, dis-tu. Les unes avec les autres. »",
  but: "Trouver ce qui ne se retrouve nulle part.",
  etapes: [
    {
      type: "ecrire",
      recit: "Des classes, des séquences, des états : ce ne sont pas des dessins séparés. Ce sont des vues de la même banque. Ce qu'on lit sur l'une doit se retrouver sur une autre. Sinon, il manque quelque chose. Ou quelqu'un.",
      demande: "Que devrait-on retrouver ? L : une ligne de vie. O : une opération. A : un attribut. M : une multiplicité.",
      montre: ["# 1  un acteur, absent", "#    de toutes les séquences", "# 2  un message que la classe", "#    ne sait pas recevoir", "# 3  un état que la classe", "#    n'explique pas", "# 4  deux liens, là où le plan", "#    n'en permet qu'un"],
      reponses: ["LOAM", "L O A M", "L, O, A, M"],
      faux: [
        { t: "LAOM", non: "Recevoir un message, c'est être appelé. Pour répondre, il faut une opération." },
        { t: "OLAM", non: "Un acteur échange. S'il n'envoie rien et ne reçoit rien, où est sa ligne de vie ?" }
      ],
      preuve: { lang: "python", dans: ["import re", "trous = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"L\" if \"acteur\" in t else \"O\" if \"message\" in t else \"A\" if \"état\" in t else \"M\" for t in trous))"], sortie: "LOAM" },
      indices: [
        "Un acteur parle : il doit être debout, en haut d'une séquence.",
        "Un état est une condition sur ce que l'objet sait de lui-même.",
        "Le nombre de liens est tenu par un nombre."
      ],
      reussite: "Quatre façons d'attraper un trou. On se met à quatre pattes. Blindé prend les messages. Il les lit tout haut, un par un, comme un facteur consciencieux.",
      trouve: "Quatorze diagrammes, un seul système : chaque élément doit se retrouver ailleurs."
    },
    {
      type: "toucher", code: true,
      recit: "« <code>bonsoir()</code>, lit Blindé. Tous les soirs. De lui, à Madame la directrice. » On ouvre la classe <code>Directrice</code>. Elle sait signer, elle sait fermer. Mais recevoir cela, non.",
      demande: "Que faut-il ajouter, pour que le message arrive ?",
      montre: ["class Enfant", "class Directrice {", "  + signer() : void", "  + fermer() : void", "  @", "}"],
      choix: [
        { t: "- bonsoir() : void", non: "Privée : elle seule pourrait se dire bonsoir. C'est à peu près ce qui se passait, d'ailleurs." },
        { t: "+ bonsoir : String", non: "Un attribut, cela se range. Sans parenthèses, personne ne peut l'appeler." },
        { t: "+ bonsoir() : void", oui: true }
      ],
      preuve: { lang: "uml", sortie: "1 | p : Directrice → p : Directrice | fermer() | pour soi\n2 | d : Enfant → p : Directrice | bonsoir() | attend", sequence: "participant \"d : Enfant\" as D\nparticipant \"p : Directrice\" as P\nP -> P : fermer()\nD -> P : bonsoir()", file: [{ messages: true }] },
      indices: [
        "Un message reçu doit être une opération de celle qui le reçoit.",
        "Même nom, et des parenthèses.",
        "Et elle doit être visible de l'extérieur : c'est quelqu'un d'autre qui appelle."
      ],
      reussite: "Il ne manquait pas un trait. Il manquait quelqu'un pour recevoir. Elle l'ajoute elle-même, de sa main. « Tous les soirs », dit-elle. Elle repasse sur les parenthèses.",
      trouve: "Tout message reçu doit être une opération de la classe : même nom, et visible."
    },
    {
      type: "ecrire",
      recit: "Et maintenant, dans les plans, tout se retrouve. Alors tu prends autre chose : tes notes à toi. Ce que tu écrivais chaque jour, sans y penser, pour dire qui était là.",
      demande: "Qui est là, à chaque page, sans nom, sans rectangle et sans trait ?",
      montre: ["# j1   deux gardiens, un facteur,", "#      un petit garçon", "# j4   trois gardiens, Mlle Pie,", "#      un petit garçon", "# j14  un petit garçon, le chien,", "#      la directrice", "# j24  une lanterne, un tiroir,", "#      un petit garçon"],
      reponses: ["un petit garçon", "petit garçon", "le petit garçon", "garçon", "un garçon"],
      faux: [
        { t: "Désiré", non: "C'est lui, oui. Mais ce n'est pas ce que tu avais écrit. Relis." },
        { t: "un gardien", non: "Ils ont une classe, une casquette et un syndicat. Et le jour 14, ils n'y sont pas." },
        { t: "la directrice", non: "Une seule fois, sur ces quatre pages. Et elle a une plaque sur sa porte." }
      ],
      preuve: { lang: "python", dans: ["import re", "pages = re.split(r\"# j\\d+ +\", \"\"\"", "@", "\"\"\")[1:]", "gens = [{g.strip() for g in re.sub(r\"\\n# +|\\n\", \" \", p).split(\",\")} for p in pages]", "print(*set.intersection(*gens))"], sortie: "un petit garçon" },
      indices: [
        "Compare les quatre pages, ligne à ligne.",
        "Cherche ce qui revient. Ce qui revient tellement qu'on ne le lit plus.",
        "Trois mots. Tu les as écrits tous les jours."
      ],
      reussite: "Tu le lis tout haut. « Quel petit garçon ? » dit Blindé. Tu reprends depuis le premier jour. Il y est. Tous les jours. C'était écrit, et personne ne l'a lu.",
      trouve: "Ce qui est partout, et que personne ne relève : c'est là qu'il faut regarder."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Dessinez, dis-tu. Vite. Ce qu'il y a devant vous, sans réfléchir, sans lever les yeux. » Le comptoir, la lampe, la porte. Et sur chaque feuille, au même endroit, la même chose en plus.",
      demande: "Mets-le sur la photo : <code>desire</code>, de la classe <code>Enfant</code>, <code>age</code> 7, <code>taille</code> 110, et son lien avec la banque.",
      montre: ["class Banque", "class Enfant {", "  - age : Integer", "  - taille : Integer", "}", "Banque \"1\" -- \"0..*\" Enfant", "object \": Banque\" as b", "@"],
      reponses: ["object \"desire : Enfant\" as d\nd : age = 7\nd : taille = 110\nb -- d"],
      faux: [
        { t: "object \": Enfant\" as d\nd : age = 7\nd : taille = 110\nb -- d", non: "Cette fois, il a un nom. Écris-le, devant les deux points." },
        { t: "object \"desire : Enfant\" as d\nd : age = 7\nd : taille = 110", non: "Tout seul au milieu de la feuille, une fois de plus. Relie-le." },
        { t: "object \"desire : Voleur\" as d\nd : age = 7\nd : taille = 110\nb -- d", non: "Cette classe-là n'existe plus. Blindé y a veillé." }
      ],
      preuve: { lang: "uml", sortie: ": Banque | ✓\ndesire : Enfant | ✓ age = 7, taille = 110", file: [{ verifie: true }] },
      indices: [
        "Quatre lignes : l'objet, deux valeurs, un trait.",
        "Comme la photo de trois heures. Mais devant les deux points, il y a quelque chose.",
        "Un slot : le petit nom de l'objet, deux points, l'attribut, le signe égal, la valeur."
      ],
      reussite: "Tu lèves les yeux de ta feuille, puis tu les baisses, puis tu les relèves. Il est assis sur le comptoir. Un maillot rayé, un crayon. « Ne t'arrête pas de dessiner », souffle Tison."
    }
  ],
  fin: "Dès qu'on lève la pointe, l'œil glisse, et il n'y a plus qu'un comptoir. « Un plan ne détourne pas les yeux », dit Tison. Alors tout le monde dessine, même la directrice. Lui, il nous regarde faire. Puis il lève la main, tout doucement, comme sur un quai de gare. Coucou.",
  acquis: "Tu sais relire des plans les uns avec les autres, et trouver ce qui manque.",
  suite: "« Depuis combien de temps es-tu là ? » demande la directrice, sans lever la pointe. Il montre le sous-sol. On descend, crayon en main. Épargne ouvre un œil. « Bien sûr que je le vois, dit-elle. Il dort contre mon ventre depuis soixante ans. Vous ne m'avez jamais demandé. »"
};

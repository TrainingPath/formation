/* Jour 8 — « Il ne manque rien », épisode 8 : la classe Voeu, la visibilité, {readOnly}, l'attribut dérivé, l'opération.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Vous ne m'avez jamais demandé",
  decor: "voeux-epargne",
  decorFin: "voeux-relire",
  avant: "On sait ce que fait le visiteur. On ne sait toujours pas « afin de » quoi. Il faudrait d'abord comprendre ce qu'est un vœu.",
  debut: "Mercredi. Au sous-sol dort Épargne, la dragonne de la chambre forte. Elle garde les vœux depuis toujours, et elle sait tout. « Pourquoi ne l'avez-vous jamais dit ? » demande la directrice. Un œil s'ouvre, grand comme une assiette. « Vous ne m'avez jamais demandé. »",
  but: "Dire ce qu'un vœu sait, ce qu'il sait faire, et qui a le droit de regarder.",
  etapes: [
    {
      type: "ecrire",
      recit: "On s'assied par terre, en rond : la directrice, Mlle Pie, un petit garçon, Tison, toi. « Demandez », dit Épargne. Elle répond à la question posée. À celle-là, et à aucune autre.",
      demande: "Pour chaque réponse d'Épargne : A, c'est un attribut du vœu ; O, c'est une opération.",
      montre: ["# 1  il a un texte", "# 2  il sait dire s'il est exaucé", "# 3  il a une date de dépôt", "# 4  il sait se défaire"],
      reponses: ["AOAO", "A O A O", "A, O, A, O"],
      faux: [
        { t: "AAAO", non: "Il « sait dire » : on lui demande, il répond. C'est quelque chose qu'il fait." },
        { t: "OAOA", non: "Un attribut, c'est ce qu'il a. Une opération, ce qu'il sait faire." }
      ],
      preuve: { lang: "python", dans: ["import re", "reponses = re.findall(r\"# \\d  (.+)\", \"\"\"", "@", "\"\"\")", "print(\"\".join(\"O\" if r.startswith(\"il sait\") else \"A\" for r in reponses))"], sortie: "AOAO" },
      indices: [
        "Deuxième compartiment : ce qu'il a. Troisième : ce qu'il sait faire.",
        "Une opération se nomme avec un verbe.",
        "Regarde le deuxième mot de chaque ligne."
      ],
      reussite: "« Se défaire ? répète Mlle Pie. Un vœu peut se défaire ? » Épargne la regarde sans bouger. Ce n'était pas une question. Enfin, si. Mais pas à elle.",
      trouve: "Attribut : ce que l'objet sait. Opération : ce qu'il sait faire, un verbe et des parenthèses."
    },
    {
      type: "toucher", code: true,
      recit: "« Qui a le droit de lire le texte ? » demandes-tu. « Personne d'autre que lui », dit Épargne. Le vœu, donc. Il se lit lui-même, et il n'en dit rien.",
      demande: "Comment écrit-on cela ?",
      montre: ["class Voeu {", "  @", "  + estExauce() : Boolean {query}", "}"],
      choix: [
        { t: "+ texte : String", non: "Public : tout le monde le lit, et tous les vœux sont perdus avant midi." },
        { t: "- texte : String", oui: true },
        { t: "- texte()", non: "Avec des parenthèses, c'est une opération. Le vœu ne « fait » pas son texte : il l'a." }
      ],
      preuve: { lang: "uml", file: [
        { dit: "un curieux lit le texte", lit: "Voeu.texte", de: "Curieux", non: true },
        { dit: "le vœu relit son texte", lit: "Voeu.texte", de: "Voeu" },
        { dit: "un curieux demande s'il est exaucé", appelle: "Voeu.estExauce", de: "Curieux" }
      ] },
      indices: [
        "Quatre signes possibles : <code>+</code>, <code>-</code>, <code>#</code>, <code>~</code>.",
        "Privé : visible seulement à l'intérieur de la classe.",
        "On cache l'état, on montre le service."
      ],
      reussite: "« Pourtant, on les lit tous, la nuit, dit la directrice. Et pas un n'est perdu. Pourquoi ? — Bonne question », dit Épargne, et elle ferme les yeux. Ce n'était pas la bonne.",
      trouve: "<code>+</code> public, <code>-</code> privé, <code>#</code> protégé, <code>~</code> paquetage. Attributs privés, opérations publiques."
    },
    {
      type: "toucher", code: true,
      recit: "Un vœu a un âge. « Les plus vieux auront soixante ans le 26 mai », dit Mlle Pie, qui refait le compte chaque matin, pour les quatorze millions de tiroirs. Elle a des cernes.",
      demande: "Comment lui épargner cela ?",
      montre: ["class Voeu {", "  - depot : Date {readOnly}", "  @", "}"],
      choix: [
        { t: "/ anciennete : Integer", oui: true },
        { t: "- anciennete : Integer", non: "Un nombre rangé, qu'il faut réécrire tous les matins. Demain, il sera faux. Quatorze millions de fois." },
        { t: "- anciennete : Integer {readOnly}", non: "Il ne changerait plus jamais. Ce vœu aurait trois ans pour toujours." }
      ],
      preuve: { lang: "uml", file: [
        { dit: "on change la date de dépôt", change: "Voeu.depot", de: "Voeu", non: true },
        { dit: "le vœu connaît son âge", lit: "Voeu.anciennete", de: "Voeu" },
        { dit: "quelqu'un récrit cet âge à la main", change: "Voeu.anciennete", de: "Voeu", non: true }
      ] },
      indices: [
        "On connaît déjà la date de dépôt. Le reste se calcule.",
        "Un attribut dérivé n'est pas rangé : il se retrouve.",
        "Un signe, devant le nom. Une barre penchée."
      ],
      reussite: "Mlle Pie regarde la petite barre. Puis elle regarde ses cernes, dans une cuillère. « Trente ans que je recompte », dit-elle. Elle va se coucher. C'est un mercredi, il est dix heures.",
      trouve: "<code>/nom</code> : attribut dérivé, il se calcule. <code>{readOnly}</code> : il ne change plus."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et comment se défait-il ? » demandes-tu. Cette fois, Épargne sourit. « Voilà. Celui qui l'a écrit le relit, à voix haute. Personne d'autre. Et tout redevient comme avant. » On n'avait jamais demandé.",
      demande: "Écris la classe <code>Voeu</code> : <code>texte</code> (String), privé ; <code>depot</code> (Date), privé, figé ; <code>anciennete</code> (Integer), dérivé ; <code>defaire()</code>, public, qui ne rend rien.",
      montre: ["class Tiroir {", "  - numero : Integer {readOnly}", "  + ouvrir() : void", "}", "@"],
      reponses: ["class Voeu {\n  - texte : String\n  - depot : Date {readOnly}\n  / anciennete : Integer\n  + defaire() : void\n}"],
      faux: [
        { t: "class Voeu {\n  - texte : String\n  - depot : Date {readOnly}\n  / anciennete : Integer\n  - defaire() : void\n}", non: "Privée, cette opération : on ne peut même plus demander à un vœu de se défaire. On est coincé avec, pour la vie." },
        { t: "class Voeu {\n  - texte : String\n  - depot : Date\n  / anciennete : Integer\n  + defaire() : void\n}", non: "La date de dépôt peut changer. Maître Toujours a déjà sorti sa plume." },
        { t: "class Voeu {\n  + texte : String\n  - depot : Date {readOnly}\n  / anciennete : Integer\n  + defaire() : void\n}", non: "Le texte est public. Tout le hall est en train de le lire." }
      ],
      preuve: { lang: "uml", sortie: "un curieux lit le texte | ⛔ « texte » est privé\nle vœu relit son texte | ✓\nMaître Toujours change la date | ⛔ « depot » ne change plus\nun curieux lit la date de dépôt | ⛔ « depot » est privé\nle vœu récrit son âge | ⛔ « anciennete » se calcule, il ne s'écrit pas\nun client défait un vœu | ✓\nchacun a son type | anciennete : Integer, defaire() : void, depot : Date, texte : String", file: [
        { dit: "un curieux lit le texte", lit: "Voeu.texte", de: "Curieux", non: true },
        { dit: "le vœu relit son texte", lit: "Voeu.texte", de: "Voeu" },
        { dit: "Maître Toujours change la date", change: "Voeu.depot", de: "Voeu", non: true },
        { dit: "un curieux lit la date de dépôt", lit: "Voeu.depot", de: "Curieux", non: true },
        { dit: "le vœu récrit son âge", change: "Voeu.anciennete", de: "Voeu", non: true },
        { dit: "un client défait un vœu", appelle: "Voeu.defaire", de: "Client" },
        { dit: "chacun a son type", types: "Voeu" }
      ] },
      indices: [
        "Trois attributs, une opération, entre deux accolades.",
        "Un attribut : un signe, un nom, deux points, un type. Figé : comme le numéro du tiroir.",
        "L'âge commence par une barre penchée. L'opération a des parenthèses."
      ],
      reussite: "« Celui qui l'a écrit », répète la directrice. Elle a la main dans sa poche, sur un vieux papier plié. « J'en ai un, moi aussi, dit-elle. Je ne l'ai jamais déposé. »"
    }
  ],
  fin: "« La nuit, M. Dessous l'entend marmonner, dit Tison dans l'escalier. Il relit tous les vœux, tout haut. Mais ce ne sont pas les siens. Alors rien ne se défait. Alors rien ne manque. » Il s'arrête sur une marche. « Il s'entraîne ? »",
  acquis: "Tu sais écrire une classe : ce qu'elle cache, ce qu'elle montre, ce qui se calcule.",
  suite: "« Quatorze millions de tiroirs, dit la directrice. Et dans chacun, un vœu. — Un seul ? demandes-tu. Toujours ? — Un seul. Enfin… il y en a bien un qui est vide. » Épargne n'a pas rouvert les yeux. Mais sa queue s'est arrêtée de bouger."
};

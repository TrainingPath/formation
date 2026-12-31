/* Jour 10 — « Il ne manque rien », épisode 10 : héritage, agrégation, composition, réalisation d'une interface.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Ce qui part avec",
  decor: "voeux-broyeur",
  decorFin: "voeux-scelle",
  avant: "On ne retrouve pas un vœu à partir de son client : il faudrait ouvrir tous les tiroirs, un par un. C'est exactement ce que quelqu'un fait.",
  debut: "Vendredi. Au guichet, un monsieur a une chevelure superbe. Il l'a souhaitée en mars, elle est arrivée en avril. Derrière lui, Maître Toujours fait ronronner un broyeur neuf, pour la démonstration. « Ce ne sont que des papiers », dit-il. « Vraiment ? » dit une voix, au sous-sol.",
  but: "Savoir ce qui disparaît quand on détruit quelque chose.",
  etapes: [
    {
      type: "ecrire",
      recit: "« Demandez », dit Épargne. On demande. Elle répond en une phrase, à chaque fois, et chaque phrase est un trait du plan. Il suffit de l'écouter : « est un », « regroupe », « disparaît avec », « a promis ».",
      demande: "H : héritage. A : agrégation. C : composition. R : réalisation d'une interface.",
      montre: ["# 1  un vœu pour soi est un vœu", "# 2  une rangée et ses tiroirs :", "#    on la démonte, ils restent", "# 3  un vœu et son effet : l'un", "#    disparaît, l'autre aussi", "# 4  un tiroir s'ouvre : il l'a", "#    promis à l'interface"],
      reponses: ["HACR", "H A C R", "H, A, C, R"],
      faux: [
        { t: "HCAR", non: "Détruis la rangée : les tiroirs sont toujours là, dans le couloir. Ils survivent : losange creux." },
        { t: "RACH", non: "« Est un » : c'est l'héritage. Une promesse à une interface, c'est la réalisation." }
      ],
      preuve: { lang: "python", dans: ["import re", "phrases = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"R\" if \"interface\" in p else \"C\" if \"disparaît\" in p else \"A\" if \"restent\" in p else \"H\" for p in phrases))"], sortie: "HACR" },
      indices: [
        "Pour les losanges, un seul test : détruis le tout, et regarde les parties.",
        "Elles survivent : creux. Elles disparaissent : plein.",
        "Une interface est un contrat. Celui qui le tient, on dit qu'il la réalise."
      ],
      reussite: "Mlle Pie s'est arrêtée à la troisième ligne. « L'autre aussi ? » dit-elle. Elle se tourne vers le guichet. Vers la chevelure.",
      trouve: "Losange creux : les parties survivent. Losange plein : elles disparaissent avec le tout."
    },
    {
      type: "toucher", code: true,
      recit: "Le broyeur ronronne. Tout le monde recule d'un pas : le monsieur à la chevelure, deux gardiens, un petit garçon, la directrice. « Prenons le vœu numéro 12, dit Maître Toujours. Au hasard. »",
      demande: "Que faut-il écrire, pour qu'il comprenne ?",
      montre: ["class Voeu", "class Effet", "@"],
      choix: [
        { t: "Voeu \"1\" o-- \"1..*\" Effet", non: "Losange creux : on broierait le papier, et la chevelure resterait. Épargne secoue la tête, très lentement." },
        { t: "Effet \"1\" *-- \"1..*\" Voeu", non: "Le losange va du côté du tout. Là, c'est une chevelure qui possède des vœux." },
        { t: "Voeu \"1\" *-- \"1..*\" Effet", oui: true }
      ],
      preuve: { lang: "uml", sortie: "le vœu 12 fait pousser une chevelure | ✓ (losange plein, côté Voeu)\nle vœu 12 fournit aussi la brosse | ✓ (losange plein, côté Voeu)\nun effet que personne n'a souhaité | ⛔ il faut 1 Voeu par Effet\non broie le vœu 12 | disparaît avec : Effet chevelure, Effet brosse", file: [
        { dit: "le vœu 12 fait pousser une chevelure", relie: ["Voeu 12", "Effet chevelure"] },
        { dit: "le vœu 12 fournit aussi la brosse", relie: ["Voeu 12", "Effet brosse"] },
        { dit: "un effet que personne n'a souhaité", sans: ["Effet miracle", "Voeu"], non: true },
        { dit: "on broie le vœu 12", detruit: "Voeu 12" }
      ] },
      indices: [
        "Le tout, c'est le vœu. Ses parties, c'est ce qu'il fait.",
        "Si le vœu disparaît, son effet n'a plus de raison d'être.",
        "Losange plein, du côté du tout."
      ],
      reussite: "Le monsieur porte la main à sa tête. « C'est le 12, le mien », dit-il d'une petite voix. La directrice débranche la prise. Elle le fait calmement, mais elle a couru.",
      trouve: "<code>*--</code> : composition. Le losange est du côté du tout, et détruire le tout détruit ses parties."
    },
    {
      type: "toucher", code: true,
      recit: "« Un vœu tout court, cela n'existe pas, dit Épargne. On souhaite pour soi, ou pour quelqu'un. » Les deux ont un texte, les deux se plient en quatre. Mais il faut toujours savoir lequel des deux c'est.",
      demande: "Quel trait manque ?",
      montre: ["abstract class Voeu {", "  # texte : String", "}", "class VoeuPourSoi", "class VoeuPourAutrui", "Voeu <|-- VoeuPourSoi", "@"],
      choix: [
        { t: "Voeu <|-- VoeuPourAutrui", oui: true },
        { t: "VoeuPourAutrui <|-- Voeu", non: "La pointe montre le plus général. Là, tous les vœux du monde seraient pour autrui. Ce serait beau." },
        { t: "Voeu *-- VoeuPourAutrui", non: "« Est composé de » ? Un vœu pour autrui n'est pas un morceau de vœu. C'en est un, tout entier." }
      ],
      preuve: { lang: "uml", sortie: "un vœu pour autrui est un vœu | ✓\nil a un texte, lui aussi | ✓ hérité de Voeu\nun vœu tout court | ⛔ Voeu est abstraite\nun vœu pour soi | ✓", file: [
        { dit: "un vœu pour autrui est un vœu", est: ["VoeuPourAutrui", "Voeu"] },
        { dit: "il a un texte, lui aussi", a: "VoeuPourAutrui.texte" },
        { dit: "un vœu tout court", cree: "Voeu", non: true },
        { dit: "un vœu pour soi", cree: "VoeuPourSoi" }
      ] },
      indices: [
        "Dis la phrase avec « est un ».",
        "La pointe touche la super-classe.",
        "Regarde la ligne du dessus, et change un seul mot."
      ],
      reussite: "« Et lesquels regrette-t-on ? » demande Mlle Pie. « Ceux qu'on écrit en colère, dit Épargne. En général, avant le soir. » Personne ne demande de qui elle parle.",
      trouve: "<code>Voeu &lt;|-- VoeuPourSoi</code> : « est un ». Une classe abstraite ne donne jamais d'objet à elle seule."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Blindé voudrait une seule consigne pour tout ce qui s'ouvre, les tiroirs comme la boîte à biscuits. Et quand on repeint une rangée, on la démonte : ses tiroirs attendent dans le couloir, en bon état.",
      demande: "<code>Tiroir</code> et <code>Boite</code> réalisent <code>Ouvrable</code>. Une <code>Rangee</code> regroupe au moins un tiroir, qui lui survit. Écris les trois traits.",
      montre: ["interface Ouvrable {", "  + ouvrir() : void", "}", "class Tiroir", "class Boite", "class Rangee", "@"],
      reponses: ["Ouvrable <|.. Tiroir\nOuvrable <|.. Boite\nRangee \"1\" o-- \"1..*\" Tiroir"],
      faux: [
        { t: "Ouvrable <|.. Tiroir\nOuvrable <|.. Boite\nRangee \"1\" *-- \"1..*\" Tiroir", non: "Losange plein : on repeint une rangée, et les tiroirs disparaissent avec leurs vœux. Et les chevelures." },
        { t: "Tiroir <|.. Ouvrable\nBoite <|.. Ouvrable\nRangee \"1\" o-- \"1..*\" Tiroir", non: "La pointe creuse va vers l'interface : c'est à elle qu'on promet." },
        { t: "Ouvrable <|.. Tiroir\nOuvrable <|.. Boite\nTiroir \"1\" o-- \"1..*\" Rangee", non: "Le losange est du côté du tout. Là, un tiroir contient des rangées. Il faudrait un très grand tiroir." }
      ],
      preuve: { lang: "uml", sortie: "un tiroir s'ouvre comme tout le reste | ✓ (il l'a promis)\nla boîte à biscuits aussi | ✓ (il l'a promis)\non fabrique un « ouvrable », tout nu | ⛔ une interface n'est qu'une promesse\nle tiroir 7 va dans la rangée 40 | ✓ (losange creux, côté Rangee)\nune rangée sans aucun tiroir | ⛔ il faut 1..* Tiroir par Rangee\non démonte la rangée 40 | disparaît seul ; reste : Tiroir 7", file: [
        { dit: "un tiroir s'ouvre comme tout le reste", est: ["Tiroir", "Ouvrable"] },
        { dit: "la boîte à biscuits aussi", est: ["Boite", "Ouvrable"] },
        { dit: "on fabrique un « ouvrable », tout nu", cree: "Ouvrable", non: true },
        { dit: "le tiroir 7 va dans la rangée 40", relie: ["Rangee 40", "Tiroir 7"] },
        { dit: "une rangée sans aucun tiroir", sans: ["Rangee 41", "Tiroir"], non: true },
        { dit: "on démonte la rangée 40", detruit: "Rangee 40" }
      ] },
      indices: [
        "La réalisation : une pointe creuse, et un trait pointillé.",
        "Elle ressemble à l'héritage, mais avec des points : <code>&lt;|..</code>",
        "Les tiroirs survivent : le losange est creux, et il touche la rangée."
      ],
      reussite: "On démonte la rangée 40, pour voir. Les tiroirs restent. Le monsieur recompte ses cheveux, et il s'en va très vite."
    }
  ],
  fin: "Maître Toujours remballe son broyeur. « Alors nous scellerons », dit-il. Un vœu scellé n'est pas détruit : il reste, avec tout ce qu'il fait. Seulement, plus personne ne peut le défaire. « Plus personne ? demande Tison. — Jamais », dit-il. On dirait que cela le repose.",
  acquis: "Tu sais choisir entre « est un », « regroupe » et « disparaît avec ».",
  suite: "« Assez de théorie, dit Blindé. Je veux une photo de la nuit dernière. — Une photo ? — Avec vos rectangles. Qui était là, à trois heures du matin, et relié à quoi. » C'est une bonne idée. Le plan va devoir tenir debout devant un vrai moment."
};

/* Jour 11 — « Il ne manque rien », épisode 11 : l'objet et son nom, les slots, un lien sans chiffre, le modèle a tort et pas la réalité.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "La photo de trois heures",
  decor: "voeux-photo",
  decorFin: "voeux-rectangle",
  avant: "Détruire un vœu, c'est détruire ce qu'il fait. Le sceller, c'est le garder pour toujours. Blindé, lui, veut une photo.",
  debut: "Samedi. En haut du mur, le plan des classes, bien propre. En dessous, on reconstitue la nuit de vendredi, à trois heures : de vraies gens, de vraies choses. Le tiroir 14 011 940, ouvert. Une bougie. Un tabouret. Un papier déplié. « Et qui le tient ? » demande Tison.",
  but: "Mettre le plan à l'épreuve d'un vrai moment.",
  etapes: [
    {
      type: "toucher",
      recit: "On cherche un nom pour chacun. <code>blinde : Gardien</code>. <code>t : Tiroir</code>. Il y avait aussi Norbert, un petit garçon, deux courants d'air, et ce tabouret. La banque en a quarante. Celui-là, on ne sait pas lequel c'était.",
      demande: "Comment le note-t-on, sur la photo ?",
      choix: [
        { t: "<code>Tabouret</code>", non: "Sans les deux points, c'est la classe : le tabouret en général, celui des philosophes. On ne peut pas monter dessus." },
        { t: "<code>Tabouret : ?</code>", non: "L'objet d'abord, sa classe ensuite. Et quand on ne connaît pas l'objet, on n'écrit rien, tout simplement." },
        { t: "<code>: Tabouret</code>", oui: true },
        { t: "<code>Tabouret 0..1</code>", non: "Pas de chiffre sur une photo. Il était là, ou il n'y était pas." }
      ],
      indices: [
        "La forme complète : le nom de l'objet, deux points, sa classe.",
        "On enlève ce qu'on ne sait pas, on garde le reste.",
        "Les deux points restent là, tout seuls devant."
      ],
      reussite: "Un objet anonyme : on sait ce qu'il est, on ne sait pas lequel. « Comme notre visiteur, dit Tison. — Non, dit la directrice. Lui, on ne sait même pas ce qu'il est. »",
      trouve: "<code>nom : Classe</code> ; et quand on ignore lequel, <code>: Classe</code>, tout court."
    },
    {
      type: "toucher", code: true,
      recit: "Le tiroir, maintenant. Sur une photo, on ne dit pas ce qu'il sait faire. On dit comment il est, à cette minute-là.",
      demande: "Que peut-on noter de lui, à trois heures ?",
      montre: ["class Tiroir {", "  - numero : Integer", "  - ouvert : Boolean", "  + ouvrir() : void", "}", "object \"t : Tiroir\" as t", "t : numero = 14011940", "@"],
      choix: [
        { t: "t : ouvert = true", oui: true },
        { t: "t : ouvrir() = true", non: "Pas d'opération sur une photo. Tous les tiroirs savent s'ouvrir : cela n'apprend rien sur celui-là." },
        { t: "t : bruit = \"hiiii\"", non: "Tout le monde l'a entendu. Mais dans la classe, aucune case ne l'attend." }
      ],
      preuve: { lang: "uml", sortie: "t : Tiroir | ✓ numero = 14011940, ouvert = true", file: [{ verifie: true }] },
      indices: [
        "Un slot : un attribut, un signe égal, une valeur.",
        "L'attribut doit exister dans la classe.",
        "Il y en a deux dans la classe. Le premier est déjà rempli."
      ],
      reussite: "Le tiroir tient debout : numéro, ouvert. « Il fait quand même <em>hiiii</em> », dit Norbert, qui y tient. On le note dans la marge, au crayon.",
      trouve: "Un slot : <code>attribut = valeur</code>. Jamais d'opération sur un objet."
    },
    {
      type: "toucher", code: true,
      recit: "Et la lumière ? « Une lanterne par gardien, un gardien par lanterne », dit le plan. Sauf que cette nuit-là, Norbert avait oublié la sienne. Ils étaient deux, serrés sous la même. La photo refuse.",
      demande: "On garde la photo. Que devient le trait du plan ?",
      montre: ["class Gardien", "class Lanterne", "@", "object \"blinde : Gardien\" as b", "object \"norbert : Gardien\" as n", "object \": Lanterne\" as l", "b -- l", "n -- l"],
      choix: [
        { t: "Gardien \"1\" -- \"1\" Lanterne", non: "C'est l'ancien. Il dit qu'ils ne peuvent pas être deux dessous. Ils y étaient." },
        { t: "Gardien \"1..2\" -- \"1\" Lanterne", oui: true },
        { t: "Gardien \"1\" -- \"1..2\" Lanterne", non: "Deux lanternes pour un gardien ? Compte de l'autre côté." }
      ],
      preuve: { lang: "uml", sortie: "blinde : Gardien | ✓\nnorbert : Gardien | ✓\n: Lanterne | ✓", file: [{ verifie: true }] },
      indices: [
        "Quand un vrai moment ne rentre pas, c'est le plan qu'on corrige.",
        "Combien de gardiens, pour une lanterne ?",
        "Ce nombre-là va contre <code>Gardien</code>."
      ],
      reussite: "Blindé hésite. « Donc, si la nuit et le plan ne sont pas d'accord… — C'est la nuit qui a raison. » Il s'assied. On vient de lui retirer quelque chose, et de lui donner quelque chose d'autre.",
      trouve: "Quand un cas réel ne rentre pas dans le modèle, ce n'est jamais la réalité qui a tort."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste le papier, au milieu, déplié. Quelqu'un le tenait. Sur le plan, aucune classe pour lui. Alors on en ajoute une, faute de mieux : <code>Visiteur</code>. On ne sait pas son nom. On sait sa taille : un mètre dix.",
      demande: "Ajoute sur la photo ce visiteur sans nom, sa taille en centimètres, et son lien avec <code>v</code>.",
      montre: ["class Voeu", "class Visiteur {", "  - taille : Integer", "}", "Visiteur \"1\" -- \"0..*\" Voeu : lit >", "object \"v : Voeu\" as v", "@"],
      reponses: ["object \": Visiteur\" as x\nx : taille = 110\nx -- v"],
      faux: [
        { t: "object \"Visiteur\" as x\nx : taille = 110\nx -- v", non: "Sans les deux points, c'est un objet qui s'appelle Visiteur. On ne sait plus de quelle classe il est." },
        { t: "object \": Visiteur\" as x\nx : taille = 110\nx \"1\" -- \"1\" v", non: "Un lien ne porte jamais de chiffre. Ils sont reliés, voilà tout." },
        { t: "object \": Visiteur\" as x\nx : taille = 110", non: "Et le papier ? Il flotte. Il faut un lien entre les deux." },
        { t: "object \": Visiteur\" as x\nx -- v", non: "Il manque le peu qu'on sait de lui." }
      ],
      preuve: { lang: "uml", sortie: "v : Voeu | ✓\n: Visiteur | ✓ taille = 110", file: [{ verifie: true }] },
      indices: [
        "Trois lignes : l'objet, son slot, son lien.",
        "L'objet s'écrit comme <code>v</code>, mais avec rien devant les deux points.",
        "Pour le lien, un trait simple, sans chiffre, entre les deux petits noms."
      ],
      reussite: "La photo tient. Tous les rectangles ont un nom, sauf un. « Un deux-points, et rien devant », dit la directrice. Elle a posé le doigt dessus, sans appuyer."
    }
  ],
  fin: "Le soir, elle reste devant le mur, son manteau sur le bras. « Le pauvre petit, dit-elle. — Pourquoi, petit ? demande Tison. — Un mètre dix. » Elle éteint. Puis elle rallume la lampe du comptoir. « Une habitude », dit-elle.",
  acquis: "Tu sais mettre un modèle à l'épreuve d'un cas réel.",
  suite: "Il faudrait savoir depuis quand il vient. « Depuis que je compte, dit Mlle Pie. Et avant, dans l'ancien registre. — Où est-il ? — Aux Archives. — On peut y aller ? » Elle fait claquer son bec. « <em>Moi</em>, je peux. Et je ne le répète à personne. »"
};

/* Leçon 17 — « Ça vient d'en haut », épisode 17 : la recette de chaque cas particulier, une réflexive N:M, les trois stratégies de l'héritage.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "Rien que des cas particuliers",
  decor: "cases-file",
  decorFin: "cases-seuil",
  avant: "La vieille dame est entrée. Son petit arbre a retrouvé un rond plus clair, sur l'appui de la fenêtre.",
  debut: "Vendredi. On fait entrer la file, un par un, et l'on traduit tout le monde. « Suivant ! » Seulement, voilà. « Moi, je suis fait d'autres golems », dit un golem. « Moi, je suis trois », dit une dame, sous trois chapeaux. M. Point tient la porte. « Des cas particuliers, dit-il. Il n'y a que cela. Point. »",
  but: "Trouver une table pour ceux qui ne ressemblent à personne.",
  etapes: [
    {
      type: "ecrire",
      recit: "La vieille dame distribue les recettes, comme des cartes. Elle les connaît par cœur. « Il y en a quatre, dit-elle. Après, on n'est plus jamais surpris. Enfin, si. Mais on sait quoi faire. »",
      demande: "Quelle recette ? A, clé composite ; B, clé vers sa propre table ; C, table à trois clés ; D, table qui relie l'entité à elle-même.",
      montre: ["# 1  un golem, fait d'autres", "#    golems, qui servent aussi", "#    dans d'autres encore", "# 2  l'œuf 1 du nid 4", "# 3  une sorcière, une potion", "#    et un mage, dans une vente", "# 4  un chef et ses subordonnés"],
      reponses: ["DACB", "D A C B", "D, A, C, B"],
      faux: [
        { t: "BACB", non: "Un petit golem sert dans plusieurs grands : une seule clé n'y suffit pas." },
        { t: "DACD", non: "Un subordonné n'a qu'un chef. Une clé vers sa propre table suffit bien." }
      ],
      preuve: { lang: "python", dans: ["import re", "def recette(cas):", "    noms = re.findall(r\"\\b(golem|œuf|nid|sorcière|potion|mage|chef|subordonné)s?\\b\", cas)", "    if \"nid\" in noms: return \"A\"", "    if len(set(noms)) == 3: return \"C\"", "    return \"D\" if \"aussi\" in cas else \"B\"", "print(\"\".join(recette(c) for c in re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]))"], sortie: "DACB" },
      indices: [
        "Entité faible : la clé de la forte, plus son numéro à elle.",
        "Trois acteurs, trois clés.",
        "Restent les deux réflexives. Laquelle est « plusieurs à plusieurs » ?"
      ],
      reussite: "« Vous étiez dans quel service, avant ? » demande la Poule. « Ici », dit la vieille dame. Tout le monde rit poliment. Personne n'a compris, et elle distribue une nouvelle carte.",
      trouve: "Faible : clé composite. Ternaire : trois clés. Réflexive : 1:N, une clé ; N:M, une table."
    },
    {
      type: "toucher",
      recit: "Trolls, fées, dragons. « Une table mère et ses filles, dis-tu. — Et pourquoi pas une seule grande table ? » demande le Centaure. On essaie. Barbe, baguette, température, tout y est. Elle fait trois mètres.",
      demande: "Quel est l'ennui, avec cette stratégie A ?",
      choix: [
        { t: "Le nom y est recopié trois fois", non: "Cela, c'est la C : des filles sans mère, qui recopient toutes le commun." },
        { t: "Elle est presque vide : un troll n'a pas de baguette", oui: true },
        { t: "On ne sait plus que ce sont des créatures", non: "Si, elles sont toutes dans la même table. C'est même ce qu'elle a de bien." },
        { t: "Il faut deux clés pour s'y retrouver", non: "Une seule suffit : le billet." }
      ],
      indices: [
        "Lis la ligne d'un troll, colonne par colonne.",
        "Barbe : rousse. Baguette : … Température : …",
        "Ce n'est pas faux. C'est du gaspillage."
      ],
      reussite: "Sur la ligne de Gaspard, une barbe, et puis plus rien, jusqu'au bout du couloir. Il en est un peu triste. On garde la mère et ses filles. « On se sent moins seul », dit-il.",
      trouve: "A : une table, des cases vides. B : mère et filles. C : filles seules, commun recopié."
    },
    {
      type: "toucher", code: true,
      recit: "Le golem se dévisse un bras. « Celui-ci, c'est Caillou. Il sert aussi chez mon cousin. » On essaie d'abord avec une clé, dans <code>GOLEM</code> : chacun y note le grand dont il fait partie. Caillou lève la main. Celle qu'il est.",
      demande: "Que faut-il dans la table d'à côté, pour qu'un petit serve dans plusieurs grands ?",
      montre: ["GOLEM( #idGolem, nom )", "COMPOSER( @, nombre )"],
      choix: [
        { t: "#idPartie -> GOLEM, idTout", non: "Un petit golem, un seul grand. Le cousin perd un bras." },
        { t: "#idTout -> GOLEM, idPartie", non: "Un grand golem, un seul morceau. Cela existe : on appelle cela un caillou." },
        { t: "#idTout -> GOLEM, #idPartie -> GOLEM", oui: true }
      ],
      preuve: { lang: "merise", file: [
        { dit: "le golem 1, Grand", dans: "GOLEM", idGolem: 1, nom: "Grand" },
        { dit: "le golem 2, son cousin", dans: "GOLEM", idGolem: 2, nom: "Cousin" },
        { dit: "le golem 3, Caillou", dans: "GOLEM", idGolem: 3, nom: "Caillou" },
        { dit: "le golem 4, Gravier", dans: "GOLEM", idGolem: 4, nom: "Gravier" },
        { dit: "dans Grand, quatre Cailloux", dans: "COMPOSER", idTout: 1, idPartie: 3, nombre: 4 },
        { dit: "dans Grand, onze Graviers", dans: "COMPOSER", idTout: 1, idPartie: 4, nombre: 11 },
        { dit: "dans le cousin, un Caillou", dans: "COMPOSER", idTout: 2, idPartie: 3, nombre: 1 },
        { dit: "dans Grand, un morceau n° 99", dans: "COMPOSER", idTout: 1, idPartie: 99, nombre: 1, non: true }
      ] },
      indices: [
        "Deux colonnes, qui montrent la même table.",
        "Deux noms différents : chacun son rôle.",
        "Aucune des deux ne suffit seule à la clé."
      ],
      reussite: "Le golem se lit lui-même, de la tête aux pieds. « Quatre Cailloux, onze Graviers. » Il soupire, et il en tombe un peu de poussière. « J'avais toujours peur d'en avoir perdu un en route. »",
      trouve: "Réflexive N:M : une table entre l'entité et elle-même. Deux clés, deux rôles."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Restent les hiboux. Ils ne parlent pas, ils s'écrivent. Un message peut répondre à un autre message, ou ouvrir la conversation. Il a toujours un auteur. Il y en a soixante mille. Ils se plaignent surtout de la lumière.",
      demande: "Ajoute <code>MESSAGE</code> : <code>idMessage</code>, <code>texte</code>, puis deux clés étrangères : <code>billet</code>, son auteur, et <code>idParent</code>, le message auquel il répond. Précise ce qui peut rester vide.",
      montre: ["CREATURE( #billet, nom )", "@"],
      reponses: ["MESSAGE( #idMessage, texte, #billet -> CREATURE, #idParent -> MESSAGE NULL )", "MESSAGE( #idMessage, texte, #billet, #idParent )\nbillet -> CREATURE, idParent -> MESSAGE NULL", "MESSAGE( #idMessage, texte, #billet -> CREATURE NOT NULL, #idParent -> MESSAGE NULL )"],
      faux: [
        { t: "MESSAGE( #idMessage, texte, #billet -> CREATURE, #idParent -> MESSAGE )", non: "Le tout premier message ne répond à personne. Personne ne pourra donc commencer." },
        { t: "MESSAGE( #idMessage, texte, #billet -> CREATURE NULL, #idParent -> MESSAGE NULL )", non: "Un message sans auteur. Il y en a un qui se plaint très fort, et l'on ne sait pas qui." },
        { t: "MESSAGE( #idMessage, texte, #billet -> CREATURE )", non: "Ils se répondent. Où est écrit à quoi ?" }
      ],
      preuve: { lang: "merise", file: [
        { dit: "billet 60, Duc", dans: "CREATURE", billet: 60, nom: "Duc" },
        { dit: "message 1 : « Trop de lumière », de Duc", dans: "MESSAGE", idMessage: 1, texte: "Trop de lumière", billet: 60, idParent: null },
        { dit: "message 2 : « C'est vrai », répond au 1", dans: "MESSAGE", idMessage: 2, texte: "C'est vrai", billet: 60, idParent: 1 },
        { dit: "message 3, sans auteur", dans: "MESSAGE", idMessage: 3, texte: "Chut", billet: null, idParent: 1, non: true },
        { dit: "message 5, d'un inconnu, billet 777", dans: "MESSAGE", idMessage: 5, texte: "Hou", billet: 777, idParent: 1, non: true },
        { dit: "message 4, qui répond au 900", dans: "MESSAGE", idMessage: 4, texte: "Moi aussi", billet: 60, idParent: 900, non: true }
      ] },
      indices: [
        "Un message répond à <em>un</em> message : une réflexive 1:N. Une clé suffit.",
        "Elle montre la table où elle se trouve.",
        "Laquelle des deux clés a le droit d'être vide ?"
      ],
      reussite: "Soixante mille messages se rangent, chacun sous celui auquel il répond. Tout en haut, il y en a un seul, sans parent. Il date d'il y a trente ans. « Il y a quelqu'un ? »"
    }
  ],
  fin: "Le soir, la file est vide. Quatre cent douze fiches, toutes justes. Et quatre cent douze créatures, qui sont ressorties. « C'est drôle, dit Autre, sur le seuil. Maintenant, vous savez tout de nous. » Elle tend la main dehors. « Et il pleut pareil. »",
  acquis: "Tu sais traduire l'entité faible, la ternaire, les deux réflexives et l'héritage.",
  suite: "M. Point range les fiches dans une boîte noire. « Elles sont complètes, dit-il. Ce sera plus simple. — Plus simple pour quoi ? — Pour tout effacer d'un seul coup. Mardi, minuit. Point. » Il caresse son tampon. Il n'a pas l'air content."
};

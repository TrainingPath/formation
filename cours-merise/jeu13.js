/* Leçon 13 — « Ça vient d'en haut », épisode 13 : la sur-entité, ce qui est commun et ce qui ne l'est pas, X et T, la table mère et ses filles.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "Ça dépend des nuits",
  decor: "cases-loup",
  decorFin: "cases-peinture",
  avant: "On a retrouvé l'œuf. Des pétales tombent dans l'escalier, sans aucun arbre. Et Autre, billet 412, monte avec nous.",
  debut: "Lundi de Pâques. Douzième étage, l'état civil. Sur la porte : HOMME, ou LOUP. L'employé est un loup-garou. « Ça dépend des nuits », soupire-t-il. Devant lui, Autre. Sept ans, née dans la file. Des écailles, quelques plumes. Elle attend qu'on lui dise ce qu'elle est.",
  but: "Réunir ce qui est commun, sans oublier personne.",
  etapes: [
    {
      type: "toucher",
      recit: "Trois formulaires, de trois couleurs : <code>TROLL( nom, ville, barbe )</code>, <code>FEE( nom, ville, baguette )</code>, <code>DRAGON( nom, ville, temperature )</code>. Quand il faut ajouter la date d'arrivée, il le fait trois fois. Il en oublie toujours un.",
      demande: "Que fait-on de ce que les trois ont en commun ?",
      choix: [
        { t: "On le range une fois, dans une entité <code>CREATURE</code>, au-dessus des trois", oui: true },
        { t: "On le recopie avec plus de soin", non: "Il a déjà du mal avec ses griffes. Un soir sur vingt-huit, il mange le formulaire." },
        { t: "On met tout dans <code>TROLL</code>, c'est le plus solide", non: "Une fée est donc un troll. Va le lui dire." },
        { t: "On supprime le nom", non: "Et on les appelle comment ? « Hé » ?" }
      ],
      indices: [
        "Un troll, une fée, un dragon : quel mot les dit tous ?",
        "Le nom et la ville ne sont écrits qu'à un seul endroit.",
        "Chacun garde en dessous ce qui n'est qu'à lui."
      ],
      reussite: "En haut, le nom et la ville. En dessous, à chacun sa barbe, sa baguette ou sa fièvre. « Un troll <em>est une</em> créature », lit Autre, avec le doigt. Elle apprend vite.",
      trouve: "Généralisation : le commun dans la sur-entité, le reste dans chaque sous-entité."
    },
    {
      type: "ecrire",
      recit: "Il a renversé la boîte des étiquettes. Il faut tout recoller. Autre les ramasse une par une, et te les tend, très sérieuse.",
      demande: "Où va chaque propriété ? C pour <code>CREATURE</code>, T pour <code>TROLL</code>, F pour <code>FEE</code>, D pour <code>DRAGON</code>.",
      montre: ["# 1  la date d'arrivée", "# 2  la longueur de la barbe", "# 3  la température du souffle", "# 4  le nom", "# 5  le bois de la baguette"],
      reponses: ["CTDCF", "C T D C F", "C, T, D, C, F"],
      faux: [
        { t: "TTDTF", non: "Les fées aussi sont arrivées un jour. Et elles ont un nom. Souvent très long." },
        { t: "CTDFF", non: "Le nom, tout le monde en a un. Même Autre." }
      ],
      preuve: { lang: "python", dans: ["import re", "siennes = {\"barbe\": \"T\", \"souffle\": \"D\", \"baguette\": \"F\"}", "etiquettes = re.findall(r\"# \\d  (.+)\", \"\"\"", "@", "\"\"\")", "print(\"\".join(next((l for mot, l in siennes.items() if mot in e), \"C\") for e in etiquettes))"], sortie: "CTDCF" },
      indices: [
        "Pour chaque étiquette : est-ce vrai de tout le monde ?",
        "Si oui, elle monte.",
        "Une fée n'a pas de barbe. Un troll n'a pas de baguette. On a vérifié."
      ],
      reussite: "Ce qui est collé en haut, on en hérite : un troll a un nom sans qu'on le lui réécrive. « Alors moi aussi, j'hérite ? » demande Autre. « De quoi ? — De ce qui est en haut. » Oui.",
      trouve: "On lit « est un » : ce qui est dans la sur-entité vaut pour toutes les sous-entités."
    },
    {
      type: "toucher",
      recit: "En haut du modèle, deux lettres : <code>X,T</code>. Exactement une sous-entité. Ni zéro, ni deux. Or le Loup-garou est un humain <em>et</em> un loup. Et Autre n'est rien de ce qui est écrit.",
      demande: "Que faut-il corriger ?",
      choix: [
        { t: "Le Loup-garou : qu'il choisisse, une bonne fois", non: "Il a choisi, un jour. Cela a tenu jusqu'à la pleine lune." },
        { t: "Autre : qu'elle coche quelque chose, au hasard", non: "Troll ? Fée ? Elle regarde ses plumes, puis ses écailles. Sa lèvre tremble un peu." },
        { t: "Le X seulement", non: "Le Loup-garou respire. Et elle ?" },
        { t: "Le X et le T : on les enlève tous les deux", oui: true }
      ],
      indices: [
        "X interdit d'être deux choses. Qui est deux choses ?",
        "T oblige à être quelque chose de la liste. Qui n'est pas sur la liste ?",
        "Un modèle décrit les gens. Pas l'inverse."
      ],
      reussite: "Le Loup-garou pose son stylo. « On m'a toujours dit que je remplissais mal. » Tu barres les deux lettres. « Ce n'est pas vous, dis-tu. C'est la case qui est mal faite. » Autre te regarde.",
      trouve: "X : au plus une. T : au moins une. On interroge le métier, et c'est le modèle qu'on corrige."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Pour plus bas, on prépare les tables. Une mère, avec le commun. Et une fille par sous-entité, qui ne garde que le sien. La mère et la fille portent le même numéro : c'est à cela qu'on les reconnaît.",
      demande: "Ajoute la table fille <code>FEE</code> : sa clé <code>billet</code>, avec la flèche vers sa mère, puis <code>baguette</code>.",
      montre: ["CREATURE( #billet, nom, ville )", "@"],
      reponses: ["FEE( #billet -> CREATURE, baguette )", "FEE( #billet, baguette )\nbillet -> CREATURE"],
      faux: [
        { t: "FEE( #billet -> CREATURE, nom, ville, baguette )", non: "Le nom et la ville sont déjà chez la mère. Une donnée, un seul endroit." },
        { t: "FEE( #idFee, baguette )", non: "Un autre numéro : la mère et la fille passeraient l'une devant l'autre sans se reconnaître." },
        { t: "FEE( #billet, baguette )", non: "Le bon numéro, mais pas de flèche. Une fée qui n'est pas une créature passerait. C'est louche." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "billet 31, Pistache, de Vaux", dans: "CREATURE", billet: 31, nom: "Pistache", ville: "Vaux" },
        { dit: "billet 7, Gaspard, de Bise", dans: "CREATURE", billet: 7, nom: "Gaspard", ville: "Bise" },
        { dit: "billet 412, Autre, de la file", dans: "CREATURE", billet: 412, nom: "Autre", ville: "la file" },
        { dit: "la 31 est une fée, baguette en noisetier", dans: "FEE", billet: 31, baguette: "noisetier" },
        { dit: "la 31, une seconde fois, baguette en houx", dans: "FEE", billet: 31, baguette: "houx", non: true },
        { dit: "une fée au billet 99, inconnu", dans: "FEE", billet: 99, baguette: "chêne", non: true },
        { dit: "le nom, recopié chez les fées", dans: "FEE", billet: 7, nom: "Gaspard", baguette: "?", non: true }
      ] },
      indices: [
        "La clé de la fille, c'est celle de la mère.",
        "Elle montre la mère : <code>-></code>.",
        "Après elle, une seule propriété."
      ],
      reussite: "Billet 412 : une ligne chez la mère, et aucune chez les filles. « C'est permis ? — C'est permis. » Autre relit, avec le doigt. « Je suis une créature. » Elle le dit trois fois, pour l'entendre."
    }
  ],
  fin: "Le Loup-garou décroche le panneau de sa porte. Dessous, la peinture est plus claire. On devine une autre inscription, plus ancienne, d'une écriture ronde. <em>Entrez, on verra bien.</em> Il reste devant, un long moment. « Elle était là avant moi », dit-il.",
  acquis: "Tu sais mettre le commun en haut, le particulier en bas, et ne forcer personne à choisir.",
  suite: "Il ne reste qu'un étage. Au treizième, une seule porte, noire. Elle s'ouvre avant qu'on ait frappé. Un petit monsieur, tout rond, tout noir, très poli. « Monsieur Point. Du Sans-Suite. » Il regarde Autre. « La 412. C'est la dernière. Point. »"
};

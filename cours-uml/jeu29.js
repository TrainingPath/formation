/* Jour 29 — « Il ne manque rien », épisode 29 : un minimum à zéro, le ventilateur et l'abîme, une association directe, défaire une ternaire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Un papier en l'air",
  decor: "voeux-chiffre",
  decorFin: "voeux-escalier",
  avant: "Le papier est parti en l'air, au-dessus d'une fente trop haute. Et Désiré courait déjà.",
  debut: "Mercredi. Mlle Pie a passé la nuit devant le plan du jour 9. <em>Un vœu est dans un tiroir, toujours.</em> C'est elle qui l'avait dit. Tout le monde était d'accord. On a ouvert quatorze millions de tiroirs parce qu'un petit chiffre était faux.",
  but: "Trouver où le plan empêchait de poser la question.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Un seul signe à changer. Elle veut le faire elle-même, et sa plume tremble un peu. Un vœu est dans un tiroir, ou il n'y est pas. Cela peut arriver.",
      demande: "Que devient le trait ?",
      montre: ["class Tiroir", "class Voeu", "@"],
      choix: [
        { t: "Tiroir \"1\" -- \"0..1\" Voeu", non: "C'est l'ancien. Il dit que son vœu à lui n'existe pas. On l'a cru pendant trois semaines." },
        { t: "Tiroir \"0..1\" -- \"0..1\" Voeu", oui: true },
        { t: "Tiroir \"0..*\" -- \"0..1\" Voeu", non: "Dans plusieurs tiroirs à la fois ? Il n'y a qu'un papier." }
      ],
      preuve: { lang: "uml", file: [
        { dit: "un vœu dans le tiroir 7", relie: ["Tiroir 7", "Voeu a"] },
        { dit: "le même vœu, dans le tiroir 8", relie: ["Tiroir 8", "Voeu a"], non: true },
        { dit: "un vœu qui n'est dans aucun tiroir", sans: ["Voeu d", "Tiroir"] }
      ] },
      indices: [
        "Le nombre à changer compte les tiroirs d'un vœu.",
        "Au plus un, cela reste vrai. C'est le minimum qui était faux.",
        "Les deux bouts vont se ressembler."
      ],
      reussite: "Blindé ressort la page qu'il avait corrigée, le jour 14. Il gomme le 7. <em>Désiré, sept ans. Tiroir : aucun.</em> « C'était écrit, dit-il. C'est nous qui ne voulions pas. »",
      trouve: "Un minimum à 1 affirme : toujours. Un seul contre-exemple, et c'est 0."
    },
    {
      type: "ecrire",
      recit: "Un plan peut être juste, et ne pas savoir répondre. Il y a deux pièges pour cela. Au ventilateur, le chemin part dans tous les sens. À l'abîme, il s'arrête au bord.",
      demande: "V : le ventilateur. A : l'abîme.",
      montre: ["# 1  un minimum à 0, au milieu", "#    du chemin", "# 2  deux « 1 vers plusieurs »", "#    partent du même point", "# 3  douze réponses possibles", "# 4  le chemin est coupé"],
      reponses: ["AVVA", "A V V A", "A, V, V, A"],
      faux: [
        { t: "VAVA", non: "Zéro au milieu : pour certains, il n'y a pas de pont. C'est un trou, pas un courant d'air." },
        { t: "AVAA", non: "Douze réponses, c'est trop. On ne tombe pas : on hésite." }
      ],
      preuve: { lang: "python", dans: ["import re", "signes = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"A\" if re.search(\"minimum|coupé\", s) else \"V\" for s in signes))"], sortie: "AVVA" },
      indices: [
        "L'un donne trop de réponses, l'autre n'en donne pas.",
        "Un éventail s'ouvre à partir d'un point.",
        "Un abîme, c'est quand il manque un morceau de chemin."
      ],
      reussite: "Le vœu de Désiré était dans l'abîme : pas de tiroir, donc pas de chemin. On a cherché au bout d'un pont qui n'existait pas. « Et le remède ? » Le même pour les deux.",
      trouve: "Ventilateur : ambigu. Abîme : coupé. Remède : une association directe."
    },
    {
      type: "toucher", code: true,
      recit: "« Qui l'a ramassé ? » Le 26 mai 1968 était un dimanche, la banque était pleine. Le papier était là. Les gens aussi. Mais le plan passe par la banque, et la banque est à tout le monde.",
      demande: "Quel trait permet de répondre ?",
      montre: ["class Banque", "class Personne", "class Papier", "Banque \"1\" -- \"0..*\" Personne", "Banque \"1\" -- \"0..*\" Papier", "@"],
      choix: [
        { t: "Personne \"0..1\" -- \"0..*\" Papier : ramasse >", oui: true },
        { t: "Personne \"0..*\" -- \"0..*\" Banque : visite >", non: "Elles sont venues, on le savait. Mais laquelle s'est baissée ? Le ventilateur tourne toujours." },
        { t: "Papier \"0..1\" -- \"0..1\" Papier : suivant >", non: "Des papiers reliés à des papiers. C'est joli, mais aucune main n'y touche." }
      ],
      preuve: { lang: "uml", sortie: "Abel était à la banque | ✓\nRose était à la banque | ✓\nle papier y était aussi | ✓\nRose s'est baissée | ✓\nqui a ce papier ? | ✓ Personne Rose", file: [
        { dit: "Abel était à la banque", relie: ["Banque b", "Personne Abel"] },
        { dit: "Rose était à la banque", relie: ["Banque b", "Personne Rose"] },
        { dit: "le papier y était aussi", relie: ["Banque b", "Papier p"] },
        { dit: "Rose s'est baissée", relie: ["Personne Rose", "Papier p"], par: "ramasse" },
        { dit: "qui a ce papier ?", mene: ["Papier p", "Personne"] }
      ] },
      indices: [
        "Deux traits partent de la banque : le chemin s'éventaille.",
        "Il faut relier directement les deux classes de la question.",
        "Et le verbe, c'est ce que quelqu'un a fait, ce jour-là, en se penchant."
      ],
      reussite: "Un trait direct, et la question a une réponse. Il ne reste plus qu'à la connaître, pour de vrai. Tout le monde regarde le carrelage, comme s'il allait parler.",
      trouve: "Une question entre deux classes ? Un trait entre ces deux classes."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un ramassage réunit trois choses : un papier, une personne, un jour. On avait dessiné un grand losange. Mais un papier perdu n'est ramassé qu'une fois : une borne vaut 1. Il faut défaire le losange.",
      demande: "Fais-en la classe <code>Ramassage</code>, et relie-la aux trois. Un papier a au plus un ramassage. Une personne et un jour, autant qu'on veut.",
      montre: ["class Papier", "class Personne", "class Jour", "class Ramassage", "@"],
      reponses: ["Papier \"1\" -- \"0..1\" Ramassage\nPersonne \"1\" -- \"0..*\" Ramassage\nJour \"1\" -- \"0..*\" Ramassage"],
      faux: [
        { t: "Papier \"1\" -- \"0..*\" Ramassage\nPersonne \"1\" -- \"0..*\" Ramassage\nJour \"1\" -- \"0..*\" Ramassage", non: "Le même papier ramassé dix fois ? On ne saurait plus qui l'a, à la fin." },
        { t: "Papier \"1\" -- \"0..1\" Ramassage\nPersonne \"0..*\" -- \"1\" Ramassage\nJour \"1\" -- \"0..*\" Ramassage", non: "Les nombres de la personne sont du mauvais côté : tout le monde s'est baissé en même temps. Aïe." },
        { t: "Papier \"1\" -- \"0..1\" Ramassage\nPersonne \"1\" -- \"0..*\" Ramassage", non: "Et quand ? Il manque le jour. C'est lui qu'on va chercher en premier, dans le registre." }
      ],
      preuve: { lang: "uml", sortie: "le papier p est ramassé | ✓\npar Rose | ✓\nun dimanche | ✓\net par Abel, en même temps | ⛔ pas plus de 1 Personne par Ramassage\nle papier p, encore une fois | ⛔ pas plus de 0..1 Ramassage par Papier\npour un ramassage, combien de papiers ? | 1\ncombien de personnes ? | 1\ncombien de jours ? | 1\npour un papier, combien de ramassages ? | 0..1\npour une personne ? | 0..*\npour un jour ? | 0..*\nqui a le papier p ? | ✓ Personne Rose", file: [
        { dit: "le papier p est ramassé", relie: ["Papier p", "Ramassage r"] },
        { dit: "par Rose", relie: ["Personne Rose", "Ramassage r"] },
        { dit: "un dimanche", relie: ["Jour dimanche", "Ramassage r"] },
        { dit: "et par Abel, en même temps", relie: ["Personne Abel", "Ramassage r"], non: true },
        { dit: "le papier p, encore une fois", relie: ["Papier p", "Ramassage s"], non: true },
        { dit: "pour un ramassage, combien de papiers ?", combien: ["Ramassage", "Papier"] },
        { dit: "combien de personnes ?", combien: ["Ramassage", "Personne"] },
        { dit: "combien de jours ?", combien: ["Ramassage", "Jour"] },
        { dit: "pour un papier, combien de ramassages ?", combien: ["Papier", "Ramassage"] },
        { dit: "pour une personne ?", combien: ["Personne", "Ramassage"] },
        { dit: "pour un jour ?", combien: ["Jour", "Ramassage"] },
        { dit: "qui a le papier p ?", mene: ["Papier p", "Personne"] }
      ] },
      indices: [
        "Trois lignes, trois traits simples, et <code>Ramassage</code> à un bout de chacun.",
        "Un ramassage, c'est exactement un papier, une personne, un jour : trois fois 1, de l'autre côté.",
        "Côté <code>Ramassage</code> : zéro ou un pour le papier, une étoile pour les deux autres."
      ],
      reussite: "« Un registre des ramassages, dit Mlle Pie lentement. Mais nous en avons un. Depuis toujours. Blindé l'a même apporté, un dimanche. » C'est celui des parapluies perdus."
    }
  ],
  fin: "On l'ouvre à 1968. Des parapluies, un gant, un dentier. Et au 26 mai, seize heures dix : <em>un papier plié, par terre, devant le comptoir. Ramassé par une toute petite fille. Elle dit que c'est à elle. Elle ne veut pas le rendre.</em>",
  acquis: "Tu sais repérer un ventilateur, un abîme, et une ternaire à défaire.",
  suite: "Le crayon de Désiré est tombé. Il a compris. Il court vers l'escalier, vers les bureaux. On lève la tête pour le suivre, et l'on n'aurait pas dû : l'œil glisse, et il n'y a plus qu'un escalier. C'est Pot-de-Colle qui a son vœu. Mais où est-elle, aujourd'hui ?"
};

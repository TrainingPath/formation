/* Jour 3 — « Il ne manque rien », épisode 3 : un acteur est un rôle, principal ou secondaire, la généralisation, l'acteur qu'on oublie.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Tous ceux qui entrent",
  decor: "voeux-hall",
  decorFin: "voeux-dessous",
  avant: "Un crayon, quatorze plans à refaire, et des gardiens qui n'ont rien à signaler.",
  debut: "Vendredi. Blindé a fini sa liste. Elle va du comptoir à la porte. « Abel, qui vient le mardi. Aglaé, qui vient avec Abel. L'autre Aglaé… » Tu poses ton crayon. Dans dix ans, Abel sera parti, et ton plan sera faux. On ne dessine pas des gens. On dessine des rôles.",
  but: "Dire qui se sert de la banque, et pour quoi faire.",
  etapes: [
    {
      type: "toucher",
      recit: "Par la vitre du bureau, on voit le hall. Aglaé, un huissier, un petit garçon, l'autre Aglaé. « Tu vas tous les dessiner ? » demande Tison. Non. Un seul bonhomme suffira, pour tous ceux qui viennent faire la même chose.",
      demande: "Lequel est un acteur ?",
      choix: [
        { t: "<code>Aglae</code>", non: "Laquelle ? Et le jour où elle déménage ? C'est une personne, pas un rôle." },
        { t: "<code>Tiroir</code>", non: "Il est dans la banque. Un acteur est toujours dehors." },
        { t: "<code>Client</code>", oui: true },
        { t: "<code>Deposer un voeu</code>", non: "Ça, c'est ce qu'on vient faire. Le nom d'un cas d'utilisation, pas de quelqu'un." }
      ],
      indices: [
        "Un acteur est un rôle, joué par quelqu'un d'extérieur au système.",
        "Le plan doit rester vrai quand Abel aura changé de banque.",
        "Le nom qu'on donne à n'importe qui, dès qu'il passe la porte."
      ],
      reussite: "Un rond, quatre traits, et un mot dessous. Les deux Aglaé sont très émues. « C'est tout à fait nous », disent-elles.",
      trouve: "Un acteur est un rôle, à l'extérieur du système. Jamais un nom propre."
    },
    {
      type: "ecrire",
      recit: "Quand on dépose un vœu, on ne le fait pas tout à fait seul. Il y a celui qui vient demander. Et il y a tous ceux que la banque va chercher, elle, parce qu'elle en a besoin pour finir.",
      demande: "Pour « Déposer un vœu » : P si l'acteur est principal, S s'il est secondaire.",
      montre: ["# 1  le client vient demander", "#    quelque chose", "# 2  la banque interroge", "#    l'horloge de la gare,", "#    pour dater le vœu", "# 3  la banque appelle", "#    le marchand de cire,", "#    il n'y en a plus"],
      reponses: ["PSS", "P S S", "P, S, S"],
      faux: [
        { t: "PPS", non: "L'horloge ne demande rien à personne. C'est la banque qui va la chercher." },
        { t: "SPP", non: "À l'envers : le principal, c'est celui à qui l'on rend service." }
      ],
      preuve: { lang: "python", dans: ["import re", "lignes = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"S\" if l.startswith(\"la banque\") else \"P\" for l in lignes))"], sortie: "PSS" },
      indices: [
        "Qui a eu l'idée ? Celui-là pousse la porte.",
        "Les autres, c'est le système qui les sollicite.",
        "Une horloge est un acteur, oui. Même sans bras."
      ],
      reussite: "« L'horloge est un acteur ? » demande Blindé. Oui : elle est dehors, et on lui parle. Il va la saluer, à tout hasard. On oublie souvent ceux qui ne sont pas comme les autres.",
      trouve: "Principal : il vient demander. Secondaire : c'est le système qui va le chercher."
    },
    {
      type: "toucher", code: true,
      recit: "Quand un gardien est malade, c'est la directrice qui fait sa ronde, en chaussons. Elle fait tout ce que font les gardiens. Et en plus, elle lit les comptes. Un gardien, non : il les lirait tout haut.",
      demande: "Quelle flèche dit cela ?",
      montre: ["actor Gardien", "actor Directrice", "rectangle Banque {", "  usecase \"Faire une ronde\" as UC1", "  usecase \"Lire les comptes\" as UC2", "}", "Gardien -- UC1", "Directrice -- UC2", "@"],
      choix: [
        { t: "Gardien --|> Directrice", non: "La pointe montre le plus général. Là, douze gardiens lisent tes comptes, et l'un d'eux fait des commentaires." },
        { t: "Directrice --|> Gardien", oui: true },
        { t: "Directrice -- Gardien", non: "Un trait simple dit qu'ils se parlent. Pas qu'elle fait tout ce qu'il fait." }
      ],
      preuve: { lang: "uml", sortie: "la directrice peut… | Faire une ronde · Lire les comptes\nun gardien peut… | Faire une ronde", file: [
        { dit: "la directrice peut…", acteur: "Directrice" },
        { dit: "un gardien peut…", acteur: "Gardien" }
      ] },
      indices: [
        "Dis la phrase : « une directrice est un gardien, avec quelque chose en plus ».",
        "La pointe creuse désigne toujours le plus général.",
        "Le trait part donc de celle qui en sait le plus."
      ],
      reussite: "Elle hérite de la ronde, et garde ses comptes pour elle. « En trente ans de rondes, dit-elle, je n'ai jamais vu personne. Mais je n'ai jamais eu peur non plus. C'est drôle, non ? »",
      trouve: "<code>A --|> B</code> : A fait tout ce que fait B, et davantage. La pointe montre le général."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Qui d'autre, même une seule fois par mois ? » Bonne question. On frappe. Un homme en gris, une bougie, une voix douce : Maître Toujours, des Scellés. À soixante ans, il ferme un vœu pour toujours. Prochaine visite : le 26 mai, minuit.",
      demande: "Sur le plan, personne ne fait UC4. Ajoute l'acteur <code>Scelleur</code>, puis relie-le.",
      montre: ["actor Client", "rectangle Banque {", "  usecase \"Déposer un vœu\" as UC1", "  usecase \"Sceller un vieux vœu\" as UC4", "}", "Client -- UC1", "@"],
      reponses: ["actor Scelleur\nScelleur -- UC4", "actor Scelleur\nUC4 -- Scelleur"],
      faux: [
        { t: "actor Toujours\nToujours -- UC4", non: "C'est son nom. Il prendra sa retraite, lui aussi. Enfin, on suppose. Mets son rôle." },
        { t: "actor Scelleur\nScelleur -- UC1", non: "Lui, déposer un vœu ? Il a ri. On aurait préféré qu'il ne rie pas." },
        { t: "actor Scelleur\nScelleur --|> Client", non: "Il ferait donc tout ce que fait un client. Et toujours personne pour sceller." }
      ],
      preuve: { lang: "uml", sortie: "un client peut… | Déposer un vœu\nle scelleur peut… | Sceller un vieux vœu", file: [
        { dit: "un client peut…", acteur: "Client" },
        { dit: "le scelleur peut…", acteur: "Scelleur" }
      ] },
      indices: [
        "Deux lignes. La première le fait entrer sur le plan, comme le client.",
        "La seconde est un trait simple, entre lui et son cas.",
        "Regarde comment le client est relié au sien."
      ],
      reussite: "« Vous m'aviez oublié, dit-il. On m'oublie toujours. » Il regarde les murs de tiroirs, longtemps, comme on regarde un gâteau. « Il ne sera plus possible de les ouvrir. Jamais. C'est plus propre. »"
    }
  ],
  fin: "Tu accroches le plan. Client, Gardien, Directrice, Scelleur. Quatre bonshommes. « Cinq », dit M. Dessous, qui les lit à l'envers. Tu recomptes. Il y en a un, tout petit, au crayon, entre deux autres. Il n'est relié à rien.",
  acquis: "Tu sais trouver les acteurs d'un système, même ceux qu'on oublie.",
  suite: "« Et lui, là, celui qui ouvre les tiroirs, dit Tison. Il fait quoi, au juste ? » Cette nuit, au lieu de dormir devant les portes, les gardiens vont tout noter : ce qu'il fait à chaque fois, et ce qu'il ne fait que parfois. Il y a une histoire de biscuit."
};

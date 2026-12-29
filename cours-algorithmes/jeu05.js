/* Jour 5 — « Le Vol des étoiles », épisode 5 : Lire, Écrire, les guillemets, demander avant d'écouter.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Cent dix-huit cuillères",
  decor: "observatoire",
  avant: "Chaque nuit, une étoile de plus que la veille disparaît. Le capitaine Verrou a interdit toute lumière. Sur le toit, des cuillères mènent à un nid.",
  debut: "Le nid est plein à craquer. Des cuillères, des boutons de laiton, trois clochettes, un monocle. Au milieu, une petite dragonne noire et blanche cache une fourchette derrière son dos. « Je m'appelle Babiole, dit-elle. Et je n'ai rien volé du tout. » La fourchette tombe.",
  but: "Interroge Babiole : demande, écoute, et retiens ce qu'elle dit.",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "Les lucioles mènent l'interrogatoire. Elles savent écrire dans l'air, et écouter une réponse. Encore faut-il le faire dans le bon ordre.",
      demande: "Remets l'interrogatoire dans l'ordre.",
      morceaux: ["Écrire(\"Ton nom ?\")", "Lire(nom)", "Écrire(\"Assieds-toi, \", nom, \".\")"],
      preuve: { lang: "pseudo", entree: "Babiole", sortie: "Ton nom ?\n⌨ Babiole\nAssieds-toi, Babiole." },
      indices: [
        "On n'écoute pas une réponse avant d'avoir posé la question.",
        "Pour dire son nom, il faut déjà le connaître.",
        "Demander, écouter, puis répondre."
      ],
      reussite: "Elle s'assied sur ses cuillères. Ça grince. « C'est confortable », assure-t-elle, et personne ne la croit.",
      trouve: "On écrit la question, puis on lit la réponse."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Babiole répond à tout, très vite. Mais les lucioles recopient parfois le mot, au lieu d'ouvrir le bocal. Tout dépend des guillemets.",
      demande: "Qu'écrivent les lucioles dans l'air ?",
      montre: ["nom ← \"Babiole\"", "butin ← 118", "Écrire(\"nom\")", "Écrire(nom)", "Écrire(\"butin = \", butin)"],
      reponses: ["nom\nBabiole\nbutin = 118"],
      faux: [
        { t: "Babiole\nBabiole\nbutin = 118", non: "Le premier est entre guillemets : c'est le mot lui-même qui s'écrit." },
        { t: "nom\nBabiole\nbutin = butin", non: "Le second <code>butin</code> n'a pas de guillemets : on ouvre le bocal." },
        { t: "nom\nnom\nbutin = 118", non: "Sans guillemets, on ne recopie pas le mot : on montre ce que le bocal contient." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "Avec des guillemets : le texte, tel quel. Sans : le contenu du bocal.",
        "Trois <code>Écrire</code>, donc trois lignes.",
        "Le même mot, deux fois : une fois avec guillemets, une fois sans."
      ],
      reussite: "Cent dix-huit ! Le capitaine manque d'avaler sa moustache. « Des <em>cuillères</em>, précise Babiole. Pas des étoiles. Vous mélangez tout. »",
      trouve: "Avec guillemets, le mot. Sans guillemets, ce que la variable contient."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et si vous en avez oublié ? » demande Zénith. Babiole recompte, très vexée. Les lucioles ont posé la question. Il ne leur manque qu'une chose : écouter.",
      demande: "Complète : ce qu'elle répond doit aller dans <code>butin</code>.",
      montre: ["Écrire(\"Combien de cuillères ?\")", "@", "Écrire(\"Elle avoue : \", butin)"],
      reponses: ["Lire(butin)"],
      faux: [
        { t: "butin ← 118", non: "Tu réponds à sa place. Et si elle disait autre chose, cette fois ?" },
        { t: "Lire(\"butin\")", non: "Avec des guillemets, ce n'est plus un bocal : c'est un mot." },
        { t: "Écrire(butin)", non: "Ça, c'est parler. Pour écouter, il faut l'autre instruction." },
        { t: "butin ← Lire", non: "Ici, le bocal se met entre les parenthèses, sans flèche." }
      ],
      preuve: { lang: "pseudo", entree: "119", sortie: "Combien de cuillères ?\n⌨ 119\nElle avoue : 119" },
      indices: [
        "<code>Écrire</code> parle. L'autre instruction écoute.",
        "Le bocal à remplir se met entre parenthèses.",
        "<code>Lire</code>, et le nom du bocal."
      ],
      reussite: "Cent dix-neuf. « J'en avais une dans la joue », admet Babiole. Elle la recrache dans la patte de Tison, qui la remercie, un peu coincé.",
      trouve: "<code>Lire</code> attend une réponse, et la range dans une variable."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une dernière question, la seule qui compte. Au-dessus du nid, une cinquième étoile vient de s'éteindre. Babiole l'a vue, elle aussi. Elle ne rit plus.",
      demande: "Fais écrire \"Qu'as-tu vu ?\", puis range la réponse dans <code>temoin</code>. Deux lignes.",
      reponses: ["Écrire(\"Qu'as-tu vu ?\")\nLire(temoin)"],
      faux: [
        { t: "Lire(temoin)\nÉcrire(\"Qu'as-tu vu ?\")", non: "Elle ne peut pas répondre à une question que personne n'a encore posée." },
        { t: "Écrire(\"Qu'as-tu vu ?\")", non: "La question est posée. Il reste à écouter la réponse." },
        { t: "Écrire(Qu'as-tu vu ?)\nLire(temoin)", non: "Les mots de la question se mettent entre guillemets." },
        { t: "Écrire(\"Qu'as-tu vu ?\")\nÉcrire(temoin)", non: "La deuxième ligne doit écouter, pas parler." }
      ],
      preuve: { lang: "pseudo", entree: "des yeux qui se ferment", dans: ["@", "Écrire(\"Elle a vu \", temoin, \".\")"], sortie: "Qu'as-tu vu ?\n⌨ des yeux qui se ferment\nElle a vu des yeux qui se ferment." },
      indices: [
        "Deux instructions : l'une parle, l'autre écoute.",
        "La question est un texte, donc entre guillemets.",
        "Sur la seconde ligne, <code>temoin</code> se met entre parenthèses."
      ],
      reussite: "« Elles ferment les yeux, dit Babiole. Juste avant de disparaître. Comme ça. » Elle ferme les siens. « Et après, le noir bouge. »"
    }
  ],
  fin: "Babiole n'a pas volé d'étoile. Elle a essayé, une fois. « Trop haut », avoue-t-elle. Elle rend dix-neuf cuillères, et en garde cent, « par politesse ». Zénith la laisse partir. Sur le bord du toit, la petite dragonne se retourne. « Elles n'avaient pas peur, vous savez. Elles avaient l'air pressées. »",
  acquis: "Tu sais poser une question, lire la réponse, et choisir entre un mot et le contenu d'une variable.",
  suite: "Au matin, une règle est affichée sur chaque porte : « Tout ce qui brille sera saisi. » Le capitaine Verrou s'arrête devant Tison. Il regarde la petite couronne. Longtemps."
};

/* Leçon 26 — « La Frontière du Vague », épisode 26 : les données du dehors, unknown, les gardes de type.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "C'est qui, Tison ?",
  decor: "vague-perdu",
  avant: "La porte mauve est tombée, et le Vague est passé par-dessus vous. Tison ne sait plus qui il est.",
  debut: "Ici, plus de papiers, plus de contours : tout est <code>unknown</code>. Des formes flottent, petites, tièdes. L'une d'elles est Tison. Inutile de demander des noms. Mais toi, tu sais ce qu'il a. Tu sais ce qu'il fait. Tu sais ce qu'il ne supporte pas.",
  but: "Retrouve Tison.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La grande plume du notaire dérive, là, à portée de main. Un <code>as</code>, et n'importe quelle forme devient Tison. Tu essaies sur la plus proche. Elle ne dit pas non. Aucune ne dirait non.",
      demande: "TypeScript n'a rien refusé. À quelle ligne le programme tombe-t-il ?",
      choix: [
        { t: "const forme: unknown = JSON.parse('{ \"cri\": \"groar\", \"feu\": \"un peu\" }');", non: "Une forme lue dans la brume. On n'en sait rien, et on le dit." },
        { t: "const tison = forme as { cri: string; feu: number };", non: "On affirme. Personne ne vérifie, donc rien ne tombe. Pas encore." },
        { t: "console.log(tison.cri);", non: "Par chance, cette case-là existe, et c'est un texte." },
        { t: "console.log(tison.feu.toFixed(0));", oui: true },
        { t: "console.log(\"C'est lui !\");", non: "On aurait bien voulu arriver jusque-là." }
      ],
      preuve: { lang: "typescript", sortie: "groar", exception: "toFixed is not a function" },
      indices: [
        "<code>as</code> affirme, mais ne change rien à ce que la forme contient.",
        "Lis ce qu'il y a vraiment dans ses cases.",
        "On demande à un texte quelque chose que seuls les nombres savent faire."
      ],
      reussite: "La forme s'effiloche entre tes doigts. Ce n'était pas lui. Tu lâches la plume. On ne retrouve pas quelqu'un en affirmant que c'est lui.",
      trouve: "Affirmer ne vérifie rien. Il faut regarder."
    },
    {
      type: "toucher", code: true,
      recit: "Alors on regarde. Une couronne ? Du feu, et combien ? La fonction examine une forme, et répond oui ou non. Encore faut-il que TypeScript comprenne ce que veut dire ce oui.",
      demande: "Que doit-on écrire pour qu'un « oui » veuille dire « c'est Tison » ?",
      montre: ["type Tison = { couronne: boolean; feu: number };", "", "function estTison(x: unknown): @ {", "  return typeof x === \"object\" && x !== null", "    && \"couronne\" in x && \"feu\" in x && typeof x.feu === \"number\";", "}", "const forme: unknown = { couronne: true, feu: 3 };", "if (estTison(forme)) { console.log(\"Feu : \" + forme.feu); }"],
      choix: [
        { t: "boolean", non: "Un oui, d'accord. Mais un oui à quoi ? Après le test, la forme reste inconnue." },
        { t: "Tison", non: "Elle répond à une question. Elle ne rend pas un dragon." },
        { t: "x is Tison", oui: true },
        { t: "x as Tison", non: "Tu as repris la plume." }
      ],
      preuve: { lang: "typescript", sortie: "Feu : 3" },
      indices: [
        "La fonction rend bien un oui ou un non, mais avec un sens.",
        "Ce sens se lit comme une petite phrase anglaise.",
        "« x est Tison »."
      ],
      reussite: "Maintenant, quand la fonction dit oui, TypeScript te suit : il y a du feu, et c'est un nombre.",
      trouve: "<code>x is T</code> : si je réponds oui, alors c'est un T."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Six formes passent. Tu les fais toutes examiner, l'une après l'autre. Une couronne, et du feu qui se mesure : c'est tout ce que tu demandes. Ton cœur bat.",
      demande: "<code>estTison</code> veut une couronne, et un <code>feu</code> qui soit un nombre. Qu'affiche ce programme ?",
      montre: ["const formes: unknown[] = [", "  null,", "  \"braise\",", "  { feu: 3 },", "  { couronne: true, feu: 2 },", "  { couronne: true, feu: \"immense\" },", "  { couronne: true, feu: 3 }", "];", "const trouves = formes.filter(estTison);", "console.log(trouves.length + \" sur \" + formes.length);"],
      reponses: ["2 sur 6"],
      faux: [
        { t: "1 sur 6", non: "Il n'y en a pas qu'un qui remplit les conditions. Relis les deux dernières de près." },
        { t: "3 sur 6", non: "« immense » est un texte, pas un nombre. C'est pourtant bien son genre." },
        { t: "4 sur 6", non: "Il faut les deux : la couronne <em>et</em> le feu mesuré." },
        { t: "2 sur 5", non: "<code>null</code> compte dans la liste, même s'il ne contient rien." }
      ],
      preuve: { lang: "typescript", dans: ["function estTison(x: unknown): x is { couronne: boolean; feu: number } {", "  return typeof x === \"object\" && x !== null && \"couronne\" in x && \"feu\" in x && typeof x.feu === \"number\";", "}", "@"] },
      indices: [
        "Prends les formes une à une, avec les deux conditions.",
        "Laquelle n'a pas de couronne ? Laquelle a un feu qui n'est pas un nombre ?",
        "Compte celles qui restent, puis toutes."
      ],
      reussite: "Deux. Il y a donc un autre petit dragon couronné, perdu quelque part là-dedans. Lequel est le tien ? La forme ne suffit pas.",
      trouve: "Deux formes ont une couronne et du feu. Il faudra une autre question."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il te reste une idée. Leur parler, et écouter ce qui répond. Certaines formes répondent par des chiffres, d'autres par du vide. Tu ne veux entendre que celles qui ont des mots.",
      demande: "Écris la garde <code>estParole</code> : elle reçoit <code>x</code>, de type <code>unknown</code>, et dit si c'est un texte.",
      reponses: ["function estParole(x: unknown): x is string {\n  return typeof x === \"string\";\n}", "const estParole = (x: unknown): x is string => typeof x === \"string\";"],
      faux: [
        { t: "function estParole(x: unknown): boolean {\n  return typeof x === \"string\";\n}", non: "Le test est bon. Mais TypeScript ne sait pas ce que ton oui veut dire." },
        { t: "function estParole(x: unknown): x is string {\n  return true;\n}", non: "Tu promets sans regarder. TypeScript te croit : c'est pire qu'un <code>as</code>, parce que ça a l'air sérieux." },
        { t: "function estParole(x: any): x is string {\n  return x === \"string\";\n}", non: "Tu demandes si on t'a répondu le mot « string »." },
        { t: "function estParole(x: string): boolean {\n  return true;\n}", non: "Tu supposes déjà que ce sont des mots. Ici, on ne sait rien." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "MINUSCULE ? J'ÉTAIS IMMENSE !", dans: ["@", "const echos: unknown[] = [404, null, \"Minuscule ? J'étais immense !\", {}];", "for (const e of echos) if (estParole(e)) console.log(e.toUpperCase());"] },
      indices: [
        "Ce qui entre : on n'en sait rien. Ce qui sort : la petite phrase, avec le type des textes.",
        "À l'intérieur, une seule ligne, qui rend un oui ou un non.",
        "Le mot de JavaScript qui donne la nature, comparé au bon texte."
      ],
      reussite: "Tu entends les mots, maintenant. Alors tu dis, bien fort, dans tout ce blanc : « Il paraît que Tison est minuscule. »"
    }
  ],
  decorFin: "vague",
  fin: "Un silence. Puis, outrée, une petite voix : « MINUSCULE ? J'étais IMMENSE ! J'avais des ailes comme… » Elle s'arrête. Le turquoise lui revient d'un coup, des griffes jusqu'aux oreilles. « … Ah, dit Tison. C'est moi. » Il s'accroche à ta manche, et n'en bouge plus.",
  acquis: "Tu sais vérifier ce qui vient du dehors, au lieu de l'affirmer.",
  suite: "De proche en proche, vous retrouvez Agrafe, à son « Non », puis Colvert, à son « Je ne suis pas un canard ». Il manque quelqu'un. Et lui, personne ne sait à quoi on le reconnaît. Une bouteille te cogne le pied."
};

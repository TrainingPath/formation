/* Jour 7 — « Il ne manque rien », épisode 7 : une bonne user story, INVEST, un critère Gherkin, et le « afin de » qu'on ne sait pas écrire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Afin de quoi ?",
  decor: "voeux-reunion",
  decorFin: "voeux-points",
  avant: "La barre de la grande porte attend tout le monde avant de s'ouvrir. Maître Toujours, lui, voudrait tout fermer.",
  debut: "Mardi. La directrice a réuni tout le monde dans le hall. « Je veux un cahier des charges, dit-elle. Une page. Ce que chacun demande, et pourquoi. — Une ébauche, dis-tu. On la corrigera. — On la corrigera », dit-elle. Blindé a mis une cravate.",
  but: "Écrire ce que quelqu'un veut, et pour quelle raison.",
  etapes: [
    {
      type: "toucher",
      recit: "Il y a Blindé, Mlle Pie, deux clientes, un petit garçon et M. Dessous. Chacun dit ce qu'il souhaite, à son tour. Six personnes, cinq souhaits sur la feuille. « Quelqu'un n'a rien demandé », conclut Mlle Pie.",
      demande: "Lequel est une bonne user story ?",
      choix: [
        { t: "En tant qu'utilisateur, je souhaite une banque sûre et moderne", non: "Sûre, mesuré comment ? Et moderne, selon qui ? M. Dessous trouve la bougie très moderne." },
        { t: "En tant que gardien, je souhaite qu'une cloche sonne quand un tiroir s'ouvre, afin d'arriver à temps", oui: true },
        { t: "En tant que mage, je souhaite une table des tiroirs avec un index", non: "C'est déjà une solution technique. Et l'on ne sait toujours pas pour quoi faire." },
        { t: "Je souhaite un casque", non: "Qui parle, et afin de quoi ? C'est Blindé. Il est né avec un casque." }
      ],
      indices: [
        "Un rôle, une action, un bénéfice. Les trois.",
        "Évite les adjectifs que personne ne sait mesurer.",
        "Cherche celle dont tu pourrais dire, demain : c'est fait, ou ce n'est pas fait."
      ],
      reussite: "Qui, quoi, pourquoi. Blindé rougit : c'est la sienne. Il l'a répétée toute la nuit, devant un tiroir.",
      trouve: "En tant que [rôle], je souhaite [action], afin de [bénéfice]."
    },
    {
      type: "ecrire",
      recit: "Les autres sont à reprendre. Mlle Pie a une règle pour cela, INVEST, qu'elle tape sur les doigts des histoires mal faites. Une lettre, un défaut.",
      demande: "Quel critère manque ? N : négociable. V : de valeur. S : assez petite. T : testable.",
      montre: ["# 1  « que tout aille mieux »", "# 2  « un tableau Java, trié »", "# 3  « refaire toute la banque »", "# 4  « repeindre la porte 9,", "#    sans raison »"],
      reponses: ["TNSV", "T N S V", "T, N, S, V"],
      faux: [
        { t: "VNST", non: "« Que tout aille mieux » : c'est une bonne raison. Mais comment saura-t-on que c'est fait ?" },
        { t: "TSNV", non: "Le tableau Java n'est pas trop gros. Il est trop précis : on a choisi la solution avant d'en parler." }
      ],
      preuve: { lang: "python", dans: ["import re", "souhaits = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"V\" if \"sans raison\" in s else \"S\" if \"toute la banque\" in s else \"N\" if \"Java\" in s else \"T\" for s in souhaits))"], sortie: "TNSV" },
      indices: [
        "Testable : demain matin, peut-on dire « c'est fait » ?",
        "Négociable : on dit le besoin, pas la solution.",
        "La plus grosse est une épique : il faudra la découper."
      ],
      reussite: "La troisième est une épique : on la découpera. La quatrième était de M. Dessous. « Il n'y a pas besoin d'une raison pour aimer le bleu », dit-il, vexé, la tête en bas.",
      trouve: "Une épique est trop grosse : on la découpe en stories plus petites."
    },
    {
      type: "ordonner",
      recit: "Revenons à la cloche de Blindé. Pour savoir si elle marche, il faut l'écrire avant : l'état des choses, ce qu'on fait, et ce qu'on doit voir. Au format Gherkin. « À vos souhaits », dit Tison.",
      demande: "Range le critère d'acceptation, dans l'ordre.",
      morceaux: ["Étant donné un tiroir fermé, et la cloche remontée", "Quand on ouvre le tiroir", "Alors la cloche sonne, une fois"],
      intrus: [
        { t: "Alors tout se passe comme prévu", non: "Prévu par qui ? Il faut quelque chose qu'on puisse voir. Ou entendre." },
        { t: "Afin d'arriver à temps", non: "C'est la raison. Elle est déjà dans la story, elle ne se vérifie pas ici." }
      ],
      indices: [
        "D'abord comment sont les choses, avant.",
        "Ensuite un seul geste.",
        "Et enfin ce qu'on observe, sans deviner."
      ],
      reussite: "On essaie. Le tiroir s'ouvre, la cloche sonne, une fois, et Blindé part en courant dans la mauvaise direction. Le critère est rempli. Pour la direction, il faudra un autre critère.",
      trouve: "Étant donné (avant), Quand (un geste), Alors (ce qu'on observe)."
    },
    {
      type: "ecrire",
      recit: "« Il en manque une, dit la directrice. La sienne. » Celle du visiteur. Tu écris au milieu de la page : ouvrir tous les tiroirs, un par un. C'est son action. Il reste à mettre autour les mots qu'il faut.",
      demande: "Écris les trois morceaux du gabarit, séparés par des virgules.",
      montre: ["(1) … ?", "(2) … ouvrir tous les tiroirs", "(3) … ???"],
      reponses: ["en tant que, je souhaite, afin de", "en tant que, je veux, afin de"],
      faux: [
        { t: "en tant que, je souhaite, parce que", non: "« Parce que » regarde derrière soi. Le troisième morceau regarde devant : ce qu'on veut obtenir." },
        { t: "je souhaite, en tant que, afin de", non: "On commence par dire qui l'on est. Même quand on ne le sait pas." },
        { t: "étant donné, quand, alors", non: "Ce sont les mots du critère. Ici, c'est la story elle-même." }
      ],
      preuve: { lang: "python", dans: ["import re", "gabarit = [\"en tant que\", \"je souhaite\", \"afin de\"]", "morceaux = re.findall(r\"\\((\\d)\\) …\", \"\"\"", "@", "\"\"\")", "print(\", \".join(gabarit[int(n) - 1] for n in morceaux))"], sortie: "en tant que, je souhaite, afin de" },
      indices: [
        "Ils sont dans ton carnet, avec des crochets entre eux.",
        "Qui ? Quoi ? Pourquoi ?",
        "Le troisième tient en deux mots, et le cours y tient beaucoup."
      ],
      reussite: "Afin de… trois points d'interrogation. « Si l'on ne sait pas écrire le bénéfice, dit la directrice, c'est qu'on n'a pas compris. » Elle souligne la ligne deux fois."
    }
  ],
  fin: "La feuille reste au mur. « On cherche qui, dit Tison. Personne ne cherche pourquoi. » Au matin, sous les trois points d'interrogation, il y a une tache. Des traits très serrés, au crayon. On dirait presque des lettres. « Ça bave », dit Blindé, et il passe un coup de chiffon.",
  acquis: "Tu sais écrire un besoin, avec sa raison, et dire quand il est rempli.",
  suite: "« Pour savoir ce qu'il cherche, il faudrait savoir ce qu'il y a dans un tiroir, dis-tu. — Un vœu. — Oui, mais c'est quoi, un vœu ? » Personne ne répond. Au sous-sol, il y a quelqu'un qui sait. Elle a des écailles, et on ne lui a jamais rien demandé."
};

/* Leçon 4 — « L'adresse est à l'intérieur », épisode 4 : latest n'est qu'une étiquette, les couches partagées, épingler une version, docker pull.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "Le Marché aux Moules",
  decor: "colis-marche",
  decorFin: "colis-ongle",
  avant: "Deux personnes marchent derrière vous, une chaise et une clé. Et Plume pleure, la nuit, quand elle croit que tout le monde dort.",
  debut: "Vendredi, le Marché aux Moules, sous une halle haute comme une montagne. Des milliers d'images, empilées jusqu'au toit : des fours, des phares, des fanfares. « Ici, on n'achète pas les choses, dit une marchande. On emporte de quoi les refaire. » Tison a perdu la liste. Il se souvient juste des étiquettes. Un peu.",
  but: "Choisir le bon moule, et être sûr d'avoir le même demain.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Une lampe ! La dernière ! » crie Tison. Sur l'étagère, il y en a deux. Quand on ne dit pas laquelle, Docker prend l'étiquette <code>latest</code>. En français : « la dernière ». C'est écrit dessus. Est-ce que c'est vrai, c'est une autre affaire.",
      demande: "Que répond la lampe de Tison ?",
      montre: ["# lampe:2.1    fondue hier : « à gaz »", "# lampe:latest fondue en mai : « à huile »", "", "docker run --rm lampe"],
      reponses: ["à huile"],
      faux: [
        { t: "à gaz", non: "C'est la plus récente, en effet. Mais personne n'a déplacé l'étiquette." },
        { t: "2.1", non: "Tison n'a donné aucune version. Laquelle Docker choisit-il, alors ?" }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "printf 'FROM alpine\\nCMD [\"echo\", \"à huile\"]\\n' | docker build -q -t lampe:latest - > /dev/null 2>&1", "printf 'FROM alpine\\nCMD [\"echo\", \"à gaz\"]\\n' | docker build -q -t lampe:2.1 - > /dev/null 2>&1", "@"] },
      indices: [
        "<code>lampe</code>, tout court, c'est <code>lampe:latest</code>.",
        "<code>latest</code> n'est pas une date. C'est un mot, collé par quelqu'un, un jour.",
        "Sur quel moule cette étiquette est-elle collée ?"
      ],
      reussite: "« Mais c'est écrit : la dernière ! — C'était vrai en mai », dit la marchande. Elle a une boîte pleine de ces étiquettes. Elle en colle où elle veut.",
      trouve: "Sans version, Docker prend <code>latest</code> : une étiquette comme une autre, pas la plus récente."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Un moule est un mille-feuille : des couches, empilées, qu'on ne modifie plus. Le phare et le four reposent sur le même socle. « Je ne vais pas le ranger deux fois, dit-elle. Je n'ai pas la place. »",
      demande: "Combien de couches range-t-elle, en tout ?",
      montre: ["# phare : le socle, la tour, le feu", "# four  : le socle, les briques, la voûte, la porte"],
      reponses: ["6"],
      faux: [
        { t: "7", non: "Trois et quatre, cela fait sept. Mais il y en a une que tu as comptée deux fois." },
        { t: "5", non: "Une seule couche est commune : le socle. Les autres sont à chacun." },
        { t: "2", non: "Deux moules, oui. On demande les couches." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "@", "printf 'FROM alpine\\nRUN echo tour > /tour\\nRUN echo feu > /feu\\n' | docker build -q -t phare - > /dev/null 2>&1", "printf 'FROM alpine\\nRUN echo briques > /briques\\nRUN echo voute > /voute\\nRUN echo porte > /porte\\n' | docker build -q -t four - > /dev/null 2>&1", "docker image inspect phare four --format '{{range .RootFS.Layers}}{{println .}}{{end}}' | sort -u | grep -c sha"] },
      indices: [
        "Compte d'abord sans réfléchir. Puis cherche ce qui revient deux fois.",
        "Le socle est le même. On ne le range qu'une fois.",
        "Un socle, deux couches pour le phare, trois pour le four."
      ],
      reussite: "Voilà comment des milliers d'images tiennent sous une seule halle. Elles se tiennent par les pieds.",
      trouve: "Une image est un empilement de couches. Celles qui sont pareilles ne sont rangées qu'une fois."
    },
    {
      type: "toucher", code: true,
      recit: "Tison a refait la liste, pour le trajet du retour. La marchande la lit, et lève un sourcil. « Il y en a une, là-dedans, qui ne sera pas la même la semaine prochaine. »",
      demande: "Touche la ligne qui peut changer toute seule.",
      montre: ["docker run --rm four:1.4", "docker run --rm lampe", "docker run --rm phare:3.0"],
      choix: [
        { t: "docker run --rm four:1.4", non: "1.4 restera 1.4. C'est fait pour." },
        { t: "docker run --rm lampe", oui: true },
        { t: "docker run --rm phare:3.0", non: "La version est écrite. Personne ne la déplacera." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, corrige: "docker run --rm lampe:2.0", dans: ["# terminal", "for x in four:1.4 phare:3.0 lampe:2.0 lampe:2.1; do printf 'FROM alpine\\nCMD [\"echo\", \"%s\"]\\n' $x | docker build -q -t $x - > /dev/null 2>&1; done", "docker tag lampe:2.1 lampe:latest", "@"], sortie: "four:1.4\nlampe:2.0\nphare:3.0" },
      indices: [
        "Deux de ces lignes disent exactement ce qu'elles veulent.",
        "Que lit-on après les deux-points ?",
        "Il y en a une où il n'y a pas de deux-points du tout."
      ],
      reussite: "Une semaine plus tard, quelqu'un aurait décollé l'étiquette, et l'aurait collée ailleurs. Rien n'aurait changé dans la liste. Et tout aurait changé dans la caisse.",
      trouve: "On épingle : <code>lampe:2.0</code>. Demain, ce sera toujours la même."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier achat : un socle, pour plus tard. Tu veux l'image <code>alpine</code>, la version <code>3.22</code>, et rien d'autre. Seulement l'emporter. On ne lance rien ici, il y a du monde.",
      demande: "Écris la commande.",
      reponses: ["docker pull alpine:3.22"],
      faux: [
        { t: "docker pull alpine", non: "Sans version, tu emportes l'étiquette du jour." },
        { t: "docker run alpine:3.22", non: "Celle-là l'emporte, et l'ouvre aussitôt, au milieu du marché." },
        { t: "docker pull alpine 3.22", non: "Le nom et la version ne font qu'un mot. Il manque ce qui les relie." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "@ > /dev/null 2>&1", "docker images alpine --format '{{.Tag}}' | grep -c 3.22", "docker ps -aq --filter ancestor=alpine:3.22 | wc -l"], sortie: "1\n0" },
      indices: [
        "« Tirer », en anglais.",
        "Le nom de l'image, deux-points, la version.",
        "<code>docker pull</code>, puis un seul mot."
      ],
      reussite: "Emballé. Plume tend la patte, prend le paquet entre deux griffes, et le pose sur les autres, sans un bruit. À chaque fois, elle a l'air d'avoir peur de casser quelque chose."
    }
  ],
  fin: "La marchande s'arrête devant la caisse rouge. Elle n'y touche pas. Elle tape dessus, du bout de l'ongle, et elle écoute. « Ce n'est pas une chose, ça, dit-elle. C'est un moule. — De quoi ? — De quelque chose de grand. » Elle tape encore. « De très, très grand. Il y a des arbres. »",
  acquis: "Tu sais lire le nom d'une image, te méfier de latest, et emporter exactement la version que tu veux.",
  suite: "À la sortie, un monsieur tout rond, un bocal serré contre le ventre. Dedans, une pâte grise fait des bulles. « C'est mon levain, dit M. Miche. Il a cent ans. Le four, ça se refait. Pas lui. » Il ne demande pas où l'on va. Il rejoint les deux autres."
};

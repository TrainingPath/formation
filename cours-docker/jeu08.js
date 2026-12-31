/* Leçon 8 — « L'adresse est à l'intérieur », épisode 8 : un volume survit aux conteneurs, volume nommé ou dossier de la machine, un volume dont on se sert ne s'efface pas.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "Une cuillère de levain",
  decor: "colis-levain",
  decorFin: "colis-gardes",
  avant: "Ce qu'on écrit dans une caisse part avec elle. Ceux qui vous suivent ont l'habitude : ils n'ont plus de murs. C'est Noisette qui l'a dit.",
  debut: "Mardi. M. Miche ne parle plus. Hier soir, il avait laissé son levain dans la caisse à pain. À l'aube, Tison a jeté la caisse, et en a sorti une neuve. Cent ans de levain. « Il en restait une cuillère, au fond du bocal », dit enfin le boulanger. Il la tient au creux de sa main, comme un oiseau.",
  but: "Mettre ce qui compte ailleurs que dans les murs.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Un volume, c'est un coffre qui ne fait pas partie de la caisse. On le branche en ouvrant, on le débranche en fermant. Celui-ci s'appelle <code>bocal</code>. Les deux caisses, elles, s'effacent dès qu'elles ont fini.",
      demande: "Qu'affiche la seconde ?",
      montre: ["docker run --rm -v bocal:/levain pain \\", "  sh -c 'echo \"cent ans\" > /levain/age'", "", "docker run --rm -v bocal:/levain pain \\", "  cat /levain/age"],
      reponses: ["cent ans"],
      faux: [
        { t: "rien", non: "La première caisse a disparu, oui. Mais où avait-elle écrit ?" },
        { t: "age", non: "C'est le nom du fichier. On demande ce qu'il y a dedans." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "docker tag alpine pain", "@"] },
      indices: [
        "La première écrit dans <code>/levain</code>. Qu'est-ce qui est branché là ?",
        "La caisse s'efface. Le bocal, personne ne lui a rien demandé.",
        "La seconde ouvre le même bocal."
      ],
      reussite: "La caisse est morte, le levain est vivant. M. Miche ouvre la main, tout doucement, et le fait glisser dans le bocal. Il fait une bulle.",
      trouve: "<code>-v volume:/dossier</code> : ce qu'on y écrit survit au conteneur."
    },
    {
      type: "toucher", code: true,
      recit: "« Et où est-il, mon bocal ? » Chez Docker, qui le garde, sous un nom qu'on lui donne. On peut aussi brancher un dossier à soi : c'est pratique, mais cela ne voyage pas. M. Miche ne veut prendre aucun risque.",
      demande: "Que mettre après <code>-v</code>, pour que Docker garde un volume nommé <code>bocal</code> ?",
      montre: ["docker run -d -v @ pain sleep 600", "docker volume ls -q"],
      choix: [
        { t: "./bocal:/levain", non: "Un point et une barre : c'est un dossier d'ici, à côté de toi. Docker ne garde rien." },
        { t: "/levain:bocal", non: "À l'envers. D'abord le coffre, ensuite l'endroit où on le branche." },
        { t: "bocal:/levain", oui: true },
        { t: "/levain", non: "Il garde bien un volume, mais sans nom : une longue suite de chiffres. Tu ne le retrouveras jamais." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "docker tag alpine pain", "docker() { if [ $1 = run ]; then command docker \"$@\" > /dev/null; else command docker \"$@\"; fi; }", "@"], sortie: "bocal" },
      indices: [
        "Un nom simple, ou un chemin ? C'est toute la différence.",
        "Ce qui commence par une barre ou par un point est un dossier.",
        "Le nom du volume, deux-points, le dossier dans la caisse."
      ],
      reussite: "Docker inscrit « bocal » dans son registre, et le met au frais. M. Miche demande s'il peut lui dire bonsoir. C'est prévu.",
      trouve: "Un nom : un volume, gardé par Docker. Un chemin : un dossier de ta machine."
    },
    {
      type: "toucher",
      recit: "Tison veut se faire pardonner. Il fait le ménage. « Et ça, c'est quoi ? Un vieux bocal ? » La caisse à pain, elle, est ouverte, et le levain travaille.",
      demande: "Que se passe-t-il ?",
      montre: ["docker run -d --name pain -v bocal:/levain pain sleep 600", "docker volume rm bocal"],
      choix: [
        { t: "Le levain est perdu, cette fois pour de bon", non: "On a eu chaud. Mais quelqu'un est en train de s'en servir." },
        { t: "Docker refuse : quelqu'un s'en sert", oui: true },
        { t: "Docker arrête la caisse à pain, puis efface le bocal", non: "Il ne prend jamais ce genre d'initiative." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "docker tag alpine pain", "docker() { command docker \"$@\" > /dev/null; }", "@"], sortie: "", exception: "volume is in use" },
      indices: [
        "Le bocal est-il en train de servir ?",
        "On n'enlève pas la chaise de quelqu'un qui est assis.",
        "« Volume is in use » : en service."
      ],
      reussite: "« Non », dit Docker. Tison repose le bocal. Il a froid dans le dos. Si la caisse avait été fermée, et jetée, personne n'aurait dit non.",
      trouve: "Un volume dont un conteneur se sert ne s'efface pas. Les autres, si : et il n'y a pas de retour."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On rouvre la boulangerie, comme il faut. L'image s'appelle <code>pain:1.0</code>. Le levain vit dans le volume <code>bocal</code>, et, dans la caisse, le boulanger le cherche dans <code>/levain</code>.",
      demande: "En une ligne : en arrière-plan, sous le nom <code>pain</code>, avec le bocal à sa place.",
      reponses: ["docker run -d --name pain -v bocal:/levain pain:1.0"],
      faux: [
        { t: "docker run -d --name pain pain:1.0", non: "Et le levain ? Il est resté chez Docker, dans son bocal." },
        { t: "docker run -d --name pain -v /levain:bocal pain:1.0", non: "Le coffre d'abord, l'endroit ensuite." },
        { t: "docker run -d --name pain pain:1.0 -v bocal:/levain", non: "Trop tard : après l'image, Docker n'écoute plus, il transmet." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "printf 'FROM alpine\\nCMD [\"sleep\", \"600\"]\\n' | docker build -q -t pain:1.0 - > /dev/null 2>&1", "docker run --rm -v bocal:/b alpine sh -c 'echo \"cent ans et un jour\" > /b/age'", "@ > /dev/null", "docker exec pain cat /levain/age"], sortie: "cent ans et un jour" },
      indices: [
        "Trois options, puis l'image et sa version.",
        "Pour brancher un volume : une lettre, <code>-v</code>.",
        "Le nom du volume, deux-points, le dossier où on le cherche."
      ],
      reussite: "Une odeur de pain chaud monte sur la route. Derrière, des gens ferment les yeux. M. Miche en porte une miche à Plume. Elle la mange en onze bouchées. D'habitude, elle en mange onze."
    }
  ],
  fin: "« Et vous, dit Tison aux marcheurs, vous gardez quoi ? » Une chaise. Une clé. Un tableau noir. Et un sac de lettres : c'est Baluchon, le facteur, arrivé ce matin. « Elles sont à livrer, dit-il. Mais les maisons n'y sont plus. » Il caresse le sac. « Alors, je les porte. »",
  acquis: "Tu sais séparer les murs, qu'on refait, de ce qu'on garde, et le mettre dans un volume.",
  suite: "« Et la chaise, c'est pour quoi ? — Pour m'asseoir, dit Mme Perron, quand on sera arrivés. — Arrivés où ? — C'est vous qui avez la caisse. » Le soir, elle pose une couverture sur la patte de Plume, qui dort. Plume ne dort pas. Elle ne bouge plus d'une écaille jusqu'au matin."
};

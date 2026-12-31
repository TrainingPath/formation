/* Leçon 13 — « On livre demain », épisode 13 : ce que le masquage ne reconnaît pas, une proposition venue de dehors, où ranger quoi, un secret passé par l'entrée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "La clé de l'aube",
  decor: "demain-cle",
  decorFin: "demain-bocal",
  avant: "Une seconde de demain a traversé l'atelier. C'était doré, et chaud sur les mains. Les gouttes de Rosée brillaient. Personne ne le lui avait jamais dit.",
  debut: "Dimanche soir. On n'a parlé que de ça, et l'on a peu dormi. Mais il y a du travail. Bientôt, la chaîne livrera toute seule. Il lui faudra la clé de l'aube : c'est elle qui ouvre la Trappe, à minuit, sur le monde. « Et où va-t-on la mettre ? » dit Mme Matin. Tison propose sous le paillasson.",
  but: "Donner un secret à la chaîne, sans le donner à tout le monde.",
  etapes: [
    {
      type: "toucher",
      recit: "Elle est au coffre du dépôt. Quand la chaîne doit l'écrire dans son journal, elle met des étoiles à la place. M. Hier n'a pas confiance. « Je l'ai encodée en <code>base64</code>, dit-il. C'est plus sûr. »",
      demande: "Que peut-on lire dans le journal ?",
      montre: ["steps:", "  - run: echo \"${{ secrets.CLE_AUBE }}\"", "  - run: echo \"${{ secrets.CLE_AUBE }}\" | base64"],
      choix: [
        { t: "Des étoiles, deux fois", non: "Les étoiles remplacent la clé telle qu'elle est. Celle de M. Hier n'a plus la même forme : elles ne la reconnaissent pas." },
        { t: "Des étoiles, puis la clé, à peine déguisée", oui: true },
        { t: "La clé, deux fois", non: "La première est bien cachée. C'est en voulant faire mieux qu'on l'a montrée." }
      ],
      preuve: { lang: "actions", dans: ["# etapes.yml", "@", "# terminal", "mkdir -p .github/workflows; { printf 'name: CI\\non: push\\njobs:\\n  aube:\\n    runs-on: ubuntu-latest\\n'; sed 's/^/    /' etapes.yml; } > .github/workflows/ci.yml; rm etapes.yml", "git init -q -b main . && git config user.name T && git config user.email t@atelier.example && git add -A && git commit -qm un", "chaine() { [ $# -gt 0 ] || set -- push; act \"$@\" > journal 2>&1 || true; sed -n 's/^\\[[^]]*\\] *| //p' journal; }", "chaine push -s CLE_AUBE=rosee-de-cinq-heures > /dev/null", "grep -q '| \\*\\*\\*' journal && echo \"des étoiles\"", "sed -n 's/^\\[[^]]*\\] *| //p' journal | grep -v '\\*' | base64 -d"], sortie: "des étoiles\nrosee-de-cinq-heures" },
      indices: [
        "Les étoiles ne cachent que ce qu'elles reconnaissent.",
        "<code>base64</code> n'est pas un code secret : c'est une autre écriture. Tout le monde sait la relire.",
        "La première fois, la clé a sa vraie forme. La seconde, non."
      ],
      reussite: "Une Seconde lit la clé à voix haute, sans même ralentir. M. Hier devient tout rouge. Il faut changer la serrure : une clé qui a été vue ne sert plus à rien.",
      trouve: "On n'écrit jamais un secret dans un journal. Et s'il a été vu, on le change."
    },
    {
      type: "toucher",
      recit: "Une proposition arrive de dehors, d'une copie de l'atelier. « Bonjour, j'ai neuf ans, je propose un deuxième dimanche. » C'est charmant. La chaîne va l'essayer, comme les autres. Et la clé de l'aube est dans la chaîne.",
      demande: "Que faut-il régler ?",
      choix: [
        { t: "Lui donner la clé : il n'a que neuf ans", non: "Lui, peut-être. Mais n'importe qui peut écrire « j'ai neuf ans ». Et changer la marche à suivre pour qu'elle lui envoie la clé." },
        { t: "Rien : ce qui vient de dehors ne reçoit pas les secrets, et il faut le laisser ainsi", oui: true },
        { t: "Refuser tout ce qui vient de dehors", non: "Et l'on n'aurait jamais su pour le deuxième dimanche." }
      ],
      indices: [
        "Que pourrait faire quelqu'un qui écrit lui-même la marche à suivre ?",
        "Il pourrait lui faire dire la clé.",
        "Le réglage de départ est prudent. Il suffit de ne pas y toucher."
      ],
      reussite: "Ses essais sont verts, sans la clé. Mme Matin répond elle-même : « Accepté pour l'étude. » Un deuxième dimanche. Tout l'atelier y pense un peu.",
      trouve: "Une proposition venue d'une copie ne reçoit pas les secrets. On n'y touche pas."
    },
    {
      type: "ordonner",
      recit: "Il y a trois tiroirs. <code>secrets</code> : chiffré, caché. <code>vars</code> : visible, et qui change d'un endroit à l'autre. Et la marche à suivre elle-même, que tout le monde lit. Tison a tout vidé par terre.",
      demande: "Range-les : d'abord ce qui va dans <code>secrets</code>, puis dans <code>vars</code>, puis dans la marche à suivre.",
      morceaux: ["La clé de l'aube", "Le nom de la Réserve", "Le mot de passe du petit monde qu'on efface après les essais"],
      intrus: [
        { t: "La clé de l'aube, recopiée au dos de la marche à suivre", non: "Au dos ou devant, tout le monde la lit. Et l'histoire du dépôt ne l'oubliera jamais." }
      ],
      indices: [
        "Lequel ouvre quelque chose de réel ?",
        "Un nom n'est pas un secret. Mais il peut changer.",
        "Un mot de passe qui ne protège rien peut rester à la vue de tous."
      ],
      reussite: "Trois tiroirs, trois étiquettes. Tison garde la main sur celui du haut un peu trop longtemps. On lui donne autre chose à garder : le sel.",
      trouve: "<code>secrets</code> pour ce qui ouvre, <code>vars</code> pour ce qui varie, le reste dans le YAML."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Pour entrer à la Réserve : <code>docker login ghcr.io -u atelier</code>. Le jeton s'appelle <code>REGISTRY_TOKEN</code>. Écrit dans la commande, tout le monde le verrait passer. On le lui souffle donc par l'entrée, avec <code>echo</code>.",
      demande: "Écris la commande : le jeton, un tube, et la connexion.",
      montre: ["- name: Entrer à la Réserve", "  run: @"],
      reponses: ["echo \"${{ secrets.REGISTRY_TOKEN }}\" | docker login ghcr.io -u atelier --password-stdin"],
      faux: [
        { t: "docker login ghcr.io -u atelier -p ${{ secrets.REGISTRY_TOKEN }}", non: "Il est dans la commande. Tout ce qui tourne sur la machine peut le lire par-dessus ton épaule." },
        { t: "echo \"${{ secrets.REGISTRY_TOKEN }}\" | docker login ghcr.io -u atelier", non: "Tu lui souffles à l'oreille, et il n'écoute pas. Il faut lui dire que le mot de passe vient par là." },
        { t: "echo \"${{ vars.REGISTRY_TOKEN }}\" | docker login ghcr.io -u atelier --password-stdin", non: "Tu as ouvert le mauvais tiroir. Celui-là est vide." }
      ],
      preuve: { lang: "actions", dans: ["# etapes.yml", "@", "# terminal", "mkdir -p .github/workflows bin; { printf 'name: CI\\non: push\\njobs:\\n  aube:\\n    runs-on: ubuntu-latest\\n    steps:\\n'; sed 's/^/      /' etapes.yml; } > .github/workflows/ci.yml; rm etapes.yml", "cat > bin/docker <<'FIN'", "#!/bin/bash", "# Une porte : elle n'ouvre que si le jeton arrive par l'entrée, et seulement si on le lui dit.", "[ \"$1 $2 $3 $4\" = \"login ghcr.io -u atelier\" ] || { [ \"$1\" = login ] && echo \"porte fermée\"; exit 1; }", "[ \"$5\" = --password-stdin ] && [ \"$(cat)\" = sesame-de-minuit ] && echo \"la Réserve est ouverte\" || { echo \"porte fermée\"; exit 1; }", "FIN", "chmod +x bin/docker", "git init -q -b main . && git config user.name T && git config user.email t@atelier.example && git add -A && git commit -qm un", "chaine() { [ $# -gt 0 ] || set -- push; act \"$@\" > journal 2>&1 || true; sed -n 's/^\\[[^]]*\\] *| //p' journal; }", "PATH=$PWD/bin:$PATH chaine push -s REGISTRY_TOKEN=sesame-de-minuit | grep \"Réserve\\|porte\""], sortie: "la Réserve est ouverte" },
      indices: [
        "D'abord <code>echo</code>, avec le secret entre guillemets.",
        "Un secret se lit ainsi : <code>${{ secrets.SON_NOM }}</code>.",
        "Et <code>--password-stdin</code>, tout au bout, pour dire : « écoute »."
      ],
      reussite: "La porte de la Réserve s'ouvre, et se referme. Dans le journal, il n'y a que des étoiles. M. Hier les regarde longtemps. « Elles sont jolies, dit-il. Elles sont droites. »"
    }
  ],
  fin: "Il attend que les autres soient partis. « J'ai un secret, moi aussi », dit-il. Il sort de derrière 1911 un bocal, entouré de papier. « Une minute. Du mois d'août. Elle est restée collée au fond d'un vieux jour. Je ne l'ai jamais ouverte. J'avais peur que cela s'use. »",
  acquis: "Tu sais où ranger un secret, comment le passer, et que faire quand il a été vu.",
  suite: "Le papier est jauni par en dedans. Il remet le bocal à sa place. « Depuis hier, dit-il, je me demande si ce n'est pas l'inverse. Si cela ne s'use pas de rester fermé. » En haut, un réveil sonne. Déjà. Il fait nuit noire. Enfin, c'est ce qu'on croit."
};

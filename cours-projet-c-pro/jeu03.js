/* Leçon 3 — « Le client d'en bas », épisode 3 : une branche ne touche pas à main, une machine neuve n'a pas la bibliothèque, push et pull_request, checkout puis make.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "Il manque une baleine",
  decor: "bas-pepin",
  decorFin: "bas-hublot",
  avant: "À 20 h 12, une goutte est tombée sur la chaudière. Et la chaudière, c'est Tison.",
  debut: "Trois cents brasses. Mme Embellie déballe le plus beau de ses quatre mille parapluies : le Grand-Pépin. Elle l'ouvre, pour le principe. D'un côté, il pend. « Il lui manque une baleine. » Au même instant, l'œil au hublot, le capitaine : « 9 h 04. Baleine à bâbord. — Justement, dit-elle, il nous en manque une. »",
  but: "Ne rien laisser entrer à bord sans passer par le sas.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le dedans du bateau, c'est <code>main</code>. On n'y entre pas tout droit : on passe d'abord par un sas, une branche. Tu veux une poignée au hublot. Tu l'essaies dans le sas, puis tu reviens voir à bord.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# dans main, hublot.txt contient un mot : rond", "git switch -q -c feat/poignee", "echo \"rond, avec une poignée\" > hublot.txt", "git commit -q -am \"feat: une poignée au hublot\"", "git switch -q main", "cat hublot.txt"],
      reponses: ["rond"],
      faux: [
        { t: "rond, avec une poignée", non: "C'est ce qu'il y a dans le sas. Toi, tu viens de rentrer à bord." },
        { t: "rond\nrond, avec une poignée", non: "Une version à la fois : celle de la branche où tu te trouves." }
      ],
      preuve: { lang: "bash", dans: ["git init -q -b main .; git config user.name T; git config user.email t@cocotte.example", "echo \"rond\" > hublot.txt; git add .; git commit -qm un", "@"] },
      indices: [
        "Le commit est fait. Sur quelle branche ?",
        "L'avant-dernière ligne change de branche. Les fichiers changent avec.",
        "À bord, rien n'a bougé."
      ],
      reussite: "À bord, le hublot n'a pas de poignée. Si elle s'arrache, elle s'arrachera dans le sas. « C'est rassurant, un sas », dit Tison. Il en voudrait un autour de lui.",
      trouve: "Une branche : on y casse ce qu'on veut, <code>main</code> n'en sait rien."
    },
    {
      type: "toucher",
      recit: "Le sas a un gardien : Tourteau, un crabe. Une pince verte, une pince rouge, et pas un mot de trop. Il lève la rouge. <code>mysql/mysql.h: No such file or directory</code>. Chez toi, pourtant, tout compile.",
      demande: "Que manque-t-il à sa liste, juste avant <code>make</code> ?",
      choix: [
        { t: "<code>run: make clean</code>", non: "Nettoyer quoi ? Sa machine est neuve à chaque fois. Il n'y a rien dessus, et c'est bien le problème." },
        { t: "<code>run: sudo apt-get update && sudo apt-get install -y libmysqlclient-dev</code>", oui: true },
        { t: "<code>runs-on: chez-moi</code>", non: "Il dirait toujours oui. Un gardien qui ne vérifie que chez toi ne garde rien." },
        { t: "<code>run: echo \"ça marche chez moi\"</code>", non: "Il a déjà entendu cette phrase. Il lève la pince rouge un peu plus haut." }
      ],
      indices: [
        "Lis ce qu'il dit : un fichier est introuvable.",
        "Ce fichier-là, tu l'as installé un jour, chez toi. Lui, jamais.",
        "Une machine neuve n'a que ce qu'on lui donne."
      ],
      reussite: "Pince verte. Chez toi, la bibliothèque est là depuis si longtemps que tu l'avais oubliée. Tourteau, lui, oublie tout, tous les jours. C'est son métier.",
      trouve: "La machine de la CI est neuve à chaque fois : on lui dit tout ce qu'il faut."
    },
    {
      type: "ecrire",
      recit: "Voici la consigne accrochée dans le sas. Tu pousses ta branche. Tu te relis, tu es content de toi, et tu ouvres une demande de fusion vers <code>main</code>.",
      demande: "Combien de fois Tourteau lève-t-il une pince ? En chiffres.",
      montre: ["name: CI", "on: [push, pull_request]", "jobs:", "  sas:", "    runs-on: ubuntu-latest", "    steps:", "      - run: echo \"une pince\""],
      reponses: ["2"],
      faux: [
        { t: "1", non: "La deuxième ligne a deux mots entre ses crochets. Il s'est passé deux choses." },
        { t: "0", non: "Il ne dort jamais. Un envoi, et il est déjà là." }
      ],
      preuve: { lang: "actions", dans: ["# .github/workflows/ci.yml", "@", "# terminal", "git init -q -b main .; git config user.name T; git config user.email t@cocotte.example; git add -A; git commit -qm un", "{ act push; act pull_request; } > sortie 2> /dev/null", "grep -c '| une pince' sortie"], sortie: "2" },
      indices: [
        "Que dit la ligne <code>on:</code> ?",
        "Elle nomme deux événements.",
        "Tu as poussé, puis tu as ouvert une demande."
      ],
      reussite: "Une fois pour l'envoi, une fois pour la demande. « Deux fois la même question, dit Tison. — Oui, dit le crabe. — Et ça ne vous ennuie pas ? — Non. »",
      trouve: "<code>on: [push, pull_request]</code> : à chaque envoi, et à chaque demande de fusion."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La consigne d'origine a pris l'eau. On la réécrit. Tourteau arrive les pinces vides, sur une machine vide : ton code, il faut d'abord qu'il aille le chercher.",
      demande: "En deux lignes : récupère le dépôt avec <code>actions/checkout</code>, version 4, puis lance make.",
      montre: ["jobs:", "  build:", "    runs-on: ubuntu-latest", "    steps:", "      @"],
      reponses: ["- uses: actions/checkout@v4\n- run: make"],
      faux: [
        { t: "- run: make", non: "Fabriquer quoi ? Il n'y a pas un fichier devant lui." },
        { t: "- run: make\n- uses: actions/checkout@v4", non: "Il fabrique d'abord, et va chercher le code ensuite." },
        { t: "- run: actions/checkout@v4\n- run: make", non: "Ce n'est pas une commande. C'est une brique toute faite, et on l'emploie : un autre mot, en anglais." }
      ],
      preuve: { lang: "actions", dans: ["# consigne.yml", "@", "# Makefile.txt", "app:", "\techo fabriquee > app", "# terminal", "mkdir -p .github/workflows; mv Makefile.txt Makefile; { printf 'name: CI\\non: push\\n'; cat consigne.yml; } > .github/workflows/ci.yml; rm consigne.yml", "git init -q -b main .; git config user.name T; git config user.email t@cocotte.example; git add -A; git commit -qm un", "act push > sortie 2>&1 && echo \"pince verte\" || echo \"pince rouge\""], sortie: "pince verte" },
      indices: [
        "Deux étapes, donc deux tirets.",
        "La première emploie une brique toute faite : <code>uses</code>.",
        "La seconde lance une commande : <code>run</code>."
      ],
      reussite: "Pince verte. La poignée entre à bord, relue, compilée, vérifiée. Le capitaine l'essaie. Elle tourne. « 16 h 20. Première chose neuve à bord. »"
    }
  ],
  fin: "Le Grand-Pépin tient debout, à peu près. Un côté pend, comme une oreille de chien. « Sept baleines sur huit, calcule le capitaine. Il protège aux sept huitièmes. — Et le dernier huitième ? demande Tison. — Il faudra ne pas s'y mettre », dit Mme Embellie. Derrière le hublot, dans le noir, quelque chose de très gros souffle.",
  acquis: "Tu sais travailler sur une branche, et la faire contrôler par une machine neuve.",
  suite: "« 9 h 04, baleine. 14 h 30, baleine. 23 h 59, baleine. » Le capitaine pose son crayon. « La même : une tache blanche au menton. Elle nous suit. — Elle a faim », dit Maître Beaufixe. Tison regarde passer l'œil, énorme. « Elle a surtout l'air de faire sa tournée. »"
};

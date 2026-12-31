/* Leçon 17 — « Dragon méchant », épisode 17 : vérifier plus tôt, lire le code ou frapper à la porte, ce qui bloque et ce qui attend, un travail « securite ».
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "Tout le monde à gauche",
  decor: "frousse-gauche",
  decorFin: "frousse-chaine",
  avant: "La tour est faite de petites boîtes, bien fermées. Et le général Estoc a retrouvé son badge, celui qui ouvre tout.",
  debut: "Vendredi. Un livre dit : « déplacez la sécurité vers la gauche. » La régente a donné l'ordre ce matin. Les gardes, le guetteur, Cerbère, tout le monde est maintenant du côté gauche de la tour. Elle penche un peu. « Je crois que ce n'est pas tout à fait cela », dis-tu.",
  but: "Faire vérifier la sécurité par la chaîne, à chaque changement.",
  etapes: [
    {
      type: "toucher",
      recit: "Quand on change quelque chose à la tour, cela passe par une chaîne : on écrit, on relit, on essaie, on emballe, on livre. Dessine-la : elle va de gauche à droite. Le livre parlait de cette gauche-là.",
      demande: "Que veut dire « vers la gauche » ?",
      choix: [
        { t: "Vérifier le plus tard possible : on voit mieux l'ensemble", non: "Et l'on démonte tout, la veille du jour où il fallait livrer." },
        { t: "Vérifier tôt, à chaque commit, quand c'est encore facile à réparer", oui: true },
        { t: "Confier la sécurité à une seule personne, tout à gauche", non: "Elle va s'ennuyer. Et le jour où elle est malade ?" },
        { t: "Vérifier une bonne fois, au tout début", non: "Une fois. Et le changement de demain ?" }
      ],
      indices: [
        "À gauche, c'est le début de la chaîne.",
        "Une faille se répare en deux minutes le jour où on l'écrit. Un mois plus tard, en deux jours.",
        "Ce n'est pas une fois. C'est à chaque fois."
      ],
      reussite: "Les gardes repassent à droite, un par un, sur la pointe des pieds. La tour se redresse, avec un long soupir de toile. « Vous auriez pu le dire avant », dit Secundo.",
      trouve: "<em>Shift left</em> : la sécurité se vérifie tôt, et à chaque commit, comme les essais."
    },
    {
      type: "ecrire",
      recit: "On achète deux machines. La première, le SAST, <em>lit</em> le code, sans jamais le lancer. La seconde, le DAST, ne sait pas lire : elle frappe aux portes de la tour en marche, comme le ferait un inconnu.",
      demande: "Pour chaque trouvaille, S si elle vient du SAST, D si elle vient du DAST.",
      montre: ["# 1  tour/guichet.py, ligne 12 :", "#    une requête collée", "# 2  en répétition, /.git/config", "#    répond 200", "# 3  tour/portes.py, ligne 3 :", "#    un appel à eval()", "# 4  en répétition, il manque", "#    X-Frame-Options"],
      reponses: ["SDSD", "S D S D", "S, D, S, D"],
      faux: [
        { t: "SSSS", non: "Pour savoir ce que répond une adresse, il faut que la tour soit en marche." },
        { t: "DSDS", non: "C'est l'inverse. Celle qui lit donne un fichier et une ligne." }
      ],
      preuve: { lang: "python", dans: ["import re", "print(\"\".join(\"S\" if re.search(r\"\\.py, ligne\", t) else \"D\" for t in re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]))"], sortie: "SDSD" },
      indices: [
        "Un fichier et une ligne : elle a lu.",
        "Une réponse, un en-tête : elle a frappé.",
        "Une lettre par numéro, dans l'ordre."
      ],
      reussite: "L'une voit nos fautes de l'intérieur, l'autre voit notre visage. La professeure de danse, venue pour « un pas à gauche », applaudit les deux. Elle a son carnet.",
      trouve: "SAST : il lit le code, tôt. DAST : il teste l'application qui tourne. Il faut les deux."
    },
    {
      type: "toucher",
      recit: "Premier passage. La machine trouve cinquante-deux choses. Fumiste veut tout arrêter jusqu'à Noël. La régente veut éteindre la machine. « Elle est très malpolie », dit-elle.",
      demande: "Laquelle doit bloquer la livraison, là, tout de suite ?",
      choix: [
        { t: "Une clé écrite en toutes lettres dans le code", oui: true },
        { t: "Une pièce avec une petite faille, dans une fonction qu'on n'utilise pas", non: "On la note, on fixe un jour. On ne ferme pas la tour pour elle." },
        { t: "Un commentaire mal rangé", non: "Ce n'est même pas elle qui s'en occupe." },
        { t: "Toutes : au moindre rouge, plus rien ne passe", non: "Au bout de trois jours, tout le monde aura appris à la contourner." }
      ],
      indices: [
        "Qu'est-ce qui serait déjà trop tard, une fois livré ?",
        "Critique : on arrête. Moyen : on note, et l'on s'en occupe.",
        "Rappelle-toi mercredi de la semaine dernière."
      ],
      reussite: "Une seule lampe rouge, sur les cinquante-deux. On la répare dans l'heure. Les autres ont chacune leur petit papier, avec une date. « C'est presque reposant », dit Fumiste.",
      trouve: "Critique : la chaîne bloque. Moyen : un ticket, une date. Une machine qui bloque tout finit débranchée."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il manque deux étapes au travail <code>securite</code>. <em>Secrets</em> fouille l'histoire, avec <code>gitleaks</code>, sans recopier ce qu'il trouve. <em>Code</em> lit tout le dossier <code>tour</code>, avec <code>bandit -r</code>, et ne parle que du sérieux : <code>-ll</code>.",
      demande: "Écris ces deux étapes : <code>name</code> et <code>run</code>, pour chacune.",
      montre: ["jobs:", "  securite:", "    runs-on: ubuntu-latest", "    steps:", "      - uses: actions/checkout@v4", "      @"],
      reponses: ["- name: Secrets\n  run: gitleaks detect --source . --redact\n- name: Code\n  run: bandit -r tour -ll", "- name: Secrets\n  run: gitleaks detect --redact --source .\n- name: Code\n  run: bandit -r tour -ll", "- name: Secrets\n  run: gitleaks detect --source . --redact\n- name: Code\n  run: bandit -ll -r tour"],
      faux: [
        { t: "- name: Secrets\n  run: gitleaks detect --source .\n- name: Code\n  run: bandit -r tour -ll", marche: true, non: "Il trouve. Mais rien ne l'empêche de recopier : le jour où l'on voudra des détails, la clé sera dans le journal, que tout le monde lit." },
        { t: "- name: Secrets\n  run: gitleaks detect --source . --redact\n- name: Code\n  run: bandit -r tour -ll || true", non: "<code>|| true</code> : quoi qu'elle trouve, tout va bien. Tu l'as débranchée." },
        { t: "- name: Secrets\n  run: gitleaks detect --source . --redact", non: "Et la seconde ? Personne ne lit le code." }
      ],
      preuve: { lang: "actions", dans: ["# .github/workflows/ci.yml", "on: push", "@", "# terminal", "mkdir tour; printf 'import sqlite3\\ndef chercher(c, q):\\n    return c.execute(\"SELECT nom FROM registre WHERE nom = %%s\", [q])\\n' > tour/guichet.py", "git init -q -b main .; git config user.name T; git config user.email t@tour.example; git add -A; git commit -qm un", "passe() { act push > ../journal 2>&1 && echo \"$1 : vert\" || echo \"$1 : rouge\"; }", "passe \"la tour, propre\"", "cle=$(printf \"sous le pot\" | sha1sum | cut -c1-40); printf 'api_key = \"%s\"\\n' $cle > tour/cles.py; git add -A; git commit -qm deux; passe \"une clé dans le code\"", "detail() { { gitleaks detect --source . --verbose \"$@\" 2>&1 || true; } | grep -q $cle && echo oui || echo non; }", "echo \"en détail, il la recopie : $(detail) ; avec --redact : $(detail --redact)\"", "git reset -q --hard HEAD~1; printf 'def ouvrir(mot):\\n    return eval(mot)\\n' > tour/portes.py; git add -A; git commit -qm trois; passe \"un eval()\""], sortie: "la tour, propre : vert\nune clé dans le code : rouge\nen détail, il la recopie : oui ; avec --redact : non\nun eval() : rouge" },
      indices: [
        "Deux tirets, un par étape. Et sous chaque <code>name</code>, son <code>run</code>, aligné.",
        "La première commande, tu l'as déjà écrite. Ajoute <code>--redact</code>.",
        "La seconde : <code>bandit -r tour -ll</code>."
      ],
      reussite: "Désormais, c'est la chaîne qui se méfie, à chaque changement, jour et nuit, sans jamais bâiller. Elle ne remplace pas ton œil. Mais elle laisse à ton œil le temps de réfléchir."
    }
  ],
  fin: "Le soir, tu relis le journal du guet, celui d'hier. Quelqu'un l'a ouvert, jeudi, à 17 h 40. Le badge du général. Il l'a gardé onze minutes. Onze minutes, c'est largement assez pour lire quinze lignes, et les relire avec un doigt dessous.",
  acquis: "Tu sais installer dans la chaîne les contrôles qui n'oublient jamais.",
  suite: "Demain, c'est le 1er avril. Tison a déjà accroché un poisson dans le dos de tout le monde, Cerbère en a trois. « Et s'il se passait quelque chose de sérieux, demain ? » demande la régente. « Personne ne nous croirait », dit Tison. Il est minuit moins cinq."
};

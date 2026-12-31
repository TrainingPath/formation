/* Leçon 20 — « On livre demain », épisode 20 : la durée de toute la chaîne, l'accord avant de livrer, ce qu'on ne confie pas, redemander avant de s'inquiéter.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Soixante-six paires",
  decor: "demain-schema",
  decorFin: "demain-lunettes",
  avant: "M. Hier a livré vendredi deux fois, pour ne jamais arriver au 14. Il s'est excusé. « Livrons-le, a-t-il dit. Même vide. »",
  debut: "Dimanche soir. Tout est branché. On pousse, et la chaîne vérifie, emballe, répète, range, attend qu'on lui dise oui, et livre. Mme Matin a tout dessiné sur le mur, avec des flèches. Devant la porte, quelqu'un a posé un gros carton, sans un mot dessus. Personne n'ose l'ouvrir. On fait le tour du carton.",
  but: "Tenir toute la chaîne dans sa tête, d'un bout à l'autre.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Première question, la plus importante, dit Mme Matin : combien de temps ? « Dix minutes, on attend. Une heure, on fait autre chose, et l'on passe à côté. » Certains travaux partent ensemble. D'autres attendent.",
      demande: "Combien de minutes, du premier au dernier ?",
      montre: ["jobs:", "  essais:       # trois minutes", "    steps: [{ run: \"sleep 180\" }]", "  qualite:      # une minute", "    steps: [{ run: \"sleep 60\" }]", "  image:        # deux minutes", "    needs: [essais, qualite]", "    steps: [{ run: \"sleep 120\" }]", "  repetition:   # une minute", "    needs: image", "    steps: [{ run: \"sleep 60\" }]"],
      reponses: ["6"],
      faux: [
        { t: "7", non: "Tu as tout ajouté. Les deux premiers partent ensemble : la minute de Mlle Virgule est cachée dans les trois autres." },
        { t: "3", non: "Ce serait le cas si personne n'attendait personne. L'image attend. La répétition aussi." },
        { t: "4", non: "L'image attend les <em>deux</em>. Celui qui compte, c'est le plus lent." }
      ],
      preuve: { lang: "bash", dans: ["cat > ci.yml <<'FIN'", "@", "FIN", "python3 - <<'FIN'", "import yaml", "travaux = yaml.safe_load(open(\"ci.yml\"))[\"jobs\"]", "fini = {}", "def fin(nom):", "    if nom not in fini:", "        attend = travaux[nom].get(\"needs\", [])", "        fini[nom] = max([fin(x) for x in ([attend] if isinstance(attend, str) else attend)], default=0) + sum(int(e[\"run\"].split()[1]) for e in travaux[nom][\"steps\"])", "    return fini[nom]", "print(max(map(fin, travaux)) // 60)", "FIN"] },
      indices: [
        "Lesquels n'attendent personne ? Ils partent en même temps.",
        "L'image part quand le plus lent des deux a fini.",
        "Trois, puis deux, puis une."
      ],
      reussite: "Six minutes. Le temps d'un thé. « On les attendra », dit Mme Matin. C'est à cela qu'on reconnaît une bonne chaîne : personne n'a envie de la contourner.",
      trouve: "La durée d'une chaîne est celle de son chemin le plus long, pas la somme de tout."
    },
    {
      type: "ordonner",
      recit: "Deuxième marche, celle qui livre. Il y a une chose nouvelle dedans : au milieu, la chaîne s'arrête, elle allume une lampe orange, et elle attend. Quelqu'un doit dire oui.",
      demande: "Range tout, à partir de l'étiquette.",
      morceaux: ["On pousse l'étiquette", "L'image se construit, et se range à la Réserve", "La chaîne s'arrête, et attend un accord", "Quelqu'un approuve", "Demain se déroule sur le monde", "On lui demande s'il va bien"],
      intrus: [
        { t: "On relance tous les essais", non: "Ce travail-là est déjà passé par <code>main</code>, et par tous les contrôles. Il n'a plus rien à prouver." }
      ],
      indices: [
        "D'abord fabriquer, ensuite demander la permission de livrer.",
        "L'accord vient juste avant la Trappe.",
        "Et l'on ne s'en va pas sans avoir pris des nouvelles."
      ],
      reussite: "La lampe orange. Mme Matin la regarde longtemps. C'est à elle de dire oui. Une seule chose à faire, par nuit. Un seul mot.",
      trouve: "La chaîne exécute. Un humain choisit le moment : elle attend son accord avant de livrer."
    },
    {
      type: "toucher",
      recit: "« Et si on lui apprenait aussi à dire oui ? propose Tison. Comme ça, on n'aurait plus rien à… » Il s'arrête. Il n'aime pas la fin de sa phrase.",
      demande: "Lequel de ces gestes ne confie-t-on pas à la chaîne ?",
      choix: [
        { t: "Lancer les essais", non: "Elle le fait mieux que nous. Elle n'oublie jamais, et elle ne s'ennuie pas." },
        { t: "Ranger l'image sous le bon numéro", non: "Elle ne se trompe jamais d'étagère. M. Hier, une fois sur dix." },
        { t: "Décider que c'est le moment", oui: true },
        { t: "Demander à demain s'il va bien", non: "Elle demande toutes les nuits. Nous, on oubliait." }
      ],
      indices: [
        "Trois de ces gestes sont toujours les mêmes.",
        "Le quatrième dépend de tout le reste : du temps, des gens, de l'envie.",
        "Cela s'appelle une décision."
      ],
      reussite: "Écrire, relire, décider. Le reste, la chaîne. On le note au bas du dessin. Il reste très peu de lignes de notre côté. Elles ont l'air plus grandes.",
      trouve: "On automatise les gestes. On garde les décisions : écrire, relire, choisir le moment."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier réglage. Certaines nuits, demain est un peu long à s'éveiller. Inutile de crier au premier silence : on lui redemande, cinq fois, toutes les cinq secondes. Dès qu'il répond bien, on s'arrête là, et c'est gagné : <code>exit 0</code>.",
      demande: "Écris les deux lignes de la boucle : demander sa santé à <code>http://monde.example/sante/</code> et, si c'est bon, sortir ; sinon, patienter.",
      montre: ["for i in 1 2 3 4 5; do", "  @", "done", "exit 1"],
      reponses: ["curl -fs http://monde.example/sante/ && exit 0\nsleep 5", "curl -sf http://monde.example/sante/ && exit 0\nsleep 5", "curl -f -s http://monde.example/sante/ && exit 0\nsleep 5", "curl -s -f http://monde.example/sante/ && exit 0\nsleep 5"],
      exige: { motif: "&&\\s*exit\\s+0", non: "Il sort au premier essai, que la réponse soit bonne ou non. Il ne faut sortir que si c'est bon." },
      faux: [
        { t: "curl -s http://monde.example/sante/ && exit 0\nsleep 5", non: "Il répond « non », et l'on s'en va, très content." },
        { t: "curl -fs http://monde.example/sante/; exit 0\nsleep 5", non: "Il sort au premier essai, que la réponse soit bonne ou non. Il ne faut sortir que si c'est bon." },
        { t: "sleep 5\ncurl -fs http://monde.example/sante/", non: "On demande cinq fois, et l'on n'écoute jamais. À la fin, c'est toujours rouge." }
      ],
      preuve: { lang: "bash", dans: ["cat > boucle.sh <<'FIN'", "@", "FIN", "essai() { local quoi=\"$1\"; shift; local n=0; (curl() { n=$((n+1)); [ \"$1\" = -s ] && [ \"$2\" != -f ] && return 0; local r=$(echo \"$reponses\" | cut -d' ' -f$n); [ \"$r\" = 200 ]; }; sleep() { :; }; reponses=\"$*\"; . ./boucle.sh > /dev/null) && echo \"$quoi : vert\" || echo \"$quoi : rouge\"; }", "essai \"il répond tout de suite\" 200 200 200 200 200", "essai \"il s'éveille au troisième\" 503 503 200 200 200", "essai \"il ne s'éveille pas\" 503 503 503 503 503"], sortie: "il répond tout de suite : vert\nil s'éveille au troisième : vert\nil ne s'éveille pas : rouge" },
      indices: [
        "La même question que jeudi, avec ses deux petites lettres.",
        "« Et si c'est bon, alors sors » : <code>&amp;&amp; exit 0</code>.",
        "Sinon, on arrive à la ligne suivante : <code>sleep</code>, et un nombre."
      ],
      reussite: "Lundi est livré. Il s'est éveillé à la deuxième question, en s'étirant. La lampe est verte, le thé est tiède. Il n'est que minuit dix. On n'a plus d'excuse. On ouvre le carton."
    }
  ],
  fin: "Dedans, soixante-six petites boîtes. Dans chacune, une paire de lunettes. Noires. Tison en met une, et entre dans le mur. « On n'y voit rien ! — C'est fait pour, dit M. Hier. C'est pour mardi. Il n'y aura rien à voir. » Rosée a trouvé la sienne. Elle est minuscule. Elle lui va très bien.",
  acquis: "Tu sais lire une chaîne entière, dire combien elle dure, et ce qu'on ne lui confiera jamais.",
  suite: "« Bon, dit Tison. Lundi, c'est fait. Mardi, la chaîne s'en occupera. Et nous, mardi, qu'est-ce qu'il nous reste à faire ? — Rien », dit Mme Matin. Elle s'arrête. Elle le redit, tout bas. Elle regarde la commande, sur le mur. « Rien. » Et elle éclate de rire."
};

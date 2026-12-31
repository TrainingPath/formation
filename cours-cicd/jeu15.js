/* Leçon 15 — « On livre demain », épisode 15 : quel numéro, combien de nouveautés, ce qu'est une rupture, lire puis étiqueter.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Le numéro du jour",
  decor: "demain-ourlet",
  decorFin: "demain-yeux",
  avant: "Le Relecteur a refusé la fête. « Le matin, vous n'en aurez plus besoin. » Et quelqu'un a mis un manteau jaune sur les épaules de Mme Matin.",
  debut: "Mardi soir. Il reste une semaine. Chaque jour qui sort d'ici porte un numéro, cousu dans l'ourlet. Trois nombres, avec des points. Personne ne les lit jamais, sauf M. Hier. « Ils disent tout, dit-il. Il suffit de savoir écouter. » Ce soir, il t'apprend à les coudre.",
  but: "Donner à une version un numéro qui dit ce qu'elle change.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Demain, c'est le premier jour du vrai printemps. Le dernier numéro cousu, c'était <code>1.4.2</code>. On relit ce qui a changé depuis. Rien n'est cassé, tout ce qui marchait marche encore.",
      demande: "Quel numéro coudre ?",
      montre: ["git log v1.4.2..HEAD --format=%s", "# feat: des hirondelles", "# fix: une averse trop longue", "# chore: repeindre les nuages", "# feat: l'odeur de la terre mouillée"],
      reponses: ["1.5.0"],
      faux: [
        { t: "1.4.3", non: "Ce serait pour des réparations seulement. Il y a des hirondelles." },
        { t: "1.5.2", non: "Quand le nombre du milieu monte, celui de droite repart de zéro." },
        { t: "2.0.0", non: "Celui-là annonce que quelque chose d'ancien ne marche plus. Or tout marche encore." },
        { t: "1.6.0", non: "Deux nouveautés, mais une seule version. On monte d'un cran, pas d'un cran par oiseau." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "jour \"chore: mardi\" jour.txt 0; git tag -a v1.4.2 -m \"Mardi\"", "n=0; for m in \"feat: l'odeur de la terre mouillée\" \"chore: repeindre les nuages\" \"fix: une averse trop longue\" \"feat: des hirondelles\"; do n=$((n+1)); jour \"$m\" jour.txt $n; done", "{", "@", "} | sed 's/^/# /' > dit", "cat > vu <<'FIN'", "@", "FIN", "tail -n +2 vu | cmp - dit || exit 1", "IFS=. read -r a b c <<< \"$(git describe --tags --abbrev=0 | tr -d v)\"", "if git log v1.4.2..HEAD --format=%s%b | grep -q \"^[a-z]*!:\\|BREAKING\"; then echo \"$((a+1)).0.0\"; elif git log v1.4.2..HEAD --format=%s | grep -q \"^feat\"; then echo \"$a.$((b+1)).0\"; else echo \"$a.$b.$((c+1))\"; fi"] },
      indices: [
        "À droite : on répare. Au milieu : on ajoute. À gauche : on casse.",
        "Y a-t-il au moins un <code>feat</code> ?",
        "Un cran au milieu. Et tout ce qui est à droite retombe à zéro."
      ],
      reussite: "Un, cinq, zéro. M. Hier coud, et coupe le fil avec les dents. « Des hirondelles, dit-il. Il y en avait, en 1911. »",
      trouve: "<code>fix</code> : le dernier nombre. <code>feat</code> : celui du milieu, et le dernier repart de zéro."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Avec le jour, on affiche toujours une petite feuille : ce qu'il y a de nouveau. Elle s'écrit presque toute seule. Le peintre de nuages est vexé : lui n'y est jamais. « Les gens s'en fichent », dit M. Hier, gentiment.",
      demande: "Combien de lignes, sous « Nouveautés » ?",
      montre: ["# le même travail que tout à l'heure", "git log v1.4.2..HEAD --format=%s | grep \"^feat\""],
      reponses: ["2"],
      faux: [
        { t: "4", non: "Il y a quatre commits. Mais <code>grep</code> n'en laisse passer que certains." },
        { t: "3", non: "L'averse trop longue ira sous « Corrections ». Ce n'est pas une nouveauté, qu'elle s'arrête." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "jour \"chore: mardi\" jour.txt 0; git tag -a v1.4.2 -m \"Mardi\"", "n=0; for m in \"feat: l'odeur de la terre mouillée\" \"chore: repeindre les nuages\" \"fix: une averse trop longue\" \"feat: des hirondelles\"; do n=$((n+1)); jour \"$m\" jour.txt $n; done", "{", "@", "} | wc -l"] },
      indices: [
        "On ne garde que les messages qui commencent par un certain mot.",
        "Lesquels annoncent quelque chose de neuf ?",
        "Un oiseau, une odeur."
      ],
      reussite: "Des hirondelles, et l'odeur de la terre mouillée. C'est affiché. Le peintre a ajouté tout petit, au crayon : « et des nuages propres ».",
      trouve: "Des messages bien rangés écrivent tout seuls la liste des nouveautés."
    },
    {
      type: "toucher",
      recit: "« Et lui ? » dit Rosée. Le 14 mars. Un jour sans marché, sans vent, sans pain. Tout ce qui comptait sur la veille n'y trouvera plus rien. Il lui faut pourtant un numéro. Le précédent sera <code>1.9.0</code>.",
      demande: "Lequel ?",
      choix: [
        { t: "<code>1.9.1</code> : on n'y a rien changé", non: "On a tout enlevé. Pour qui attendait son pain, c'est un changement." },
        { t: "<code>1.10.0</code> : c'est un jour de plus", non: "Il n'ajoute rien. Il retire." },
        { t: "<code>2.0.0</code> : plus rien de ce qu'on connaissait n'y marche", oui: true },
        { t: "Aucun : ce n'est pas vraiment un jour", non: "Il commence, il a un midi, il finit. C'est un jour. Il a droit à son numéro." }
      ],
      indices: [
        "Est-ce que quelque chose d'ancien cesse de marcher ?",
        "Cela s'appelle une rupture. Une seule suffit.",
        "C'est le nombre de gauche qui le dit."
      ],
      reussite: "Deux, zéro, zéro. M. Hier enfile l'aiguille, et n'y arrive pas. Rosée le fait pour lui. « Il n'y a jamais eu de 2 », dit-il. Le premier jour du monde était déjà un 1.",
      trouve: "Une rupture : le premier nombre monte, les autres repartent de zéro."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Pour demain, en attendant, à toi. On relit ce qui a changé depuis <code>v1.4.2</code>, une ligne par commit. On pose une vraie étiquette, <code>v1.5.0</code>, datée, signée, avec un message : « Des hirondelles ». Et on l'envoie.",
      demande: "Écris les trois commandes.",
      reponses: ["git log v1.4.2..HEAD --oneline\ngit tag -a v1.5.0 -m \"Des hirondelles\"\ngit push origin v1.5.0"],
      faux: [
        { t: "git log v1.4.2..HEAD --oneline\ngit tag v1.5.0\ngit push origin v1.5.0", non: "Celle-là n'a ni date, ni nom, ni message. C'est un bout de papier. Il faut une étiquette annotée." },
        { t: "git log --oneline\ngit tag -a v1.5.0 -m \"Des hirondelles\"\ngit push origin v1.5.0", non: "Tu as relu toute l'histoire du monde. On demande seulement depuis <code>v1.4.2</code>." },
        { t: "git log v1.4.2..HEAD --oneline\ngit tag -a v1.5.0 -m \"Des hirondelles\"\ngit push", non: "Tes commits sont partis. L'étiquette, elle, est restée sur la table : il faut l'envoyer par son nom." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git symbolic-ref HEAD refs/heads/main; git config --global user.name \"Mme Matin\"", "jour() { local m=\"$1\" f=\"$2\"; shift 2; page \"$f\" \"$@\"; photo \"$m\"; }", "git config --global pull.rebase false; git config --global push.autoSetupRemote true", "git init -q --bare -b main armoire", "git clone -q armoire atelier 2> /dev/null; cd atelier; git symbolic-ref HEAD refs/heads/main", "rosee() { local m=\"$1\" f=\"$2\"; shift 2; [ -d ../chez-rosee ] || git clone -q ../armoire ../chez-rosee; (cd ../chez-rosee; git config user.name Rosée; git pull -q; page \"$f\" \"$@\"; photo \"$m\"; git push -q) > /dev/null 2>&1; }", "jour \"chore: mardi\" jour.txt 0; git tag -a v1.4.2 -m \"Mardi\"; git push -q; git push -q origin v1.4.2", "jour \"fix: une averse trop longue\" jour.txt 1; jour \"feat: des hirondelles\" jour.txt 2", "{", "@", "} > lu 2> /dev/null", "sed 's/^[0-9a-f]* //' lu", "git -C ../armoire for-each-ref refs/tags/v1.5.0 --format='%(refname:short) %(objecttype) %(contents:subject)'"], sortie: "feat: des hirondelles\nfix: une averse trop longue\nv1.5.0 tag Des hirondelles" },
      indices: [
        "Deux points entre les deux : depuis l'étiquette, jusqu'à <code>HEAD</code>.",
        "<code>-a</code>, pour une étiquette annotée. <code>-m</code>, pour son message.",
        "Une étiquette ne part pas avec le reste : <code>git push origin</code>, et son nom."
      ],
      reussite: "Cousu. Demain s'appelle 1.5.0, et il y a des hirondelles dedans. On le roule. Il est minuit moins dix, et pour une fois, personne ne court."
    }
  ],
  fin: "En rapportant la copie, Tison marche à reculons. « Il a encore posé une question », dit-il. On n'aime plus beaucoup ses questions. Mme Matin met ses lunettes, et la lit une première fois sans rien dire. Puis tout haut.",
  acquis: "Tu sais lire dans une histoire le numéro qu'elle mérite, et poser une étiquette qui ne bougera plus.",
  suite: "« Est-ce que vous avez les yeux fragiles ? » Un silence. « C'est une menace, dit Tison. — C'est une drôle de question », dit Mlle Virgule. Rosée cligne des yeux, l'un après l'autre, pour essayer. « Je ne sais pas, dit-elle. Je ne m'en suis jamais servie le jour. »"
};

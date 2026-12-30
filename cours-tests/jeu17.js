/* Leçon 17 — « Les Presque », épisode 17 : le linter lit, le formateur range, et le rangement part dans son propre commit.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "Le grand ménage",
  decor: "port-20",
  decorFin: "quai-reflet",
  avant: "Le vrai Rame est revenu, et partage le bac avec l'autre : il a pris les dimanches. Preuve les a regardés longtemps. Puis elle a dit qu'on devrait ranger. Elle ne sait toujours pas ce que tu as lu dans le registre.",
  debut: "Dimanche prochain, d'autres viendront peut-être. Il faut que le port soit présentable. Preuve passe devant, et fait des remarques : elle ne touche à rien. L'autre Tison passe derrière, et range : il ne fait aucune remarque. « À eux deux, dit Tison, vautré sur un cageot, ils sont insupportables. »",
  but: "Range le port, et trouve ce qui se cachait sous le désordre.",
  etapes: [
    {
      type: "toucher",
      recit: "La pancarte des billets : dix pièces par jour, deux de moins pour les gens d'ici. Preuve la lit, le nez dessus, sans rien essayer. Elle fait trois remarques, comme <code>flake8</code>, son outil de métier.",
      demande: "Laquelle cache un vrai bug ?",
      montre: ["1  import datetime", "2  ", "3  ", "4  def prix_du_billet(jours):", "5      prix=jours * 10", "6      reduit = prix - 2", "7      return prix", "", "1: F401 'datetime' imported but unused", "5: E225 missing whitespace around operator", "6: F841 local variable 'reduit' is assigned to but never used"],
      choix: [
        { t: "F401", non: "Un outil sorti pour rien. Cela encombre, cela ne ment pas." },
        { t: "E225", non: "Il manque des espaces autour du signe égal. C'est laid, et le prix est le même." },
        { t: "F841", oui: true }
      ],
      preuve: { lang: "bash", avant: ["page prix.py \"import datetime\" \"\" \"\" \"def prix_du_billet(jours):\" \"    prix=jours * 10\" \"    reduit = prix - 2\" \"    return prix\""], ecran: ["cat -n prix.py | sed 's/^ *//; s/\\t/  /'", "echo", "flake8 --format='%(row)d: %(code)s %(text)s' prix.py || true"], dans: ["flake8 prix.py | grep reduit | cut -d' ' -f2"] },
      indices: [
        "Deux de ces remarques ne changent rien au prix.",
        "La troisième parle d'une valeur calculée, et oubliée.",
        "<code>reduit</code> : à quoi sert-il, ensuite ?"
      ],
      reussite: "Le prix réduit est calculé, et personne ne s'en sert. Tout le monde paie plein tarif, et aucune fiche ne l'avait vu. Preuve n'a rien fait tourner. Elle a <em>lu</em>.",
      trouve: "Le linter (flake8, ruff) lit le code sans l'exécuter, et signale les erreurs probables."
    },
    {
      type: "toucher",
      recit: "L'autre Tison arrive avec un chiffon. Lui, son outil, c'est <code>black</code>. Il remet les espaces, les lignes vides, les guillemets. Il ne demande la permission à personne.",
      demande: "Preuve relit derrière lui. Lesquelles de ses remarques restent ?",
      montre: ["import datetime", "", "", "def prix_du_billet(jours):", "    prix = jours * 10", "    reduit = prix - 2", "    return prix"],
      choix: [
        { t: "Aucune : tout est propre", non: "Tout est <em>droit</em>. Mais il n'a rien ajouté, rien retiré : l'outil inutile est toujours là." },
        { t: "F401 et F841 : il refait la forme, jamais le sens", oui: true },
        { t: "Les trois : il n'a fait que passer", non: "Les espaces, c'est justement son affaire. Il n'en a pas oublié un." }
      ],
      preuve: { lang: "bash", sortie: "F401 F841", avant: ["page prix.py \"import datetime\" \"\" \"\" \"def prix_du_billet(jours):\" \"    prix=jours * 10\" \"    reduit = prix - 2\" \"    return prix\"", "black -q prix.py"], ecran: ["cat prix.py"], dans: ["flake8 prix.py | cut -d' ' -f2 | paste -sd' '"] },
      indices: [
        "Il s'occupe de la mise en page.",
        "Une seule des trois remarques parlait de mise en page.",
        "Celle des espaces."
      ],
      reussite: "Le prix est toujours faux, mais admirablement présenté. « Je ne me permettrais pas de changer le sens », dit l'autre Tison, en pliant son chiffon en quatre.",
      trouve: "Le formateur (black) refait la mise en page, toujours pareil. Il ne corrige pas les bugs."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à réparer. Une ligne suffit. Preuve la fixe depuis dix minutes, sans y toucher : c'est la règle, celle qui remarque ne répare pas. Elle souffre beaucoup.",
      demande: "Écris la dernière ligne : le prix réduit doit enfin servir.",
      montre: ["def prix_du_billet(jours):", "    prix = jours * 10", "    reduit = prix - 2", "    @"],
      reponses: ["return reduit"],
      faux: [
        { t: "return prix", non: "C'est la ligne d'avant. Le prix réduit est toujours tout seul dans son coin." },
        { t: "return prix - 2", non: "Le compte est bon ! Mais <code>reduit</code> ne sert toujours à rien, et Preuve a rouvert son carnet." },
        { t: "print(reduit)", non: "Tu l'annonces dans la rue, et le guichet attend toujours sa réponse." }
      ],
      preuve: { lang: "python", sortie: "trois jours : 28\nremarques : aucune", dans: ["import ast", "def remarques(texte):", "    arbre = ast.parse(texte)", "    noms = lambda quoi: {n.id for n in ast.walk(arbre) if isinstance(n, ast.Name) and isinstance(n.ctx, quoi)}", "    sortis = {a.asname or a.name for n in ast.walk(arbre) if isinstance(n, ast.Import) for a in n.names}", "    net = lambda t: [l.rstrip() for l in t.replace(\"'\", '\"').split(\"\\n\") if l.strip()]", "    return sorted((noms(ast.Store) | sortis) - noms(ast.Load)) + ([] if net(ast.unparse(arbre)) == net(texte) else [\"la forme\"])", "source = '''", "@", "'''", "exec(source)", "print(\"trois jours :\", prix_du_billet(3))", "print(\"remarques :\", \", \".join(remarques(source)) or \"aucune\")"] },
      indices: [
        "La bonne valeur est déjà calculée.",
        "Elle a un nom, à la ligne juste au-dessus.",
        "Il suffit de la rendre, elle."
      ],
      reussite: "Vingt-huit. Preuve expire, longuement. Cela fait un an que les gens d'ici paient deux pièces de trop. On les leur rendra. À ceux qui sont encore là.",
      trouve: "Une remarque du linter se lit : derrière « jamais utilisé », il y a souvent un oubli."
    },
    {
      type: "toucher",
      recit: "Le soir, tout est rangé : trois cents lignes déplacées. Et quelque part au milieu, celle du prix. « On envoie tout d'un coup ! dit Tison. Ça ira plus vite. »",
      demande: "Que lui répond-on ?",
      choix: [
        { t: "D'accord : ce qui est fait est fait", non: "Qui relira verra trois cents lignes changées, et ne trouvera jamais celle qui compte." },
        { t: "On n'envoie que le prix, et on oublie le rangement", non: "Il reviendra, une ligne par-ci, une ligne par-là, dans tous les envois à venir." },
        { t: "Deux envois : le rangement tout seul, puis le prix, à part", oui: true }
      ],
      indices: [
        "Pense à la personne qui devra relire.",
        "Une intention à la fois.",
        "La forme d'un côté, le fond de l'autre."
      ],
      reussite: "Deux paquets. Le gros, qu'on feuillette en bâillant. Le petit, qu'on lit. Tison porte le petit.",
      trouve: "Le premier reformatage part seul, dans son propre commit. Ensuite, la machine s'occupe de la forme."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière pancarte, au bout du quai. C'est Tison qui l'a écrite, et cela se voit. Preuve a sorti son carnet. L'autre Tison a fermé les yeux.",
      demande: "Récris-la au propre : même message, et plus une seule remarque.",
      montre: ["import os", "def saluer( nom ):", "    mot=\"Bonsoir, \"+nom", "    return \"Bonsoir, \"+nom", "", "# --- au propre ---", "@"],
      reponses: ["def saluer(nom):\n    return \"Bonsoir, \" + nom", "def saluer(nom):\n    mot = \"Bonsoir, \" + nom\n    return mot", "def saluer(nom):\n    return f\"Bonsoir, {nom}\""],
      faux: [
        { t: "def saluer(nom):\n    mot = \"Bonsoir, \" + nom\n    return \"Bonsoir, \" + nom", non: "Tout est droit, mais <code>mot</code> est toujours calculé pour rien." },
        { t: "def saluer(nom):\n    return \"Bonsoir\"", non: "Plus une remarque, et plus de nom non plus. On change la forme, pas le message." },
        { t: "import os\n\n\ndef saluer(nom):\n    return \"Bonsoir, \" + nom", non: "<code>os</code> est toujours sorti pour rien." }
      ],
      preuve: { lang: "python", sortie: "Bonsoir, Mie\nremarques : aucune", dans: ["import ast", "def remarques(texte):", "    arbre = ast.parse(texte)", "    noms = lambda quoi: {n.id for n in ast.walk(arbre) if isinstance(n, ast.Name) and isinstance(n.ctx, quoi)}", "    sortis = {a.asname or a.name for n in ast.walk(arbre) if isinstance(n, ast.Import) for a in n.names}", "    net = lambda t: [l.rstrip() for l in t.replace(\"'\", '\"').split(\"\\n\") if l.strip()]", "    return sorted((noms(ast.Store) | sortis) - noms(ast.Load)) + ([] if net(ast.unparse(arbre)) == net(texte) else [\"la forme\"])", "source = '''", "@", "'''.split(\"# --- au propre ---\")[1]", "exec(source)", "print(saluer(\"Mie\"))", "print(\"remarques :\", \", \".join(remarques(source)) or \"aucune\")"] },
      indices: [
        "Que se passe-t-il si l'on retire <code>import os</code> ? Rien.",
        "Le même texte est fabriqué deux fois. Une seule suffit.",
        "Une espace de chaque côté du +, aucune juste après la parenthèse."
      ],
      reussite: "Preuve relit. Une fois, deux fois. Elle ouvre la bouche, la referme, et range son carnet. « Rien », dit-elle. L'autre Tison essuie une larme. Tison demande si l'on peut la resalir un peu."
    }
  ],
  fin: "Le port brille. Preuve va au bord du quai, l'autre Tison à côté d'elle, et se penche. Dans l'eau, il y a les maisons, les fenêtres, l'autre Tison à l'envers. « Tiens », dit-elle. Elle agite la main. Dans le reflet, à côté de lui, la place est vide.",
  acquis: "Tu sais ce que fait un linter, ce que fait un formateur, et ce qu'aucun des deux ne fera à ta place.",
  suite: "Elle ne dit rien de plus. Elle note quelque chose dans son carnet, et le referme. Il va falloir lui parler. « Mais comment on dit <em>ça</em> à quelqu'un ? » demande Tison tout bas. L'autre Tison lève la patte, comme à l'école. « Avec des questions », dit-il."
};

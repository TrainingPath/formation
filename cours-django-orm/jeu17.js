/* Leçon 17 — « La Langue fourchue », épisode 17 : transaction.atomic, tout ou rien, et où attraper l'erreur.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "Vous d'abord",
  decor: "table-echange",
  decorFin: "table-ombre",
  avant: "Il y a cent ans, un interprète de douze ans a traduit <code>NULL</code> par « rien ». Le roi a fait murer les portes. Aujourd'hui, les deux camps vont tenter un échange.",
  debut: "Une lampe qui ne s'éteint jamais, contre un an de charbon. « Vous d'abord, dit la reine. — VOUS D'ABORD », dit Madame Un, derrière les briques. Personne ne lâche. Une heure passe. Maître Grabuge s'est assis juste à côté du grand interrupteur, et lit un journal à l'envers.",
  but: "Fais passer la lampe et le charbon au même instant, ou pas du tout.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Premier essai, à blanc. Le ciel a 3 lampes, le fond a 9 sacs. La lampe avance. Et juste à ce moment-là, clic : plus de lumière, tout s'arrête.",
      demande: "Que lit-on dans les registres, une fois la lumière revenue ?",
      montre: ["def echanger():", "    Camp.objects.filter(nom=\"ciel\").update(lampes=F(\"lampes\") - 1)", "    raise RuntimeError(\"Clic.\")", "    Camp.objects.filter(nom=\"fond\").update(sacs=F(\"sacs\") - 1)", "", "try:", "    echanger()", "except RuntimeError:", "    print(Camp.objects.get(nom=\"ciel\").lampes, Camp.objects.get(nom=\"fond\").sacs)"],
      reponses: ["2 9"],
      faux: [
        { t: "3 9", non: "Rien ne ramène la lampe : la première écriture était déjà gravée quand la lumière s'est éteinte." },
        { t: "2 8", non: "Après l'erreur, la dernière ligne n'est jamais lue." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Camp(models.Model):", "    nom = models.CharField(max_length=10)", "    lampes = models.IntegerField(default=0)", "    sacs = models.IntegerField(default=0)", "# console", "from django.db.models import F", "from paix.models import Camp", "Camp.objects.create(nom=\"ciel\", lampes=3); Camp.objects.create(nom=\"fond\", sacs=9)", "@"] },
      indices: [
        "Sans précaution, chaque écriture est définitive tout de suite.",
        "La première a eu lieu. L'erreur vient juste après.",
        "La seconde n'a jamais lieu."
      ],
      reussite: "La lampe est partie, le charbon non. « VOLEURS ! » On rallume : elle avait roulé sous la table. Ce n'était qu'un essai. Mais chacun a eu peur de ce qu'il venait de penser.",
      trouve: "Par défaut, chaque écriture est gravée aussitôt. Si tout s'arrête au milieu, la moitié reste faite."
    },
    {
      type: "toucher", code: true,
      recit: "« Chez nous, dit Monsieur Deux, il y a un mot pour ça. Tout est fait, OU RIEN N'A JAMAIS ÉTÉ FAIT. » On recommence, dans un bloc. Et Maître Grabuge, sans quitter son journal des yeux, tend de nouveau la main.",
      demande: "Quelle ligne ouvre ce bloc ?",
      montre: ["@", "    Camp.objects.filter(nom=\"ciel\").update(lampes=F(\"lampes\") - 1)", "    raise RuntimeError(\"Clic.\")"],
      choix: [
        { t: "try:", non: "Essayer ne défait rien. Et il manquerait la suite : que faire si ça rate ?" },
        { t: "with transaction.atomic():", oui: true },
        { t: "if transaction.atomic:", non: "Cette chose existe, donc « vrai ». On continue, sans la moindre protection." }
      ],
      preuve: { lang: "django", sortie: "lampes : 3", dans: ["# paix/models.py", "from django.db import models", "class Camp(models.Model):", "    nom = models.CharField(max_length=10)", "    lampes = models.IntegerField(default=0)", "# console", "from django.db import transaction", "from django.db.models import F", "from paix.models import Camp", "Camp.objects.create(nom=\"ciel\", lampes=3)", "def essai():", "    @", "try: essai()", "except RuntimeError: print(\"lampes :\", Camp.objects.get().lampes)"] },
      indices: [
        "Un mot de Python ouvre un bloc, et le referme proprement quoi qu'il arrive.",
        "Ce bloc-là vient du module <code>transaction</code>.",
        "On ne peut plus le couper en morceaux : c'est un atome."
      ],
      reussite: "Clic. Le noir. On rallume. La lampe est là, sur son coussin, comme si elle n'avait jamais bougé. Maître Grabuge regarde son interrupteur, vexé. « Matériel de mauvaise qualité », dit-il.",
      trouve: "<code>with transaction.atomic():</code> : si une erreur sort du bloc, tout ce qu'il a écrit est annulé."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Suie, qui ne supporte pas les cris, ajoute une politesse : si le charbon rate, on dit « Tant pis », et l'on n'en parle plus. Il est très content de lui. Il a mis sa politesse <em>dans</em> le bloc.",
      demande: "Le charbon rate. Qu'est-ce qui s'affiche ?",
      montre: ["with transaction.atomic():", "    Camp.objects.filter(nom=\"ciel\").update(lampes=F(\"lampes\") - 1)", "    try:", "        raise RuntimeError(\"Le sac s'est percé.\")", "    except RuntimeError:", "        print(\"Tant pis.\")", "print(\"lampes :\", Camp.objects.get(nom=\"ciel\").lampes)          # il y en avait 3"],
      reponses: ["Tant pis.\nlampes : 2"],
      faux: [
        { t: "Tant pis.\nlampes : 3", non: "Pour que le bloc annule tout, il faut que l'erreur en <em>sorte</em>. Ici, on l'a étouffée dedans : le bloc croit que tout va bien." },
        { t: "lampes : 3", non: "L'erreur a bien été attrapée : on affiche la politesse. Et ensuite ?" }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Camp(models.Model):", "    nom = models.CharField(max_length=10)", "    lampes = models.IntegerField(default=0)", "# console", "from django.db import transaction", "from django.db.models import F", "from paix.models import Camp", "Camp.objects.create(nom=\"ciel\", lampes=3)", "@"] },
      indices: [
        "Qui voit passer l'erreur ? Le bloc, ou seulement le <code>try</code> ?",
        "Le bloc se termine normalement : il grave.",
        "La lampe est donc partie pour de bon."
      ],
      reussite: "La lampe est partie, le charbon est par terre, et personne n'a rien dit. « La politesse, murmure Truchement, ça se met <em>autour</em>. Jamais dedans. J'ai mis cent ans à le comprendre. »",
      trouve: "On n'étouffe jamais une erreur <em>dans</em> un bloc <code>atomic</code> : le <code>try</code> se met autour."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Cette fois, pour de vrai. La reine pose la lampe sur la ligne, entre le soleil et le noir. En face, par la dernière fente du mur, on pousse le charbon. Tison s'est assis sur l'interrupteur. Il ne bougera pas.",
      demande: "En trois lignes : dans un bloc tout ou rien, appelle <code>donner_la_lampe()</code>, puis <code>donner_le_charbon()</code>.",
      reponses: ["with transaction.atomic():\n    donner_la_lampe()\n    donner_le_charbon()"],
      faux: [
        { t: "donner_la_lampe()\ndonner_le_charbon()", non: "Et si quelqu'un déloge Tison entre les deux ? Il manque le bloc." },
        { t: "with transaction.atomic():\n    donner_la_lampe()\ndonner_le_charbon()", non: "La seconde ligne est dehors : la lampe est gravée avant même qu'on ait vu le charbon." },
        { t: "with transaction.atomic:\n    donner_la_lampe()\n    donner_le_charbon()", non: "Il faut ouvrir le bloc pour de bon : des parenthèses, juste après son nom." }
      ],
      preuve: { lang: "django", sortie: "tout va bien : 2 lampes, 8 sacs\nle sac se perce : 2 lampes, 8 sacs", dans: ["# paix/models.py", "from django.db import models", "class Camp(models.Model):", "    nom = models.CharField(max_length=10)", "    lampes = models.IntegerField(default=0)", "    sacs = models.IntegerField(default=0)", "# console", "from django.db import transaction", "from django.db.models import F", "from paix.models import Camp", "Camp.objects.create(nom=\"ciel\", lampes=3); Camp.objects.create(nom=\"fond\", sacs=9)", "PERCE = False", "def donner_la_lampe(): Camp.objects.filter(nom=\"ciel\").update(lampes=F(\"lampes\") - 1)", "def donner_le_charbon():", "    if PERCE: raise RuntimeError(\"Le sac s'est percé.\")", "    Camp.objects.filter(nom=\"fond\").update(sacs=F(\"sacs\") - 1)", "def echanger():", "    @", "for nom, PERCE in [(\"tout va bien\", False), (\"le sac se perce\", True)]:", "    try: echanger()", "    except RuntimeError: pass", "    print(f\"{nom} : {Camp.objects.get(nom='ciel').lampes} lampes, {Camp.objects.get(nom='fond').sacs} sacs\")"] },
      indices: [
        "Une ligne qui ouvre le bloc, deux lignes décalées.",
        "Le bloc : <code>with</code>, puis l'outil du module <code>transaction</code>, et ses parenthèses.",
        "Les deux gestes sont <em>dedans</em>, à la même hauteur."
      ],
      reussite: "Un, deux, trois. La lampe et le charbon se croisent au milieu de la table, au même instant. Personne n'a été le premier. Un grand soupir, des deux côtés du mur."
    }
  ],
  fin: "De l'autre côté, Madame Un prend la lampe dans ses mains. C'est la première fois qu'il y a de la vraie lumière, de ce côté-là. Elle éclaire le mur derrière elle, et son ombre. Une petite ombre grise. Avec, dans le dos, deux ailes repliées.",
  acquis: "Tu sais écrire plusieurs choses d'un seul bloc : toutes, ou aucune.",
  suite: "Tison l'a vue, par la fente. Monsieur Deux aussi. Il s'est placé devant, sans un mot. « Demain, dit-il, DERNIÈRE SÉANCE. TOUT LE MONDE SERA LÀ. » Deux cents messages à lire à voix haute. Truchement tousse. Il a une drôle de voix, depuis ce matin."
};

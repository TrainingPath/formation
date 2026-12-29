/* Leçon 19 — « La Ville qui mue », épisode 19 : timedelta et strftime, la compréhension de dictionnaire, trier avec une clé.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "La nuit d'avant",
  decor: "mue",
  avant: "Lovée a voté, de justesse : on enlève le Clou. Le 21 mars, Vipérine muera, avec toute une ville sur le dos.",
  debut: "La peau de la ville est si tendue qu'on voit la lumière au travers. Vipérine respire à petits coups, pour ne rien casser. « Le 21, c'est samedi. On a largement le temps », dit le bourgmestre. Ficelle compte sur ses nœuds. Elle recompte. « Non », dit-elle.",
  but: "Trouve la vraie nuit de la mue, et mets chacun à sa place.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« On ne mue pas en plein midi, dit Vipérine, un peu gênée. On mue quand tout le monde dort. » La nuit qui touche le 21, c'est celle d'avant.",
      demande: "Quelle date s'affiche, puis comment ?",
      montre: ["from datetime import date, timedelta", "", "fete = date(2026, 3, 21)", "nuit = fete - timedelta(days=1)", "print(nuit)", "print(nuit.strftime(\"%d/%m\"))"],
      reponses: ["2026-03-20\n20/03"],
      faux: [
        { t: "2026-03-20\n20/03/2026", non: "Le motif ne demande que le jour et le mois." },
        { t: "20\n20/03", non: "Une date moins une durée, ça reste une date entière : l'année, le mois, le jour." },
        { t: "2026-03-22\n22/03", non: "On enlève un jour, on ne l'ajoute pas." },
        { t: "2026-03-20\n03/20", non: "<code>%d</code> est le jour, <code>%m</code> le mois. Garde leur ordre." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Un jour de moins que le 21 mars.",
        "Une date toute seule s'affiche année, mois, jour, avec des tirets.",
        "La dernière ligne suit le motif : jour, barre, mois."
      ],
      reussite: "Le 20. « Mais c'est demain soir ! » s'écrie le bourgmestre. Vipérine a le hoquet. Trois cheminées tombent, dans trois filets.",
      trouve: "La mue aura lieu demain, dans la nuit du 20 au 21."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Chaque quartier aura sa corde. Plus on monte, plus il en faut. Ficelle ne va pas écrire vingt et une lignes : elle en écrit une.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["cordes = {q: q * 10 for q in range(1, 4)}", "print(cordes[3])", "print(len(cordes))"],
      reponses: ["30\n3"],
      faux: [
        { t: "40\n4", non: "<code>range(1, 4)</code> s'arrête avant 4. Comme la ronde." },
        { t: "3\n3", non: "3 est la clé. Entre crochets, on demande la valeur qui va avec." },
        { t: "30\n4", non: "Compte les clés : 1, 2, et puis ?" }
      ],
      preuve: { lang: "python" },
      indices: [
        "Entre les accolades : une clé, deux points, une valeur, puis la boucle.",
        "<code>q</code> vaut 1, puis 2, puis 3.",
        "Pour la clé 3, la valeur est 3 fois 10."
      ],
      reussite: "Trente pas de corde pour le quartier 3. « J'ai des nœuds plein la tête », dit Ficelle. Elle dort debout. Basalte la tient par le capuchon.",
      trouve: "Une ligne suffit pour fabriquer tout un dictionnaire."
    },
    {
      type: "toucher", code: true,
      recit: "Les tâches sont écrites sur des bouts de papier, dans un chapeau. Il faut les ranger par heure. Le chapeau, vexé, voudrait bien être rendu.",
      demande: "Quelle clé de tri range les tâches par heure ?",
      montre: ["ordre = sorted(taches, key=@)"],
      choix: [
        { t: "\"heure\"", non: "Un mot ne sait rien faire. <code>key</code> attend une fonction, qui dit quoi regarder." },
        { t: "lambda t: t[\"nom\"]", non: "C'est rangé, mais par ordre alphabétique." },
        { t: "lambda t: t[\"heure\"]", oui: true },
        { t: "len", non: "Toutes les fiches ont la même longueur. Rien ne bouge." }
      ],
      preuve: { lang: "python", dans: ["taches = [", "    {\"nom\": \"tendre les cordes\", \"heure\": 18},", "    {\"nom\": \"vider les greniers\", \"heure\": 9},", "    {\"nom\": \"souffler les lampes\", \"heure\": 23},", "]", "@", "for t in ordre:", "    print(t[\"heure\"], \"h :\", t[\"nom\"])"], sortie: "9 h : vider les greniers\n18 h : tendre les cordes\n23 h : souffler les lampes" },
      indices: [
        "<code>key</code> veut une petite fonction sans nom.",
        "Elle reçoit une tâche, et rend ce qui sert à la ranger.",
        "Ici, on range par <code>\"heure\"</code>."
      ],
      reussite: "Neuf heures, dix-huit heures, vingt-trois heures. La petite fonction n'a même pas de nom. « On ne peut pas la percer, alors ? » s'inquiète Hallebarde.",
      trouve: "<code>key=lambda t: …</code> dit selon quoi on range."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste l'ordre sur la corde : les plus forts devant, contre le Clou. Tout le monde bombe le torse. Tison, lui, bombe tout.",
      demande: "Range <code>equipe</code> dans <code>ordre</code>, selon <code>\"force\"</code>, du plus fort au moins fort.",
      reponses: ["ordre = sorted(equipe, key=lambda p: p[\"force\"], reverse=True)"],
      faux: [
        { t: "ordre = sorted(equipe, key=lambda p: p[\"force\"])", non: "C'est le bon critère, mais à l'envers : Tison se retrouve contre le Clou." },
        { t: "ordre = sorted(equipe, key=\"force\", reverse=True)", non: "<code>key</code> attend une fonction, pas un mot." },
        { t: "ordre = sorted(equipe, reverse=True)", non: "Python ne sait pas comparer deux fiches entières. Dis-lui quoi regarder." },
        { t: "ordre = equipe.sort(key=lambda p: p[\"force\"], reverse=True)", non: "<code>sort</code> range sur place, et ne rend rien. Pour garder le résultat, c'est <code>sorted</code>." }
      ],
      preuve: { lang: "python", dans: ["equipe = [", "    {\"nom\": \"Ficelle\", \"force\": 2},", "    {\"nom\": \"Basalte\", \"force\": 900},", "    {\"nom\": \"Tison\", \"force\": 1},", "    {\"nom\": \"Hallebarde\", \"force\": 40},", "]", "@", "for p in ordre:", "    print(p[\"nom\"])"], sortie: "Basalte\nHallebarde\nFicelle\nTison" },
      indices: [
        "Presque la même ligne que tout à l'heure, avec un réglage de plus.",
        "La petite fonction reçoit une personne, et rend sa force.",
        "Le réglage qui retourne le tri : <code>reverse=True</code>."
      ],
      reussite: "Basalte, Hallebarde, Ficelle, Tison. « Dernier ? » dit Tison. « Quelqu'un doit tenir le bout », répond Ficelle. Il se redresse. Le bout, c'est important."
    }
  ],
  fin: "On s'entraîne à tirer, en silence, dans la nuit. Vipérine regarde tous ces gens qui crachent dans leurs mains. « Et la ville ? demande-t-elle. Si je bouge, elle tombe. » Personne n'a de réponse. Ficelle mâche sa corde. « Pas si chacun en tient un bout », dit-elle.",
  acquis: "Tu sais décaler une date, l'écrire à ta façon, et trier selon le critère que tu veux.",
  suite: "Demain soir, quatre cent deux personnes devront faire la bonne chose, au bon moment, dans le noir. Une liste ne suffira pas. Il faut un vrai programme, et il faut l'écrire cette nuit."
};

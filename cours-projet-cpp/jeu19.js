/* Leçon 19 — « Sans filet », épisode 19 : lire un journal, y trouver un nombre, calculer ce soir, écrire au journal avec son niveau.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "Zéro",
  decor: "filet-gala",
  decorFin: "filet-vingt-metres",
  avant: "Gérard n'était qu'un spectateur. On a décroché la banderole.",
  debut: "Trente et un décembre, onze heures et demie du soir. Tout Moufles est dans la salle : huit cents bonnets. À minuit, Avalanche saute. Toi, tu es au guichet, comme d'habitude. Et tu ouvres enfin le journal de la caisse, celui que personne ne lit jamais, à la page de lundi 13.",
  but: "Lire un journal, et y trouver ce que personne n'avait vu.",
  etapes: [
    {
      type: "toucher",
      recit: "Un journal ne pense rien. Il note : quand, quoi, combien. Tu relis lundi 13, ligne à ligne. Quelqu'un était là tous les soirs, depuis vingt ans, et pas ce soir-là.",
      demande: "Touche la ligne qui dit qui.",
      choix: [
        { t: "<code>19:58 [AVERT] fente des abonnés coincée</code>", non: "Un abonné n'a pas pu entrer. C'est dommage pour lui. Mais il n'est pas le seul à manquer." },
        { t: "<code>19:59 [INFO] artistes à leur poste : 12 sur 12</code>", non: "Sur la piste, personne ne manquait. On l'a vérifié dix fois." },
        { t: "<code>20:00 [INFO] places louées : 0</code>", oui: true },
        { t: "<code>20:02 [ERREUR] personne en bas</code>", non: "C'est ce qui est arrivé. Pas pourquoi." }
      ],
      indices: [
        "On a toujours cherché du côté de la piste.",
        "Il y a deux côtés, dans un cirque.",
        "Cherche un nombre qui, tous les autres soirs, était plus grand."
      ],
      reussite: "Zéro. Le village était à la cave. Ce soir-là, il n'y avait <em>personne dans la salle</em>. Qui était là tous les soirs, depuis vingt ans, et pas lundi ? Le public.",
      trouve: "Un journal dit quand, quoi, combien. Encore faut-il l'ouvrir."
    },
    {
      type: "ecrire",
      recit: "Tu tournes les pages. <em>14 décembre : 600 places, 0 enveloppe, 12 mètres. 15 décembre : 600 places, 100 enveloppes, 10 mètres. 26 décembre : 800 places, 730 enveloppes, 1,40 mètre.</em> Chaque enveloppe lui coûte quelque chose.",
      demande: "Par quoi diviser, pour retrouver les trois hauteurs ? Écris-le comme un <code>double</code>.",
      montre: ["// places et enveloppes : deux entiers", "double hauteur = (places - enveloppes) / @;"],
      comme: "code",
      reponses: ["50.0", "50.", "(double)50", "static_cast<double>(50)"],
      faux: [
        { t: "50", non: "Le bon nombre ! Mais entre deux entiers, le reste tombe : le 26, tu trouves 1 mètre, au lieu de 1,40." },
        { t: "60.0", non: "Pour le premier soir, 600 personnes et 12 mètres : combien de personnes pour un seul mètre ?" },
        { t: "12.0", non: "12, c'est la hauteur. On cherche combien il faut de gens pour un mètre." }
      ],
      preuve: { lang: "cpp", dans: ["void soir(int p, int e) {", "    int places = p, enveloppes = e;", "@", "    std::cout << hauteur << \" \";", "}", "int main() { soir(600, 0); soir(600, 100); soir(800, 730); std::cout << \"\\n\"; }"], sortie: "12 10 1.4" },
      indices: [
        "Commence par le premier soir : personne n'avait d'enveloppe.",
        "600 personnes, 12 mètres. Et pour un seul mètre ?",
        "Avec une virgule, pour ne pas perdre les quarante centimètres."
      ],
      reussite: "Cinquante. Cinquante personnes <em>sans</em> enveloppe, et elle tient un mètre plus haut. Mais que font-elles donc, ces gens-là, que les autres ne font plus ?",
      trouve: "Cinquante personnes qui ne savent pas : un mètre."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tu soulèves la toile, et tu ne regardes pas la piste : tu regardes les gens. Chaque bouche a son petit nuage. « Avant, dit Baguette, au moment du saut, on n'entendait plus <em>respirer</em>. » Ce soir, tout est loué, tout est vendu.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int places = 800;", "int enveloppes = 800;", "std::cout << (places - enveloppes) / 50.0 << \" m\\n\";"],
      reponses: ["0 m"],
      faux: [
        { t: "16 m", non: "S'il n'y avait pas une seule enveloppe. Elles sont toutes vendues." },
        { t: "0.0 m", non: "Presque : la machine n'écrit pas la virgule quand il n'y a rien derrière." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "La parenthèse d'abord.",
        "Combien de personnes n'ont pas d'enveloppe, ce soir ?",
        "Aucune. Et zéro, divisé par cinquante…"
      ],
      reussite: "Ils <em>retenaient leur souffle</em>. Tous, tous les soirs, sans le savoir. C'est cela qui la tenait en l'air. Et ce soir, huit cents personnes savent qu'il y a un fil. Elles vont respirer, tranquilles.",
      trouve: "Pour la tenir en l'air, il faut retenir son souffle. Qui croit savoir respire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Minuit moins une. On ne peut pas demander à quelqu'un de retenir son souffle : exprès, cela ne compte pas. Il faut prévenir la directrice, et elle seule. De l'autre côté de la piste, elle ne voit que l'écran du journal.",
      demande: "Avec <code>log</code>, au niveau <code>Erreur</code>, écris <code>souffles : </code>, suivi de l'entier <code>n</code>.",
      montre: ["// enum class Niveau { Info, Avertissement, Erreur };", "// void log(Niveau niveau, const std::string& message);", "int n = places - enveloppes;", "@"],
      reponses: ["log(Niveau::Erreur, \"souffles : \" + std::to_string(n));"],
      faux: [
        { t: "log(Niveau::Erreur, \"souffles : \" + n);", non: "Un texte plus un nombre, cela ne colle pas. Change d'abord le nombre en texte." },
        { t: "log(Niveau::Info, \"souffles : \" + std::to_string(n));", non: "Une simple information ? Elle ne lèvera pas les yeux. Il lui faut du rouge." },
        { t: "log(Erreur, \"souffles : \" + std::to_string(n));", non: "<code>Erreur</code> vit dans <code>Niveau</code> : donne son nom complet." }
      ],
      preuve: { lang: "cpp", dans: ["enum class Niveau { Info, Avertissement, Erreur };", "void log(Niveau niveau, const std::string& message) { if (niveau == Niveau::Erreur) std::cout << \"[ERREUR] \" << message << \"\\n\"; }", "int main() {", "    int places = 800, enveloppes = 800;", "@", "}"], sortie: "[ERREUR] souffles : 0" },
      indices: [
        "Deux choses à donner : le niveau, puis le message.",
        "Le niveau porte le nom de sa famille, deux fois deux points, puis le sien.",
        "Le message est un texte, plus un nombre changé en texte, avec <code>std::to_string</code>."
      ],
      reussite: "<em>[ERREUR] souffles : 0</em>, lit la directrice. Elle ne comprend pas. Elle relit. Elle lâche son micro. Trop tard : le tambour roule, et Avalanche est déjà sur la planche, les yeux fermés."
    }
  ],
  fin: "Tison, lui, a compris tout de suite. Il a grimpé les cent barreaux sans les compter. « NE SAUTEZ PAS ! » Avalanche se retourne, très étonnée. Sa queue aussi. Et Tison tombe. Vingt mètres. Personne n'avait acheté l'explication de Tison. Huit cents personnes s'arrêtent de respirer.",
  acquis: "Tu sais tenir un journal, choisir son niveau, et surtout le lire.",
  suite: "Il ne tombe plus. Il est là, en l'air, tout petit, les pattes sur les yeux. « J'arrive ! » crie Avalanche, et elle saute. Elle non plus ne tombe pas. Seize mètres. Baguette pose ses baguettes. « <em>Celui-là</em>, dit-elle. C'est ce silence-là. »"
};

/* Leçon 3 — « Le Golem », épisode 3 : diviser des entiers, convertir, comparer, combiner des conditions.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Le partage des braises",
  decor: "vallee",
  avant: "Basalte a retrouvé des nombres : mille ans, 340 dragons, 29 jours. Mais il ne sait plus calculer.",
  debut: "Un dragon endormi se nourrit de braises. Une par nuit, et son feu tient. Zéro, et il s'éteint. « Avant, je partageais », dit Basalte, un panier sous chaque bras. Il regarde les braises, perdu. Dans les nids, quelques ventres ne brillent déjà presque plus. Tison fouille ses poches. Il n'a pas de poches.",
  but: "Rends le calcul à Basalte avant que le premier feu s'éteigne.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Un vieux calcul est gravé sur le bord du panier. Basalte le suit du doigt, sans le comprendre. Une braise de travers, et c'est un dragon qui a froid.",
      demande: "Qu'affichera ce calcul ? Écris les deux lignes.",
      montre: ["int braises = 347;", "int nids = 40;", "System.out.println(braises / nids + \" par nid\");", "System.out.println(braises % nids + \" en trop\");"],
      reponses: ["8 par nid\n27 en trop"],
      faux: [
        { t: "8.675 par nid\n27 en trop", non: "Entre deux <code>int</code>, <code>/</code> jette tout ce qui suit la virgule." },
        { t: "9 par nid\n27 en trop", non: "Java n'arrondit pas, il coupe. Avec 9 par nid, il faudrait 360 braises." },
        { t: "8 par nid\n8 en trop", non: "<code>%</code> donne ce qui reste après le partage. Combien font 8 fois 40 ?" }
      ],
      preuve: { lang: "java" },
      indices: [
        "<code>/</code> et <code>%</code> vont ensemble : combien chacun, et combien il reste.",
        "347 divisé par 40, sans rien après la virgule.",
        "8 fois 40 font 320. Combien manque-t-il pour arriver à 347 ?"
      ],
      reussite: "Huit par nid, vingt-sept en trop. Basalte distribue, du bout des doigts. Un à un, les ventres se remettent à luire.",
      trouve: "Entre deux entiers, <code>/</code> coupe après la virgule, <code>%</code> donne le reste."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Cinq dragons énormes n'acceptent que des parts égales, à la miette près. « Deux chacun », dit Basalte. Cinq narines se mettent à fumer. Il en manque un bout, et ils le sentent, même endormis.",
      demande: "Crée <code>part</code>, un réel : <code>braises</code> divisé par <code>gros</code>, sans rien perdre après la virgule.",
      montre: ["int braises = 12;", "int gros = 5;", "@", "System.out.println(\"Chacun : \" + part);"],
      reponses: ["double part = (double) braises / gros;", "double part = braises / (double) gros;", "double part = (double) braises / (double) gros;", "double part = 1.0 * braises / gros;", "double part = braises * 1.0 / gros;"],
      faux: [
        { t: "double part = braises / gros;", non: "« Chacun : 2.0. » La division entière a déjà coupé quand la valeur arrive dans le <code>double</code>." },
        { t: "double part = (double) (braises / gros);", non: "Le cast arrive trop tard : dans la parenthèse, la virgule est déjà tombée. Convertis avant de diviser." },
        { t: "int part = braises / gros;", non: "Un casier d'entiers : 2, et les miettes s'envolent. Il faut un réel." },
        { t: "double part = (int) braises / gros;", non: "<code>braises</code> est déjà un entier. C'est en réel qu'il faut le convertir." }
      ],
      preuve: { lang: "java", sortie: "Chacun : 2.4" },
      indices: [
        "Pour garder la virgule, un des deux nombres doit devenir réel avant la division.",
        "Convertir, c'est écrire le type voulu entre parenthèses, juste devant la valeur.",
        "<code>(double)</code> se place devant <code>braises</code>, et la division vient après."
      ],
      reussite: "2,4 chacun, à la miette près. Les narines arrêtent de fumer. Le plus gros soupire d'aise, et Tison s'envole jusqu'au nid suivant sans l'avoir voulu.",
      trouve: "Un cast <code>(double)</code> avant la division sauve la virgule."
    },
    {
      type: "toucher",
      recit: "Un claquement sec, quelque part. Un feu vient de tousser. Basalte a une règle pour reconnaître un dragon en danger. Applique-la, ligne par ligne.",
      demande: "Touche le dragon pour lequel <code>danger</code> vaut <code>true</code>.",
      montre: ["boolean danger = feu < 10 && !nourri;"],
      titre: "Au pied du pic", colonnes: ["nom", "feu", "nourri"],
      choix: [
        { t: ["Ambrette", 4, "true"], non: "Son feu est faible, mais elle a mangé : <code>!nourri</code> est faux, et <code>&&</code> veut les deux." },
        { t: ["Vieux-Cuivre", 60, "false"], non: "Il n'a pas mangé, mais son feu tient bon : <code>feu &lt; 10</code> est faux." },
        { t: ["Suie", 4, "false"], oui: true },
        { t: ["Ronfleur", 10, "false"], non: "10 n'est pas plus petit que 10. Au bord, mais pas encore en danger." }
      ],
      preuve: {
        lang: "java", sortie: "Suie",
        dans: ["String[] noms = {\"Ambrette\", \"Vieux-Cuivre\", \"Suie\", \"Ronfleur\"}; int[] feux = {4, 60, 4, 10}; boolean[] repas = {true, false, false, false};", "for (int i = 0; i < 4; i++) { int feu = feux[i]; boolean nourri = repas[i];", "@", "if (danger) System.out.println(noms[i]); }"]
      },
      indices: [
        "Deux conditions, et <code>&&</code> les veut vraies toutes les deux.",
        "<code>!nourri</code> est vrai quand le dragon n'a <strong>pas</strong> mangé.",
        "Garde ceux dont le feu est sous 10. Puis, parmi eux, celui qui n'a rien eu."
      ],
      reussite: "Suie ! Elle tient dans la paume de Basalte comme un caillou tiède. Il souffle dessus, tout doucement. La braise reprend, et la petite éternue sans se réveiller.",
      trouve: "<code>&&</code> veut les deux conditions à la fois, <code>!</code> dit le contraire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tison compte les braises de la réserve : neuf mille. « On est riches ! » Basalte ne sourit pas. Il regarde le dernier casier. Tic, tac. « Riches jusqu'à quand ? »",
      demande: "Crée <code>manque</code>, un entier : <code>dragons</code> fois <code>jours</code>, moins la <code>reserve</code>.",
      montre: ["int dragons = 340;", "int jours = 29;", "int reserve = 9000;", "@", "System.out.println(\"Il manquera \" + manque + \" braises.\");"],
      reponses: ["int manque = dragons * jours - reserve;", "int manque = jours * dragons - reserve;", "int manque = (dragons * jours) - reserve;", "int manque = (jours * dragons) - reserve;"],
      faux: [
        { t: "int manque = dragons * (jours - reserve);", non: "Tes parenthèses retirent des braises à des jours. La multiplication passe déjà toute seule en premier." },
        { t: "int manque = reserve - dragons * jours;", non: "« Il manquera -860 braises. » Tu as pris le calcul à l'envers : on retire la réserve du besoin." },
        { t: "int manque = dragons + jours - reserve;", non: "Une braise par dragon et <strong>par nuit</strong> : cela se multiplie." },
        { t: "manque = dragons * jours - reserve;", non: "Le calcul est juste. Mais le casier n'existe pas encore : dis son type." }
      ],
      preuve: { lang: "java", sortie: "Il manquera 860 braises." },
      indices: [
        "D'abord ce qu'il faut en tout. Ensuite, retire ce qu'on a.",
        "Une braise par dragon et par nuit : les deux nombres se multiplient.",
        "Un type entier, le nom, <code>=</code>, le produit, puis <code>- reserve</code>."
      ],
      reussite: "« Il manquera 860 braises. » Personne ne dit rien. Tison mesure son propre ventre, réfléchit, et décide de ne rien proposer."
    }
  ],
  fin: "Ce soir, tous ont mangé. Trois cent quarante ventres luisent dans le noir, comme une ville vue de loin. Basalte refait son calcul trois fois, en espérant s'être trompé. Il ne se trompe pas. Avant la fin du compte à rebours, il n'y aura plus rien à partager.",
  acquis: "Tu sais diviser sans te faire piéger, convertir, comparer, et combiner des conditions.",
  suite: "« Quelqu'un sait sûrement où trouver des braises », dis-tu. Tison montre les dragons. « Eux ! Ils parlent en dormant. » C'est vrai : des murmures, partout. Basalte colle l'oreille contre un flanc tiède. « J'entends le bruit, dit-il. Je n'entends plus les mots. »"
};

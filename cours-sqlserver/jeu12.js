/* Leçon 12 — « Où tombe la fièvre », épisode 12 : une variable, une boucle WHILE, ce que GO fait oublier, BREAK, une boucle entière.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "La nuit blanche",
  decor: "fievre-charrette",
  decorFin: "fievre-tour",
  moteur: "sqlserver",
  avant: "Brisquard n'a jamais été malade. Depuis quarante et un ans, il veille sur Bouillotte, en faisant semblant de ronfler : il lui fallait une raison de rester. Cette nuit, il t'emmène.",
  debut: "Une heure du matin. La cachette, c'est la charrette de Margotin. Derrière elle, il y a toi, Tison, et le plus gros dragon de la plaine : autant dire qu'on ne voit que lui. « Chut », dit-il, et toute la neige tombe du toit. La porte s'ouvre. Bouillotte sort. Il est pieds nus.",
  but: "Suis-le jusqu'au matin, sans te faire voir.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Il fait le tour de la maison, sans se presser, les mains dans les poches. Tison compte les pas : quatre cents par tour. Au bout de cinq tours, Tison dort debout.",
      demande: "Que s'affiche-t-il à la fin ?",
      montre: ["DECLARE @pas INT = 0;", "DECLARE @tour INT = 1;", "WHILE @tour <= 5", "BEGIN", "  SET @pas = @pas + 400;", "  SET @tour = @tour + 1;", "END", "PRINT @pas;"],
      reponses: ["2000"],
      faux: [
        { t: "1600", non: "Il manque un tour. Quand <code>@tour</code> vaut 5, la condition est encore vraie." },
        { t: "2400", non: "Un tour de trop. Quand <code>@tour</code> arrive à 6, la boucle s'arrête." },
        { t: "400", non: "Ça, c'est un seul tour. La boucle recommence tant que la condition est vraie." }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "Combien de fois passe-t-on entre <code>BEGIN</code> et <code>END</code> ?",
        "<code>@tour</code> prend les valeurs 1, 2, 3, 4 et 5.",
        "Quatre cents pas à chaque fois."
      ],
      reussite: "Deux mille pas, pieds nus, et il continue. Tu regardes derrière lui. Il n'y a pas de traces : la neige fond. À la place de chaque pas, un brin d'herbe se redresse.",
      trouve: "<code>WHILE condition BEGIN … END</code> : on recommence tant que c'est vrai."
    },
    {
      type: "toucher",
      recit: "Brisquard tient le compte des tours, depuis toujours. « Douze, cette nuit-là. » Tu le notes. Au même moment Tison, qui rêve, sonne la cloche du bout de la queue. Le registre a tout oublié.",
      demande: "Touche la ligne qui a fait perdre le compte.",
      montre: ["DECLARE @tours INT = 12;", "GO", "PRINT CONCAT(N'tours : ', @tours);"],
      choix: [
        { t: "DECLARE @tours INT = 12;", non: "Celle-ci a bien fait son travail : elle a rangé le douze dans la boîte." },
        { t: "GO", oui: true },
        { t: "PRINT CONCAT(N'tours : ', @tours);", non: "C'est elle qui se plaint, mais elle n'y est pour rien. La boîte avait déjà disparu." }
      ],
      preuve: { lang: "sqlserver", corrige: "-- chut", sortie: "tours : 12" },
      indices: [
        "Une variable ne vit que le temps d'un lot.",
        "Quelque chose a coupé le lot en deux.",
        "C'est la cloche."
      ],
      reussite: "<em>Dong.</em> Bouillotte s'arrête. Brisquard fait « miaou », très mal. « Tiens, dit Bouillotte. Un chat de deux tonnes. » Il sourit dans sa moustache, et repart. Il sait. Il a toujours su.",
      trouve: "Une variable vit le temps d'un lot. Après <code>GO</code>, il faut la déclarer de nouveau."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Regarde bien, dit Brisquard. À trois heures, il y a un tour qu'il ne finit pas. » Une heure. Deux heures. Le vent se lève. Dans la maison, quelqu'un tousse, et Bouillotte rentre un peu la tête.",
      demande: "Quel mot fait sortir de la boucle, quand <code>@heure</code> arrive à 3 ?",
      montre: ["DECLARE @heure INT = 0;", "WHILE @heure <= 6", "BEGIN", "  IF @heure = 3", "    @;", "  PRINT CONCAT(@heure, N' h : il marche');", "  SET @heure = @heure + 1;", "END"],
      reponses: ["BREAK"],
      faux: [
        { t: "EXIT", non: "C'est ce qui est écrit au-dessus des portes. Ici, on ne sort pas : on casse." },
        { t: "STOP", non: "Il ne connaît pas ce mot. C'est toujours de l'anglais, mais plus brutal." },
        { t: "END", non: "Celui-là ferme un bloc. Il en faut un qui sorte du bloc avant la fin." }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "Deux mots changent la marche d'une boucle : l'un saute au tour suivant, l'autre s'en va.",
        "Celui qui s'en va a cinq lettres.",
        "En anglais : « casser »."
      ],
      reussite: "Il s'arrête, du côté sans fenêtre. Il pose le front contre le mur, et les pierres fument. Ses épaules montent, descendent. Puis il se redresse, et il remet son sourire.",
      trouve: "<code>BREAK</code> sort de la boucle. <code>CONTINUE</code> passe tout de suite au tour suivant."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il repart. À chaque heure, en passant près de la charrette, il murmure la même chose. Ce n'est pas à vous qu'il parle. Ce n'est à personne. Tu le notes, de trois heures à six heures.",
      demande: "Écris toute la boucle : <code>@h</code> part de 3 ; tant qu'elle ne dépasse pas 6, affiche <code>CONCAT(@h, N' h : ça va')</code>.",
      montre: ["@"],
      reponses: ["DECLARE @h INT = 3;\nWHILE @h <= 6\nBEGIN\n  PRINT CONCAT(@h, N' h : ça va');\n  SET @h = @h + 1;\nEND"],
      faux: [
        { t: "DECLARE @h INT = 3;\nWHILE @h < 6\nBEGIN\n  PRINT CONCAT(@h, N' h : ça va');\n  SET @h = @h + 1;\nEND", non: "Il manque six heures. « Ne dépasse pas 6 » : le 6 est compris." },
        { t: "DECLARE @h INT = 3;\nWHILE @h <= 6\nBEGIN\n  SET @h = @h + 1;\n  PRINT CONCAT(@h, N' h : ça va');\nEND", non: "Ça commence à quatre heures, et ça finit à sept. On note l'heure <em>avant</em> de la faire avancer." },
        { t: "WHILE @h <= 6\nBEGIN\n  PRINT CONCAT(@h, N' h : ça va');\n  SET @h = @h + 1;\nEND", non: "La boîte <code>@h</code> n'existe pas encore. Déclare-la, avec son type et sa première valeur." }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "Trois morceaux : déclarer, la condition, et le bloc.",
        "Dans le bloc : afficher, puis faire avancer.",
        "Si rien n'avance, la nuit ne finit jamais."
      ],
      reussite: "« Trois heures : ça va. Quatre heures : ça va. » Il se le dit à lui-même, comme on se berce. À six heures, il a l'air d'y croire. À six heures, le ciel devient rose."
    }
  ],
  fin: "Le chemin d'herbe verte, en plein hiver, c'était donc lui. Cent ans qu'il fait le tour de la maison, pieds nus dans la neige, pour ne brûler personne en dormant. Il s'essuie les pieds, change de chemise, et entre faire le café. « Ça va ? » demande-t-il à la cafetière.",
  acquis: "Tu sais ranger une valeur dans une variable, répéter, sortir d'une boucle, et te méfier de la cloche.",
  suite: "Si la fièvre des autres tombe sur lui, c'est que quelque chose l'y envoie. Et la seule chose qu'on dise aux malades, chaque soir, c'est la formule de la Doyenne. Elle accepte de te l'apprendre."
};

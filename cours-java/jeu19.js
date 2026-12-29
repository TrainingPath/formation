/* Leçon 19 — « Le Golem », épisode 19 : dates immuables, jours entre deux dates, tirer au sort.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Le jour exact",
  decor: "vallee3",
  avant: "Un dragon est réveillé : Suie. Mais un troisième doigt s'est plié, et le compte à rebours de Basalte est cassé.",
  debut: "« On a jusqu'au dernier jour », dit Basalte. Oui, mais lequel ? Ardoise compte les nuits, Marbre compte ses reflets, Tison compte les repas, et personne ne trouve pareil. Suie, elle, a retrouvé dans la paille du grand nid un éclat de calendrier. Une seule date y est lisible : le premier jour.",
  but: "Calcule le jour exact où la main se fermera.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Le premier jour, le casier marquait trente. Au bout de trente jours, la main se ferme. Il suffit d'avancer dans le calendrier.",
      demande: "Crée <code>fin</code>, une <code>LocalDate</code> : trente jours après <code>debut</code>.",
      montre: ["LocalDate debut = LocalDate.of(1223, 12, 1);", "@", "System.out.println(fin);"],
      reponses: ["LocalDate fin = debut.plusDays(30);"],
      faux: [
        { t: "debut.plusDays(30);", non: "La nouvelle date est calculée, puis perdue. Range-la dans <code>fin</code>." },
        { t: "LocalDate fin = debut + 30;", non: "Une date n'est pas un nombre : <code>+</code> ne sait pas quoi en faire. Elle a une méthode pour ça." },
        { t: "LocalDate fin = debut.addDays(30);", non: "Presque ! Dans ce langage, on ne dit pas « ajoute », on dit « plus »." },
        { t: "int fin = debut.plusDays(30);", non: "Une date plus trente jours, c'est encore une date. Pas un <code>int</code>." }
      ],
      preuve: { lang: "java", sortie: "1223-12-31" },
      indices: [
        "C'est à <code>debut</code> qu'il faut le demander.",
        "La méthode commence par <code>plus</code>, et dit quelle unité elle avance.",
        "Le type, <code>fin</code>, <code>=</code>, puis <code>debut.plusDays(…);</code>"
      ],
      reussite: "Le 31 décembre. Le dernier jour de l'année. « Les Sculpteurs aimaient les fins qui tombent juste », dit Basalte. Tison trouve que ça gâche la fête.",
      trouve: "La main se ferme le 31 décembre 1223."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Quartz, qui a fait le guet, est formel : nous sommes le 18. Ardoise veut en ajouter cinq « par prudence ». Regarde bien si quelqu'un l'écoute.",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["LocalDate jour = LocalDate.of(1223, 12, 18);", "LocalDate fin = LocalDate.of(1223, 12, 31);", "jour.plusDays(5);", "System.out.println(jour.getDayOfMonth());", "System.out.println(jour.isAfter(fin));"],
      reponses: ["18\nfalse"],
      faux: [
        { t: "23\nfalse", non: "<code>plusDays</code> rend une <strong>nouvelle</strong> date, et personne ne l'a rangée. <code>jour</code> n'a pas bougé." },
        { t: "18\ntrue", non: "<code>isAfter</code> demande : « est-ce après ? » Le 18 est avant le 31." },
        { t: "18", non: "Il y a deux affichages : le jour, puis une réponse vraie ou fausse." }
      ],
      preuve: { lang: "java" },
      indices: [
        "Une date est comme une <code>String</code> : elle ne change jamais.",
        "Cherche un <code>=</code> devant <code>jour.plusDays(5)</code>. Il n'y en a pas.",
        "Le jour du mois, puis : le 18 vient-il après le 31 ?"
      ],
      reussite: "Toujours le 18. « Personne ne m'écoute », dit Ardoise. Personne ne l'a entendue.",
      trouve: "Une date ne change pas : ses méthodes en rendent une nouvelle."
    },
    {
      type: "toucher", code: true,
      recit: "Qui remplacera Schiste sur le quatrième pic ? Cinq volontaires, numérotés de 1 à 5, et tous sont le meilleur. On tire au sort.",
      demande: "Quelle expression tire un numéro de 1 à 5 ?",
      montre: ["Random alea = new Random();", "int numero = @;"],
      choix: [
        { t: "alea.nextInt(5)", non: "De 0 à 4 : le numéro 5 ne sortira jamais, et personne ne porte le 0." },
        { t: "alea.nextInt(5) + 1", oui: true },
        { t: "alea.nextInt(6)", non: "De 0 à 5 : un jour ou l'autre, ce sera le 0, et le doigt restera sans personne." },
        { t: "alea.nextInt(6) + 1", non: "De 1 à 6 : il n'y a pas de sixième volontaire." }
      ],
      preuve: { lang: "java", sortie: "de 1 à 5", dans: ["int min = 99, max = -1; for (int k = 0; k < 3000; k++) {", "@", "min = Math.min(min, numero); max = Math.max(max, numero); }", "System.out.println(\"de \" + min + \" à \" + max);"] },
      indices: [
        "Le nombre entre parenthèses n'est jamais tiré.",
        "<code>nextInt(5)</code> a bien cinq résultats possibles. Mais lesquels ?",
        "De 0 à 4. Il suffit de tout décaler d'un cran."
      ],
      reussite: "Le 4 : Suie. « Elle est réveillée depuis deux heures ! » proteste Marbre. Mais elle est déjà là-haut, et elle souffle sur le doigt, qui recule, chatouillé.",
      trouve: "<code>nextInt(n)</code> tire de 0 à <code>n - 1</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Maintenant, la question que personne n'a envie de poser. Combien de jours, exactement ? Et combien d'heures, pour ceux qui dorment encore ?",
      demande: "Crée <code>jours</code>, un <code>long</code> : le nombre de jours entre <code>jour</code> et <code>fin</code>, avec <code>ChronoUnit</code>.",
      montre: ["// jour : le 18 décembre ; fin : le 31 décembre", "@", "System.out.println(jours + \" jours, soit \" + jours * 24 + \" heures\");", "System.out.println(\"pour 338 dragons\");"],
      reponses: ["long jours = ChronoUnit.DAYS.between(jour, fin);"],
      faux: [
        { t: "long jours = ChronoUnit.DAYS.between(fin, jour);", non: "« -13 jours. » Tu remontes le temps. D'abord le départ, ensuite l'arrivée." },
        { t: "int jours = ChronoUnit.DAYS.between(jour, fin);", non: "<code>between</code> rend un <code>long</code>. Dans un <code>int</code>, Java aurait peur d'en perdre." },
        { t: "long jours = fin - jour;", non: "Deux dates ne se soustraient pas avec un signe moins." },
        { t: "long jours = ChronoUnit.HOURS.between(jour, fin);", non: "On veut des jours. Et une <code>LocalDate</code> n'a pas d'heures à donner." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "13 jours, soit 312 heures\npour 338 dragons", dans: ["LocalDate jour = LocalDate.of(1223, 12, 18), fin = LocalDate.of(1223, 12, 31);", "@"] },
      indices: [
        "<code>ChronoUnit</code> sait compter dans plusieurs unités. Choisis la bonne.",
        "La méthode veut dire « entre ». Elle reçoit deux dates.",
        "<code>ChronoUnit.DAYS.between(…, …)</code> : le début, puis la fin."
      ],
      reussite: "Treize jours. Trois cent douze heures. Pour trois cent trente-huit dragons, à un par heure. Il en resterait vingt-six. « On ne laisse personne », dit Basalte. Il ne crie pas. C'est pire."
    }
  ],
  fin: "Un par un, c'est trop lent. Il faudrait les réveiller tous d'un coup. Mais comment ? Chaque dragon a son feu, son mot, sa façon d'ouvrir l'œil. Trois cent trente-huit clés différentes, et une seule serrure. Suie se pose sur ta tête, et regarde la nuit tomber.",
  acquis: "Tu sais avancer dans un calendrier, compter les jours entre deux dates, et tirer au sort.",
  suite: "« Dans l'atelier, il y a des caisses », annonce Éclat. Il y est allé tout seul, tout fier. « Une pour les braises, une pour les clés, une pour les mots. Toutes pareilles. Pourquoi il y en a trois ? » Basalte ouvre la bouche, et la referme. C'est une excellente question."
};

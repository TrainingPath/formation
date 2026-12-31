/* Leçon 19 — « Dragon méchant », épisode 19 : cinq phases dans l'ordre, ce qu'il a vu, couper sans rien effacer, invalider les sessions, chercher la cause.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "J'apporte la colle",
  decor: "frousse-enveloppe",
  decorFin: "frousse-medailles",
  avant: "La dame au carnet est la reine d'en face. Elle n'a que douze soldats, et nous n'avons pas de dragon. On s'est tout dit, et l'on a tout effacé.",
  debut: "Dimanche. Une enveloppe dorée. « Chers voisins, zéro dragon d'un côté, douze soldats de l'autre, cela fait une très jolie page. À mardi, midi. J'apporte la colle. Hubert. » Il sait tout. La régente est sous la table. La reine Zélie aussi. Toi, tu sors une feuille de ta poche : le plan. Tu l'as écrit un jour où tout allait bien.",
  but: "Agir dans l'ordre, quand tout le monde a envie de courir.",
  base: `
    CREATE TABLE journal (le TEXT, heure TEXT, badge TEXT, fiche TEXT);
    INSERT INTO journal VALUES ('2028-03-27', '22:05', 'mage', 'guet'), ('2028-03-27', '22:20', 'bravache', 'guet'), ('2028-03-30', '12:10', 'tison', 'cantine'), ('2028-03-30', '17:51', 'estoc', 'registre'), ('2028-03-30', '17:40', 'estoc', 'guet'), ('2028-03-31', '12:05', 'estoc', 'cantine');
    CREATE TABLE sessions (numero TEXT, badge TEXT, depuis TEXT);
    INSERT INTO sessions VALUES ('4f1c', 'bravache', 'le bureau'), ('88ad', 'estoc', 'la caserne'), ('b20e', 'tison', 'la cantine'), ('c7e5', 'estoc', 'la cantine'), ('d913', 'estoc', 'le palais d''À-Côté');`,
  etapes: [
    {
      type: "ordonner",
      recit: "Fumiste veut brûler les archives. Le guetteur veut prévenir tout le village. Tison veut creuser un tunnel. Tu poses la feuille sur la table, et, à cause des deux qui sont dessous, tu la lis à voix haute.",
      demande: "Range les cinq moments, dans l'ordre du plan.",
      morceaux: ["Détecter : que s'est-il passé, et jusqu'où ?", "Confiner : couper l'accès, tout de suite", "Éradiquer : boucher le trou, changer les secrets", "Rétablir : remettre en marche une version saine", "Apprendre : chercher la cause, pas le coupable"],
      indices: [
        "On regarde d'abord. On arrête ensuite. On nettoie après.",
        "On ne remet pas en marche ce qu'on n'a pas nettoyé.",
        "La dernière se fait assis, avec du thé."
      ],
      reussite: "Cinq lignes. Une main sort de sous la table, et prend la feuille. Puis une autre. « C'est clair », dit une voix. « C'est très clair », dit l'autre. Elles remontent, une chaise chacune.",
      trouve: "Détecter, confiner, éradiquer, rétablir, apprendre. Le plan s'écrit avant."
    },
    {
      type: "requete",
      recit: "Qu'a-t-on lu, et jusqu'où ? Le journal des badges le sait. Vendredi, tu avais remarqué quelque chose : jeudi, le badge du général Estoc. Il a ouvert le guet. Et ensuite ?",
      demande: "Sors <code>heure</code> et <code>fiche</code> de tout ce que le badge <code>estoc</code> a ouvert le <code>2028-03-30</code>, dans l'ordre des heures.",
      tables: "journal (le, heure, badge, fiche)",
      solution: "SELECT heure, fiche FROM journal WHERE badge = 'estoc' AND le = '2028-03-30' ORDER BY heure",
      trie: true,
      attendu: { colonnes: ["heure", "fiche"], lignes: [["17:40", "guet"], ["17:51", "registre"]] },
      faux: [
        { t: "SELECT heure, fiche FROM journal WHERE badge = 'estoc' ORDER BY heure", non: "Vendredi, il a aussi ouvert la cantine. Il y avait des frites. Ce n'est pas la question." },
        { t: "SELECT heure, fiche FROM journal WHERE le = '2028-03-30' ORDER BY heure", non: "Tison est venu déjeuner ce jour-là. On ne cherche que le badge du général." },
        { t: "SELECT heure, fiche FROM journal WHERE badge = 'estoc' AND le = '2028-03-30' ORDER BY heure DESC", non: "Dans l'ordre où il les a lues : c'est une histoire." }
      ],
      indices: [
        "Deux conditions : le badge, et le jour. Reliées par <code>AND</code>.",
        "Les deux valeurs sont des textes, entre apostrophes.",
        "Et l'on range par <code>heure</code>."
      ],
      reussite: "Le guet, puis le Registre. Douze, puis zéro. Il a lu jusqu'au fond, jusqu'à la dernière ligne. Pauvre général. Il devait être debout, dans le noir, avec toutes ses médailles.",
      trouve: "Détecter, c'est aussi mesurer : qu'a-t-on vu, quand, et jusqu'où ?"
    },
    {
      type: "toucher",
      recit: "On sait par où c'est sorti. Il est dix heures du matin. Le badge du général ouvre encore toutes les portes de la tour. Tout le monde a une idée, et tout le monde la crie.",
      demande: "Que fait-on, là, dans la minute ?",
      choix: [
        { t: "On efface le journal, pour que personne d'autre ne le lise", non: "C'est la seule chose qui nous dit ce qui s'est passé. On n'efface jamais ça en premier." },
        { t: "On refait toutes les serrures, calmement, une par une", non: "Oui. Après. En ce moment, il en a une qui les ouvre toutes." },
        { t: "On coupe ce badge, et l'on met une copie du journal à l'abri", oui: true },
        { t: "On cherche qui punir", non: "Il est dix heures une. Le badge ouvre toujours." }
      ],
      indices: [
        "Confiner : arrêter ce qui coule. On épongera plus tard.",
        "Et les traces, on en aura besoin ce soir.",
        "Deux gestes : couper, et garder."
      ],
      reussite: "Couper : une seconde. Copier : trois. Tu préviens la reine, par écrit, comme c'est la règle : c'est son secret qui est sorti. Elle est assise à côté de toi. Elle répond par écrit.",
      trouve: "Confiner d'abord, en gardant les preuves. Et prévenir ceux que cela touche, sous 72 heures."
    },
    {
      type: "requete",
      recit: "Le badge est coupé. Et pourtant, sur le tableau, trois lampes restent vertes. Couper un badge empêche d'entrer. Cela ne fait pas sortir ceux qui sont déjà dedans. Regarde <code>sessions</code>. Regarde d'où elles viennent.",
      demande: "Supprime toutes les <code>sessions</code> ouvertes avec le badge <code>estoc</code>.",
      tables: "sessions (numero, badge, depuis)",
      solution: "DELETE FROM sessions WHERE badge = 'estoc'",
      voir: "SELECT badge, depuis FROM sessions ORDER BY badge",
      attendu: { colonnes: ["badge", "depuis"], lignes: [["bravache", "le bureau"], ["tison", "la cantine"]] },
      faux: [
        { t: "DELETE FROM sessions WHERE badge = 'estoc' AND depuis = 'le palais d''À-Côté'", non: "La plus voyante, oui. Mais sais-tu vraiment qui est assis derrière les deux autres ?" },
        { t: "DELETE FROM sessions WHERE depuis = 'la cantine'", non: "Tison a perdu sa session, et ses frites. Il te regarde." },
        { t: "UPDATE sessions SET badge = 'personne' WHERE badge = 'estoc'", non: "Elles ont changé de nom. Elles sont toujours ouvertes." }
      ],
      indices: [
        "On supprime des lignes : <code>DELETE FROM</code>.",
        "Toutes celles d'un même badge, d'où qu'elles viennent.",
        "Une seule condition suffit."
      ],
      reussite: "Trois lampes s'éteignent. L'une était au palais du roi Hubert, depuis jeudi. « Mais qui lui avait rendu ce badge ? » dit Fumiste. C'est toi. Dans la cour. Tu lèves la main."
    }
  ],
  fin: "Silence. « On ne cherche pas <em>qui</em>, dit la régente. C'est écrit sur la feuille. On cherche pourquoi ce badge ouvrait tout. » Parce qu'il est général. Voilà la cause. On lui laisse ses médailles, on lui reprend trois cents portes. Il pleure, très droit. « J'avais écrit au roi pour lui demander <em>conseil</em>. »",
  acquis: "Tu sais répondre à un incident dans l'ordre, et chercher une cause plutôt qu'un coupable.",
  suite: "Le téléphone du guichet sonne. Cela vient de très loin, du côté de la mer. M. Soit écrit ce qu'il entend, mot pour mot, comme toujours : <em>ARRIVONS MARDI. SOMMES ONZE MILLE. DRAGON MÉCHANT.</em> Personne ne parle. Sous la table, il n'y a bientôt plus de place."
};

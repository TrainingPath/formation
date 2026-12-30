/* Leçon 17 — « Personne au numéro 47 », épisode 17 : START TRANSACTION, COMMIT, ROLLBACK, l'atomicité, SAVEPOINT.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "Ce n'était pas une tache",
  decor: "veilleuse-jumelles",
  decorFin: "veilleuse-oeuf",
  moteur: "mysql",
  avant: "Oncle Praline est le Gobeur : il garde les œufs de dragon au froid, pour qu'ils n'éclosent jamais. Une fausse note l'a envoyé au wagon 1. L'œuf de Vesprée, lui, reste introuvable. Et Agrafe veut dire ce qu'elle a écrit, à minuit, sur le quai.",
  base: "CREATE TABLE PASSAGER (idPassager INT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(40) NOT NULL) ENGINE=InnoDB;\nINSERT INTO PASSAGER VALUES (46, 'Mademoiselle Virgule');\nCREATE TABLE GARDE (nom VARCHAR(40) PRIMARY KEY, oeufs INT NOT NULL CHECK (oeufs >= 0)) ENGINE=InnoDB;\nINSERT INTO GARDE VALUES ('Tison', 1), ('Madame Tiède', 0);\nCREATE TABLE LAMPE (wagon INT PRIMARY KEY, allumee INT NOT NULL) ENGINE=InnoDB;\nINSERT INTO LAMPE VALUES (1, 1), (2, 1), (3, 1), (5, 1), (6, 1);",
  debut: "« Quand tu avais le registre, dit Agrafe, je te l'ai pris une seconde. J'ai écrit. J'ai barré. Je te l'ai rendu. Vesprée m'avait confié son œuf, et le Gobeur était déjà sur le quai. Si j'écrivais son nom, il le lisait. Si je ne l'écrivais pas, il n'existait pas. Alors j'ai fait les deux. »",
  but: "Comprends ce qu'elle a fait, et mets l'œuf à l'abri.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le dernier passager inscrit portait le numéro 46. Elle remet la page dans la machine, et recommence, touche après touche, exactement comme à minuit. « Regarde bien le numéro. »",
      demande: "Quel numéro reçoit Madame Tiède ?",
      montre: ["START TRANSACTION;", "INSERT INTO PASSAGER (nom)", "  VALUES ('œuf de Vesprée');", "ROLLBACK;", "INSERT INTO PASSAGER (nom)", "  VALUES ('Madame Tiède');", "SELECT idPassager FROM PASSAGER", "WHERE nom = 'Madame Tiède';"],
      reponses: ["48"],
      faux: [
        { t: "47", non: "L'inscription a été annulée, oui. Mais le numéro, lui, avait déjà été donné. Que dit Agrafe des numéros, depuis le début ?" },
        { t: "46", non: "Celui-là appartient à Mademoiselle Virgule, et elle y tient." },
        { t: "49", non: "Une seule inscription a été annulée." }
      ],
      preuve: { lang: "mysql" },
      indices: [
        "<code>ROLLBACK</code> défait l'inscription de l'œuf : la ligne disparaît.",
        "Mais un numéro donné n'est jamais redonné.",
        "46, puis celui qu'on a perdu, puis le suivant."
      ],
      reussite: "48. « Son nom n'est nulle part, dit Agrafe. Mais son numéro est pris, et personne d'autre ne l'aura jamais. Il l'attend. » Elle s'assied. « Et moi, je l'ai perdu. »",
      trouve: "<code>ROLLBACK</code> annule tout depuis <code>START TRANSACTION</code>. Sauf le numéro : il reste consommé."
    },
    {
      type: "toucher",
      recit: "Tison renifle. Il se lève de son coussin. Dessous, il y a quelque chose de rond, couleur de cuivre. « Je l'ai trouvé avant vous. Je ne l'ai pas dit : toi, tu disais tout à Oncle Praline. »",
      demande: "Deux écritures : un œuf de moins chez Tison, un de plus chez Madame Tiède. Le train s'éteint entre les deux. Dans une transaction, que reste-t-il ?",
      choix: [
        { t: "La première écriture, sans la seconde", non: "C'est ce qui arriverait <em>sans</em> transaction : l'œuf ne serait plus chez personne." },
        { t: "Rien : tout redevient comme avant", oui: true },
        { t: "Les deux : la seconde se fait toute seule", non: "MySQL ne devine pas la suite. Ce qui n'est pas validé n'a pas eu lieu." }
      ],
      indices: [
        "Une transaction, c'est un seul bloc.",
        "« Tout ou… »",
        "Elle n'a pas été validée."
      ],
      reussite: "Tout ou rien. Il a couvé deux heures, sans un mot, sur un coussin de wagon-lit. Agrafe a les deux mains sur la bouche. « C'est chaud, un œuf, explique Tison. Et j'ai très faim. »",
      trouve: "Atomicité : dans une transaction, tout est écrit, ou rien ne l'est."
    },
    {
      type: "requete",
      recit: "Madame Tiède ouvre sa boîte. Elle est vide, doublée de laine, et chauffée. « Je suis sage-femme, dit-elle. Pour dragons. » Tison tient l'œuf. Il ne le lâchera que si c'est écrit, et bien écrit.",
      demande: "Dans une transaction que tu valides : retire 1 aux <code>oeufs</code> de <code>Tison</code>, ajoute 1 à ceux de <code>Madame Tiède</code>.",
      tables: "GARDE (nom, oeufs)",
      solution: "START TRANSACTION;\nUPDATE GARDE SET oeufs = oeufs - 1 WHERE nom = 'Tison';\nUPDATE GARDE SET oeufs = oeufs + 1 WHERE nom = 'Madame Tiède';\nCOMMIT;",
      ensuite: { titre: "Une secousse", ordres: [{ nom: "tout ce qui n'est pas validé s'efface", t: "ROLLBACK;" }] },
      voir: "SELECT * FROM GARDE;",
      faux: [
        { t: "START TRANSACTION;\nUPDATE GARDE SET oeufs = oeufs - 1 WHERE nom = 'Tison';\nUPDATE GARDE SET oeufs = oeufs + 1 WHERE nom = 'Madame Tiède';", non: "La secousse a tout effacé : rien n'était validé. Il manque le dernier mot." },
        { t: "START TRANSACTION;\nUPDATE GARDE SET oeufs = oeufs - 1 WHERE nom = 'Tison';\nCOMMIT;", non: "Tison n'a plus d'œuf, et elle non plus. Il manque la moitié de l'échange." },
        { t: "START TRANSACTION;\nUPDATE GARDE SET oeufs = oeufs - 1;\nUPDATE GARDE SET oeufs = oeufs + 1;\nCOMMIT;", non: "À qui ? Sans <code>WHERE</code>, tu t'adresses à tout le monde. Et Madame Tiède n'a pas d'œuf à perdre." }
      ],
      exige: { motif: "start\\s+transaction|\\bbegin\\b", non: "Le compte est bon. Mais entre les deux écritures, l'œuf n'était à personne. Ouvre une transaction autour." },
      indices: [
        "Quatre ordres : ouvrir, retirer, ajouter, valider.",
        "Chaque changement vise une seule personne, avec son nom.",
        "Le dernier mot veut dire « valider », et commence par un C."
      ],
      reussite: "La secousse passe. Zéro chez Tison, un chez Madame Tiède. Elle l'essuie avec un coin de laine, elle pose l'oreille contre la coquille, et elle lève un doigt. Ça bouge.",
      trouve: "<code>START TRANSACTION; … COMMIT;</code> : deux écritures qui comptent pour une."
    },
    {
      type: "requete",
      base: "START TRANSACTION; UPDATE LAMPE SET allumee = 0 WHERE wagon = 5; SAVEPOINT noir; UPDATE LAMPE SET allumee = 0;",
      recit: "Il faut éteindre le wagon 5, et lui seul, pour qu'on ne la voie pas passer. Agrafe a ouvert une transaction, éteint le 5, posé un jalon <code>noir</code>. Puis Flâne a voulu aider. Tout le train est noir.",
      demande: "Annule seulement ce qui suit le jalon <code>noir</code>, puis valide le reste.",
      tables: "LAMPE (wagon, allumee)",
      solution: "ROLLBACK TO noir;\nCOMMIT;",
      ensuite: { titre: "Une autre secousse", ordres: [{ nom: "tout ce qui n'est pas validé s'efface", t: "ROLLBACK;" }] },
      voir: "SELECT * FROM LAMPE;",
      faux: [
        { t: "ROLLBACK;\nCOMMIT;", non: "Le 5 s'est rallumé, lui aussi. Ou bien tout a été annulé, jusqu'au début, ou bien rien n'était validé quand la secousse est passée." },
        { t: "COMMIT;", non: "Validé, oui : le train entier est dans le noir, pour de bon." },
        { t: "ROLLBACK TO noir;", non: "Le 5 s'est rallumé, lui aussi. Ou bien tout a été annulé, jusqu'au début, ou bien rien n'était validé quand la secousse est passée." }
      ],
      indices: [
        "Deux ordres.",
        "Le premier revient en arrière, <em>jusqu'à</em> un endroit qui a un nom.",
        "Le second rend tout cela définitif."
      ],
      reussite: "Une seule lampe s'éteint. Dans le noir du wagon 5, une dame passe avec une boîte. On n'entend que la laine. Et, tout doucement, à l'intérieur, quelque chose qui gratte."
    }
  ],
  fin: "Quatre heures moins le quart. Il reste trois heures avant l'aube. Un œuf de dragon n'éclot que dans le souffle de sa mère : il faut l'amener à l'avant du train, jusqu'à Vesprée. Du dernier wagon jusqu'au premier. Et au wagon 1, il y a quelqu'un qui vient de comprendre qu'on s'est moqué de lui.",
  acquis: "Tu sais ouvrir une transaction, la valider, l'annuler, et revenir à un jalon.",
  suite: "Tison marche devant, le coussin sous le bras, au cas où. « Dis, demande-t-il. Je l'ai bien gardé, non ? » Il l'a demandé à Agrafe. Et Agrafe, qui vérifie tout, n'a rien vérifié du tout. « Oui », a-t-elle dit."
};

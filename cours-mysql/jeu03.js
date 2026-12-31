/* Leçon 3 — « Personne au numéro 47 », épisode 3 : INSERT, plusieurs lignes d'un coup, ON DUPLICATE KEY UPDATE, LAST_INSERT_ID().
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "Le dernier billet",
  decor: "veilleuse-quai",
  decorFin: "veilleuse-plaine",
  moteur: "mysql",
  avant: "La Veilleuse part à minuit. Tu as refait la table des passagers : c'est le registre qui donne les numéros, et un numéro donné n'est jamais redonné. Agrafe vérifie tout, Flâne dit oui à tout. Quarante-six billets attendent aux portes.",
  base: "CREATE TABLE PASSAGER (idPassager INT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(60) NOT NULL, wagon INT NOT NULL);\nCREATE TABLE PESEE (idPassager INT PRIMARY KEY, kilos INT NOT NULL);\nINSERT INTO PESEE VALUES (2, 12), (3, 7);",
  debut: "Minuit moins vingt. Moins vingt secondes. Ils parlent tous à la fois. Une dame a perdu ses gants, un monsieur a perdu une dame. Un musicien essaie de faire passer une contrebasse par une fenêtre. « Un par un ! crie Agrafe. — Tous ensemble ! » crie Flâne.",
  but: "Fais monter tout le monde, et donne à chacun son numéro.",
  etapes: [
    {
      type: "requete",
      recit: "Le premier est le gros monsieur au gilet. « Oncle Praline ! C'est comme cela que tout le monde m'appelle. » Il sent le sucre chaud. Il porte sa glacière lui-même : « Mes pralines fondent, les pauvres. »",
      demande: "Inscris <code>Oncle Praline</code> dans <code>PASSAGER</code>, au wagon 3. Le registre s'occupe du numéro.",
      tables: "PASSAGER (idPassager, nom, wagon)",
      solution: "INSERT INTO PASSAGER (nom, wagon) VALUES ('Oncle Praline', 3);",
      voir: "SELECT * FROM PASSAGER;",
      faux: [
        { t: "INSERT INTO PASSAGER (nom, wagon) VALUES (Oncle Praline, 3);", non: "Son nom est un texte : il lui faut des apostrophes." },
        { t: "INSERT INTO PASSAGER (nom, wagon) VALUES (3, 'Oncle Praline');", non: "Les valeurs suivent l'ordre des colonnes que tu as nommées. Ici, c'est son nom qui se retrouve dans le wagon." },
        { t: "INSERT INTO PASSAGER VALUES ('Oncle Praline', 3);", non: "Sans nommer les colonnes, il faudrait les remplir toutes les trois. Dis lesquelles tu donnes." }
      ],
      indices: [
        "On dit d'abord dans quelle table, puis quelles colonnes, puis quelles valeurs.",
        "Deux colonnes entre parenthèses, et deux valeurs entre parenthèses, dans le même ordre.",
        "Le texte entre apostrophes, le nombre sans rien."
      ],
      reussite: "Numéro 1. Il le recopie sur sa manchette, très content. « Et vous les notez tous, comme cela ? Tous sans exception ? Comme c'est bien. »",
      trouve: "<code>INSERT INTO … (colonnes) VALUES (valeurs)</code> : on n'écrit pas le numéro, le registre le donne."
    },
    {
      type: "requete", base: "INSERT INTO PASSAGER (nom, wagon) VALUES ('Oncle Praline', 3);",
      recit: "Dix secondes. Un par un, on n'y arrivera jamais. « Il n'y a pas une loi qui interdit d'écrire deux lignes à la fois », remarque Flâne. Pour une fois, Agrafe ne trouve rien à dire.",
      demande: "Inscris, en un seul ordre, <code>Hector Sourdine</code> au wagon 2, puis <code>Zéphirine</code> au wagon 5.",
      tables: "PASSAGER (idPassager, nom, wagon)",
      solution: "INSERT INTO PASSAGER (nom, wagon) VALUES\n  ('Hector Sourdine', 2),\n  ('Zéphirine', 5);",
      voir: "SELECT * FROM PASSAGER;",
      faux: [
        { t: "INSERT INTO PASSAGER (nom, wagon) VALUES ('Hector Sourdine', 2, 'Zéphirine', 5);", non: "Une ligne, une paire de parenthèses. Ici, il y a quatre valeurs pour deux colonnes." },
        { t: "INSERT INTO PASSAGER (nom, wagon) VALUES ('Hector Sourdine', 2) ('Zéphirine', 5);", non: "Il manque la virgule entre les deux lignes." },
        { t: "INSERT INTO PASSAGER (nom, wagon) VALUES ('Zéphirine', 5), ('Hector Sourdine', 2);", non: "Ils ont échangé leurs numéros. Le musicien était devant." }
      ],
      indices: [
        "Un seul <code>INSERT</code>, un seul <code>VALUES</code>.",
        "Chaque passager a ses propres parenthèses.",
        "Et entre deux passagers, une virgule."
      ],
      reussite: "Numéros 2 et 3. À ce rythme, les quarante-six premiers sont à bord en huit secondes. La contrebasse aussi, moins une corde.",
      trouve: "Plusieurs lignes d'un coup : <code>VALUES (…), (…);</code>"
    },
    {
      type: "requete",
      recit: "La contrebasse, justement. Hector, le numéro 2, a déjà pesé un sac de douze kilos. Il revient avec trente kilos de plus. Dans <code>PESEE</code>, chaque passager n'a droit qu'à une ligne.",
      demande: "Insère 30 kilos pour le passager 2. S'il a déjà sa ligne, ajoute-les à ce qu'elle contient.",
      tables: "PESEE (idPassager, kilos)",
      solution: "INSERT INTO PESEE (idPassager, kilos) VALUES (2, 30)\nON DUPLICATE KEY UPDATE kilos = kilos + 30;",
      voir: "SELECT * FROM PESEE;",
      faux: [
        { t: "INSERT INTO PESEE (idPassager, kilos) VALUES (2, 30);", non: "Le 2 a déjà sa ligne : elle ne peut pas exister deux fois. Dis quoi faire dans ce cas." },
        { t: "INSERT IGNORE INTO PESEE (idPassager, kilos) VALUES (2, 30);", non: "<code>IGNORE</code> passe le doublon sous silence… et la contrebasse avec. Il est resté à douze." },
        { t: "INSERT INTO PESEE (idPassager, kilos) VALUES (2, 30)\nON DUPLICATE KEY UPDATE kilos = 30;", non: "Son premier sac a disparu de la balance. On ajoute à ce qu'il y avait." }
      ],
      indices: [
        "L'<code>INSERT</code> habituel, puis une phrase de plus.",
        "Cette phrase dit, en anglais : « en cas de clé en double, mets à jour ».",
        "Et la mise à jour repart de la valeur déjà écrite : elle-même, plus trente."
      ],
      reussite: "Quarante-deux kilos. « Il paie un supplément, dit Agrafe. — Il jouera un morceau », dit Flâne. Elles ont parlé en même temps. Elles se taisent en même temps.",
      trouve: "<code>ON DUPLICATE KEY UPDATE</code> : si la ligne existe déjà, on la met à jour au lieu de se fâcher."
    },
    {
      type: "requete", base: "INSERT INTO PASSAGER (nom, wagon) VALUES ('Oncle Praline', 3), ('Hector Sourdine', 2), ('Zéphirine', 5); ALTER TABLE PASSAGER AUTO_INCREMENT = 47; START TRANSACTION; INSERT INTO PASSAGER (nom, wagon) VALUES ('?', 6); ROLLBACK;",
      recit: "Le sifflet. Agrafe te prend le registre une seconde, écrit, barre, te le rend. « Ce n'est rien. Une tache. » Sur le quai, une dame court, une boîte serrée contre elle. Flâne lui tend la main : « Montez ! »",
      demande: "Inscris <code>Madame Tiède</code> au wagon 5. Puis demande le numéro que le registre vient de lui donner.",
      tables: "PASSAGER (idPassager, nom, wagon)",
      solution: "INSERT INTO PASSAGER (nom, wagon) VALUES ('Madame Tiède', 5);\nSELECT LAST_INSERT_ID();",
      faux: [
        { t: "INSERT INTO PASSAGER (nom, wagon) VALUES ('Madame Tiède', 5);", non: "Elle est à bord. Reste à demander quel numéro elle a reçu." },
        { t: "INSERT INTO PASSAGER (nom, wagon) VALUES ('Madame Tiède', 5);\nSELECT AUTO_INCREMENT;", non: "Ça, c'est le mot qui fabrique les numéros. Il y a une fonction qui rend le dernier." },
        { t: "INSERT INTO PASSAGER (nom, wagon) VALUES ('Madame Tiède', 5);\nSELECT LAST_INSERT_ID;", non: "C'est une fonction : même sans rien à lui donner, elle veut ses parenthèses." }
      ],
      indices: [
        "Deux ordres : l'inscription, puis une question.",
        "La question commence par <code>SELECT</code>, sans aucune table.",
        "La fonction s'appelle « dernier identifiant inséré », en anglais, avec des tirets bas."
      ],
      reussite: "48. Tu comptes les billets sur tes doigts, sur ceux de Tison, sur ceux du contrebassiste. Elle est la quarante-septième à monter. Et elle porte le numéro 48."
    }
  ],
  fin: "La Veilleuse s'ébranle. Les lumières de la gare glissent, puis s'éteignent. Tu relis la fin de la liste. Quarante-cinq, quarante-six, quarante-huit. « On a peut-être mal compté ? » dit Tison. Agrafe est déjà dans le couloir. Elle marche vite. Elle ne s'est pas retournée.",
  acquis: "Tu sais ajouter une ligne, ou plusieurs, traiter un doublon, et demander le dernier numéro donné.",
  suite: "« Un numéro qui manque ? » Oncle Praline a tout entendu. Il s'assied en face de toi, il ouvre son sachet, il choisit longuement. « Comme c'est amusant. Et si on le cherchait ensemble ? »"
};

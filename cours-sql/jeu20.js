/* Leçon 20 — « Le Registre », épisode 20 : fouiller plusieurs tables pour répondre à une vraie question.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "La mémoire des dragons",
  decor: "tour",
  avant: "Cent dragons enfument la tour, et les phalènes reculent. Mais la fumée ne tiendra qu'une heure. Quelque part dans leurs mémoires, il y a un nom de huit lettres.",
  debut: "Dans la grande salle, tout le registre est ouvert : les dragons, les nuits, les vieux noms, les souvenirs. « Ceux qui l'ont connue dormaient au treizième étage, avec elle, dit Isaure. Certains une nuit ou deux, d'autres des années. » Elle te tend la plume, et ne la reprend pas. « Garde-la. Elle est à toi, maintenant. »",
  but: "Trouve les dragons qui l'ont vraiment connue, et ce que chacun a gardé de son nom.",
  base: `
    CREATE TABLE DRAGON (idDragon INT PRIMARY KEY, nom TEXT, idMage INT);
    INSERT INTO DRAGON VALUES (11, 'Vieux-Givre', 6), (12, 'Brumaille', 4), (13, 'Cendrelune', 1), (14, 'Dorégueule', 2), (15, 'Brise-Lame', 5), (16, 'Tison', 8), (17, 'Embrun', 3), (18, 'Épine', 7), (21, 'Fumerolle', NULL), (22, 'Mordorée', NULL), (23, 'Sans-Souci', NULL), (24, 'Petit-Tonnerre', NULL);
    CREATE TABLE NUIT (idDragon INT, annee INT, nombre INT);
    INSERT INTO NUIT VALUES (14, 1202, 25), (16, 1200, 300), (13, 1201, 200), (21, 1202, 3), (11, 1200, 165), (17, 1200, 120), (16, 1201, 290), (22, 1201, 4), (18, 1201, 70), (15, 1201, 140), (12, 1200, 40), (23, 1202, 5), (13, 1202, 210), (16, 1202, 310), (11, 1201, 200), (14, 1203, 35), (22, 1202, 3), (15, 1202, 160), (12, 1202, 50), (17, 1202, 100), (18, 1202, 80), (24, 1203, 2);
    CREATE TABLE ANCIEN_NOM (idDragon INT, ancien TEXT);
    INSERT INTO ANCIEN_NOM VALUES (16, 'Brasier'), (21, 'Fumette'), (23, 'Sans-Repos');
    CREATE TABLE MEMOIRE (idDragon INT, lettre TEXT);
    INSERT INTO MEMOIRE VALUES (21, 'A'), (15, 'E'), (12, 'N'), (13, 'M'), (22, 'S'), (14, 'E'), (17, 'L'), (16, 'O'), (23, 'R'), (11, 'B'), (18, 'I'), (24, 'U');`,
  etapes: [
    {
      type: "requete",
      recit: "Première question, la plus simple à poser : qui dormait le plus souvent là-haut ? Le livre des nuits a une ligne par dragon et par année. Il faut additionner.",
      demande: "Affiche les trois dragons qui y ont passé le plus de nuits : leur nom et leur total, le plus grand d'abord.",
      tables: "DRAGON (idDragon, nom, idMage), NUIT (idDragon, annee, nombre)",
      solution: "SELECT d.nom, SUM(n.nombre) AS total FROM NUIT n\nJOIN DRAGON d ON d.idDragon = n.idDragon\nGROUP BY d.nom\nORDER BY total DESC\nLIMIT 3;",
      trie: true,
      attendu: { colonnes: ["nom", "total"], lignes: [["Tison", 900], ["Cendrelune", 410], ["Vieux-Givre", 365]] },
      faux: [
        { t: "SELECT d.nom, SUM(n.nombre) AS total FROM NUIT n JOIN DRAGON d ON d.idDragon = n.idDragon GROUP BY d.nom ORDER BY total LIMIT 3;", non: "Ceux-là n'y sont restés qu'une poignée de nuits. Il faut partir du plus grand total." },
        { t: "SELECT d.nom, COUNT(*) AS total FROM NUIT n JOIN DRAGON d ON d.idDragon = n.idDragon GROUP BY d.nom ORDER BY total DESC LIMIT 3;", non: "Tu as compté les lignes du livre, donc les années. Il faut additionner la colonne <code>nombre</code>." },
        { t: "SELECT d.nom, n.nombre FROM NUIT n JOIN DRAGON d ON d.idDragon = n.idDragon ORDER BY n.nombre DESC LIMIT 3;", non: "Tison trois fois ! Ce sont ses trois années, séparées. Fais un groupe par dragon, et additionne." },
        { t: "SELECT d.nom, SUM(n.nombre) AS total FROM NUIT n JOIN DRAGON d ON d.idDragon = n.idDragon GROUP BY d.nom ORDER BY total DESC;", non: "Bien rangés, bien comptés. Il ne reste qu'à garder les trois premiers." }
      ],
      indices: [
        "Quatre gestes que tu connais : relier, grouper, trier, couper.",
        "Un groupe par dragon, et la somme de ses nuits. Donne un nom à cette somme, elle servira pour le tri.",
        "Dans l'ordre : <code>JOIN</code>, <code>GROUP BY</code>, <code>ORDER BY … DESC</code>, <code>LIMIT</code>."
      ],
      reussite: "Tison. Neuf cents nuits, loin devant tous les autres. « Moi ? dit-il. J'étais là, tout ce temps ? » Il se gratte la tête, juste sous la couronne.",
      trouve: "Celui qui a passé le plus de nuits auprès d'elle : Tison."
    },
    {
      type: "requete",
      recit: "« Un si petit dragon, dans un si grand nid ? » dit Fulgence. Anselme tourne les pages des vieux noms. « Les dragons en changent, parfois. Quand ils grandissent. Ou quand ils rapetissent. »",
      demande: "Affiche tous les dragons, avec leur ancien nom, ou le mot 'aucun' quand ils n'en ont pas.",
      tables: "DRAGON (idDragon, nom, idMage), ANCIEN_NOM (idDragon, ancien)",
      solution: "SELECT d.nom, COALESCE(a.ancien, 'aucun') FROM DRAGON d\nLEFT JOIN ANCIEN_NOM a ON a.idDragon = d.idDragon;",
      attendu: { colonnes: ["nom", "COALESCE(a.ancien, 'aucun')"], lignes: [["Vieux-Givre", "aucun"], ["Brumaille", "aucun"], ["Cendrelune", "aucun"], ["Dorégueule", "aucun"], ["Brise-Lame", "aucun"], ["Tison", "Brasier"], ["Embrun", "aucun"], ["Épine", "aucun"], ["Fumerolle", "Fumette"], ["Mordorée", "aucun"], ["Sans-Souci", "Sans-Repos"], ["Petit-Tonnerre", "aucun"]] },
      faux: [
        { t: "SELECT d.nom, a.ancien FROM DRAGON d LEFT JOIN ANCIEN_NOM a ON a.idDragon = d.idDragon;", non: "Tout le monde est là ! Reste à remplacer les cases vides par 'aucun'. Une fonction fait exactement ça." },
        { t: "SELECT d.nom, COALESCE(a.ancien, 'aucun') FROM DRAGON d JOIN ANCIEN_NOM a ON a.idDragon = d.idDragon;", non: "Trois dragons seulement : ceux qui n'ont pas d'ancien nom ont été jetés. Garde toute la table de gauche." },
        { t: "SELECT d.nom, COALESCE(a.ancien, aucun) FROM DRAGON d LEFT JOIN ANCIEN_NOM a ON a.idDragon = d.idDragon;" }
      ],
      indices: [
        "Il faut garder tous les dragons, même ceux qui n'ont rien en face.",
        "Une fonction rend la première valeur qui n'est pas vide : tu l'as vue avec les totaux.",
        "<code>COALESCE(…, 'aucun')</code>, et une jointure qui garde la table de gauche."
      ],
      reussite: "Tison, autrefois <strong>Brasier</strong>. Quatre-vingt-dix pas de long. « Un tison, dit Anselme tout doucement, c'est ce qui reste d'un grand feu. » Personne ne rit. Il l'avait toujours dit.",
      trouve: "Tison, c'est Brasier. Quand on a oublié sa magicienne, il a rapetissé."
    },
    {
      type: "requete",
      recit: "La fumée s'amincit déjà. Beaucoup de dragons lèvent la patte : « Moi ! Moi, je me souviens ! » Mais on ne connaît pas quelqu'un en deux ou trois nuits. Lesquels croire ?",
      demande: "Affiche le nom et le total des nuits des dragons qui en ont passé plus de 10 en tout.",
      tables: "DRAGON (idDragon, nom, idMage), NUIT (idDragon, annee, nombre)",
      solution: "SELECT d.nom, SUM(n.nombre) FROM NUIT n\nJOIN DRAGON d ON d.idDragon = n.idDragon\nGROUP BY d.nom\nHAVING SUM(n.nombre) > 10;",
      attendu: { colonnes: ["nom", "SUM(n.nombre)"], lignes: [["Brise-Lame", 300], ["Brumaille", 90], ["Cendrelune", 410], ["Dorégueule", 60], ["Embrun", 220], ["Tison", 900], ["Vieux-Givre", 365], ["Épine", 150]] },
      faux: [
        { t: "SELECT d.nom, SUM(n.nombre) FROM NUIT n JOIN DRAGON d ON d.idDragon = n.idDragon GROUP BY d.nom;", non: "Les douze y sont, même Petit-Tonnerre et ses deux nuits. Ne garde que les totaux au-dessus de 10." },
        { t: "SELECT d.nom, SUM(n.nombre) FROM NUIT n JOIN DRAGON d ON d.idDragon = n.idDragon WHERE SUM(n.nombre) > 10 GROUP BY d.nom;" },
        { t: "SELECT d.nom, n.nombre FROM NUIT n JOIN DRAGON d ON d.idDragon = n.idDragon WHERE n.nombre > 10;" }
      ],
      indices: [
        "Un total par dragon d'abord. Un filtre sur ce total ensuite.",
        "Un total ne se filtre pas avec <code>WHERE</code>.",
        "<code>GROUP BY</code>, puis <code>HAVING</code> et la condition sur la somme."
      ],
      reussite: "Huit dragons. Huit lettres dans son nom. Le silence se fait, d'un coup, d'un bout à l'autre de la salle. Tout le monde vient de comprendre la même chose.",
      trouve: "Huit dragons l'ont vraiment connue : ceux qui ont plus de 10 nuits."
    },
    {
      type: "requete",
      recit: "« Une lettre chacun, murmure Isaure. Ils en ont gardé une lettre chacun. » Vieux-Givre se racle la gorge. Cendrelune ferme les yeux. Tison remue les lèvres, sans oser.",
      demande: "Pour ces huit dragons seulement, affiche leur nom et la lettre qu'ils ont gardée.",
      tables: "DRAGON (idDragon, nom, idMage), NUIT (idDragon, annee, nombre), MEMOIRE (idDragon, lettre)",
      solution: "SELECT d.nom, m.lettre FROM DRAGON d\nJOIN MEMOIRE m ON m.idDragon = d.idDragon\nJOIN NUIT n ON n.idDragon = d.idDragon\nGROUP BY d.nom, m.lettre\nHAVING SUM(n.nombre) > 10;",
      attendu: { colonnes: ["nom", "lettre"], lignes: [["Brise-Lame", "E"], ["Brumaille", "N"], ["Cendrelune", "M"], ["Dorégueule", "E"], ["Embrun", "L"], ["Tison", "O"], ["Vieux-Givre", "B"], ["Épine", "I"]] },
      faux: [
        { t: "SELECT d.nom, m.lettre FROM DRAGON d JOIN MEMOIRE m ON m.idDragon = d.idDragon;", non: "Douze lettres : il y en a quatre de trop. Ceux qui n'ont dormi là-haut que quelques nuits se trompent de bonne foi." },
        { t: "SELECT d.nom, m.lettre FROM DRAGON d JOIN MEMOIRE m ON m.idDragon = d.idDragon JOIN NUIT n ON n.idDragon = d.idDragon WHERE n.nombre > 10;", non: "Des dragons reviennent plusieurs fois : une fois par année. Il faut un groupe par dragon, puis filtrer son total." },
        { t: "SELECT m.lettre FROM DRAGON d JOIN MEMOIRE m ON m.idDragon = d.idDragon JOIN NUIT n ON n.idDragon = d.idDragon GROUP BY d.nom, m.lettre HAVING SUM(n.nombre) > 10;" }
      ],
      indices: [
        "Trois tables cette fois : le dragon, sa lettre, ses nuits. Deux <code>JOIN</code>.",
        "Les deux colonnes que tu affiches doivent être dans le <code>GROUP BY</code>.",
        "Et le même filtre qu'à l'étape d'avant, sur la somme des nuits. Une sous-requête marcherait aussi."
      ],
      reussite: "E, N, M, E, L, O, B, I. Huit lettres, posées sur la table comme des osselets. Isaure les déplace du bout du doigt, encore et encore. Rien. Ce n'est le nom de personne."
    }
  ],
  fin: "« Elle les avait déjà toutes », dit soudain Tison. La grande sœur baisse son capuchon. « C'est pour ça qu'elle nous prenait, un par un. Elle nous demandait. Chacun donnait sa lettre. Il ne lui manquait plus que l'ordre. » Vingt ans à tourner autour de son propre nom, sans pouvoir le lire.",
  acquis: "Tu sais répondre à une vraie question en combinant tout ce que tu as appris.",
  suite: "Et l'ordre ? Tu regardes la première question que tu as posée ce soir. Neuf cents nuits, quatre cent dix, trois cent soixante-cinq… Plus on l'a aimée, plus on se souvient du début. Dehors, la fumée se déchire. Une dernière requête. La plus belle de toutes."
};

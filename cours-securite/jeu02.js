/* Leçon 2 — « Dragon méchant », épisode 2 : une apostrophe dans une phrase toute prête, deux tirets, la liste des mots interdits, la requête paramétrée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "Monsieur Soit",
  decor: "frousse-guichet",
  decorFin: "frousse-feuillet",
  avant: "Il n'y a pas de dragon. Cinq personnes le savent, et toi avec. Le 4 avril, à midi, il faudra pourtant en montrer un.",
  debut: "Jeudi. Le guichet des renseignements ouvre à neuf heures. On écrit un nom sur un papier. M. Soit colle ce nom au milieu d'une phrase toute prête, et lit le tout au Registre, à voix haute. Il ne comprend pas ce qu'il lit. Il obéit. « Soit », dit-il. C'est même son nom.",
  but: "Empêcher qu'un nom devienne un ordre.",
  base: `
    CREATE TABLE registre (nom TEXT, taille TEXT, public INTEGER);
    INSERT INTO registre VALUES ('Cataclysme', '40 mètres', 1), ('Cerbère', '2 mètres', 1), ('Tison', '30 centimètres', 1), ('La queue, en toile', '12 mètres', 0), ('Cataclysme, en vrai', '0', 0);`,
  etapes: [
    {
      type: "requete",
      recit: "La phrase est déjà écrite : <code>SELECT nom, taille FROM registre WHERE public = 1 AND nom = ''</code>. M. Soit colle le nom entre les deux dernières apostrophes. Ce matin, sur un papier, on a écrit : <code>' OR '1'='1</code>",
      demande: "Écris la phrase entière, telle qu'il va la lire.",
      tables: "registre (nom, taille, public)",
      solution: "SELECT nom, taille FROM registre WHERE public = 1 AND nom = '' OR '1'='1'",
      attendu: { colonnes: ["nom", "taille"], lignes: [["Cataclysme", "40 mètres"], ["Cerbère", "2 mètres"], ["Tison", "30 centimètres"], ["La queue, en toile", "12 mètres"], ["Cataclysme, en vrai", "0"]] },
      exige: { motif: /'1'\s*=\s*'1'/, non: "Le résultat y est. Mais ce n'est pas ce qui est écrit sur le papier : colle-le tel quel." },
      faux: [
        { t: "SELECT nom, taille FROM registre WHERE public = 1", non: "Ceux-là, tout le monde a le droit de les voir. Le papier, lui, en demande un peu plus." },
        { t: "SELECT nom, taille FROM registre WHERE public = 1 AND nom = ''", non: "Là, il n'a rien collé. Mets le papier entre les deux apostrophes." }
      ],
      indices: [
        "On ne réfléchit pas, on colle. C'est exactement ce que fait M. Soit.",
        "La première apostrophe du papier ferme celle de la phrase.",
        "À la fin, on lit : <code>nom = '' OR '1'='1'</code>."
      ],
      reussite: "Un, c'est toujours égal à un. Tout sort. La queue en toile. Et, en bas de la liste, la dernière ligne, celle qu'on ne doit jamais lire. « Soit », dit M. Soit.",
      trouve: "Injection : un texte collé dans une requête cesse d'être un texte. Il devient du SQL."
    },
    {
      type: "toucher", code: true,
      recit: "« Il suffit de vérifier <code>public</code> à la fin ! » dit Maître Fumiste. On retourne la phrase. Mais en SQL, deux tirets ouvrent un commentaire. Tout ce qui vient après, le Registre ne l'écoute plus.",
      demande: "Lequel de ces papiers fait encore sortir le zéro ?",
      montre: ["SELECT nom, taille FROM registre", "WHERE nom = '@' AND public = 1"],
      choix: [
        { t: "Cataclysme", non: "Quarante mètres. Celui-là, on est même contents qu'on le demande." },
        { t: "Cataclysme, en vrai", non: "Il existe, il n'est pas public : la phrase se termine à temps, et rien ne sort." },
        { t: "Cataclysme, en vrai' --", oui: true },
        { t: "-- Cataclysme, en vrai", non: "Les tirets sont restés entre les apostrophes. Ce n'est qu'un nom un peu bizarre." }
      ],
      preuve: { lang: "django", dans: ["from django.db import connection", "cursor = connection.cursor()", "cursor.execute(\"CREATE TABLE registre (nom TEXT, taille TEXT, public INTEGER)\")", "cursor.execute(\"INSERT INTO registre VALUES ('Cataclysme', '40 mètres', 1), ('Cataclysme, en vrai', '0', 0)\")", "cursor.execute(\"\"\"", "@", "\"\"\")", "print(cursor.fetchall())"], sortie: "[('Cataclysme, en vrai', '0')]" },
      indices: [
        "Il faut d'abord sortir du nom. Avec quoi le ferme-t-on ?",
        "Puis il faut faire taire la fin de la phrase.",
        "Une apostrophe, et ensuite deux tirets."
      ],
      reussite: "Le Registre s'arrête aux tirets, et n'entend jamais parler de <code>public</code>. Fumiste range son idée dans sa manche.",
      trouve: "<code>--</code> : la suite de la requête devient un commentaire. Une condition placée après ne protège rien."
    },
    {
      type: "toucher",
      recit: "« Interdisons les apostrophes ! » dit la régente. Soit. Dix minutes plus tard, une petite fille demande la fiche de son chat. Il s'appelle L'Éclair. On ne le trouve pas. Elle pleure.",
      demande: "Comment faire, une fois pour toutes ?",
      choix: [
        { t: "Interdire aussi les tirets, et les mots OR et DROP", non: "Et demain, celui auquel personne n'avait pensé. La liste de ce qui est mauvais n'est jamais finie." },
        { t: "Doubler chaque apostrophe à la main, sans en oublier", non: "Sans en oublier. Tous les jours. Pendant cent ans. Il en manquera une." },
        { t: "Donner la phrase d'un côté, et le nom de l'autre, dans une enveloppe", oui: true },
        { t: "Rebaptiser le chat", non: "On le lui a proposé. Il a quitté la pièce." }
      ],
      indices: [
        "Le nom n'a rien fait de mal. C'est l'endroit où on le met.",
        "Que faudrait-il pour que M. Soit ne les confonde plus jamais ?",
        "Deux choses différentes voyagent séparément."
      ],
      reussite: "L'Éclair, trois kilos deux cents. La petite fille sourit. Dans la file, derrière elle, un monsieur en gants blancs replie son papier, et s'en va sans rien demander.",
      trouve: "Requête paramétrée : la phrase d'un côté, la valeur de l'autre. La valeur reste une valeur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On réapprend son métier à M. Soit. Dans la phrase, à la place du nom, il laisse un trou : <code>%s</code>. Et le nom voyage à part, dans une liste.",
      demande: "Appelle <code>cursor.execute</code> : <code>nom</code> et <code>taille</code> dans <code>registre</code>, si <code>public</code> vaut 1 et si <code>nom</code> est celui de <code>q</code>.",
      montre: ["q = request.GET[\"q\"]", "@"],
      reponses: [
        "cursor.execute(\"SELECT nom, taille FROM registre WHERE public = 1 AND nom = %s\", [q])",
        "cursor.execute(\"SELECT nom, taille FROM registre WHERE nom = %s AND public = 1\", [q])",
        "cursor.execute(\"SELECT nom, taille FROM registre WHERE public = 1 AND nom = %s\", (q,))",
        "cursor.execute(\"SELECT nom, taille FROM registre WHERE nom = %s AND public = 1\", (q,))"
      ],
      faux: [
        { t: "cursor.execute(f\"SELECT nom, taille FROM registre WHERE public = 1 AND nom = '{q}'\")", non: "Un <code>f</code>, des accolades : on recolle. C'est exactement ce qu'il faisait ce matin." },
        { t: "cursor.execute(\"SELECT nom, taille FROM registre WHERE public = 1 AND nom = '%s'\", [q])", non: "Pas d'apostrophes autour du trou : elles vont avec la valeur, et la valeur voyage à part." },
        { t: "cursor.execute(\"SELECT nom, taille FROM registre WHERE public = 1 AND nom = '%s'\" % q)", non: "Un <code>%</code> au lieu d'une virgule : Python colle le nom dans la phrase avant même de partir." }
      ],
      preuve: { lang: "django", dans: ["from types import SimpleNamespace", "from django.db import connection", "cursor = connection.cursor()", "cursor.execute(\"CREATE TABLE registre (nom TEXT, taille TEXT, public INTEGER)\")", "cursor.execute(\"INSERT INTO registre VALUES ('Cataclysme', '40 mètres', 1), ('L''Éclair', '3,2 kilos', 1), ('Cataclysme, en vrai', '0', 0)\")", "for papier in (\"Cataclysme\", \"L'Éclair\", \"' OR '1'='1\", \"Cataclysme, en vrai' --\"):", "    request = SimpleNamespace(GET={\"q\": papier})", "    @", "    print(papier, \":\", \", \".join(t for _, t in cursor.fetchall()) or \"rien\")"], sortie: "Cataclysme : 40 mètres\nL'Éclair : 3,2 kilos\n' OR '1'='1 : rien\nCataclysme, en vrai' -- : rien" },
      indices: [
        "<code>cursor.execute</code> reçoit deux choses : la phrase, puis la liste des valeurs.",
        "Dans la phrase, le nom est remplacé par <code>%s</code>, sans apostrophes.",
        "Après la virgule : <code>[q]</code>."
      ],
      reussite: "Le même papier, la même apostrophe. M. Soit ouvre l'enveloppe, cherche longtemps. « Il n'y a personne de ce nom-là », dit-il. Il a l'air content, comme quelqu'un qui vient de comprendre."
    }
  ],
  fin: "Le soir, M. Soit range son carnet. Il écrit toutes ses réponses en double. Il compte. Il recompte. « Il m'en manque une », dit-il. Celle de ce matin, neuf heures dix. Celle d'avant l'enveloppe. « Et elle disait quoi ? — Tout », dit M. Soit.",
  acquis: "Tu sais séparer une requête de ses valeurs, pour qu'un texte reste un texte.",
  suite: "« Quelqu'un <em>sait</em> », dit une voix, sous la table. À huit heures, Tison fait GRAOUH, un peu moins fort que d'habitude. Et les tambours répondent, exactement comme d'habitude. S'ils savaient, ils seraient déjà là. Alors, qui a pris le feuillet ? Et qu'est-ce qu'il attend ?"
};

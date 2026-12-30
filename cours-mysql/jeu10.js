/* Leçon 10 — « Personne au numéro 47 », épisode 10 : INNER JOIN, LEFT JOIN, ce qui manque d'un côté, compter avec les zéros.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "À qui la valise ?",
  decor: "veilleuse-fourgon",
  moteur: "mysql",
  avant: "Il fait trente-huit degrés dans le fourgon, au dixième près, et la neige n'y tient pas. Quelqu'un y garde quelque chose au chaud. Flâne vient de vous donner une copie de la clé. Elle en a donné à tout le monde.",
  base: "CREATE TABLE PASSAGER (idPassager INT PRIMARY KEY, nom VARCHAR(40) NOT NULL);\nINSERT INTO PASSAGER VALUES (1, 'Oncle Praline'), (2, 'Hector Sourdine'), (3, 'Zéphirine'), (45, 'Docteur Ouate'), (48, 'Madame Tiède');\nCREATE TABLE BAGAGE (idBagage INT PRIMARY KEY, dit VARCHAR(40), idPassager INT) ENGINE=MyISAM;\nINSERT INTO BAGAGE VALUES (2, 'contrebasse', 2), (3, 'carton à chapeaux', 3), (4, 'malle du docteur', 45), (5, 'cage sans oiseau', 3), (7, 'valise rouge', 47);\nCREATE TABLE VISITE (idVisite INT PRIMARY KEY, idPassager INT);\nINSERT INTO VISITE VALUES (1, 48), (2, 2), (3, 3), (4, 48), (5, 2), (6, 48);",
  debut: "La clé tourne. Dedans, il fait nuit, il fait bon, et cela sent la laine. Des étagères jusqu'au plafond. « Je n'y suis jamais venu, dit Oncle Praline. Après vous. » Tison file entre les malles, le nez en l'air. « Ça sent le biscuit », dit une voix, de plus en plus loin.",
  but: "Trouve à qui est chaque bagage.",
  etapes: [
    {
      type: "requete",
      recit: "La table des bagages, c'est celle de Flâne. Elle ne dit pas les noms, seulement des numéros. Les noms sont dans l'autre table. Il faut les rapprocher, comme deux moitiés de billet.",
      demande: "Montre chaque bagage avec le nom de son propriétaire : <code>dit</code>, puis <code>nom</code>.",
      tables: "BAGAGE (idBagage, dit, idPassager), PASSAGER (idPassager, nom)",
      solution: "SELECT b.dit, p.nom FROM BAGAGE AS b INNER JOIN PASSAGER AS p ON b.idPassager = p.idPassager;",
      faux: [
        { t: "SELECT dit, nom FROM BAGAGE, PASSAGER;", non: "Chaque bagage appartient soudain à tout le monde ! Dis comment on reconnaît le bon propriétaire." },
        { t: "SELECT b.dit, p.nom FROM BAGAGE AS b INNER JOIN PASSAGER AS p ON b.idBagage = p.idPassager;", non: "Tu compares le numéro du bagage à celui du passager. Compare deux fois le même genre de numéro." },
        { t: "SELECT dit, idPassager FROM BAGAGE;", non: "Des numéros. On veut des noms, et ils sont dans l'autre table." }
      ],
      indices: [
        "Deux tables, chacune avec un surnom court.",
        "Le mot <code>ON</code> dit quelles colonnes doivent être égales.",
        "Les deux tables ont une colonne du même nom : c'est par là qu'elles se tiennent."
      ],
      reussite: "Quatre lignes. Tu lèves la lampe, tu comptes les étagères. Il y a cinq bagages.",
      trouve: "<code>INNER JOIN … ON a.id = b.id</code> : on ne garde que ce qui a sa moitié de l'autre côté."
    },
    {
      type: "requete",
      recit: "Un bagage a disparu de la réponse, mais pas de l'étagère. Oncle Praline s'est approché. Il ne sourit plus tout à fait. « Il doit bien y avoir une façon de les garder tous. »",
      demande: "Montre <em>tous</em> les bagages, avec le nom de leur propriétaire s'il existe.",
      tables: "BAGAGE (idBagage, dit, idPassager), PASSAGER (idPassager, nom)",
      solution: "SELECT b.dit, p.nom FROM BAGAGE AS b LEFT JOIN PASSAGER AS p ON b.idPassager = p.idPassager;",
      faux: [
        { t: "SELECT b.dit, p.nom FROM BAGAGE AS b INNER JOIN PASSAGER AS p ON b.idPassager = p.idPassager;", non: "Toujours quatre. Ce lien-là jette ce qui n'a pas de moitié." },
        { t: "SELECT b.dit, p.nom FROM PASSAGER AS p LEFT JOIN BAGAGE AS b ON b.idPassager = p.idPassager;", non: "Cette fois, tu gardes tous les passagers. C'est la table de gauche que l'on garde entière : commence par les bagages." }
      ],
      indices: [
        "Le même ordre, avec un autre lien.",
        "Ce lien garde toute la table qui est à sa gauche.",
        "Et la gauche, c'est celle qu'on écrit d'abord."
      ],
      reussite: "Cinq bagages. Et, en face de la valise rouge, un vide. Elle est là, sur l'étagère du bas. Elle est tiède sous la main, comme un pain.",
      trouve: "<code>LEFT JOIN</code> garde toute la table de gauche ; à droite, ce qui manque devient <code>NULL</code>."
    },
    {
      type: "toucher", code: true,
      recit: "« Donc, elle n'a pas de propriétaire », dit Oncle Praline. Ce n'est pas tout à fait cela. Elle a un numéro, écrit de la main de Flâne. C'est ce numéro qui ne mène nulle part.",
      demande: "Quelle condition ne garde que les bagages dont le propriétaire est introuvable ?",
      montre: ["SELECT b.dit, b.idPassager", "FROM BAGAGE AS b", "LEFT JOIN PASSAGER AS p", "  ON b.idPassager = p.idPassager", "WHERE @;"],
      choix: [
        { t: "b.idPassager IS NULL", non: "Rien. Dans la table des bagages, la case est bien remplie : il y a un numéro. Regarde de l'autre côté." },
        { t: "p.idPassager IS NULL", oui: true },
        { t: "p.idPassager = NULL", non: "Rien n'est égal à <code>NULL</code>. Tu le sais depuis les gants." },
        { t: "p.idPassager IS NOT NULL", non: "Ceux-là, on les a trouvés." }
      ],
      preuve: { lang: "mysql" },
      indices: [
        "Quand la moitié manque, ce sont les colonnes de droite qui sont vides.",
        "À droite, c'est <code>PASSAGER</code>.",
        "Et le vide a son mot à lui."
      ],
      reussite: "Valise rouge : 47. Tu l'as cherché dans les couchettes, dans les tasses, dans les vieux carnets. Le 47 n'est pas dans la liste des passagers. Mais il a un bagage.",
      trouve: "<code>LEFT JOIN … WHERE droite.id IS NULL</code> : ce qui n'a personne en face."
    },
    {
      type: "requete", trie: true,
      recit: "« Qui est venu ici, cette nuit ? » Flâne a noté chaque visite des passagers. « Moi, jamais », répète Oncle Praline. Il faut les compter tous, même ceux qui ne sont pas venus. Surtout ceux-là.",
      demande: "Pour chaque passager : son <code>nom</code> et son nombre de visites, zéro compris. Du plus grand nombre au plus petit, puis par nom.",
      tables: "PASSAGER (idPassager, nom), VISITE (idVisite, idPassager)",
      solution: "SELECT p.nom, COUNT(v.idVisite) AS visites FROM PASSAGER AS p LEFT JOIN VISITE AS v ON v.idPassager = p.idPassager GROUP BY p.nom ORDER BY visites DESC, p.nom;",
      faux: [
        { t: "SELECT p.nom, COUNT(*) AS visites FROM PASSAGER AS p LEFT JOIN VISITE AS v ON v.idPassager = p.idPassager GROUP BY p.nom ORDER BY visites DESC, p.nom;", non: "Une visite pour ceux qui ne sont jamais venus ! L'étoile compte aussi la ligne vide. Compte une colonne de <code>VISITE</code>." },
        { t: "SELECT p.nom, COUNT(v.idVisite) AS visites FROM PASSAGER AS p INNER JOIN VISITE AS v ON v.idPassager = p.idPassager GROUP BY p.nom ORDER BY visites DESC, p.nom;", non: "Les zéros ont disparu. Garde tous les passagers, même sans visite." },
        { t: "SELECT p.nom, COUNT(v.idVisite) AS visites FROM PASSAGER AS p LEFT JOIN VISITE AS v ON v.idPassager = p.idPassager GROUP BY p.nom ORDER BY visites, p.nom;", non: "Les bons nombres, à l'envers. On commence par le plus grand." }
      ],
      indices: [
        "On part de la table qu'on veut garder entière : les passagers.",
        "Un groupe par nom, et on compte une colonne de l'autre table, qui sera vide pour les absents.",
        "Puis on range : le nombre descend, le nom monte."
      ],
      reussite: "Trois fois Madame Tiède. Deux fois Hector, pour sa contrebasse. Zéro pour Oncle Praline. Il lève les mains, tout rond, tout innocent. « Je vous l'avais dit. »"
    }
  ],
  fin: "Vous posez la valise par terre. Elle est lourde, sans l'être. Elle n'est pas fermée à clé. Sur l'étiquette, il n'y a que deux chiffres. « On ouvre ? » dit Oncle Praline. Sa voix est toute drôle. Tu cherches Tison. Il ne répond pas. Il doit avoir trouvé les biscuits.",
  acquis: "Tu sais relier deux tables, garder ce qui n'a pas de moitié, et compter jusqu'aux zéros.",
  suite: "Les deux fermoirs claquent en même temps. Dans la valise, il y a une couverture. Et sous la couverture, un carton à chapeaux. Et dans le carton…"
};

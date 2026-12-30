/* Leçon 4 — « Dragons à louer », épisode 4 : DECIMAL, l'ordre des tables, INDEX, FOREIGN KEY, dans une migration Flyway.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragons à louer",
  titre: "Tous les jours, sans faute",
  decor: "relais-registre",
  decorFin: "relais-metre",
  avant: "Eulalie est revenue cette nuit, sans badge, et l'oie Capitoline l'a renvoyée. Son registre, lui, est resté sur le comptoir.",
  debut: "Dimanche. « Grandiose, loué le 1er mars. Grandiose, loué le 2 mars… » Les vingt et un dragons, chaque jour, sans une exception. Même Moyen, que personne n'a jamais emmené nulle part ! Or la caisse, elle, est presque vide. « Elle a triché, dit Maître Barème. Pendant quarante ans. On repart de zéro. »",
  but: "Dessiner la base, et la faire construire par Flyway.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "D'abord, l'argent. Moyen coûte 4,10 écus par jour. C'est écrit sur sa porte, et sur l'affiche. On demande à la base : « Qui coûte 4,10 ? » Elle répond : « Personne. »",
      demande: "Quel type rend les prix exacts ?",
      montre: ["CREATE TABLE dragon (", "  nom VARCHAR(200) NOT NULL,", "  prix_location @ NOT NULL", ");"],
      choix: [
        { t: "FLOAT", non: "Le voilà, le coupable ! Il range 4,0999999. Presque. Or « presque », ce n'est pas un prix." },
        { t: "INT", non: "Quatre écus tout ronds. Les dix centimes sont tombés par terre." },
        { t: "DECIMAL(6,2)", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, flyway, mysql(relais)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/relais", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "-- V1__init.sql", "@", "INSERT INTO dragon VALUES ('Moyen', 4.10), ('Grandiose', 8);", "// console", "sql(\"SELECT nom FROM dragon WHERE prix_location = 4.10\");"], sortie: "Moyen" },
      indices: [
        "On veut le nombre exact, avec ses centimes.",
        "Le nombre « flottant » n'est qu'approché.",
        "Celui qui dit combien il garde de chiffres après la virgule."
      ],
      reussite: "« Qui coûte 4,10 ? — Moyen. » Dans son box, Moyen relève la tête. C'est la première fois qu'on demande après lui.",
      trouve: "L'argent se range en <code>DECIMAL</code>, jamais en <code>FLOAT</code>."
    },
    {
      type: "ordonner", code: true,
      recit: "Maître Barème a laissé tomber ses plans. Un dragon renvoie à sa spécialité. Une location renvoie à son dragon. Et l'on ne peut pas renvoyer à une page qui n'existe pas encore.",
      demande: "Range les tables, la première à construire en haut.",
      morceaux: ["CREATE TABLE specialite (id BIGINT PRIMARY KEY);", "CREATE TABLE dragon (id BIGINT PRIMARY KEY, specialite_id BIGINT, FOREIGN KEY (specialite_id) REFERENCES specialite(id));", "CREATE TABLE location (dragon_id BIGINT, FOREIGN KEY (dragon_id) REFERENCES dragon(id));"],
      preuve: { lang: "spring", dans: ["// pom : web, flyway, mysql(relais)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/relais", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "-- V1__init.sql", "@", "// console", "tables();"], sortie: "dragon : id, specialite_id\nlocation : dragon_id\nspecialite : id" },
      indices: [
        "Laquelle ne renvoie à personne ?",
        "Cherche ce qui suit <code>REFERENCES</code> : cela doit déjà être là.",
        "Pas de location sans dragon, pas de dragon sans spécialité."
      ],
      reussite: "Spécialité, dragon, location : chacune s'appuie sur la précédente. Tison demande si « petit, courageux et modeste » est une spécialité.",
      trouve: "On ne renvoie qu'à une table qui existe déjà."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On cherchera les dragons par leur nom, mille fois par jour. Pour l'instant, quand on demande « Moyen », la base relit <em>toutes</em> les fiches, une à une. Même lui trouve ça long.",
      demande: "Ajoute une table des matières sur la colonne <code>nom</code>. Appelle-la <code>idx_dragon_nom</code>.",
      montre: ["CREATE TABLE dragon (", "  id BIGINT PRIMARY KEY AUTO_INCREMENT,", "  nom VARCHAR(200) NOT NULL,", "  @", ");"],
      reponses: ["INDEX idx_dragon_nom (nom)", "KEY idx_dragon_nom (nom)", "index idx_dragon_nom (nom)"],
      faux: [
        { t: "INDEX (idx_dragon_nom)", non: "Là, elle cherche une <em>colonne</em> qui s'appellerait comme ça. D'abord le nom de l'index, puis la colonne, entre parenthèses." },
        { t: "UNIQUE (nom)", non: "Interdit, alors, d'avoir deux Flammèche. On en a deux. Elles sont vexées." },
        { t: "INDEX nom", non: "Une table des matières… de quoi ? Il manque la colonne, entre parenthèses." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, flyway, mysql(relais)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/relais", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "-- V1__init.sql", "@", "-- V2__dragons.sql", "INSERT INTO dragon (nom) WITH RECURSIVE n AS (SELECT 1 x UNION ALL SELECT x + 1 FROM n WHERE x < 900) SELECT CONCAT('dragon ', x) FROM n;", "INSERT INTO dragon (nom) VALUES ('Flammèche'), ('Flammèche'), ('Moyen');", "// console", "sql(\"ANALYZE TABLE dragon\"); System.out.println(\"---\");", "try (var c = bean(javax.sql.DataSource.class).getConnection(); var r = c.createStatement().executeQuery(\"EXPLAIN SELECT * FROM dragon WHERE nom = 'Moyen'\")) { r.next(); System.out.println(r.getInt(\"rows\") < 5 ? \"une fiche lue\" : \"toutes les fiches relues\"); }"], sortie: "une fiche lue" },
      indices: [
        "Trois morceaux : le mot, le nom que tu lui donnes, la colonne.",
        "Le mot est le même en français et en anglais. C'est aussi un doigt.",
        "<code>IND… idx_dragon_nom (…)</code>"
      ],
      reussite: "Une fiche lue, au lieu de neuf cents. On trouve Moyen tout de suite. Il avait préparé une phrase. Il l'a oubliée.",
      trouve: "Un index, c'est une table des matières : la base ne relit plus tout."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière porte à fermer. Quelqu'un a inscrit un dragon de spécialité 99. Elle n'existe pas. Sa fiche renvoie dans le vide. « Un orphelin, dit Maître Barème. Cela fait désordre. »",
      demande: "Écris la clé étrangère : <code>specialite_id</code> renvoie à la colonne <code>id</code> de la table <code>specialite</code>.",
      montre: ["CREATE TABLE dragon (", "  nom VARCHAR(200) NOT NULL,", "  specialite_id BIGINT NOT NULL,", "  @", ");"],
      reponses: ["FOREIGN KEY (specialite_id) REFERENCES specialite(id)", "CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id)", "foreign key (specialite_id) references specialite(id)"],
      faux: [
        { t: "REFERENCES specialite(id)", non: "Tu dis <em>où</em> elle renvoie. Dis d'abord <em>quelle</em> colonne : <code>FOREIGN KEY (…)</code>." },
        { t: "FOREIGN KEY (specialite_id) REFERENCES specialite", non: "Bonne table. À quelle colonne, là-bas ?" },
        { t: "FOREIGN KEY (id) REFERENCES specialite(specialite_id)", non: "À l'envers. La colonne d'ici d'abord, celle de là-bas ensuite." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, flyway, mysql(relais)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/relais", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "-- V1__init.sql", "CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100)); INSERT INTO specialite (nom) VALUES ('duel');", "@", "// console", "for (int s : new int[] { 1, 99 }) try { sql(\"INSERT INTO dragon VALUES ('Flammèche', \" + s + \")\"); System.out.println(\"spécialité \" + s + \" : acceptée\"); } catch (java.sql.SQLException e) { System.out.println(\"spécialité \" + s + \" : refusée\"); }"], sortie: "spécialité 1 : acceptée\nspécialité 99 : refusée" },
      indices: [
        "Deux moitiés : la colonne d'ici, puis la table et la colonne de là-bas.",
        "Une clé <em>étrangère</em> <em>renvoie</em> à une autre table : traduis ces deux mots-là.",
        "<code>FOREIGN KEY (…) REF… specialite(…)</code>"
      ],
      reussite: "« Refusée », dit la base. Il n'y aura pas d'orphelin. « Et la colonne <em>termes</em> ? demande Tison. — Des phrases, dit Maître Barème. Sans objet. »"
    }
  ],
  fin: "Il feuillette encore, du bout des doigts. « Loué le 12 : quatre lignes de termes. Loué le 13 : six lignes. Bavarde, en plus ! » Il referme le registre. Grandiose passe la porte, et il se baisse moins qu'hier. Vingt-sept mètres soixante. On accuse le dégel.",
  acquis: "Tu sais bâtir une base solide, à rejouer de zéro : prix exacts, liens obligatoires, recherche rapide.",
  suite: "Lundi, on fait les fiches. Grandiose : duels. Berceuse : gardes de nuit. Bouillon : bains et fours. Les Triplés : anniversaires. Et puis le dernier box. Quelqu'un s'y est assis bien droit, et il attend. Sur sa porte : <em>Moyen</em>."
};

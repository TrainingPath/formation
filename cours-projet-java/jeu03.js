/* Leçon 3 — « Ne vous levez pas », épisode 3 : migrations Flyway, V1__…, clé étrangère, ne jamais retoucher une migration jouée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Pas une trace",
  decor: "bottes-douillet",
  decorFin: "bottes-castor",
  avant: "La maison marche sur quatre bottes, là où plus personne n'a envie de rien. Elle s'est arrêtée devant un village.",
  debut: "Douillet. Tu frappes, personne ne vient ouvrir. Dedans, toute une famille sourit au feu, assise, en pantoufles beiges. « On est bien, là. » Pareil partout. Même Bourrasque, la dragonne de course, a quatre pantoufles. « J'étais championne. — De quoi ? — Je ne sais plus. Un biscuit ? »",
  but: "Retrouver leurs souliers à la cave. Et donc, d'abord, y monter des étagères.",
  projet: ["// pom : web, flyway, mysql(volontiers)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/volontiers", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« J'ai peut-être leurs souliers, dit Mme Volontiers, toute pâle. Quelque part. » La cave : douze mille paires, en un seul tas. Étai, le castor, veut bien bâtir. Mais il ne lit que les plans bien nommés.",
      demande: "Quel nom donnes-tu au premier plan ?",
      montre: ["-- @", "CREATE TABLE paire (", "  id_paire BIGINT AUTO_INCREMENT", "    PRIMARY KEY", ");"],
      choix: [
        { t: "V1_etageres.sql", non: "Un seul tiret bas ? Il ne le voit même pas. Il attend, les pattes croisées." },
        { t: "etageres_V1.sql", non: "Il lit la première lettre, et il cherche un <em>V</em>. Ici, c'est un <em>e</em>. Il retourne ronger." },
        { t: "V1__etageres.sql", oui: true }
      ],
      preuve: { lang: "spring", dans: ["@", "// console", "tables();"], sortie: "paire : id_paire" },
      indices: [
        "Un <em>V</em>, un numéro, puis de quoi il s'agit.",
        "Entre le numéro et le nom, il lui faut un vrai espace.",
        "Compte les tirets bas."
      ],
      reussite: "Étai renifle le plan, cligne d'un œil, et disparaît dans un nuage de copeaux. <em>Toc, toc, toc.</em> Première étagère. Il l'inscrit dans son carnet, avec la date.",
      trouve: "Une migration : <code>V</code>, un numéro, deux tirets bas, une description."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Chaque paire garde le numéro de celui qui l'a livrée. « Un numéro au hasard, ça ne me va pas, dit Dame Alinéa. Il doit exister pour de vrai, dans la table <code>fournisseur</code>. »",
      demande: "Finis la clé étrangère : dis à quelle colonne de quelle table elle renvoie.",
      montre: ["CREATE TABLE paire (", "  id_paire BIGINT AUTO_INCREMENT", "    PRIMARY KEY,", "  id_fournisseur BIGINT,", "  FOREIGN KEY (id_fournisseur)", "    @", ");"],
      reponses: ["REFERENCES fournisseur(id_fournisseur)", "references fournisseur(id_fournisseur)", "REFERENCES fournisseur (id_fournisseur)"],
      faux: [
        { t: "fournisseur(id_fournisseur)", non: "Bonne table, bonne colonne. Il manque le mot qui dit « renvoie à »." },
        { t: "REFERENCES paire(id_paire)", non: "Là, chaque paire renvoie à une autre paire. Elles vont se regarder longtemps." },
        { t: "REFERENCES fournisseur(nom)", non: "On ne pointe pas un nom : il peut changer. On pointe la clé primaire." }
      ],
      preuve: { lang: "spring", dans: ["-- V1__etageres.sql", "CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL); INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers');", "@", "// console", "sql(\"INSERT INTO paire (id_fournisseur) VALUES (1)\"); System.out.println(\"fournisseur 1 : acceptée\"); try { sql(\"INSERT INTO paire (id_fournisseur) VALUES (99)\"); System.out.println(\"fournisseur 99 : acceptée\"); } catch (java.sql.SQLException e) { System.out.println(\"fournisseur 99 : refusée\"); }"], sortie: "fournisseur 1 : acceptée\nfournisseur 99 : refusée" },
      indices: [
        "En anglais, c'est presque « référence ».",
        "Après ce mot : la table, puis la colonne entre parenthèses.",
        "<code>REF… fournisseur(id_…)</code>"
      ],
      reussite: "Tison présente une paire livrée par le fournisseur 99, « un ami à lui ». La cave la recrache. Dame Alinéa note : <em>pas d'amis imaginaires</em>.",
      trouve: "Une clé étrangère ne peut viser qu'une ligne qui existe."
    },
    {
      type: "toucher", code: true,
      recit: "« J'ai amélioré ton premier plan ! » crie Tison. Au crayon, il y a ajouté la pointure. Étai regarde l'étagère, déjà montée. Il regarde le plan. Il s'assied. « Ce n'est pas ce que j'ai bâti. »",
      demande: "On remet le premier plan comme avant. Dans quel fichier écris-tu la ligne de la pointure ?",
      montre: ["-- @", "ALTER TABLE paire", "  ADD pointure INT;"],
      choix: [
        { t: "V1__etageres.sql", non: "Celui-là est déjà bâti. Tu le changes, et Étai se rassied." },
        { t: "V2__pointure.sql", oui: true },
        { t: "V0__pointure.sql", non: "Un numéro d'avant le premier ? Il ne revient jamais en arrière. Il se vexe, même." }
      ],
      preuve: { lang: "spring", dans: ["-- registre.sql", "CREATE TABLE paire (", "  id_paire BIGINT AUTO_INCREMENT PRIMARY KEY", ");", "CREATE TABLE flyway_schema_history (installed_rank INT NOT NULL PRIMARY KEY, version VARCHAR(50), description VARCHAR(200) NOT NULL, type VARCHAR(20) NOT NULL, script VARCHAR(1000) NOT NULL, checksum INT, installed_by VARCHAR(100) NOT NULL, installed_on TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, execution_time INT NOT NULL, success BOOL NOT NULL);", "INSERT INTO flyway_schema_history (installed_rank, version, description, type, script, checksum, installed_by, execution_time, success) VALUES (1, '1', 'etageres', 'SQL', 'V1__etageres.sql', 289426048, 'etai', 12, 1);", "-- V1__etageres.sql", "CREATE TABLE paire (", "  id_paire BIGINT AUTO_INCREMENT PRIMARY KEY", ");", "@", "// console", "tables();"], sortie: "paire : id_paire, pointure" },
      indices: [
        "Un plan bâti ne se retouche plus.",
        "On en ajoute un, à la suite.",
        "Après 1, il y a…"
      ],
      reussite: "Étai compare le premier plan avec son carnet : rien n'a bougé. Il passe au suivant. <em>Toc, toc.</em> Chaque paire a sa pointure, et personne n'a rien démonté.",
      trouve: "Une migration déjà jouée ne se modifie jamais. On en ajoute une."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il manque l'essentiel : ce que chaque paire donne <em>envie</em> de faire. Une colonne <code>envie</code>, donc un plan de plus. Étai tend la patte. Il en a déjà bâti deux.",
      demande: "Écris le nom du fichier, en entier : le plan suivant s'appelle <code>envie</code>.",
      montre: ["-- @", "ALTER TABLE paire", "  ADD envie VARCHAR(120);"],
      reponses: ["V3__envie.sql"],
      faux: [
        { t: "V3_envie.sql", non: "Un seul tiret bas. Étai regarde à travers." },
        { t: "V2__envie.sql", non: "Il y a déjà un numéro deux. Lequel des deux d'abord ? Il ne bâtit plus rien." },
        { t: "envie.sql", non: "Sans numéro, il ne sait pas quand c'est son tour." }
      ],
      preuve: { lang: "spring", dans: ["-- V1__etageres.sql", "CREATE TABLE paire (", "  id_paire BIGINT AUTO_INCREMENT PRIMARY KEY", ");", "-- V2__pointure.sql", "ALTER TABLE paire ADD pointure INT;", "// console", "tables();", "@"], sortie: "paire : id_paire, pointure, envie" },
      indices: [
        "Une lettre, un numéro, un espace fait de tirets bas, un nom.",
        "Compte les plans déjà bâtis, et ajoute un.",
        "Et l'extension d'un fichier SQL, au bout."
      ],
      reussite: "Dernière étagère. Mille paires s'alignent, puis mille encore. Étai se cure les dents avec un copeau, et tamponne son carnet : <em>fait, fait, fait</em>."
    }
  ],
  fin: "Tout au fond, quatre bottes de course, pointure 212. <em>Voler plus vite que le vent.</em> Bourrasque ! « On les lui rend ! » dit Tison. Mme Volontiers secoue la tête. Pour une fois, elle ne dit pas <em>volontiers</em>. Elle dit : « On ne rend pas. C'est écrit. »",
  acquis: "Tu sais bâtir une base pas à pas, avec des migrations numérotées que l'on ne retouche jamais.",
  suite: "« Écrit où ? » Elle a posé son pouce sur l'étiquette. Elle l'y laisse. « Du thé ? — Volontiers ! » se répond-elle à elle-même. Dehors, la neige efface la rue. Et son pouce n'a pas bougé."
};

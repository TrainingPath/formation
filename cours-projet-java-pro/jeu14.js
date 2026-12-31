/* Leçon 14 — « Dragons à louer », épisode 14 : les secrets dans l'historique, fetch-depth: 0, la rotation, ${VARIABLE}.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragons à louer",
  titre: "Sous le troisième pot",
  decor: "relais-pots",
  decorFin: "relais-eulalie",
  avant: "On a trouvé la cliente 42 dans l'écurie, en pleine nuit. Elle avait la clé, et elle savait depuis longtemps où elle était.",
  debut: "Mercredi. « Une clé que tout le monde connaît, dit Maître Barème, n'est pas une clé. » Il a raison. C'est bien ce qui est triste. Et ce n'est pas la seule : le mot de passe de la base est resté treize jours dans <code>application.yml</code>, en toutes lettres.",
  but: "Sortir les secrets du code, et changer les serrures.",
  etapes: [
    {
      type: "toucher",
      recit: "« Mais je l'ai effacé hier ! proteste Tison. J'ai même fait un commit exprès. » L'armoire de Git ne perd jamais rien. C'est sa grande qualité. C'est aussi, ce matin, son grand défaut.",
      demande: "Où est encore le mot de passe ?",
      choix: [
        { t: "Nulle part : il est effacé", non: "De la <em>dernière</em> version, oui. L'armoire garde aussi toutes les autres." },
        { t: "Dans la corbeille de Git, pour trente jours", non: "Git n'a pas de corbeille. Il a une mémoire, et elle est longue." },
        { t: "Dans les commits d'avant, que chacun peut copier", oui: true }
      ],
      indices: [
        "Un dépôt, ce n'est pas un fichier : c'est toute son histoire.",
        "Le commit de Tison dit : « j'ai enlevé ceci ». Et il le montre.",
        "Qui copie l'armoire copie aussi le passé."
      ],
      reussite: "Il est toujours là, onze commits plus bas, bien au chaud. Tison propose de brûler l'armoire. « Et les copies ? » demande Maître Barème. Tison souffle son allumette.",
      trouve: "Effacé aujourd'hui, un secret reste dans les commits d'hier."
    },
    {
      type: "toucher", code: true,
      recit: "L'oie apprend à fouiller les poches : <code>gitleaks</code> cherche les secrets oubliés. Mais on ne lui montre que le <em>dernier</em> commit. Elle ne trouve rien. Elle a même l'air contente. C'est très mauvais signe.",
      demande: "Il lui faut toute l'histoire. Quelle profondeur ?",
      montre: ["- uses: actions/checkout@v4", "  with: { fetch-depth: @ }", "- run: gitleaks detect --source .", "    --redact --exit-code 1"],
      choix: [
        { t: "1", non: "Un seul commit, le dernier. C'est exactement ce qu'elle a déjà." },
        { t: "0", oui: true },
        { t: "2", non: "Le dernier, et celui d'avant. Le secret est plus vieux que ça." }
      ],
      preuve: { lang: "atelier", dans: ["# etapes.yml", "@", "# terminal", "git init -q -b main depot; cd depot; git config user.name R; git config user.email r@relais.vb", "printf 'spring:\\n  datasource:\\n    password: \"%s\"\\n' \"$(printf \"sous le pot\" | sha1sum | cut -c1-40)\" > application.yml; git add -A; git commit -qm un", "git rm -q application.yml; git commit -qm deux; for i in 3 4 5; do echo $i > a.txt; git add -A; git commit -qm $i; done; cd ..", "n=$(grep -oP 'fetch-depth: \\K\\d+' etapes.yml); [ $n = 0 ] && d=\"\" || d=\"--depth $n\"", "git clone -q $d \"file://$PWD/depot\" copie; cd copie", "gitleaks detect --source . --redact --exit-code 1 > /dev/null 2>&1 && echo \"rien trouvé\" || echo \"ROUGE : un secret\""], sortie: "ROUGE : un secret" },
      indices: [
        "D'habitude, on n'en prend qu'un. C'est plus rapide.",
        "Ici, le nombre qui veut dire « tous » n'est pas un grand nombre.",
        "C'est même le plus petit."
      ],
      reussite: "« COUAC ! COUAC ! COUAC ! » Trouvé. Rouge vif. L'oie est furieuse, et surtout, elle est vexée.",
      trouve: "<code>fetch-depth: 0</code> : toute l'histoire. Ici, zéro veut dire « sans limite »."
    },
    {
      type: "ordonner",
      recit: "La clé a été vue. Par qui ? On ne le saura peut-être jamais. On ne réécrit pas l'histoire. On change la serrure, et dans le bon ordre.",
      demande: "Range les gestes.",
      morceaux: [
        "Révoquer l'ancien secret : il n'ouvre plus rien",
        "En fabriquer un nouveau",
        "Le déposer dans l'environnement",
        "Vérifier que tout redémarre",
        "Chercher qui a pu voir l'ancien"
      ],
      intrus: [
        { t: "Supprimer la ligne, et n'en parler à personne", non: "C'est la méthode de Tison. Elle a tenu onze commits." }
      ],
      indices: [
        "Tant que l'ancien fonctionne, le voleur peut entrer. Commence par là.",
        "On ne range un secret qu'une fois fabriqué.",
        "L'enquête vient quand la maison est de nouveau fermée."
      ],
      reussite: "L'ancienne clé ne tourne plus dans rien. Tison la garde en pendentif. Elle lui descend jusqu'aux genoux.",
      trouve: "Un secret vu est un secret mort : on le révoque, puis on en fait un autre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le nouveau mot de passe, personne ne l'écrira nulle part. Le fichier dira seulement <em>où le demander</em> : dans l'environnement, à la variable <code>SPRING_DATASOURCE_PASSWORD</code>.",
      demande: "Mets une référence à cette variable. Pas le secret.",
      montre: ["spring:", "  datasource:", "    password: @"],
      reponses: ["${SPRING_DATASOURCE_PASSWORD}"],
      faux: [
        { t: "SPRING_DATASOURCE_PASSWORD", non: "Tel quel, c'est <em>ça</em>, le mot de passe. Vingt-six signes, et la base refuse." },
        { t: "$SPRING_DATASOURCE_PASSWORD", non: "Presque. Pour Spring, il manque les accolades." },
        { t: "quatrieme-pot", non: "Et c'est reparti pour quarante ans." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, data-jpa, flyway, mysql(relais)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/relais", "spring.datasource.username=${DB_USER}", "SPRING_DATASOURCE_PASSWORD=${DB_PASSWORD}", "# application.yml", "@", "-- V1__init.sql", "CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);", "CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,", "  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,", "  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));", "-- V2__dragons.sql", "INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');", "INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES", "('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);", "// console", "sql(\"SELECT nom FROM dragon WHERE id = 3\");"], sortie: "Moyen" },
      indices: [
        "« Va chercher la valeur de… » : un signe, et deux accolades.",
        "Le signe de l'argent, puis les accolades, et la variable dedans.",
        "<code>${SPRING_…}</code>"
      ],
      reussite: "Le code dit où chercher, et pas ce qu'on y trouve. Sous le troisième pot, il n'y a plus de clé. Quelqu'un y a mis une violette."
    }
  ],
  fin: "Maître Barème déplie ses courbes. « Après le docteur : plus trois mètres. Après elle : moins deux. Les chiffres sont les chiffres. » <em>Compte supprimé.</em> Elle baisse sa capuche. C'est Eulalie. « Regardez-les bien, dit-elle. S'il vous plaît. » Elle redescend vers l'étang. Cette nuit-là, aucune tête ne la suit des yeux.",
  acquis: "Tu sais garder un secret hors du code, et en changer dès qu'il a été vu.",
  suite: "Quarante-deux mètres ! Cinquante ! Le Relais refuse du monde. La recherche rame, les clients s'impatientent. Et la nuit, maintenant, on attache les dragons. À cause du vent. « Du <em>vent</em> ? » demande Tison. Personne ne l'écoute."
};

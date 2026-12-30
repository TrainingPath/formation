/* Leçon 20 — « Dragons à louer », épisode 20 : un journal sans vie privée, restaurer une sauvegarde chiffrée, une migration additive, revenir en arrière.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragons à louer",
  titre: "La valise",
  decor: "relais-etang",
  decorFin: "relais-termes",
  avant: "Creux comme des tambours, les dragons ont emporté le Trésor dans leur ventre. Demain, à midi, le docteur leur fait passer la frontière.",
  debut: "Mardi. Les courbes mentaient : on avait mesuré la <em>taille</em>, jamais le poids. Ce n'est pas Eulalie qui rapetissait les dragons. Elle les dégonflait. Mais comment ? Que faisait-elle, une heure durant, assise dans la paille ? Il reste trois témoins : les journaux, une valise, et une nuit.",
  but: "Observer, restaurer, revenir en arrière.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "D'abord, les mots méchants. <em>Qui</em> les écrit ? On ajoute une ligne au journal, et l'on attend la nuit. Une ligne utile, mais discrète : un journal n'a pas à connaître la vie des gens.",
      demande: "Laquelle ?",
      montre: ["// un avis anonyme vient d'arriver", "@"],
      choix: [
        { t: "log.info(\"avis {} de {}\", texte, email);", non: "Le texte, et l'adresse de quelqu'un ! Le journal en sait beaucoup trop." },
        { t: "log.warn(\"avis anonyme ip={}\" + ip);", non: "Le trou <code>{}</code> reste vide, et l'adresse est collée derrière. Une virgule, pas un plus." },
        { t: "log.warn(\"avis anonyme ip={}\", ip);", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// pom : web", "# application.properties", "logging.level.root=warn", "logging.level.bureau=info", "logging.pattern.console=%p %msg%n", "// Boite.java", "@RestController public class Boite { private static final Logger log = LoggerFactory.getLogger(Boite.class);", "@PostMapping(\"/avis\") void recevoir(@RequestBody Map<String, String> avis) { String texte = avis.get(\"texte\"), email = \"berceuse@relais.vb\", ip = \"127.0.0.1\";", "@", "} }", "// console", "demander(\"POST /avis {\\\"texte\\\":\\\"un coup de chance\\\"}\");"], sortie: "WARN avis anonyme ip=127.0.0.1" },
      indices: [
        "Qu'a-t-on le droit de garder ? D'où cela vient. Pas ce que les gens disent, ni qui ils sont.",
        "C'est une chose à surveiller : <code>warn</code>.",
        "Chaque <code>{}</code> attend sa valeur, après une virgule."
      ],
      reussite: "<code>ip=127.0.0.1</code>. L'adresse de la maison elle-même ! Personne n'écrivait du dehors. C'était Grandiose, à Grandiose. Berceuse, à Berceuse. On ne leur disait plus rien. Alors ils se le disaient tout seuls.",
      trouve: "Un journal garde ce qui s'est passé. Jamais un secret, ni une vie privée."
    },
    {
      type: "toucher", code: true,
      recit: "Au bord de l'étang, une petite maison, une petite lampe. Eulalie ouvre sa valise. Quarante registres. Une sauvegarde de chaque, chiffrée. La clé pend à son cou. « J'ai toujours gardé une copie, dit-elle. On ne sait jamais. »",
      demande: "On déchiffre, et l'on remet tout dans la base. Quelle commande ?",
      montre: ["@"],
      choix: [
        { t: "gpg --decrypt registres.sql.gpg | mysql relais", oui: true },
        { t: "mysqldump relais | gpg --encrypt -r eulalie", non: "Ça, c'est <em>faire</em> une sauvegarde. La base est vide : tu sauvegarderais du vide." },
        { t: "mysql relais < registres.sql.gpg", non: "Encore chiffré : la base n'y lit que du bruit. Il manque la clé." }
      ],
      preuve: { lang: "bash", dans: ["b=relais_$$; mysql() { command mysql --default-character-set=utf8mb4 \"${1/#relais/$b}\" 2>/dev/null; }; mysqldump() { command mysqldump --no-tablespaces \"$b\" 2>/dev/null; }", "faire() { echo \"$1\" | command mysql --default-character-set=utf8mb4 -N 2>/dev/null; }", "faire \"CREATE DATABASE $b; USE $b; CREATE TABLE registre (dragon VARCHAR(20), jour VARCHAR(20), termes VARCHAR(200)); INSERT INTO registre VALUES ('Grandiose', '3 mars', 'Tu as laissé gagner le petit.')\"", "trap 'faire \"DROP DATABASE $b\"' EXIT", "gpg --batch --quiet --passphrase \"\" --quick-gen-key eulalie default default never 2>/dev/null", "command mysqldump --no-tablespaces --default-character-set=utf8mb4 $b 2>/dev/null | gpg --encrypt -r eulalie --trust-model always > registres.sql.gpg 2>/dev/null", "faire \"DROP DATABASE $b; CREATE DATABASE $b\"", "{", "@", "} > /dev/null 2>&1 || true", "faire \"SELECT CONCAT(dragon, ', loué le ', jour, ' : ', termes) FROM $b.registre\""], sortie: "Grandiose, loué le 3 mars : Tu as laissé gagner le petit." },
      indices: [
        "Deux gestes, reliés par un tuyau : <code>|</code>",
        "D'abord la clé, ensuite la base.",
        "« Déchiffrer », en anglais : <em>decrypt</em>."
      ],
      reussite: "La colonne <em>termes</em>, enfin. « Grandiose, loué le 3 mars : <em>Tu as laissé gagner le petit. Personne ne l'a vu. Moi, si.</em> » Maître Barème relit. « Loué… » Il s'assied par terre. « <em>Loué</em> ! »",
      trouve: "Une sauvegarde ne compte que le jour où l'on sait la restaurer."
    },
    {
      type: "toucher", code: true,
      recit: "« Louer, dit Eulalie. Dire du bien. En face, chaque soir, et que ce soit vrai. » Tout le vieux cahier se relit d'un coup. Il faut remettre cette colonne ! Mais la version d'hier tourne encore, et ne la connaît pas.",
      demande: "Quelle migration ne casse pas la version d'hier ?",
      montre: ["-- V4__termes.sql", "ALTER TABLE location", "  ADD COLUMN termes VARCHAR(500) @;"],
      choix: [
        { t: "NOT NULL", non: "La version d'hier enregistre sans <em>termes</em>. Refusé : plus une location ne passe." },
        { t: "NOT NULL UNIQUE", non: "Obligatoire <em>et</em> sans doublon ? La version d'hier n'a aucune chance." },
        { t: "NULL", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, flyway, mysql(relais)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/relais", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "-- V1__init.sql", "CREATE TABLE location (id BIGINT PRIMARY KEY AUTO_INCREMENT, client VARCHAR(40) NOT NULL, dragon VARCHAR(40) NOT NULL);", "@", "// console", "try { sql(\"INSERT INTO location (client, dragon) VALUES ('Esquive', 'Grandiose')\"); System.out.println(\"la version d'hier tourne toujours\"); } catch (java.sql.SQLException e) { System.out.println(\"la version d'hier est cassée : \" + e.getMessage()); }"], sortie: "la version d'hier tourne toujours" },
      indices: [
        "Que fait l'ancienne version, quand elle ajoute une ligne ? Elle ne parle pas de <em>termes</em>.",
        "La base doit accepter ce silence.",
        "Pour l'instant, la colonne a le droit d'être vide."
      ],
      reussite: "La colonne est là, facultative. L'ancienne version ne voit rien, la nouvelle s'en sert. On la rendra obligatoire un autre jour. Pas à minuit.",
      trouve: "On <em>ajoute</em> d'abord, on exige plus tard : la version d'avant doit encore tourner."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et maintenant, le plus beau retour en arrière de l'histoire du Relais. La version du docteur, <code>2.0.0</code>, on n'en veut plus. Celle d'avant, <code>1.0.0</code>, dort toujours au registre, intacte. Maître Barème retrousse ses manches.",
      demande: "Remets la version d'avant.",
      montre: ["# .env.version", "@", "", "# puis : docker compose pull", "#        docker compose up -d"],
      reponses: ["VERSION=1.0.0"],
      faux: [
        { t: "VERSION=2.0.0", non: "Celle-là, c'est celle qu'on enlève." },
        { t: "VERSION=latest", non: "« La dernière » ? C'est justement elle, le problème." },
        { t: "VERSION=v1.0.0", non: "Sur la boîte, la version est toute nue. Le petit <em>v</em> est dans la collection de Tison." }
      ],
      preuve: { lang: "atelier", dans: ["# compose.yaml", "services:", "  app:", "    image: ghcr.io/relais/relais:${VERSION}", "# terminal", "cat > .env.version <<'FIN'", "@", "FIN", "docker compose --env-file .env.version config --images"], sortie: "ghcr.io/relais/relais:1.0.0" },
      indices: [
        "Le fichier ne contient qu'une ligne : un nom, un signe égal, une valeur.",
        "Le nom est celui que tu as écrit sur les boîtes : <code>VERSION</code>.",
        "La valeur est dans le récit. Pas celle du docteur."
      ],
      reussite: "Moins de cinq minutes, et tout est comme avant. « Comme avant », cela veut dire : avec Eulalie au comptoir. « Vous… reprenez votre poste ? » demande Maître Barème à ses chaussures. Elle a déjà sa lanterne."
    }
  ],
  fin: "Minuit. Vingt dragons énormes, creux, pleins d'or, alignés pour le départ. Eulalie pose la main sur le flanc de Grandiose. « Il est tard, dit-elle. Pour les vingt, ma voix ne suffira pas. Il faudrait… tous ceux qui les ont connus. » Elle regarde, en bas, Qu'en-Dira-t-On et ses fenêtres éteintes.",
  acquis: "Tu sais observer, restaurer, migrer sans casser, et revenir en arrière.",
  suite: "« <em>Eux</em> ? dit Tison. Leur plus beau mot, c'est <em>pas mal</em> ! » Demain, à midi, le défilé passera devant le village entier. Il reste douze heures. Et une dernière version à livrer."
};

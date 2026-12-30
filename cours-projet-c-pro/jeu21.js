/* Leçon 21 — « Le client d'en bas », épisode 21 : le voyage d'un changement, revenir à la version d'avant, relancer avec un autre numéro, seul celui qui a loué peut rendre.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "Pour un jour",
  decor: "bas-flaque",
  decorFin: "bas-rendu",
  avant: "Le parapluie, c'était pour Flammèche. Et la pluie, c'est celle de Maître Beaufixe.",
  debut: "« Je l'avais mise dehors, dit Maître Beaufixe. — Dehors, dit M. Giboulée, c'est chez moi. » Personne ne crie. C'est pire. Trois ans, un mois et un jour sans une goutte à Port-au-Sec : son chef-d'œuvre. Il regarde Flammèche contourner une flaque. « On va revenir à la version d'avant », dit-il.",
  but: "Défaire proprement ce qu'on a fait. Et rendre ce qu'on a loué.",
  etapes: [
    {
      type: "ordonner",
      recit: "On ne touche pas au ciel sur un coup de tête. C'est d'ailleurs ce qu'il avait fait. Un changement suit toujours le même chemin, qu'il fasse trois lignes ou toute la mer.",
      demande: "Range le voyage d'un changement, du brouillon au grand jour.",
      morceaux: ["Une branche, avec le changement et son essai", "Tous les contrôles au vert, et une relecture", "La fusion : la répétition se met à jour toute seule", "On l'essaie là, et l'on pose l'étiquette de version", "Le grand jour, puis on prend le pouls"],
      indices: [
        "Rien n'entre dans <code>main</code> sans être vert, et relu.",
        "La répétition vient avant le public.",
        "Et l'étiquette ne se pose que sur ce qu'on a essayé."
      ],
      reussite: "« J'avais sauté les quatre premières », dit Maître Beaufixe. Il avait levé les bras, un soir de novembre, et tout le monde avait applaudi. Personne n'était allé voir de l'autre côté.",
      trouve: "Branche, contrôles, répétition, étiquette, grand jour. On n'en saute aucune."
    },
    {
      type: "toucher",
      recit: "Le ciel de Port-au-Sec en est à la version 2 : <em>beau fixe</em>. Elle a un défaut, qu'on n'avait pas vu d'ici. Il faut s'en défaire, et vite : Flammèche a les pattes au sec sur une caisse retournée.",
      demande: "Que fait-on ?",
      choix: [
        { t: "On pousse la pluie un peu plus loin", non: "Plus loin, c'est encore chez quelqu'un. Il commence à le savoir." },
        { t: "On réécrit le ciel d'avant, de mémoire", non: "« Un peu de vent, je crois… Et des nuages. Combien, déjà ? » Personne n'est rassuré." },
        { t: "On remet la version 1, qu'on avait gardée", oui: true },
        { t: "On répare la version 2 directement là-haut, à la main", non: "Sans essai, sans relecture, la tête en l'air. C'est ainsi que tout a commencé." }
      ],
      indices: [
        "Il y avait un ciel, avant. Il marchait très bien.",
        "On ne jette jamais une version publiée.",
        "Il porte un numéro. Il suffit de le demander."
      ],
      reussite: "Chaque version publiée se garde. Le jour où la nouvelle tourne mal, on n'invente rien : on reprend celle d'avant. Il la sort de son chapeau, un peu froissée. Des averses, des éclaircies.",
      trouve: "Revenir en arrière, c'est reprendre une version connue. Pour cela, on les garde toutes."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dans <code>compose.yaml</code> : <code>image: ciel:${VERSION}</code>. Dans <code>.env</code>, il a remplacé 2 par 1. Il lève les yeux. Il pleut toujours. Un numéro sur un papier ne change pas le temps.",
      demande: "Écris la commande qui remet le service en route avec ce numéro-là, en arrière-plan.",
      reponses: ["docker compose up -d", "docker compose up --detach", "docker compose down && docker compose up -d"],
      faux: [
        { t: "docker compose restart", non: "Il relance la même boîte, avec le même ciel dedans. Il n'a pas relu le numéro." },
        { t: "docker compose down", non: "Plus de ciel du tout. C'est un peu radical." },
        { t: "docker compose logs", non: "Tu demandes le temps qu'il fait. Il pleut." }
      ],
      preuve: { lang: "atelier", dans: ["# compose.yaml", "services:", "  ciel:", "    image: ciel-${COMPOSE_PROJECT_NAME}:${VERSION}", "# .env", "VERSION=2", "# un.Dockerfile", "FROM alpine:3.22", "CMD [\"sh\", \"-c\", \"echo averses et éclaircies; sleep 30\"]", "# deux.Dockerfile", "FROM alpine:3.22", "CMD [\"sh\", \"-c\", \"echo beau fixe; sleep 30\"]", "# terminal", "docker build -q -t ciel-$COMPOSE_PROJECT_NAME:1 -f un.Dockerfile . > /dev/null 2>&1", "docker build -q -t ciel-$COMPOSE_PROJECT_NAME:2 -f deux.Dockerfile . > /dev/null 2>&1", "docker compose up -d > /dev/null 2>&1", "echo \"VERSION=1\" > .env", "{ @; } > /dev/null 2>&1", "sleep 2", "docker compose logs --no-log-prefix ciel 2> /dev/null | tail -1 | grep . || echo \"plus de ciel\"", "docker compose down --timeout 1 > /dev/null 2>&1", "docker rmi -f ciel-$COMPOSE_PROJECT_NAME:1 ciel-$COMPOSE_PROJECT_NAME:2 > /dev/null 2>&1"], sortie: "averses et éclaircies" },
      indices: [
        "Compose compare ce qui tourne et ce qu'on lui demande.",
        "S'il y a une différence, il refait la boîte. Encore faut-il le lancer.",
        "« Debout ! », en anglais, avec l'option qui rend la main."
      ],
      reussite: "Un silence. On ne savait plus qu'il y avait du bruit. Les gouttières comptent encore : trois, deux, une. Et puis, sur les flaques, le soleil. Gontran se redresse d'un coup. Flammèche éternue.",
      trouve: "<code>docker compose up -d</code> : Compose relit le numéro, et remplace ce qui a changé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le soir, M. Giboulée pose le Grand-Pépin sur le comptoir. « Je viens le rendre. » Il n'y a qu'une règle, et tu la connais : une location se rend par celui qui l'a prise. Ou par la patronne.",
      demande: "En une ligne : rends <code>ERR_DROIT</code> si <code>u</code> n'est pas ADMIN, et n'est pas celui qui a loué <code>l</code>.",
      montre: ["Code service_rendre(MYSQL *c, const Utilisateur *u, const Location *l) {", "    @", "    return dao_rendre(c, l->id) == 0 ? OK : ERR_DB;", "}"],
      reponses: ["if (u->role != ADMIN && l->utilisateur_id != u->id) return ERR_DROIT;", "if (u->role != ADMIN && u->id != l->utilisateur_id) return ERR_DROIT;", "if (l->utilisateur_id != u->id && u->role != ADMIN) return ERR_DROIT;", "if (u->id != l->utilisateur_id && u->role != ADMIN) return ERR_DROIT;", "if (u->role != ADMIN && l->utilisateur_id != u->id) { return ERR_DROIT; }", "if (!(u->role == ADMIN || l->utilisateur_id == u->id)) return ERR_DROIT;"],
      faux: [
        { t: "if (u->role != ADMIN || l->utilisateur_id != u->id) return ERR_DROIT;", non: "Un seul des deux suffit, et M. Giboulée n'est pas la patronne. Tu refuses qu'il le rende." },
        { t: "if (l->utilisateur_id != u->id) return ERR_DROIT;", non: "Et la patronne ? Elle doit pouvoir reprendre un parapluie oublié." },
        { t: "if (u->role != ADMIN) return ERR_DROIT;", non: "Il est venu exprès, sous la pluie, trois ans. Laisse-le le rendre lui-même." },
        { t: "if (u->role != ADMIN && l->id != u->id) return ERR_DROIT;", non: "Tu compares le numéro de la location et celui du client. Dans la fiche, un autre champ dit qui a loué." }
      ],
      preuve: { lang: "c", dans: ["#include \"base.h\"", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "typedef enum { CLIENT, VENDEUR, ADMIN } Role;", "typedef struct { int id; Role role; } Utilisateur;", "typedef struct { int id; int utilisateur_id; } Location;", "static int dao_rendre(MYSQL *c, int id) { char q[99]; snprintf(q, sizeof q, \"UPDATE location SET rendu = 1 WHERE id = %d AND rendu = 0\", id); return mysql_query(c, q) || mysql_affected_rows(c) != 1 ? -1 : 0; }", "@", "int main(void) {", "MYSQL *c = ouvrir();", "const Utilisateur averse = { 13, CLIENT }, giboulee = { 12, CLIENT }, embellie = { 1, ADMIN };", "const Location pepin = { 1, 12 }, oublie = { 2, 40 };", "printf(\"averse %d, giboulee %d, la patronne %d\\n\", service_rendre(c, &averse, &pepin), service_rendre(c, &giboulee, &pepin), service_rendre(c, &embellie, &oublie));", "mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE location (id INT PRIMARY KEY, utilisateur_id INT, rendu TINYINT);", "INSERT INTO location VALUES (1, 12, 0), (2, 40, 0);"], sortie: "averse 3, giboulee 0, la patronne 0" },
      indices: [
        "Deux conditions, qui doivent être vraies toutes les deux pour refuser.",
        "<code>u</code> et <code>l</code> sont des adresses : des flèches partout.",
        "Qui a loué ? C'est <code>l->utilisateur_id</code>."
      ],
      reussite: "« Location numéro un, lit Mme Embellie. Un parapluie. Nombre de jours… » Elle prend sa gomme, et elle efface ce qu'il y avait au crayon. Elle écrit : <em>un</em>."
    }
  ],
  fin: "La baleine souffle. Une bouteille tombe sur le toit. <em>Chers amis d'en bas. À midi, il s'est mis à pleuvoir. J'ai loué vos quatre mille parapluies. J'ai bien fait ? La rivière est revenue, elle cherche son capitaine. L'arrosoir est pour Cresson. Pour rentrer, tirez sur la corde : j'ai noué la mienne à la vôtre. Averse.</em>",
  acquis: "Tu sais mener un projet en C de la première ligne au grand jour, et en revenir.",
  suite: "« Trois ans de pluie, dit Mme Embellie. Vous auriez pu en acheter un. — Acheter un parapluie, madame, c'est croire qu'il pleuvra toujours. Moi, je loue. » M. Giboulée ouvre le Grand-Pépin une dernière fois. Il le secoue. Il le plie, bien sec. Et il le lui rend."
};

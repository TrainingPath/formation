/* Leçon 9 — « Le vingt et unième don », épisode 9 : l'ordre d'un enum, UPDATE d'un seul rôle, (Role)atoi, les types Role et Utilisateur.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "L'étage",
  decor: "don-douve",
  decorFin: "don-escalier",
  moteur: "mysql",
  avant: "Maître Paraphe a vu une erreur, le premier soir. Il avait noté : <em>à corriger demain</em>.",
  base: "CREATE TABLE utilisateur (id INT AUTO_INCREMENT PRIMARY KEY, login VARCHAR(50) UNIQUE NOT NULL, mot_de_passe_hash VARCHAR(255) NOT NULL, role TINYINT NOT NULL DEFAULT 0);\nINSERT INTO utilisateur (login, mot_de_passe_hash, role) VALUES ('prudent', 'x1', 2), ('garde-fou', 'x2', 1), ('escampette', 'x3', 0), ('medor', 'x4', 0);",
  debut: "ELLE SERA PRISONNIÈRE. « Alors j'ai réfléchi, explique le roi. Quitte à être prisonnière, autant que ce soit à la maison. » Malice n'a jamais passé la douve. Elle connaît onze pièces. Le château en a quatre cents. « Qu'est-ce qu'il y a, en haut ? » demande-t-elle. Plus personne ne sait très bien.",
  but: "Dire à la machine qui est qui, sans se tromper de numéro.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Page 9, un chiffre : 0. À côté, de la main du neuvième parrain : <em>0 exploratrice, 1 reine, 2 prisonnière</em>. L'ancien programme avait la même liste. Il l'avait rangée autrement.",
      demande: "Quel enum compte comme la base ?",
      montre: ["typedef enum @ Sort;"],
      choix: [
        { t: "{ PRISONNIERE, REINE, EXPLORATRICE }", non: "C'est ce qu'il y avait. Le premier nom vaut 0, toujours." },
        { t: "{ EXPLORATRICE, REINE, PRISONNIERE }", oui: true },
        { t: "{ REINE, EXPLORATRICE, PRISONNIERE }", non: "Reine, à 0 ? Le parrain avait mis autre chose." },
        { t: "{ PRISONNIERE = 2, EXPLORATRICE, REINE }", non: "Après 2, il continue : 3, puis 4. Personne ne vaut plus 0." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "#include <stdlib.h>", "@", "int main(void) {", "    Sort s = (Sort)atoi(\"0\");", "    printf(\"%s\\n\", s == EXPLORATRICE ? \"exploratrice\" : s == REINE ? \"reine\" : s == PRISONNIERE ? \"prisonnière\" : \"?\");", "}"], sortie: "exploratrice" },
      indices: [
        "Un enum donne des numéros dans l'ordre où l'on écrit les noms.",
        "Le premier vaut 0, le suivant 1.",
        "Recopie l'ordre du parrain, tout simplement."
      ],
      reussite: "Exploratrice. On l'a enfermée vingt ans à cause d'une liste écrite à l'envers. « Quatre cents pièces », dit Malice. Elle regarde le plafond.",
      trouve: "L'enum et la base comptent dans le même ordre, à partir de 0. Elle sera exploratrice."
    },
    {
      type: "requete",
      recit: "À la boutique, chacun a son rôle : 0 client, 1 vendeur, 2 administrateur. Le chien est engagé. Il a exigé un contrat, et une gamelle à son nom.",
      demande: "Donne le rôle 1 au compte dont le <code>login</code> est <code>medor</code>. À lui seul.",
      tables: "utilisateur (id, login, mot_de_passe_hash, role)",
      solution: "UPDATE utilisateur SET role = 1 WHERE login = 'medor';",
      voir: "SELECT login, role FROM utilisateur ORDER BY id;",
      faux: [
        { t: "UPDATE utilisateur SET role = 1;", non: "Tout le monde est vendeur. Même le baron d'Escampette. Surtout le baron d'Escampette. Dis à qui." },
        { t: "UPDATE utilisateur SET role = 2 WHERE login = 'medor';", non: "Administrateur ? Le conseil du royaume se tiendrait autour d'un os. C'est l'autre numéro." },
        { t: "UPDATE utilisateur SET role = 'vendeur' WHERE login = 'medor';", non: "La base ne garde qu'un petit entier. Les noms, c'est pour le C." }
      ],
      indices: [
        "On ne crée rien : la ligne existe déjà. On la change.",
        "Quelle table, quelle colonne, quelle valeur. Et surtout : quelle ligne.",
        "La condition finit par un texte, entre apostrophes."
      ],
      reussite: "Un seul rôle a changé. « Vendeur, lit Tison. C'est écrit. » Il va s'asseoir derrière le comptoir. On ne voit plus que la médaille.",
      trouve: "Le rôle est un petit entier, dans la base : 0 client, 1 vendeur, 2 administrateur."
    },
    {
      type: "toucher", code: true,
      recit: "La machine lit les comptes, un par un. La base les donne en texte, comme tout le reste : \"0\", \"1\", \"2\". Dans la fiche, il faut un <code>Role</code>.",
      demande: "Que ranger dans <code>u.role</code> ?",
      montre: ["while ((row = mysql_fetch_row(res))) {", "    u.role = @;", "    printf(\"%s\\n\", role_libelle(u.role));", "}"],
      choix: [
        { t: "row[1]", non: "C'est un texte. La fiche attend un <code>Role</code>." },
        { t: "(Role)row[1]", non: "Tu colles l'étiquette Role sur une adresse. Cela ne change pas ce qu'il y a dedans." },
        { t: "(Role)atoi(row[1])", oui: true },
        { t: "VENDEUR", non: "Tout le monde, alors ? Le roi aussi ?" }
      ],
      preuve: { lang: "c", options: { averti: true }, dans: ["#include \"base.h\"", "typedef enum { CLIENT, VENDEUR, ADMIN } Role;", "typedef struct { Role role; } Utilisateur;", "const char *role_libelle(Role r) { switch (r) { case CLIENT: return \"client\"; case VENDEUR: return \"vendeur\"; case ADMIN: return \"administrateur\"; default: return \"inconnu\"; } }", "int main(void) {", "MYSQL *c = ouvrir();", "mysql_query(c, \"SELECT login, role FROM utilisateur ORDER BY id\");", "MYSQL_RES *res = mysql_store_result(c);", "MYSQL_ROW row;", "Utilisateur u;", "@", "mysql_free_result(res);", "mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE utilisateur (id INT PRIMARY KEY, login VARCHAR(50), role TINYINT);", "INSERT INTO utilisateur VALUES (1, 'prudent', 2), (2, 'medor', 1), (3, 'escampette', 0);"], sortie: "administrateur\nvendeur\nclient" },
      indices: [
        "Deux gestes, l'un dans l'autre.",
        "D'abord faire un nombre de ce texte.",
        "Ensuite dire à C : ce nombre-là est un <code>Role</code>."
      ],
      reussite: "<code>atoi</code> en fait un nombre, et <code>(Role)</code> lui rend son nom. Dans le code, tu écriras VENDEUR, jamais 1. On sait enfin de qui l'on parle.",
      trouve: "<code>(Role)atoi(row[1])</code> : du texte au nombre, du nombre au nom."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le rôle voyagera avec la personne, d'un étage à l'autre. Il lui faut sa place dans la fiche. Et l'enum doit exister avant la fiche qui s'en sert.",
      demande: "Avec typedef : l'enum Role (CLIENT, VENDEUR, ADMIN) ; puis la struct Utilisateur : id, un entier ; login, 51 signes ; role, un Role.",
      reponses: ["typedef enum { CLIENT, VENDEUR, ADMIN } Role;\n\ntypedef struct {\n    int id;\n    char login[51];\n    Role role;\n} Utilisateur;"],
      faux: [
        { t: "typedef struct {\n    int id;\n    char login[51];\n    Role role;\n} Utilisateur;\n\ntypedef enum { CLIENT, VENDEUR, ADMIN } Role;", non: "Le compilateur lit de haut en bas. Quand il arrive à <code>Role</code>, il n'en a jamais entendu parler." },
        { t: "typedef enum { ADMIN, VENDEUR, CLIENT } Role;\n\ntypedef struct {\n    int id;\n    char login[51];\n    Role role;\n} Utilisateur;", non: "Cette liste-là est à l'envers. On a déjà vu ce que cela donne." },
        { t: "typedef enum { CLIENT, VENDEUR, ADMIN } Role;\n\ntypedef struct {\n    int id;\n    char login;\n    Role role;\n} Utilisateur;", non: "Une seule case pour le login ? « p », pour Prudent. « m », pour Médor." }
      ],
      preuve: { lang: "c", options: { averti: true }, dans: ["#include <stdio.h>", "@", "int main(void) {", "    Utilisateur u = { 1, \"prudent\", (Role)2 };", "    printf(\"%d %s %s, et %zu cases\\n\", u.id, u.login, u.role == ADMIN ? \"administrateur\" : \"autre\", sizeof(u.login));", "}"], sortie: "1 prudent administrateur, et 51 cases" },
      indices: [
        "Deux <code>typedef</code>, et l'ordre compte.",
        "L'enum tient sur une ligne : ses trois noms, entre accolades, dans l'ordre des numéros.",
        "La fiche : un entier, des cases entre crochets, et un <code>Role</code>."
      ],
      reussite: "La machine sait qui est qui. Et personne ne pourra dire « je suis le roi » pour emporter le lustre : c'est la base qui le sait, pas le client."
    }
  ],
  fin: "Au fond de la cour, on retrouve un escalier. Il n'était pas encore loué. On le pousse jusqu'à la grande salle. Malice pose un pied sur la première marche. « Un pied, puis l'autre, dit Tison. — Je sais », dit Malice. Elle ne savait pas. Le roi ferme les yeux. Là-haut, on l'entend courir. <em>Courir.</em>",
  acquis: "Tu sais dire qui est qui, dans la base et dans le programme, avec les mêmes numéros.",
  suite: "Elle redescend trois heures plus tard, grise de poussière, une longue-vue sous le bras. « Quatre cents pièces, et une baleine. » Puis, tout bas, à toi seul : « Ton chien est un dragon. — Depuis quand le sais-tu ? — Lundi. Il a éternué, et j'ai eu chaud. »"
};

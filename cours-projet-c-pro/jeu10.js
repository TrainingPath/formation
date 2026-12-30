/* Leçon 10 — « Le client d'en bas », épisode 10 : le rôle et la propriété, agir avant d'avoir demandé, essayer les numéros, l'essai du refus.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "Mille brasses",
  decor: "bas-flotte",
  decorFin: "bas-eteint",
  avant: "La lettre n'est pas salée : ses taches sont de l'eau douce. Et à bord, les choses deviennent légères.",
  debut: "Mille brasses. Plus rien ne pèse. La soupe sort de l'assiette en une seule boule, et fait le tour de la table. Mme Embellie l'attrape au parapluie. Gontran tire sur son pot, comme un ballon. « C'est la pression », dit Maître Beaufixe. Il flotte aussi, la tête en bas. Il fait semblant que c'est exprès.",
  but: "Vérifier non seulement qui l'on est, mais aussi à qui sont les choses.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tout flotte, tout se mélange, et chacun attrape n'importe quoi. On fixe une règle : on ne rend, et l'on n'annule, que ce qu'on a loué soi-même. Sauf la patronne. Elle, c'est chez elle.",
      demande: "Dans quel cas refuse-t-on ?",
      montre: ["if (@)", "    return ERR_DROIT;"],
      choix: [
        { t: "u->role != ADMIN || l.utilisateur_id != u->id", non: "Le client qui rend sa propre location n'est pas administrateur. Un seul « oui » suffit : refusé. Plus personne ne rend rien." },
        { t: "u->role == CLIENT", non: "Tous les clients refusés, même pour ce qui est à eux. C'est simple. C'est injuste." },
        { t: "u->role != ADMIN && l.utilisateur_id != u->id", oui: true },
        { t: "l.utilisateur_id == u->id", non: "Tu refuses justement ceux qui ont le droit." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "typedef enum { CLIENT, VENDEUR, ADMIN } Role;", "typedef struct { int id; Role role; } Utilisateur;", "typedef struct { int id; int utilisateur_id; } Location;", "static Code service(const Utilisateur *u, Location l) {", "@", "return OK;", "}", "int main(void) {", "    Utilisateur embellie = { 1, ADMIN }, cresson = { 7, CLIENT }, tison = { 4, CLIENT };", "    Location l = { 42, 7 };", "    printf(\"patronne %d, cresson %d, tison %d\\n\", service(&embellie, l), service(&cresson, l), service(&tison, l));", "}"], sortie: "patronne 0, cresson 0, tison 3" },
      indices: [
        "Il faut deux conditions à la fois pour être refusé.",
        "Ne pas être la patronne. Et ne pas être celui qui a loué.",
        "« Et », en C : deux esperluettes."
      ],
      reussite: "Ni la patronne, ni le locataire : dehors. Les deux autres passent. Le capitaine récupère sa fourchette au vol. Elle est à lui, il a le reçu.",
      trouve: "Le rôle ne suffit pas : on vérifie aussi que la chose est à celui qui demande."
    },
    {
      type: "toucher", code: true,
      recit: "Tison veut annuler la location 42. Elle est à Cresson. La machine répond : <em>Accès refusé</em>. Très bien. Mais quand on regarde dans le registre, la location 42 n'y est plus.",
      demande: "Touche la ligne qui agit avant d'avoir demandé.",
      choix: [
        { t: "if (dao_location_par_id(c, id, &l) != 0) return ERR_DB;", non: "Elle va chercher la fiche. Elle regarde, et ne touche à rien." },
        { t: "int fait = dao_annuler_location(c, id);", oui: true },
        { t: "if (u->role != ADMIN && l.utilisateur_id != u->id) return ERR_DROIT;", non: "La bonne question. Posée un peu tard." },
        { t: "return fait == 0 ? OK : ERR_DB;", non: "Elle répète ce qui s'est passé. Il est trop tard pour changer d'avis." }
      ],
      preuve: { lang: "c", corrige: "int fait = u->role == ADMIN || l.utilisateur_id == u->id ? dao_annuler_location(c, id) : 0;", dans: ["#include \"base.h\"", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "typedef enum { CLIENT, VENDEUR, ADMIN } Role;", "typedef struct { int id; Role role; } Utilisateur;", "typedef struct { int id; int utilisateur_id; } Location;", "static int dao_location_par_id(MYSQL *c, int id, Location *l) { char q[99]; snprintf(q, sizeof q, \"SELECT id, utilisateur_id FROM location WHERE id = %d\", id); if (mysql_query(c, q)) return -1; MYSQL_RES *r = mysql_store_result(c); MYSQL_ROW x = mysql_fetch_row(r); if (x) { l->id = atoi(x[0]); l->utilisateur_id = atoi(x[1]); } mysql_free_result(r); return x ? 0 : -1; }", "static int dao_annuler_location(MYSQL *c, int id) { char q[99]; snprintf(q, sizeof q, \"DELETE FROM location WHERE id = %d\", id); return mysql_query(c, q) ? -1 : 0; }", "static Code service_annuler_location(MYSQL *c, const Utilisateur *u, int id) {", "Location l = {0};", "@", "}", "int main(void) {", "MYSQL *c = ouvrir(); Utilisateur tison = { 4, CLIENT }; Location l;", "Code r = service_annuler_location(c, &tison, 42);", "printf(\"%s, et la location 42 %s\\n\", r == ERR_DROIT ? \"refus\" : \"?\", dao_location_par_id(c, 42, &l) == 0 ? \"est toujours là\" : \"a disparu\");", "mysql_close(c);", "}", "// --- base.sql ---", "CREATE TABLE location (id INT PRIMARY KEY, utilisateur_id INT);", "INSERT INTO location VALUES (41, 3), (42, 7), (43, 3);"], sortie: "refus, et la location 42 est toujours là" },
      indices: [
        "Suis les lignes dans l'ordre, comme la machine.",
        "Laquelle change quelque chose dans la base ?",
        "Et laquelle pose la question ? Elle vient après."
      ],
      reussite: "Elle annulait d'abord, et demandait ensuite. Un refus poli, sur un registre déjà gratté. On vérifie, puis on agit. Dans cet ordre, toujours.",
      trouve: "D'abord charger, puis vérifier, puis agir. Un refus qui arrive après ne sert à rien."
    },
    {
      type: "ecrire",
      recit: "Cresson n'est pas méchant. Il s'ennuie. Au clavier, il essaie des numéros : 41, 42, 43, 44, 45. Le service vérifie désormais chaque fois à qui est la location. Voici le registre.",
      demande: "Combien de locations Cresson, numéro 7, arrive-t-il à voir ? En chiffres.",
      montre: ["/* numéro de la location, puis de la personne qui a loué */", "Location registre[] = {", "    { 41, 3 }, { 42, 7 }, { 43, 3 }, { 44, 4 }, { 45, 7 }", "};"],
      reponses: ["2"],
      faux: [
        { t: "5", non: "Ce serait le cas s'il suffisait de changer un chiffre. On vient de fermer cette porte-là." },
        { t: "3", non: "3, c'est le numéro du capitaine. Cherche les 7, à droite." },
        { t: "1", non: "Il a loué autre chose que le 42. Regarde au bout." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef enum { CLIENT, VENDEUR, ADMIN } Role;", "typedef struct { int id; Role role; } Utilisateur;", "typedef struct { int id; int utilisateur_id; } Location;", "int main(void) {", "@", "Utilisateur cresson = { 7, CLIENT }; int vus = 0;", "for (int i = 0; i < 5; i++) if (cresson.role == ADMIN || registre[i].utilisateur_id == cresson.id) vus++;", "printf(\"%d\\n\", vus);", "}"], sortie: "2" },
      indices: [
        "Le second nombre dit à qui est la location.",
        "Cresson porte le numéro 7.",
        "Compte les 7, dans la seconde colonne."
      ],
      reussite: "Deux : les siennes. Le 45, c'est un lit. Et le 42 ? « Une allumette, dit Cresson. La dernière. — Qu'est-ce que tu veux faire d'une allumette ? » demande Mme Embellie. « Je ne sais pas encore. »",
      trouve: "Changer un numéro ne doit rien donner de plus : chacun ne voit que les siennes."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il faut un essai pour le refus : un verrou qu'on n'essaie pas, on ne sait pas s'il ferme. <code>service_annuler</code> reçoit l'adresse de la personne, puis celle de la location.",
      demande: "Exige que <code>tison</code>, s'il essaie d'annuler <code>de_cresson</code>, reçoive <code>ERR_DROIT</code>.",
      montre: ["Utilisateur tison = { .id = 4, .role = CLIENT };", "Location de_cresson = { .id = 42, .utilisateur_id = 7 };", "@"],
      reponses: ["CHECK(service_annuler(&tison, &de_cresson) == ERR_DROIT);", "CHECK(ERR_DROIT == service_annuler(&tison, &de_cresson));"],
      faux: [
        { t: "CHECK(service_annuler(&tison, &de_cresson) == OK);", non: "Tu exiges que la porte s'ouvre. C'est le contraire qu'il faut prouver." },
        { t: "CHECK(service_annuler(&tison, &de_cresson) = ERR_DROIT);", non: "Un seul égal, c'est ranger. Pour comparer, il en faut deux." },
        { t: "CHECK(service_annuler(tison, de_cresson) == ERR_DROIT);", non: "Elle attend des adresses. Il manque deux petits signes." },
        { t: "service_annuler(&tison, &de_cresson);", non: "Il essaie, et tu ne regardes pas ce qu'on lui répond." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "typedef enum { CLIENT, VENDEUR, ADMIN } Role;", "typedef struct { int id; Role role; } Utilisateur;", "typedef struct { int id; int utilisateur_id; } Location;", "static int garde = 1, ok, ko;", "#define CHECK(cond) do { if (cond) ok++; else ko++; } while (0)", "static Code service_annuler(const Utilisateur *u, const Location *l) { if (garde && u->role != ADMIN && l->utilisateur_id != u->id) return ERR_DROIT; return OK; }", "static void essais(void) {", "ok = ko = 0;", "@", "printf(\"%d réussi, %d raté\\n\", ok, ko);", "}", "int main(void) { essais(); garde = 0; printf(\"sans le verrou : \"); essais(); }"], sortie: "1 réussi, 0 raté\nsans le verrou : 0 réussi, 1 raté" },
      indices: [
        "Un <code>CHECK</code>, un appel, une comparaison.",
        "Deux adresses, dans le bon ordre.",
        "Et le code attendu : celui du refus."
      ],
      reussite: "Réussi : on lui a dit non. Tu retires le verrou, pour voir, et l'essai crie. Un refus, cela se vérifie autant qu'un accord. Tison boude, à l'envers, près de la lampe."
    }
  ],
  fin: "Le rivet cède. Pas de jet, pas de bruit : une boule d'eau, ronde comme une pomme, qui traverse la cabine sans se presser. Elle contourne la table. Elle évite Gontran. « Tison ! » Il se retourne. Plouf. Pschit. Et puis le noir. La Cocotte s'arrête. On n'entend plus rien. Que la mer.",
  acquis: "Tu sais vérifier à qui est une chose avant d'y toucher, et prouver un refus.",
  suite: "« Je suis éteint », dit une petite voix. Un frottement. Une flamme : l'allumette 42. Derrière, le visage de Cresson. « Ouvre la bouche. » Tison ouvre. On attend. Une étincelle. Deux. « Merci », dit Tison. La chaudière repart. « Une allumette, dit Mme Embellie, ça ne se rend pas. — Je vous en devrai une. »"
};

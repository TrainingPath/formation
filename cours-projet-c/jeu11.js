/* Leçon 11 — « Le vingt et unième don », épisode 11 : || et non &&, un menu n'est pas un gardien, le droit d'abord, peut_gerer_stock.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Sans poignée",
  decor: "don-porte",
  decorFin: "don-canard",
  avant: "Elle sait nager. Personne ne lui avait appris : c'était son dixième don.",
  debut: "PERSONNE N'ENTRERA CHEZ ELLE. Sa porte n'a donc pas de poignée. Pas dehors, du moins. On lui parle à travers le bois, et l'on glisse les assiettes par la chatière. « Vous avez un chat ? — Il n'y a jamais eu de chat, dit Malice. J'attends toujours, on ne sait jamais. »",
  but: "Décider qui a le droit, et le vérifier au bon endroit.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Page 11 : <em>Pourront entrer chez elle les gens gentils, et les gens drôles.</em> L'ancien programme en a fait un gardien, avec <code>&amp;&amp;</code>. Un visiteur n'a qu'une case à cocher : personne n'est jamais passé.",
      demande: "Que faut-il entre les deux conditions ?",
      montre: ["int peut_entrer(const Visiteur *v) {", "    return v->genre == GENTIL @ v->genre == DROLE;", "}"],
      choix: [
        { t: "&&", non: "Gentil, et drôle, dans la même case ? Une case n'a qu'une valeur à la fois." },
        { t: "||", oui: true },
        { t: "==", non: "Cela laisse entrer ceux qui ne sont ni l'un ni l'autre. Le baron est ravi." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef enum { GENTIL, DROLE, NI_LUN_NI_LAUTRE } Genre;", "typedef struct { Genre genre; } Visiteur;", "@", "int main(void) { for (int g = GENTIL; g <= NI_LUN_NI_LAUTRE; g++) { Visiteur v = { (Genre)g }; printf(\"%s\\n\", peut_entrer(&v) ? \"entre\" : \"reste dehors\"); } }"], sortie: "entre\nentre\nreste dehors" },
      indices: [
        "En français, on dit « les gentils <em>et</em> les drôles ». En logique, c'est autre chose.",
        "Il suffit d'être l'un des deux.",
        "Le petit mot qui manque se dit « ou »."
      ],
      reussite: "En français, « et ». Pour la machine, « ou ». Un petit mot, et plus personne n'est entré pendant vingt ans. « Je les entendais passer », dit Malice.",
      trouve: "L'un ou l'autre suffit : <code>||</code>. Entreront chez elle les gentils, et les drôles."
    },
    {
      type: "toucher",
      recit: "À la boutique, le menu d'un client n'affiche pas la ligne 5, « ajouter au stock ». Le baron d'Escampette tape 5 quand même. Derrière, le service fait ce qu'on lui demande, sans demander qui demande.",
      demande: "Que se passe-t-il ?",
      choix: [
        { t: "Rien : la ligne n'est pas affichée", non: "Ne pas voir un bouton n'a jamais empêché d'appuyer." },
        { t: "Dix carrosses de plus au catalogue", oui: true },
        { t: "La machine lui demande son mot de passe", non: "Personne ne lui a dit de le faire." },
        { t: "La machine s'arrête", non: "Pourquoi donc ? On lui donne un ordre, et elle sait l'exécuter." }
      ],
      indices: [
        "Qui vérifie, dans cette histoire ?",
        "Le menu ne fait qu'afficher. Le service ne fait qu'obéir.",
        "Alors personne ne dit non."
      ],
      reussite: "Dix carrosses qui n'existent pas, et le baron en loue neuf. Cacher une ligne, c'est de la politesse. Un gardien, on le met devant la réserve, pas devant l'affiche.",
      trouve: "Cacher n'est pas interdire. Le droit se vérifie dans le service, à chaque appel."
    },
    {
      type: "ordonner", code: true,
      recit: "Trois lignes, dans <code>service_reappro</code> : le droit, la quantité, l'écriture. Quelqu'un qui n'a rien à faire là ne doit même pas apprendre que sa quantité était fausse.",
      demande: "Range-les.",
      morceaux: [
        "if (!peut_gerer_stock(u)) return ERR_DROIT;",
        "if (n <= 0) return ERR_SAISIE;",
        "return dao_ajouter_stock(c, id, n);"
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef int MYSQL;", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "typedef enum { CLIENT, VENDEUR, ADMIN } Role;", "typedef struct { Role role; } Utilisateur;", "static int stock = 1;", "static int peut_gerer_stock(const Utilisateur *u) { return u->role == VENDEUR || u->role == ADMIN; }", "static Code dao_ajouter_stock(MYSQL *c, int id, int n) { (void)c; (void)id; stock += n; return OK; }", "static Code service_reappro(const Utilisateur *u, MYSQL *c, int id, int n) {", "@", "}", "int main(void) {", "    MYSQL c = 0; Utilisateur baron = { CLIENT }, medor = { VENDEUR };", "    printf(\"le baron, -1 : %d\\n\", service_reappro(&baron, &c, 7, -1));", "    printf(\"Médor, -1 : %d\\n\", service_reappro(&medor, &c, 7, -1));", "    printf(\"Médor, 10 : %d\", service_reappro(&medor, &c, 7, 10));", "    printf(\", stock %d\\n\", stock);", "}"], sortie: "le baron, -1 : 3\nMédor, -1 : 2\nMédor, 10 : 0, stock 11" },
      indices: [
        "Qui es-tu, d'abord. Que veux-tu, ensuite.",
        "Rien ne s'écrit avant que tout soit vérifié.",
        "Le premier refus parle de droit."
      ],
      reussite: "On refuse tôt, avant d'avoir touché à quoi que ce soit. Le baron tape 5. « Accès refusé. » Il s'incline devant la machine : il apprécie le travail bien fait.",
      trouve: "Le droit, puis la saisie, puis l'écriture. Dans cet ordre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste à écrire le gardien lui-même : une toute petite fonction, qui répond oui ou non, et que tout le monde appelle. Le stock, c'est l'affaire des vendeurs et des administrateurs.",
      demande: "Écris peut_gerer_stock : elle reçoit u, un const Utilisateur *, et rend un entier, vrai pour VENDEUR ou ADMIN.",
      reponses: ["int peut_gerer_stock(const Utilisateur *u) {\n    return u->role == VENDEUR || u->role == ADMIN;\n}", "int peut_gerer_stock(const Utilisateur *u) {\n    return u->role == ADMIN || u->role == VENDEUR;\n}"],
      faux: [
        { t: "int peut_gerer_stock(const Utilisateur *u) {\n    return u->role == VENDEUR || ADMIN;\n}", non: "Pour la machine, <code>ADMIN</code> tout seul vaut 2, et 2, c'est vrai. Tout le monde passe. Répète <code>u-&gt;role</code>." },
        { t: "int peut_gerer_stock(const Utilisateur *u) {\n    return u.role == VENDEUR || u.role == ADMIN;\n}", non: "<code>u</code> est une adresse : on y entre par une flèche." },
        { t: "int peut_gerer_stock(const Utilisateur *u) {\n    return u->role == VENDEUR && u->role == ADMIN;\n}", non: "Encore lui. Deux rôles à la fois : personne ne gérera plus rien." },
        { t: "int peut_gerer_stock(const Utilisateur *u) {\n    return u->role != CLIENT;\n}", non: "Cela marche ce soir. Le jour où l'on inventera un nouveau rôle, il aura tous les droits. Dis qui peut, pas qui ne peut pas.", marche: true }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef enum { CLIENT, VENDEUR, ADMIN } Role;", "typedef struct { Role role; } Utilisateur;", "@", "int main(void) { for (int r = CLIENT; r <= ADMIN; r++) { const Utilisateur u = { (Role)r }; printf(\"%d\", !!peut_gerer_stock(&u)); } printf(\"\\n\"); }"], sortie: "011" },
      indices: [
        "Un <code>return</code>, deux comparaisons, et un petit mot entre les deux.",
        "Les deux comparaisons sont entières : chacune dit <code>u-&gt;role</code>.",
        "Vendeur, <em>ou</em> administrateur."
      ],
      reussite: "Une ligne. Si un jour on se demande qui a le droit, on saura où regarder. « Vendeur, dit Tison en montrant sa médaille. J'ai le droit. — D'aboyer, aussi », dit Malice."
    }
  ],
  fin: "On visse une poignée, dehors. On n'en trouve qu'une, en forme de canard. À quatre heures, elle tourne. C'est le valet du couloir. Il tient une brioche, et il est très rouge. Il ne sait pas quoi dire. Elle non plus : elle n'a jamais su où l'on mettait les gens. « Par terre ? » propose Malice.",
  acquis: "Tu sais dire qui a le droit, et le vérifier là où cela compte.",
  suite: "Le soir, ils sont onze, par terre, à se raconter des choses. Il pleut. Contre la vitre, un instant, il y a un œil. Il est grand comme une assiette. Puis plus rien. Au matin, sous la fenêtre, l'herbe est brûlée, en rond. Le capitaine Qui-Vive graisse ses canons."
};

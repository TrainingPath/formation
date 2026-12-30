/* Leçon 16 — « Le vingt et unième don », épisode 16 : un menu par rôle, la ligne cachée, un rôle qu'on ne demande pas, le cas 5 qui revérifie.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Le lundi",
  decor: "don-crayon",
  decorFin: "don-grille",
  avant: "Dix défauts, onze qualités. La dernière était seule, sur une page que personne n'avait tournée : drôle.",
  debut: "Mardi. Un papier sous la fenêtre, un mardi ! « Toc, toc. — Qui est là ? — Non, rien. » Malice retourne la feuille. Rien derrière. « C'est la pire de toutes. Il progressait ! » 1/20. « Dès que je ris, il fait exprès d'être mauvais. » Au Tableau, on passe de la ligne 15 à la ligne 17.",
  but: "Montrer à chacun ce qui le regarde, et vérifier quand même.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Une seule machine, et trois métiers. Le client loue, le vendeur range, l'administrateur s'inquiète. Chacun ne doit voir que ses lignes. Ce matin, c'est Tison qui ouvre la boutique. Son contrat dit : VENDEUR.",
      demande: "Que voit-il à l'écran ?",
      montre: ["void afficher_menu(const Utilisateur *u) {", "    printf(\"1) Catalogue\\n\");", "    if (peut_gerer_stock(u)) printf(\"5) Stock\\n\");", "    if (peut_administrer(u)) printf(\"8) Comptes\\n\");", "    printf(\"0) Quitter\\n\");", "}"],
      reponses: ["1) Catalogue\n5) Stock\n0) Quitter"],
      faux: [
        { t: "1) Catalogue\n5) Stock\n8) Comptes\n0) Quitter", non: "Les comptes, c'est pour l'administrateur. Lui, il est vendeur. Avec une médaille, mais vendeur." },
        { t: "1) Catalogue\n0) Quitter", non: "Ça, c'est ce que voit un client. Un vendeur peut gérer le stock." },
        { t: "5) Stock", non: "Les deux lignes sans <code>if</code> sont pour tout le monde." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef enum { CLIENT, VENDEUR, ADMIN } Role;", "typedef struct { Role role; } Utilisateur;", "static int peut_gerer_stock(const Utilisateur *u) { return u->role == VENDEUR || u->role == ADMIN; }", "static int peut_administrer(const Utilisateur *u) { return u->role == ADMIN; }", "@", "int main(void) { Utilisateur tison = { VENDEUR }; afficher_menu(&tison); }"] },
      indices: [
        "Deux lignes ne dépendent de personne.",
        "Pour les deux autres, demande au gardien : un vendeur peut-il ?",
        "Le stock, oui. Les comptes, non."
      ],
      reussite: "Trois lignes. Il appuie sur 5 avec le nez. « Dix fourchettes de moins, dit-il. Dix fourchettes de moins. Vous comptez louer jusqu'à la dernière ? »",
      trouve: "Le menu se compose avec les mêmes gardiens que le service."
    },
    {
      type: "toucher", code: true,
      recit: "Et la ligne 16 ? « Un volet cassé », dit-on au roi depuis vingt et un ans. Aucun volet n'est cassé. Dans l'ancien programme, quelqu'un a voulu lui faire plaisir.",
      demande: "Touche la ligne qui cache un don au roi.",
      choix: [
        { t: "for (int i = 0; i < n; i++) {", non: "Elle passe devant tous les dons. Elle n'en saute aucun." },
        { t: "if (dons[i].triste && u->role == ADMIN) continue;", oui: true },
        { t: "printf(\"%s\\n\", dons[i].texte);", non: "Elle affiche ce qu'on lui laisse. Celui-là n'arrive pas jusqu'à elle." }
      ],
      preuve: { lang: "c", corrige: "/* on lui montre tout */", dans: ["#include <stdio.h>", "typedef enum { CLIENT, VENDEUR, ADMIN } Role;", "typedef struct { Role role; } Utilisateur;", "typedef struct { const char *texte; int triste; } Don;", "int main(void) {", "const Don dons[] = { { \"ELLE A DIX DEFAUTS\", 0 }, { \"ELLE QUITTERA SON PERE\", 1 } };", "const Utilisateur roi = { ADMIN }, *u = &roi;", "int n = 2;", "(void)u;", "@", "}", "}"], sortie: "ELLE A DIX DEFAUTS\nELLE QUITTERA SON PERE" },
      indices: [
        "L'une de ces lignes passe au tour suivant sans rien dire.",
        "Elle regarde deux choses : le don, et qui lit.",
        "Pour les dons tristes, et pour l'administrateur. L'administrateur, c'est le roi."
      ],
      reussite: "On la lui cachait, pour ne pas lui faire de peine. Tu l'enlèves. Clac, clac, clac. ELLE QUITTERA SON PÈRE. Tu te retournes. Le roi est debout derrière toi.",
      trouve: "Cacher une ligne n'empêche pas la chose d'être vraie."
    },
    {
      type: "toucher", code: true,
      recit: "Personne ne parle. Pour ne pas le regarder, tu corriges autre chose. À la boutique, on demande aux gens leur nom, leur mot de passe, et ce qu'ils sont. Le baron d'Escampette a répondu : administrateur.",
      demande: "Touche la ligne qui le croit sur parole.",
      choix: [
        { t: "auth_login(login, mdp, &u);", non: "Elle va chercher la vraie fiche, dans la base. Son rôle y est déjà." },
        { t: "printf(\"Votre rôle ? \");", non: "La question est idiote. Mais une question n'a jamais donné de droits." },
        { t: "scanf(\"%d\", &r); u.role = (Role)r;", oui: true },
        { t: "printf(\"%s\\n\", role_libelle(u.role));", non: "Elle répète ce qu'il y a dans la fiche. Quelqu'un vient d'y écrire." }
      ],
      preuve: { lang: "c", entree: "2", corrige: "(void)r; /* son rôle vient de la base */", dans: ["#include <stdio.h>", "typedef enum { CLIENT, VENDEUR, ADMIN } Role;", "typedef struct { Role role; } Utilisateur;", "static void auth_login(const char *login, const char *mdp, Utilisateur *out) { (void)login; (void)mdp; out->role = CLIENT; }", "static const char *role_libelle(Role r) { return r == ADMIN ? \"administrateur\" : r == VENDEUR ? \"vendeur\" : \"client\"; }", "int main(void) {", "const char *login = \"escampette\", *mdp = \"x\";", "Utilisateur u;", "int r = 0;", "@", "}"], sortie: "Votre rôle ? client" },
      indices: [
        "Le rôle est écrit dans la base. Qui l'efface ?",
        "Une ligne range dans la fiche ce que le client vient de taper.",
        "Elle fait deux choses : elle lit, et elle obéit."
      ],
      reussite: "Son rôle vient de la base, et de nulle part ailleurs. « Dommage, dit le baron. J'aurais fait un très bon administrateur. » Le roi, lui, n'a toujours pas bougé.",
      trouve: "On ne demande jamais à quelqu'un son rôle : on le lit dans la base."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste l'aiguillage : à chaque numéro, son action. Le menu n'affiche pas la ligne 5 aux clients. On vérifie quand même, au moment d'agir. Deux serrures valent mieux qu'une.",
      demande: "Écris le cas 5 : si peut_gerer_stock(u), appelle ui_reappro(c, u) ; sinon, affiche Acces refuse. Puis sors du switch.",
      montre: ["switch (choix) {", "    @", "    case 1:", "        ui_catalogue(c);", "        break;", "}"],
      reponses: ["case 5:\n    if (peut_gerer_stock(u)) ui_reappro(c, u);\n    else printf(\"Acces refuse\\n\");\n    break;", "case 5:\n    if (peut_gerer_stock(u)) { ui_reappro(c, u); }\n    else { printf(\"Acces refuse\\n\"); }\n    break;", "case 5:\n    if (!peut_gerer_stock(u)) printf(\"Acces refuse\\n\");\n    else ui_reappro(c, u);\n    break;"],
      faux: [
        { t: "case 5:\n    if (peut_gerer_stock(u)) ui_reappro(c, u);\n    else printf(\"Acces refuse\\n\");", non: "Et ensuite ? Sans <code>break</code>, on tombe dans le cas d'après. C'est arrivé à quelqu'un, ici." },
        { t: "case 5:\n    ui_reappro(c, u);\n    break;", non: "Le menu ne l'affichait pas. Le baron tape 5 quand même. Demande d'abord au gardien." },
        { t: "case 5:\n    if (!peut_gerer_stock(u)) ui_reappro(c, u);\n    else printf(\"Acces refuse\\n\");\n    break;", non: "Le vendeur est mis dehors, et le baron range le stock. Le <code>!</code> dit « non »." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef int MYSQL;", "typedef enum { CLIENT, VENDEUR, ADMIN } Role;", "typedef struct { Role role; } Utilisateur;", "static int peut_gerer_stock(const Utilisateur *u) { return u->role == VENDEUR || u->role == ADMIN; }", "static void ui_catalogue(MYSQL *c) { (void)c; printf(\"(catalogue)\\n\"); }", "static void ui_reappro(MYSQL *c, const Utilisateur *u) { (void)c; (void)u; printf(\"On range.\\n\"); }", "static void aiguiller(MYSQL *c, const Utilisateur *u, int choix) {", "@", "}", "int main(void) { MYSQL c = 0; Utilisateur tison = { VENDEUR }, baron = { CLIENT }; aiguiller(&c, &tison, 5); aiguiller(&c, &baron, 5); aiguiller(&c, &baron, 1); }"], sortie: "On range.\nAcces refuse\n(catalogue)" },
      indices: [
        "Quatre lignes : le cas, la condition, le « sinon », la sortie.",
        "Le gardien répond oui ou non : pas besoin de comparer.",
        "Et la dernière ligne, c'est le mot qui manquait au huitième don."
      ],
      reussite: "Deux serrures, la même clé. « On ne vous a pas dit la fin », dit Tison au roi. Il pose la page 16 sur ses genoux."
    }
  ],
  fin: "Le roi lit. Tout, cette fois, jusqu'en bas. <em>Elle quittera son père, le lundi. Et elle reviendra le dimanche, avec son linge.</em> Il relit. « Le dimanche ? — Tous les dimanches, papa. — Il faudra racheter une lessiveuse », dit-il. Il s'essuie les yeux avec sa couronne : elle est en feutre. « Deux », dit Malice.",
  acquis: "Tu sais montrer à chacun ce qui le regarde, et vérifier le droit au moment d'agir.",
  suite: "Il ressort une heure plus tard, coiffé. Il traverse la cour, et ouvre la grille en grand, lui-même. Il décroche le panneau INTERDIT AUX DRAGONS, et le pose contre le mur, à l'envers. « Il en vient dix, dimanche, explique-t-il. Il ne faudrait pas les vexer. Par prudence. »"
};

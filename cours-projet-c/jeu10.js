/* Leçon 10 — « Le vingt et unième don », épisode 10 : comparer des empreintes, le message qui en dit trop, essayer des mots, les deux refus d'auth_login.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Devinez",
  decor: "don-experts",
  decorFin: "don-nage",
  avant: "Elle sera exploratrice. Elle a vu quatre cents pièces, et elle sait que Médor est un dragon.",
  debut: "Au Tableau, la dixième ligne est une bouillie : <code>0ffc7bf2</code>. Dessous, le roi a fait graver : ILLISIBLE. « C'est celle dont on a eu le plus peur. Quatorze experts sont venus. Un par an, puis ils ont cessé de répondre. » Malice la connaît par cœur. Petite, elle s'endormait avec. « Zéro, f, f, c… », récite-t-elle.",
  but: "Reconnaître quelqu'un sans jamais garder son secret.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "À la boutique, il faut maintenant un nom et un mot de passe. Dans la base, pas de mot : son empreinte. D'une empreinte, on ne revient jamais au mot. On peut seulement en refaire une, et regarder.",
      demande: "Que vérifier, pour laisser entrer ?",
      montre: ["/* saisie : ce qu'on vient de taper ; empreinte : ce qu'il y a dans la base */", "if (@) printf(\"Entrez.\\n\");", "else printf(\"Non.\\n\");"],
      choix: [
        { t: "strcmp(saisie, empreinte) == 0", non: "Tu compares un mot avec une empreinte. Ils ne se ressembleront jamais." },
        { t: "strcmp(hacher(saisie), empreinte) == 0", oui: true },
        { t: "strcmp(saisie, hacher(empreinte)) == 0", non: "L'empreinte d'une empreinte ? Il faut hacher ce qu'on vient de taper." },
        { t: "strlen(saisie) > 0", non: "Il a tapé quelque chose. Bravo. Tout le monde sait faire." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "#include <string.h>", "static const char *hacher(const char *mot) { static char e[2][9]; static int k; unsigned h = 5381; while (*mot) h = h * 33 + (unsigned char)*mot++; k = !k; snprintf(e[k], sizeof(e[k]), \"%08x\", h); return e[k]; }", "static void porte(const char *saisie, const char *empreinte) {", "@", "}", "int main(void) { char base[9]; strcpy(base, hacher(\"nénuphar\")); porte(\"nénuphar\", base); porte(\"tulipe\", base); }"], sortie: "Entrez.\nNon." },
      indices: [
        "D'un côté un mot, de l'autre une empreinte.",
        "Pour comparer, il faut deux choses de la même sorte.",
        "On ne peut pas défaire l'une. On peut faire l'autre."
      ],
      reussite: "Deux empreintes, face à face. Le mot, lui, n'est écrit nulle part : si l'on vole la base, on vole de la bouillie.",
      trouve: "On garde l'empreinte, jamais le mot. On hache ce qui est tapé, et l'on compare."
    },
    {
      type: "toucher",
      recit: "Le baron d'Escampette s'ennuie. Il essaie des noms au hasard, avec n'importe quel mot de passe, et il lit soigneusement ce que la machine lui répond.",
      demande: "Quelle réponse lui apprend quelque chose ?",
      choix: [
        { t: "Nom ou mot de passe incorrect.", non: "L'un des deux est faux. Lequel ? Il n'en sait rien, et il s'agace." },
        { t: "Mot de passe incorrect.", oui: true },
        { t: "Connexion impossible.", non: "Un peu sec. Mais il ne sait toujours pas ce qui cloche." },
        { t: "Réessayez.", non: "C'est exactement ce qu'il fait. Il n'en sait pas plus." }
      ],
      indices: [
        "Il cherche d'abord des noms qui existent.",
        "Trois de ces phrases restent dans le vague.",
        "La quatrième ne se plaint que d'une moitié."
      ],
      reussite: "Seulement le mot de passe ? Donc, le nom est bon : ce compte existe. La moitié du travail est faite. On répond toujours la même chose, que ce soit l'un ou l'autre.",
      trouve: "Nom inconnu ou mot faux : même code, même phrase."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et la page 10 ? La dixième marraine adorait les devinettes. Elle n'a pas écrit son don. Elle a écrit son empreinte, et dessous : <em>Elle saura… Devinez.</em> Malice a fait la liste de tous les verbes qu'elle connaît : mille deux cents.",
      demande: "Si le hachage de verbes[i] est égal à page10, affiche ce verbe, et passe à la ligne.",
      montre: ["for (int i = 0; i < n; i++) {", "    @", "}"],
      reponses: ["if (strcmp(hacher(verbes[i]), page10) == 0) printf(\"%s\\n\", verbes[i]);", "if (strcmp(hacher(verbes[i]), page10) == 0) { printf(\"%s\\n\", verbes[i]); }", "if (strcmp(page10, hacher(verbes[i])) == 0) printf(\"%s\\n\", verbes[i]);", "if (!strcmp(hacher(verbes[i]), page10)) printf(\"%s\\n\", verbes[i]);"],
      faux: [
        { t: "if (hacher(verbes[i]) == page10) printf(\"%s\\n\", verbes[i]);", non: "Entre deux textes, <code>==</code> compare leurs adresses. Pour les lettres, il y a une fonction." },
        { t: "if (strcmp(verbes[i], page10) == 0) printf(\"%s\\n\", verbes[i]);", non: "Un verbe contre une empreinte. Hache-le d'abord." },
        { t: "if (strcmp(hacher(verbes[i]), page10)) printf(\"%s\\n\", verbes[i]);", non: "<code>strcmp</code> rend 0 quand c'est pareil. Tu affiches tous ceux qui ne vont pas." },
        { t: "if (strcmp(hacher(verbes[i]), page10) == 0) printf(\"%s\\n\", page10);", non: "Tu as trouvé, et tu affiches la bouillie. C'est le verbe que l'on veut." }
      ],
      preuve: { lang: "c", affiche: true, dans: ["#include <stdio.h>", "#include <string.h>", "static const char *hacher(const char *mot) { static char e[9]; unsigned h = 5381; while (*mot) h = h * 33 + (unsigned char)*mot++; snprintf(e, sizeof(e), \"%08x\", h); return e; }", "int main(void) {", "const char *verbes[] = { \"voler\", \"mentir\", \"fondre\", \"nager\", \"mordre\" };", "int n = 5;", "char page10[9];", "strcpy(page10, hacher(\"nager\"));", "@", "}"], sortie: "nager" },
      indices: [
        "On ne peut pas lire une empreinte. On peut en faire mille deux cents, et comparer.",
        "Tu as vu la comparaison tout à l'heure, à la porte.",
        "<code>strcmp</code>, qui rend 0 quand les deux sont pareils. Puis <code>printf</code>, du verbe."
      ],
      reussite: "Trois centièmes de seconde. C'est aussi pour cela qu'un bon hachage est lent : sinon, tout le monde peut essayer tous les mots. <em>Elle saura nager.</em>",
      trouve: "Une empreinte ne se lit pas : elle se devine, mot après mot. Elle saura nager."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On écrit la vraie porte de la boutique. Le DAO va chercher l'empreinte de ce nom-là. Une autre fonction compare. Deux façons d'échouer, et une seule réponse.",
      demande: "En deux lignes : rends ERR_SAISIE si dao_hash(c, login, hash) ne rend pas OK. Pareil si mot_ok(mdp, hash) dit non.",
      montre: ["Code auth_login(MYSQL *c, const char *login,", "                const char *mdp, Utilisateur *out) {", "    char hash[256];", "    @", "    return dao_utilisateur(c, login, out);", "}"],
      reponses: ["if (dao_hash(c, login, hash) != OK) return ERR_SAISIE;\nif (!mot_ok(mdp, hash)) return ERR_SAISIE;", "if (dao_hash(c, login, hash) != OK) { return ERR_SAISIE; }\nif (!mot_ok(mdp, hash)) { return ERR_SAISIE; }", "if (dao_hash(c, login, hash) != OK) return ERR_SAISIE;\nif (mot_ok(mdp, hash) == 0) return ERR_SAISIE;"],
      faux: [
        { t: "if (dao_hash(c, login, hash) != OK) return ERR_SAISIE;\nif (mot_ok(mdp, hash)) return ERR_SAISIE;", non: "Tu mets dehors ceux qui ont le bon mot de passe. Et le baron entre." },
        { t: "if (dao_hash(c, login, hash) != OK) return ERR_DB;\nif (!mot_ok(mdp, hash)) return ERR_SAISIE;", non: "Deux codes différents : le baron saura lequel de ses noms existe." },
        { t: "dao_hash(c, login, hash);\nif (!mot_ok(mdp, hash)) return ERR_SAISIE;", non: "Et si ce nom n'existe pas ? <code>hash</code> est resté vide, et l'on compare avec du vent." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "#include <string.h>", "typedef int MYSQL;", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "typedef struct { char login[51]; } Utilisateur;", "static Code dao_hash(MYSQL *c, const char *login, char *hash) { (void)c; strcpy(hash, \"\"); if (strcmp(login, \"malice\")) return ERR_DB; strcpy(hash, \"#nager\"); return OK; }", "static int mot_ok(const char *mdp, const char *hash) { return hash[0] == '#' ? strcmp(mdp, hash + 1) == 0 : printf(\"(du vent) \") && 0; }", "static Code dao_utilisateur(MYSQL *c, const char *login, Utilisateur *out) { (void)c; strcpy(out->login, login); return OK; }", "@", "int main(void) {", "    MYSQL c = 0; Utilisateur u;", "    printf(\"%d \", auth_login(&c, \"malice\", \"nager\", &u));", "    printf(\"%d \", auth_login(&c, \"malice\", \"voler\", &u));", "    printf(\"%d\\n\", auth_login(&c, \"personne\", \"nager\", &u));", "}"], sortie: "0 2 2" },
      indices: [
        "Deux <code>if</code>, l'un sous l'autre, et la même fin.",
        "Le premier compare un <code>Code</code> à OK. Le second demande si c'est non.",
        "<code>!=</code> dans l'un, <code>!</code> dans l'autre."
      ],
      reussite: "Malice entre. Le baron, non, et il ne sait pas pourquoi. Il propose à la machine de l'épouser. Elle répond : Nom ou mot de passe incorrect."
    }
  ],
  fin: "Nager. Vingt ans qu'on la tient loin de l'eau. Cette nuit-là, dans la douve, sous la lune, elle entre jusqu'aux genoux. Jusqu'au cou. Puis on ne la voit plus. Tu comptes. Dix. Vingt. Elle ressort de l'autre côté, un nénuphar sur la tête. « Voilà », dit-elle, comme si de rien n'était.",
  acquis: "Tu sais reconnaître quelqu'un sans garder son secret, et refuser sans rien apprendre à personne.",
  suite: "On la roule dans un rideau. « Le dernier don, dit-elle. <em>Elle mourra…</em> De quoi, à votre avis ? — De faim, dit Mme Garde-Fou. — De froid, dit le roi. — De peur, dit le capitaine. — De rire ? dit Malice. — On ne meurt pas de rire. — Dommage », dit Malice."
};

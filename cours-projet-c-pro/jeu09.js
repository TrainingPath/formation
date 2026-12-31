/* Leçon 9 — « Le client d'en bas », épisode 9 : deux empreintes salées, verify rend zéro, ce que dit le temps de réponse, valider_mdp.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "Pas salé",
  decor: "bas-coin",
  decorFin: "bas-gouter",
  avant: "Maître Beaufixe pousse ce qui déborde « dehors ». Le bateau a craqué. Et la lampe baisse.",
  debut: "Neuf cents brasses. Cette nuit, Tison a eu faim. Il a mangé un coin de la lettre. « Un tout petit coin ! D'ailleurs, ce n'était pas bon : ça manquait de sel. » Mme Embellie lève la tête. Des taches d'eau, partout sur le papier. Une lettre écrite au fond de la mer. Et pas un grain de sel.",
  but: "Garder un mot de passe sans jamais le connaître.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Dévisser le couvercle, à neuf cents brasses, serait une très mauvaise idée. On y met un mot de passe, et l'on n'en garde que l'empreinte. Salée : une pincée de hasard, avant de hacher. Deux comptes, le même mot.",
      demande: "Qu'est-ce qui s'affiche, en trois lignes ?",
      montre: ["crypto_pwhash_str(a, mdp, strlen(mdp), TEMPS, MEMOIRE);", "crypto_pwhash_str(b, mdp, strlen(mdp), TEMPS, MEMOIRE);", "", "printf(\"%d\\n\", strcmp(a, b) == 0);", "printf(\"%d\\n\", crypto_pwhash_str_verify(a, mdp, strlen(mdp)));", "printf(\"%d\\n\", crypto_pwhash_str_verify(b, mdp, strlen(mdp)));"],
      reponses: ["0\n0\n0"],
      faux: [
        { t: "1\n0\n0", non: "Le même mot, oui. Mais chacun sa pincée de sel : les deux empreintes ne se ressemblent pas." },
        { t: "0\n1\n1", non: "Les deux mots sont bons. Et cette fonction-là, quand tout va bien, rend la même chose que <code>main</code>." },
        { t: "1\n1\n1", non: "Relis-les une par une. La première compare deux empreintes ; les deux autres vérifient un mot." }
      ],
      preuve: { lang: "c", dans: ["#include <sodium.h>", "#include <stdio.h>", "#include <string.h>", "#define TEMPS crypto_pwhash_OPSLIMIT_INTERACTIVE", "#define MEMOIRE crypto_pwhash_MEMLIMIT_INTERACTIVE", "int main(void) {", "if (sodium_init() < 0) return 1;", "char a[crypto_pwhash_STRBYTES], b[crypto_pwhash_STRBYTES];", "const char *mdp = \"trois-ans-sans-une-goutte\";", "@", "}"] },
      indices: [
        "Le sel est tiré au hasard, à chaque appel.",
        "Deux empreintes différentes : <code>strcmp(a, b) == 0</code> est faux. En C, faux s'écrit…",
        "Et <code>verify</code> rend zéro quand le mot est le bon."
      ],
      reussite: "Trois zéros, et pas le même sens. Le premier dit : non, elles ne sont pas pareilles. Les deux autres : aucun problème, entrez. « C'est très mal rangé », dit le capitaine.",
      trouve: "Chaque empreinte a son sel : le même mot donne deux empreintes."
    },
    {
      type: "toucher", code: true,
      recit: "Le sel est dans l'empreinte, la bibliothèque s'en occupe. Il reste à décider qui entre. On lui donne ce qui est rangé, et ce qui vient d'être tapé.",
      demande: "Quelle comparaison laisse dehors les mauvais mots, et seulement eux ?",
      montre: ["if (crypto_pwhash_str_verify(hash, mdp, strlen(mdp)) @)", "    return ERR_SAISIE;", "return OK;"],
      choix: [
        { t: "== 0", non: "Zéro, c'est « oui, c'est bien lui ». Tu refuses le bon, et tu ouvres aux autres." },
        { t: "== 1", non: "Elle ne rend jamais 1. Tout le monde entre, la mer comprise." },
        { t: "!= 0", oui: true },
        { t: "> 0", non: "Quand le mot est faux, elle rend −1. Ce n'est pas plus grand que zéro : il entre." }
      ],
      preuve: { lang: "c", dans: ["#include <sodium.h>", "#include <stdio.h>", "#include <string.h>", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "static Code connexion(const char *hash, const char *mdp) {", "@", "}", "int main(void) {", "if (sodium_init() < 0) return 1;", "char hash[crypto_pwhash_STRBYTES]; const char *mdp = \"trois-ans-sans-une-goutte\";", "crypto_pwhash_str(hash, mdp, strlen(mdp), crypto_pwhash_OPSLIMIT_INTERACTIVE, crypto_pwhash_MEMLIMIT_INTERACTIVE);", "printf(\"%s \", connexion(hash, mdp) == OK ? \"entre\" : \"dehors\");", "printf(\"%s\\n\", connexion(hash, \"deux-ans-sans-une-goutte\") == OK ? \"entre\" : \"dehors\");", "}"], sortie: "entre dehors" },
      indices: [
        "Que rend-elle quand le mot est bon ? Tu l'as vu à l'instant.",
        "Et sinon ? Autre chose.",
        "« Autre chose que zéro. »"
      ],
      reussite: "Zéro, on entre. Tout le reste, non. Et l'on répond la même phrase à tous : « nom ou mot de passe incorrect ». Dehors, quelqu'un ricane. C'est une pieuvre.",
      trouve: "<code>verify(…) != 0</code> : ce n'est pas le bon mot, on refuse, sans dire pourquoi."
    },
    {
      type: "toucher",
      recit: "Huit bras, un clavier. Elle tape <em>pieuvre</em> : refusé, en une milliseconde. Elle tape <em>embellie</em> : refusé, en trois cents. Elle tape <em>crevette</em> : une milliseconde. Toujours la même phrase. Elle a une montre à chaque bras.",
      demande: "Que sait-elle, maintenant ?",
      choix: [
        { t: "Le mot de passe de Mme Embellie", non: "Pas encore. Mais elle sait sur quelle porte s'acharner." },
        { t: "Que le compte <em>embellie</em> existe", oui: true },
        { t: "Rien : c'est la même phrase à chaque fois", non: "La phrase, oui. Écoute plutôt le silence qui vient avant." },
        { t: "Que la machine est vieille", non: "Elle est vieille. Mais elle a répondu très vite aux deux autres." }
      ],
      indices: [
        "Qu'est-ce qui prend du temps, dans la vérification ?",
        "Hacher. C'est lent, et c'est fait exprès.",
        "Pour un nom inconnu, on n'avait rien à hacher."
      ],
      reussite: "Hacher est lent, exprès. Pour un nom inconnu, on ne hachait rien : la réponse était trop rapide. Désormais, on hache quand même, pour rien. La pieuvre remonte ses huit montres, et s'en va.",
      trouve: "Le même message, et le même temps : sinon, la lenteur parle à ta place."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Maître Beaufixe choisit : <em>beau</em>. Quatre lettres. Puis <em>beau-fixe</em>. Neuf. « On en veut douze, dit Tison. La longueur compte plus que les fioritures. » Il réfléchit, tout rouge.",
      demande: "Écris <code>valider_mdp</code> : elle reçoit <code>mdp</code>, un const char *, et rend un Code. Moins de 12 signes : ERR_SAISIE. Sinon : OK.",
      reponses: ["Code valider_mdp(const char *mdp) {\n    if (strlen(mdp) < 12) return ERR_SAISIE;\n    return OK;\n}", "Code valider_mdp(const char *mdp) {\n    return strlen(mdp) < 12 ? ERR_SAISIE : OK;\n}", "Code valider_mdp(const char *mdp) {\n    return strlen(mdp) >= 12 ? OK : ERR_SAISIE;\n}", "Code valider_mdp(const char *mdp) {\n    if (strlen(mdp) < 12) { return ERR_SAISIE; }\n    return OK;\n}", "Code valider_mdp(const char *mdp) {\n    if (strlen(mdp) < 12) return ERR_SAISIE;\n    else return OK;\n}", "Code valider_mdp(const char *mdp) {\n    if (strlen(mdp) >= 12) return OK;\n    return ERR_SAISIE;\n}"],
      faux: [
        { t: "Code valider_mdp(const char *mdp) {\n    if (strlen(mdp) <= 12) return ERR_SAISIE;\n    return OK;\n}", non: "Douze tout juste, c'est permis. Encore une histoire de frontière." },
        { t: "Code valider_mdp(const char *mdp) {\n    if (sizeof(mdp) < 12) return ERR_SAISIE;\n    return OK;\n}", non: "<code>sizeof</code> mesure l'adresse : huit, toujours huit. Personne n'entrera plus." },
        { t: "Code valider_mdp(const char *mdp) {\n    if (strlen(mdp) < 12) return OK;\n    return ERR_SAISIE;\n}", non: "Tu applaudis les courts, et tu renvoies les longs." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "#include <string.h>", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "@", "int main(void) {", "    const char *essais[] = { \"beau\", \"beau-fixe\", \"beau-toujour\", \"trois-ans-sans-une-goutte\" };", "    for (int i = 0; i < 4; i++) printf(\"%s \", valider_mdp(essais[i]) == OK ? \"oui\" : \"non\");", "}"], sortie: "non non oui oui" },
      indices: [
        "Combien de signes ? <code>strlen</code> le sait.",
        "« Moins de douze » : douze, lui, est accepté.",
        "Une ligne pour refuser, une ligne pour accepter."
      ],
      reussite: "<em>trois-ans-sans-une-goutte</em> : vingt-cinq signes. Accepté. « Celui-là, dit-il, je ne risque pas de l'oublier. » Il l'a dit à voix haute. On en change."
    }
  ],
  fin: "Chacun goûte un coin de lettre. Même le capitaine. « Douce », dit-il. C'est de l'eau douce. « Il habite près d'une source, dit Mme Embellie. — Au fond de la mer », dit Tison. On se tait. On regarde les petites taches rondes. « C'est la pression », dit Maître Beaufixe. Il le dit moins fort que d'habitude.",
  acquis: "Tu sais ranger une empreinte salée, vérifier un mot de passe, et ne rien laisser deviner.",
  suite: "Cresson saute sur son lit. Il monte. Il met très longtemps à redescendre. « Encore ! » Sur la table, la fourchette du capitaine se soulève d'un côté, toute seule, comme si elle voulait dire quelque chose. 23 h 59. Demain, mille brasses."
};

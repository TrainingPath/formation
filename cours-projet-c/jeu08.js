/* Leçon 8 — « Le vingt et unième don », épisode 8 : le break oublié, un code n'est pas une phrase, un retour que personne n'écoute, valider_duree.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Terrible",
  decor: "don-valet",
  decorFin: "don-couloir",
  avant: "Neuf chances sur dix. Et Maître Paraphe, qui écrivit l'ancien programme, sait quelque chose qu'il ne dit pas.",
  debut: "Lundi. Sous la fenêtre, une nouvelle copie. « Quelle est la différence entre un dragon et une cheminée ? La cheminée, on la ramone. Le dragon, essaie. » Malice met 9/20 : <em>j'ai souri</em>. Puis elle lève les yeux. ELLE SERA TERRIBLE. Un valet qui passait fait demi-tour. Ils ont toujours fait demi-tour.",
  but: "Donner un nom à ce qui rate, et ne plus jamais le taire.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Page 8, un seul chiffre : 0. Pour l'ancien programme, 0 se dit DOUCE. Le Tableau dit TERRIBLE. Il manque quelque chose au bout de la première ligne. Et au bout des autres.",
      demande: "Quelle instruction manque ?",
      montre: ["switch (humeur) {", "    case DOUCE:    mot = \"douce\"; @", "    case VIVE:     mot = \"vive\";", "    case TERRIBLE: mot = \"terrible\";", "}", "printf(\"%s\\n\", mot);"],
      reponses: ["break;"],
      faux: [
        { t: "continue;", non: "Celle-là fait un tour de plus dans une boucle. Il n'y a pas de boucle." },
        { t: "return 0;", non: "Elle quitte le programme. Le Tableau resterait muet." },
        { t: "stop;", non: "C'est l'idée. Mais C ne connaît pas ce mot." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef enum { DOUCE, VIVE, TERRIBLE } Humeur;", "int main(void) {", "Humeur humeur = DOUCE;", "const char *mot = \"?\";", "@", "return 0;", "}"], sortie: "douce" },
      indices: [
        "Que fait un <code>switch</code>, une fois le bon cas trouvé ?",
        "Il continue tout droit. Il traverse les cas suivants, l'un après l'autre.",
        "Il faut lui dire d'en sortir. Le mot anglais veut dire « casser »."
      ],
      reussite: "Sans lui, on ne s'arrête pas : on tombe dans le cas d'après, puis dans le suivant. Elle était douce. Elle est tombée jusqu'en bas.",
      trouve: "Un <code>case</code> sans <code>break</code> tombe dans le suivant. Elle sera douce."
    },
    {
      type: "ecrire",
      recit: "À la boutique, un client demande le tapis volant pour zéro jour. « Juste pour voir. » Le service refuse : ERR_SAISIE. L'écran affiche ce qu'on lui a rendu, tel quel.",
      demande: "Que lit le client ? En chiffres.",
      montre: ["typedef enum {", "    OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB", "} Code;", "", "Code r = ERR_SAISIE;", "printf(\"%d\\n\", r);"],
      reponses: ["2"],
      faux: [
        { t: "3", non: "Tu comptes à partir de un. Lui, à partir de zéro." },
        { t: "0", non: "Zéro, c'est OK. S'il lisait cela, il partirait avec le tapis." },
        { t: "ERR_SAISIE", non: "Ce nom n'existe que dans le programme. À l'écran, il ne reste que son numéro." }
      ],
      preuve: { lang: "c", sortie: "2" },
      indices: [
        "Un enum donne un numéro à chaque nom.",
        "Le premier vaut zéro.",
        "Compte sur tes doigts, en commençant par le poing fermé."
      ],
      reussite: "« 2 ? dit le client. Deux quoi ? » Tout le château soupire. Le service rend un code, et c'est à l'écran d'en faire une phrase : <em>Saisie invalide.</em>",
      trouve: "Le service rend un <code>Code</code>. L'écran en fait une phrase."
    },
    {
      type: "toucher", code: true,
      recit: "Quelqu'un réserve une échelle. L'écran dit : Réservée. Il n'y a plus d'échelle depuis mardi. Dans le programme, une fonction l'a su. Elle l'a même dit.",
      demande: "Touche la ligne qui n'écoute pas la réponse.",
      choix: [
        { t: "Code r = OK;", non: "On part du bon pied. Il faudrait seulement que quelqu'un change d'avis, ensuite." },
        { t: "service_reserver(\"échelle\");", oui: true },
        { t: "if (r == OK) printf(\"Réservée.\\n\");", non: "Elle, elle vérifie. Mais on ne lui a rien dit de neuf." },
        { t: "else printf(\"%s\\n\", code_message(r));", non: "Elle attend son tour depuis le début. Il ne vient jamais." }
      ],
      preuve: { lang: "c", corrige: "r = service_reserver(\"échelle\");", dans: ["#include <stdio.h>", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "Code service_reserver(const char *quoi) { return quoi ? ERR_STOCK : ERR_SAISIE; }", "const char *code_message(Code c) { return c == ERR_STOCK ? \"Plus une seule.\" : \"?\"; }", "int main(void) {", "@", "}"], sortie: "Plus une seule." },
      indices: [
        "Quelqu'un pose une question. Que fait-on de la réponse ?",
        "Elle devrait finir dans <code>r</code>.",
        "Une ligne appelle le service, et ne range rien."
      ],
      reussite: "Elle a demandé, on lui a dit non, et elle est passée à la suite. C ne se plaint jamais. Derrière toi, Maître Paraphe est devenu tout gris.",
      trouve: "Une erreur qu'on n'écoute pas ne fait aucun bruit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On vérifie donc tout de suite, à l'entrée du service, avant de déranger la base. Une location dure d'un jour à trente. Le reste est refusé, et le refus porte un nom.",
      demande: "Écris valider_duree : elle reçoit jours, un entier, et rend un Code. Moins de 1 ou plus de 30 : ERR_SAISIE. Sinon : OK.",
      reponses: ["Code valider_duree(int jours) {\n    if (jours < 1 || jours > 30) return ERR_SAISIE;\n    return OK;\n}", "Code valider_duree(int jours) {\n    if (jours < 1 || jours > 30) {\n        return ERR_SAISIE;\n    }\n    return OK;\n}", "Code valider_duree(int jours) {\n    if (jours < 1 || jours > 30) return ERR_SAISIE;\n    else return OK;\n}", "Code valider_duree(int jours) {\n    if (jours < 1) return ERR_SAISIE;\n    if (jours > 30) return ERR_SAISIE;\n    return OK;\n}", "Code valider_duree(int jours) {\n    return jours < 1 || jours > 30 ? ERR_SAISIE : OK;\n}", "Code valider_duree(int jours) {\n    if (jours >= 1 && jours <= 30) return OK;\n    return ERR_SAISIE;\n}"],
      faux: [
        { t: "Code valider_duree(int jours) {\n    if (jours < 1 && jours > 30) return ERR_SAISIE;\n    return OK;\n}", non: "Plus petit que 1, <em>et</em> plus grand que 30 ? Personne n'est les deux à la fois. Tout passe." },
        { t: "Code valider_duree(int jours) {\n    if (jours < 1 || jours >= 30) return ERR_SAISIE;\n    return OK;\n}", non: "Trente jours, c'est permis. À trente et un, on refuse." },
        { t: "Code valider_duree(int jours) {\n    if (jours < 1 || jours > 30) printf(\"Saisie invalide\\n\");\n    return OK;\n}", non: "Tu l'affiches, et tu réponds que tout va bien. Le service ne parle pas aux gens : il rend un code." },
        { t: "Code valider_duree(int jours) {\n    if (jours < 1 || jours > 30) return -1;\n    return OK;\n}", non: "Moins un ? C'est une erreur sans nom. On vient justement de leur en donner." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef enum { OK, ERR_STOCK, ERR_SAISIE, ERR_DROIT, ERR_DB } Code;", "@", "int main(void) {", "    int essais[] = { 0, 1, 30, 31 };", "    for (int i = 0; i < 4; i++) printf(\"%d jours : %s\\n\", essais[i], valider_duree(essais[i]) == OK ? \"oui\" : valider_duree(essais[i]) == ERR_SAISIE ? \"refusé\" : \"?\");", "}"], sortie: "0 jours : refusé\n1 jours : oui\n30 jours : oui\n31 jours : refusé" },
      indices: [
        "Le type de la réponse d'abord : ce n'est pas <code>int</code>.",
        "Trop petit, ou trop grand : l'un des deux suffit pour refuser.",
        "Un <code>if</code> avec <code>||</code>, qui rend l'erreur. Et une dernière ligne, pour ceux qui restent."
      ],
      reussite: "Zéro jour : non. Trente et un : non. Et chacun sait pourquoi. « On dit simplement que ça n'a pas marché ? demande Tison. — C'est tout », dit Malice."
    }
  ],
  fin: "« Douce, dit Malice. — Je n'ai jamais dit le contraire, dit le roi. — Tu n'as jamais dit que c'était faux. » Dans le couloir, le valet revient sur ses pas. Il s'incline, de travers : il n'a pas l'habitude. « Bonjour, mademoiselle. — Bonjour », dit Malice. Elle le regarde partir comme on regarde un train.",
  acquis: "Tu sais nommer une erreur, la remonter, et l'écouter.",
  suite: "Le soir, on gratte à ta porte. C'est Maître Paraphe. « L'anc. progr. Le premier soir. J'ai vu qu… » Il regarde ses pieds. « Rien. B. nuit. » Il laisse tomber une feuille jaunie. En marge, de sa main : <em>à corriger demain</em>. L'encre a vingt et un ans."
};

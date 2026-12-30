/* Leçon 6 — « Le client d'en bas », épisode 6 : le jour qui trahit la règle, le tarif, un main qui rend toujours zéro, la règle à écrire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "Jusqu'à ce que ça s'arrête",
  decor: "bas-contrat",
  decorFin: "bas-nuit",
  avant: "Cresson, huit ans, et Gontran, tournesol, sont du voyage. La fuite, c'était l'arrosage.",
  debut: "Six cents brasses. Dehors, il fait nuit à dix heures du matin. Mme Embellie remplit le contrat. Parapluies : un. Jours : … Elle reprend la lettre. <em>Je ne sais pas combien de jours. Jusqu'à ce que ça s'arrête.</em> « Jusqu'à ce que <em>quoi</em> s'arrête ? » Elle retourne la feuille. Rien au dos.",
  but: "Écrire une règle, et l'essai qui la garde.",
  etapes: [
    {
      type: "ecrire",
      recit: "La règle de la boutique : à partir de trois jours, dix pour cent de moins. Tison l'a tapée, avec ses griffes. Il essaie un jour, c'est juste. Il essaie dix jours, c'est juste. « Voilà », dit-il.",
      demande: "Quel nombre de jours montre qu'il s'est trompé ? En chiffres.",
      montre: ["double service_tarif(const Parapluie *p, int jours) {", "    double t = p->prix_location * jours;", "    if (jours > 3) t *= 0.9;", "    return t;", "}"],
      reponses: ["3"],
      faux: [
        { t: "2", non: "Deux jours, pas de remise. La règle et le programme sont d'accord." },
        { t: "4", non: "Quatre jours, remise. D'accord aussi. Cherche l'endroit où ils se séparent." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef struct {", "    int id;", "    char nom[51];", "    double prix_achat;", "    double prix_location;", "    int stock_vente;", "    int stock_location;", "} Parapluie;", "@", "static double juste(const Parapluie *p, int jours) { double t = p->prix_location * jours; return jours >= 3 ? t * 0.9 : t; }", "int main(void) { Parapluie p = { .prix_location = 2.0 }; for (int j = 1; j <= 30; j++) if (service_tarif(&p, j) != juste(&p, j)) printf(\"%d\\n\", j); }"], sortie: "3" },
      indices: [
        "Relis la règle, puis la troisième ligne. Un signe les sépare.",
        "« À partir de » et « plus de » : ce n'est pas la même chose.",
        "Sur quel jour, exactement, sont-elles en désaccord ?"
      ],
      reussite: "Un seul jour sur trente. Une règle se trompe toujours au bord. C'est là qu'on l'essaie : juste avant, juste dessus, juste après.",
      trouve: "On essaie une règle à sa frontière : c'est là qu'elle se trompe."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison corrige, d'une griffe. <code>>=</code>. Le Grand-Pépin se loue deux écus par jour. Mme Embellie veut voir deux exemples, pour le contrat. Elle aime que les prix aient l'air de prix.",
      demande: "Qu'est-ce qui s'affiche, en deux lignes ?",
      montre: ["double service_tarif(const Parapluie *p, int jours) {", "    double t = p->prix_location * jours;", "    if (jours >= 3) t *= 0.9;", "    return t;", "}", "", "int main(void) {", "    Parapluie pepin = { .prix_location = 2.0 };", "    printf(\"%.2f\\n\", service_tarif(&pepin, 2));", "    printf(\"%.2f\\n\", service_tarif(&pepin, 4));", "}"],
      reponses: ["4.00\n7.20"],
      faux: [
        { t: "4.00\n8.00", non: "Quatre jours, c'est plus que trois. Il y a une remise." },
        { t: "3.60\n7.20", non: "Deux jours ne donnent droit à rien. Pas encore." },
        { t: "4\n7.2", non: "<code>%.2f</code> : deux chiffres après le point, même quand ce sont des zéros." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef struct {", "    int id;", "    char nom[51];", "    double prix_achat;", "    double prix_location;", "    int stock_vente;", "    int stock_location;", "} Parapluie;", "@"] },
      indices: [
        "Deux fois deux, d'abord. Pas de remise.",
        "Quatre fois deux, puis dix pour cent de moins.",
        "Et toujours deux chiffres après le point."
      ],
      reussite: "Quatre écus. Sept écus vingt. La fonction ne regarde ni la base, ni l'écran : mêmes jours, même prix, ici comme à terre. « Et pour <em>jusqu'à ce que ça s'arrête</em> ? » demande Tison.",
      trouve: "Le métier vit dans des fonctions pures : mêmes données, même réponse."
    },
    {
      type: "toucher", code: true,
      recit: "Plus tard, la règle se casse encore. L'essai le dit, en toutes lettres : raté. Et Tourteau, dans son sas, lève la pince verte. « Tu ne sais pas lire ? — Non, dit le crabe. Je regarde un nombre. »",
      demande: "Touche la ligne qui lui ment.",
      choix: [
        { t: "int ok = 0, ko = 0;", non: "Au départ, rien de réussi, rien de raté. C'est honnête." },
        { t: "CHECK(service_tarif(&pepin, 4) == 7.2);", non: "Celui-là crie, et il a raison. Encore faut-il qu'on l'entende." },
        { t: "printf(\"%d réussi, %d raté\\n\", ok, ko);", non: "Il dit la vérité. Mais Tourteau ne lit pas les phrases." },
        { t: "return 0;", oui: true }
      ],
      preuve: { lang: "c", corrige: "return ko == 0 ? 0 : 1;", dans: ["#include <stdio.h>", "typedef struct {", "    int id;", "    char nom[51];", "    double prix_achat;", "    double prix_location;", "    int stock_vente;", "    int stock_location;", "} Parapluie;", "#define CHECK(cond) do { if (cond) ok++; else { printf(\"FAIL: %s\\n\", #cond); ko++; } } while (0)", "static double service_tarif(const Parapluie *p, int jours) { return p->prix_location * jours; }", "static const Parapluie pepin = { .prix_location = 2.0 };", "static int essais(void) {", "@", "}", "int main(void) { printf(\"code %d\\n\", essais()); }"], sortie: "FAIL: service_tarif(&pepin, 4) == 7.2\n0 réussi, 1 raté\ncode 1" },
      indices: [
        "Il regarde un nombre. Lequel ?",
        "Celui que le programme rend en partant.",
        "Zéro veut dire « tout va bien ». Est-ce que tout va bien ?"
      ],
      reussite: "Elle rend zéro, quoi qu'il arrive. On écrit plutôt : <code>return ko == 0 ? 0 : 1;</code>. Pince rouge. « Merci », dit Tourteau. Il n'aime pas se tromper de pince.",
      trouve: "La CI lit le code de sortie : zéro si rien n'a raté, un sinon."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La prochaine fois que quelqu'un touchera au tarif, il le fera sous surveillance. Mais aujourd'hui, c'est toi qui l'écris, et personne ne regarde. Sauf Cresson. Sauf Gontran.",
      demande: "En deux lignes : dans <code>t</code>, le prix par jour de <code>p</code>, fois <code>jours</code> ; puis, à partir de trois jours, dix pour cent de moins.",
      montre: ["double service_tarif(const Parapluie *p, int jours) {", "    @", "    return t;", "}"],
      reponses: ["double t = p->prix_location * jours;\nif (jours >= 3) t *= 0.9;", "double t = p->prix_location * jours;\nif (jours >= 3) t = t * 0.9;", "double t = p->prix_location * jours;\nif (jours >= 3) { t *= 0.9; }", "double t = p->prix_location * jours;\nif (jours >= 3) { t = t * 0.9; }", "double t = jours * p->prix_location;\nif (jours >= 3) t *= 0.9;", "double t = jours * p->prix_location;\nif (jours >= 3) t = t * 0.9;", "double t = p->prix_location * jours;\nif (jours > 2) t *= 0.9;"],
      faux: [
        { t: "double t = p->prix_location * jours;\nif (jours > 3) t *= 0.9;", non: "Tison, sors de ce corps. « À partir de trois », c'est trois compris." },
        { t: "double t = p.prix_location * jours;\nif (jours >= 3) t *= 0.9;", non: "<code>p</code> est une adresse. Pour entrer dans la fiche, il faut une flèche." },
        { t: "double t = p->prix_location * jours;\nif (jours >= 3) t *= 0.1;", non: "Dix pour cent de moins, pas dix pour cent en tout. Mme Embellie s'assied." },
        { t: "double t = p->prix_location * jours;\nt *= 0.9;", non: "Et ceux qui louent pour un seul jour ? Ils n'ont rien demandé." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef struct {", "    int id;", "    char nom[51];", "    double prix_achat;", "    double prix_location;", "    int stock_vente;", "    int stock_location;", "} Parapluie;", "@", "int main(void) { Parapluie p = { .prix_location = 2.0 }; printf(\"%.2f %.2f %.2f\\n\", service_tarif(&p, 2), service_tarif(&p, 3), service_tarif(&p, 10)); }"], sortie: "4.00 5.40 18.00" },
      indices: [
        "<code>p</code> est une adresse : on lit ses champs avec une flèche.",
        "Dix pour cent de moins, il reste quatre-vingt-dix pour cent.",
        "Et trois jours tout juste y ont droit : plus grand <em>ou égal</em>."
      ],
      reussite: "Pince verte. Une règle, un essai, et l'on n'en parle plus. Mme Embellie recopie les prix au propre. À la ligne « jours », elle pose son stylo."
    }
  ],
  fin: "La machine veut un nombre. Elle refuse le point d'interrogation. Alors, au crayon, dans la marge, Mme Embellie écrit : <em>jusqu'à ce que ça s'arrête</em>. « Et si ça ne s'arrête jamais ? » demande le capitaine. « Tout s'arrête, capitaine. Même le beau temps. » Maître Beaufixe se redresse, très vexé. « Pas le mien. »",
  acquis: "Tu sais écrire une règle avec son essai, et faire entendre un essai qui rate.",
  suite: "23 h 40. La baleine passe contre le hublot. Elle bâille. Sa gueule est grande comme une grange, et, tout au fond, quelque chose brille et tinte. On dirait du verre. « Elle a mangé un café », dit Tison. Le capitaine prend son crayon, hésite, et ne note rien."
};

/* Leçon 4 — « Le vingt et unième don », épisode 4 : une struct copiée, char debut[11], char prenom[4] qui coupe, le type Location.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le vingt et unième don",
  titre: "Mal",
  decor: "don-fiches",
  decorFin: "don-malice",
  avant: "La fin du troisième don a été coupée dans la base. <em>Elle tombera…</em> La suite n'est écrite nulle part.",
  debut: "Page 4. Le Tableau dit : ELLE S'APPELLE MAL. Au baptême, c'est la quatrième marraine qui a donné le prénom. Le roi l'a lu là-haut, comme tout le monde. « J'ai pleuré, dit-il. Mais c'était affiché. » Depuis, au château, on évite certaines phrases. « Pas mal », par exemple. Ou : « Où avez-vous mal ? »",
  but: "Donner à chaque chose une fiche, et à chaque fiche assez de place.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Un meuble, ce sont des renseignements qui ne se quittent pas : tu en fais une seule fiche. Puis une fonction, pour en retirer un du stock. Tu l'essaies sur le lustre. Il y en a trois.",
      demande: "Qu'affiche ce programme ?",
      montre: ["void sortir(Meuble m) { m.stock--; }", "", "int main(void) {", "    Meuble lustre = { \"Lustre\", 3 };", "    sortir(lustre);", "    printf(\"%d\\n\", lustre.stock);", "}"],
      reponses: ["3"],
      faux: [
        { t: "2", non: "Elle a bien retiré un lustre. Mais de sa copie à elle. Le tien n'a pas bougé." },
        { t: "0", non: "Elle n'en sort qu'un à la fois. Et encore : de quelle fiche ?" }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "typedef struct { char nom[101]; int stock; } Meuble;", "@"] },
      indices: [
        "Que reçoit <code>sortir</code> : le lustre, ou autre chose ?",
        "Regarde bien le type de <code>m</code>. Il n'a pas d'étoile.",
        "En C, ce qu'on donne à une fonction est recopié."
      ],
      reussite: "Trois, toujours. Elle a rayé une photocopie. Donne-lui l'adresse, <code>Meuble *m</code>, et c'est le vrai lustre qui s'en va.",
      trouve: "Une struct donnée telle quelle est recopiée. Avec <code>Meuble *</code>, c'est la vraie."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La fiche d'une location garde aussi la date. Le lustre est sorti le 2027-09-04 : c'est ainsi que la base écrit les jours. En C, ce sera du texte, une case par signe.",
      demande: "Combien de cases faut-il, au plus juste ? En chiffres.",
      montre: ["char debut[@];", "snprintf(debut, sizeof(debut), \"%s\", \"2027-09-04\");", "printf(\"%s\\n\", debut);"],
      reponses: ["11"],
      faux: [
        { t: "10", non: "Dix signes, oui. Et où mets-tu celui qu'on ne voit pas, qui dit que c'est fini ?" },
        { t: "8", non: "Les tirets prennent une case, eux aussi." },
        { t: "12", non: "Une de trop. Au plus juste.", marche: true }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "int main(void) {", "@", "}"], sortie: "2027-09-04" },
      indices: [
        "Compte tout ce qui se voit, tirets compris.",
        "Puis pense à ce qui ne se voit pas.",
        "Un texte, en C, finit toujours par le même petit signe."
      ],
      reussite: "Dix que l'on voit, et une que l'on ne voit pas : <code>'\\0'</code>. Il ne se prononce pas. Il dit seulement : c'est fini, vous pouvez vous arrêter là.",
      trouve: "Un texte de dix signes tient dans onze cases : la dernière est pour <code>'\\0'</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tu ouvres l'ancienne fiche de la princesse. « 4 cases, c'est bcp, dit Maître Paraphe, le vieux scribe. Papier cher. » Dans la base, à la page 4, il y a un prénom de six lettres.",
      demande: "Qu'affiche l'ancien programme ?",
      montre: ["char prenom[4];", "snprintf(prenom, sizeof(prenom), \"%s\", \"Malice\");", "printf(\"%s\\n\", prenom);"],
      reponses: ["Mal"],
      faux: [
        { t: "Malice", non: "Il y a quatre cases. Il en faudrait sept." },
        { t: "Mali", non: "Quatre cases, oui. Mais la dernière est déjà prise. Par qui ?" }
      ],
      preuve: { lang: "c" },
      indices: [
        "Quatre cases. Qui les occupe ?",
        "La dernière est toujours pour le même.",
        "Il reste donc trois lettres."
      ],
      reussite: "Tu relis l'écran. Tu relis la page. Plus personne ne respire. Trois lettres, et un signe qu'on ne voit pas. Elle ne s'est jamais appelée Mal.",
      trouve: "<code>snprintf</code> ne déborde pas : il coupe. Elle s'appelle Malice."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu refais toutes les fiches, avec de la place. La dernière, c'est celle des locations. Chaque colonne de la base a son champ, dans le même ordre.",
      demande: "Avec typedef, définis le type Location : id, meuble_id et jours, trois entiers ; total, un double ; debut, onze signes.",
      reponses: ["typedef struct {\n    int id;\n    int meuble_id;\n    int jours;\n    double total;\n    char debut[11];\n} Location;", "typedef struct {\n    int id, meuble_id, jours;\n    double total;\n    char debut[11];\n} Location;", "typedef struct Location {\n    int id;\n    int meuble_id;\n    int jours;\n    double total;\n    char debut[11];\n} Location;"],
      faux: [
        { t: "struct Location {\n    int id;\n    int meuble_id;\n    int jours;\n    double total;\n    char debut[11];\n};", non: "Le type existe, mais il s'appelle <code>struct Location</code>, en deux mots. Il manque celui qui lui donne un nom court." },
        { t: "typedef struct {\n    int id;\n    int meuble_id;\n    int jours;\n    double total;\n    char debut;\n} Location;", non: "Une seule case, pour une date ? On n'y mettrait que le 2 de 2027." },
        { t: "typedef struct {\n    int id;\n    int meuble_id;\n    int jours;\n    double total;\n    char debut[11];\n};", non: "Tu décris une fiche, et tu ne lui donnes pas de nom. Il vient après l'accolade." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "@", "int main(void) {", "    Location l = { 1, 7, 3, 13.5, \"2027-11-04\" };", "    printf(\"location %d : meuble %d, %d jours, %.2f écus, le %s\\n\", l.id, l.meuble_id, l.jours, l.total, l.debut);", "}"], sortie: "location 1 : meuble 7, 3 jours, 13.50 écus, le 2027-11-04" },
      indices: [
        "Deux mots au début, une accolade, les cinq champs, une accolade.",
        "Chaque champ : son type, son nom, un point-virgule. Pour la date, des crochets.",
        "Le nom du type vient tout à la fin, juste avant le dernier point-virgule."
      ],
      reussite: "Cinq champs, un seul paquet. Il passera de la base au service, du service à l'écran, sans rien perdre en route. Pas même une lettre."
    }
  ],
  fin: "Clac, clac, clac. ELLE S'APPELLE MALICE. Les trois derniers volets n'avaient jamais servi : ils grincent. Le roi se laisse glisser contre le mur. « C'était affiché », répète-t-il. Elle, elle ne dit rien. Puis, tout doucement, comme on essaie une chaussure : « Bonjour. Je m'appelle Malice. »",
  acquis: "Tu sais décrire une chose par une fiche, et lui laisser la place du signe qu'on ne voit pas.",
  suite: "« Maître Paraphe, dis-tu. Quatre cases, c'était votre idée ? » Le scribe ramasse ses plumes, très vite. « Pas le tps. Bsr. » Il abrège tout, même quand il parle. Malice regarde le Tableau. Les seize lignes d'en dessous. « Et s'il en manquait ailleurs ? » dit-elle."
};

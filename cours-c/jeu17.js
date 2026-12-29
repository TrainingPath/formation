/* Leçon 17 — « Le Casse à l'envers », épisode 17 : enum, enum et switch, union, typedef enum.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "Les codes dans la marge",
  decor: "tas",
  avant: "Le registre dit que la bille n'a pas été volée. Le dragon l'avait prêtée. Et sa voix vient de s'arrêter au milieu d'un nombre.",
  debut: "Personne ne respire. « … quatre mille cent un », reprend la voix. Ouf. Flèche tourne les pages, très vite. « Dans la marge, il y a des chiffres. Zéro, un, deux, trois. Si l'on savait ce qu'ils veulent dire, on saurait ce qu'il attend. »",
  but: "Déchiffre les codes du dragon.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "La clé du code est à la dernière page : une liste de noms, et c'est tout. Le C les numérote tout seul, dans l'ordre. En face de la bille, dans la marge, il y a un 1.",
      demande: "Qu'affiche ce programme ?",
      montre: ["enum Etat { ICI, PRETE, RENDU, PERDU };", "", "int main(void) {", "    enum Etat bille = PRETE;", "    printf(\"%d\\n\", bille);", "    printf(\"%d\\n\", PERDU);", "    return 0;", "}"],
      reponses: ["1\n3"],
      faux: [
        { t: "2\n4", non: "Le premier de la liste porte le numéro zéro." },
        { t: "PRETE\nPERDU", non: "Le nom, c'est pour nous. Dessous, c'est un entier, et <code>%d</code> l'affiche." },
        { t: "0\n3", non: "Zéro, c'est <code>ICI</code>. Et la bille n'est pas ici." }
      ],
      preuve: { lang: "c" },
      indices: [
        "La numérotation est automatique.",
        "Elle commence à zéro, comme tout, ici.",
        "Compte le rang de chacun des deux noms."
      ],
      reussite: "Un : prêtée. Pas perdue. Et Flèche relit la liste, deux fois, dans les deux sens. « Il n'y a pas de mot pour <em>volé</em> », dit-il.",
      trouve: "<code>enum</code> donne des noms à des entiers : 0, 1, 2…"
    },
    {
      type: "toucher", code: true,
      recit: "Sous la liste, une consigne pour chaque cas. Pour ce qui est perdu, on a cherché. Pour ce qui est rendu, on a fêté. Et pour ce qui est prêté ? La ligne est usée à force d'être relue.",
      demande: "Quelle ligne remplit le trou ?",
      montre: ["enum Etat { ICI, PRETE, RENDU, PERDU };", "", "void consigne(enum Etat e) {", "    switch (e) {", "        @", "        case PERDU: printf(\"chercher\\n\"); break;", "        default:    printf(\"tout va bien\\n\");", "    }", "}"],
      choix: [
        { t: "case \"PRETE\": printf(\"attendre\\n\"); break;", non: "Pas de guillemets : ce n'est pas un texte, c'est le nom d'un entier." },
        { t: "case PRETE: printf(\"attendre\\n\"); break;", oui: true },
        { t: "case PRETE: printf(\"attendre\\n\");", non: "Et après avoir attendu, il chercherait. Il manque le mot qui arrête la chute." },
        { t: "if (PRETE) printf(\"attendre\\n\");", non: "Dans un <code>switch</code>, chaque possibilité commence par le même mot. Pas celui-là." }
      ],
      preuve: { lang: "c", sortie: "attendre\nchercher\ntout va bien", dans: ["@", "int main(void) {", "    consigne(PRETE);", "    consigne(PERDU);", "    consigne(ICI);", "    return 0;", "}"] },
      indices: [
        "Un cas, un nom, deux points.",
        "Le nom s'écrit comme dans la liste, sans rien autour.",
        "Et la ligne se termine par le mot qui fait sortir."
      ],
      reussite: "« <em>Attendre.</em> » Il n'y a rien d'autre. Soixante ans qu'il applique la consigne.",
      trouve: "Un <code>enum</code> et un <code>switch</code> : un cas par nom."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le Tas est plein à craquer. Certaines places portent <em>deux</em> étiquettes, pour un seul objet à la fois : si l'on pose le second, on écrase le premier. Un soir de fatigue, la griffe s'est trompée.",
      demande: "Qu'affiche ce programme ?",
      montre: ["union Place {", "    int boutons;", "    int billes;", "};", "", "int main(void) {", "    union Place p;", "    p.boutons = 5;", "    p.billes = 8;", "    printf(\"%d\\n\", p.boutons);", "    return 0;", "}"],
      reponses: ["8"],
      faux: [
        { t: "5", non: "Dans une <code>struct</code>, oui. Ici, les deux noms désignent la même place." },
        { t: "13", non: "On n'ajoute pas : le second a pris la place du premier." },
        { t: "0", non: "La place n'est pas vide. Il y a ce qu'on y a posé en dernier." }
      ],
      preuve: { lang: "c" },
      indices: [
        "Une seule place, deux noms pour l'appeler.",
        "On y range 5, puis on y range autre chose.",
        "Lire l'un ou l'autre nom revient au même."
      ],
      reussite: "Cinq boutons écrasés par huit billes. Dans la marge, une petite note, l'encre un peu diluée : « Pardon. »",
      trouve: "<code>struct</code> : l'un <em>et</em> l'autre. <code>union</code> : l'un <em>ou</em> l'autre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Flèche sort une ardoise. « Il nous faut un code à nous. Pour <em>lui</em>. » Il désigne la montagne, du menton. « Trois états. Que tout le monde puisse lire l'ardoise en courant. »",
      demande: "Avec <code>typedef</code>, définis l'énumération <code>Dragon</code> : <code>DORT</code>, <code>REMUE</code>, <code>REVEILLE</code>, dans cet ordre.",
      reponses: [
        "typedef enum { DORT, REMUE, REVEILLE } Dragon;",
        "typedef enum Dragon { DORT, REMUE, REVEILLE } Dragon;",
        "typedef enum { DORT = 0, REMUE = 1, REVEILLE = 2 } Dragon;"
      ],
      faux: [
        { t: "enum Dragon { DORT, REMUE, REVEILLE };", non: "Il faudrait répéter <code>enum</code> à chaque fois. En courant, c'est long." },
        { t: "typedef enum { \"DORT\", \"REMUE\", \"REVEILLE\" } Dragon;", non: "Des noms, pas des textes : enlève les guillemets." },
        { t: "typedef enum { DORT; REMUE; REVEILLE } Dragon;", non: "Ce ne sont pas des champs : on sépare avec des virgules." },
        { t: "typedef struct { DORT, REMUE, REVEILLE } Dragon;", non: "Une <code>struct</code> range des choses ensemble. Ici, c'est l'une ou l'autre des trois." },
        { t: "typedef Dragon { DORT, REMUE, REVEILLE };", non: "Il manque le mot qui annonce une liste de noms, et <code>Dragon</code> se met à la fin." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "0 1 2", dans: ["@", "int main(void) {", "    Dragon d = REVEILLE;", "    printf(\"%d %d %d\\n\", DORT, REMUE, d);", "    return 0;", "}"] },
      indices: [
        "Le mot qui donne un surnom vient en premier, puis celui de l'énumération.",
        "Entre accolades : trois noms, séparés par des virgules.",
        "Après l'accolade, le surnom, et un point-virgule."
      ],
      reussite: "« Et là, on en est où ? » demande Tison. Flèche regarde la montagne. Puis l'ardoise. « Un », dit-il."
    }
  ],
  fin: "Maraude passe un doigt sur la marge. « Pas de mot pour <em>volé</em>, dit-elle. — Il n'en a peut-être jamais eu besoin, répond Flèche. Personne ne l'a jamais volé, madame. Il y a seulement des choses qui ne sont pas <em>encore</em> revenues. »",
  acquis: "Tu sais donner des noms à tes nombres, et faire un cas pour chacun.",
  suite: "À la dernière page, une liste. Très longue, recopiée chaque soir. Elle est triée, cela se voit. Mais par quoi ? Ni par nom, ni par poids, ni par prix. Tison cherche la bille. Il n'a pas à chercher longtemps : elle est tout en haut."
};

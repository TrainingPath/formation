/* Leçon 11 — « Le Casse à l'envers », épisode 11 : un tableau est une adresse, p++, la taille à part, const.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "La galerie des Pendules",
  decor: "enfilade-concierge",
  avant: "L'équipe de Maraude sait où aller : tout au bout de l'Enfilade. Mais des pantoufles la suivent.",
  debut: "Segmonde fait sa ronde. Devant vous, la galerie des Pendules. L'Enfilade est si longue qu'il n'y est pas la même heure d'un bout à l'autre : il faut une pendule par aile. « On ne court pas, souffle Maraude. On réfléchit. Qu'est-ce qui arrête Segmonde ? » Flèche lève un doigt. « Sa soupe. À onze heures. »",
  but: "Fais faire demi-tour à Segmonde.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Flèche passe un doigt le long des cadrans. Le nom de la rangée, c'est l'adresse de la première pendule. Un pas, et c'est la suivante. Regarder plus loin, en revanche, ce n'est pas avancer.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int heures[4] = {7, 8, 9, 10};", "int *p = heures;", "p++;", "printf(\"%d\\n\", *p);", "printf(\"%d\\n\", *(p + 2));", "printf(\"%d\\n\", *p);"],
      reponses: ["8\n10\n8"],
      faux: [
        { t: "8\n10\n10", non: "<code>p + 2</code> regarde deux pendules plus loin. Mais <code>p</code>, lui, n'a pas bougé." },
        { t: "7\n9\n7", non: "Le <code>p++</code> a déjà fait un pas avant le premier affichage." },
        { t: "8\n9\n8", non: "De la deuxième pendule, deux pas plus loin : c'est la quatrième." }
      ],
      preuve: { lang: "c" },
      indices: [
        "Au départ, le doigt est sur la première pendule.",
        "<code>p++</code> l'avance d'une case. <code>p + 2</code> ne fait que regarder.",
        "Le doigt reste donc sur la deuxième pendule jusqu'à la fin."
      ],
      reussite: "Huit, dix, et de nouveau huit. La quatrième pendule est celle de la loge. Il est dix heures, chez Segmonde. Les pantoufles se rapprochent.",
      trouve: "Le nom d'un tableau, c'est l'adresse de sa première case."
    },
    {
      type: "toucher", code: true,
      recit: "« Avancez-les, dit Maraude. — Impossible, dit Flèche. Un groom <em>lit</em> l'heure. Il n'y touche pas. C'est dans mon contrat. » Il le montre : un seul mot, écrit devant le tableau.",
      demande: "Quelle ligne le compilateur refuse-t-il ?",
      choix: [
        { t: "int premiere(const int t[]) { return t[0]; }", non: "Elle promet de ne pas toucher, et elle ne fait que lire. Contrat respecté." },
        { t: "int derniere(const int t[], int n) { return t[n - 1]; }", non: "Elle lit la dernière case, et rien d'autre." },
        { t: "void avancer(const int t[]) { t[0] = 11; }", oui: true },
        { t: "void reculer(int t[]) { t[0] = 9; }", non: "Celle-là n'a rien promis : elle a le droit." }
      ],
      preuve: { lang: "c", refuse: true, dans: ["@", "int main(void) { return 0; }"] },
      indices: [
        "Trois de ces fonctions ont signé le même contrat.",
        "Le mot du contrat veut dire « on n'y change rien ».",
        "Cherche celle qui a signé, et qui écrit quand même."
      ],
      reussite: "« Vous voyez ? dit Flèche. Le château lui-même refuserait. » Maraude hoche la tête. Elle, elle n'a jamais signé quoi que ce soit.",
      trouve: "<code>const</code> devant un tableau : promis, on ne fait que lire."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Une rangée ne se copie pas : la fonction reçoit l'adresse, et travaille sur les vraies pendules. Mais elle ne peut pas deviner combien il y en a. Il faut le lui dire. Tison le lui dit. Trop vite.",
      demande: "Qu'affiche ce programme ?",
      montre: ["void regler(int t[], int n) {", "    for (int i = 0; i < n; i++) t[i] = 11;", "}", "", "int main(void) {", "    int heures[4] = {7, 8, 9, 10};", "    regler(heures, 2);", "    printf(\"%d %d %d %d\\n\", heures[0], heures[1], heures[2], heures[3]);", "    return 0;", "}"],
      reponses: ["11 11 9 10"],
      faux: [
        { t: "7 8 9 10", non: "Un entier, on en reçoit une copie. Une rangée, on en reçoit l'<em>adresse</em> : ce sont les vraies." },
        { t: "11 11 11 11", non: "Combien Tison a-t-il dit qu'il y en avait ?" },
        { t: "11 11 11 10", non: "Deux pendules : la case 0 et la case 1." }
      ],
      preuve: { lang: "c" },
      indices: [
        "La fonction change le vrai tableau.",
        "Elle s'arrête au nombre qu'on lui a donné.",
        "Ce nombre est entre les parenthèses, à côté de <code>heures</code>."
      ],
      reussite: "Deux pendules sur quatre, et pas celle de la loge. « Et deux fois la même heure, gémit Flèche, ça se <em>voit</em>. » Les pantoufles ont atteint le tournant.",
      trouve: "La fonction reçoit le vrai tableau, mais pas sa taille : on la donne à part."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il faut les avancer toutes, d'une heure chacune. Personne ne remarquera rien. Sauf une trolle, à qui il sera brusquement onze heures.",
      demande: "Écris la fonction <code>avancer</code> : elle reçoit un tableau d'entiers <code>t</code> et sa taille <code>n</code>, et ajoute 1 à chaque case.",
      reponses: [
        "void avancer(int t[], int n) {\n    for (int i = 0; i < n; i++) {\n        t[i] = t[i] + 1;\n    }\n}",
        "void avancer(int t[], int n) {\n    for (int i = 0; i < n; i++) {\n        t[i] += 1;\n    }\n}",
        "void avancer(int t[], int n) {\n    for (int i = 0; i < n; i++) {\n        t[i]++;\n    }\n}",
        "void avancer(int t[], int n) {\n    for (int i = 0; i < n; i++) t[i] = t[i] + 1;\n}",
        "void avancer(int t[], int n) {\n    for (int i = 0; i < n; i++) t[i] += 1;\n}",
        "void avancer(int t[], int n) {\n    for (int i = 0; i < n; i++) t[i]++;\n}",
        "void avancer(int *t, int n) {\n    for (int i = 0; i < n; i++) {\n        t[i] = t[i] + 1;\n    }\n}",
        "void avancer(int *t, int n) {\n    for (int i = 0; i < n; i++) {\n        t[i] += 1;\n    }\n}",
        "void avancer(int *t, int n) {\n    for (int i = 0; i < n; i++) {\n        t[i]++;\n    }\n}",
        "void avancer(int *t, int n) {\n    for (int i = 0; i < n; i++) t[i] = t[i] + 1;\n}",
        "void avancer(int *t, int n) {\n    for (int i = 0; i < n; i++) t[i] += 1;\n}",
        "void avancer(int *t, int n) {\n    for (int i = 0; i < n; i++) t[i]++;\n}"
      ],
      faux: [
        { t: "void avancer(int t[], int n) {\n    for (int i = 0; i < n; i++) {\n        t++;\n    }\n}", non: "Tu fais avancer ton doigt, pas les aiguilles." },
        { t: "void avancer(int t[]) {\n    for (int i = 0; i < sizeof(t) / sizeof(t[0]); i++) {\n        t[i]++;\n    }\n}", non: "Dans une fonction, <code>t</code> n'est plus qu'une adresse : <code>sizeof</code> mesure l'adresse, pas la rangée. Il faut recevoir la taille." },
        { t: "void avancer(const int t[], int n) {\n    for (int i = 0; i < n; i++) {\n        t[i]++;\n    }\n}", non: "Tu viens de signer le contrat de Flèche. Tu n'as plus le droit d'y toucher." },
        { t: "void avancer(int t[], int n) {\n    for (int i = 0; i <= n; i++) {\n        t[i]++;\n    }\n}", non: "Une pendule de trop : tu avances celle du voisin." },
        { t: "void avancer(int t, int n) {\n    for (int i = 0; i < n; i++) {\n        t++;\n    }\n}", non: "Là, tu reçois un simple nombre. Pour une rangée, il faut des crochets, ou une étoile." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "8 9 10 11", dans: ["@", "int main(void) {", "    int heures[4] = {7, 8, 9, 10};", "    avancer(heures, 4);", "    printf(\"%d %d %d %d\\n\", heures[0], heures[1], heures[2], heures[3]);", "    return 0;", "}"] },
      indices: [
        "Elle ne rend rien, et elle reçoit deux choses : la rangée, et combien il y en a.",
        "Dans le corps, une boucle qui passe devant chaque case, de zéro à la dernière.",
        "À chaque tour, la case numéro <code>i</code> gagne une heure."
      ],
      reussite: "Toutes les aiguilles sautent d'une heure, dans un seul « clong ». Derrière vous, les pantoufles s'arrêtent net."
    }
  ],
  fin: "« Ma soupe », dit une voix de trolle. Les pantoufles font demi-tour. Puis, sans se retourner, à personne en particulier : « Dans l'escalier, la troisième marche grince. » Flèche en laisse tomber ses papiers. « Elle ne parle <em>jamais</em> toute seule », murmure-t-il.",
  acquis: "Tu sais marcher dans un tableau, et confier une rangée entière à une fonction.",
  suite: "Vous sautez la troisième marche. L'escalier descend dans une chaleur de four à pain. En bas, quelque chose respire, grand comme une église. Et ce qui brille, là-dessous, ce n'est pas de l'or. « Des <em>cuillères</em> ? » dit Tison."
};

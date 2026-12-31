/* Leçon 5 — « Escarbille et Escarbille », épisode 5 : tableaux C, arithmétique de pointeurs, bornes, taille en paramètre.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "Au Double Exact",
  decor: "double-exact",
  avant: "Dehors, les deux Escarbille sont deux. Dedans, on ne sait pas. L'une d'elles porte un tampon : « Au Double Exact ».",
  debut: "Une boutique toute en longueur. Des étagères, et sur les étagères, tout deux fois : deux vases, deux horloges, deux chats empaillés qui ferment l'œil en même temps. Pas de vendeur. Une pancarte : « <em>Servez-vous. Comptez à partir de zéro.</em> » Tison a déjà la patte tendue.",
  but: "Fais le tour des étagères sans rien casser.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Une étagère, c'est une rangée. Son nom désigne sa première place, comme un doigt posé tout au bout. On peut avancer le doigt. L'étagère, elle, ne bouge pas.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int prix[4] = {3, 8, 5, 2};", "int* p = prix;", "p++;", "std::cout << *p << \" \" << *(p + 1) << \" \" << prix[0] << \"\\n\";"],
      reponses: ["8 5 3"],
      faux: [
        { t: "3 8 3", non: "Le doigt a avancé d'une place avant qu'on regarde." },
        { t: "8 9 3", non: "<code>*(p + 1)</code> regarde la place d'après. Ce n'est pas « la valeur, plus un »." },
        { t: "8 5 8", non: "<code>prix[0]</code> est toujours la première place de l'étagère." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Au départ, le doigt est sur le 3.",
        "<code>p++</code> l'avance d'une place, pas d'un.",
        "La place suivante, puis la première de l'étagère."
      ],
      reussite: "Huit, cinq, trois. Tout est à moitié prix, et tout est en double. Tison achète deux fois la même carte postale.",
      trouve: "Le nom d'un tableau désigne sa première case ; <code>p + 1</code>, la suivante."
    },
    {
      type: "toucher", code: true,
      recit: "« Comptez à partir de zéro », dit la pancarte. Tison a compté à partir de un. Il tend la patte vers la troisième place, et rencontre du vide.",
      demande: "À quelle ligne le programme tombe-t-il ?",
      choix: [
        { t: "int vases[3] = {4, 7, 9};", non: "Trois vases : les places 0, 1 et 2." },
        { t: "int* p = vases;", non: "Le doigt sur le premier." },
        { t: "std::cout << *(p + 2) << \"\\n\";", non: "Deux places plus loin : c'est le dernier vase." },
        { t: "std::cout << vases[3] << \"\\n\";", oui: true },
        { t: "std::cout << vases[0] << \"\\n\";", non: "Le premier. Il n'a jamais fait tomber personne." }
      ],
      preuve: { lang: "cpp", sortie: "9", exception: "out of bounds" },
      indices: [
        "Trois places : quels sont leurs numéros ?",
        "La dernière porte le numéro 2.",
        "Cherche le numéro qui n'existe pas."
      ],
      reussite: "Il se rattrape à un vase. Le vase se fend, de haut en bas. « Ce n'est rien, dit-il, il y en a un autre. » L'autre est fendu aussi. Au même endroit.",
      trouve: "Un tableau de 3 s'arrête à la case 2. Personne ne prévient."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut faire l'inventaire des dégâts. Quand on confie une étagère à quelqu'un, il ne reçoit qu'un doigt sur le premier objet. Il ne sait pas où elle finit. On le lui dit, à part.",
      demande: "Jusqu'où aller, sans dépasser ?",
      montre: ["int somme(const int* t, int n) {", "    int s = 0;", "    for (int i = 0; @; i++) s += t[i];", "    return s;", "}"],
      choix: [
        { t: "i <= n", non: "Une place de trop. Tu comptes la boutique du voisin." },
        { t: "i < n", oui: true },
        { t: "i < 8", non: "Et si l'étagère n'en a que trois ? On te l'a dit, à part." },
        { t: "i != n + 1", non: "Encore une de trop, mais écrite plus compliqué." }
      ],
      preuve: { lang: "cpp", sortie: "20", dans: ["@", "int main() {", "    int* t = new int[3]{4, 7, 9};", "    std::cout << somme(t, 3) << \"\\n\";", "    delete[] t;", "    return 0;", "}"] },
      indices: [
        "<code>n</code> est le nombre d'objets.",
        "Le dernier numéro est donc <code>n - 1</code>.",
        "Strictement plus petit que <code>n</code>."
      ],
      reussite: "Vingt objets fendus. Dix coups, vingt fentes. Tenaille passe le doigt dans la fissure d'un vase, puis de l'autre. « <em>C'est le même vide</em> », dit-il.",
      trouve: "Une fonction reçoit l'adresse du tableau, et sa taille à part."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Des pas, au fond. Quelqu'un vient. Vite, le total de ce que vous devez : on parcourt l'étagère, du premier au dernier, en ajoutant chaque prix.",
      demande: "Écris la boucle qui ajoute à <code>total</code> les <code>n</code> cases désignées par <code>p</code>, avec un compteur <code>i</code>.",
      montre: ["int total = 0;", "@", "std::cout << total << \"\\n\";"],
      reponses: [
        "for (int i = 0; i < n; i++) {\n    total += p[i];\n}", "for (int i = 0; i < n; i++) total += p[i];",
        "for (int i = 0; i < n; i++) {\n    total += *(p + i);\n}", "for (int i = 0; i < n; i++) total += *(p + i);",
        "for (int i = 0; i < n; i++) {\n    total = total + p[i];\n}"
      ],
      faux: [
        { t: "for (int i = 0; i < n; i++) {\n    total += *p;\n}", non: "Toujours le premier prix, <code>n</code> fois. Le doigt n'avance pas." },
        { t: "for (int i = 0; i < n; i++) {\n    total += p;\n}", non: "Tu ajoutes un endroit. On veut ce qu'il y a dessus." },
        { t: "for (int i = 1; i <= n; i++) {\n    total += p[i];\n}", non: "« Comptez à partir de zéro. » Tu oublies le premier, et tu sors de l'étagère." },
        { t: "for (int i = 0; i < n; i++) {\n    total += *p + i;\n}", non: "Sans parenthèses, tu ajoutes <code>i</code> au premier prix. Il faut avancer d'abord, regarder ensuite." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "17", dans: ["int prix[4] = {3, 8, 5, 1};", "const int* p = prix;", "int n = 4;", "@"] },
      indices: [
        "Une boucle de zéro jusqu'avant <code>n</code>.",
        "Un pointeur s'utilise avec des crochets, comme un tableau.",
        "Dans le corps : le total gagne la case numéro <code>i</code>."
      ],
      reussite: "Dix-sept. Tu poses les pièces sur le comptoir. Les pièces, elles, ne sont pas en double. Une main blanche les ramasse."
    }
  ],
  fin: "La main sort d'une manche en papier. Tout l'homme est en papier, d'ailleurs, ou presque : un papier très fin, à travers lequel on voit les étagères. « Maître Décalque, copiste, dit-il. Vous cherchez un double ? » Il aperçoit les deux Escarbille. Son sourire s'élargit. « Ah ! Mes clientes. »",
  acquis: "Tu sais parcourir un tableau du bout du doigt, sans en sortir.",
  suite: "« <em>Vos</em> clientes ? » répète Tenaille. Elles sont devenues écarlates, d'un seul coup, et à la même seconde. Sur le comptoir, il y a un contrat. Écrit très, très petit. Tout en bas, un mot revient trois fois : « conforme »."
};

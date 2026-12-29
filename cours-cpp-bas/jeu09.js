/* Leçon 9 — « Escarbille et Escarbille », épisode 9 : new, delete, use-after-free, mauvais outil.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "Forger, refondre",
  decor: "forge-double",
  avant: "Un seul cœur pour deux dragonnes. Tenaille veut en forger un second. Mais le métal n'est que prêté.",
  debut: "« <code>new</code>, et le métal vient. <code>delete</code>, et il retourne à la montagne, dit Tenaille. Entre les deux, il est à vous. Personne ne le reprendra à votre place, personne ne vous préviendra si vous oubliez. » Sous vos pieds, la montagne fait un petit bruit de gorge, comme pour approuver.",
  but: "Forge un premier essai, sans rien devoir à la montagne.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Premier essai : un cœur de la taille d'une noix. On le désigne d'un doigt, puis d'un second. Mais on n'a forgé qu'<em>une</em> fois.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int* a = new int(72);", "int* b = a;", "*b = 90;", "std::cout << *a << \"\\n\";", "delete a;"],
      reponses: ["90"],
      faux: [
        { t: "72", non: "<code>b</code> désigne le même morceau de métal que <code>a</code>." },
        { t: "72\n90", non: "On n'affiche qu'une fois." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Combien de <code>new</code> ? Un seul.",
        "<code>b = a</code> recopie l'adresse, pas le métal.",
        "Changer l'un, c'est donc changer l'autre."
      ],
      reussite: "Quatre-vingt-dix, pour les deux doigts. Les Escarbille échangent un regard. C'est exactement ce qui leur est arrivé.",
      trouve: "Un <code>new</code>, un objet, quel que soit le nombre de doigts."
    },
    {
      type: "toucher", code: true,
      recit: "L'essai est raté : trop petit. On le refond. Le métal repart, rouge, dans la montagne. Et Tison veut le toucher encore une fois, « juste pour voir s'il est chaud ».",
      demande: "À quelle ligne le programme tombe-t-il ?",
      choix: [
        { t: "int* c = new int(40);", non: "On forge. Le métal est à nous." },
        { t: "std::cout << *c << \"\\n\";", non: "On regarde ce qu'on a forgé. C'est permis." },
        { t: "delete c;", non: "On rend le métal. C'est la règle." },
        { t: "std::cout << *c << \" ?\\n\";", oui: true },
        { t: "c = nullptr;", non: "Replier le doigt : c'est ce qu'il aurait fallu faire plus tôt." }
      ],
      preuve: { lang: "cpp", sortie: "40", exception: "use-after-free" },
      indices: [
        "À partir de quelle ligne le métal n'est-il plus à nous ?",
        "Après elle, on ne doit plus y toucher.",
        "Cherche la première étoile qui vient ensuite."
      ],
      reussite: "« Oui, dit Tison en soufflant sur sa patte. C'est chaud. » Tenaille lui replie le doigt lui-même. <code>nullptr</code>. « Comme ça, on n'est plus tenté. »",
      trouve: "Après <code>delete</code>, on ne touche plus. On met à <code>nullptr</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Deuxième essai. Il faut le refondre aussi, mais avec le <em>bon</em> geste. Ce qui vient de <code>new</code> a son geste à lui. Les autres abîment la montagne.",
      demande: "Quelle ligne rend le métal correctement ?",
      montre: ["int* c = new int(60);", "std::cout << *c << \"\\n\";", "@"],
      choix: [
        { t: "free(c);", non: "C'est le geste du C, pour le métal du C. Celui-ci vient de <code>new</code>." },
        { t: "c = nullptr;", non: "Tu replies le doigt, et le métal reste dehors. Plus personne ne sait où." },
        { t: "delete c;", oui: true },
        { t: "delete[] c;", non: "Les crochets, c'est pour une rangée. Ici, il n'y en a qu'un." }
      ],
      preuve: { lang: "cpp", sortie: "60" },
      indices: [
        "À chaque <code>new</code>, son contraire.",
        "Un seul objet : pas de crochets.",
        "Le mot veut dire « supprimer »."
      ],
      reussite: "Le métal redescend, sans une éclaboussure. La montagne soupire d'aise. On sent bien qu'elle comptait.",
      trouve: "<code>new</code> se défait avec <code>delete</code>, et rien d'autre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Troisième essai. Cette fois, c'est toi qui tiens le marteau. Tenaille a posé deux doigts sur ton poignet, pour sentir le geste. Les Escarbille comptent les coups, tout bas.",
      demande: "Forge un entier qui vaut 72, avec <code>new</code>, et garde son adresse dans un pointeur nommé <code>coeur</code>.",
      montre: ["@", "std::cout << *coeur << \"\\n\";", "delete coeur;", "coeur = nullptr;"],
      reponses: [
        "int* coeur = new int(72);",
        "int* coeur = new int{72};",
        "auto* coeur = new int(72);",
        "auto coeur = new int(72);",
        "auto coeur = new int{72};",
        "auto* coeur = new int{72};",
        "int* coeur = new int;\n*coeur = 72;"
      ],
      faux: [
        { t: "int coeur = new int(72);", non: "<code>new</code> rend une adresse. Il faut un doigt pour la garder." },
        { t: "int* coeur = 72;", non: "Ce n'est pas un endroit, c'est un nombre. Et tu n'as rien forgé." },
        { t: "int* coeur = new int[72];", non: "Avec des crochets, tu en forges soixante-douze. La montagne s'étrangle." },
        { t: "int* coeur = new int;", non: "Forgé, mais avec quoi dedans ? Il faut lui donner sa valeur." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "72" },
      indices: [
        "Un pointeur vers un entier, à gauche.",
        "À droite, le mot qui fait venir le métal, puis le type.",
        "Et la valeur, entre parenthèses, tout de suite après le type."
      ],
      reussite: "Soixante-douze. De la bonne taille. Il est posé là, sur l'enclume, rond et rouge. Il ne bat pas. Il <em>pourrait</em>."
    }
  ],
  fin: "« Il est plein, dit Tenaille en le faisant sonner. Un cœur plein, c'est un caillou. Il faut des cordes, dedans. Un rang de cordes, tendues l'une contre l'autre. » Il le refond. Il a l'air triste de le faire. « Combien de cordes ? demande Tison. — On ne le sait qu'en écoutant. »",
  acquis: "Tu sais forger un objet, t'en servir, et rendre le métal.",
  suite: "Vous collez l'oreille à la poitrine d'une Escarbille. L'autre retient son souffle, donc la première aussi. Dans le silence, on les entend : une, deux, trois cordes… Tison compte à voix haute. Il perd le fil. « <em>Chut !</em> »"
};

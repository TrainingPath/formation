/* Leçon 10 — « La Tour des choses perdues », épisode 10 : filtrer, combiner, trier, couper en pages.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Quatre-vingt-sept parapluies",
  decor: "maison-6",
  avant: "La Maison des Choses Retrouvées a ouvert. Chaque personne qui y entre est une lettre de moins pour Repartie, la dragonne enfermée dans la tour. Et il pleut depuis trois jours.",
  serveur: {
    hote: "maison.valbraise.example", enveloppe: true,
    tables: { objets: Array.from({ length: 87 }, (_, k) => ({ id: 101 + k, quoi: "un parapluie", couleur: ["noir", "gris", "bleu", "noir", "rouge", "vert", "noir"][k % 7], annee: 2014 + k * 5 % 13, rendu: k % 3 === 0 })) }
  },
  debut: "Quatre-vingt-sept parapluies. Sous les chaises, dans la baignoire, sur le lustre. À chaque « où est le mien ? », toute la liste ressort d'un coup, déborde du comptoir, descend les marches et traverse la place. Tison est quelque part en dessous. On voit sa couronne.",
  but: "Retrouve chaque parapluie sans sortir toute la liste.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Le mien est rouge », dit une dame. Elle ne veut pas des quatre-vingt-six autres. L'adresse dit déjà quelle pile. Il faut préciser, après un point d'interrogation.",
      demande: "Quelle demande ne sort que les rouges ?",
      montre: ["@"],
      choix: [
        { t: "GET /objets/rouge", non: "Après la barre, on attend un numéro. Il n'y a pas d'objet qui s'appelle « rouge »." },
        { t: "GET /objets?couleur=rouge", oui: true },
        { t: "GET /objets?rouge", non: "400. Rouge, oui, mais quoi ? Il faut le nom du champ, et sa valeur." },
        { t: "GET /objetsRouges", non: "Une pile par couleur ? Il en faudrait une de plus à chaque arc-en-ciel." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "Le chemin dit quelle pile. La suite la réduit.",
        "Un point d'interrogation, puis un champ, un signe égal, une valeur.",
        "Le champ s'appelle <code>couleur</code>."
      ],
      reussite: "Douze rouges, au lieu de quatre-vingt-sept. C'est toujours la même pile, vue par un petit trou. Et s'il n'y en avait eu aucun ? Une liste vide. Ce n'est pas une erreur.",
      trouve: "Le chemin identifie, la suite raffine : <code>?champ=valeur</code>."
    },
    {
      type: "toucher", code: true,
      recit: "« Rouge, et pas encore rendu », précise-t-elle. Elle a de la patience, mais elle a aussi les pieds dans l'eau.",
      demande: "Comment demander les deux à la fois ?",
      montre: ["GET /objets?couleur=rouge@"],
      choix: [
        { t: "?rendu=false", non: "Un seul point d'interrogation par adresse. Ensuite, il faut un autre signe." },
        { t: ",rendu=false", non: "La Maison cherche la couleur « rouge,rendu=false ». Même Tison n'en a jamais vu." },
        { t: "&rendu=false", oui: true }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "Un signe qui veut dire « et ».",
        "On le trouve dans beaucoup de noms de magasins.",
        "Il se place entre deux conditions."
      ],
      reussite: "Huit. Le sien est le sixième. Elle l'ouvre dans la boutique, ce qui porte malheur, et un second parapluie tombe du plafond, ce qui porte bonheur.",
      trouve: "Plusieurs conditions : <code>&amp;</code> entre elles. Toutes doivent être vraies."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Pour les autres, on coupe la liste en pages de vingt : on tend la première, et si la personne veut la suite, on tend la suivante. La dernière est la cinquième.",
      demande: "Combien de parapluies sur cette dernière page ?",
      montre: ["GET /objets?page=5&page_size=20"],
      reponses: ["7"],
      faux: [
        { t: "20", non: "Les quatre premières en portent vingt chacune. Que reste-t-il ?" },
        { t: "87", non: "C'est le total. Il est noté en haut de chaque page, sous le nom <code>count</code>." },
        { t: "17", non: "Quatre pages pleines, cela fait quatre-vingts, pas soixante-dix." }
      ],
      preuve: { lang: "http", voir: "nombre" },
      indices: [
        "Quatre pages pleines, puis une dernière.",
        "Quatre fois vingt.",
        "Quatre-vingt-sept moins quatre-vingts."
      ],
      reussite: "Sept, et <code>next</code> qui vaut <code>null</code> : il n'y a pas de suite. Tison sort enfin de dessous la pile. « Ne plus jamais, jamais, donner toute la liste », dit-il.",
      trouve: "<code>?page=2&amp;page_size=20</code>. La réponse porte <code>count</code>, <code>next</code>, <code>previous</code> et <code>results</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Un vieux monsieur ne se rappelle ni la couleur, ni le jour. « C'était un parapluie récent », dit-il. Autant commencer par les plus récents.",
      demande: "Quel tri ?",
      montre: ["GET /objets?tri=@"],
      choix: [
        { t: "annee", non: "Du plus ancien au plus récent. Le premier de la liste a connu la grande crue." },
        { t: "-annee", oui: true },
        { t: "annee-", non: "400. Le petit signe se met devant, pas derrière." },
        { t: "recent", non: "400. Il n'y a pas de champ qui porte ce nom." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "Le champ s'appelle <code>annee</code>.",
        "Par défaut, on va du plus petit au plus grand.",
        "Un signe devant renverse l'ordre."
      ],
      reussite: "Le troisième. Il le reconnaît à une brûlure, sur le manche. Il regarde Tison. Tison regarde le lustre.",
      trouve: "<code>?tri=champ</code> : croissant. Avec <code>-</code> devant : décroissant."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière de la file, une petite fille. « Il est vert. Et il est presque neuf. » Elle montre une taille, avec les mains. C'est très grand.",
      demande: "Demande les parapluies verts, du plus récent au plus ancien.",
      reponses: ["GET /objets?couleur=vert&tri=-annee", "GET /objets?tri=-annee&couleur=vert"],
      faux: [
        { t: "GET /objets?couleur=vert&tri=annee", non: "Du plus ancien au plus récent. Le sien est tout au bout." },
        { t: "GET /objets?couleur=vert?tri=-annee", non: "Deux points d'interrogation. La Maison cherche une couleur très compliquée." },
        { t: "GET /objets?couleur=vert", non: "Tous les verts, dans le désordre. Elle a dit « presque neuf »." },
        { t: "GET /objets/vert?tri=-annee", non: "404. « vert » n'est pas un numéro : c'est la valeur d'un champ." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "Une condition, et un tri, dans la même adresse.",
        "Un seul point d'interrogation, puis le signe qui veut dire « et ».",
        "Et le petit signe qui renverse, devant l'année."
      ],
      reussite: "Le premier de la liste. Il est effectivement très grand. Elle s'en va dessous, entièrement cachée, et l'on dirait qu'un champignon rentre chez lui."
    }
  ],
  fin: "Le soleil est revenu. Il reste trois parapluies, et une baignoire vide. Dans la cave du phare, le facteur compte jusqu'à neuf entre deux réponses. « Hier, elle a dormi, dit-il. Quatre minutes. Le tuyau ronflait. » Il répète le mot, tout doucement. Quatre minutes.",
  acquis: "Tu sais filtrer, combiner, trier et couper une liste en pages.",
  suite: "Le lendemain, on entend une canne sur les marches. Une très vieille dame entre, refuse la chaise, refuse le thé. « On m'a dit qu'ici, on écoute. À la tour, on répond. Ce n'est pas pareil. » Elle pose un doigt sur votre liste. Sur la première fiche."
};

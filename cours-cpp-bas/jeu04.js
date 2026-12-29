/* Leçon 4 — « Escarbille et Escarbille », épisode 4 : référence ou copie, référence ou pointeur.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "Une ou deux ?",
  decor: "forge-double",
  avant: "Tenaille a deux apprenties identiques, avec le même pouls. Une seule sous deux noms, ou deux pour de bon ?",
  debut: "« Il y a un moyen de savoir, dit Tenaille. On en change <em>une</em>. Si l'autre change aussi, il n'y en a qu'une : l'autre n'est qu'un surnom. Si l'autre ne bouge pas, elles sont deux. » Il prend un pinceau. Deux queues se cachent, d'un même mouvement.",
  but: "Découvre si elles sont une ou deux.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Un essai d'abord, avec des seaux. Un surnom, <code>int&</code>, c'est le même seau. Une copie, <code>int</code>, c'est un autre seau, rempli pareil.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int seau = 1;", "int& surnom = seau;", "int copie = seau;", "surnom = 5;", "std::cout << seau << \" \" << copie << \"\\n\";"],
      reponses: ["5 1"],
      faux: [
        { t: "1 5", non: "C'est le surnom qu'on a rempli, donc le vrai seau." },
        { t: "5 5", non: "La copie est un autre seau : elle n'a rien reçu." },
        { t: "1 1", non: "Écrire dans le surnom, c'est écrire dans <code>seau</code>." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Combien de seaux ? Deux.",
        "<code>surnom</code> et <code>seau</code> sont le même.",
        "La copie a gardé sa valeur de départ."
      ],
      reussite: "Au tour des Escarbille. Un coup de pinceau rouge sur une queue. L'autre reste orange. « Dehors, dit Tenaille, elles sont <em>deux</em>. »",
      trouve: "<code>int&</code> : le même, sous un autre nom. <code>int</code> : un autre."
    },
    {
      type: "toucher", code: true,
      recit: "« Un surnom n'est pas un doigt, reprend-il. Un doigt peut ne rien montrer. Un surnom désigne toujours quelqu'un, dès le début, et pour toujours. »",
      demande: "Quelle ligne le compilateur refuse-t-il ?",
      choix: [
        { t: "int pouls = 72;", non: "Une variable, tout simplement." },
        { t: "int* doigt = nullptr;", non: "Un doigt replié : c'est permis." },
        { t: "int& surnom = pouls;", non: "Un surnom, pour quelqu'un qui existe." },
        { t: "int& personne = nullptr;", oui: true },
        { t: "doigt = &pouls;", non: "Un doigt peut changer de cible quand il veut." }
      ],
      preuve: { lang: "cpp", refuse: true },
      indices: [
        "Deux doigts, deux surnoms.",
        "Lequel ne désigne personne ?",
        "Un surnom de « rien », cela n'existe pas."
      ],
      reussite: "« Personne n'est le surnom de rien », conclut Tenaille. Tison trouve la phrase très belle. Il l'écrit sur le mur, avec une faute.",
      trouve: "Une référence ne peut pas être nulle. Un pointeur, si."
    },
    {
      type: "toucher", code: true,
      recit: "Deuxième épreuve : l'eau froide. On en verse sur l'une, au bout du doigt. Seulement, il faut verser <em>là où il montre</em>, pas sur le doigt.",
      demande: "Que mets-tu à la place du trou ?",
      montre: ["void refroidir(int* p) {", "    @ -= 40;", "}"],
      choix: [
        { t: "p", non: "Tu recules le doigt de quarante places. Personne n'est mouillé." },
        { t: "*p", oui: true },
        { t: "&p", non: "L'adresse du doigt lui-même ? On ne peut pas la changer." },
        { t: "int* p", non: "Il est déjà là. On ne le déclare pas une seconde fois." }
      ],
      preuve: { lang: "cpp", sortie: "800 760", dans: ["@", "int main() {", "    int chaleur = 800;", "    std::cout << chaleur << \" \";", "    refroidir(&chaleur);", "    std::cout << chaleur << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "La fonction reçoit une adresse.",
        "Il faut aller à cette adresse.",
        "Un seul signe devant <code>p</code>."
      ],
      reussite: "Un seau d'eau, une seule Escarbille trempée. L'autre est bien au sec, à trois mètres. « <em>Hic</em> », font-elles, toutes les deux.",
      trouve: "Avec un pointeur, l'étoile à chaque fois : <code>*p -= 40</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Encore, dit Tenaille, mais plus simple. » Avec un surnom, pas d'étoile, pas d'adresse à donner : on travaille sur la vraie, comme si de rien n'était.",
      demande: "Écris la fonction <code>accelerer</code> : elle reçoit <code>pouls</code>, une référence vers un entier, et lui ajoute 10.",
      reponses: [
        "void accelerer(int& pouls) {\n    pouls += 10;\n}",
        "void accelerer(int& pouls) {\n    pouls = pouls + 10;\n}"
      ],
      faux: [
        { t: "void accelerer(int pouls) {\n    pouls += 10;\n}", non: "Tu accélères une copie. Le vrai pouls n'a rien senti." },
        { t: "void accelerer(int* pouls) {\n    pouls += 10;\n}", non: "Un doigt, sans étoile : tu l'as poussé dix places plus loin." },
        { t: "void accelerer(int& pouls) {\n    *pouls += 10;\n}", non: "Pas d'étoile avec un surnom : c'est déjà la variable." },
        { t: "int& accelerer(int pouls) {\n    pouls += 10;\n}", non: "Le petit signe est au mauvais endroit : c'est le <em>paramètre</em> qui est un surnom." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "avant : 72\naprès : 82", dans: ["@", "int main() {", "    int pouls = 72;", "    std::cout << \"avant : \" << pouls << \"\\n\";", "    accelerer(pouls);", "    std::cout << \"après : \" << pouls << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "Elle ne rend rien, et change ce qu'on lui confie.",
        "Le paramètre : un entier, le signe du surnom, son nom.",
        "Dans le corps, dix de plus, sans aucune étoile."
      ],
      reussite: "L'une court autour de l'enclume. L'autre est assise, et mange sa pomme. Elle s'arrête, et porte la main à sa poitrine. Elle est essoufflée."
    }
  ],
  fin: "Tenaille pose ses deux mains sur leurs deux têtes. « Dehors, vous êtes deux, dit-il. J'en suis sûr. Mais dedans… » Il ne finit pas. Il n'a pas l'habitude de ne pas finir. Les deux Escarbille se prennent la main, sans se regarder.",
  acquis: "Tu sais distinguer un surnom, une copie et un doigt.",
  suite: "Sous la peinture rouge, au bout de la queue, quelque chose apparaît. Un tampon, en lettres minuscules. Tu approches la loupe. « <em>Au Double Exact. Tout en double, à moitié prix.</em> » Et une adresse, trois étages plus haut."
};

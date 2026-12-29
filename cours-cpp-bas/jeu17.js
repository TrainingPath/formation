/* Leçon 17 — « Escarbille et Escarbille », épisode 17 : fuites sur tous les chemins, pointeur non initialisé, vector et unique_ptr.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "La montagne compte",
  decor: "forge",
  avant: "Escarbille avait commandé une sœur. Elle a reçu un reflet. Et partout, les copies de Maître Décalque arrivent à leur terme.",
  debut: "Un vase tombe en poussière à la capitale, et son jumeau se vide. Une horloge s'arrête, et l'autre aussi. À chaque fois, la montagne reçoit deux fois le même métal, et elle a horreur de ça. Les lampes se balancent. « Avant tout, dit Tenaille, mettons <em>notre</em> maison en ordre. »",
  but: "Trouve les fautes de la forge avant la prochaine secousse.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Première faute, dans une fiche de chauffe. Quand il fait trop froid, on sort plus tôt. Par la petite porte. Et par la petite porte, on oublie toujours quelque chose.",
      demande: "Que manque-t-il avant la sortie anticipée ?",
      montre: ["void chauffer(bool tropFroid) {", "    int* c = new int(72);", "    if (tropFroid) {", "        @", "        return;", "    }", "    std::cout << *c << \"\\n\";", "    delete c;", "}"],
      choix: [
        { t: "c = nullptr;", non: "Tu oublies où il est, et tu t'en vas. La montagne, elle, a noté." },
        { t: "delete c;", oui: true },
        { t: "delete[] c;", non: "Un seul objet : pas de crochets." },
        { t: "std::cout << *c << \"\\n\";", non: "Tu le regardes une dernière fois, et tu le laisses là." }
      ],
      preuve: { lang: "cpp", sortie: "72", dans: ["@", "int main() {", "    chauffer(true);", "    chauffer(false);", "    return 0;", "}"] },
      indices: [
        "Combien de sorties y a-t-il dans cette fonction ?",
        "Le métal doit être rendu à chacune.",
        "C'est la même ligne qu'à la fin."
      ],
      reussite: "« <em>Tous</em> les chemins », dit Tenaille. Une secousse de moins. Il coche la fiche. Il en reste un tiroir entier.",
      trouve: "Un <code>delete</code> sur <em>chaque</em> chemin de sortie."
    },
    {
      type: "toucher", code: true,
      recit: "Deuxième faute : quelqu'un a tendu un doigt au hasard, et appuyé. Le compilateur l'avait remarqué. Avec <code>-Wall</code>, il dit beaucoup de choses. On ne l'écoute pas assez.",
      demande: "Compilé avec <code>-Wall</code>, à quelle ligne fait-il une remarque ?",
      choix: [
        { t: "int chaleur = 800;", non: "Une valeur, dès le départ." },
        { t: "int* doigt;", non: "Un doigt qui pend. Tant qu'il n'appuie pas…" },
        { t: "*doigt = 900;", oui: true },
        { t: "doigt = &chaleur;", non: "Enfin un endroit. C'était la ligne à mettre avant." },
        { t: "std::cout << *doigt << \"\\n\";", non: "Là, il montre bien <code>chaleur</code>." }
      ],
      preuve: { lang: "cpp", refuse: true, options: { averti: true } },
      indices: [
        "Suis le doigt depuis sa naissance.",
        "À quel moment reçoit-il un endroit ?",
        "Avant cela, chaque étoile est un pari."
      ],
      reussite: "Quelque part, une brique à neuf cents degrés s'est retrouvée à une place qui n'était pas la sienne. Le Dragon poli la ramasse, avec ses gants, et s'excuse auprès de la brique.",
      trouve: "Un pointeur naît avec une adresse, ou avec <code>nullptr</code>."
    },
    {
      type: "toucher", code: true,
      recit: "« Et si l'on ne pouvait <em>pas</em> oublier ? » demande Maître Décalque. Tout le monde se tourne vers lui. « Un rang qui se rendrait tout seul. J'ai vu cela, en haut. » Tenaille renifle. Mais il écoute.",
      demande: "Quel type rend son métal tout seul ?",
      montre: ["int n = 21;", "@ cordes(n);", "cordes[20] = 72;", "std::cout << cordes[20] << \"\\n\";"],
      choix: [
        { t: "int*", non: "Un doigt tendu vers l'endroit numéro vingt et un ? Et rien de forgé." },
        { t: "int", non: "Une seule corde, qui vaut vingt et un. On ne peut pas en prendre la vingtième." },
        { t: "std::vector<int>", oui: true },
        { t: "std::string", non: "Un rang de lettres ? Et il ne se construit pas ainsi." }
      ],
      preuve: { lang: "cpp", sortie: "72" },
      indices: [
        "C'est le rang du C++ moderne.",
        "Il connaît sa taille, et se range tout seul.",
        "Son nom veut dire « vecteur »."
      ],
      reussite: "Pas de <code>new</code>, pas de <code>delete</code>. Tenaille le tourne dans tous les sens. « C'est bien fait », dit-il. Maître Décalque a failli s'envoler.",
      trouve: "<code>std::vector</code> : le même travail, mais il range derrière lui."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et pour un objet seul ? Il existe un gardien : il est le seul à le tenir, et quand il s'en va, il rend tout. « Un cœur gardé comme ça, dit Escarbille, personne ne pourrait le refondre par <em>erreur</em>. »",
      demande: "Forge un entier qui vaut 72, tenu par un <code>unique_ptr</code> nommé <code>coeur</code>. Aucun <code>delete</code> à écrire.",
      montre: ["@", "std::cout << *coeur << \"\\n\";"],
      reponses: [
        "auto coeur = std::make_unique<int>(72);",
        "std::unique_ptr<int> coeur = std::make_unique<int>(72);",
        "std::unique_ptr<int> coeur(new int(72));",
        "std::unique_ptr<int> coeur{std::make_unique<int>(72)};"
      ],
      faux: [
        { t: "auto coeur = new int(72);", non: "Un doigt tout simple. Et qui le rendra ?" },
        { t: "auto coeur = std::make_unique<int>[72];", non: "Des parenthèses : c'est la valeur qu'on lui donne." },
        { t: "auto coeur = std::make_unique(72);", non: "Il faut lui dire quel genre d'objet forger, entre chevrons." },
        { t: "std::unique_ptr<int> coeur = new int(72);", non: "Le gardien n'accepte pas un doigt nu avec un signe égal. Confie-lui par la bonne porte." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "72" },
      indices: [
        "Laisse deviner le type avec <code>auto</code>.",
        "Une fonction fabrique l'objet et le confie au gardien, d'un seul geste.",
        "Le genre entre chevrons, la valeur entre parenthèses."
      ],
      reussite: "Soixante-douze, bien gardé. Le programme se termine, et le métal repart tout seul. La montagne ronronne presque."
    }
  ],
  fin: "Plus une fuite, à la Forge-Basse. En haut, c'est autre chose. La file d'attente commence à l'ascenseur : une dame avec un vase vide, le roi avec sa couronne creuse, douze chats qui ne ferment plus qu'un œil. « On nous a dit de venir <em>ici</em> », dit la dame.",
  acquis: "Tu sais reconnaître les fautes de mémoire, et t'en protéger.",
  suite: "« Demain, dit Tenaille. Demain, tout le monde. » Il reste quatre jours. Tison propose de souffler un peu. Remonter prendre l'air ? Ou descendre dormir ? Il pose la question aux deux Escarbille. Elles répondent en même temps."
};

/* Leçon 20 — « La Dragonne aux vingt et un fils », épisode 20 : le gestionnaire de tâches, classe, vector, menu.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "Trois mots en bas d'une liste",
  decor: "fils-2",
  decorFin: "fils-2-amarre",
  avant: "Le maire, le Coupe-fil et le fils perdu de Dame Amarre ne sont qu'une seule personne. Elle ne le sait pas.",
  debut: "Demain, le Grand Souffle. Aujourd'hui, tout Tiens-Bon s'active, et Monsieur Delest a fait une liste : ancrer la cloche, rentrer les chats, coucher le moulin. Tout en bas, trois mots. Il les a écrits, barrés, puis récrits. « Parler à maman. »",
  but: "Va jusqu'au bout de la liste.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Une tâche, c'est un titre, et une case. Une classe suffit : elle naît « à faire », et ne change que si on le lui demande.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Tache {", "    std::string titre_;", "    bool faite_ = false;", "public:", "    Tache(std::string titre) : titre_(titre) {}", "    const std::string& titre() const { return titre_; }", "    bool faite() const { return faite_; }", "    void terminer() { faite_ = true; }", "};", "", "int main() {", "    std::vector<Tache> liste = {Tache(\"cloche\"), Tache(\"chats\")};", "    liste[0].terminer();", "    for (const auto& t : liste) std::cout << (t.faite() ? 'X' : '-') << \" \" << t.titre() << \"\\n\";", "    return 0;", "}"],
      reponses: ["X cloche\n- chats"],
      faux: [
        { t: "- cloche\nX chats", non: "La case 0, c'est la première tâche." },
        { t: "X cloche\nX chats", non: "Une seule a été terminée." },
        { t: "- cloche\n- chats", non: "L'appel à <code>terminer</code> change bien la tâche rangée dans la liste." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Les deux naissent « à faire ».",
        "L'une des deux est terminée ensuite : laquelle ?",
        "Le point d'interrogation choisit <code>X</code> si c'est fait."
      ],
      reussite: "La cloche est ancrée. Les chats, eux, ne sont jamais d'accord. Tison y va. On entend des négociations.",
      trouve: "Une classe garde son état, et ne le change que par ses méthodes."
    },
    {
      type: "toucher", code: true,
      recit: "« Terminez la deux ! » crie quelqu'un. Pour les gens, la première s'appelle un. Pour la liste, elle s'appelle zéro. Il ne faut pas cocher la dernière ligne par erreur. Pas celle-là.",
      demande: "Que mets-tu entre les crochets ?",
      montre: ["void terminer(std::vector<Tache>& taches, std::size_t numero) {", "    if (numero >= 1 && numero <= taches.size())", "        taches[@].terminer();", "}"],
      choix: [
        { t: "numero", non: "Tu coches celle d'après. Et pour la dernière, tu sors de la liste." },
        { t: "numero - 1", oui: true },
        { t: "taches.size()", non: "C'est leur nombre. Cette place-là n'existe pas." },
        { t: "0", non: "Toujours la première, quoi qu'on te crie." }
      ],
      preuve: { lang: "cpp", sortie: "0101", dans: ["class Tache {", "    bool faite_ = false;", "public:", "    bool faite() const { return faite_; }", "    void terminer() { faite_ = true; }", "};", "@", "int main() {", "    std::vector<Tache> t(4);", "    terminer(t, 2);", "    terminer(t, 4);", "    for (const auto& x : t) std::cout << x.faite();", "    std::cout << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "La tâche que les gens appellent 1 est à la place 0.",
        "Il y a toujours un d'écart.",
        "On retire un."
      ],
      reussite: "Le moulin est couché, les volets sont cloués. Il reste une ligne. Monsieur Delest vérifie tout une deuxième fois. Puis une troisième.",
      trouve: "Numéro affiché moins un : la place dans la liste."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il y a un menu, pour aller plus vite : un pour ajouter, deux pour lister, zéro pour quitter. Il appuie sur deux. Encore sur deux. Il regarde la liste. Puis il appuie sur zéro.",
      demande: "On tape : <code>2 2 0</code>. Qu'affiche ce programme ?",
      montre: ["int choix;", "int vues = 0;", "do {", "    if (!(std::cin >> choix)) break;", "    if (choix == 2) ++vues;", "} while (choix != 0);", "std::cout << \"listee \" << vues << \" fois\\n\";"],
      reponses: ["listee 2 fois"],
      faux: [
        { t: "listee 3 fois", non: "Le troisième tour lit zéro : il ne compte pas." },
        { t: "listee 1 fois", non: "La boucle recommence tant que le choix n'est pas zéro." },
        { t: "listee 0 fois", non: "Le compteur augmente chaque fois qu'on tape deux." }
      ],
      preuve: { lang: "cpp", entree: "2 2 0" },
      indices: [
        "Trois nombres, trois tours.",
        "On n'augmente le compteur que pour un choix précis.",
        "Combien de fois l'a-t-on tapé ?"
      ],
      reussite: "Deux fois. La ligne du bas n'a pas bougé. « Elle ne se cochera pas toute seule », dit Tison, couvert de griffures.",
      trouve: "<code>do … while</code> : un tour d'abord, la question ensuite."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Si je l'écris au propre, peut-être que j'oserai », dit-il. Il faut donc pouvoir ajouter une tâche à la liste, au bout, avec son titre.",
      demande: "Écris la méthode <code>ajouter</code> : elle reçoit <code>titre</code>, un texte ni copié ni changé, et ajoute une <code>Tache</code> à la fin de <code>taches_</code>.",
      montre: ["class Gestionnaire {", "    std::vector<Tache> taches_;", "public:", "    @", "    const std::vector<Tache>& taches() const { return taches_; }", "};"],
      reponses: [
        "void ajouter(const std::string& titre) { taches_.emplace_back(titre); }",
        "void ajouter(const std::string& titre) {\n    taches_.emplace_back(titre);\n}",
        "void ajouter(const std::string& titre) { taches_.push_back(Tache(titre)); }",
        "void ajouter(const std::string& titre) {\n    taches_.push_back(Tache(titre));\n}",
        "void ajouter(const std::string& titre) { taches_.push_back(titre); }",
        "void ajouter(const std::string& titre) {\n    taches_.push_back(titre);\n}"
      ],
      faux: [
        { t: "void ajouter(const std::string& titre) const { taches_.emplace_back(titre); }", non: "Tu promets de ne rien changer, et tu ajoutes une ligne ! Pas de promesse, ici." },
        { t: "void ajouter(std::string titre) { taches_.emplace_back(titre); }", marche: true, non: "Cela marche, mais tu recopies le titre pour rien. Il manque la promesse et le petit signe." },
        { t: "void ajouter(const std::string& titre) { taches_[taches_.size()] = titre; }", non: "Cette place n'existe pas encore. Il faut agrandir la liste." },
        { t: "void ajouter(const std::string& titre) { titre.push_back(taches_); }", non: "À l'envers : c'est la liste qui reçoit le titre." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "1 : parler", dans: ["class Tache {", "    std::string titre_;", "public:", "    Tache(std::string titre) : titre_(titre) {}", "    const std::string& titre() const { return titre_; }", "};", "@", "int main() {", "    Gestionnaire g;", "    g.ajouter(\"parler\");", "    std::cout << g.taches().size() << \" : \" << g.taches().back().titre() << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "Elle ne rend rien, et elle change l'objet : donc pas de promesse derrière.",
        "Le paramètre : un texte, en lecture seule, sans copie.",
        "Dans le corps, la liste reçoit un élément de plus à la fin."
      ],
      reussite: "Une seule ligne, au propre : « parler ». Il la lit. Il pose le crayon. Et il commence à vider ses poches."
    }
  ],
  fin: "Il laisse son manteau à Dame Faufile, et il monte, de plus en plus léger, jusqu'au bout du quai. Dame Amarre lève la tête. Elle voit cet homme qui flotte, tenu par rien. Elle ne dit pas « monsieur le maire ». Elle dit un tout petit nom, un nom de sept ans.",
  acquis: "Tu sais assembler des classes, une liste et un menu en un vrai programme.",
  suite: "Elle l'a attrapé par la manche. Fort. Puis elle a regardé sa propre main. Et, lentement, elle l'a <em>ouverte</em>. Il ne s'est pas envolé. « Tu es revenu tout seul », dit-elle. Au-dessus du quai, un fil se détend. Il en reste un. C'est le premier de tous."
};

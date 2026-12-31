/* Leçon 17 — « Sans filet », épisode 17 : combien de mains tiennent la lampe, remettre un billet unique, un fichier refermé trop tard, make_unique et std::move.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "Le dernier éteint",
  decor: "filet-lampe",
  decorFin: "filet-attente",
  avant: "On a failli voir Gérard. On n'a vu que Monsieur Toutvu, qui remettait son gant.",
  debut: "Au cirque, il y a une règle que personne n'a écrite : le dernier sorti éteint la lampe. Or, chaque nuit, celle de la grande salle reste allumée très tard. « C'est Biscoteau, disent les jumelles. — C'est les jumelles », dit Biscoteau. Personne ne ment. On va demander à la lampe.",
  but: "Savoir à qui est chaque chose, et la laisser se ranger toute seule.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Une lampe partagée sait combien de mains la tiennent. Quand la dernière la lâche, elle s'éteint. Ce soir, tout le monde est allé se coucher. On lui demande quand même.",
      demande: "Qu'affiche ce programme ?",
      montre: ["struct Lampe {};", "", "int main() {", "    auto directrice = std::make_shared<Lampe>();", "    auto ombre = directrice;", "    {", "        auto biscoteau = directrice;", "        auto jumelles = directrice;", "    }                                    // ils vont se coucher", "    directrice = nullptr;                // elle aussi", "    std::cout << ombre.use_count() << \"\\n\";", "}"],
      reponses: ["1"],
      faux: [
        { t: "0", non: "Pour poser la question, il faut encore quelqu'un qui la tienne. Et la lampe est allumée." },
        { t: "2", non: "La directrice l'a lâchée, avec <code>nullptr</code>." },
        { t: "4", non: "Quatre au plus fort de la soirée, oui. Mais les accolades se sont refermées." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Compte les mains, puis enlève celles qui partent.",
        "À l'accolade, deux s'en vont. À la ligne d'après, une autre.",
        "Il en reste une, et elle n'est à personne qu'on connaisse."
      ],
      reussite: "Une. Tout le monde est couché, et quelqu'un tient encore la lampe. « GÉRARD ! » crie Tison, si fort que toute la caravane se réveille. « Chut », dit la directrice. Elle met ses bottes.",
      trouve: "Un <code>shared_ptr</code> compte ceux qui le tiennent. Le dernier parti éteint."
    },
    {
      type: "toucher", code: true,
      recit: "En traversant la neige, on parle des billets. Un siège n'en a qu'un, et un billet n'a qu'une main : c'est un <code>unique_ptr</code>. Voici celui de la place 1. Il faut le remettre à Gérard. Pas une copie : le billet.",
      demande: "Que donner à <code>recevoir</code> ?",
      montre: ["// Client::recevoir attend un std::unique_ptr<Billet>", "void remettre(std::unique_ptr<Billet> billet, Client& gerard) {", "    gerard.recevoir(@);", "    std::cout << (billet ? \"encore à nous\" : \"à lui\") << \"\\n\";", "}"],
      choix: [
        { t: "billet", non: "Ce serait une copie, et il n'y a pas deux billets pour un siège. Le compilateur refuse." },
        { t: "*billet", non: "Tu déchires la pochette et tu lui tends le papier. Il attend la pochette." },
        { t: "std::move(billet)", oui: true },
        { t: "billet.get()", non: "Une adresse, sans la main qui va avec. Qui rangera ? Le compilateur n'aime pas cela." }
      ],
      preuve: { lang: "cpp", dans: ["struct Billet { int siege; };", "struct Client {", "    std::unique_ptr<Billet> main;", "    void recevoir(std::unique_ptr<Billet> b) { main = std::move(b); }", "};", "@", "int main() {", "    Client gerard;", "    remettre(std::make_unique<Billet>(Billet{1}), gerard);", "}"], sortie: "à lui" },
      indices: [
        "Un billet unique ne se copie pas. Il change de main.",
        "Après, ta main à toi doit être vide.",
        "« Déplacer », en anglais, avec deux fois deux points devant."
      ],
      reussite: "Le billet est passé. Ta main est vide, la sienne est pleine. « Et s'il le perd ? demande Tison. — Alors, il est perdu, dit la directrice. C'est ce que veut dire : unique. »",
      trouve: "Un <code>unique_ptr</code> ne se copie pas. <code>std::move</code> le fait changer de main."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On note l'heure dans un fichier, et on le relit aussitôt, pour vérifier. Le fichier s'ouvre en naissant, et se ferme en mourant. Ici, il est encore bien vivant.",
      demande: "Que relit-on, entre les crochets ?",
      montre: ["std::ofstream veille(\"veille.txt\");", "veille << \"23 h : lampe allumée\\n\";", "", "std::ifstream relu(\"veille.txt\");", "std::string ligne;", "std::getline(relu, ligne);", "std::cout << \"[\" << ligne << \"]\\n\";"],
      reponses: ["[]"],
      faux: [
        { t: "[23 h : lampe allumée]", non: "C'est écrit, mais pas encore posé sur le disque : l'encre attend que le fichier se referme." },
        { t: "[veille.txt]", non: "C'est son nom. On lit ce qu'il y a dedans. Et pour l'instant…" }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Quand le premier fichier se referme-t-il ? À la fin de son bloc.",
        "Et la fin du bloc, c'est après la dernière ligne.",
        "D'ici là, l'encre est encore dans la plume."
      ],
      reussite: "Rien. L'encre est restée dans la plume : elle ne descend sur le papier qu'à la fermeture. Deux accolades autour des deux premières lignes, et tout rentre dans l'ordre.",
      trouve: "Un objet rend ce qu'il tient à la fin de son bloc. Pas avant."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On arrive devant la toile. Il y a de la lumière. Avant d'entrer, on lui prépare un billet neuf, pour l'inviter. Sans <code>new</code> : on ne laisse rien traîner. La fiche d'un <code>Billet</code> ne demande qu'un numéro de siège.",
      demande: "En deux lignes : crée <code>billet</code>, un <code>Billet</code> unique pour le siège 1 ; puis fais-le passer à <code>gerard.recevoir</code>.",
      montre: ["// Billet(int siege)", "// Client::recevoir(std::unique_ptr<Billet> b)", "@"],
      reponses: ["auto billet = std::make_unique<Billet>(1);\ngerard.recevoir(std::move(billet));", "std::unique_ptr<Billet> billet = std::make_unique<Billet>(1);\ngerard.recevoir(std::move(billet));"],
      faux: [
        { t: "auto billet = std::make_unique<Billet>(1);\ngerard.recevoir(billet);", non: "Il n'y a qu'un billet. Il ne se copie pas : il change de main." },
        { t: "auto billet = std::make_shared<Billet>(1);\ngerard.recevoir(std::move(billet));", non: "Un billet partagé : deux personnes sur la même chaise. Celui-ci doit être unique." },
        { t: "Billet* billet = new Billet(1);\ngerard.recevoir(std::move(billet));", non: "<code>new</code>, tout nu. Personne ne sait qui doit le ranger, et la porte n'en veut pas." }
      ],
      preuve: { lang: "cpp", dans: ["struct Billet {", "    int siege;", "    explicit Billet(int s) : siege(s) {}", "};", "struct Client {", "    std::unique_ptr<Billet> main;", "    void recevoir(std::unique_ptr<Billet> b) { main = std::move(b); }", "};", "int main() {", "    Client gerard;", "@", "    std::cout << gerard.main->siege << \" \" << (billet ? \"copie\" : \"remis\") << \"\\n\";", "}"], sortie: "1 remis" },
      indices: [
        "La première ligne fabrique. Laisse deviner la sorte, avec <code>auto</code>.",
        "Fabriquer, unique : deux mots anglais collés par un tiret du bas. Entre chevrons, la sorte. Entre parenthèses, le siège.",
        "La seconde ligne appelle la méthode, et vide ta main dans la sienne."
      ],
      reussite: "Un billet neuf, pour la place 1, au nom de Gérard. Avalanche l'a parfumé. On pousse la toile, tout doucement, le billet devant soi."
    }
  ],
  fin: "La lampe est posée par terre, au milieu de la piste. Et au premier rang, tout seul, quelqu'un, le nez en l'air, sans chapeau. C'est Monsieur Toutvu. « Qu'est-ce que vous faites là ? — Je regarde s'il descend, dit-il. — Qui ça ? — Celui qui la rattrape. »",
  acquis: "Tu sais dire à qui appartient chaque chose, la transmettre, et la laisser se ranger toute seule.",
  suite: "« Mais vous dites qu'il y a un fil ! — Il faut bien qu'il y ait <em>quelque chose</em>. » Il se lève. « Vingt ans que je l'attends. Tous les soirs. Et le seul où il s'est passé quelque chose, je n'étais pas là. » Il éteint la lampe. Quarante centimètres, ce soir."
};

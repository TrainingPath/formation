/* Leçon 21 — « Sans filet », épisode 21 : tout se range dans l'ordre inverse, les gestes d'un service, ce qu'un journal ne dit pas, un billet qui change de main.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "La meilleure place",
  decor: "filet-dimanche",
  decorFin: "filet-elle-saute",
  avant: "Le premier soir, il n'y avait qu'un spectateur. C'était Gérard. Il l'a rattrapée tout seul.",
  debut: "Dimanche. Demain, la route. Ce soir, on joue une dernière fois, sans affiche, rien que pour nous. « Vous l'avez déjà vue sauter, vous ? » demande Gérard. Tu réfléchis. Vingt soirs, au guichet. Tu as entendu le tambour, et le silence, et « merci ». Tu ne l'as jamais vue.",
  but: "Tout ranger, et ne garder qu'une chose.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "On répète le démontage, sur la caisse d'abord. En arrivant, on avait planté le mât, puis tendu la toile, puis posé les gradins. Pour tout défaire, la directrice ne donne aucun ordre. Elle dit seulement : « C'est fini. »",
      demande: "Dans quel ordre s'en vont-ils ? Trois lignes.",
      montre: ["struct Piece {", "    std::string nom;", "    ~Piece() { std::cout << nom << \"\\n\"; }", "};", "", "int main() {", "    Piece mat{\"le mât\"};", "    Piece toile{\"la toile\"};", "    Piece gradins{\"les gradins\"};", "}"],
      reponses: ["les gradins\nla toile\nle mât"],
      faux: [
        { t: "le mât\nla toile\nles gradins", non: "Le mât d'abord ? Et la toile tombe sur la tête de tout le monde. Le dernier arrivé part le premier." },
        { t: "la toile\nle mât\nles gradins", non: "Suis l'ordre des naissances, et remonte-le, du bas vers le haut." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Rien n'est écrit, dans <code>main</code>, que les naissances. Tout se passe à l'accolade.",
        "Ce qui repose sur autre chose doit partir avant.",
        "Le dernier arrivé part le premier."
      ],
      reussite: "Les gradins, la toile, le mât. Personne n'a rien eu à dire. « Et moi, je pars quand ? demande Tison. — Tu es arrivé le premier », dit la directrice. Il compte. Il est très content.",
      trouve: "À la fin du bloc, tout se range tout seul, dans l'ordre inverse."
    },
    {
      type: "ordonner", code: true,
      recit: "« Et si on la regardait, <em>nous aussi</em> ? » dit Biscoteau. Personne n'y avait pensé, depuis des années. Toute la troupe fait la queue au guichet, son écu à la main. Louer, tu sais faire. D'un bout à l'autre.",
      demande: "Range les gestes du service.",
      morceaux: [
        "validerSoirs(soirs);",
        "TransactionGuard tx(con);",
        "LocationRepository::inserer(con, uid, id, soirs);\nSpectacleRepository::retirerPlace(con, id);",
        "tx.commit();"
      ],
      preuve: { lang: "cpp", dans: ["struct Connection {};", "struct TransactionGuard { bool ok = false; explicit TransactionGuard(Connection&) { std::cout << \"ouvre \"; } void commit() { std::cout << \"valide \"; ok = true; } ~TransactionGuard() { if (!ok) std::cout << \"annule \"; } };", "void validerSoirs(int) { std::cout << \"vérifie \"; }", "struct LocationRepository { static void inserer(Connection&, int, int, int) { std::cout << \"note \"; } };", "struct SpectacleRepository { static void retirerPlace(Connection&, int) { std::cout << \"retire \"; } };", "void louer(Connection& con, int uid, int id, int soirs) {", "@", "}", "int main() { Connection c; louer(c, 2, 1, 1); std::cout << \"\\n\"; }"], sortie: "vérifie ouvre note retire valide" },
      indices: [
        "On vérifie avant de toucher à la Malle.",
        "Le garde arrive avant la première écriture.",
        "Et on ne valide qu'une fois tout écrit."
      ],
      reussite: "Treize places, treize billets. Maille a pris un siège pour elle toute seule, et elle en est très fière. Les jumelles se sont mises côte à côte. « On va… — …la voir. »",
      trouve: "Vérifier, ouvrir, écrire, valider."
    },
    {
      type: "toucher",
      recit: "La directrice tient le Carnet et le journal, un sur chaque genou. Elle a taillé son crayon, le violet, celui de Grand-mère. « Il faut bien écrire quelque chose, dit-elle. C'est la dernière. »",
      demande: "Que note-t-on, dans le journal de ce soir ?",
      choix: [
        { t: "<code>[INFO] le truc : retenir son souffle</code>", non: "Un secret, dans un journal, n'en est plus un. Et celui-là ne marche que si l'on n'y pense pas." },
        { t: "<code>[INFO] mot de passe de gerard : onzetonnes</code>", non: "Il a fini par nous le dire. Ce n'est pas une raison." },
        { t: "<code>[INFO] 02/01 : places louées, 13</code>", oui: true },
        { t: "<code>[ERREUR] Tison a mangé tout le maïs</code>", non: "C'est vrai. Mais ce n'est pas une erreur, c'est une habitude." }
      ],
      indices: [
        "Un journal dit quand, quoi, combien.",
        "Il ne dit jamais ce qu'il ne faut pas savoir.",
        "Ni secret, ni mot de passe, ni ragot."
      ],
      reussite: "Treize. Elle souligne le nombre, deux fois. Puis elle ouvre le Carnet, à la page d'aujourd'hui, et elle laisse la hauteur en blanc.",
      trouve: "Un journal garde les faits. Les secrets, c'est à nous."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Gérard se lève. « La une, dit-il. C'est la meilleure. Prenez-la. — Et vous ? — Je prends la deux. Elle n'a jamais servi. » Il te tend son billet. Il n'y en a qu'un, et il ne se copie pas.",
      demande: "Fais passer le billet, de <code>gerard.billet</code> à <code>toi.billet</code>.",
      montre: ["// struct Personne { std::unique_ptr<Billet> billet; };", "// Personne gerard, toi;", "@"],
      reponses: ["toi.billet = std::move(gerard.billet);"],
      faux: [
        { t: "toi.billet = gerard.billet;", non: "Ce serait une copie. Il n'y a qu'une place numéro un." },
        { t: "std::move(gerard.billet);", non: "Il le tend, et personne ne le prend. Dis où il va." },
        { t: "gerard.billet = std::move(toi.billet);", non: "Dans l'autre sens. Ta main est vide, et tu viens de vider la sienne." }
      ],
      preuve: { lang: "cpp", dans: ["#pragma GCC diagnostic ignored \"-Wunused-value\"", "struct Billet { int siege; };", "struct Personne { std::unique_ptr<Billet> billet; };", "int main() {", "    Personne gerard, toi;", "    gerard.billet = std::make_unique<Billet>(Billet{1});", "@", "    std::cout << (toi.billet ? \"place \" + std::to_string(toi.billet->siege) : std::string(\"debout\")) << (gerard.billet ? \", et Gérard aussi\" : \"\") << \"\\n\";", "}"], sortie: "place 1" },
      indices: [
        "À gauche du signe égal, la main qui reçoit.",
        "À droite, le billet de Gérard. Mais un billet unique ne se copie pas.",
        "Il faut le déplacer : le mot est anglais, et il vient de <code>std</code>."
      ],
      reussite: "Place numéro 1. Le siège est encore tiède. On croit qu'on loue sa place pour s'asseoir. Tu sais, maintenant. Louer sa place, c'est tendre les bras."
    }
  ],
  fin: "Les lampes baissent. Le tambour roule. Elle est là-haut, minuscule, onze tonnes, dans la lumière. Elle ferme les yeux. À ta gauche, Tison te prend la main. À ta droite, Gérard a déjà les siennes sur la bouche. Le tambour s'arrête. Tu connais le truc. Tu connais tout. Elle saute.",
  acquis: "Tu sais construire une application C++ entière, de la base au guichet, qui range tout derrière elle.",
  suite: "Alors ? On l'a rattrapée ? À quelle hauteur ? Personne ne peut te le dire. Cela dépend de toi. Mais tu sais tout, maintenant, et il n'y a pas d'autre truc. Tu peux être tranquille. Allez. Respire, pour voir."
};

/* Leçon 4 — « Sans filet », épisode 4 : ce qu'un objet montre et ce qu'il cache, un objet naît complet, des getters qui savent répondre, le constructeur et sa liste.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "Cent kilos",
  decor: "filet-costaud",
  decorFin: "filet-bras",
  avant: "Dans le contrat, en face de la Grande Voltige, il est écrit : <em>porteur, à trouver</em>. On n'a jamais embauché personne.",
  debut: "« C'est moi », dit Biscoteau. Il est venu exprès, avant le petit déjeuner, en maillot rayé. C'est le costaud du cirque : cent kilos, d'une main. « Tous les soirs, je me mets dessous, dans le noir. J'ouvre les bras, et je ferme les yeux, parce que ça fait peur. C'est <em>moi</em>, qui la rattrape. »",
  but: "Donner à chaque chose sa classe, et ne montrer que ce qu'elle veut bien montrer.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Voici son haltère. Dehors, il y a une étiquette. Dedans, une case privée : on n'y touche pas, et on n'y regarde pas. On peut seulement lui poser des questions, et il répond ce qu'il veut.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Haltere {", "    int cartons_;", "public:", "    Haltere(int cartons) : cartons_(cartons) {}", "    int etiquette() const { return 100; }", "    double poids() const { return cartons_ * 0.5; }", "};", "", "int main() {", "    Haltere h(4);", "    std::cout << h.etiquette() << \" \" << h.poids() << \"\\n\";", "}"],
      reponses: ["100 2"],
      faux: [
        { t: "4 2", non: "4, c'est ce qu'il y a dedans. L'étiquette, elle, répond toujours la même chose." },
        { t: "100 100", non: "La seconde question ne lit pas l'étiquette. Elle compte les cartons." },
        { t: "100 4", non: "Quatre cartons, oui. Mais chacun pèse un demi-kilo." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "À la naissance, on lui donne 4. Où ce nombre va-t-il se ranger ?",
        "<code>etiquette()</code> ne regarde pas dedans.",
        "<code>poids()</code>, si : quatre fois un demi."
      ],
      reussite: "Cent, dit l'étiquette. Deux, dit la balance. Personne ne regarde Biscoteau. Biscoteau regarde ses chaussures. « Il est très bien peint », dit Tison, gentiment.",
      trouve: "Un membre privé ne se lit pas de l'extérieur. On passe par ce que la classe veut bien dire."
    },
    {
      type: "toucher", code: true,
      recit: "« Et mon fils commence demain ! dit Biscoteau, pour changer de sujet. Biscotin ! » On lui prépare une fiche. Une fiche ne naît pas à moitié : il lui faut un numéro, puis un nom. Le moule n'accepte rien d'autre.",
      demande: "Quelle ligne le compilateur accepte-t-il ?",
      montre: ["class Artiste {", "    int id_;", "    std::string nom_;", "public:", "    Artiste(int id, std::string nom) : id_(id), nom_(nom) {}", "    const std::string& nom() const { return nom_; }", "};", "", "int main() {", "    @", "    std::cout << a.nom() << \"\\n\";", "}"],
      choix: [
        { t: "Artiste a;", non: "Ni numéro, ni nom. Qui est-ce ? Le compilateur refuse les gens à moitié nés." },
        { t: "Artiste a(\"Biscotin\");", non: "Il manque son numéro. Le moule attend deux choses." },
        { t: "Artiste a(\"Biscotin\", 13);", non: "Les deux y sont, mais à l'envers. Le moule veut le numéro d'abord." },
        { t: "Artiste a(13, \"Biscotin\");", oui: true }
      ],
      preuve: { lang: "cpp", sortie: "Biscotin" },
      indices: [
        "Regarde ce que le constructeur demande, entre ses parenthèses.",
        "Deux choses. Et leur ordre compte.",
        "L'entier, puis le texte."
      ],
      reussite: "Biscotin, numéro 13. Il a cinq ans, et il porte déjà son père dans son cœur, ce qui n'est pas léger. La fiche est complète : elle ne pouvait pas naître autrement.",
      trouve: "Avec un constructeur, un objet naît complet, ou ne naît pas."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il reste une question. Si c'est lui, où était-il lundi, à huit heures ? Chaque soir, on note l'heure où chacun prend son poste. Les fiches savent répondre toutes seules.",
      demande: "Combien manquaient, lundi ? Qu'affiche ce programme ?",
      montre: ["class Artiste {", "    std::string nom_;", "    int arrivee_;                        // lundi, à quelle heure ?", "public:", "    Artiste(std::string nom, int arrivee) : nom_(nom), arrivee_(arrivee) {}", "    bool absent() const { return arrivee_ > 20; }", "};", "", "int main() {", "    std::vector<Artiste> piste = {", "        {\"Biscoteau\", 19}, {\"Sornette\", 20}, {\"Baguette\", 18}", "    };", "    int manquants = 0;", "    for (const Artiste& a : piste)", "        if (a.absent()) manquants++;", "    std::cout << manquants << \"\\n\";", "}"],
      reponses: ["0"],
      faux: [
        { t: "1", non: "Sornette est arrivé à 20 heures. Est-ce <em>plus</em> que 20 ?" },
        { t: "3", non: "Ils sont trois sur la liste. On ne compte que ceux qui répondent oui." },
        { t: "2", non: "Pose la question à chacun : son heure est-elle plus grande que 20 ?" }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "On ne compte que les absents.",
        "Est absent celui dont l'heure dépasse 20.",
        "19, 20, 18. Aucun ne dépasse."
      ],
      reussite: "Zéro. Biscoteau était là, lundi. Dessous, dans le noir, les bras ouverts. Comme tous les soirs. Il regarde ses mains, longtemps. « Alors, dit-il tout bas, ce n'est pas moi. »",
      trouve: "Un getter peut répondre à une question, pas seulement rendre une case."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« J'ai autre chose à vous dire. L'haltère… — On sait. — Ah », dit Biscoteau. Il s'assied. On lui refait une fiche, sans mensonge : deux cases privées, son nom, et ce qu'il soulève vraiment.",
      demande: "Écris le constructeur : il reçoit <code>nom</code>, un <code>std::string</code>, puis <code>kilos</code>, un <code>int</code>, et remplit <code>nom_</code> et <code>kilos_</code>.",
      montre: ["class Artiste {", "    std::string nom_;", "    int kilos_;", "public:", "    @", "    const std::string& nom() const { return nom_; }", "    int kilos() const { return kilos_; }", "};"],
      reponses: ["Artiste(std::string nom, int kilos) : nom_(nom), kilos_(kilos) {}", "Artiste(const std::string& nom, int kilos) : nom_(nom), kilos_(kilos) {}", "Artiste(std::string nom, int kilos) { nom_ = nom; kilos_ = kilos; }"],
      faux: [
        { t: "Artiste(std::string nom, int kilos) {}", non: "Il reçoit tout, et il ne range rien. Les deux cases restent comme elles étaient." },
        { t: "void Artiste(std::string nom, int kilos) : nom_(nom), kilos_(kilos) {}", non: "Un constructeur ne rend rien, pas même <code>void</code>. Il porte le nom de la classe, et c'est tout." },
        { t: "Artiste(std::string nom, int kilos) : nom(nom), kilos(kilos) {}", non: "Le tiret du bas ! À gauche, la case de l'objet. À droite, ce qu'on vient de recevoir." }
      ],
      preuve: { lang: "cpp", dans: ["@", "int main() {", "    Artiste a(\"Biscoteau\", 2);", "    std::cout << a.nom() << \" \" << a.kilos() << \"\\n\";", "}"], sortie: "Biscoteau 2" },
      indices: [
        "Il porte le nom de la classe, et rien devant.",
        "Entre parenthèses, ce qu'il reçoit. Puis deux points, et la liste.",
        "Chaque case de la liste : son nom à elle, avec le tiret, et entre parenthèses, la valeur reçue."
      ],
      reussite: "Biscoteau, deux kilos. Il lit sa fiche. Il se tient plus droit qu'avant. « C'est la première fois qu'on écrit la vérité sur moi, dit-il. C'est plus léger que je ne pensais. »"
    }
  ],
  fin: "Le soir, il va se mettre dessous quand même. « Au cas où », dit-il. Neuf mètres. Elle dit merci, au noir, comme toujours. Et en bas, un monsieur qui ne soulève que deux kilos garde les bras ouverts jusqu'à ce que la lumière revienne.",
  acquis: "Tu sais écrire une classe qui naît complète, et qui ne montre que ce qu'elle veut.",
  suite: "« Ce n'est donc personne de la piste, dit la directrice. Et maintenant, mesdames et messieurs… le Carnet ! » Vingt ans de soirs. Sept mille trois cents lignes. Chaque nuit, quelqu'un a noté la hauteur, à l'encre violette. Personne ne les a jamais relues."
};

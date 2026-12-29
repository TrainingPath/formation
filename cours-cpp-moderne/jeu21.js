/* Leçon 21 — « La Dragonne aux vingt et un fils », épisode 21, le dernier : tout le C++ moderne, jusqu'au destructeur.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "La dernière main",
  decor: "fils-1-amarre",
  decorFin: "fils-0",
  avant: "Dame Amarre a retrouvé son fils. Il ne reste qu'un fil, le sien, le premier de tous. Et le Grand Souffle est là.",
  debut: "Il arrive comme une marée. Des centaines de dragons, très haut, en longues files. Les maisons tirent sur leurs ancres, et tiennent. Un seul fil. Dame Amarre l'a enroulé trois fois autour de sa main. « Je ne sais pas comment on fait, dit-elle. Montrez-moi. »",
  but: "Aide-la à ouvrir la main.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "D'abord, les autres. Vingt mains sur la place, encore crispées, par habitude. Il faut les ouvrir pour de vrai. Pas leur reflet dans la fontaine.",
      demande: "Que mets-tu à la place du trou ?",
      montre: ["std::vector<std::string> mains = {\"fermee\", \"fermee\"};", "for (@ m : mains) m = \"ouverte\";", "for (const auto& m : mains) std::cout << m << \"\\n\";"],
      choix: [
        { t: "auto", non: "Tu ouvres des copies. Les vraies mains n'ont rien senti." },
        { t: "const auto&", non: "Les vraies, oui. Mais tu as promis de ne pas y toucher." },
        { t: "auto&", oui: true },
        { t: "std::string", non: "Un nouveau texte à chaque tour. Encore des copies." }
      ],
      preuve: { lang: "cpp", sortie: "ouverte\nouverte" },
      indices: [
        "On veut changer les éléments eux-mêmes.",
        "Il faut un second nom, pas une copie.",
        "Et aucune promesse."
      ],
      reussite: "Vingt mains s'ouvrent, l'une après l'autre. Certains s'étonnent : elles étaient fermées depuis si longtemps qu'ils ne le savaient plus.",
      trouve: "<code>auto&</code> touche aux vrais éléments."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Et si je la perds ? » demande Dame Amarre. Son fils ne répond pas tout de suite. Il est assis sur le quai, sans une pierre dans les poches. Il reste là. « Demandez-lui ce qu'elle est », dit-il enfin.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Volant {", "public:", "    virtual std::string dit() const { return \"je tiens\"; }", "    virtual ~Volant() = default;", "};", "class Dragonne : public Volant {", "public:", "    std::string dit() const override { return \"je reviens\"; }", "};", "", "int main() {", "    Dragonne organdi;", "    const Volant& elle = organdi;", "    std::cout << elle.dit() << \"\\n\";", "    return 0;", "}"],
      reponses: ["je reviens"],
      faux: [
        { t: "je tiens", non: "On la désigne comme un <code>Volant</code>, mais c'est son vrai type qui répond." },
        { t: "je tiens\nje reviens", non: "Une seule des deux versions est appelée." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "<code>elle</code> est un second nom pour <code>organdi</code>.",
        "La méthode est virtuelle.",
        "Quel est le vrai type de l'objet ?"
      ],
      reussite: "Dame Amarre relit la phrase. Elle regarde son fils, qui est revenu tout seul. Elle regarde Organdi. Elle déroule un premier tour.",
      trouve: "Une méthode <code>virtual</code> : le vrai type répond."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il manque toujours une page au plan, la dernière. « C'est moi qui l'ai arrachée, dit Dame Faufile. J'avais peur de ce qu'on y lirait. » Elle te tend la page. Elle est <em>blanche</em>. « Il n'y a jamais rien eu d'écrit. »",
      demande: "Écris la fin : le destructeur de <code>Noeud</code> affiche <code>Elle est libre.</code> et passe à la ligne.",
      montre: ["class Noeud {", "public:", "    Noeud() { std::cout << \"Je te tiens.\\n\"; }", "    @", "};"],
      reponses: ["~Noeud() { std::cout << \"Elle est libre.\\n\"; }"],
      faux: [
        { t: "Noeud() { std::cout << \"Elle est libre.\\n\"; }", non: "Ça, c'est un début. Pour la fin, il faut la petite vague." },
        { t: "~Noeud() { std::cout << \"Elle est perdue.\\n\"; }", non: "Non. Relis ce que t'a dit la boulangère." },
        { t: "void ~Noeud() { std::cout << \"Elle est libre.\\n\"; }", non: "Un destructeur n'annonce rien devant lui." },
        { t: "~Noeud { std::cout << \"Elle est libre.\\n\"; }", non: "Il manque les parenthèses, même vides." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "Je te tiens.\nElle est libre.", dans: ["@", "int main() {", "    Noeud n;", "    return 0;", "}"] },
      indices: [
        "Le nom de la classe, avec le signe de la fin devant.",
        "Des parenthèses vides, des accolades.",
        "Et dedans, l'affichage qu'on te demande."
      ],
      reussite: "La page est pleine. Deuxième tour. Troisième. Dame Amarre ouvre les doigts. Et rien ne se passe. Le fil reste <em>tendu</em>. De l'autre côté, là-haut, c'est Organdi qui ne lâche pas.",
      trouve: "Le destructeur dit ce qui se passe à la fin. C'est toi qui l'écris."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Toute sa vie, elle a cru que c'était <em>elle</em> qui retenait le village. Dame Amarre met ses mains en porte-voix. « Va ! Nous, on tient bon ! » L'œil doré se ferme, et se rouvre. Tu connais la suite. Écris-la.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Noeud {", "public:", "    ~Noeud() { std::cout << \"Elle est libre.\\n\"; }", "};", "", "int main() {", "    auto port = std::make_shared<Noeud>();", "    {", "        auto organdi = port;", "        std::cout << \"Deux.\\n\";", "    }", "    std::cout << \"Une.\\n\";", "    return 0;", "}"],
      reponses: ["Deux.\nUne.\nElle est libre."],
      faux: [
        { t: "Deux.\nElle est libre.\nUne.", non: "Quand la première main s'ouvre, l'autre tient encore." },
        { t: "Deux.\nUne.", non: "Il reste une ligne. La plus importante. Quand <code>main</code> se termine, la dernière main s'ouvre." },
        { t: "Elle est libre.\nDeux.\nUne.", non: "C'est la fin, pas le début. Suis les accolades." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Suis les accolades : chacune ouvre une main quand elle se ferme.",
        "La première ne défait rien : il en reste une.",
        "Après <code>return 0;</code>, la dernière s'ouvre, et le destructeur parle."
      ],
      reussite: "Deux. Une. Le nœud rouge se défait, tout seul, comme s'il n'avait attendu que cela. Et le fil retombe doucement sur le quai."
    }
  ],
  fin: "Organdi passe au-dessus des toits, bas, très bas, assez pour que chacun touche la soie. Puis elle monte, rejoint les autres, et devient petite, petite comme un mouchoir. Sur la place, tout le monde a la main levée. Toutes les mains sont ouvertes.",
  acquis: "Tu as traversé tout le C++ moderne, du premier salut à la dernière accolade.",
  suite: "Au printemps, un matin, un fil de soie pend du ciel, devant la fenêtre de l'atelier. Il n'est noué à rien. Personne ne le tient. Tison lève le nez. « Elle est <em>revenue</em> ? — Bien sûr, dit Dame Faufile. C'est à cela qu'on le sait. »"
};

/* Leçon 12 — « La Dragonne aux vingt et un fils », épisode 12 : héritage, virtual, override, polymorphisme.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "Ce qui répond",
  decor: "fils-10",
  avant: "Le Coupe-fil, c'est Monsieur Delest, le maire, qui ne pèse rien. Il jure qu'Organdi n'est pas ce qu'on croit.",
  debut: "Dix fils. Un panier, un maire au bout d'une ficelle, et Organdi juste au-dessus. « Sur son étiquette, il y a écrit <em>cerf-volant</em>, dit-il. Tout le monde lit l'étiquette, et s'arrête là. Moi, une nuit, je lui ai dit bonsoir. »",
  but: "Appelle Organdi, et écoute.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "D'abord, un essai avec du papier. Un cerf-volant est un <code>Volant</code>. Il reçoit tout ce que les Volants savent faire, sans qu'on ait à le réécrire.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Volant {", "protected:", "    std::string nom_;", "public:", "    Volant(std::string nom) : nom_(nom) {}", "    std::string nom() const { return nom_; }", "};", "", "class CerfVolant : public Volant {", "public:", "    CerfVolant(std::string nom) : Volant(nom) {}", "};", "", "int main() {", "    CerfVolant c(\"Losange\");", "    std::cout << c.nom() << \"\\n\";", "    return 0;", "}"],
      reponses: ["Losange"],
      faux: [
        { t: "CerfVolant", non: "C'est le nom de la classe. La méthode rend ce qui est rangé dans <code>nom_</code>." },
        { t: "nom_", non: "Pas le nom de la boîte : ce qu'il y a dedans." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "La méthode <code>nom</code> est écrite dans la classe parente.",
        "La fille en hérite, et son constructeur passe le nom à la parente.",
        "Quel nom lui a-t-on donné dans <code>main</code> ?"
      ],
      reussite: "Losange. Un cerf-volant honnête, en papier. Il dit son nom, et il claque au vent. Rien de plus.",
      trouve: "Une classe fille reçoit les données et les méthodes de sa parente."
    },
    {
      type: "toucher", code: true,
      recit: "On ne connaît Organdi que comme un <code>Volant</code>. C'est ce que dit l'étiquette. Pour que ce soit elle qui réponde, telle qu'elle <em>est</em>, il manque un seul mot, dans la classe parente.",
      demande: "Quel mot laisse répondre le vrai type ?",
      montre: ["class Volant {", "public:", "    @ std::string cri() const { return \"flap flap\"; }", "    virtual ~Volant() = default;", "};", "", "class Dragonne : public Volant {", "public:", "    std::string cri() const { return \"GRRAOU\"; }", "};", "", "void appeler(const Volant& v) { std::cout << v.cri() << \"\\n\"; }"],
      choix: [
        { t: "const", non: "« Flap flap. » On a demandé à l'étiquette, et l'étiquette a répondu." },
        { t: "inline", non: "« Flap flap. » Rien n'a changé : on appelle toujours la version de la parente." },
        { t: "virtual", oui: true },
        { t: "override", non: "Celui-là se met chez la fille, derrière. Ici, il n'y a rien à redéfinir." }
      ],
      preuve: { lang: "cpp", sortie: "GRRAOU", dans: ["@", "int main() {", "    Dragonne organdi;", "    appeler(organdi);", "    return 0;", "}"] },
      indices: [
        "Ce mot veut dire : une fille pourra redéfinir ceci.",
        "Il est déjà sur la ligne d'en dessous, devant le destructeur.",
        "Il commence par un v."
      ],
      reussite: "Le silence. Puis cela arrive. Pas du vent, pas de la soie : de <em>dedans</em>. Énorme, et très doux. Le panier en tremble jusqu'à l'osier.",
      trouve: "Avec <code>virtual</code>, c'est le vrai type de l'objet qui répond."
    },
    {
      type: "toucher", code: true,
      recit: "Tison veut répondre aussi. Il écrit sa façon de voler, et ajoute <code>override</code> : « Je redéfinis ce que dit ma parente. » Le compilateur vérifie. Et il trouve une promesse oubliée.",
      demande: "Quelle ligne le compilateur refuse-t-il ?",
      choix: [
        { t: "class Volant { public: virtual void voler() const {} virtual ~Volant() = default; };", non: "La classe parente. Sa méthode promet de ne rien changer : <code>const</code>." },
        { t: "class Mouette : public Volant { public: void voler() const override {} };", non: "Même nom, même promesse : c'est bien une redéfinition." },
        { t: "class Tison : public Volant { public: void voler() override {} };", oui: true },
        { t: "class Feuille : public Volant { };", non: "Elle ne redéfinit rien. Elle vole comme sa parente. C'est permis." }
      ],
      preuve: { lang: "cpp", refuse: true, dans: ["@", "int main() { return 0; }"] },
      indices: [
        "<code>override</code> demande : est-ce bien la même méthode ?",
        "Compare les signatures, mot à mot.",
        "Il y en a une où il manque un <code>const</code>."
      ],
      reussite: "« <em>Marked override, but does not override</em> », traduit Dame Faufile. En clair : Tison volait dans son coin. On le remet dans la famille.",
      trouve: "<code>override</code> fait vérifier qu'on redéfinit bien la bonne méthode."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il faut corriger l'étiquette. Pas l'arracher : Organdi est bien un <code>Volant</code>. Mais elle a son cri à elle.",
      demande: "Écris la classe <code>Dragonne</code> : elle hérite de <code>Volant</code>, et redéfinit <code>cri</code>, qui rend le texte <code>GRRAOU</code>.",
      montre: ["class Volant {", "public:", "    virtual std::string cri() const { return \"flap flap\"; }", "    virtual ~Volant() = default;", "};", "", "@"],
      reponses: [
        "class Dragonne : public Volant {\npublic:\n    std::string cri() const override { return \"GRRAOU\"; }\n};",
        "class Dragonne : public Volant {\npublic:\n    std::string cri() const override {\n        return \"GRRAOU\";\n    }\n};"
      ],
      faux: [
        { t: "class Dragonne : public Volant {\npublic:\n    std::string cri() const { return \"GRRAOU\"; }\n};", marche: true, non: "Elle répond. Mais ajoute le mot qui fait vérifier la signature : un jour, il te sauvera." },
        { t: "class Dragonne {\npublic:\n    std::string cri() const { return \"GRRAOU\"; }\n};", non: "Tu l'as sortie de la famille des Volants. Il manque les deux points, et la suite." },
        { t: "class Dragonne : public Volant {\npublic:\n    std::string cri() override { return \"GRRAOU\"; }\n};", non: "La même faute que Tison : il manque la promesse." },
        { t: "class Dragonne : public Volant {\n    std::string cri() const override { return \"GRRAOU\"; }\n}", non: "Une classe se termine par un point-virgule." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "flap flap\nGRRAOU", dans: ["@", "void appeler(const Volant& v) { std::cout << v.cri() << \"\\n\"; }", "int main() {", "    Volant papier;", "    Dragonne organdi;", "    appeler(papier);", "    appeler(organdi);", "    return 0;", "}"] },
      indices: [
        "<code>class</code>, son nom, deux points, <code>public</code>, le nom de la parente.",
        "Sous <code>public:</code>, la même méthode que la parente, sans <code>virtual</code>, avec un mot de plus à la fin.",
        "Elle rend un texte entre guillemets. Et la classe finit par un point-virgule."
      ],
      reussite: "« Flap flap », dit le papier. « GRRAOU », dit Organdi. Déclarée cerf-volant. En vrai, dragonne."
    }
  ],
  fin: "Une paupière de soie se soulève. Dessous, il y a un œil. Il est doré, il est calme, et il te regarde. En bas, dans la rue, plus une charrette ne roule. Tout Tiens-Bon a entendu. Quelqu'un dit : « Elle est <em>vivante</em>. » Quelqu'un d'autre lâche son panier.",
  acquis: "Tu sais laisser chaque objet répondre selon ce qu'il est vraiment.",
  suite: "« Dans neuf jours passe le Grand Souffle, dit Monsieur Delest. Avec lui, tous les dragons du ciel. Elle voudra les suivre. Attachée, elle se <em>déchirera</em>. » Il montre les fils. « Je n'ai rien trouvé d'autre. »"
};

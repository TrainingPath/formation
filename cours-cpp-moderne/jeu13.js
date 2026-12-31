/* Leçon 13 — « La Dragonne aux vingt et un fils », épisode 13 : méthode virtuelle pure, classe abstraite, contrat.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "Le contrat des Volants",
  decor: "fils-9",
  decorFin: "fils-9-amarre",
  avant: "Organdi est une vraie dragonne. Dans huit jours passe le Grand Souffle : attachée, elle se déchirera.",
  debut: "Sur la place, c'est le vacarme. Les uns pleurent, les autres l'ont toujours su. Monsieur Delest lit un très vieux contrat, celui de tous ceux qui suivent le Grand Souffle. Un seul article : <em>savoir voler</em>. Il ne dit pas comment. Il l'exige. Tison demande une plume pour signer.",
  but: "Comprends le contrat avant de signer.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Le contrat s'écrit avec une méthode sans corps, et <code>= 0</code> à la place. Personne n'est « un Volant », tout court. On est une mouette, une dragonne. Il faut être <em>quelqu'un</em>.",
      demande: "Quelle ligne le compilateur refuse-t-il ?",
      choix: [
        { t: "class Volant { public: virtual void voler() const = 0; virtual ~Volant() = default; };", non: "Le contrat lui-même. Il annonce, il ne fait rien. C'est permis." },
        { t: "class Mouette : public Volant { public: void voler() const override {} };", non: "Elle remplit le contrat : elle dit comment elle vole." },
        { t: "Mouette rieuse;", non: "Une mouette bien précise. Tout va bien." },
        { t: "Volant quelconque;", oui: true },
        { t: "const Volant& invite = rieuse;", non: "On peut <em>désigner</em> quelqu'un par le contrat qu'il a signé." }
      ],
      preuve: { lang: "cpp", refuse: true },
      indices: [
        "Une seule de ces classes a une méthode sans corps.",
        "On ne peut pas fabriquer d'objet avec elle.",
        "Désigner n'est pas fabriquer : cherche l'objet."
      ],
      reussite: "« Volant quelconque », répète le compilateur, et il le raye. On ne signe pas « quelqu'un » au bas d'un contrat.",
      trouve: "Une classe avec une méthode <code>= 0</code> est abstraite : pas d'objet."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans la file d'attente, il y a une mouette et une graine de pissenlit. Le contrat est le même. La façon, pas du tout.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Volant { public: virtual void voler() const = 0; virtual ~Volant() = default; };", "class Mouette : public Volant {", "public:", "    void voler() const override { std::cout << \"elle bat des ailes\\n\"; }", "};", "class Graine : public Volant {", "public:", "    void voler() const override { std::cout << \"elle se laisse porter\\n\"; }", "};", "void depart(const Volant& v) { v.voler(); }", "", "int main() {", "    Graine g;", "    Mouette m;", "    depart(g);", "    depart(m);", "    return 0;", "}"],
      reponses: ["elle se laisse porter\nelle bat des ailes"],
      faux: [
        { t: "elle bat des ailes\nelle se laisse porter", non: "Regarde l'ordre des appels dans <code>main</code>." },
        { t: "elle bat des ailes\nelle bat des ailes", non: "Chacune répond avec sa propre façon de voler." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "<code>depart</code> ne connaît que le contrat.",
        "C'est le vrai type de l'objet qui répond.",
        "La graine part en premier."
      ],
      reussite: "« Celle-là me ressemble », dit Monsieur Delest en regardant s'éloigner la graine. C'est la première fois qu'il en parle en souriant.",
      trouve: "Un seul contrat, et chaque classe a sa façon de le remplir."
    },
    {
      type: "toucher", code: true,
      recit: "Quelqu'un a recopié le contrat, et l'a « amélioré ». Du coup, n'importe quoi peut le signer sans rien savoir faire. Une brouette attend déjà dans la file.",
      demande: "Que faut-il écrire pour que voler devienne <em>obligatoire</em> ?",
      montre: ["class Volant {", "public:", "    virtual void voler() const @", "    virtual ~Volant() = default;", "};"],
      choix: [
        { t: "{}", non: "Un corps vide : voler consiste à ne rien faire. La brouette remercie." },
        { t: "= 0;", oui: true },
        { t: "= default;", non: "Le compilateur sait inventer un destructeur. Pas une façon de voler." },
        { t: ";", non: "Une promesse sans suite : au moment de tout relier, il manque un morceau." }
      ],
      preuve: { lang: "cpp", sortie: "contrat", dans: ["@", "class Mouette : public Volant { public: void voler() const override {} };", "int main() {", "    Mouette m;", "    m.voler();", "    std::cout << (std::is_abstract_v<Volant> ? \"contrat\" : \"decoration\") << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "Il faut une méthode sans aucun corps, et le dire.",
        "On l'appelle « virtuelle pure ».",
        "Un signe égal, un zéro, un point-virgule."
      ],
      reussite: "La brouette repart, vexée. Une feuille morte reste. Elle, dit Dame Faufile, elle a de l'expérience.",
      trouve: "<code>= 0</code> : chaque fille doit fournir son propre code."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Au tour de Tison. Il a déjà la plume. « Et comment volez-vous ? » demande Monsieur Delest. Un silence. « Avec élégance », dit Tison. On lui demande d'être précis.",
      demande: "Écris la classe <code>Tison</code> : elle hérite de <code>Volant</code>, et <code>voler</code> affiche <code>chute elegante</code>, puis passe à la ligne.",
      montre: ["class Volant {", "public:", "    virtual void voler() const = 0;", "    virtual ~Volant() = default;", "};", "", "@"],
      reponses: [
        "class Tison : public Volant {\npublic:\n    void voler() const override { std::cout << \"chute elegante\\n\"; }\n};",
        "class Tison : public Volant {\npublic:\n    void voler() const override {\n        std::cout << \"chute elegante\\n\";\n    }\n};"
      ],
      faux: [
        { t: "class Tison : public Volant {\npublic:\n    void voler() const { std::cout << \"chute elegante\\n\"; }\n};", marche: true, non: "Signé, mais personne n'a vérifié. Ajoute le mot qui fait comparer avec le contrat." },
        { t: "class Tison : public Volant {\npublic:\n    void tomber() const { std::cout << \"chute elegante\\n\"; }\n};", non: "Le contrat dit <em>voler</em>. Ne joue pas sur les mots." },
        { t: "class Tison : public Volant {\npublic:\n    void voler() const = 0;\n};", non: "Tu as recopié l'exigence au lieu d'y répondre." },
        { t: "class Tison : public Volant {\n    void voler() const override { std::cout << \"chute elegante\\n\"; }\n}", non: "Il manque le point-virgule après la dernière accolade." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "chute elegante", dans: ["@", "int main() {", "    Tison t;", "    const Volant& v = t;", "    v.voler();", "    return 0;", "}"] },
      indices: [
        "La première ligne : la classe, son nom, deux points, <code>public</code>, le contrat.",
        "Sous <code>public:</code>, la même méthode que dans le contrat, avec le mot qui fait vérifier.",
        "Son corps affiche un texte. Et un point-virgule après la dernière accolade."
      ],
      reussite: "« Chute élégante », lit Monsieur Delest. Il pèse la chose. « C'est recevable. » Tison encadre le contrat."
    }
  ],
  fin: "« Personne ne signera rien. » La place se tait. Dame Amarre, la capitaine du port, a une corde sur chaque épaule. « Cette bête est à nous. Ce qu'on aime, on l'attache. J'ai déjà laissé partir quelqu'un, <em>une fois</em>. » Et elle refait, elle-même, un tour à chaque nœud.",
  acquis: "Tu sais écrire un contrat, et le faire respecter.",
  suite: "Elle a raison sur un point, et personne n'y avait pensé. Les fils tiennent la dragonne. Mais ils tiennent aussi les <em>toits</em>. Si on les coupe tous, c'est Tiens-Bon qui s'envole. « Il faut des ancres, dit Dame Faufile. De toutes les tailles. »"
};

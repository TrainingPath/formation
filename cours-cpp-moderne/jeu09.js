/* Leçon 9 — « La Dragonne aux vingt et un fils », épisode 9 : class, private et public, méthode const, objets indépendants.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "Le dedans ne regarde personne",
  decor: "soierie",
  avant: "Au cœur du grand nœud, un collier minuscule, élargi des dizaines de fois. Dame Faufile en sait plus qu'elle ne dit.",
  debut: "Sur le plan du Nœud, deux colonnes. D'un côté, <code>public</code> : ce que n'importe qui peut lui demander. De l'autre, <code>private</code> : ce qu'il garde pour lui. « Une classe, dit Dame Faufile, c'est quelqu'un de bien élevé. On lui parle. On ne fouille pas dans ses poches. »",
  but: "Apprends à parler au Nœud sans le forcer.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tison, lui, fouille. Il a trouvé où le Nœud range le nombre de fils, et il veut y mettre zéro, « pour voir ». On n'a pas eu le temps de l'arrêter. Le compilateur, si.",
      demande: "Quelle ligne le compilateur refuse-t-il ?",
      choix: [
        { t: "class Noeud { int fils_ = 13; public: int fils() const { return fils_; } };", non: "La classe elle-même. Sans rien préciser, le début est privé. Puis vient <code>public</code>." },
        { t: "Noeud n;", non: "On fabrique un Nœud d'après le plan." },
        { t: "std::cout << n.fils() << \"\\n\";", non: "On lui <em>demande</em>, poliment, par une méthode publique." },
        { t: "n.fils_ = 0;", oui: true }
      ],
      preuve: { lang: "cpp", refuse: true },
      indices: [
        "Une seule ligne touche directement au dedans.",
        "Le petit trait à la fin du nom prévient : c'est privé.",
        "Cherche celle qui n'utilise pas de méthode."
      ],
      reussite: "« Privé », dit le compilateur. Tison retire sa patte. Dame Faufile a l'air très soulagée. Un peu trop, peut-être.",
      trouve: "Dans une classe, ce qui est <code>private</code> ne se touche que de l'intérieur."
    },
    {
      type: "toucher", code: true,
      recit: "La méthode <code>fils</code> regarde, et ne change rien. Il faut qu'elle le <em>promette</em>. Sinon, quand on prête le Nœud en lecture seule, le compilateur ne la laisse pas entrer.",
      demande: "Quel mot fait-il promettre ?",
      montre: ["class Noeud {", "    int fils_ = 13;", "public:", "    int fils() @ { return fils_; }", "};", "", "void lire(const Noeud& n) {", "    std::cout << n.fils() << \"\\n\";", "}"],
      choix: [
        { t: "const", oui: true },
        { t: "private", non: "Celui-là se met en tête de colonne, pas derrière une méthode." },
        { t: "return", non: "Il est déjà dans le corps. Rendre une valeur n'est pas une promesse." },
        { t: "auto", non: "Personne n'a rien à deviner, ici. On veut une promesse." }
      ],
      preuve: { lang: "cpp", sortie: "13", dans: ["@", "int main() {", "    Noeud n;", "    lire(n);", "    return 0;", "}"] },
      indices: [
        "C'est le mot de la pierre gravée.",
        "Placé derrière les parenthèses, il veut dire : je ne change rien à l'objet.",
        "Cinq lettres."
      ],
      reussite: "Treize. Une promesse après les parenthèses, et la porte s'ouvre. « On devrait en mettre partout », dit Dame Faufile, sans regarder personne.",
      trouve: "<code>const</code> après la méthode : elle ne change pas l'objet."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le plan est unique, mais on fabrique autant de fils qu'on veut. Et chacun garde ses mètres à lui.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Fil {", "    int metres_ = 10;", "public:", "    void allonger(int m) { metres_ += m; }", "    int metres() const { return metres_; }", "};", "", "int main() {", "    Fil port, moulin;", "    port.allonger(5);", "    std::cout << port.metres() << \" \" << moulin.metres() << \"\\n\";", "    return 0;", "}"],
      reponses: ["15 10"],
      faux: [
        { t: "15 15", non: "Allonger l'un n'allonge pas l'autre : chaque objet a ses propres données." },
        { t: "5 10", non: "<code>+=</code> ajoute aux dix mètres de départ." },
        { t: "10 10", non: "Le fil du port a bien été allongé." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Deux objets, deux fois <code>metres_</code>.",
        "Un seul des deux reçoit l'ordre.",
        "Dix et cinq pour l'un, dix pour l'autre."
      ],
      reussite: "Le fil du port est toujours le plus long. Dame Amarre lui donne du mou elle-même, chaque dimanche, à la main. Elle ne laisse personne y toucher.",
      trouve: "Chaque objet a sa propre copie des attributs."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il manque une question au plan : « Est-ce que ça tiendra encore cette nuit ? » Au-dessus de cinq fils, oui. En dessous, Dame Faufile préfère ne pas répondre.",
      demande: "Écris la méthode <code>solide</code> : elle rend vrai si <code>fils_</code> est plus grand que 5, et promet de ne rien changer.",
      montre: ["class Noeud {", "    int fils_ = 13;", "public:", "    void perdre(int n) { fils_ -= n; }", "    @", "};"],
      reponses: [
        "bool solide() const { return fils_ > 5; }",
        "bool solide() const {\n    return fils_ > 5;\n}",
        "bool solide() const { return 5 < fils_; }",
        "bool solide() const { return fils_ >= 6; }"
      ],
      faux: [
        { t: "bool solide() { return fils_ > 5; }", non: "Elle ne promet rien : en lecture seule, on ne pourra pas l'appeler." },
        { t: "void solide() const { return fils_ > 5; }", non: "<code>void</code>, c'est ne rien rendre. Il faut rendre vrai ou faux." },
        { t: "bool solide() const { fils_ > 5; }", non: "La question est posée, mais la réponse n'est pas rendue." },
        { t: "bool solide(fils_) const { return fils_ > 5; }", non: "Elle est déjà à l'intérieur : <code>fils_</code> est sous sa main, pas besoin de le lui donner." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "13 fils : solide\n4 fils : pas solide", dans: ["@", "void dire(int n, const Noeud& noeud) { std::cout << n << \" fils : \" << (noeud.solide() ? \"solide\" : \"pas solide\") << \"\\n\"; }", "int main() {", "    Noeud noeud;", "    dire(13, noeud);", "    noeud.perdre(9);", "    dire(4, noeud);", "    return 0;", "}"] },
      indices: [
        "Vrai ou faux : quel est ce genre ?",
        "Le nom, des parenthèses vides, la promesse, puis les accolades.",
        "Dedans : rendre le résultat de la comparaison."
      ],
      reussite: "Le Nœud répond, sans livrer ce qu'il a dans le ventre. « Bien élevé », dit Dame Faufile. Et elle referme le tiroir, à clé."
    }
  ],
  fin: "Tison dresse une liste de suspects. « Des ciseaux d'argent à la ceinture. Une clé dans le chignon. Un billet dans la poche. Et elle sort <em>toutes les nuits</em>, avec un seau couvert d'un torchon. » C'est vrai. La liste ne compte qu'un nom, écrit en très gros.",
  acquis: "Tu sais écrire une classe qui répond aux questions sans montrer ses poches.",
  suite: "Douze. Et la voilà qui se glisse dehors, le seau au bras, le long du mur. Comment s'appelle-t-elle, déjà ? Dame <em>Faufile</em>. « Je le savais », souffle Tison. Vous soufflez la lampe, et vous la suivez."
};

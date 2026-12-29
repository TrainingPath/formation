/* Leçon 10 — « La Dragonne aux vingt et un fils », épisode 10 : constructeur, liste d'initialisation, destructeur, RAII.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "La page arrachée",
  decor: "fils-12-nuit",
  avant: "Dame Faufile sort toutes les nuits avec un seau. Tison en est sûr : le Coupe-fil, c'est elle.",
  debut: "Elle marche vite, sans lumière. Vous, vous avez une lanterne d'atelier, un très bon modèle : elle s'allume toute seule quand on la crée, et s'éteint toute seule dès qu'on n'en a plus l'usage. « On ne peut pas l'oublier allumée, dit Tison. C'est prévu dans le plan. »",
  but: "Suis Dame Faufile sans te faire voir.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Un geste à la naissance, le constructeur. Un geste à la fin, le destructeur, avec son signe en forme de petite vague : <code>~</code>. Et la fin, c'est l'accolade qui ferme.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Lanterne {", "public:", "    Lanterne() { std::cout << \"clic\\n\"; }", "    ~Lanterne() { std::cout << \"clac\\n\"; }", "};", "", "int main() {", "    {", "        Lanterne l;", "        std::cout << \"on avance\\n\";", "    }", "    std::cout << \"noir\\n\";", "    return 0;", "}"],
      reponses: ["clic\non avance\nclac\nnoir"],
      faux: [
        { t: "clic\non avance\nnoir\nclac", non: "Elle s'éteint à l'accolade qui ferme <em>son</em> bloc, pas à la fin du programme." },
        { t: "clic\nclac\non avance\nnoir", non: "Elle reste allumée tant que le bloc n'est pas fini." },
        { t: "on avance\nnoir", non: "Naître et finir, cela se voit : les deux gestes s'exécutent tout seuls." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Le constructeur parle dès que <code>l</code> est créée.",
        "Le destructeur parle quand son bloc se ferme.",
        "Ensuite seulement vient la dernière ligne de <code>main</code>."
      ],
      reussite: "Clic. On avance. Clac. Le noir, juste à temps : elle vient de se retourner. Tison retient son souffle, et une toute petite fumée.",
      trouve: "Le destructeur s'exécute tout seul, à la fin du bloc."
    },
    {
      type: "toucher", code: true,
      recit: "Une lanterne doit naître avec de l'huile. Pas après : <em>avec</em>. Entre les parenthèses et les accolades, il y a un endroit pour ça.",
      demande: "Que mets-tu à la place du trou ?",
      montre: ["class Lanterne {", "    int heures_;", "public:", "    Lanterne(int heures) @", "    int heures() const { return heures_; }", "};"],
      choix: [
        { t: ": heures(heures_) {}", non: "À l'envers : tu verses la lanterne vide dans le bidon." },
        { t: ": heures_(heures) {}", oui: true },
        { t: "= heures_ {}", non: "Un signe égal, ici ? La liste commence par deux points." },
        { t: "{ heures = heures_; }", non: "Tu remplis le paramètre avec le vide de la lanterne. Dans l'attribut, il reste n'importe quoi." }
      ],
      preuve: { lang: "cpp", sortie: "3 heures", dans: ["@", "int main() {", "    Lanterne l(3);", "    std::cout << l.heures() << \" heures\\n\";", "    return 0;", "}"] },
      indices: [
        "Deux points, puis l'attribut, puis entre parenthèses ce qu'on y met.",
        "L'attribut, c'est celui qui porte le petit trait.",
        "Et des accolades vides : tout est déjà fait."
      ],
      reussite: "Trois heures d'huile. Elle descend vers le bord de la falaise. Le seau balance. Il sent très fort le poisson.",
      trouve: "La liste d'initialisation : <code>: attribut_(valeur)</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Vous avez semé des petites bornes, pour retrouver le chemin. Au retour, on les ramasse. La dernière posée est la première qu'on retrouve.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Borne {", "    std::string nom_;", "public:", "    Borne(std::string nom) : nom_(nom) {}", "    ~Borne() { std::cout << nom_ << \"\\n\"; }", "};", "", "int main() {", "    Borne a(\"atelier\");", "    Borne b(\"falaise\");", "    return 0;", "}"],
      reponses: ["falaise\natelier"],
      faux: [
        { t: "atelier\nfalaise", non: "On les défait dans l'ordre inverse de leur naissance." },
        { t: "falaise", non: "Les deux finissent, et les deux le disent." },
        { t: "a\nb", non: "Le destructeur affiche le nom rangé <em>dedans</em>." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Rien ne s'affiche avant la fin de <code>main</code>.",
        "À la fin, les deux objets sont détruits.",
        "Le dernier né part le premier."
      ],
      reussite: "Au bord du vide, Dame Faufile pose son seau, et siffle deux notes. Une ombre immense descend sans un bruit. Un claquement de mâchoires. Le seau est vide.",
      trouve: "Les objets sont détruits dans l'ordre inverse de leur naissance."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Elle vient de nourrir le <em>vent</em> ? » souffle Tison. Il faut filer. Le panier doit se replier tout seul, sans qu'on y pense. Cela s'écrit dans son plan.",
      demande: "Écris le destructeur de <code>Panier</code> : il affiche <code>On replie.</code> et passe à la ligne.",
      montre: ["class Panier {", "public:", "    Panier() { std::cout << \"On deplie.\\n\"; }", "    @", "};"],
      reponses: ["~Panier() { std::cout << \"On replie.\\n\"; }"],
      faux: [
        { t: "Panier() { std::cout << \"On replie.\\n\"; }", non: "Celui-là, c'est le constructeur, et il y en a déjà un. Il manque la petite vague." },
        { t: "~panier() { std::cout << \"On replie.\\n\"; }", non: "Exactement le nom de la classe, majuscule comprise." },
        { t: "void ~Panier() { std::cout << \"On replie.\\n\"; }", non: "Ni constructeur ni destructeur n'annoncent ce qu'ils rendent." },
        { t: "~Panier { std::cout << \"On replie.\\n\"; }", non: "Même vide, une paire de parenthèses." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "On deplie.\nOn s'en va.\nOn replie.", dans: ["@", "int main() {", "    Panier p;", "    std::cout << \"On s'en va.\\n\";", "    return 0;", "}"] },
      indices: [
        "Le nom de la classe, avec un signe devant.",
        "Le signe en forme de vague : <code>~</code>. Puis des parenthèses vides.",
        "Et des accolades, avec l'affichage dedans."
      ],
      reussite: "Personne n'a rien demandé, et le panier s'est replié. Avec Tison dedans. Il voyage donc plié, jusqu'à l'atelier."
    }
  ],
  fin: "Le tiroir est resté ouvert. Le plan du Nœud est là, avec son constructeur : le premier fil, la première nuit. Et tout en bas, une petite vague, suivie de son nom : <code>~Noeud()</code>. Ce qui se passe à la fin. Le reste de la page est <em>arraché</em>.",
  acquis: "Tu sais faire naître un objet complet, et le laisser ranger derrière lui.",
  suite: "Quelqu'un sait comment cela finit, et ne veut pas qu'on le lise. « Demain, je tends un piège », dit Tison. Il a trouvé un pot de teinture bleue. Il va peindre les fils, tous. Il en a déjà sur le museau."
};

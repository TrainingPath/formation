/* Leçon 17 — « La Dragonne aux vingt et un fils », épisode 17 : shared_ptr, unique_ptr, std::move, make_shared.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "Le mot du plan",
  decor: "fils-5",
  avant: "Dame Amarre a noué le premier fil pour ne pas perdre Organdi, comme elle avait perdu son fils.",
  debut: "Cinq fils, quatre jours. Dame Faufile a déplié le plan du Nœud sur la place, devant tout le monde. « Une seule chose, tenue par plusieurs mains : c'est un <code>shared_ptr</code>. Il compte les mains. Et regardez ce qui est écrit : elle n'est <em>libérée</em> que lorsque la dernière s'ouvre. »",
  but: "Fais comprendre au village ce que veut dire ce mot.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "On essaie avec un ruban. <code>use_count()</code> dit combien de mains le tiennent. Une main de plus, une main de moins. Une main s'ouvre quand son bloc se ferme.",
      demande: "Qu'affiche ce programme ?",
      montre: ["auto port = std::make_shared<std::string>(\"ruban\");", "std::cout << port.use_count() << \"\\n\";", "{", "    auto four = port;", "    std::cout << port.use_count() << \"\\n\";", "}", "std::cout << port.use_count() << \"\\n\";"],
      reponses: ["1\n2\n1"],
      faux: [
        { t: "1\n2\n2", non: "À l'accolade, <code>four</code> disparaît : sa main s'ouvre." },
        { t: "1\n1\n1", non: "Copier un <code>shared_ptr</code>, c'est ajouter une main." },
        { t: "0\n1\n0", non: "Dès la première ligne, quelqu'un le tient." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "À la naissance, une seule main.",
        "Dans le bloc, une seconde main prend le même ruban.",
        "Le bloc se ferme : combien de mains reste-t-il ?"
      ],
      reussite: "Une, deux, une. Le ruban n'est jamais tombé. La boulangère regarde le ruban. Puis elle regarde sa propre main, avec le fil dedans.",
      trouve: "Copier un <code>shared_ptr</code> ajoute un propriétaire au même objet."
    },
    {
      type: "toucher", code: true,
      recit: "« Et une chose qu'on tient seul ? » demande Tison, la patte sur son contrat encadré. Il y a un mot pour cela aussi : <code>unique_ptr</code>. Une seule main. On ne partage pas. On <em>donne</em>, ou l'on garde.",
      demande: "Quelle ligne le compilateur refuse-t-il ?",
      choix: [
        { t: "auto contrat = std::make_unique<std::string>(\"voler\");", non: "Un contrat, une seule main." },
        { t: "std::cout << *contrat << \"\\n\";", non: "On le lit, sans le prendre à personne." },
        { t: "auto double_ = contrat;", oui: true },
        { t: "auto suivant = std::move(contrat);", non: "Là, on le <em>donne</em>. L'ancienne main est vide, la nouvelle le tient." },
        { t: "std::cout << *suivant << \"\\n\";", non: "C'est maintenant à lui qu'il faut s'adresser." }
      ],
      preuve: { lang: "cpp", refuse: true },
      indices: [
        "Une chose à une seule main ne se copie pas.",
        "Deux lignes changent de main. L'une donne, l'autre copie.",
        "Cherche le signe égal sans <code>std::move</code>."
      ],
      reussite: "« Pas de double », confirme le compilateur. Tison serre le cadre contre lui. On peut le lui prendre. On ne peut pas le lui <em>copier</em>.",
      trouve: "Un <code>unique_ptr</code> ne se copie pas : on le donne, avec <code>std::move</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Et à la fin ? Quand la dernière main s'ouvre ? » demande la boulangère, tout bas. On remplace le ruban par un petit Nœud, qui parle quand on le défait.",
      demande: "Qu'affiche ce programme ?",
      montre: ["struct Noeud { ~Noeud() { std::cout << \"defait\\n\"; } };", "", "int main() {", "    auto port = std::make_shared<Noeud>();", "    {", "        auto four = port;", "    }", "    std::cout << \"le four a lache\\n\";", "    return 0;", "}"],
      reponses: ["le four a lache\ndefait"],
      faux: [
        { t: "defait\nle four a lache", non: "Quand <code>four</code> disparaît, <code>port</code> tient encore : rien n'est défait." },
        { t: "le four a lache", non: "À la fin de <code>main</code>, la dernière main s'ouvre aussi." },
        { t: "defait\nle four a lache\ndefait", non: "Il n'y a qu'un seul Nœud. Il ne se défait qu'une fois." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Combien de Nœuds ? Un seul, tenu par deux mains.",
        "La première qui s'ouvre ne défait rien.",
        "La seconde s'ouvre à la fin de <code>main</code>."
      ],
      reussite: "Une main lâche, et rien ne tombe. Il faut que <em>toutes</em> s'ouvrent. Un murmure fait le tour de la place. Personne n'est coupable tout seul. Personne ne retient tout seul.",
      trouve: "L'objet n'est libéré qu'avec son <em>dernier</em> propriétaire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dame Faufile te passe la plume. Le vrai Nœud doit être refait dans les règles, une fois, au propre : partagé, compté, et sans que personne n'ait à penser à le défaire.",
      demande: "Déclare <code>noeud</code> : un <code>Noeud</code> partagé, construit avec le texte <code>rouge</code> et l'entier 5. Laisse deviner le genre.",
      montre: ["struct Noeud {", "    std::string couleur; int fils;", "    Noeud(std::string c, int f) : couleur(c), fils(f) {}", "};", "", "int main() {", "    @", "    auto autre = noeud;", "    std::cout << autre->couleur << \" \" << noeud.use_count() << \"\\n\";", "    return 0;", "}"],
      reponses: [
        "auto noeud = std::make_shared<Noeud>(\"rouge\", 5);",
        "std::shared_ptr<Noeud> noeud = std::make_shared<Noeud>(\"rouge\", 5);"
      ],
      faux: [
        { t: "auto noeud = std::make_unique<Noeud>(\"rouge\", 5);", non: "Une seule main ! À la ligne suivante, il faut pouvoir en ajouter une." },
        { t: "auto noeud = new Noeud(\"rouge\", 5);", non: "Personne ne compte les mains, et personne ne le défera. On ne fait plus comme ça." },
        { t: "auto noeud = std::make_shared(\"rouge\", 5);", non: "Un partagé de <em>quoi</em> ? Il manque le genre, entre chevrons." },
        { t: "auto noeud = std::make_shared<Noeud>;", non: "Et de quoi est-il fait ? Il manque les parenthèses, et ce qu'on y met." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "rouge 2" },
      indices: [
        "<code>auto</code>, le nom, un signe égal.",
        "Une fonction qui « fabrique du partagé », avec le genre entre chevrons.",
        "Et entre parenthèses, ce qu'attend le constructeur : un texte, un entier."
      ],
      reussite: "Un Nœud rouge, propre, tenu par qui voudra. Dame Faufile souffle sur l'encre. « Voilà, dit-elle. Maintenant, chacun peut décider pour <em>sa</em> main. »"
    }
  ],
  fin: "« <em>Libérée</em> », relit la boulangère. « Toute ma vie, j'ai cru que cela voulait dire <em>perdue</em>. » Elle lève les yeux. Là-haut, un œil doré la regarde. Elle ouvre les doigts, un par un. Personne ne l'a forcée. Quatre.",
  acquis: "Tu sais qui possède quoi, et qui le rendra.",
  suite: "Monsieur Delest range ses ciseaux dans leur étui. « Ce n'est plus à moi de le faire », dit-il. Au même instant, il y a un petit bruit, derrière lui. <em>Snip</em>, mais sans ciseaux. C'est la ficelle de Tison. Et le vent se lève."
};

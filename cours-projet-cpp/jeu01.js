/* Leçon 1 — « Sans filet », épisode 1 : un étage, un métier ; le .h annonce, le .cpp fait ; une règle ne s'écrit qu'une fois ; le guichet demande, le service décide.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "Onze tonnes",
  decor: "filet-affiche",
  decorFin: "filet-boum",
  debut: "Le cirque Patatras a planté son chapiteau dans la neige, au-dessus d'un village aux volets fermés. Sa caisse est morte ce matin : tu viens en écrire une neuve. Ce soir, à huit heures, Avalanche saute. Dragonne, onze tonnes, pas d'ailes. Et tous les soirs, depuis vingt ans, quelqu'un la rattrape. On ne sait pas qui.",
  but: "Donner quatre étages à la nouvelle caisse, et un seul métier à chacun.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Zéphyrine Patatras, la directrice, annonce les étages comme au micro. « Au guichet, mesdames et messieurs : Tison ! Il parle au public. Au-dessous, le Règlement. Il décide, et se tait. » Puis le Carnet, qui va chercher. Puis la Malle, qui garde.",
      demande: "Voici un bout du Règlement. Touche la ligne qui n'est pas à son étage.",
      montre: ["bool CatalogueService::peutLouer(const Spectacle& s) {", "    if (s.places() > 0) return true;", "    std::cout << \"Complet, mesdames et messieurs !\\n\";", "    return false;", "}"],
      choix: [
        { t: "    if (s.places() > 0) return true;", non: "Il regarde s'il reste une place, et il répond. C'est tout ce qu'on lui demande." },
        { t: "    std::cout << \"Complet, mesdames et messieurs !\\n\";", oui: true },
        { t: "    return false;", non: "Il dit non. C'est court, mais c'est son métier." }
      ],
      preuve: { lang: "cpp", dans: ["class Spectacle {", "    int id_;", "    std::string nom_;", "    double prixPlace_, prixAffiche_;", "    int places_, affiches_;", "public:", "    Spectacle(int id, std::string nom, double prixPlace, double prixAffiche, int places, int affiches)", "        : id_(id), nom_(nom), prixPlace_(prixPlace), prixAffiche_(prixAffiche), places_(places), affiches_(affiches) {}", "    int id() const { return id_; }", "    const std::string& nom() const { return nom_; }", "    double prixPlace() const { return prixPlace_; }", "    double prixAffiche() const { return prixAffiche_; }", "    int places() const { return places_; }", "    int affiches() const { return affiches_; }", "};", "class CatalogueService { public: static bool peutLouer(const Spectacle& s); };", "@", "int main() {", "    std::cout << (CatalogueService::peutLouer(Spectacle(1, \"La Grande Voltige\", 2.0, 3.0, 0, 40)) ? \"oui\" : \"non\") << \"\\n\";", "}"], sortie: "non", corrige: "    // au guichet de le dire" },
      indices: [
        "Deux de ces lignes répondent par oui ou par non.",
        "La troisième s'adresse à quelqu'un.",
        "Qui parle au public, dans cette maison ?"
      ],
      reussite: "Décider, c'est un métier. Crier « Complet ! », c'en est un autre, et Tison s'entraîne déjà. La directrice rature la ligne. « Le Règlement ne parle pas au public. Il n'a aucun charme. »",
      trouve: "Le service décide. Il n'affiche rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Chaque étage tient dans deux fichiers. L'un fait le travail : pour le Carnet, c'est <code>CarnetRepository.cpp</code>. L'autre l'annonce, en quelques lignes, comme une affiche à l'entrée. C'est celui-là que lisent les voisins.",
      demande: "Quel fichier faut-il inclure ici ?",
      montre: ["#include @", "", "int main() {", "    std::cout << CarnetRepository::soirs() << \" soirs\\n\";", "}"],
      reponses: ["\"CarnetRepository.h\""],
      faux: [
        { t: "\"CarnetRepository.cpp\"", non: "Celui-là fait le travail. Inclus deux fois, il le ferait deux fois : l'assemblage refuse." },
        { t: "CarnetRepository.h", non: "C'est bien lui. Il lui faut ses guillemets, comme à tous les fichiers de la maison." },
        { t: "\"Carnet.h\"", non: "Les deux fichiers portent le même nom. Seule la fin change." }
      ],
      preuve: { lang: "cpp", dans: ["// --- CarnetRepository.h ---", "struct CarnetRepository { static int soirs(); };", "// --- CarnetRepository.cpp ---", "#include \"CarnetRepository.h\"", "int CarnetRepository::soirs() { return 7305; }", "// --- main.cpp ---", "#include <iostream>", "@"], sortie: "7305 soirs" },
      indices: [
        "Le même nom, une autre fin.",
        "On l'appelle l'en-tête. En anglais : <em>header</em>.",
        "Un point, la première lettre de ce mot, et des guillemets autour du tout."
      ],
      reussite: "7305 soirs, répond le Carnet. Et 7305 fois, on l'a rattrapée. « Tout est noté, dit la directrice. La hauteur, au centimètre. Mais pas par qui. »",
      trouve: "Le <code>.h</code> annonce, le <code>.cpp</code> fait. Les voisins ne lisent que l'annonce."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La vieille caisse s'appelait Ding. Elle avait appris la même règle à deux endroits, et chacun avait vieilli dans son coin. Ce matin, il restait une place. Quelqu'un l'a demandée.",
      demande: "Qu'a répondu Ding, juste avant de s'éteindre ?",
      montre: ["int places = 1;", "", "bool guichet()   { return places > 0; }", "bool reglement() { return places > 1; }", "", "int main() {", "    std::cout << (guichet() ? \"oui\" : \"non\") << \" \";", "    std::cout << (reglement() ? \"oui\" : \"non\") << \"\\n\";", "}"],
      reponses: ["oui non"],
      faux: [
        { t: "oui oui", non: "Le guichet dit oui, dès qu'il y en a une. Le règlement en veut plus d'une." },
        { t: "non non", non: "Une, c'est plus que zéro. Le premier dit oui." },
        { t: "non oui", non: "Dans l'autre sens. Le guichet parle en premier." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Une place. Compare-la à 0, puis à 1.",
        "Plus grand que 1, ce n'est pas la même chose que 1.",
        "Les deux ne sont pas d'accord."
      ],
      reussite: "« Oui. Non », a dit Ding. Et puis de la fumée. La même règle, écrite deux fois, finit toujours par se contredire. « Elle était très sensible », dit Tison, sa casquette à la main.",
      trouve: "Une règle ne s'écrit qu'une fois : dans le service."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Huit heures moins une. Un monsieur arrive au guichet, hors d'haleine, de la neige sur le chapeau. « La une ! Comme d'habitude ! — Une petite minute », dit Tison. Le guichet ne sait pas encore à qui demander.",
      demande: "Si <code>peutLouer(s)</code>, chez <code>CatalogueService</code>, dit non, affiche <code>Complet</code>, et va à la ligne.",
      montre: ["void demander(const Spectacle& s) {", "    @", "}"],
      reponses: ["if (!CatalogueService::peutLouer(s)) std::cout << \"Complet\\n\";", "if (!CatalogueService::peutLouer(s)) { std::cout << \"Complet\\n\"; }", "if (CatalogueService::peutLouer(s) == false) std::cout << \"Complet\\n\";"],
      faux: [
        { t: "if (s.places() == 0) std::cout << \"Complet\\n\";", non: "Le guichet vient de décider tout seul. C'est comme cela que Ding est morte. Demande au service.", marche: true },
        { t: "if (!peutLouer(s)) std::cout << \"Complet\\n\";", non: "Qui ça ? La règle appartient à une classe : dis laquelle, avec deux fois deux points." },
        { t: "if (CatalogueService::peutLouer(s)) std::cout << \"Complet\\n\";", non: "Tu cries « Complet » quand il reste de la place. Il manque un petit signe, devant la question." }
      ],
      preuve: { lang: "cpp", dans: ["class Spectacle {", "    int id_;", "    std::string nom_;", "    double prixPlace_, prixAffiche_;", "    int places_, affiches_;", "public:", "    Spectacle(int id, std::string nom, double prixPlace, double prixAffiche, int places, int affiches)", "        : id_(id), nom_(nom), prixPlace_(prixPlace), prixAffiche_(prixAffiche), places_(places), affiches_(affiches) {}", "    int id() const { return id_; }", "    const std::string& nom() const { return nom_; }", "    double prixPlace() const { return prixPlace_; }", "    double prixAffiche() const { return prixAffiche_; }", "    int places() const { return places_; }", "    int affiches() const { return affiches_; }", "};", "class CatalogueService { public: static bool peutLouer(const Spectacle& s) { return s.places() > 0; } };", "@", "int main() {", "    demander(Spectacle(1, \"La Grande Voltige\", 2.0, 3.0, 800, 40));", "    std::cout << \"au suivant\\n\";", "    demander(Spectacle(3, \"Le Chapeau\", 1.5, 2.5, 0, 8));", "}"], sortie: "au suivant\nComplet" },
      indices: [
        "Une question, et une seule chose à faire si c'est non.",
        "Le nom de la classe, <code>::</code>, puis le nom de la règle.",
        "« Non », cela s'écrit <code>!</code>, devant toute la question."
      ],
      reussite: "Ça marche ! « Voilà, monsieur, dit Tison. C'était pour la… » Mais derrière la toile, le tambour roule déjà. Le monsieur lève la main : chut. Il écoute."
    }
  ],
  fin: "Le tambour se tait. Plus un bruit. Et puis : BOUM. Tison soulève la toile. Dans la salle, pas un chat. Avalanche est assise dans la barbe à papa, très digne. « Pardon, dit-elle au noir, tout là-haut. Vous étiez où ? » Au guichet, le monsieur est devenu blanc. Il s'en va sans un mot.",
  acquis: "Tu sais donner un seul métier à chaque couche, et faire demander le guichet au lieu de le laisser décider.",
  suite: "Qui la rattrapait ? Elle ferme toujours les yeux. Les autres ne regardent plus : ils l'ont vue sept mille fois. « Nous étions tous à notre poste, dit la directrice. Mais quelqu'un était là tous les soirs, depuis vingt ans. Et pas ce soir. Mesdames et messieurs… qui ? »"
};

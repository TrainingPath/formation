/* Leçon 7 — « Sans filet », épisode 7 : une règle pure, une remise qui vaut zéro, deux réserves et deux réponses, écrire une règle static.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "Ça ne vaut pas le chauffage",
  decor: "filet-regle",
  decorFin: "filet-echarpe",
  avant: "Monsieur Toutvu a voulu lire dans la Malle. On l'a refermée. On a trouvé une règle barrée.",
  debut: "Dimanche, on remet le Règlement au propre. C'est un très grand livre, qui répond par oui, par non, ou par un prix. Grand-mère Patatras y avait écrit toutes les règles de la maison. Et celle-ci, tout en haut : <em>Une place louée suffit. Zéro, on ne joue pas.</em> Quelqu'un l'a barrée, au crayon rouge.",
  but: "Écrire les règles de la maison, chacune une seule fois.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« C'est moi, dit la directrice. Zéro spectateur ! Pour elle, ça ne valait pas le chauffage. Lundi, moi, j'ai dit : le spectacle continue ! » On va quand même la récrire, en souvenir.",
      demande: "Que rend la règle ?",
      montre: ["static bool peutJouer(int louees) {", "    return @;", "}"],
      choix: [
        { t: "louees >= 0", non: "Zéro passe aussi. On jouerait devant des chaises." },
        { t: "louees > 1", non: "Une place suffit, disait Grand-mère. Une, ce n'est pas plus que une." },
        { t: "louees == 1", non: "Alors, à deux, on ferme ?" },
        { t: "louees > 0", oui: true }
      ],
      preuve: { lang: "cpp", dans: ["class CatalogueService {", "public:", "@", "};", "int main() {", "    for (int n : {0, 1, 2, 800}) std::cout << (CatalogueService::peutJouer(n) ? \"oui \" : \"non \");", "    std::cout << \"\\n\";", "}"], sortie: "non oui oui oui" },
      indices: [
        "Essaie avec 0, puis avec 1, puis avec 800.",
        "Seul le zéro doit répondre non.",
        "Plus grand que zéro."
      ],
      reussite: "Une place, on joue. Zéro, on ferme. « Quelle avare », soupire la directrice. Puis, plus bas : « Elle me manque. » Tison relit la règle, la tête penchée. Il trouve que ce n'est pas une écriture d'avare.",
      trouve: "Une règle du métier reçoit, calcule, répond. Ni base, ni écran."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dès trois soirs, dix pour cent de moins. La directrice l'a écrit elle-même : dix, sur cent. Tison fait le compte sur ses griffes. Trois soirs, à deux écus, moins la remise. La machine aussi fait le compte.",
      demande: "Qu'affiche ce programme ?",
      montre: ["double tarif(double prix, int soirs) {", "    double t = prix * soirs;", "    if (soirs >= 3) t = t - t * (10 / 100);", "    return t;", "}", "", "int main() {", "    std::cout << tarif(2.0, 3) << \"\\n\";", "}"],
      reponses: ["6"],
      faux: [
        { t: "5.4", non: "C'est ce qu'elle voulait. Mais regarde la parenthèse : deux entiers. Combien de fois cent entre-t-il dans dix ?" },
        { t: "0", non: "La parenthèse vaut zéro, oui. Pas tout le reste." },
        { t: "5.40", non: "Ni les centimes, ni la remise. Regarde la parenthèse : ce sont deux entiers." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Trois soirs, à deux écus. Puis la remise.",
        "Calcule la parenthèse toute seule : un entier, divisé par un entier.",
        "Entre deux entiers, le reste disparaît. Dix divisé par cent, cela fait zéro."
      ],
      reussite: "Six écus. La remise existe, et elle vaut zéro. « C'est tout moi », dit la directrice. On met une virgule quelque part, et les clients ne sauront jamais ce qu'ils ont failli gagner.",
      trouve: "Entre deux entiers, <code>/</code> laisse tomber le reste. Pour une remise, il faut un nombre à virgule."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le soir tombe, tout est loué. Il ne reste que trois affiches. Un vieux monsieur arrive en retard. Il demande s'il peut entrer. Puis s'il peut, au moins, emporter l'image.",
      demande: "Que répond le Règlement, deux fois de suite ?",
      montre: ["bool peutLouer(const Spectacle& s)   { return s.places() > 0; }", "bool peutAcheter(const Spectacle& s) { return s.affiches() > 0; }", "", "int main() {", "    Spectacle s(\"La Grande Voltige\", 0, 3);      // 0 place, 3 affiches", "    std::cout << (peutLouer(s) ? \"oui\" : \"non\") << \" \";", "    std::cout << (peutAcheter(s) ? \"oui\" : \"non\") << \"\\n\";", "}"],
      reponses: ["non oui"],
      faux: [
        { t: "non non", non: "Plus de place, d'accord. Mais les affiches ont leur réserve à elles." },
        { t: "oui oui", non: "Il n'y a plus un seul siège. Regarde ce que compte la première règle." },
        { t: "oui non", non: "Dans l'autre sens : il demande la place d'abord." }
      ],
      preuve: { lang: "cpp", dans: ["class Spectacle {", "    std::string nom_;", "    int places_, affiches_;", "public:", "    Spectacle(std::string nom, int places, int affiches) : nom_(nom), places_(places), affiches_(affiches) {}", "    int places() const { return places_; }", "    int affiches() const { return affiches_; }", "};", "@"] },
      indices: [
        "Deux règles, deux réserves.",
        "La première compte les sièges. Il n'y en a plus.",
        "La seconde compte les affiches. Il y en a trois."
      ],
      reussite: "Pas de place. Mais une affiche, oui. Il l'emporte, roulée sous le bras. On le voit descendre la côte, s'arrêter sous un réverbère, la dérouler, et la regarder longtemps.",
      trouve: "Deux réserves, deux règles. L'une peut dire non pendant que l'autre dit oui."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La dernière règle de Grand-mère est tout en bas de la page. <em>Les enfants paient la moitié. À vie.</em> « À vie ? dit Tison. — Elle disait que devant Avalanche, tout le monde a huit ans », dit la directrice.",
      demande: "Écris <code>demiTarif</code>, une règle <code>static</code> : elle reçoit <code>s</code>, un <code>const Spectacle&amp;</code>, et rend la moitié du prix de sa place, un <code>double</code>.",
      montre: ["class CatalogueService {", "public:", "    @", "};"],
      reponses: ["static double demiTarif(const Spectacle& s) { return s.prixPlace() / 2; }", "static double demiTarif(const Spectacle& s) { return s.prixPlace() / 2.0; }", "static double demiTarif(const Spectacle& s) { return s.prixPlace() * 0.5; }", "static double demiTarif(const Spectacle& s) { return 0.5 * s.prixPlace(); }"],
      faux: [
        { t: "double demiTarif(const Spectacle& s) { return s.prixPlace() / 2; }", non: "Pour l'appeler, il faudrait d'abord fabriquer un Règlement. Il n'y en a qu'un, il est au mur : ajoute le mot." },
        { t: "static int demiTarif(const Spectacle& s) { return s.prixPlace() / 2; }", non: "Une place à trois écus coûterait un écu tout rond aux enfants. Garde les centimes." },
        { t: "static double demiTarif(const Spectacle& s) { return s.prixAffiche() / 2; }", non: "Ça, c'est la moitié d'une affiche. Le côté droit, peut-être." }
      ],
      preuve: { lang: "cpp", dans: ["class Spectacle {", "    int id_;", "    std::string nom_;", "    double prixPlace_, prixAffiche_;", "    int places_, affiches_;", "public:", "    Spectacle(int id, std::string nom, double prixPlace, double prixAffiche, int places, int affiches)", "        : id_(id), nom_(nom), prixPlace_(prixPlace), prixAffiche_(prixAffiche), places_(places), affiches_(affiches) {}", "    int id() const { return id_; }", "    const std::string& nom() const { return nom_; }", "    double prixPlace() const { return prixPlace_; }", "    double prixAffiche() const { return prixAffiche_; }", "    int places() const { return places_; }", "    int affiches() const { return affiches_; }", "};", "@", "int main() {", "    std::cout << CatalogueService::demiTarif(Spectacle(1, \"La Grande Voltige\", 3.0, 5.0, 800, 40)) << \"\\n\";", "}"], sortie: "1.5" },
      indices: [
        "Quatre morceaux : <code>static</code>, ce qu'elle rend, son nom, ce qu'elle reçoit.",
        "Entre les accolades, une seule ligne, qui commence par <code>return</code>.",
        "Le prix se demande à <code>s</code>, avec <code>prixPlace()</code>. Puis on coupe en deux."
      ],
      reussite: "Les enfants, la moitié, à vie. C'est écrit, et c'est écrit une fois. La directrice range le crayon rouge dans le tiroir du bas, celui qui ferme mal."
    }
  ],
  fin: "Ce soir : six mètres. Il y a pourtant du monde jusqu'en haut des gradins. On n'a jamais vendu autant de places. Monsieur Toutvu n'a jamais vendu autant d'enveloppes. Les gens ressortent contents. « C'était bien, disent-ils. On n'a pas eu peur du tout. »",
  acquis: "Tu sais écrire une règle du métier qui ne dépend de rien, et que l'on peut essayer en une ligne.",
  suite: "La directrice compte la recette. Avalanche compte les mètres. « Douze, dix, neuf, sept, six et demi, six. » Elle n'a pas peur pour elle. « Il doit être malade, dit-elle. Il ne dit rien. Il ne dit jamais rien. » Alors elle lui tricote une écharpe, sans connaître la taille."
};

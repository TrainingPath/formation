/* Leçon 13 — « Sans filet », épisode 13 : figer, c'est copier ; le total du jour de l'achat ; un prix vieux de vingt ans ; refuser, puis figer.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "Demi-tarif",
  decor: "filet-noel",
  decorFin: "filet-quinze",
  moteur: "mysql",
  avant: "Dans le noir, on l'a rattrapée à neuf mètres quarante. Et depuis vingt ans, Gérard n'a manqué qu'un soir : lundi.",
  base: "CREATE TABLE spectacle (id INT PRIMARY KEY, nom VARCHAR(100) NOT NULL, prix_affiche DECIMAL(6,2) NOT NULL);\nINSERT INTO spectacle VALUES (1, 'La Grande Voltige', 4.00), (3, 'Le Chapeau', 2.50);\nCREATE TABLE achat (id INT PRIMARY KEY, spectacle_id INT NOT NULL, quantite INT NOT NULL, prix_unitaire DECIMAL(6,2) NOT NULL, heure VARCHAR(5) NOT NULL, FOREIGN KEY (spectacle_id) REFERENCES spectacle(id));\nINSERT INTO achat VALUES (1, 1, 2, 3.00, '10:04'), (2, 3, 1, 2.50, '10:31'), (3, 1, 1, 4.00, '12:07'), (4, 1, 3, 4.00, '12:15');",
  debut: "Matin de Noël. Monsieur Toutvu n'a pas ouvert sa table. « Pas aujourd'hui », a-t-il dit. Huit cents enfants montent des vallées, en luge, en bonnet, en bande. Les plus petits n'ont jamais vu de cirque. Il n'y a jamais eu autant de bruit. Et l'on n'a jamais vendu autant d'affiches.",
  but: "Garder le prix du jour où l'on a payé, même si tout change après.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "L'affiche vaut trois écus. À midi, la directrice voit la queue, et la passe à quatre. Tison avait noté une vente, à dix heures. Il regarde son papier : le prix a changé tout seul.",
      demande: "Comment garder celui de dix heures ?",
      montre: ["// const double& prixAffiche() const;  rend le prix, sans le copier", "@ = s.prixAffiche();", "s.changerPrixAffiche(4.0);", "std::cout << prix << \"\\n\";"],
      choix: [
        { t: "const double& prix", non: "Un second nom, pour la même étiquette. Elle change, il change." },
        { t: "double prix", oui: true },
        { t: "auto& prix", non: "Toujours une référence : on regarde l'étiquette, on ne la recopie pas." },
        { t: "const auto& prix", non: "Tu promets de ne pas y toucher. La directrice, elle, n'a rien promis." }
      ],
      preuve: { lang: "cpp", dans: ["class Spectacle {", "    double prixAffiche_ = 3.0;", "public:", "    const double& prixAffiche() const { return prixAffiche_; }", "    void changerPrixAffiche(double p) { prixAffiche_ = p; }", "};", "int main() {", "    Spectacle s;", "@", "}"], sortie: "3" },
      indices: [
        "Trois de ces lignes regardent l'étiquette. Une seule la recopie.",
        "Le petit signe <code>&amp;</code> veut dire : un autre nom pour la même case.",
        "Pour figer, il faut une case à soi."
      ],
      reussite: "Trois écus, pour toujours. Dehors, la toile est couverte de glaçons. Tison en a refermé un autour du billet de dix heures, pour bien montrer l'idée.",
      trouve: "Figer, c'est copier. Une référence suit les changements, une copie non."
    },
    {
      type: "requete",
      recit: "On fait les comptes de la matinée. La table <code>achat</code> a noté le prix de chaque vente, au moment de la vente. La table <code>spectacle</code>, elle, n'a que le prix de maintenant.",
      demande: "Affiche l'<code>id</code> de chaque achat, et ce qui a vraiment été payé : le prix du jour, fois la quantité.",
      tables: "achat (id, spectacle_id, quantite, prix_unitaire, heure), spectacle (id, nom, prix_affiche)",
      solution: "SELECT id, prix_unitaire * quantite FROM achat;",
      faux: [
        { t: "SELECT a.id, s.prix_affiche * a.quantite FROM achat a JOIN spectacle s ON s.id = a.spectacle_id;", non: "Le premier client a payé six écus, et tu lui en comptes huit. C'est le prix de midi. Il est venu à dix heures." },
        { t: "SELECT id, prix_unitaire FROM achat;", non: "Pour une affiche, oui. Certains en ont pris trois." },
        { t: "SELECT SUM(prix_unitaire * quantite) FROM achat;", non: "Tout d'un seul coup. On veut un compte par achat, avec son numéro." }
      ],
      indices: [
        "Tout ce qu'il faut est dans une seule table.",
        "Une ligne par achat : son numéro, puis un calcul.",
        "Le prix noté ce jour-là, multiplié par le nombre d'affiches."
      ],
      reussite: "Six, deux et demi, quatre, douze. Le compte est juste, au centime. Celui de dix heures est repassé devant le guichet, son affiche sous le bras, très content d'être venu tôt.",
      trouve: "Le total se calcule avec le prix noté dans l'achat, jamais avec celui du catalogue."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Et Gérard, combien paie-t-il ? On regarde son abonnement. Il l'a pris le premier soir : la place valait un écu. Elle en vaut deux, aujourd'hui. Personne n'a jamais touché à sa ligne.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Abonnement {", "    double prix_;                        // figé le jour de l'inscription", "public:", "    explicit Abonnement(double prix) : prix_(prix) {}", "    double prix() const { return prix_; }", "};", "", "int main() {", "    double place = 1.0;                  // décembre 2007", "    Abonnement gerard(place / 2);", "    place = 2.0;                         // décembre 2027", "    std::cout << gerard.prix() << \"\\n\";", "}"],
      reponses: ["0.5"],
      faux: [
        { t: "1", non: "Ce serait la moitié du prix d'aujourd'hui. Son prix à lui a été copié, il y a vingt ans." },
        { t: "2", non: "C'est le prix des autres. Regarde ce qu'on lui a donné à la naissance." },
        { t: "0", non: "<code>place</code> est un nombre à virgule : la moitié ne tombe pas à zéro." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Quand l'abonnement est né, combien valait <code>place</code> ?",
        "Il a reçu la moitié de ce prix-là, dans une case à lui.",
        "La suite ne le regarde plus."
      ],
      reussite: "Cinquante centimes. Tout le monde relit. « Le demi-tarif, dit la directrice, c'est pour les enfants. » Tison s'assied par terre. « Celui qui rattrape onze tonnes… c'est un <em>enfant</em> ? »",
      trouve: "Un prix figé ne bouge plus, même vingt ans après."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La queue s'allonge encore. Il reste sept affiches, et quelqu'un en demande dix, pour toute sa classe. Avant de vendre, on vérifie. Et l'on note le prix tout de suite, avant que la directrice ne repasse.",
      demande: "En deux lignes : si <code>s</code> a moins de <code>q</code> affiches, lance <code>StockInsuffisant</code>, message <code>Plus assez</code>. Puis fige dans <code>prix</code>, un <code>double</code>, le prix de l'affiche.",
      montre: ["void AchatService::acheter(const Spectacle& s, int q) {", "    @", "    AchatRepository::inserer(s.id(), q, prix);", "}"],
      reponses: ["if (s.affiches() < q) throw StockInsuffisant(\"Plus assez\");\ndouble prix = s.prixAffiche();", "if (s.affiches() < q) { throw StockInsuffisant(\"Plus assez\"); }\ndouble prix = s.prixAffiche();", "if (s.affiches() < q) throw StockInsuffisant(\"Plus assez\");\nconst double prix = s.prixAffiche();", "if (q > s.affiches()) throw StockInsuffisant(\"Plus assez\");\ndouble prix = s.prixAffiche();"],
      faux: [
        { t: "if (s.affiches() <= q) throw StockInsuffisant(\"Plus assez\");\ndouble prix = s.prixAffiche();", non: "Il en reste sept, on en demande sept : il a le droit de les prendre toutes." },
        { t: "if (s.places() < q) throw StockInsuffisant(\"Plus assez\");\ndouble prix = s.prixAffiche();", non: "Tu comptes les sièges. Il veut des affiches." },
        { t: "if (s.affiches() < q) throw StockInsuffisant(\"Plus assez\");\ndouble prix = s.prixPlace();", non: "C'est le prix d'une place. L'affiche a le sien." }
      ],
      preuve: { lang: "cpp", dans: ["class Spectacle {", "    int id_;", "    std::string nom_;", "    double prixPlace_, prixAffiche_;", "    int places_, affiches_;", "public:", "    Spectacle(int id, std::string nom, double prixPlace, double prixAffiche, int places, int affiches)", "        : id_(id), nom_(nom), prixPlace_(prixPlace), prixAffiche_(prixAffiche), places_(places), affiches_(affiches) {}", "    int id() const { return id_; }", "    const std::string& nom() const { return nom_; }", "    double prixPlace() const { return prixPlace_; }", "    double prixAffiche() const { return prixAffiche_; }", "    int places() const { return places_; }", "    int affiches() const { return affiches_; }", "};", "class SaisieInvalide : public std::runtime_error { using std::runtime_error::runtime_error; };", "class StockInsuffisant : public std::runtime_error { using std::runtime_error::runtime_error; };", "class AccesRefuse : public std::runtime_error { using std::runtime_error::runtime_error; };", "struct AchatRepository { static void inserer(int id, int q, double prix) { std::cout << \"achat \" << id << \" : \" << q << \" x \" << prix << \"\\n\"; } };", "struct AchatService { static void acheter(const Spectacle& s, int q); };", "@", "int main() {", "    Spectacle s(1, \"La Grande Voltige\", 2.0, 4.0, 5, 7);", "    for (int q : {7, 10}) {", "        try { AchatService::acheter(s, q); }", "        catch (const StockInsuffisant& e) { std::cout << e.what() << \"\\n\"; }", "    }", "}"], sortie: "achat 1 : 7 x 4\nPlus assez" },
      indices: [
        "La première ligne pose une question, et refuse en lançant une erreur.",
        "Moins de <code>q</code> affiches : strictement moins.",
        "La seconde recopie le prix dans une case à toi. Sans <code>&amp;</code>."
      ],
      reussite: "« Plus assez », dit la caisse. La maîtresse en prend sept, et les coupe en deux. À trois heures, tout le monde est assis. Le tambour roule. Et huit cents enfants se taisent d'un seul coup."
    }
  ],
  fin: "« Quinze… — …mètres… — …vingt ! » On n'avait pas vu cela depuis des années. Avalanche rit toute seule, là-haut. « Merci, Gérard ! Joyeux Noël, Gérard ! » Au premier rang, à la place numéro un, Monsieur Toutvu est assis, les bras croisés. Il est venu quand même. Il a quelque chose dans l'œil.",
  acquis: "Tu sais figer un prix au moment de l'achat, et refuser une vente impossible.",
  suite: "« Avec huit cents enfants, quinze mètres, dit Tison. Et dans le noir, neuf. — Donc, il aime les enfants, et le noir, dit la directrice. — Comme tout le monde », dit Avalanche. On en parle toute la soirée. Dehors, la petite table fermée disparaît doucement sous la neige."
};

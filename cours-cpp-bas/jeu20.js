/* Leçon 20 — « Escarbille et Escarbille », épisode 20 : le tableau dynamique à la main, capacité, agrandir, ajouter.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "La file d'attente",
  decor: "forge",
  decorFin: "double-exact",
  avant: "Tout le royaume fait la queue à la Forge-Basse pour récupérer un intérieur. Les deux Escarbille passeront en dernier.",
  debut: "On inscrit les gens sur un tableau de tôle. Il a deux cases. Il y a quatre cent douze personnes. « On en forge un plus grand, dit Tenaille, on recopie, on refond le petit. Et l'on recommence chaque fois que c'est plein. » C'est ce que <code>std::vector</code> fait en cachette. Cette fois, on le fait au grand jour.",
  but: "Fais passer toute la file avant la nuit.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La règle d'or : on n'agrandit que lorsqu'il n'y a plus une seule case libre. Ni avant, ce serait du gaspillage. Ni après, ce serait chez le voisin.",
      demande: "Quand faut-il agrandir ?",
      montre: ["void ajouter(const std::string& nom) {", "    if (@) agrandir();", "    noms_[taille_] = nom;", "    taille_++;", "}"],
      choix: [
        { t: "taille_ > capacite_", non: "Trop tard : on a déjà écrit une ligne en dehors du tableau." },
        { t: "taille_ == capacite_", oui: true },
        { t: "taille_ == 0", non: "Tu agrandis quand il est <em>vide</em>. Une fois. Après, tant pis pour les autres." },
        { t: "capacite_ == 0", non: "Il a deux cases dès le départ : on n'agrandit jamais." }
      ],
      preuve: { lang: "cpp", sortie: "5 sur 8", dans: ["class File {", "    std::string* noms_; int taille_, capacite_;", "    void agrandir() { capacite_ *= 2; std::string* neuf = new std::string[capacite_]; for (int i = 0; i < taille_; i++) neuf[i] = noms_[i]; delete[] noms_; noms_ = neuf; }", "public:", "    File() : noms_(new std::string[2]), taille_(0), capacite_(2) {}", "    ~File() { delete[] noms_; }", "    File(const File&) = delete;", "    File& operator=(const File&) = delete;", "    @", "    void dire() const { std::cout << taille_ << \" sur \" << capacite_ << \"\\n\"; }", "};", "int main() {", "    File f;", "    for (const char* n : {\"dame\", \"roi\", \"chat\", \"chat\", \"chat\"}) f.ajouter(n);", "    f.dire();", "    return 0;", "}"] },
      indices: [
        "<code>taille_</code> : combien de cases sont prises. <code>capacite_</code> : combien il y en a.",
        "C'est plein quand les deux sont égales.",
        "Deux signes égal, pour comparer."
      ],
      reussite: "La dame au vase, le roi, trois chats : cinq noms, huit cases. Le roi demande s'il peut passer devant. On lui montre la file.",
      trouve: "Plein : <code>taille_ == capacite_</code>. Alors seulement, on agrandit."
    },
    {
      type: "ordonner", code: true,
      recit: "Le gros geste, celui qu'on fera huit fois aujourd'hui. Si l'on refond le petit tableau avant d'avoir recopié les noms, on perd tout le monde.",
      demande: "Remets les quatre lignes de <code>agrandir</code> dans l'ordre.",
      montre: ["void agrandir() {", "    @", "}"],
      morceaux: [
        "std::string* neuf = new std::string[capacite_ * 2];",
        "for (int i = 0; i < taille_; i++) neuf[i] = noms_[i];",
        "delete[] noms_;",
        "noms_ = neuf; capacite_ *= 2;"
      ],
      preuve: { lang: "cpp", sortie: "dame roi chat (3 sur 4)", dans: ["class File {", "    std::string* noms_; int taille_, capacite_;", "    @", "public:", "    File() : noms_(new std::string[2]), taille_(0), capacite_(2) {}", "    ~File() { delete[] noms_; }", "    File(const File&) = delete;", "    File& operator=(const File&) = delete;", "    void ajouter(const std::string& nom) { if (taille_ == capacite_) agrandir(); noms_[taille_++] = nom; }", "    void dire() const { for (int i = 0; i < taille_; i++) std::cout << noms_[i] << \" \"; std::cout << \"(\" << taille_ << \" sur \" << capacite_ << \")\\n\"; }", "};", "int main() {", "    File f;", "    f.ajouter(\"dame\"); f.ajouter(\"roi\"); f.ajouter(\"chat\");", "    f.dire();", "    return 0;", "}"] },
      indices: [
        "D'abord, forger le grand.",
        "On recopie tant que l'ancien existe encore.",
        "Puis on refond l'ancien, et le nom désigne enfin le neuf."
      ],
      reussite: "Forger, recopier, refondre, désigner. Huit fois. À la huitième, Maître Décalque siffle en travaillant. Tenaille fait semblant de ne pas l'entendre.",
      trouve: "Agrandir : forger, recopier, refondre l'ancien, désigner le neuf."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison tient le compte des agrandissements. À chaque fois, le tableau double. Il trouve que c'est exagéré. Puis il voit arriver la fin de la file.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int capacite = 2, taille = 0, fois = 0;", "for (int i = 0; i < 9; i++) {", "    if (taille == capacite) {", "        capacite *= 2;", "        fois++;", "    }", "    taille++;", "}", "std::cout << fois << \" fois, \" << capacite << \" cases\\n\";"],
      reponses: ["3 fois, 16 cases"],
      faux: [
        { t: "4 fois, 32 cases", non: "Neuf noms tiennent dans seize cases : on n'agrandit pas une fois de plus." },
        { t: "2 fois, 8 cases", non: "Le neuvième nom ne tient pas dans huit cases." },
        { t: "9 fois, 16 cases", non: "On n'agrandit que lorsque c'est plein, pas à chaque nom." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Deux, puis quatre, puis huit…",
        "On double juste avant d'ajouter le troisième, le cinquième et le neuvième nom.",
        "Combien de fois, et combien de cases à la fin ?"
      ],
      reussite: "Trois fois pour neuf personnes. Huit fois pour quatre cent douze. « Doubler, dit Tison, c'est très malin. » Il a l'air de découvrir le mot.",
      trouve: "Doubler la capacité : très peu d'agrandissements, même pour une longue file."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La nuit tombe. Un vase, une horloge, une couronne, un chat, un chat, un chat. Chaque fois, un intérieur neuf, fait main. Il reste une place sur la tôle.",
      demande: "Écris les deux lignes : range <code>nom</code> dans la première case libre de <code>noms_</code>, puis compte une case de plus.",
      montre: ["void ajouter(const std::string& nom) {", "    if (taille_ == capacite_) agrandir();", "    @", "}"],
      reponses: [
        "noms_[taille_] = nom;\ntaille_++;",
        "noms_[taille_] = nom;\n++taille_;",
        "noms_[taille_] = nom;\ntaille_ += 1;",
        "noms_[taille_] = nom;\ntaille_ = taille_ + 1;",
        "noms_[taille_++] = nom;"
      ],
      faux: [
        { t: "taille_++;\nnoms_[taille_] = nom;", non: "Tu avances avant d'écrire : une case reste blanche, et la dernière déborde." },
        { t: "noms_[capacite_] = nom;\ntaille_++;", non: "Cette case-là n'existe pas. La première <em>libre</em>, c'est <code>taille_</code>." },
        { t: "noms_[taille_] = nom;", non: "Écrit, mais pas compté. Le suivant l'effacera." },
        { t: "noms_[taille_ - 1] = nom;\ntaille_++;", non: "Tu écris par-dessus la dernière personne. Elle attendait depuis ce matin." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "dame roi chat Decalque", dans: ["class File {", "    std::string* noms_; int taille_, capacite_;", "    void agrandir() { capacite_ *= 2; std::string* neuf = new std::string[capacite_]; for (int i = 0; i < taille_; i++) neuf[i] = noms_[i]; delete[] noms_; noms_ = neuf; }", "public:", "    File() : noms_(new std::string[2]), taille_(0), capacite_(2) {}", "    ~File() { delete[] noms_; }", "    File(const File&) = delete;", "    File& operator=(const File&) = delete;", "    @", "    void dire() const { for (int i = 0; i < taille_; i++) std::cout << noms_[i] << (i + 1 < taille_ ? \" \" : \"\\n\"); }", "};", "int main() {", "    File f;", "    f.ajouter(\"dame\"); f.ajouter(\"roi\"); f.ajouter(\"chat\"); f.ajouter(\"Decalque\");", "    f.dire();", "    return 0;", "}"] },
      indices: [
        "S'il y a trois noms, ils occupent les cases 0, 1 et 2.",
        "La première libre porte donc le numéro <code>taille_</code>.",
        "On y range le nom, puis <code>taille_</code> gagne un."
      ],
      reussite: "Quatre cent treize noms. Quatre cent <em>treize</em> ? Tenaille suit la dernière ligne du doigt. L'encre est toute fraîche. « Décalque », lit-il."
    }
  ],
  fin: "Il s'est mis au bout de la file, son marteau à la main. Il ouvre sa chemise. Dedans, il n'y a rien. Pas une flèche, pas un papier. <code>nullptr</code>. « Il y avait trop de clients, dit-il. Alors je me suis recopié. Et recopié. À la fin, il ne restait plus que le <em>dehors</em>. »",
  acquis: "Tu sais refaire un <code>std::vector</code> à la main, et pourquoi il existe.",
  suite: "Tenaille range ses outils par taille, comme chaque soir. Il en laisse trois dehors. « Demain, dit-il, on en fait <em>deux</em>. » Demain, c'est le vingt et unième jour."
};

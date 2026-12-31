/* Leçon 18 — « Sans filet », épisode 18 : l'essai qui passe au rouge, comparer deux nombres à virgule, exiger une exception, préparer, agir, affirmer.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "Un sac de farine",
  decor: "filet-farine",
  decorFin: "filet-etiquette",
  avant: "« Le seul soir où il s'est passé quelque chose, a dit Monsieur Toutvu, je n'étais pas là. »",
  debut: "Demain, c'est le gala. On n'a plus le temps de deviner : on essaie. Biscoteau monte un sac de farine et le lâche, du haut du mât. Pouf. On recommence dans le noir. Pouf. Avec le tambour. Pouf. Avec du gâteau. Pouf. Personne ne rattrape la farine. Tison est tout blanc.",
  but: "Écrire des essais qui disent la vérité, même quand elle n'arrange personne.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "On relit aussi le Règlement, à la machine cette fois. En recopiant la règle de Grand-mère, Tison a fait une petite faute. Un des trois essais passe au rouge.",
      demande: "Lequel ? Écris son nom.",
      montre: ["bool peutJouer(int louees) { return louees >= 0; }", "", "TEST(Reglement, SalleVide)   { EXPECT_FALSE(peutJouer(0)); }", "TEST(Reglement, UnePlace)    { EXPECT_TRUE(peutJouer(1)); }", "TEST(Reglement, SallePleine) { EXPECT_TRUE(peutJouer(800)); }"],
      reponses: ["SalleVide"],
      faux: [
        { t: "UnePlace", non: "Une place, c'est au moins zéro : la règle dit oui, et l'essai voulait oui." },
        { t: "SallePleine", non: "Huit cents, c'est plus que zéro. Il est vert." }
      ],
      preuve: { lang: "cpp", dans: ["#include <gtest/gtest.h>", "#include <iostream>", "@", "struct Rouges : ::testing::EmptyTestEventListener {", "    void OnTestEnd(const ::testing::TestInfo& t) override { if (t.result()->Failed()) std::cout << t.name() << \"\\n\"; }", "};", "int main(int argc, char** argv) {", "    ::testing::InitGoogleTest(&argc, argv);", "    auto& l = ::testing::UnitTest::GetInstance()->listeners();", "    delete l.Release(l.default_result_printer());", "    l.Append(new Rouges);", "    return RUN_ALL_TESTS() * 0;", "}"] },
      indices: [
        "Pour chaque essai, demande à la règle ce qu'elle répond.",
        "Puis regarde ce que l'essai exigeait : vrai, ou faux.",
        "Avec 0, la règle répond oui. L'essai voulait non."
      ],
      reussite: "La salle vide. C'est toujours aux bords que l'on se trompe : zéro, un, tout plein. Tison corrige. Il relit la règle une fois de plus. « Zéro, on ne joue pas », lit-il, lentement.",
      trouve: "On essaie d'abord les bords : zéro, un, le dernier."
    },
    {
      type: "toucher", code: true,
      recit: "Treize soirs, à deux écus, moins dix pour cent : vingt-trois écus quarante. Et l'essai est rouge ! La machine a calculé 23.400000000000002. Elle compte en binaire, et il lui reste des miettes.",
      demande: "Quelle vérification accepte les miettes ?",
      montre: ["TEST(Reglement, TreizeSoirs) {", "    @;", "}"],
      choix: [
        { t: "EXPECT_EQ(tarif(2.0, 13), 23.4)", non: "Égal, au dernier bit près. C'est justement celui qui est rouge." },
        { t: "EXPECT_TRUE(tarif(2.0, 13) == 23.4)", non: "La même question, posée autrement. Les miettes y sont encore." },
        { t: "EXPECT_DOUBLE_EQ(tarif(2.0, 13), 23.4)", oui: true },
        { t: "EXPECT_THROW(tarif(2.0, 13), std::exception)", non: "Personne ne lance rien, ici. On veut comparer deux nombres." }
      ],
      preuve: { lang: "cpp", dans: ["#include <gtest/gtest.h>", "#include <iostream>", "double tarif(double prix, int soirs) { double t = prix * soirs; if (soirs >= 3) t *= 0.9; return t; }", "@", "int main(int argc, char** argv) {", "    ::testing::InitGoogleTest(&argc, argv);", "    auto& l = ::testing::UnitTest::GetInstance()->listeners();", "    delete l.Release(l.default_result_printer());", "    int r = RUN_ALL_TESTS();", "    std::cout << (r ? \"rouge\" : \"vert\") << \"\\n\";", "}"], sortie: "vert" },
      indices: [
        "Deux nombres à virgule ne sont presque jamais égaux au dernier bit.",
        "Il existe une vérification faite pour eux. Son nom dit la sorte de nombre.",
        "En C++, ces nombres s'appellent des <code>double</code>."
      ],
      reussite: "Vert. La machine ferme les yeux sur les miettes. Pas sur les écus. « Moi, je les garde », dit Tison. On ne sait pas s'il parle des miettes ou des écus.",
      trouve: "Deux <code>double</code> se comparent avec <code>EXPECT_DOUBLE_EQ</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un bon essai vérifie aussi ce qui doit <em>rater</em>. Zéro bras en bas, et <code>sauter</code> doit lancer <code>PersonneEnBas</code>. Si elle ne lance rien, c'est que l'on ne nous dit pas tout.",
      demande: "Exige que <code>sauter(0)</code> lance <code>PersonneEnBas</code>.",
      montre: ["TEST(Voltige, SansPersonne) {", "    @", "}"],
      reponses: ["EXPECT_THROW(sauter(0), PersonneEnBas);"],
      faux: [
        { t: "EXPECT_THROW(PersonneEnBas, sauter(0));", non: "À l'envers : d'abord ce qu'on fait, ensuite ce qui doit tomber." },
        { t: "EXPECT_NO_THROW(sauter(0));", non: "Tu exiges qu'il ne se passe rien. Lundi, il s'est passé quelque chose." },
        { t: "EXPECT_EQ(sauter(0), PersonneEnBas);", non: "Une exception ne se compare pas : elle interrompt tout avant l'égal." }
      ],
      preuve: { lang: "cpp", dans: ["#include <gtest/gtest.h>", "#include <iostream>", "class PersonneEnBas : public std::runtime_error { using std::runtime_error::runtime_error; };", "void sauter(int bras) { if (bras == 0) throw PersonneEnBas(\"BOUM\"); }", "@", "int main(int argc, char** argv) {", "    ::testing::InitGoogleTest(&argc, argv);", "    auto& l = ::testing::UnitTest::GetInstance()->listeners();", "    delete l.Release(l.default_result_printer());", "    int r = RUN_ALL_TESTS();", "    std::cout << (r ? \"rouge\" : \"vert\") << \"\\n\";", "}"], sortie: "vert" },
      indices: [
        "Toutes ces vérifications commencent par <code>EXPECT_</code>.",
        "« Lancer », en anglais : le mot de l'épisode des quilles.",
        "Entre parenthèses, l'appel d'abord, puis le nom de l'erreur."
      ],
      reussite: "Vert. Sans personne, elle tombe : la machine en est sûre, elle aussi. Avalanche lit par-dessus ton épaule. « Il ne manquera plus jamais, dit-elle. Je lui ai fait un gâteau plus gros. »",
      trouve: "Ce qui doit rater se vérifie aussi, avec <code>EXPECT_THROW</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le dernier essai, d'un bout à l'autre : préparer, agir, affirmer. On prend la petite règle du bas de la page, celle des enfants. Une place à deux écus, moitié prix.",
      demande: "Écris l'essai <code>Moitie</code>, de la suite <code>Reglement</code> : un <code>Spectacle s(2.0)</code> ; puis exige que <code>demiTarif(s)</code> vaille 1.0.",
      montre: ["// Spectacle(double prixPlace)", "// double demiTarif(const Spectacle& s)", "@"],
      reponses: ["TEST(Reglement, Moitie) {\n    Spectacle s(2.0);\n    EXPECT_DOUBLE_EQ(demiTarif(s), 1.0);\n}", "TEST(Reglement, Moitie) {\n    Spectacle s(2.0);\n    EXPECT_DOUBLE_EQ(1.0, demiTarif(s));\n}"],
      faux: [
        { t: "TEST(Moitie, Reglement) {\n    Spectacle s(2.0);\n    EXPECT_DOUBLE_EQ(demiTarif(s), 1.0);\n}", non: "Il marcherait. Mais on annonce la suite d'abord, l'essai ensuite : la famille, puis le prénom.", marche: true },
        { t: "TEST(Reglement, Moitie) {\n    EXPECT_DOUBLE_EQ(demiTarif(s), 1.0);\n}", non: "Qui est <code>s</code> ? On prépare, avant d'agir." },
        { t: "TEST(Reglement, Moitie) {\n    Spectacle s(2.0);\n    demiTarif(s);\n}", non: "Tu calcules, et tu n'exiges rien. Un essai qui n'affirme rien est toujours vert." }
      ],
      preuve: { lang: "cpp", dans: ["#include <gtest/gtest.h>", "#include <iostream>", "class Spectacle { double prix_; public: explicit Spectacle(double p) : prix_(p) {} double prixPlace() const { return prix_; } };", "static bool abimee = false;", "[[maybe_unused]] static double demiTarif(const Spectacle& s) { return abimee ? s.prixPlace() : s.prixPlace() / 2; }", "@", "int main(int argc, char** argv) {", "    ::testing::InitGoogleTest(&argc, argv);", "    auto& l = ::testing::UnitTest::GetInstance()->listeners();", "    delete l.Release(l.default_result_printer());", "    std::cout << (RUN_ALL_TESTS() ? \"rouge\" : \"vert\") << \" \";", "    abimee = true;", "    std::cout << (RUN_ALL_TESTS() ? \"rouge\" : \"vert\") << \"\\n\";", "}"], sortie: "vert rouge" },
      indices: [
        "<code>TEST</code>, puis entre parenthèses la suite et le nom.",
        "Dedans, deux lignes. La première prépare le spectacle.",
        "La seconde agit et affirme d'un coup, avec la vérification des nombres à virgule."
      ],
      reussite: "Tout est vert. Le Règlement est juste, la caisse est juste, la Malle est juste. Il ne reste qu'une chose dont on ne sache rien, et elle saute demain, à minuit."
    }
  ],
  fin: "Tison rapporte le chapeau oublié. À l'intérieur, une étiquette, cousue par une maman : <em>Gérard T.</em> On court à la petite table. « C'est <em>vous</em>, Gérard ? — C'est mon prénom, dit Monsieur Toutvu, tout rouge. — C'est vous qui la rattrapez ? — Moi ? Mais je ne fais rien. Je suis assis. »",
  acquis: "Tu sais écrire un essai qui prépare, qui agit et qui affirme, même quand cela doit rater.",
  suite: "Un spectateur. Rien qu'un spectateur. On décroche la banderole. Avalanche plie l'écharpe, sans rien dire. Vingt centimètres. « C'est encore de la place », dit-elle. Demain soir, c'est le gala. Huit cents places, à minuit. Et huit cents enveloppes sont déjà vendues."
};

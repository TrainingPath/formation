/* Leçon 13 — « Un mont et une merveille », épisode 13 : une oreille qui ne prend qu'un mot, lire la ligne entière, la fin de ligne restée derrière, lire puis vérifier.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "Toi est trop grand",
  decor: "mont-cornet",
  decorFin: "mont-genoux",
  avant: "On craint un volcan. Et Mme Merveille a vendu quelque chose, un vendredi soir, d'un seul doigt.",
  debut: "Samedi, on installe un poste d'écoute : un cornet, un fil, et ton programme au bout, qui écrit tout ce que dit la petite voix. « Toi », écrit-il à huit heures. « Toi », à neuf heures. « Toi », à dix heures. « Elle insiste », dit Tison. Il manque le reste.",
  but: "Lire ce qu'on te dit jusqu'au bout, et seulement ensuite, le vérifier.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le programme écoute avec <code>&gt;&gt;</code>. C'est une oreille pressée : elle prend un mot, et s'en va au premier blanc. On l'essaie. Colline crie dans le cornet, bien distinctement : <code>Encore une histoire</code>.",
      demande: "Qu'affiche ce programme ?",
      montre: ["std::string phrase;", "std::cin >> phrase;", "std::cout << \"[\" << phrase << \"]\\n\";"],
      reponses: ["[Encore]"],
      faux: [
        { t: "[Encore une histoire]", non: "Toute la phrase a été dite. Mais cette oreille-là s'en va au premier blanc." },
        { t: "[]", non: "Elle a quand même pris quelque chose, avant de partir." }
      ],
      preuve: { lang: "cpp", entree: "Encore une histoire\n" },
      indices: [
        "Où est le premier blanc, dans la phrase ?",
        "Tout ce qui est après reste dehors.",
        "Un mot, entre deux crochets."
      ],
      reussite: "« Encore. » Et la suite est restée dans le cornet, avec un peu de givre. Voilà donc ce qui manquait. Tison y colle l'œil. Il recule : il y a de l'écho.",
      trouve: "<code>&gt;&gt;</code> lit un mot, et s'arrête au premier blanc."
    },
    {
      type: "toucher", code: true,
      recit: "En C, on aurait préparé une boîte de cent signes, en priant pour que personne n'en dise cent un. Ici, <code>std::string</code> grandit toute seule. Il ne manque qu'une oreille patiente, qui va jusqu'au bout de la ligne.",
      demande: "Laquelle ?",
      montre: ["std::string phrase;", "@", "std::cout << \"[\" << phrase << \"]\\n\";"],
      choix: [
        { t: "std::cin >> phrase >> phrase;", non: "Deux mots, et le second chasse le premier. « Est. »" },
        { t: "std::getline(phrase, std::cin);", non: "À l'envers : d'abord d'où cela vient, ensuite où le ranger." },
        { t: "std::getline(std::cin, phrase);", oui: true },
        { t: "phrase = std::cin.get();", non: "Une seule lettre. « T. »" }
      ],
      preuve: { lang: "cpp", entree: "Toi est trop grand\n", dans: ["#include <iostream>", "#include <string>", "int main() {", "@", "}"], sortie: "[Toi est trop grand]" },
      indices: [
        "« Prendre une ligne », en anglais, en un seul mot.",
        "Elle veut deux choses : l'oreille, puis la boîte.",
        "Le clavier d'abord."
      ],
      reussite: "Toute la phrase, d'un coup. Elle aurait pu faire mille signes : la boîte aurait grandi. Tison relit. Il se retourne lentement vers M. Mont.",
      trouve: "<code>std::getline(std::cin, s)</code> : la ligne entière, quelle que soit sa taille."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On veut noter le jour, d'abord. On tape <code>15</code>, puis Entrée. L'oreille pressée prend le nombre, et laisse Entrée derrière la porte. L'oreille patiente arrive, et s'arrête au premier bout de ligne qu'elle trouve. La phrase vient ensuite.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int jour;", "std::string phrase;", "", "std::cin >> jour;                    // 15", "std::getline(std::cin, phrase);      // Toi est trop grand", "", "std::cout << jour << \" [\" << phrase << \"]\\n\";"],
      reponses: ["15 []"],
      faux: [
        { t: "15 [Toi est trop grand]", non: "C'est ce qu'on voulait. Mais il restait un bout de ligne, juste après le 15." },
        { t: "15 [Toi]", non: "Elle ne lit pas un mot, elle lit une ligne. Laquelle trouve-t-elle en premier ?" }
      ],
      preuve: { lang: "cpp", entree: "15\nToi est trop grand\n" },
      indices: [
        "Après le nombre, que reste-t-il sur la première ligne ?",
        "Rien que la fin de la ligne. Et <code>getline</code> s'y arrête.",
        "Elle a donc lu une ligne vide."
      ],
      reussite: "Rien. Un silence, bien rangé entre deux crochets. On met un <code>std::cin.ignore</code> entre les deux oreilles, et la phrase revient.",
      trouve: "Après un <code>&gt;&gt;</code>, la fin de ligne attend encore. <code>std::cin.ignore(…)</code> la jette."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La boîte grandit toute seule, très bien. Mais elle avale n'importe quoi : du vide, ou le catalogue entier, récité par Mme Merveille. Ne pas déborder, c'est une chose. Avoir du sens, c'en est une autre.",
      demande: "En trois lignes : lis la ligne ; si elle est vide, ou dépasse 200 signes, lance <code>SaisieInvalide</code>, message <code>Phrase invalide</code> ; rends-la.",
      montre: ["std::string lirePhrase() {", "    std::string phrase;", "    @", "}"],
      reponses: ["std::getline(std::cin, phrase);\nif (phrase.empty() || phrase.size() > 200) throw SaisieInvalide(\"Phrase invalide\");\nreturn phrase;", "std::getline(std::cin, phrase);\nif (phrase.empty() || phrase.length() > 200) throw SaisieInvalide(\"Phrase invalide\");\nreturn phrase;", "std::getline(std::cin, phrase);\nif (phrase.size() == 0 || phrase.size() > 200) throw SaisieInvalide(\"Phrase invalide\");\nreturn phrase;", "std::getline(std::cin, phrase);\nif (phrase == \"\" || phrase.size() > 200) throw SaisieInvalide(\"Phrase invalide\");\nreturn phrase;", "std::getline(std::cin, phrase);\nif (phrase.empty() || phrase.size() > 200) { throw SaisieInvalide(\"Phrase invalide\"); }\nreturn phrase;"],
      faux: [
        { t: "std::getline(std::cin, phrase);\nif (phrase.empty() && phrase.size() > 200) throw SaisieInvalide(\"Phrase invalide\");\nreturn phrase;", non: "Vide, et de plus de deux cents signes, à la fois ? Rien ne serait jamais refusé." },
        { t: "std::cin >> phrase;\nif (phrase.empty() || phrase.size() > 200) throw SaisieInvalide(\"Phrase invalide\");\nreturn phrase;", non: "L'oreille pressée est revenue. Tu n'auras que le premier mot." },
        { t: "std::getline(std::cin, phrase);\nreturn phrase;", non: "Tu lis très bien. Mais tu prends tout : le vide, et le catalogue." }
      ],
      preuve: { lang: "cpp", entree: "Toi est trop grand\n\nAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA\n", dans: ["#include <iostream>", "#include <string>", "#include <stdexcept>", "class SaisieInvalide : public std::runtime_error { using std::runtime_error::runtime_error; };", "class StockInsuffisant : public std::runtime_error { using std::runtime_error::runtime_error; };", "class AccesRefuse : public std::runtime_error { using std::runtime_error::runtime_error; };", "@", "int main() {", "    for (int i = 0; i < 3; i++) {", "        try { std::cout << lirePhrase() << \"\\n\"; }", "        catch (const SaisieInvalide& e) { std::cout << e.what() << \"\\n\"; }", "    }", "}"], sortie: "Toi est trop grand\nPhrase invalide\nPhrase invalide" },
      indices: [
        "D'abord lire, avec l'oreille patiente.",
        "Ensuite une seule question, en deux morceaux, reliés par « ou » : vide, ou trop longue.",
        "<code>phrase.empty()</code>, <code>phrase.size()</code>. Et <code>return</code>, à la fin."
      ],
      reussite: "Mme Merveille récite le catalogue. « Phrase invalide », répond le programme. Elle est la seule personne au monde à avoir été interrompue par une boîte."
    }
  ],
  fin: "« Toi est trop grand », lit enfin Tison, tout haut. Tout le monde se tourne vers M. Mont. Le géant ne dit rien. Il s'assied, les genoux contre le menton, pour prendre moins de place. Il en prend encore beaucoup. « Elle ne l'a sûrement pas dit méchamment », murmure Colline.",
  acquis: "Tu sais lire une ligne entière sans craindre sa taille, et vérifier ce qu'elle raconte.",
  suite: "À minuit, l'oreille patiente écrit encore une ligne. Tison la lit au matin. « Toi est trop grand <em>pour ici</em>. » Il la relit. Il regarde le géant, assis dans la neige. « Mais M. Mont est dehors, dit-il. — Et alors ? — Alors, c'est où, <em>ici</em> ? »"
};

/* Leçon 15 — « Un mont et une merveille », épisode 15 : la troisième page, une adresse qui ne mène plus nulle part, lire ou regarder courir, les deux surveillants passés à CMake.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "Plus un mot",
  decor: "mont-silence",
  decorFin: "mont-aiguille",
  avant: "On a dit non à la petite voix. Et la montagne est vendue à un prince, qui les met sous verre.",
  debut: "Lundi. « Bonjour ! » crie Colline. « …jour ! » dit la montagne. C'est tout. « Tu boudes ? — …boudes ! » L'autre voix ne vient pas. Colline essaie les blagues, les questions, le mot interdit. À midi, elle a crié tout ce qu'elle savait. Elle n'a plus de voix, elle non plus.",
  but: "Chercher dans ce qu'on a gardé, et faire surveiller ton programme par deux paires d'yeux.",
  moteur: "mysql",
  base: "CREATE TABLE phrase (id INT AUTO_INCREMENT PRIMARY KEY, jour DATE NOT NULL, texte VARCHAR(200) NOT NULL);\nINSERT INTO phrase (jour, texte) VALUES ('2028-01-03', 'C''est qui ?'), ('2028-01-04', 'Moi !'), ('2028-01-04', 'Toi.'), ('2028-01-05', 'C''est quoi, jour ?'), ('2028-01-07', 'Encore !'), ('2028-01-08', 'Toi a faim.'), ('2028-01-09', 'Toi a chaud.'), ('2028-01-10', 'Toi pousse.'), ('2028-01-11', 'Non.'), ('2028-01-12', 'Pourquoi ?'), ('2028-01-13', 'Hic.'), ('2028-01-14', 'Raconte.'), ('2028-01-15', 'Toi est trop grand pour ici.'), ('2028-01-15', 'Encore.'), ('2028-01-16', 'Moi reste ?');",
  etapes: [
    {
      type: "requete",
      recit: "Tison a tout noté, depuis le premier soir. On relit, cinq phrases par page, dans l'ordre où elles sont venues. Les deux premières pages, on les connaît par cœur. Quelque part, on a dû dire quelque chose de travers.",
      demande: "Affiche <code>jour</code> et <code>texte</code> de la troisième page : cinq lignes, rangées par <code>id</code>.",
      tables: "phrase (id, jour, texte)",
      solution: "SELECT jour, texte FROM phrase ORDER BY id LIMIT 5 OFFSET 10;",
      trie: true,
      faux: [
        { t: "SELECT jour, texte FROM phrase ORDER BY id LIMIT 5 OFFSET 3;", non: "Tu sautes trois lignes. Il faut sauter deux <em>pages</em>." },
        { t: "SELECT jour, texte FROM phrase ORDER BY id LIMIT 5 OFFSET 15;", non: "Trois pages sautées : tu es déjà de l'autre côté du livre, et il n'y a plus rien." },
        { t: "SELECT jour, texte FROM phrase ORDER BY id LIMIT 15;", non: "Tout le livre d'un coup. On ne veut que la dernière page." }
      ],
      indices: [
        "Combien de lignes à montrer ? Et combien à sauter avant ?",
        "Deux pages de cinq, sautées.",
        "<code>ORDER BY</code>, puis <code>LIMIT</code>, puis <code>OFFSET</code>."
      ],
      reussite: "« Raconte. » « Toi est trop grand pour ici. » « Encore. » Et la dernière, dimanche soir : « Moi reste ? » Après, plus rien. La page est blanche.",
      trouve: "Page <em>n</em> : on saute (<em>n</em> − 1) fois la taille d'une page."
    },
    {
      type: "toucher", code: true,
      recit: "Ton programme aussi va mal. Il range les mesures de la Marche, et parfois, il en invente. Surveillé, il s'arrête net : <em>heap-use-after-free</em>. Quand une étagère grandit, elle déménage. L'ancienne adresse ne mène plus nulle part.",
      demande: "Touche la ligne qui garde une vieille adresse.",
      montre: ["std::vector<int> mesures{14};", "const int& dimanche = mesures[0];", "mesures.push_back(15);", "std::cout << dimanche << \"\\n\";"],
      choix: [
        { t: "std::vector<int> mesures{14};", non: "Une étagère, avec une seule mesure dessus. Elle est très bien." },
        { t: "const int& dimanche = mesures[0];", oui: true },
        { t: "mesures.push_back(15);", non: "C'est là que l'étagère déménage. Elle en a le droit. Mais qui avait noté l'ancienne adresse ?" },
        { t: "std::cout << dimanche << \"\\n\";", non: "C'est là que l'on tombe. Mais on avait déjà la mauvaise adresse en poche." }
      ],
      preuve: { lang: "cpp", corrige: "const int dimanche = mesures[0];", sortie: "14" },
      indices: [
        "Un petit signe veut dire : je ne recopie pas, je retiens où c'est.",
        "Ce signe-là est une esperluette.",
        "Avec une copie, plus besoin d'adresse."
      ],
      reussite: "On retire l'esperluette : <code>dimanche</code> vaut quatorze, pour de bon, où que parte l'étagère. Quatorze. C'était il y a huit jours. On dirait un autre siècle.",
      trouve: "Une référence dans un <code>vector</code> ne survit pas à un <code>push_back</code>. Une copie, si."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Deux paires d'yeux. <code>clang-tidy</code> lit le programme sans le lancer. Les <em>sanitizers</em>, eux, le regardent courir. Notre faute de tout à l'heure a l'air très bien sur le papier. Elle ne se voit que si l'on court.",
      demande: "Combien de fautes trouve chacun ? Deux lignes, comme le script.",
      montre: ["echo \"lecture : $(clang-tidy mesures.cpp -- -std=c++17 2> /dev/null | grep -c warning)\"", "", "g++ -std=c++17 -fsanitize=address mesures.cpp -o mesures", "echo \"course : $(./mesures 2>&1 | grep -c ERROR)\""],
      reponses: ["lecture : 0\ncourse : 1"],
      faux: [
        { t: "lecture : 1\ncourse : 1", non: "Sur le papier, rien ne cloche : chaque ligne est permise. C'est leur suite qui fait mal, une fois lancée." },
        { t: "lecture : 1\ncourse : 0", non: "L'inverse arrive aussi, quand la faute est dans un coin où l'on ne passe jamais. Pas aujourd'hui." },
        { t: "lecture : 0\ncourse : 0", non: "Le programme tombe pour de bon. Celui qui le regarde courir ne peut pas le rater." }
      ],
      preuve: { lang: "bash", dans: ["# mesures.cpp", "#include <iostream>", "#include <vector>", "int main() {", "    std::vector<int> mesures{14};", "    const int& dimanche = mesures[0];", "    mesures.push_back(15);", "    std::cout << dimanche << \"\\n\";", "}", "# terminal", "@"] },
      indices: [
        "Le premier lit. Le second lance.",
        "Le récit te dit lequel des deux peut voir celle-ci.",
        "L'un ne trouve rien. L'autre en trouve une."
      ],
      reussite: "Zéro pour celui qui lit, un pour celui qui regarde courir. Demain, ce sera peut-être l'inverse. On garde les deux. Ils ne se parlent pas beaucoup.",
      trouve: "Le <em>linter</em> lit sans lancer ; les <em>sanitizers</em> voient ce qui casse en courant. Il faut les deux."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On demande au robot de tout refaire sous surveillance, à chaque envoi. Deux surveillants : <code>address</code>, pour la mémoire, et <code>undefined</code>, pour ce que le langage n'a pas prévu. C'est CMake qui passe le message au compilateur.",
      demande: "En une ligne : prépare <code>build</code> depuis ce dossier, avec les deux surveillants.",
      montre: ["@", "cmake --build build", "ctest --test-dir build --output-on-failure"],
      reponses: ["cmake -S . -B build -DCMAKE_CXX_FLAGS=\"-fsanitize=address,undefined\"", "cmake -B build -DCMAKE_CXX_FLAGS=\"-fsanitize=address,undefined\"", "cmake -S . -B build -DCMAKE_CXX_FLAGS=\"-fsanitize=undefined,address\"", "cmake -B build -DCMAKE_CXX_FLAGS=\"-fsanitize=undefined,address\"", "cmake -S . -B build -DCMAKE_CXX_FLAGS=\"-fsanitize=address -fsanitize=undefined\"", "cmake -B build -S . -DCMAKE_CXX_FLAGS=\"-fsanitize=address,undefined\"", "cmake -DCMAKE_CXX_FLAGS=\"-fsanitize=address,undefined\" -S . -B build"],
      faux: [
        { t: "cmake -S . -B build -fsanitize=address,undefined", non: "CMake croit que tu lui parles à lui. Range le message dans la case du compilateur." },
        { t: "cmake -S . -B build -DCMAKE_CXX_FLAGS=\"-fsanitize=address\"", non: "Un seul des deux. L'autre voit ce que le premier ne voit pas." },
        { t: "cmake -S . -B build", non: "Tout est prêt, et personne ne surveille." }
      ],
      preuve: { lang: "bash", dans: ["# CMakeLists.txt", "cmake_minimum_required(VERSION 3.16)", "project(Monts CXX)", "set(CMAKE_CXX_STANDARD 17)", "enable_testing()", "add_executable(memoire memoire.cpp)", "add_executable(calcul calcul.cpp)", "add_test(NAME memoire COMMAND memoire)", "add_test(NAME calcul COMMAND calcul)", "# memoire.cpp", "#include <iostream>", "#include <vector>", "int main() { std::vector<int> m{14}; const int& d = m[0]; m.push_back(15); std::cout << d << \"\\n\"; }", "# calcul.cpp", "#include <climits>", "#include <iostream>", "int main(int n, char**) { int x = INT_MAX; x += n; std::cout << x << \"\\n\"; }", "# terminal", "{", "@", "} > journal 2>&1 || true", "grep -q 'AddressSanitizer' journal && echo \"address : vu\" || echo \"address : absent\"", "ctest --test-dir build --verbose 2>&1 | grep -q 'signed integer overflow' && echo \"undefined : vu\" || echo \"undefined : absent\""], sortie: "address : vu\nundefined : vu" },
      indices: [
        "D'abord la commande qui prépare, avec d'où vient le code et où l'on fabrique.",
        "Le message du compilateur va dans <code>-DCMAKE_CXX_FLAGS=\"…\"</code>.",
        "Dedans : <code>-fsanitize=</code>, et les deux noms, séparés par une virgule, sans espace."
      ],
      reussite: "Deux surveillants sur tout le programme, à chaque envoi. Ils ne laissent rien passer. Tison leur demande s'ils font aussi les montagnes. « Pour cela, dit M. Mont, il faudrait une aiguille. »"
    }
  ],
  fin: "Une aiguille, sur un rouleau de papier. On la pose contre la montagne : elle dort. On la pose dans la rue : elle remue. On la pose devant la mairie, et elle bondit. « Ça ne vient pas d'elle, dit Tison. Ça vient d'en dessous. De chez <em>nous</em>. »",
  acquis: "Tu sais retrouver une page, et faire surveiller un programme par qui le lit et par qui le regarde courir.",
  suite: "Colline n'écoute pas. Elle est assise dans la neige, les bras autour des genoux. Toute la nuit, à la lampe, elle relit la liste de Tison. Elle s'arrête. Elle remonte de trois lignes. Et elle se lève d'un bond. « Oh ! dit-elle. Oh, qu'on est <em>bêtes</em> ! »"
};

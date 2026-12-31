/* Leçon 20 — « Sans filet », épisode 20 : la version à livrer, un avertissement qui cache un bug, la dernière page du Carnet, le programme dans la recette.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "La une, comme d'habitude",
  decor: "filet-janvier",
  decorFin: "filet-carte-postale",
  moteur: "mysql",
  avant: "À minuit, Tison est tombé, et huit cents personnes l'ont tenu en l'air.",
  base: "CREATE TABLE carnet (jour DATE PRIMARY KEY, hauteur DECIMAL(4,2) NOT NULL, places INT NOT NULL, note VARCHAR(200));\nINSERT INTO carnet VALUES ('2007-12-13', 0.02, 1, 'Un seul spectateur : Gérard, huit ans, place 1. Demi-tarif, à vie : il l''a bien mérité. Ne jamais le lui dire. Il le ferait exprès.'), ('2007-12-14', 0.04, 2, NULL), ('2007-12-15', 0.06, 3, 'Le petit est revenu.'), ('2027-12-13', 0.00, 0, NULL), ('2027-12-31', 16.00, 800, 'Bonne année.');",
  debut: "Premier janvier. Moufles dort encore. Cette nuit, huit cents personnes ont voulu être remboursées : il n'y avait pas de fil. Monsieur Toutvu a rendu les écus un par un, sans discuter. Il est toujours là, devant sa table vide, son chapeau à la main. « Alors, dit-il, il n'y avait pas de truc. »",
  but: "Livrer la caisse, la vraie : celle qui partira demain sur les routes.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Si, dit Baguette. Mais il n'était pas sur la piste. » Il ne comprend pas. On lui expliquera : demain, le cirque s'en va, et la caisse roule encore en tenue d'atelier, avec tous ses échafaudages.",
      demande: "Quelle option demande la version à livrer ?",
      montre: ["cmake -S . -B build @", "cmake --build build", "./build/caisse"],
      choix: [
        { t: "-DCMAKE_BUILD_TYPE=Debug", non: "Celle-là, c'est la tenue d'atelier. On l'a déjà sur le dos." },
        { t: "-DCMAKE_BUILD_TYPE=Release", oui: true },
        { t: "--release", non: "C'est bien dit. Mais CMake ne connaît pas ce mot-là : il veut qu'on lui remplisse une case." },
        { t: "-O2", non: "C'est une option du compilateur. CMake, lui, refuse tout net." }
      ],
      preuve: { lang: "bash", dans: ["# CMakeLists.txt", "cmake_minimum_required(VERSION 3.16)", "project(Patatras CXX)", "set(CMAKE_CXX_STANDARD 17)", "add_executable(caisse main.cpp)", "// main.cpp", "#include <iostream>", "int main() {", "#ifdef NDEBUG", "    std::cout << \"en tenue de route\\n\";", "#else", "    std::cout << \"en tenue d'atelier\\n\";", "#endif", "}", "# terminal", "{", "@", "} > journal.log 2>&1 || true", "tail -1 journal.log"], sortie: "en tenue de route" },
      indices: [
        "CMake se règle avec des cases. On les remplit avec <code>-D</code>.",
        "La case dit quelle sorte de construction on veut.",
        "« Sortie », en anglais, comme pour un film."
      ],
      reussite: "Les échafaudages tombent. La caisse est plus petite, plus vive, et elle ne raconte plus ce qu'elle fait à chaque pas. « On dirait qu'elle a maigri du bavardage », dit Tison.",
      trouve: "<code>Release</code> : la version optimisée, celle que l'on livre."
    },
    {
      type: "toucher", code: true,
      recit: "On compile avec toutes les remarques : <code>-Wall -Wextra</code>. Il y en a une. Une seule, pour la règle de Grand-mère. « On n'a pas le temps, dit la directrice. — Si », dit Avalanche.",
      demande: "Touche la ligne dont le compilateur se plaint.",
      montre: ["std::string ouvrir(int places) {", "    std::string mot = \"On joue.\";", "    if (places = 0) mot = \"On ferme.\";", "    return mot;", "}"],
      choix: [
        { t: "    std::string mot = \"On joue.\";", non: "Une boîte, et ce qu'on met dedans. Rien à redire." },
        { t: "    if (places = 0) mot = \"On ferme.\";", oui: true },
        { t: "    return mot;", non: "Elle promet un texte, elle rend un texte. Tout va bien." }
      ],
      preuve: { lang: "cpp", dans: ["@", "int main() { std::cout << ouvrir(0) << \" \" << ouvrir(1) << \"\\n\"; }"], sortie: "On ferme. On joue.", corrige: "    if (places == 0) mot = \"On ferme.\";" },
      indices: [
        "Une de ces lignes devrait poser une question.",
        "Compte les signes égal.",
        "Un seul, cela range. Deux, cela compare."
      ],
      reussite: "Un seul signe égal : au lieu de <em>demander</em> si la salle était vide, la règle la vidait. « Zéro, on ferme », corrige la directrice. Elle s'arrête, le crayon en l'air. « Mais alors, Grand-mère… elle <em>savait</em> ? »",
      trouve: "Un avertissement cache souvent un vrai bug. On n'en livre aucun."
    },
    {
      type: "requete",
      recit: "Tout le monde court au Carnet. La dernière page est collée au dos. Tison la réchauffe, un tout petit peu, et le papier se décolle. Le premier soir. Deux centimètres. Et dessous, à l'encre violette, une note.",
      demande: "Affiche <code>places</code> et <code>note</code>, pour le <code>jour</code> <code>'2007-12-13'</code>.",
      tables: "carnet (jour, hauteur, places, note)",
      solution: "SELECT places, note FROM carnet WHERE jour = '2007-12-13';",
      faux: [
        { t: "SELECT places, note FROM carnet WHERE jour = '2027-12-13';", non: "Ce lundi-là, il n'y avait personne, et rien d'écrit. Vingt ans plus tôt." },
        { t: "SELECT note FROM carnet WHERE jour = '2007-12-13';", non: "C'est elle. Mais combien étaient-ils ? Prends aussi les places." },
        { t: "SELECT places, note FROM carnet;", non: "Tous les soirs à la fois. Un seul nous intéresse." }
      ],
      indices: [
        "Deux colonnes, une table, un jour.",
        "La condition compare <code>jour</code> à une date, entre apostrophes.",
        "La date est écrite dans la demande, dans l'ordre qui convient."
      ],
      reussite: "Un seul spectateur. Personne ne parle. Monsieur Toutvu lit la note. Il la relit. « Il neigeait, dit-il. J'étais tout seul, dans la salle. J'ai eu tellement peur pour elle. »",
      trouve: "Cinquante personnes, un mètre. Une personne, deux centimètres."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et lundi ? demande Tison. — Lundi, j'avais couru, dit Gérard. Je n'avais plus de souffle du tout. » Il s'assied sur la Malle. « Mais qu'est-ce que je <em>faisais</em>, tous ces soirs ? — Vous étiez là », dit Avalanche.",
      demande: "Il ne manque qu'une ligne à la recette : fabrique le programme <code>caisse</code>, avec <code>src/main.cpp</code> et <code>src/Carnet.cpp</code>.",
      montre: ["cmake_minimum_required(VERSION 3.16)", "project(Patatras CXX)", "set(CMAKE_CXX_STANDARD 17)", "@", "target_compile_options(caisse PRIVATE -Wall -Wextra)"],
      reponses: ["add_executable(caisse src/main.cpp src/Carnet.cpp)", "add_executable(caisse src/Carnet.cpp src/main.cpp)"],
      faux: [
        { t: "add_executable(caisse main.cpp Carnet.cpp)", non: "Il les cherche sur le pas de la porte. Ils sont rangés dans <code>src</code>." },
        { t: "add_library(caisse src/main.cpp src/Carnet.cpp)", non: "Une bibliothèque, cela se branche sur autre chose. Nous, on veut un programme qui se lance." },
        { t: "add_executable(caisse, src/main.cpp, src/Carnet.cpp)", non: "CMake sépare avec des espaces. Avec des virgules, il cherche des fichiers aux noms très bizarres." }
      ],
      preuve: { lang: "bash", dans: ["# CMakeLists.txt", "@", "// src/Carnet.h", "int soirs();", "// src/Carnet.cpp", "#include \"Carnet.h\"", "int soirs() { return 7324; }", "// src/main.cpp", "#include \"Carnet.h\"", "#include <iostream>", "int main() { std::cout << soirs() << \" soirs\\n\"; }", "# terminal", "{ cmake -S . -B build && cmake --build build; } > /dev/null 2>&1 && ./build/caisse || echo \"rien à lancer\""], sortie: "7324 soirs" },
      indices: [
        "La ligne d'après parle déjà de <code>caisse</code> : il faut donc l'avoir fabriquée.",
        "« Ajouter un exécutable », en anglais, avec un tiret du bas.",
        "Entre parenthèses : le nom du programme, puis ses fichiers, avec leur dossier, séparés par des espaces."
      ],
      reussite: "La caisse est prête. Huit heures approchent. Tout Moufles dort encore. Zéro place louée : la règle est formelle, on ne joue pas. Alors Gérard fouille dans ses poches. Il en sort une vieille carte. <em>Clic.</em>"
    }
  ],
  fin: "« Cette fois, je respire, dit-il. Promis. Pour voir. » Place 1. Le tambour. Avalanche lâche la barre. Et Gérard, qui sait tout, Gérard, qui a promis, porte ses deux mains à sa bouche. Elle s'arrête au ras du sable. On pourrait glisser une carte postale dessous. « Merci, Gérard », dit-elle.",
  acquis: "Tu sais construire la version que l'on livre, sans une remarque du compilateur.",
  suite: "« Deux centimètres », disent les jumelles, ensemble, pour la première fois. Gérard n'arrive pas à se lever. « Alors, c'était moi, dit-il. Le premier soir. — Les autres aussi », dit Avalanche. Elle lui noue l'écharpe autour du cou. Elle lui va très bien. Demain soir, la dernière."
};

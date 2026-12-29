/* Leçon 16 — « Escarbille et Escarbille », épisode 16 : fstream, vérifier l'ouverture, découper, écriture binaire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "Le livre des copies",
  decor: "forge-double",
  avant: "Maître Décalque, ancien apprenti de Tenaille, apporte son registre : toutes les copies, et qui les a commandées.",
  debut: "Le registre est en deux parties. Au début, des lignes qu'on peut lire. À la fin, des pages entières d'octets, brutes, illisibles : les cœurs, tels quels, sans traduction. « Je n'ai jamais relu », avoue Maître Décalque. Les deux Escarbille proposent de remettre cela à demain. Ou à l'an prochain.",
  but: "Retrouve la commande de la copie.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Première ligne lisible. Trois morceaux, séparés par des points-virgules. Les nombres aussi sont du texte, tant qu'on ne les a pas convertis.",
      demande: "Qu'affiche ce programme ?",
      montre: ["std::istringstream flux(\"vase;4.5;12\");", "std::string objet, prix;", "std::getline(flux, objet, ';');", "std::getline(flux, prix, ';');", "std::cout << objet << \" \" << std::stod(prix) * 2 << \"\\n\";"],
      reponses: ["vase 9"],
      faux: [
        { t: "vase 4.54.5", non: "<code>stod</code> a changé le texte en vrai nombre : fois deux, c'est un calcul." },
        { t: "vase 24", non: "Le deuxième morceau, pas le troisième." },
        { t: "vase;9", non: "Le point-virgule sert à couper. Il n'est gardé nulle part." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Chaque <code>getline</code> prend un morceau, jusqu'au point-virgule.",
        "Le deuxième morceau est un texte, qu'on change en nombre.",
        "Puis on le multiplie par deux."
      ],
      reussite: "Un vase, neuf pièces la paire. Une horloge. Douze chats. La couronne du roi. « La couronne du <em>roi</em> ? » dit Tison. « Il en voulait une pour les jours de pluie », dit Maître Décalque.",
      trouve: "<code>std::stod</code> change un texte en nombre à virgule."
    },
    {
      type: "toucher", code: true,
      recit: "Les pages brutes, maintenant. On n'y écrit pas des chiffres : on y pose les octets, comme ils sont en mémoire. Il faut dire <em>combien</em>. Trop peu, et l'on perd un morceau de cœur.",
      demande: "Combien d'octets faut-il écrire ?",
      montre: ["int cordes = 1000;", "std::ofstream f(\"coeur.bin\", std::ios::binary);", "f.write(reinterpret_cast<const char*>(&cordes), @);", "f.close();", "int lu = 0;", "std::ifstream g(\"coeur.bin\", std::ios::binary);", "g.read(reinterpret_cast<char*>(&lu), sizeof(lu));", "std::cout << lu << \"\\n\";"],
      choix: [
        { t: "1", non: "Un seul octet : il ne reste que 232 cordes sur mille. Personne ne bat avec ça." },
        { t: "sizeof(cordes)", oui: true },
        { t: "cordes", non: "Mille octets ! La variable en occupe quatre. Tu recopies tout le quartier." },
        { t: "&cordes", non: "Ça, c'est l'endroit. Tu l'as déjà donné, juste avant." }
      ],
      preuve: { lang: "cpp", sortie: "1000" },
      indices: [
        "On écrit exactement la place que prend la variable.",
        "Un mot du C donne cette taille.",
        "On lui passe la variable entre parenthèses."
      ],
      reussite: "Mille cordes, à l'octet près. Maître Décalque tourne ses propres pages comme s'il ne les avait jamais vues. « Il y avait quelqu'un, derrière chaque numéro », dit-il.",
      trouve: "En binaire : <code>write(adresse, sizeof(x))</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Combien de copies, en tout ? On parcourt le registre, et l'on compte les lignes où le mot revient. Quand <code>find</code> ne trouve rien, il répond <code>npos</code> : « nulle part ».",
      demande: "Qu'affiche ce programme ?",
      montre: ["std::istringstream registre(\"copie vase\\nreparation\\ncopie chat\\n\");", "std::string ligne;", "int n = 0;", "while (std::getline(registre, ligne)) {", "    if (ligne.find(\"copie\") != std::string::npos) n++;", "}", "std::cout << n << \"\\n\";"],
      reponses: ["2"],
      faux: [
        { t: "3", non: "Il y a trois lignes, mais une seule n'a rien à voir." },
        { t: "1", non: "La boucle va jusqu'au bout du registre." },
        { t: "0", non: "<code>!=</code> <code>npos</code> : c'est donc qu'il a trouvé le mot." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "La boucle lit une ligne à la fois, jusqu'à la fin.",
        "On compte celles qui contiennent le mot.",
        "Relis les trois lignes."
      ],
      reussite: "Dans le vrai registre, il y en a quatre cent douze. Quatre cent douze choses creuses, dans tout le royaume. Et toutes sont garanties vingt et un jours.",
      trouve: "<code>find</code> rend <code>npos</code> quand le mot n'y est pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La dernière page a été collée. Exprès. Quelqu'un l'a recouverte de charbon, avec de toutes petites mains. Avant de lire, vérifie qu'elle s'ouvre.",
      demande: "Ouvre <code>derniere.txt</code> en lecture dans <code>f</code>. Si l'ouverture échoue, affiche <code>illisible</code>, passe à la ligne, et quitte avec 1.",
      montre: ["int main() {", "    @", "    std::string ligne;", "    while (std::getline(f, ligne)) std::cout << ligne << \"\\n\";", "    return 0;", "}"],
      reponses: [
        "std::ifstream f(\"derniere.txt\");\nif (!f) {\n    std::cout << \"illisible\\n\";\n    return 1;\n}",
        "std::ifstream f{\"derniere.txt\"};\nif (!f) {\n    std::cout << \"illisible\\n\";\n    return 1;\n}",
        "std::ifstream f(\"derniere.txt\");\nif (!f) { std::cout << \"illisible\\n\"; return 1; }"
      ],
      faux: [
        { t: "std::ofstream f(\"derniere.txt\");\nif (!f) {\n    std::cout << \"illisible\\n\";\n    return 1;\n}", non: "En écriture ! On ne lit pas dans ce sens-là, et la page serait effacée." },
        { t: "std::ifstream f(\"derniere.txt\");\nif (f) {\n    std::cout << \"illisible\\n\";\n    return 1;\n}", non: "À l'envers : <code>f</code> tout seul vaut vrai quand tout va bien." },
        { t: "std::ifstream f(derniere.txt);\nif (!f) {\n    std::cout << \"illisible\\n\";\n    return 1;\n}", non: "Le nom du fichier est un texte : entre guillemets." },
        { t: "std::ifstream f(\"derniere.txt\");", marche: true, non: "Et si elle ne s'ouvre pas ? Il faut le vérifier, le dire, et s'arrêter là." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "Commande : une soeur.\nCliente : Escarbille.\nMotif : je m'ennuie, en bas.", dans: ["#include <iostream>", "#include <fstream>", "#include <string>", "static bool avant = [] { std::ofstream p(\"derniere.txt\"); p << \"Commande : une soeur.\\nCliente : Escarbille.\\nMotif : je m'ennuie, en bas.\\n\"; return true; }();", "@"] },
      indices: [
        "Une déclaration de flux de lecture, avec le nom du fichier entre guillemets.",
        "Puis une condition : le flux est-il en échec ? Un signe « non » suffit.",
        "Dedans : prévenir, puis quitter <code>main</code> avec 1."
      ],
      reussite: "« Une <em>sœur</em> », lit Tenaille du bout du doigt. Il recommence au début de la ligne, comme s'il avait mal lu. Il a très bien lu."
    }
  ],
  fin: "« C'est toi », dit Escarbille. « Ou c'est toi », dit Escarbille. Elles ne savent plus laquelle a fait la commande. « Je voulais quelqu'un à qui parler. Mais elle dit toujours la même chose que moi. En même temps que moi. » Un silence. « C'est comme être seule, mais <em>deux fois</em>. »",
  acquis: "Tu sais ouvrir un fichier, le lire, le découper, et y poser des octets.",
  suite: "Tenaille cherche quoi répondre. Il n'en a pas le temps. Le sol a bougé. Une petite secousse, puis une autre. Loin au-dessus, dans tout le royaume, les premières copies arrivent à leur vingt et unième jour."
};

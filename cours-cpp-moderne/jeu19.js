/* Leçon 19 — « La Dragonne aux vingt et un fils », épisode 19 : ifstream, ofstream, istringstream, lire ligne par ligne.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "Le journal du port",
  decor: "fils-3",
  decorFin: "fils-3-delest",
  avant: "La tempête a ouvert le journal de Dame Amarre. Il date de la nuit où le vent a pris son fils.",
  debut: "Un gros cahier trempé. Une ligne par jour : ce que le vent a pris, ce que le vent a rendu. « On ne devrait pas », dit Dame Faufile. Monsieur Delest ne dit rien. Il tient le cahier ouvert, des deux mains, et ses mains tremblent. « Lisez, dit-il. S'il vous plaît. »",
  but: "Lis la page du lendemain de la tempête.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Un fichier s'ouvre comme un tuyau. Il y en a un pour lire, un pour écrire. Et celui pour écrire commence par tout effacer. Trente ans d'encre, dans tes mains.",
      demande: "Quel tuyau prends-tu pour lire ?",
      montre: ["std::@ f(\"journal.txt\");", "std::string ligne;", "if (std::getline(f, ligne)) std::cout << ligne << \"\\n\";"],
      choix: [
        { t: "ofstream", non: "Le <em>o</em>, c'est pour sortir : écrire. On ne lit rien dans celui-là, et le compilateur refuse. Heureusement : en s'ouvrant, il aurait tout effacé." },
        { t: "ifstream", oui: true },
        { t: "cin", non: "Celui-là écoute le clavier, pas un cahier." },
        { t: "string", non: "Tu as écrit le <em>nom</em> du cahier sur un bout de papier. Tu ne l'as pas ouvert." }
      ],
      preuve: { lang: "cpp", sortie: "Rendu : un chapeau.", dans: ["{ std::ofstream avant(\"journal.txt\"); avant << \"Rendu : un chapeau.\\n\"; }", "@"] },
      indices: [
        "Pour lire, les données <em>entrent</em> dans le programme.",
        "Entrer, en anglais : <em>input</em>.",
        "La première lettre fait toute la différence : i ou o."
      ],
      reussite: "« Rendu : un chapeau. » L'écriture est droite, appuyée. On voit où la plume a percé le papier.",
      trouve: "<code>ifstream</code> lit, <code>ofstream</code> écrit, et efface d'abord."
    },
    {
      type: "toucher", code: true,
      recit: "Certaines pages sont collées par le sel. Avant de lire, il faut savoir si le cahier s'est vraiment ouvert. Un tuyau se teste, comme un vrai ou faux.",
      demande: "Quelle condition dit que l'ouverture a <em>échoué</em> ?",
      montre: ["std::ifstream f(\"page-collee.txt\");", "if (@) {", "    std::cout << \"illisible\\n\";", "    return 1;", "}"],
      choix: [
        { t: "f", non: "Vrai quand tout va <em>bien</em>. Il faut le contraire." },
        { t: "!f", oui: true },
        { t: "f == \"\"", non: "Un tuyau n'est pas un texte." },
        { t: "f.empty()", non: "Cette méthode est aux textes et aux listes. Un tuyau n'en a pas." }
      ],
      preuve: { lang: "cpp", sortie: "illisible", dans: ["#include <iostream>", "#include <fstream>", "int main() {", "    @", "    std::cout << \"ouverte\\n\";", "    return 0;", "}"] },
      indices: [
        "Le tuyau tout seul vaut vrai si l'ouverture a réussi.",
        "On veut savoir si elle a échoué.",
        "Un seul signe à ajouter devant."
      ],
      reussite: "Celle-là, le sel l'a gardée. Tant pis. Il reste la page d'après, et elle s'ouvre toute seule, à force d'avoir été ouverte.",
      trouve: "<code>if (!f)</code> : le fichier ne s'est pas ouvert."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Sur chaque ligne, trois choses séparées par des points-virgules. On coupe là où il faut : <code>getline</code> accepte qu'on lui dise où s'arrêter.",
      demande: "Qu'affiche ce programme ?",
      montre: ["std::istringstream flux(\"pris;une barque;rouge\");", "std::string quoi, objet;", "std::getline(flux, quoi, ';');", "std::getline(flux, objet, ';');", "std::cout << objet << \"\\n\";"],
      reponses: ["une barque"],
      faux: [
        { t: "pris", non: "C'est le premier morceau, rangé dans <code>quoi</code>." },
        { t: "une barque;rouge", non: "Il s'arrête au point-virgule suivant." },
        { t: "une", non: "Ce n'est pas l'espace qui coupe, ici : c'est le point-virgule." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Coupe la phrase à chaque point-virgule.",
        "Le premier morceau va dans <code>quoi</code>, le deuxième dans <code>objet</code>.",
        "On n'affiche que le deuxième."
      ],
      reussite: "Une barque, un volet, douze cheminées. Cette nuit-là, le vent a tout pris. La liste est très longue. Il ne reste qu'une page.",
      trouve: "<code>getline(flux, s, ';')</code> lit jusqu'au point-virgule."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La dernière. Monsieur Delest a fermé les yeux. « Toutes les lignes, dit-il. N'en sautez pas une. »",
      demande: "Écris la boucle qui lit <code>f</code> ligne par ligne dans <code>ligne</code>, et affiche chacune, suivie d'un passage à la ligne.",
      montre: ["std::ifstream f(\"journal.txt\");", "std::string ligne;", "@"],
      reponses: [
        "while (std::getline(f, ligne)) {\n    std::cout << ligne << \"\\n\";\n}",
        "while (std::getline(f, ligne)) std::cout << ligne << \"\\n\";"
      ],
      faux: [
        { t: "while (f >> ligne) {\n    std::cout << ligne << \"\\n\";\n}", non: "Les flèches s'arrêtent à chaque espace : tu lis mot à mot." },
        { t: "if (std::getline(f, ligne)) {\n    std::cout << ligne << \"\\n\";\n}", non: "Une seule ligne, et tu refermes. Il a dit <em>toutes</em>." },
        { t: "while (std::getline(f, ligne)) {\n    std::cout << f << \"\\n\";\n}", non: "Tu affiches le tuyau, pas ce qui en sort." },
        { t: "while (std::getline(std::cin, ligne)) {\n    std::cout << ligne << \"\\n\";\n}", non: "Tu attends que quelqu'un tape au clavier. Le cahier est sous tes yeux." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "Pris : mon fils, sept ans, plus leger qu'une plume.\nRendu : rien.\nTrouve : une dragonne, grande comme un mouchoir.\nCelle-la, il ne l'aura pas.", dans: ["{ std::ofstream avant(\"journal.txt\"); avant << \"Pris : mon fils, sept ans, plus leger qu'une plume.\\nRendu : rien.\\nTrouve : une dragonne, grande comme un mouchoir.\\nCelle-la, il ne l'aura pas.\\n\"; }", "@"] },
      indices: [
        "Une boucle « tant que », dont la condition est la lecture elle-même.",
        "<code>std::getline</code> reçoit le tuyau, puis la variable.",
        "Dans le corps, on affiche <code>ligne</code>, et l'on passe à la suivante."
      ],
      reussite: "Quatre lignes. Personne ne lit la première à voix haute. Tu la relis, tout bas. <em>Plus léger qu'une plume.</em>"
    }
  ],
  fin: "Tu lèves les yeux. Dame Faufile aussi. Monsieur Delest est assis par terre, ses pierres en tas autour de lui. Seul le cahier, sur ses genoux, l'empêche de s'envoler. « J'ai mis des années à redescendre, dit-il. Et quand je suis enfin rentré… j'ai eu peur qu'elle m'<em>attache</em>. »",
  acquis: "Tu sais lire un fichier, le découper, et le refermer sans y penser.",
  suite: "Un seul homme, trois noms. Le maire. Le Coupe-fil. Et celui d'avant, qu'il n'a dit à personne. « Il reste deux fils, dit-il. Le dernier est à elle. » Il ramasse ses pierres. Il les regarde. Puis il les repose."
};

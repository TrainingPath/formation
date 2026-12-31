/* Leçon 8 — « Sans filet », épisode 8 : quand personne n'attrape, l'ordre des filets, lire le message, créer son exception.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "Lance lance",
  decor: "filet-quilles",
  decorFin: "filet-baguette",
  avant: "Chaque soir, on la rattrape un peu plus bas. Dimanche : six mètres.",
  debut: "Les jumelles ont dix ans, et une idée. « Si on ne sait pas qui attrape… — …il faut lancer autre chose. » Lance lance. Rattrape rattrape. C'est écrit sur l'affiche. Ce matin, tout en haut du mât, Lance jette ses quilles, une par une. En bas, on regarde qui bouge.",
  but: "Lancer une erreur, et l'attraper à l'étage où l'on sait quoi en faire.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Première quille. Personne ne tend les bras. Elle traverse tous les étages, et tout s'arrête au rez-de-chaussée. C'est la règle, en C++ : une exception que personne n'attrape arrête le spectacle.",
      demande: "Qu'affiche ce programme, avant de s'arrêter ?",
      montre: ["void sauter() {", "    std::cout << \"elle saute\\n\";", "    throw std::runtime_error(\"personne\");", "    std::cout << \"elle salue\\n\";", "}", "", "int main() {", "    sauter();", "    std::cout << \"bravo\\n\";", "}"],
      reponses: ["elle saute"],
      faux: [
        { t: "elle saute\nbravo", non: "Pour arriver à « bravo », il faudrait revenir de <code>sauter</code>. Personne n'en revient." },
        { t: "elle saute\nelle salue\nbravo", non: "<code>throw</code> quitte la fonction tout de suite. Ce qui suit n'a pas lieu." },
        { t: "personne", non: "C'est le message. Il voyage avec l'exception, et personne n'est là pour le lire." }
      ],
      preuve: { lang: "cpp", exception: "std::runtime_error" },
      indices: [
        "Suis le programme du doigt, jusqu'au mot <code>throw</code>.",
        "Après lui, on ne lit plus rien, ni ici, ni plus loin.",
        "Une seule ligne a eu le temps de s'afficher."
      ],
      reussite: "Elle saute, et puis plus rien. Personne ne parle. Tout le monde a pensé à lundi. Rattrape ramasse la quille, et la serre contre elle.",
      trouve: "Une exception que personne n'attrape arrête tout le programme."
    },
    {
      type: "toucher", code: true,
      recit: "Rattrape tend deux filets, l'un sous l'autre. Celui du dessus n'attrape qu'une sorte de quilles : les <em>complet</em>. Celui du dessous attrape tout le reste.",
      demande: "Que faut-il écrire sur le filet du dessus ?",
      montre: ["try {", "    louer(soirs);", "} catch (const @& e) {", "    std::cout << \"Complet, revenez demain.\\n\";", "} catch (const std::exception& e) {", "    std::cout << \"Pardon ?\\n\";", "}"],
      choix: [
        { t: "std::exception", non: "Il attrape tout, et le filet du dessous ne sert plus à rien. Le compilateur s'en étonne." },
        { t: "StockInsuffisant", oui: true },
        { t: "SaisieInvalide", non: "Celui-là attrape les bêtises qu'on a tapées. À quelqu'un qui demande zéro soir, on répondrait « complet »." },
        { t: "std::string", non: "Personne ne lance de texte, ici. Ce filet restera vide." }
      ],
      preuve: { lang: "cpp", options: { averti: true }, dans: ["class SaisieInvalide : public std::runtime_error { using std::runtime_error::runtime_error; };", "class StockInsuffisant : public std::runtime_error { using std::runtime_error::runtime_error; };", "class AccesRefuse : public std::runtime_error { using std::runtime_error::runtime_error; };", "void louer(int soirs) {", "    if (soirs < 1) throw SaisieInvalide(\"zéro soir\");", "    throw StockInsuffisant(\"plus une place\");", "}", "void demander(int soirs) {", "@", "}", "int main() { demander(2); demander(0); }"], sortie: "Complet, revenez demain.\nPardon ?" },
      indices: [
        "On va du plus précis au plus large.",
        "Le large est déjà pris, en dessous.",
        "Laquelle de ces erreurs veut dire qu'il n'y a plus de place ?"
      ],
      reussite: "La quille rouge dans le premier filet, la bleue dans le second. « Si on met le grand au-dessus… — …le petit s'ennuie », résument les jumelles.",
      trouve: "Les filets se rangent du plus précis au plus large."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Sur chaque quille, il y a un mot. Lance les écrit elle-même. En dix ans, personne ne les a lus : on attrape, on relance. « Et si on demandait… — …ce que ça dit ? »",
      demande: "Fais-lui dire son message.",
      montre: ["try {", "    lancerDuMat();", "} catch (const std::exception& e) {", "    std::cout << @ << \"\\n\";", "}"],
      reponses: ["e.what()"],
      faux: [
        { t: "e", non: "<code>e</code>, c'est la quille. On veut ce qui est écrit dessus." },
        { t: "e.what", non: "Presque. Pour poser la question, il faut les parenthèses." },
        { t: "e.message()", non: "Bonne idée, mauvais mot. En anglais, on lui demande « quoi ? »." }
      ],
      preuve: { lang: "cpp", dans: ["void lancerDuMat() { throw std::runtime_error(\"Tu viens jouer ?\"); }", "int main() {", "@", "}"], sortie: "Tu viens jouer ?" },
      indices: [
        "La quille s'appelle <code>e</code>.",
        "Toutes les exceptions de la famille savent répondre à la même question.",
        "« Quoi ? », en anglais, avec des parenthèses."
      ],
      reussite: "<em>Tu viens jouer ?</em> Rattrape lit la quille. Elle lit la suivante. Elles disent toutes la même chose. « Depuis dix ans ? — Ben… — …oui », dit Lance. Elles sont restées dehors jusqu'à midi.",
      trouve: "Une exception porte un message : <code>what()</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il y a une erreur que l'on n'avait pas prévue, à la fondation du cirque. On lui donne enfin un nom, pour pouvoir la reconnaître : <code>PersonneEnBas</code>.",
      demande: "Écris cette classe : elle hérite de <code>std::runtime_error</code>, et reprend son constructeur.",
      montre: ["@", "", "void sauter(int bras) {", "    if (bras == 0) throw PersonneEnBas(\"BOUM\");", "}"],
      reponses: ["class PersonneEnBas : public std::runtime_error {\n    using std::runtime_error::runtime_error;\n};", "class PersonneEnBas : public std::runtime_error {\npublic:\n    using std::runtime_error::runtime_error;\n};", "struct PersonneEnBas : std::runtime_error {\n    using std::runtime_error::runtime_error;\n};"],
      faux: [
        { t: "class PersonneEnBas : public std::runtime_error {\n};", non: "Elle hérite, mais personne ne lui a appris à naître avec un message. Reprends le constructeur." },
        { t: "class PersonneEnBas {\n    using std::runtime_error::runtime_error;\n};", non: "Elle n'est de la famille de personne : aucun filet ne la reconnaîtra. Dis de qui elle hérite." },
        { t: "class PersonneEnBas : public std::runtime_error {\n    using std::runtime_error::runtime_error;\n}", non: "Il manque un tout petit signe, tout au bout. Une classe se termine toujours par lui." }
      ],
      preuve: { lang: "cpp", dans: ["@", "int main() {", "    try { sauter(0); }", "    catch (const PersonneEnBas& e) { std::cout << e.what() << \"\\n\"; }", "}"], sortie: "BOUM" },
      indices: [
        "Une classe, deux points, <code>public</code>, et le nom de celle dont elle hérite.",
        "Dedans, une seule ligne : elle reprend le constructeur du parent.",
        "Cette ligne commence par <code>using</code>, et dit deux fois le nom du parent. N'oublie pas la fin de la classe."
      ],
      reussite: "<code>PersonneEnBas</code>. C'est tout, et c'est affreux. Mais une peur qui a un nom, on peut l'attraper. Avalanche regarde le mot, très calme. « C'est joli », dit-elle."
    }
  ],
  fin: "« Vous ne cherchez pas comme il faut », dit une petite voix. C'est Baguette, la taupe, au tambour. Elle n'a jamais rien vu de sa vie. « Moi, j'écoute. Juste avant, il y a un silence. Pas des gens qui se taisent. Un autre. » Elle cherche le mot. « Depuis mardi, il rétrécit. »",
  acquis: "Tu sais lancer une erreur qui a un nom, et l'attraper à l'étage où l'on sait quoi répondre.",
  suite: "Cinq mètres, ce lundi. En rangeant les vieux comptes de Ding, tu trouves la liste de ceux qui ont une clé. Quatorze lignes. Treize, tu les connais. La quatorzième n'a pas d'étiquette. Un nom, et un rôle que le programme n'a jamais vu."
};

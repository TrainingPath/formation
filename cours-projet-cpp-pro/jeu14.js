/* Leçon 14 — « Un mont et une merveille », épisode 14 : une variable absente lue sans regarder, un seul programme et trois réglages, un secret qui manque arrête tout, la valeur ou celle par défaut.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "Moi reste ?",
  decor: "mont-conseil",
  decorFin: "mont-reste",
  avant: "« Toi est trop grand pour ici. » Depuis, M. Mont marche courbé.",
  debut: "Dimanche, la Marche fait trente et un centimètres. Mme Niveau lit le chiffre deux fois. Personne n'y monte : elle est tiède. Le conseil se réunit debout, parce que les chaises glissent. « On la rend, dit la maire. Dimanche prochain, midi, comme prévu. Pas une heure de plus. » Toutes les mains se lèvent. Sauf une, petite, au fond.",
  but: "Sortir du code tout ce qui change, et mettre à l'abri ce qui ne se dit pas.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La baraque du chantier glissait : on l'a déménagée. Sur la nouvelle machine, le programme tombe à peine lancé. <em>construction from null</em>, dit-il. L'adresse de la base est censée venir de l'environnement. Ici, personne ne l'a écrite.",
      demande: "Touche la ligne qui le fait tomber.",
      montre: ["std::string adresse() {", "    const char* v = std::getenv(\"MONTS_DB_HOST\");", "    std::string hote = v;", "    return hote;", "}"],
      choix: [
        { t: "    const char* v = std::getenv(\"MONTS_DB_HOST\");", non: "Elle demande, et on lui répond « rien ». Poliment, sans tomber." },
        { t: "    std::string hote = v;", oui: true },
        { t: "    return hote;", non: "On n'arrive jamais jusque-là." }
      ],
      preuve: { lang: "cpp", corrige: "    std::string hote = v ? v : \"localhost\";", dans: ["#include <iostream>", "#include <cstdlib>", "#include <string>", "@", "int main() { std::cout << adresse() << \"\\n\"; }"], sortie: "localhost" },
      indices: [
        "<code>getenv</code> rend une adresse. Quand la variable n'existe pas, elle rend l'adresse de rien.",
        "Demander n'est pas dangereux. Se servir de la réponse sans la regarder, si.",
        "Quelle ligne fabrique un texte avec ce « rien » ?"
      ],
      reussite: "On n'avait pas regardé avant de verser. Maintenant, sans réponse, le programme se rabat sur <code>localhost</code>, sa propre machine. Il y est toujours.",
      trouve: "<code>getenv</code> peut rendre « rien » : on regarde, avant d'en faire un texte."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Un seul programme, compilé une seule fois. Dans la salle de répétition, à la mairie, chez toi : ce qui change est écrit dehors, devant la commande. Et cela ne vaut que pour elle.",
      demande: "Qu'affichent ces trois lancements ? Trois lignes.",
      montre: ["# dans le code :  getenvOr(\"MONTS_DB_HOST\", \"localhost\")", "", "MONTS_DB_HOST=repetition ./caisse", "MONTS_DB_HOST=mairie ./caisse", "./caisse"],
      reponses: ["repetition\nmairie\nlocalhost"],
      faux: [
        { t: "repetition\nmairie\nmairie", non: "Une valeur écrite devant une commande ne vaut que pour elle. À la suivante, elle a disparu." },
        { t: "localhost\nlocalhost\nlocalhost", non: "La valeur par défaut ne sert que si personne n'a rien dit. Deux fois, on a dit quelque chose." }
      ],
      preuve: { lang: "bash", dans: ["# main.cpp", "#include <cstdlib>", "#include <iostream>", "#include <string>", "static std::string getenvOr(const std::string& nom, const std::string& defaut) { const char* v = std::getenv(nom.c_str()); return v ? v : defaut; }", "int main() { std::cout << getenvOr(\"MONTS_DB_HOST\", \"localhost\") << \"\\n\"; }", "# terminal", "g++ -std=c++17 main.cpp -o caisse", "@"] },
      indices: [
        "Pour chaque lancement, regarde s'il y a quelque chose devant <code>./caisse</code>.",
        "Les deux premiers ont leur valeur. Elle ne déteint pas sur le suivant.",
        "Le troisième n'a rien : il prend ce que le code prévoit."
      ],
      reussite: "Trois maisons, un seul programme. On ne l'a pas rouvert une seule fois. « Comme la montagne, dit M. Mont. Je ne la change pas. Je change l'endroit. »",
      trouve: "Le programme ne bouge pas. Ce qui change vit dehors, dans l'environnement."
    },
    {
      type: "toucher", code: true,
      recit: "Reste le mot de passe de la base. S'il manque, que fait-on ? Mme Merveille a plusieurs idées, et les donne toutes à la fois. Une seule empêche le programme d'ouvrir demain, tout content, avec n'importe quoi.",
      demande: "Laquelle ?",
      montre: ["std::string lireSecret(const std::string& nom) {", "    const char* v = std::getenv(nom.c_str());", "    if (!v) @", "    return std::string(v);", "}"],
      choix: [
        { t: "return \"edelweiss\";", non: "Un mot de passe par défaut, écrit dans le code. Tout le monde l'aura lu." },
        { t: "return \"\";", non: "Un mot de passe vide. Certaines portes s'en contentent. C'est bien le problème." },
        { t: "std::cout << \"Attention !\\n\";", non: "Il prévient. Et puis il continue, droit dans le trou." },
        { t: "throw std::runtime_error(\"Secret manquant : \" + nom);", oui: true }
      ],
      preuve: { lang: "cpp", dans: ["#include <cstdlib>", "#include <iostream>", "#include <stdexcept>", "#include <string>", "@", "int main() {", "    try { std::string mdp = lireSecret(\"MONTS_DB_PASSWORD\"); std::cout << \"ouvert, avec [\" << mdp << \"]\\n\"; }", "    catch (const std::runtime_error& e) { std::cout << e.what() << \"\\n\"; }", "}"], sortie: "Secret manquant : MONTS_DB_PASSWORD" },
      indices: [
        "Pour un réglage, une valeur par défaut rend service. Pour un secret, elle trahit.",
        "Mieux vaut ne pas ouvrir du tout que d'ouvrir avec un faux secret.",
        "Il faut arrêter, et dire lequel manque. Son nom, jamais sa valeur."
      ],
      reussite: "« Secret manquant », avec son nom, et rien d'autre. Mme Merveille hoche la tête. Les secrets qui manquent, elle connaît. Elle en a un dans le chapeau.",
      trouve: "Un secret absent arrête tout. On dit son nom, jamais sa valeur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Pour les autres réglages, l'adresse, le port, on est plus souple : la valeur si elle existe, sinon celle qu'on a prévue. Une petite fonction, qui servira partout. Tison veut l'appeler Raymond. Elle s'appelle <code>getenvOr</code>.",
      demande: "En deux lignes : demande la variable <code>nom</code>, dans <code>v</code> ; rends sa valeur, ou <code>defaut</code> si elle manque.",
      montre: ["std::string getenvOr(const std::string& nom, const std::string& defaut) {", "    @", "}"],
      reponses: ["const char* v = std::getenv(nom.c_str());\nreturn v ? std::string(v) : defaut;", "const char* v = std::getenv(nom.c_str());\nreturn v ? v : defaut;", "const char* v = std::getenv(nom.c_str());\nif (!v) return defaut;\nreturn std::string(v);", "const char* v = std::getenv(nom.c_str());\nif (!v) return defaut;\nreturn v;", "const char* v = std::getenv(nom.c_str());\nif (v) return std::string(v);\nreturn defaut;", "const char* v = std::getenv(nom.c_str());\nif (v) return v;\nreturn defaut;", "auto v = std::getenv(nom.c_str());\nreturn v ? std::string(v) : defaut;"],
      faux: [
        { t: "const char* v = std::getenv(nom);\nreturn v ? std::string(v) : defaut;", non: "<code>getenv</code> vient du C : il ne connaît pas <code>std::string</code>. Donne-lui le texte brut." },
        { t: "const char* v = std::getenv(nom.c_str());\nreturn v ? defaut : std::string(v);", non: "À l'envers : quand la variable existe, tu rends l'autre. Et quand elle manque, tu tombes." },
        { t: "const char* v = std::getenv(nom.c_str());\nreturn std::string(v);", non: "Et si elle manque ? Tu viens de voir ce qui arrive." }
      ],
      preuve: { lang: "cpp", dans: ["#include <cstdlib>", "#include <iostream>", "#include <string>", "@", "int main() {", "    setenv(\"MONTS_DB_PORT\", \"3307\", 1);", "    std::cout << getenvOr(\"MONTS_DB_PORT\", \"3306\") << \" \" << getenvOr(\"MONTS_DB_HOST\", \"localhost\") << \"\\n\";", "}"], sortie: "3307 localhost" },
      indices: [
        "Un pointeur vers du texte constant, et <code>std::getenv</code>.",
        "<code>nom</code> est un <code>std::string</code> : <code>getenv</code> en veut le texte brut, avec <code>.c_str()</code>.",
        "Puis une question en une ligne : si <code>v</code>, alors ceci ; sinon, <code>defaut</code>. Un point d'interrogation, et deux-points."
      ],
      reussite: "Le port est là, elle le rend. L'adresse manque, elle s'en passe. Raymond n'est pas content du nom, mais Raymond fonctionne."
    }
  ],
  fin: "Le soir, la petite voix est toute douce. « Moi reste ? » On se regarde. « Elle demande si elle reste », dit Galette. Personne ne veut répondre. Mme Niveau s'avance, très droite. « Non, dit-elle. Dimanche, à midi, c'est fini. » La montagne répète : « …fini. » L'autre voix, rien.",
  acquis: "Tu sais lire l'environnement sans tomber, donner des valeurs par défaut, et n'en donner aucune aux secrets.",
  suite: "Rien, de toute la nuit. En rangeant, tu ouvres la table des achats. Une ligne, vendredi, vingt heures. Article : Grand Mont. Quantité : 1. Client : Pointu. Ce n'est pas loué. C'est <em>acheté</em>. « Il les met sous verre », dit M. Mont, derrière toi. Sa voix tremble."
};

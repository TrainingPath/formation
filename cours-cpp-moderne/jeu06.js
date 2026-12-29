/* Leçon 6 — « La Dragonne aux vingt et un fils », épisode 6 : std::string, size, [], substr, to_string, +.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "Le billet",
  decor: "soierie",
  avant: "Le Coupe-fil a salué, coupé un fil, et laissé un billet.",
  debut: "Le billet tient dans la paume. L'encre est si légère qu'on la croirait posée par le vent. Une phrase, en partie effacée par la pluie. « On va la faire parler, dit Dame Faufile. En C++, un texte, ça se mesure, ça se coupe, et ça se recolle. »",
  but: "Lis ce que le Coupe-fil a voulu dire.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le premier mot est presque intact. On le mesure, et l'on corrige sa première lettre, que la pluie avait rendue timide.",
      demande: "Qu'affiche ce programme ?",
      montre: ["std::string mot = \"pardon\";", "mot[0] = 'P';", "std::cout << mot << \" \" << mot.size() << \"\\n\";"],
      reponses: ["Pardon 6"],
      faux: [
        { t: "pardon 6", non: "La case 0, c'est la première lettre. Elle vient d'être changée." },
        { t: "Pardon 7", non: "En C++, pas de place cachée à compter : six lettres, c'est six." },
        { t: "Pardon 5", non: "On numérote à partir de zéro, mais on compte toutes les lettres." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "La case 0 est la première lettre.",
        "<code>size()</code> compte les lettres.",
        "Le mot corrigé, une espace, le nombre de lettres."
      ],
      reussite: "« Pardon. » Tison vérifie au dos. « Un voleur qui s'excuse ? — Un voleur <em>emporte</em> quelque chose, dit Dame Faufile. Lui, qu'a-t-il emporté ? »",
      trouve: "<code>size()</code> mesure un texte, <code>[0]</code> est sa première lettre."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La suite est tachée au début et à la fin. Seul le milieu se lit. On découpe : à partir de quelle lettre, et combien.",
      demande: "Qu'affiche ce programme ?",
      montre: ["std::string phrase = \"elle est trop grande pour nous\";", "std::cout << phrase.substr(9, 11) << \"\\n\";"],
      reponses: ["trop grande"],
      faux: [
        { t: "trop", non: "Le second nombre dit combien de lettres : onze, espace comprise." },
        { t: "est trop gr", non: "La lettre numéro 9, en comptant à partir de zéro : compte aussi les espaces." },
        { t: "trop grande pour nous", non: "On s'arrête après onze caractères." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Numérote les lettres à partir de zéro, espaces comprises.",
        "« elle est » avec l'espace qui suit : neuf caractères, de 0 à 8.",
        "Ensuite, prends onze caractères."
      ],
      reussite: "Trop grande. Dame Faufile relit, sans bouger les lèvres. Une épingle est tombée. Elle ne l'a pas ramassée.",
      trouve: "<code>substr(début, combien)</code> découpe un morceau."
    },
    {
      type: "toucher", code: true,
      recit: "On range le billet avec le bout de fil, dans un sachet. Il faut une étiquette : « Fil 16 ». Seulement, un texte et un nombre ne se collent pas tout seuls.",
      demande: "Que faut-il coller derrière le texte ?",
      montre: ["int n = 16;", "std::string etiquette = \"Fil \" + @;", "std::cout << etiquette << \"\\n\";"],
      choix: [
        { t: "n", non: "Entre guillemets, ce n'est qu'une adresse : tu avances de seize lettres dans un mot qui en a quatre. Dieu sait où tu es." },
        { t: "std::to_string(n)", oui: true },
        { t: "\"n\"", non: "Deux textes entre guillemets ne s'ajoutent pas. Et puis, tu collerais la lettre n, pas le nombre." },
        { t: "std::stoi(n)", non: "Celle-là fait le chemin inverse : du texte vers le nombre." }
      ],
      preuve: { lang: "cpp", sortie: "Fil 16" },
      indices: [
        "Il faut d'abord changer le nombre en texte.",
        "La fonction dit exactement cela : « vers texte », en anglais.",
        "<code>std::to_</code>…"
      ],
      reussite: "Fil 16, sachet, ficelle. Il y en a maintenant cinq, alignés sur l'étagère. On dirait une collection de points d'interrogation.",
      trouve: "<code>std::to_string(n)</code> change un nombre en texte."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il faut répondre. On accrochera la réponse au prochain fil, il la trouvera bien. Dame Faufile dicte, sans te regarder : le nom de la dragonne, et deux mots.",
      demande: "Déclare <code>message</code>, un texte : ce que contient <code>nom</code>, suivi de <code>&nbsp;tient bon</code>, espace comprise.",
      montre: ["std::string nom = \"Organdi\";", "@", "std::cout << message << \"\\n\";"],
      reponses: [
        "std::string message = nom + \" tient bon\";",
        "auto message = nom + \" tient bon\";",
        "std::string message{nom + \" tient bon\"};",
        "std::string message = nom;\nmessage += \" tient bon\";"
      ],
      faux: [
        { t: "std::string message = nom + \"tient bon\";", non: "Et l'espace ? Le nom et la suite se cognent." },
        { t: "std::string message = \"nom\" + \" tient bon\";", non: "Entre guillemets, <code>nom</code> n'est plus la variable. Et deux textes bruts ne s'ajoutent pas." },
        { t: "std::string message = nom + tient bon;", non: "La suite est un texte : entre guillemets." },
        { t: "std::string message = nom << \" tient bon\";", non: "Les flèches, c'est pour l'écran. Pour coller deux textes, il y a plus simple." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "Organdi tient bon" },
      indices: [
        "Une déclaration de texte, avec un signe égal.",
        "À droite : la variable, un signe pour coller, la suite.",
        "La suite commence par une espace, entre guillemets."
      ],
      reussite: "« Organdi tient bon. » Dame Faufile le noue elle-même. Elle serre un peu trop fort. « C'est ce que nous croyons », dit-elle."
    }
  ],
  fin: "Recollé, le billet dit : « Pardon. Elle est trop grande pour nous. » Dame Faufile le replie, et le glisse dans sa poche. Elle ne vous l'a pas dit, mais vous l'avez vue. Le soir, elle reste longtemps à la fenêtre, un seau à la main. Pourquoi un seau ?",
  acquis: "Tu sais mesurer un texte, le découper, et le recoller.",
  suite: "Quinze, au matin. « Assez regardé d'en bas, dit-elle. Vous montez. » Dans la cour, elle a aligné quinze petits cerfs-volants sur la même corde. Au bout de la corde, un panier à linge. Tison a reconnu son oreiller, au fond."
};

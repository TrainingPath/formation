/* Leçon 3 — « La Dragonne aux vingt et un fils », épisode 3 : références, paramètre par référence, const&.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "Un autre nom",
  decor: "fils-19",
  avant: "Chaque nuit, à Tiens-Bon, quelqu'un marche sur les fils de la dragonne, et en coupe un.",
  debut: "On l'appelle <em>le Coupe-fil</em>. À Tiens-Bon, tout le monde a un surnom : le vent emporte la moitié des noms, alors on en garde un de rechange. « Un surnom, dit Dame Faufile, ce n'est pas quelqu'un de plus. C'est quelqu'un qu'on connaît <em>déjà</em>, sous un autre nom. » Elle s'est piquée en le disant.",
  but: "Comprends ce que c'est qu'un second nom.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Sur le tableau de l'atelier, il y a le nombre de fils. À côté, un surnom, relié d'un petit signe : <code>&</code>. Une seule boîte, deux étiquettes.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int fils = 19;", "int& compte = fils;", "compte = 18;", "std::cout << fils << \"\\n\";"],
      reponses: ["18"],
      faux: [
        { t: "19", non: "<code>compte</code> n'est pas une seconde boîte. C'est la même, sous un autre nom." },
        { t: "19\n18", non: "On n'affiche qu'une fois, à la fin." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Combien de boîtes y a-t-il, en vrai ?",
        "Le <code>&</code> après le type annonce un second nom.",
        "Écrire dans l'une, c'est écrire dans l'autre."
      ],
      reussite: "« On a touché au surnom, et c'est le vrai qui a changé, dit Dame Faufile. Retenez bien ça. » Elle regarde par la fenêtre.",
      trouve: "Une référence, <code>int&</code>, est un second nom pour la même boîte."
    },
    {
      type: "toucher", code: true,
      recit: "Tison veut un surnom, lui aussi. Il propose « la Foudre ». On lui explique qu'il faut d'abord qu'il y ait quelqu'un à surnommer.",
      demande: "Quelle ligne le compilateur refuse-t-il ?",
      choix: [
        { t: "int fils = 19;", non: "Une boîte ordinaire, bien remplie." },
        { t: "int& surnom = fils;", non: "Un second nom, donné à quelqu'un qui existe." },
        { t: "int& laFoudre;", oui: true },
        { t: "surnom = 18;", non: "On écrit dans la boîte, par son autre nom." },
        { t: "int copie = surnom;", non: "Sans <code>&</code>, c'est une nouvelle boîte, avec la même valeur." }
      ],
      preuve: { lang: "cpp", refuse: true },
      indices: [
        "Un surnom doit désigner quelqu'un, tout de suite.",
        "Cherche celui qui ne désigne personne.",
        "Il lui manque un signe égal, et la suite."
      ],
      reussite: "« La Foudre » ne désignait personne. Tison dit qu'il s'en doutait, et qu'il l'a fait exprès.",
      trouve: "Une référence se lie à quelqu'un dès sa naissance, et n'en change plus."
    },
    {
      type: "toucher", code: true,
      recit: "On a retrouvé la recette du Coupe-fil, griffonnée sur un sac de farine. La première version ne marchait pas : il coupait, coupait, et là-haut, rien ne changeait. Il s'attaquait à une <em>copie</em>.",
      demande: "Que faut-il pour toucher au vrai nombre de fils ?",
      montre: ["void couper(@ fils) {", "    fils -= 1;", "}"],
      choix: [
        { t: "int", non: "La fonction reçoit une copie. Le vrai fil est toujours tendu." },
        { t: "int&", oui: true },
        { t: "const int&", non: "Il voit le vrai fil, mais il a promis de ne pas y toucher." },
        { t: "auto int", non: "L'un ou l'autre ! Et de toute façon, il manque le signe du second nom." }
      ],
      preuve: { lang: "cpp", sortie: "18", dans: ["@", "int main() {", "    int fils = 19;", "    couper(fils);", "    std::cout << fils << \"\\n\";", "    return 0;", "}"] },
      indices: [
        "Le paramètre doit être un autre nom pour la variable de l'appelant.",
        "C'est le même signe que sur le tableau de l'atelier.",
        "Et sans promesse : il va bel et bien y toucher."
      ],
      reussite: "Voilà pourquoi il a réussi. Un seul signe de plus, et c'est le vrai fil qui claque.",
      trouve: "Paramètre <code>int</code> : une copie. Paramètre <code>int&</code> : le vrai."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le vent se lève, et les fils qui restent sont trop tendus. Il faut donner du mou, à tous, sans attendre. Au vrai fil, pas à son reflet.",
      demande: "Écris la fonction <code>detendre</code> : elle reçoit <code>metres</code>, une référence vers un entier, et lui ajoute 1.",
      reponses: [
        "void detendre(int& metres) {\n    metres += 1;\n}",
        "void detendre(int& metres) {\n    metres = metres + 1;\n}",
        "void detendre(int& metres) {\n    ++metres;\n}"
      ],
      faux: [
        { t: "void detendre(int metres) {\n    metres += 1;\n}", non: "Tu donnes du mou à une copie. Là-haut, ça siffle toujours." },
        { t: "void detendre(const int& metres) {\n    metres += 1;\n}", non: "<code>const</code>, c'est promettre de ne rien changer." },
        { t: "void detendre(int* metres) {\n    metres += 1;\n}", non: "Ça, c'est l'étoile des adresses. Pour un second nom, il y a plus simple." },
        { t: "int detendre(int metres) {\n    return metres + 1;\n}", non: "Tu rends une nouvelle longueur, mais personne ne l'attrape. Change la vraie." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "avant : 30 m\naprès : 31 m", dans: ["@", "int main() {", "    int fil = 30;", "    std::cout << \"avant : \" << fil << \" m\\n\";", "    detendre(fil);", "    std::cout << \"après : \" << fil << \" m\\n\";", "    return 0;", "}"] },
      indices: [
        "Elle ne rend rien. Elle change ce qu'on lui confie.",
        "Le paramètre porte le signe du second nom, collé au type.",
        "Dans le corps, une seule ligne : un mètre de plus."
      ],
      reussite: "Trente et un mètres. Organdi se balance, plus à son aise. On jurerait qu'elle a soupiré."
    }
  ],
  fin: "« Donc le Coupe-fil, dit Tison en comptant sur ses griffes, c'est quelqu'un d'ici. — Forcément, dit Dame Faufile. Un surnom, ça ne tombe pas du ciel. » Vous regardez la place : le facteur, la boulangère, le maire, la capitaine du port. Tout le monde a l'air très normal.",
  acquis: "Tu sais donner un second nom à une variable, et la modifier de loin.",
  suite: "Dix-huit, au matin. Il y a eu des témoins, cette fois : trois. Ils ont tous vu quelque chose, et ils ont tous raconté. Mais c'était dehors, et le vent n'a laissé passer que le premier mot."
};

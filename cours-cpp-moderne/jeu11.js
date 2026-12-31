/* Leçon 11 — « La Dragonne aux vingt et un fils », épisode 11 : copie ou référence, passage par const&.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "La manche bleue",
  decor: "fils-11",
  decorFin: "fils-11-delest",
  avant: "Pour démasquer le Coupe-fil, Tison a peint tous les fils en bleu. Dame Faufile est la première suspecte.",
  debut: "Onze fils ce matin. Le douzième pend, coupé, et sa teinture est tout étalée. Le Coupe-fil a donc du bleu sur lui. « Il n'y a plus qu'à regarder les manches de tout le village », dit Tison. Il se frotte les pattes. Elles sont bleues aussi, mais lui, dit-il, ce n'est pas pareil.",
  but: "Trouve à qui appartient la manche bleue.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Premier résultat : le facteur ! Sa manche est toute bleue. Enfin, celle de son <em>portrait</em>, à la poste. Tison y a renversé le pot. Le facteur, lui, distribue le courrier.",
      demande: "Qu'affiche ce programme ?",
      montre: ["struct Habitant { std::string nom; std::string manche; };", "", "int main() {", "    Habitant facteur = {\"Colas\", \"blanche\"};", "    Habitant portrait = facteur;", "    portrait.manche = \"bleue\";", "    std::cout << facteur.manche << \"\\n\";", "    return 0;", "}"],
      reponses: ["blanche"],
      faux: [
        { t: "bleue", non: "<code>portrait</code> est une copie : tacher l'un ne tache pas l'autre." },
        { t: "Colas", non: "On demande la manche, pas le nom." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Pas de <code>&</code> : <code>portrait</code> est un second objet.",
        "Il avait les mêmes valeurs au départ, et vit sa vie ensuite.",
        "La manche du vrai facteur n'a pas bougé."
      ],
      reussite: "Blanche. On présente des excuses au facteur, et l'on repeint le portrait. Dame Faufile montre ses manches d'elle-même. Blanches, toutes les deux.",
      trouve: "Copier un objet en fait un second, indépendant du premier."
    },
    {
      type: "toucher", code: true,
      recit: "Le maire passe, en manteau malgré le soleil. Il lève le bras pour remettre son chapeau. Et sur sa manche… Il n'y a pas deux hommes. Il y en a un seul, qui a deux noms.",
      demande: "Comment écrire que <code>coupeFil</code> et <code>maire</code> sont la même personne ?",
      montre: ["Habitant maire = {\"Delest\", \"blanche\"};", "@ coupeFil = maire;", "coupeFil.manche = \"bleue\";", "std::cout << maire.manche << \"\\n\";"],
      choix: [
        { t: "Habitant", non: "Ce serait un sosie, avec sa manche à lui. Le maire resterait tout blanc." },
        { t: "Habitant&", oui: true },
        { t: "const Habitant&", non: "La même personne, mais qu'on aurait promis de ne pas tacher. Trop tard." },
        { t: "auto", non: "Le compilateur devine le genre, et en fait une copie. Il manque un signe." }
      ],
      preuve: { lang: "cpp", sortie: "bleue", dans: ["struct Habitant { std::string nom; std::string manche; };", "int main() {", "    @", "    return 0;", "}"] },
      indices: [
        "Un surnom n'est pas quelqu'un de plus.",
        "C'est le signe qu'on a vu sur le tableau de l'atelier.",
        "Il se colle au genre, et rien ne promet de ne pas y toucher."
      ],
      reussite: "La manche du maire est bleue. Personne ne dit rien. Monsieur Delest regarde son bras. « Ah », dit-il. Et il ferme la porte derrière vous, à clé.",
      trouve: "Avec <code>&</code>, pas de copie : deux noms, un seul objet."
    },
    {
      type: "toucher", code: true,
      recit: "« Regardez-moi bien, dit-il, mais ne me changez pas. » Il pose une première pierre sur la table. Puis une deuxième. Il en a plein les poches, plein la doublure, plein le chapeau.",
      demande: "Quelle ligne le compilateur refuse-t-il ?",
      choix: [
        { t: "struct Habitant { std::string nom; };", non: "La fiche d'un habitant. Tout y est public." },
        { t: "void saluer(const Habitant& h) { std::cout << h.nom; }", non: "On regarde sans copier et sans toucher. Parfait." },
        { t: "void effacer(const Habitant& h) { h.nom = \"\"; }", oui: true },
        { t: "void nommer(Habitant& h) { h.nom = \"Delest\"; }", non: "Pas de promesse, ici : on a le droit de changer le vrai." },
        { t: "Habitant sosie(Habitant h) { return h; }", non: "Une copie entre, une copie sort. Coûteux, mais permis." }
      ],
      preuve: { lang: "cpp", refuse: true, dans: ["@", "int main() { return 0; }"] },
      indices: [
        "Deux de ces fonctions ont fait une promesse.",
        "L'une d'elles la trahit.",
        "Cherche <code>const</code>, et un signe égal derrière."
      ],
      reussite: "Trentième pierre. À la dernière, ses pieds quittent le plancher. Il se rattrape au lustre, d'une main, l'air navré. « Voilà, dit-il. C'est tout. Je ne pèse <em>rien</em>. »",
      trouve: "<code>const T&</code> : on lit le vrai objet, sans copie, sans y toucher."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il faut le présenter aux autres, tel qu'il est. Sans en faire une copie, qui pèserait davantage. Et sans rien y changer.",
      demande: "Écris la fonction <code>presenter</code> : elle reçoit un <code>Habitant</code> nommé <code>h</code>, sans le copier ni pouvoir le changer, affiche son nom, et passe à la ligne.",
      reponses: [
        "void presenter(const Habitant& h) {\n    std::cout << h.nom << \"\\n\";\n}",
        "void presenter(Habitant const& h) {\n    std::cout << h.nom << \"\\n\";\n}"
      ],
      faux: [
        { t: "void presenter(Habitant h) {\n    std::cout << h.nom << \"\\n\";\n}", marche: true, non: "Tu présentes un sosie. Il manque de quoi éviter la copie, et la promesse." },
        { t: "void presenter(Habitant& h) {\n    std::cout << h.nom << \"\\n\";\n}", non: "Pas de copie, d'accord. Mais tu pourrais encore le changer : il manque la promesse." },
        { t: "void presenter(const Habitant& h) {\n    std::cout << h << \"\\n\";\n}", non: "L'écran ne sait pas afficher un habitant entier. Seulement son nom." },
        { t: "void presenter(const Habitant& h) {\n    std::cout << nom << \"\\n\";\n}", non: "Le nom de qui ? Il est rangé dans <code>h</code>." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "Delest", dans: ["struct Habitant { std::string nom; std::string manche; };", "@", "int main() {", "    const Habitant maire = {\"Delest\", \"bleue\"};", "    presenter(maire);", "    return 0;", "}"] },
      indices: [
        "Elle ne rend rien, elle affiche.",
        "Dans les parenthèses : la promesse, le genre, le signe qui évite la copie, le nom.",
        "Dans le corps : le champ <code>nom</code> de <code>h</code>, avec un point."
      ],
      reussite: "« Delest », dis-tu simplement. Il a l'air soulagé. On ne l'a pas appelé voleur."
    }
  ],
  fin: "« Je ne voulais pas que cela se sache, dit-il, accroché au lustre. Ici, ce qui s'envole, on l'<em>attache</em>. » Il a mis des pierres dans ses poches pendant des années, le jour. Et la nuit, il les laissait en tas derrière la mairie, pour aller marcher là-haut.",
  acquis: "Tu sais quand un objet est copié, et comment prêter le vrai sans risque.",
  suite: "« Mais pourquoi <em>elle</em> ? » demande Dame Faufile. Il ne se fâche pas. « Montez avec moi, dit-il. Et appelez-la. Pas comme on appelle un cerf-volant. Appelez-la vraiment. Vous verrez <em>ce</em> qui répond. »"
};

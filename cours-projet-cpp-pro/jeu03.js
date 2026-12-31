/* Leçon 3 — « Un mont et une merveille », épisode 3 : une branche à côté de main, un robot qui prépare puis compile, présenter sa branche au dépôt partagé, les deux lignes de la CI.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "C'est quoi, jour ?",
  decor: "mont-corde",
  decorFin: "mont-concierge",
  avant: "L'écho a dit : « C'est qui ? », puis « Moi ! », puis « Toi. » Ce n'est pas ce que font les échos.",
  debut: "Sept heures. On monte chercher la personne perdue. Tison a noué une corde autour de tout le monde, depuis la mairie. « C'est plat, ici, dit Galette. — En montagne, on s'encorde », répond Tison, les yeux fermés. Avant chaque pas, il tâte la neige du bout du pied. On avance lentement. Personne ne tombe.",
  but: "Faire vérifier chaque pas par un robot, avant de s'y appuyer.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans le code aussi, on n'essaie rien au milieu du chemin. On ouvre une branche, à côté. Tu y écris <code>corde.cpp</code>. Puis tu reviens sur <code>main</code>, la voie que tout le monde emprunte.",
      demande: "Que montre <code>ls</code>, à la fin ?",
      montre: ["# sur main, il y a un seul fichier : mont.cpp", "git switch -q -c feature/corde", "echo \"// la corde\" > corde.cpp", "git add corde.cpp", "git commit -q -m \"ajoute la corde\"", "", "git switch -q main", "ls"],
      reponses: ["mont.cpp"],
      faux: [
        { t: "corde.cpp\nmont.cpp", non: "La corde est restée sur sa branche. Sur <code>main</code>, il ne s'est encore rien passé." },
        { t: "corde.cpp", non: "Elle est sur l'autre branche. Et <code>mont.cpp</code>, lui, n'a pas bougé d'ici." }
      ],
      preuve: { lang: "bash", dans: ["git init -q -b main .; git config user.name T; git config user.email t@monts.example", "echo \"// le mont\" > mont.cpp; git add .; git commit -qm un", "@"] },
      indices: [
        "Le nouveau fichier a été enregistré. Sur quelle branche ?",
        "En changeant de branche, Git range le dossier comme il était là-bas.",
        "Sur <code>main</code>, il y avait un seul fichier. Il y en a toujours un seul."
      ],
      reussite: "La corde a disparu ! Tison regarde dans la caisse, sous la caisse, derrière la caisse. Elle est sur sa branche, bien enroulée. Rien n'est perdu.",
      trouve: "Une branche est un brouillon à côté. <code>main</code> ne bouge pas tant qu'on ne fusionne pas."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On installe le robot. À chaque envoi, sur une machine neuve, il prépare, puis il compile. CMake prépare sans lire le code. Le compilateur, lui, lit tout. Il manque un point-virgule dans <code>corde.cpp</code>.",
      demande: "Que dit le robot ? Deux lignes.",
      montre: ["cmake -S . -B build > /dev/null 2>&1  && echo \"préparé\" || echo \"rouge\"", "cmake --build build > /dev/null 2>&1  && echo \"compilé\" || echo \"rouge\""],
      reponses: ["préparé\nrouge"],
      faux: [
        { t: "rouge\nrouge", non: "La première commande ne lit pas le code. Elle range le chantier, et elle est contente." },
        { t: "préparé\ncompilé", non: "Sans point-virgule ? Le compilateur ne laisse jamais passer cela." },
        { t: "rouge", non: "Les deux lignes se jouent, l'une après l'autre. Et chacune dit un mot." }
      ],
      preuve: { lang: "bash", dans: ["# CMakeLists.txt", "cmake_minimum_required(VERSION 3.16)", "project(Monts CXX)", "add_executable(caisse corde.cpp)", "# corde.cpp", "#include <iostream>", "int main() { std::cout << \"la corde\" }", "# terminal", "@"] },
      indices: [
        "Deux commandes. Chacune dit « rouge » si elle échoue.",
        "Laquelle des deux ouvre vraiment <code>corde.cpp</code> ?",
        "La première ne fait que préparer : elle ne voit pas la faute."
      ],
      reussite: "Rouge ! Et avant que quiconque ait mis le pied dessus. Le robot n'est pas fâché. Il attend un point-virgule. Tison en trouve un dans sa poche.",
      trouve: "Le robot refait tout, à chaque envoi. Rouge ? On n'avance pas."
    },
    {
      type: "toucher", code: true,
      recit: "Ta branche n'existe que chez toi. Le dépôt partagé, <code>origin</code>, n'en a jamais entendu parler. La première fois, il faut la lui présenter, et dire à Git de s'en souvenir.",
      demande: "Quelle commande l'envoie ?",
      montre: ["git switch -q -c feature/corde", "git commit -q -am \"ajoute la corde\"", "@"],
      choix: [
        { t: "git push", non: "« Où ça ? » répond Git. Il ne sait pas encore à qui parler de cette branche." },
        { t: "git push -u feature/corde origin", non: "Dans l'autre sens : d'abord chez qui, ensuite quoi." },
        { t: "git push -u origin main", non: "Tu envoies la voie de tout le monde. La corde, elle, reste chez toi." },
        { t: "git push -u origin feature/corde", oui: true }
      ],
      preuve: { lang: "bash", dans: ["git init -q --bare -b main loin.git; git init -q -b main ici; cd ici; git config user.name T; git config user.email t@monts.example", "echo \"// le mont\" > mont.cpp; git add .; git commit -qm un; git remote add origin ../loin.git; echo \"// encore\" >> mont.cpp", "{", "@", "} > /dev/null 2>&1 || true", "git -C ../loin.git branch --list 'feature/*' | tr -d ' '"], sortie: "feature/corde" },
      indices: [
        "Trois choses à dire : souviens-t'en, chez qui, et quelle branche.",
        "« Souviens-t'en » tient dans une seule lettre, derrière un tiret.",
        "Le dépôt partagé vient avant la branche."
      ],
      reussite: "La branche est arrivée. On peut demander une relecture. Galette relit : il ne comprend rien, mais il trouve une faute d'orthographe. C'est déjà ça.",
      trouve: "La première fois : <code>git push -u origin</code>, puis la branche. Ensuite, <code>git push</code> suffit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« C'est quoi ? » demande la petite voix. « Quoi donc ? » crie Colline. Long silence. « …jour ? » Personne ne sait répondre à cela, avec le nez gelé. Alors on monte encore. Toi, tu finis la consigne du robot.",
      demande: "En deux lignes : fais-lui préparer <code>build</code>, depuis ce dossier, avec CMake ; puis fais-le compiler.",
      montre: ["name: CI", "on: [push, pull_request]", "jobs:", "  build:", "    runs-on: ubuntu-latest", "    steps:", "      - uses: actions/checkout@v4", "      @"],
      reponses: ["- run: cmake -S . -B build\n- run: cmake --build build", "- run: cmake -B build -S .\n- run: cmake --build build", "- run: cmake -B build\n- run: cmake --build build"],
      faux: [
        { t: "- run: cmake --build build\n- run: cmake -S . -B build", non: "Il compile avant d'avoir préparé. Il n'y a pas encore de dossier <code>build</code>." },
        { t: "- run: cmake -S . -B build", non: "Il prépare, et il rentre chez lui. Personne n'a compilé, et c'est vert quand même.", marche: true },
        { t: "- run: cmake -S build -B .\n- run: cmake --build build", non: "Les deux dossiers sont à l'envers : le code est ici, et la fabrication va dans <code>build</code>." }
      ],
      preuve: { lang: "actions", dans: ["# .github/workflows/ci.yml", "@", "# CMakeLists.txt", "cmake_minimum_required(VERSION 3.16)", "project(Monts CXX)", "add_executable(caisse main.cpp)", "# main.cpp", "int main() { return 0; }", "# terminal", "git init -q -b main .; git config user.name T; git config user.email t@monts.example; git add -A; git commit -qm un", "act push > journal 2>&1 && echo \"vert\" || echo \"rouge\""], sortie: "vert" },
      indices: [
        "Deux étapes, qui commencent chacune par un tiret, <code>run</code> et deux-points.",
        "Préparer : <code>cmake</code>, avec d'où vient le code (<code>-S</code>), et où l'on fabrique (<code>-B</code>).",
        "Compiler : <code>cmake --build</code>, suivi du dossier."
      ],
      reussite: "Vert. À chaque pas, maintenant, quelqu'un vérifie la neige avant nous. Tison lui demande s'il fait aussi les ravins. Il ne fait pas les ravins."
    }
  ],
  fin: "À mi-pente, une porte, un paillasson, et une vieille dragonne en pantoufles, un balai à la main. « On essuie ses pattes », dit-elle. C'est Mme Névé, la concierge. « Quelqu'un de perdu ? Ici ? Je connais tous mes locataires. Il y a six marmottes, et un courant d'air. »",
  acquis: "Tu sais travailler à côté de <code>main</code>, et confier chaque envoi à un robot qui compile.",
  suite: "« Par contre, dit-elle, la nuit, ça tape dans les tuyaux. — Quels tuyaux ? » demande M. Mont, d'en bas. On redescend. Le soir tombe. « C'est quoi, jour ? » redemande la petite voix. « C'est quand on y voit ! » crie Colline. Un silence. « …C'est quoi, on y voit ? »"
};

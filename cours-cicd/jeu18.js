/* Leçon 18 — « On livre demain », épisode 18 : une condition sur la branche, ce qui a le droit de différer, une clé par étage, le travail de la répétition.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Ce qu'on ne met jamais",
  decor: "demain-essai",
  decorFin: "demain-noir",
  avant: "La chaîne a livré toute seule. Le Relecteur s'est inquiété : « Je n'ai entendu personne. J'ai cru que vous étiez partis. » Il reste quatre jours.",
  debut: "Vendredi. À côté de l'atelier, il y a une vallée qui ne sert qu'à répéter. Les mêmes tubes, la même Trappe, en plus petit. Demain y passe d'abord, sans personne. Et il y fait toujours noir. « Le soleil ne vient jamais aux répétitions, dit Mlle Virgule. On n'a jamais su pourquoi. » On accroche une lampe.",
  but: "Répéter une livraison avant de la jouer pour de vrai.",
  etapes: [
    {
      type: "ecrire",
      recit: "On ne répète que ce qui est entré dans <code>main</code>. Le reste est encore en discussion. Une ligne suffit pour le dire aux Secondes, et elles la prennent très au sérieux.",
      demande: "O si le travail part, N sinon : pour une proposition ; pour une fusion dans <code>main</code> ; pour l'étiquette <code>v1.8.0</code>.",
      montre: ["repetition:", "  if: github.ref == 'refs/heads/main'", "  runs-on: ubuntu-latest", "  steps:", "    - run: echo \"on répète\""],
      reponses: ["NON"],
      faux: [
        { t: "OON", non: "Une proposition n'est pas encore dans <code>main</code>. Elle demande à y entrer." },
        { t: "NOO", non: "Une étiquette, c'est <code>refs/tags/…</code>. Elle a sa marche à elle, celle qui livre." },
        { t: "OOO", non: "Alors la ligne ne servirait à rien. Compare ce qui suit le signe égal, chaque fois." }
      ],
      preuve: { lang: "actions", dans: ["# travail.yml", "@", "# proposition.json", "{ \"pull_request\": { \"number\": 7, \"head\": { \"ref\": \"feature/x\" }, \"base\": { \"ref\": \"main\" } } }", "# etiquette.json", "{ \"ref\": \"refs/tags/v1.8.0\" }", "# terminal", "mkdir -p .github/workflows; { printf 'name: CI\\non: [push, pull_request]\\njobs:\\n'; sed 's/^/  /' travail.yml; } > .github/workflows/ci.yml; rm travail.yml", "git init -q -b main . && git config user.name T && git config user.email t@atelier.example && git add -A && git commit -qm un", "chaine() { [ $# -gt 0 ] || set -- push; act \"$@\" > journal 2>&1 || true; sed -n 's/^\\[[^]]*\\] *| //p' journal; }", "part() { if chaine \"$@\" | grep -q \"on répète\"; then printf O; else printf N; fi; }", "part pull_request -e proposition.json; part push; part push -e etiquette.json"], sortie: "NON" },
      indices: [
        "<code>github.ref</code> dit d'où l'on vient. Une branche, une étiquette, une proposition.",
        "La condition n'est vraie que pour <code>refs/heads/main</code>.",
        "Un seul des trois vient de là."
      ],
      reussite: "N, O, N. On se regarde. « Lui aussi ! » s'écrie Tison. C'est devenu une habitude, dans cet immeuble.",
      trouve: "<code>if:</code> décide si un travail part. <code>github.ref</code> dit quelle branche, ou quelle étiquette, l'a réveillé."
    },
    {
      type: "toucher",
      recit: "« La vallée est en désordre, dit M. Hier. Le registre est un autre modèle. La recette n'est pas tout à fait la même. Mais ce n'est qu'une répétition ! » Mlle Virgule respire très fort par le nez.",
      demande: "Qu'est-ce qui a le droit d'être différent ?",
      choix: [
        { t: "Le registre : un autre modèle, c'est presque pareil", non: "C'est toujours dans le « presque » que l'on tombe. On répète avec le même, ou on ne répète pas." },
        { t: "La taille, et les habitants, qui sont inventés", oui: true },
        { t: "La recette : on la simplifie un peu, pour aller plus vite", non: "Alors on répète une autre pièce. Très réussie, peut-être." }
      ],
      indices: [
        "Une répétition doit ressembler à la vraie soirée.",
        "Mêmes images, même recette, même registre.",
        "Il n'y a que le nombre de fauteuils, et ceux qui sont assis dedans."
      ],
      reussite: "On jette le vieux registre, on remet le vrai. « Une répétition à peu près pareille, dit Mlle Virgule, ça prouve à peu près rien. » Le mot reste en l'air un moment.",
      trouve: "La répétition n'a de sens que si tout y est pareil, sauf la taille et les données."
    },
    {
      type: "toucher",
      recit: "Il y a deux portes, maintenant : celle de la vallée, et la Trappe, qui donne sur le monde. Dans le coffre, chacune a son tiroir, avec sa clé. Tison a perdu celle de la vallée. Quelqu'un l'a peut-être ramassée.",
      demande: "Que peut ouvrir ce quelqu'un ?",
      choix: [
        { t: "La vallée, et rien d'autre", oui: true },
        { t: "La vallée et la Trappe : c'est la même maison", non: "La même maison, mais pas la même clé. C'est exprès." },
        { t: "Rien : une clé de répétition est une fausse clé", non: "Elle ouvre très bien la vallée. Il faut la changer, dès ce soir." }
      ],
      indices: [
        "Chaque <em>environnement</em> a ses propres secrets.",
        "Celui de la vallée ne connaît pas celui du monde.",
        "Un étage fermé, même si l'autre est ouvert."
      ],
      reussite: "On change la serrure de la vallée. La Trappe, elle, n'a rien senti. On retrouve la clé le lendemain. Un coq la portait autour du cou.",
      trouve: "Un environnement, ses secrets. La clé de la répétition n'ouvre pas le vrai monde."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Voici le travail qui répète, dans <code>ci.yml</code>. Il lui manque sa tête : quand il part, où il se passe, et qui il attend. L'environnement s'appelle <code>repetition</code>. Les trois contrôles : <code>essais</code>, <code>qualite</code>, <code>image</code>.",
      demande: "En trois lignes, dans cet ordre : seulement pour <code>main</code> ; dans son environnement ; après les trois contrôles.",
      montre: ["repetition:", "  @", "  runs-on: ubuntu-latest", "  steps:", "    - run: echo \"on répète\""],
      reponses: ["if: github.ref == 'refs/heads/main'\nenvironment: repetition\nneeds: [essais, qualite, image]", "if: ${{ github.ref == 'refs/heads/main' }}\nenvironment: repetition\nneeds: [essais, qualite, image]"],
      faux: [
        { t: "if: github.ref == 'main'\nenvironment: repetition\nneeds: [essais, qualite, image]", non: "Il se compare à <code>main</code> tout court. Or <code>github.ref</code> donne toujours le chemin entier." },
        { t: "if: github.ref == 'refs/heads/main'\nenvironment: repetition", non: "Il part avec les autres, sans attendre de savoir si demain tient debout." },
        { t: "if: github.ref == 'refs/heads/main'\nenv: repetition\nneeds: [essais, qualite, image]", non: "<code>env</code>, ce sont des variables. Pour l'endroit, le mot est plus long." }
      ],
      preuve: { lang: "actions", dans: ["# travail.yml", "@", "# etiquette.json", "{ \"ref\": \"refs/tags/v1.8.0\" }", "# terminal", "mkdir -p .github/workflows; { printf 'name: CI\\non: push\\njobs:\\n'; for t in essais qualite image; do printf \"  $t:\\n    runs-on: ubuntu-latest\\n    steps: [{ run: \\\"true # $t\\\" }]\\n\"; done; sed 's/^/  /' travail.yml; } > .github/workflows/ci.yml; rm travail.yml", "python3 -c 'import yaml; print(\"où :\", yaml.safe_load(open(\".github/workflows/ci.yml\"))[\"jobs\"][\"repetition\"].get(\"environment\"))'", "git init -q -b main . && git config user.name T && git config user.email t@atelier.example && git add -A && git commit -qm un", "chaine() { [ $# -gt 0 ] || set -- push; act \"$@\" > journal 2>&1 || true; sed -n 's/^\\[[^]]*\\] *| //p' journal; }", "part() { local q=\"$1\"; shift; if chaine \"$@\" | grep -q \"on répète\"; then echo \"$q : oui\"; else echo \"$q : non\"; fi; }", "part \"une fusion\" push; part \"une étiquette\" push -e etiquette.json", "sed -i 's/\"true # qualite\"/\"false\"/' .github/workflows/ci.yml; part \"une étoile de travers\" push"], sortie: "où : repetition\nune fusion : oui\nune étiquette : non\nune étoile de travers : non" },
      indices: [
        "Trois mots, au même niveau que <code>runs-on</code> : <code>if</code>, <code>environment</code>, <code>needs</code>.",
        "La première, tu l'as lue tout à l'heure.",
        "<code>needs</code> prend une liste, entre crochets."
      ],
      reussite: "Samedi se répète, dans le noir, à la lueur de la lampe. Tout va bien. On remonte. Et puis Mme Matin dit ce que personne ne voulait dire. « Il faudrait répéter l'autre. »"
    }
  ],
  fin: "On descend tous, avec des couvertures. On répète le 14 mars. Il commence. Il ne se passe rien. Pas un bruit, pas un souffle, pas une odeur. La lampe s'est éteinte, et il fait noir, un noir sans bord. On reste assis une heure. « C'est donc ça », dit M. Hier.",
  acquis: "Tu sais répéter une livraison dans un endroit pareil au vrai, et ne laisser passer que ce qui doit l'être.",
  suite: "« Il manque quelque chose, dit Mlle Virgule, en remontant. Il manque toujours quelque chose, aux répétitions. — Quoi ? » Elle s'arrête sur une marche. « Je ne sais plus. Quelque chose qu'on ne met jamais. » Derrière elle, M. Hier compte sur ses doigts. À l'envers."
};

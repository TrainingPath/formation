/* Leçon 17 — « L'adresse est à l'intérieur », épisode 17 : une étiquette ne copie rien, seules les couches nouvelles voyagent, ne jamais refaire une version, tag et push.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "De l'autre côté du Gouffre",
  decor: "colis-gouffre",
  decorFin: "colis-paumes",
  avant: "Le capitaine a regardé dans la caisse rouge. Il y a une place, une fontaine, des lampes aux fenêtres. Et personne. L'adresse, il a oublié de la lire.",
  debut: "Jeudi, le Gouffre. Pas de pont, pas de fond. Les gens passent un par un, sur un fil, avec un balancier. Plume, elle, peut sauter. Mais pas avec deux tonnes de caisses sur le dos. « On n'emporte rien, dis-tu. On envoie les moules au Dépôt. Et on les reprend de l'autre côté. »",
  but: "Envoyer une image dans un registre, et la retrouver ailleurs, pareille.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison colle des étiquettes. Une pour le Dépôt, une pour lui, une pour faire joli. Puis il s'arrête, inquiet. « On a trois villages, maintenant ? On ne va jamais passer. »",
      demande: "Combien d'images y a-t-il, en vrai ?",
      montre: ["docker tag village:1.0.0 village:latest", "docker tag village:1.0.0 depot/village:1.0.0", "", "docker images --format '{{.ID}} {{.Repository}}:{{.Tag}}' | grep village"],
      reponses: ["1"],
      faux: [
        { t: "3", non: "Trois étiquettes, oui. Compare le numéro, au début de chaque ligne." },
        { t: "2", non: "<code>docker tag</code> ne copie rien du tout. Il colle." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "printf 'FROM busybox\\nCMD [\"echo\", \"ici\"]\\n' | docker build -q -t village:1.0.0 - > /dev/null 2>&1", "{", "@", "} > lignes", "test $(wc -l < lignes) = 3 && cut -d' ' -f1 lignes | sort -u | wc -l"] },
      indices: [
        "Que fait <code>docker tag</code> ? Il ne fabrique rien.",
        "La commande affiche trois lignes. Elles commencent toutes par le même numéro.",
        "Un même numéro, c'est une même image."
      ],
      reussite: "Un seul village, avec trois étiquettes. Tison décolle celle qui faisait joli. Puis il la recolle.",
      trouve: "<code>docker tag</code> pose un nom de plus sur la même image. Rien n'est copié."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La 1.0.0 est déjà au Dépôt. Mais Noisette a demandé la craie. « J'ai oublié une ligne. » Elle l'a ajoutée, la langue entre les dents. Tu as refait le moule : c'est la 1.1.0.",
      demande: "On envoie la 1.1.0. Combien de couches voyagent ?",
      montre: ["# 1.0.0, déjà au Dépôt : le socle, les maisons, la fontaine", "# 1.1.0, ici           : le socle, les maisons, la fontaine, la ligne de Noisette", "", "docker push localhost:5000/village:1.1.0"],
      reponses: ["1"],
      faux: [
        { t: "4", non: "Le Dépôt en a déjà trois sur ses étagères. On ne les lui envoie pas deux fois." },
        { t: "0", non: "Il y en a une qu'il n'a jamais vue. Elle vient d'être écrite." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "command docker run -d --name depot -p 5000:5000 registry:2 > /dev/null; sleep 1", "fondre() { printf \"FROM busybox\\nRUN mkdir /village && for n in $(seq -s ' ' $1); do echo rue > /village/rue\\$n; done\\nCMD [\\\"sh\\\", \\\"-c\\\", \\\"echo \\$(ls /village | wc -l) rues\\\"]\\n\" | command docker build -q -t localhost:5000/village:1.0.0 - > /dev/null 2>&1; }", "export BUILDX_NO_DEFAULT_ATTESTATIONS=1", "bas='FROM busybox\\nRUN echo maisons > /maisons\\nRUN echo fontaine > /fontaine\\n'", "printf \"$bas\" | docker build -q -t localhost:5000/village:1.0.0 - > /dev/null 2>&1", "docker push localhost:5000/village:1.0.0 > /dev/null", "printf \"$bas\"'RUN echo la ligne de Noisette > /ligne\\n' | docker build -q -t localhost:5000/village:1.1.0 - > /dev/null 2>&1", "{", "@", "} > envoi", "grep -c \"Pushed\" envoi"] },
      indices: [
        "Les couches pareilles ne sont rangées qu'une fois. Au Dépôt aussi.",
        "Qu'est-ce que le Dépôt n'a pas encore ?",
        "Compte ce qui est dans la 1.1.0, et pas dans la 1.0.0."
      ],
      reussite: "« Elle dit quoi, ta ligne ? » demande Tison. Noisette met la main dessus. « C'est une surprise. »",
      trouve: "On n'envoie que les couches que le registre n'a pas encore."
    },
    {
      type: "toucher",
      recit: "Mais avant cela, Tison avait vu une rue en trop peu, dans la 1.0.0. Baluchon l'avait déjà emportée. Tison a corrigé, et renvoyé, sous le même numéro. « C'est une toute petite correction. »",
      demande: "Baluchon et Tison ont chacun « la 1.0.0 ». Ont-ils le même village ?",
      montre: ["fondre 3          # trois rues", "docker push localhost:5000/village:1.0.0", "emporter > baluchon", "", "fondre 4          # quatre rues", "docker push localhost:5000/village:1.0.0", "emporter > tison"],
      choix: [
        { t: "Oui : c'est écrit 1.0.0 sur les deux", non: "Le numéro est le même. C'est bien ce qui est terrible : rien ne le signale." },
        { t: "Non : trois rues pour l'un, quatre pour l'autre", oui: true },
        { t: "Non : le Dépôt a refusé le second", non: "Il n'a rien dit. Il a décollé l'étiquette du premier, et l'a collée sur l'autre." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "command docker run -d --name depot -p 5000:5000 registry:2 > /dev/null; sleep 1", "fondre() { printf \"FROM busybox\\nRUN mkdir /village && for n in $(seq -s ' ' $1); do echo rue > /village/rue\\$n; done\\nCMD [\\\"sh\\\", \\\"-c\\\", \\\"echo \\$(ls /village | wc -l) rues\\\"]\\n\" | command docker build -q -t localhost:5000/village:1.0.0 - > /dev/null 2>&1; }", "docker() { command docker \"$@\" > /dev/null 2>&1; }", "emporter() { command docker rmi -f localhost:5000/village:1.0.0 > /dev/null 2>&1; command docker run --rm localhost:5000/village:1.0.0 2> /dev/null; }", "@", "cat baluchon tison"], sortie: "3 rues\n4 rues" },
      indices: [
        "Qu'y avait-il au Dépôt quand Baluchon est passé ?",
        "Et quand Tison est passé ?",
        "Le même nom ne garantit rien, si quelqu'un l'a changé de place."
      ],
      reussite: "Baluchon cherche la quatrième rue. Il y a une lettre pour là-bas. « Une correction, dis-tu, c'est une autre version. Même toute petite. » Tison écrit cent fois : 1.0.1.",
      trouve: "Une version envoyée ne se refait jamais. Pour corriger, on en sort une nouvelle."
    },
    {
      type: "ecrire", comme: "code",
      recit: "À toi, pour de bon. Le moule s'appelle <code>village:1.1.0</code>. Le Dépôt est à l'adresse <code>localhost:5000</code>. Et une image ne part que si son nom dit où elle va.",
      demande: "En deux commandes : donne-lui son nom complet, avec la même version ; puis envoie-la.",
      reponses: ["docker tag village:1.1.0 localhost:5000/village:1.1.0\ndocker push localhost:5000/village:1.1.0"],
      faux: [
        { t: "docker push village:1.1.0", non: "Rien, dans ce nom, ne dit où aller. Elle part frapper à une autre porte, et on ne lui ouvre pas." },
        { t: "docker tag localhost:5000/village:1.1.0 village:1.1.0\ndocker push localhost:5000/village:1.1.0", non: "D'abord le nom qu'elle a, ensuite celui qu'on lui donne." },
        { t: "docker tag village:1.1.0 localhost:5000/village:1.0.0\ndocker push localhost:5000/village:1.0.0", non: "La 1.0.0 est déjà partie. Elle est à tout le monde, maintenant : on n'y touche plus." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "command docker run -d --name depot -p 5000:5000 registry:2 > /dev/null; sleep 1", "fondre() { printf \"FROM busybox\\nRUN mkdir /village && for n in $(seq -s ' ' $1); do echo rue > /village/rue\\$n; done\\nCMD [\\\"sh\\\", \\\"-c\\\", \\\"echo \\$(ls /village | wc -l) rues\\\"]\\n\" | command docker build -q -t localhost:5000/village:1.0.0 - > /dev/null 2>&1; }", "printf 'FROM busybox\\nCMD [\"echo\", \"la ligne de Noisette est là\"]\\n' | docker build -q -t village:1.1.0 - > /dev/null 2>&1", "{", "@", "} > /dev/null 2>&1", "docker rmi -f village:1.1.0 localhost:5000/village:1.1.0 > /dev/null 2>&1", "docker run --rm localhost:5000/village:1.1.0 2> /dev/null"], sortie: "la ligne de Noisette est là" },
      indices: [
        "D'abord l'étiquette, ensuite l'envoi : <code>docker tag</code>, <code>docker push</code>.",
        "Le nom complet commence par l'adresse du Dépôt, suivie d'une barre.",
        "Après <code>docker tag</code>, deux noms : l'ancien, le nouveau."
      ],
      reussite: "D'un côté du Gouffre, les caisses s'effacent, une par une. De l'autre, elles reviennent, une par une, exactement les mêmes. La rouge passe la dernière. On ne respire pas."
    }
  ],
  fin: "Elle est là. Pas une éraflure. Il reste les gens. Deux cents personnes, sur un fil, l'une derrière l'autre, sans regarder en bas. Mme Perron passe avec sa chaise. M. Miche, avec son bocal. Noisette, à cloche-pied. On lui crie dessus de partout.",
  acquis: "Tu sais nommer une image pour un registre, l'envoyer, et ne jamais refaire une version partie.",
  suite: "C'est en te retournant que tu l'as vue. Plume, couchée au bord, les deux mains tendues sous le fil, paumes ouvertes. Au cas où. Elle est restée comme cela trois heures, sans cligner des yeux. Quand le dernier est passé, elle s'est relevée. Elle ne pouvait presque plus marcher."
};

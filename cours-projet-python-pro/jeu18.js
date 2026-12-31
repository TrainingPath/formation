/* Leçon 18 — « Frapper avant d'entrer », épisode 18 : needs et un contrôle rouge, deux étiquettes pour une image, pousser l'étiquette Git, construire avec $VERSION.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "Un trou de ver",
  decor: "toc-neuve",
  decorFin: "toc-cour",
  avant: "Toutes les portes sont parties de la vieille verte. On va en tailler une neuve, d'après elle.",
  debut: "À l'aube, elle est là : une Verte toute neuve, luisante, droite. On dirait sa fille. Maître Pêne en fait le tour. « Vous êtes content ? — À peine. » Avant d'entrer dans <code>main</code>, elle passera par le Portier, comme tout le monde. Les essais, la qualité, la sécurité. Ensuite seulement, la boîte.",
  but: "Enchaîner les contrôles, et mettre un numéro sur ce qui sort.",
  etapes: [
    {
      type: "toucher",
      recit: "Trois contrôles à la fois. Deux sont verts. Au troisième, la sécurité, un tout petit trou, gros comme une épingle, dans le montant gauche. « Rouge. »",
      demande: "Que fait le travail image ?",
      montre: ["image:", "  needs: [tests, qualite, securite]", "  runs-on: ubuntu-latest", "  steps:", "    - run: docker build -t verte ."],
      choix: [
        { t: "Il construit la boîte : deux sur trois", non: "<code>needs</code> ne fait pas la moyenne. Il attend que tous aient réussi." },
        { t: "Il construit la boîte, puis il l'efface", non: "Ce serait du travail pour rien. Il est plus économe que cela." },
        { t: "Il ne commence même pas", oui: true }
      ],
      preuve: { lang: "actions", dans: ["# image.yml", "@", "# terminal", "mkdir -p .github/workflows outils; printf '#!/bin/sh\\necho construite > \"%s/temoin\"\\n' \"$PWD\" > outils/docker; chmod +x outils/docker; git init -q", "{ printf 'name: CI\\non: push\\njobs:\\n'; for t in tests:true qualite:true securite:false; do printf '  %s:\\n    runs-on: ubuntu-latest\\n    steps: [ { run: \"%s\" } ]\\n' \"${t%:*}\" \"${t#*:}\"; done; sed 's/^/  /' image.yml; } > .github/workflows/ci.yml", "PATH=$PWD/outils:$PATH act push > sortie 2>&1 && echo \"tout est vert\" || true", "[ -f temoin ] && echo \"la boîte est construite\" || echo \"aucune boîte\""], sortie: "aucune boîte" },
      indices: [
        "<code>needs</code> veut dire « a besoin de ».",
        "De combien des trois a-t-il besoin ?",
        "On n'emballe pas une porte qu'on vient de refuser."
      ],
      reussite: "Il attend, et il ne voit rien venir. Dans le trou, il y a un ver. Il est très petit, et il a l'air désolé.",
      trouve: "<code>needs</code> : si un seul est rouge, la suite ne commence pas."
    },
    {
      type: "ecrire",
      recit: "On le dépose dans une boîte à chaussures. On rebouche, on ponce, on repasse. « Vert. » À la porte, tu donnes deux étiquettes : son numéro, et <code>latest</code>, pour ceux qui veulent toujours la dernière.",
      demande: "Qu'affiche la seconde commande ?",
      montre: ["# V=ghcr.io/vent-coulis/verte", "docker build -q -t $V:2.0.0 -t $V:latest .", "docker images -q $V | sort -u | wc -l"],
      reponses: ["1"],
      faux: [
        { t: "2", non: "Deux étiquettes. Mais <code>sort -u</code> compte les portes, pas les étiquettes." },
        { t: "3", non: "Il n'y a eu qu'une construction." },
        { t: "0", non: "Elle est bien là, dans le magasin. Elle a même deux noms." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# Dockerfile", "FROM alpine", "RUN echo \"verte, neuve\" > /porte", "# terminal", "V=ghcr.io/vent-coulis/verte", "{", "@", "} 2> /dev/null | tail -1", "docker rmi -f $V:2.0.0 $V:latest > /dev/null 2>&1"], sortie: "1" },
      indices: [
        "Combien de fois a-t-on construit ?",
        "Une étiquette est un nom. On peut en avoir plusieurs.",
        "<code>-q</code> donne le numéro de chaque image, et <code>sort -u</code> enlève les doubles."
      ],
      reussite: "Une seule porte, deux plaques. <code>latest</code> passera sur la suivante. <code>2.0.0</code>, elle, ne bougera plus jamais : c'est à cela qu'on reviendra, si tout va mal.",
      trouve: "Le numéro reste. <code>latest</code> déménage."
    },
    {
      type: "toucher", code: true,
      recit: "La livraison ne part que sur une étiquette Git : <code>tags: [\"v*\"]</code>. Tu colles <code>v2.0.0</code>, tu envoies <code>main</code>. Tu attends. Une minute. Dix. Rien ne part.",
      demande: "Que fallait-il lancer de plus ?",
      montre: ["git tag v2.0.0", "git push origin main", "@"],
      choix: [
        { t: "git push", non: "<code>main</code>, encore une fois. Elle y est déjà." },
        { t: "git push origin v2.0.0", oui: true },
        { t: "git tag -l", non: "Tu regardes tes étiquettes. Elle est bien là, chez toi. Et là seulement." },
        { t: "git pull origin main", non: "Tu demandes s'il y a du neuf. C'est à toi d'en donner." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git switch -q -c main; page porte.txt \"verte\"; photo \"feat: une verte neuve\"; cd ..; git clone -q --bare ici serveur; git clone -q serveur toi; cd toi", "{", "@", "} > /dev/null 2>&1", "git ls-remote --tags origin | grep -q v2.0.0 && echo \"GitHub a vu v2.0.0\" || echo \"GitHub n'a rien vu\""], sortie: "GitHub a vu v2.0.0" },
      indices: [
        "Où est l'étiquette, en ce moment ? Chez toi, ou là-bas ?",
        "<code>git push</code> envoie les commits. Les étiquettes, il faut les nommer.",
        "La même commande qu'avec <code>main</code>, et un autre nom au bout."
      ],
      reussite: "Une étiquette ne voyage pas toute seule. Il faut la nommer. Là-bas, la machine se réveille aussitôt.",
      trouve: "<code>git push origin v2.0.0</code> : l'étiquette part à part."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le robot a lu le nom de l'étiquette, il a enlevé le v, et rangé le reste dans la variable <code>VERSION</code>. À toi de lui faire construire la boîte, avec le bon nom et le bon numéro.",
      demande: "Construis l'image d'ici, nommée ghcr.io/vent-coulis/verte, avec VERSION pour étiquette.",
      reponses: ["docker build -t ghcr.io/vent-coulis/verte:$VERSION .", "docker build -t ghcr.io/vent-coulis/verte:${VERSION} .", "docker build --tag ghcr.io/vent-coulis/verte:$VERSION ."],
      faux: [
        { t: "docker build -t ghcr.io/vent-coulis/verte .", non: "Sans étiquette, Docker colle <code>latest</code>. Demain, on ne saura plus laquelle c'était." },
        { t: "docker build -t ghcr.io/vent-coulis/verte:VERSION .", non: "Elle s'appellera « VERSION ». En toutes lettres. Il manque le signe qui dit : va voir dedans." },
        { t: "docker build -t ghcr.io/vent-coulis/verte:$VERSION", non: "Construire à partir de quoi ? Il manque l'endroit, tout au bout. Un point suffit." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# Dockerfile", "FROM alpine", "RUN echo \"verte, neuve\" > /porte", "# terminal", "V=ghcr.io/vent-coulis/verte; VERSION=2.0.0", "{", "@", "} > /dev/null 2>&1 || true", "docker image inspect $V:2.0.0 > /dev/null 2>&1 && echo \"verte 2.0.0 est au magasin\" || echo \"introuvable\"", "docker rmi -f $V:2.0.0 $V:latest $V:VERSION > /dev/null 2>&1 || true"], sortie: "verte 2.0.0 est au magasin" },
      indices: [
        "Le verbe, le nom, l'endroit.",
        "Le nom entier : le registre, la maison, la porte, deux points, le numéro.",
        "<code>-t</code> pour le nom, <code>$</code> pour la variable, et un point au bout."
      ],
      reussite: "Elle sort, emballée, numérotée. Huit minutes, du premier contrôle à la boîte. Plus long, on finirait par passer à côté."
    }
  ],
  fin: "Elle attend dans la cour. Le soir, on écoute. 22 h 14. Toc… toc… toc. À peine plus fort que la pluie. « Vert », dit le Portier, comme chaque soir. Tison lève la tête. « De laquelle il parle ? Elles sont vertes toutes les deux. » L'écran dit 15.",
  acquis: "Tu sais faire sortir une version, numérotée, sans qu'un seul contrôle soit sauté.",
  suite: "« On l'installe demain, dit Mme Chambranle. — Sans l'essayer ? » Elle ouvre la bouche. Elle pense à la plage, et à la marée haute. Elle referme la bouche. « Dans la cour, d'abord », dit-elle."
};

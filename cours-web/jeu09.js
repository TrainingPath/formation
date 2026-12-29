var JEU = {
  livre: "La Fenêtre de fil",
  titre: "Il garde ses distances",
  decor: "teinture",
  avant: "Près de Tison, dans la fenêtre 404, il y a un grand carré qu'aucune teinture ne prend. C'est Filigrane. Une vieille règle le garde blanc sur blanc, exprès.",
  debut: "Le passage fait trois cents pixels, pas un de plus. « Ma caisse aussi ! dit Tison. Je l'ai écrit moi-même ! » Il pousse. Elle coince. Il recule, prend son élan, et rebondit. La Fileuse remet ses lunettes, toutes les quatre. « Et autour ? demande-t-elle. Qu'est-ce que tu as mis autour ? »",
  but: "Fais passer la caisse, puis approche-toi de Filigrane.",
  etapes: [
    {
      type: "ecrire",
      recit: "Vingt pixels de paille de chaque côté, pour que rien ne se casse. Cinq pixels de bois. « Et trois cents de goûters », conclut Tison.",
      demande: "Quelle largeur la caisse occupe-t-elle vraiment, en pixels ?",
      montre: ["<style>", "  .caisse {", "    width: 300px;", "    padding: 20px;", "    border: 5px solid brown;", "  }", "</style>", "<div class=\"caisse\">goûters</div>"],
      reponses: ["350", "350px", "350 pixels"],
      faux: [
        { t: "300", non: "Ça, c'est seulement le contenu. Ajoute ce qu'il y a autour." },
        { t: "325", non: "Tu n'as compté qu'un côté. Une caisse a une gauche <strong>et</strong> une droite." },
        { t: "340", non: "La paille y est. Il manque le bois." }
      ],
      preuve: { lang: "web", essai: ["console.log($(\".caisse\").offsetWidth)"], sortie: "350" },
      indices: ["Par défaut, <code>width</code> ne mesure que le contenu.", "La paille, c'est le <code>padding</code>. Le bois, c'est la bordure.", "300, plus deux fois la paille, plus deux fois le bois."],
      reussite: "Cinquante de trop, cachés dans la paille et dans le bois. « Ce n'est pas moi, dit Tison. Ce sont les bords. »",
      trouve: "Par défaut, le <code>padding</code> et la bordure s'ajoutent à la largeur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Il existe une règle, dit la Fileuse, pour que la largeur comprenne tout. On l'écrit une fois, en haut de la feuille, pour tout le monde. »",
      demande: "Écris-la : pour <strong>tous</strong> les éléments, la largeur comprend la bordure et le <code>padding</code>.",
      reponses: ["* { box-sizing: border-box; }"],
      faux: [
        { t: ".caisse { box-sizing: border-box; }", marche: true, non: "Celle-ci passe. La prochaine coincera : il faut la règle pour tout le monde." },
        { t: "* { box-sizing: content-box; }", non: "Le contenu seul : c'est déjà ce que fait le navigateur." },
        { t: "body { box-sizing: border-box; }", non: "Seul le corps de la page t'a écouté. La caisse, elle, n'a pas bougé." }
      ],
      preuve: { lang: "web", dans: ["<style>", "@", ".caisse { width: 300px; padding: 20px; border: 5px solid brown; }", "</style>", "<div class=\"caisse\">goûters</div>"], essai: ["console.log(\"La caisse mesure \" + $(\".caisse\").offsetWidth)"], sortie: "La caisse mesure 300" },
      exige: { motif: "^\\*", non: "Celle-ci passe. La prochaine coincera : il faut la règle pour tout le monde." },
      indices: ["Le sélecteur qui vise tout le monde est un seul signe.", "C'est une étoile.", "La propriété dit comment on mesure la boîte : <code>box-sizing</code>. Sa valeur parle du bord."],
      reussite: "La caisse rentre le ventre. Trois cents, tout compris. Elle passe, avec un soupir de bois.",
      trouve: "Une étoile vise tous les éléments d'un coup."
    },
    {
      type: "toucher", code: true,
      recit: "Au tour de Filigrane. Tison s'approche, la corde à la main. Le carré recule. Tison avance encore. Toujours quarante pixels entre eux. Et le carré, lui, garde la même taille.",
      demande: "Quelle propriété garde cette distance ?",
      montre: ["<style>", "  body { background-color: navy; }", "  .tison { width: 100px; height: 40px; background-color: turquoise; }", "  #lui { width: 120px; height: 90px; background-color: white; @ }", "</style>", "<div class=\"tison\"></div>", "<div id=\"lui\"></div>"],
      choix: [
        { t: "padding: 40px;", non: "Ça le gonflerait de l'intérieur. Sa taille, elle, n'a pas changé." },
        { t: "border: 40px solid white;", non: "Un mur, pas une distance : il paraîtrait bien plus gros." },
        { t: "margin: 40px;", oui: true },
        { t: "height: 40px;", non: "Il serait plus court, voilà tout. Et tout contre Tison." }
      ],
      preuve: { lang: "web", essai: ["const a = $(\".tison\").getBoundingClientRect(), b = $(\"#lui\").getBoundingClientRect(); console.log(\"Distance : \" + (b.top - a.bottom) + \", taille : \" + b.width + \" sur \" + b.height)"], sortie: "Distance : 40, taille : 120 sur 90" },
      indices: ["L'espace est <strong>autour</strong> de lui, pas dedans.", "C'est ce qui sépare un cadre du cadre voisin, sur un mur.", "Le mot ressemble à « marge ». Tiens, justement."],
      reussite: "« Il garde ses distances », dit la Fileuse. « Il a peur ? » Tison recule d'un pas, pour voir. Le carré avance d'un pas.",
      trouve: "<code>margin</code> : l'espace autour. <code>padding</code> : l'espace dedans."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tison pose une brioche au milieu de la page. Exactement au milieu, pour que personne ne soit obligé de s'approcher de personne.",
      demande: "Centre <code>.brioche</code> dans la largeur : 300 pixels au plus, et aucune marge en haut ni en bas.",
      reponses: [".brioche {\n  max-width: 300px;\n  margin: 0 auto;\n}"],
      faux: [
        { t: ".brioche {\n  max-width: 300px;\n  margin: auto 0;\n}", non: "La première valeur, c'est le haut et le bas. La brioche est restée à gauche." },
        { t: ".brioche {\n  max-width: 300px;\n  text-align: center;\n}", non: "Le mot est au milieu de la boîte. La boîte, elle, n'a pas bougé." },
        { t: ".brioche {\n  margin: 0 auto;\n}", non: "Sans largeur, le bloc prend toute la place : il ne reste rien à partager." }
      ],
      preuve: { lang: "web", dans: ["<style>", "* { box-sizing: border-box; }", "body { margin: 0; }", ".brioche { background-color: gold; }", "@", "</style>", "<div class=\"brioche\">Brioche</div>"], essai: ["const r = $(\".brioche\").getBoundingClientRect(); console.log(\"Largeur : \" + r.width)", "console.log(\"À gauche : \" + r.left + \", à droite : \" + (document.documentElement.clientWidth - r.right))"], sortie: "Largeur : 300\nÀ gauche : 170, à droite : 170" },
      indices: ["Deux déclarations : une largeur maximale, et des marges.", "Une marge <code>auto</code> à gauche et à droite se partage la place qui reste.", "Avec deux valeurs, la première est pour le haut et le bas, la seconde pour les côtés."],
      reussite: "Au milieu, pile. Tison s'assied d'un côté, et regarde ailleurs, très fort."
    }
  ],
  fin: "Une heure passe. La brioche glisse toute seule, de quelques pixels. Une miette disparaît. Puis une autre. « Quarante, compte Tison sans se retourner. Trente. Vingt. » La marge fond. Zéro. Quelque chose de très grand et de très doux vient de s'asseoir à côté de lui.",
  acquis: "Tu sais mesurer une boîte, l'écarter des autres et la centrer.",
  suite: "Cent quatre-vingts volets. « Il chuchote, raconte Tison au matin. Il écrit, juste à côté de mes pattes. Mais c'est si petit que j'ai cru à de la poussière. J'ai failli souffler dessus. » Sans un mot, la Fileuse lui tend une de ses paires de lunettes."
};

var JEU = {
  livre: "La Fenêtre de fil",
  titre: "Écrit tout petit",
  decor: "teinture",
  avant: "Filigrane, le dragon blanc sur blanc de la fenêtre 404, s'est assis à côté de Tison. Il ne parle pas. Mais il écrit, en tout petit.",
  debut: "De loin, c'est une ligne de poussière. De tout près, ce sont des lettres, hautes d'un pixel, serrées les unes contre les autres. Une écriture ronde, appliquée, comme on l'apprend à l'école. « Il a pris l'habitude de ne pas déranger », dit la Fileuse.",
  but: "Rends son message lisible, sans y changer un mot.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "« Plus grand ! dit Tison. Et que ça suive, pour ceux qui ont déjà agrandi tous leurs textes. » La Fileuse, qui en fait partie, hoche la tête.",
      demande: "Donne à <code>.murmure</code> deux fois la taille de la racine.",
      reponses: [".murmure { font-size: 2rem; }"],
      faux: [
        { t: ".murmure { font-size: 32px; }", non: "Trente-deux, et toujours trente-deux. Pour qui a besoin de plus grand, rien ne bouge." },
        { t: ".murmure { font-size: 2em; }", marche: true, non: "Ça marche ici. Mais <code>em</code> dépend du parent, et les tailles finissent par s'emballer. Pars de la racine." },
        { t: ".murmure { font-size: 2; }" },
        { t: ".murmure { size: 2rem; }" }
      ],
      preuve: { lang: "web", dans: ["<style>", ".murmure { font-size: 1px; }", "@", "</style>", "<p class=\"murmure\">Bonsoir.</p>"], essai: ["const taille = () => getComputedStyle($(\".murmure\")).fontSize; console.log(\"Taille : \" + taille())", "document.documentElement.style.fontSize = \"20px\"; console.log(\"Si on agrandit tous ses textes : \" + taille())"], sortie: "Taille : 32px\nSi on agrandit tous ses textes : 40px" },
      exige: { motif: "2rem", non: "Ça marche ici. Mais <code>em</code> dépend du parent, et les tailles finissent par s'emballer. Pars de la racine." },
      indices: ["La propriété parle de la taille des caractères : <em>font</em>, <em>size</em>.", "Il existe une unité qui part toujours de la racine.", "Le r de cette unité veut dire <em>root</em>, « racine »."],
      reussite: "« Bonsoir. » C'est tout. Mais maintenant, la Fileuse le sent du bout de la patte. « Bonsoir », répond-elle.",
      trouve: "<code>rem</code> : un multiple de la taille choisie par la personne."
    },
    {
      type: "toucher", code: true,
      recit: "Cette écriture ronde a un nom : Petite Main. Une seule personne au royaume l'utilisait. « Et ceux qui ne l'ont pas chez eux, demande Tison, ils lisent quoi ? »",
      demande: "Quelle ligne essaie Petite Main d'abord, et se lit partout ?",
      montre: ["<style>", "  .murmure { @ }", "</style>", "<p class=\"murmure\">Bonsoir.</p>"],
      choix: [
        { t: "font-family: \"Petite Main\";", non: "Et si elle manque ? Aucun filet : le navigateur choisira à ta place." },
        { t: "font-family: \"Petite Main\", Arial, sans-serif;", oui: true },
        { t: "font-family: sans-serif, Arial, \"Petite Main\";", non: "Il prend la première qu'il trouve. La sienne, tout au bout, ne servira jamais." },
        { t: "font-family: \"Petite Main\", Arial;", non: "Deux noms précis, et rien dessous : si les deux manquent, il tombe." }
      ],
      preuve: { lang: "web", essai: ["const l = getComputedStyle($(\".murmure\")).fontFamily.split(\",\").map(x => x.trim().replace(/\"/g, \"\")), bout = l[l.length - 1]; console.log(\"Premier choix : \" + l[0])", "console.log(\"Filet de sécurité : \" + (/^(serif|sans-serif|monospace)$/.test(bout) && l.length > 1 ? bout : \"aucun\"))"], sortie: "Premier choix : Petite Main\nFilet de sécurité : sans-serif" },
      indices: ["Le navigateur lit la liste de gauche à droite.", "Il faut finir par une famille générique, sans guillemets.", "Trois polices : la sienne, une très répandue, et le filet."],
      reussite: "Chez la Fileuse, les lettres s'arrondissent. Ailleurs, elles sont droites, mais elles se lisent. « C'est l'essentiel », dit-elle.",
      trouve: "Plusieurs polices, et une famille générique au bout."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il s'enhardit. Une ligne, deux lignes, trois lignes. Mais il économise la place, comme toujours : elles se marchent dessus, et l'on n'y comprend plus rien.",
      demande: "Donne à <code>.murmure</code> des lignes hautes d'une fois et demie le texte, sans unité.",
      reponses: [".murmure { line-height: 1.5; }"],
      faux: [
        { t: ".murmure { line-height: 1.5px; }", non: "Un pixel et demi ! Elles sont encore plus écrasées qu'avant." },
        { t: ".murmure { letter-spacing: 1.5px; }", non: "Les lettres s'écartent. Les lignes, elles, se marchent toujours dessus." },
        { t: ".murmure { line-height: 1,5; }", non: "En CSS, la virgule d'un nombre est un point." },
        { t: ".murmure { height: 1.5; }" }
      ],
      preuve: { lang: "web", dans: ["<style>", ".murmure { font-size: 2rem; line-height: 0.4; }", "@", "</style>", "<p class=\"murmure\">Bonsoir.<br>C'est moi.<br>Je suis là.</p>"], essai: ["const s = getComputedStyle($(\".murmure\")); console.log(\"Une ligne fait \" + Math.round(parseFloat(s.lineHeight) / parseFloat(s.fontSize) * 100) / 100 + \" fois le texte\")"], sortie: "Une ligne fait 1.5 fois le texte" },
      indices: ["En anglais : <em>line</em>, la ligne ; <em>height</em>, la hauteur.", "La valeur est un nombre tout nu.", "Une fois et demie s'écrit avec un point."],
      reussite: "Les lignes se décollent. « Bonsoir. C'est moi. Je suis là. » Tison lit à voix haute. À la troisième, sa voix fait un drôle de bruit.",
      trouve: "Un interligne de <code>1.5</code>, sans unité : les lignes respirent."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tison a pris le plus gros feutre de la boîte. « Je lui réponds. Et moi, je n'écris pas pour les fourmis. »",
      demande: "Mets <code>.reponse</code> au centre, en gras <code>700</code>, une fois et demie la taille de la racine.",
      reponses: [".reponse {\n  text-align: center;\n  font-weight: 700;\n  font-size: 1.5rem;\n}"],
      faux: [
        { t: ".reponse {\n  align: center;\n  font-weight: 700;\n  font-size: 1.5rem;\n}" },
        { t: ".reponse {\n  text-align: center;\n  font-weight: gras;\n  font-size: 1.5rem;\n}" },
        { t: ".reponse {\n  text-align: center;\n  font-weight: 700;\n  font-size: 1.5px;\n}", non: "Un pixel et demi ! Tu réponds encore plus petit que lui." },
        { t: ".reponse {\n  text-align: center;\n  font-weight: 700\n  font-size: 1.5rem;\n}" }
      ],
      preuve: { lang: "web", dans: ["<style>", "@", "</style>", "<p class=\"reponse\">MOI, JE TE VOIS TRÈS BIEN.</p>"], essai: ["const r = getComputedStyle($(\".reponse\")); console.log(\"Alignement : \" + (r.textAlign === \"center\" ? \"centre\" : \"gauche\") + \", graisse : \" + r.fontWeight + \", taille : \" + r.fontSize)"], sortie: "Alignement : centre, graisse : 700, taille : 24px" },
      indices: ["Trois déclarations, chacune finie par un point-virgule.", "Aligner le texte, <code>text-align</code>. La graisse, <code>font-weight</code>.", "Une fois et demie la racine : <code>1.5</code>, et l'unité de tout à l'heure."],
      reussite: "En gras, au milieu, avec une tache de brioche : « MOI, JE TE VOIS TRÈS BIEN. » La Fileuse lève les yeux au ciel. Tous les huit."
    }
  ],
  fin: "Sous la réponse de Tison, une ligne apparaît, un peu plus grosse que les autres. « <em>Lui, il ne me voit plus. Pourtant, je n'ai pas bougé.</em> » La Fileuse suit les lettres deux fois. « Qui ça, lui ? » demande-t-elle. Pas de réponse. Au bout du couloir : toc, toc-toc. Clac.",
  acquis: "Tu sais choisir une police, une taille et un interligne qui se lisent partout.",
  suite: "Deux cents volets : presque la moitié. « Il est grand comme une armoire, il a des coutures partout et de la farine sur les griffes, raconte Tison. Je le vois comme je vous vois ! » Personne ne le croit. « Très bien, dit-il. Je vais le prouver. Avec un fil. »"
};

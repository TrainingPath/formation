var JEU = {
  livre: "La Fenêtre de fil",
  titre: "Aller-retour au phare",
  decor: "clairevoie",
  decorFin: "metier",
  avant: "Tison est coincé dans la fenêtre 404, qui n'est pas finie. Tu dictes, une araignée coud. Maître Volet ferme vingt fenêtres par jour, et quelqu'un a mangé le goûter.",
  debut: "Fenêtre 60, la gardienne du phare allume sa lampe, éteint sa lampe. Dans une heure, Maître Volet passe chez elle. Elle a une corde de cent mètres, des bottes et un sale caractère. « Qu'il vienne la chercher lui-même, votre dragon ! crie-t-elle. Moi, j'ai un phare à tenir. »",
  but: "Envoie Tison au phare, et fais-le revenir avant la fermeture.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "« Un fil entre deux fenêtres, dit la Fileuse. On tire sur les mots, et on passe de l'autre côté. Il me faut l'adresse, et ce qu'on lira dessus. » Tison recule, pour prendre de l'élan.",
      demande: "Couds le lien <strong>Le phare</strong>, qui mène à la page <code>cote/phare.html</code>.",
      reponses: ["<a href=\"cote/phare.html\">Le phare</a>"],
      faux: [
        { t: "<a src=\"cote/phare.html\">Le phare</a>", non: "<code>src</code> va chercher une image. Pour aller quelque part, c'est un autre attribut." },
        { t: "<a href=\"Le phare\">cote/phare.html</a>", non: "Tu as échangé les deux : l'adresse va dans la balise, les mots entre les deux balises." },
        { t: "<a>Le phare</a>", non: "Des mots, et pas d'adresse. Tison tire, tire encore. Rien ne bouge." },
        { t: "<a href=\"cote/phare.html\"></a>", non: "Un fil sans un mot dessus : personne ne saura où tirer." }
      ],
      preuve: { lang: "web", essai: ["console.log(\"On lit : \" + $(\"a\").textContent.trim())", "$(\"a\").click()"], sortie: "On lit : Le phare\n→ cote/phare.html" },
      indices: [
        "La balise du lien n'a qu'une lettre.",
        "Son attribut dit où elle mène : <code>href</code>, un signe égal, et l'adresse entre guillemets.",
        "La balise s'ouvre avec son attribut, puis viennent les mots à lire, puis elle se ferme."
      ],
      reussite: "Tison tire sur « Le phare ». Flop ! Il est trempé : de l'autre côté, il pleut des vagues.",
      trouve: "<code>href</code> dit où mène le lien."
    },
    {
      type: "toucher", code: true,
      recit: "« Prends la corde, et file ! » La page du phare est rangée dans le dossier <code>cote</code>. Celle de Tison, <code>index.html</code>, est juste au-dessus. Au bout du couloir, un volet claque.",
      demande: "Quel lien ramène Tison chez lui ?",
      montre: ["<!-- cote/phare.html -->", "@"],
      choix: [
        { t: "<a href=\"index.html\">Revenir</a>", non: "Il cherche <code>index.html</code> sur la côte. Il n'y trouve que des mouettes." },
        { t: "<a href=\"cote/index.html\">Revenir</a>", non: "La côte de la côte : il descend encore, et il y fait très noir." },
        { t: "<a href=\"#index\">Revenir</a>", non: "Le dièse cherche un endroit de la même page. Il reste au phare." },
        { t: "<a href=\"../index.html\">Revenir</a>", oui: true }
      ],
      preuve: { lang: "web", essai: ["console.log(\"Il arrive à : \" + new URL($(\"a\").getAttribute(\"href\"), \"https://clairevoie/cote/phare.html\").pathname)"], sortie: "Il arrive à : /index.html" },
      indices: ["Un chemin relatif part du dossier où l'on se trouve.", "Il faut d'abord remonter d'un dossier.", "Remonter s'écrit avec deux points."],
      reussite: "Flop ! Tison ressort, la corde entre les dents. Derrière lui, trois coups polis, et la fenêtre 60 se ferme. Il vérifie sa queue. Entière.",
      trouve: "<code>../</code> remonte au dossier du dessus."
    },
    {
      type: "toucher",
      recit: "En séchant, Tison décolle du tissu une vieille image. Il n'y a rien à voir : du blanc. La Fileuse, qui ne voit rien de toute façon, pose une patte dessus. Et lit.",
      demande: "Que lit-elle, à la place de l'image ?",
      montre: ["<figure>", "  <img src=\"images/nuage.svg\" alt=\"Filigrane, qui fait semblant de dormir\">", "  <figcaption>Mon préféré</figcaption>", "</figure>"],
      choix: [
        { t: "« images/nuage.svg »", non: "C'est le chemin du fichier. Il ne raconte rien à personne." },
        { t: "« Mon préféré »", non: "C'est la légende, sous l'image. Celle-là, tout le monde la voit." },
        { t: "« Filigrane, qui fait semblant de dormir »", oui: true }
      ],
      preuve: { lang: "web", essai: ["console.log($(\"img\").alt)"], sortie: "Filigrane, qui fait semblant de dormir" },
      indices: ["Un attribut est fait pour ceux qui ne voient pas l'image.", "Il s'affiche aussi quand le fichier est perdu.", "Son nom est le début de <em>alternative</em>."],
      reussite: "« Filigrane… » Elle répète le mot, tout bas. « Ça me dit quelque chose. » Mais elle a cousu tant de choses, en cent ans.",
      trouve: "Derrière une image toute blanche, un nom : Filigrane."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Accroche mon portrait à côté ! dit Tison. Qu'il sache à qui il vole des goûters. » La Fileuse soupire. « Pour moi, ce sera un carré de plus. Dis-moi ce qu'il y a dessus. »",
      demande: "Couds l'image <code>images/tison.svg</code>, et décris-la pour qui ne la voit pas.",
      reponses: ["<img src=\"images/tison.svg\" alt=\"Un petit dragon turquoise avec une couronne\">"],
      faux: [
        { t: "<img src=\"images/tison.svg\">" },
        { t: "<img src=\"images/tison.svg\" alt=\"\">", non: "Deux guillemets, et rien dedans. Pour elle, c'est encore un carré blanc." },
        { t: "<img href=\"images/tison.svg\" alt=\"Tison\">", non: "Une image va chercher son fichier avec <code>src</code>. <code>href</code>, c'est pour partir ailleurs." },
        { t: "<img src=\"tison.svg\" alt=\"Tison\">", non: "Le fichier est rangé dans le dossier <code>images</code>. Il faut le dire." }
      ],
      preuve: { lang: "web", essai: ["const mots = ($(\"img\").getAttribute(\"alt\") || \"\").trim(); console.log(\"Fichier : \" + $(\"img\").getAttribute(\"src\"))", "console.log(\"La Fileuse lit : \" + (mots.length > 3 && !/\\.\\w{3}$/.test(mots) ? \"une description\" : \"rien d'utile\"))"], sortie: "Fichier : images/tison.svg\nLa Fileuse lit : une description" },
      indices: [
        "Une seule balise : elle n'entoure rien, donc elle ne se ferme pas.",
        "Il lui faut deux attributs, qui s'écrivent toujours ensemble.",
        "<code>src</code> pour le fichier, et <code>alt</code> pour les mots de ton choix."
      ],
      reussite: "La Fileuse pose une patte dessus, et sourit. « Ah. C'est donc lui. » « Ressemblant, admet Tison. Un peu petit. »"
    }
  ],
  fin: "Les deux portraits sont côte à côte. « Relis l'autre, demande Tison. Pour voir. » La Fileuse y remet la patte. Elle fronce ses quatre paires de lunettes. « C'est curieux. Tout à l'heure, il faisait semblant de dormir. » « Et maintenant ? » « Maintenant, ça dit : <em>Filigrane, qui vous regarde.</em> »",
  acquis: "Tu sais relier des pages, et décrire une image à qui ne la voit pas.",
  suite: "« J'entre, dit la Fileuse. » Elle retrousse ses huit manches. Mais dans cette fenêtre, elle n'y voit rien, et toutes les boîtes se ressemblent. « <code>div</code>, <code>div</code>, <code>div</code>… Comment veux-tu que je m'y retrouve ? Il faut écrire sur chaque porte ce qu'il y a derrière. »"
};

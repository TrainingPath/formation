var JEU = {
  livre: "La Fenêtre de fil",
  titre: "Tombé dedans",
  decor: "clairevoie",
  decorFin: "metier",
  debut: "Au palais de Clairevoie, chaque fenêtre donne sur un bout du royaume : la mer, un désert, la cuisine d'une grand-mère. La fenêtre 404 ne donne sur rien. C'est un cadre vide, tendu de blanc. Tison se penche dessus pour se recoiffer. Et tombe dedans.",
  but: "Tisse un début de fenêtre autour de Tison.",
  etapes: [
    {
      type: "toucher",
      recit: "Une très vieille araignée descend du plafond, quatre paires de lunettes sur le nez. « Je couds ce qu'on me dicte, dit-elle. Rien d'autre. » Dans le blanc, une petite voix : « Il n'y a pas de sol, ici ! Ni de murs ! »",
      demande: "Trois bobines sont posées près d'elle. Laquelle faut-il en premier ?",
      choix: [
        { t: "HTML, le fil de la structure", oui: true },
        { t: "CSS, le fil de l'apparence", non: "De la peinture, sans mur où la mettre ? Elle coulerait." },
        { t: "JavaScript, le fil qui réagit", non: "Rien ne peut réagir tant qu'il n'y a rien." }
      ],
      indices: ["Tison réclame un sol et des murs.", "Dans une maison, on ne commence ni par la peinture, ni par l'électricité.", "C'est le langage des balises."],
      reussite: "« La structure d'abord », approuve la Fileuse. Elle tire un fil blanc, long comme un hiver.",
      trouve: "Le HTML donne la structure. Les couleurs et le reste viendront après."
    },
    {
      type: "ordonner", code: true,
      recit: "Elle renverse sa boîte à ouvrage. Sept morceaux roulent par terre. « Ça commence toujours pareil, dit-elle. Je le sais par cœur. Mais il faut me le dicter. »",
      demande: "Dicte-lui les morceaux dans l'ordre, du premier au dernier.",
      morceaux: ["<!DOCTYPE html>", "<html lang=\"fr\">", "<head>", "<title>Fenêtre 404</title>", "</head>", "<body>Il y a un sol !</body>", "</html>"],
      preuve: { lang: "web", essai: ["console.log(\"Onglet : \" + document.title)", "console.log(\"Page : \" + document.body.textContent.trim())"], sortie: "Onglet : Fenêtre 404\nPage : Il y a un sol !" },
      indices: [
        "La première ligne annonce « ceci est du HTML ».",
        "Une balise entoure tout le reste : elle s'ouvre juste après, et se ferme en dernier.",
        "Dedans, deux parties : l'en-tête, avec le titre de l'onglet, puis le corps, avec ce qui se voit."
      ],
      reussite: "Sous les pattes de Tison, quelque chose devient dur. Il saute dessus, trois fois. « Ça tient ! »",
      trouve: "L'en-tête d'abord, le corps ensuite, et <code>html</code> autour des deux."
    },
    {
      type: "toucher", code: true,
      recit: "« J'ai trÃ¨s froid, et lÃ -haut c'est trÃ¨s loin », dit Tison. Enfin, c'est ce qui s'écrit sur la toile. La Fileuse retire une paire de lunettes. « Il manque une ligne dans l'en-tête. »",
      demande: "Touche la ligne qui répare les accents.",
      montre: ["<head>", "  @", "</head>"],
      choix: [
        { t: "<title>Très froid, très loin</title>", non: "Ça change le titre de l'onglet. Les accents, eux, restent en miettes." },
        { t: "<meta charset=\"UTF-8\">", oui: true },
        { t: "<!-- avec les accents, merci -->", non: "Un commentaire : la page passe devant sans le lire." },
        { t: "<meta lang=\"fr\">", non: "La langue se dit sur la balise <code>html</code>, et ne répare aucun accent." }
      ],
      preuve: { lang: "web", essai: ["console.log(\"Jeu de caractères : \" + (($$(\"meta[charset]\")[0] || document.createElement(\"i\")).getAttribute(\"charset\") || \"inconnu\"))"], sortie: "Jeu de caractères : UTF-8" },
      indices: ["Il faut annoncer quelles lettres la page va employer.", "C'est une balise seule : rien à refermer.", "Son attribut s'appelle <code>charset</code>, « jeu de caractères »."],
      reussite: "« Très froid. Très loin. À mourir d'ennui. » Tous les accents sont revenus. Les plaintes aussi.",
      trouve: "Sans <code>charset</code>, les accents tombent en miettes."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un courant d'air. Les fils de l'en-tête s'envolent, tous les quatre. La Fileuse attend, une aiguille dans chaque patte. Elle ne les remettra pas toute seule : personne ne les lui a dictés.",
      demande: "Dicte tout l'en-tête : la ligne des accents d'abord, puis le titre d'onglet <strong>Fenêtre 404</strong>.",
      montre: ["<!DOCTYPE html>", "<html lang=\"fr\">", "@", "<body>Tison est là, et il s'impatiente.</body>", "</html>"],
      reponses: ["<head>\n  <meta charset=\"UTF-8\">\n  <title>Fenêtre 404</title>\n</head>"],
      faux: [
        { t: "<head>\n  <title>Fenêtre 404</title>\n  <meta charset=\"UTF-8\">\n</head>", non: "Tout y est, mais les accents passent en premier : le titre en a déjà besoin." },
        { t: "<head>\n  <title>Fenêtre 404</title>\n</head>", non: "« FenÃªtre 404 », lit la Fileuse. Il manque une ligne." },
        { t: "<head>\n  <meta charset=\"UTF-8\">\n  <title>Fenêtre 404\n</head>" },
        { t: "<head>\n  <meta charset=\"UTF-8\">\n</head>", non: "Les accents sont sauvés. Mais l'onglet n'a pas de nom." }
      ],
      preuve: { lang: "web", essai: ["const tete = $$(\"meta[charset], title\"); console.log(\"Onglet : \" + document.title)", "console.log(\"En premier : \" + (tete[0] && tete[0].tagName === \"META\" ? \"les accents, en \" + tete[0].getAttribute(\"charset\").toUpperCase() : \"autre chose\"))"], sortie: "Onglet : Fenêtre 404\nEn premier : les accents, en UTF-8" },
      indices: [
        "Quatre lignes : une balise qui s'ouvre, deux lignes dedans, et la même qui se ferme.",
        "La balise qui entoure s'appelle <code>head</code>.",
        "Dedans : <code>meta</code> avec son attribut <code>charset</code>, puis <code>title</code>, qui entoure le nom de la fenêtre."
      ],
      reussite: "Le nom se coud tout en haut : Fenêtre 404. Très loin, dans le palais, on frappe trois coups. Un silence. Clac."
    }
  ],
  fin: "« Merci pour le sol, dit Tison. Et merci à l'autre, aussi. » « Quel autre ? » « Celui qui m'a rattrapé. J'allais me cogner. » L'araignée tâte chaque fil, un par un, du bout des pattes. « Il n'y a personne d'autre dans cette fenêtre, dit-elle. Je l'aurais senti. »",
  acquis: "Tu sais écrire le squelette d'une page : le doctype, l'en-tête, le corps.",
  suite: "Toc. Toc-toc. Clac. C'est Maître Volet, le magicien qui garde les fenêtres. Il frappe, il attend un peu, puis il ferme. Vingt par jour. Dans vingt jours, il n'en restera plus, et ce qui est dedans y reste. « Une échelle ! crie Tison. Avec les barreaux dans l'ordre ! »"
};

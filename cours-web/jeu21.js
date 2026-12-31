var JEU = {
  livre: "La Fenêtre de fil",
  titre: "La plus petite fenêtre",
  decor: "chambre",
  decorFin: "grandvent",
  avant: "Un enfant avait dicté : que les grands ne voient pas mon dragon. Puis il est devenu Maître Volet, soixante et onze ans, qui ferme toutes les fenêtres. Son dragon n'a jamais bougé de la 404.",
  debut: "C'est le dernier soir. Quatre cent dix-neuf volets sont fermés. Dans la chambre, la Fileuse pose un tout petit cadre contre le mur, en bas, à hauteur d'enfant. « Une fenêtre prend la largeur du regard, dit-elle. Celle-ci sera si étroite que, pour voir dedans, il faudra se mettre à genoux. »",
  but: "Tisse la plus petite fenêtre du palais.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "« La charpente, d'abord. » Elle est minuscule : un titre, un bouton, et c'est tout. Tison tient la lampe. Loquet tient Tison. Maître Volet a retiré ses souliers.",
      demande: "Dans la zone principale : le titre de premier rang <strong>Ce soir</strong>, puis un bouton <strong>Toc</strong>, d'<code>id</code> <code>cadre</code>.",
      reponses: ["<main>\n  <h1>Ce soir</h1>\n  <button id=\"cadre\">Toc</button>\n</main>"],
      faux: [
        { t: "<main>\n  <h1>Ce soir</h1>\n  <a id=\"cadre\">Toc</a>\n</main>", non: "Un lien emmène ailleurs. Ici, on ne va nulle part : on agit. C'est le travail d'un bouton." },
        { t: "<main>\n  <h1>Ce soir</h1>\n  <button class=\"cadre\">Toc</button>\n</main>", non: "Il n'y a qu'un seul cadre : il lui faut un <code>id</code>, pas une classe." },
        { t: "<div>\n  <h1>Ce soir</h1>\n  <button id=\"cadre\">Toc</button>\n</div>", non: "Un carton sans nom ? Pas ce soir. C'est la zone principale." }
      ],
      preuve: { lang: "web", essai: ["console.log(\"Titre : \" + ($(\"main > h1\").textContent.trim() || \"aucun\"))", "console.log(\"Bouton : \" + ($(\"main button#cadre\").textContent.trim() || \"aucun\"))"], sortie: "Titre : Ce soir\nBouton : Toc" },
      indices: ["Une zone, et deux éléments dedans.", "La zone principale, tu la connais depuis le quatrième jour.", "Pour une action, <code>button</code>, avec son <code>id</code> dans la balise ouvrante."],
      reussite: "Elle tient dans une patte. « C'est tout petit », dit Maître Volet. « C'est fait pour », dit la Fileuse.",
      trouve: "Une zone, un titre, un bouton : la charpente est prête."
    },
    {
      type: "ecrire",
      recit: "« Et si je la coupe trop large ? » Les ciseaux ouverts, elle relit la règle de Filigrane. À un pixel près, tout peut rater.",
      demande: "Quelle est la plus grande largeur, en pixels, où l'on voit encore Filigrane ?",
      montre: ["#lui { color: midnightblue; }", "", "@media (min-width: 768px) {", "  #lui { color: white; }", "}"],
      reponses: ["767", "767px", "767 pixels"],
      faux: [
        { t: "768", non: "À 768 tout juste, la condition est déjà remplie : il s'efface." },
        { t: "360", non: "Là, on le verrait, oui. Mais on peut aller beaucoup plus loin." }
      ],
      preuve: { lang: "web", dans: ["<style>", "@", "</style>", "<p id=\"lui\">Filigrane</p>"], entree: "767\n768", essai: ["console.log(innerWidth + \" pixels : \" + (getComputedStyle($(\"#lui\")).color === \"rgb(255, 255, 255)\" ? \"blanc sur blanc\" : \"on le voit\"))"], sortie: "767 pixels : on le voit\n768 pixels : blanc sur blanc" },
      indices: ["<code>min-width</code> comprend sa limite.", "À 768, il est déjà blanc.", "Alors, un pixel de moins."],
      reussite: "Sept cent soixante-sept. Un seul de plus, et il n'y a plus personne. « Je préfère prendre de la marge », dit-elle. Elle coupe à trois cent soixante.",
      trouve: "Dans une fenêtre étroite, même un grand le verra."
    },
    {
      type: "toucher", code: true,
      recit: "Maître Volet s'agenouille. Ses genoux craquent. Derrière la toile, Filigrane tremble. « Allez, sors ! » dit Tison. « Non, dit la Fileuse. On ne le pousse pas. Il viendra quand on frappera. »",
      demande: "Quelle ligne laisse Filigrane apparaître quand on frappe, et pas avant ?",
      montre: ["const cadre = document.querySelector(\"#cadre\");", "const lui = document.querySelector(\"#lui\");", "function apparaitre() { lui.classList.remove(\"cache\"); }", "@"],
      choix: [
        { t: "cadre.addEventListener(\"click\", apparaitre());", non: "Avec les parenthèses, tu l'as poussé dehors tout de suite. Il s'est caché derrière Tison." },
        { t: "apparaitre();", non: "Maintenant, devant tout le monde ? Il a soixante-quatre ans de trac." },
        { t: "lui.addEventListener(\"click\", apparaitre);", non: "Tu écoutes Filigrane. Mais c'est au cadre qu'on va frapper." },
        { t: "cadre.addEventListener(\"click\", apparaitre);", oui: true }
      ],
      preuve: { lang: "web", dans: ["<style>.cache { display: none; }</style>", "<button id=\"cadre\">Toc</button>", "<p id=\"lui\" class=\"cache\">Filigrane</p>", "<script>", "@", "</script>"], essai: ["const etat = () => lui.classList.contains(\"cache\") ? \"caché\" : \"visible\"; console.log(\"Avant : \" + etat())", "cadre.click(); console.log(\"On frappe : \" + etat())"], sortie: "Avant : caché\nOn frappe : visible" },
      indices: ["On l'a déjà appris, le soir des trois coups.", "Qui va recevoir le coup : le cadre, ou lui ?", "On confie son geste sans le faire : pas de parenthèses."],
      reussite: "Toc. Un silence. Toc-toc. Dans le tout petit cadre, il y a deux yeux noirs. « <em>Tu as grandi</em> », écrit Filigrane. « Pas toi », dit Maître Volet.",
      trouve: "On ne force personne à apparaître. On écoute."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste longtemps à genoux. De l'autre côté du fil, une grande patte s'est posée contre sa main. Loquet se mouche dans le plan du palais. « Et les autres, Maître ? Les autres fenêtres ? »",
      demande: "Retire la classe <code>fermee</code> de <strong>toutes</strong> les <code>.fenetre</code>.",
      montre: ["<p class=\"fenetre fermee\">Le phare</p>", "<p class=\"fenetre fermee\">Le désert</p>", "<p class=\"fenetre fermee\">La cuisine</p>"],
      reponses: ["for (const f of document.querySelectorAll(\".fenetre\")) {\n  f.classList.remove(\"fermee\");\n}", "const fenetres = document.querySelectorAll(\".fenetre\");\nfor (const f of fenetres) {\n  f.classList.remove(\"fermee\");\n}"],
      faux: [
        { t: "document.querySelector(\".fenetre\").classList.remove(\"fermee\");", non: "Une seule s'est ouverte : le phare. Dans la cuisine, la grand-mère attend toujours." },
        { t: "document.querySelectorAll(\".fenetre\").classList.remove(\"fermee\");", non: "C'est toute une liste : elle n'a pas de classes à elle. Parcours-la." },
        { t: "for (const f of document.querySelectorAll(\".fenetre\")) {\n  f.classList.add(\"fermee\");\n}", non: "Elles étaient déjà fermées. Tu viens de les refermer, très soigneusement." },
        { t: "for (const f of document.querySelectorAll(\".fenetre\")) {\n  f.classList.remove(\".fermee\");\n}", non: "Dans <code>classList</code>, le nom se donne tout seul, sans le point." }
      ],
      preuve: { lang: "web", dans: ["<p class=\"fenetre fermee\">Le phare</p>", "<p class=\"fenetre fermee\">Le désert</p>", "<p class=\"fenetre fermee\">La cuisine</p>", "<script>", "@", "</script>"], essai: ["console.log(\"Ouvertes : \" + ($$(\".fenetre\").filter(x => !x.classList.contains(\"fermee\")).map(x => x.textContent).join(\", \") || \"aucune\"))"], sortie: "Ouvertes : Le phare, Le désert, La cuisine" },
      indices: ["Il faut les trouver toutes, puis les prendre une par une.", "<code>querySelectorAll</code> rend une liste, et <code>for…of</code> la parcourt.", "Dans la boucle, une ligne : <code>classList</code>, et le geste contraire de <code>add</code>."],
      reussite: "Clac. Mais à l'envers. Puis un autre, et tous les autres : quatre cent dix-neuf volets qui s'ouvrent, du phare jusqu'au désert. Le vent entre de partout."
    }
  ],
  fin: "La fenêtre 404 est finie. Tison saute dehors, turquoise, tout rond, ravi. Filigrane passe la tête, puis une aile. Ici, aucune règle ne le cache. La Fileuse tend une patte, et touche son museau. « Alors ? Il est réussi ? » Maître Volet a posé ses clés par terre. « On ouvre », dit-il.",
  acquis: "Tu sais écrire une page entière : sa structure, son apparence, et ce qui la fait répondre.",
  suite: "Dans le palais, quatre cent vingt fenêtres battent au vent. Il en reste une dont personne n'a parlé. Elle est devant toi. Elle a une largeur, elle aussi. Et quelqu'un, dedans, te regarde depuis vingt et un jours. Ne la ferme pas trop fort."
};

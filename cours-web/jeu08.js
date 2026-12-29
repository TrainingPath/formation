var JEU = {
  livre: "La Fenêtre de fil",
  titre: "La tache blanche",
  decor: "metier",
  decorFin: "teinture",
  avant: "Dans la fenêtre 404, à côté de Tison, il y a une ombre immense, avec des ailes. À l'endroit, rien : du blanc sur du blanc. La structure est finie. Place aux couleurs.",
  debut: "La deuxième bobine s'appelle CSS. « Le fil blanc dit ce que c'est, explique la Fileuse. Celui-ci dit à quoi ça ressemble. » Elle défait le nœud, et la pièce sent la peinture et la framboise. Tison regarde ses pattes, toutes pâles. « D'habitude, je suis turquoise, dit-il. Je tiens à le dire. »",
  but: "Teins la page, et cherche celui qui s'y cache.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "« Quelqu'un de blanc, sur un fond sombre, ça se verra ! » dit Tison. Ce n'est pas bête. La Fileuse attend ta règle : à qui elle parle, puis ce qu'il faut changer.",
      demande: "Donne à toute la page un fond de couleur <code>navy</code>.",
      reponses: ["body { background-color: navy; }"],
      faux: [
        { t: "body { color: navy; }", non: "C'est l'encre qui devient sombre. Le fond, lui, reste blanc." },
        { t: "body { background-color: marine; }" },
        { t: "background-color: navy;" },
        { t: ".body { background-color: navy; }", non: "Le point cherche une classe <code>body</code>, et personne ne la porte." }
      ],
      preuve: { lang: "web", dans: ["<style>", "p { color: white; }", "@", "</style>", "<p>Tison</p>"], essai: ["const fonds = [document.body, document.documentElement].map(x => getComputedStyle(x).backgroundColor); console.log(\"Fond de la page : \" + (fonds.includes(\"rgb(0, 0, 128)\") ? \"navy\" : \"blanc\"))"], sortie: "Fond de la page : navy" },
      indices: ["Une règle : un sélecteur, puis des accolades.", "Toute la page, c'est la balise <code>body</code>.", "Entre les accolades : la propriété du fond, deux-points, la couleur, point-virgule."],
      reussite: "La nuit coule le long de la toile, et s'arrête net autour d'un grand carré. Là, la teinture ne prend pas.",
      trouve: "<code>background-color</code> teint le fond, <code>color</code> teint l'encre."
    },
    {
      type: "toucher", code: true,
      recit: "« Et moi ? » Tison ne veut pas que tout le monde soit turquoise. Rien que lui. Ça tombe bien : il porte une étiquette, <code>class=\"tison\"</code>.",
      demande: "Quelle règle ne teint que lui ?",
      montre: ["<style>", "  @", "</style>", "<p class=\"tison\">Tison</p>", "<p>La Fileuse</p>"],
      choix: [
        { t: "p { color: turquoise; }", non: "Tous les paragraphes ! La Fileuse regarde ses pattes, horrifiée." },
        { t: "#tison { color: turquoise; }", non: "Le dièse cherche un <code>id</code>. Tison, lui, porte une classe." },
        { t: ".tison { color: turquoise; }", oui: true },
        { t: "tison { color: turquoise; }", non: "Sans rien devant, on cherche une balise <code>&lt;tison></code>. Elle n'existe pas. Il est vexé." }
      ],
      preuve: { lang: "web", essai: ["$$(\"p\").forEach(e => console.log(e.textContent + \" : \" + (getComputedStyle(e).color === \"rgb(64, 224, 208)\" ? \"turquoise\" : \"noir\")))"], sortie: "Tison : turquoise\nLa Fileuse : noir" },
      indices: ["Son étiquette est une classe.", "Le signe d'une classe est tout petit.", "Un point, juste devant le nom."],
      reussite: "Turquoise, jusqu'au bout de la queue. Il fait trois tours sur lui-même. « Là. On me reconnaît. »",
      trouve: "Un point pour une classe, un dièse pour un <code>id</code>."
    },
    {
      type: "ecrire",
      recit: "Dans le couloir, Loquet badigeonne. Une éclaboussure tombe sur ta feuille : une règle de plus, tout à la fin. Du blanc. Tison se met à couvert.",
      demande: "De quelle couleur est Tison, maintenant ?",
      montre: ["<style>", "  .tison { color: turquoise; }", "  p { color: white; }", "</style>", "<p class=\"tison\">Tison</p>"],
      reponses: ["turquoise"],
      faux: [
        { t: "white", non: "La dernière écrite l'emporte… à force égale. Ici, les deux n'ont pas la même force." },
        { t: "blanc", non: "La dernière écrite l'emporte… à force égale. Ici, les deux n'ont pas la même force." },
        { t: "noir", non: "Deux règles le visent. L'une des deux gagne, forcément." }
      ],
      preuve: { lang: "web", essai: ["console.log(getComputedStyle($(\"p\")).color === \"rgb(64, 224, 208)\" ? \"turquoise\" : \"une autre couleur\")"], sortie: "turquoise" },
      indices: ["Deux règles parlent à Tison. Laquelle est la plus précise ?", "L'une vise tous les paragraphes, l'autre une seule classe.", "La classe bat la balise, même écrite avant."],
      reussite: "L'éclaboussure glisse sur lui comme sur un canard. « Imperméable », dit Tison, modeste.",
      trouve: "Un <code>#id</code> bat une classe, qui bat une balise. À égalité, la dernière gagne."
    },
    {
      type: "toucher", code: true,
      recit: "Reste le carré. Tu lui verses du bleu, du vert, un seau de rouge. Il boit tout, et ressort blanc. « Une règle plus forte que la tienne le protège, dit la Fileuse. »",
      demande: "Laquelle, pour battre ta classe <code>.tache</code> ?",
      montre: ["<style>", "  .tache { background-color: red; }", "  @", "</style>", "<div id=\"lui\" class=\"tache\">la tache</div>"],
      choix: [
        { t: "div { background-color: white; }", non: "Une balise contre une classe : elle perd, même en dernier. Le carré serait rouge." },
        { t: ".lui { background-color: white; }", non: "Personne ne porte cette classe. Le carré serait rouge." },
        { t: "body { background-color: white; }", non: "Celle-là teint la page, derrière lui. Le carré serait rouge." },
        { t: "#lui { background-color: white; }", oui: true }
      ],
      preuve: { lang: "web", essai: ["console.log(\"Le carré : \" + (getComputedStyle($(\".tache\")).backgroundColor === \"rgb(255, 255, 255)\" ? \"blanc\" : \"rouge\"))"], sortie: "Le carré : blanc" },
      indices: ["Balise, classe, id : du moins fort au plus fort.", "Il faut plus fort qu'une classe.", "Regarde l'<code>id</code> du carré, et le signe qui va avec."],
      reussite: "« Un dièse, dit la Fileuse en suivant le fil. Quelqu'un voulait que ça tienne. Longtemps. »",
      trouve: "Le carré blanc a sa propre règle, avec un <code>#id</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« N'insiste pas, dit Tison. Il n'a pas envie, c'est tout. » Il montre le menu, tout en haut : ses liens sont sombres sur du sombre. « Éclaire-lui plutôt la sortie. »",
      demande: "Teins en <code>gold</code> les liens du menu, et aucun autre.",
      montre: ["<nav><a href=\"index.html\">Accueil</a></nav>", "<main><a href=\"phare.html\">Le phare</a></main>"],
      reponses: ["nav a { color: gold; }"],
      faux: [
        { t: "a { color: gold; }", non: "Tous les liens y passent, celui du phare aussi." },
        { t: "nav { color: gold; }", non: "Tu parles au menu. Ses liens ont déjà leur propre couleur : ils n'écoutent pas." },
        { t: "nav, a { color: gold; }", non: "Avec une virgule, c'est l'un <strong>et</strong> l'autre : tous les liens y passent." },
        { t: ".nav a { color: gold; }", non: "<code>nav</code> est une balise, pas une classe : pas de point." }
      ],
      preuve: { lang: "web", dans: ["<style>", "@", "</style>", "<nav><a href=\"index.html\">Accueil</a></nav>", "<main><a href=\"phare.html\">Le phare</a></main>"], essai: ["$$(\"a\").forEach(e => console.log(e.textContent + \" : \" + (getComputedStyle(e).color === \"rgb(255, 215, 0)\" ? \"gold\" : \"inchangé\")))"], sortie: "Accueil : gold\nLe phare : inchangé" },
      indices: ["Il faut viser des liens, mais seulement ceux qui sont <strong>dans</strong> le menu.", "Deux sélecteurs à la suite, du plus grand au plus petit.", "Entre les deux, un espace, et rien d'autre."],
      reussite: "Le menu s'allume comme une rangée de lampes. Le carré blanc glisse d'un pouce vers la lumière. Un tout petit pouce."
    }
  ],
  fin: "« Il a bougé ! » La Fileuse retourne le tissu, et retrouve la vieille couture. Elle lit, lettre à lettre : <code>#lui { color: white; background-color: white; }</code>. Blanc sur blanc. Ce n'est pas un oubli. Un jour, quelqu'un a demandé qu'on ne le voie pas.",
  acquis: "Tu sais choisir à qui parle une règle, et prévoir laquelle gagne.",
  suite: "Cent soixante volets. Tison revient avec la corde du phare. « S'il est carré, on peut le mesurer. Et si on le mesure, on saura s'il passe par la porte. » Il baisse la voix. « Parce que ma caisse à goûters, elle, elle est restée coincée. »"
};

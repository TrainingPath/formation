var JEU = {
  livre: "La Fenêtre de fil",
  titre: "Un seul pot de couleur",
  decor: "teinture",
  decorFin: "metier",
  avant: "Un enfant avait dicté : que les grands ne le voient pas. Puis il a grandi, et n'a plus vu son dragon. Filigrane, lui, n'a jamais bougé de la fenêtre 404.",
  debut: "« Découds cette règle ! dit Tison. Tout le monde le verra, et on n'en parle plus. » La Fileuse approche les ciseaux. Sur la toile, un mot jaillit, si gros que le fil casse : « <em>NON</em> ». Elle repose les ciseaux. « C'est sa couture à lui, dit-elle. On n'y touche pas sans lui demander. »",
  but: "Finis la feuille de style, sans toucher à sa règle.",
  etapes: [
    {
      type: "ordonner",
      recit: "Après une semaine de teinture, la feuille est un tas : une règle ici, une rustine là. « On range, dit la Fileuse. Du plus général au plus particulier. Et les conditions ont le dernier mot. »",
      demande: "Remets les cinq parties de la feuille dans l'ordre.",
      morceaux: ["Les variables, et la remise à zéro", "La typographie", "Les grandes zones de la page", "Les composants : cartes, boutons…", "Les conditions de largeur (@media)"],
      indices: ["On commence par ce qui servira partout.", "Le texte de toute la page passe avant ses zones, et les zones avant les petites pièces.", "Les conditions surchargent le reste : elles doivent être lues en dernier."],
      reussite: "Cinq piles, bien droites. Dans la dernière, toute seule, la vieille règle de Filigrane. À sa place.",
      trouve: "Du général au particulier, et les conditions à la fin."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le bleu nuit est écrit à onze endroits. Pour l'éclaircir, il faudrait recoudre onze fois. « Un seul pot, pour toute la page, dit la Fileuse. Et une étiquette dessus. »",
      demande: "À la racine du document, déclare la variable <code>--nuit</code>, qui vaut <code>navy</code>.",
      reponses: [":root { --nuit: navy; }"],
      faux: [
        { t: ":root { nuit: navy; }", non: "Sans ses deux tirets, <code>nuit</code> passe pour une propriété. Aucune ne s'appelle comme ça." },
        { t: "root { --nuit: navy; }", non: "Sans rien devant, on cherche une balise <code>&lt;root></code>. Le pot n'est arrivé nulle part." },
        { t: "body { --nuit: navy; }", marche: true, non: "Ça marche, mais plus haut que <code>body</code>, personne ne connaît ton pot. Pose-le à la racine." },
        { t: "--nuit: navy;" }
      ],
      preuve: { lang: "web", dans: ["<style>", "@", "body { background-color: var(--nuit); }", ".carte { background-color: white; color: var(--nuit); }", "</style>", "<p class=\"carte\">Tison</p>"], essai: ["const nom = c => c === \"rgb(0, 0, 128)\" ? \"navy\" : \"rien du tout\"; console.log(\"Le fond de la page : \" + nom(getComputedStyle(document.body).backgroundColor))", "console.log(\"L'encre de la carte : \" + nom(getComputedStyle($(\".carte\")).color))"], sortie: "Le fond de la page : navy\nL'encre de la carte : navy" },
      exige: { motif: "^:root", non: "Ça marche, mais plus haut que <code>body</code>, personne ne connaît ton pot. Pose-le à la racine." },
      indices: ["La racine a son propre sélecteur, qui commence par deux-points.", "Le nom d'une variable commence par deux tirets.", "Entre les accolades : le nom, deux-points, la couleur, point-virgule."],
      reussite: "Un seul pot, une étiquette, onze pinceaux. Tison met la patte dedans. « C'était pour vérifier. »",
      trouve: "Une variable se déclare dans <code>:root</code>, avec deux tirets."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Prouve-moi qu'on puise bien dans le pot. » Pendant que tu écris, elle prépare déjà une autre couleur, pour voir si tout suivra.",
      demande: "Donne à <code>.carte</code> un fond pris dans <code>--nuit</code> et une encre prise dans <code>--craie</code>.",
      montre: [":root {", "  --nuit: navy;", "  --craie: white;", "}"],
      reponses: [".carte {\n  background-color: var(--nuit);\n  color: var(--craie);\n}"],
      faux: [
        { t: ".carte {\n  background-color: navy;\n  color: white;\n}", non: "C'est juste… aujourd'hui. Mais on vient de changer le pot, et ta carte n'a rien vu." },
        { t: ".carte {\n  background-color: --nuit;\n  color: --craie;\n}", non: "Tu as écrit le nom du pot. Pour y puiser, il faut <code>var()</code>." },
        { t: ".carte {\n  background-color: var(--craie);\n  color: var(--nuit);\n}", non: "Le fond et l'encre ont échangé leurs pots." }
      ],
      preuve: { lang: "web", dans: ["<style>", ":root { --nuit: navy; --craie: white; }", "@", "</style>", "<p class=\"carte\">Tison</p>"], essai: ["const noms = { \"rgb(0, 0, 128)\": \"navy\", \"rgb(255, 255, 255)\": \"white\", \"rgb(128, 0, 0)\": \"maroon\" }, dire = () => { const s = getComputedStyle($(\".carte\")); return \"fond \" + (noms[s.backgroundColor] || \"vide\") + \", encre \" + (noms[s.color] || \"noire\"); }; console.log(\"La carte : \" + dire())", "document.documentElement.style.setProperty(\"--nuit\", \"maroon\"); console.log(\"On change le pot : \" + dire())"], sortie: "La carte : fond navy, encre white\nOn change le pot : fond maroon, encre white" },
      indices: ["Deux déclarations : le fond, puis l'encre.", "On ne recopie pas la couleur : on va la chercher.", "La fonction s'appelle <code>var</code>, et reçoit le nom du pot, tirets compris."],
      reussite: "Elle verse du rouge sombre dans le pot, et toute la page rougit d'un coup. Onze endroits, un seul geste. Elle remet le bleu.",
      trouve: "<code>var(--nom)</code> va chercher la couleur dans le pot."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« La dernière pièce, dit-elle. Une carte, avec un nom et une phrase. Une pour Tison. Une pour… l'autre. » Elle coud plus lentement que d'habitude.",
      demande: "Le composant <code>.carte</code> : enfants en colonne flexible, 8 pixels entre eux, 16 pixels de <code>padding</code>, fond pris dans <code>--craie</code>.",
      reponses: [".carte {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 16px;\n  background-color: var(--craie);\n}"],
      faux: [
        { t: ".carte {\n  display: flex;\n  gap: 8px;\n  padding: 16px;\n  background-color: var(--craie);\n}", non: "Le nom et la phrase sont côte à côte. Par défaut, un fil est horizontal : change sa direction." },
        { t: ".carte {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  padding: 8px;\n  background-color: var(--craie);\n}", non: "Tu as échangé les deux : 8 entre les enfants, 16 autour." },
        { t: ".carte {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin: 16px;\n  background-color: var(--craie);\n}", non: "L'air est à l'extérieur de la carte. À l'intérieur, tout colle au bord." }
      ],
      preuve: { lang: "web", dans: ["<style>", ":root { --craie: white; }", "* { margin: 0; box-sizing: border-box; }", "body { background-color: navy; }", "@", "</style>", "<article class=\"carte\"><h2>Tison</h2><p>Il est grand.</p></article>"], essai: ["const c = $(\".carte\").getBoundingClientRect(), h = $(\"h2\").getBoundingClientRect(), p = $(\"p\").getBoundingClientRect(); console.log(p.top >= h.bottom ? \"En colonne, avec \" + Math.round(p.top - h.bottom) + \" entre les deux\" : \"Côte à côte\")", "console.log(\"Autour : \" + Math.round(h.left - c.left) + \", fond : \" + (getComputedStyle($(\".carte\")).backgroundColor === \"rgb(255, 255, 255)\" ? \"--craie\" : \"autre chose\"))"], sortie: "En colonne, avec 8 entre les deux\nAutour : 16, fond : --craie" },
      indices: ["Cinq déclarations. Les deux premières tendent le fil, à la verticale.", "Entre les enfants : <code>gap</code>. Autour, dedans : <code>padding</code>.", "La direction est <code>column</code>, et le fond passe par <code>var()</code>."],
      reussite: "Deux cartes. Sur la première : « Tison. Il est grand. » C'est lui qui a dicté. Sur la seconde, elle a cousu un nom, et rien d'autre."
    }
  ],
  fin: "En rangeant la vieille règle, elle trouve une signature, au bout du fil. La sienne. « C'est moi qui l'ai cousu, dit-elle. Un dragon. Grand, gentil, tout blanc. On me l'a dicté, je l'ai fait. Je travaille à l'envers : personne ne m'a jamais dit s'il était réussi. » Tison regarde Filigrane, longtemps. « Il est réussi. »",
  acquis: "Tu sais écrire une feuille de style complète, rangée, avec des variables.",
  suite: "La fenêtre a une charpente et des couleurs. Elle est très belle. Elle est immobile. Deux cent quatre-vingts volets sont fermés. La Fileuse ouvre sa dernière bobine : un fil d'argent, si fin qu'on l'entend mieux qu'on ne le voit. « Celui-là, dit-elle, il répond. »"
};

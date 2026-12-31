var JEU = {
  livre: "La Fenêtre de fil",
  titre: "Le fil qui répond",
  decor: "teinture",
  avant: "Dans la fenêtre 404 attendent Tison et Filigrane, un dragon que seuls les petits peuvent voir. Un enfant l'avait voulu ainsi. La charpente est finie, les couleurs aussi. Reste le fil d'argent.",
  debut: "JavaScript ne se pose pas sur la toile : il court derrière. Et derrière, il y a une petite pièce que les visiteurs ne voient jamais, avec une ardoise au mur. On l'appelle la console. « C'est là qu'on se parle entre nous », dit la Fileuse. Elle appuie sur F12. L'ardoise s'allume.",
  but: "Parle à Filigrane, par la console.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Tison s'éclaircit la gorge. Il a préparé un discours. « Une phrase, dit la Fileuse. Et sans tes yeux de braise : tu vas lui faire peur. »",
      demande: "Écris sur l'ardoise : <strong>Il y a quelqu'un ?</strong>",
      reponses: ["console.log(\"Il y a quelqu'un ?\");"],
      faux: [
        { t: "console.log(Il y a quelqu'un ?);", non: "Sans guillemets, JavaScript cherche une variable <code>Il</code>. Il n'en a jamais entendu parler." },
        { t: "print(\"Il y a quelqu'un ?\");", non: "C'était en Python. Ici, la page croit que tu veux l'imprimer." },
        { t: "alert(\"Il y a quelqu'un ?\");", non: "Une grosse boîte, en pleine figure. On voulait l'ardoise, qui ne dérange personne." },
        { t: "console.log(\"Il y a quelqu'un ?);" }
      ],
      preuve: { lang: "web", sortie: "Il y a quelqu'un ?" },
      indices: ["On demande à la console d'écrire, avec un point entre les deux mots.", "<code>console</code>, puis <code>log</code>, puis des parenthèses.", "Dans les parenthèses, la phrase, entre guillemets doubles : elle contient déjà une apostrophe."],
      reussite: "Rien. Puis, sur la ligne du dessous, sans que personne ait touché à rien, trois lettres : <code>oui</code>.",
      trouve: "La console : une ardoise que les visiteurs ne voient pas."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Quel âge avait ton ami ? » demande Tison. L'ardoise répond : 7. « Et il est parti depuis combien d'années ? » L'ardoise répond : 64. Tison fait le total. Enfin, il le fait faire.",
      demande: "Qu'affiche ce programme ?",
      montre: ["const age = \"7\";", "const annees = 64;", "console.log(age + annees);"],
      reponses: ["764"],
      faux: [
        { t: "71", non: "C'est ce qu'on voudrait. Mais regarde autour du 7 : il y a des guillemets." },
        { t: "age + annees", non: "Sans guillemets, ce sont des variables : la console montre ce qu'elles contiennent." }
      ],
      preuve: { lang: "web" },
      indices: ["Un des deux nombres n'est pas un nombre.", "Quand l'un des deux est un texte, <code>+</code> ne calcule plus.", "Il colle le second au bout du premier."],
      reussite: "« Sept cent soixante-quatre ans ! » crie Tison. « Soixante et onze, corrige la Fileuse. Ton 7 était un texte. » Soixante et onze ans. Où a-t-on déjà lu ce nombre ?",
      trouve: "<code>\"7\" + 64</code> colle, au lieu d'additionner."
    },
    {
      type: "toucher", code: true,
      recit: "Tison prend la craie à son tour. « Et si tu changeais d'ami ? Un mieux. Avec une couronne. » L'ardoise devient toute rouge.",
      demande: "Quelle ligne est refusée ?",
      choix: [
        { t: "let soirs = 0;", non: "Un compteur, fait pour changer. Rien à redire." },
        { t: "const ami = \"lui\";", non: "Celle-là passe très bien. C'est après que ça se gâte." },
        { t: "soirs = soirs + 1;", non: "Un soir de plus. C'est permis : <code>soirs</code> est un <code>let</code>." },
        { t: "ami = \"Tison\";", oui: true }
      ],
      preuve: { lang: "web", sortie: "", exception: "Assignment to constant" },
      indices: ["Deux variables, et deux façons de les déclarer.", "L'une des deux ne peut jamais recevoir une autre valeur.", "<em>Const</em>, comme constant."],
      reussite: "« On ne réassigne pas une <code>const</code> », dit la Fileuse. Dessous, l'ardoise a écrit : <code>désolé</code>. Tison renifle. « Pas grave. Moi non plus, je ne change pas. »",
      trouve: "<code>let</code> peut changer. <code>const</code>, jamais."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Il revient ce soir », écrit l'ardoise, comme tous les soirs. Soixante-quatre ans de soirs. Tison n'ose pas compter. « Demande-lui, toi », dit-il.",
      demande: "Range <code>64</code> dans une constante <code>annees</code>. Affiche le total des soirs, à 365 par an, suivi du mot <strong>soirs</strong>.",
      reponses: ["const annees = 64;\nconsole.log(annees * 365 + \" soirs\");"],
      faux: [
        { t: "const annees = 64;\nconsole.log(\"annees * 365 soirs\");", non: "Entre guillemets, ce n'est plus un calcul : c'est une phrase." },
        { t: "const annees = 64;\nconsole.log(annees * 365 + \"soirs\");", non: "Le nombre et le mot sont collés. Il manque une espace, dans le texte." },
        { t: "console.log(\"23360 soirs\");", marche: true, non: "Tu l'as calculé de tête ? Alors l'ardoise s'ennuie. Pars de <code>annees</code>." },
        { t: "const annees = 64;\nconsole.log(annees * 365 \" soirs\");" }
      ],
      preuve: { lang: "web", sortie: "23360 soirs" },
      exige: { motif: "annees\\s*\\*|\\*\\s*annees", non: "Tu l'as calculé de tête ? Alors l'ardoise s'ennuie. Pars de <code>annees</code>." },
      indices: ["Deux lignes : on range, puis on affiche.", "Multiplier s'écrit avec une étoile.", "Le mot vient se coller derrière le nombre, avec un <code>+</code>. Pense à l'espace, au début du texte."],
      reussite: "Vingt-trois mille trois cent soixante. L'ardoise reste allumée longtemps. Plus personne ne parle. Même Tison."
    }
  ],
  fin: "« Tu n'as jamais pensé à sortir ? » demande-t-il enfin. L'ardoise répond : « <em>Il a dit : reste là, je reviens.</em> » « Et s'il te cherchait ailleurs ? » Un curseur clignote. Il clignote encore. « <em>Pourquoi ailleurs ? Je suis là.</em> »",
  acquis: "Tu sais parler à la console, et ranger des valeurs dans des variables.",
  suite: "Trois cents volets. Dans le couloir, Loquet a une machine toute neuve, à manivelle, qui lit la liste à sa place. Il en est très fier. « Et la 404 ? » demande Maître Volet. « Introuvable, Maître ! » « Elle existe pourtant, dit-il. J'en suis sûr. » Un silence. « Je ne sais plus pourquoi. »"
};

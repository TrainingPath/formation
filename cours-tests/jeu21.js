/* Leçon 21 — « Les Presque », épisode 21, le dernier : les bords, la doublure au bon endroit, ce qu'on ne corrige pas, la question d'abord.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "Ceux qui restent",
  decor: "salle-deux",
  decorFin: "lac-fin",
  avant: "Dimanche, trois inspecteurs sont descendus du bac. La plus âgée porte un ciré jaune. C'est la première ligne du registre : la vraie Preuve, partie il y a douze ans.",
  debut: "Même salle, même table. Elles se sont assises sans se concerter, chacune d'un côté. Le même ciré, le même carnet. « Douze ans, dit la plus vieille. J'avais laissé une lettre. — Elle était mouillée », dit l'autre. Un silence. « Alors, c'est vous qui avez fait mon travail. Voyons cela. »",
  but: "Passe l'inspection.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Demi-tarif au bac, de six à douze ans. Vos fiches essaient huit, neuf et onze ans. C'est gentil. » D'une mallette, elle sort un passeur à elle, qui se trompe d'un cheveu.",
      demande: "Quel âge fallait-il essayer ?",
      montre: ["def demi_tarif(age):", "    return 6 <= age <= 12", "", "def dans_la_mallette(age):", "    return 6 < age <= 12", "", "age = @"],
      choix: [
        { t: "12", non: "Douze ans : tous les deux disent oui. C'est l'autre bord." },
        { t: "9", non: "En plein milieu. Il est très à l'aise, au milieu." },
        { t: "6", oui: true },
        { t: "13", non: "Treize ans : tous les deux disent non." }
      ],
      preuve: { lang: "python", sortie: "pris", dans: ["@", "print(\"pris\" if demi_tarif(age) != dans_la_mallette(age) else \"rien vu\")"] },
      indices: [
        "Compare les deux lignes, signe par signe.",
        "L'une a « plus petit ou égal », l'autre « plus petit ».",
        "Elles ne se séparent qu'à un seul nombre."
      ],
      reussite: "Rouge, dans la mallette. La vieille inspectrice hausse un sourcil. Preuve hausse le même, au même moment. Elles font toutes les deux semblant de ne pas l'avoir vu.",
      trouve: "Toujours au bord : pile dessus, juste avant, juste après."
    },
    {
      type: "toucher", code: true,
      recit: "« À chaque nouvel inscrit, vous m'envoyez un courrier. Je n'en ai jamais reçu. » Tison devient tout petit. Pour vérifier sans écrire vraiment à la grande ville, il faut une doublure.",
      demande: "Quel nom remplacer ?",
      montre: ["# guichet.py", "from courrier import envoyer", "", "def inscrire(nom):", "    envoyer(\"la grande ville\", nom)", "", "# test_guichet.py", "with patch(@) as facteur:", "    guichet.inscrire(\"Rame\")", "    facteur.assert_called_once_with(\"la grande ville\", \"Rame\")"],
      choix: [
        { t: "\"courrier.envoyer\"", non: "Le guichet a déjà pris sa copie du nom. Un vrai courrier partirait, et le facteur n'aurait rien vu." },
        { t: "\"guichet.envoyer\"", oui: true },
        { t: "\"guichet.inscrire\"", non: "Tu remplaces ce que tu veux vérifier. Tison a déjà fait cela, avec un portemanteau." }
      ],
      preuve: { lang: "python", sortie: "un courrier, et rien n'est parti", dans: ["from unittest.mock import patch", "module(\"courrier\", \"def envoyer(ville, nom): print('un vrai courrier est parti')\")", "module(\"guichet\", \"from courrier import envoyer\", \"def inscrire(nom): envoyer('la grande ville', nom)\")", "import guichet", "@", "print(\"un courrier, et rien n'est parti\")"] },
      indices: [
        "Où le nom <code>envoyer</code> est-il utilisé ?",
        "Dans le premier fichier, pas dans celui où il est né.",
        "Le fichier qui appelle, un point, le nom."
      ],
      reussite: "Un courrier, un seul, à chaque fois. « Ils partaient bien, dit l'autre Tison. Mais il ne mettait jamais de timbre. » Tison regarde le plafond avec beaucoup d'intérêt.",
      trouve: "On remplace un nom là où il est utilisé, puis on vérifie que l'appel a eu lieu."
    },
    {
      type: "toucher",
      recit: "Par la fenêtre, le phare. Elle compte, la montre à la main. « Cinq éclats. Partout ailleurs, la nuit trois, on en fait trois. » Là-haut, Fanal ne sait pas qu'on parle de lui.",
      demande: "Que lui répond-on ?",
      choix: [
        { t: "« C'est une erreur. On corrige ce soir. »", non: "Ce soir, la vieille Berthe comptera cinq éclats, et tournera la barre." },
        { t: "« Tiens. Personne ne l'avait remarqué. »", non: "C'est faux, et la fiche est juste là, dans la boîte." },
        { t: "« C'est ce qu'il fait depuis quarante ans. Voici la fiche, et voici qui compte dessus. »", oui: true }
      ],
      indices: [
        "Onze bateaux connaissent ce phare-là, et aucun autre.",
        "On l'a déjà décrit, tel quel.",
        "Et l'on a noté la bizarrerie à part."
      ],
      reussite: "Elle lit la fiche, puis la note en dessous, avec le nom des onze bateaux. « C'est moi qui aurais dû écrire cela », dit-elle. Pour une fois, cela ne ressemble pas à une remarque.",
      trouve: "Un comportement bizarre dont on dépend se décrit et se note. On ne le change pas en passant."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Il en manque une, dit-elle. La plus importante. À quoi reconnaît-on qu'un port est vivant ? » Personne n'a jamais écrit cela. Elle ferme son carnet. « Alors, vous savez par quoi commencer. »",
      demande: "Écris les fiches de <code>port_vivant</code>, qui n'existe pas encore : une seule personne suffit, et sans personne, c'est non.",
      reponses: ["def test_une_personne_suffit():\n    assert port_vivant(1) is True\n\ndef test_sans_personne():\n    assert port_vivant(0) is False", "def test_un_port_vit_tant_que_quelqu_un_reste():\n    assert port_vivant(1)\n    assert not port_vivant(0)"],
      faux: [
        { t: "def port_vivant(habitants):\n    return habitants >= 1", non: "Voilà la réponse. Elle attendait la question. Toi aussi, tu le sais : la question d'abord." },
        { t: "def test_une_personne_suffit():\n    assert port_vivant(1) is True", non: "Et s'il ne reste personne ? Celui qui dit toujours oui passerait." },
        { t: "def test_port():\n    assert port_vivant(100) is True\n    assert port_vivant(0) is False", non: "Cent habitants, c'est loin du bord. Combien en faut-il, au moins ?" }
      ],
      preuve: { lang: "python", sortie: "avant la réponse : rouge\nil suffit d'une personne : vert\nil en faudrait deux : rouge\ntoujours oui : rouge", dans: ["@", "essayer(\"avant la réponse\")", "essayer(\"il suffit d'une personne\", port_vivant=lambda n: n >= 1)", "essayer(\"il en faudrait deux\", port_vivant=lambda n: n >= 2)", "essayer(\"toujours oui\", port_vivant=lambda n: True)"] },
      indices: [
        "Deux fiches : une où c'est oui, une où c'est non.",
        "Le bord : une personne, et zéro.",
        "Elles seront rouges d'abord. C'est normal, tu le sais."
      ],
      reussite: "Rouge d'abord, puisque rien n'existe. Puis quelqu'un écrit la réponse, en tout petit, en bas : <em>au moins un</em>. Verte. Dehors, une fenêtre s'allume. Puis une autre."
    }
  ],
  fin: "La vieille inspectrice éteint sa lampe. « Tout est juste. Et pourtant, la moitié de ces gens ne sont pas… » Elle cherche le mot. « Une lampe verte ne dit pas qu'on est vrai, répond l'autre. Elle dit qu'on a bien répondu. — Alors, qui est vrai, ici ? » Preuve regarde le port. « Ceux qui restent. »",
  acquis: "Tu sais écrire des tests qui servent à quelque chose, et choisir lesquels. C'est la fin du livre.",
  suite: "Elle a signé : « conforme ». Au moment de reprendre le bac, elle a demandé s'il restait une chambre, pour les dimanches. Il y en avait une, rue du Miroir. Ce soir, dans l'eau, toutes les fenêtres sont allumées. Au-dessus aussi. Tison a recompté deux fois."
};

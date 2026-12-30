/* Leçon 10 — « Les Presque », épisode 10 : return_value, side_effect, et patcher là où le nom est utilisé.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "Minuit, encore minuit",
  decor: "port-5",
  decorFin: "lac-nuit",
  avant: "La lettre de Tison a disparu pendant la nuit, et un second Tison a frappé à la porte : poli, propre, généreux. Il ne se rappelle qu'une chose, l'heure où il est né. Minuit.",
  debut: "Tac Balancier a apporté la clé de la grande horloge. « On peut l'arrêter, dit-il. Une seule nuit. » Tant qu'elle dira minuit, il sera minuit sur tout le port, et celui qui travaille à cette heure-là ne pourra pas finir. Tison et l'autre Tison partagent une chaise. L'un des deux dit merci.",
  but: "Arrête minuit, et va voir qui est au bord du lac.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "On s'entraîne d'abord sur une fausse horloge. Un <code>Mock</code> n'a pas d'aiguilles : on lui dicte sa réponse, et il s'y tient.",
      demande: "Que dit-elle, deux fois de suite ?",
      montre: ["from unittest.mock import Mock", "", "horloge = Mock()", "horloge.heure.return_value = 0", "print(horloge.heure())", "print(horloge.heure())"],
      reponses: ["0\n0"],
      faux: [
        { t: "0\n1", non: "Elle ne compte pas. Elle répète ce qu'on lui a dicté." },
        { t: "0", non: "On lui demande l'heure deux fois." },
        { t: "24\n24", non: "Minuit, ici, c'est zéro. Regarde ce qu'on lui a dicté." }
      ],
      preuve: { lang: "python" },
      indices: [
        "<em>Return value</em> : la valeur rendue.",
        "Elle est fixée une fois pour toutes.",
        "Deux appels, deux lignes, la même réponse."
      ],
      reussite: "Zéro heure, et encore zéro heure. Le temps ne passe plus, et l'on peut poser la même question toute la nuit.",
      trouve: "<code>.return_value = …</code> : ce que le mock répondra, à chaque appel."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Et si la grande ville ne répond plus ? On ne va pas couper les câbles pour voir. On demande au mock de tomber en panne, lui, à la demande.",
      demande: "Qu'affiche ce programme ?",
      montre: ["def prochain_bac(gare):", "    try:", "        return gare.prochain()", "    except TimeoutError:", "        return \"on ne sait pas\"", "", "gare = Mock()", "gare.prochain.side_effect = TimeoutError", "print(prochain_bac(gare))"],
      reponses: ["on ne sait pas"],
      faux: [
        { t: "TimeoutError", non: "La gare lève bien l'erreur. Mais <code>prochain_bac</code> l'attend, et la rattrape." },
        { t: "gare.prochain()", non: "L'appel a lieu, et il tombe en panne : c'est ce qu'on lui a demandé." }
      ],
      preuve: { lang: "python", dans: ["from unittest.mock import Mock", "@"] },
      indices: [
        "<em>Side effect</em> : au lieu de répondre, il fait autre chose.",
        "Ici, il lève une erreur.",
        "Et le code sait quoi faire de cette erreur-là."
      ],
      reussite: "Une panne sur commande. « C'est le seul moyen, dit Preuve, de savoir ce qu'on fera le jour où elle sera vraie. »",
      trouve: "<code>.side_effect = Erreur</code> : le mock lève l'erreur. On peut enfin tester la panne."
    },
    {
      type: "toucher", code: true,
      recit: "La tour lit l'heure dans <code>tour.py</code>. Mais l'horloge est fabriquée dans <code>atelier.py</code>. Tac hésite, la clé en l'air. « J'arrête laquelle ? »",
      demande: "Quel nom faut-il remplacer pour que la tour voie minuit ?",
      montre: ["# tour.py", "from atelier import heure", "", "def moment():", "    return \"nuit\" if heure() == 0 else \"jour\"", "", "# test_tour.py", "with patch(@, return_value=0):", "    print(tour.moment())"],
      choix: [
        { t: "\"atelier.heure\"", non: "La tour a déjà emporté sa propre copie du nom. Tu arrêtes l'horloge de l'atelier : la tour continue." },
        { t: "\"tour.moment\"", non: "Tu remplaces ce que tu veux vérifier. On a déjà interrogé un portemanteau, merci." },
        { t: "\"tour.heure\"", oui: true },
        { t: "\"test_tour.heure\"", non: "La fiche n'a pas d'horloge à elle. Où <code>heure()</code> est-elle appelée ?" }
      ],
      preuve: { lang: "python", sortie: "nuit", dans: ["from unittest.mock import patch", "module(\"atelier\", \"def heure(): return 9\")", "module(\"tour\", \"from atelier import heure\", \"def moment():\", \"    return 'nuit' if heure() == 0 else 'jour'\")", "import tour", "@"] },
      indices: [
        "Le mot <code>import</code> donne à <code>tour.py</code> son propre nom.",
        "On remplace là où c'est utilisé, pas là où c'est fabriqué.",
        "Le fichier où <code>heure()</code> est appelée, un point, le nom."
      ],
      reussite: "Tac monte à la tour, pas à l'atelier. « Tout le monde se trompe, la première fois », dit Preuve. Elle a dit cela d'une voix bizarre, comme si elle y avait déjà assisté.",
      trouve: "<code>patch(\"module.nom\")</code> : là où le nom est utilisé, pas là où il est défini."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il est vingt heures, et le lac est vide. C'est à minuit qu'il faut être là. La fausse heure arrive dans la fiche par son paramètre. Il ne reste qu'à lui dicter sa réponse, puis à vérifier.",
      demande: "En deux lignes : fais dire 0 à <code>fausse_heure</code>, puis exige que <code>moment()</code> rende <code>\"nuit\"</code>.",
      montre: ["from unittest.mock import patch", "from tour import moment", "", "@patch(\"tour.heure\")", "def test_a_minuit_il_fait_nuit(fausse_heure):", "    @"],
      reponses: ["fausse_heure.return_value = 0\nassert moment() == \"nuit\""],
      faux: [
        { t: "fausse_heure = 0\nassert moment() == \"nuit\"", non: "Tu as donné ce nom à un simple zéro, et la tour n'en sait rien. Il faut régler <em>ce que rend</em> la doublure." },
        { t: "assert moment() == \"nuit\"\nfausse_heure.return_value = 0", non: "La question est partie avant la réponse. On arrête l'horloge d'abord." },
        { t: "fausse_heure.return_value = 0", non: "L'horloge est arrêtée, et personne n'a rien demandé." },
        { t: "fausse_heure.return_value = 0\nassert fausse_heure() == 0", non: "Tu vérifies que la doublure t'obéit. Elle obéit toujours. C'est <code>moment()</code> qu'on interroge." }
      ],
      preuve: { lang: "python", sortie: "la règle : vert\nune tour qui commence la nuit à une heure : rouge", dans: ["module(\"tour\", \"def heure(): return 20\", \"def vrai(): return 'nuit' if heure() > 21 or heure() < 6 else 'jour'\", \"def presque(): return 'nuit' if heure() > 21 or 0 < heure() < 6 else 'jour'\", \"moment = vrai\")", "import tour", "@", "essayer(\"la règle\", moment=tour.vrai)", "essayer(\"une tour qui commence la nuit à une heure\", moment=tour.presque)"] },
      indices: [
        "Deux temps : dicter la réponse, puis exiger.",
        "Le mot qui dicte s'écrit après le nom du mock, avec un point.",
        "Le même mot que pour l'horloge d'entraînement."
      ],
      reussite: "La grande aiguille tremble, et s'arrête. Minuit. Minuit. Minuit. Sur les quais, plus rien ne bouge. Sauf le lac."
    }
  ],
  fin: "L'eau monte, sans un bruit, sans une vague. Elle prend la forme d'un dos, d'un cou, d'une tête, avec toutes les fenêtres du port allumées dedans. « Vous pleuriez, dit-elle. Ils étaient partis, et vous pleuriez. Alors, je vous les ai refaits. » Elle s'appelle Étale. « Est-ce que je les ai mal faits ? »",
  acquis: "Tu sais figer l'heure, simuler une panne, et patcher au bon endroit.",
  suite: "Preuve baisse la Lampe. Elle a toujours cru que rouge voulait dire : jette-le. « Vos questions arrivent après, dit Étale. Toujours après. Si je les avais eues <em>avant</em>… » Personne ne répond. Alors, tu ramasses une fiche blanche, et tu t'assois au bord de l'eau."
};

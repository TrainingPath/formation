/* Leçon 18 — « Les Presque », épisode 18 : relire le code d'un autre : l'ordre, le ton, les trous des tests.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "Comment le lui dire",
  decor: "port-22",
  decorFin: "salle-preuve",
  avant: "Le port est rangé. Au bout du quai, Preuve s'est penchée sur l'eau, et ne s'y est pas vue. Elle n'a rien dit. Elle a écrit quelque chose dans son carnet. Il va falloir lui parler, et personne ne sait comment.",
  debut: "« On s'exerce d'abord, dit l'autre Tison. Sur quelque chose de plus facile. » Rame, celui des dimanches, a laissé une feuille au guichet : une proposition pour le bac. « Vous me direz », a-t-il écrit en bas. Il y a aussi un petit dessin de bateau. Il tient beaucoup à ce dessin.",
  but: "Apprends à dire une chose difficile sans blesser personne.",
  etapes: [
    {
      type: "ordonner",
      recit: "Tison a sorti un stylo rouge, et déjà entouré le dessin. « Pas ça, dit l'autre Tison. Les espaces et les virgules, la machine s'en charge. Nous, on regarde ce qu'elle ne voit pas. »",
      demande: "Dans quel ordre relit-on ?",
      morceaux: [
        "Est-ce que cela fait bien ce que cela annonce ?",
        "Est-ce que chaque nouveauté a son test ?",
        "Est-ce au bon endroit, sans doublon ?",
        "Le comprendra-t-on encore dans six mois ?"
      ],
      indices: [
        "Si c'est faux, tout le reste importe peu.",
        "Juste après viennent les tests.",
        "La facilité de lecture vient en dernier."
      ],
      reussite: "Quatre questions, et le dessin n'est dans aucune. Tison efface son rond rouge, à regret, avec la langue.",
      trouve: "Relire : la justesse, les tests, la conception, la lisibilité. Jamais les virgules."
    },
    {
      type: "toucher",
      recit: "Première ligne de la feuille : combien d'heures pour traverser, selon le vent. Rame a pensé à tout. Presque. Sur le lac, il y a des jours sans un souffle.",
      demande: "Quelle remarque lui écrire ?",
      montre: ["def duree(distance, vent):", "    return distance / vent"],
      choix: [
        { t: "« C'est faux. Tu n'as pas pensé au calme plat. »", non: "Il devient tout rouge, et il ne sait toujours pas quoi changer. Tu as parlé de lui, pas de son code." },
        { t: "« À revoir. »", non: "Revoir quoi ? Où ? Pourquoi ? Il est parti chercher un dictionnaire." },
        { t: "« Que rend <code>duree(3, 0)</code>, un jour sans vent ? Une fiche de plus le dirait. »", oui: true }
      ],
      preuve: { lang: "python", sortie: "", exception: "ZeroDivisionError", dans: ["@", "duree(3, 0)"] },
      indices: [
        "On parle du code, pas de la personne.",
        "Une question fait chercher. Un verdict fait rougir.",
        "Et l'on propose quelque chose de précis."
      ],
      reussite: "Rame lit la question, se gratte la tête. « Ah oui. Un jour sans vent… » Il s'assoit, et il corrige tout seul. Il n'a même pas rougi.",
      trouve: "Une remarque vise le code, jamais la personne. Une question précise vaut mieux qu'un verdict."
    },
    {
      type: "toucher",
      recit: "Le reste de la feuille. Les valises prennent de la place, désormais. « Commence par les fiches, dit l'autre Tison. Elles racontent ce que le code <em>prétend</em> faire. »",
      demande: "Qu'est-ce qui est nouveau, et que rien ne vérifie ?",
      montre: ["def peut_monter(a_bord, valises=0):", "    return a_bord + valises < 8", "", "def test_bac_vide():", "    assert peut_monter(0) is True", "", "def test_bac_plein():", "    assert peut_monter(8) is False"],
      choix: [
        { t: "Le bac plein", non: "Seconde fiche : huit à bord, on refuse." },
        { t: "Les valises", oui: true },
        { t: "Le bac vide", non: "Première fiche : personne à bord, on accepte." }
      ],
      preuve: { lang: "python", sortie: "un passeur qui oublie les valises : vert", dans: ["@", "essayer(\"un passeur qui oublie les valises\", peut_monter=lambda a_bord, valises=0: a_bord < 8)"] },
      indices: [
        "Cherche un mot du code qui n'est dans aucune fiche.",
        "Il est dans la première ligne.",
        "Un passeur qui l'oublierait serait vert partout."
      ],
      reussite: "Rame les compte, et aucune fiche ne le sait. « Et le dessin est très réussi », ajoute l'autre Tison. C'est vrai. Quand quelque chose est bien, il faut le dire aussi.",
      trouve: "Commencer par lire les tests : leurs trous sont les premières remarques à faire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Il manque une fiche », c'est vrai, et cela n'aide pas beaucoup. Mieux : on la lui propose. Sept personnes à bord, et une valise : c'est complet.",
      demande: "Écris-la pour lui, en entier.",
      montre: ["def peut_monter(a_bord, valises=0):", "    return a_bord + valises < 8", "", "@"],
      reponses: ["def test_une_valise_prend_une_place():\n    assert peut_monter(7, valises=1) is False", "def test_une_valise_prend_une_place():\n    assert peut_monter(7, 1) is False", "def test_une_valise_prend_une_place():\n    assert not peut_monter(7, 1)", "def test_une_valise_prend_une_place():\n    assert peut_monter(7, valises=1) == False"],
      faux: [
        { t: "def test_une_valise_prend_une_place():\n    assert peut_monter(7, valises=1) is True", non: "Sept et une font huit. Le bac est plein : on refuse." },
        { t: "def test_une_valise_prend_une_place():\n    assert peut_monter(8) is False", non: "Il l'a déjà, celle-là. Où est la valise ?" },
        { t: "def test_une_valise_prend_une_place():\n    assert peut_monter(2, valises=1) is True", non: "Vrai, mais un passeur qui oublie les valises dirait oui, lui aussi. Reste au bord." }
      ],
      preuve: { lang: "python", sortie: "Rame : vert\nun passeur qui oublie les valises : rouge", dans: ["@", "rame = peut_monter", "essayer(\"Rame\", peut_monter=rame)", "essayer(\"un passeur qui oublie les valises\", peut_monter=lambda a_bord, valises=0: a_bord < 8)"] },
      indices: [
        "La même forme que ses deux fiches à lui.",
        "Sept à bord, et une valise.",
        "On exige que ce soit non."
      ],
      reussite: "Tu poses la fiche à côté du dessin, sans un mot de plus. Rame la recopie, de sa plus belle écriture. Puis tu te lèves. C'est l'heure. Elle est déjà dans la salle."
    }
  ],
  fin: "Preuve est assise sur l'autre chaise. Elle a posé la lampe sur la table, et l'a tournée vers elle, pour la première fois. « Quand avez-vous dormi, la dernière fois ? » demandes-tu doucement. Elle réfléchit longtemps. « C'est une très bonne question », dit-elle. Et elle sourit. « Posez-moi les autres. »",
  acquis: "Tu sais relire le code de quelqu'un : quoi regarder, dans quel ordre, et comment le dire.",
  suite: "Elle a répondu à tout. Verte, rouge, verte, rouge. À la dernière question, elle a regardé ses mains. « Ah », a-t-elle dit, très poliment. Tison a hurlé. Mais elle est toujours là. « On ne jette pas, dit Étale, sous la fenêtre. On répare. »"
};

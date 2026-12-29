/* Leçon 16 — « La Ville qui mue », épisode 16 : try et except, le bon type d'erreur, raise, la saisie qu'on redemande.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "Des filets partout",
  decor: "tuyaux",
  avant: "Vipérine sait maintenant que la ville est bâtie sur son dos. Cachée au fond des murs, elle pleure. Basalte le golem est venu aider.",
  debut: "La ville sanglote. À chaque hoquet, une tuile tombe, une porte claque, un pont s'incline. Hallebarde déroule un filet entre deux toits, puis un autre, puis dix. « J'en ai toujours avec moi, dit-elle. » Pourquoi ? « Pour rien. » Elle rougit sous son casque.",
  but: "Tends les filets au bon endroit, puis parle à Vipérine.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Premier filet. Vipérine n'est plus là pour lire : c'est Basalte qui s'en charge, d'une voix de tremblement de terre. Une ligne, puis l'autre.",
      demande: "Qu'annonce-t-il ?",
      montre: ["try:", "    print(\"une tuile\")", "    n = int(\"crac\")", "    print(\"un balcon\")", "except ValueError:", "    print(\"attrapée\")", "print(\"suivant\")"],
      reponses: ["une tuile\nattrapée\nsuivant"],
      faux: [
        { t: "une tuile\nun balcon\nsuivant", non: "« crac » n'est pas un nombre : la troisième ligne échoue, et on quitte le <code>try</code> aussitôt." },
        { t: "une tuile\nattrapée\nun balcon\nsuivant", non: "Une fois l'erreur attrapée, on ne revient pas finir le <code>try</code>." },
        { t: "une tuile\nattrapée", non: "Après le filet, le programme continue. C'est tout l'intérêt." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Quelle ligne du <code>try</code> ne peut pas marcher ?",
        "Dès qu'elle échoue, on saute au <code>except</code>.",
        "Ensuite, on continue après le bloc, comme si de rien n'était."
      ],
      reussite: "« SUIVANT », dit Basalte. Le programme est tombé, et il s'est relevé. Tison essaie aussi : il saute du toit, dans le filet. Onze fois.",
      trouve: "Le filet attrape l'erreur, et le programme continue après."
    },
    {
      type: "toucher", code: true,
      recit: "Un filet n'attrape que ce pour quoi il est fait. Ici, on cherche un toit qui n'existe pas dans la liste. Il n'y en a que deux.",
      demande: "Quel filet attrape cette erreur-là ?",
      montre: ["toits = [\"nord\", \"sud\"]", "try:", "    print(toits[5])", "except @:", "    print(\"attrapé\")"],
      choix: [
        { t: "ValueError", non: "Celui-là attrape les conversions ratées. La liste, elle, passe à travers les mailles." },
        { t: "KeyError", non: "Celui-là est pour les clés d'un dictionnaire. Une liste a des numéros." },
        { t: "IndexError", oui: true },
        { t: "ZeroDivisionError", non: "Personne n'a rien divisé." }
      ],
      preuve: { lang: "python", sortie: "attrapé" },
      indices: [
        "Qu'est-ce qui ne va pas : la valeur, ou le numéro de la case ?",
        "En Python, le numéro d'une case s'appelle un indice.",
        "« Index », en anglais."
      ],
      reussite: "La cheminée du quartier 5 tombe pile dedans, rebondit, et reste là, un peu vexée. Hallebarde referme le filet d'un coup sec. Elle fait ça très bien.",
      trouve: "Chaque erreur a son nom, et chaque filet n'en attrape qu'une."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le bourgmestre panique. « Percez-la, qu'on en finisse ! » Hallebarde sort sa vieille page, et lui montre la règle qu'elle vient d'y recopier au propre.",
      demande: "Que se passe-t-il, si on essaie ?",
      montre: ["def percer(nom):", "    if nom:", "        raise ValueError(\"elle a un nom\")", "    print(\"percé\")", "", "try:", "    percer(\"Vipérine\")", "except ValueError as e:", "    print(\"Arrêt :\", e)"],
      reponses: ["Arrêt : elle a un nom"],
      faux: [
        { t: "percé", non: "Le nom n'est pas vide : on entre dans le <code>if</code>, et <code>raise</code> arrête tout." },
        { t: "Arrêt : elle a un nom\npercé", non: "<code>raise</code> quitte la fonction. La ligne d'après n'est jamais lue." },
        { t: "Arrêt : e", non: "<code>e</code> contient le message de l'erreur. C'est lui qu'on affiche." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Un texte qui n'est pas vide compte pour vrai.",
        "<code>raise</code> lance une alarme, et quitte la fonction.",
        "L'alarme porte un message. Le <code>except</code> le range dans <code>e</code>."
      ],
      reussite: "« Arrêt : elle a un nom. » Hallebarde replie la page. « C'est ma règle depuis le début, dit-elle. Il n'y en a jamais eu d'autre. »",
      trouve: "<code>raise</code> lance l'alarme soi-même, avec un message."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à lui parler. On pose la question dans le tuyau : quand ? Elle sanglote, elle répond de travers. Il faut redemander, sans se fâcher, jusqu'au bon nombre.",
      demande: "Redemande jusqu'à obtenir un entier dans <code>jour</code>. À chaque réponse ratée, affiche <strong>Respire</strong>.",
      reponses: ["while True:\n    try:\n        jour = int(input(\"Quand ? \"))\n        break\n    except ValueError:\n        print(\"Respire\")"],
      faux: [
        { t: "try:\n    jour = int(input(\"Quand ? \"))\nexcept ValueError:\n    print(\"Respire\")", non: "Tu ne demandes qu'une fois. Et si elle pleure encore ?" },
        { t: "while True:\n    try:\n        jour = int(input(\"Quand ? \"))\n    except ValueError:\n        print(\"Respire\")", non: "Elle a fini par répondre, et tu continues à demander. Il faut sortir de la boucle." },
        { t: "while True:\n    jour = int(input(\"Quand ? \"))\n    break", non: "Au premier sanglot, tout s'arrête. Il manque le filet." },
        { t: "while True:\n    try:\n        break\n        jour = int(input(\"Quand ? \"))\n    except ValueError:\n        print(\"Respire\")", non: "Tu sors avant d'avoir écouté. Le <code>break</code> vient après la réponse." }
      ],
      preuve: { lang: "python", entree: "laisse-moi\ntrop\n21", dans: ["@", "print(\"Le\", jour, \"mars.\")"], sortie: "Respire\nRespire\nLe 21 mars." },
      indices: [
        "Une boucle qui ne s'arrête pas toute seule, et un filet dedans.",
        "Dans le <code>try</code> : lire, convertir, puis sortir de la boucle.",
        "Dans le <code>except</code> : le mot gentil. Et la boucle recommence."
      ],
      reussite: "« Respire. » Un sanglot. « Respire. » Un autre, plus petit. Et puis une voix minuscule : « Le 21. Je sens que ce sera le 21. » La ville arrête de trembler."
    }
  ],
  fin: "Un bout de nez, un lorgnon embué. « Je ne savais pas, dit Vipérine. J'avais juste mal, loin. » Hallebarde enlève son casque. « Douze monstres percés, c'est ce qu'on raconte. Je n'en ai pas percé un seul. Ils avaient tous un nom. » Elle montre ses filets. « Je les ai portés jusqu'à la mer. »",
  acquis: "Tu sais attraper une erreur, en lancer une, et redemander jusqu'à la bonne réponse.",
  suite: "« Et le Clou, demande Vipérine, qui me l'a mis ? » Le bourgmestre sort de sa poche une très vieille clé. Il existe une lettre. La fondatrice l'a écrite, et personne n'a jamais osé l'ouvrir."
};

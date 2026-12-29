/* Jour 4 — « Le Vol des étoiles », épisode 4 : les priorités, les parenthèses, = et ←, une expression utile.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Le capitaine Verrou",
  decor: "observatoire",
  avant: "Trois nuits, six étoiles disparues. Un rouleau vieux de mille ans s'appelle « Le Vol des étoiles ». Le capitaine Verrou vient mener l'enquête.",
  debut: "Le capitaine Verrou sonne à chaque pas. Mille clés, une par porte du royaume. En arrivant, il a fermé la bibliothèque, la cuisine et le placard à balais. « Un voleur laisse des traces, dit-il. Une trace, ça se calcule. » Dehors, quatre étoiles s'éteignent. Quatre.",
  but: "Donne au capitaine des calculs justes, avant qu'il n'accuse n'importe qui.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le capitaine poste ses gardes : dix devant le dôme, et deux à chacune des cinq portes. Il dicte son calcul d'une traite, sans respirer.",
      demande: "Combien de gardes contient le bocal <code>gardes</code> ?",
      montre: ["gardes ← 10 + 2 * 5"],
      reponses: ["20"],
      faux: [
        { t: "60", non: "Ça, c'est en additionnant d'abord. Or la multiplication passe avant." },
        { t: "17", non: "Tu as tout additionné. L'étoile veut dire « multiplié par »." }
      ],
      preuve: { lang: "pseudo", dans: ["@", "Écrire(gardes)"] },
      indices: [
        "Tout ne se calcule pas de gauche à droite.",
        "<code>*</code> passe avant <code>+</code>.",
        "D'abord <code>2 * 5</code>. Ensuite, les dix du dôme."
      ],
      reussite: "Vingt gardes. « C'est exactement ce que je voulais », dit le capitaine. Dernière l'a vu recompter sur ses doigts.",
      trouve: "<code>*</code> et <code>/</code> passent avant <code>+</code> et <code>-</code>. Les parenthèses passent avant tout."
    },
    {
      type: "toucher", code: true,
      recit: "Il veut contrôler le registre : reste-t-il bien 454 étoiles ? Il veut une réponse, pas un changement. « Que personne ne touche à rien ! » crie-t-il, en touchant à tout.",
      demande: "Choisis la ligne qui pose la question, sans rien changer à <code>ciel</code>.",
      montre: ["ciel ← 454", "@"],
      choix: [
        { t: "juste ← (ciel ← 454)", non: "La deuxième flèche remplirait <code>ciel</code>. Il fallait une question." },
        { t: "juste ← (ciel = 454)", oui: true },
        { t: "ciel ← (juste = 454)", non: "La réponse irait dans <code>ciel</code>, et le nombre d'étoiles serait perdu." },
        { t: "juste = ciel", non: "Rien n'est rangé nulle part, et personne n'a parlé de 454." }
      ],
      preuve: { lang: "pseudo", dans: ["@", "Écrire(\"Le registre dit vrai ? \", juste)", "Écrire(\"Étoiles dans le registre : \", ciel)"], sortie: "Le registre dit vrai ? VRAI\nÉtoiles dans le registre : 454" },
      indices: [
        "Deux signes : l'un range une valeur, l'autre pose une question.",
        "La réponse doit aller dans <code>juste</code>. Et <code>ciel</code> ne doit pas être rempli.",
        "Une flèche vers <code>juste</code>, puis une comparaison avec <code>=</code>."
      ],
      reussite: "VRAI, et le registre n'a pas bougé d'une étoile. Le capitaine note : « registre honnête ». Il a l'air un peu déçu.",
      trouve: "<code>←</code> range une valeur. <code>=</code> pose une question."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le capitaine calcule la taille de l'échelle du voleur. « Il faut bien qu'il monte ! » Tison demande poliment où l'on pose le pied d'une échelle pareille. Personne ne répond.",
      demande: "Que contient <code>echelle</code> ?",
      montre: ["a ← 6", "b ← 4", "echelle ← (a + b) * 3 - a / 2"],
      reponses: ["27"],
      faux: [
        { t: "15", non: "La parenthèse d'abord : c'est la somme entière qu'on multiplie par 3." },
        { t: "12", non: "Seul <code>a</code> est divisé par 2, pas tout ce qui précède." },
        { t: "30", non: "Il reste à retirer <code>a / 2</code>." }
      ],
      preuve: { lang: "pseudo", dans: ["@", "Écrire(echelle)"] },
      indices: [
        "Remplace <code>a</code> et <code>b</code> par leurs valeurs, puis calcule la parenthèse.",
        "Ensuite <code>*</code> et <code>/</code>, chacun de son côté.",
        "Il reste une soustraction : 30 moins la moitié de 6."
      ],
      reussite: "Vingt-sept. « Vingt-sept quoi ? » demande Zénith. Le capitaine réfléchit. « Vingt-sept, répète-t-il. C'est déjà beaucoup. »",
      trouve: "Pas à pas : la parenthèse, puis <code>*</code> et <code>/</code>, puis <code>+</code> et <code>-</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Une, deux, trois, quatre », chantonne Dernière. Seul Tison l'entend. Le capitaine, lui, veut une moyenne. Et il n'a noté que la première nuit et la dernière.",
      demande: "Range dans <code>moyenne</code> la moyenne de <code>premiere</code> et <code>derniere</code>.",
      reponses: ["moyenne ← (premiere + derniere) / 2", "moyenne ← (derniere + premiere) / 2"],
      faux: [
        { t: "moyenne ← premiere + derniere / 2", non: "Sans parenthèses, seule la dernière nuit est partagée en deux." },
        { t: "moyenne ← (premiere + derniere) DIV 2", non: "<code>DIV</code> jette ce qui dépasse. Une moyenne peut avoir une virgule." },
        { t: "moyenne ← (premiere + derniere) * 2", non: "Une moyenne partage. Là, tu doubles." },
        { t: "moyenne ← premiere + derniere", non: "C'est le total des deux. Il reste à le partager." }
      ],
      preuve: { lang: "pseudo", dans: ["premiere ← 1", "POUR derniere DE 4 A 30 PAS 26 FAIRE", "@", "    Écrire(\"Première nuit 1, dernière nuit \", derniere, \" : \", moyenne, \" par nuit\")", "FINPOUR"], sortie: "Première nuit 1, dernière nuit 4 : 2.5 par nuit\nPremière nuit 1, dernière nuit 30 : 15.5 par nuit" },
      indices: [
        "D'abord additionner les deux, ensuite partager.",
        "Pour que l'addition passe en premier, il faut des parenthèses.",
        "Une somme entre parenthèses, puis <code>/ 2</code>."
      ],
      reussite: "Deux étoiles et demie par nuit. « Une demi-étoile ! triomphe le capitaine. Il les casse ! » Zénith ferme les yeux, et respire."
    }
  ],
  fin: "Le capitaine cloue une affiche sur la porte. « COUVRE-FEU. Toute lumière est interdite la nuit, pour ne pas attirer le voleur. » Il souffle lui-même la première bougie. Sa main tremble un peu. « Ce n'est rien, dit-il. Un courant d'air. » Il n'y a pas de courant d'air.",
  acquis: "Tu sais calculer dans le bon ordre, forcer cet ordre avec des parenthèses, et ne plus confondre = et ←.",
  suite: "Sur le toit, quelqu'un a perdu une petite cuillère en argent. Plus loin, une autre. Et encore une autre. Les traces mènent à un nid, énorme et brillant. « Il va falloir poser des questions », dit Zénith. « Et écouter les réponses », ajoute Dernière."
};

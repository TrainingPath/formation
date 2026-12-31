/* Leçon 7 — « Personne au numéro 47 », épisode 7 : les fonctions de texte et de dates, IFNULL, IF.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "Vingt et une nuits",
  decor: "veilleuse-bar",
  decorFin: "veilleuse-tete",
  moteur: "mysql",
  avant: "Quelqu'un est attendu à la couchette 47. Madame Tiède voyage avec une boîte vide, et l'on parle d'un voleur d'œufs, le Gobeur. Dans le fourgon, il y a une valise rouge que personne n'a pesée. Sous une banquette, Tison vient de trouver un vieux billet roussi.",
  base: "CREATE TABLE BILLET (numero INT PRIMARY KEY, acheteur VARCHAR(40), voyageur VARCHAR(40), achat DATE, nuits INT);\nINSERT INTO BILLET VALUES (12, 'Vespasien Boulon', 'Vespasien Boulon', '2027-01-08', 7), (13, 'Vesprée', NULL, '2026-12-25', 21), (14, 'Zéphirine', 'Zéphirine', '2027-01-10', 5);",
  debut: "Wagon-bar, une heure et quart. Oncle Praline offre une tournée de chocolat chaud. Vous êtes trois autour du billet. Le feu a mangé le nom, la date, presque tout. Il ne reste qu'un code, en haut à droite : <code>VES21</code>. Tison lèche la crème de tout le monde.",
  but: "Trouve à qui est ce billet, et jusqu'à quand il est valable.",
  etapes: [
    {
      type: "requete",
      recit: "« Le code, on le fabrique toujours pareil, dit Flâne : les trois premières lettres de l'acheteur, en majuscules, et le nombre de nuits, collé derrière. » Le carnet du guichet a gardé trois ventes.",
      demande: "Montre <code>acheteur</code>, puis son code : trois premières lettres en majuscules, collées à <code>nuits</code>.",
      tables: "BILLET (numero, acheteur, voyageur, achat, nuits)",
      solution: "SELECT acheteur, CONCAT(UPPER(LEFT(acheteur, 3)), nuits) AS code FROM BILLET;",
      faux: [
        { t: "SELECT acheteur, CONCAT(UPPER(acheteur), nuits) AS code FROM BILLET;", non: "Tout le nom y est. On n'en garde que le début : une fonction prend les lettres de gauche." },
        { t: "SELECT acheteur, UPPER(LEFT(acheteur, 3)) AS code FROM BILLET;", non: "Il y a deux VES. Ce sont les nuits qui les départagent : colle-les derrière." },
        { t: "SELECT acheteur, CONCAT(UPPER(RIGHT(acheteur, 3)), nuits) AS code FROM BILLET;", non: "Ce sont les trois dernières lettres. Va voir de l'autre côté." }
      ],
      exige: { motif: "upper\\s*\\(|ucase\\s*\\(", non: "Le code est en majuscules : pour le registre c'est pareil, pour la machine à billets, non." },
      indices: [
        "Une fonction peut en contenir une autre, comme des poupées.",
        "Au milieu : les lettres de gauche. Autour : tout en majuscules.",
        "Et tout autour, celle qui colle, avec les nuits en second."
      ],
      reussite: "VES21, c'est Vesprée. Vespasien Boulon, lui, c'est VES7. Vous cherchez Vesprée dans la liste des passagers. Personne à bord ne s'appelle comme cela.",
      trouve: "Les fonctions s'emboîtent : <code>UPPER(LEFT(nom, 3))</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Donc, une certaine Vesprée est venue au guichet, un jour. Quand ? « On était à la veille de quelque chose », dit Flâne, très vague. Nous sommes dans la nuit du 15 janvier 2027.",
      demande: "Combien de nuits se sont écoulées depuis l'achat ?",
      montre: ["SELECT DATEDIFF(@) AS passees", "FROM BILLET", "WHERE acheteur = 'Vesprée';"],
      choix: [
        { t: "achat, CURDATE()", non: "Moins vingt et une ! La fonction fait la première date moins la seconde." },
        { t: "CURDATE(), achat", oui: true },
        { t: "achat, nuits", non: "<code>nuits</code> n'est pas une date : la fonction ne sait qu'en faire." },
        { t: "CURDATE() - achat", non: "Un écart se calcule entre deux dates, séparées par une virgule." }
      ],
      preuve: { lang: "mysql" },
      indices: [
        "Deux dates : celle d'aujourd'hui, et celle de l'achat.",
        "La plus récente d'abord, pour un écart positif.",
        "Une fonction sans argument donne la date du jour."
      ],
      reussite: "Vingt et une. Tout juste. « Un billet acheté il y a vingt et une nuits, pour un voyage de vingt et une nuits », répète Oncle Praline. Dans sa main, un caramel s'est écrasé.",
      trouve: "<code>DATEDIFF(fin, début)</code> : l'écart en jours. <code>CURDATE()</code> : aujourd'hui."
    },
    {
      type: "requete",
      recit: "Agrafe entre, voit le billet, et devient toute blanche. « C'est un vieux papier. Il n'est plus valable. » Tison le lui reprend des mains. « Ça se calcule », dit-il.",
      demande: "Calcule <code>achat</code> plus <code>nuits</code> jours, pour <code>Vesprée</code>, et montre la date sous la forme <code>31/12/2026</code>.",
      tables: "BILLET (numero, acheteur, voyageur, achat, nuits)",
      solution: "SELECT DATE_FORMAT(DATE_ADD(achat, INTERVAL nuits DAY), '%d/%m/%Y') AS valable FROM BILLET WHERE acheteur = 'Vesprée';",
      faux: [
        { t: "SELECT DATE_ADD(achat, INTERVAL nuits DAY) AS valable FROM BILLET WHERE acheteur = 'Vesprée';", non: "La date est juste, mais à l'envers pour nous. Habille-la : jour, mois, année." },
        { t: "SELECT DATE_FORMAT(achat, '%d/%m/%Y') AS valable FROM BILLET WHERE acheteur = 'Vesprée';", non: "Ça, c'est le jour de l'achat. Ajoute-lui d'abord les nuits." },
        { t: "SELECT DATE_FORMAT(DATE_ADD(achat, INTERVAL nuits DAY), '%d/%m/%y') AS valable FROM BILLET WHERE acheteur = 'Vesprée';", non: "Il ne reste que deux chiffres à l'année. Une majuscule en donne quatre." },
        { t: "SELECT achat + nuits AS valable FROM BILLET WHERE acheteur = 'Vesprée';", non: "Le <code>+</code> a pris la date pour un grand nombre. Pour ajouter des jours, il y a une fonction." }
      ],
      indices: [
        "Deux fonctions emboîtées : l'une ajoute, l'autre habille.",
        "Pour ajouter : la date, une virgule, puis <code>INTERVAL</code>, combien, et de quoi.",
        "Pour habiller : <code>%d</code> le jour, <code>%m</code> le mois, <code>%Y</code> l'année."
      ],
      reussite: "15/01/2027. C'est cette nuit. Jusqu'à l'aube. « Il est encore bon », dit Tison. Agrafe ne répond pas. Elle regarde Oncle Praline, puis toi, puis le plafond.",
      trouve: "<code>DATE_ADD(d, INTERVAL n DAY)</code> ajoute des jours, <code>DATE_FORMAT(d, '%d/%m/%Y')</code> habille la date."
    },
    {
      type: "requete",
      recit: "Reste la dernière case : le nom du voyageur. Car on peut acheter un billet pour quelqu'un d'autre. Sur le carnet, à cet endroit-là, chez Vesprée, il n'y a rien.",
      demande: "Montre <code>acheteur</code>, puis <code>voyageur</code> (ou <code>sans nom</code> s'il est vide), puis <code>long</code> si <code>nuits</code> dépasse 20, <code>court</code> sinon.",
      tables: "BILLET (numero, acheteur, voyageur, achat, nuits)",
      solution: "SELECT acheteur, IFNULL(voyageur, 'sans nom') AS pour, IF(nuits > 20, 'long', 'court') AS trajet FROM BILLET;",
      faux: [
        { t: "SELECT acheteur, voyageur AS pour, IF(nuits > 20, 'long', 'court') AS trajet FROM BILLET;", non: "Il reste un vide. Une fonction donne une valeur de secours quand il n'y a rien." },
        { t: "SELECT acheteur, IFNULL(voyageur, 'sans nom') AS pour, IF(nuits > 20, 'court', 'long') AS trajet FROM BILLET;", non: "Tu as croisé les réponses : d'abord si c'est vrai, ensuite si c'est faux." },
        { t: "SELECT acheteur, IFNULL(voyageur, 'sans nom') AS pour, nuits > 20 AS trajet FROM BILLET;", non: "MySQL répond 0 ou 1. Nous, on veut un mot." }
      ],
      indices: [
        "Trois colonnes, dont deux fabriquées.",
        "Pour la deuxième : ce qu'on espère, puis ce qu'on met à la place.",
        "Pour la troisième : une condition, la réponse si oui, la réponse si non."
      ],
      reussite: "Vesprée ; sans nom ; long. « Vesprée ? dit Flâne en débarrassant les tasses. Mais vous la connaissez. Elle est devant. » Et elle montre la fenêtre."
    }
  ],
  fin: "Dehors, dans la fumée et les étoiles, une grande aile couleur de cuivre bat la nuit, régulière comme une respiration. La dragonne. Celle qui tire le train. Il y a vingt et une nuits, elle est venue au guichet, et elle a acheté un billet pour quelqu'un qui n'avait pas de nom.",
  acquis: "Tu sais découper, coller, habiller du texte et des dates, et remplir un vide.",
  suite: "« Vingt et une nuits », murmure encore Oncle Praline. Il se lève. Il oublie son sachet, et cela ne lui arrive jamais. Tison le regarde partir, très inquiet pour lui. « Il n'a même pas fini son chocolat. »"
};

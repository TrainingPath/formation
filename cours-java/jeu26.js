/* Leçon 26 — « Le Golem », épisode 26 : matches, l'antislash doublé, Pattern et Matcher, replaceAll.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Le murmure de la montagne",
  decor: "coeur",
  avant: "Tout est prêt pour le départ des dragons. Mais cette nuit, la main géante s'est mise à parler, et personne ne la comprend.",
  debut: "Au fond du bras, la lumière bat plus vite. La voix sort de partout : « x7 BRA-12 hmmm 4 BRA-12 vvv… » Basalte colle son front au mur. « Elle récite. Toujours la même chose. Mais elle a mille ans de gravier dans la gorge. » Inutile de chercher des mots. Il faut chercher une forme.",
  but: "Reconnais la forme des vrais messages, et lis ce que la main essaie de dire.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Trois grandes lettres, un tiret, deux chiffres : cette forme-là revient sans cesse. Ardoise grave un motif pour l'attraper, et l'essaie sur trois bruits.",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["String forme = \"[A-Z]{3}-[0-9]{2}\";", "System.out.println(\"BRA-12\".matches(forme));", "System.out.println(\"BRA-123\".matches(forme));", "System.out.println(\"hmm-12\".matches(forme));"],
      reponses: ["true\nfalse\nfalse"],
      faux: [
        { t: "true\ntrue\nfalse", non: "Il y a un chiffre de trop, et <code>matches</code> veut que le texte <strong>entier</strong> suive le motif." },
        { t: "true\nfalse\ntrue", non: "<code>[A-Z]</code>, ce sont les majuscules. <code>hmm</code> n'en a aucune." },
        { t: "false\nfalse\nfalse", non: "Compte : trois majuscules, un tiret, deux chiffres. Le premier y est tout à fait." }
      ],
      preuve: { lang: "java" },
      indices: [
        "Lis le motif morceau par morceau : <code>[A-Z]{3}</code>, puis <code>-</code>, puis <code>[0-9]{2}</code>.",
        "<code>{2}</code> veut dire exactement deux. Pas trois.",
        "Un seul des trois bruits suit le motif d'un bout à l'autre."
      ],
      reussite: "« BRA-12. Bras, douzième étagère », traduit Ardoise. Tout en haut, une tablette tremble toute seule, comme une assiette qu'on aurait frôlée.",
      trouve: "<code>matches</code> compare le texte entier au motif."
    },
    {
      type: "toucher", code: true,
      recit: "La tablette est noircie des deux côtés, dans une écriture minuscule. « Elle radote », soupire Tison. Des dates, surtout. Il faut repérer les années, et elles seules.",
      demande: "Quel motif reconnaît une année : quatre chiffres, et rien d'autre ?",
      montre: ["System.out.println(\"1223\".matches(@));"],
      choix: [
        { t: "\"\\d{4}\"", non: "Pour Java, un antislash tout seul annonce un caractère spécial. <code>\\d</code> n'en est pas un : il refuse." },
        { t: "\"d{4}\"", non: "Sans antislash, <code>d</code> est une simple lettre. Ce motif reconnaît « dddd »." },
        { t: "\"\\\\d{4}\"", oui: true },
        { t: "\"\\\\d\"", non: "Un seul chiffre. Une année en a quatre." }
      ],
      preuve: { lang: "java", sortie: "true" },
      indices: [
        "Un chiffre s'écrit <code>\\d</code> dans le langage des motifs.",
        "Dans un texte Java, l'antislash doit lui-même être précédé d'un antislash.",
        "Il faut donc en voir deux, puis un <code>d</code>, puis <code>{4}</code>."
      ],
      reussite: "1223. 1223. 1223. La même année, partout. Et pas une seule 1224. Basalte passe la main sur la tablette. « Elle n'a jamais vu le jour d'après », dit-il.",
      trouve: "<code>\\d</code> s'écrit <code>\"\\\\d\"</code> dans un texte Java."
    },
    {
      type: "ordonner", code: true,
      recit: "Sous les dates, autre chose. Des mots en grandes lettres, éparpillés dans le bruit. Il faut un œil qui glisse d'un bout à l'autre et s'arrête à chaque trouvaille.",
      demande: "Remets ces cinq lignes en ordre : elles affichent les mots en majuscules.",
      montre: ["// murmure : x7 PUIS hmm 4 vvv PARTIR zz", "@"],
      morceaux: ["Pattern forme = Pattern.compile(\"[A-Z]{2,}\");", "Matcher oeil = forme.matcher(murmure);", "while (oeil.find()) {", "    System.out.println(oeil.group());", "}"],
      preuve: { lang: "java", sortie: "PUIS\nPARTIR", dans: ["import java.util.regex.*; class Essai { public static void main(String[] args) { String murmure = \"x7 PUIS hmm 4 vvv PARTIR zz\";", "@", "} }"] },
      indices: [
        "D'abord le motif. Ensuite, l'œil qui le cherche dans le texte.",
        "On avance tant qu'on trouve, et on lit à chaque arrêt.",
        "<code>Pattern</code>, <code>Matcher</code>, <code>while</code>, <code>group()</code>, l'accolade."
      ],
      reussite: "« PUIS. PARTIR. » Tison arrête de respirer. « Puis partir ? Partir où ? » Basalte pose la main à plat sur le mur, et le mur, sous sa paume, est tiède.",
      trouve: "Dans le murmure, deux mots : PUIS et PARTIR."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La voix reprend, plus lente, comme si elle avait compris qu'on l'écoutait. Cette fois, il n'y a presque plus de bruit : des chiffres, tombés au milieu des mots.",
      demande: "Crée <code>phrase</code>, un texte : <code>murmure</code>, où chaque chiffre est remplacé par un texte vide.",
      montre: ["// murmure : S3ERR7EZ-LES BI5EN, …", "@", "System.out.println(phrase);"],
      reponses: ["String phrase = murmure.replaceAll(\"[0-9]\", \"\");", "String phrase = murmure.replaceAll(\"\\\\d\", \"\");", "String phrase = murmure.replaceAll(\"[0-9]+\", \"\");", "String phrase = murmure.replaceAll(\"\\\\d+\", \"\");"],
      faux: [
        { t: "murmure.replaceAll(\"[0-9]\", \"\");", non: "Le texte nettoyé est perdu aussitôt : une <code>String</code> ne change pas. Range-le dans <code>phrase</code>." },
        { t: "String phrase = murmure.replaceAll(\"[0-9]\", \" \");", non: "Tu mets un blanc à la place de chaque chiffre. « S ERR EZ » : les mots restent troués." },
        { t: "String phrase = murmure.replaceAll(\"\\d\", \"\");", non: "Un seul antislash : Java refuse. Double-le." },
        { t: "String phrase = murmure.replaceAll(\"[A-Z]\", \"\");", non: "Tu effaces les mots, et tu gardes le bruit." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "SERREZ-LES BIEN, PUIS LAISSEZ-LES PARTIR", dans: ["String murmure = \"S3ERR7EZ-LES BI5EN, PUI2S LAIS8SEZ-LES PAR9TIR\";", "@"] },
      indices: [
        "Une méthode des textes remplace tout ce qui suit un motif.",
        "<code>replaceAll</code> reçoit deux textes : le motif, et ce qu'on met à la place.",
        "Le motif d'un chiffre, une virgule, puis deux guillemets collés. Et on range le résultat."
      ],
      reussite: "Basalte ferme les yeux. « Le rocher, dit-il. Il était cassé, au ras du N. » La phrase était écrite à l'envers : sa fin venait en premier. C'est elle qui est tombée."
    }
  ],
  fin: "Serrez-les bien. Comme on serre quelqu'un contre soi, un soir d'hiver. Ce n'était pas une menace : c'était de la tendresse, et la pierre l'a prise au mot. Elle serre. Elle arrive au bout. Il manque la suite. Alors, elle recommence du début. Onze fois.",
  acquis: "Tu sais décrire une forme, la chercher dans un long texte, et nettoyer ce qui la cache.",
  suite: "« Il suffit de lui rendre la fin de sa phrase ! » Tison est déjà debout. Au centre de la salle, l'ordre est gravé dans un cristal qui bat comme un cœur. Basalte y pose le burin, et frappe. Rien. Pas une égratignure. « C'est une <code>String</code> », dit Éclat."
};

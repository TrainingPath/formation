/* Leçon 1 — « Le Golem », épisode 1 : assembler un programme, trouver l'erreur, prévoir l'affichage, faire parler.
   La page n'exécute pas de Java : _verify_jeu.js compile et lance chaque programme, « preuve » dit comment.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "La voix de pierre",
  decor: "grotte",
  debut: "Sous la montagne de Valbraise, un pont mène à la vallée des dragons. Un golem le barre : Basalte, sculpté par des magiciens, haut comme une tour, muet depuis mille ans. Derrière toi, la galerie s'effondre. Impossible de reculer. Tison, ton petit dragon, éclaire la plaque à ses pieds : « Il laissera passer qui lui rendra la voix. Il n'obéit qu'au Java. »",
  but: "Rends la parole à Basalte, puis fais-lui dire le mot qui ouvre le pont.",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "Le cœur du golem est un programme, gravé sur cinq plaques. Le temps les a fait tomber dans la poussière. Tison souffle dessus, éternue, et fait roussir la première.",
      demande: "Repose les cinq plaques dans l'ordre, de haut en bas.",
      morceaux: [
        "public class Basalte {",
        "    public static void main(String[] args) {",
        "        System.out.println(\"Qui me réveille ?\");",
        "    }",
        "}"
      ],
      preuve: { lang: "java", sortie: "Qui me réveille ?" },
      indices: [
        "Tout ce qui s'ouvre se referme : compte les accolades.",
        "En Java, la classe contient la méthode <code>main</code>, et <code>main</code> contient les instructions.",
        "De haut en bas : la classe, <code>main</code>, l'affichage, puis les deux accolades qui ferment."
      ],
      reussite: "Un grondement monte du sol. Deux yeux s'allument, couleur de lave, et une voix de caverne roule sous la voûte : « Qui me réveille ? » Tison se cache derrière ta jambe.",
      trouve: "Basalte dit ce que son programme affiche. Rien de plus."
    },
    {
      type: "toucher", code: true,
      recit: "Une main grise surgit de l'ombre, effleure la pierre, et disparaît. Basalte ouvre la bouche. Plus un son. Quelqu'un vient d'abîmer son programme.",
      demande: "Une ligne empêche ce programme de compiler. Touche-la.",
      choix: [
        { t: "public class Basalte {", non: "Une classe, un nom, une accolade qui s'ouvre : cette ligne est saine." },
        { t: "    public static void main(String[] args) {", non: "C'est bien <code>main</code>, tout en minuscules, et son accolade est là. Cette ligne est saine." },
        { t: "        System.out.print(\"Le pont \");", non: "<code>print</code> existe : il affiche sans passer à la ligne. Rien à redire." },
        { t: "        system.out.println(\"dort encore.\");", oui: true },
        { t: "        System.out.println(\"Il attend un mot.\");", non: "Majuscule, guillemets, point-virgule : tout y est." },
        { t: "    }", non: "Cette accolade ferme <code>main</code>. Elle est à sa place." },
        { t: "}", non: "Cette accolade ferme la classe. Elle est à sa place." }
      ],
      preuve: { lang: "java", refuse: true },
      indices: [
        "Compare entre elles les lignes qui se ressemblent.",
        "Java est sensible à la casse : une majuscule oubliée suffit à tout bloquer.",
        "Regarde la première lettre de chaque ligne qui affiche quelque chose."
      ],
      reussite: "Un petit <code>s</code> à la place d'un grand, et le golem se tait. Pour Java, <code>system</code> et <code>System</code> n'ont rien à voir.",
      trouve: "La ligne abîmée : <code>system.out.println(\"dort encore.\");</code>"
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tison te tend un burin presque aussi grand que lui. Basalte attend, la bouche ouverte. Dans le noir, les pas de la Main grise s'éloignent.",
      demande: "Regrave la ligne abîmée, sans faute cette fois. Elle est dans ton carnet.",
      reponses: ["System.out.println(\"dort encore.\");"],
      faux: [
        { t: "system.out.println(\"dort encore.\");" },
        { t: "System.out.println(\"dort encore.\")" },
        { t: "System.out.print(\"dort encore.\");", non: "<code>print</code> resterait sur la même ligne. C'était <code>println</code>, avec <code>ln</code>." }
      ],
      preuve: {
        lang: "java", sortie: "Le pont dort encore.\nIl attend un mot.",
        dans: ["public class Basalte {", "    public static void main(String[] args) {", "        System.out.print(\"Le pont \");", "@", "        System.out.println(\"Il attend un mot.\");", "    }", "}"]
      },
      indices: [
        "Une seule lettre est à changer.",
        "<code>System</code> commence par une majuscule.",
        "Garde tout le reste tel quel, jusqu'au point-virgule."
      ],
      reussite: "La pierre vibre. « Le pont dort encore. Il attend un mot. » Un mot ! Mais lequel ? Basalte fronce ce qui lui sert de sourcils.",
      trouve: "Le pont attend un mot."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Au fond de sa mémoire, il lui reste une vieille formule, gravée en plein sur son torse. Attention : un mot de travers, et le pont s'écroule.",
      demande: "Que dira Basalte, exactement, quand ce programme s'exécutera ? Écris-le ligne par ligne.",
      montre: [
        "public class Formule {",
        "    public static void main(String[] args) {",
        "        System.out.print(\"Ni cri, \");",
        "        System.out.println(\"ni clé.\");",
        "        // System.out.println(\"Le mot est CHUTE.\");",
        "        System.out.println(\"Le mot est ENVOL.\");",
        "    }",
        "}"
      ],
      reponses: ["Ni cri, ni clé.\nLe mot est ENVOL."],
      faux: [
        { t: "Ni cri,\nni clé.\nLe mot est ENVOL.", non: "<code>print</code> reste sur la même ligne : la suite vient s'y coller." },
        { t: "Ni cri, ni clé.\nLe mot est CHUTE.\nLe mot est ENVOL.", non: "Une ligne qui commence par <code>//</code> est un commentaire : Java ne la lit pas." },
        { t: "Ni cri, ni clé. Le mot est ENVOL." }
      ],
      preuve: { lang: "java" },
      indices: [
        "Suis le programme de haut en bas, une instruction à la fois.",
        "<code>print</code> garde le curseur sur la ligne, <code>println</code> passe à la suivante.",
        "La ligne qui commence par <code>//</code> est un commentaire : elle n'affiche rien."
      ],
      reussite: "Mot pour mot. Et la ligne en commentaire ? Un piège : quelqu'un voulait te faire crier CHUTE au-dessus du vide.",
      trouve: "Le mot qui ouvre le pont : ENVOL."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le sol tremble. La galerie s'effondre juste derrière toi. Basalte se penche, une oreille de roche tout près de ta bouche. C'est maintenant.",
      demande: "Écris l'instruction qui lui fait dire le mot trouvé, tout seul, puis passer à la ligne.",
      reponses: ["System.out.println(\"ENVOL\");"],
      faux: [
        { t: "System.out.println(ENVOL);" },
        { t: "System.out.println(\"ENVOL\")" },
        { t: "System.out.print(\"ENVOL\");", non: "Il le dirait, mais sans passer à la ligne.", marche: true },
        { t: "System.out.println(\"CHUTE\");", non: "Surtout pas celui-là ! Relis ton carnet." }
      ],
      preuve: { lang: "java", sortie: "ENVOL", dans: ["public class Pont {", "    public static void main(String[] args) {", "@", "    }", "}"] },
      indices: [
        "Ton carnet te donne le mot. Pour le dire, il faut une instruction d'affichage.",
        "Un texte se met entre guillemets, et une instruction finit toujours par le même signe.",
        "Elle commence par <code>System.out.</code>, et son nom finit par <code>ln</code>."
      ],
      reussite: "« ENVOL ! » Le mot roule, rebondit, réveille toute la montagne."
    }
  ],
  fin: "Une à une, les dalles se soulèvent, et le pont se déplie dans la lumière. De l'autre côté, une vallée entière de dragons endormis. Basalte s'écarte, puis pose un doigt sur ton épaule. Un doigt grand comme une porte, étonnamment léger.",
  acquis: "Tu sais assembler un programme, trouver une erreur, prévoir ce qu'il affiche, et le faire parler.",
  suite: "« On m'a volé autre chose que la voix, gronde-t-il. Je ne sais plus mon âge. Ni combien de dragons je gardais. On m'a pris la mémoire. » Ses tempes sont creusées de casiers vides, qui attendent qu'on y range quelque chose."
};

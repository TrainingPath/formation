/* Leçon 5 — « Le Golem », épisode 5 : suivre une cascade de conditions, comparer du texte, écrire un if.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Que si",
  decor: "grotte",
  avant: "Sous le troisième pic, il y a des braises pour tout le monde. Un golem rouge est assis dessus : Grès. Il ne laisse passer « que si ».",
  debut: "Grès n'est pas méchant. Il est exact. Son programme est gravé sur son ventre, et il le suit à la lettre. À ses pieds, des casques, des échelles, un parapluie : tous ceux qui ont cru qu'on pouvait discuter. « Approchez, dit-il. Je répondrai selon le cas. »",
  but: "Passe devant Grès, et rapporte les braises.",
  etapes: [
    {
      type: "toucher",
      recit: "Tison s'avance et gonfle le torse. Grès pose un doigt sur sa tête, mesure sa chaleur : 45. Puis il se penche sur son propre ventre, et lit.",
      demande: "Que va répondre Grès ?",
      montre: ["int chaleur = 45;", "if (chaleur > 100) {", "    System.out.println(\"Trop chaud. Dehors.\");", "} else if (chaleur > 40) {", "    System.out.println(\"Une seule braise.\");", "} else if (chaleur > 10) {", "    System.out.println(\"Un panier plein.\");", "} else {", "    System.out.println(\"Entrez, petit.\");", "}"],
      choix: [
        { t: "Trop chaud. Dehors.", non: "45 n'est pas au-dessus de 100 : ce premier test est faux, il passe au suivant." },
        { t: "Un panier plein.", non: "45 dépasse aussi 10, c'est vrai. Mais un test placé plus haut a déjà répondu." },
        { t: "Une seule braise.", oui: true },
        { t: "Entrez, petit.", non: "Le dernier <code>else</code> ne sert que si tous les tests ont échoué." }
      ],
      preuve: { lang: "java" },
      indices: [
        "Prends les questions de haut en bas, l'une après l'autre.",
        "Dès qu'une réponse est vraie, le reste n'existe plus.",
        "45 est-il au-dessus de 100 ? Non. Au-dessus de 40 ?"
      ],
      reussite: "« Une seule braise. » Tison est vexé : il se croyait brûlant. Une braise, pour trois cent quarante dragons. Il va falloir trouver mieux.",
      trouve: "Grès s'arrête au premier test vrai. Les suivants ne comptent plus."
    },
    {
      type: "toucher", code: true,
      recit: "« Avez-vous le droit d'entrer ? » demande Grès. Tu réponds : « oui ». « Non », dit-il. Tu répètes. « Non. » Pourtant, son programme a l'air de vouloir dire l'inverse.",
      demande: "Tu dis « oui », et il refuse. Touche la ligne qui se trompe.",
      choix: [
        { t: "String mot = oreille.next();", non: "Elle lit ta réponse, sans la changer : <code>mot</code> contient bien « oui »." },
        { t: "if (mot == \"oui\") {", oui: true },
        { t: "    System.out.println(\"Passez.\");", non: "Cette ligne ne demande qu'à servir. Quelque chose l'empêche d'être atteinte." },
        { t: "} else {", non: "« Sinon » : elle fait son travail quand la condition est fausse. La question est : pourquoi est-elle fausse ?" },
        { t: "    System.out.println(\"Non.\");", non: "Il ne fait que dire ce qu'on lui a fait décider plus haut." },
        { t: "}", non: "Elle ferme le bloc, à sa place." }
      ],
      preuve: { lang: "java", entree: "oui\n", sortie: "Non.", dans: ["Scanner oreille = new Scanner(System.in);", "@"] },
      indices: [
        "Le texte est le bon. C'est la façon de le comparer qui ne l'est pas.",
        "Deux objets peuvent dire la même chose sans être le même objet.",
        "Pour du texte, <code>==</code> ne regarde pas le contenu."
      ],
      reussite: "<code>==</code> demande si c'est le même objet, pas le même texte. Grès comprend qu'il dit non à tout le monde depuis mille ans. Il s'assoit.",
      trouve: "Deux textes se comparent avec <code>equals</code>, jamais avec <code>==</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Regrave-moi », dit Grès. C'est la première fois qu'il demande quelque chose. Il te tend un burin, offre son ventre, et regarde ailleurs, gêné.",
      demande: "Récris la ligne du <code>if</code>, pour comparer <code>mot</code> au texte \"oui\" comme il faut.",
      montre: ["String mot = oreille.next();", "@", "    System.out.println(\"Passez.\");", "} else {", "    System.out.println(\"Non.\");", "}"],
      reponses: ["if (mot.equals(\"oui\")) {", "if (\"oui\".equals(mot)) {", "if (mot.equalsIgnoreCase(\"oui\")) {"],
      faux: [
        { t: "if (mot == \"oui\") {", non: "C'est la ligne qu'il portait déjà. Le contenu se compare avec une méthode." },
        { t: "if (mot = \"oui\") {", non: "Un seul <code>=</code> range une valeur. Java refuse d'en faire une question." },
        { t: "if mot.equals(\"oui\") {", non: "La condition entière se met entre parenthèses, même quand elle en contient déjà." },
        { t: "if (mot.equals(oui)) {", non: "Sans guillemets, <code>oui</code> serait le nom d'une variable. Ici, c'est un texte." }
      ],
      preuve: { lang: "java", entree: "oui\n", affiche: true, sortie: "Passez.", dans: ["Scanner oreille = new Scanner(System.in);", "@"] },
      indices: [
        "Ton carnet te donne le nom de la méthode.",
        "Elle s'appelle sur <code>mot</code>, avec un point, et reçoit le texte entre parenthèses.",
        "Deux paires de parenthèses : une pour la méthode, une pour le <code>if</code>. Puis l'accolade."
      ],
      reussite: "« Passez. » Le mot sort tout seul. Grès en rit, d'un rire de gravier. « Passez ! Passez, passez, passez ! »",
      trouve: "Grès est de notre côté."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il manque une dernière règle, pour qu'on ne vide pas la réserve n'importe quand. Il faut assez de braises, et il faut qu'il fasse nuit. Les deux.",
      demande: "Écris le <code>if</code> : <code>braises</code>, un entier, dépasse 100, et <code>nuit</code>, un booléen, est vrai.",
      montre: ["@", "    System.out.println(\"Grès ouvre la réserve.\");", "} else {", "    System.out.println(\"Grès garde la porte.\");", "}"],
      reponses: ["if (braises > 100 && nuit) {", "if (nuit && braises > 100) {", "if (braises > 100 && nuit == true) {", "if ((braises > 100) && nuit) {"],
      faux: [
        { t: "if (braises > 100 || nuit) {", non: "<code>||</code> se contente d'une seule des deux : Grès ouvrirait en plein jour. Il les faut toutes les deux." },
        { t: "if (braises >= 100 && nuit) {", non: "À 100 tout juste, il ouvrirait. « Dépasse 100 », c'est strictement plus grand." },
        { t: "if (braises > 100 && nuit);", non: "Ce point-virgule termine le <code>if</code> à vide. C'est une accolade qui doit ouvrir le bloc." },
        { t: "if (braises > 100 && !nuit) {", non: "Le <code>!</code> dit l'inverse : Grès n'ouvrirait que le jour." }
      ],
      preuve: {
        lang: "java", sortie: "Grès ouvre la réserve.\nGrès garde la porte.\nGrès garde la porte.\nGrès garde la porte.",
        dans: ["public class Reserve { static void tester(int braises, boolean nuit) {", "@", "} public static void main(String[] args) { tester(860, true); tester(860, false); tester(40, true); tester(100, true); } }"]
      },
      indices: [
        "Deux conditions, vraies en même temps : tu as déjà vu ce signe avec le dragon Suie.",
        "Un booléen est déjà vrai ou faux : inutile de le comparer à quoi que ce soit.",
        "<code>if</code>, une parenthèse, la première condition, <code>&&</code>, la seconde, puis l'accolade."
      ],
      reussite: "Grès s'écarte. Les braises roulent jusqu'à vos pieds. Basalte compte. « Huit cent soixante. Exactement ce qui manquait. » Personne ne croit au hasard. Surtout pas Grès."
    }
  ],
  fin: "Dehors, Grès touche la neige, la goûte, et la trouve froide. Puis il s'arrête. « Cette main, dit-il. Grise. Elle est déjà venue ici, il y a longtemps. Elle a posé les braises, une par une. » Il te regarde. « Elle ne vole pas. Elle range. »",
  acquis: "Tu sais suivre une cascade de conditions, comparer du texte, et combiner deux conditions.",
  suite: "Huit cent soixante braises, quarante nids. Basalte en prend une, traverse la vallée, la pose, revient. Il regarde le tas. Il te regarde. « Et maintenant ? » Il ne sait pas recommencer."
};

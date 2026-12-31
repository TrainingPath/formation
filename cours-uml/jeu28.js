/* Jour 28 — « Il ne manque rien », épisode 28 : trier les candidats, un rôle n'est pas une classe, un attribut dérivé en Python, les associations d'un texte.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Un mètre derrière lui",
  decor: "voeux-candidats",
  decorFin: "voeux-envol",
  avant: "Une petite sœur le suivait partout. Il ne veut pas dire ce qu'il avait écrit. Et l'on n'a jamais regardé par terre.",
  debut: "Mardi. Il reste trois jours. On reprend le même texte, et l'on relève tous les noms, sans trier : enfant, vœu, date, âge, client, petite sœur, gâteau. « Gâteau ? » C'était son anniversaire. On garde gâteau, pour l'instant. Trier trop tôt, c'est perdre quelqu'un.",
  but: "Garder les bonnes classes, et n'oublier personne.",
  etapes: [
    {
      type: "ecrire",
      recit: "Deux vœux identiques resteraient deux vœux : ils ont une identité. Deux dates identiques, non. Tout l'art est là. Garder les choses, ranger les valeurs, et ne rien créer deux fois.",
      demande: "C : une classe. A : un attribut. D : un attribut dérivé. S : un synonyme, à écarter.",
      montre: ["# 1  un vœu", "# 2  la date du dépôt", "# 3  l'ancienneté du vœu", "# 4  le déposant, c'est-à-dire", "#    le client"],
      reponses: ["CADS", "C A D S", "C, A, D, S"],
      faux: [
        { t: "CAAS", non: "Elle se calcule à partir de la date. Mlle Pie s'en souvient très bien : elle l'a refaite à la main pendant trente ans." },
        { t: "CADC", non: "Deux mots pour la même personne. Un synonyme ne crée jamais une classe." }
      ],
      preuve: { lang: "python", dans: ["import re", "noms = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"S\" if \"c'est-à-dire\" in n else \"D\" if \"ancienneté\" in n else \"A\" if \"date\" in n else \"C\" for n in noms))"], sortie: "CADS" },
      indices: [
        "Une seule a une identité, plusieurs informations, et une histoire.",
        "Une valeur simple se range dans une classe. Une valeur qui se calcule ne se range pas.",
        "Quand deux noms désignent la même personne, on en garde un."
      ],
      reussite: "Il ne reste pas grand-chose, et c'est bon signe. Le gâteau est écarté : hors sujet. Désiré proteste, par écrit, avec trois points d'exclamation.",
      trouve: "Identité et mémoire : une classe. Une valeur : un attribut. Deux noms pour une chose : un de trop."
    },
    {
      type: "toucher",
      recit: "Et <em>petite sœur</em> ? « Elle n'a rien déposé, dit Blindé. Hors sujet. » Il la barre. Désiré a sauté du comptoir. Il secoue la tête, si fort qu'on manque le perdre.",
      demande: "Alors, qu'en fait-on ?",
      choix: [
        { t: "Une classe <code>PetiteSoeur</code>", non: "Ce n'est pas une espèce à part. C'est une enfant, comme lui. Ce qui change, c'est sa place." },
        { t: "Un attribut <code>soeur : String</code>, dans <code>Enfant</code>", non: "Tu la caches dans une case. Un lien, cela se dessine, sinon personne ne le voit." },
        { t: "Un rôle, sur un lien entre deux <code>Enfant</code>", oui: true },
        { t: "Rien : elle n'a rien fait", non: "C'est ce qu'on vient d'écrire. Regarde-le." }
      ],
      indices: [
        "Qu'est-ce qui la distingue de lui ? Pas ce qu'elle est.",
        "Un trait qui part d'une classe, et qui y revient.",
        "Aux deux bouts, un petit nom : qui suit, qui est suivi."
      ],
      reussite: "Suivi, suiveur. On la remet sur le plan, un mètre derrière lui. Il écrit : « trois ans ». « Moi aussi, dit la directrice, j'avais trois ans, cette année-là. »",
      trouve: "Un rôle n'est pas une classe : il se met au bout d'un lien."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Et son âge à lui ? Dérivé, bien sûr : on garde l'année de naissance, et l'on calcule. Mlle Pie tape les lignes. La machine n'hésite jamais.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Enfant:", "    def __init__(self, naissance):", "        self._naissance = naissance", "", "    def age(self, annee):", "        return annee - self._naissance", "", "desire = Enfant(1961)", "print(desire.age(1968))", "print(desire.age(2028))"],
      reponses: ["7\n67"],
      faux: [
        { t: "7\n7", non: "C'est ce que dit le trait sur le mur. La machine, elle, ne regarde pas le mur : elle soustrait." },
        { t: "7", non: "Il y a deux affichages, donc deux lignes." },
        { t: "67\n7", non: "Le premier affichage demande 1968. C'était son anniversaire." }
      ],
      preuve: { lang: "python" },
      indices: [
        "La méthode fait une soustraction : l'année demandée, moins 1961.",
        "Elle est appelée deux fois, dans l'ordre.",
        "En 1968, il avait l'âge écrit à côté de son nom. En 2028, ajoute soixante."
      ],
      reussite: "Soixante-sept ans, dit la machine. Un mètre dix, dit le mur. « Quelque chose a arrêté le compte », dit Épargne. Son vœu. On l'a laissé si tranquille que même le temps est passé à côté.",
      trouve: "Un attribut dérivé devient une méthode : rien à ranger, tout à calculer."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un enfant écrit autant de vœux qu'il veut. Un vœu a au moins un effet, et l'emporte en partant. Un enfant peut en suivre un autre, un seul à la fois. On peut en avoir plusieurs sur les talons.",
      demande: "Écris les trois liens : <code>Enfant</code> et <code>Voeu</code> ; <code>Voeu</code> et <code>Effet</code> ; <code>Enfant</code> et <code>Enfant</code>, avec les rôles <code>suivi</code> et <code>suiveur</code>.",
      montre: ["class Enfant", "class Voeu", "class Effet", "@"],
      reponses: ["Enfant \"1\" -- \"0..*\" Voeu\nVoeu \"1\" *-- \"1..*\" Effet\nEnfant \"0..1 suivi\" -- \"0..* suiveur\" Enfant"],
      faux: [
        { t: "Enfant \"1\" -- \"0..*\" Voeu\nVoeu \"1\" o-- \"1..*\" Effet\nEnfant \"0..1 suivi\" -- \"0..* suiveur\" Enfant", non: "Losange creux : on défait le vœu, et l'effet reste. Il serait tranquille pour toujours. Il blêmit." },
        { t: "Enfant \"1\" -- \"0..*\" Voeu\nVoeu \"1\" *-- \"1..*\" Effet\nEnfant \"0..* suivi\" -- \"0..1 suiveur\" Enfant", non: "Les nombres sont croisés : elle suivrait toute la rue, et il n'aurait droit qu'à une seule petite sœur. « Une, cela suffit », écrit-il." },
        { t: "Enfant \"1\" -- \"0..*\" Voeu\nVoeu \"1\" *-- \"1..*\" Effet", non: "Et la petite ? On vient de la remettre sur le plan. Ne la reperds pas." }
      ],
      preuve: { lang: "uml", sortie: "Désiré écrit un vœu | ✓\nAbel a écrit le même papier | ⛔ pas plus de 1 Enfant par Voeu\npour un vœu, combien d'enfants ? | 1\npour un enfant, combien de vœux ? | 0..*\npour un vœu, combien d'effets ? | 1..*\npour un effet, combien de vœux ? | 1\nce vœu-là fait quelque chose | ✓ (losange plein, côté Voeu)\nsa petite sœur le suit | ✓\nAbel le suit aussi | ✓\nelle suit aussi Aglaé | ⛔ pas plus de 0..1 Enfant par Enfant\ncombien de suivis, au plus ? | 0..1\npersonne ne suit Aglaé | ✓\nle vœu est défait | disparaît avec : Effet tranquille ; reste : Enfant Désiré", file: [
        { dit: "Désiré écrit un vœu", relie: ["Enfant Désiré", "Voeu v"] },
        { dit: "Abel a écrit le même papier", relie: ["Enfant Abel", "Voeu v"], non: true },
        { dit: "pour un vœu, combien d'enfants ?", combien: ["Voeu", "Enfant"] },
        { dit: "pour un enfant, combien de vœux ?", combien: ["Enfant", "Voeu"] },
        { dit: "pour un vœu, combien d'effets ?", combien: ["Voeu", "Effet"] },
        { dit: "pour un effet, combien de vœux ?", combien: ["Effet", "Voeu"] },
        { dit: "ce vœu-là fait quelque chose", relie: ["Voeu v", "Effet tranquille"] },
        { dit: "sa petite sœur le suit", relie: ["Enfant Désiré", "Enfant petite"], par: "suiveur" },
        { dit: "Abel le suit aussi", relie: ["Enfant Désiré", "Enfant Abel"], par: "suiveur" },
        { dit: "elle suit aussi Aglaé", relie: ["Enfant Aglaé", "Enfant petite"], par: "suiveur", non: true },
        { dit: "combien de suivis, au plus ?", combien: ["Enfant", "Enfant"], par: "suivi" },
        { dit: "personne ne suit Aglaé", sans: ["Enfant Aglaé", "Enfant"], par: "suiveur" },
        { dit: "le vœu est défait", detruit: "Voeu v" }
      ] },
      indices: [
        "Trois lignes. La deuxième a un losange plein, du côté du vœu.",
        "Les rôles s'écrivent dans les guillemets, après le nombre.",
        "Combien d'enfants suit-elle ? Au plus un : ce nombre va avec <code>suivi</code>."
      ],
      reussite: "<em>Le vœu est défait : l'effet disparaît, l'enfant reste.</em> Il relit cette ligne-là plusieurs fois. Il pose le doigt sur <em>reste</em>."
    }
  ],
  fin: "On lui demande de dessiner la scène, avec tous les rectangles. Il se met devant le comptoir. Elle, un mètre derrière. Et le papier, il le dessine en l'air, au-dessus de sa main tendue. Et après ? Il ne sait pas. Il s'était déjà retourné. Il courait.",
  acquis: "Tu sais passer d'un texte à des classes, et des classes au code.",
  suite: "Une fente à un mètre quarante. Un bras trop court. « Un papier en l'air, dit Tison, cela finit toujours par redescendre. — Mais pas dans un tiroir », dit Mlle Pie. Elle s'assied d'un coup. « Alors un vœu peut n'être dans aucun tiroir. »"
};

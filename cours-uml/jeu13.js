/* Jour 13 — « Il ne manque rien », épisode 13 : un attribut privé en Python, les multiplicités que le code oublie, la composition, une règle vérifiée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "La machine obéit",
  decor: "voeux-machine",
  decorFin: "voeux-prise",
  avant: "Aux Archives, le registre de 1968 attend. Dans la marge des vieux plans, trois mages avaient effacé le même bonhomme. Il reste dix-neuf nuits.",
  debut: "Lundi. La machine est au deuxième étage. Elle fait un bruit de cafetière, et elle obéit à tout, sans jamais demander pourquoi. « Comme moi », dit Blindé, qui la trouve très bien. Pour lui confier le registre, il faut d'abord lui expliquer ce qu'est un vœu. En Python.",
  but: "Traduire le plan en code, sans perdre ce qu'il promettait.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Autour de la machine, on se serre pour voir : deux gardiens, un petit garçon, Mlle Pie, une dame qui cherchait la sortie. Première classe, <code>Voeu</code>. Sur le plan, son texte est privé : <code>- texte : String</code>",
      demande: "Comment le garde-t-on, en Python ?",
      montre: ["class Voeu:", "    def __init__(self, texte):", "        @"],
      choix: [
        { t: "texte = texte", non: "Une variable qui disparaît à la fin de la ligne. C'est le vœu le plus court de l'histoire." },
        { t: "self._texte = texte", oui: true },
        { t: "self.texte = texte", non: "Sans rien devant, c'est public. La dame est déjà en train de lire." }
      ],
      preuve: { lang: "python", dans: ["@", "", "v = Voeu(\"savoir voler\")", "print(vars(v))"], sortie: "{'_texte': 'savoir voler'}" },
      indices: [
        "Un attribut d'instance s'écrit avec <code>self</code>, sinon il s'envole.",
        "Le signe moins du plan devient un petit trait.",
        "En bas, juste devant le nom."
      ],
      reussite: "Un trait bas : ce n'est pas une serrure, c'est un écriteau. <em>Prière de ne pas regarder.</em> « Il sait lire, pourtant », dit Tison. Il parle du visiteur.",
      trouve: "<code>- texte</code> devient <code>self._texte</code> : en Python, une convention, pas une serrure."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Deuxième classe, <code>Tiroir</code>. Le plan est clair : <code>Tiroir \"1\" -- \"0..1\" Voeu</code>. Un seul vœu par tiroir, au plus. On essaie d'en mettre deux. La machine ne dit rien. Elle obéit.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Tiroir:", "    def __init__(self):", "        self.voeux = []", "", "    def ranger(self, voeu):", "        self.voeux.append(voeu)", "", "t = Tiroir()", "t.ranger(\"un chien\")", "t.ranger(\"savoir voler\")", "print(len(t.voeux))"],
      reponses: ["2"],
      faux: [
        { t: "1", non: "C'est ce que dit le plan. Mais qui l'a dit à la machine ?" },
        { t: "0", non: "Ils sont bien entrés. Tous les deux, malheureusement." },
        { t: "ValueError", non: "Pour refuser, il faudrait que quelqu'un ait écrit un refus. Cherche-le : il n'y en a pas." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Cherche, dans ce code, la ligne qui interdit quelque chose.",
        "Une liste accepte tout ce qu'on lui donne.",
        "On a rangé combien de fois ?"
      ],
      reussite: "Deux. Ce que le plan promettait, le code ne l'a jamais su. Au rez-de-chaussée, quelqu'un crie. Un chien vient de passer, à hauteur de lustre. Il a l'air ravi.",
      trouve: "Les multiplicités ne passent pas dans le code : c'est à lui de les vérifier."
    },
    {
      type: "toucher", code: true,
      recit: "Et l'effet d'un vœu ? Sur le plan, c'est un losange plein : le vœu fabrique lui-même ce qu'il fait, et il l'emporte en partant. Personne ne le lui apporte du dehors.",
      demande: "Quelle ligne traduit cette composition ?",
      montre: ["class Effet:", "    def __init__(self, nom):", "        self.nom = nom", "", "class Voeu:", "    def __init__(self, texte):", "        self._texte = texte", "        @"],
      choix: [
        { t: "self.effet = effet", non: "Quel effet ? Personne ne l'a apporté. Et s'il venait du dehors, ce serait une agrégation." },
        { t: "self.effet = Effet", non: "C'est le moule, pas la pièce. Ce vœu possède l'idée générale d'un effet. Il ne va rien faire pousser." },
        { t: "self.effet = Effet(texte)", oui: true }
      ],
      preuve: { lang: "python", dans: ["@", "", "print(Voeu(\"une chevelure\").effet.nom)"], sortie: "une chevelure" },
      indices: [
        "Cherche qui fabrique.",
        "Fabriquer un objet : le nom de sa classe, et des parenthèses.",
        "Dans les parenthèses, il y a ce que <code>Effet</code> attend."
      ],
      reussite: "Si l'objet est fabriqué dans la classe : composition. S'il arrive par le constructeur : agrégation. « Comme un sandwich », dit Blindé. Personne ne demande de précisions.",
      trouve: "La partie est créée dedans : composition. Reçue du dehors : agrégation."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On reprend le tiroir. Cette fois, il n'a qu'une place. Et s'il est déjà pris, il doit le dire, au lieu d'écraser ce qu'il y a dedans. Le chien repasse, dans l'autre sens.",
      demande: "Avant de ranger, vérifie : si la place est prise, lève une <code>ValueError</code>.",
      montre: ["class Tiroir:", "    def __init__(self):", "        self.voeu = None", "", "    def ranger(self, voeu):", "        @", "        self.voeu = voeu"],
      reponses: ["if self.voeu is not None:\n    raise ValueError(\"Deja un voeu\")", "if self.voeu:\n    raise ValueError(\"Deja un voeu\")"],
      faux: [
        { t: "if self.voeu is None:\n    raise ValueError(\"Deja un voeu\")", non: "À l'envers : il refuse quand il est vide. Le chien est dehors, et il gratte." },
        { t: "if self.voeu is not None:\n    print(\"Deja un voeu\")", non: "Il prévient, puis il écrase le premier quand même. C'est poli, mais c'est grave." },
        { t: "raise ValueError(\"Deja un voeu\")", non: "Sans condition, il refuse tout le monde. C'est le tiroir préféré de Maître Toujours." }
      ],
      preuve: { lang: "python", dans: ["@", "", "t = Tiroir()", "for texte in [\"un chien\", \"savoir voler\"]:", "    try:", "        t.ranger(texte)", "        print(texte, \": rangé\")", "    except ValueError:", "        print(texte, \": refusé\")", "print(\"dans le tiroir :\", t.voeu)"], sortie: "un chien : rangé\nsavoir voler : refusé\ndans le tiroir : un chien" },
      indices: [
        "Une condition, puis un refus. Deux lignes, juste avant la dernière.",
        "Au départ, la place vaut <code>None</code>. Quand il y a quelqu'un, elle ne vaut plus <code>None</code>.",
        "Pour refuser : <code>raise</code>, l'erreur demandée, et une phrase entre guillemets."
      ],
      reussite: "Le second est refusé, et le premier n'a pas bougé. Le chien redescend, déçu. « Ce que le plan promet, dit la directrice, il faut donc que quelqu'un le tienne. »"
    }
  ],
  fin: "On recopie le registre toute la soirée. À onze heures, M. Dessous se prend les ailes dans la prise. Noir. Quand la machine se rallume, elle a tout oublié, jusqu'au mot <em>vœu</em>. « Les objets s'en vont avec le programme », dit Tison. Blindé se met en boule.",
  acquis: "Tu sais traduire une classe en Python, et vérifier ce que le plan promettait.",
  suite: "Il faut une mémoire qui survive à une prise : des tables, des clés, et des refus qui tiennent tout seuls. « Elle saura dire non ? » demande la directrice. Elle saura. Demain, pour la première fois, la banque va refuser quelque chose. Une ligne. La dernière du 26 mai 1968."
};

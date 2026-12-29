/* Leçon 20 — « La Ville qui mue », épisode 20 : le gestionnaire de tâches, __str__, l'indice gardé, le JSON, la méthode restantes.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "Que chacun tienne un bout",
  decor: "mue",
  avant: "La mue, c'est cette nuit. Quatre cent deux personnes, un golem et un dragon vont arracher le Clou, sans laisser tomber la ville.",
  debut: "Ficelle a grimpé sur une caisse. Autour d'elle, toute la ville, en bonnet. « Un gestionnaire, dit-elle. Chaque tâche a un texte et une case à cocher. On n'oublie rien, et on n'oublie personne. » À sa fenêtre, Vipérine relit derrière elle, ligne par ligne.",
  but: "Assemble le programme qui va tenir la ville.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "D'abord, la fiche d'une tâche. Elle doit savoir se montrer toute seule, avec sa case. Le bourgmestre a déjà cousu un pompon sur chacune.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["class Tache:", "    def __init__(self, texte, faite=False):", "        self.texte = texte", "        self.faite = faite", "", "    def __str__(self):", "        case = \"[x]\" if self.faite else \"[ ]\"", "        return f\"{case} {self.texte}\"", "", "print(Tache(\"cordes\"))", "print(Tache(\"filets\", True))"],
      reponses: ["[ ] cordes\n[x] filets"],
      faux: [
        { t: "[x] cordes\n[x] filets", non: "Pour la première, on n'a rien précisé. Quelle est alors la valeur de <code>faite</code> ?" },
        { t: "cordes\nfilets", non: "<code>print</code> appelle <code>__str__</code>, qui ajoute la case devant." },
        { t: "[ ] cordes\n[ ] filets", non: "La seconde tâche est créée avec <code>True</code> : elle est déjà faite." }
      ],
      preuve: { lang: "python" },
      indices: [
        "<code>faite</code> vaut <code>False</code> quand on ne dit rien.",
        "La ligne <code>case</code> choisit entre deux dessins.",
        "La case, une espace, puis le texte."
      ],
      reussite: "Une case vide, une case cochée. Les filets sont déjà tendus : Hallebarde n'a pas attendu qu'on lui demande.",
      trouve: "Une tâche se montre toute seule, avec sa case."
    },
    {
      type: "toucher", code: true,
      recit: "On cochera par numéro, dans le noir, avec des moufles. Quelqu'un tapera forcément un numéro idiot. Il faut un garde-fou, sinon tout s'arrête.",
      demande: "Quelle condition n'accepte que les vrais numéros ?",
      montre: ["def marquer_faite(self, i):", "    if @:", "        self.taches[i].faite = True"],
      choix: [
        { t: "i < len(self.taches)", non: "Et -1 ? Il passerait, et cocherait la dernière tâche, sans prévenir personne." },
        { t: "0 <= i <= len(self.taches)", non: "Un cran de trop : avec trois tâches, le numéro 3 passerait, et n'existe pas." },
        { t: "0 <= i < len(self.taches)", oui: true },
        { t: "i in self.taches", non: "Dans la liste, il y a des tâches, pas des numéros." }
      ],
      preuve: { lang: "python", dans: ["class Tache:", "    def __init__(self, texte):", "        self.texte = texte", "        self.faite = False", "", "class Gestionnaire:", "    def __init__(self):", "        self.taches = [Tache(\"cordes\"), Tache(\"filets\"), Tache(\"lampes\")]", "", "    @", "", "g = Gestionnaire()", "for i in [-1, 3, 1]:", "    g.marquer_faite(i)", "    print(i, [t.texte for t in g.taches if t.faite])"], sortie: "-1 []\n3 []\n1 ['filets']" },
      indices: [
        "Le premier numéro est 0. Et le dernier ?",
        "Avec trois tâches, les vrais numéros sont 0, 1 et 2.",
        "Il faut deux limites : l'une comprise, l'autre pas."
      ],
      reussite: "-1 : refusé. 3 : refusé. 1 : coché. Le bourgmestre essaie quand même 400. Refusé. Il a l'air soulagé.",
      trouve: "On vérifie l'indice des deux côtés avant de s'en servir."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et si la secousse efface tout ? Il faut garder une copie, sur un morceau de peau bien sec. La liste est prête. Il ne reste qu'à l'écrire.",
      demande: "Dans <code>sauver</code>, ouvre <code>fichier</code> en écriture, et ranges-y <code>data</code> en JSON.",
      montre: ["def sauver(self, fichier):", "    data = [{\"texte\": t.texte, \"fait\": t.faite} for t in self.taches]", "    @"],
      reponses: ["with open(fichier, \"w\") as f:\n    json.dump(data, f)"],
      faux: [
        { t: "with open(\"fichier\", \"w\") as f:\n    json.dump(data, f)", non: "Entre guillemets, c'est un fichier qui s'appelle « fichier ». Il faut le nom qu'on reçoit." },
        { t: "with open(fichier, \"w\") as f:\n    f.write(data)", non: "<code>write</code> n'accepte que du texte. Pour une liste entière, c'est l'affaire de <code>json</code>." },
        { t: "with open(fichier, \"r\") as f:\n    json.dump(data, f)", non: "Ouvert pour lire : on ne peut rien y écrire." },
        { t: "json.dump(data, fichier)", non: "<code>fichier</code> n'est qu'un nom. Il faut l'ouvrir d'abord." }
      ],
      preuve: { lang: "python", dans: ["import json", "", "class Tache:", "    def __init__(self, texte, faite=False):", "        self.texte = texte", "        self.faite = faite", "", "class Gestionnaire:", "    def __init__(self):", "        self.taches = [Tache(\"cordes\", True), Tache(\"lampes\")]", "", "    @", "", "Gestionnaire().sauver(\"nuit.json\")", "with open(\"nuit.json\", \"r\") as f:", "    for t in json.load(f):", "        print(t[\"texte\"], t[\"fait\"])"], sortie: "cordes True\nlampes False" },
      indices: [
        "Deux lignes, comme pour répondre à Aubépine.",
        "La première ouvre : <code>with open(…) as f:</code>",
        "La seconde range la structure dans le fichier ouvert : <code>json.dump(quoi, où)</code>."
      ],
      reussite: "Tout est écrit. Même si la mémoire s'efface, la peau se souviendra. Vipérine range la copie sous son oreiller. Elle en a un tout petit.",
      trouve: "Les tâches sont sauvées dans un fichier : rien ne se perdra."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Minuit approche. Dans la nuit, les cases se cochent une à une. Ficelle ne veut plus voir que celles qui restent.",
      demande: "Écris la méthode <code>restantes</code> : elle rend la liste des tâches de <code>self.taches</code> qui ne sont pas faites.",
      reponses: ["def restantes(self):\n    return [t for t in self.taches if not t.faite]"],
      faux: [
        { t: "def restantes(self):\n    return [t for t in self.taches if t.faite]", non: "Ça rend celles qui sont finies. Il manque un petit mot pour retourner la question." },
        { t: "def restantes(self):\n    return [t for t in taches if not t.faite]", non: "<code>taches</code> tout seul n'existe pas ici. La liste appartient au gestionnaire." },
        { t: "def restantes():\n    return [t for t in self.taches if not t.faite]", non: "Une méthode reçoit toujours <code>self</code>." },
        { t: "def restantes(self):\n    return [not t.faite for t in self.taches]", non: "Tu rends des oui et des non. Ficelle veut les tâches elles-mêmes." }
      ],
      preuve: { lang: "python", dans: ["class Tache:", "    def __init__(self, texte, faite=False):", "        self.texte = texte", "        self.faite = faite", "", "class Gestionnaire:", "    def __init__(self):", "        self.taches = [Tache(\"tendre les cordes\", True), Tache(\"souffler les lampes\", True), Tache(\"dire au revoir\")]", "", "    @", "", "reste = Gestionnaire().restantes()", "print(\"Il en reste\", len(reste))", "for t in reste:", "    print(\"-\", t.texte)"], sortie: "Il en reste 1\n- dire au revoir" },
      indices: [
        "Deux lignes : l'annonce de la méthode, et ce qu'elle rend.",
        "Une compréhension : la tâche, la boucle, et la condition.",
        "La condition utilise <code>not</code>, et l'attribut <code>faite</code>."
      ],
      reussite: "Il en reste une. « Dire au revoir. » Vipérine l'a lue à voix haute, sans s'arrêter. Pour une fois, elle avait regardé la suite."
    }
  ],
  fin: "Onze heures. Chacun est à son poste, une corde dans les mains. On a soufflé toutes les lampes. Dans le noir, la ville brille de l'intérieur, comme une lanterne de papier. « J'ai peur », dit Vipérine. « Moi aussi, dit Hallebarde. Depuis douze ans. »",
  acquis: "Tu sais assembler des classes, une liste, un fichier et une compréhension en un vrai programme.",
  suite: "Minuit moins une. Basalte a passé les neuf cordes autour du Clou. Il attend l'ordre, sans bouger, comme lui seul sait le faire. Un mot, et cent ans vont bouger d'un coup."
};

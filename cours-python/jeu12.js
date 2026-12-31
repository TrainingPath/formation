/* Leçon 12 — « La Ville qui mue », épisode 12 : l'objet et ses attributs, self, créer un objet, écrire une classe.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "Quelqu'un dit « moi »",
  decor: "loge",
  avant: "La tête du monstre est au quartier 0, juste sous la loge de Vipérine. Du moins, c'est ce que tout le monde croit. Sauf Tison.",
  debut: "« Fiche de protection, dit le bourgmestre. Une par habitant, toutes sur le même modèle. C'est le règlement. » Nom, adresse, taille. Vipérine s'arrête sur la troisième case. « Je ne me suis jamais mesurée, dit-elle. Seulement le devant. »",
  but: "Prépare le modèle, et remplis la fiche de Vipérine.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Deux fiches pour essayer le modèle. Ficelle marche dans la loge, un pas, deux pas. Tison, lui, n'a pas l'intention de bouger.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["class Habitant:", "    def __init__(self, nom):", "        self.nom = nom", "        self.pas = 0", "", "    def marcher(self):", "        self.pas += 1", "", "a = Habitant(\"Ficelle\")", "b = Habitant(\"Tison\")", "a.marcher()", "a.marcher()", "print(a.pas, b.pas)"],
      reponses: ["2 0"],
      faux: [
        { t: "2 2", non: "Le modèle est commun, mais chaque fiche a ses propres cases." },
        { t: "0 0", non: "<code>marcher</code> ajoute bien 1 à la case <code>pas</code> de la fiche qui l'appelle." },
        { t: "1 0", non: "Compte les appels à <code>marcher</code>." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Une classe est un modèle. Chaque objet est une fiche à part.",
        "Qui appelle <code>marcher</code>, et combien de fois ?",
        "<code>a</code> marche deux fois. Et <code>b</code> ?"
      ],
      reussite: "Deux pas pour Ficelle, zéro pour Tison. Un seul modèle, deux fiches, et chacune ne s'occupe que d'elle-même.",
      trouve: "Un modèle, plusieurs fiches. Chacune a ses propres valeurs."
    },
    {
      type: "toucher", code: true,
      recit: "Le bourgmestre a recopié le modèle de mémoire. Depuis, toutes les fiches sortent sans nom, ou avec le mauvais. Il accuse l'encre.",
      demande: "Quelle ligne range le nom sur la bonne fiche ?",
      montre: ["class Habitant:", "    def __init__(self, nom):", "        @"],
      choix: [
        { t: "nom = nom", non: "Le nom se range dans lui-même, et disparaît à la fin. La fiche, elle, n'a rien reçu." },
        { t: "Habitant.nom = nom", non: "Ça écrit sur le modèle lui-même : tout le monde porterait le dernier nom donné." },
        { t: "self.nom = nom", oui: true },
        { t: "self = nom", non: "Tu remplaces la fiche entière par un bout de texte." }
      ],
      preuve: { lang: "python", dans: ["@", "", "a = Habitant(\"Ficelle\")", "b = Habitant(\"Tison\")", "print(a.nom)", "print(b.nom)"], sortie: "Ficelle\nTison" },
      indices: [
        "Il faut écrire sur la fiche elle-même, pas à côté.",
        "Dans la classe, la fiche qu'on remplit s'appelle <code>self</code>.",
        "La case de cette fiche, un point entre les deux, reçoit <code>nom</code>."
      ],
      reussite: "« Self », répète Vipérine, en faisant durer le « s ». « Ça veut dire quoi ? » « Soi-même, dit Ficelle. C'est comme dire « moi ». » Elle goûte le mot.",
      trouve: "<code>self</code>, c'est l'objet qui parle de lui-même."
    },
    {
      type: "ecrire", comme: "code",
      recit: "C'est son tour. Elle dicte, très droite : « Vipérine. Quartier 0. » Pour la taille, on verra après.",
      demande: "Crée sa fiche dans <code>v</code> : le nom <strong>Vipérine</strong>, et le quartier <strong>0</strong>.",
      montre: ["class Habitant:", "    def __init__(self, nom, quartier):", "        self.nom = nom", "        self.quartier = quartier", "", "@", "print(v.nom, \"habite au\", v.quartier)"],
      reponses: ["v = Habitant(\"Vipérine\", 0)"],
      faux: [
        { t: "v = new Habitant(\"Vipérine\", 0)", non: "Pas de <code>new</code> en Python : on appelle le modèle comme une fonction." },
        { t: "v = Habitant(self, \"Vipérine\", 0)", non: "<code>self</code> se remplit tout seul. On ne le donne jamais." },
        { t: "v = Habitant(\"Vipérine\")", non: "Il manque une case : où habite-t-elle ?" },
        { t: "Habitant(\"Vipérine\", 0)", non: "La fiche est faite, mais tu l'as laissée tomber par terre. Range-la dans <code>v</code>." }
      ],
      preuve: { lang: "python", sortie: "Vipérine habite au 0" },
      indices: [
        "On appelle la classe par son nom, comme une fonction.",
        "On donne le nom et le quartier. <code>self</code> se débrouille.",
        "Le tout se range dans <code>v</code>, avec un signe égal."
      ],
      reussite: "Une fiche à son nom. Elle la tient du bout du nez, comme un diplôme. C'est le premier papier qu'elle possède.",
      trouve: "On crée un objet en appelant sa classe, sans donner <code>self</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« J'aimerais un modèle à moi, dit-elle. Pas pour la mairie. Un modèle qui sache dire son nom tout seul. »",
      demande: "Écris la classe <code>Quelquun</code> : elle garde <code>nom</code> à la création, et sa méthode <code>dire</code> rend <strong>Moi, c'est </strong> suivi du nom.",
      reponses: ["class Quelquun:\n    def __init__(self, nom):\n        self.nom = nom\n\n    def dire(self):\n        return f\"Moi, c'est {self.nom}\""],
      faux: [
        { t: "class Quelquun:\n    def __init__(self, nom):\n        self.nom = nom\n\n    def dire(self):\n        return f\"Moi, c'est {nom}\"", non: "Dans <code>dire</code>, <code>nom</code> tout seul n'existe pas. Il est sur la fiche : <code>self.</code>" },
        { t: "class Quelquun:\n    def __init__(self, nom):\n        self.nom = nom\n\n    def dire():\n        return f\"Moi, c'est {self.nom}\"", non: "Une méthode reçoit toujours <code>self</code> en premier. Sinon, elle ne sait pas de qui elle parle." },
        { t: "class Quelquun:\n    def __init__(self, nom):\n        self.nom = nom\n\n    def dire(self):\n        print(f\"Moi, c'est {self.nom}\")", non: "Elle l'affiche, mais elle ne le rend pas." }
      ],
      preuve: { lang: "python", dans: ["@", "", "print(Quelquun(\"Tison\").dire())", "print(Quelquun(\"Vipérine\").dire())"], sortie: "Moi, c'est Tison\nMoi, c'est Vipérine" },
      indices: [
        "Deux fonctions dans la classe : le constructeur, et <code>dire</code>.",
        "Le constructeur porte deux tirets bas de chaque côté, et range le nom sur <code>self</code>.",
        "Les deux reçoivent <code>self</code> en premier. <code>dire</code> relit le nom sur <code>self</code>."
      ],
      reussite: "« Moi, c'est Vipérine. » Elle le lit. Elle le relit. « Moi. » Un tout petit mot. Et vingt et un quartiers frissonnent, tous en même temps."
    }
  ],
  fin: "« Reste la taille, dit Ficelle. Ne bouge pas, je mesure. » Elle passe le bras dans le trou du mur, puis l'épaule, puis tout le reste. On l'entend compter. Dix pas. Cent pas. Sa voix s'éloigne. « Mais elle est où, la fin ? » crie-t-elle, de très loin.",
  acquis: "Tu sais écrire une classe, avec son constructeur, ses attributs et une méthode.",
  suite: "Elle ressort au bout d'une heure, couverte de poussière blanche. Elle ne dit rien à Vipérine. Elle vous tire par la manche. « Le bourgmestre le sait, chuchote-t-elle. Il y a une ligne cachée dans les papiers de la ville. »"
};

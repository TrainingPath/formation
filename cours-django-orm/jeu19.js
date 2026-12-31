/* Leçon 19 — « La Langue fourchue », épisode 19 : raw, l'injection SQL, les paramètres, values_list.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "Sans lui",
  decor: "table-tisane",
  decorFin: "table-lettres",
  avant: "Truchement a perdu la voix, après une tisane offerte par Maître Grabuge. On signe demain. Et plus personne ne traduit.",
  debut: "« Alors on parlera soi-même », dis-tu. Tu connais leur langue, un peu, avec un accent épouvantable. Monsieur Deux approche son tabouret. « ESSAYEZ. ON SERA INDULGENTS. » Et Maître Grabuge, plein d'attentions, te glisse un petit papier plié. « Si jamais les mots vous manquent. »",
  but: "Parle-leur toi-même, sans qu'on te mette les mots dans la bouche.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Il existe une porte pour cela : <code>raw</code>. Tu écris la phrase dans leur langue, et ce qui revient, ce sont quand même des objets. À une condition : que chaque ligne dise son numéro.",
      demande: "Quelle phrase te rend de vrais messages ?",
      montre: ["for m in Message.objects.raw(@):", "    print(m.id, m.texte)"],
      choix: [
        { t: "\"SELECT texte FROM paix_message WHERE annee = 100\"", non: "Et le numéro ? Sans la clé primaire, Django ne sait pas de quel objet tu parles." },
        { t: "\"SELECT id, texte FROM paix_message WHERE annee = 100\"", oui: true },
        { t: "\"Message.annee == 100\"", non: "Ça, c'est du Python, avec un drôle d'accent. En face, on plisse les yeux." }
      ],
      preuve: { lang: "django", sortie: "2 On vous entend.", dans: ["# paix/models.py", "from django.db import models", "class Message(models.Model):", "    annee = models.IntegerField()", "    texte = models.TextField()", "# console", "from paix.models import Message", "for a, t in [(99, \"Bonjour.\"), (100, \"On vous entend.\")]: Message.objects.create(annee=a, texte=t)", "@"] },
      indices: [
        "Leur langue commence par <code>SELECT</code>.",
        "Pour refaire un objet, il faut sa clé primaire.",
        "Elle s'appelle <code>id</code>, et elle doit être dans la liste."
      ],
      reussite: "« ON VOUS ENTEND », dit quelqu'un, en face. Puis Monsieur Deux, très bas : « Vous avez dit “bonjour” au lieu de “jambon”. Enfin, l'inverse. Mais on a compris. »",
      trouve: "<code>Modele.objects.raw(\"SELECT id, …\")</code> : du SQL écrit à la main, qui rend des objets. L'<code>id</code> est obligatoire."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tu cherches un mot dans le coffre aux lettres secrètes. Le papier de Grabuge tombe à pic. Tu le colles dans ta phrase, sans bien le lire. Aucune lettre ne dit cela : tu t'attends à ne rien trouver.",
      demande: "Combien de lettres en sortent ?",
      montre: ["# dans le coffre : 3 lettres", "mot = \"' OR '1'='1\"  # le petit papier", "phrase = \"SELECT id, texte FROM paix_lettre WHERE texte = '\" + mot + \"'\"", "sorties = list(Lettre.objects.raw(phrase))", "print(len(sorties))"],
      reponses: ["3"],
      faux: [
        { t: "0", non: "C'est ce que tu espérais. Mais remets le papier à sa place, et relis : <code>WHERE texte = '' OR '1'='1'</code>." },
        { t: "1", non: "Pas une : la condition est devenue vraie pour <em>toutes</em> les lignes." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Lettre(models.Model): texte = models.TextField()", "# console", "from paix.models import Lettre", "for i in range(3): Lettre.objects.create(texte=\"…\")", "@"] },
      indices: [
        "Colle vraiment le papier dans la phrase, guillemets compris.",
        "Son premier guillemet referme le tien. Ce qui suit devient un ordre.",
        "Un est toujours égal à un."
      ],
      reussite: "Le coffre s'ouvre en grand. Les lettres de la reine s'envolent, cent ans de papiers, et retombent des deux côtés du mur. Elle essaie de les rattraper. Il y en a trop. Grabuge sourit.",
      trouve: "Coller un texte reçu dans du SQL, c'est laisser son auteur parler à ta place : une <em>injection</em>."
    },
    {
      type: "toucher", code: true,
      recit: "« JAMAIS UN PAPIER QU'ON VOUS TEND, dit Monsieur Deux. On laisse une place, dans la phrase. Et l'on donne le mot à part. Comme ça, il reste un mot. »",
      demande: "Quelle phrase aurait gardé le coffre fermé ?",
      montre: ["mot = \"' OR '1'='1\"", "sorties = list(Lettre.objects.raw(@))", "print(len(sorties))"],
      choix: [
        { t: "f\"SELECT id, texte FROM paix_lettre WHERE texte = '{mot}'\"", non: "Un <code>f</code>, des accolades… Le papier est collé quand même. Le coffre s'ouvre." },
        { t: "\"SELECT id, texte FROM paix_lettre WHERE texte = '%s'\" % mot", non: "Le bon signe, mais c'est Python qui colle, avant même que la base n'écoute." },
        { t: "\"SELECT id, texte FROM paix_lettre WHERE texte = %s\", [mot]", oui: true }
      ],
      preuve: { lang: "django", sortie: "0", dans: ["# paix/models.py", "from django.db import models", "class Lettre(models.Model): texte = models.TextField()", "# console", "from paix.models import Lettre", "for i in range(3): Lettre.objects.create(texte=\"…\")", "@"] },
      indices: [
        "Dans deux de ces phrases, le mot est déjà dedans quand elle part.",
        "Dans la troisième, il voyage à côté, dans une liste.",
        "Une place réservée, <code>%s</code>, sans guillemets autour."
      ],
      reussite: "Zéro. Personne n'a jamais écrit une lettre qui dirait « <code>' OR '1'='1</code> ». Le coffre serait resté fermé. Mais les lettres sont dehors, maintenant. Madame Un en a une sur les genoux.",
      trouve: "<code>raw(\"… = %s\", [valeur])</code> : la valeur voyage à part, elle ne peut pas devenir un ordre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu recommences, proprement. Tu veux relire une année, celle qu'on te dira. Ta voix tremble, l'accent est toujours affreux, mais les mots sont à toi. Et personne n'y glissera plus rien.",
      demande: "Avec <code>raw</code> : <code>id</code> et <code>texte</code> des lignes de <code>paix_lettre</code> dont l'<code>annee</code> est la variable <code>annee</code>, passée à part.",
      montre: ["def lire(annee):", "    return Lettre.objects.raw(@)"],
      reponses: ["\"SELECT id, texte FROM paix_lettre WHERE annee = %s\", [annee]", "\"SELECT id, texte FROM paix_lettre WHERE annee = %s;\", [annee]"],
      faux: [
        { t: "\"SELECT id, texte FROM paix_lettre WHERE annee = \" + annee", non: "Tu colles encore ! Laisse une place, et donne la valeur à part." },
        { t: "\"SELECT id, texte FROM paix_lettre WHERE annee = %s\"", non: "La place est prête, et vide. Il manque la liste des valeurs." },
        { t: "\"SELECT id, texte FROM paix_lettre WHERE annee = '%s'\", [annee]", non: "Pas de guillemets autour de la place : la base sait très bien s'en occuper." },
        { t: "f\"SELECT id, texte FROM paix_lettre WHERE annee = {annee}\"", non: "Aujourd'hui c'est un nombre. Demain, ce sera un petit papier. Jamais dans la phrase." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "an 1 : Où est ma sœur ?\nan « 1 OR 1=1 » : (rien)", dans: ["# paix/models.py", "from django.db import models", "class Lettre(models.Model):", "    annee = models.IntegerField()", "    texte = models.TextField()", "# console", "from paix.models import Lettre", "for a, t in [(1, \"Où est ma sœur ?\"), (2, \"Où est-elle ?\")]: Lettre.objects.create(annee=a, texte=t)", "@", "print(\"an 1 :\", \", \".join(l.texte for l in lire(1)))", "print(\"an « 1 OR 1=1 » :\", \", \".join(l.texte for l in lire(\"1 OR 1=1\")) or \"(rien)\")"] },
      indices: [
        "Deux arguments : la phrase entre guillemets, puis une liste.",
        "Dans la phrase, <code>%s</code> à la place de l'année, tout nu.",
        "La liste contient la variable, entre crochets."
      ],
      reussite: "« Où est ma sœur ? » s'affiche au mur, en grand. Et au même instant, de l'autre côté des briques, quelqu'un le lit. À voix haute. Lentement, comme on descend un escalier dans le noir."
    }
  ],
  fin: "« <em>Où est… ma sœur.</em> » C'est Madame Un. Elle ne crie pas. Elle ne l'a pas dit dans sa langue. Elle l'a dit dans la <em>nôtre</em>. Toute la salle s'est tue. Elle regarde le papier, puis ses mains. « Pourquoi est-ce que je comprends ? » demande-t-elle.",
  acquis: "Tu sais écrire du SQL à la main quand il le faut, sans jamais y coller ce qu'on te donne.",
  suite: "La reine s'est levée si vite que la table a bougé. Maître Grabuge aussi. Il ne lui restait qu'une brique : il la pose. Le mur est fermé, jusqu'au plafond. On n'entend plus rien, de l'autre côté. Plus rien du tout."
};

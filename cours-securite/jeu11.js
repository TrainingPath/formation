/* Leçon 11 — « Dragon méchant », épisode 11 : la liste de ce qu'on accepte, l'étiquette et le contenu, le pigeon qui va où on lui dit, valider un fichier.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "Fromage",
  decor: "frousse-caisse",
  decorFin: "frousse-metre",
  avant: "On a brûlé les factures. La chiffonnière a emporté les vieilles feuilles à cinq fils. Et le roi Hubert, lui, prépare son album.",
  debut: "Samedi. Devant la porte, il y a une caisse, avec un ruban. Elle est grande comme une armoire. Sur l'étiquette : FROMAGE. « Un cadeau ! » dit la régente. Secundo la renifle. Cela ne sent pas le fromage. Cela sent l'amidon, le savon fin. Et quand tout le monde se tait, cela éternue.",
  but: "Regarder ce qu'il y a dedans, et pas ce qui est écrit dessus.",
  etapes: [
    {
      type: "toucher",
      recit: "Primo tient une longue liste : ce qui n'a pas le droit d'entrer. Les scies, les cordes, les échelles, les trompettes. Il la récite aux colis. « Une caisse avec un monsieur dedans », ce n'est pas sur la liste.",
      demande: "Quelle liste lui faut-il ?",
      choix: [
        { t: "La même, avec une ligne de plus : « les messieurs »", non: "Et lundi, ce sera une dame. Mardi, un piano. Tu écriras toute ta vie." },
        { t: "Une liste de ce qui a le droit d'entrer : du pain, du courrier, des images. Tout le reste, non", oui: true },
        { t: "Aucune : on fait confiance à l'étiquette", non: "Elle dit « fromage ». Elle le dira toujours." },
        { t: "La même, mais lue plus fort", non: "Les trompettes ont eu très peur. Le monsieur, non." }
      ],
      indices: [
        "On oublie toujours quelque chose, dans la liste de ce qui est mauvais.",
        "Qu'est-ce qui est plus court à écrire : tout ce qu'on craint, ou ce qu'on attend ?",
        "On décrit ce qu'on veut. Le reste n'entre pas."
      ],
      reussite: "Trois lignes. Du pain, du courrier, des images. Primo la sait déjà par cœur. « Et le fromage ? — Le vrai, on le mettra. » La caisse a un petit soupir.",
      trouve: "Liste d'autorisation : on décrit ce qui est valide, et l'on refuse tout le reste."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Les images, c'est un programme qui les reçoit. Il est très poli, lui aussi. Il lit l'étiquette. Pour chaque fichier, tu sais ce qu'il est vraiment ; lui, il ne le regarde pas.",
      demande: "Qu'est-ce qui s'affiche ? Trois lignes.",
      montre: ["def accepte(f):", "    return f[\"nom\"].endswith(\".png\")", "", "colis = [", "    {\"nom\": \"tour.png\", \"vrai\": \"image\"},", "    {\"nom\": \"brie.png\", \"vrai\": \"script\"},", "    {\"nom\": \"lettre.pdf\", \"vrai\": \"texte\"},", "]", "for f in colis:", "    print(accepte(f))"],
      reponses: ["True\nTrue\nFalse"],
      faux: [
        { t: "True\nFalse\nFalse", non: "Ce serait bien. Mais il ne regarde que la fin du nom. Et le script s'appelle <code>brie.png</code>." },
        { t: "True\nTrue\nTrue", non: "La lettre, il la refuse : elle ne se termine pas comme il faut." }
      ],
      preuve: { lang: "python" },
      indices: [
        "<code>endswith</code> : « est-ce que cela finit par ». Rien de plus.",
        "Il ne lit jamais <code>vrai</code>.",
        "Deux noms sur trois finissent par <code>.png</code>."
      ],
      reussite: "Le script est entré, avec son petit nom de fromage. Il est même passé devant la vraie image. On ne juge pas un fichier à son chapeau.",
      trouve: "Le nom et l'extension sont choisis par celui qui envoie. Ce qui compte, c'est le contenu."
    },
    {
      type: "toucher",
      recit: "La tour a aussi un pigeon. On lui donne une adresse, il en rapporte une image. Un visiteur lui a donné : <code>http://localhost/tour/dedans.png</code>. Le pigeon habite la tour. Il n'a même pas eu à frapper.",
      demande: "Que faut-il lui apprendre ?",
      choix: [
        { t: "À refuser <code>localhost</code>", non: "Et <code>127.0.0.1</code> ? Et <code>192.168.1.4</code> ? Il y a mille façons d'écrire « chez nous »." },
        { t: "À n'aller qu'aux adresses d'une liste : la météo, la plage, la gazette", oui: true },
        { t: "À demander au visiteur si c'est bien raisonnable", non: "Il répondra que oui." },
        { t: "À rapporter des images plus petites", non: "Une petite image d'une tour vide. Tout le monde comprendra très bien." }
      ],
      indices: [
        "Le visiteur, dehors, n'aurait jamais pu entrer. Le pigeon, si.",
        "C'est toujours la même idée que ce matin, avec Primo.",
        "Décris-lui où il a le droit d'aller."
      ],
      reussite: "Le pigeon apprend trois adresses, et les répète en marchant. Quant à l'image de la tour vide, Tison l'a rattrapée dans l'escalier. Il l'a mangée. « Elle était floue », dit-il.",
      trouve: "SSRF : un visiteur fait faire au serveur une visite qu'il ne pourrait pas faire. Parade : une liste d'adresses."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On récrit le programme des images. Cette fois, il ouvre chaque fichier, et range dans <code>type_reel</code> ce qu'il a vraiment vu. Il ne reste qu'à décider.",
      demande: "En deux lignes : si <code>type_reel</code> n'est ni <code>\"image/png\"</code> ni <code>\"image/jpeg\"</code>, lève une <code>ValidationError</code>, avec un message.",
      montre: ["def valider(type_reel):", "    @"],
      reponses: [
        'if type_reel not in {"image/png", "image/jpeg"}:\n    raise ValidationError("Type non autorisé")'
      ],
      faux: [
        { t: 'if type_reel in {"image/png", "image/jpeg"}:\n    raise ValidationError("Type non autorisé")', non: "Les images sont refusées, et les scripts passent. Il manque un petit mot de trois lettres." },
        { t: 'if type_reel == "text/x-python":\n    raise ValidationError("Type non autorisé")', non: "Celui-là, et pas les autres. C'est la vieille liste de Primo." },
        { t: 'if type_reel not in {"image/png", "image/jpeg"}:\n    print("Type non autorisé")', non: "Tu le dis très bien. Et tu le laisses entrer." }
      ],
      preuve: { lang: "python", dans: ["class ValidationError(Exception): pass", "@", "for t in (\"image/png\", \"image/jpeg\", \"text/x-python\", \"application/pdf\"):", "    try:", "        valider(t)", "        print(t, \": entre\")", "    except ValidationError:", "        print(t, \": reste dehors\")"], sortie: "image/png : entre\nimage/jpeg : entre\ntext/x-python : reste dehors\napplication/pdf : reste dehors" },
      indices: [
        "Un ensemble, entre accolades : ce qu'on accepte. Et « pas dedans » s'écrit <code>not in</code>.",
        "Pour refuser, on lève une erreur : <code>raise</code>.",
        "<code>if type_reel not in {…}:</code>, puis, décalé, <code>raise ValidationError(\"…\")</code>."
      ],
      reussite: "La caisse est ouverte dans la cour. Dedans, un monsieur en gants blancs, un oreiller, et un mètre ruban. « Bonjour, dit-il. Je suis le fromage. » On sent qu'il l'a beaucoup répété."
    }
  ],
  fin: "On le raccompagne à la grille, avec un vrai fromage, parce qu'on est polis. Il a percé un petit trou dans la caisse, et mesuré tout ce qu'il pouvait. Dans son carnet, un seul nombre : <em>queue, douze mètres.</em> Et dessous : <em>« Très ressemblante. »</em>",
  acquis: "Tu sais accepter ce que tu connais, refuser tout le reste, et ne jamais croire une étiquette.",
  suite: "« Ressemblante à quoi ? » dit la régente, d'une petite voix. La livreuse, qui avait porté la caisse, sort un petit carnet. Elle demande si « liste d'autorisation » s'écrit avec un <em>s</em> ou avec un <em>z</em>. Avec un <em>s</em>. Elle note. Demain, c'est dimanche. On change d'heure. Personne n'y pense."
};

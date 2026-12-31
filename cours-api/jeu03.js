/* Leçon 3 — « La Tour des choses perdues », épisode 3 : JSON, ses six sortes de valeurs, et les fautes qui cassent tout.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Une virgule de trop",
  decor: "tour-18",
  decorFin: "fente",
  avant: "En lisant le haut des réponses, que tout le monde jette, tu as trouvé un prénom. Là-dedans, il y a quelqu'un, qui s'appelle Repartie. Elle ne répond qu'aux lettres bien écrites, et Tison vient d'en rater dix.",
  serveur: {
    hote: "tour.valbraise.example", enveloppe: true,
    tables: { objets: [{ id: 6, quoi: "une couverture rouge", annee: 2026, trouve: true, lieu: "la colline aux chèvres" }] },
    regles: { objets: { quoi: { requis: true, texte: true }, annee: { nombre: true }, prix: { nombre: true }, trouve: { booleen: true }, lieu: { texte: true } } },
    prochain: { objets: 14 },
    entetes: { Server: "Repartie" }
  },
  debut: "Sa langue s'appelle JSON. Elle tient sur une main, plus un doigt : des objets, des listes, des textes, des nombres, vrai ou faux, et rien. Six sortes de choses, pas une de plus. Et au moindre signe de travers, toute la lettre revient. « Même pour une virgule ? » demande Tison. Surtout pour une virgule.",
  but: "Écris dans la langue de Repartie, sans une faute.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tison étale ses brouillons. Il a perdu une cuillère, et il l'a écrit quatre fois, de quatre façons. Trois sont revenues.",
      demande: "Laquelle est passée ?",
      montre: ["POST /objets", "", "@"],
      choix: [
        { t: "{ 'quoi': 'une cuillère' }", non: "Des guillemets simples. C'est plus joli, et c'est interdit." },
        { t: "{ quoi: \"une cuillère\" }", non: "Le nom d'un champ est un texte, lui aussi : il lui faut ses guillemets." },
        { t: "{ \"quoi\": \"une cuillère\" }", oui: true },
        { t: "{ \"quoi\": \"une cuillère\", }", non: "Une virgule annonce une suite. Il n'y en a pas : tout s'effondre." }
      ],
      preuve: { lang: "http", codes: "201" },
      indices: [
        "Des guillemets doubles, partout où il y a du texte.",
        "Même autour du nom du champ.",
        "Et rien après le dernier."
      ],
      reussite: "Une cuillère, une vraie, enregistrée. Tison regarde les trois autres avec rancune, puis les mange, pour qu'on n'en parle plus.",
      trouve: "JSON : guillemets doubles partout, noms compris, et jamais de virgule après le dernier."
    },
    {
      type: "toucher", code: true,
      recit: "Une bille, perdue au marché. Elle valait trois sous et demi. Le registre fait les comptes, à la fin de l'année : il faut qu'il puisse calculer avec.",
      demande: "Comment écrire son prix ?",
      montre: ["POST /objets", "", "{ \"quoi\": \"une bille\", \"prix\": @ }"],
      choix: [
        { t: "3,5", non: "Une virgule sépare deux choses. La tour lit « 3 », puis bute sur « 5 »." },
        { t: "3.5", oui: true },
        { t: "\"3.5\"", non: "Entre guillemets, c'est un texte qui ressemble à un nombre. On ne peut pas l'additionner." }
      ],
      preuve: { lang: "http", codes: "201" },
      indices: [
        "Un nombre n'a pas de guillemets.",
        "La virgule est déjà prise : elle sépare.",
        "Il reste le point."
      ],
      reussite: "La tour a compté la bille avec les autres. « Et si c'était un million ? » demande Tison. Pareil, sans espaces. Il part vérifier s'il a perdu un million.",
      trouve: "Un nombre s'écrit sans guillemets, avec un point. Vrai et faux : <code>true</code>, <code>false</code>, en minuscules."
    },
    {
      type: "toucher", code: true,
      recit: "Une boussole. Où l'a-t-on perdue ? Personne n'en a la moindre idée. C'est justement pour cela qu'on l'a perdue.",
      demande: "Comment dire « on ne sait pas », sans inventer ?",
      montre: ["POST /objets", "", "{ \"quoi\": \"une boussole\", \"lieu\": @ }"],
      choix: [
        { t: "null", oui: true },
        { t: "\"\"", non: "Un texte vide, c'est quand même un texte. Un endroit qui n'aurait pas de nom." },
        { t: "\"nulle part\"", non: "La tour ira chercher à « nulle part ». Il y a un village qui s'appelle comme ça." },
        { t: "rien", non: "Ce mot-là n'est pas dans sa langue." }
      ],
      preuve: { lang: "http", codes: "201" },
      indices: [
        "La sixième sorte de chose.",
        "Un seul mot, sans guillemets, en minuscules.",
        "Il veut dire : il n'y a rien ici, et c'est voulu."
      ],
      reussite: "« C'est différent de ne rien écrire du tout », dit le vieux facteur. Il a l'air de penser à autre chose. « Là, quelqu'un a pris la peine de l'écrire. »",
      trouve: "<code>null</code> : l'absence volontaire. Ni un texte vide, ni un oubli."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La dernière lettre du jour, c'est celle du facteur. Une trompette, perdue en 2019. On ne l'a pas retrouvée. Et l'endroit, il ne s'en souvient plus. L'enveloppe est prête.",
      demande: "Écris le corps, avec quatre champs dans l'ordre : <code>quoi</code> (\"une trompette\"), <code>annee</code>, <code>trouve</code>, <code>lieu</code>.",
      montre: ["POST /objets", "", "@"],
      reponses: ["{ \"quoi\": \"une trompette\", \"annee\": 2019, \"trouve\": false, \"lieu\": null }"],
      faux: [
        { t: "{ \"quoi\": \"une trompette\", \"annee\": \"2019\", \"trouve\": false, \"lieu\": null }", non: "Entre guillemets, 2019 n'est plus une année, c'est un mot." },
        { t: "{ \"quoi\": \"une trompette\", \"annee\": 2019, \"trouve\": \"false\", \"lieu\": null }", non: "« false » entre guillemets est un texte, et un texte n'est ni vrai ni faux." },
        { t: "{ \"quoi\": \"une trompette\", \"annee\": 2019, \"trouve\": false, \"lieu\": \"\" }", non: "Un texte vide, encore. Il ne sait plus : cela s'écrit autrement." },
        { t: "{ \"quoi\": \"une trompette\", \"annee\": 2019, \"trouve\": False, \"lieu\": null }", non: "Pas de majuscule : tout est en minuscules, dans cette langue." }
      ],
      preuve: { lang: "http", codes: "201" },
      indices: [
        "Une accolade, quatre paires séparées par des virgules, une accolade.",
        "Un texte, un nombre, un faux, un rien.",
        "Seuls les textes et les noms des champs ont des guillemets."
      ],
      reussite: "Pas une faute. La réponse ressort plus vite que d'habitude, un peu de travers, comme si on l'avait poussée d'un doigt content. Le facteur l'empoche sans la lire."
    }
  ],
  fin: "Tu connais assez sa langue pour demander autre chose. L'objet numéro 1. Le tout premier, il y a cent ans. La réponse met longtemps à sortir. « <em>\"quoi\": \"une petite dragonne\", \"trouve\": false, \"perdu_par\": null</em> ». Pas oublié : null. Quelqu'un a écrit rien, exprès, à la place de son nom.",
  acquis: "Tu sais lire et écrire du JSON, et reconnaître les fautes qui le cassent.",
  suite: "« Elle est dans sa propre liste », dit Tison tout bas. Un objet perdu, que personne n'a réclamé. Or tout le monde peut écrire sur cette liste, à condition de connaître les verbes. Il y en a cinq. L'un des cinq efface."
};

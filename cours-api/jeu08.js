/* Leçon 8 — « La Tour des choses perdues », épisode 8 : dessiner une API : ses ressources, ses adresses, ses liens, ses états.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Une maison sur une nappe",
  decor: "nappe",
  avant: "Repartie, une dragonne, répond depuis cent ans du haut d'une tour sans porte. Elle n'en sortira que le jour où plus personne ne lui demandera rien. Il faut donc bâtir ailleurs une maison qui réponde à sa place, et mieux qu'elle.",
  serveur: {
    hote: "maison.valbraise.example", enveloppe: true,
    tables: {
      objets: [{ id: 5, quoi: "une ombrelle", trouve: false }],
      personnes: [{ id: 12, nom: "Le facteur" }],
      recherches: [{ id: 40, objet: 5, personne: 12, statut: "en_cours" }]
    },
    regles: { recherches: { objet: { requis: true, nombre: true }, personne: { requis: true, nombre: true }, statut: { requis: true, parmi: ["en_cours", "terminee"] } } }
  },
  debut: "Minuit, l'auberge du port, une nappe en papier. Vous dessinez la Maison des Choses Retrouvées. Pas les murs : les adresses. Tison a dessiné la cheminée, quatre fois. « D'abord, dit le vieux facteur, de quoi les gens parlent-ils ? » Il a porté leurs lettres pendant cinquante ans. Il sait.",
  but: "Dessine une maison où l'on trouve tout.",
  etapes: [
    {
      type: "toucher",
      recit: "« Quelque chose de perdu. Quelqu'un qui cherche. La recherche elle-même, commencée tel jour, finie tel autre. Et ceux qui ont vu passer la chose. » Le facteur compte sur ses doigts. Tison écrit.",
      demande: "Quelles piles faut-il prévoir ?",
      choix: [
        { t: "Chercher, trouver, rendre, remercier", non: "Ce sont des verbes. On en a déjà cinq, ils vont devant, et ils suffisent." },
        { t: "Des objets, des personnes, des recherches, des témoins", oui: true },
        { t: "Une seule pile : tout", non: "Un gant, une dame et un mardi dans le même tiroir. Le facteur se tient la tête." }
      ],
      indices: [
        "Une pile range des choses, pas des actions.",
        "Lesquelles voudra-t-on lister, créer, corriger ?",
        "Le facteur vient d'en citer quatre."
      ],
      reussite: "Quatre piles, quatre rectangles sur la nappe. Tison ajoute une cheminée à chacun.",
      trouve: "Une ressource, c'est une chose qu'on voudra lister, créer, corriger."
    },
    {
      type: "toucher", code: true,
      recit: "La première personne à inscrire, ce sera Aglaé. C'est elle qui tient l'auberge, et elle a perdu une ombrelle. Elle apporte du café, et regarde la nappe avec inquiétude.",
      demande: "Quelle adresse dessiner pour inscrire quelqu'un ?",
      montre: ["@", "", "{ \"nom\": \"Aglaé\" }"],
      choix: [
        { t: "POST /inscrirePersonne", non: "Inscrire, c'est déjà ce que dit le verbe de devant." },
        { t: "PUT /personnes", non: "Cela remplacerait toute la pile. On n'échange pas une ville entière contre Aglaé." },
        { t: "POST /personnes", oui: true },
        { t: "GET /personnes/nouvelle", non: "GET ne fait que lire. Aglaé attendrait longtemps." }
      ],
      preuve: { lang: "http", codes: "201" },
      indices: [
        "Un verbe, puis un nom. Pas deux verbes.",
        "On ajoute quelqu'un à la pile.",
        "Le verbe qui crée, sur la pile entière."
      ],
      reussite: "Aglaé porte le numéro 13. « Ça porte bonheur, ici », dit-elle, et elle remet une bûche.",
      trouve: "Une opération : une méthode et un chemin. C'est un contrat, il ne change plus."
    },
    {
      type: "toucher", code: true,
      recit: "Aglaé cherche son ombrelle. Une recherche relie donc quelqu'un à quelque chose. Tison voudrait tout recopier dedans : son nom, sa rue, la couleur de ses yeux.",
      demande: "Comment la recherche dit-elle <em>qui</em> cherche ?",
      montre: ["POST /recherches", "", "{ \"objet\": 5, \"personne\": @, \"statut\": \"en_cours\" }"],
      choix: [
        { t: "13", oui: true },
        { t: "\"la dame de l'auberge\"", non: "Il y en a deux, et elles ne se parlent plus." },
        { t: "{ \"nom\": \"Aglaé\", \"rue\": \"du Port\" }", non: "Et le jour où elle déménage ? Il faudrait corriger toutes ses recherches, une par une." }
      ],
      preuve: { lang: "http", codes: "201" },
      indices: [
        "Aglaé a déjà sa fiche, dans la pile des personnes.",
        "Il suffit de dire laquelle.",
        "Chaque fiche a un numéro."
      ],
      reussite: "Un numéro. Il ne change jamais, il ne se dispute avec personne, et il mène à tout le reste. Tison efface les yeux d'Aglaé, à regret.",
      trouve: "Une ressource en désigne une autre par son numéro, sans la recopier."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier coin de nappe. Tison veut une adresse <em>/rendre</em>. Mais non : rendre, c'est une recherche qui change d'état. Elle était <code>\"en_cours\"</code>, elle devient <code>\"terminee\"</code>. Celle du facteur porte le numéro 40.",
      demande: "Écris la lettre qui la termine : le verbe et le chemin, une ligne vide, un corps avec <code>statut</code>.",
      reponses: ["PATCH /recherches/40\n\n{ \"statut\": \"terminee\" }"],
      faux: [
        { t: "POST /rendre\n\n{ \"statut\": \"terminee\" }", non: "404. Il n'y a pas de pile qui s'appelle ainsi. Quelle chose change ?" },
        { t: "PUT /recherches/40\n\n{ \"statut\": \"terminee\" }", non: "422. En remplaçant toute la fiche, tu as oublié l'objet et la personne." },
        { t: "PATCH /recherches\n\n{ \"statut\": \"terminee\" }", non: "Toutes les recherches de la ville, terminées d'un coup ? Il faut dire laquelle." },
        { t: "PATCH /recherches/40\n\n{ \"statut\": \"rendue\" }", non: "422. Cet état-là n'existe pas : relis le mot exact." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "Un seul champ change, sur une fiche qui existe.",
        "La pile des recherches, puis le numéro.",
        "Le corps : un champ, et le mot exact du récit."
      ],
      reussite: "Pas un verbe dans les adresses. Pas une action qui dépasse. « On dirait sa tour, dit le facteur, mais avec des fenêtres. » Il a les yeux rouges. Il dit que c'est la lampe."
    }
  ],
  fin: "À l'aube, la nappe est pleine : quatre piles, des numéros, des flèches, sept cheminées. Cela tient sur une table d'auberge, et cela peut remplacer une tour de cent ans. Aglaé veut débarrasser. Tison se couche sur la nappe, et grogne.",
  acquis: "Tu sais dessiner une API : des ressources, des opérations, des liens, des états.",
  suite: "Restent les murs. L'ancienne mercerie est à louer, sur la place. Tison a peint l'enseigne, et une partie de la vitrine. On ouvre demain. Il faudra savoir faire quatre gestes, toute la journée, sans jamais en rater un."
};

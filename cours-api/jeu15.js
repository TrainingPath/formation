/* Leçon 15 — « La Tour des choses perdues », épisode 15 : 401, se connecter, porter un jeton, et la clé d'une machine.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Le comptoir sans serrure",
  decor: "maison-6",
  avant: "Repartie a un vœu : voir la mer, de l'autre côté du mur. La Maison des Choses Retrouvées répond à presque tout le monde à sa place. Mais cette nuit, quelqu'un est entré, et a marqué « trouvé » sur quatre cents fiches.",
  serveur: {
    hote: "maison.valbraise.example", enveloppe: true, erreurs: true,
    tables: { objets: [{ id: 5, quoi: "une ombrelle", trouve: false }] },
    comptes: { "aglae@valbraise.example": ["ombrelle", { token: "mouette-42" }] },
    jetons: { "mouette-42": { sub: 13, role: "membre" }, "crabe-88": { sub: 13, role: "membre" } },
    acces: { "PATCH /objets": ["membre"], "POST /objets": ["membre"], "DELETE /objets": ["membre"] }
  },
  debut: "Quatre cents personnes devant la porte. « On m'écrit que mon chien est retrouvé ! » Il ne l'est pas. N'importe qui peut écrire au registre : il suffit de connaître l'adresse, et vous l'avez peinte sur tous les murs. Tison a mordu trois clients, par principe. « Il faudrait savoir à qui l'on parle », dit le facteur.",
  but: "Mets une serrure au comptoir, sans fermer la porte.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "On décide : lire reste libre. Pour écrire, il faudra dire qui l'on est. Quelqu'un essaie aussitôt. Il lit la fiche de l'ombrelle, puis la marque « trouvée ». Il n'a pas dit son nom.",
      demande: "Quels codes reçoit-il, l'un sous l'autre ?",
      montre: ["GET /objets/5", "###", "PATCH /objets/5", "", "{ \"trouve\": true }"],
      reponses: ["200\n401"],
      faux: [
        { t: "200\n403", non: "403, c'est « je sais qui tu es, et c'est non ». Là, on ne sait pas qui il est." },
        { t: "401\n401", non: "Lire reste libre : on ne va pas demander ses papiers à quelqu'un qui cherche son chien." },
        { t: "200\n200", non: "C'est exactement ce qui s'est passé cette nuit. Quatre cents fois." }
      ],
      preuve: { lang: "http", voir: "codes" },
      indices: [
        "La première lettre ne fait que lire.",
        "La seconde écrit, sans aucune preuve d'identité.",
        "« Qui es-tu ? », en trois chiffres."
      ],
      reussite: "« Qui es-tu ? » Il rougit, bredouille, et s'en va. La file, derrière, applaudit. Puis elle comprend qu'elle aussi devra répondre.",
      trouve: "Authentifier : établir qui parle. Sans preuve, ou avec une mauvaise : 401."
    },
    {
      type: "toucher",
      recit: "Chacun aura donc un mot de passe. Aglaé a choisi le sien, et elle demande, très bas, comment l'envoyer. Tison propose de l'écrire sur l'enveloppe : « Comme ça, on le voit bien. »",
      demande: "Où met-on un mot de passe ?",
      choix: [
        { t: "Dans l'adresse, après le point d'interrogation", non: "Les adresses traînent partout : dans les cahiers, dans l'historique, sur les captures d'écran." },
        { t: "Dans un en-tête à soi, bien visible", non: "Plus discret que l'adresse, mais on ne se connecte pas à chaque lettre. Une fois suffit." },
        { t: "Dans le corps d'un POST, vers <code>/auth/login</code>, et seulement en https", oui: true }
      ],
      indices: [
        "Dedans, pas dessus.",
        "Une adresse se recopie, se partage, se note.",
        "Le corps d'une lettre, fermée, qui voyage à l'abri."
      ],
      reussite: "Dedans, et bien fermée. En échange, la Maison lui rend un petit jeton. Aglaé le retourne entre ses doigts. Elle ne reverra plus jamais son mot de passe, et c'est très bien.",
      trouve: "<code>POST /auth/login</code>, identifiants dans le corps, en HTTPS. En retour : un jeton."
    },
    {
      type: "toucher", code: true,
      recit: "Le jeton d'Aglaé s'appelle <code>mouette-42</code>. Elle revient pour marquer son ombrelle, retrouvée pour de vrai. La Maison, elle, ne se rappelle rien : il faut montrer le jeton à chaque lettre.",
      demande: "Comment le présenter ?",
      montre: ["PATCH /objets/5", "@", "", "{ \"trouve\": true }"],
      choix: [
        { t: "X-Nom: Aglaé", non: "N'importe qui peut écrire Aglaé. Même Tison, et il l'écrit très mal." },
        { t: "Authorization: Bearer mouette-42", oui: true },
        { t: "Authorization: mouette-42", non: "401. Il manque un mot, juste avant : la façon de le présenter." },
        { t: "Content-Type: mouette-42", non: "415. Tu viens d'annoncer un corps écrit en mouette." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "Un en-tête dit <em>qui je suis</em>.",
        "Il est question d'autorisation.",
        "Puis un mot anglais, « porteur », et le jeton."
      ],
      reussite: "« Porteur », tout simplement. Celui qui le porte est cru sur parole. « Donc il ne faut pas le perdre », dit Aglaé. Au comptoir des objets perdus, tout le monde trouve cela très drôle.",
      trouve: "<code>Authorization: Bearer jeton</code>, à chaque requête : le serveur n'a pas de mémoire."
    },
    {
      type: "toucher",
      recit: "Sur le quai, l'horloge des marées consulte la liste toutes les heures. Personne derrière. Ni nom, ni adresse, ni mot de passe. C'est une horloge.",
      demande: "Que lui donner ?",
      choix: [
        { t: "Le jeton d'Aglaé, elle est gentille", non: "Si l'horloge se dérègle, on accusera Aglaé. Et il faudra changer les deux." },
        { t: "Une clé à elle, qu'on peut reprendre sans déranger personne", oui: true },
        { t: "Un mot de passe, qu'elle tapera toutes les heures", non: "Elle n'a que deux aiguilles." }
      ],
      indices: [
        "Un programme qui parle à un programme.",
        "On veut savoir que c'est lui, et pouvoir l'arrêter, lui seul.",
        "Une clé d'API : <code>X-API-Key</code>."
      ],
      reussite: "Une petite clé de cuivre, au nom de l'horloge. Trois jours plus tard, elle s'emballe et réclame la liste cent fois par minute. On reprend la clé. Aglaé n'a rien remarqué.",
      trouve: "Machine à machine : une clé d'API par client, dans <code>X-API-Key</code>, qu'on peut révoquer seule."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Aglaé a récupéré son ombrelle : la fiche 5 peut partir. Mais son jeton était périmé. Elle s'est reconnectée, et la Maison lui en a rendu un neuf. Elle a oublié ses lunettes. Tu écris pour elle.",
      demande: "Écris la lettre qui retire la fiche 5, avec son nouveau jeton.",
      montre: ["# la Maison a répondu : { \"token\": \"crabe-88\" }", "@"],
      reponses: ["DELETE /objets/5\nAuthorization: Bearer crabe-88"],
      faux: [
        { t: "DELETE /objets/5", non: "401. Qui es-tu ? Elle a déjà oublié qu'Aglaé vient de se connecter." },
        { t: "DELETE /objets/5?token=crabe-88", non: "401. Un jeton dans l'adresse finit dans tous les cahiers. La Maison refuse même de le regarder." },
        { t: "DELETE /objets/5\nAuthorization: crabe-88", non: "401. Il manque le mot anglais, entre les deux." }
      ],
      preuve: { lang: "http", codes: "204" },
      indices: [
        "Deux lignes : ce qu'on fait, puis qui l'on est.",
        "Le verbe qui efface, l'adresse de la fiche.",
        "L'en-tête d'autorisation, « porteur », et le jeton neuf."
      ],
      reussite: "204. L'ombrelle rentre chez elle. Aglaé l'ouvre, la referme, la regarde. « Elle était plus grande, dans mon souvenir. »"
    }
  ],
  fin: "Le coupable s'est dénoncé tout seul, très fier. C'est le commis. « Tout était marqué “perdu”. C'était déprimant. J'ai mis de l'ordre. » On lui a donné un badge de membre, comme à tout le monde. Il l'a regardé longtemps, à la lumière, d'un côté, puis de l'autre. « Et pour avoir un badge de chef ? »",
  acquis: "Tu sais demander qui parle, et porter la preuve de ton identité à chaque requête.",
  suite: "Il n'y a pas de badge de chef. Pourtant, deux jours plus tard, un badge de chef passe sous la porte. Tout y est : le numéro, le rôle, un sceau. Tison le renifle. « Il est faux. — Comment le sais-tu ? — Il sent la colle. » Il faudrait une meilleure raison."
};

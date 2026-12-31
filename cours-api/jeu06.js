/* Leçon 6 — « La Tour des choses perdues », épisode 6 : des noms, pas des verbes ; et une adresse qu'on devine.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "L'adresse que personne ne connaît",
  decor: "tour-24",
  avant: "Sur la fiche numéro 1, une seule chose est permise : la regarder. Quelqu'un en a donc décidé ainsi, il y a cent ans. Cette règle est écrite quelque part dans la tour, à une adresse que personne ne connaît.",
  serveur: {
    hote: "tour.valbraise.example", enveloppe: true,
    tables: {
      objets: [{ id: 6, quoi: "une couverture rouge", trouve: true }, { id: 8, quoi: "un chapeau", trouve: false }],
      "objets-rendus": [{ id: 1, quoi: "une chaussette", a: "Tison" }],
      contrats: [{ id: 1, annee: 1926, texte: "La tour s'ouvrira le jour où plus personne ne lui demandera rien.", signature: "une croix" }]
    },
    seul: { contrats: ["GET"] },
    entetes: { Server: "Repartie" }
  },
  debut: "Dans la sacoche, des lettres désespérées. <em>/retrouveMonParapluie</em>. <em>/faisVite</em>. <em>/supprimerLaHonteDuBalDeLaMairie</em>. Toutes reviennent : 404. Les gens écrivent des ordres. Or la tour ne range que des choses. Avant de deviner son secret, il faut apprendre comment elle nomme.",
  but: "Trouve l'adresse de la règle.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La première est signée « Désespérée, rue des Pluies ». Elle voulait lire toute la liste. Elle a écrit <em>GET /donneMoiTousLesObjets</em>, onze fois.",
      demande: "Comment fallait-il l'écrire ?",
      montre: ["@"],
      choix: [
        { t: "GET /getObjets", non: "Le verbe est déjà devant. Le dire deux fois ne la rend pas plus rapide." },
        { t: "GET /objet", non: "Un seul ? La pile porte un nom au pluriel." },
        { t: "POST /liste-des-objets", non: "Ce verbe-là ajoute. Elle voulait lire." },
        { t: "GET /objets", oui: true }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "Le verbe dit quoi faire. Le chemin dit à quoi.",
        "Le chemin est un nom, pas un ordre.",
        "Et la pile entière se dit au pluriel."
      ],
      reussite: "La liste ressort, longue comme le bras. Tison court la porter rue des Pluies. Il revient avec un gâteau et beaucoup de questions.",
      trouve: "L'adresse nomme une chose, au pluriel. L'action, c'est la méthode qui la dit."
    },
    {
      type: "toucher", code: true,
      recit: "« Fausse alerte. L'objet 8, mon chapeau, était sur ma tête. » Le monsieur a écrit <em>GET /objets/supprimer/8</em>. Il attend devant la porte, tête nue, par politesse.",
      demande: "Comment retirer sa fiche ?",
      montre: ["@"],
      choix: [
        { t: "DELETE /objets/8", oui: true },
        { t: "POST /supprimerObjet", non: "Un ordre, encore. Et lequel supprimer, au fait ?" },
        { t: "DELETE /objets?id=8", non: "Le numéro fait partie de l'adresse, pas des options. Là, tu vises toute la pile, et elle refuse." },
        { t: "GET /objets/8?action=supprimer", non: "GET ne fait que lire. Heureusement : la nuit, des robots se promènent et lisent tout." }
      ],
      preuve: { lang: "http", codes: "204" },
      indices: [
        "Parmi les cinq verbes, il y en a un qui efface.",
        "Le chapeau a une adresse : la pile, puis son numéro.",
        "Rien d'autre."
      ],
      reussite: "204 : c'est fait, il n'y a rien à ajouter. Le monsieur remet son chapeau, le soulève pour dire merci, et le remet.",
      trouve: "La pile : <code>/objets</code>. Un seul : <code>/objets/8</code>. Le numéro est dans le chemin."
    },
    {
      type: "toucher", code: true,
      recit: "Il existe une deuxième pile : les objets rendus à leur propriétaire. Tison propose quatre noms. Il les trouve tous très beaux. Un seul est à la façon de la tour.",
      demande: "Lequel ?",
      montre: ["GET @"],
      choix: [
        { t: "/ObjetsRendus", non: "La tour n'aime pas les majuscules. Elle doit se redresser, et il n'y a pas la place." },
        { t: "/objets-rendus", oui: true },
        { t: "/objets_rendus", non: "Ce trait-là traîne par terre. Elle préfère le petit tiret." },
        { t: "/objets-rendus.json", non: "L'adresse nomme la chose, pas la façon dont elle est écrite. Cela, c'est l'affaire des en-têtes." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "Tout en minuscules.",
        "Deux mots, séparés par un tiret.",
        "Et rien à la fin."
      ],
      reussite: "Une chaussette, rendue à Tison. « Ah, c'était elle ! » dit-il. Toujours la même façon de nommer. Un inconnu pourrait presque s'y promener dans le noir.",
      trouve: "Des noms, au pluriel, en minuscules, avec des tirets, sans extension."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dans le noir, justement. La règle de la tour est écrite, donc elle est rangée. C'est sûrement un contrat. Et comme il n'y a qu'une tour, c'est sûrement le premier de la pile.",
      demande: "Devine son adresse, et lis-le.",
      reponses: ["GET /contrats/1"],
      faux: [
        { t: "GET /contrat/1", non: "404. Toutes les piles de la tour ont un nom au pluriel." },
        { t: "GET /contrats", non: "La pile entière. Il y en a un seul dedans : vise-le, par son numéro." },
        { t: "GET /lireContrat/1", non: "404. Tu as écrit un ordre. La tour ne range que des choses." },
        { t: "GET /Contrats/1", non: "404. Elle ne se redresse toujours pas." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "Lire : tu connais le verbe.",
        "Le nom de la chose, au pluriel, en minuscules.",
        "Une barre, puis le numéro du premier."
      ],
      reussite: "200. Tu avais raison : bien nommée, une adresse se devine. Une date, vieille de cent ans. Une seule phrase. Et en guise de signature, une croix, un peu tremblée."
    }
  ],
  fin: "« <em>La tour s'ouvrira le jour où plus personne ne lui demandera rien.</em> » Tu relis. Puis tu regardes ta sacoche. Quatre mille huit cents lettres, rien que ce matin. Chaque question la garde enfermée un jour de plus. Y compris toutes les tiennes.",
  acquis: "Tu sais nommer une ressource, et deviner l'adresse d'une autre.",
  suite: "« Alors, on arrête de lui écrire ! » dit Tison. Toi, peut-être. Et les quatre mille huit cents autres ? Derrière vous, quelqu'un tousse. Un gant violet. « Vous lisez le haut des réponses, dit Maître Cachet. C'est bien dommage. » Le lendemain, la fente est murée."
};

/* Leçon 17 — « La Tour des choses perdues », épisode 17 : 401 et 403, les rôles, et « seulement si c'est le sien ».
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Le droit d'ajouter",
  decor: "maison-3",
  decorFin: "bureau",
  avant: "Il y a cent ans, un petit garçon au gant violet est entré dans la tour avec une petite dragonne, et il en est ressorti seul. Honorine l'a vu, et l'a raconté. Ce matin, Maître Cachet s'est présenté à la Maison, avec un vrai badge.",
  serveur: {
    hote: "maison.valbraise.example", enveloppe: true, erreurs: true,
    tables: { objets: [{ id: 1, quoi: "une petite dragonne", trouve: false }], temoins: [{ id: 1, objet: 1, personne: 107, certitude: 5, recit: "Il est ressorti tout seul." }] },
    sous: { temoins: ["objets", "objet"] },
    jetons: { "gant-2": { sub: 2, role: "membre" }, "canne-107": { sub: 107, role: "membre" }, "mouette-43": { sub: 13, role: "membre" } },
    acces: { "POST /objets/temoins": ["membre", "gestionnaire"], "PATCH /objets/temoins": ["sien"], "DELETE /objets/temoins": ["sien"], "PATCH /objets": ["gestionnaire"], "DELETE /objets": ["gestionnaire"] }
  },
  debut: "C'est écrit au milieu du badge : numéro 2, membre. Il a posé son gant à côté de son chapeau. Sa main, dessous, est une main ordinaire, avec un peu d'encre. « Je voudrais retirer un témoignage, dit-il. Sur la fiche numéro 1. S'il vous plaît. » Derrière lui, la file s'est tue.",
  but: "Dis à Maître Cachet ce qu'il a le droit de faire.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Il pousse sa lettre vers toi. Le badge est bon, le sceau tient. Le témoignage qu'il voudrait voir disparaître est celui d'Honorine.",
      demande: "Quel code lui répond la Maison ?",
      montre: ["DELETE /objets/1/temoins/1", "Authorization: Bearer gant-2"],
      reponses: ["403"],
      faux: [
        { t: "401", non: "« Qui es-tu ? » On le sait : c'est écrit sur le badge, et le badge est vrai." },
        { t: "204", non: "Ce serait fait, et Honorine aurait parlé pour rien." },
        { t: "404", non: "Il existe, ce témoignage. Le cacher, ce serait mentir." }
      ],
      preuve: { lang: "http", voir: "codes" },
      indices: [
        "On sait qui il est.",
        "A-t-il le droit d'effacer ce qu'une autre a dit ?",
        "Le nombre qu'elle lui a déjà répondu, une fois, là-haut."
      ],
      reussite: "Il lit les trois chiffres. Il les connaît. « Elle me répond la même chose », dit-il. Il n'a pas l'air en colère. Il a l'air de quelqu'un à qui l'on confirme une nouvelle.",
      trouve: "Authentifier : qui es-tu ? (401) Autoriser : en as-tu le droit ? (403)"
    },
    {
      type: "toucher", code: true,
      recit: "« Qui pourrait l'enlever, alors ? » demande quelqu'un, dans la file. Trois membres sont là : Maître Cachet, <code>gant-2</code> ; Honorine, <code>canne-107</code> ; Aglaé, <code>mouette-43</code>. Même rôle, tous les trois.",
      demande: "Avec quel badge la fiche partirait-elle ?",
      montre: ["DELETE /objets/1/temoins/1", "Authorization: Bearer @"],
      choix: [
        { t: "mouette-43", non: "Membre, elle aussi. Mais ce n'est pas elle qui a témoigné." },
        { t: "canne-107", oui: true },
        { t: "gant-2", non: "Il vient d'essayer. Recommencer avec le même badge n'y changera rien." }
      ],
      preuve: { lang: "http", codes: "204" },
      indices: [
        "Le rôle ne suffit pas à les départager.",
        "À qui est ce témoignage ?",
        "On compare le propriétaire de la fiche et le numéro du badge."
      ],
      reussite: "Honorine ouvre un œil. « Je ne l'enlèverai pas », dit-elle. Puis elle le referme. C'est son droit aussi.",
      trouve: "« Seulement si c'est le sien » : on compare le propriétaire de l'objet et le <code>sub</code> du jeton."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Toute la grille est affichée au mur, noir sur blanc. Lire : tout le monde. Témoigner : les membres. Effacer une fiche entière : les gestionnaires, et personne d'autre.",
      demande: "Un membre essaie d'effacer la fiche 1, puis quelqu'un sans badge. Quels codes ?",
      montre: ["DELETE /objets/1", "Authorization: Bearer mouette-43", "###", "DELETE /objets/1"],
      reponses: ["403\n401"],
      faux: [
        { t: "403\n403", non: "Au second, on ne peut pas dire « je sais qui tu es » : il n'a rien montré." },
        { t: "401\n401", non: "La première a un badge, et il est bon. On sait qui elle est." },
        { t: "401\n403", non: "C'est dans l'autre sens. Lequel des deux est inconnu ?" }
      ],
      preuve: { lang: "http", voir: "codes" },
      indices: [
        "La première est connue, et n'a pas le droit.",
        "Le second n'est même pas connu.",
        "Deux nombres différents."
      ],
      reussite: "Tison avait proposé de cacher le bouton « effacer » : ni vu, ni connu. Mais par le tuyau de cuivre, il n'y a pas de boutons. C'est la Maison qui vérifie, à chaque lettre.",
      trouve: "D'abord la grille : qui peut quoi. Et c'est l'API qui la vérifie, jamais l'écran."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il ne proteste pas. Il reste là. « Je ne peux pas l'enlever. Est-ce que je peux… en ajouter un ? » Il l'a déjà écrit. Le papier est jauni, plié en huit. Il le porte sur lui depuis longtemps.",
      demande: "Écris le haut de sa lettre : ce qu'elle fait, puis qui il est. Son badge : <code>gant-2</code>.",
      montre: ["@", "", "{ \"personne\": 2, \"certitude\": 5, \"recit\": \"C'était moi.\" }"],
      reponses: ["POST /objets/1/temoins\nAuthorization: Bearer gant-2"],
      faux: [
        { t: "POST /objets/1/temoins", non: "401. Cette fois, justement, il veut qu'on sache qui il est." },
        { t: "PATCH /objets/1/temoins/1\nAuthorization: Bearer gant-2", non: "403. Il récrirait les mots d'Honorine. Ce ne sont pas les siens." },
        { t: "POST /objets/1\nAuthorization: Bearer gant-2", non: "405. On n'ajoute rien à une fiche. On ajoute aux témoins qui sont dessous." }
      ],
      preuve: { lang: "http", codes: "201" },
      indices: [
        "Un témoin de plus, sous la fiche 1.",
        "Le verbe qui ajoute, et l'adresse des témoins de cette fiche.",
        "Puis l'en-tête d'autorisation, avec le porteur et son badge."
      ],
      reussite: "201. Personne n'applaudit. Personne ne tousse. Honorine sourit, les yeux fermés. « Cent ans, dit-elle. Il a pris son temps. »"
    }
  ],
  fin: "« Elle avait des taches d'encre sur le dos, dit-il. Elle mettait ses pattes partout. J'avais six ans. On m'a donné une plume. On m'a dit : fais une croix, ici, et elle ne manquera jamais de rien. » Il remet son chapeau, à l'envers. « C'était vrai. On lui a écrit tous les jours. »",
  acquis: "Tu sais distinguer qui l'on est et ce qu'on a le droit de faire, jusqu'à chaque objet.",
  suite: "Il s'en va avant qu'on ait trouvé quoi répondre. Le lendemain, dans toute la ville, les vitrines sont noires. Elles sont enchantées : elles affichaient les réponses de la Maison, pour les passants. « On n'a pourtant rien touché ! » dit Tison. Si. On a mis des serrures."
};

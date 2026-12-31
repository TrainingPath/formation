/* Leçon 16 — « Ça vient d'en haut », épisode 16 : NULL ou NOT NULL d'après le mini, UNIQUE pour un 1:1, la date dans la clé, une fiche qu'on peut enfin remplir.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "Case obligatoire",
  decor: "cases-gargouille",
  decorFin: "cases-paillasson",
  avant: "L'ordre tourne tout seul depuis trente ans. On a commencé à descendre. Mais la gargouille ne laisse pas entrer la vieille dame.",
  debut: "Jeudi. Il pleut sur la vieille dame, et sur son petit arbre. La gargouille est en pierre, et elle est désolée. « Sans chef, la fiche est refusée. Ce n'est pas moi, c'est la case. » Sur son registre : <code>idChef</code>. Et à côté, en rouge, deux mots : <code>NOT NULL</code>.",
  but: "Savoir quelles cases ont le droit de rester vides.",
  etapes: [
    {
      type: "ecrire",
      recit: "Tu t'assieds à côté d'elle, sous l'auvent. On relit le registre, une clé étrangère après l'autre. Pour chacune, on remonte au modèle. On regarde le mini.",
      demande: "Pour chaque clé étrangère : O si elle est obligatoire (<code>NOT NULL</code>), V si elle peut rester vide (<code>NULL</code>).",
      montre: ["# 1  le village d'une créature", "CREATURE 1,1 --( VENIR )-- 0,n VILLAGE", "# 2  la tente d'une créature", "CREATURE 0,1 --( DORMIR )-- 0,n TENTE", "# 3  le nid d'un œuf", "OEUF 1,1 --( CONTENIR )-- 0,n NID", "# 4  le bureau d'un parapluie perdu", "PARAPLUIE 0,1 --( RANGER )-- 0,n BUREAU"],
      reponses: ["OVOV", "O V O V", "O, V, O, V"],
      faux: [
        { t: "VOVO", non: "C'est l'inverse. Le mini à 1 oblige. Le mini à 0 permet." },
        { t: "OVOO", non: "Un parapluie perdu dont on ne sait pas où il est. C'est même la définition." }
      ],
      preuve: { lang: "python", dans: ["import re", "print(\"\".join(\"VO\"[int(mini)] for mini in re.findall(r\"^[A-Z]+ ([01]),1 \", \"\"\"", "@", "\"\"\", re.M)))"], sortie: "OVOV" },
      indices: [
        "Regarde la cardinalité de gauche : c'est elle qui donne la clé étrangère.",
        "Son mini : 0, ou 1 ?",
        "Pense à Onyx, sur sa branche. Que met-on dans sa case « tente » ?"
      ],
      reussite: "La gargouille suit du doigt. « Donc, une case vide, ce n'est pas forcément un oubli ? » Non. Quelquefois, c'est la réponse. Elle regarde la vieille dame autrement.",
      trouve: "Mini 1 : clé étrangère <code>NOT NULL</code>. Mini 0 : <code>NULL</code> autorisé."
    },
    {
      type: "toucher", code: true,
      recit: "« Et un billet n'est qu'à une seule personne, j'espère ? » Elle a raison : <code>CREATURE 1,1 --( TENIR )-- 0,1 BILLET</code>. On met le numéro dans <code>CREATURE</code>. Aussitôt, le malin de l'autre vendredi revient, avec sa photocopie.",
      demande: "Que faut-il ajouter à la clé étrangère ?",
      montre: ["BILLET( #numero )", "CREATURE( #idCreature, nom,", "  #numero -> BILLET @ )"],
      choix: [
        { t: "NULL", non: "Il n'aurait même plus besoin de photocopie." },
        { t: "UNIQUE", oui: true },
        { t: "NOT NULL", non: "Il en a un, de numéro. Le même qu'un autre, voilà tout." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "le billet 7", dans: "BILLET", numero: 7 },
        { dit: "Gaspard, avec le billet 7", dans: "CREATURE", idCreature: 1, nom: "Gaspard", numero: 7 },
        { dit: "le malin, avec le billet 7 aussi", dans: "CREATURE", idCreature: 2, nom: "Malin", numero: 7, non: true },
        { dit: "le malin, sans billet du tout", dans: "CREATURE", idCreature: 3, nom: "Malin", numero: null, non: true }
      ] },
      indices: [
        "Une clé étrangère peut se répéter : vingt gnomes viennent de Bise.",
        "Ici, il ne faut pas qu'elle se répète.",
        "1:1 : jamais deux fois la même valeur."
      ],
      reussite: "La photocopie est refusée, pour la seconde fois. « J'aurai essayé », dit le malin. Il a un vrai billet, d'ailleurs. Le 214. Il le trouvait moins élégant.",
      trouve: "1:1 : une clé étrangère d'un seul côté, avec <code>UNIQUE</code>, pour qu'elle ne se répète pas."
    },
    {
      type: "toucher", code: true,
      recit: "Flamberge passe la tête entre deux gouttes. « Et mes trois visites au bureau 12 ? » On l'avait promis, au septième étage : <em>plus bas, on y pensera.</em> On y est.",
      demande: "Comment finir la table, pour que les trois visites y entrent ?",
      montre: ["RECEVOIR( #billet, #idBureau, @ )"],
      choix: [
        { t: "jour, duree", non: "Une seule visite par couple. 2011 et mardi restent sur le palier." },
        { t: "#jour, duree", oui: true },
        { t: "jour", non: "Le jour est noté, mais il ne compte pas dans la clé. Et la durée est perdue." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "Flamberge au bureau 12, en 2003", dans: "RECEVOIR", billet: 3, idBureau: 12, jour: "2003-03-13", duree: 4 },
        { dit: "Flamberge au bureau 12, en 2011", dans: "RECEVOIR", billet: 3, idBureau: 12, jour: "2011-10-06", duree: 4 },
        { dit: "Flamberge au bureau 12, l'autre mardi", dans: "RECEVOIR", billet: 3, idBureau: 12, jour: "2028-04-11", duree: 4 },
        { dit: "encore l'autre mardi, par erreur", dans: "RECEVOIR", billet: 3, idBureau: 12, jour: "2028-04-11", duree: 4, non: true }
      ] },
      indices: [
        "Le couple se répète. Qu'est-ce qui ne se répète pas ?",
        "Il faut que cela fasse partie de la clé.",
        "Et la durée, elle, est seulement portée."
      ],
      reussite: "2003, 2011, 2028. Trois lignes. « Trois fois quatre minutes, dit Flamberge. En vingt-cinq ans. » La gargouille fait le calcul. Elle préférerait ne pas l'avoir fait.",
      trouve: "Si le même couple peut revenir, la date entre dans la clé de la table."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste la ligne rouge. Tu prends un crayon. Un employé a un chef, ou n'en a pas. Il a toujours un bureau, et ce bureau n'est qu'à lui. Il pleut de plus en plus fort.",
      demande: "Complète les deux clés étrangères, <code>idChef</code> puis <code>idBureau</code> : la flèche, et derrière, <code>NULL</code>, <code>NOT NULL</code> ou <code>UNIQUE</code>, selon le cas.",
      montre: ["BUREAU( #idBureau, etage )", "EMPLOYE( #idEmploye, nom, @ )"],
      reponses: ["#idChef -> EMPLOYE NULL, #idBureau -> BUREAU NOT NULL UNIQUE", "#idChef -> EMPLOYE NULL, #idBureau -> BUREAU UNIQUE", "#idChef -> EMPLOYE, NULL, #idBureau -> BUREAU, NOT NULL, UNIQUE"],
      faux: [
        { t: "#idChef -> EMPLOYE NOT NULL, #idBureau -> BUREAU NOT NULL UNIQUE", non: "C'est exactement ce qui est écrit en rouge. Elle est toujours sous la pluie." },
        { t: "#idChef -> EMPLOYE NULL, #idBureau -> BUREAU NOT NULL", non: "Deux personnes au même bureau, sur la même chaise. La tienne, par exemple." },
        { t: "#idChef -> EMPLOYE UNIQUE, #idBureau -> BUREAU NOT NULL UNIQUE", non: "Un chef n'aurait plus qu'un seul subordonné. Et il en faudrait toujours un." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "les bureaux 1, 2, 3 et 4", dans: "BUREAU", idBureau: [1, 2, 3, 4], etage: [0, 1, 2, 3] },
        { dit: "n° 1, sans chef, au bureau 1", dans: "EMPLOYE", idEmploye: 1, nom: "?", idChef: null, idBureau: 1 },
        { dit: "la Licorne, chef : le 1, au bureau 2", dans: "EMPLOYE", idEmploye: 2, nom: "Licorne", idChef: 1, idBureau: 2 },
        { dit: "l'Hydre, chef : le 1 aussi, au bureau 3", dans: "EMPLOYE", idEmploye: 5, nom: "Hydre", idChef: 1, idBureau: 3 },
        { dit: "un stagiaire, chef : le 1, au bureau 2", dans: "EMPLOYE", idEmploye: 3, nom: "stagiaire", idChef: 1, idBureau: 2, non: true },
        { dit: "quelqu'un, sans bureau", dans: "EMPLOYE", idEmploye: 4, nom: "?", idChef: 1, idBureau: null, non: true },
        { dit: "quelqu'un, chef : le 99, qui n'existe pas", dans: "EMPLOYE", idEmploye: 6, nom: "?", idChef: 99, idBureau: 4, non: true },
        { dit: "quelqu'un, au bureau 77, qui n'existe pas", dans: "EMPLOYE", idEmploye: 7, nom: "?", idChef: null, idBureau: 77, non: true }
      ] },
      indices: [
        "« Ou n'en a pas » : mini 0. « Toujours » : mini 1.",
        "« Ce bureau n'est qu'à lui » : il ne se répète pas.",
        "Deux morceaux, séparés par une virgule, et chacun a sa flèche."
      ],
      reussite: "La gargouille relit. Un petit <code>NULL</code>, là où il y avait du rouge. Quelque chose craque, dans la pierre : c'est son genou. Elle s'écarte. « Entrez, Madame. »"
    }
  ],
  fin: "La vieille dame s'essuie longuement les pieds. Elle regarde la pièce, le cadre, le tiroir. « Tiens, dit-elle. On a déplacé l'armoire. » Tison se penche vers toi : « Elle est déjà venue ? » On ne lui a jamais demandé son nom. Personne n'y avait pensé.",
  acquis: "Tu sais dire quelle clé étrangère est obligatoire, laquelle est unique, et quand la date entre dans la clé.",
  suite: "Elle pose son arbre sur l'appui de la fenêtre. Juste au bon endroit : le bois a gardé un rond plus clair. « Bon, dit-elle en retroussant ses manches. On en est où ? » Dehors, il reste quatre cent onze personnes. Et cinq jours."
};

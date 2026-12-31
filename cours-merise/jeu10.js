/* Leçon 10 — « Ça vient d'en haut », épisode 10 : une entité reliée à elle-même, les rôles, le mini 0 du sommet, la clé qui montre sa propre table.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "Article 1",
  decor: "cases-basilic",
  decorFin: "cases-refusee",
  avant: "La tartine de Tison passe pour la deuxième fois, de haut en bas. Et une tartine ne remonte pas.",
  debut: "Vendredi. Neuvième étage. On entre à reculons, à cause du regard. « Vous pouvez vous retourner », dit une voix très douce. Le Basilic est en pot, au bord de la fenêtre. Il sent merveilleusement bon. C'est lui qui tient l'organigramme : qui est le chef de qui.",
  but: "Dessiner une hiérarchie, jusqu'en haut.",
  etapes: [
    {
      type: "toucher",
      recit: "Il a deux tiroirs : <code>CHEF</code> et <code>EMPLOYE</code>. La Licorne est dans les deux. La Sphinge aussi. Tout le monde est dans les deux. « Quand l'un déménage, soupire le Basilic, je corrige un tiroir, et j'oublie l'autre. »",
      demande: "Comment dessiner cela ?",
      choix: [
        { t: "Une seule entité, <code>EMPLOYE</code>, reliée à elle-même", oui: true },
        { t: "Deux entités, et l'on recopie plus soigneusement", non: "Il est très soigneux. Il a même des gouttes de rosée." },
        { t: "Une entité par étage", non: "Le jour où l'on ajoute un étage, il faut refaire le modèle." },
        { t: "Une propriété <code>nomDuChef</code>, dans <code>EMPLOYE</code>", non: "Le nom du chef est déjà écrit : sur la fiche du chef." }
      ],
      indices: [
        "Un chef, c'est un employé. Avec quelqu'un en dessous.",
        "Une donnée, un seul endroit : un seul tiroir.",
        "Rien n'interdit à un trait de revenir d'où il part."
      ],
      reussite: "Un seul tiroir. Un trait part d'<code>EMPLOYE</code>, fait une jolie boucle, et revient à <code>EMPLOYE</code>. Le Basilic frémit de toutes ses feuilles. Cela embaume la pièce.",
      trouve: "Réflexive : les deux pattes de l'association touchent la même entité."
    },
    {
      type: "toucher",
      recit: "<code>EMPLOYE --( ENCADRER )-- EMPLOYE</code>. On relit. « La Sphinge encadre la Licorne ? demande Tison. Ou la Licorne encadre la Sphinge ? » Le dessin n'en dit rien. Le Basilic en perd une feuille.",
      demande: "Que faut-il écrire, sur chaque patte ?",
      choix: [
        { t: "Un prénom", non: "Il y a quarante employés, et deux pattes." },
        { t: "Un rôle : « chef » d'un côté, « subordonné » de l'autre", oui: true },
        { t: "Une petite flèche vers le haut", non: "Il y en a déjà une sur chaque porte, sur chaque tampon et sur les serviettes. Cela n'a jamais aidé personne." },
        { t: "Rien : cela se devine à la tête des gens", non: "La Licorne prend toujours l'air du chef. C'est la corne." }
      ],
      indices: [
        "C'est la même entité des deux côtés, mais pas la même casquette.",
        "On doit pouvoir dire qui encadre qui.",
        "Un mot par patte."
      ],
      reussite: "Deux casquettes, pour la même personne : subordonné quand elle monte, chef quand on monte la voir. La Sphinge essaie les deux devant la vitre. L'une lui va mieux.",
      trouve: "Sur une réflexive, chaque patte porte un rôle. Sans lui, on ne sait pas la lire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Un chef a plusieurs subordonnés, ou aucun, récite le Basilic. Un subordonné n'a jamais deux chefs. » Tison lève la patte. « Et celui qui est tout en haut, c'est qui, son chef ? » Un silence. On ne lui avait jamais demandé.",
      demande: "Écris les deux pattes, une par ligne : <code>côté chef</code>, puis <code>côté subordonne</code>, avec leurs cardinalités. Pense à celui d'en haut.",
      montre: ["EMPLOYE --( ENCADRER )-- EMPLOYE", "  @"],
      reponses: ["côté chef 0,n\ncôté subordonne 0,1"],
      faux: [
        { t: "côté chef 0,n\ncôté subordonne 1,1", non: "Chacun a exactement un chef. Même celui d'en haut ? Alors, il n'est pas en haut." },
        { t: "côté chef 1,n\ncôté subordonne 0,1", non: "Tout employé encadrerait donc quelqu'un. Et toi, au rez-de-chaussée, tu encadres qui ? Le tiroir ?" },
        { t: "côté chef 0,1\ncôté subordonne 0,n", non: "Un seul subordonné par chef, et autant de chefs qu'on veut. C'est à peu près l'impression qu'on a, ici. Mais non." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "la Sphinge encadre la Licorne", dans: "ENCADRER", chef: "Sphinge", subordonne: "Licorne" },
        { dit: "la Sphinge encadre aussi un stagiaire", dans: "ENCADRER", chef: "Sphinge", subordonne: "stagiaire" },
        { dit: "le Centaure encadre aussi la Licorne", dans: "ENCADRER", chef: "Centaure", subordonne: "Licorne", non: true },
        { dit: "le stagiaire n'encadre personne", sans: "ENCADRER", chef: "stagiaire" },
        { dit: "celui d'en haut n'a pas de chef", sans: "ENCADRER", subordonne: "celui d'en haut" }
      ] },
      indices: [
        "Pour <em>un</em> employé, comme chef : combien de personnes encadre-t-il, au moins, au plus ?",
        "Pour <em>un</em> employé, comme subordonné : combien de chefs, au plus ?",
        "Et au moins ? Il y en a forcément un, quelque part, qui n'en a pas."
      ],
      reussite: "Zéro ou un : quelqu'un, tout en haut, n'a personne au-dessus de lui. « C'est logique », dit le Basilic. Puis il ouvre le grand registre, et il pâlit. Pour une plante, c'est sérieux.",
      trouve: "Une hiérarchie a presque toujours un mini 0 côté subordonné : le sommet n'a pas de chef."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il te montre où l'écrire, « pour plus tard », dans la marge. Une table, et une clé étrangère qui montre… la même table. Comme un doigt qui se retourne.",
      demande: "Écris la table <code>EMPLOYE</code> : <code>idEmploye</code>, <code>nom</code>, <code>idChef</code>. Dessous, la flèche de <code>idChef</code>, puis une virgule, et <code>NULL</code> s'il peut rester vide.",
      reponses: ["EMPLOYE( #idEmploye, nom, #idChef )\nidChef -> EMPLOYE, NULL", "EMPLOYE( #idEmploye, nom, #idChef -> EMPLOYE, NULL )", "EMPLOYE( #idEmploye, nom, idChef )\nidChef -> EMPLOYE, NULL"],
      faux: [
        { t: "EMPLOYE( #idEmploye, nom, #idChef )\nidChef -> EMPLOYE", non: "Sans <code>NULL</code>, la case du chef est obligatoire. Et celui d'en haut reste dehors." },
        { t: "EMPLOYE( #idEmploye, nom, #idChef )\nidChef -> CHEF, NULL", non: "On vient de jeter ce tiroir-là. Il est dans le couloir." },
        { t: "EMPLOYE( #idEmploye, nom )", non: "Et le chef ? Le trait a disparu en descendant." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "n° 1, tout en haut, sans chef", dans: "EMPLOYE", idEmploye: 1, nom: "?", idChef: null },
        { dit: "n° 2, son chef est le 1", dans: "EMPLOYE", idEmploye: 2, nom: "Sphinge", idChef: 1 },
        { dit: "n° 3, son chef est le 2", dans: "EMPLOYE", idEmploye: 3, nom: "Licorne", idChef: 2 },
        { dit: "n° 4, son chef est le 99", dans: "EMPLOYE", idEmploye: 4, nom: "un imposteur", idChef: 99, non: true }
      ] },
      indices: [
        "Une réflexive 1:N ne demande pas de table en plus : une clé étrangère suffit.",
        "La flèche s'écrit <code>-></code>, et montre une table.",
        "Celle-ci montre la table où elle se trouve."
      ],
      reussite: "Un imposteur avait un chef imaginaire. Il s'en va. Les autres s'emboîtent, de bas en haut. Et, au sommet, une case vide, bien propre. On dirait une fenêtre."
    }
  ],
  fin: "« C'est juste, dit le Basilic. Mais il y a l'article 1. <em>Chacun a un chef. Sans exception.</em> » Et, du bout d'une feuille, délicatement, il change ton 0 en 1. Une vieille fiche glisse du registre. Employée n° 1. Case « chef » : vide. En travers, un tampon : REFUSÉE.",
  acquis: "Tu sais relier une entité à elle-même, et laisser le sommet sans chef.",
  suite: "« Qui était-ce ? — Quelqu'un d'incomplet. Il y a trente ans. » Toi, tu comptes sur tes doigts. Si chacun a un chef, sans exception, alors celui d'en haut… « Il y a de l'eau sous la porte du dixième ! » crie Tison. C'est l'étage du Kraken."
};

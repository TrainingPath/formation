/* Leçon 15 — « Pendant qu'Enclume tombe », épisode 15 : lea, [registre], avancer une adresse, une adresse qui mène à une autre.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pendant qu'Enclume tombe",
  titre: "La manœuvre 47",
  decor: "rayons-7",
  decorFin: "plongeon-6",
  avant: "Enclume ne tombe pas : elle plonge. Sa pilote a sauté pour rattraper un tout petit dragon tombé des bagages, et Enclume plonge derrière eux. Vos coups d'aile l'ont ralentie.",
  debut: "Avant de sauter, la pilote a pris le temps de ranger une page. Pas sur le bureau : quelqu'un aurait pu y toucher. Elle a laissé une boîte, et dans cette boîte, le numéro d'une autre boîte. « Un jeu de piste », dit Tison. Il reste sept secondes.",
  but: "Suis les adresses jusqu'à la manœuvre 47.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Un tiroir peut contenir un nombre. Il peut aussi contenir une adresse : alors, il <em>montre</em> une boîte. Encore faut-il y mettre la bonne chose.",
      demande: "Quelle ligne fait que <code>rbx</code> montre la boîte <code>page</code> ?",
      montre: ["section .data", "  page dq 47", "section .text", "  @", "  mov rax, [rbx]"],
      choix: [
        { t: "mov rbx, [page]", non: "Tu as pris le contenu. Illico est allé ouvrir la boîte numéro 47, qui n'existe pas." },
        { t: "mov rbx, 47", non: "Même accident : 47 n'est pas une adresse." },
        { t: "lea rbx, [page]", oui: true },
        { t: "add rbx, page", marche: true, non: "Cela ne marche que si <code>rbx</code> était vide. Ce serait un coup de chance." }
      ],
      preuve: { lang: "asm", sortie: "47", dans: ["mov rbx, 8", "@"] },
      indices: [
        "On veut l'adresse, pas ce qu'il y a dedans.",
        "<em>Load effective address</em>.",
        "Trois lettres, et des crochets qui, cette fois, ne lisent rien."
      ],
      reussite: "<code>rbx</code> montre la boîte. Il ne sait pas ce qu'elle contient. Il sait où elle est, et c'est déjà beaucoup.",
      trouve: "<code>lea</code> prend l'adresse, sans lire. <code>[rbx]</code> lit ce qu'il y a au bout."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le chapitre des manœuvres est rangé page après page. Illico pose le doigt sur la première, puis avance. Il compte en octets, évidemment.",
      demande: "À quelle page s'arrête-t-il ?",
      montre: ["section .data", "  pages dq 45, 46, 47, 48", "section .text", "  lea rbx, [pages]", "  add rbx, 16", "  mov rax, [rbx]"],
      reponses: ["47"],
      faux: [
        { t: "46", non: "Un pas fait huit octets. Il en a fait seize." },
        { t: "61", non: "Il a avancé l'<em>adresse</em>, pas le nombre qui est au bout." },
        { t: "45", non: "C'était avant d'avancer." }
      ],
      preuve: { lang: "asm" },
      indices: [
        "Chaque page occupe huit octets.",
        "Seize octets, cela fait deux pages.",
        "En partant de la première."
      ],
      reussite: "La page 47. Dans le livre, elle manque. Il n'y a que son numéro, et dessous, au crayon : <em>suis_moi</em>.",
      trouve: "Avancer d'une case <code>dq</code>, c'est ajouter 8 à l'adresse."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La boîte <code>suis_moi</code> contient une adresse. Au bout, un nombre qu'Enclume remet à jour à chaque instant. Une boîte qui montre une boîte.",
      demande: "Quel nombre y a-t-il au bout ?",
      montre: ["section .data", "  retard dq 40", "  suis_moi dq retard", "section .text", "  mov rbx, [suis_moi]", "  mov rax, [rbx]"],
      reponses: ["40"],
      faux: [
        { t: "0", non: "Suis le chemin en deux temps : d'abord l'adresse, ensuite ce qu'elle montre." },
        { t: "retard", non: "C'est le nom de la boîte où l'on arrive. Qu'y a-t-il dedans ?" }
      ],
      preuve: { lang: "asm" },
      indices: [
        "Première ligne : <code>rbx</code> reçoit une adresse.",
        "C'est l'adresse de <code>retard</code>.",
        "Deuxième ligne : on ouvre cette boîte-là."
      ],
      reussite: "Quarante pas de retard. Exactement ce qu'ont coûté quatre coups d'aile. Vous vous rappelez comme vous étiez contents.",
      trouve: "Deux lectures de suite : on suit une adresse, puis celle qu'on y trouve."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière piste. La boîte <code>guide</code> montre deux cases voisines : le numéro de la manœuvre, puis le nombre de gestes qu'elle demande.",
      demande: "En deux lignes, mets dans <code>rax</code> le nombre de gestes, en suivant <code>guide</code> avec <code>rbx</code>.",
      montre: ["section .data", "  manoeuvre dq 47, 3", "  guide dq manoeuvre", "section .text", "  @"],
      reponses: ["mov rbx, [guide]\nmov rax, [rbx + 8]"],
      faux: [
        { t: "mov rbx, [guide]\nmov rax, [rbx]", non: "C'est la première case : le numéro. Les gestes sont dans la suivante." },
        { t: "lea rbx, [guide]\nmov rax, [rbx + 8]", non: "Tu montres <code>guide</code> elle-même. Il fallait suivre l'adresse qu'elle contient." },
        { t: "mov rbx, [guide]\nmov rax, [rbx + 1]", non: "Un octet plus loin, on est encore dans la même case." },
        { t: "mov rax, [manoeuvre + 8]", marche: true, non: "Cela tombe juste, parce que tu vois la boîte. La pilote, elle, n'a laissé que <code>guide</code>." }
      ],
      preuve: { lang: "asm", sortie: "3", affiche: true },
      indices: [
        "La première ligne lit une adresse dans <code>guide</code>.",
        "La seconde lit au bout de cette adresse, un peu plus loin.",
        "Une case <code>dq</code> plus loin, en octets."
      ],
      reussite: "« Un : tout replier, et rattraper le retard. Deux : passer dessous. Trois : ouvrir les deux ailes <em>ensemble</em>. » Le dernier mot est souligné trois fois."
    }
  ],
  fin: "« Les deux ailes », relit Tison. À droite, il y a vous. À gauche… Vous vous tournez vers le mur. Depuis des heures, vous lui claquez des tiroirs au nez. Il va falloir lui parler. Et lui dire qu'on s'est trompé. Tison verdit, ce qui, sur un dragon turquoise, se voit à peine.",
  acquis: "Tu sais prendre une adresse, la faire avancer, et la suivre.",
  suite: "Lui parler, mais comment ? En cognant ? Avec des nombres ? Dehors, il existe une grande bibliothèque, que toutes les cabines partagent. On y trouve une fonction qui sait faire de vraies phrases. Il faut seulement l'appeler selon ses règles à elle."
};

/* Leçon 2 — « Ça vient d'en haut », épisode 2 : une propriété calculable, une propriété composée, une propriété répétée, une entité propre.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "Âge : sept ans",
  decor: "cases-licorne",
  decorFin: "cases-fiche",
  avant: "Te voilà mage des modèles, à la tour des Cases. Quatre cent douze créatures attendent dehors. Il reste vingt jours.",
  debut: "Jeudi. Premier étage : le guichet unique. C'est une licorne, il n'y en a qu'une, d'où le nom. Elle a cinq cents formulaires devant elle, et une corne très bien taillée, qui sert de pique-notes. « Le formulaire est parfait, dit-elle. Ça vient d'en haut. » Tu le lis quand même.",
  but: "Décrire quelqu'un sans rien écrire qui deviendra faux.",
  etapes: [
    {
      type: "toucher",
      recit: "Sur le premier formulaire, une demande d'il y a trente ans. <em>Flamberge, dragon. Âge : sept ans.</em> Flamberge est dans la file, avec ses trois enfants. L'aînée a huit ans. « Il a menti ? » demande Tison. Non.",
      demande: "Quelle propriété est devenue fausse, toute seule ?",
      choix: [
        { t: "<code>nom</code>", non: "Il s'appelle toujours Flamberge. Même les jours où cela le fatigue." },
        { t: "<code>espece</code>", non: "Dragon il était, dragon il est resté." },
        { t: "<code>age</code>", oui: true },
        { t: "<code>couleur</code>", non: "Vert. Un peu grisonnant aux oreilles, mais vert." }
      ],
      indices: [
        "Elle était juste, le premier jour.",
        "Elle l'a été jusqu'à son anniversaire.",
        "On pourrait la recalculer, si l'on savait depuis quand il est là."
      ],
      reussite: "Tu la barres, et tu écris <code>dateNaissance</code>. Une date de naissance ne vieillit pas. La licorne regarde les quatre cent quatre-vingt-dix-neuf autres formulaires. Elle a pâli.",
      trouve: "Pas de propriété calculable : on garde <code>dateNaissance</code>, et l'on recalcule l'âge."
    },
    {
      type: "toucher",
      recit: "Plus bas, une seule ligne pour <code>adresse</code> : <em>12, chemin du Gouffre, 5040 Vaux</em>. « Qui vient de Vaux ? » demandes-tu. La licorne regarde sa pile. Puis elle regarde l'heure.",
      demande: "Que fait-on de cette propriété ?",
      choix: [
        { t: "On la coupe : <code>rue</code>, <code>codePostal</code>, <code>ville</code>", oui: true },
        { t: "On la garde, et l'on cherche « Vaux » dedans, à l'œil", non: "Il y a aussi un chemin de Vaux. À trois villages d'ici." },
        { t: "On l'écrit deux fois, pour être sûr", non: "Le jour où il déménage, tu corriges la première, et tu oublies l'autre." },
        { t: "On la remplace par la ville, et tant pis pour la rue", non: "Et le facteur ? Le facteur est un escargot : il n'a pas de temps à perdre." }
      ],
      indices: [
        "Combien d'informations y a-t-il, collées dans cette ligne ?",
        "On veut pouvoir trier par ville, sans perdre le reste.",
        "Atomique : qu'on ne peut plus couper. Celle-ci, on peut."
      ],
      reussite: "Chacune dit une seule chose. Par la fenêtre, tu appelles : « Ceux de Vaux, levez la main ! » Onze mains se lèvent. Et un tentacule.",
      trouve: "Une propriété est atomique : une seule information, qu'on ne peut plus couper."
    },
    {
      type: "ecrire",
      recit: "<code>corne1</code>, <code>corne2</code>, <code>corne3</code>. La licorne en est très fière : ces trois-là, c'est son idée. Une diablotine se présente. Elle en a quatre. « Alors il faudra en scier une », dit la licorne.",
      demande: "On range la scie. On fait une entité à part, une fiche pour chacune. Écris son nom.",
      reponses: ["CORNE"],
      faux: [
        { t: "CORNES", non: "Au singulier : un tiroir, et dedans, une fiche à la fois." },
        { t: "CORNE4", non: "Et le jour où il en vient une avec cinq ? On ressort la scie." }
      ],
      indices: [
        "Pas de numéro : un numéro, c'est ce qui nous a menés là.",
        "Un nom d'entité est au singulier, en majuscules.",
        "Cinq lettres. La licorne en porte une."
      ],
      reussite: "Une fiche par corne, et autant de fiches qu'on veut. La diablotine en remplit quatre, en tirant la langue. La licorne remplit la sienne. C'est la plus courte. Elle la relit longtemps.",
      trouve: "Une propriété qui se répète (1, 2, 3…) devient une entité à part."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste à refaire la fiche, la bonne. Celle qui dira encore la vérité dans trente ans, même si personne ne revient la lire.",
      demande: "Récris cette entité, sans rien de calculé, de composé ni de répété. Garde quatre propriétés, dont <code>ville</code>.",
      montre: ["CREATURE( nom, espece, age,", "  adresse, corne1, corne2, corne3 )"],
      reponses: ["CREATURE( nom, espece, dateNaissance, ville )"],
      faux: [
        { t: "CREATURE( nom, espece, age, ville )", non: "L'âge est revenu. Dans un an, tout le monde aura menti." },
        { t: "CREATURE( nom, espece, dateNaissance, adresse )", non: "Une adresse en un seul morceau : on ne saura toujours pas qui vient de Vaux." },
        { t: "CREATURE( nom, espece, dateNaissance, ville, corne1 )", non: "Une corne s'est glissée dedans. Elles ont leur propre tiroir, maintenant." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "Flamberge, dragon, né le 2 mai 1990, de Vaux", dans: "CREATURE", nom: "Flamberge", espece: "dragon", dateNaissance: "1990-05-02", ville: "Vaux" },
        { dit: "Farfouille, diablotine, née le 3 juin 1994, de Bise", dans: "CREATURE", nom: "Farfouille", espece: "diablotine", dateNaissance: "1994-06-03", ville: "Bise" },
        { dit: "« Moi, j'ai sept ans »", dans: "CREATURE", nom: "?", age: 7, non: true },
        { dit: "« 12, chemin du Gouffre, 5040 Vaux »", dans: "CREATURE", nom: "?", adresse: "12, chemin du Gouffre, 5040 Vaux", non: true },
        { dit: "« Et ma corne de gauche ? »", dans: "CREATURE", nom: "?", corne1: "gauche", non: true }
      ] },
      indices: [
        "Le nom de l'entité, puis ses propriétés entre parenthèses, séparées par des virgules.",
        "Cinq propriétés s'en vont. Deux arrivent, et tu as déjà croisé leurs noms.",
        "La première qui arrive est dans ton carnet. Elle ne vieillit pas."
      ],
      reussite: "Chacune dit vrai, et le dira encore dans trente ans. La licorne pique l'ancien formulaire sur sa corne. « Ce que vous avez fait là, dit-elle tout bas, ça ne vient pas d'en haut. »"
    }
  ],
  fin: "Flamberge reçoit sa fiche neuve. Il la lit deux fois. « Né le 2 mai 1990. C'est moi, ça, dit-il. C'est tout à fait moi. » Et il la range contre son cœur, sous une écaille. En trente ans, c'est le premier papier juste qu'on lui donne.",
  acquis: "Tu sais écrire une entité dont chaque propriété dit une seule chose, et la dit pour longtemps.",
  suite: "« Et si l'on en a deux qui se ressemblent ? » demande Tison. La licorne regarde l'escalier. « Ça, c'est à ma cheffe qu'il faut le demander. » Au deuxième, c'est la Sphinge. Elle ne pose qu'une question, toujours la même. Personne n'a jamais bien répondu."
};

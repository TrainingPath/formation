/* Leçon 10 — « Le Casse à l'envers », épisode 10 : les pointeurs, & et *, NULL, modifier à travers une adresse.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "Le papier et la porte",
  decor: "enfilade-groom",
  avant: "L'équipe est dans l'Enfilade. Devant elle, la porte zéro, celle qu'on n'ouvre jamais.",
  debut: "Flèche distribue ses petits papiers, un par patte. « Ce n'est pas la chambre. C'est <em>où</em> est la chambre. On peut perdre le papier sans perdre la chambre. On peut en écrire dix pour la même. Et on peut en avoir un qui ne mène nulle part. » Il a dit ça sans respirer.",
  but: "Apprends à te servir des papiers de Flèche.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Une étoile devant le papier, et l'on va voir. Une étoile, un signe égal, et l'on change ce qu'il y a là-bas. Sans bouger d'ici. » Il l'a vu faire. Lui n'oserait pas.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int lampe = 25;", "int *papier = &lampe;", "printf(\"%d\\n\", *papier);", "*papier = 30;", "printf(\"%d\\n\", lampe);"],
      reponses: ["25\n30"],
      faux: [
        { t: "25\n25", non: "La quatrième ligne va à l'adresse notée, et y range 30. À cette adresse, il y a <code>lampe</code>." },
        { t: "30\n30", non: "Quand on lit pour la première fois, rien n'a encore changé." },
        { t: "&lampe\n30", non: "L'étoile va voir à l'adresse : on obtient ce qu'il y a dedans." }
      ],
      preuve: { lang: "c" },
      indices: [
        "Le papier porte l'adresse de <code>lampe</code>.",
        "Une étoile devant le papier, c'est la chambre elle-même.",
        "Écrire à cette adresse, c'est donc changer <code>lampe</code>."
      ],
      reussite: "Au bout du couloir, une lampe s'allume plus fort. Personne ne s'est levé. « Pratique », dit Tison.",
      trouve: "<code>*papier</code> : ce qu'il y a à l'adresse notée sur le papier."
    },
    {
      type: "toucher", code: true,
      recit: "À toi d'en écrire un. Il faut noter le <em>numéro</em> de la porte, pas ce qu'il y a derrière. La différence tient à un signe, celui de la trappe de Segmonde.",
      demande: "Que faut-il noter sur le papier ?",
      montre: ["int chambre = 7;", "int *papier = @;", "printf(\"%d\\n\", *papier);"],
      choix: [
        { t: "&chambre", oui: true },
        { t: "chambre", non: "Tu notes 7 : on ira ouvrir la porte 7. Ce n'est pas la nôtre." },
        { t: "*chambre", non: "L'étoile se met devant un papier. <code>chambre</code> n'en est pas un." },
        { t: "NULL", non: "Un papier qui ne mène nulle part. Et la ligne d'après essaie d'y aller." }
      ],
      preuve: { lang: "c", sortie: "7" },
      indices: [
        "On veut l'adresse, pas la valeur.",
        "C'est le signe que demandait <code>scanf</code>.",
        "Il se colle devant le nom de la chambre."
      ],
      reussite: "Un papier en règle. Flèche le tamponne avec le bout de sa langue.",
      trouve: "<code>&chambre</code> : l'adresse de la chambre."
    },
    {
      type: "toucher", code: true,
      recit: "Et la porte zéro ? Un papier marqué <code>NULL</code> ne mène nulle part : tant qu'on le garde en poche, tout va bien. Tison demande ce qui arrive si l'on y va quand même.",
      demande: "À quelle ligne le programme tombe-t-il ?",
      choix: [
        { t: "int bille = 1;", non: "Une chambre, bien remplie." },
        { t: "int *papier = &bille;", non: "Le papier mène à la bille." },
        { t: "printf(\"la : %d\\n\", *papier);", non: "On y va, on regarde, et la bille est là." },
        { t: "papier = NULL;", non: "On a le droit d'avoir un papier vide. C'est même poli, quand on n'en a plus besoin." },
        { t: "printf(\"ici : %d\\n\", *papier);", oui: true }
      ],
      preuve: { lang: "c", sortie: "la : 1", exception: "null pointer" },
      indices: [
        "Un papier vide n'est pas dangereux en soi.",
        "Ce qui l'est, c'est de suivre ce qu'il indique.",
        "Cherche l'étoile qui vient après le <code>NULL</code>."
      ],
      reussite: "« Une dame très digne, avec des pantoufles, vous prend par le col, récite Flèche. Et vous êtes dehors. Avec tout ce que vous faisiez. »",
      trouve: "On ne met jamais d'étoile devant <code>NULL</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Maraude veut vider un sac, à trois couloirs d'ici, sans y aller. Une copie du sac ne servirait à rien : c'est le <em>vrai</em> qu'il faut vider. Donc on ne donne pas le sac. On donne son adresse.",
      demande: "Écris la fonction <code>vider</code> : elle reçoit <code>p</code>, l'adresse d'un entier, et range 0 à cette adresse. Elle ne rend rien.",
      reponses: ["void vider(int *p) {\n    *p = 0;\n}"],
      faux: [
        { t: "void vider(int p) {\n    p = 0;\n}", non: "Tu as reçu une copie du sac. Le vrai est toujours plein." },
        { t: "void vider(int *p) {\n    p = 0;\n}", non: "Tu as effacé le papier. Le sac, lui, n'a rien senti." },
        { t: "void vider(int &p) {\n    p = 0;\n}", non: "Ça existe dans un langage cousin. En C, une adresse se reçoit avec une étoile." },
        { t: "void vider(int *p) {\n    &p = 0;\n}", non: "Tu demandes l'adresse du papier. Il faut aller <em>à</em> l'adresse qu'il porte." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "avant : 12\naprès : 0", dans: ["@", "int main(void) {", "    int sac = 12;", "    printf(\"avant : %d\\n\", sac);", "    vider(&sac);", "    printf(\"après : %d\\n\", sac);", "    return 0;", "}"] },
      indices: [
        "Ce qu'elle reçoit est un papier : son type porte une étoile.",
        "Dans le corps, on va à l'adresse, et on y range zéro.",
        "Aller à l'adresse : l'étoile, encore, devant <code>p</code>."
      ],
      reussite: "À trois couloirs de là, un sac se dégonfle. Quelqu'un dit « tiens ? »."
    }
  ],
  fin: "« Et toi, demande Tison, tu n'as jamais ouvert <em>une</em> porte ? » Flèche range ses papiers, bien droit. « Un groom ne regarde pas. » Puis, très bas : « Si. La dernière. Par la serrure. C'est vide, là-dedans. Vide, et <em>propre</em>. »",
  acquis: "Tu sais noter une adresse, et changer à distance ce qu'il y a derrière.",
  suite: "Il vous montre ce papier-là. Le plus vieux du paquet, doux comme un mouchoir à force d'avoir été plié. Maraude lit le numéro sans le lire : elle le sait par cœur. Et c'est alors que le parquet grince, derrière. Des pantoufles."
};

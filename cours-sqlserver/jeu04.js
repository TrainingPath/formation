/* Leçon 4 — « Où tombe la fièvre », épisode 4 : colonnes calculées, alias, CONCAT ou +, et DISTINCT.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "Le bol de personne",
  decor: "fievre-marmite",
  decorFin: "fievre-bol",
  moteur: "sqlserver",
  avant: "Quinze lits, tous pris. Brisquard, qui n'a rien, a refusé de partir. « Pas maintenant. » Et quand on a demandé « et toi ? » à Bouillotte, il a souri, et changé de pièce.",
  base: "CREATE TABLE PATIENT (idPatient INT PRIMARY KEY, nom NVARCHAR(40), lit INT, fievre SMALLINT NOT NULL, bouillon NVARCHAR(20));\nINSERT INTO PATIENT VALUES (1, NULL, 0, 32767, N'neige'), (10961, N'Brisquard', 1, 0, N'miel'), (10994, N'Pépite', 7, 4, N'miel'), (10997, N'Grêlon', 9, 5, N'menthe'), (11003, N'Zinzolin', 3, 4, N'ortie'), (11004, N'Bergamote', 5, 3, N'menthe'), (11005, N'Marmotin', 10, 3, N'ortie');",
  debut: "Une marmite grande comme une baignoire bout doucement au milieu de la cuisine. Bouillotte épluche des carottes, le dos appuié contre elle. « Un bol par lit, dit la Doyenne, et une étiquette par bol. Hier, Grêlon a reçu la soupe de Zinzolin. Il a eu des taches violettes jusqu'au soir. »",
  but: "Sers la soupe sans te tromper de bol.",
  etapes: [
    {
      type: "requete", nomme: true,
      recit: "La recette est accrochée au mur : une louche pour tout le monde, et une de plus par degré de fièvre. Tison s'est proposé pour tenir la louche. Elle est plus grande que lui.",
      demande: "Montre le <code>nom</code> et, dans une colonne appelée <code>louches</code>, le compte : la fièvre, plus une.",
      tables: "PATIENT (idPatient, nom, lit, fievre, bouillon)",
      solution: "SELECT nom, fievre + 1 AS louches\nFROM PATIENT;",
      faux: [
        { t: "SELECT nom, fievre AS louches\nFROM PATIENT;", non: "Brisquard regarde le fond de son bol. Zéro degré, d'accord, mais tout le monde a droit à une louche." },
        { t: "SELECT nom, fievre + 1\nFROM PATIENT;", non: "Le compte est bon, mais la colonne n'a pas de titre. Tison croit que c'est l'heure." },
        { t: "SELECT nom, louches\nFROM PATIENT;", non: "Le registre ne connaît pas cette colonne : c'est à toi de la calculer, puis de la baptiser." }
      ],
      indices: [
        "Une colonne peut être un calcul.",
        "On part de <code>fievre</code>, et l'on ajoute.",
        "Deux lettres, puis son nouveau nom."
      ],
      reussite: "Pour la ligne sans nom : 32 768 louches. Tison regarde la marmite, puis sa louche, et s'assoit. « On ne la compte pas, dit la Doyenne. Donc on ne la sert pas. »",
      trouve: "<code>SELECT calcul AS titre</code> : la colonne n'existe que dans la réponse."
    },
    {
      type: "toucher", code: true,
      base: "CREATE TABLE BOL (nom NVARCHAR(40), lit INT);\nINSERT INTO BOL VALUES (N'Pépite', 7);",
      recit: "Aux étiquettes, maintenant. « Un <code>+</code>, et ça colle ! » dit Tison. Il a essayé. Le registre a voulu additionner le lit et la dragonne. Pépite l'a mal pris.",
      demande: "Quelle ligne imprime « lit 7 : Pépite » ?",
      montre: ["SELECT @ AS etiquette", "FROM BOL;"],
      choix: [
        { t: "N'lit ' + lit + N' : ' + nom", non: "Un texte, un nombre : pour le registre, ce <code>+</code> est une addition. Il veut changer « lit » en nombre, et s'énerve." },
        { t: "N'lit ', lit, N' : ', nom", non: "Quatre colonnes, côte à côte. Il faudrait coller quatre étiquettes sur chaque bol." },
        { t: "CONCAT(N'lit ', lit, N' : ', nom)", oui: true },
        { t: "CONCAT(lit, nom)", non: "« 7Pépite ». On dirait un mot de passe. Il manque ce qu'il y a autour." }
      ],
      preuve: { lang: "sqlserver", sortie: "lit 7 : Pépite" },
      indices: [
        "Il faut une seule colonne, faite de quatre morceaux.",
        "Une fonction colle des morceaux, même quand l'un d'eux est un nombre.",
        "Elle porte le début du mot « concaténer »."
      ],
      reussite: "Une étiquette propre, un bol, un sourire. Bouillotte porte le plateau à mains nues. Il sort de la marmite, et il fume. Lui, il ne s'en aperçoit pas.",
      trouve: "<code>CONCAT</code> colle tout. Avec <code>+</code>, un nombre demande d'abord un <code>CAST</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      base: "CREATE TABLE BOL (nom NVARCHAR(40), lit INT);\nINSERT INTO BOL VALUES (NULL, 0);",
      recit: "La machine crache ses étiquettes : seize, pour quinze lits. La dernière a une drôle d'allure. Pour elle, le registre a lu <code>lit</code> : 0, et <code>nom</code> : <code>NULL</code>.",
      demande: "Qu'y a-t-il d'écrit sur cette étiquette ?",
      montre: ["SELECT CONCAT(N'lit ', lit, N' : ', nom) AS etiquette", "FROM BOL;"],
      reponses: ["lit 0 :"],
      faux: [
        { t: "NULL", non: "Avec des <code>+</code>, oui : un seul vide, et tout s'efface. <code>CONCAT</code> est mieux élevé." },
        { t: "lit 0 : NULL", non: "<code>NULL</code> n'est pas un mot, c'est une absence. <code>CONCAT</code> n'écrit rien à sa place." },
        { t: "lit 0", non: "Il manque un morceau. Celui-là, tu l'as écrit toi-même, il ne dépend de personne." }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "Trois morceaux sur quatre sont bien remplis.",
        "Le quatrième est vide : il compte pour rien.",
        "Les deux points sont dans le troisième morceau."
      ],
      reussite: "Un bol pour personne. « Il n'y a pas de lit 0 », dit la Doyenne. Tison le remplit quand même, et le pose au bout de la table. Il compte bien le finir.",
      trouve: "<code>CONCAT</code> traite <code>NULL</code> comme un texte vide. Avec <code>+</code>, tout devient <code>NULL</code>."
    },
    {
      type: "requete",
      recit: "Demain, il faudra une marmite par sorte de bouillon. La Doyenne en prévoit trois : ortie, miel, menthe. « Vérifie quand même. Je n'aime pas les surprises. »",
      demande: "Montre chaque sorte de <code>bouillon</code> de la table <code>PATIENT</code>, une seule fois.",
      tables: "PATIENT (idPatient, nom, lit, fievre, bouillon)",
      solution: "SELECT DISTINCT bouillon\nFROM PATIENT;",
      faux: [
        { t: "SELECT bouillon\nFROM PATIENT;", non: "Une marmite par personne ! On en veut une par <em>sorte</em>." },
        { t: "SELECT UNIQUE bouillon\nFROM PATIENT;", non: "<code>UNIQUE</code> est une règle qu'on pose sur une colonne. Pour une lecture, le mot est différent." },
        { t: "SELECT DISTINCT nom, bouillon\nFROM PATIENT;", non: "Les <em>paires</em> sont toutes différentes : personne n'a le même nom. Ne garde que le bouillon." }
      ],
      indices: [
        "Un seul mot de plus, juste après <code>SELECT</code>.",
        "Il enlève les répétitions.",
        "En français, il s'écrit presque pareil : on l'emploie pour deux choses qu'on ne confond pas."
      ],
      reussite: "Ortie, miel, menthe… et <em>neige</em>. De la neige, dans un bol. La Doyenne ouvre la bouche. Elle a une question sur le bout de la langue, ça se voit. Elle l'avale."
    }
  ],
  fin: "Le lendemain, il y a seize bols dans l'évier. Celui du lit 0 est vide, et essuyé avec du pain. « C'est pas moi ! dit Tison. Je me suis endormi dans la louche. » Tu regardes le registre. Une erreur d'écriture, ça ne mange pas de soupe.",
  acquis: "Tu sais calculer une colonne, la baptiser, coller des morceaux, et chasser les répétitions.",
  suite: "Ce n'est donc pas une erreur : c'est quelqu'un. Quelqu'un qui vit ici, qui mange ici, et que personne n'a jamais vu. Cette nuit, tu vas lire sa ligne."
};

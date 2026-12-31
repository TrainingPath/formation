/* Leçon 1 — « Personne au numéro 47 », épisode 1 : le serveur, ses bases, ses tables ; SHOW, USE et DESCRIBE.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "Une minute avant minuit",
  decor: "veilleuse-quai",
  moteur: "mysql",
  base: "CREATE DATABASE trains_de_jour; CREATE DATABASE veilleuse;\nCREATE TABLE veilleuse.WAGON (numero INT PRIMARY KEY, nom VARCHAR(30), places INT);\nCREATE TABLE veilleuse.ARRET (idArret INT PRIMARY KEY, nom VARCHAR(40), heure VARCHAR(5));\nCREATE TABLE veilleuse.BAGAGE (idBagage INT PRIMARY KEY, dit VARCHAR(40));\nINSERT INTO veilleuse.WAGON VALUES (1, 'salon', 8), (2, 'musique', 8), (3, 'couchettes', 8);",
  debut: "Gare de Bout-du-Quai, vingt-trois heures cinquante-six. Un train fume dans le noir. Enfin, non : c'est la dragonne qui le tire qui fume. Une femme en uniforme te pose une casquette sur la tête. « L'apprenti n'est pas venu. On sait lire ? On sait compter ? Alors, en voiture. » C'est Agrafe, la contrôleuse. Le train s'appelle la Veilleuse.",
  but: "Ouvre le registre du train, et trouve la liste des passagers.",
  etapes: [
    {
      type: "requete",
      recit: "Dans son bureau, une machine à écrire. Elle répond quand on lui parle. « Le registre du royaume. Il garde plusieurs bases à la fois, comme un immeuble a plusieurs appartements. Commence par lire les sonnettes. »",
      demande: "Demande la liste de toutes les bases du serveur.",
      solution: "SHOW DATABASES;",
      faux: [
        { t: "SHOW TABLES;", non: "Les tables sont à l'intérieur d'une base, et tu n'as encore poussé aucune porte. Demande d'abord les bases." },
        { t: "SHOW DATABASE;", non: "Il y en a plusieurs : ce mot-là prend un <code>S</code>." },
        { t: "SELECT DATABASES;", non: "<code>SELECT</code> lit ce que contient une table. Pour voir ce que garde le serveur, il y a un autre mot." }
      ],
      indices: [
        "Deux mots anglais, et un point-virgule.",
        "Le premier veut dire « montre ».",
        "Le second veut dire « bases de données », au pluriel."
      ],
      reussite: "Quatre bases sont au serveur lui-même : on n'y touche pas. Les autres sont au royaume. « <code>veilleuse</code>, c'est nous, dit Agrafe. La seule qui ne dort pas. »",
      trouve: "<code>SHOW DATABASES</code> : un serveur garde plusieurs bases, et les montre."
    },
    {
      type: "toucher",
      recit: "« Avant de toucher à quoi que ce soit, apprends ce qui mord. » Elle aligne quatre ordres sur le bureau, comme des couteaux. Un petit dragon turquoise sort de ta casquette, regarde, et y rentre aussitôt.",
      demande: "Lequel te laisse regarder, sans jamais rien changer ?",
      choix: [
        { t: "<code>INSERT INTO WAGON …</code>", non: "Il ajoute une ligne. Le train aurait un wagon de plus, et personne pour l'accrocher." },
        { t: "<code>DROP TABLE WAGON;</code>", non: "Il détruit la table. Le train serait très court." },
        { t: "<code>SELECT * FROM WAGON;</code>", oui: true },
        { t: "<code>ALTER TABLE WAGON …</code>", non: "Il change la forme de la table. On ne commence pas par là, un premier soir." }
      ],
      indices: [
        "Trois de ces mots veulent dire « insérer », « jeter » et « modifier ».",
        "On cherche celui qui interroge.",
        "En anglais, il veut dire « choisir »."
      ],
      reussite: "« Construire, changer, lire. Cette nuit, surtout, tu lis. » Le petit dragon ressort. Il s'appelle Tison, il a une couronne, et il voyage dans ta casquette. « Moi aussi, je mords », dit-il.",
      trouve: "DDL construit (<code>CREATE</code>), DML change (<code>INSERT</code>), DQL lit (<code>SELECT</code>)."
    },
    {
      type: "requete",
      recit: "Vingt-trois heures cinquante-sept. Dehors, la dragonne s'impatiente : ses roues grincent. La liste des passagers est quelque part dans la base du train.",
      demande: "Entre dans la base <code>veilleuse</code>, puis demande la liste de ses tables.",
      solution: "USE veilleuse;\nSHOW TABLES;",
      faux: [
        { t: "SHOW TABLES;", non: "Rien. Tu regardes dans une autre base, et elle est vide. Choisis d'abord la tienne." },
        { t: "USE veilleuse;\nSHOW DATABASES;", non: "Ça, c'est encore la liste des bases. Tu es déjà dans la bonne : demande ce qu'elle contient." },
        { t: "USE TABLES;", non: "<code>USE</code> ouvre une base, par son nom." }
      ],
      indices: [
        "Deux ordres, l'un après l'autre.",
        "Le premier veut dire « utiliser », et il est suivi du nom de la base.",
        "Le second ressemble à celui des sonnettes, mais on y parle de tables."
      ],
      reussite: "<code>ARRET</code>, <code>BAGAGE</code>, <code>WAGON</code>. Agrafe compte sur ses doigts. Elle recompte. « Il en manque une », dit-elle, tout doucement.",
      trouve: "<code>USE</code> choisit la base ; <code>SHOW TABLES</code> montre ses tables."
    },
    {
      type: "requete", base: "USE veilleuse;",
      recit: "La table des passagers n'est plus là. Arrachée : il en reste un petit coin de papier. « On va la refaire. Avant minuit. Regarde donc comment les autres sont bâties. »",
      demande: "Montre comment est faite la table <code>WAGON</code> : ses colonnes, et leur type.",
      solution: "DESCRIBE WAGON;",
      faux: [
        { t: "SELECT * FROM WAGON;", non: "Ça, ce sont les wagons. On veut la forme du tableau, pas ce qu'il y a dedans." },
        { t: "DESCRIBE veilleuse;", non: "<code>veilleuse</code> est une base. C'est une table qu'on décrit." },
        { t: "SHOW TABLES;", non: "Leurs noms, on les a déjà. Il faut en ouvrir une." }
      ],
      indices: [
        "Un seul mot, puis le nom de la table.",
        "Ce mot demande une description.",
        "En anglais, « décrire »."
      ],
      reussite: "Un numéro, un nom, des places. Et trois lettres dans la colonne <code>Key</code> : <code>PRI</code>. « C'est par là qu'on les attrape », dit Agrafe."
    }
  ],
  fin: "Vingt-trois heures cinquante-huit. Sur le quai, on arrive de partout, avec des valises, des chapeaux, une contrebasse. Quarante-six billets vendus, et pas une ligne pour les écrire. Agrafe te tend un porte-plume. « Une table. Tu as deux minutes. »",
  acquis: "Tu sais demander ses bases à un serveur, entrer dans l'une d'elles, et lire la forme d'une table.",
  suite: "« Et si on s'en passait, de cette liste ? » dit une voix. La même voix, le même visage, les mêmes taches de rousseur. Mais les cheveux sont défaits, et la veste mal boutonnée. Agrafe ne se retourne pas. « Ma jumelle, dit-elle. Flâne. »"
};

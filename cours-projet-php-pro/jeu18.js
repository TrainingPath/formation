/* Leçon 18 — « Qui a mangé l'âge du capitaine ? », épisode 18 : majeur, mineur, correctif ; examiner avant de pousser ; un jeton par le tuyau ; la version dans le carnet de la machine.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Elle devient majeure",
  decor: "age-registre",
  decorFin: "age-chale",
  avant: "« C'est moi qui l'ai mangé », a fini par dire la tortue. Mais la boîte 42 était à deux mètres du sol.",
  debut: "Mercredi. Pour la première fois, le capitaine n'est pas venu. On interroge Vitesse : qui t'a donné le gâteau ? Elle réfléchit. À ce rythme, on aura le nom en septembre. Toi, tu prépares la grande sortie : la boutique aura son premier vrai numéro. « Elle devient majeure », dit Frangipane.",
  but: "Une sortie dans les règles : un numéro, un examen, une livraison.",
  etapes: [
    {
      type: "ecrire",
      recit: "Un numéro de version a trois chiffres : <em>majeur</em>, <em>mineur</em>, <em>correctif</em>. Ce matin, la boutique sort en 1.0.0. À midi, on répare une étiquette : « un ans ». Une lettre de trop, et rien d'autre.",
      demande: "Quel numéro porte la boutique réparée ?",
      reponses: ["1.0.1", "v1.0.1"],
      faux: [
        { t: "1.1.0", non: "Le chiffre du milieu annonce une nouveauté. Une lettre en moins, personne ne l'attendait." },
        { t: "2.0.0", non: "Majeure une deuxième fois ? Pour une lettre ?" },
        { t: "1.0.0", non: "Celui-là est pris. Un numéro ne sert qu'une fois : c'est ce qui permet d'y revenir." }
      ],
      indices: [
        "Rien de cassé, rien de neuf. Seulement du réparé.",
        "Chacun des trois mots a son chiffre, dans l'ordre.",
        "C'est le dernier des trois qui avance, d'un cran."
      ],
      reussite: "Un tout petit pas, au bout de la ligne. L'huissier approuve. « C'est exactement ainsi que l'on vieillit. »",
      trouve: "<em>Majeur</em> : ça casse. <em>Mineur</em> : du neuf. <em>Correctif</em> : une réparation."
    },
    {
      type: "ordonner",
      recit: "Une fois l'image au registre, n'importe qui peut la tirer. L'huissier a connu des maisons qui passaient leurs gâteaux au détecteur <em>après</em> les avoir servis. Il a aussi connu leurs clients.",
      demande: "Range la livraison.",
      morceaux: ["Les trois contrôles passent au vert", "On construit l'image, avec son numéro", "On la passe au détecteur", "On la pousse au registre"],
      indices: [
        "On ne construit rien avec du code qui n'a pas été goûté.",
        "Le détecteur a besoin d'une image finie.",
        "Et le registre ne reçoit que ce qui a été examiné."
      ],
      reussite: "Rien ne sort avant d'avoir été regardé. Le détecteur se tait. On l'éloigne du poêle, par délicatesse.",
      trouve: "Construire, examiner, <em>puis</em> pousser. Ce qui est au registre est déjà vérifié."
    },
    {
      type: "toucher", code: true,
      recit: "Pour entrer au registre, il faut un jeton secret. Or, ce qui est écrit dans une commande, toute la machine peut le lire pendant qu'elle tourne. Et la cuisine est pleine de chevaliers curieux.",
      demande: "Quelle façon de faire ne montre pas le jeton ?",
      montre: ["# JETON vient des secrets du dépôt", "@"],
      choix: [
        { t: "docker login ghcr.io -u toi -p $JETON", non: "Le jeton entre dans la commande, en toutes lettres. Un chevalier l'a déjà recopié sur son bouclier." },
        { t: "docker login ghcr.io -u toi", non: "Il pose la question, et il attend. Sur cette machine, il n'y a ni clavier, ni personne." },
        { t: "echo \"$JETON\" | docker login ghcr.io -u toi --password-stdin", oui: true }
      ],
      preuve: { lang: "bash", dans: ["JETON=ouvre-toi-42", "docker() { if [[ \"$*\" == *\"$JETON\"* ]]; then echo \"tout le monde a lu le jeton\"; elif [[ \"$*\" == *--password-stdin* ]]; then read -r recu; [ \"$recu\" = \"$JETON\" ] && echo \"entré, sans un bruit\"; else echo \"il attend un clavier\"; fi; }", "@"], sortie: "entré, sans un bruit" },
      indices: [
        "Lis chaque ligne comme un curieux : y verrait-on le secret ?",
        "Le secret peut arriver par un tuyau, au lieu d'être écrit.",
        "<em>stdin</em> : l'entrée du programme, là où finit le tuyau."
      ],
      reussite: "Le jeton passe par le tuyau. Un chevalier a vu la commande. Il l'a trouvée très belle. Il n'a rien appris.",
      trouve: "<code>--password-stdin</code> : le secret arrive par le tuyau, jamais dans la commande."
    },
    {
      type: "ecrire", comme: "code",
      recit: "L'étiquette du dépôt porte un v. L'image n'en porte pas. Et d'une étape à l'autre, cette machine oublie tout, sauf ce qu'on ajoute à son carnet : le fichier <code>$GITHUB_ENV</code>.",
      demande: "Ajoute au carnet la ligne VERSION=…, avec le nom de l'étiquette, sans son v.",
      montre: ["# GITHUB_REF_NAME vaut v1.0.0", "@"],
      reponses: ["echo \"VERSION=${GITHUB_REF_NAME#v}\" >> \"$GITHUB_ENV\"", "echo \"VERSION=${GITHUB_REF_NAME#v}\" >> $GITHUB_ENV"],
      faux: [
        { t: "echo \"VERSION=${GITHUB_REF_NAME#v}\" > \"$GITHUB_ENV\"", non: "Un seul chevron écrase le carnet : ce que les autres étapes y avaient noté est perdu." },
        { t: "echo \"VERSION=${GITHUB_REF_NAME}\" >> \"$GITHUB_ENV\"", non: "Le v est toujours là. L'étiquette de la boîte n'en veut pas." },
        { t: "VERSION=${GITHUB_REF_NAME#v}", non: "Vrai dans cette étape. Oublié dès la suivante : ce n'est pas dans le carnet." }
      ],
      preuve: { lang: "bash", dans: ["export GITHUB_REF_NAME=v1.0.0 GITHUB_ENV=carnet.txt; echo \"REGISTRE=ghcr.io\" > carnet.txt", "bash -e -c '", "@", "'", "cat carnet.txt"], sortie: "REGISTRE=ghcr.io\nVERSION=1.0.0" },
      indices: [
        "On écrit une ligne avec <code>echo</code>, et on l'envoie dans un fichier.",
        "Ajouter sans rien effacer : deux chevrons.",
        "Pour ôter un début : <code>${NOM#…}</code>, avec ce qu'on veut enlever."
      ],
      reussite: "<em>1.0.0</em>, noté, étiqueté, livré. « Elle est majeure », dit Frangipane, très émue. « Elle peut sortir toute seule. »"
    }
  ],
  fin: "« Au fait, dit l'huissier. Samedi à midi, l'âge aura pris. Elle aura quatre-vingt-deux ans, pour toujours. » Personne n'avait compté dans ce sens-là. On cherchait un âge perdu. On avait oublié de se demander qui le portait.",
  acquis: "Tu sais numéroter une sortie, l'examiner, et la livrer sans rien laisser traîner.",
  suite: "Frangipane se tourne vers le poêle. « Elle n'a même pas encore vu la mer », dit-elle. Le châle est par terre. La porte est ouverte. Il n'y a plus de tortue. Elle a deux heures d'avance. Elle est peut-être déjà au bout du trottoir."
};

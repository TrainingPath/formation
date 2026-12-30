/* Leçon 14 — « Le Bureau du printemps », épisode 14 : les profils, l'ordre de priorité, la variable d'environnement, --spring.profiles.active.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "La Grande Répétition",
  decor: "bureau-levier",
  decorFin: "bureau-caverne",
  avant: "« Pas aujourd'hui » : c'est ce que la Direction répond, depuis toujours, à qui demande ce qu'il y a dehors.",
  debut: "Midi. Véronique ouvre les vannes du bleu. M. Ponceau, celles du rouge. On lâche trois vents et quarante hirondelles. Tout s'engouffre dans un énorme tuyau, où il est écrit PRINTEMPS. On applaudit. Et Tison demande : « Au bout du tuyau, il y a <em>quoi</em> ? »",
  but: "Suis le tuyau marqué PRINTEMPS.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Personne ne sait. On n'a jamais regardé. Tu cherches dans les réglages. Il y a trois fichiers : un pour tout le monde, un pour <em>dev</em>, un pour <em>prod</em>.",
      demande: "Où sort le printemps ? Donne la valeur de <code>printemps.sortie</code>.",
      montre: ["# application.properties", "spring.profiles.active=dev", "printemps.sortie=on ne sait pas", "", "# application-dev.properties", "printemps.sortie=dans la caverne", "", "# application-prod.properties", "printemps.sortie=dehors"],
      reponses: ["dans la caverne"],
      faux: [
        { t: "dehors", non: "C'est ce que dit le fichier <em>prod</em>. Mais quel profil est actif ?" },
        { t: "on ne sait pas", non: "Le fichier commun le dit. Mais celui du profil actif passe devant lui." }
      ],
      preuve: { lang: "spring", dans: ["@", "// console", "System.out.println(contexte.getEnvironment().getProperty(\"printemps.sortie\"));"] },
      indices: [
        "Commence par trouver le profil actif.",
        "Le fichier de ce profil l'emporte sur le fichier commun.",
        "Le profil s'appelle <code>dev</code>. Lis son fichier."
      ],
      reussite: "La <em>caverne</em> ? « <em>dev</em>, c'est pour répéter, dit le chat. <em>prod</em>, c'est pour de vrai. » Il regarde ses griffes. « On a toujours été en <em>dev</em>. »",
      trouve: "Un profil est un jeu de réglages. Celui du profil actif passe devant le fichier commun."
    },
    {
      type: "toucher",
      recit: "Il y a donc un autre réglage. « Changez le fichier ! » crie Tison. Il est gravé dans le marbre, collé, verni. Mais un fichier n'a pas toujours le dernier mot.",
      demande: "Trois réglages se contredisent. Lequel gagne ?",
      montre: ["# application.properties", "printemps.sortie=dans la caverne", "", "// terminal", "PRINTEMPS_SORTIE=grenier java -jar bureau.jar --printemps.sortie=dehors"],
      choix: [
        { t: "dans la caverne", non: "Le fichier est le plus faible des trois." },
        { t: "grenier", non: "La variable d'environnement, posée devant la commande, bat le fichier. Mais elle trouve plus fort qu'elle." },
        { t: "dehors", oui: true }
      ],
      preuve: { lang: "spring", dans: ["@", "// console", "System.out.println(contexte.getEnvironment().getProperty(\"printemps.sortie\"));"], sortie: "dehors" },
      indices: [
        "Le plus <em>précis</em> gagne : ce qu'on dit au dernier moment.",
        "Un ordre donné à voix haute vaut mieux qu'un papier.",
        "Commande, puis environnement, puis fichiers."
      ],
      reussite: "Ce qu'on dit au moment de lancer l'emporte sur tout le reste. « Donc, dit Capucine, il suffit de le <em>demander</em> ? Depuis tout ce temps ? » Le chat éternue, pour changer.",
      trouve: "Du plus fort au plus faible : ligne de commande, environnement, fichier du profil, fichier commun."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le profil <em>prod</em> réclame un mot de passe. Dans le fichier, on ne lit que <code>${CLE}</code>. « Un secret ne s'écrit pas dans un fichier, dit le chat. Il est dans l'environnement. » Tout le monde regarde autour de soi.",
      demande: "Au démarrage, le Bureau affiche <code>bureau.cle</code>. Qu'est-ce qui s'affiche ?",
      montre: ["# application-prod.properties", "bureau.cle=${CLE}", "", "// terminal", "CLE=POUSSEZ java -jar bureau.jar --spring.profiles.active=prod"],
      reponses: ["POUSSEZ"],
      faux: [
        { t: "${CLE}", non: "C'est une étiquette : Spring la remplace par ce qu'il trouve dans l'environnement." },
        { t: "CLE", non: "Ça, c'est le <em>nom</em> de la variable. On veut ce qu'elle contient." }
      ],
      preuve: { lang: "spring", dans: ["@", "// console", "System.out.println(contexte.getEnvironment().getProperty(\"bureau.cle\"));"] },
      indices: [
        "<code>${…}</code> va chercher une valeur ailleurs.",
        "Ailleurs, ici, c'est l'environnement du serveur.",
        "Ce qui suit le premier signe égal, dans la commande."
      ],
      reussite: "C'est écrit sur la porte d'entrée, à l'intérieur comme à l'extérieur, depuis toujours. « Poussez… poussez <em>quoi</em> ? » demande Véronique. On lui montre le grand levier.",
      trouve: "Un secret se lit dans une variable d'environnement, avec <code>${NOM}</code>. Jamais dans un fichier."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le levier a deux positions. RÉPÉTITION, polie par cent quinze ans de mains. Et l'autre, couverte de poussière : POUR DE VRAI. Tout le Bureau s'est tu.",
      demande: "Relance <code>bureau.jar</code>, avec le profil <code>prod</code>, sur la ligne de commande.",
      montre: ["# jusqu'ici, on tapait :", "java -jar bureau.jar"],
      reponses: ["java -jar bureau.jar --spring.profiles.active=prod", "SPRING_PROFILES_ACTIVE=prod java -jar bureau.jar"],
      faux: [
        { t: "java -jar bureau.jar", non: "Si l'on ne précise rien, c'est la répétition qui recommence." },
        { t: "java -jar bureau.jar spring.profiles.active=prod", non: "Il manque les deux tirets. Sans eux, Spring n'y voit qu'un mot perdu." },
        { t: "java -jar bureau.jar --profil=prod", non: "Le réglage porte un nom précis : <code>spring.profiles.active</code>." }
      ],
      preuve: { lang: "spring", dans: ["# application.properties", "spring.profiles.active=dev", "# application-dev.properties", "printemps.sortie=dans la caverne", "# application-prod.properties", "printemps.sortie=dehors", "// terminal", "@", "// console", "System.out.println(contexte.getEnvironment().getProperty(\"printemps.sortie\"));"], sortie: "dehors" },
      indices: [
        "La même commande, avec quelque chose à la fin.",
        "Deux tirets, le nom du réglage, le signe égal, la valeur.",
        "<code>--spring.profiles.…=prod</code>"
      ],
      reussite: "Vous poussez, tous ensemble. Le levier hurle, et bascule. Le tuyau tremble, sur toute sa longueur. Tout au fond, une trappe s'ouvre. Vous courez."
    }
  ],
  fin: "Derrière la trappe, il y a la caverne. Et dans la caverne, des montagnes. Des montagnes de bleu, en pots. Des montagnes de vent, en sacs. Cent quatorze printemps, empilés jusqu'au plafond, avec leurs étiquettes : 1913, 1914, 1915… Rien n'est jamais sorti.",
  acquis: "Tu sais activer un profil, dire quel réglage l'emporte, et garder un secret hors des fichiers.",
  suite: "Véronique ramasse un pot de bleu. L'étiquette est de sa main. Elle ne s'en souvient pas. « Alors, dehors, dit-elle… le printemps… c'est qui, qui le fait ? » Personne ne répond. Cent quatorze ans de travail, et la seule bonne question, on ne l'avait jamais posée."
};

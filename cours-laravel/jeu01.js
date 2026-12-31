/* Leçon 1 — « Cap sur nulle part », épisode 1 : le framework, composer create-project, la structure du projet, artisan serve.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "Un hamac à ta taille",
  decor: "cap-hamac",
  decorFin: "cap-voile",
  debut: "Tu te réveilles dans un hamac. Il bouge. Tison ronfle sur ta tête. Dernier souvenir : un verre d'eau bleue. Tu montes : la mer, partout. À l'avant du navire, une dragonne de bois se retourne. « Enfin ! — On se connaît ? — Pas du tout », dit-elle. <em>Crac.</em> « C'est le bois. Ça travaille. »",
  but: "Remets L'Éloquente à l'eau.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Je suis <em>L'Éloquente</em>. Un navire qui sait déjà flotter, virer, garder un secret. Il ne me manque que des ordres. » Son carnet de bord est vide. On en a arraché toutes les pages.",
      demande: "Quelle commande lui fabrique un carnet neuf, le projet <code>eloquente</code> ?",
      montre: ["@", "ls -d eloquente/routes eloquente/app"],
      choix: [
        { t: "php artisan serve eloquente", non: "Artisan travaille <em>à bord</em>. Encore faut-il qu'il y ait un bord." },
        { t: "composer create-project laravel/laravel eloquente", oui: true },
        { t: "composer require laravel eloquente", non: "Ça, c'est ajouter une pièce à un projet qui existe déjà. Ici, il n'y a rien." }
      ],
      preuve: { lang: "bash", dans: ["@"], sortie: "eloquente/app\neloquente/routes" },
      indices: [
        "Celui qui télécharge et installe, en PHP, porte un nom de musicien.",
        "On veut <em>créer</em> un <em>projet</em>, en anglais.",
        "D'abord le modèle, <code>laravel/laravel</code>, puis le nom qu'on lui donne."
      ],
      reussite: "Des planches claquent, des tiroirs s'ouvrent. Un carnet neuf, avec ses onglets et ses serrures. « Les capitaines se noient toujours dans la plomberie, dit-elle. Avec moi, tu n'écris que l'aventure. »",
      trouve: "Un framework fait ce qui se répète toujours. Tu n'écris que ce qui est à toi."
    },
    {
      type: "toucher",
      recit: "Tison feuillette. « Il y a <em>beaucoup</em> d'onglets. » <em>L'Éloquente</em> attend qu'on lui dise où sont les ports. Sans adresses, un navire ne va nulle part. Elle toussote, en disant cela.",
      demande: "Dans quel fichier écrit-on les adresses ?",
      montre: [".env", "app/Http/Controllers", "app/Models", "public/index.php", "resources/views", "routes/web.php"],
      choix: [
        { t: "<code>public/index.php</code>", non: "C'est l'échelle par où l'on monte à bord. On n'y touche presque jamais." },
        { t: "<code>resources/views</code>", non: "Ce sont les voiles : ce qu'on voit du dehors." },
        { t: "<code>.env</code>", non: "Une enveloppe de réglages, propre à ce navire-ci. Pas une carte." },
        { t: "<code>routes/web.php</code>", oui: true }
      ],
      preuve: { lang: "bash", avant: ["composer create-project laravel/laravel eloquente", "cd eloquente"], ecran: ["ls -d .env app/Http/Controllers app/Models public/index.php resources/views routes/web.php"] },
      indices: [
        "Un navire suit des chemins, en mer aussi.",
        "Le mot est presque le même en anglais.",
        "Des routes."
      ],
      reussite: "L'onglet des routes est blanc. Complètement blanc. Quelqu'un l'a même gratté au canif. « Les souris », dit <em>L'Éloquente</em>. <em>Crac.</em>",
      trouve: "<code>routes/web.php</code> : les adresses. <code>app/</code> : ton code. <code>resources/views/</code> : ce qui s'affiche. <code>.env</code> : les réglages."
    },
    {
      type: "ecrire",
      recit: "Un navire ordinaire a des échelles partout. Celui-ci n'en a qu'une. Voyageurs, colis, pirates : tout le monde monte par là, et le navire décide ensuite. « Comme ça, dit-elle, je sais <em>toujours</em> qui est à bord. »",
      demande: "Quel fichier est la seule entrée ?",
      montre: ["public/index.php", "resources/views", "routes/web.php"],
      reponses: ["public/index.php", "index.php"],
      faux: [
        { t: "routes/web.php", non: "La liste des adresses se lit <em>après</em>, une fois qu'on est monté." },
        { t: "resources/views", non: "Les voiles, on les regarde. On ne monte pas par là." },
        { t: "artisan", non: "Lui, c'est le charpentier du bord. Il ne tient pas la porte." }
      ],
      preuve: { lang: "bash", avant: ["composer create-project laravel/laravel eloquente", "cd eloquente"], ecran: ["ls -d public/index.php resources/views routes/web.php"] },
      indices: [
        "C'est le seul dossier que les visiteurs peuvent toucher : le dossier public.",
        "Dedans, un seul fichier PHP compte.",
        "<code>public/</code>, puis le nom habituel d'une page d'accueil, en PHP."
      ],
      reussite: "Une seule échelle, bien cirée. Au bas de la dernière marche, il y a une trace de pas, toute fraîche. Tu poses le pied dessus, pour voir. C'est exactement ta pointure.",
      trouve: "Plus une page par fichier : toute visite passe par <code>public/index.php</code>, et Laravel décide de la suite."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le vent se lève. Il faut mettre tout cela en service, sinon on reste là, à faire des ronds. Tison a trouvé un bonnet à pompon. Il a déjà le mal de mer. Il est turquoise clair.",
      demande: "En deux lignes : entre dans le dossier <code>eloquente</code>, puis lance le serveur avec Artisan.",
      reponses: ["cd eloquente\nphp artisan serve", "cd eloquente\nphp artisan serve --port=8000", "cd eloquente/\nphp artisan serve"],
      faux: [
        { t: "php artisan serve", non: "Artisan ? Quel Artisan ? Il est à l'intérieur du navire, et tu es encore dehors." },
        { t: "cd eloquente\nphp serve", non: "PHP tout seul ne connaît pas ce mot-là. C'est au charpentier du bord qu'il faut le dire." },
        { t: "cd eloquente\ncomposer serve", non: "Composer construit le navire. Une fois à flot, c'est l'autre." },
        { t: "cd eloquente\nphp artisan server", non: "Presque. « Servir », en anglais, est plus court." }
      ],
      preuve: { lang: "bash", affiche: true, dans: ["composer create-project laravel/laravel eloquente", "sed -i \"s/APP_NAME=Laravel/APP_NAME='L Éloquente est à flot'/\" eloquente/.env", "@"], sortie: "L Éloquente est à flot" },
      indices: [
        "D'abord, changer de dossier : deux lettres, puis son nom.",
        "Ensuite, trois mots : le langage, le charpentier, « servir ».",
        "<code>cd …</code>, puis <code>php artisan …</code>"
      ],
      reussite: "Elle frémit de la quille au mât, et elle part, comme quelqu'un qui connaît le chemin. « On va où ? » demande Tison. La dragonne de bois regarde droit devant. « Nulle part. » Pas un craquement."
    }
  ],
  fin: "Le soir, tu retournes au hamac. Il est exactement à ta taille. Dans l'oreiller, il y a déjà un creux, à la forme de ta tête. Drôle de navire. On dirait qu'il t'attendait. Et derrière, tout au bout de l'eau, il y a une voile. Blanche, très droite. Elle n'y était pas ce matin.",
  acquis: "Tu sais créer un projet Laravel, t'y retrouver, et le mettre à flot.",
  suite: "« Demain, il nous faudra un port, dit <em>L'Éloquente</em>. Il reste trois biscuits. » À la barre, quelqu'un remue dans l'ombre. Quelqu'un qui a beaucoup de bras. « Quelle adresse ? fait une voix mouillée. Moi, si ce n'est pas dans la liste, je n'y vais pas. »"
};

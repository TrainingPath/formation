/* Leçon 2 — « Pas l'ombre d'un dragon », épisode 2 : os.environ["X"] qui manque, export, INSTALLED_APPS, pip freeze > requirements.txt.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "Elle avance",
  decor: "cagnard-place",
  decorFin: "cagnard-cadran",
  avant: "À Cuit-sur-Place, on loue des ombres. On vient d'en rendre une, immense, que personne n'avait louée. Cette nuit, elle a filé sous la porte.",
  debut: "On la retrouve sur la place. Elle la couvre tout entière, la mairie comprise. Dessous, il fait vingt-deux. Toute la ville est là, assise par terre, les yeux fermés, sans un mot. Mme Canicule, la mairesse, s'évente par habitude. « C'est agréable, dit-elle. Remarquez, le reste du temps, c'est une chaleur sèche. »",
  but: "Installer le projet, et le brancher à sa base.",
  etapes: [
    {
      type: "toucher",
      recit: "Tu t'installes à l'ombre, avec ta machine. Le projet est né dans sa bulle, un <code>.venv</code> rien qu'à lui. Le mot de passe de la base n'est écrit nulle part : Django ira le lire dehors, dans l'environnement.",
      demande: "Personne ne l'y a encore mis. Que répond la dernière ligne ?",
      montre: ["# dans settings.py :", "#   \"PASSWORD\": os.environ[\"DB_PASSWORD\"],", "", "python manage.py check"],
      choix: [
        { t: "System check identified no issues (0 silenced).", non: "Il a cherché le mot de passe entre des crochets. Les crochets ne pardonnent pas." },
        { t: "Access denied for user 'ludo_app'@'localhost'", non: "Pour que la base te refuse, il faudrait être arrivé jusqu'à elle." },
        { t: "KeyError: 'DB_PASSWORD'", oui: true }
      ],
      preuve: { lang: "bash", dans: ["django-admin startproject ombres .", "sed -i 's/^from pathlib import Path/import os\\nfrom pathlib import Path/; s/^        .NAME.: BASE_DIR.*/&\\n        \"PASSWORD\": os.environ[\"DB_PASSWORD\"],/' ombres/settings.py", "{", "@", "} 2>&1 | tail -n 1"] },
      indices: [
        "<code>os.environ</code> est un dictionnaire : tout ce que la machine sait déjà.",
        "Que fait un dictionnaire, quand on lui demande, entre crochets, une clé qu'il n'a pas ?",
        "Il donne le nom de l'erreur, puis le nom de la clé."
      ],
      reussite: "Il s'arrête tout de suite, et il dit ce qui manque. « C'est franc, dit Mme Persienne. J'aime bien. » Une lame.",
      trouve: "<code>os.environ[\"X\"]</code> : si X manque, tout s'arrête, et l'on sait pourquoi."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le mot de passe est <em>resine</em>. Mme Persienne l'a choisi ce matin, le nez en l'air. « Un mot de ma grand-mère. Elle le disait l'été, en respirant très fort. Je ne sais pas ce que c'est. »",
      demande: "Pose-le dans l'environnement, sous le nom DB_PASSWORD, avant de relancer.",
      montre: ["@", "python manage.py check"],
      reponses: ["export DB_PASSWORD=resine", "export DB_PASSWORD=\"resine\"", "export DB_PASSWORD='resine'"],
      faux: [
        { t: "DB_PASSWORD=resine", non: "Le terminal le sait. Mais il l'a gardé pour lui : il manque le mot qui le dit aux autres programmes." },
        { t: "export DB_PASSWORD = resine", non: "Le terminal est pointilleux. Pas d'espace autour du signe égal." },
        { t: "export db_password=resine", non: "Les majuscules comptent. Il cherche <code>DB_PASSWORD</code>, lettre pour lettre." }
      ],
      preuve: { lang: "bash", dans: ["django-admin startproject ombres .", "sed -i 's/^from pathlib import Path/import os\\nfrom pathlib import Path/; s/^        .NAME.: BASE_DIR.*/&\\n        \"PASSWORD\": os.environ[\"DB_PASSWORD\"],/' ombres/settings.py", "@"], sortie: "System check identified no issues (0 silenced)." },
      indices: [
        "Une variable d'environnement se pose dans le terminal, avant de lancer le programme.",
        "Un nom, le signe égal, une valeur. Et rien autour du signe égal.",
        "Tout devant, un mot anglais qui veut dire « exporter »."
      ],
      reussite: "Tout va bien, dit Django. Et le mot de passe n'est dans aucun fichier. Git n'oublie jamais rien : on ne le lui a donc pas dit.",
      trouve: "<code>export NOM=valeur</code> : les secrets se posent dehors, jamais dans le code."
    },
    {
      type: "toucher",
      recit: "Tu crées l'application <code>boutique</code>, tu lui décris une ombre, tu demandes un plan à Django. Il hausse les épaules : <em>No installed app with label 'boutique'.</em> Il ne l'a jamais vue.",
      demande: "Comment les présenter ?",
      choix: [
        { t: "<code>path(\"boutique/\", …)</code>, dans <code>urls.py</code>", non: "Une adresse, pour une maison dont Django ignore l'existence." },
        { t: "<code>\"boutique\",</code> dans <code>INSTALLED_APPS</code>", oui: true },
        { t: "<code>pip install boutique</code>, dans le terminal", non: "pip télécharge ce que d'autres ont fait. La boutique, c'est toi qui la fais." },
        { t: "<code>import boutique</code>, en haut de <code>settings.py</code>", non: "Python la connaîtra. Django, non : il ne lit que sa liste." }
      ],
      indices: [
        "Django ne fouille pas les dossiers. Il lit une liste.",
        "Cette liste est dans les réglages.",
        "Son nom dit ce qu'elle contient : les applications installées."
      ],
      reussite: "M. Cadran, l'horloge municipale, a reculé jusqu'au bord de la place : il donne l'heure avec l'ombre de son nez, il lui faut du soleil. « Dix heures douze », dit-il. C'est bonjour.",
      trouve: "Pour Django, une application absente de <code>INSTALLED_APPS</code> n'existe pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Demain, il faudra peut-être tout refaire, sur une autre machine. « Avec exactement les mêmes choses ? — Au numéro près. » Dans la bulle, pip sait ce qu'il a installé. Il suffit qu'il l'écrive.",
      demande: "Mets dans <code>requirements.txt</code> la liste exacte de ce qui est installé.",
      montre: ["# dans la bulle (.venv)", "@"],
      reponses: ["pip freeze > requirements.txt", "python -m pip freeze > requirements.txt", "pip3 freeze > requirements.txt"],
      faux: [
        { t: "pip freeze", non: "La liste défile à l'écran, très jolie. Elle n'est dans aucun fichier." },
        { t: "pip install -r requirements.txt", non: "C'est l'autre sens : lire la liste, et tout réinstaller. Elle n'est pas encore écrite." },
        { t: "pip list > requirements.txt", non: "Un beau tableau, avec un titre et des tirets. pip ne saurait pas le relire." },
        { t: "pip freeze requirements.txt", non: "Il manque la petite flèche : celle qui envoie dans un fichier ce qui allait à l'écran." }
      ],
      preuve: { lang: "bash", dans: ["@", "grep -qi \"^django==\" requirements.txt && echo \"Django est sur la liste, avec son numéro\""], sortie: "Django est sur la liste, avec son numéro" },
      indices: [
        "pip a un mot pour « figer » : en anglais, geler.",
        "Ce qu'il écrit à l'écran, on peut l'envoyer ailleurs.",
        "Le mot, une flèche, puis le nom du fichier."
      ],
      reussite: "Un dernier geste : tout enregistrer dans Git. Un projet vierge, et qui marche. C'est la première page de l'histoire."
    }
  ],
  fin: "À midi, M. Cadran observe la grande ombre. Longtemps. « Elle n'est pas à l'heure, dit-il. — Elle retarde ? demande la mairesse. — Elle avance. — De combien ? — Je ne sais pas compter aussi loin. » On lui pose un linge mouillé sur le front.",
  acquis: "Tu sais brancher un projet Django, sans écrire un seul secret dans le code.",
  suite: "Tu remarques une chose. Au soleil, ici, tout a son ombre. Même les cailloux. Mme Persienne, non. « Je l'ai prêtée », dit-elle, et elle se ferme. Au bord de la grande aile, une petite fille s'est arrêtée. Elle tient son chapeau à deux mains. « C'est sa maman », dit-elle."
};

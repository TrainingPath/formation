/* Leçon 14 — « Frapper avant d'entrer », épisode 14 : ALLOWED_HOSTS et l'espace de trop, un secret dans l'historique, gitleaks --redact, DEBUG d'après l'environnement.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "Sous le paillasson",
  decor: "toc-cles",
  decorFin: "toc-papier",
  avant: "Clenche est de l'autre côté d'une porte qui donne sur des briques.",
  debut: "On n'a pas dormi. Maître Pêne essaie ses clés sur la porte du grenier, une par une, les deux cent quatre-vingt-dix-neuf. Mme Chambranle, elle, a écrit son mot de passe de patronne sur un carton, et l'a cloué dehors. « Si elle trouve une sortie, dit-elle, il faut qu'elle puisse entrer. » Personne n'ose rien dire.",
  but: "Sortir les secrets du code. Et changer celui qui a traîné.",
  etapes: [
    {
      type: "ecrire",
      recit: "Toute la vallée veut aider. Pour elle, tu ouvres une deuxième adresse, avec <code>www</code>. Ceux qui l'essaient sont renvoyés, un par un. Tu relis tes réglages. Ils ont l'air bons.",
      demande: "Quel code reçoit-on, à l'adresse www.portes.example ?",
      montre: ["# dans .env :", "# ALLOWED_HOSTS=portes.example, www.portes.example", "", "ALLOWED_HOSTS = os.environ.get(\"ALLOWED_HOSTS\", \"\").split(\",\")"],
      reponses: ["400"],
      faux: [
        { t: "200", non: "Découpe la ligne à la virgule, signe par signe. Le deuxième nom commence par quoi ?" },
        { t: "404", non: "L'adresse n'est pas inconnue. C'est l'hôte que Django refuse, avant même de regarder l'adresse." },
        { t: "403", non: "Il ne dit pas « interdit ». Il dit « demande mal faite » : il ne se reconnaît pas dans ce nom." }
      ],
      preuve: { lang: "django", dans: ["# portes/settings.py", "import os", "os.environ[\"ALLOWED_HOSTS\"] = \"portes.example, www.portes.example\"", "@", "# portes/urls.py", "from django.http import HttpResponse", "from django.urls import path", "urlpatterns = [path(\"\", lambda r: HttpResponse(\"ouvert\"))]", "# console", "from django.test import Client", "print(Client().get(\"/\", headers={\"host\": \"www.portes.example\"}).status_code)"], sortie: "400" },
      indices: [
        "<code>split(\",\")</code> coupe à la virgule. Et à la virgule seulement.",
        "Que reste-t-il, juste après elle ?",
        "Un nom qui commence par un blanc n'est le nom de personne. Mauvaise demande, dit Django."
      ],
      reussite: "Un espace, après la virgule. Django attend un visiteur dont le nom commence par un blanc. Tu l'effaces. La vallée entre, avec des lampes. « La porte ! » crie Mme Chambranle.",
      trouve: "<code>ALLOWED_HOSTS</code> : coupé aux virgules, sans espace."
    },
    {
      type: "ecrire",
      recit: "Le carton est arrivé jusque dans Git : quelqu'un a tout ajouté, sans regarder. On l'a retiré au commit suivant. « C'est réparé », dit Mme Chambranle.",
      demande: "Combien de lignes de l'histoire le répètent encore ? En chiffres.",
      montre: ["git add . && git commit -q -m \"feat: des lampes\"", "git rm -q carton.txt && git commit -q -m \"fix: le carton\"", "git log -p | grep -c \"moulure-1912\""],
      reponses: ["2"],
      faux: [
        { t: "0", non: "Dans le dossier, il n'y est plus. <code>git log -p</code>, lui, raconte tout ce qui s'est passé." },
        { t: "1", non: "Une fois quand il arrive. Et quand il s'en va, Git ne dit rien ?" }
      ],
      preuve: { lang: "bash", dans: ["carnet; git switch -q -c main; page boutique.txt \"ouverte\"; photo \"chore: la boutique\"; page carton.txt \"moulure-1912\"; page lampes.txt \"douze\"", "@"], sortie: "2" },
      indices: [
        "<code>log -p</code> montre ce que chaque commit a changé.",
        "Le premier ajoute la ligne. Le second l'enlève.",
        "Et pour dire qu'on enlève une ligne, il faut bien l'écrire."
      ],
      reussite: "Deux. Git n'oublie rien : il note même qu'on efface. Le mot de passe est grillé. On ne le cache pas, on le change. Tout de suite.",
      trouve: "Un secret passé dans Git est grillé. On le remplace."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Combien d'autres cartons, depuis le début ? Tu confies l'histoire à gitleaks. Il lira tout. Mais son rapport sera affiché, au vu de tous : qu'il ne recopie surtout pas ce qu'il trouve.",
      demande: "Ajoute le réglage qui masque les secrets dans son rapport.",
      montre: ["gitleaks detect --source . @ --exit-code 1"],
      reponses: ["--redact"],
      faux: [
        { t: "--hide", non: "L'idée est là, pas le mot. gitleaks parle comme un notaire : il caviarde." },
        { t: "--verbose", non: "Il raconte tout, au contraire. Avec les mots de passe." },
        { t: "--quiet", non: "Tu veux qu'il parle, et qu'il se taise sur une seule chose." }
      ],
      preuve: { lang: "atelier", dans: ["# ordre.sh", "@", "# terminal", "git init -q -b main; git config user.name P; git config user.email p@portes.example", "printf 'api_key = \"%s\"\\n' \"$(printf potiron | sha1sum | cut -c1-40)\" > cles.py; git add cles.py; git commit -qm un; echo 1 > a.txt; git add a.txt; git commit -qm deux", "sed -i 's/$/ -v/' ordre.sh; bash ordre.sh > rapport.txt 2>&1 && echo \"rien trouvé\" || true", "grep -q \"$(printf potiron | sha1sum | cut -c1-40)\" rapport.txt && echo \"tout le monde l'a lu\" || { grep -q REDACTED rapport.txt && echo \"trouvé, et masqué\"; }"], sortie: "trouvé, et masqué" },
      indices: [
        "Quand on noircit des lignes dans un document, l'anglais a un verbe pour cela.",
        "Il commence comme « rédiger ».",
        "Six lettres, après deux tirets."
      ],
      reussite: "Il en trouve un autre, vieux de douze jours. Personne ne sait déjà plus ce qu'il ouvrait. On le change aussi. Une clé dont on ne sait rien, c'est la pire.",
      trouve: "<code>gitleaks … --redact</code> : il trouve, et il se tait."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste un réglage. Chez toi, une erreur raconte tout : les chemins, les variables, les clés. Chez les clients, elle doit se taire. Et si personne n'a rien réglé, elle se tait aussi.",
      demande: "Écris DEBUG : vrai seulement si DJANGO_DEBUG, dans l'environnement, vaut le texte \"1\". Absente, elle compte pour \"0\".",
      montre: ["import os", "", "@"],
      reponses: ["DEBUG = os.environ.get(\"DJANGO_DEBUG\", \"0\") == \"1\""],
      faux: [
        { t: "DEBUG = os.environ.get(\"DJANGO_DEBUG\", \"0\")", non: "Tu gardes un texte. Et un texte, même \"0\", Python le prend pour un oui." },
        { t: "DEBUG = os.environ[\"DJANGO_DEBUG\"] == \"1\"", non: "Si personne n'a rien réglé, l'application refuse de s'ouvrir. Ici, on voulait qu'elle s'ouvre, et se taise." },
        { t: "DEBUG = os.environ.get(\"DJANGO_DEBUG\", \"0\") == 1", non: "L'environnement ne contient que des textes. \"1\" n'est pas 1." },
        { t: "DEBUG = bool(os.environ.get(\"DJANGO_DEBUG\", \"0\"))", non: "Un texte qui n'est pas vide, c'est « vrai ». Même \"0\"." }
      ],
      preuve: { lang: "python", dans: ["reglages = '''", "@", "'''", "import os", "for nom, v in ((\"rien n'est réglé\", None), (\"il vaut 0\", \"0\"), (\"il vaut 1\", \"1\")):", "    os.environ.pop(\"DJANGO_DEBUG\", None)", "    if v is not None: os.environ[\"DJANGO_DEBUG\"] = v", "    ici = {}; exec(reglages, ici); print(nom, \":\", \"elle raconte tout\" if ici[\"DEBUG\"] else \"elle se tait\")"], sortie: "rien n'est réglé : elle se tait\nil vaut 0 : elle se tait\nil vaut 1 : elle raconte tout" },
      indices: [
        "Lis la variable, avec une valeur de secours.",
        "Puis compare ce que tu as lu à un texte.",
        "Le résultat de <code>==</code> est déjà un vrai ou un faux."
      ],
      reussite: "Elle se tait. On décroche le carton. À la place, Mme Chambranle a écrit : FRAPPE. On t'ouvrira."
    }
  ],
  fin: "Au soir, Paillasson refuse de rentrer. Il est couché sous la pluie, devant la vieille porte, de tout son long. On le pousse. Dessous, il y a un papier plié en quatre, mâché, d'une écriture d'un autre siècle. <em>Pas de clé. Pour qu'elle s'ouvre, il suffit de lui</em>",
  acquis: "Tu sais tenir un secret hors du code. Et quoi faire quand il en est sorti.",
  suite: "« De lui <em>quoi</em> ? » dit Tison. On retourne la feuille. On regarde par terre. On regarde le chien. Paillasson avale. « De lui <strong>quoi</strong> ? » Il remue la queue. Il a l'air de trouver cela évident. 22 h 14. Toc, toc, toc. « Vert », dit le Portier."
};

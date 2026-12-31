/* Leçon 15 — « Dragon méchant », épisode 15 : une page sous une plaque de verre, l'en-tête qui refuse le cadre, essayer une CSP avant de l'imposer, écrire la CSP.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "Un gâteau sous verre",
  decor: "frousse-verre",
  decorFin: "frousse-album",
  avant: "Primo ne répond plus qu'une seule phrase. Et la régente ne quitte plus des yeux la dame au petit carnet.",
  debut: "Mercredi. Le roi Hubert envoie un bureau. Un très beau bureau, avec une plaque de verre dessus. « Pour signer le traité. » Sur le verre, une phrase : <em>Je voudrais un gâteau.</em> Et une case. La régente prend son stylo : elle adore les gâteaux. Tu poses ta main sur la sienne. Sous le verre, il y a une autre feuille.",
  but: "Dire au navigateur ce qu'il doit refuser pour nous.",
  etapes: [
    {
      type: "toucher",
      recit: "Tu soulèves le verre. Dessous, il y a une page de chez nous. Une vraie, celle du bureau de la régente. On l'a rendue transparente. Et exactement sous la case du gâteau, il y a le bouton rouge.",
      demande: "Que se serait-il passé, si elle avait coché ?",
      choix: [
        { t: "Le roi Hubert aurait su qu'elle aime les gâteaux", non: "Il le sait déjà. C'est même pour cela que c'est écrit." },
        { t: "Rien : le bouton rouge a son jeton, depuis samedi", non: "La page de dessous est la vraie. Elle a le bon jeton, et c'est la régente qui clique." },
        { t: "Elle aurait appuyé sur le bouton rouge, en croyant commander un gâteau", oui: true },
        { t: "Le verre se serait cassé", non: "Il est épais de deux doigts. Tout est prévu." }
      ],
      indices: [
        "Sur quoi son stylo se serait-il posé, en vrai ?",
        "Elle voit une page. Elle en touche une autre.",
        "Celle du dessous est à nous, et elle marche très bien."
      ],
      reussite: "« Clickjacking » : le clic détourné. Elle repose son stylo, comme s'il était chaud. « Et il n'y avait même pas de gâteau ? » demande-t-elle. Il n'y a jamais de gâteau.",
      trouve: "Clickjacking : notre page, invisible, posée sous celle d'un autre. La victime croit cliquer ailleurs."
    },
    {
      type: "ecrire",
      recit: "Il suffit d'un mot, en tête de nos pages : « ne me laisse pas mettre dans un cadre ». C'est le navigateur qui obéit. On prépare deux pages, et l'on en glisse une dans le cadre du roi Hubert. Puis l'autre.",
      demande: "Pour chacune, V si on la voit dans le cadre, X sinon.",
      montre: ["# page 1", "Content-Type: text/html", "", "# page 2", "Content-Type: text/html", "X-Frame-Options: DENY"],
      reponses: ["VX", "V X", "V, X"],
      faux: [
        { t: "XX", non: "La première n'a rien demandé. On la met où l'on veut." },
        { t: "VV", non: "La seconde a dit <em>deny</em> : refuser. Et le navigateur l'écoute." },
        { t: "XV", non: "C'est le bon mot, mais sur l'autre page." }
      ],
      preuve: { lang: "django", dans: ["# config/settings.py", "MIDDLEWARE = []", "INSTALLED_APPS = [\"django.contrib.auth\", \"django.contrib.contenttypes\"]", "# config/urls.py", "from django.http import HttpResponse", "from django.urls import path", "pages = [dict(l.split(\": \") for l in p.strip().split(\"\\n\")[1:]) for p in \"\"\"", "@", "\"\"\".split(\"# page \")[1:]]", "vues = set()", "def page(request, n): return HttpResponse(f'<script>new Image().src = \"/vue/{n}/\"</script>', headers=pages[n])", "def vue(request, n): vues.add(n); return HttpResponse(\"\")", "def cadre(request): return HttpResponse(\"\".join(f'<iframe src=\"https://haute-frousse.example/page/{n}/\"></iframe>' for n in range(len(pages))))", "urlpatterns = [path(\"page/<int:n>/\", page), path(\"vue/<int:n>/\", vue), path(\"\", cadre), path(\"vues/\", lambda r: HttpResponse(\"\".join(\"V\" if n in vues else \"X\" for n in range(len(pages)))))]", "# console", "import contextlib, io", "with contextlib.redirect_stdout(io.StringIO()): chrome(\"https://roi-hubert.example/\")", "chrome(\"https://roi-hubert.example/vues/\")"], sortie: "VX" },
      indices: [
        "<em>Frame</em>, c'est le cadre. <em>Deny</em>, c'est non.",
        "Une page qui ne dit rien se laisse faire.",
        "Une lettre par page, dans l'ordre."
      ],
      reussite: "Dans le cadre du roi, à la place de notre bureau, il y a maintenant un petit nuage gris, qui fait la tête. Le navigateur a dit non. Avec une certaine froideur.",
      trouve: "<code>X-Frame-Options: DENY</code> : aucun autre site ne peut nous mettre dans un cadre."
    },
    {
      type: "toucher",
      recit: "Il y a mieux : la CSP, une liste de ce que nos pages ont le droit de charger. Samedi, Fumiste l'avait posée d'un coup, très stricte. Une minute après, la météo et la fumée s'arrêtaient. Tout le monde criait.",
      demande: "Comment fallait-il s'y prendre ?",
      choix: [
        { t: "Ne pas la poser : elle casse tout", non: "Elle ne casse rien. Elle montre ce qu'on faisait sans le savoir." },
        { t: "La poser la nuit, quand personne ne regarde", non: "Et le matin, ils regardent." },
        { t: "Y autoriser tout, avec une étoile", non: "C'est une liste qui dit : « entrez ». On en avait déjà une." },
        { t: "La poser d'abord en <em>Report-Only</em> : elle signale, sans rien bloquer. Corriger. Puis l'appliquer", oui: true }
      ],
      indices: [
        "On voudrait savoir ce qui casserait, avant que ça casse.",
        "Il existe un mode où elle parle, et ne fait rien.",
        "<em>Report only</em> : seulement signaler."
      ],
      reussite: "Quatre jours de rapports. La météo chargeait son script ailleurs, la fumée avait le sien au milieu d'une page. On les range chez nous, dans des fichiers. Et alors seulement, on ferme.",
      trouve: "<code>Content-Security-Policy-Report-Only</code> : observer, corriger, puis appliquer."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le moment est venu. Par défaut, nos pages ne chargent que ce qui vient de chez nous. Les scripts aussi, seulement de chez nous. Et les vieux objets, ceux qui clignotent, rien du tout.",
      demande: "Écris l'en-tête, avec ses trois règles, dans cet ordre : <code>default-src</code>, <code>script-src</code>, <code>object-src</code>.",
      montre: ["X-Frame-Options: DENY", "@"],
      reponses: [
        "Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'",
        "Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none';"
      ],
      faux: [
        { t: "Content-Security-Policy: default-src 'self'; script-src *; object-src 'none'", non: "L'étoile : des scripts de partout. Le roi Hubert dit merci." },
        { t: "Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; object-src 'none'", non: "<em>Unsafe</em>, c'est dans le nom. La formule du livre d'or repasserait." },
        { t: "Content-Security-Policy-Report-Only: default-src 'self'; script-src 'self'; object-src 'none'", non: "Celle-là regarde, et raconte. Cette fois, on ferme." }
      ],
      preuve: { lang: "django", dans: ["# config/settings.py", "MIDDLEWARE = []", "INSTALLED_APPS = [\"django.contrib.auth\", \"django.contrib.contenttypes\"]", "# config/urls.py", "from django.http import HttpResponse", "from django.urls import path", "entetes = dict(l.split(\": \", 1) for l in \"\"\"", "@", "\"\"\".strip().split(\"\\n\"))", "passes = set()", "def script(request): return HttpResponse(f'new Image().src = \"https://haute-frousse.example/passe/{\"nous\" if request.get_host() == \"haute-frousse.example\" else \"hubert\"}/\"', content_type=\"text/javascript\")", "def passe(request, qui): passes.add(qui); return HttpResponse(\"\")", "def page(request): return HttpResponse('<script src=\"/s.js\"></script><script src=\"https://roi-hubert.example/s.js\"></script><script>new Image().src = \"/passe/formule/\"</script>', headers=entetes)", "urlpatterns = [path(\"\", page), path(\"s.js\", script), path(\"passe/<qui>/\", passe), path(\"passes/\", lambda r: HttpResponse(\", \".join(f\"{q} : \" + (\"passe\" if q in passes else \"bloqué\") for q in (\"nous\", \"hubert\", \"formule\"))))]", "# console", "chrome(\"https://haute-frousse.example/\", \"https://haute-frousse.example/passes/\")"], sortie: "\nnous : passe, hubert : bloqué, formule : bloqué" },
      indices: [
        "Le nom de l'en-tête, deux points, puis les règles, séparées par des points-virgules.",
        "« Chez nous » s'écrit <code>'self'</code>, entre apostrophes.",
        "« Rien du tout » : <code>'none'</code>."
      ],
      reussite: "On rouvre le livre d'or, à la page de l'admirateur, et l'on remet exprès sa vieille formule. Le navigateur la lit, hausse les épaules, et passe à la suite. Le rideau n'a pas frémi."
    }
  ],
  fin: "Sous le bureau, il y a un tiroir. On l'ouvre. Dedans, un album, très épais, à la couverture dorée. Des petits pays, bien collés, bien rangés. Certains sont encore un peu froissés. Et à la dernière page, deux cases vides, côte à côte, avec leurs noms déjà écrits au crayon.",
  acquis: "Tu sais donner au navigateur les consignes qui te protègent quand autre chose a cédé.",
  suite: "La laveuse de vitres a vu la page, à travers le carreau. Son éponge est restée collée contre la vitre. Elle a lu les deux noms. <em>Haute-Frousse. Basse-Frousse.</em> De l'autre côté du verre, vos regards se croisent. C'est elle qui baisse les yeux la première."
};

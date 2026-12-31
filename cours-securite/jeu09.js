/* Leçon 9 — « Dragon méchant », épisode 9 : ce qu'on entend le long du tuyau, ce que le cadenas ne protège pas, le tout premier message, HSTS.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "Le tuyau a des oreilles",
  decor: "frousse-tuyau",
  decorFin: "frousse-cadenas",
  avant: "Onze serrures changées. Primo l'a crié dans le tuyau. Et sous un pommier, à mi-chemin, quelqu'un écoute.",
  debut: "Jeudi. De la grille à la tour, on se parle par un tuyau. Deux cents mètres de cuivre, au ras de l'herbe, à travers quatre jardins. Tout y passe : les noms, les mots de passe, les nouvelles. Dans le troisième jardin, un monsieur dort sous un pommier. Il dort l'oreille contre le tuyau.",
  but: "Que ce qui voyage n'arrive qu'à une seule oreille.",
  etapes: [
    {
      type: "ecrire",
      recit: "Tu t'assieds à côté de lui, tout doucement. Tu poses ton oreille, toi aussi. À l'autre bout, la régente est en train d'entrer. Voilà ce qu'on entend, mot pour mot.",
      demande: "Quel est le mot de passe de la régente ?",
      montre: ["POST /entrer/ HTTP/1.1", "Host: haute-frousse.example", "Content-Type: application/x-www-form-urlencoded", "", "nom=bravache&mot=meme-pas-peur"],
      reponses: ["meme-pas-peur"],
      faux: [
        { t: "bravache", non: "Ça, c'est son nom. Cherche ce qui vient après le <code>&amp;</code>." },
        { t: "mot", non: "C'est l'étiquette. Regarde ce qu'il y a dessus." }
      ],
      preuve: { lang: "bash", dans: ["cat > /dev/null <<'FIN'", "@", "FIN", "cat > oreille.py <<'FIN'", "import socket", "s = socket.create_server((\"127.0.0.1\", 0)); print(s.getsockname()[1], flush=True)", "c, _ = s.accept(); vu = b\"\"", "while b\"mot=\" not in vu: vu += c.recv(4096)", "c.sendall(b\"HTTP/1.1 200 OK\\r\\nContent-Length: 0\\r\\n\\r\\n\"); print(vu.decode().split(\"mot=\")[1])", "FIN", "python3 oreille.py > entendu & until [ -s entendu ]; do sleep .05; done", "curl -s --noproxy '*' -d \"nom=bravache&mot=meme-pas-peur\" \"http://127.0.0.1:$(head -1 entendu)/entrer/\"; wait; tail -1 entendu"], sortie: "meme-pas-peur" },
      indices: [
        "Tu n'as rien à deviner. Tout est là, en toutes lettres.",
        "Regarde la dernière ligne.",
        "Il y a deux champs, séparés par un <code>&amp;</code>. C'est le second."
      ],
      reussite: "« Même pas peur. » Tu l'as lu en une seconde. Le monsieur du pommier aussi, qui ronfle un peu trop régulièrement. Et rien n'empêchait l'un de vous deux de changer un mot au passage.",
      trouve: "En HTTP, tout voyage en clair : sur le chemin, on peut lire, et même modifier."
    },
    {
      type: "toucher",
      recit: "On remplace le cuivre. HTTPS ! Dans le nouveau tuyau, tout est chiffré : sous le pommier, on n'entend plus qu'un ronron. La régente fait graver un petit cadenas sur la porte. « Nous voilà tranquilles », dit-elle.",
      demande: "Contre quoi ce cadenas ne peut-il rien ?",
      choix: [
        { t: "Quelqu'un qui écoute, en chemin", non: "Si. C'est même pour lui qu'on l'a posé." },
        { t: "Quelqu'un qui remplace un mot, en chemin", non: "Si. Un message chiffré qu'on touche ne se lit plus : on le jette." },
        { t: "Un papier piégé, envoyé à M. Soit par un visiteur", oui: true },
        { t: "Une fausse tour, qui répondrait à la place de la nôtre", non: "Si. Le certificat dit qui répond. La fausse n'a pas le nôtre." }
      ],
      indices: [
        "Le cadenas protège le voyage. Pas ce qui part, ni celui qui reçoit.",
        "Une lettre très bien fermée peut contenir n'importe quoi.",
        "Rappelle-toi l'apostrophe de jeudi dernier."
      ],
      reussite: "La lettre arrive, bien fermée, à l'abri de tous les regards. Et elle est toujours piégée. « Alors il ne sert à rien ! — Il sert à une chose, Madame. Très bien. »",
      trouve: "HTTPS protège le chemin. Il est nécessaire, et il ne suffit jamais."
    },
    {
      type: "toucher",
      recit: "Qui arrive par l'ancien tuyau est renvoyé vers le neuf : c'est une redirection. Sous le pommier, le monsieur ne dort plus. Il attend. Il sait que, dans la vie de chaque visiteur, un message passe encore par le cuivre.",
      demande: "Lequel ?",
      choix: [
        { t: "Le tout premier, avant qu'on l'ait renvoyé", oui: true },
        { t: "Le dernier, quand il s'en va", non: "À ce moment-là, il est dans le tuyau neuf depuis longtemps." },
        { t: "Celui où il donne son mot de passe", non: "Pas si on l'a déjà renvoyé. C'est avant, qu'il faut craindre." },
        { t: "Aucun : on renvoie tout le monde", non: "Pour être renvoyé, il faut d'abord être venu. Par où ?" }
      ],
      indices: [
        "Pour lui dire « prends l'autre tuyau », il faut qu'il nous ait parlé.",
        "Et par où nous a-t-il parlé, cette fois-là ?",
        "Une seule fois. La première."
      ],
      reussite: "Une seule petite phrase, en clair. Il suffit d'y répondre avant la tour. On va donc apprendre aux navigateurs à ne même plus essayer le cuivre.",
      trouve: "HSTS : le navigateur retient « ici, HTTPS seulement », et n'essaie plus jamais en clair."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On grave la consigne pour un an : trente et un millions cinq cent trente-six mille secondes. Et pas seulement pour la tour : pour le guichet, la grille, le vestiaire, tous les sous-domaines.",
      demande: "Écris les trois réglages : renvoyer vers HTTPS ; HSTS, pour un an ; et les sous-domaines avec.",
      montre: ["# le tuyau de la tour", "@"],
      reponses: [
        "SECURE_SSL_REDIRECT = True\nSECURE_HSTS_SECONDS = 31536000\nSECURE_HSTS_INCLUDE_SUBDOMAINS = True",
        "SECURE_SSL_REDIRECT = True\nSECURE_HSTS_SECONDS = 31_536_000\nSECURE_HSTS_INCLUDE_SUBDOMAINS = True",
        "SECURE_SSL_REDIRECT = True\nSECURE_HSTS_SECONDS = 60 * 60 * 24 * 365\nSECURE_HSTS_INCLUDE_SUBDOMAINS = True"
      ],
      faux: [
        { t: "SECURE_SSL_REDIRECT = True\nSECURE_HSTS_SECONDS = 365\nSECURE_HSTS_INCLUDE_SUBDOMAINS = True", non: "Des secondes, pas des jours. Au bout de six minutes, ils auront oublié." },
        { t: "SECURE_HSTS_SECONDS = 31536000\nSECURE_HSTS_INCLUDE_SUBDOMAINS = True", non: "Et ceux qui arrivent par le cuivre ? Personne ne les renvoie." },
        { t: "SECURE_SSL_REDIRECT = True\nSECURE_HSTS_SECONDS = 31536000", non: "La tour, oui. Mais le guichet a sa propre adresse, et la grille aussi." }
      ],
      preuve: { lang: "django", dans: ["# config/settings.py", "@", "MIDDLEWARE = [\"django.middleware.security.SecurityMiddleware\"]", "INSTALLED_APPS = [\"django.contrib.auth\", \"django.contrib.contenttypes\"]", "# config/urls.py", "from django.http import HttpResponse", "from django.urls import path", "urlpatterns = [path(\"\", lambda r: HttpResponse(\"bonjour\"))]", "# console", "from django.test import Client", "r = Client(SERVER_NAME=\"haute-frousse.example\").get(\"/\")", "print(\"par le cuivre :\", r.status_code, r.headers.get(\"Location\", \"\"))", "print(\"par le neuf :\", Client().get(\"/\", secure=True).headers.get(\"Strict-Transport-Security\", \"rien\"))"], sortie: "par le cuivre : 301 https://haute-frousse.example/\npar le neuf : max-age=31536000; includeSubDomains" },
      indices: [
        "Les trois commencent par <code>SECURE_</code>.",
        "<code>SSL_REDIRECT</code>, puis deux réglages <code>HSTS_</code>.",
        "<code>SECONDS</code>, avec le nombre du récit. Puis <code>INCLUDE_SUBDOMAINS</code>."
      ],
      reussite: "Le dernier message du vieux tuyau, c'est : « Plus jamais ici. » Sous le pommier, le monsieur écoute encore une heure. Puis il ramasse son chapeau. Il a une feuille sur la joue, et les gants verts."
    }
  ],
  fin: "La plombière range ses clés. C'est elle qui a posé le tuyau neuf. Elle demande si le même marcherait chez elle : une petite maison, juste derrière la haie. « Derrière la haie ? » dit Primo. « Enfin… <em>avant</em> la haie », dit-elle. Et elle part, très vite. Par la haie.",
  acquis: "Tu sais chiffrer le chemin, et dire à tout le monde de ne plus prendre l'autre.",
  suite: "Au dîner, la régente relit la lettre du roi Hubert. « Je me souviens, maintenant. Il collectionne les pays. Les petits. Il les colle dans un album. » Un silence. « Et il lui en manque beaucoup ? — Deux, dit-elle. » Elle a posé sa cuillère."
};

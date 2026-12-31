/* Leçon 19 — « Frapper avant d'entrer », épisode 19 : ce dont le serveur se passe, une boucle patiente avec curl -f, l'approbation d'un humain, une vue de santé qui va jusqu'à la base.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "En attente",
  decor: "toc-repetition",
  decorFin: "toc-demandes",
  avant: "La Verte neuve est prête. Avant l'entrée, on l'essaiera dans la cour.",
  debut: "Dans la cour, tu montes une fausse boutique : même façade, même vent, des clients en chiffon. On y accroche la Verte neuve. Elle s'ouvre, elle se ferme. C'est la répétition : <em>staging</em>. La vraie entrée s'appelle <em>production</em>. Et pour celle-là, il faudra que quelqu'un dise oui.",
  but: "Livrer sans se presser : répéter, demander, vérifier.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Sur une façade, on ne scie rien, on n'installe rien : la boîte arrive toute faite. Tison a quand même tout apporté dans une brouette. Il voudrait en remporter un peu.",
      demande: "Lequel de ces fichiers peut-il reprendre, sans que rien ne casse ?",
      montre: ["rm @", "docker compose --env-file .env.version up -d"],
      choix: [
        { t: ".env.version", non: "Quelle version ouvrir ? Plus personne ne le sait. Pas même Compose." },
        { t: "compose.yaml", non: "C'est lui qui dit quelles boîtes ouvrir, et comment. Sans lui, il n'y a rien à lancer." },
        { t: "requirements.txt", oui: true },
        { t: ".env.prod", non: "Les vrais réglages, et le vrai mot de passe. La boîte les réclame en se réveillant." }
      ],
      preuve: { lang: "atelier", dans: ["# compose.yaml", "services:", "  app:", "    image: alpine:${VERSION:?}", "    env_file: .env.prod", "    command: sleep 60", "# requirements.txt", "django==6.1.4", "# terminal", "echo VERSION=3.22 > .env.version; echo DJANGO_DEBUG=0 > .env.prod", "{", "@", "} > /dev/null 2>&1 && echo \"la boutique ouvre\" || echo \"elle reste fermée\""], sortie: "la boutique ouvre" },
      indices: [
        "À quoi sert chacun de ces fichiers ? Et à quel moment ?",
        "L'un d'eux ne sert que pendant la fabrication de la boîte.",
        "C'est la liste des ingrédients. Le plat est déjà cuit."
      ],
      reussite: "Les ingrédients sont déjà dans la boîte. Ni Python, ni code, ni outils : un serveur qui n'a rien à voler. Tison remporte sa brouette, déçu.",
      trouve: "Le serveur : un <code>compose.yaml</code>, deux <code>.env</code>, et rien d'autre."
    },
    {
      type: "ecrire",
      recit: "On l'accroche dans la cour. Elle met un moment à s'ouvrir : elle est neuve. Ton robot a de la patience. Il frappe, il attend, il frappe encore.",
      demande: "Combien de fois frappe-t-il, en tout ? En chiffres.",
      montre: ["# /sante/ : d'abord personne, puis un 503, puis un 200", "", "for essai in $(seq 1 12); do", "  echo \"toc\"", "  curl -fs http://127.0.0.1:8000/sante/ && exit 0", "  sleep 5", "done", "exit 1"],
      reponses: ["3"],
      faux: [
        { t: "2", non: "Au deuxième coup, quelqu'un répond « pas encore ». Et avec <code>-f</code>, un 503 n'est pas une réponse : c'est un échec." },
        { t: "12", non: "Douze, c'est le plus qu'il fera. Il s'en va dès qu'on lui ouvre." },
        { t: "1", non: "Au premier coup, il n'y a personne." }
      ],
      preuve: { lang: "bash", options: { seul: true }, dans: ["# serveur.py", "from http.server import BaseHTTPRequestHandler, HTTPServer", "codes = [503, 200]", "class S(BaseHTTPRequestHandler):", "    def do_GET(self): self.send_response(codes.pop(0)); self.end_headers()", "    def log_message(self, *a): pass", "s = HTTPServer((\"127.0.0.1\", 8000), S); s.handle_request(); s.handle_request()", "# terminal", "sleep() { [ -n \"$OUVERT\" ] || { OUVERT=1; python3 serveur.py > /dev/null 2>&1 & }; command sleep 1; }", "(", "@", ") | grep -c toc"], sortie: "3" },
      indices: [
        "Après chaque <code>curl</code>, il part, ou il attend. Qu'est-ce qui le fait partir ?",
        "<code>-f</code> : au-dessus de 400, c'est un échec.",
        "Personne : il attend. 503 : il attend. 200…"
      ],
      reussite: "Toc. Toc. Toc. On ne dort pas dix secondes en espérant : on demande, jusqu'à ce qu'on réponde. « Il est têtu, dit Tison. Il me rappelle quelqu'un. »",
      trouve: "On frappe jusqu'à une vraie réponse. <code>-f</code> refuse les fausses."
    },
    {
      type: "toucher",
      recit: "Dans la cour, tout va bien. Tu envoies vers la vraie entrée. Et cela s'arrête. Rien de rouge, rien de vert. À l'écran, deux mots que tu as déjà vus : <em>En attente</em>.",
      demande: "Qu'est-ce qu'on attend ?",
      montre: ["deployer-production:", "  needs: publier", "  environment: production"],
      choix: [
        { t: "Que les essais finissent", non: "Ils sont finis, et verts. Sinon, on n'en serait pas là." },
        { t: "Qu'un humain dise oui", oui: true },
        { t: "Qu'il y ait moins de vent", non: "On attendrait longtemps, à Vent-Coulis." }
      ],
      preuve: { lang: "yaml", sortie: "{\"deployer-production\": {\"environment\": \"production\", \"needs\": \"publier\"}}" },
      indices: [
        "Tous les contrôles sont passés. Que peut-il manquer encore ?",
        "Cet environnement-là est gardé. Par qui ?",
        "La machine vérifie. Mais ce n'est pas elle qui décide."
      ],
      reussite: "Un oui. Alors tu regardes l'autre écran, celui du Portier. <em>En attente : 15.</em> Ce n'est pas un compteur qui se trompe. Ce sont quinze demandes, toutes prêtes, et personne n'a jamais répondu.",
      trouve: "La machine vérifie. Un humain dit oui."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Avant de dire oui à quoi que ce soit, Mme Chambranle veut une vue de santé qui ne mente pas. Pas un « ça va » crié du fond du lit. Qu'elle descende jusqu'à la base, et qu'elle en remonte.",
      demande: "En deux lignes : ouvre un curseur c sur connection, avec with ; fais-lui exécuter SELECT 1.",
      montre: ["def sante(request):", "    try:", "        @", "        return JsonResponse({\"statut\": \"ok\"})", "    except Exception:", "        return JsonResponse({\"statut\": \"ko\"}, status=503)"],
      reponses: ["with connection.cursor() as c:\n    c.execute(\"SELECT 1\")"],
      faux: [
        { t: "with connection.cursor() as c:\n    print(\"SELECT 1\")", non: "Tu l'as dit tout haut. La base n'a rien entendu." },
        { t: "c = connection\nc.execute(\"SELECT 1\")", non: "La connexion ne parle pas elle-même. Elle prête un curseur : <code>connection.cursor()</code>.", },
        { t: "with connection as c:\n    c.execute(\"SELECT 1\")", non: "Il manque celui qui porte les questions : le curseur." }
      ],
      preuve: { lang: "django", dans: ["# portes/urls.py", "from django.db import connection", "from django.http import JsonResponse", "from django.urls import path", "@", "urlpatterns = [path(\"sante/\", sante)]", "# console", "from django.db import connection", "from django.test import Client", "from django.test.utils import CaptureQueriesContext", "with CaptureQueriesContext(connection) as questions: r = Client().get(\"/sante/\")", "print(\"la base répond :\", r.status_code, \"| on lui a demandé\", len(questions), \"chose\")", "vrai = connection.settings_dict[\"NAME\"]; connection.close(); connection.connection = None", "connection.get_new_connection = lambda *a: (_ for _ in ()).throw(OSError(\"personne\"))", "r = Client().get(\"/sante/\"); print(\"la base dort :\", r.status_code)", "del connection.get_new_connection"], sortie: "la base répond : 200 | on lui a demandé 1 chose\nla base dort : 503" },
      indices: [
        "On emprunte un curseur, et on le rend : c'est un <code>with</code>.",
        "Le curseur vient de <code>connection.cursor()</code>, et on l'appelle <code>c</code>.",
        "Puis <code>c.execute</code>, avec la question la plus courte du monde."
      ],
      reussite: "Elle descend, elle demande, elle remonte. Si la base dort, elle le dit. « Voilà, dit Mme Chambranle. Quand on demande <em>ça va</em>, il faut écouter la réponse. »"
    }
  ],
  fin: "On ouvre les quinze demandes. Elles se ressemblent toutes. <em>Qui : Verte. Motif : entrer. Depuis : 22 h 14.</em> « C'est une demoiselle ! crie Tison. Mlle Verte ! » On court de maison en maison. Personne, à Vent-Coulis, ne connaît de Mlle Verte.",
  acquis: "Tu sais livrer en trois temps : répéter, demander, vérifier.",
  suite: "« J'appuie sur <em>oui</em> ? » demande Tison. Mme Chambranle lui retient la patte. « On ne fait pas entrer quelqu'un qu'on n'a jamais vu. » 22 h 14. Toc… toc. On attend le troisième. On l'attend longtemps. Il ne vient pas."
};

/* Leçon 9 — « Frapper avant d'entrer », épisode 9 : durée de session, message indifférencié, l'ordre des hacheurs, un essai de sécurité.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "À peine",
  decor: "toc-serrurier",
  decorFin: "toc-cave",
  avant: "Maître Pêne va fermer la vieille porte verte. Elle n'a pas de serrure : il apporte un cadenas.",
  debut: "« Elle n'en a jamais eu ? — Non, dit Mme Chambranle. C'était notre entrée. Le soir, on la poussait, et voilà. » Maître Pêne soupire. « Deux cent quatre-vingt-dix-neuf clés, trois cents portes. » Il soupire toujours. « Il est beau, votre cadenas, dit Tison. Vous êtes content ? — À peine. » Avant, il veut voir comment tu gardes les tiennes.",
  but: "Ranger les mots de passe comme un serrurier : sans pouvoir les relire.",
  etapes: [
    {
      type: "ecrire",
      recit: "Un veilleur gardera l'écran, cette nuit. Il se connecte à quatorze heures. Sa session dure ce que disent tes réglages. Après, on lui redemandera qui il est.",
      demande: "À quelle heure ?",
      montre: ["SESSION_COOKIE_AGE = 60 * 60 * 8"],
      reponses: ["22 h", "22h", "22", "22 heures", "à 22 h", "à 22 heures", "22:00", "22h00", "22 h 00"],
      faux: [
        { t: "8 h", non: "Huit, c'est une durée. À partir de quatorze heures, où cela mène-t-il ?" },
        { t: "14 h 08", non: "Huit <em>minutes</em> ? Une session de huit minutes, on ne ferait que taper son mot de passe." },
        { t: "14 h", non: "C'est l'heure où il arrive." }
      ],
      preuve: { lang: "python", dans: ["from datetime import datetime, timedelta", "@", "print((datetime(2027, 10, 19, 14) + timedelta(seconds=SESSION_COOKIE_AGE)).hour, \"h\")"], sortie: "22 h" },
      indices: [
        "Le réglage compte en secondes.",
        "Soixante secondes, soixante fois : une heure. Combien d'heures ?",
        "Quatorze, plus huit."
      ],
      reussite: "Le veilleur cherche son mot de passe. Il le retrouve à vingt-deux heures vingt. « J'ai raté quelque chose ? » Une session courte, c'est prudent. Il faut seulement savoir quand elle tombe.",
      trouve: "Une session s'éteint seule. Son âge se compte en secondes."
    },
    {
      type: "toucher", code: true,
      recit: "Maître Pêne essaie d'entrer dans l'application. Un nom inventé, puis celui de Mme Soupente, avec n'importe quel mot. Il lit les deux réponses. « Merci, dit-il. J'ai la liste de vos clients. »",
      demande: "Touche la ligne qui la lui donne.",
      choix: [
        { t: "nom, mot = request.POST[\"nom\"], request.POST[\"mot\"]", non: "On lit ce qu'il a tapé. Il le savait déjà." },
        { t: "if not User.objects.filter(username=nom).exists():\n    return HttpResponse(\"Compte inconnu\")", oui: true },
        { t: "user = authenticate(request, username=nom, password=mot)", non: "Elle vérifie, et elle ne raconte rien." },
        { t: "if user is None:\n    return HttpResponse(\"Identifiants invalides\")", non: "« Invalides » : le nom ? le mot ? On ne le dit pas. C'est très bien ainsi." }
      ],
      preuve: { lang: "django", corrige: "pass", dans: ["# portes/urls.py", "from django.contrib.auth import authenticate", "from django.contrib.auth.models import User", "from django.http import HttpResponse", "from django.urls import path", "from django.views.decorators.csrf import csrf_exempt", "@csrf_exempt", "def connecter(request):", "    @", "    return HttpResponse(\"Bienvenue\")", "urlpatterns = [path(\"entrer/\", connecter)]", "# console", "from django.contrib.auth.models import User", "from django.test import Client", "User.objects.create_user(\"soupente\", password=\"potiron-et-muscade\")", "a, b = [Client().post(\"/entrer/\", {\"nom\": n, \"mot\": \"x\"}).content.decode() for n in (\"personne\", \"soupente\")]", "print(\"la même réponse\" if a == b else f\"« {a} », puis « {b} »\")"], sortie: "la même réponse" },
      indices: [
        "Compare les deux réponses qu'il a reçues.",
        "L'une dit : ce nom n'existe pas. Donc l'autre dit…",
        "Deux messages différents, c'est déjà une réponse."
      ],
      reussite: "« Compte inconnu » pour l'un, autre chose pour l'autre : il suffisait d'essayer tous les noms de l'annuaire. Un seul message pour tous, et il ne sait plus rien.",
      trouve: "Un refus de connexion ne dit jamais ce qui était faux."
    },
    {
      type: "toucher", code: true,
      recit: "« Et ceci ? » PBKDF2, un hachage honnête, mais plus tout jeune. On lui préfère argon2. Seulement, mille clients ont déjà leur empreinte, à l'ancienne. Demain, ils doivent pouvoir entrer.",
      demande: "Quelle liste écris-tu ?",
      montre: ["ARGON2 = \"django.contrib.auth.hashers.Argon2PasswordHasher\"", "PBKDF2 = \"django.contrib.auth.hashers.PBKDF2PasswordHasher\"", "", "PASSWORD_HASHERS = @"],
      choix: [
        { t: "[ARGON2]", non: "Mille clients sous la pluie. Plus personne ici ne sait lire leur empreinte." },
        { t: "[PBKDF2, ARGON2]", non: "Tous entrent. Mais les nouveaux sont encore rangés à l'ancienne : c'est le premier de la liste qui écrit." },
        { t: "[ARGON2, PBKDF2]", oui: true }
      ],
      preuve: { lang: "django", dans: ["# portes/settings.py", "@", "# console", "from django.contrib.auth.hashers import PBKDF2PasswordHasher", "from django.contrib.auth.models import User", "ancien = User.objects.create(username=\"soupente\", password=PBKDF2PasswordHasher().encode(\"potiron\", \"sel\"))", "print(\"l'ancienne entre\" if ancien.check_password(\"potiron\") else \"l'ancienne reste dehors\")", "print(\"la nouvelle est rangée par\", User.objects.create_user(\"olive\", password=\"muscade\").password.split(\"$\")[0])"], sortie: "l'ancienne entre\nla nouvelle est rangée par argon2" },
      indices: [
        "Il faut quelqu'un pour lire les anciennes empreintes.",
        "Et quelqu'un pour écrire les nouvelles.",
        "Django écrit avec le premier, et lit avec tous."
      ],
      reussite: "Le nouveau devant, l'ancien derrière. À chaque client qui revient, Django refait son empreinte, sans rien dire. Dans un an, l'ancien pourra partir.",
      trouve: "Le premier hacheur écrit. Les autres savent encore lire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et comment savez-vous que le mot n'est pas écrit en clair, quelque part ? — Je le sais. — Vous le <em>savez</em>, répète-t-il, très triste. Ou vous l'avez essayé ? »",
      demande: "En deux lignes : exige que u.password et mot soient différents ; puis que u.check_password reconnaisse mot.",
      montre: ["def test_jamais_en_clair(self):", "    mot = \"un-potiron-bien-mûr\"", "    u = services.inscrire(\"soupente\", mot)", "    @"],
      reponses: ["self.assertNotEqual(u.password, mot)\nself.assertTrue(u.check_password(mot))", "self.assertNotEqual(mot, u.password)\nself.assertTrue(u.check_password(mot))"],
      faux: [
        { t: "self.assertEqual(u.password, mot)\nself.assertTrue(u.check_password(mot))", non: "Tu exiges justement ce qu'il redoute." },
        { t: "self.assertNotEqual(u.password, mot)", non: "N'importe quoi d'autre conviendrait. Même « bonjour ». Le client, lui, ne pourrait plus entrer." },
        { t: "self.assertNotEqual(u.password, mot)\nu.check_password(mot)", non: "Tu demandes, et tu n'écoutes pas la réponse." }
      ],
      preuve: { lang: "django", dans: ["# portes/services.py", "from django.contrib.auth.models import User", "def inscrire(nom, mot): return User.objects.create_user(username=nom, password=mot)", "# portes/tests.py", "from django.test import TestCase", "from portes import services", "class InscriptionTests(TestCase):", "    @", "# console", "from django.contrib.auth.models import User", "from portes import services", "essayer(\"le service\")", "services.inscrire = lambda nom, mot: User.objects.create(username=nom, password=mot); essayer(\"celui qui écrit en clair\")", "services.inscrire = lambda nom, mot: User.objects.create_user(username=nom, password=\"bonjour\"); essayer(\"celui qui écrit autre chose\")"], sortie: "le service : vert\ncelui qui écrit en clair : rouge\ncelui qui écrit autre chose : rouge" },
      indices: [
        "Deux exigences : ce n'est pas le mot, et pourtant on peut le vérifier.",
        "La première est une inégalité : <code>assertNotEqual</code>.",
        "La seconde attend un vrai : <code>assertTrue</code>, autour de la question."
      ],
      reussite: "Maître Pêne lit l'essai deux fois. « Vous êtes rassuré ? — À peine », dit-il. Mais il a rangé son mouchoir."
    }
  ],
  fin: "À quatre, on descend la vieille porte à la cave, par la trappe à charbon. Une chaîne. Le cadenas. Paillasson descend derrière, et se couche devant elle. 22 h 14. On attend. 22 h 15. On attend encore. Rien.",
  acquis: "Tu sais garder un secret sans le connaître. Et le prouver.",
  suite: "Rien de toute la nuit. Au matin, M. Vasistas remonte la rue en courant. 180, 179, 178 : elles ouvrent, chacune où il faut. « Pas une ! crie-t-il. On n'en a pas perdu <em>une</em> ! » Maître Pêne regarde son cadenas. On dirait qu'il sourit. À peine."
};

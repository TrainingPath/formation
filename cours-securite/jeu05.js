/* Leçon 5 — « Dragon méchant », épisode 5 : l'empreinte plutôt que la liste, le sel, le second facteur, une limite par compte.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "Deux têtes valent mieux qu'une",
  decor: "frousse-cerbere",
  decorFin: "frousse-brosses",
  avant: "La gazette du roi Hubert d'À-Côté a failli ouvrir les grandes portes. Et la nuit, à la grille, quelqu'un essaie des mots de passe.",
  debut: "Dimanche. À la grille de la tour, il y a Cerbère, le concierge. Il a trois têtes. Primo demande le mot de passe. Secundo et Tertio dorment. En mille ans, personne ne leur a rien demandé. Cette nuit, on a essayé quatre cents mots. « Très poliment », dit Primo. Il n'a pas fermé l'œil. Ni l'autre.",
  but: "Rendre un mot de passe volé, ou deviné, à peu près inutile.",
  etapes: [
    {
      type: "toucher",
      recit: "Primo garde la liste des mots de passe dans son tiroir. En toutes lettres. « C'est plus pratique », dit-il. Qu'on lui vole le tiroir, et l'on a toutes les clés du château.",
      demande: "Que faut-il mettre dans ce tiroir, à la place ?",
      choix: [
        { t: "La même liste, chiffrée, et la clé dans le tiroir du dessous", non: "Ce qu'une clé ferme, une clé l'ouvre. Et celle-ci est à quarante centimètres." },
        { t: "La même liste, écrite très petit", non: "On trouvera une loupe." },
        { t: "L'empreinte de chaque mot : on peut la refaire, jamais la remonter", oui: true },
        { t: "Rien. On fera confiance aux gens", non: "Il y a quatre cents messages de gens, cette nuit, à qui l'on ne peut pas faire confiance." }
      ],
      indices: [
        "A-t-on besoin de relire un mot de passe ? Ou seulement de vérifier que c'est le bon ?",
        "Chiffrer, c'est un coffre. Hacher, c'est passer un fruit au moulin.",
        "Du jus, on ne refait jamais l'orange."
      ],
      reussite: "On passe tous les mots au moulin. Un moulin lent, exprès : il coûtera cher à qui voudrait en essayer des milliards. Primo regarde son tiroir plein de jus. « Et si j'oublie le mien ? »",
      trouve: "Un mot de passe se hache, avec un algorithme lent. On ne le garde jamais, même chiffré."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Deux gardes ont choisi le même mot, sans se le dire : <em>sardine</em>. Primo pose leurs deux empreintes côte à côte. Il fronce les sourcils. Secundo, qui dormait, les fronce aussi, par sympathie.",
      demande: "Qu'est-ce qui s'affiche ? Deux lignes.",
      montre: ["a = make_password(\"sardine\")", "b = make_password(\"sardine\")", "", "print(a == b)", "print(check_password(\"sardine\", b))"],
      reponses: ["False\nTrue"],
      faux: [
        { t: "True\nTrue", non: "Ce serait vrai sans le sel. Il est tiré au sort à chaque fois : deux sardines, deux empreintes." },
        { t: "False\nFalse", non: "Le sel est rangé avec l'empreinte. On peut donc refaire le calcul, et reconnaître le mot." },
        { t: "True\nFalse", non: "C'est tout l'inverse." }
      ],
      preuve: { lang: "django", dans: ["# config/settings.py", "PASSWORD_HASHERS = [\"django.contrib.auth.hashers.PBKDF2PasswordHasher\"]", "# console", "from django.contrib.auth.hashers import check_password, make_password", "@"] },
      indices: [
        "Avant de moudre, on ajoute une pincée de sel. Jamais la même.",
        "Deux recettes différentes ne donnent pas le même jus.",
        "Et pour vérifier un mot, on reprend le même sel."
      ],
      reussite: "Deux sardines, et pas la moindre ressemblance. Celui qui volerait le tiroir ne saurait même pas qu'elles sont deux. Les gardes, eux, se regardent. « Toi aussi ? »",
      trouve: "Le sel : deux fois le même mot, deux empreintes. Et l'on vérifie quand même."
    },
    {
      type: "toucher",
      recit: "Lundi dernier, quelqu'un a demandé son mot de passe au jardinier. Très gentiment. « Pour un sondage. » Le mot est bon. Primo ouvrirait. On se tourne donc vers Secundo, et on lui gratte l'oreille. Il ouvre un œil.",
      demande: "Que doit-il demander, lui ?",
      choix: [
        { t: "Un deuxième mot de passe", non: "Le jardinier l'aurait dit aussi. C'est la même sorte de preuve : quelque chose qu'on sait." },
        { t: "Le code qu'affiche, en ce moment, la petite lanterne que chacun garde sur soi", oui: true },
        { t: "La date de naissance du jardinier", non: "C'était la question deux du sondage." },
        { t: "De jurer que c'est bien lui", non: "Il jurera très bien. Il est très poli." }
      ],
      indices: [
        "Ce qu'on <em>sait</em>, cela se dit, cela se devine, cela se demande gentiment.",
        "Il faut une preuve d'une autre sorte.",
        "Quelque chose qu'on <em>a</em>, et qui change toutes les trente secondes."
      ],
      reussite: "Secundo renifle la lanterne, lit le code, hoche la tête. Il est ravi. Mille ans qu'il attendait qu'on lui demande quelque chose. Tertio, lui, ronfle toujours.",
      trouve: "MFA : ce qu'on sait, plus ce qu'on a. Un mot de passe volé ne suffit plus."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Restent les essais. Une règle existait : cinq par minute, et par adresse. Ce soir, ils sont deux cents messieurs, à la file. Chacun n'essaie qu'une fois. Et tous, sur le même compte : celui de la régente.",
      demande: "Ajoute la règle qui manque : cinq essais par minute pour un même <code>nom</code> envoyé par le formulaire, et l'on bloque.",
      montre: ["@ratelimit(key=\"ip\", rate=\"5/m\", block=True)", "@", "def entrer(request):", "    ..."],
      reponses: ["@ratelimit(key=\"post:nom\", rate=\"5/m\", block=True)"],
      faux: [
        { t: "@ratelimit(key=\"ip\", rate=\"1/m\", block=True)", non: "Ils sont deux cents, avec deux cents adresses. Un essai chacun, cela leur suffit." },
        { t: "@ratelimit(key=\"post:nom\", rate=\"5/m\", block=False)", non: "Elle compte, elle compte très bien. Et elle laisse passer." },
        { t: "@ratelimit(key=\"post:mot\", rate=\"5/m\", block=True)", non: "Cinq fois le même <em>mot</em>. Ils ne disent jamais deux fois le même." }
      ],
      preuve: { lang: "django", dans: ["# config/vues.py", "from django.http import HttpResponse", "from django_ratelimit.decorators import ratelimit", "@", "    return HttpResponse(\"non\")", "# config/urls.py", "from config.vues import entrer", "from django.urls import path", "urlpatterns = [path(\"entrer/\", entrer)]", "# console", "from unittest import mock", "from django.test import Client", "with mock.patch(\"time.time\", lambda: 1_900_000_000.0):", "    codes = [Client(REMOTE_ADDR=f\"10.0.0.{i}\").post(\"/entrer/\", {\"nom\": \"bravache\", \"mot\": f\"essai {i}\"}).status_code for i in range(200)]", "print(\"deux cents chapeaux,\", codes.count(200), \"essais\")"], sortie: "deux cents chapeaux, 5 essais" },
      indices: [
        "La même ligne que celle du dessus, mais on ne compte plus par adresse.",
        "Pour compter par champ du formulaire, la clé s'écrit <code>\"post:</code>, puis le nom du champ.",
        "Le champ s'appelle <code>nom</code>. Le reste ne change pas."
      ],
      reussite: "Deux cents chapeaux, cinq essais. Les autres se regardent, remettent leurs gants, et rentrent, en rang. « Ils ont tous les mêmes gants, remarque Primo. Blancs. »"
    }
  ],
  fin: "Secundo n'a plus sommeil du tout. Il renifle tout le monde. Une dame est venue vendre des brosses. Il renifle son panier, son petit carnet, ses chaussures. « Elle sent comme la marchande de journaux, dit-il. — C'est que j'achète le journal », dit la dame. Très vite.",
  acquis: "Tu sais protéger un compte trois fois : contre le vol du tiroir, contre les bavards, et contre les entêtés.",
  suite: "Au courrier, une lettre à en-tête doré. « Chère voisine, j'attends le 4 avril avec impatience. J'y serai, comme témoin : c'est écrit dans le traité. Comme on va s'amuser. Hubert, roi d'À-Côté. » La régente sourit. Puis elle regarde les mains du facteur."
};

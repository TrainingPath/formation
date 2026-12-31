/* Leçon 21 — « Dragon méchant », épisode 21, le dernier : toutes les barrières dans l'ordre, la ligne qui répète n'importe quoi, ce qui reste quand l'une tombe, qui es-tu et est-ce à toi.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "C'est complet ?",
  decor: "frousse-midi",
  decorFin: "frousse-soir",
  avant: "Deux pays ont cousu toute la nuit. Le roi Hubert sait qu'il n'y a ni dragon ni soldats. Et onze mille personnes arrivent par la route de la mer.",
  debut: "Mardi 4 avril, midi moins cinq. Devant le portillon, une petite table, un encrier. D'un côté, sous une bâche, un dragon de quarante mètres. De l'autre, trois mille soldats, si l'on ne regarde pas trop longtemps. Au milieu, le roi Hubert, très poli, un album sous le bras. Et derrière lui, une armée. Une vraie.",
  but: "Tout tenir à la fois. C'est l'examen.",
  etapes: [
    {
      type: "ordonner",
      recit: "Midi. Pendant qu'on fait des courbettes, ses gens essaient toutes nos portes en même temps. Un seul message traverse la tour, de la rue jusqu'au Registre, et retour. À chaque étage, une barrière l'attend.",
      demande: "Range-les, dans l'ordre où le message les rencontre.",
      morceaux: ["HTTPS : le chemin est chiffré", "Cookie et jeton CSRF : la demande vient bien de chez nous", "Autorisation : est-ce bien à lui ?", "Validation : est-ce bien ce qu'on attendait ?", "Requête paramétrée : la valeur reste une valeur", "Échappement : la réponse s'affiche, elle n'agit pas"],
      indices: [
        "D'abord la route. Ensuite, la grille.",
        "Avant de lire ce qu'il apporte, on regarde s'il a le droit d'être là.",
        "Le Registre vient presque à la fin. Et la réponse, tout à la fin."
      ],
      reussite: "Six barrières, six fois non. À la dernière, l'homme en gants blancs s'assied sur une marche, et se tient la tête. Dehors, une petite brise fait claquer un coin de la bâche.",
      trouve: "Défense en profondeur : aucune barrière ne se croit suffisante. Si l'une cède, la suivante tient."
    },
    {
      type: "toucher", code: true,
      recit: "Il en reste un, plus malin, au dépôt des objets trouvés. Tout y est bien : il faut être connecté, tout est vérifié, tout est rangé comme il faut. Tout, sauf une petite ligne, polie, un peu bavarde.",
      demande: "Touche la ligne qui répète n'importe quoi.",
      montre: ["@login_required", "@require_POST", "def deposer(request):", "    f = ObjetForm(request.POST)", "    if not f.is_valid():", "        return HttpResponse(\"Refusé : \" + request.POST[\"nom\"])", "    Objet.objects.create(nom=f.cleaned_data[\"nom\"])", "    return redirect(\"/objets/\")"],
      choix: [
        { t: "@login_required", non: "On demande qui c'est. Primo serait fier." },
        { t: "    if not f.is_valid():", non: "On regarde ce qu'il apporte, avant d'y toucher. C'est la leçon du fromage." },
        { t: "        return HttpResponse(\"Refusé : \" + request.POST[\"nom\"])", oui: true },
        { t: "    Objet.objects.create(nom=f.cleaned_data[\"nom\"])", non: "La valeur est vérifiée, et l'ORM la fait voyager à part. M. Soit approuve." }
      ],
      preuve: { lang: "django", corrige: "        return HttpResponse(\"Demande invalide.\", status=400)", dans: ["# depot/models.py", "from django.db import models", "class Objet(models.Model): nom = models.CharField(max_length=20)", "# config/urls.py", "from django import forms", "from django.contrib.auth.decorators import login_required", "from django.http import HttpResponse", "from django.shortcuts import redirect", "from django.urls import path", "from django.views.decorators.http import require_POST", "from depot.models import Objet", "class ObjetForm(forms.Form): nom = forms.CharField(max_length=20)", "@", "urlpatterns = [path(\"deposer/\", deposer)]", "# console", "from django.contrib.auth.models import User", "from django.test import Client", "c = Client(); c.force_login(User.objects.create_user(\"lui\"))", "print(\"un gant :\", c.post(\"/deposer/\", {\"nom\": \"un gant\"}).status_code)", "r = c.post(\"/deposer/\", {\"nom\": \"<script>rideau.leve()</script>\"})", "print(\"une formule :\", \"elle repart dans la page\" if \"<script>\" in r.content.decode() else \"elle reste dehors\")"], sortie: "un gant : 302\nune formule : elle reste dehors" },
      indices: [
        "Ce qui entre est bien contrôlé. Regarde ce qui <em>sort</em>.",
        "Une réponse fabriquée à la main ne passe par aucun gabarit. Rien n'est échappé.",
        "Elle recopie dans la page ce que l'inconnu vient d'envoyer."
      ],
      reussite: "« Demande invalide. » Point. L'homme attendait autre chose. Il regarde ses gants, les enlève, et va s'asseoir à côté du premier. Au-dessus de vous, toute la bâche se soulève.",
      trouve: "Ne jamais recopier dans une réponse ce qu'on vient de refuser."
    },
    {
      type: "toucher",
      recit: "Le vent. Quarante mètres de toile passent par-dessus la haie, avec Maître Fumiste accroché à une patte. Dessous, il y avait Tison, un porte-voix, et rien d'autre. En face, trois cents casseroles se retournent.",
      demande: "Notre secret vient de s'envoler. Que nous reste-t-il ?",
      choix: [
        { t: "Rien. Tout reposait sur lui", non: "Le premier jour, oui. Et depuis, tu as travaillé vingt nuits." },
        { t: "Un mensonge plus gros", non: "Plus gros que quarante mètres ?" },
        { t: "Tout le reste : on n'a jamais compté sur une seule barrière", oui: true },
        { t: "L'espoir que personne n'ait vu", non: "Dix mille personnes. Il fait très beau." }
      ],
      indices: [
        "Combien de barrières as-tu posées, depuis le 15 mars ?",
        "Une seule vient de tomber.",
        "Et celle-là, on l'avait écrite : risque accepté."
      ],
      reussite: "« Zéro. Et douze », dit le roi Hubert, gentiment. Il ouvre l'album. Il dévisse la colle. Et la colle se met à trembler dans son pot. Au bout de la route, un nuage de poussière.",
      trouve: "Un secret peut tomber. Ce qui protège, c'est tout ce qu'on a mis derrière."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Onze mille. Il te reste une minute, et un portillon. Alors tu fais ce que tu as appris. Une règle courte, qui refuse par défaut : on demande qui c'est, puis si c'est à lui.",
      demande: "Complète : <code>qui</code> vaut <code>None</code>, rends 401 ; <code>qui</code> n'est pas <code>proprio</code>, rends 404 ; sinon, rends 200.",
      montre: ["def portillon(qui, proprio):", "    @"],
      reponses: [
        "if qui is None:\n    return 401\nif qui != proprio:\n    return 404\nreturn 200",
        "if qui is None:\n    return 401\nelif qui != proprio:\n    return 404\nelse:\n    return 200",
        "if qui is None:\n    return 401\nif qui == proprio:\n    return 200\nreturn 404"
      ],
      faux: [
        { t: "if qui is None:\n    return 401\nreturn 200", non: "Tu demandes qui, et tu laisses entrer. C'est l'histoire du casier d'à côté." },
        { t: "if qui != proprio:\n    return 404\nreturn 200", non: "Il manque la première question. À quelqu'un qu'on ne connaît pas encore, on dit 401 : présentez-vous." },
        { t: "if qui is None:\n    return 401\nif qui != proprio:\n    return 403\nreturn 200", non: "403, « défendu » : c'est lui dire qu'il y a quelque chose. On a dit 404." }
      ],
      preuve: { lang: "python", dans: ["@", "for nom, qui, proprio in ((\"quelqu'un, sans un mot\", None, \"bravache\"), (\"le roi Hubert\", \"hubert\", \"bravache\"), (\"la régente\", \"bravache\", \"bravache\")):", "    print(nom, \":\", portillon(qui, proprio))"], sortie: "quelqu'un, sans un mot : 401\nle roi Hubert : 404\nla régente : 200" },
      indices: [
        "Trois réponses, donc deux questions.",
        "La première : <code>if qui is None:</code>.",
        "La seconde compare <code>qui</code> et <code>proprio</code>. Et ce qui reste, à la fin, c'est oui."
      ],
      reussite: "Ils s'arrêtent devant toi. Onze mille. Des parasols, des serviettes de plage, des coups de soleil. Et au-dessus de la haie, une tête énorme, verte, un peu gênée. « Pardon, dit-elle. C'est complet ? »"
    }
  ],
  fin: "Cataclysme s'éclaircit la voix. Et il chante. L'armée du roi Hubert s'enfuit, comme l'autre, il y a cent ans. « Attendez ! crie-t-il. Il y a un troisième couplet ! » Il s'élance. C'est ainsi qu'il les avait suivis, jusqu'à la mer. La régente l'attrape par la queue. « Reste. Chante-le-<em>nous</em>. »",
  acquis: "Tu sais empiler les barrières, et répondre non sans trembler. La Ludothèque peut dormir : toi aussi.",
  suite: "Le troisième couplet est très beau. À huit heures, on sort les chaises, des deux côtés de la haie. Zélie relit l'écriteau, tout haut, pour la première fois. « Dragon : mes chants. Tous les soirs, à huit heures. » Il l'avait dicté. La régente va chercher un pinceau. Dessous, elle ajoute : <em>Complet.</em>"
};

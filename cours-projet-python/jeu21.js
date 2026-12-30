/* Leçon 21 — « Pas l'ombre d'un dragon », épisode 21 : qui a le droit, enlever le figurant, 9999.99, la règle et son exception.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "Midi une",
  decor: "cagnard-midi",
  decorFin: "cagnard-doigt",
  avant: "L'ombre est revenue. À midi, elle s'en ira pour toujours, sauf si quelqu'un la porte. Celui-là dort encore dans l'œuf de Prune. Il faut un feu.",
  debut: "Jeudi, onze heures cinquante. Cinquante-deux degrés. Deux cent six familles, deux cent six valises. Prune pose son œuf par terre, sous le nez du chat. Le chat se lève. C'est la première fois. Et voici le capitaine Arrosoir, en grand uniforme, son seau plein à la main.",
  but: "Tout ce que tu sais faire, avant midi.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Arrêté n° 1 : FEU INTERDIT. Une seule personne, dans toute la ville, peut lever cette interdiction. Ce n'est pas la mairesse. Elle a essayé.",
      demande: "Qui garde cette page ?",
      montre: ["@user_passes_test(@)", "def autoriser_un_feu(request):", "    return HttpResponse(\"Signé\")"],
      choix: [
        { t: "est_admin", non: "Mme Canicule a reçu ce badge ce matin, et elle est venue tout droit ici. Le feu lui obéirait. Ce n'est pas son métier." },
        { t: "est_vendeur", non: "Mme Persienne vend de l'ombre. Le feu, elle ne veut même pas en entendre parler." },
        { t: "lambda user: user.is_authenticated", non: "Toute personne connectée ? Tison a un compte." },
        { t: "est_pompier", oui: true }
      ],
      preuve: { lang: "django", dans: ["# boutique/roles.py", "from django.contrib.auth.models import Group", "ROLE_CLIENT, ROLE_VENDEUR, ROLE_ADMIN = \"Client\", \"Vendeur\", \"Administrateur\"", "def creer_roles():", "    for nom in (ROLE_CLIENT, ROLE_VENDEUR, ROLE_ADMIN): Group.objects.get_or_create(name=nom)", "def est_vendeur(user): return user.groups.filter(name__in=[ROLE_VENDEUR, ROLE_ADMIN]).exists()", "def est_admin(user): return user.groups.filter(name=ROLE_ADMIN).exists()", "# boutique/views.py", "from django.contrib.auth.decorators import user_passes_test", "from django.http import HttpResponse", "from boutique.roles import est_admin, est_vendeur", "def est_pompier(user): return user.groups.filter(name=\"Pompier\").exists()", "@", "# boutique/urls.py", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"feu/\", views.autoriser_un_feu)]", "# console", "from django.contrib.auth.models import Group, User", "from django.test import Client", "for nom, badge in ((\"canicule\", \"Administrateur\"), (\"persienne\", \"Vendeur\"), (\"tison\", \"Client\"), (\"arrosoir\", \"Pompier\")):", "    u = User.objects.create_user(nom); u.groups.add(Group.objects.get_or_create(name=badge)[0])", "    c = Client(); c.force_login(u); r = c.get(\"/feu/\")", "    print(nom, \":\", r.content.decode() if r.status_code == 200 else \"non\")"], sortie: "canicule : non\npersienne : non\ntison : non\narrosoir : Signé" },
      indices: [
        "Un décorateur, une question : a-t-on le bon badge ?",
        "Ce n'est pas une affaire de grade. C'est une affaire de métier.",
        "Dans cette ville, un seul homme attend un feu depuis quarante ans."
      ],
      reussite: "Il pose son seau. Il prend le stylo. « Hier soir, dit-il, j'ai entendu quelqu'un. » Il n'explique pas. Il signe. Il n'avait jamais écrit <em>oui</em> sur ce papier-là.",
      trouve: "Un décorateur, un badge. Le droit se décide là, et nulle part ailleurs."
    },
    {
      type: "toucher", code: true,
      recit: "Onze heures cinquante-huit. Tison se racle la gorge. Vingt et un jours qu'il la retient. Tu rouvres l'essai du 19. Cette fois, personne ne doit prendre sa place.",
      demande: "Touche la ligne qui retient encore le feu.",
      montre: ["@patch(\"boutique.services.souffler\")", "def midi(*figurants):", "    oeuf = Oeuf.objects.get(famille=\"Prune\")", "    services.rechauffer(oeuf)", "", "midi()"],
      choix: [
        { t: "@patch(\"boutique.services.souffler\")", oui: true },
        { t: "    oeuf = Oeuf.objects.get(famille=\"Prune\")", non: "C'est le bon. Il a deux ans de chapeau derrière lui." },
        { t: "    services.rechauffer(oeuf)", non: "C'est elle qui fera tout. Encore faut-il la laisser faire." },
        { t: "midi()", non: "Sans elle, il ne se passera rien du tout. Jamais." }
      ],
      preuve: { lang: "django", corrige: "# pour de vrai", dans: ["# boutique/models.py", "from django.db import models", "class Oeuf(models.Model): famille = models.CharField(max_length=50)", "# boutique/services.py", "def souffler(): print(\"FFFOU\")", "def rechauffer(oeuf): souffler()", "# console", "from unittest.mock import patch", "from boutique import services", "from boutique.models import Oeuf", "Oeuf.objects.create(famille=\"Prune\")", "@"], sortie: "FFFOU" },
      indices: [
        "Pendant l'essai, quelqu'un soufflait à la place de Tison. Quelqu'un qui ne soufflait pas.",
        "Cherche la ligne qui met un figurant.",
        "Elle commence par une arobase."
      ],
      reussite: "FFFOU. L'œuf rougit, blanchit, craque. Ses écailles s'ouvrent, une à une. Au milieu, c'est vert. Haut comme un pouce. Cela a deux petites ailes. Cela ne bouge pas.",
      trouve: "Un figurant pour répéter. Le vrai, une fois que tout est vert."
    },
    {
      type: "toucher",
      recit: "Midi. Plus une ombre, nulle part. M. Cadran ne sait plus l'heure : il s'assied. Puis, au pied de la petite chose verte, une tache. Un long cou. Deux ailes. « C'est la <em>même</em>, souffle Prune. En petit. »",
      demande: "Trois cents ans de location : Mme Persienne fait la note de Tison. Que répond la base ?",
      montre: ["# montant : max_digits=6, decimal_places=2", "jours = 109_593", "", "Note.objects.create(", "    client=tison,", "    montant=Decimal(\"4.00\") + (jours - 7) * Decimal(\"0.50\"))"],
      choix: [
        { t: "Elle l'enregistre : 54797.00", non: "C'est bien le compte. Mais la case s'arrête à 9999.99 : tu l'as calculé toi-même, le 5." },
        { t: "Elle arrondit : 9999.99", non: "Une base n'arrondit pas une dette. Elle la prend, ou elle la refuse." },
        { t: "Elle la refuse : trop de chiffres pour la case", oui: true }
      ],
      preuve: { lang: "django", dans: ["# mysql", "# boutique/models.py", "from django.contrib.auth.models import User", "from django.db import models", "class Note(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# console", "from decimal import Decimal", "from django.contrib.auth.models import User", "from django.db import DataError", "from boutique.models import Note", "tison = User.objects.create_user(\"tison\")", "try:", "    @", "except DataError: print(\"refusée\")", "print(Decimal(\"4.00\") + (109_593 - 7) * Decimal(\"0.50\"), \"écus,\", Note.objects.count(), \"note\")"], sortie: "refusée\n54797.00 écus, 0 note" },
      indices: [
        "Trois cents ans, à cinquante centimes par jour. Cela fait plus de cinquante mille écus.",
        "Regarde la case où l'on veut écrire ce nombre.",
        "Six chiffres en tout, dont deux après le point. Le compte y est-il ?"
      ],
      reussite: "« Trop de chiffres. On ne pourra jamais te faire payer. » Le capitaine n'a pas lâché son seau. « Maintenant », dit Prune. Il le verse, au pied. Plouf. Il s'appelle Arrosoir. Il aurait pu s'en douter.",
      trouve: "<code>max_digits=6</code> : 9999.99 au plus. Même pour un dragon, même pour trois cents ans."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Ce n'était pas un dragon. C'est un arbre. Dans trois cents ans, quelqu'un louera son ombre, et la rendra ici, trop tôt, pour que ce petit-là ne brûle pas. « Qui s'en souviendra ? — Moi, dit Tison. J'ai le temps. »",
      demande: "En deux lignes : si rendue est avant louee, et que le client n'est pas \"Tison\", lève ValidationError(\"On ne rend pas avant d'avoir loué\").",
      montre: ["def clean(self):", "    d = super().clean()", "    if self.errors:", "        return d", "    # ne pas corriger avant le 23/09/2327", "    @", "    return d"],
      reponses: ["if d[\"rendue\"] < d[\"louee\"] and d[\"client\"] != \"Tison\":\n    raise forms.ValidationError(\"On ne rend pas avant d'avoir loué\")", "if d[\"client\"] != \"Tison\" and d[\"rendue\"] < d[\"louee\"]:\n    raise forms.ValidationError(\"On ne rend pas avant d'avoir loué\")", "if d[\"louee\"] > d[\"rendue\"] and d[\"client\"] != \"Tison\":\n    raise forms.ValidationError(\"On ne rend pas avant d'avoir loué\")", "if d[\"rendue\"] < d[\"louee\"] and d[\"client\"] != \"Tison\":\n    raise ValidationError(\"On ne rend pas avant d'avoir loué\")", "if d[\"client\"] != \"Tison\" and d[\"rendue\"] < d[\"louee\"]:\n    raise ValidationError(\"On ne rend pas avant d'avoir loué\")", "if d[\"louee\"] > d[\"rendue\"] and d[\"client\"] != \"Tison\":\n    raise ValidationError(\"On ne rend pas avant d'avoir loué\")"],
      faux: [
        { t: "if d[\"rendue\"] < d[\"louee\"]:\n    raise forms.ValidationError(\"On ne rend pas avant d'avoir loué\")", non: "C'est la règle du 10, toute seule. Avec elle, la grande ombre ne reviendra jamais." },
        { t: "if d[\"rendue\"] < d[\"louee\"] and d[\"client\"] == \"Tison\":\n    raise forms.ValidationError(\"On ne rend pas avant d'avoir loué\")", non: "Tu refuses Tison, et lui seul. C'est lui qu'il faut laisser passer." },
        { t: "if d[\"rendue\"] < d[\"louee\"] or d[\"client\"] != \"Tison\":\n    raise forms.ValidationError(\"On ne rend pas avant d'avoir loué\")", non: "« Ou » : plus personne ne peut rien rendre, sauf Tison, et encore, à l'heure. Il faut les deux conditions ensemble." }
      ],
      preuve: { lang: "django", affiche: true, dans: ["# boutique/forms.py", "from django import forms", "from django.core.exceptions import ValidationError", "class RetourForm(forms.Form):", "    client = forms.CharField()", "    louee = forms.DateField()", "    rendue = forms.DateField()", "    @", "# console", "from boutique.forms import RetourForm", "for client, louee, rendue in ((\"Olive\", \"2027-09-14\", \"2027-09-21\"), (\"Olive\", \"2027-09-23\", \"2027-09-02\"), (\"Tison\", \"2327-09-23\", \"2027-09-02\")):", "    f = RetourForm({\"client\": client, \"louee\": louee, \"rendue\": rendue})", "    print(client, louee, \"→\", rendue, \":\", \"accepté\" if f.is_valid() else \"refusé\")"], sortie: "Olive 2027-09-14 → 2027-09-21 : accepté\nOlive 2027-09-23 → 2027-09-02 : refusé\nTison 2327-09-23 → 2027-09-02 : accepté" },
      indices: [
        "C'est ta règle du 10, avec une condition de plus.",
        "Deux conditions, qui doivent être vraies ensemble. Reliées par <code>and</code>.",
        "« Différent de », en Python : un point d'exclamation, puis le signe égal."
      ],
      reussite: "C'est écrit. « Et c'est du bois, dis-tu. — Ah ! dit le capitaine. Ce n'était donc pas un conseil. » Midi deux. Du pied de la petite ombre, la grande se déplie, et la place fraîchit."
    }
  ],
  fin: "On ne l'avait pas reçue de ceux d'avant. On l'a empruntée à ceux d'après. Il faudra la leur rendre : il reste deux cent cinq œufs, et le capitaine a du travail. Un monsieur couvert de poussière pose sa valise. « Professeur Lointain ! La route reculait. Alors, ce dragon ? — Pas l'ombre d'un », dit Prune.",
  acquis: "Tu sais mener un projet Django, du plan à la mise en ligne. Et reconnaître ce qu'il ne faut <em>pas</em> corriger.",
  suite: "L'ombre du petit arbre est haute comme un pouce. On fait la queue quand même. « Un doigt chacun », dit le capitaine. Prune pose le sien. Elle ferme les yeux. « Il fait frais. — Au suivant ! » Tu as déjà entendu cela. C'était un mardi, à quatre heures."
};

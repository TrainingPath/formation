/* Leçon 13 — « Frapper avant d'entrer », épisode 13 : csrf_token, un bouton gris ne protège rien, grep |safe, disabled si la porte n'est pas louable.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "Un jour de pluie",
  decor: "toc-seize",
  decorFin: "toc-briques",
  avant: "Soixante portes d'un coup. Le cadenas n'y était pour rien.",
  debut: "« À la cave ! » Ils sont seize, cette fois, épaule contre épaule. La vieille porte ne bouge pas. Pas d'un pouce. « Elle boude », dit Tison. À côté, le Portier barre la route à Clenche. « Nom ? — Clenche ! Comme hier ! Comme <em>tous les jours</em> ! — Nom ? » C'est son onzième matin.",
  but: "Montrer une page sans danger. Et ne pas croire les boutons.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Elle se rabat sur la boutique en ligne. Elle choisit une porte, elle appuie sur Louer. <em>403, interdit.</em> Ce n'est pas le Portier, cette fois. C'est Django : le formulaire est arrivé sans son jeton.",
      demande: "Ajoute la ligne qui manque au formulaire.",
      montre: ["<form method=\"post\" action=\"/louer/7/\">", "  @", "  <button>Louer</button>", "</form>"],
      reponses: ["{% csrf_token %}"],
      faux: [
        { t: "{{ csrf_token }}", non: "Tu écris le jeton sur la page, à côté du bouton. Il fallait le glisser <em>dans</em> le formulaire : c'est une balise." },
        { t: "{% csrf %}", non: "Django ne connaît pas cette balise. Il lui manque la moitié de son nom." },
        { t: "{% token %}", non: "Quel jeton ? Le sien a un nom complet, qui dit contre quoi il protège." }
      ],
      preuve: { lang: "django-html", dans: ["{# templates/portes/louer.html #}", "@", "# portes/urls.py", "from django.http import HttpResponse", "from django.shortcuts import render", "from django.urls import path", "urlpatterns = [path(\"\", lambda r: render(r, \"portes/louer.html\")), path(\"louer/7/\", lambda r: HttpResponse(\"louée\"))]", "# console", "import contextlib, io", "t = io.StringIO()", "with contextlib.redirect_stdout(t): visiter(\"GET /\", \"POST /louer/7/\")", "print(\"le formulaire passe\" if t.getvalue().rstrip().endswith(\"louée\") else \"le formulaire est refusé\")"], sortie: "le formulaire passe" },
      indices: [
        "C'est une balise, pas une valeur : des accolades et des pour cent.",
        "Quatre lettres, qui nomment l'attaque, puis le mot « jeton », en anglais.",
        "Tout attaché, avec un souligné."
      ],
      reussite: "Un jeton, dans chaque formulaire : il prouve qu'on vient de nos pages, et pas d'un site d'à côté qui nous imite.",
      trouve: "<code>{% csrf_token %}</code>, dans chaque formulaire <code>post</code>."
    },
    {
      type: "toucher",
      recit: "Elle voulait <em>Grenier, un jour de pluie</em>. Il n'en reste plus : le bouton est gris. Clenche connaît les navigateurs. Elle rallume le bouton, et elle appuie.",
      demande: "Qui l'arrête ?",
      montre: ["def louer_vue(request, porte_id):", "    try:", "        services.louer(request.user, porte_id)", "    except StockInsuffisant as e:", "        messages.error(request, str(e))", "    return redirect(\"catalogue\")"],
      choix: [
        { t: "Le bouton : il était désactivé", non: "Il l'était. Sur sa machine à elle, elle fait ce qu'elle veut." },
        { t: "Le service : il a regardé le stock", oui: true },
        { t: "Le navigateur : il n'a rien envoyé", non: "Un navigateur obéit. À elle." },
        { t: "Personne : la voilà partie", non: "Si, quelqu'un. Quelqu'un que tu as écrit toi-même, et qui ne regarde pas les boutons." }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Lieu(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class PorteQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=60)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=5)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    lieu = models.ForeignKey(Lieu, null=True, blank=True, on_delete=models.PROTECT)", "    objects = PorteQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "class Location(models.Model):", "    client = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, on_delete=models.PROTECT)", "    porte = models.ForeignKey(Porte, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT)", "    porte = models.ForeignKey(Porte, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# portes/services.py", "from decimal import Decimal", "from portes.models import *", "class StockInsuffisant(Exception): pass", "def louer(client, porte_id, nb_jours=7):", "    with transaction.atomic():", "        porte = Porte.objects.select_for_update().get(pk=porte_id)", "        if porte.stock_location <= 0:", "            raise StockInsuffisant(f\"Plus de {porte.nom}\")", "        loc = Location.objects.create(client=client, porte=porte, date_debut=timezone.now(), nb_jours=nb_jours)", "        porte.stock_location -= 1", "        porte.save(update_fields=[\"stock_location\"])", "        return loc", "# portes/urls.py", "from django.contrib import messages", "from django.http import HttpResponse", "from django.shortcuts import redirect", "from django.urls import path", "from portes import services", "from portes.services import StockInsuffisant", "@", "urlpatterns = [path(\"louer/<int:porte_id>/\", louer_vue), path(\"\", lambda r: HttpResponse(\" \".join(map(str, messages.get_messages(r)))), name=\"catalogue\")]", "# console", "from django.contrib.auth.models import User", "from django.test import Client", "from portes.models import *", "Porte.objects.create(nom=\"Grenier\", stock_location=0)", "c = Client(); c.force_login(User.objects.create_user(\"clenche\")); print(c.post(\"/louer/1/\", follow=True).content.decode(), \"| locations :\", Location.objects.count())"], sortie: "Plus de Grenier | locations : 0" },
      indices: [
        "Ce qui s'affiche chez elle, elle peut le changer.",
        "La demande est donc partie. Où arrive-t-elle ?",
        "Dans la vue, quelqu'un peut lever une exception. Pour quelle raison ?"
      ],
      reussite: "« Plus de Grenier. » Un bouton gris, c'est une politesse. La serrure est derrière, au service. Clenche soupire. Elle regarde vers la cour.",
      trouve: "Un bouton guide. Le service garde."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Quelqu'un s'est inscrit sous le nom <code>&lt;h1>MOI&lt;/h1></code>. Et sur une page, une seule, il s'affiche en énorme. Django neutralise pourtant tout ce qu'on écrit. Sauf là où quelqu'un a mis <code>|safe</code>.",
      demande: "Cherche |safe dans tout le dossier templates/, sous-dossiers compris, avec les numéros de ligne.",
      reponses: ["grep -rn \"|safe\" templates/", "grep -rn \"|safe\" templates", "grep -nr \"|safe\" templates/", "grep -nr \"|safe\" templates", "grep -r -n \"|safe\" templates/", "grep -r -n \"|safe\" templates", "grep -n -r \"|safe\" templates/"],
      faux: [
        { t: "grep -n \"|safe\" templates/", non: "« C'est un dossier », répond grep, et il s'arrête là. Il faut lui dire de descendre." },
        { t: "grep -rn |safe templates/", non: "Sans guillemets, la barre est un tuyau : tu envoies le résultat à un programme nommé <code>safe</code>." },
        { t: "grep -r \"|safe\" templates/", non: "Trouvé. Mais à quelle ligne ? Il manque une lettre." }
      ],
      preuve: { lang: "bash", dans: ["mkdir -p templates/portes; printf '<ul>\\n  <li>{{ client.nom }}</li>\\n</ul>\\n' > templates/portes/liste.html; printf '<h2>Bonjour</h2>\\n<p>\\n  {{ client.nom|safe }}\\n</p>\\n' > templates/portes/accueil.html", "@"], sortie: "templates/portes/accueil.html:3:  {{ client.nom|safe }}" },
      indices: [
        "L'outil qui cherche un mot dans des fichiers : quatre lettres.",
        "Deux réglages, d'une lettre chacun : descendre dans les dossiers, et numéroter.",
        "La barre verticale a un sens pour le terminal. Mets-la à l'abri."
      ],
      reussite: "Ligne trois. Quelqu'un avait trouvé cela plus joli. Tu l'enlèves. Le client s'appelle toujours <code>&lt;h1>MOI&lt;/h1></code>, mais en petit.",
      trouve: "<code>|safe</code> coupe la protection. Jamais sur ce qu'un client a écrit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu remets la page en ordre. Le bouton gris ne protège rien, mais il évite un voyage pour rien. C'est déjà bien.",
      demande: "Dans la balise, écris disabled quand la porte n'est pas louable (porte.est_louable). Et rien sinon.",
      montre: ["<button @>Louer</button>"],
      reponses: ["{% if not porte.est_louable %}disabled{% endif %}", "{% if porte.est_louable %}{% else %}disabled{% endif %}"],
      faux: [
        { t: "{% if porte.est_louable %}disabled{% endif %}", non: "Les portes disponibles sont grises. Les épuisées brillent. C'est l'inverse." },
        { t: "{% if not porte.est_louable %}disabled", non: "Tu ouvres une condition, et tu ne la refermes pas. Django attend toujours." },
        { t: "disabled=\"{{ porte.est_louable }}\"", non: "Dès que le mot est là, le bouton est gris. Peu importe ce qu'on écrit après." },
        { t: "{% if !porte.est_louable %}disabled{% endif %}", non: "Le point d'exclamation est d'un autre langage. Ici, « ne pas » s'écrit en lettres." }
      ],
      preuve: { lang: "django-html", dans: ["{# templates/bouton.html #}", "@", "# console", "from types import SimpleNamespace", "from django.template.loader import render_to_string", "for nom, l in ((\"Plage\", True), (\"Grenier\", False)): print(nom, \":\", \"gris\" if \"disabled\" in render_to_string(\"bouton.html\", {\"porte\": SimpleNamespace(est_louable=l)}) else \"vivant\")"], sortie: "Plage : vivant\nGrenier : gris" },
      indices: [
        "Une condition, un mot, la fin de la condition.",
        "« Si la porte n'est <em>pas</em> louable. »",
        "Dans un template, une condition se referme avec <code>endif</code>."
      ],
      reussite: "Clenche ne regarde plus la page. Dans la cour, contre le mur du fond, il y a la porte du grenier, rentrée ce matin. Personne ne l'a encore rangée."
    }
  ],
  fin: "Elle voulait seulement contourner le Portier : entrer par un côté, ressortir par l'autre. Le soir, plus de Clenche. 22 h 14. Toc, toc, toc. Quinze de plus. On court dans la cour. Sur la porte du grenier, l'étiquette pâlit, lettre après lettre. <em>Un jour de…</em>",
  acquis: "Tu sais montrer sans danger ce que les autres ont écrit. Et ne pas compter sur un bouton.",
  suite: "Mme Chambranle ouvre. Des briques. Elle referme, elle rouvre. Des briques. « Clenche ! crie-t-elle. Frappe, si tu es là ! Frappe, et on saura ! » On écoute, longtemps. Clenche n'a jamais frappé de sa vie."
};

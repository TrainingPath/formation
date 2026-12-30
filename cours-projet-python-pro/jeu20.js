/* Leçon 20 — « Frapper avant d'entrer », épisode 20 : un journal sans données personnelles, la migration qui empêche de revenir, exporter puis anonymiser puis effacer, une sauvegarde chiffrée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "La porte !",
  decor: "toc-tempete",
  decorFin: "toc-louche",
  avant: "Seize demandes au nom de Verte, et personne ne la connaît. Ce matin, on installe la porte neuve.",
  debut: "Samedi 30, neuf heures. Mme Chambranle dit oui. On enlève l'entrée automatique, on accroche la Verte neuve. Elle s'ouvre. Sur la mer. Et sur le grenier, et sur le quai, et sur la bibliothèque. Sur tout, à la fois. Le vent, l'eau, les livres, deux dames et une mouette : tout entre.",
  but: "Comprendre, revenir en arrière, et sauver ce qui compte.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Que dit le journal ? » Tu l'ouvres, de l'eau jusqu'aux genoux. Tu avais promis : jamais un nom, jamais une adresse. Tu relis ta ligne, écrite un soir de fatigue.",
      demande: "Qu'est-ce qui s'y inscrit ?",
      montre: ["# client.pk vaut 8 ; client.username vaut \"tison@portes.example\"", "", "logger.info(\"départ porte=%s client=%s\", 43, client)"],
      reponses: ["départ porte=43 client=tison@portes.example"],
      faux: [
        { t: "départ porte=43 client=8", non: "C'est ce que tu voulais. Mais il fallait lui donner <code>client.pk</code>. Tu lui as donné la personne entière : elle se présente." },
        { t: "départ porte=%s client=%s", non: "Le journal remplit les trous, avec ce qui suit, dans l'ordre." },
        { t: "départ porte=43 client=client", non: "Ce n'est pas le mot <code>client</code>. C'est ce qu'il y a dedans." }
      ],
      preuve: { lang: "django", dans: ["# console", "import logging, sys", "from django.contrib.auth.models import User", "logging.disable(logging.NOTSET)", "class Journal(logging.Handler):", "    def emit(self, ligne): print(self.format(ligne))", "logger = logging.getLogger(\"portes\"); logger.setLevel(logging.INFO); logger.addHandler(Journal())", "client = User.objects.create(pk=8, username=\"tison@portes.example\")", "@"] },
      indices: [
        "Deux trous, deux valeurs : 43, puis…",
        "Quand on écrit un utilisateur de Django dans un texte, que montre-t-il de lui ?",
        "Il montre son <code>username</code>."
      ],
      reussite: "Son adresse, en toutes lettres, et dans tous les journaux depuis trois semaines. Tu écris <code>client.pk</code>, et tu effaces le reste. Un journal qui en sait trop est une fuite.",
      trouve: "Dans un journal : <code>client.pk</code>. Jamais <code>client</code>."
    },
    {
      type: "toucher", code: true,
      recit: "On revient en arrière. La boîte d'hier est toujours au magasin : cinq minutes. Mais la base, elle, a déjà changé avec la nouvelle version. L'ancien code devra s'y retrouver.",
      demande: "Lequel de ces changements l'en empêche ?",
      montre: ["class Migration(migrations.Migration):", "    dependencies = [(\"portes\", \"0001_initial\")]", "    operations = [", "        @", "    ]"],
      choix: [
        { t: "migrations.AddField(\"porte\", \"vernis\", models.BooleanField(null=True))", non: "Une colonne de plus, qui peut rester vide. L'ancien code ne la remarque même pas." },
        { t: "migrations.RemoveField(\"porte\", \"lieu\")", oui: true },
        { t: "migrations.AddIndex(\"porte\", models.Index(fields=[\"nom\"], name=\"par_nom\"))", non: "Un répertoire de plus. L'ancien code cherchera plus vite, sans savoir pourquoi." }
      ],
      preuve: { lang: "bash", dans: ["# portes/__init__.py", "# portes/models.py", "from django.db import models", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    lieu = models.CharField(max_length=50)", "# suivante.py", "from django.db import migrations, models", "", "@", "# terminal", "django-admin startproject ville . ; sed -i \"s/INSTALLED_APPS = \\[/INSTALLED_APPS = ['portes',/\" ville/settings.py", "python manage.py makemigrations portes > /dev/null; python manage.py migrate > /dev/null", "python manage.py shell -v 0 -c \"from portes.models import Porte; Porte.objects.create(nom='Quai numéro 3', lieu='Gare')\"", "mv suivante.py portes/migrations/0002_suivante.py; python manage.py migrate > /dev/null", "python manage.py shell -v 0 -c \"from portes.models import Porte; print('hier s\\'ouvre encore :', Porte.objects.get().lieu)\" 2> /dev/null || echo \"hier ne s'ouvre plus\""], sortie: "hier ne s'ouvre plus" },
      indices: [
        "L'ancien code demande les colonnes qu'il connaît.",
        "Lui en montrer une de plus ne le gêne pas.",
        "Et s'il en réclame une qui n'est plus là ?"
      ],
      reussite: "Heureusement, tu ne l'avais pas lancée. On ajoute d'abord, on n'enlève qu'une version plus tard. En cinq minutes, l'entrée d'hier est de retour, et la mer est repartie.",
      trouve: "On doit pouvoir reculer d'une version : on n'enlève rien trop tôt."
    },
    {
      type: "ordonner", code: true,
      recit: "Une dame, trempée, un livre ouvert sur la tête, ne veut plus jamais entendre parler de vous. « Effacez-moi. Mais d'abord, rendez-moi tout ce que vous savez de moi. » C'est son droit. Les deux.",
      demande: "Range les trois gestes, sans perdre l'histoire des portes.",
      morceaux: [
        "copie = list(Location.objects.filter(client=user).values(\"porte\"))",
        "Location.objects.filter(client=user).update(client=None)",
        "user.delete()"
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Lieu(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class PorteQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=60)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=5)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    lieu = models.ForeignKey(Lieu, null=True, blank=True, on_delete=models.PROTECT)", "    objects = PorteQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "class Location(models.Model):", "    client = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, on_delete=models.PROTECT)", "    porte = models.ForeignKey(Porte, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT)", "    porte = models.ForeignKey(Porte, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# console", "from django.contrib.auth.models import User", "from portes.models import *", "user = User.objects.create_user(\"dame\")", "for n in (\"Bibliothèque, la nuit\", \"Un dimanche\"): Location.objects.create(client=user, porte=Porte.objects.create(nom=n))", "@", "print(\"rendues :\", len(copie), \"| gardées, sans nom :\", Location.objects.filter(client=None).count(), \"| comptes :\", User.objects.count())"], sortie: "rendues : 2 | gardées, sans nom : 2 | comptes : 0" },
      indices: [
        "Elle a demandé sa copie <em>d'abord</em>. Après, il n'y aura plus rien à copier.",
        "Tant que des locations portent son nom, la base refuse de la laisser partir : <code>PROTECT</code>.",
        "Copier, détacher, effacer."
      ],
      reussite: "Elle a sa copie. Les portes gardent leur histoire, sans son nom. Elle s'en va, puis se retourne. « La bibliothèque, dit-elle. C'était quand même très beau. »",
      trouve: "Exporter, anonymiser, effacer. Dans cet ordre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et si l'eau était montée jusqu'à la base ? Tu en fais une copie. Chiffrée, pour que personne ne la lise, sauf Maître Pêne. Il a la clé. Il a toutes les clés, moins une.",
      demande: "Exporte la base portes avec mysqldump, et passe le tout à gpg, qui chiffre pour le destinataire pene.",
      montre: ["@ > portes.sql.gpg"],
      reponses: ["mysqldump portes | gpg --encrypt --recipient pene", "mysqldump portes | gpg -e -r pene", "mysqldump portes | gpg --encrypt -r pene"],
      faux: [
        { t: "gpg --encrypt --recipient pene | mysqldump portes", non: "Dans ce sens, tu chiffres du silence, et tu l'envoies à qui n'écoute pas. D'abord sortir, ensuite fermer." },
        { t: "mysqldump portes | gpg --decrypt", non: "Tu demandes d'ouvrir ce qui n'a pas encore été fermé." },
        { t: "mysqldump portes", non: "La copie est là, en clair. Celui qui la trouve lit tout." },
        { t: "mysqldump portes | gpg --encrypt", non: "Pour qui ? Sans destinataire, gpg attend qu'on lui réponde. Il n'y a personne, au bout d'un tuyau." }
      ],
      preuve: { lang: "bash", dans: ["b=portes_$$; mysqldump() { [ \"$1\" = portes ] && command mysqldump --no-tablespaces --default-character-set=utf8mb4 \"$b\" 2> /dev/null; }", "faire() { echo \"$1\" | command mysql --default-character-set=utf8mb4 -N 2> /dev/null; }", "faire \"CREATE DATABASE $b; USE $b; CREATE TABLE porte (nom VARCHAR(50)); INSERT INTO porte VALUES ('Quai numéro 3')\"", "trap 'faire \"DROP DATABASE $b\"' EXIT", "gpg --batch --quiet --passphrase \"\" --quick-gen-key pene default default never 2> /dev/null", "copier() { set -o pipefail", "@", "}", "copier < /dev/null 2> /dev/null || true", "grep -q \"Quai\" portes.sql.gpg && { echo \"tout le monde peut lire\"; exit 0; }", "gpg --batch --quiet --decrypt portes.sql.gpg 2> /dev/null | grep -o \"Quai numéro 3\" || echo \"il n'y a rien dedans\""], sortie: "Quai numéro 3" },
      indices: [
        "Deux programmes, reliés par un tuyau.",
        "Le premier sort la base. Il lui faut seulement son nom.",
        "Le second : <code>--encrypt</code>, puis <code>--recipient</code> et un nom."
      ],
      reussite: "Une copie, fermée, rangée loin d'ici. Maître Pêne la rouvre devant toi, pour vérifier. « Une copie qu'on n'a jamais rouverte, dit-il, c'est un espoir. » Il en a l'habitude."
    }
  ],
  fin: "22 h 14. Toc. Un seul, tout petit. « Qui est là ? » crie Tison, et il ouvre. Le vent entre. « La porte ! » crie Mme Chambranle, comme chaque fois. Puis elle s'arrête, la louche en l'air. « La porte », répète-t-elle, lentement. « C'est… <em>la porte</em>. »",
  acquis: "Tu sais tenir une boutique ouverte : lire son journal, reculer, sauver, effacer.",
  suite: "On l'a mise dehors le 10. Elle a frappé le 11. Pendant vingt jours, on a cherché derrière elle. « Et quand on frappe, demande Loquet, qu'est-ce qu'on répond ? » Alors l'entrée devient un mur. Puis les fenêtres. C'était le tour du numéro 1."
};

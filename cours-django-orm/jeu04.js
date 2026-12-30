/* Leçon 4 — « La Langue fourchue », épisode 4 : makemigrations, sqlmigrate, migrate, showmigrations, la valeur par défaut.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "Lire avant de graver",
  decor: "table-burin",
  decorFin: "table-mur-1",
  avant: "Les fiches des délégués sont dessinées. Maître Grabuge, maçon des deux camps, propose de tout graver lui-même. Il a un très beau marteau.",
  debut: "« D'abord le plan, ensuite la pierre », dit Truchement. C'est l'usage : un plan, sur papier, qu'on relit à deux. Puis le burin. Ce qui est gravé ne s'efface pas : on ne peut que graver autre chose à côté. Maître Grabuge soupire. « Que de papier. »",
  but: "Ne laisse graver que ce qui a été lu.",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "Trois gestes, et l'ordre n'est pas négociable : rédiger le plan, le lire dans leur langue, puis seulement prendre le burin. Le premier plan de l'application <code>paix</code> portera le numéro 0001.",
      demande: "Range les trois commandes.",
      morceaux: ["python manage.py makemigrations paix", "python manage.py sqlmigrate paix 0001", "python manage.py migrate"],
      preuve: { lang: "bash", sortie: "Migrations for 'paix':\nCREATE TABLE\nApplying paix.0001_initial... OK", dans: ["django-admin startproject table; cd table; python manage.py startapp paix", "sed -i 's/^INSTALLED_APPS = \\[/&\"paix\",/' table/settings.py", "page paix/models.py 'from django.db import models' 'class Delegue(models.Model):' '    nom = models.CharField(max_length=60)'", "(", "@", ") | grep -o \"^Migrations for 'paix':\\|^CREATE TABLE\\|Applying paix.*\" "] },
      indices: [
        "On ne peut lire que ce qui a été écrit.",
        "Lire vient avant de graver : c'est tout l'intérêt.",
        "La commande du milieu commence par trois lettres que tu connais : leur langue."
      ],
      reussite: "Le plan est clair : une table, un nom, un numéro. Rien d'autre. Tu hoches la tête, et le burin mord. « Une fois gravé, c'est gravé », répète Grabuge, avec gourmandise.",
      trouve: "<code>makemigrations</code> écrit le plan, <code>sqlmigrate</code> le montre en SQL, <code>migrate</code> l'exécute."
    },
    {
      type: "toucher", code: true,
      recit: "L'après-midi, il y a deux plans de plus sur la table. Tu n'en avais demandé qu'un : ajouter la <code>devise</code> de chaque délégué. Tu lis les deux dans leur langue. L'un d'eux n'ajoute rien.",
      demande: "Touche la ligne que tu refuses de faire graver.",
      montre: ["-- 0002", "ALTER TABLE paix_delegue ADD COLUMN devise varchar(80) NOT NULL;", "-- 0003", "ALTER TABLE paix_delegue DROP COLUMN nom;"],
      choix: [
        { t: "ALTER TABLE paix_delegue ADD COLUMN devise varchar(80) NOT NULL;", non: "C'est ta devise : une colonne de plus. Celle-là, on la grave." },
        { t: "ALTER TABLE paix_delegue DROP COLUMN nom;", oui: true }
      ],
      preuve: { lang: "mysql", base: "CREATE TABLE paix_delegue (id INT PRIMARY KEY, nom VARCHAR(60)); INSERT INTO paix_delegue VALUES (1, 'Madame Un');", voir: "SELECT * FROM paix_delegue;", sortie: "1 | " },
      indices: [
        "Un verbe ajoute. L'autre fait tomber.",
        "<code>DROP COLUMN</code> : la colonne, et tout ce qu'il y avait dedans.",
        "Sans leurs noms, il ne resterait que des numéros."
      ],
      reussite: "Tous les noms, effacés d'un coup de burin. Les dragons auraient cru à une insulte, les Alignés à une provocation. « Une étourderie », dit Grabuge. Tu déchires le plan 0003 avant qu'il n'ait trouvé son marteau.",
      trouve: "Lire le SQL avant de l'appliquer : <code>ADD COLUMN</code> ajoute, <code>DROP COLUMN</code> détruit aussi les données."
    },
    {
      type: "toucher", code: true,
      recit: "La <code>devise</code>, donc. Mais Django s'arrête, le plan à moitié écrit : « <em>Impossible d'ajouter un champ obligatoire sans valeur par défaut.</em> » Il y a déjà des délégués, dans cette table. Que met-on dans leur case ?",
      demande: "Quelle ligne lui répond ?",
      montre: ["class Delegue(models.Model):", "    nom = models.CharField(max_length=60)", "    @"],
      choix: [
        { t: "devise = models.CharField(max_length=80, default=\"Attendons.\")", oui: true },
        { t: "devise = models.CharField(max_length=80)", non: "C'est justement ce qui le bloque : obligatoire, et rien à écrire pour ceux qui sont déjà là." },
        { t: "devise = models.CharField(max_length=80, default=None)", non: "Rien, comme valeur par défaut ? La case est obligatoire : c'est justement le vide qu'elle refuse." }
      ],
      preuve: { lang: "bash", sortie: "Madame Un : Attendons.", dans: ["django-admin startproject table; cd table; python manage.py startapp paix", "sed -i 's/^INSTALLED_APPS = \\[/&\"paix\",/' table/settings.py", "page paix/models.py 'from django.db import models' 'class Delegue(models.Model):' '    nom = models.CharField(max_length=60)'", "(python manage.py makemigrations; python manage.py migrate; python manage.py shell -v 0 -c 'from paix.models import Delegue; Delegue.objects.create(nom=\"Madame Un\")') > /dev/null", "echo 'from django.db import models' > paix/models.py", "cat >> paix/models.py <<'FIN'", "@", "FIN", "(python manage.py makemigrations --noinput; python manage.py migrate) > /dev/null", "python manage.py shell -v 0 -c 'from paix.models import Delegue; d = Delegue.objects.get(); print(d.nom, \":\", d.devise)'"] },
      indices: [
        "Ceux qui sont déjà inscrits ont besoin d'une valeur, eux aussi.",
        "Une option du champ dit quoi écrire quand on n'a rien.",
        "En anglais : « par défaut ». Et ce qu'on y met doit être une vraie phrase, pas du vide."
      ],
      reussite: "« Attendons. » La devise de tout le monde, jusqu'à ce que chacun trouve la sienne. La reine a la sienne depuis cent ans, dit-elle. Elle ne la dit pas. Madame Un garde « Attendons ».",
      trouve: "Ajouter un champ obligatoire à une table remplie : il faut un <code>default</code>, pour les lignes qui existent déjà."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le soir tombe, côté soleil. Côté noir, on ne voit pas la différence. Le plan 0002 est écrit. Avant de laisser Grabuge s'en approcher, tu veux le lire toi-même, à voix haute, devant les deux camps.",
      demande: "Deux commandes : montre le SQL de la migration <code>0002</code> de <code>paix</code>, puis applique ce qui est en attente.",
      reponses: ["python manage.py sqlmigrate paix 0002\npython manage.py migrate", "python manage.py sqlmigrate paix 0002\npython manage.py migrate paix"],
      faux: [
        { t: "python manage.py migrate\npython manage.py sqlmigrate paix 0002", non: "Tu graves, puis tu lis. C'est ainsi que commencent les guerres." },
        { t: "python manage.py sqlmigrate 0002\npython manage.py migrate", non: "Le plan 0002 de quelle application ? Dis-le, juste avant le numéro." },
        { t: "python manage.py showmigrations paix\npython manage.py migrate", non: "Tu vois qu'il est en attente. Mais tu ne vois pas ce qu'il va faire." }
      ],
      preuve: { lang: "bash", sortie: "ALTER TABLE\nApplying paix.0002_delegue_devise... OK", dans: ["django-admin startproject table; cd table; python manage.py startapp paix", "sed -i 's/^INSTALLED_APPS = \\[/&\"paix\",/' table/settings.py", "page paix/models.py 'from django.db import models' 'class Delegue(models.Model):' '    nom = models.CharField(max_length=60)'", "(python manage.py makemigrations; python manage.py migrate) > /dev/null", "echo '    devise = models.CharField(max_length=80, null=True)' >> paix/models.py", "python manage.py makemigrations > /dev/null", "(", "@", ") > lu; grep -o \"ALTER TABLE\\|Applying paix.*\" lu | uniq"] },
      indices: [
        "Lire d'abord, graver ensuite.",
        "La première commande commence par « sql », et veut deux choses : l'application, puis le numéro.",
        "La seconde, c'est le verbe tout court."
      ],
      reussite: "Tu lis à voix haute. Truchement traduit, des deux côtés, et pour une fois il n'a rien à adoucir : une colonne, une devise. Tout le monde hoche la tête. Le burin peut descendre."
    }
  ],
  fin: "Maître Grabuge range ses outils. « Dommage. Je travaille mieux sans relecture. » En partant, il pose une brique au milieu de la table, juste sur la ligne entre le soleil et le noir. Une seule brique. « Un petit cadeau, dit-il. Au cas où. »",
  acquis: "Tu sais écrire un plan de migration, lire son SQL, et ne l'appliquer qu'ensuite.",
  suite: "La table est prête, et vide. Demain, dit Truchement, chaque camp apportera un présent. « C'est l'usage. On l'inscrit, on se tait, on regarde. Et l'on évite de rire. » Tison demande si une tarte compte comme un présent."
};

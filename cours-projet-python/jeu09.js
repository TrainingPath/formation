/* Leçon 9 — « Pas l'ombre d'un dragon », épisode 9 : create ou create_user, une migration vide, get_or_create, l'inscription.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "Comme un couvercle",
  decor: "cagnard-file",
  decorFin: "cagnard-silence",
  avant: "Hier, à 17 h 42, la grande ombre s'est éteinte d'un coup. Le thermomètre marque quarante-six.",
  debut: "On avait oublié. Une semaine de fraîcheur, et la chaleur revient, d'un seul bloc. « Une chaleur <em>sèche</em> », dit la mairesse, qui ruisselle. Devant la boutique, toute la ville fait la queue. Une ombre, n'importe laquelle. « Un compte chacun, dit Mme Persienne. Je veux savoir qui a quoi. » Elle a refermé toutes ses lames.",
  but: "Ouvrir un compte à chacun, sans connaître son mot de passe, ni lui donner trop de droits.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison tient le registre des comptes. « J'ai trouvé plus court ! » Il a inscrit M. Cadran à sa façon. Prune, c'est toi qui l'as inscrite. Depuis, l'un des deux n'arrive plus à entrer.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["a = User.objects.create(", "    username=\"cadran\", password=\"midi\")", "b = User.objects.create_user(", "    username=\"prune\", password=\"couve\")", "", "print(a.check_password(\"midi\"))", "print(b.check_password(\"couve\"))"],
      reponses: ["False\nTrue"],
      faux: [
        { t: "True\nTrue", non: "Le premier est rangé en toutes lettres. <code>check_password</code> compare des empreintes : là, il n'en trouve aucune." },
        { t: "True\nFalse", non: "C'est l'inverse. L'un des deux mots a été haché, l'autre pas." },
        { t: "False\nFalse", non: "<code>create_user</code> sait ce qu'il fait. Prune entre sans peine." }
      ],
      preuve: { lang: "django", dans: ["# console", "from django.contrib.auth.models import User", "@"] },
      indices: [
        "Deux façons de créer, à cinq signes près. L'une des deux hache le mot de passe.",
        "<code>check_password</code> hache ce qu'on lui donne, et compare avec ce qui est rangé.",
        "Si ce qui est rangé n'est pas une empreinte, la réponse est toujours non."
      ],
      reussite: "Et le mot de M. Cadran est dans la base, en clair, à la vue de tous. « Midi, dit-il. C'est mon préféré. » Il va falloir lui en trouver un autre.",
      trouve: "<code>create_user</code> hache le mot de passe. <code>create</code> le range tel quel, et plus personne n'entre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Trois badges : Client, Vendeur, Administrateur. Toute base neuve doit les avoir d'office. On les créera donc dans une migration. Mais celle-là, Django ne peut pas la deviner : il te faut une page blanche.",
      demande: "Complète : une migration vide, nommée creer_roles.",
      montre: ["python manage.py makemigrations boutique @"],
      reponses: ["--empty -n creer_roles", "-n creer_roles --empty", "--empty --name creer_roles", "--name creer_roles --empty"],
      faux: [
        { t: "-n creer_roles", non: "« Rien n'a changé », répond Django. Il compare tes modèles, et s'en va. Dis-lui que tu veux une page vide." },
        { t: "--empty", non: "La page est là. Mais elle s'appelle <code>0002_auto</code>, et quelque chose de long derrière. Personne ne saura ce qu'elle fait." },
        { t: "--empty creer_roles", non: "Il croit que <code>creer_roles</code> est une application. Il manque deux signes, juste devant." }
      ],
      preuve: { lang: "bash", dans: ["django-admin startproject ombres .", "python manage.py startapp boutique", "sed -i 's/^INSTALLED_APPS = \\[/&\\n    \"boutique\",/' ombres/settings.py", "printf 'from django.db import models\\nclass Rayon(models.Model):\\n    nom = models.CharField(max_length=100)\\n' > boutique/models.py", "python manage.py makemigrations boutique > /dev/null", "{", "@", "} > /dev/null", "ls boutique/migrations | grep 0002"], sortie: "0002_creer_roles.py" },
      indices: [
        "Deux options : l'une dit « vide », en anglais, l'autre donne le nom.",
        "La première a deux tirets devant, et cinq lettres.",
        "La seconde n'a qu'une lettre, un <code>n</code>, un seul tiret, puis le nom."
      ],
      reussite: "Une page blanche, avec le bon titre. Dedans, tu écriras ce qu'il faut faire, avec <code>RunPython</code>. Elle partira partout avec le reste.",
      trouve: "<code>makemigrations app --empty -n nom</code> : une migration à écrire soi-même."
    },
    {
      type: "toucher", code: true,
      recit: "Elle sera jouée chez toi, aux essais, sur le serveur. Et là-bas, les badges existent peut-être déjà : Tison est passé avant.",
      demande: "Quelle ligne peut se jouer dix fois, sans rien casser ?",
      montre: ["def creer_roles():", "    for nom in (\"Client\", \"Vendeur\", \"Administrateur\"):", "        @"],
      choix: [
        { t: "Group.objects.create(name=nom)", non: "Au deuxième passage, la base refuse : ce nom est déjà pris." },
        { t: "Group.objects.get(name=nom)", non: "Il cherche. La première fois, il n'y a encore rien à trouver." },
        { t: "Group.objects.get_or_create(name=nom)", oui: true },
        { t: "Group(name=nom)", non: "Un badge en l'air. Il n'arrive jamais jusqu'à la base." }
      ],
      preuve: { lang: "django", dans: ["# console", "from django.contrib.auth.models import Group", "@", "for fois in range(10): creer_roles()", "print(Group.objects.count(), \"badges\")"], sortie: "3 badges" },
      indices: [
        "La première fois, il faut créer. Les neuf autres, surtout pas.",
        "Une seule méthode sait faire les deux, selon le cas.",
        "Son nom le dit en anglais : prendre, ou créer."
      ],
      reussite: "Une fois, dix fois : trois badges. Tison en a déjà épinglé un sur sa couronne. « Administrateur. — Rends-le. — Vendeur ? — Rends-le. »",
      trouve: "<code>get_or_create</code> : on peut rejouer. Une fois ou dix, c'est le même résultat."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La file s'allonge jusqu'à la fontaine, qui fume. On donne son adresse et un mot, on reçoit un badge : le plus petit. Personne ne naît vendeur.",
      demande: "Crée le compte, avec email comme nom et comme adresse. Ajoute-lui le groupe ROLE_CLIENT. Puis rends-le.",
      montre: ["def inscrire(email, mot):", "    @"],
      reponses: ["user = User.objects.create_user(username=email, email=email, password=mot)\nuser.groups.add(Group.objects.get(name=ROLE_CLIENT))\nreturn user", "user = User.objects.create_user(email, email, mot)\nuser.groups.add(Group.objects.get(name=ROLE_CLIENT))\nreturn user", "client = Group.objects.get(name=ROLE_CLIENT)\nuser = User.objects.create_user(username=email, email=email, password=mot)\nuser.groups.add(client)\nreturn user"],
      faux: [
        { t: "user = User.objects.create(username=email, email=email, password=mot)\nuser.groups.add(Group.objects.get(name=ROLE_CLIENT))\nreturn user", non: "Le mot de passe est en clair, et personne ne pourra entrer. Tison t'a prêté sa méthode ?" },
        { t: "user = User.objects.create_user(username=email, email=email, password=mot)\nuser.groups.add(ROLE_CLIENT)\nreturn user", non: "<code>\"Client\"</code>, ce n'est qu'un mot. Il lui faut le groupe lui-même : va le chercher." },
        { t: "user = User.objects.create_user(username=email, email=email, password=mot)\nuser.groups.add(Group.objects.get(name=ROLE_VENDEUR))\nreturn user", non: "Dès l'entrée, tout le monde passerait derrière le comptoir. Donne le plus petit des badges." },
        { t: "user = User.objects.create_user(username=email, email=email, password=mot)\nuser.groups.add(Group.objects.get(name=ROLE_CLIENT))", non: "Le compte est parfait. Mais celui qui l'a demandé attend toujours, la main tendue." }
      ],
      preuve: { lang: "django", dans: ["# boutique/roles.py", "from django.contrib.auth.models import Group", "ROLE_CLIENT, ROLE_VENDEUR, ROLE_ADMIN = \"Client\", \"Vendeur\", \"Administrateur\"", "def creer_roles():", "    for nom in (ROLE_CLIENT, ROLE_VENDEUR, ROLE_ADMIN): Group.objects.get_or_create(name=nom)", "def est_vendeur(user): return user.groups.filter(name__in=[ROLE_VENDEUR, ROLE_ADMIN]).exists()", "def est_admin(user): return user.groups.filter(name=ROLE_ADMIN).exists()", "# console", "from django.contrib.auth.models import Group, User", "from boutique.roles import *", "creer_roles()", "@", "u = inscrire(\"olive@cuit.example\", \"eventail\")", "print(u.email, \":\", *u.groups.values_list(\"name\", flat=True), \"; elle entre :\", u.check_password(\"eventail\"))"], sortie: "olive@cuit.example : Client ; elle entre : True" },
      indices: [
        "Trois lignes : créer, ajouter au groupe, rendre.",
        "La bonne méthode pour créer, c'est celle de Prune, pas celle de M. Cadran.",
        "<code>user.groups.add(…)</code> attend un groupe, qu'on va chercher par son nom."
      ],
      reussite: "Deux cent six familles. À midi, le rayon des bêtes est vide. À deux heures, celui des nuages. Le soir, il reste quelques messieurs, un peu usés."
    }
  ],
  fin: "Au coucher du soleil, le capitaine Arrosoir vide son seau. Même coin de la place, même chat. Plouf. Il reste là, penché, la tête un peu de côté. Il écoute, longtemps. Ce soir, rien ne répond.",
  acquis: "Tu sais ouvrir des comptes, ranger les mots de passe sans les lire, et donner le bon badge.",
  suite: "Dans la nuit, une petite lampe s'allume au fond de la boutique. Quelqu'un est entré dans la réserve. La serrure n'a rien, la caisse non plus. Tu colles ton oreille à la porte. Clic, clic, clic. On dirait des ciseaux."
};

/* Leçon 10 — « La Langue fourchue », épisode 10 : ManyToManyField, la table de jointure, add, remove, set, clear.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "L'homme de toutes les commissions",
  decor: "table-briques",
  decorFin: "table-mur-3",
  base: "CREATE TABLE paix_delegue (id INTEGER PRIMARY KEY, nom TEXT); INSERT INTO paix_delegue VALUES (1, 'Suie'), (2, 'Monsieur Deux'), (3, 'Tison'), (4, 'Grabuge'); CREATE TABLE paix_commission (id INTEGER PRIMARY KEY, nom TEXT); INSERT INTO paix_commission VALUES (1, 'la lumière'), (2, 'le charbon'), (3, 'les murs'); CREATE TABLE paix_delegue_commissions (id INTEGER PRIMARY KEY, delegue_id INTEGER, commission_id INTEGER); INSERT INTO paix_delegue_commissions VALUES (1, 1, 1), (2, 2, 2), (3, 4, 1), (4, 4, 2), (5, 4, 3), (6, 3, 1);",
  avant: "Il y a cent ans, la petite sœur de la reine a disparu chez les Alignés. Chaque année, la reine demande où elle est. Chaque année, on lui répond <code>NULL</code>, et Truchement traduit : « Rien ».",
  debut: "Trois commissions préparent le traité : la lumière, le charbon, les murs. Un délégué peut siéger dans plusieurs, une commission a plusieurs délégués. « Des deux côtés, <em>plusieurs</em>, dit Suie. Ça ne tient pas dans une case. » Maître Grabuge a l'air de très bien s'en accommoder.",
  but: "Démêle qui siège où.",
  etapes: [
    {
      type: "requete",
      recit: "Entre les délégués et les commissions, Django a tendu, tout seul, une troisième table. Rien que des paires de numéros. Truchement ne parle plus depuis hier. Alors tu poses la question toi-même, dans leur langue.",
      demande: "En SQL : le <code>nom</code> des délégués de la commission <code>les murs</code>.",
      tables: "paix_delegue (id, nom) · paix_commission (id, nom) · paix_delegue_commissions (delegue_id, commission_id)",
      solution: "SELECT d.nom FROM paix_delegue d JOIN paix_delegue_commissions j ON j.delegue_id = d.id JOIN paix_commission c ON c.id = j.commission_id WHERE c.nom = 'les murs';",
      attendu: { colonnes: ["nom"], lignes: [["Grabuge"]] },
      faux: [
        { t: "SELECT d.nom FROM paix_delegue d JOIN paix_commission c ON c.id = d.id WHERE c.nom = 'les murs';", non: "Tison, à la commission des murs ? Tu as relié deux numéros qui n'ont rien à voir. Le chemin passe par la table du milieu." },
        { t: "SELECT c.nom FROM paix_delegue d JOIN paix_delegue_commissions j ON j.delegue_id = d.id JOIN paix_commission c ON c.id = j.commission_id WHERE c.nom = 'les murs';", non: "Ça, c'est le nom de la commission. On veut celui des gens." },
        { t: "SELECT d.nom FROM paix_delegue d JOIN paix_delegue_commissions j ON j.delegue_id = d.id JOIN paix_commission c ON c.id = j.commission_id;", non: "Tout le monde, dans toutes les commissions. Il manque la condition." }
      ],
      indices: [
        "Deux sauts : du délégué à la table du milieu, puis de là à la commission.",
        "Chaque saut est un <code>JOIN … ON …</code>, avec un numéro de chaque côté.",
        "À la fin, une condition sur le nom de la commission."
      ],
      reussite: "Un seul nom. La commission des murs ne compte qu'un membre, qui se réunit avec lui-même. « Nous avons voté, dit Grabuge. À l'unanimité. »",
      trouve: "Un N-N, c'est une troisième table, faite de paires de numéros. Django la crée, et la traverse, tout seul."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison voudrait siéger. N'importe où. Il s'inscrit à la lumière, puis encore à la lumière, au cas où, puis au charbon. On lui explique que le charbon n'est pas une friandise. Il s'en va.",
      demande: "Dans combien de commissions siège-t-il, à chaque fois ?",
      montre: ["tison.commissions.add(lumiere)", "tison.commissions.add(lumiere)", "print(tison.commissions.count())", "tison.commissions.add(charbon)", "print(tison.commissions.count())", "tison.commissions.remove(charbon)", "print(tison.commissions.count())"],
      reponses: ["1\n2\n1"],
      faux: [
        { t: "2\n3\n2", non: "La même paire ne s'écrit pas deux fois : on siège, ou l'on ne siège pas." },
        { t: "1\n2\n0", non: "<code>remove</code> ne retire que le charbon. Pour tout vider, il y a <code>clear</code>." },
        { t: "1\n2\n2", non: "Il est parti du charbon. En claquant la porte, d'ailleurs." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Commission(models.Model): nom = models.CharField(max_length=40)", "class Delegue(models.Model):", "    nom = models.CharField(max_length=60)", "    commissions = models.ManyToManyField(Commission, related_name=\"membres\")", "# console", "from paix.models import Commission, Delegue", "lumiere, charbon = [Commission.objects.create(nom=n) for n in (\"la lumière\", \"le charbon\")]", "tison = Delegue.objects.create(nom=\"Tison\")", "@"] },
      indices: [
        "<code>add</code> ajoute une paire, si elle n'y est pas déjà.",
        "<code>remove</code> retire une paire, celle qu'on lui montre.",
        "Une, puis deux, puis de nouveau une."
      ],
      reussite: "Il siège donc à la lumière. On lui a donné un coussin, et une clochette. C'était une erreur, pour la clochette.",
      trouve: "<code>add</code> et <code>remove</code> écrivent tout de suite. Ajouter deux fois la même paire ne la double pas."
    },
    {
      type: "toucher", code: true,
      recit: "Suie, lui, siégeait au charbon et aux murs. Il a changé d'avis : la lumière et le charbon, exactement, et plus rien d'autre. Il a tout écrit sur un petit papier, plié en quatre.",
      demande: "Quelle ligne applique le papier, en un seul geste ?",
      montre: ["@", "print(\", \".join(c.nom for c in suie.commissions.order_by(\"id\")))"],
      choix: [
        { t: "suie.commissions.set([lumiere, charbon])", oui: true },
        { t: "suie.commissions.add(lumiere, charbon)", non: "Il est bien à la lumière. Mais toujours aux murs, où il ne veut plus entendre parler de briques." },
        { t: "suie.commissions.clear()", non: "Il n'est plus nulle part. Il regarde son petit papier." }
      ],
      preuve: { lang: "django", sortie: "la lumière, le charbon", dans: ["# paix/models.py", "from django.db import models", "class Commission(models.Model): nom = models.CharField(max_length=40)", "class Delegue(models.Model):", "    nom = models.CharField(max_length=60)", "    commissions = models.ManyToManyField(Commission, related_name=\"membres\")", "# console", "from paix.models import Commission, Delegue", "lumiere, charbon, murs = [Commission.objects.create(nom=n) for n in (\"la lumière\", \"le charbon\", \"les murs\")]", "suie = Delegue.objects.create(nom=\"Suie\"); suie.commissions.add(charbon, murs)", "@"] },
      indices: [
        "Ajouter ne suffit pas : il faut aussi que le reste disparaisse.",
        "Une méthode remplace la liste entière, d'un coup.",
        "Trois lettres, en anglais : « fixer », « régler »."
      ],
      reussite: "La lumière, le charbon. Il range son papier, soulagé. « Les murs, dit-il, je n'ai jamais compris qui les avait demandés. » C'est une excellente question.",
      trouve: "<code>set([…])</code> remplace toute la liste. <code>clear()</code> la vide."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Justement. Cet homme est partout : aux repas des dragons, dans les galeries des Alignés. Il dit « nous » des deux côtés. De quoi se mêle-t-il, au juste ? Part de lui, et tire tous les fils.",
      demande: "En deux lignes : pour chaque commission <code>c</code> où siège <code>grabuge</code>, affiche son <code>nom</code>.",
      reponses: ["for c in grabuge.commissions.all():\n    print(c.nom)"],
      faux: [
        { t: "for c in grabuge.commissions:\n    print(c.nom)", non: "<code>commissions</code> est un guichet, pas une liste. Demande-lui tout, avec le petit mot habituel." },
        { t: "for c in Commission.objects.all():\n    print(c.nom)", non: "Toutes les commissions, qu'il y soit ou non. Ici, le résultat se ressemble… et c'est bien cela qui est louche.", marche: true },
        { t: "for c in grabuge.membres.all():\n    print(c.nom)", non: "<code>membres</code>, c'est le retour : d'une commission vers ses gens." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "la lumière\nle charbon\nles murs", dans: ["# paix/models.py", "from django.db import models", "class Commission(models.Model): nom = models.CharField(max_length=40)", "class Delegue(models.Model):", "    nom = models.CharField(max_length=60)", "    commissions = models.ManyToManyField(Commission, related_name=\"membres\")", "# console", "from paix.models import Commission, Delegue", "grabuge = Delegue.objects.create(nom=\"Grabuge\")", "for n in (\"la lumière\", \"le charbon\", \"les murs\"): grabuge.commissions.add(Commission.objects.create(nom=n))", "@"] },
      indices: [
        "Une boucle, un affichage.",
        "On part de l'objet <code>grabuge</code>, et de son champ N-N.",
        "Ce champ est un interprète : il faut lui demander <code>.all()</code>."
      ],
      reussite: "La lumière. Le charbon. Les murs. Toutes. Il a donné son avis sur tout, aux deux camps, et partout le même : « Vous seriez plus tranquilles chacun chez soi. »"
    }
  ],
  fin: "Pendant que vous comptiez, il a travaillé. Au milieu de la table, le mur a trois rangs. On ne voit plus que le chapeau de Madame Un. « C'est provisoire, dit Grabuge. Si le traité est signé, je démonte. Sinon… » Il lisse le mortier du doigt. « Sinon, je monte. »",
  acquis: "Tu sais relier deux modèles « plusieurs à plusieurs », et changer ces liens en un geste.",
  suite: "« Pour signer, il faut les sceaux, dit Monsieur Deux. UN PAR PERSONNE. PAS DEUX. » Les dragons soufflent sur la cire : chaque flamme laisse une empreinte différente. De l'autre côté, on appuie le pouce. Madame Un cache le sien dans sa manche."
};

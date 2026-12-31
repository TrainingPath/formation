/* Leçon 20 — « Dragon méchant », épisode 20 : à chaque risque sa parade, à chaque parade sa preuve, un risque qu'on accepte, un essai qui garde la porte.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "Le vent, on l'accepte",
  decor: "frousse-couture",
  decorFin: "frousse-toile",
  avant: "Le roi Hubert sait tout. Et du côté de la mer, on annonce onze mille personnes, et un dragon méchant. Un vrai.",
  debut: "Lundi. Demain, à midi, il faut montrer un dragon de quarante mètres, et trois mille soldats. On a douze soldats, trois cents villageois, et toutes les casseroles des deux pays. On coud. On a fait un trou dans la haie, pour se passer les ciseaux. Et toi, tu fais le tour de la tour, avec une grande feuille.",
  but: "Dire honnêtement ce qui tient, comment on le sait, et ce qui ne tient pas.",
  etapes: [
    {
      type: "ordonner",
      recit: "Sur la feuille, une colonne de risques. Le papier piégé au guichet. La formule dans le livre d'or. Le casier d'à côté. L'oreille sur le tuyau. Il manque la colonne d'en face.",
      demande: "Range les parades, dans l'ordre de ces quatre risques.",
      morceaux: ["La requête paramétrée", "L'échappement, et la CSP derrière", "Filtrer par propriétaire", "HTTPS, et HSTS"],
      intrus: [
        { t: "Un plus gros cadenas", non: "Maître Fumiste y tient toujours. Mais contre quoi ?" }
      ],
      indices: [
        "M. Soit, d'abord : la phrase d'un côté, la valeur de l'autre.",
        "Le casier : « et ceci, est-ce à toi ? »",
        "Le tuyau : on chiffre, et l'on interdit l'ancien."
      ],
      reussite: "Vingt lignes, vingt parades. Tu les as toutes posées toi-même. En face, la reine Zélie remplit la même feuille, dans son petit carnet. Elle a trois lignes d'avance.",
      trouve: "La matrice d'audit : chaque risque du premier jour, et ce qui le ferme."
    },
    {
      type: "toucher",
      recit: "Il manque une troisième colonne. « Comment sait-on que ça tient ? » demande la reine. Fumiste écrit aussitôt « bien », sur les vingt lignes. D'une belle écriture.",
      demande: "Qu'est-ce qui mérite d'être écrit là ?",
      choix: [
        { t: "« On a fait très attention »", non: "Tout le monde fait très attention. Surtout la veille." },
        { t: "« Cela n'est jamais arrivé »", non: "Jusqu'au jour où. On ne s'en vante qu'après." },
        { t: "« Un essai le vérifie à chaque commit, et il devient rouge si la faille revient »", oui: true },
        { t: "« Maître Fumiste s'en occupe »", non: "C'est gentil. Et c'est exactement ce qui nous inquiète." }
      ],
      indices: [
        "Une preuve, on doit pouvoir la refaire. Quelqu'un d'autre aussi.",
        "Un réglage qu'on montre, un essai, un scan, une commande.",
        "Laquelle de ces phrases préviendrait, si demain ça ne tenait plus ?"
      ],
      reussite: "On barre les vingt « bien ». À la place : un essai, un réglage, un rapport. Pour trois lignes, il n'y a rien à écrire. Alors on s'en occupe. C'est à cela que servait la feuille.",
      trouve: "Pas de parade sans preuve : un réglage, un essai, un scan, une commande qu'on peut relancer."
    },
    {
      type: "toucher",
      recit: "Reste le dragon de toile. Quarante mètres, douze kilos de clous. Et la gazette annonce du vent. Pour l'ancrer vraiment, il faudrait trois cents piquets, et deux jours. On a la nuit, et onze piquets.",
      demande: "Que met-on sur la feuille ?",
      choix: [
        { t: "Rien. Si on n'en parle pas, cela n'arrivera pas", non: "Le vent ne lit pas les feuilles." },
        { t: "« Vent : réglé », et l'on croise les doigts", non: "Demain, on ne pourra même pas dire qu'on le savait." },
        { t: "« Vent : risque accepté », et pourquoi, et qui l'a décidé", oui: true },
        { t: "« Audit raté », et l'on annule tout", non: "On n'annule pas un 4 avril. Et il reste toujours quelque chose." }
      ],
      indices: [
        "On ne peut pas tout fermer. On peut tout dire.",
        "Un audit entièrement vert, c'est louche.",
        "Un risque qu'on connaît, qu'on écrit, et qu'on choisit de porter."
      ],
      reussite: "La régente signe. La reine signe dessous. À la ligne suivante, on ajoute : <em>« Onze mille, et un dragon méchant : risque accepté. Rien à faire. »</em> Et l'on se remet à coudre.",
      trouve: "Un risque accepté s'écrit, s'explique, se signe. « Nous savons, et nous acceptons. »"
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il te manque une preuve, une seule : celle du casier d'à côté. Tu l'écris avant de dormir. Le monsieur du 41 est connecté, et tout est en règle. Il demande le casier de Tison, qui est dans <code>self.autre</code>.",
      demande: "En deux lignes : range dans <code>r</code> la réponse à <code>GET /casiers/…/</code>, puis exige un code 404.",
      montre: ["def test_le_casier_d_a_cote(self):", "    self.client.force_login(self.lui)", "    @"],
      reponses: [
        'r = self.client.get(f"/casiers/{self.autre.pk}/")\nself.assertEqual(r.status_code, 404)',
        'r = self.client.get(f"/casiers/{self.autre.pk}/")\nself.assertEqual(404, r.status_code)',
        'r = self.client.get(f"/casiers/{self.autre.id}/")\nself.assertEqual(r.status_code, 404)'
      ],
      faux: [
        { t: 'r = self.client.get(f"/casiers/{self.autre.pk}/")\nself.assertEqual(r.status_code, 200)', non: "Tu exiges qu'il puisse lire. L'essai sera vert le jour où la faille revient." },
        { t: 'r = self.client.get(f"/casiers/{self.autre.pk}/")', non: "Tu demandes, et tu ne regardes pas la réponse. Cet essai sera toujours vert." },
        { t: 'r = self.client.get(f"/casiers/{self.sien.pk}/")\nself.assertEqual(r.status_code, 404)', non: "Celui-là, c'est le sien. Il a le droit : c'est son parapluie." }
      ],
      preuve: { lang: "django", dans: ["# vestiaire/models.py", "from django.contrib.auth.models import User", "from django.db import models", "class Casier(models.Model):", "    proprio = models.ForeignKey(User, on_delete=models.CASCADE); contenu = models.CharField(max_length=40)", "# config/urls.py", "from django.http import HttpResponse", "from django.shortcuts import get_object_or_404", "from django.urls import path", "from vestiaire.models import Casier", "faille = []", "def voir(request, pk): return HttpResponse(get_object_or_404(Casier, pk=pk, **({} if faille else {\"proprio\": request.user})).contenu)", "urlpatterns = [path(\"casiers/<int:pk>/\", voir)]", "# vestiaire/tests.py", "from django.contrib.auth.models import User", "from django.test import TestCase", "from vestiaire.models import Casier", "class VestiaireTest(TestCase):", "    def setUp(self):", "        self.lui = User.objects.create_user(\"lui\"); self.sien = Casier.objects.create(proprio=self.lui, contenu=\"un parapluie\")", "        self.autre = Casier.objects.create(proprio=User.objects.create_user(\"tison\"), contenu=\"un porte-voix\")", "    @", "# console", "import config.urls", "essayer(\"la tour d'aujourd'hui\")", "config.urls.faille.append(1)", "essayer(\"le jour où la faille revient\")"], sortie: "la tour d'aujourd'hui : vert\nle jour où la faille revient : rouge" },
      indices: [
        "Le navigateur des essais, c'est <code>self.client</code>. Il sait faire <code>get</code>.",
        "L'adresse contient le numéro du casier : <code>{self.autre.pk}</code>, dans un texte qui commence par <code>f</code>.",
        "Puis <code>self.assertEqual</code> : le code reçu, et celui qu'on exige."
      ],
      reussite: "Vert aujourd'hui, rouge le jour où quelqu'un aura oublié. Tu l'écris dans la dernière case. Il est deux heures du matin. Ce soir, personne n'a tourné autour de la colline."
    }
  ],
  fin: "Le général Estoc apprend à marcher à deux cent quatre-vingt-huit villageois. Il le fait très bien. C'est même la première fois qu'il a l'air heureux. Sur la place, le dragon de toile respire, dans le courant d'air. Tison dort dans sa gueule. Quand il ronfle, on y croirait.",
  acquis: "Tu sais auditer : un risque, une parade, une preuve, et ce qu'on accepte, écrit noir sur blanc.",
  suite: "« Et si demain, on leur fait vraiment peur ? dit la reine. — C'est le but. — Vous aimez ça, vous ? » La régente pique son aiguille dans la toile. « On ne fait peur que quand on a peur », dit-elle. Au loin, très loin, on entend quelque chose. Comme des pas. Beaucoup."
};

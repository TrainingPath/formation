/* Leçon 7 — « Dragon méchant », épisode 7 : qui es-tu, et est-ce à toi ; des numéros qu'on ne devine pas ; vérifier aussi l'action ; filtrer la liste.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "Le casier d'à côté",
  decor: "frousse-vestiaire",
  decorFin: "frousse-clous",
  avant: "Sur une photo de 1928, devant la tour, il y a des rangées de chaises. Au dos : « Complet. » Personne ne sait plus pourquoi.",
  debut: "Mardi. Au sous-sol, il y a le vestiaire. Chaque habitant y a son casier, et chaque casier un numéro : 41, 42, 43. La semaine dernière, un monsieur en gants blancs a loué le 41. Il a payé. Il a un badge, un mot de passe, une lanterne. Et ce matin, il savait ce qu'il y a dans le 42.",
  but: "Vérifier, à chaque demande, que la chose demandée est bien à celui qui la demande.",
  etapes: [
    {
      type: "toucher",
      recit: "« Pourtant, son mot de passe est bon ! dit Primo. — Et sa lanterne est vraie, dit Secundo. Je l'ai reniflée deux fois. C'est bien lui. » Ils ont très bien travaillé, tous les deux.",
      demande: "Quelle question personne ne lui a posée ?",
      choix: [
        { t: "« Qui êtes-vous ? »", non: "On la lui a posée deux fois, et il a répondu juste." },
        { t: "« Ce casier est-il à vous ? »", oui: true },
        { t: "« Avez-vous payé ? »", non: "Oui, et d'avance. Il a même gardé le reçu." },
        { t: "« Comment saviez-vous qu'il existait ? »", non: "Après 41, il y a 42. Cela s'apprend à l'école." }
      ],
      indices: [
        "Savoir <em>qui</em> il est ne dit pas encore à quoi il a <em>droit</em>.",
        "Son badge est vrai. Pour quel casier l'a-t-il eu ?",
        "La question porte sur la chose, pas sur lui."
      ],
      reussite: "Il a suivi l'adresse jusqu'à <code>/casiers/41/</code>. Puis il a remplacé le 1 par un 2. C'est tout. Il n'a rien forcé. La porte s'est ouverte en disant bonjour.",
      trouve: "Authentifier : qui es-tu ? Autoriser : et ceci, est-ce à toi ? Sans la seconde, c'est une IDOR."
    },
    {
      type: "toucher",
      recit: "« Il suffit de ne plus les numéroter à la suite », dit Fumiste. Après <code>8f3a-c21d</code>, allez donc deviner le suivant. Il a déjà commencé à repeindre les portes.",
      demande: "Est-ce que cela suffit ?",
      choix: [
        { t: "Oui : on ne peut plus trouver celui des autres", non: "On ne peut plus le <em>deviner</em>. Mais Tison a écrit le sien sur son chapeau." },
        { t: "Oui, à condition de cacher aussi le lien vers le vestiaire", non: "Une adresse cachée se tape très bien au clavier." },
        { t: "Non : qui apprend le numéro, d'une façon ou d'une autre, ouvre encore", oui: true },
        { t: "Non : il faudrait des numéros encore plus longs", non: "Cent signes, mille signes. S'il l'a sous les yeux, il recopie." }
      ],
      indices: [
        "Cela le ralentit. Est-ce que cela l'arrête ?",
        "Un numéro, cela se lit par-dessus une épaule.",
        "Même avec le bon numéro sous les yeux, il ne devrait pas pouvoir entrer."
      ],
      reussite: "« Alors j'ai peint tout ça pour rien ? — Pas pour rien. C'est plus joli. » Ce n'est pas une serrure, c'est tout. Fumiste signe quand même son œuvre, en bas de la porte.",
      trouve: "Un numéro impossible à deviner ralentit. Il ne remplace pas la vérification du propriétaire."
    },
    {
      type: "toucher", code: true,
      recit: "On ajoute donc la question. Le monsieur du 41 ne peut plus rien lire d'autre que son parapluie. À midi, pourtant, le casier de Tison est vide. Tison aussi, un peu.",
      demande: "Touche la ligne qui a oublié de demander à qui c'est.",
      montre: ["def voir(request, pk):", "    c = get_object_or_404(Casier, pk=pk, proprio=request.user)", "    return HttpResponse(c.contenu)", "", "def vider(request, pk):", "    c = get_object_or_404(Casier, pk=pk)", "    c.delete()", "    return HttpResponse(\"vidé\")"],
      choix: [
        { t: "    c = get_object_or_404(Casier, pk=pk, proprio=request.user)", non: "Le numéro <em>et</em> le propriétaire. Celle-là est parfaite." },
        { t: "    return HttpResponse(c.contenu)", non: "Elle montre ce qu'on a trouvé. Et on ne le trouve que si c'est le sien." },
        { t: "    c = get_object_or_404(Casier, pk=pk)", oui: true },
        { t: "    c.delete()", non: "Elle fait ce qu'on lui dit. C'est avant elle qu'il fallait demander." }
      ],
      preuve: { lang: "django", corrige: "    c = get_object_or_404(Casier, pk=pk, proprio=request.user)", dans: ["# vestiaire/models.py", "from django.contrib.auth.models import User", "from django.db import models", "class Casier(models.Model):", "    proprio = models.ForeignKey(User, on_delete=models.CASCADE); contenu = models.CharField(max_length=40)", "# config/urls.py", "from django.http import HttpResponse", "from django.shortcuts import get_object_or_404", "from django.urls import path", "from vestiaire.models import Casier", "@", "urlpatterns = [path(\"casiers/<int:pk>/\", voir), path(\"casiers/<int:pk>/vider/\", vider)]", "# console", "from django.contrib.auth.models import User", "from django.test import Client", "from vestiaire.models import Casier", "lui, tison = User.objects.create_user(\"lui\"), User.objects.create_user(\"tison\")", "sien = Casier.objects.create(proprio=lui, contenu=\"un parapluie\"); autre = Casier.objects.create(proprio=tison, contenu=\"un porte-voix\")", "c = Client(); c.force_login(lui)", "print(\"lire le sien :\", c.get(f\"/casiers/{sien.pk}/\").status_code)", "print(\"lire celui de Tison :\", c.get(f\"/casiers/{autre.pk}/\").status_code)", "print(\"vider celui de Tison :\", c.post(f\"/casiers/{autre.pk}/vider/\").status_code)"], sortie: "lire le sien : 200\nlire celui de Tison : 404\nvider celui de Tison : 404" },
      indices: [
        "On a pensé à protéger la lecture. Et l'autre geste ?",
        "Deux lignes se ressemblent beaucoup. L'une est plus courte.",
        "Il lui manque <code>proprio=request.user</code>."
      ],
      reussite: "404. On ne dit même pas « c'est défendu », ce serait avouer qu'il y a quelque chose. On retrouve les affaires de Tison dans la haie : un porte-voix de rechange, et une écharpe.",
      trouve: "On vérifie à chaque accès, lecture <em>et</em> écriture, côté serveur. Et l'on refuse par défaut."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste la grande liste, celle que lisent les machines, à l'adresse <code>/api/casiers/</code>. Elle donne tous les casiers à qui les demande. D'un coup. Il n'y a même plus besoin de savoir compter.",
      demande: "Complète : rends seulement les <code>Casier</code> dont <code>proprio</code> est la personne qui fait la demande.",
      montre: ["class CasierViewSet(ReadOnlyModelViewSet):", "    serializer_class = CasierSerializer", "", "    def get_queryset(self):", "        @"],
      reponses: ["return Casier.objects.filter(proprio=self.request.user)"],
      faux: [
        { t: "return Casier.objects.all()", non: "Tous. C'est ce qu'elle fait déjà." },
        { t: "return Casier.objects.filter(proprio=request.user)", non: "Dans une classe, la demande est rangée dans <code>self</code>." },
        { t: "return Casier.objects.filter(proprio=self.request.GET[\"proprio\"])", non: "Tu lui demandes son nom, et tu le crois. Il répondra : « Tison. »" }
      ],
      preuve: { lang: "django", dans: ["# vestiaire/models.py", "from django.contrib.auth.models import User", "from django.db import models", "class Casier(models.Model):", "    proprio = models.ForeignKey(User, on_delete=models.CASCADE); contenu = models.CharField(max_length=40)", "# vestiaire/api.py", "from rest_framework.serializers import ModelSerializer", "from rest_framework.viewsets import ReadOnlyModelViewSet", "from vestiaire.models import Casier", "class CasierSerializer(ModelSerializer):", "    class Meta: model = Casier; fields = [\"contenu\"]", "@", "# console", "from django.contrib.auth.models import User", "from rest_framework.test import APIRequestFactory, force_authenticate", "from vestiaire.api import CasierViewSet", "from vestiaire.models import Casier", "lui, tison = User.objects.create_user(\"lui\"), User.objects.create_user(\"tison\")", "sien = Casier.objects.create(proprio=lui, contenu=\"un parapluie\"); autre = Casier.objects.create(proprio=tison, contenu=\"un porte-voix\")", "def demander(pk=None):", "    r = APIRequestFactory().get(f\"/?proprio={tison.pk}\"); force_authenticate(r, user=lui)", "    return CasierViewSet.as_view({\"get\": \"retrieve\" if pk else \"list\"})(r, **({\"pk\": pk} if pk else {}))", "print(\"la liste :\", \", \".join(c[\"contenu\"] for c in demander().data))", "print(\"le casier de Tison :\", demander(autre.pk).status_code)"], sortie: "la liste : un parapluie\nle casier de Tison : 404" },
      indices: [
        "On part de <code>Casier.objects</code>, et l'on filtre.",
        "La condition : <code>proprio</code> est égal à la personne connectée.",
        "Dans une classe : <code>self.request.user</code>. Et n'oublie pas de rendre le résultat."
      ],
      reussite: "Un parapluie. Un seul. Le monsieur regarde sa liste, longtemps. Puis il va s'asseoir à côté de son parapluie, et lui parle un peu."
    }
  ],
  fin: "Mais il a eu le temps de lire le 43, celui de Maître Fumiste. Des factures. « Douze kilos de clous, dit-il à voix haute, en passant devant le guichet. Quarante mètres de toile. Pour un dragon. Tiens, tiens. » Il remet son chapeau, et sort dans la lumière.",
  acquis: "Tu sais poser la seconde question, celle qu'on oublie : « et ceci, est-ce à toi ? »",
  suite: "« Il a deviné ! — Il a des clous, dit Fumiste. On a le droit d'aimer les clous. » La couturière du vestiaire, qui recousait une poche, n'a rien perdu de la conversation. Elle rebouche son stylo. Dehors, devant les grandes portes, quelqu'un murmure un mot. Et une charnière répond."
};

/* Leçon 3 — « Dragon méchant », épisode 3 : un script caché dans un compliment, l'échappement, le filtre safe, le tamis de nh3.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "Signé : un admirateur",
  decor: "frousse-livre",
  decorFin: "frousse-reliure",
  avant: "Jeudi, à neuf heures dix, le guichet a tout dit à quelqu'un. Le feuillet a disparu. Et depuis, rien ne se passe.",
  debut: "Vendredi. À l'entrée de la tour, il y a un livre d'or. On y laisse une gentillesse, et le visiteur suivant la lit. Ce matin, le rideau de la tour s'est levé tout seul. Trois fois. Chaque fois que quelqu'un ouvrait le livre. Or, derrière le rideau, il n'y a rien. Et cela se voit.",
  but: "Qu'un mot écrit par un inconnu se lise, et n'agisse pas.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "On ouvre la page du jour. Quatre gentillesses, et la dernière est signée « un admirateur ». À l'œil, c'est un mot aimable. Mais une page de tour, c'est du HTML. Tu regardes dessous.",
      demande: "Que dit cette page, toute seule, dès qu'on l'ouvre ?",
      montre: ["<p>Lili : c'est haut.</p>", "<p>Un admirateur : quelle belle queue !", "<script>console.log(\"Rideau, lève-toi !\")</script></p>"],
      reponses: ["Rideau, lève-toi !"],
      faux: [
        { t: "quelle belle queue !", non: "Cela, elle le <em>montre</em>. On demande ce qu'elle <em>dit</em>, dans sa console, sans qu'on lui demande rien." },
        { t: "c'est haut.", non: "C'est vrai. Mais Lili n'a rien caché dans sa phrase." }
      ],
      preuve: { lang: "web" },
      indices: [
        "Il y a quelque chose, dans la troisième ligne, qu'un visiteur ne voit pas.",
        "Un navigateur qui rencontre un script ne le montre pas. Il le fait.",
        "Recopie ce qu'il y a entre les guillemets de <code>console.log</code>."
      ],
      reussite: "Une formule magique. Il suffit qu'on la lise, même sans la voir, et elle agit. Le rideau monte. Tison, derrière, tenait un sandwich.",
      trouve: "XSS stocké : un script rangé avec les données, et rejoué chez chaque visiteur."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« On ne lit plus le livre, alors ? » dit la régente, déçue. Si. Mais on montre les formules au lieu de les dire. Il suffit d'échanger deux signes contre leur nom : <code>lt</code> pour le premier, <code>gt</code> pour l'autre.",
      demande: "Le moteur de la tour échappe d'office. Dans la page, que devient cette variable ?",
      montre: ["mot = \"<script>\"", "", "{{ mot }}"],
      reponses: ["&lt;script&gt;"],
      faux: [
        { t: "<script>", non: "Intact. Et le rideau se lève." },
        { t: "&gt;script&lt;", non: "Dans l'autre sens. <em>Less than</em>, plus petit que : c'est celui qui ouvre." },
        { t: "script", non: "Il n'enlève rien : le visiteur doit pouvoir lire exactement ce qui a été écrit." }
      ],
      preuve: { lang: "django", dans: ["from django.template import Context, Template", "texte = '''", "@", "'''", "mot = texte.split('\"')[1]", "print(Template(\"{{\" + texte.split(\"{{\")[1].strip()).render(Context({\"mot\": mot})))"] },
      indices: [
        "Un nom de signe commence par <code>&amp;</code> et finit par un point-virgule.",
        "Le chevron qui ouvre s'appelle <code>&amp;lt;</code>.",
        "Entre les deux noms, le mot <code>script</code> n'a pas changé."
      ],
      reussite: "Dans la page, on lit maintenant la formule, toute nue. Elle est même un peu ridicule. Le navigateur la montre du doigt, et ne lui obéit plus.",
      trouve: "Échapper à la sortie : le texte s'affiche, il ne s'exécute pas. Les moteurs le font d'office."
    },
    {
      type: "toucher", code: true,
      recit: "D'office. Sur toutes les pages. Alors, comment le rideau s'est-il levé ? Quelqu'un voulait du gras dans le livre d'or. Il a ajouté un tout petit mot, pour aller plus vite. Maître Fumiste regarde le plafond.",
      demande: "Touche la ligne qui obéit à n'importe qui.",
      montre: ["<h1>{{ titre }}</h1>", "{% for m in mots %}", "  <b>{{ m.auteur }}</b>", "  <p>{{ m.texte|safe }}</p>", "{% endfor %}"],
      choix: [
        { t: "<h1>{{ titre }}</h1>", non: "Le titre est échappé, comme le reste. Et c'est la régente qui l'écrit." },
        { t: "{% for m in mots %}", non: "Elle fait le tour des mots. Elle n'en croit aucun." },
        { t: "  <b>{{ m.auteur }}</b>", non: "Un inconnu, oui. Mais son nom passe par l'échappement." },
        { t: "  <p>{{ m.texte|safe }}</p>", oui: true }
      ],
      preuve: { lang: "django-html", corrige: "  <p>{{ m.texte }}</p>", dans: ["{# templates/livre.html #}", "@", "# console", "from django.template.loader import render_to_string", "page = render_to_string(\"livre.html\", {\"titre\": \"Livre d'or\", \"mots\": [{\"auteur\": \"<i>Lili\", \"texte\": \"<script>leve()</script>\"}]})", "print(\"le rideau se lève\" if \"<script>\" in page else \"le rideau ne bouge pas\")"], sortie: "le rideau ne bouge pas" },
      indices: [
        "Une de ces lignes a un mot de plus que les autres.",
        "Il vient après une barre verticale.",
        "<em>Safe</em> : « tu peux me croire ». Qui dit cela ?"
      ],
      reussite: "« Je croyais que ça rendait la page <em>sûre</em> », dit Fumiste. C'est le contraire : ça dit au moteur de te croire sur parole. Il efface le petit mot. Son gras disparaît aussi.",
      trouve: "<code>|safe</code> éteint l'échappement. Jamais sur ce qu'un visiteur a écrit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Mon gras », répète Fumiste, très bas. Il y a un moyen : le tamis. On dit à <code>nh3</code> quelles balises ont le droit de rester. Tout le reste tombe au travers, les formules avec.",
      demande: "Passe <code>texte</code> au tamis : ne laisse que les balises <code>b</code> et <code>i</code>.",
      montre: ["import nh3", "", "propre = @"],
      reponses: ["nh3.clean(texte, tags={\"b\", \"i\"})", "nh3.clean(texte, tags={\"i\", \"b\"})"],
      faux: [
        { t: "nh3.clean(texte)", non: "Sans liste, il garde la sienne : les liens, les images… Fumiste n'a demandé que du gras." },
        { t: "texte.replace(\"<script>\", \"\")", non: "Il écrira <code>&lt;SCRIPT></code>. On dit ce qui a le droit de rester, pas ce qu'on chasse." },
        { t: "nh3.clean(texte, tags={\"b\"})", non: "L'italique est tombé aussi. Il y tient presque autant." }
      ],
      preuve: { lang: "django", dans: ["for texte in (\"<b>Quelle</b> <i>belle</i> queue !<script>leve()</script>\", '<b>Voyez</b> <a href=\"https://ailleurs.example\">ici</a>'):", "    @", "    print(propre)"], sortie: "<b>Quelle</b> <i>belle</i> queue !\n<b>Voyez</b> ici" },
      indices: [
        "La fonction s'appelle <code>nh3.clean</code>. Elle reçoit d'abord le texte.",
        "Ensuite, <code>tags=</code>, et l'ensemble de ce qu'on garde.",
        "Un ensemble s'écrit entre accolades, chaque nom entre guillemets."
      ],
      reussite: "Le compliment reste, en gras. La formule tombe au travers du tamis, avec un petit bruit sec. Fumiste écrit aussitôt, sur la page suivante : « <b>Bravo</b> à celui qui fait la fumée. »"
    }
  ],
  fin: "Une dame vient recoudre la couverture, qui se décollait. Une relieuse. « Et ce tamis, demande-t-elle, il faut lui dire ce qu'on garde, ou ce qu'on jette ? — Ce qu'on garde. » Elle le note dans un petit carnet. Elle le souligne deux fois.",
  acquis: "Tu sais montrer ce qu'un inconnu a écrit, sans jamais lui obéir.",
  suite: "« Un admirateur », répète la régente, un peu flattée quand même. Personne n'a vu son visage. M. Soit, lui, se souvient de ses mains : des gants blancs. « Comme le monsieur de jeudi, qui n'a rien demandé ? — Soit », dit M. Soit. Avec lui, on ne sait jamais si c'est oui."
};

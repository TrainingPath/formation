/* Leçon 1 — « Un mont et une merveille », épisode 1 : ce qui part dans le dépôt, ce qui n'en part jamais, un fichier déjà suivi qu'on ignore trop tard, la boîte qui emporte tout le nécessaire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "Où je la pose ?",
  decor: "mont-geant",
  decorFin: "mont-bonjour",
  debut: "Plate-Couture est le village le plus plat du monde. On y voit venir les visites trois jours à l'avance. Celle de ce lundi mesure deux mille cent mètres. C'est une montagne, louée trois semaines. Un géant la porte sur son dos, avec un petit coussin. Il frappe. « C'est qui ? » crie le boulanger. « Où je la pose ? » dit le géant.",
  but: "Décider ce qui part dans le dépôt, et ce qui n'en part jamais.",
  etapes: [
    {
      type: "toucher",
      recit: "La maison Mont et Merveille livre dans le monde entier, avec un seul cahier. « Il nous faut un logiciel, dit Mme Merveille. Un vrai. » C'est toi qui l'écris. Tison, guide de haute montagne, charge la caisse. Il prend tout.",
      demande: "Un seul de ces fichiers doit partir dans le dépôt. Lequel ?",
      choix: [
        { t: "<code>.env</code>", non: "Les mots de passe y sont, les vrais. Une fois partis, on ne les rattrape plus." },
        { t: "<code>build/caisse</code>", non: "C'est le programme tout fait. On le refabrique en une minute, à partir du code." },
        { t: "<code>.env.example</code>", oui: true },
        { t: "<code>chantier.log</code>", non: "« Huit heures : plat. Neuf heures : plat. » C'est un journal. Il ne sert qu'ici." }
      ],
      indices: [
        "L'un est secret. Deux autres se refont tout seuls.",
        "Il en reste un, qui n'apprend rien à un voleur, et qui aide beaucoup la personne suivante.",
        "C'est un modèle : les noms des réglages, sans leurs valeurs."
      ],
      reussite: "Le modèle part : il dit quoi remplir, sans souffler les réponses. Tison redescend les trois autres de la caisse. Il redescend aussi son casse-croûte, à regret.",
      trouve: "Dans le dépôt : le code et les modèles. Ni secrets, ni ce qui se refabrique."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Hier soir, Tison a fait le premier envoi tout seul, pour aider. <code>.env</code> était dedans. Ce matin, il l'ajoute à <code>.gitignore</code>, très fier. Mais Git n'ignore que les fichiers qu'il ne suit pas encore.",
      demande: "Quels fichiers Git suit-il, à la fin ? Un par ligne.",
      montre: ["git add .env main.cpp", "git commit -q -m \"premier jour\"", "", "echo \".env\" > .gitignore", "git add .gitignore", "git commit -q -m \"ignorer .env\"", "", "git ls-files"],
      reponses: [".env\n.gitignore\nmain.cpp"],
      faux: [
        { t: ".gitignore\nmain.cpp", non: "Ce serait trop beau. Il suivait déjà <code>.env</code> : l'ignorer après coup n'y change rien." },
        { t: "main.cpp", non: "Deux envois ont eu lieu. Compte ce qu'on a ajouté, à chaque fois." },
        { t: "main.cpp\n.env\n.gitignore", non: "Ils y sont tous les trois ! Git les range par ordre alphabétique, le point d'abord." }
      ],
      preuve: { lang: "bash", dans: ["git init -q -b main .; git config user.name T; git config user.email t@monts.example", "echo \"DB_PASSWORD=x\" > .env; echo \"int main() {}\" > main.cpp", "@"] },
      indices: [
        "Le premier envoi emporte deux fichiers. Le second, un de plus.",
        "Rien, là-dedans, ne demande d'en retirer un.",
        "Trois fichiers. Ceux qui commencent par un point viennent d'abord, par ordre alphabétique."
      ],
      reussite: "Il est toujours là. On change le mot de passe, on retire le fichier, et Tison promet de ne plus jamais aider. Il tient jusqu'à midi.",
      trouve: "On écrit <code>.gitignore</code> avant le premier envoi. Après, c'est trop tard."
    },
    {
      type: "toucher",
      recit: "Le géant s'appelle M. Mont. Il a une toute petite voix. Il pose la montagne au bout de la rue, doucement, avec sa neige, ses sapins et son mode d'emploi. « Comme ça, dit-il, elle est pareille partout. »",
      demande: "Et ton programme ? Que faut-il mettre dans sa boîte, pour qu'il marche partout pareil ?",
      choix: [
        { t: "Le programme, tout seul", non: "Une montagne sans neige. « Chez moi, ça marchait », dirais-tu, au téléphone." },
        { t: "Le programme, et tout ce qu'il lui faut pour tourner", oui: true },
        { t: "Ta machine entière, avec l'écran", non: "Elle ne passe pas la porte. On n'emporte que ce qui sert." },
        { t: "Une photo du jour où ça marchait", non: "Très jolie. Mais elle ne lance rien." }
      ],
      indices: [
        "Qu'est-ce qui change, d'une machine à l'autre ?",
        "Les outils, les bibliothèques, les réglages.",
        "La montagne est venue avec sa neige."
      ],
      reussite: "« Livrés : un mont, une merveille », lit Mme Niveau, la maire, sur le bon. Elle lève les yeux sur le mont. « Et la merveille ? — Elle suit », dit Mme Merveille, avec un grand sourire.",
      trouve: "Un conteneur emporte le programme et tout son nécessaire. « Ça marche chez moi » ne suffit plus."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Six heures du soir. Tu refais la caisse, proprement, depuis le début. Dehors, tout le village a le nez en l'air. Personne, ici, n'avait jamais regardé si haut. Il y a déjà onze torticolis.",
      demande: "En deux lignes : ignore le dossier <code>build</code>, puis le fichier <code>.env</code>. Le modèle, lui, doit partir.",
      montre: ["# ce qui ne part pas", "@"],
      reponses: ["build/\n.env", "build\n.env", "/build/\n/.env", "/build\n/.env", "build/\n/.env", "/build/\n.env", "build\n/.env", "/build\n.env"],
      faux: [
        { t: "build/\n.env*", non: "L'étoile emporte aussi <code>.env.example</code> : le modèle resterait à quai." },
        { t: "build/   # se refabrique\n.env     # secret", non: "Git ne lit pas les explications au bout d'une ligne : il croit qu'elles font partie du nom. Rien n'est ignoré." },
        { t: "build/\n.env.example", non: "Tu caches le modèle, et tu envoies les vrais mots de passe." }
      ],
      preuve: { lang: "gitignore", dans: ["git init -q .", "cat > .gitignore <<'FIN'", "@", "FIN", "mkdir build; touch build/caisse main.cpp .env .env.example", "git add .", "git ls-files"], sortie: ".env.example\n.gitignore\nmain.cpp" },
      indices: [
        "Un nom par ligne, et rien d'autre sur la ligne.",
        "Un dossier s'écrit avec une barre au bout.",
        "Le second nom commence par un point, et il est écrit en entier : pas d'étoile."
      ],
      reussite: "La caisse est prête : le code, le modèle, et rien de trop. Tison s'assied dessus pour la fermer. Elle fermait très bien toute seule."
    }
  ],
  fin: "La nuit tombe. Une petite fille s'avance dans la neige. Elle s'appelle Colline, elle a huit ans, et une luge qui n'a jamais glissé. « Bonjour ! » crie-t-elle à la montagne. « …jour ! » répond la montagne. Et, juste après, plus haut, plus petit : « …jour ? » Tout le village applaudit. On va se coucher.",
  acquis: "Tu sais ce qui part dans un dépôt, ce qui n'en part jamais, et pourquoi on y pense le premier jour.",
  suite: "Minuit. Tu fermes la baraque du chantier. Plus personne ne parle, plus personne ne crie. Et la montagne, tout bas, demande : « C'est qui ? » Tison te regarde. « Un écho, ça répète, dit-il. — Oui. — Qui vient de dire ça ? — Personne. »"
};

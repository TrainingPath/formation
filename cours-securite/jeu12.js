/* Leçon 12 — « Dragon méchant », épisode 12 : lire un rapport de failles, un nom presque juste, épingler et mettre à jour, corriger la liste.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "L'heure d'été",
  decor: "frousse-horloge",
  decorFin: "frousse-ressort",
  avant: "Un monsieur en gants blancs, caché dans une caisse de fromage, a mesuré la queue. « Très ressemblante », a-t-il écrit.",
  debut: "Dimanche 26 mars, huit heures du soir. Rien. Pas un bruit dans la tour. Derrière la haie, les tambours se sont arrêtés. On a entendu trois mille hommes retenir leur souffle. À neuf heures, enfin : GRAOUH. « Ben quoi ? dit Tison. Il est huit heures. » L'horloge n'a pas vu passer l'heure d'été.",
  but: "Savoir de quoi l'on dépend, et de qui.",
  etapes: [
    {
      type: "toucher",
      recit: "Une tour, c'est un peu de chez nous, et beaucoup d'ailleurs. L'horloge vient d'un horloger, qui prend ses ressorts chez un autre, qui prend ses vis ailleurs. On lance <code>pip-audit</code>, qui connaît toutes les mauvaises nouvelles.",
      demande: "Que faut-il faire ?",
      montre: ["# pièce    ici      corrigée en", "# tictac   1.26.4   1.26.18", "#   faille : saute l'heure d'été", "# cornet   4.1.0    rien à dire"],
      choix: [
        { t: "Changer d'horloge : celle-ci a une faille", non: "Toutes en ont eu une, un jour. Celle-ci, on sait laquelle, et elle est réparée." },
        { t: "Prendre <code>tictac</code> 1.26.18, essayer, et la livrer", oui: true },
        { t: "Remettre l'horloge à l'heure, et n'en parler à personne", non: "Jusqu'à octobre. Et la faille, tout le monde la connaît : elle est publiée." },
        { t: "Changer <code>cornet</code>, pendant qu'on y est", non: "Il n'a rien fait, lui." }
      ],
      preuve: { lang: "python", dans: ["rapport = \"\"\"", "@", "\"\"\"", "lignes = [l.lstrip(\"# \").split() for l in rapport.strip().split(\"\\n\")]", "print(\"à changer :\", \", \".join(l[0] + \" \" + l[2] for l in lignes if len(l) == 3 and l[1][0].isdigit() and l[2][0].isdigit()))"], sortie: "à changer : tictac 1.26.18" },
      indices: [
        "Une faille publiée a presque toujours son remède, publié en même temps.",
        "Lis la dernière colonne.",
        "Le danger n'est pas la faille. C'est de rester avec la vieille version."
      ],
      reussite: "Le remède existait depuis novembre. Personne n'avait regardé. « On n'est pas responsables des ressorts des autres ! » dit la régente. Si. Quand ils sont chez nous.",
      trouve: "Une CVE est une faille connue, et souvent réparée. Le risque, c'est la vieille version."
    },
    {
      type: "toucher", code: true,
      recit: "Et le GRAOUH de ce soir ? Un peu enrhumé, non ? Le vernis du porte-voix, la fumée, la toile, tout vient de la même liste. Maître Fumiste l'a recopiée à la main, un soir. Il était tard.",
      demande: "Touche la ligne qui ne vient pas de chez qui l'on croit.",
      montre: ["tictac==1.26.4", "vernis==2.0.1", "fumeee==1.2.0", "toile==40.0.0"],
      choix: [
        { t: "tictac==1.26.4", non: "Elle est vieille, on le sait. Mais elle est bien de chez l'horloger." },
        { t: "vernis==2.0.1", non: "Un bon vernis, d'une bonne maison." },
        { t: "fumeee==1.2.0", oui: true },
        { t: "toile==40.0.0", non: "Quarante mètres. Au moins, elle est honnête." }
      ],
      preuve: { lang: "python", corrige: "fumee==1.2.0", dans: ["liste = \"\"\"", "@", "\"\"\"", "connus = {\"tictac\", \"vernis\", \"fumee\", \"toile\"}", "print(\"inconnus :\", \", \".join(l.split(\"==\")[0] for l in liste.split() if l.split(\"==\")[0] not in connus) or \"aucun\")"], sortie: "inconnus : aucun" },
      indices: [
        "Ne lis pas les nombres. Lis les noms, lettre après lettre.",
        "On compte sur une faute de frappe. Un tout petit doigt qui reste appuyé.",
        "Combien de <em>e</em>, à la fin de « fumée » ?"
      ],
      reussite: "Trois <em>e</em>. Dans le bidon, il y a bien de la fumée, et, au fond, un petit tuyau qui repart vers dehors. Sur le bidon, en doré : <em>Fournisseur de Sa Majesté Hubert.</em>",
      trouve: "Typosquat : un paquet piégé, au nom presque juste. On vérifie les noms, et d'où cela vient."
    },
    {
      type: "toucher",
      recit: "« Donc on ne change plus jamais rien ! » dit la régente. Fumiste, lui, veut tout prendre au plus neuf, tous les matins, sans regarder. Ils sont dos à dos. Ils ont chacun un peu raison.",
      demande: "Que faire des versions ?",
      choix: [
        { t: "Les fixer une fois pour toutes, et ne plus y toucher", non: "Les pièges n'entrent plus. Les vieilles failles, elles, sont chez elles." },
        { t: "Prendre toujours la dernière, sans la nommer", non: "Un matin, la dernière sera celle du roi Hubert. Et tu l'installeras en bâillant." },
        { t: "Les fixer, et les faire avancer souvent, en essayant à chaque fois", oui: true },
        { t: "Tout fabriquer soi-même, vis comprises", non: "On en a pour quatre siècles. Et nos vis seraient pires." }
      ],
      indices: [
        "Fixer protège d'une surprise. Avancer protège d'une vieille faille.",
        "Il te faut les deux.",
        "Et entre les deux, un essai."
      ],
      reussite: "Ils se retournent en même temps, et se cognent. On écrira les versions exactes. Et chaque lundi, on regardera si l'une d'elles a vieilli. « Je veux bien, dit Tison. J'aime les lundis. »",
      trouve: "Épingler <em>et</em> mettre à jour, avec des essais. L'un sans l'autre est un piège."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il est onze heures du soir. Enfin, dix. Enfin, onze. Tu reprends la liste, et tu répares deux lignes : le ressort en retard, d'après le rapport, et la fumée à trois <em>e</em>, même version, de la bonne maison.",
      demande: "Récris ces deux lignes : <code>tictac</code>, puis <code>fumee</code>.",
      montre: ["vernis==2.0.1", "toile==40.0.0", "@"],
      reponses: ["tictac==1.26.18\nfumee==1.2.0"],
      faux: [
        { t: "tictac==1.26.8\nfumee==1.2.0", non: "Dix-huit, pas huit. La 1.26.8 saute encore l'heure d'été." },
        { t: "tictac\nfumee", non: "Sans version, tu prendras la plus neuve, un matin, sans la regarder." },
        { t: "tictac>=1.26.18\nfumee>=1.2.0", non: "« Au moins ». Et demain, ce sera quelque chose que personne n'a essayé. On épingle : deux signes égal." }
      ],
      preuve: { lang: "python", dans: ["liste = \"\"\"", "@", "\"\"\"", "connus = {\"tictac\": (1, 26, 18), \"vernis\": (2, 0, 1), \"fumee\": (1, 2, 0), \"toile\": (40, 0, 0)}", "for l in liste.split():", "    nom, signe, version = l.partition(\"==\")", "    print(nom, \":\", \"pas épinglé\" if not signe else \"à jour\" if tuple(map(int, version.split(\".\"))) >= connus[nom] else \"en retard\")"], sortie: "vernis : à jour\ntoile : à jour\ntictac : à jour\nfumee : à jour" },
      indices: [
        "Un nom, deux signes égal, une version exacte. Sans espace.",
        "La version réparée est dans ton carnet du début de soirée : elle finit par dix-huit.",
        "Et <em>fumée</em>, sans accent, avec deux <em>e</em> seulement."
      ],
      reussite: "Le ressort neuf fait <em>tic</em>, très net. La fumée sort toute droite, et ne repart plus vers dehors. Tison refait un petit GRAOUH, pour voir. Il n'est plus enrhumé."
    }
  ],
  fin: "« Au fait, demandes-tu, pourquoi à huit heures ? » La régente réfléchit. « Il disait que sinon, ça finissait trop tard. » Qui, « il » ? Cataclysme. Finissait quoi ? Elle ne sait pas. Elle n'y avait jamais pensé. L'horlogère, sur son échelle, s'arrête de visser.",
  acquis: "Tu sais lire un rapport de failles, repérer un faux nom, et tenir tes versions.",
  suite: "Une chose t'empêche de dormir. Pendant une heure, la tour s'est tue. En face, ils pouvaient venir voir. Ils n'ont pas bougé. Ils ont attendu, sans un bruit. Et quand Tison a rugi, tu l'as très bien entendu : derrière la haie, on a soupiré. De soulagement."
};

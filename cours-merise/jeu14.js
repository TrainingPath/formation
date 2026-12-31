/* Leçon 14 — « Ça vient d'en haut », épisode 14 : 1FN, 2FN, 3FN, et une table récrite jusqu'à ce que rien n'y soit écrit deux fois.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "La dernière porte",
  decor: "cases-point",
  decorFin: "cases-porte",
  avant: "Autre est une créature, et c'est écrit. Il ne reste qu'un étage, et une porte noire.",
  debut: "Mardi. Treizième et dernier étage. Tison est resté en bas, pour surveiller le tiroir. M. Point aligne ses crayons. Derrière lui, un tampon haut comme une armoire : SANS SUITE. « Dans sept jours, dit-il. Ne le prenez pas mal. J'aime que les choses soient au propre. Point. »",
  but: "Faire en sorte que chaque chose ne soit écrite qu'une fois.",
  etapes: [
    {
      type: "toucher",
      recit: "Sa table à lui est impeccable. Une écriture minuscule, pas une tache. <code>CLASSEMENT( #billet, #numDossier, nom, hiboux, decision )</code>. Dans la case <code>hiboux</code>, on lit : « Duc, Grand-Duc, et un autre ».",
      demande: "Quelle règle est déjà cassée ?",
      choix: [
        { t: "Aucune : c'est très bien écrit", non: "C'est très bien écrit. Trois hiboux, dans une seule case. Ils se battent." },
        { t: "La première forme normale : une case, une seule valeur", oui: true },
        { t: "La deuxième : dépendre de toute la clé", non: "Elle aussi, sans doute. Mais on ne vérifie pas la deuxième tant que la première est par terre." },
        { t: "La troisième : ne dépendre que de la clé", non: "Une marche après l'autre. La première, d'abord." }
      ],
      indices: [
        "Compte les hiboux. Compte les cases.",
        "Atomique : tu connais ce mot depuis le premier étage.",
        "Les formes normales se vérifient dans l'ordre."
      ],
      reussite: "Une table pour les hiboux, un hibou par ligne. Les trois s'envolent, chacun de son côté. « C'est plus propre », admet M. Point. Il n'a pas l'habitude qu'on l'aide.",
      trouve: "1FN : des propriétés atomiques, et jamais de liste dans une case."
    },
    {
      type: "ecrire",
      recit: "« Le reste est parfait. Point. » On regarde le reste. Sa clé est double, le billet et le numéro du dossier. Tu poses à chaque propriété la même question : de quoi dépends-tu ?",
      demande: "Pour chacune : E, de la clé entière ; P, d'une partie seulement ; A, d'une autre propriété.",
      montre: ["# la clé : (billet, numDossier)", "# 1  le nom de la créature", "# 2  la décision, pour cette", "#    créature et ce dossier", "# 3  le nom du bureau, qu'on", "#    déduit de idBureau", "# 4  le titre du dossier"],
      reponses: ["PEAP", "P E A P", "P, E, A, P"],
      faux: [
        { t: "EEAE", non: "Le nom de la créature change-t-il d'un dossier à l'autre ? Le billet suffit à le connaître." },
        { t: "PEPP", non: "Ni le billet, ni le dossier ne donnent le nom du bureau. C'est <code>idBureau</code> qui le donne, et ce n'est pas la clé." }
      ],
      preuve: { lang: "python", dans: ["import re", "def depend(p):", "    if \"déduit\" in p: return \"A\"", "    de = {mot for mot in (\"créature\", \"dossier\") if mot in p}", "    return \"E\" if len(de) == 2 else \"P\"", "print(\"\".join(depend(p) for p in re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]))"], sortie: "PEAP" },
      indices: [
        "Avec le billet tout seul, que sais-tu déjà ? Et avec le dossier tout seul ?",
        "Une seule des quatre a besoin des deux à la fois.",
        "Une autre se lit à travers quelque chose qui n'est pas dans la clé."
      ],
      reussite: "Une seule est à sa place. Les autres étaient en visite. M. Point les regarde comme on regarde quelqu'un qui s'est assis sur votre lit. « Je n'avais pas vu. Point. »",
      trouve: "2FN : dépendre de toute la clé. 3FN : de rien d'autre que la clé."
    },
    {
      type: "toucher", code: true,
      recit: "Le bureau 12 a changé de nom, l'an dernier. Il a corrigé deux cent quatre-vingt-dix-neuf lignes. Il en restait une. Depuis, le bureau 12 s'appelle de deux façons. « Je n'en dors plus », dit-il.",
      demande: "Que garde-t-on dans <code>CLASSEMENT</code>, pour ne plus jamais corriger qu'une ligne ?",
      montre: ["BUREAU( #idBureau, nomBureau )", "CLASSEMENT( #billet, #numDossier,", "  decision, @ )"],
      choix: [
        { t: "nomBureau", non: "Trois cents fois le même nom. Et trois cents occasions de se tromper." },
        { t: "#idBureau -> BUREAU, nomBureau", non: "Le numéro suffit : il mène au nom. Le recopier à côté, c'est recommencer." },
        { t: "#idBureau -> BUREAU", oui: true }
      ],
      preuve: { lang: "merise", file: [
        { dit: "le bureau 12, « Réclamations »", dans: "BUREAU", idBureau: 12, nomBureau: "Réclamations" },
        { dit: "billet 7, dossier 40, bureau 12", dans: "CLASSEMENT", billet: 7, numDossier: 40, decision: "en attente", idBureau: 12 },
        { dit: "billet 31, dossier 41, bureau 12", dans: "CLASSEMENT", billet: 31, numDossier: 41, decision: "en attente", idBureau: 12 },
        { dit: "billet 8, dossier 42, bureau 77", dans: "CLASSEMENT", billet: 8, numDossier: 42, decision: "en attente", idBureau: 77, non: true },
        { dit: "le nom du bureau, recopié", dans: "CLASSEMENT", billet: 9, numDossier: 43, idBureau: 12, nomBureau: "Réclamations", non: true }
      ] },
      indices: [
        "Le nom est déjà écrit quelque part. Où ?",
        "Il suffit de savoir où le trouver.",
        "Une clé étrangère, et rien de plus."
      ],
      reussite: "Le nom n'est plus écrit qu'une fois. Si le bureau 12 change encore, on corrige une ligne. M. Point ferme les yeux. Quelque chose, dans ses épaules, est redescendu.",
      trouve: "3FN : une propriété qui dépend d'une autre propriété s'en va dans sa propre table."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il pousse vers toi sa toute dernière table. Celle du 25 avril. Il l'a recopiée six fois, à la main, pour qu'elle soit belle. Il y a encore deux choses qui n'ont rien à y faire.",
      demande: "Récris-la en 3FN, en trois tables : <code>CREATURE</code>, <code>DOSSIER</code>, puis <code>CLASSEMENT</code>. Garde les mêmes noms de propriétés.",
      montre: ["CLASSEMENT( #billet, #numDossier,", "  nom, titre, decision )"],
      reponses: ["CREATURE( #billet, nom )\nDOSSIER( #numDossier, titre )\nCLASSEMENT( #billet, #numDossier, decision )", "CREATURE( #billet, nom )\nDOSSIER( #numDossier, titre )\nCLASSEMENT( #billet -> CREATURE, #numDossier -> DOSSIER, decision )"],
      faux: [
        { t: "CREATURE( #billet, nom )\nDOSSIER( #numDossier, titre )\nCLASSEMENT( #billet, #numDossier, nom, titre, decision )", non: "Elles ont leur maison, maintenant. Pourquoi les garder ici aussi ?" },
        { t: "CREATURE( #billet, nom )\nDOSSIER( #numDossier, titre )\nCLASSEMENT( #billet, decision )", non: "Une seule décision par créature. Flamberge a neuf dossiers." },
        { t: "CREATURE( #billet, nom, decision )\nDOSSIER( #numDossier, titre )\nCLASSEMENT( #billet, #numDossier )", non: "La décision dépend du couple, pas de la créature seule. Elle était à sa place." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "billet 3, Flamberge", dans: "CREATURE", billet: 3, nom: "Flamberge" },
        { dit: "un malin, billet 3 aussi", dans: "CREATURE", billet: 3, nom: "Malin", non: true },
        { dit: "dossier 12, « Toit »", dans: "DOSSIER", numDossier: 12, titre: "Toit" },
        { dit: "dossier 13, « Voisins »", dans: "DOSSIER", numDossier: 13, titre: "Voisins" },
        { dit: "un autre dossier 12, « Cave »", dans: "DOSSIER", numDossier: 12, titre: "Cave", non: true },
        { dit: "Flamberge, dossier 12", dans: "CLASSEMENT", billet: 3, numDossier: 12, decision: "en attente" },
        { dit: "Flamberge, dossier 13", dans: "CLASSEMENT", billet: 3, numDossier: 13, decision: "en attente" },
        { dit: "encore Flamberge, dossier 12", dans: "CLASSEMENT", billet: 3, numDossier: 12, decision: "refusé", non: true },
        { dit: "le nom, recopié dans CLASSEMENT", dans: "CLASSEMENT", billet: 3, numDossier: 14, nom: "Flamberge", non: true },
        { dit: "le titre, recopié dans CLASSEMENT", dans: "CLASSEMENT", billet: 3, numDossier: 15, titre: "Toit", non: true }
      ] },
      indices: [
        "Ce qui ne dépend que du billet va avec le billet. Ce qui ne dépend que du dossier, avec le dossier.",
        "Chaque table a sa clé, avec son signe.",
        "La dernière garde les deux clés, et une seule propriété."
      ],
      reussite: "Trois petites tables, et plus rien n'est écrit deux fois. Il passe le doigt sur le papier. « C'est très propre. Point. » Mais il l'a dit plus doucement que les autres fois."
    }
  ],
  fin: "« Et votre chef, à vous ? » M. Point montre une petite porte, au fond. « Derrière. Je n'ai jamais osé frapper. » Tu frappes. Tu ouvres. C'est un bureau, au rez-de-chaussée, avec un tiroir coincé. Et Tison, la bouche pleine : « Déjà ? Tu viens de partir ! »",
  acquis: "Tu sais mettre une table en 3FN : la clé, toute la clé, et rien que la clé.",
  suite: "Dehors, il y a la file. La vieille dame te fait bonjour. Tu regardes l'escalier, celui qui monte. Puis la porte par où tu viens d'entrer. Quelque chose de rouge passe entre les deux, de haut en bas. « Quatrième fois », dit Tison. Alors, là-haut… personne ?"
};

/* Leçon 18 — « La Ville qui mue », épisode 18 : clé et valeur, get, l'ensemble sans doublon, del, compter avec un dictionnaire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "Une voix de trop",
  decor: "lovee",
  avant: "Le Clou de Lovée ne sortira que si toute la ville tire ensemble. Il faut donc demander à toute la ville. On vote ce soir.",
  debut: "Toute la place est noire de monde. On vote par quartier, un bulletin chacun : « libérer », ou « percer ». Le bourgmestre porte l'urne à bout de bras. Hallebarde compte les bonnets. Sous son rideau, Vipérine fait semblant de dormir. Elle ronfle faux.",
  but: "Compte les voix, et vérifie que personne ne triche.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "On note chaque quartier avec sa réponse. La boulangère, quartier des Fours, change d'avis au dernier moment. À cause d'une trace de farine sur un lorgnon, dit-elle.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["urne = {\"Porte\": \"libérer\", \"Fours\": \"percer\"}", "urne[\"Fours\"] = \"libérer\"", "urne[\"Puits\"] = \"percer\"", "print(len(urne))", "print(urne[\"Fours\"])", "print(urne.get(\"Clou\", \"absent\"))"],
      reponses: ["3\nlibérer\nabsent"],
      faux: [
        { t: "4\nlibérer\nabsent", non: "« Fours » était déjà là : on a changé sa réponse, on n'a rien ajouté." },
        { t: "3\npercer\nabsent", non: "La boulangère a changé d'avis à la deuxième ligne." },
        { t: "3\nlibérer\nNone", non: "Quand la clé manque, <code>get</code> rend ce qu'on lui a proposé à la place." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Une clé n'existe qu'une fois. Lui redonner une valeur remplace l'ancienne.",
        "Combien de clés différentes, à la fin ?",
        "« Clou » n'a pas voté. <code>get</code> a une réponse toute prête pour ça."
      ],
      reussite: "Trois quartiers, une boulangère décidée, et le Clou qui s'abstient. C'est compréhensible, pour un clou.",
      trouve: "Une clé, une seule valeur : la dernière donnée."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Hallebarde retourne l'urne, et fronce les sourcils. Il y a trop de papiers. Une bonne liste garde tout. Un ensemble, lui, ne se laisse pas avoir deux fois.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["noms = [\"Puits\", \"Mairie\", \"Fours\", \"Mairie\", \"Mairie\"]", "print(len(noms))", "print(len(set(noms)))"],
      reponses: ["5\n3"],
      faux: [
        { t: "5\n5", non: "Un ensemble ne garde qu'un exemplaire de chaque nom." },
        { t: "3\n3", non: "La liste, elle, garde tout, même les répétitions." },
        { t: "5\n2", non: "Compte les noms différents : même celui qui se répète compte une fois." }
      ],
      preuve: { lang: "python" },
      indices: [
        "<code>len</code> d'une liste compte toutes les cases.",
        "<code>set</code> fait disparaître les doublons.",
        "Combien de noms différents ?"
      ],
      reussite: "Cinq bulletins, trois votants. « Mairie » y est trois fois. Tout le monde regarde le bourgmestre. « J'ai eu peur, avoue-t-il. Trois fois de suite. »",
      trouve: "<code>set</code> enlève les doublons. La mairie a voté trois fois."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Retirez-moi, dit-il. Entièrement. Je ne mérite pas de voter. » Il pose l'urne par terre, et son chapeau à côté.",
      demande: "Supprime de <code>urne</code> la paire dont la clé est <code>\"Mairie\"</code>.",
      montre: ["urne = {\"Porte\": \"libérer\", \"Mairie\": \"percer\"}", "@", "print(len(urne), \"Mairie\" in urne)"],
      reponses: ["del urne[\"Mairie\"]", "urne.pop(\"Mairie\")"],
      faux: [
        { t: "urne.remove(\"Mairie\")", non: "Ça, c'est l'outil des listes. Un dictionnaire a un mot à part, qui se met devant." },
        { t: "urne[\"Mairie\"] = \"\"", non: "Sa réponse est vide, mais son nom est toujours là." },
        { t: "del urne", non: "Tu as jeté l'urne entière ! Il faut dire quelle clé." },
        { t: "del \"Mairie\"", non: "Supprimer « Mairie », oui, mais dans quoi ?" }
      ],
      preuve: { lang: "python", sortie: "1 False" },
      indices: [
        "Il faut enlever la clé, et sa valeur avec.",
        "Le mot vient de l'anglais <code>delete</code>, et n'en garde que trois lettres.",
        "Le mot, puis le dictionnaire, puis la clé entre crochets."
      ],
      reussite: "Retiré. Un long silence. Puis Vipérine, sous son rideau : « Il peut revoter, dit-elle. Une fois. » Le bourgmestre se mouche dans son écharpe.",
      trouve: "<code>del urne[\"cle\"]</code> supprime la clé et sa valeur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Vingt et un bulletins, cette fois, pas un de plus. On les lit à voix haute, l'un après l'autre. Personne ne parle. Même Tison ne fume pas.",
      demande: "Crée <code>compte</code>, vide. Puis, pour chaque <code>v</code> de <code>votes</code>, ajoute 1 à <code>compte[v]</code>, qui part de 0.",
      reponses: ["compte = {}\nfor v in votes:\n    compte[v] = compte.get(v, 0) + 1"],
      faux: [
        { t: "compte = {}\nfor v in votes:\n    compte[v] = compte[v] + 1", non: "Au premier bulletin, la clé n'existe pas encore. Il faut un outil qui réponde 0 dans ce cas." },
        { t: "compte = {}\nfor v in votes:\n    compte[v] = 1", non: "Chaque bulletin remet le compte à 1. Il faut ajouter à ce qu'il y avait." },
        { t: "for v in votes:\n    compte = {}\n    compte[v] = compte.get(v, 0) + 1", non: "Tu vides le dictionnaire à chaque bulletin. Il se crée une seule fois, avant." },
        { t: "compte = {}\nfor v in votes:\n    compte[v] = compte.get(v) + 1", non: "Quand la clé manque, <code>get</code> rend <code>None</code>. Propose-lui plutôt 0." }
      ],
      preuve: { lang: "python", dans: ["votes = [\"libérer\", \"percer\"] * 10 + [\"libérer\"]", "", "@", "", "print(\"percer :\", compte[\"percer\"])", "print(\"libérer :\", compte[\"libérer\"])"], sortie: "percer : 10\nlibérer : 11" },
      indices: [
        "Trois lignes : le dictionnaire vide, la boucle, et le compte.",
        "<code>get(v, 0)</code> rend le compte actuel, ou 0 si c'est la première fois.",
        "Ce qu'on lit, plus 1, retourne à la même clé."
      ],
      reussite: "Dix pour percer. Onze pour libérer. On recompte. Onze. Dans la foule, quelqu'un baisse la main, avec un bruit de casseroles."
    }
  ],
  fin: "« Quelqu'un a voté au quartier du Clou, dit Ficelle. Personne n'y habite ! » Hallebarde regarde ses bottes. « J'y dors. Et elle a un nom. » Sous le rideau, un petit bruit mouillé. Toute la place lève les yeux vers les tuiles. Rien ne tombe. Cette fois, Vipérine pleure de joie.",
  acquis: "Tu sais ranger par clé, lire sans planter, dédoublonner et compter avec un dictionnaire.",
  suite: "Onze contre dix, c'est peu, pour un clou de quarante tonnes. Il faudra tout le monde. Trois jours, vingt et un quartiers à préparer, neuf cordes à tendre. « Dans quel ordre ? » demande Basalte."
};

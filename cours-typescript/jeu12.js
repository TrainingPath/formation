/* Leçon 12 — « La Frontière du Vague », épisode 12 : null, undefined, ?., ??, et la promesse du point d'exclamation.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Le visiteur qui n'était pas là",
  decor: "guichet-matelas",
  avant: "Quelqu'un vit au poste, et prend la forme de ce qui manque. Ce soir, Maître Flou annonce un visiteur de marque, qui s'appelle <code>null</code>.",
  debut: "Huit heures. Le notaire entre à reculons, pour céder le passage. Derrière lui, il n'y a personne. « Entrez, cher ami », dit-il au vide. Il signe le registre, à dix centimètres du registre. « Je vous assure qu'il est là ! » Il appuie bien sur le point d'exclamation.",
  but: "Reçois un visiteur qui n'est peut-être pas là, sans que personne tombe.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Prenez son chapeau », dit Maître Flou. Tu tends la main. Quel chapeau ? Avant d'en demander la couleur, mieux vaudrait savoir s'il y en a un.",
      demande: "Quelle suite permet d'aller au bout sans tomber ?",
      montre: ["type Visiteur = { nom: string; chapeau?: { couleur: string } };", "const cher: Visiteur = { nom: \"Personne\" };", "console.log(cher.chapeau@);"],
      choix: [
        { t: ".couleur", non: "Et s'il n'y a pas de chapeau ? TypeScript t'arrête avant la chute." },
        { t: "!.couleur", non: "« Je t'assure qu'il a un chapeau. » TypeScript te croit sur parole, et c'est le programme qui tombe." },
        { t: "?.couleur", oui: true },
        { t: "?couleur", non: "Il manque un signe : le point d'interrogation ne remplace pas le point." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "undefined" },
      indices: [
        "On veut s'arrêter en douceur si la case est vide.",
        "Un signe de doute, suivi du point habituel.",
        "Deux caractères avant <code>couleur</code>."
      ],
      reussite: "Pas de chapeau, pas de couleur, et pas de drame. Tu accroches <code>undefined</code> à la patère, avec beaucoup de respect.",
      trouve: "<code>?.</code> s'arrête en douceur quand il n'y a rien."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le visiteur laisse un pourboire de zéro pièce. C'est mesquin, mais c'est un nombre. Tison a prévu cinq pièces « s'il ne laisse rien ». Il a hésité entre deux écritures.",
      demande: "Qu'affiche ce programme ?",
      montre: ["function pourboire(pieces: number | null) {", "  console.log(pieces || 5);", "  console.log(pieces ?? 5);", "}", "pourboire(0);"],
      reponses: ["5\n0"],
      faux: [
        { t: "0\n0", non: "La seconde ligne, oui. Mais <code>||</code> prend zéro pour du vide." },
        { t: "5\n5", non: "La première ligne, oui. Mais <code>??</code> ne remplace que <code>null</code> et <code>undefined</code>." },
        { t: "0\n5", non: "C'est l'inverse : lequel des deux confond zéro et rien ?" }
      ],
      preuve: { lang: "typescript" },
      indices: [
        "Zéro, c'est une valeur. <code>null</code>, c'est l'absence.",
        "L'une des écritures remplace tout ce qui compte pour faux.",
        "L'autre ne remplace que l'absence. C'est la plus récente des deux."
      ],
      reussite: "Avec <code>||</code>, Tison gagnait cinq pièces. Il plaide l'erreur de bonne foi.",
      trouve: "<code>??</code> remplace l'absence, et respecte le zéro."
    },
    {
      type: "toucher", code: true,
      recit: "« Asseyez-vous, cher ami », dit le notaire en tirant un siège. Et il recommence : « Il est là ! » Encore ce point d'exclamation. TypeScript, poli, le croit sur parole.",
      demande: "TypeScript n'a rien refusé. À quelle ligne le programme tombe-t-il ?",
      choix: [
        { t: "const presents: string[] = [];", non: "La liste des présents est vide. C'est permis." },
        { t: "const visiteur = presents.find(nom => nom === \"Personne\");", non: "Chercher sans trouver n'a jamais fait tomber personne." },
        { t: "console.log(\"Il s'assied\");", non: "Afficher une phrase, même fausse, ça marche." },
        { t: "console.log(visiteur!.toUpperCase());", oui: true },
        { t: "console.log(\"Il est bien assis\");", non: "On n'arrivera jamais jusque-là." }
      ],
      preuve: { lang: "typescript", sortie: "Il s'assied", exception: "Cannot read properties of undefined" },
      indices: [
        "Que contient <code>visiteur</code>, si la liste est vide ?",
        "Une des lignes jure qu'il y a quelqu'un.",
        "Un point d'exclamation ne vérifie rien : il promet."
      ],
      reussite: "La trappe s'ouvre sous le visiteur, c'est-à-dire sous personne, c'est-à-dire sous Tison, qui voulait voir. Un cri. Un bruit mou.",
      trouve: "<code>!</code> promet, mais ne vérifie rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il te faut une annonce qui marche à tous les coups : le nom du visiteur s'il y en a un, et « personne » sinon. Même si le visiteur est <code>null</code>. Même s'il a oublié de venir.",
      demande: "Rends le <code>nom</code> du visiteur <code>v</code> ou, s'il n'y a pas de visiteur, le texte \"personne\".",
      montre: ["type Visiteur = { nom: string };", "function annoncer(v: Visiteur | null | undefined): string {", "  return @;", "}"],
      reponses: ["v?.nom ?? \"personne\"", "v ? v.nom : \"personne\"", "v == null ? \"personne\" : v.nom", "v != null ? v.nom : \"personne\""],
      faux: [
        { t: "v.nom ?? \"personne\"", non: "S'il n'y a personne, on tombe au premier point, avant d'arriver au mot de secours." },
        { t: "v?.nom || \"personne\"", non: "Un visiteur au nom vide deviendrait « personne ». Il existe, pourtant : il est juste timide." },
        { t: "v!.nom", non: "C'est la promesse de Maître Flou. Tu as entendu où elle mène." },
        { t: "v?.nom", non: "Et quand il n'y a personne ? La fonction a promis un texte : il faut un mot de secours." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "Voici Cornélius\nVoici personne\nVoici personne\nVoici [] le timide", dans: ["@", "console.log(\"Voici \" + annoncer({ nom: \"Cornélius\" }));", "console.log(\"Voici \" + annoncer(null));", "console.log(\"Voici \" + annoncer(undefined));", "console.log(\"Voici [\" + annoncer({ nom: \"\" }) + \"] le timide\");"] },
      indices: [
        "Deux gestes : descendre prudemment jusqu'au nom, puis prévoir l'absence.",
        "Le premier geste, c'est celui du chapeau.",
        "Le second, c'est l'écriture qui respecte le zéro."
      ],
      reussite: "« Voici personne ! » annonces-tu d'une voix claire. Maître Flou applaudit. Il est ravi de l'accueil."
    }
  ],
  fin: "Le notaire raccompagne le visiteur, lui serre longuement la main, et repart seul. Tison remonte par l'échelle, tout décoiffé. « Il y avait un matelas, dit-il. Pile dessous. Mauve. » Il réfléchit. « Il ne nous veut pas de mal. Il nous rattrape. »",
  acquis: "Tu sais traiter l'absence en douceur, et te méfier des promesses.",
  suite: "Agrafe n'a pas dit un mot. Elle s'est assise devant son bureau, celui dont le dernier tiroir reste toujours fermé. « J'en ai perdu la clé il y a dix ans », dit-elle. La clé est posée devant elle. Elle est mauve."
};

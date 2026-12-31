/* Leçon 13 — « Un train peut en cacher un autre », épisode 13 : sed 's/x/y/g', /motif/d, -n 'Np', -i.bak.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Il a dit stop",
  decor: "train-telegraphe",
  decorFin: "train-pluie",
  avant: "L'homme reste onze secondes aux vitres, quand un pigeon n'en reste que six. Il court à l'envers. Et le télégraphe vient de sonner.",
  debut: "Mercredi midi. Tu lances la lecture dans le haut-parleur, sans réfléchir. « La ligne ferme le 26 juin STOP ». Quarante-sept personnes bondissent, valise à la main. « Il a dit stop ! » On les rassoit. La voix continue : « Dernier passage à 3 h 07 STOP ». Elles rebondissent. Il y en a six.",
  but: "Rendre ce télégramme lisible, et comprendre ce qu'il annonce.",
  monde: { machine: "vagabonde", heure: "2028-06-07 12:20",
    fichiers: { "~/": {
      "telegramme": ["LA LIGNE FERME LE 26 JUIN STOP DERNIER PASSAGE 3 H 07 STOP", "PONT DEMONTE A 3 H 30 STOP GARE ETEINTE STOP", "LA COMPAGNIE VOUS REMERCIE STOP BONNE ROUTE STOP"],
      "horaire": ["Prochain train : bientot.", "Dernier train : jamais.", "En cas de retard : patienter."] } } },
  etapes: [
    {
      type: "taper",
      recit: "Dans un télégramme, STOP veut dire « point ». Va expliquer cela à une mariée qui attend depuis trente et un ans. Il faut les remplacer. Tous, et vite : Malle a déjà deux fois rangé, puis dérangé les valises.",
      demande: "Affiche <strong>telegramme</strong> en remplaçant chaque « STOP », et l'espace devant, par un point.",
      solution: ["sed 's/ STOP/./g' telegramme"],
      but: { affiche: "LA LIGNE FERME LE 26 JUIN. DERNIER PASSAGE 3 H 07.\nPONT DEMONTE A 3 H 30. GARE ETEINTE.\nLA COMPAGNIE VOUS REMERCIE. BONNE ROUTE." },
      aussi: [["cat telegramme | sed 's/ STOP/./g'"], ["sed \"s/ STOP/./g\" telegramme"]],
      faux: [
        { t: "sed 's/ STOP/./' telegramme", non: "Un seul par ligne. Il reste trois STOP, et la moitié du couloir est encore debout. Il manque la lettre qui dit « partout »." },
        { t: "sed 's/STOP/./g' telegramme", non: "Il reste une espace devant chaque point. M. Ponce a mal pour la typographie. Prends-la dans le filet, elle aussi." }
      ],
      indices: [
        "<code>s</code>, comme « substituer » : trois barres, l'ancien, le nouveau.",
        "L'ancien commence par une espace. Le nouveau est un simple point.",
        "Une lettre après la dernière barre : la première de « global »."
      ],
      reussite: "Tu relances la lecture. Des points. Des silences. Personne ne bondit. Et cette fois, tout le monde entend ce que dit la phrase. La ligne ferme.",
      trouve: "<code>sed 's/x/y/g'</code> remplace partout. Sans <code>g</code> : une fois par ligne."
    },
    {
      type: "taper",
      recit: "« La Compagnie vous remercie. » Solange n'aime pas cette ligne. « Trente et un ans, et ils disent merci. Je ne veux plus la voir. » Elle n'élève jamais la voix. Cette fois non plus, et c'est pire.",
      demande: "Affiche <strong>telegramme</strong> sans la ligne qui contient <strong>REMERCIE</strong>.",
      solution: ["sed '/REMERCIE/d' telegramme"],
      but: { affiche: "LA LIGNE FERME LE 26 JUIN STOP DERNIER PASSAGE 3 H 07 STOP\nPONT DEMONTE A 3 H 30 STOP GARE ETEINTE STOP" },
      aussi: [["sed '3d' telegramme"], ["sed '$d' telegramme"]],
      exige: { motif: "sed", non: "Elle a disparu, oui. Mais fais-le avec l'outil du jour : il sait aussi supprimer des lignes." },
      faux: [
        { t: "sed 's/REMERCIE//' telegramme", non: "Le mot est parti, la phrase est restée : « LA COMPAGNIE VOUS ». C'est encore plus bizarre. Vise la ligne entière." },
        { t: "sed '/remercie/d' telegramme", non: "En majuscules : le télégraphe ne sait pas parler autrement." }
      ],
      indices: [
        "Une adresse dit quelles lignes. Une lettre dit quoi en faire.",
        "L'adresse : le mot, entre deux barres. La lettre : celle de « delete ».",
        "Le tout entre apostrophes, puis le fichier."
      ],
      reussite: "Deux lignes. Solange les relit, et repose sa tasse vide. « Voilà. C'est plus honnête. »",
      trouve: "<code>sed '/mot/d'</code> supprime les lignes qui contiennent le mot."
    },
    {
      type: "taper",
      recit: "Reste cette histoire de pont. Quel pont ? On est dans une gare. Il n'y a jamais eu de pont, ici. M. Composteur, au fond du couloir, a cessé de poinçonner.",
      demande: "Affiche seulement la <strong>deuxième</strong> ligne de <strong>telegramme</strong>.",
      solution: ["sed -n '2p' telegramme"],
      but: { affiche: "PONT DEMONTE A 3 H 30 STOP GARE ETEINTE STOP" },
      aussi: [["sed -n '/PONT/p' telegramme"], ["sed -n 2p telegramme"]],
      exige: { motif: "sed", non: "C'est la bonne ligne. Mais l'outil du jour sait la choisir tout seul, par son numéro." },
      faux: [
        { t: "sed '2p' telegramme", non: "Tout s'affiche, et la deuxième, deux fois : il montre chaque ligne, <em>plus</em> celle que tu demandes. Une option le fait taire d'abord." },
        { t: "sed '2d' telegramme", non: "Toutes les lignes, sauf celle-là. C'est exactement le contraire." }
      ],
      indices: [
        "D'habitude, il montre tout ce qui défile. Il faut d'abord le faire taire.",
        "L'option du silence est un <code>n</code>. La lettre qui affiche est un <code>p</code>.",
        "L'option, puis le numéro collé à la lettre, entre apostrophes."
      ],
      reussite: "« Pont démonté à 3 h 30. » Aube relève la tête. « La nuit, dit-elle, vers deux heures vingt, ça sent la pluie. Et le plancher sonne creux. Toutes les nuits. Pendant une minute. »",
      trouve: "<code>sed -n '2p'</code> : rien que la ligne 2. Et vers 2 h 20, le plancher sonne creux."
    },
    {
      type: "taper",
      recit: "Dans le couloir, sous verre, il y a l'horaire. « Dernier train : jamais. » Ce n'est plus vrai. Il faut le corriger pour de bon, dans le fichier. Et garder l'ancien. On ne jette pas trente et un ans de « jamais ».",
      demande: "Dans <strong>horaire</strong>, remplace <strong>jamais</strong> par <strong>le 26 juin</strong>, en gardant une copie en <strong>.bak</strong>.",
      solution: ["sed -i.bak 's/jamais/le 26 juin/' horaire"],
      but: { voir: "cat ~/horaire ~/horaire.bak", donne: "Prochain train : bientot.\nDernier train : le 26 juin.\nEn cas de retard : patienter.\nProchain train : bientot.\nDernier train : jamais.\nEn cas de retard : patienter." },
      aussi: [["cp horaire horaire.bak", "sed -i 's/jamais/le 26 juin/' horaire"]],
      faux: [
        { t: "sed 's/jamais/le 26 juin/' horaire", non: "C'est juste, à l'écran. Sous le verre, rien n'a bougé : sans l'option qui écrit, le fichier reste intact." },
        { t: "sed -i 's/jamais/le 26 juin/' horaire", non: "Corrigé pour de bon. Mais l'ancien « jamais » est perdu, et on voulait une copie. Repars du début : cette option accepte un suffixe." }
      ],
      indices: [
        "Commence sans rien écrire, pour vérifier à l'écran.",
        "L'option qui écrit dans le fichier est un <code>i</code>. On peut lui coller un suffixe.",
        "Le tiret, le <code>i</code>, le point, <code>bak</code> : tout collé. Puis la substitution, et le fichier."
      ],
      reussite: "Dernier train : le 26 juin. Dans dix-neuf jours. Malle recompte les valises. La mariée recoud un bouton. Tison demande : « Et après le dernier, on fait quoi ? »"
    }
  ],
  fin: "Cette nuit-là, tu ne dors pas. À deux heures vingt, tu y es, assis dans le noir, la main à plat sur le plancher. D'abord, l'odeur. De la pluie, de l'herbe, une rivière. Puis le tac-tac change de voix. Il sonne creux. Une minute, exactement. Et tout redevient comme avant.",
  acquis: "Transformer un texte sans l'ouvrir : <code>s/x/y/g</code>, <code>/mot/d</code>, <code>-n '2p'</code>, et <code>-i.bak</code> pour écrire en gardant une copie.",
  suite: "Il y a donc un pont. Quelque part. Un pont que l'on entend passer. Le 26 juin, à 3 h 30, il n'y sera plus. « Mesurons ce train », décide M. Ponce, qui a trouvé un sens à sa vie. Tison veut mesurer aussi. On n'aurait pas dû dire oui."
};

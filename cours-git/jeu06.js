/* Leçon 6 — « Un dragon au brouillon », épisode 6 : le .gitignore, ses jokers et ses exceptions, le fichier déjà suivi.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un dragon au brouillon",
  titre: "Plié en seize",
  decor: "atelier-vide",
  avant: "C'est Brouillon lui-même qui corrigeait sa page, la nuit, parce qu'il a honte d'être un brouillon. Ce matin, il a disparu, et le carnet dit que tout va bien. Il reste cinq jours.",
  debut: "« Rien à signaler. » C'est ce que dit le carnet quand tout va bien. C'est aussi ce qu'il dit de tout ce qu'on lui a demandé de ne pas voir. Au premier jour, Rature avait dressé une petite liste. Elle la relit. Elle pâlit.",
  but: "Retrouve Brouillon, et fais en sorte que le carnet le voie.",
  etapes: [
    {
      type: "toucher",
      recit: "La liste s'appelle <code>.gitignore</code>. Les cendres, les fichiers qui ne durent pas, les courses. Rien que de très raisonnable.",
      demande: "Lequel de ces fichiers le carnet ne verra-t-il jamais ?",
      montre: ["# ce qui ne merite pas une photo", "cendres/", "*.tmp", "courses.txt"],
      choix: [
        { t: "<code>dragon.txt</code>", non: "Rien, dans la liste, ne ressemble à ce nom." },
        { t: "<code>tmp.txt</code>", non: "La règle vise ce qui <em>finit</em> par <code>.tmp</code>. Celui-ci finit par <code>.txt</code>." },
        { t: "<code>moi.tmp</code>", oui: true }
      ],
      preuve: { lang: "bash", avant: ["carnet", "page .gitignore \"# ce qui ne merite pas une photo\" \"cendres/\" \"*.tmp\" \"courses.txt\"", "touch dragon.txt tmp.txt moi.tmp"], ecran: ["cat .gitignore"], dans: ["git check-ignore dragon.txt tmp.txt moi.tmp"], sortie: "moi.tmp" },
      indices: [
        "L'étoile veut dire « n'importe quoi ».",
        "« N'importe quoi », puis <code>.tmp</code> à la fin.",
        "Compare les trois terminaisons."
      ],
      reussite: "Sous l'encrier, une page pliée en seize. Il s'est renommé <code>moi.tmp</code>. Pour le carnet, il n'existe plus. S'il prend l'eau cette nuit, personne ne pourra le rendre.",
      trouve: "<code>*.tmp</code> ignore tout ce qui finit par <code>.tmp</code>. Ignoré veut dire : pas dans l'histoire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Je suis très bien là, dit la page pliée. Laissez-moi. » Rature ne va pas le renommer de force. Mais elle peut prévenir le carnet que celui-là, tout provisoire qu'il est, elle y tient.",
      demande: "Ajoute à la liste la ligne qui fait une exception pour <code>moi.tmp</code>, et pour lui seul.",
      montre: ["*.tmp", "@"],
      reponses: ["!moi.tmp"],
      faux: [
        { t: "moi.tmp", non: "Tu l'ignores une deuxième fois. Il manque le signe qui inverse la règle." },
        { t: "!*.tmp", non: "Là, tu rends tous les <code>.tmp</code>, y compris les vrais déchets." },
        { t: "!moi", non: "Il faut son nom entier." },
        { t: "-moi.tmp", non: "Pas un moins : un signe d'exclamation. « Lui, si ! »" }
      ],
      preuve: { lang: "bash", sortie: "?? .gitignore\n?? moi.tmp", dans: ["carnet", "cat > .gitignore <<'FIN'", "@", "FIN", "touch moi.tmp essuie-plume.tmp moi", "echo moi >> .git/info/exclude", "git status --short"] },
      indices: [
        "Un seul signe, devant le nom.",
        "C'est celui qu'on met quand on insiste.",
        "Point d'exclamation, puis le nom du fichier."
      ],
      reussite: "« <em>Untracked : moi.tmp</em> », dit aussitôt le carnet. « Tiens, dit la page. Il me voit. » Un pli se défait. Puis un autre.",
      trouve: "Un <code>!</code> devant un nom : une exception à la règle d'au-dessus."
    },
    {
      type: "toucher", code: true,
      recit: "En cherchant, Rature a trouvé autre chose dans les photos : <code>secret.txt</code>, le mot qui désécrit. Elle l'ajoute vite à la liste. Trop tard : le carnet le suit déjà.",
      demande: "Comment cesser de le suivre, sans perdre le fichier ?",
      choix: [
        { t: "git rm secret.txt", non: "Celui-là l'efface aussi du disque. Rature ne connaît pas le mot par cœur." },
        { t: "git restore secret.txt", non: "Cela remet le fichier comme sur la photo. Il est toujours suivi." },
        { t: "git rm --cached secret.txt", oui: true },
        { t: "git add .gitignore", non: "La liste n'agit pas sur ce que le carnet suit déjà." }
      ],
      montre: ["echo \"secret.txt\" >> .gitignore", "@"],
      preuve: { lang: "bash", sortie: "suivis : 0\nsecret.txt", dans: ["carnet", "page secret.txt \"eniluag\"", "photo \"Oups\"", "{", "@", "} > /dev/null", "echo \"suivis : $(git ls-files secret.txt | wc -l)\"", "ls secret.txt"] },
      indices: [
        "On veut le retirer de la sélection, pas du dossier.",
        "<code>rm</code>, avec une précaution.",
        "Une option qui commence par deux tirets."
      ],
      reussite: "Le carnet ne le suit plus. Mais les vieilles photos le montrent toujours, à qui saurait les feuilleter. « Il faudra changer ce mot, dit Rature. Demain. » Personne ne note.",
      trouve: "<code>--cached</code> : on cesse de suivre, on garde le fichier. Un secret déjà photographié est à changer."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dans l'émotion, Tison a éternué. Un tout petit peu. Au milieu de l'atelier, il y a maintenant un dossier de confettis. Cela non plus, ça ne mérite pas une photo.",
      demande: "Ajoute la ligne <code>confettis/</code> au bout de <code>.gitignore</code>, sans effacer les autres.",
      reponses: ["echo \"confettis/\" >> .gitignore", "echo confettis/ >> .gitignore"],
      faux: [
        { t: "echo \"confettis/\" > .gitignore", non: "Un seul chevron écrase tout. Brouillon serait de nouveau ignoré." },
        { t: "git add confettis/", non: "C'est exactement le contraire : tu les mets sur la photo." },
        { t: "echo \"confettis/\"", non: "Tu l'as dit tout haut. Il faut l'écrire dans le fichier." },
        { t: "git ignore confettis/", non: "Cette commande n'existe pas : c'est une liste, dans un fichier." }
      ],
      preuve: { lang: "bash", affiche: true, sortie: "*.tmp\n!moi.tmp\nconfettis/", dans: ["carnet", "page .gitignore \"*.tmp\" \"!moi.tmp\"", "mkdir confettis; touch confettis/un", "{", "@", "} > /dev/null", "cat .gitignore"] },
      indices: [
        "On écrit la ligne avec <code>echo</code>, et on l'envoie dans le fichier.",
        "Un chevron remplace, deux chevrons ajoutent.",
        "Le nom du fichier vient en dernier."
      ],
      reussite: "La liste est complète, et elle fait elle-même partie des photos. Tison se mouche dans un coin, très digne."
    }
  ],
  fin: "Brouillon se déplie sous la lampe, un pli après l'autre. « Vous m'avez cherché », dit-il. Il attend. Rien à barrer. Rature lui tend la plume. « Tu veux corriger quelque chose ? Fais-le. Mais en plein jour. Et tu signes. »",
  acquis: "Tu sais écrire un <code>.gitignore</code>, y faire une exception, et cesser de suivre un fichier.",
  suite: "Il prend la plume. Il voudrait impressionner Maître Net. Il relit sa page. « Taille : 3. » Trois quoi ? Trois pommes. Il ajoute un zéro. Il recule d'un pas pour juger. Puis, pour être sûr, il en ajoute un autre."
};

/* Leçon 14 — « Dragon méchant », épisode 14 : deux refus différents, un en-tête bavard, une adresse oubliée, une seule réponse pour tout le monde.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "Primo répond trop bien",
  decor: "frousse-questions",
  decorFin: "frousse-ardoise",
  avant: "Derrière la haie, ils ne sont pas trois mille : ils sont douze, qui font le tour de la colline. Et notre général ne doit pas le savoir.",
  debut: "Mardi. On a maintenant deux secrets à garder, le nôtre et le leur. À la grille, un monsieur très poli pose des questions. De toutes petites questions. Il ne cherche même pas à entrer. Primo est ravi : enfin quelqu'un qui s'intéresse à son travail. Il répond à tout. Avec des détails.",
  but: "Ne rien apprendre à celui qui demande, même en lui disant non.",
  etapes: [
    {
      type: "ecrire",
      recit: "Le monsieur essaie des noms, avec n'importe quel mot de passe. Il se trompe à chaque fois, et il a l'air enchanté. Il écoute seulement ce que Primo lui répond. Tu as retrouvé son petit papier, dans l'herbe.",
      demande: "Combien de comptes a-t-il découverts ? En chiffres.",
      montre: ["# bravache    mot de passe faux", "# hubert      nom inconnu", "# fumiste     mot de passe faux", "# cataclysme  nom inconnu", "# tison       mot de passe faux"],
      reponses: ["3"],
      faux: [
        { t: "0", non: "Il n'est jamais entré, c'est vrai. Mais relis les réponses : il y en a de deux sortes." },
        { t: "5", non: "Cinq essais. Pour deux d'entre eux, Primo a dit que le nom n'existait pas." },
        { t: "2", non: "Ça, ce sont ceux qui n'existent pas." }
      ],
      preuve: { lang: "python", dans: ["papier = \"\"\"", "@", "\"\"\"", "print(papier.count(\"mot de passe faux\"))"], sortie: "3" },
      indices: [
        "« Mot de passe faux » : donc, le nom est bon.",
        "« Nom inconnu » : donc, ce n'est pas la peine d'insister.",
        "Compte les noms qui sont bons."
      ],
      reussite: "Trois noms à essayer cette nuit. Et une petite croix, à côté de <em>cataclysme</em>. Il l'a soulignée. Un dragon de quarante mètres, et personne ne le connaît, à la grille.",
      trouve: "Deux refus différents : celui qui demande apprend quels comptes existent."
    },
    {
      type: "toucher",
      recit: "Il a aussi demandé la tête d'une page, rien que la tête : <code>curl -I</code>. La tour répond toujours avec quelques lignes, tout en haut, que personne ne regarde. Personne, sauf lui.",
      demande: "Touche la ligne qui en dit beaucoup trop.",
      choix: [
        { t: "<code>HTTP/1.1 200 OK</code>", non: "« Tout va bien. » Cela n'apprend rien à personne." },
        { t: "<code>Content-Type: text/html; charset=utf-8</code>", non: "Une page, avec des accents. Il s'en doutait." },
        { t: "<code>X-Powered-By: toile 40.0, clous, fumee 1.2.0</code>", oui: true },
        { t: "<code>Content-Length: 812</code>", non: "Huit cent douze signes. Il pouvait les compter lui-même." }
      ],
      indices: [
        "Laquelle parle de la façon dont c'est <em>fait</em> ?",
        "Avec un nom et une version, on va chercher la liste des failles.",
        "Et avec des clous, on comprend encore plus vite."
      ],
      reussite: "Maître Fumiste rougit. Il avait voulu signer son travail. On enlève la ligne. La tour marche exactement pareil. « Mais plus personne ne saura que c'est moi », dit-il. Voilà.",
      trouve: "Un en-tête qui annonce ses versions donne la liste des failles à essayer. On le retire."
    },
    {
      type: "toucher",
      recit: "Tu fais le tour des adresses, comme lui. Tu les tapes, l'une après l'autre, et tu regardes ce que la tour répond. Quatre d'entre elles disent <code>200</code>.",
      demande: "Laquelle ne devrait rien répondre du tout ?",
      choix: [
        { t: "<code>/renseignements/</code>", non: "C'est M. Soit. Il est là pour ça, et il se tient très bien, maintenant." },
        { t: "<code>/.git/config</code>", oui: true },
        { t: "<code>/livre-d-or/</code>", non: "On y écrit des gentillesses, et on ne leur obéit plus." },
        { t: "<code>/entrer/</code>", non: "Il faut bien une grille." }
      ],
      indices: [
        "Laquelle de ces adresses n'a jamais été faite pour un visiteur ?",
        "Il y en a une qui commence par un point.",
        "Souviens-toi de mercredi, et de tout ce que Fumiste avait effacé."
      ],
      reussite: "Toute l'histoire de la tour, en libre-service, avec les quatre mille commits. On ferme. Le monsieur poli tape l'adresse une seconde plus tard. <code>404</code>. Il a l'air déçu, pour la première fois.",
      trouve: "Un dossier <code>.git/</code> exposé, une page de débogage oubliée : on les retire de la surface publique."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste Primo. On lui apprend une phrase. Une seule, pour le nom inconnu et pour le mot de passe faux. <em>Identifiants invalides.</em> Il la répète trois fois. Il trouve qu'elle manque de chaleur.",
      demande: "Complète : dans tous les autres cas, rends ce texte unique.",
      montre: ["def repondre(nom, mot):", "    if comptes.get(nom) == mot:", "        return \"Entrez.\"", "    @"],
      reponses: ['return "Identifiants invalides."', 'return "Identifiants invalides"'],
      faux: [
        { t: 'if nom not in comptes: return "Nom inconnu."\nreturn "Mot de passe faux."', non: "C'est exactement ce qu'il faisait ce matin." },
        { t: 'return f"Identifiants invalides pour {nom}." if nom in comptes else "Identifiants invalides."', non: "Presque. Mais tu dis encore le nom, quand il existe. Le monsieur a de très bonnes oreilles." },
        { t: 'return "Entrez."', non: "Tu es très aimable. Trop." }
      ],
      preuve: { lang: "python", dans: ["comptes = {\"bravache\": \"meme-pas-peur\", \"tison\": \"chocolat\"}", "@", "print(\"la régente :\", repondre(\"bravache\", \"meme-pas-peur\"))", "refus = repondre(\"tison\", \"clous\")", "print(\"deux refus, une seule réponse :\", isinstance(refus, str) and refus != \"Entrez.\" and refus == repondre(\"hubert\", \"clous\"))"], sortie: "la régente : Entrez.\ndeux refus, une seule réponse : True" },
      indices: [
        "Une seule ligne, au bout du chemin.",
        "Elle ne pose plus aucune question.",
        "<code>return</code>, puis la phrase du récit, entre guillemets."
      ],
      reussite: "Le monsieur essaie vingt noms. Vingt fois la même phrase. Il range son petit papier. « Vous êtes beaucoup moins aimable qu'hier », dit-il à Primo. Primo en a les larmes aux yeux."
    }
  ],
  fin: "Le général Estoc a une question, lui aussi. « Ce journal du guet, je pourrais le voir ? Pour mes plans. » Tu allais répondre « il est confidentiel ». Tu te retiens : ce serait déjà lui dire qu'il y a quelque chose dedans. « Il est chez le relieur », dit la régente.",
  acquis: "Tu sais dire non sans rien apprendre à personne.",
  suite: "Une dame du recensement passe de maison en maison. « Combien êtes-vous ? » Trois cents, dit la régente, fièrement. « Et vous n'avez jamais peur d'être si peu ? » La régente ne répond pas tout de suite. « Et vous ? » dit-elle enfin. La dame referme son carnet, très doucement."
};

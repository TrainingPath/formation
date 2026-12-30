/* Leçon 7 — « Un dragon au brouillon », épisode 7 : git restore, git restore --staged, git revert, et le bon remède au bon moment.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un dragon au brouillon",
  titre: "Trois cents pommes",
  decor: "moulin-geant",
  avant: "Rature a rendu la plume à Brouillon : qu'il se corrige, mais en plein jour, et en signant. Il a voulu impressionner Maître Net. À la ligne « taille », il a écrit 300. Il reste quatre jours.",
  debut: "On entend d'abord la charpente. Puis le toit s'en va. Au-dessus du Moulin-à-Mots, haut comme trois cents pommes, Brouillon regarde ses pattes. « J'ai fait une faute », dit-il, et toutes les feuilles du séchoir s'envolent. « Ne bouge plus, dit Rature. On a le carnet. »",
  but: "Répare les trois bêtises, chacune avec son remède.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "En reculant, il a marché sur <code>conseils.txt</code>, qui ne veut plus rien dire. Personne ne l'avait encore choisi pour une photo : le mal n'est fait que sur le bureau.",
      demande: "Comment lui rendre son texte d'avant ?",
      choix: [
        { t: "git add conseils.txt", non: "Tu mets la bêtise sur la prochaine photo." },
        { t: "git restore conseils.txt", oui: true },
        { t: "git revert conseils.txt", non: "<code>revert</code> annule une photo entière. Ce fichier n'est pas une photo." },
        { t: "git restore --staged conseils.txt", non: "Il n'est pas dans la sélection. Et le texte resterait écrasé." }
      ],
      montre: ["@"],
      preuve: { lang: "bash", sortie: "ne pas plier", dans: ["carnet", "page conseils.txt \"ne pas plier\"", "photo \"Les conseils\"", "page conseils.txt \"npa le  r pi\"", "{", "@", "} > /dev/null", "cat conseils.txt"] },
      indices: [
        "Rien n'a été ajouté, rien n'a été photographié.",
        "On veut la gomme, pas le tampon « annulé ».",
        "En anglais, « remettre en état »."
      ],
      reussite: "Le texte revient. Et ce qu'il y avait à la place est perdu pour de bon : c'est une vraie gomme. Avant de s'en servir, on regarde ce qu'on efface.",
      trouve: "Pas encore ajouté : <code>git restore</code> et le nom. Ce qu'on gomme est perdu."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dans la panique, Tison a voulu aider. Il a tout choisi, y compris sa liste de courses. Elle est prête à partir sur la photo, entre deux griffes.",
      demande: "Sors <code>courses.txt</code> de la sélection, sans toucher à ce qu'il contient.",
      reponses: ["git restore --staged courses.txt", "git reset courses.txt", "git reset HEAD courses.txt"],
      faux: [
        { t: "git restore courses.txt", non: "C'est la gomme : elle travaille sur le bureau. Il faut viser la sélection." },
        { t: "git rm courses.txt", non: "Tu veux supprimer la liste elle-même. Tison pousse un cri." },
        { t: "git revert courses.txt", non: "Aucune photo n'a été prise. Il n'y a rien à annuler." },
        { t: "git add --staged courses.txt", non: "Il y est déjà, justement." }
      ],
      preuve: { lang: "bash", sortie: "?? courses.txt\nsalade", dans: ["carnet", "page dragon.txt \"taille : 3\"", "photo \"Le dragon\"", "page courses.txt \"salade\"", "git add courses.txt", "{", "@", "} > /dev/null", "git status --short", "cat courses.txt"] },
      indices: [
        "La même commande que pour la gomme.",
        "Avec une option : « ce qui est en scène ».",
        "L'option, puis le nom du fichier."
      ],
      reussite: "La liste ressort de la sélection, intacte. « Il fallait surtout de la salade », dit Tison, qui n'a aucun sens des priorités.",
      trouve: "Ajouté par erreur : l'option <code>--staged</code>. Le contenu ne bouge pas."
    },
    {
      type: "toucher",
      recit: "Reste le plus gros. Brouillon a tout fait dans les règles : il a écrit 300, il l'a choisi, il a pris la photo, et il a signé. La bêtise est dans l'histoire. <code>git revert</code> sait faire cela.",
      demande: "Il y a trois photos. Combien après un <code>git revert</code> ?",
      montre: ["f9cd723 Ajout des moustaches", "55bce42 Taille : 300", "63378fb Brouillon, en plein jour"],
      choix: [
        { t: "Deux : la mauvaise est arrachée", non: "On n'arrache rien. D'autres ont peut-être déjà ce carnet." },
        { t: "Trois : la mauvaise est remplacée", non: "Une photo collée ne change plus. On travaille par-dessus." },
        { t: "Quatre : une nouvelle, qui fait exactement l'inverse", oui: true }
      ],
      preuve: { lang: "bash", avant: ["carnet", "page dragon.txt \"nom : Brouillon\" \"taille : 3\" \"ailes : 2\" \"queue : 1\" \"griffes : 12\" \"yeux : ronds\"", "photo \"Brouillon, en plein jour\"", "page dragon.txt \"nom : Brouillon\" \"taille : 300\" \"ailes : 2\" \"queue : 1\" \"griffes : 12\" \"yeux : ronds\"", "photo \"Taille : 300\"", "echo \"moustaches : 6\" >> dragon.txt", "photo \"Ajout des moustaches\""], ecran: ["git log --oneline"], dans: ["git revert 55bce42 > /dev/null", "git rev-list --count HEAD"], sortie: "4" },
      indices: [
        "On ne réécrit pas l'histoire : on la continue.",
        "Comme dans un livre de comptes : une ligne « annule l'opération précédente ».",
        "On garde donc la bêtise, et sa réparation."
      ],
      reussite: "« On garde même la faute ? » demande Brouillon, de très haut. « Surtout la faute, dit Rature. Et la preuve qu'on a su la réparer. »",
      trouve: "Déjà photographié : on n'efface pas, on ajoute une photo qui fait l'inverse."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une poutre craque. Il a pris une seconde photo depuis, pour les moustaches, et il y tient. Il ne faut défaire que la taille.",
      demande: "Annule la photo « Taille : 300 », et elle seule, sans effacer l'histoire.",
      montre: ["f9cd723 Ajout des moustaches", "55bce42 Taille : 300", "63378fb Brouillon, en plein jour"],
      reponses: ["git revert 55bce42", "git revert HEAD~1", "git revert --no-edit 55bce42", "git revert --no-edit HEAD~1"],
      faux: [
        { t: "git revert HEAD", non: "<code>HEAD</code>, ce sont les moustaches ! Il les protège à deux pattes." },
        { t: "git reset --hard HEAD~1", non: "Celui-là arrache la dernière page du carnet. La bêtise, elle, resterait." },
        { t: "git restore dragon.txt", non: "Trop tard pour la gomme : c'est déjà photographié." },
        { t: "git revert f9cd723", non: "C'est le numéro des moustaches. Descends d'une ligne." }
      ],
      preuve: { lang: "bash", avant: ["carnet", "page dragon.txt \"nom : Brouillon\" \"taille : 3\" \"ailes : 2\" \"queue : 1\" \"griffes : 12\" \"yeux : ronds\"", "photo \"Brouillon, en plein jour\"", "page dragon.txt \"nom : Brouillon\" \"taille : 300\" \"ailes : 2\" \"queue : 1\" \"griffes : 12\" \"yeux : ronds\"", "photo \"Taille : 300\"", "echo \"moustaches : 6\" >> dragon.txt", "photo \"Ajout des moustaches\""], ecran: ["git log --oneline"], dans: ["{", "@", "} > /dev/null", "grep \"taille\\|moustaches\" dragon.txt", "git rev-list --count HEAD"], sortie: "taille : 3\nmoustaches : 6\n4" },
      indices: [
        "La commande de tout à l'heure, puis la photo visée.",
        "On la désigne par son numéro.",
        "C'est celle du milieu."
      ],
      reussite: "Trois cents, deux cents, cent… Il rapetisse en faisant un bruit de soupir, et se pose dans la main de Rature. Trois pommes. Six moustaches."
    }
  ],
  fin: "« Pardon pour le toit », dit Brouillon. Rature regarde le ciel, à l'endroit où il y avait un plafond. Elle ne pense pas au toit. « Si j'avais su, dit-elle, qu'on pouvait annuler sans rien brûler… » Elle s'arrête là. Tison a très envie de demander. Pour une fois, il se retient.",
  acquis: "Tu sais choisir entre gommer, retirer de la sélection, et annuler un commit.",
  suite: "Il reste trois jours, et il pleut dans l'atelier. Brouillon s'ébroue, grimpe sur ce qui reste de charpente, et regarde en bas. Il n'écrit rien. Il ne corrige rien. Il ouvre les ailes, et il attend le vent."
};

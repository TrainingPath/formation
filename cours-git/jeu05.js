/* Leçon 5 — « Un dragon au brouillon », épisode 5 : git log, git show, HEAD et ses parents, visiter le passé et en revenir.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un dragon au brouillon",
  titre: "La tête détachée",
  decor: "atelier-3",
  decorFin: "atelier-nuit",
  avant: "Quelqu'un vient la nuit corriger la page de Brouillon : plus de courage, moins de peur, « vrai : oui ». Sur le bureau, il y a une trace de patte. Il reste six jours.",
  debut: "Rature a eu une idée. La nuit dernière, elle a laissé le carnet ouvert, et la colle à côté. La personne n'a pas pu résister : elle a corrigé, puis elle a pris la photo elle-même. Il y a donc, quelque part dans l'histoire, une photo prise dans le noir.",
  but: "Retrouve la photo de la nuit, et va voir.",
  etapes: [
    {
      type: "toucher",
      recit: "<code>git log --oneline</code> : une ligne par photo. Devant chaque légende, son numéro, un peu barbare.",
      demande: "Laquelle a été prise en premier ?",
      montre: ["eacded4 Ajout des moustaches", "8dab6fe Courage : beaucoup", "7a16e81 Retour de la queue", "ad348e6 Ajout de la seconde aile", "8de50ab Création de Brouillon"],
      choix: [
        { t: "<code>eacded4</code> : elle est tout en haut", non: "Le journal se lit à l'envers : tout en haut, c'est la plus récente." },
        { t: "<code>8de50ab</code> : elle est tout en bas", oui: true },
        { t: "On ne peut pas savoir : les numéros sont dans le désordre", non: "Les numéros n'ont pas d'ordre, c'est vrai. Les lignes, si." }
      ],
      preuve: { lang: "bash", avant: ["carnet", "page dragon.txt \"ailes : 1\"", "photo \"Création de Brouillon\"", "page dragon.txt \"ailes : 2\"", "photo \"Ajout de la seconde aile\"", "page dragon.txt \"ailes : 2\" \"queue : 1\"", "photo \"Retour de la queue\"", "page dragon.txt \"ailes : 2\" \"queue : 1\" \"courage : beaucoup\"", "git add .", "GIT_AUTHOR_DATE=2026-03-06T03:12:00+01:00 git -c user.name=\"(personne)\" -c user.email=\"nuit@moulin.example\" commit -qm \"Courage : beaucoup\"", "page dragon.txt \"ailes : 2\" \"queue : 1\" \"courage : beaucoup\" \"moustaches : 6\"", "photo \"Ajout des moustaches\""], ecran: ["git log --oneline"], dans: ["git log --format=%h | tail -1"], sortie: "8de50ab" },
      indices: [
        "Il commence par la dernière photo.",
        "« Création » donne aussi un bon indice.",
        "Regarde l'autre bout de la liste."
      ],
      reussite: "Cinq photos, et tout un petit dragon qui pousse. Une légende ne vient pas de Rature. « Courage », elle l'aurait écrit avec moins d'assurance.",
      trouve: "Le journal va de la plus récente, en haut, à la plus ancienne, en bas."
    },
    {
      type: "toucher",
      recit: "<code>git show 8dab6fe</code> ouvre cette photo-là : qui, quand, pourquoi, et ce qu'elle a changé.",
      demande: "Que sait-on d'elle ?",
      montre: ["commit 8dab6fec60244447861c5636daaefd31645bdb4f", "Author: (personne) <nuit@moulin.example>", "Date:   Fri Mar 6 03:12:00 2026 +0100", "", "    Courage : beaucoup", "", "@@ -1,2 +1,3 @@", " ailes : 2", " queue : 1", "+courage : beaucoup"],
      choix: [
        { t: "Elle a été prise par Rature, à neuf heures", non: "Regarde la deuxième et la troisième ligne." },
        { t: "Elle retire la queue et les ailes", non: "Sans signe devant, une ligne n'a pas bougé." },
        { t: "Elle a été prise à trois heures du matin, par quelqu'un qui n'a pas voulu signer", oui: true }
      ],
      preuve: { lang: "bash", avant: ["carnet", "page dragon.txt \"ailes : 1\"", "photo \"Création de Brouillon\"", "page dragon.txt \"ailes : 2\"", "photo \"Ajout de la seconde aile\"", "page dragon.txt \"ailes : 2\" \"queue : 1\"", "photo \"Retour de la queue\"", "page dragon.txt \"ailes : 2\" \"queue : 1\" \"courage : beaucoup\"", "git add .", "GIT_AUTHOR_DATE=2026-03-06T03:12:00+01:00 git -c user.name=\"(personne)\" -c user.email=\"nuit@moulin.example\" commit -qm \"Courage : beaucoup\""], ecran: ["git show 8dab6fe | grep -v '^diff\\|^index\\|^---\\|^+++'"] },
      indices: [
        "<em>Author</em> : l'auteur.",
        "<em>Date</em> : le jour, puis l'heure.",
        "03:12, ce n'est pas l'après-midi."
      ],
      reussite: "Trois heures douze. Et pour l'auteur, « personne », entre parenthèses, comme on chuchote. Tison trouve cela très triste. Il ne sait pas pourquoi.",
      trouve: "<code>git show</code> et un numéro : l'auteur, la date, le message, les lignes changées."
    },
    {
      type: "toucher",
      recit: "On n'a pas toujours un numéro sous la main. <code>HEAD</code>, c'est « tu es ici ». <code>HEAD~1</code>, un pas en arrière. <code>HEAD~2</code>, deux.",
      demande: "Tu es sur la photo du haut. Où mène <code>HEAD~2</code> ?",
      montre: ["eacded4 Ajout des moustaches", "8dab6fe Courage : beaucoup", "7a16e81 Retour de la queue", "ad348e6 Ajout de la seconde aile", "8de50ab Création de Brouillon"],
      choix: [
        { t: "Courage : beaucoup", non: "Celle-là n'est qu'à un pas." },
        { t: "Retour de la queue", oui: true },
        { t: "Ajout de la seconde aile", non: "Trois pas. Tu as compté la photo où tu te trouves." }
      ],
      preuve: { lang: "bash", avant: ["carnet", "page dragon.txt \"ailes : 1\"", "photo \"Création de Brouillon\"", "page dragon.txt \"ailes : 2\"", "photo \"Ajout de la seconde aile\"", "page dragon.txt \"ailes : 2\" \"queue : 1\"", "photo \"Retour de la queue\"", "page dragon.txt \"ailes : 2\" \"queue : 1\" \"courage : beaucoup\"", "git add .", "GIT_AUTHOR_DATE=2026-03-06T03:12:00+01:00 git -c user.name=\"(personne)\" -c user.email=\"nuit@moulin.example\" commit -qm \"Courage : beaucoup\"", "page dragon.txt \"ailes : 2\" \"queue : 1\" \"courage : beaucoup\" \"moustaches : 6\"", "photo \"Ajout des moustaches\""], ecran: ["git log --oneline"], dans: ["git log -1 --format=%s HEAD~2"] },
      indices: [
        "Tu es sur les moustaches.",
        "Un pas en arrière : la photo de la nuit.",
        "Encore un."
      ],
      reussite: "Un pas, deux pas. La photo de la nuit n'est qu'à un pas d'ici. Rature prend la lampe, au cas où il ferait vraiment noir, là-bas.",
      trouve: "<code>HEAD</code> : ici. <code>HEAD~1</code> : la photo d'avant."
    },
    {
      type: "toucher",
      recit: "<code>git checkout 8dab6fe</code> : tout l'atelier se défait et se refait comme cette nuit-là. Et le carnet affiche deux mots inquiétants. Tison se tient la tête à deux pattes.",
      demande: "<em>HEAD detached</em> : faut-il s'affoler ?",
      montre: ["HEAD is now at 8dab6fe Courage : beaucoup", "HEAD detached at 8dab6fe", "nothing to commit, working tree clean"],
      choix: [
        { t: "Oui : tout ce qui est venu après est effacé", non: "Rien n'est effacé. On regarde une vieille photo, les autres sont toujours collées." },
        { t: "Oui : il faut la recoller", non: "Tison vérifie quand même. Elle tient." },
        { t: "Non : on visite une vieille photo, et le présent nous attend", oui: true }
      ],
      preuve: { lang: "bash", options: { tout: true }, avant: ["carnet", "page dragon.txt \"ailes : 1\"", "photo \"Création de Brouillon\"", "page dragon.txt \"ailes : 2\"", "photo \"Ajout de la seconde aile\"", "page dragon.txt \"ailes : 2\" \"queue : 1\"", "photo \"Retour de la queue\"", "page dragon.txt \"ailes : 2\" \"queue : 1\" \"courage : beaucoup\"", "git add .", "GIT_AUTHOR_DATE=2026-03-06T03:12:00+01:00 git -c user.name=\"(personne)\" -c user.email=\"nuit@moulin.example\" commit -qm \"Courage : beaucoup\"", "page dragon.txt \"ailes : 2\" \"queue : 1\" \"courage : beaucoup\" \"moustaches : 6\"", "photo \"Ajout des moustaches\""], ecran: ["git checkout 8dab6fe", "git status"] },
      indices: [
        "On a changé d'endroit dans l'histoire, pas d'histoire.",
        "<code>HEAD</code>, c'est « tu es ici ».",
        "On n'est plus au bout de la ligne, c'est tout."
      ],
      reussite: "Pas de panique : on est en visite. Il fait nuit. Une bougie est allumée. Sur le bureau, quelqu'un a tiré le carnet jusqu'à l'encrier.",
      trouve: "Tête détachée : on visite le passé, sans rien casser."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il est debout sur une pile de livres, une plume plus longue que lui entre les dents. Il écrit. Il relit. Il efface. Il recommence. Vous n'osez plus respirer. Il ne faut pas rester.",
      demande: "Reviens au présent, au bout de la branche <code>master</code>.",
      reponses: ["git checkout master", "git switch master", "git checkout -", "git switch -"],
      faux: [
        { t: "git checkout HEAD", non: "<code>HEAD</code>, c'est ici, et ici, c'est la nuit. Donne le nom de la branche." },
        { t: "git log master", non: "Tu lis le journal du présent, sans quitter le passé." },
        { t: "git checkout HEAD~1", non: "Tu recules encore d'un pas. Le présent est de l'autre côté." }
      ],
      preuve: { lang: "bash", sortie: "master\nmoustaches : 6", dans: ["carnet", "page dragon.txt \"ailes : 1\"", "photo \"Création de Brouillon\"", "page dragon.txt \"courage : beaucoup\"", "photo \"Courage : beaucoup\"", "page dragon.txt \"moustaches : 6\"", "photo \"Ajout des moustaches\"", "git checkout -q HEAD~1", "{", "@", "} > /dev/null 2>&1", "git branch --show-current", "cat dragon.txt"] },
      indices: [
        "La même commande que pour l'aller.",
        "Au lieu d'un numéro, le nom de la branche.",
        "Ce nom est dans la question."
      ],
      reussite: "Il fait jour. Personne ne parle. Brouillon regarde ses pattes, posément, l'une après l'autre. Elles sont bleues jusqu'au coude."
    }
  ],
  fin: "« Je voulais juste… barre ça. Les vrais dragons ont du courage. Je me suis dit qu'en l'écrivant… » Il renifle. Une goutte d'encre roule, et un mot s'efface sur son ventre. « Je ne suis pas un vrai, dit-il. Je suis un brouillon. C'est même mon nom. »",
  acquis: "Tu sais lire l'histoire, ouvrir une photo, visiter le passé et en revenir.",
  suite: "Le lendemain, sa page n'est plus sur le bureau. Rature interroge le carnet. « Rien à signaler », répond-il. Tout est en ordre, tout est photographié. « Alors tout va bien », dit Tison. Mais l'encrier est vide, et la fenêtre est ouverte."
};

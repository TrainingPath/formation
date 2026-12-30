/* Leçon 10 — « Un dragon au brouillon », épisode 10 et dernier : le dépôt distant, push, et clone quand tout a brûlé.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un dragon au brouillon",
  titre: "Au propre et au brouillon",
  decor: "moulin-matin",
  decorFin: "moulin-fin",
  avant: "Brouillon a du feu bleu, qui ne brûle rien. Maître Net est à la porte, avec une allumette et le mot qui désécrit, celui que Rature avait laissé traîner dans une vieille photo.",
  debut: "Revenons une heure en arrière. L'homme blanc est encore sur la route. Très haut au-dessus du moulin passe la Nuée, un grand nuage qui garde ce qu'on lui confie. « Un seul carnet, a dit Rature en regardant le toit, c'est presque pas de carnet du tout. »",
  but: "Mets l'histoire de Brouillon à l'abri, avant qu'on ne frappe à la porte.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Il faut d'abord dire au carnet où se trouve la Nuée. On lui donne un surnom, pour ne pas répéter l'adresse à chaque fois. L'usage veut que ce soit <em>origin</em>.",
      demande: "Comment relier le carnet à la Nuée ?",
      choix: [
        { t: "git push https://nuee.example/brouillon.git origin", non: "Tu envoies déjà. Il faut d'abord enregistrer l'adresse." },
        { t: "git remote add origin https://nuee.example/brouillon.git", oui: true },
        { t: "git add remote origin https://nuee.example/brouillon.git", non: "<code>git add</code> choisit des fichiers. Ici, c'est <code>remote</code> qui commande." },
        { t: "git remote origin https://nuee.example/brouillon.git", non: "Que faire de cette adresse ? Il manque le verbe : ajouter." }
      ],
      montre: ["@"],
      preuve: { lang: "bash", sortie: "origin https://nuee.example/brouillon.git", dans: ["carnet", "{", "@", "} > /dev/null", "echo \"$(git remote) $(git remote get-url origin)\""] },
      indices: [
        "Distant, en anglais.",
        "On <em>ajoute</em> un distant.",
        "Le surnom, puis l'adresse."
      ],
      reussite: "Un fil très fin monte du carnet jusqu'au nuage. On dirait une ficelle de cerf-volant. Brouillon la pince, pour l'entendre vibrer.",
      trouve: "<code>git remote add origin</code> et l'adresse : on enregistre le dépôt distant."
    },
    {
      type: "toucher", code: true,
      recit: "La ficelle est nouée, mais rien n'est encore monté. La toute première fois, il faut dire quoi envoyer, et où, et lui demander de s'en souvenir.",
      demande: "Quelle commande envoie toute l'histoire de <code>master</code> ?",
      choix: [
        { t: "git push -u origin master", oui: true },
        { t: "git push", non: "Tout court, ce sera pour les fois suivantes. Là, il ne sait pas encore où aller." },
        { t: "git pull origin master", non: "Dans l'autre sens : tu demandes à la Nuée ce qu'elle n'a pas encore." },
        { t: "git commit -u origin master", non: "Une photo reste ici. On veut qu'elle s'envole." }
      ],
      montre: ["@"],
      preuve: { lang: "bash", sortie: "4", dans: ["git init -q --bare nuee.git; mkdir atelier; cd atelier; carnet", "git remote add origin ../nuee.git", "for m in Un Deux Trois Quatre; do page dragon.txt \"$m\"; photo \"$m\"; done", "{", "@", "} > /dev/null 2>&1", "git -C ../nuee.git rev-list --count master"] },
      indices: [
        "Pousser, vers le haut.",
        "Le surnom de la Nuée, puis la branche.",
        "<code>-u</code> : « souviens-t'en pour la prochaine fois »."
      ],
      reussite: "Les photos montent le long de la ficelle, l'une derrière l'autre, avec leurs légendes, leurs fautes, et leurs réparations. La dernière est à peine sèche. On frappe.",
      trouve: "<code>git push -u origin master</code> la première fois ; ensuite, <code>git push</code>."
    },
    {
      type: "toucher",
      recit: "Maître Net prononce le mot, et craque l'allumette. Le carnet s'ouvre, noircit, et n'est plus là. Brouillon se défait, ligne après ligne. « Barre… » dit-il. Et il n'y a plus que des cendres.",
      demande: "Que reste-t-il, dans la Nuée ?",
      montre: ["rm -rf brouillon"],
      choix: [
        { t: "Seulement la dernière photo", non: "On a poussé la branche entière, pas une image." },
        { t: "Rien : le carnet de l'atelier était l'original", non: "Il n'y a pas d'original. Chaque copie contient tout." },
        { t: "Tout ce qu'on y a poussé : chaque photo, depuis la première", oui: true }
      ],
      preuve: { lang: "bash", sortie: "4", dans: ["git init -q --bare nuee.git; mkdir brouillon; cd brouillon; carnet", "for m in Un Deux Trois Quatre; do page dragon.txt \"$m\"; photo \"$m\"; done", "git push -q ../nuee.git master; cd ..", "@", "git -C nuee.git rev-list --count master"] },
      indices: [
        "Une histoire Git ne vit pas à un seul endroit.",
        "Toutes les photos sont montées.",
        "Le feu n'a brûlé que l'atelier."
      ],
      reussite: "Rature n'a pas un geste. Elle ne crie pas. Elle lève les yeux. Maître Net aussi. Très haut, dans le nuage, il y a une petite lumière bleue.",
      trouve: "Chaque copie d'un dépôt contient toute l'histoire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il n'y a plus de carnet, plus de page, plus de dossier. Il ne reste qu'une adresse. C'est toi qui la connais.",
      demande: "Fais redescendre toute l'histoire de <code>https://nuee.example/brouillon.git</code>.",
      reponses: ["git clone https://nuee.example/brouillon.git"],
      faux: [
        { t: "git pull", non: "Il faudrait un carnet pour recevoir. Il n'y en a plus." },
        { t: "git init", non: "Un carnet neuf, et vide. Ce n'est pas lui." },
        { t: "git push https://nuee.example/brouillon.git", non: "Tu enverrais les cendres. C'est dans l'autre sens." },
        { t: "git copy https://nuee.example/brouillon.git", non: "L'idée est là. Le mot anglais, c'est celui qu'on dit d'un être vivant qu'on refait à l'identique." }
      ],
      preuve: { lang: "bash", affiche: true, sortie: "nom : Brouillon\nailes : 2\nfeu : bleu", dans: ["git init -q --bare nuee.git; git config --global \"url.$PWD/nuee.git.insteadOf\" https://nuee.example/brouillon.git; mkdir atelier; cd atelier; carnet", "page dragon.txt \"nom : Brouillon\" \"ailes : 1\"", "photo \"Un\"", "page dragon.txt \"nom : Brouillon\" \"ailes : 2\" \"feu : bleu\"", "photo \"Deux\"", "git push -q ../nuee.git master; cd ..; rm -rf atelier", "{", "@", "} > /dev/null 2>&1", "[ \"$(git -C brouillon rev-list --count HEAD)\" = 2 ]", "cat brouillon/dragon.txt"] },
      indices: [
        "Un seul mot après <code>git</code>, puis l'adresse.",
        "Il crée le dossier, et rapporte tout.",
        "En français, on dit presque pareil : cloner."
      ],
      reussite: "La ficelle se tend. Une page redescend, puis deux, puis toutes. Un craquement. Une aile, une autre. Une flamme bleue. « …rien, dit Brouillon. J'allais dire : barre rien. »"
    }
  ],
  fin: "Maître Net regarde ses gants. Il en ôte un : dessous, des lignes d'encre. « Lui, dit Rature tout bas, je l'ai fini. Mis au propre. Et j'ai brûlé tout ce qu'il y avait avant. » Elle lui tend un carnet neuf. Il hésite. Puis il écrit, un peu de travers : <code>git init</code>.",
  acquis: "Tu as fini le cours : une histoire, des branches, des étiquettes, et tout cela à l'abri.",
  suite: "Le livre est fini. Au Moulin-à-Mots, quarante-huit dragons ont chacun leur carnet, plein de ratures. Maître Net passe le mardi. Il a déjà fait trois fautes. Il en est très fier : il les a gardées."
};

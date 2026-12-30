/* Leçon 1 — « La Tour des choses perdues », épisode 1 : client et serveur, une adresse, un serveur sans mémoire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Une fente dans le mur",
  decor: "tour-24",
  decorFin: "fente",
  serveur: {
    hote: "tour.valbraise.example",
    tables: { objets: [
      { id: 5, quoi: "un parapluie vert", lieu: "sous l'étal du poissonnier", trouve: true },
      { id: 6, quoi: "une couverture rouge", lieu: "la colline aux chèvres", trouve: true }
    ] }
  },
  debut: "Au bout de la jetée, une tour. Pas de porte, pas de fenêtre. Une fente, à hauteur des yeux. Depuis cent ans, à Valbraise, quand on a perdu quelque chose, on y glisse une lettre, et une réponse ressort. Tison a perdu sa couverture. Il colle son œil à la fente. « Y a quelqu'un ? »",
  but: "Retrouve la couverture de Tison.",
  etapes: [
    {
      type: "toucher",
      recit: "Rien. Tison attend une heure, puis deux. Un vieux facteur passe, en poussant son vélo. « Elle ne parle jamais la première, dit-il. En cinquante ans, je ne l'ai jamais entendue commencer. »",
      demande: "Que faut-il faire ?",
      choix: [
        { t: "Attendre encore : elle finira bien par dire quelque chose", non: "Elle attend, elle aussi. Vous pourriez rester face à face pendant cent ans." },
        { t: "Lui envoyer une demande", oui: true },
        { t: "Frapper plus fort", non: "Tison s'est fait mal à la patte, et la tour n'a rien entendu." }
      ],
      indices: [
        "Qui commence toujours la conversation ?",
        "Celui qui a besoin de quelque chose.",
        "Le client demande. Le serveur répond."
      ],
      reussite: "« C'est toujours le client qui commence, dit le facteur. Elle, elle sert. » Il sort de sa poche une vieille carte, et la tend à Tison. Au dos, une adresse.",
      trouve: "Le client envoie une requête, le serveur rend une réponse. Jamais l'inverse."
    },
    {
      type: "toucher",
      recit: "« Une adresse, c'est comme une enveloppe, dit le facteur. La façon de voyager, le nom de la tour, et ce qu'on y cherche. » Tison essaie de la manger. On la lui reprend.",
      demande: "Quel morceau dit <em>ce qu'on cherche</em> ?",
      montre: ["https://tour.valbraise.example/objets/6"],
      preuve: { lang: "http", voir: "codes", sortie: "200", dans: ["GET @"] },
      choix: [
        { t: "<code>https</code>", non: "C'est la façon de voyager : le schéma. À l'abri des regards, avec son « s »." },
        { t: "<code>tour.valbraise.example</code>", non: "C'est l'hôte : le nom de la tour. Reste à dire ce qu'on lui veut." },
        { t: "<code>/objets/6</code>", oui: true }
      ],
      indices: [
        "Lis de gauche à droite : comment, où, quoi.",
        "On a déjà dit comment, puis où.",
        "La fin, à partir de la barre toute seule."
      ],
      reussite: "Le chemin. Dans la tour, il mène aux objets, puis au sixième. « C'est ma couverture ! dit Tison. Comment elle a su que c'était la six ? »",
      trouve: "L'adresse de la tour : <code>https://tour.valbraise.example</code>. Ensuite vient le chemin, qui dit quoi."
    },
    {
      type: "toucher",
      recit: "Une réponse ressort : une couverture rouge, sur la colline aux chèvres ! Tison, ravi, griffonne aussitôt un second mot. « <em>Et elle est grande comment ?</em> » Il le pousse dans la fente.",
      demande: "Que va faire la tour ?",
      choix: [
        { t: "Dire la taille de la couverture : ils viennent d'en parler", non: "Vous, oui. Elle, non : dès qu'une réponse est sortie, elle a tout oublié." },
        { t: "Ne rien y comprendre : elle ne sait plus de quoi il s'agit", oui: true },
        { t: "Attendre la suite de la phrase", non: "Elle n'attend jamais de suite. Une lettre, une réponse, et c'est fini." }
      ],
      indices: [
        "Que reste-t-il de la première lettre ?",
        "Rien. Elle n'a aucun souvenir.",
        "Chaque lettre arrive comme si c'était la toute première."
      ],
      reussite: "« Elle ? Qui, elle ? » semble dire le papier. Le facteur hausse les épaules. « Cinquante ans que je viens tous les jours. Pour elle, c'est toujours la première fois. »",
      trouve: "Le serveur est sans mémoire (<em>stateless</em>) : chaque requête doit contenir tout ce qu'il faut."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il se met à pleuvoir. Le facteur cherche son parapluie, un vert, perdu depuis mardi. « Je n'ai jamais osé demander pour moi », avoue-t-il. Au registre, c'est l'objet numéro 5.",
      demande: "Écris la demande entière : la méthode qui lit, une espace, puis l'adresse complète.",
      reponses: ["GET https://tour.valbraise.example/objets/5"],
      faux: [
        { t: "https://tour.valbraise.example/objets/5", non: "C'est une adresse. Que faut-il y faire ? Il manque le mot qui lit, devant." },
        { t: "GET /objets/5", non: "À quelle tour ? L'adresse complète commence par la façon de voyager, puis le nom." },
        { t: "GET https://tour.valbraise.example/objets/6", non: "Ça, c'est la couverture de Tison. Il est déjà dedans." },
        { t: "GET https://tour.valbraise.example/objets", non: "Tous les objets perdus depuis cent ans ? Il y en aurait pour la nuit." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "La méthode qui veut dire « donne-moi » a trois lettres, en majuscules.",
        "L'adresse de la tour est dans ton carnet.",
        "Puis le chemin : les objets, une barre, le bon numéro."
      ],
      reussite: "« Sous l'étal du poissonnier ! » Il part en courant, sous la pluie, à soixante-dix ans. Tison le regarde filer, bien au sec dans sa couverture."
    }
  ],
  fin: "Tu gardes la réponse à la main. Le papier est tiède. « C'est une machine, là-dedans », dit Tison, sûr de lui. Tu regardes la fente. Une machine, ça écrit vite, ça ne se trompe pas, ça ne dort pas. Mais ça ne souffle pas sur l'encre pour la faire sécher.",
  acquis: "Tu sais qui commence, comment se lit une adresse, et pourquoi chaque demande doit tout contenir.",
  suite: "Le lendemain, une annonce est clouée sur la jetée. « <em>On cherche quelqu'un pour porter les lettres. S'adresser à Maître Cachet.</em> » Quatre mille huit cents par jour. Tu prends la sacoche. Et tu t'aperçois vite que personne, jamais, ne lit le haut des réponses."
};

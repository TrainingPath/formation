/* Leçon 2 — « Cap sur nulle part », épisode 2 : les routes, GET et POST, les paramètres, le 404.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "Un poulpe à la barre",
  decor: "cap-poulpe",
  decorFin: "cap-affiche",
  avant: "Un navire qui parle, une dragonne de bois qui craque, et aucun souvenir d'y être monté. Une voile blanche vous suit.",
  debut: "Le timonier est un poulpe, et il s'appelle Bâbord. Il tient la barre avec quatre bras, la liste des adresses avec les quatre autres. La liste est blanche. « Il est nouveau, dit <em>L'Éloquente</em>. Nous sommes tous nouveaux. » <em>Crac.</em> Il reste un biscuit et demi. Tison regarde la moitié.",
  but: "Écris des adresses, et trouve à manger.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Pour s'entraîner, Bâbord a écrit deux lignes. Même adresse, deux gestes : on peut venir <em>voir</em>, ou venir <em>déposer</em> quelque chose. « Ça change tout », dit-il, très grave.",
      demande: "On tape <code>/port-tartine</code> dans un navigateur. Que répond-il ?",
      montre: ["// routes/web.php", "Route::post('/port-tartine', function () {", "    return 'Une ancre de plus !';", "});", "Route::get('/port-tartine', function () {", "    return 'On ne fait que regarder.';", "});"],
      reponses: ["On ne fait que regarder."],
      faux: [
        { t: "Une ancre de plus !", non: "Celle-là attend un <code>POST</code> : un formulaire qu'on envoie. Taper une adresse, c'est un autre geste." },
        { t: "404", non: "L'adresse est bien dans la liste. Deux fois, même." }
      ],
      preuve: { lang: "laravel", dans: ["@", "// console", "visiter('GET /port-tartine');"] },
      indices: [
        "Taper une adresse, c'est demander à <em>voir</em>.",
        "Voir, sans rien changer : le geste s'appelle <code>GET</code>.",
        "Cherche la ligne qui commence par <code>Route::get</code>."
      ],
      reussite: "Le poulpe est content. Un curieux ne doit jamais changer quoi que ce soit : on peut revenir dix fois, le port est toujours là. Pour changer les choses, il faut l'autre geste, exprès.",
      trouve: "<code>Route::get</code> : on lit. <code>Route::post</code> : on envoie, et quelque chose change. Une même adresse peut avoir les deux."
    },
    {
      type: "ecrire",
      recit: "Tison attrape la liste, et il crie, pour rire : « Et si on demandait… nulle part ? » Le poulpe cherche. Il cherche avec tous ses bras. Il est devenu très pâle. « Ce n'est pas dans la liste », dit-il.",
      demande: "On demande <code>GET /nulle-part</code>. Quel code le navire répond-il ?",
      montre: ["// routes/web.php", "Route::get('/port-tartine', function () {", "    return 'On ne fait que regarder.';", "});"],
      reponses: ["404"],
      faux: [
        { t: "500", non: "Rien n'est cassé. L'adresse n'est pas dans la liste, voilà tout." },
        { t: "200", non: "200, c'est « tout va bien, voici la page ». Mais il n'y a pas de page." },
        { t: "403", non: "« Interdit » ? Ce serait avouer qu'il y a quelque chose là-bas." }
      ],
      preuve: { lang: "laravel", dans: ["@", "// console", "visiter('GET /nulle-part');"], sortie: "404" },
      indices: [
        "Aucune ligne ne correspond à cette adresse.",
        "C'est le code le plus connu du web.",
        "Quatre cent… et quelque chose. « Introuvable »."
      ],
      reussite: "404, introuvable. Ce n'est pas une panne : c'est la réponse juste. Le poulpe respire. <em>L'Éloquente</em> aussi. « Voilà, dit-elle. Il n'y a rien du tout à cette adresse. » <em>Crac.</em>",
      trouve: "Une adresse absente de la liste : 404. Ce n'est pas un bug, c'est la bonne réponse."
    },
    {
      type: "toucher", code: true,
      recit: "Quarante îles sur la route, et le poulpe n'a que huit bras. On ne va pas écrire quarante lignes. Dans une adresse, on peut laisser un trou, et recevoir ce que le visiteur y a mis.",
      demande: "Laquelle marche pour <em>toutes</em> les îles, et connaît leur nom ?",
      montre: ["// routes/web.php", "Route::get(@, function (string $nom) {", "    return 'Cap sur ' . $nom;", "});"],
      choix: [
        { t: "'/ile/nom'", non: "Une seule île, qui s'appelle « nom ». Elle doit se sentir bien seule." },
        { t: "'/ile/{nom}'", oui: true },
        { t: "'/ile/$nom'", non: "Avec des apostrophes, le dollar n'est qu'un dessin de dollar. Les trous ont une autre forme." },
        { t: "'/{nom}'", non: "Il manque un morceau de l'adresse : on demande <code>/ile/sardine</code>, pas <code>/sardine</code>." }
      ],
      preuve: { lang: "laravel", dans: ["@", "// console", "visiter('GET /ile/sardine', 'GET /ile/perdue');"], sortie: "Cap sur sardine\nCap sur perdue" },
      indices: [
        "Le début de l'adresse ne change jamais, la fin toujours.",
        "La partie qui change se met entre deux signes.",
        "Des accolades, avec le nom du paramètre dedans."
      ],
      reussite: "Une ligne, et toutes les îles sont dedans. Bâbord la relit, émerveillé, et range sept bras. À l'horizon, on voit un quai, des toits, et de la fumée de boulangerie.",
      trouve: "<code>{nom}</code> dans l'adresse : ce que le visiteur y met arrive dans le paramètre <code>$nom</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Port-Tartine a quarante quais, et Bâbord n'accoste qu'à une adresse écrite. Il attend, la plume en l'air. Il obéira à la lettre : le geste, l'adresse, la réponse. Le ventre de Tison fait le bruit d'une porte.",
      demande: "Écris la route <code>GET /quai/{numero}</code> : elle reçoit <code>int $numero</code>, et rend « Quai » suivi d'une espace et du numéro.",
      reponses: ["Route::get('/quai/{numero}', function (int $numero) {\n    return 'Quai ' . $numero;\n});", "Route::get('/quai/{numero}', function (int $numero) {\n    return \"Quai $numero\";\n});", "Route::get('/quai/{numero}', function (int $numero) {\n    return \"Quai {$numero}\";\n});", "Route::get('/quai/{numero}', fn (int $numero) => 'Quai ' . $numero);", "Route::get('/quai/{numero}', fn (int $numero) => \"Quai $numero\");", "Route::get('quai/{numero}', function (int $numero) {\n    return 'Quai ' . $numero;\n});"],
      faux: [
        { t: "Route::post('/quai/{numero}', function (int $numero) {\n    return 'Quai ' . $numero;\n});", non: "Avec <code>post</code>, on attend un formulaire. Ici, on vient voir." },
        { t: "Route::get('/quai/numero', function (int $numero) {\n    return 'Quai ' . $numero;\n});", non: "Un seul quai, et il s'appelle « numero ». Le trou a perdu ses accolades." },
        { t: "Route::get('/quai/{numero}', function () {\n    return 'Quai ' . $numero;\n});", non: "Le numéro est dans l'adresse, mais la fonction ne le reçoit pas. Ouvre-lui une place entre les parenthèses." },
        { t: "Route::get('/quai/{numero}', function (int $numero) {\n    'Quai ' . $numero;\n});", non: "Il prépare la réponse, et il la garde pour lui. Il manque le mot qui la <em>rend</em>." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// routes/web.php", "@", "// console", "visiter('GET /quai/7', 'GET /quai/31');"], sortie: "Quai 7\nQuai 31" },
      indices: [
        "Trois morceaux : <code>Route::get(</code> l'adresse, la fonction <code>)</code>.",
        "La fonction reçoit le numéro entre ses parenthèses, et rend un texte avec <code>return</code>.",
        "Le point colle deux textes : <code>'Quai ' . $numero</code>."
      ],
      reussite: "Quai 7. L'ancre tombe. Du pain, de la soupe, du beurre salé ! Et personne ne vous demande de payer. La boulangère remplit ton panier, et elle te fait un clin d'œil."
    }
  ],
  fin: "Sur le quai, tout le monde te salue. Un vieux monsieur enlève son bonnet : « Toujours un plaisir, cap… » Un bras de poulpe se pose sur sa bouche. « Il confond », dit Bâbord. Puis un deuxième bras. Puis cinq. On vous fait repartir très vite, avec beaucoup de pain.",
  acquis: "Tu sais écrire une route : un geste, une adresse, une réponse, et un trou pour ce qui change.",
  suite: "Sur le mur du port, une affiche se décolle : « RECHERCHÉ : CAPITAINE SANS-NOM. Portrait : aucun. » La voile blanche a passé la nuit au quai d'en face. « Il nous faudrait un poste chacun, dit <em>L'Éloquente</em>. Et de l'ordre. Demande à Rabot. Il fait tout ce qu'on lui dit. »"
};

/* Leçon 6 — « Le méchant ne salue pas », épisode 6 : POST, PUT, DELETE, le model binding, 201, 204.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "Relâche",
  decor: "scene-relache",
  decorFin: "scene-rond",
  avant: "La dame de la place 7 garde la place 8 pour quelqu'un. Quelqu'un qui a cinquante ans de retard. Tu n'as pas osé demander son nom.",
  serveur: {
    hote: "belle-mort.example", enveloppe: true, versions: { api: {} },
    tables: { soirs: [{ id: 5, piece: "La Mort du dragon" }], relaches: [{ id: 12, motif: "RELÂCHE", signature: "" }] }
  },
  debut: "Trois coups. Le rideau se lève sur quatre cents fauteuils vides. Pas un spectateur. Vésuve, maquillé, reste la gueule ouverte. Tu cours à la porte. Une affiche, un seul mot : RELÂCHE. Au théâtre, cela veut dire : ce soir, on ne joue pas. Personne, ici, n'a affiché cela.",
  but: "Rouvre le théâtre avant que le dragon ne se démaquille.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Quelqu'un a ajouté une relâche au programme : la numéro 12. Pas de signature. Tant qu'elle y est, les gens repartent. Le programme est ouvert, juste là. Fais disparaître cette ligne-là, et pas une autre.",
      demande: "La requête qui supprime la relâche 12, dans <code>/api/relaches</code>.",
      reponses: ["DELETE /api/relaches/12"],
      faux: [
        { t: "GET /api/relaches/12", non: "Tu la lis très bien. Elle est toujours là. Lire n'efface rien, et c'est heureux." },
        { t: "DELETE /api/relaches", non: "Toutes ? On ne vise pas la pile : on vise la 12." },
        { t: "POST /api/relaches/12/supprimer", non: "Un ordre dans l'adresse… Le verbe existe déjà. Il va devant." },
        { t: "DELETE /api/relaches?id=12", non: "Le numéro est l'identité : il va dans le chemin." }
      ],
      preuve: { lang: "http", codes: "204" },
      indices: [
        "Un verbe HTTP sert exactement à cela.",
        "L'adresse de <em>cette</em> relâche finit par son numéro.",
        "Verbe, espace, adresse. Rien d'autre."
      ],
      reussite: "204 : c'est fait, il n'y a rien à ajouter. Dehors, l'affiche se décolle toute seule d'un coin. Un passant s'arrête. « Tiens. On joue, finalement ? »",
      trouve: "<code>DELETE /api/relaches/12</code> : le verbe dit le geste, l'adresse dit sur quoi."
    },
    {
      type: "toucher", code: true,
      recit: "De l'autre côté du guichet, la méthode qui efface. Tout est fait : il ne reste qu'à répondre. Et il n'y a rien à montrer, puisqu'il n'y a plus rien.",
      demande: "Que rend-on ?",
      montre: ["[HttpDelete(\"{id:int}\")]", "public IActionResult Supprimer(int id)", "{", "    if (!_relaches.Supprimer(id)) return NotFound();", "    return @;", "}"],
      choix: [
        { t: "NoContent()", oui: true },
        { t: "NotFound()", non: "« Introuvable » ? Tu viens de la trouver, et de la jeter." },
        { t: "Ok(\"supprimé\")", non: "Deux cents, et un petit mot. Aimable, mais la maison répond 204 : c'est fait, rien à lire." }
      ],
      preuve: { lang: "dotnet", sortie: "204\n404", dans: ["// Controllers/RelachesController.cs", "public class Relaches { readonly HashSet<int> l = new() { 12 }; public bool Supprimer(int id) => l.Remove(id); }", "[ApiController, Route(\"api/relaches\")]", "public class RelachesController(Relaches _relaches) : ControllerBase", "{", "@", "}", "// services", "builder.Services.AddSingleton<Relaches>();", "// console", "Visiter(\"DELETE /api/relaches/12\", \"DELETE /api/relaches/12\");"] },
      indices: [
        "La suppression a réussi : un code qui commence par 2.",
        "Il n'y a rien à renvoyer dans le corps.",
        "En anglais : « pas de contenu »."
      ],
      reussite: "Supprimée. Et si quelqu'un l'efface une deuxième fois ? 404, déjà partie. « Moi aussi, dit Vésuve, qui commence à se démaquiller, je suis bientôt déjà parti. »",
      trouve: "Supprimé, ou modifié : <code>NoContent()</code>, 204. Déjà absent : <code>NotFound()</code>, 404."
    },
    {
      type: "toucher", code: true,
      recit: "Le programme n'a plus rien pour ce soir. Il faut y <em>inscrire</em> la représentation. La caisse envoie le JSON, le guichet le reçoit tout rangé dans <code>nouveau</code>. Et l'on répond comme on doit : créé, et voici où.",
      demande: "Quelle réponse donne l'adresse de ce qu'on vient de créer ?",
      montre: ["[HttpPost]", "public ActionResult<Soir> Creer(Soir nouveau)", "{", "    _soirs.Ajouter(nouveau);", "    return @;", "}"],
      choix: [
        { t: "Ok(nouveau)", non: "200 : « tout va bien ». Mais créé où ? La caisse voudrait l'adresse." },
        { t: "CreatedAtAction(nameof(ParId), new { id = nouveau.Id }, nouveau)", oui: true },
        { t: "NoContent()", non: "« C'est fait. » Et quel numéro lui as-tu donné ? Mystère. La caisse soupire." }
      ],
      preuve: { lang: "dotnet", sortie: "201 /api/Soirs/6 {\"id\":6,\"piece\":\"La Mort du dragon\"}", dans: ["// Controllers/SoirsController.cs", "public class Soir { public int Id { get; set; } public string Piece { get; set; } = \"\"; }", "public class Soirs { int n = 6; public List<Soir> L = new(); public void Ajouter(Soir s) { s.Id = n++; L.Add(s); } }", "[ApiController, Route(\"api/[controller]\")]", "public class SoirsController(Soirs _soirs) : ControllerBase", "{", "[HttpGet(\"{id:int}\")] public ActionResult<Soir> ParId(int id) => _soirs.L.First(s => s.Id == id);", "@", "}", "// services", "builder.Services.AddSingleton<Soirs>();", "// console", "Visiter(\"POST /api/soirs {\\\"piece\\\":\\\"La Mort du dragon\\\"}\");"] },
      indices: [
        "Le code attendu est 201 : « créé ».",
        "Il s'accompagne de l'adresse de la nouvelle chose.",
        "La seule réponse qui nomme la méthode capable de la relire."
      ],
      reussite: "201, soir numéro 6, et son adresse. Sur la porte, l'affiche s'est changée toute seule : « LA MORT DU DRAGON, ce soir. » Les passants font demi-tour. Vésuve se remaquille en jurant.",
      trouve: "<code>CreatedAtAction(nameof(ParId), new { id = … }, objet)</code> : 201, l'adresse, et l'objet créé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dans la précipitation, la caisse a écrit : « La <em>Mode</em> du dragon ». Des gens demandent où est le défilé. Il faut corriger le titre du soir 6. Le corps de la requête porte la version corrigée, dans <code>modifie</code>.",
      demande: "En deux lignes : recopie <code>Piece</code> de <code>modifie</code> dans <code>soir</code>, puis réponds 204.",
      montre: ["[HttpPut(\"{id:int}\")]", "public IActionResult Modifier(int id, Soir modifie)", "{", "    var soir = _soirs.ParId(id);", "    if (soir == null) return NotFound();", "    @", "}"],
      reponses: ["soir.Piece = modifie.Piece;\nreturn NoContent();"],
      faux: [
        { t: "modifie.Piece = soir.Piece;\nreturn NoContent();", non: "À l'envers ! Tu viens de recopier la faute dans la correction." },
        { t: "soir = modifie;\nreturn NoContent();", non: "Tu ne fais que changer d'étiquette. Celui qui est rangé au Magasin garde sa « Mode »." },
        { t: "soir.Piece = modifie.Piece;", non: "Le titre est juste, et le visiteur attend toujours une réponse. Elle est obligatoire." },
        { t: "soir.Piece = modifie.Piece;\nreturn NotFound();", non: "« Introuvable » ? Tu viens de le corriger." }
      ],
      preuve: { lang: "dotnet", sortie: "204\n200 {\"id\":6,\"piece\":\"La Mort du dragon\"}\n404", dans: ["// Controllers/SoirsController.cs", "public class Soir { public int Id { get; set; } public string Piece { get; set; } = \"\"; }", "public class Soirs { readonly List<Soir> l = new() { new() { Id = 6, Piece = \"La Mode du dragon\" } }; public Soir? ParId(int id) => l.FirstOrDefault(s => s.Id == id); }", "[ApiController, Route(\"api/soirs\")]", "public class SoirsController(Soirs _soirs) : ControllerBase", "{", "[HttpGet(\"{id:int}\")] public ActionResult<Soir> Un(int id) => _soirs.ParId(id)!;", "@", "}", "// services", "builder.Services.AddSingleton<Soirs>();", "// console", "Visiter(\"PUT /api/soirs/6 {\\\"piece\\\":\\\"La Mort du dragon\\\"}\", \"GET /api/soirs/6\", \"PUT /api/soirs/77 {\\\"piece\\\":\\\"x\\\"}\");"] },
      indices: [
        "<code>soir</code> est celui du Magasin ; <code>modifie</code>, celui qui vient d'arriver.",
        "Une affectation : à gauche, ce qu'on corrige.",
        "Puis <code>return</code>, et la réponse sans contenu."
      ],
      reussite: "Quatre cents personnes, essoufflées, un peu déçues pour le défilé. Le rideau se lève avec onze minutes de retard. Vésuve meurt mieux que jamais, par pure contrariété."
    }
  ],
  fin: "Après le spectacle, tu retournes voir l'affiche. La colle est encore fraîche. Et sur le pavé, juste dessous, il y a un rond d'eau. Bien net, large comme une assiette. « Un tabouret ? » dit Tison. « Un seau », dis-tu.",
  acquis: "Tu sais créer, modifier et supprimer par une API, et répondre 201, 204 ou 404.",
  suite: "« Évidemment, un seau, dit Siphon, qui passait. Un seau de <em>colle</em>. » C'est vrai. C'est très logique. Il s'éloigne. Le sien, à son bras, se balance. Au même moment, Vésuve sort de sa loge, sa toque à la main. Il a quelque chose à demander."
};

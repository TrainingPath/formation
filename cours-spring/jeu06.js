/* Leçon 6 — « Le Bureau du printemps », épisode 6 : @RequestBody, le champ mal orthographié, le DTO, PUT, 201.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "Formulaire 12",
  decor: "bureau-formulaire",
  decorFin: "bureau-cartons",
  avant: "La page 7 du catalogue a été découpée aux ciseaux. Il n'en reste qu'un coin de papier rouge.",
  debut: "Le formulaire 12 fait onze pages. <em>Objet de la réclamation</em>, lit Mme Bruine. Elle écrit, en s'appliquant : « Il manque quelque chose. » Elle relit. Elle ajoute : « s'il vous plaît ». Marguerite tamponne. Oui. Non. Oui. Le papier part dans un tuyau.",
  but: "Suis une réclamation jusqu'au bout du tuyau.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "À l'autre bout, le formulaire arrive en JSON. Mais ceux du Bureau sont très vieux, et l'imprimeur avait oublié un « e ». Jackson, le traducteur, ne proteste jamais. Il fait de son mieux.",
      demande: "Voici ce qui arrive. Qu'est-ce qui s'affiche ?",
      montre: ["// {\"nom\":\"Bruine\",\"objt\":\"il manque quelque chose\"}", "@PostMapping(\"/reclamations\")", "public void recevoir(@RequestBody Reclamation r) {", "    System.out.println(r.getNom());", "    System.out.println(r.getObjet());", "}"],
      reponses: ["Bruine\nnull"],
      faux: [
        { t: "Bruine\nil manque quelque chose", non: "Regarde bien le nom du deuxième champ : <code>objt</code>. Ce n'est pas <code>objet</code>." },
        { t: "Bruine", non: "Deux affichages, donc deux lignes. Le second champ existe : il est resté sans valeur." }
      ],
      preuve: { lang: "spring", dans: ["// Reclamation.java", "public class Reclamation { private String nom; private String objet; public String getNom() { return nom; } public void setNom(String n) { nom = n; } public String getObjet() { return objet; } public void setObjet(String o) { objet = o; } }", "// Guichet.java", "@RestController public class Guichet {", "@", "}", "// console", "demander(\"POST /reclamations {\\\"nom\\\":\\\"Bruine\\\",\\\"objt\\\":\\\"il manque quelque chose\\\"}\");"] },
      indices: [
        "Jackson remplit les champs dont le nom est <em>exactement</em> le même.",
        "Un champ que personne n'a rempli garde sa valeur de départ.",
        "Pour un texte, cette valeur de départ, c'est <code>null</code>. Deux lignes."
      ],
      reussite: "Voilà ce que le Bureau lit depuis toujours : quelqu'un se plaint, mais de <em>rien</em>. Alors, il classe. Tu prends un stylo, et tu ajoutes le « e ».",
      trouve: "Un champ mal orthographié dans le JSON reste vide, sans la moindre erreur."
    },
    {
      type: "toucher", code: true,
      recit: "On réimprime. Narcisse voudrait y mettre toutes les cases du registre : le numéro, la date, et même <em>déjà traitée ☐</em>. « Plus il y a de cases, plus c'est sérieux ! »",
      demande: "Quelles cases laisse-t-on au visiteur ?",
      montre: ["// Ce qu'un visiteur a le droit d'envoyer", "public class ReclamationDto {", "    @", "}"],
      choix: [
        { t: "private Long id; private String nom; private String objet;", non: "Le numéro, c'est le Bureau qui le donne. Un malin écrirait celui de sa voisine." },
        { t: "private String nom; private String objet;", oui: true },
        { t: "private String nom; private String objet; private boolean traitee;", non: "Et les gens pressés cocheraient « déjà traitée » avant même d'avoir écrit." }
      ],
      preuve: { lang: "spring", dans: ["// ReclamationDto.java", "@", "// console", "System.out.println(Arrays.stream(ReclamationDto.class.getDeclaredFields()).map(java.lang.reflect.Field::getName).collect(Collectors.joining(\", \")));"], sortie: "nom, objet" },
      indices: [
        "Un DTO est un formulaire officiel : les champs permis, et rien de plus.",
        "Qui décide du numéro ? Qui décide qu'une réclamation est traitée ?",
        "Il reste deux cases : qui écrit, et pourquoi."
      ],
      reussite: "Deux cases. Narcisse est déçu. Mais cette fois, on lit enfin, noir sur blanc : <em>il manque quelque chose</em>. Au-dessus de vous, le tuyau se met à trembler.",
      trouve: "Un DTO ne contient que les champs que le client a le droit de remplir."
    },
    {
      type: "toucher", code: true,
      recit: "Un mot en tombe : <em>SUPPRIMEZ-LA. — La Direction.</em> Marguerite hésite. Oui. Non. Toi, tu ne supprimes rien. Mme Bruine a retrouvé trois détails : tu vas remplacer sa réclamation par une meilleure.",
      demande: "Quelle étiquette pour <em>remplacer</em> la réclamation <code>{id}</code> ?",
      montre: ["@", "public ResponseEntity<String> completer(", "        @PathVariable int id,", "        @RequestBody ReclamationDto dto) {", "    return ResponseEntity.ok(\"n° \" + id + \" : \" + dto.getObjet());", "}"],
      choix: [
        { t: "@PutMapping(\"/{id}\")", oui: true },
        { t: "@DeleteMapping(\"/{id}\")", non: "C'est ce que demande le papier. Il n'en resterait rien." },
        { t: "@PostMapping", non: "Ça en créerait une deuxième, à côté de la première." }
      ],
      preuve: { lang: "spring", dans: ["// ReclamationDto.java", "public class ReclamationDto { private String nom; private String objet; public String getNom() { return nom; } public void setNom(String n) { nom = n; } public String getObjet() { return objet; } public void setObjet(String o) { objet = o; } }", "// Guichet.java", "@RestController @RequestMapping(\"/reclamations\") public class Guichet {", "@", "}", "// console", "visiter(\"PUT /reclamations/12 {\\\"nom\\\":\\\"Bruine\\\",\\\"objet\\\":\\\"petit, joli, inutile\\\"}\");"], sortie: "n° 12 : petit, joli, inutile" },
      indices: [
        "Quatre verbes : créer, lire, remplacer, supprimer.",
        "Le chemin dit <em>laquelle</em>. Le corps donne son nouvel état.",
        "Le verbe HTTP qui remplace a trois lettres."
      ],
      reussite: "<em>Petit. Joli. Inutile.</em> C'est déjà plus précis. Capucine, sans demander la permission, est montée dans le tuyau. On l'entend, très loin : « Ohé ! Il y en a des <strong>TAS</strong> ! »",
      trouve: "PUT remplace ce que désigne le chemin. DELETE le supprime. POST en crée un autre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Demain, toute la vallée voudra écrire. La route est ouverte, la réponse est prête : <em>201, créée</em>. Il manque ce qui transforme le corps de la requête en objet.",
      demande: "Écris le paramètre : un <code>ReclamationDto</code>, nommé <code>dto</code>, lu dans le corps de la requête.",
      montre: ["@PostMapping", "public ResponseEntity<String> creer(@) {", "    return ResponseEntity.status(201).body(dto.getObjet());", "}"],
      reponses: ["@RequestBody ReclamationDto dto"],
      faux: [
        { t: "ReclamationDto dto", non: "Sans étiquette, Spring cherche dans l'adresse. Le JSON reste à la porte." },
        { t: "@RequestParam ReclamationDto dto", non: "Rien ne suit le « ? » : tout est dans le corps." },
        { t: "@PathVariable ReclamationDto dto", non: "Le chemin dit <em>où</em>. Ici, on veut le contenu." }
      ],
      preuve: { lang: "spring", dans: ["// ReclamationDto.java", "public class ReclamationDto { private String nom; private String objet; public String getNom() { return nom; } public void setNom(String n) { nom = n; } public String getObjet() { return objet; } public void setObjet(String o) { objet = o; } }", "// Guichet.java", "@RestController @RequestMapping(\"/reclamations\") public class Guichet {", "@", "}", "// console", "visiter(\"POST /reclamations {\\\"nom\\\":\\\"Bruine\\\",\\\"objet\\\":\\\"il manque quelque chose\\\"}\");"], sortie: "201 il manque quelque chose" },
      indices: [
        "Trois morceaux : l'étiquette, le type, le nom.",
        "Le corps, en anglais, c'est « body ».",
        "<code>@Request…</code>, puis <code>ReclamationDto</code>, puis <code>dto</code>."
      ],
      reussite: "<em>201.</em> Enregistrée, numérotée. Pour la première fois depuis toujours, une réclamation du formulaire 12 a un objet. Mme Bruine a les joues toutes roses."
    }
  ],
  fin: "Au bout du tuyau, il y a une cave. Dans la cave, des cartons. Un par printemps : 1913, 1914, 1915… jusqu'à l'an dernier. Cent quatorze cartons. Tu en ouvres un, puis un autre. Des milliers de formulaires. Tous disent la même chose. <em>Il manque quelque chose.</em>",
  acquis: "Tu sais recevoir du JSON, choisir ce qu'un client peut écrire, et répondre au bon verbe.",
  suite: "Avant 1913, rien. Pas une plainte. Comme si, jusque-là, il n'avait rien manqué. « Que s'est-il passé, en 1912 ? » Personne ne sait. Au fond de la cave, un escalier descend encore. Il est barré par une pancarte : <em>ON NE SAUTE PAS D'ÉTAGE.</em>"
};

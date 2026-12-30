/* Leçon 1 — « Ne vous levez pas », épisode 1 : les couches, le chemin d'une demande, une règle à un seul étage.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Elle vous va ?",
  decor: "bottes-pluie",
  decorFin: "bottes-fauteuil",
  debut: "Vendredi 4 décembre, il pleut. Tison et toi poussez la porte d'une cordonnerie qui n'était pas là hier. Sur les murs, mille souliers frémissent. Une vieille dame regarde tes pieds trempés et te lace une paire grise, ressemelée sept fois. « En location, sept jours. Elle vous va ? » Et soudain, sans savoir pourquoi, tu as envie de rester.",
  but: "Comprendre qui fait quoi, dans cette maison.",
  projet: ["// pom : web"],
  etapes: [
    {
      type: "toucher",
      recit: "Ici, une envie, ça se chausse. Un chevalier entre : « Je voudrais dormir. » Tison file à la cave, attrape la première paire venue… et le chevalier repart sous la pluie, en armure, en faisant des claquettes.",
      demande: "Voici ce que la maison a noté. Touche la ligne où tout a dérapé.",
      choix: [
        { t: "Chevalier → comptoir : « dormir »", non: "Rien à redire : c'est au comptoir qu'on demande." },
        { t: "Comptoir → cave : « une paire, vite ! »", oui: true },
        { t: "Cave → comptoir : « danser »", non: "La cave a donné ce qu'on lui demandait : une paire, vite." }
      ],
      indices: [
        "Chacun a fait son travail. Sauf un.",
        "Qui est allé là où il n'avait rien à faire ?",
        "Le comptoir accueille. Il ne fouille pas."
      ],
      reussite: "« Le comptoir ne parle <em>jamais</em> à la cave », dit une dame à lunettes, sévère comme une virgule. C'est Dame Alinéa, magicienne des règles. Tison devient tout petit. Enfin, encore plus petit.",
      trouve: "Le comptoir ne parle jamais directement à la cave."
    },
    {
      type: "ordonner",
      recit: "Elle sort quatre plaques de cuivre, toutes mélangées. « Une demande descend un étage à la fois. Elle ne saute pas de marche. Jamais. » Dehors, on entend encore les claquettes.",
      demande: "Range les étages, du client jusqu'au fond.",
      morceaux: ["Controller : Tison, au comptoir", "Service : Dame Alinéa, les règles", "Repository : Mille, le magasinier", "MySQL : la cave"],
      indices: [
        "On commence par celui qui reçoit le client.",
        "Avant d'aller chercher une paire, il faut savoir si l'on a le droit de la louer.",
        "Le magasinier est le seul qui descende à la cave."
      ],
      reussite: "Le deuxième chevalier veut dormir aussi. Comptoir, règles, magasinier, cave. Il ronfle avant d'avoir payé. « C'est un écu », dit Tison. Le chevalier ronfle plus fort.",
      trouve: "Une demande descend un étage à la fois, sans sauter de marche."
    },
    {
      type: "toucher",
      recit: "Deux clientes veulent la même paire. Il n'en reste qu'une. Tison, très aimable, a dit oui aux deux. Dehors, elles se battent à coups de parapluie.",
      demande: "« On ne loue pas ce qui n'est plus en rayon. » Où accroches-tu cette règle ?",
      choix: [
        { t: "Au comptoir (web)", non: "Tison dit oui à tout. Et le jour où l'on ouvrira une deuxième porte, la règle n'y sera pas." },
        { t: "Au bureau des règles (service)", oui: true },
        { t: "Chez le magasinier (repository)", non: "Lui va chercher, et il range. Il ne décide de rien." },
        { t: "Sur la paire elle-même (model)", non: "Une paire dit ce qu'elle est. Pas à qui on la loue." }
      ],
      indices: [
        "C'est une décision, pas un geste.",
        "Un seul étage a le droit de dire non.",
        "Cherche les lunettes."
      ],
      reussite: "Une règle, un étage : quelle que soit la porte par où l'on entre, elle s'applique. Dame Alinéa a failli sourire. C'est passé tout de suite.",
      trouve: "Une décision du métier s'écrit à un seul étage."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et l'on ne connaît que l'étage juste en dessous. » Elle ouvre la fiche de Tison. Ici, chaque classe porte un nom, <code>Paire</code>, puis celui de son étage : lui, c'est <code>PaireController</code>.",
      demande: "Écris le type du seul collègue que Tison a le droit de connaître.",
      montre: ["@RestController", "class PaireController {", "  private final @ dessous;"],
      reponses: ["PaireService"],
      faux: [
        { t: "PaireRepository", non: "C'est sauter une marche. On a vu ce que ça donne : des claquettes." },
        { t: "PaireController", non: "Lui-même ? Il se connaît déjà. Un peu trop, même." },
        { t: "Service", non: "Le nom entier : <code>Paire</code>, puis l'étage, collés." }
      ],
      preuve: { lang: "spring", dans: ["// PaireController.java", "@", "PaireController(PaireService dessous) { this.dessous = dessous; }", "@GetMapping(\"/envies\") String pour(@RequestParam String d) { return dessous.choisir(d); } }", "// PaireService.java", "@Service class PaireService { private final PaireRepository cave; PaireService(PaireRepository cave) { this.cave = cave; } String choisir(String d) { return \"une paire, la bonne : \" + cave.chercher(d); } }", "// PaireRepository.java", "@Repository class PaireRepository { String chercher(String d) { return d; } }", "// console", "visiter(\"GET /envies?d=dormir\");"], sortie: "une paire, la bonne : dormir" },
      indices: [
        "Juste en dessous du comptoir, il y a qui ?",
        "Celle qui a accroché la règle.",
        "<code>Paire</code>, puis le nom de l'étage des règles, en anglais, avec sa majuscule."
      ],
      reussite: "Tison ne connaît plus que Dame Alinéa. Troisième chevalier, quatrième : chacun repart avec la bonne paire. Et la cave peut déménager, il n'en saura rien."
    }
  ],
  fin: "Vingt heures. Sous la pluie, sans un bruit, un fauteuil s'arrête devant la vitrine. Beige. Tiré par six moutons. « Ne vous levez pas », dit une voix très douce. La vieille dame, Mme Volontiers, signe un papier. Puis elle regarde tes souliers, et elle sourit.",
  acquis: "Tu sais découper une application en couches, et suivre une demande de l'une à l'autre.",
  suite: "PONG. Le plancher penche. PONG. Par la fenêtre, la rue recule. « On… démarre ? demande Tison. — Volontiers ! dit Mme Volontiers. Enfin, quand on sait lui parler. » Un hoquet, et tout s'arrête, de travers, entre deux flaques."
};

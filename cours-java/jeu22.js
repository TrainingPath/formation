/* Leçon 22 — « Le Golem », épisode 22 : filter, map, collect, count, anyMatch ; la liste d'origine ne change pas.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "La rivière des rêves",
  decor: "riviere",
  avant: "Tes gestes ont réveillé les dragons quelques secondes, puis leur rêve les a repris. Sous la vallée coule une rivière : tous leurs rêves.",
  debut: "L'eau est bleue, lente, et elle ne mouille pas. Dedans, des bulles, et dans chaque bulle, un rêve. Tison en crève une du bout de la griffe. « Au secours, un poing ! » crie-t-il, sans savoir pourquoi. « Trois cent huit rêves, dit Basalte. L'un d'eux les retient. Il faut trier l'eau. »",
  but: "Trie la rivière, et trouve le rêve qui retient les dragons.",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "Un canal, quatre écluses. Les bulles entrent d'un côté et ressortent triées de l'autre. Mais que l'on se trompe d'ordre, et il ne ressort rien du tout.",
      demande: "Remets la chaîne en ordre : il doit en sortir <code>[POING, PLUIE]</code>.",
      montre: ["// reves : poing, neige, pluie, braise", "@", "System.out.println(grands);"],
      morceaux: ["List<String> grands = reves.stream()", "    .filter(r -> r.startsWith(\"p\"))", "    .map(r -> r.toUpperCase())", "    .collect(Collectors.toList());"],
      preuve: { lang: "java", sortie: "[POING, PLUIE]", dans: ["List<String> reves = List.of(\"poing\", \"neige\", \"pluie\", \"braise\");", "@"] },
      indices: [
        "Une source, des étapes, une fin. Qui ouvre l'eau ? Qui la recueille ?",
        "Un rêve déjà écrit en grand ne commence plus par un petit <code>p</code>.",
        "<code>stream()</code>, puis trier, puis mettre en grand, puis <code>collect</code>."
      ],
      reussite: "Deux bulles sortent du canal, énormes et bien rondes. POING. PLUIE. Les autres passent leur chemin, un peu vexées.",
      trouve: "<code>stream()</code> ouvre, <code>filter</code> trie, <code>map</code> transforme, <code>collect</code> recueille."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Un poing. Encore un poing. Grès plonge un seau dans la rivière et compte, pour voir. Puis il s'inquiète : et si, en triant, vous aviez abîmé les rêves ?",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["// reves : poing, neige, poing, braise, poing", "System.out.println(reves.stream().filter(r -> r.equals(\"poing\")).count());", "System.out.println(reves.stream().map(r -> r.length()).count());", "System.out.println(reves.size());"],
      reponses: ["3\n5\n5"],
      faux: [
        { t: "3\n5\n3", non: "Le stream n'a pas touché à la liste. Il en a trié une image, pas l'original." },
        { t: "3\n3\n5", non: "Chaque <code>stream()</code> repart de la liste entière. Et <code>map</code> n'enlève personne." },
        { t: "2\n5\n5", non: "<code>filter</code> garde ceux qui répondent vrai. Compte les poings." },
        { t: "3\n25\n5", non: "<code>count</code> compte les bulles, pas ce qu'il y a dedans." }
      ],
      preuve: { lang: "java", dans: ["List<String> reves = List.of(\"poing\", \"neige\", \"poing\", \"braise\", \"poing\");", "@"] },
      indices: [
        "<code>filter</code> enlève des bulles. <code>map</code> change ce qu'elles contiennent.",
        "Un stream ne modifie jamais la liste dont il part.",
        "Combien de poings ? Combien de rêves en tout ? Et la liste, a-t-elle bougé ?"
      ],
      reussite: "Trois poings sur cinq. Et la rivière coule, intacte. « On peut trier autant qu'on veut, dit Grès, soulagé. Elle ne s'use pas. »",
      trouve: "Un stream ne modifie jamais la liste d'origine."
    },
    {
      type: "toucher", code: true,
      recit: "Un poing qui se ferme, partout. « Il n'y a donc que ça ? » Tison ne veut pas y croire. Un seul rêve différent suffirait. Un seul.",
      demande: "Y a-t-il au moins un rêve qui dit \"envol\" ? Touche la bonne fin de chaîne.",
      montre: ["// reves : poing, poing, envol, poing", "boolean espoir = reves.stream().@;", "System.out.println(espoir);"],
      choix: [
        { t: "allMatch(r -> r.equals(\"envol\"))", non: "Celle-là demande si <strong>tous</strong> les rêves le disent. Il suffit d'un poing pour qu'elle réponde faux." },
        { t: "filter(r -> r.equals(\"envol\"))", non: "Un tri, mais pas de fin : l'eau ne coule pas, et il n'y a ni vrai ni faux au bout." },
        { t: "anyMatch(r -> r.equals(\"envol\"))", oui: true },
        { t: "count()", non: "Un nombre, pas une réponse. Et sans rien trier, elle compte aussi les poings." }
      ],
      preuve: { lang: "java", sortie: "true", dans: ["List<String> reves = List.of(\"poing\", \"poing\", \"envol\", \"poing\");", "@"] },
      indices: [
        "Il faut une opération qui termine la chaîne, et qui réponde vrai ou faux.",
        "Il y en a deux : une pour « tous », une pour « au moins un ».",
        "En anglais, « n'importe lequel » se dit <code>any</code>."
      ],
      reussite: "Vrai. Une bulle minuscule, dorée, coincée entre deux poings. Tison la prend dans ses pattes comme un œuf.",
      trouve: "<code>anyMatch</code> : au moins un. <code>allMatch</code> : tous."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et si chaque poing cachait la même petite bulle ? Vous regardez de plus près. Tu trouves un « envol » derrière un cauchemar. Puis un autre. Il faut tout compter.",
      demande: "Crée <code>combien</code>, un <code>long</code> : le nombre de rêves <code>r</code> qui contiennent \"envol\".",
      montre: ["// reves : les 308 rêves de la rivière, des phrases entières", "@", "System.out.println(combien + \" sur \" + reves.size());"],
      reponses: ["long combien = reves.stream().filter(r -> r.contains(\"envol\")).count();", "long combien = reves.stream().filter((r) -> r.contains(\"envol\")).count();"],
      faux: [
        { t: "long combien = reves.stream().filter(r -> r.contains(\"envol\"));", non: "Personne n'a appuyé sur « démarrer ». Il manque la fin, celle qui compte." },
        { t: "long combien = reves.stream().filter(r -> r.equals(\"envol\")).count();", non: "Zéro : chaque rêve est une phrase entière. On cherche ceux qui <strong>contiennent</strong> le mot." },
        { t: "int combien = reves.stream().filter(r -> r.contains(\"envol\")).count();", non: "<code>count()</code> rend un <code>long</code>, et Java ne le tassera pas dans un <code>int</code>." },
        { t: "long combien = reves.filter(r -> r.contains(\"envol\")).count();", non: "Une liste ne sait pas filtrer. Ouvre d'abord l'eau." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "308 sur 308", dans: ["List<String> reves = new ArrayList<>(); for (int k = 1; k <= 308; k++) reves.add(\"un poing, la neige, puis envol \" + k);", "@"] },
      indices: [
        "Une source, un tri, une fin. Trois maillons.",
        "Pour le tri : <code>r</code> contient-il le mot ? Il y a une méthode pour ça.",
        "Ouvre avec <code>stream()</code>, trie avec <code>filter</code>, finis avec <code>count()</code>."
      ],
      reussite: "Trois cent huit sur trois cent huit. Tous. Le même poing, la même neige, et à la fin, le même mot, tout petit."
    }
  ],
  fin: "La rivière se souvient de ce que tout le monde oublie. Onze fois, ils ont vu la main se fermer. Onze fois, ils ont attendu un mot, et personne ne l'a dit. « Ils ne dorment pas, murmure Basalte. Ils attendent. » Suie se penche. « Envol ? » Une bulle frémit. C'est tout.",
  acquis: "Tu sais trier, transformer et compter toute une rivière, sans jamais la troubler.",
  suite: "« Ce n'est pas la bonne voix, dit Quartz. Ou pas le bon jour. » Vous remontez compter les nids, pour que tout soit prêt le moment venu. Trois cent trente-neuf. Et ce grand nid froid, toujours, au bout. « On ne partira pas sans savoir », dit Basalte."
};

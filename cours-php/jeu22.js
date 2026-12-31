/* Leçon 22 — « Le Col-qui-Gronde », épisode 22 : throw, try, catch du plus précis au plus général, finally.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Quoi qu'il arrive",
  decor: "auberge1",
  avant: "Sur la porte, une planche : sont bienvenus tous ceux qui savent dire merci. Et ce soir, le grondement a décroché la neige au-dessus du toit.",
  debut: "L'avalanche passe par-dessus l'auberge comme un drap. Noir complet. La cheminée est bouchée, la fumée redescend, les casseroles sautent. Un plat brûle, un autre gèle, et le grondement continue, dessous, plus fort que la neige. « On ferme ! crie Tison. — Jamais, dit Aldegonde. Il est dix-neuf heures. »",
  but: "Fais passer neuf soupes, même si tout ce qui peut rater rate.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Une plaque chauffe trop. Le fourneau lance l'alerte. Tu as mis un filet, mais tu veux savoir exactement ce qui sera servi avant la chute.",
      demande: "Qu'affiche ce programme ?",
      montre: ["function sortir(int $degres): string {", "    if ($degres > 90) { throw new RuntimeException(\"trop chaud\"); }", "    return \"servi, \";", "}", "try {", "    echo sortir(60);", "    echo sortir(95);", "    echo sortir(70);", "} catch (RuntimeException $e) {", "    echo $e->getMessage();", "}"],
      reponses: ["servi, trop chaud"],
      faux: [
        { t: "servi, trop chaudservi,", non: "Une fois dans le filet, on ne remonte pas : le troisième plat n'est jamais essayé." },
        { t: "servi, servi, servi,", non: "Le deuxième plat est à 95 degrés. Il lance l'alerte." },
        { t: "trop chaud", non: "Le premier plat est parti avant l'accident. Ce qui est servi est servi." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Le premier plat est à 60 degrés : tout va bien.",
        "Le deuxième lance une exception : le <code>try</code> s'arrête là.",
        "<code>getMessage()</code> rend le texte de l'alerte."
      ],
      reussite: "Un plat de sauvé, un plat de brûlé, une moustache en moins. Il en faut neuf. On relance.",
      trouve: "Une exception quitte le <code>try</code> sur-le-champ."
    },
    {
      type: "toucher", code: true,
      recit: "Il y a accident et accident. Une cheminée bouchée, ça se ramone. Le reste, on verra. Tison a mis deux filets, mais le premier attrape absolument tout.",
      demande: "Quel premier filet permet de ramoner quand c'est bien la cheminée ?",
      montre: ["try {", "    throw new CheminéeBouchée(\"neige\");", "} catch (@ $e) {", "    echo \"on ramone\";", "} catch (Exception $e) {", "    echo \"on verra\";", "}"],
      choix: [
        { t: "InvalidArgumentException", non: "Celui-là guette les mauvaises valeurs. La cheminée tombe dans le second filet : « on verra »." },
        { t: "CheminéeBouchée", oui: true },
        { t: "neige", non: "C'est le message, pas le type de l'accident." },
        { t: "RuntimeException", non: "La cheminée n'est pas de cette famille-là : elle hérite directement de <code>Exception</code>." }
      ],
      preuve: { lang: "php", sortie: "on ramone", dans: ["class CheminéeBouchée extends Exception { }", "@"] },
      indices: [
        "PHP prend le premier filet qui convient.",
        "Le plus précis d'abord, le plus large en dernier.",
        "Le plus précis, c'est la classe de l'accident lui-même."
      ],
      reussite: "Tison monte dans la cheminée à reculons, et souffle. On entend « fouf », puis un cri, puis de l'air frais.",
      trouve: "Le filet le plus précis en premier, <code>Exception</code> en dernier."
    },
    {
      type: "toucher", code: true,
      recit: "Une assiette glisse, puis une autre. Aldegonde préfère être prévenue tout de suite : si on lui tend un plat vide, qu'on crie, et qu'on s'arrête.",
      demande: "Quelle ligne lance vraiment l'alerte ?",
      montre: ["function tendre(int $louches): string {", "    if ($louches < 1) { @ }", "    return \"tiens\";", "}"],
      choix: [
        { t: "return new InvalidArgumentException(\"plat vide\");", non: "Tu lui tends l'alerte dans une assiette, au lieu de la lancer." },
        { t: "throw InvalidArgumentException(\"plat vide\");", non: "Une exception est un objet : il faut la fabriquer avant de la lancer." },
        { t: "throw new InvalidArgumentException(\"plat vide\");", oui: true },
        { t: "echo \"plat vide\";", non: "Tu le dis, et tu tends quand même le plat vide." }
      ],
      preuve: { lang: "php", sortie: "Alerte : plat vide", dans: ["@", "try { $r = tendre(0); echo is_string($r) ? $r : \"rien\"; } catch (InvalidArgumentException $e) { echo \"Alerte : \" . $e->getMessage(); }"] },
      indices: [
        "Lancer, en anglais, c'est <em>to throw</em>.",
        "On lance un objet tout neuf.",
        "Deux mots, puis la classe, puis le message."
      ],
      reussite: "« PLAT VIDE ! » Elle le remplit au vol. Cinq soupes sont parties. Le rugissement ne faiblit pas. Les murs font des vagues.",
      trouve: "<code>throw new …(\"message\");</code> lance l'alerte."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La porte du four doit être refermée après chaque plat, réussi ou raté. Sinon, Tison attrape froid, et il éternue des braises.",
      demande: "Qu'affiche ce programme ?",
      montre: ["foreach ([\"bon\", \"brûlé\"] as $plat) {", "    try {", "        if ($plat === \"brûlé\") { throw new Exception(\"raté\"); }", "        echo \"réussi\";", "    } catch (Exception $e) {", "        echo $e->getMessage();", "    } finally {", "        echo \", four fermé. \";", "    }", "}"],
      reponses: ["réussi, four fermé. raté, four fermé."],
      faux: [
        { t: "réussi. raté, four fermé.", non: "<code>finally</code> passe aussi quand tout s'est bien passé." },
        { t: "réussi, four fermé. raté.", non: "<code>finally</code> passe aussi quand ça a raté." },
        { t: "réussi, raté, four fermé.", non: "La boucle fait deux tours complets, et le four se ferme à chaque tour." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Deux plats, donc deux tours de boucle.",
        "À chaque tour : ce qui s'est passé, puis <code>finally</code>.",
        "<code>finally</code> ne regarde pas si c'est un succès."
      ],
      reussite: "Huit soupes. Il n'en reste qu'une. C'est toujours la dernière qui fait taire la montagne.",
      trouve: "<code>finally</code> passe toujours, succès ou pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le feu tousse, la louche est tordue, il reste une seule assiette. Aldegonde te prend par les épaules : « Quoi qu'il arrive. Tu m'entends ? <em>Quoi qu'il arrive</em>, on sert. »",
      demande: "Essaie <code>cuire();</code>. Si une <code>Exception</code> surgit, affiche son message. Et quoi qu'il arrive, appelle <code>servir();</code>.",
      reponses: ["try {\n    cuire();\n} catch (Exception $e) {\n    echo $e->getMessage();\n} finally {\n    servir();\n}", "try {\n    cuire();\n} catch (Exception $e) {\n    echo $e->getMessage();\n}\nservir();", "try { cuire(); } catch (Exception $e) { echo $e->getMessage(); } finally { servir(); }"],
      faux: [
        { t: "try {\n    cuire();\n    servir();\n} catch (Exception $e) {\n    echo $e->getMessage();\n}", non: "Si la cuisson rate, on saute dans le filet, et <code>servir</code> n'est jamais appelé. Elle a dit : quoi qu'il arrive." },
        { t: "cuire();\nservir();", non: "Sans filet, le premier accident arrête toute la cuisine." },
        { t: "try {\n    cuire();\n} catch (Exception $e) {\n    echo $e;\n} finally {\n    servir();\n}", non: "Tu affiches l'accident tout entier, avec les tuyaux. On veut seulement son message." },
        { t: "try {\n    cuire();\n} finally {\n    servir();\n}", non: "On sert, mais l'accident repart de plus belle : personne ne l'a attrapé." },
        { t: "try {\n    cuire();\n} catch (Exception $e) {\n    servir();\n}", non: "Là, on ne sert que si ça rate." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Si tout va bien : cuit, servi\nSi le feu s'éteint : plus de feu, servi", dans: ["function cuire() { global $feu; if (!$feu) throw new Exception(\"plus de feu\"); echo \"cuit\"; } function servir() { echo \", servi\\n\"; }", "$feu = true; echo \"Si tout va bien : \";", "@", "$feu = false; echo \"Si le feu s'éteint : \";", "@"] },
      indices: [
        "Trois blocs : ce qu'on essaie, le filet, et ce qu'on fait dans tous les cas.",
        "Dans le filet, l'accident s'appelle <code>$e</code> : demande-lui son message.",
        "Le troisième bloc s'appelle <code>finally</code>."
      ],
      reussite: "Le feu s'éteint. Vous servez quand même. La neuvième soupe passe sous le rideau, à moitié tiède. Et le rugissement s'arrête au milieu d'une note."
    }
  ],
  decorFin: "cuisine",
  fin: "Silence. Puis, derrière le rideau, un tout petit rot. Et : « Oh, pardon. » Aldegonde s'essuie le front. « Son pauvre ventre, dit-elle. Neuf soupes, pour un estomac pareil. » Tison laisse tomber sa pelle. « C'est… son <em>ventre</em> ? La Bête du col, c'est son ventre qui gargouille ? Et vous le SAVIEZ ? »",
  acquis: "Tu sais prévoir l'accident, l'attraper, et finir quand même.",
  suite: "Elle tire de son tablier une page pliée en huit. 1er janvier 2017. « Ils ne sont pas trente. Il est seul, et il a très faim. » Tison relit. « Depuis le deuxième soir ? — S'il savait que je sais, dit l'ogresse, il ne reviendrait plus. »"
};

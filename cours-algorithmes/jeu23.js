/* Jour 23 — « Le Vol des étoiles », épisode 23 : la dichotomie, gauche, droite et milieu, sur un tableau trié.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Dix essais",
  decor: "observatoire10",
  avant: "Les étoiles ne sont pas volées : elles volent, et viennent se poser sur le lac. Nadir l'a toujours su. Il est enfermé derrière la porte 731.",
  debut: "Pour la première fois de sa vie, on demande à Babiole de voler quelque chose. Elle en pleure de joie. Cinq minutes plus tard, elle revient avec le trousseau du capitaine : mille clés, de la plus petite à la plus grande. La ronde repasse dans dix minutes.",
  but: "Trouve la clé de Nadir en dix essais, une minute chacun.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Une par une, on y sera encore au printemps, dit Zénith. Commence par le milieu. » On s'exerce sur sept clés. Celle qu'on veut a la taille 56.",
      demande: "Quelles cases essaie-t-on ? Écris leurs numéros, un par ligne.",
      montre: ["t : [ 12 ][ 25 ][ 31 ][ 47 ][ 56 ][ 63 ][ 88 ]", "gauche ← 1", "droite ← 7", "POUR essai DE 1 A 3 FAIRE", "    milieu ← (gauche + droite) DIV 2", "    Écrire(milieu)", "    SI t[milieu] < 56 ALORS", "        gauche ← milieu + 1", "    SINON", "        droite ← milieu - 1", "    FINSI", "FINPOUR"],
      reponses: ["4\n6\n5"],
      faux: [
        { t: "1\n2\n3", non: "Ça, c'est une par une, depuis le début. Ici, on saute au milieu." },
        { t: "47\n63\n56", non: "Ce sont les tailles des clés. On demande les numéros des cases." },
        { t: "4\n2\n1", non: "À la case 4, la clé est trop petite. Il faut garder la moitié de droite." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "Le premier milieu : 1 plus 7, partagé en deux.",
        "47 est trop petit : <code>gauche</code> passe juste après.",
        "Entre 5 et 7, le milieu est 6. Et la clé 63 est trop grande."
      ],
      reussite: "Quatre, six, cinq : trois essais au lieu de cinq. Sur sept clés, ça ne change pas grand-chose. Sur mille… Zénith sourit pour de bon.",
      trouve: "On regarde au milieu, et on jette la moitié inutile."
    },
    {
      type: "toucher", code: true,
      recit: "Tison veut essayer sur son propre trousseau. Il l'a rangé « par ordre de préférence ». La méthode du milieu ne trouve rien du tout, alors que la clé 31 est bien là.",
      demande: "Sur quel trousseau la méthode du milieu trouve-t-elle la clé 31 ?",
      montre: ["t : @"],
      choix: [
        { t: "[ 31 ][ 9 ][ 14 ][ 20 ][ 3 ]", non: "Au milieu, 14 : trop petit. On jette la gauche… et la clé 31 avec." },
        { t: "[ 9 ][ 31 ][ 3 ][ 20 ][ 14 ]", non: "Rien n'est rangé : la moitié qu'on jette peut contenir la bonne." },
        { t: "[ 3 ][ 9 ][ 14 ][ 20 ][ 31 ]", oui: true },
        { t: "[ 31 ][ 20 ][ 14 ][ 9 ][ 3 ]", non: "C'est rangé, mais à l'envers : on irait chercher la grande clé du côté des petites." }
      ],
      preuve: { lang: "pseudo", dans: ["@", "gauche ← 1", "droite ← 5", "place ← 0", "TANT QUE gauche <= droite ET place = 0 FAIRE", "    milieu ← (gauche + droite) DIV 2", "    Écrire(\"Case \", milieu, \" : \", t[milieu])", "    SI t[milieu] = 31 ALORS", "        place ← milieu", "    SINON SI t[milieu] < 31 ALORS", "        gauche ← milieu + 1", "    SINON", "        droite ← milieu - 1", "    FINSI", "FINTANTQUE", "SI place = 0 ALORS Écrire(\"Introuvable.\") SINON Écrire(\"Trouvée !\") FINSI"], sortie: "Case 3 : 14\nCase 4 : 20\nCase 5 : 31\nTrouvée !" },
      indices: [
        "On ne peut jeter une moitié que si on est sûr de ce qu'elle contient.",
        "Il faut que tout soit rangé dans l'ordre.",
        "De la plus petite à la plus grande."
      ],
      reussite: "Trouvée. « Le mien aussi était rangé, boude Tison. À ma façon. » Zénith lui tapote la couronne.",
      trouve: "La dichotomie ne marche que sur un tableau trié."
    },
    {
      type: "toucher", code: true,
      recit: "Le vrai trousseau, maintenant. Mille clés dans le noir, une seule serrure. Les lucioles comptent les essais. Au onzième, la ronde sera là.",
      demande: "La clé du milieu est trop petite. Choisis ce qu'on fait.",
      montre: ["milieu ← (gauche + droite) DIV 2", "SI cles[milieu] = serrure ALORS", "    trouvee ← milieu", "SINON SI cles[milieu] < serrure ALORS", "    @", "SINON", "    droite ← milieu - 1", "FINSI"],
      choix: [
        { t: "gauche ← gauche + 1", non: "Tu ne jettes qu'une seule clé à la fois. Regarde le nombre d'essais : la ronde est passée." },
        { t: "droite ← milieu + 1", non: "Trop petite ? Alors la bonne est à droite. Tu viens de jeter cette moitié-là." },
        { t: "gauche ← milieu + 1", oui: true },
        { t: "gauche ← milieu", non: "Tu gardes une clé déjà essayée. Avec la toute dernière clé du trousseau, on la réessaie pour toujours." }
      ],
      preuve: { lang: "pseudo", dans: ["VARIABLES cles : TABLEAU[1..1000] D'ENTIERS", "    k, serrure, gauche, droite, milieu, trouvee, essais : ENTIER", "POUR k DE 1 A 1000 FAIRE", "    cles[k] ← 2 * k + 1", "FINPOUR", "POUR k DE 731 A 1000 PAS 269 FAIRE", "    serrure ← cles[k]", "    gauche ← 1", "    droite ← 1000", "    trouvee ← 0", "    essais ← 0", "    TANT QUE gauche <= droite ET trouvee = 0 FAIRE", "        essais ← essais + 1", "@", "    FINTANTQUE", "    SI trouvee = 0 ALORS", "        Écrire(\"Porte \", k, \" : introuvable.\")", "    SINON", "        Écrire(\"Porte \", k, \" : \", essais, \" essais.\")", "    FINSI", "FINPOUR"], sortie: "Porte 731 : 10 essais.\nPorte 1000 : 10 essais." },
      indices: [
        "Trop petite : la bonne est parmi les plus grandes.",
        "On jette toute la moitié gauche, clé du milieu comprise.",
        "La nouvelle borne de gauche est juste après <code>milieu</code>."
      ],
      reussite: "Un. Deux. Cinq. Huit. Tison compte sur ses griffes, et il ne lui en reste plus beaucoup. Neuf… Dix. CLAC.",
      trouve: "Mille clés, dix essais : chaque essai jette la moitié de ce qui reste."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Clac, oui, mais c'était la première serrure. Il y en a une deuxième, à l'intérieur ! Et Dernière entend déjà les bottes de la ronde. Vite, de mémoire.",
      demande: "Case <code>milieu</code> trop petite : bouge <code>gauche</code>. Sinon, bouge <code>droite</code>. Cinq lignes, avec <code>t</code> et <code>cherche</code>.",
      montre: ["TANT QUE gauche <= droite FAIRE", "    milieu ← (gauche + droite) DIV 2", "    SI t[milieu] = cherche ALORS RETOURNER milieu FINSI", "@", "FINTANTQUE", "RETOURNER 0"],
      reponses: ["    SI t[milieu] < cherche ALORS\n        gauche ← milieu + 1\n    SINON\n        droite ← milieu - 1\n    FINSI", "    SI t[milieu] > cherche ALORS\n        droite ← milieu - 1\n    SINON\n        gauche ← milieu + 1\n    FINSI"],
      faux: [
        { t: "    SI t[milieu] < cherche ALORS\n        droite ← milieu - 1\n    SINON\n        gauche ← milieu + 1\n    FINSI", non: "C'est l'inverse : quand c'est trop petit, on part vers la droite." },
        { t: "    SI milieu < cherche ALORS\n        gauche ← milieu + 1\n    SINON\n        droite ← milieu - 1\n    FINSI", non: "Tu compares le numéro de la case. Compare la clé qui s'y trouve." },
        { t: "    SI t[milieu] < cherche ALORS\n        gauche ← milieu + 1\n    FINSI", non: "Et quand la clé est trop grande ? Rien ne bouge, et on ne sort plus." }
      ],
      preuve: { lang: "pseudo", dans: ["FONCTION dichotomie(t, n, cherche) : ENTIER", "DEBUT", "gauche ← 1", "droite ← n", "@", "FIN", "cles : [ 4 ][ 9 ][ 15 ][ 23 ][ 38 ][ 41 ][ 57 ][ 60 ]", "Écrire(\"Clé 57 : case \", dichotomie(cles, 8, 57))", "Écrire(\"Clé 4 : case \", dichotomie(cles, 8, 4))", "Écrire(\"Clé 60 : case \", dichotomie(cles, 8, 60))", "Écrire(\"Clé 30 : case \", dichotomie(cles, 8, 30))"], sortie: "Clé 57 : case 7\nClé 4 : case 1\nClé 60 : case 8\nClé 30 : case 0" },
      indices: [
        "Une question, deux réponses : <code>SI</code>, <code>SINON</code>, <code>FINSI</code>.",
        "On compare ce que contient la case du milieu avec <code>cherche</code>.",
        "Trop petite : <code>gauche</code> passe après le milieu. Trop grande : <code>droite</code> passe avant."
      ],
      reussite: "Case zéro veut dire « pas là ». Les autres s'ouvrent. La porte 731 pivote sans un bruit. Dans la cellule, quelqu'un sifflote."
    }
  ],
  fin: "Ils se regardent. Trente ans, ça fait beaucoup de choses à dire. Zénith n'en dit aucune. Elle s'assied par terre, enlève ses grosses chaussettes, et les tend à son frère. « Tu as froid aux pieds », dit-elle. « Tu as fini par lire le titre », dit-il.",
  acquis: "Tu sais chercher dans un tableau trié en coupant en deux, et tenir les bornes gauche et droite.",
  suite: "Les lampes sont dans la réserve du capitaine, entassées n'importe comment, les grosses sur les petites. Il faut les ranger par taille. Dans le noir, sans un bruit, et en ne touchant que deux voisines à la fois."
};

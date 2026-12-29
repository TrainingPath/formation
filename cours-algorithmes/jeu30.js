/* Jour 30 — « Le Vol des étoiles », épisode 30 : la méthode en six étapes, les motifs, les cas limites.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Nuit noire",
  decor: "observatoire0",
  avant: "Demain à minuit, les étoiles arrivent. Les lampes sont en place, l'accueil aussi. Il manque la plus petite des lampes, et Dernière n'est pas revenue.",
  debut: "Les dernières étoiles ferment les yeux, toutes ensemble. Et il n'y a plus rien. Pas une étoile, pas une lampe, pas une fenêtre. « On n'aura pas de deuxième essai, dit Nadir dans le noir. Alors on fait tomber le plan nous-mêmes, maintenant. Pour voir où ça casse. »",
  but: "Attaque ton propre plan, avant que la nuit ne s'en charge.",
  etapes: [
    {
      type: "ordonner",
      recit: "Six mots sont gravés sous le pied de la plus vieille lampe. Nadir les suit du doigt depuis qu'il est petit. Dans le noir, il vient de les faire tomber.",
      demande: "Remets dans l'ordre les six étapes de la méthode.",
      morceaux: ["Comprendre : ce qu'on reçoit, ce qu'on doit rendre", "Exemplifier : résoudre un cas à la main", "Découper : faire des petits morceaux", "Outiller : reconnaître un motif connu", "Écrire : bloc par bloc", "Vérifier : la trace, et les cas limites"],
      indices: [
        "On ne commence pas par écrire. Surtout pas.",
        "D'abord comprendre, puis essayer à la main sur un exemple.",
        "Écrire est l'avant-dernière étape."
      ],
      reussite: "Écrire n'arrive qu'en cinquième. « La plupart des gens commencent par là, dit Nadir. Ensuite, ils pleurent. »",
      trouve: "Comprendre, essayer à la main, découper, choisir l'outil, écrire, vérifier."
    },
    {
      type: "toucher",
      recit: "« Est-ce qu'il y en a encore une en l'air ? » demandera Tison, toutes les dix secondes. Autant préparer l'outil qui répondra à sa place.",
      demande: "« Existe-t-il une étoile qui n'est pas posée ? » Quel motif répond ?",
      choix: [
        { t: "Un compteur, qui part de 0.", non: "Il dirait combien. Tison veut juste savoir oui ou non." },
        { t: "Un champion provisoire, qui part de la première case.", non: "Ça, c'est pour trouver la plus grande, ou la plus petite." },
        { t: "Un accumulateur, qui additionne les cases.", non: "Ça, c'est pour un total." },
        { t: "Un drapeau, qui part à FAUX.", oui: true }
      ],
      indices: [
        "Regarde la question : « existe-t-il ». On y répond par oui ou par non.",
        "Il faut quelque chose qui se lève dès qu'on en voit une.",
        "Tu t'en es servi pour chercher Nadir dans le grand livre."
      ],
      reussite: "Un drapeau. Il se lève dès qu'on en voit une, et ne redescend pas. « Moi aussi, je sais faire ça », dit Tison, et il lève la queue.",
      trouve: "À chaque question son motif : combien, quel total, le plus grand, existe-t-il."
    },
    {
      type: "toucher", code: true,
      recit: "Zénith a écrit de quoi régler les lampes : l'éclat moyen des étoiles qui arrivent. Avec quatre étoiles, c'est parfait. « Très bien, dit Nadir. Maintenant, casse-la. »",
      demande: "Choisis l'appel qui fait tomber la fonction.",
      montre: ["FONCTION moyenne(t, n) : REEL", "DEBUT", "    somme ← 0", "    POUR i DE 1 A n FAIRE", "        somme ← somme + t[i]", "    FINPOUR", "    RETOURNER somme / n", "FIN", "", "Écrire(@)"],
      choix: [
        { t: "moyenne(eclats, 4)", non: "C'est le cas facile, celui qu'on a déjà essayé. Il ne nous apprend plus rien." },
        { t: "moyenne(eclats, 0)", oui: true },
        { t: "moyenne(eclats, 1)", non: "Une seule étoile : la moyenne, c'est elle. Ça tient." },
        { t: "moyenne(eclats, 2)", non: "Deux, c'est un cas ordinaire. Cherche plus bizarre." }
      ],
      preuve: { lang: "pseudo", dans: ["eclats : [ 8 ][ 6 ][ 4 ][ 2 ]", "@"], sortie: "", exception: "diviser par zéro" },
      indices: [
        "Les cas limites : vide, un seul, tout pareil, absent.",
        "Il y a une division, tout à la fin. Par quoi divise-t-on ?",
        "Que se passe-t-il s'il n'y a aucune étoile ?"
      ],
      reussite: "Zéro étoile, et tout s'effondre. « Et si personne ne venait ? » dit Zénith, très bas. C'était donc ça, sa question. Depuis le début.",
      trouve: "On essaie exprès les cas limites : vide, un seul, tous égaux, absent."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Chaque étoile demandera : « Je me pose où ? » Il faut la première lampe encore libre : celle dont la case contient 0. Et si tout est pris ? Et s'il n'y a pas de lampe du tout ?",
      demande: "Renvoie le numéro de la première case de <code>t</code> qui contient 0. S'il n'y en a aucune, renvoie 0.",
      montre: ["FONCTION premiereLibre(t, n) : ENTIER", "DEBUT", "@", "FIN"],
      reponses: ["    POUR i DE 1 A n FAIRE\n        SI t[i] = 0 ALORS\n            RETOURNER i\n        FINSI\n    FINPOUR\n    RETOURNER 0"],
      faux: [
        { t: "    POUR i DE 1 A n FAIRE\n        SI t[i] = 0 ALORS\n            RETOURNER i\n        FINSI\n    FINPOUR", non: "Et si tout est pris ? La fonction se termine sans répondre." },
        { t: "    POUR i DE 1 A n FAIRE\n        SI t[i] = 0 ALORS\n            RETOURNER i\n        SINON\n            RETOURNER 0\n        FINSI\n    FINPOUR", non: "Elle abandonne dès la première lampe occupée. On ne dit « aucune » qu'après avoir tout regardé." },
        { t: "    POUR i DE 1 A n FAIRE\n        SI t[i] = 0 ALORS\n            RETOURNER t[i]\n        FINSI\n    FINPOUR\n    RETOURNER 0", non: "Tu rends ce que la case contient : 0, à tous les coups. On veut son numéro." }
      ],
      preuve: { lang: "pseudo", dans: ["@", "a : [ 1 ][ 1 ][ 0 ][ 1 ][ 0 ]", "b : [ 1 ][ 1 ]", "c : [ 0 ]", "Écrire(\"Deux places libres : \", premiereLibre(a, 5))", "Écrire(\"Tout est pris : \", premiereLibre(b, 2))", "Écrire(\"Une seule lampe, libre : \", premiereLibre(c, 1))", "Écrire(\"Aucune lampe : \", premiereLibre(c, 0))"], sortie: "Deux places libres : 3\nTout est pris : 0\nUne seule lampe, libre : 1\nAucune lampe : 0" },
      indices: [
        "Un motif connu : chercher, et répondre dès qu'on trouve.",
        "Une boucle, une question dedans, et un <code>RETOURNER</code> si c'est oui.",
        "Après la boucle, on n'a rien trouvé : c'est là qu'on renvoie 0."
      ],
      reussite: "Tout pris, une seule, aucune : ça tient. Nadir pousse un long soupir. « Il n'y a plus qu'une chose qui me fasse peur, dit-il. Qu'il fasse trop noir. »"
    }
  ],
  fin: "Alors, dans la vallée, un bruit de clés. Puis le craquement d'une allumette. Une bougie, minuscule, au bout d'un bras qui tremble. « J'AI PEUR DU NOIR ! hurle le capitaine Verrou. LE COUVRE-FEU EST LEVÉ ! » Une fenêtre s'allume. Puis dix. Puis toutes.",
  acquis: "Tu sais attaquer un problème neuf en six étapes, choisir le bon motif, et essayer les cas qui cassent tout.",
  suite: "Demain, minuit. Quatre cent soixante-cinq trous dans la glace, quatre cent soixante-quatre lampes. Et deux petites choses dont on n'a aucune nouvelle : une étoile que personne n'a jamais comptée, et une luciole."
};

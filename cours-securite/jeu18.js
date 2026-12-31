/* Leçon 18 — « Dragon méchant », épisode 18 : ce qu'on doit répondre, tout ce qu'on sait sur elle, quand le total est le secret, effacer pour de bon.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "Poisson d'avril",
  decor: "frousse-couronne",
  decorFin: "frousse-the",
  avant: "Le badge du général Estoc a ouvert le journal du guet. Celui où l'on voit qu'ils sont douze.",
  debut: "Samedi, 1er avril. Au guichet, une dame attend son tour. Pas d'échelle, pas de panier, pas d'éponge. Une petite couronne, un peu de travers. Et des lacets rouges. Tu les connais, ces lacets. Tu les as vus tous les jours. « Bonjour, dit-elle. Zélie, reine de Basse-Frousse. Je voudrais savoir ce que vous avez sur moi. »",
  but: "Rendre aux gens ce qui est à eux : ce qu'on sait d'eux.",
  base: `
    CREATE TABLE visites (le TEXT, nom TEXT, metier TEXT, note TEXT);
    INSERT INTO visites VALUES ('2028-03-15', 'la dame', 'gouttières', 'polie'), ('2028-03-16', 'un monsieur', 'aucun', 'gants blancs'), ('2028-03-18', 'la dame', 'journaux', 'prend des notes'), ('2028-03-19', 'la dame', 'brosses', 'pointure 38'), ('2028-03-23', 'la dame', 'plomberie', 'repart par la haie'), ('2028-03-25', 'un monsieur', 'fromage', 'éternue');
    CREATE TABLE guet (numero INTEGER, surnom TEXT);
    INSERT INTO guet VALUES (1, 'un très grand casque'), (2, 'un tout petit casque'), (3, 'un qui boite'), (4, 'casserole en casque'), (5, 'un tambour'), (6, 'une lance tordue'), (7, 'un drapeau recousu'), (8, 'un qui tousse'), (9, 'des moustaches'), (10, 'un qui bâille'), (11, 'une marmite sur le dos'), (12, 'celle qui ferme');`,
  etapes: [
    {
      type: "toucher",
      recit: "« C'est un poisson d'avril ! » dit Fumiste. « C'est l'ennemie ! » dit le guetteur. La régente est debout, toute droite. Elle regarde les lacets, elle aussi. Et c'est toi que tout le monde regarde.",
      demande: "Que lui répond-on ?",
      choix: [
        { t: "Rien : c'est l'ennemie", non: "Ce droit-là ne dépend pas de la personne qui demande. C'est même à cela qu'on le reconnaît." },
        { t: "Tout ce qu'on a écrit sur elle, lisible, sans rien garder pour nous", oui: true },
        { t: "Seulement ce qui nous arrange", non: "Alors ce n'est plus une réponse. C'est une réclame." },
        { t: "« Revenez demain »", non: "Un 1er avril, elle croirait à une plaisanterie. Et elle a déjà attendu dix-huit jours." }
      ],
      indices: [
        "À qui appartient ce qu'on a écrit sur elle ?",
        "Le droit d'accès : savoir ce qu'on a sur soi. Tout.",
        "Une amie, une ennemie, une reine : c'est pareil."
      ],
      reussite: "« Bien », dit la régente. C'est tout ce qu'elle dit. Elle avance une chaise. La reine Zélie s'assied au bord, comme quelqu'un qui n'a pas l'habitude. Ses souliers ne touchent pas tout à fait le sol.",
      trouve: "Droit d'accès : une personne peut demander tout ce qu'on sait d'elle, et l'emporter."
    },
    {
      type: "requete",
      recit: "Tu ouvres la table des visites. On y note tout le monde, depuis le début. Elle y est, sous « la dame », un métier différent chaque jour. On va tout lui donner, dans l'ordre. Même ce qui est un peu gênant.",
      demande: "Sors <code>le</code>, <code>metier</code> et <code>note</code> de toutes les <code>visites</code> où <code>nom</code> vaut <code>la dame</code>, du plus ancien au plus récent.",
      tables: "visites (le, nom, metier, note)",
      solution: "SELECT le, metier, note FROM visites WHERE nom = 'la dame' ORDER BY le",
      trie: true,
      attendu: { colonnes: ["le", "metier", "note"], lignes: [["2028-03-15", "gouttières", "polie"], ["2028-03-18", "journaux", "prend des notes"], ["2028-03-19", "brosses", "pointure 38"], ["2028-03-23", "plomberie", "repart par la haie"]] },
      faux: [
        { t: "SELECT le, metier, note FROM visites ORDER BY le", non: "Tu lui donnes aussi les visites du monsieur en gants blancs. Ce sont les siennes, à lui. Même à lui." },
        { t: "SELECT le, metier FROM visites WHERE nom = 'la dame' ORDER BY le", non: "Et nos remarques ? C'est justement ce qu'on avait envie d'oublier. Elles font partie de ce qu'on a sur elle." },
        { t: "SELECT le, metier, note FROM visites WHERE nom = 'la dame' ORDER BY le DESC", non: "Du plus ancien au plus récent. C'est une histoire, elle se lit dans ce sens." }
      ],
      indices: [
        "Trois colonnes, une condition, un ordre.",
        "La condition porte sur <code>nom</code>. Le texte est entre apostrophes.",
        "Pour finir : <code>ORDER BY le</code>."
      ],
      reussite: "Elle lit. « Pointure 38. Et pourquoi notez-vous cela ? » Personne ne sait. Alors on n'avait pas à l'écrire. Elle ouvre son petit carnet, et le pousse vers toi. À ton tour de lire.",
      trouve: "Minimisation : si l'on ne sait pas dire à quoi sert une donnée, on ne la garde pas."
    },
    {
      type: "toucher",
      recit: "Dans le carnet, il y a nos leçons. Toutes. « Vous fermiez une porte, je rentrais fermer la même. J'ai le même problème que vous. » Elle montre le journal du guet. « Effacez-moi ça, s'il vous plaît. »",
      demande: "Si l'on remplace seulement les douze surnoms par « quelqu'un », que peut-on encore apprendre ?",
      choix: [
        { t: "Rien : on ne reconnaît plus personne", non: "Plus personne, non. Mais compte les lignes." },
        { t: "Leurs surnoms, en cherchant bien", non: "Ceux-là, ils ont vraiment disparu." },
        { t: "Qu'ils sont douze", oui: true },
        { t: "L'heure à laquelle ils se couchent", non: "Elle n'est pas dans cette table. Et ils se couchent très tard, les pauvres." }
      ],
      indices: [
        "Anonymiser retire les noms, et garde les totaux.",
        "D'habitude, c'est ce qu'on veut. Et ici ?",
        "Quel est leur secret, au juste ? Un nom, ou un nombre ?"
      ],
      reussite: "D'habitude, on garde le total, et tout le monde est content. Mais le total, c'est justement leur secret. « Douze », dit-elle. C'est la première fois qu'elle le dit à quelqu'un. Elle a l'air plus légère.",
      trouve: "Anonymiser garde les totaux. Quand c'est le total qui parle, il faut effacer."
    },
    {
      type: "requete",
      recit: "Alors on fait les deux. Les visites comptent dans nos statistiques : on garde les lignes, sans qu'on puisse la reconnaître. Le guet, lui, disparaît. Tu commences par les visites.",
      demande: "Dans <code>visites</code>, là où <code>nom</code> vaut <code>la dame</code> : mets <code>nom</code> à <code>anonyme</code>, et vide <code>note</code> (<code>NULL</code>).",
      tables: "visites (le, nom, metier, note)",
      solution: "UPDATE visites SET nom = 'anonyme', note = NULL WHERE nom = 'la dame'",
      voir: "SELECT nom, count(*) AS visites, count(note) AS notes FROM visites GROUP BY nom ORDER BY nom",
      attendu: { colonnes: ["nom", "visites", "notes"], lignes: [["anonyme", 4, 0], ["un monsieur", 2, 2]] },
      faux: [
        { t: "UPDATE visites SET nom = 'anonyme', note = NULL", non: "Et le monsieur en gants blancs ? Sans condition, tu viens d'effacer notre seule piste." },
        { t: "UPDATE visites SET nom = 'anonyme' WHERE nom = 'la dame'", non: "« Repart par la haie, pointure 38. » On la reconnaît très bien, sans son nom." },
        { t: "DELETE FROM visites WHERE nom = 'la dame'", non: "Quatre visites de moins au total. On voulait oublier <em>qui</em>, pas <em>combien</em>." }
      ],
      indices: [
        "On change des lignes qui existent : <code>UPDATE</code>.",
        "Deux colonnes dans le même <code>SET</code>, séparées par une virgule.",
        "Sans la condition, tout le monde y passe."
      ],
      reussite: "Quatre visites, et personne dedans. Puis le guet : <code>DELETE FROM guet</code>. C'est la régente qui appuie. Elle garde le doigt sur la touche un peu trop longtemps. « Voilà, dit-elle. On n'a jamais su. »"
    }
  ],
  fin: "On fait du thé. La reine Zélie sort de sa poche un papier plié : le feuillet de M. Soit, jeudi 16, neuf heures dix. « Vous le saviez ! Depuis le <em>deuxième jour</em> ! Et vous n'avez rien dit ? — À qui ? dit-elle. S'il vous colle dans son album, le lendemain, c'est moi. »",
  acquis: "Tu sais montrer à quelqu'un ce qu'on sait de lui, et l'effacer sans tricher.",
  suite: "« Ils sont partis le soir du traité, dit la reine. Les trois mille. — Lui aussi, dit la régente. — Il avait peur d'eux ? — Ils avaient peur de lui ? » Un silence. Sur le mur de sa cuisine, il y a une carte postale : une plage. « Tiens, dit Tison. On a la même. »"
};

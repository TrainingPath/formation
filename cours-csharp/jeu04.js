/* Leçon 4 — « La Fausse Note », épisode 4 : ReadLine rend du texte, l'interpolation, TryParse, lire puis afficher.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Le trou du souffleur",
  decor: "scene",
  avant: "Le Grand Orgue respire à nouveau. Mais ce soir, sous le plancher de la scène, quelqu'un chuchote : il répète tout, et ne commence jamais.",
  debut: "C'est le Souffleur. Personne ne l'a jamais vu. Au théâtre, il murmure leur texte à ceux qui l'oublient. « Je n'ai pas de phrases à moi, dit le noir. Pose-moi une question, et je te soufflerai la suite. » Croche lui tend un biscuit. Le noir le prend, très poliment.",
  but: "Apprends à écouter ce qu'on te souffle, et à y répondre.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Première règle : ici, tout ce qu'on entend est du texte. Même un nombre. « Sept », souffle la trappe, et C# se cabre avant d'avoir commencé.",
      demande: "Touche la ligne que C# refuse.",
      choix: [
        { t: "Console.WriteLine(\"Quelle loge ?\");", non: "Une question, affichée pour qu'on y réponde. Rien d'interdit." },
        { t: "string merci = Console.ReadLine();", non: "Ce qu'on entend est un texte, et <code>merci</code> attend un texte. Parfait." },
        { t: "int loge = Console.ReadLine();", oui: true },
        { t: "Console.WriteLine(merci);", non: "On affiche ce qu'on a entendu. C'est permis." }
      ],
      preuve: { lang: "csharp", refuse: true },
      indices: [
        "Que rend <code>Console.ReadLine()</code>, toujours, même si l'on tape un nombre ?",
        "Une des boîtes n'est pas faite pour ce qu'on y met.",
        "« 7 », tapé au clavier, est un texte. Dans un <code>int</code>, il ne rentre pas tout seul."
      ],
      reussite: "<code>ReadLine()</code> rend toujours un <code>string</code>. Pour en faire un nombre, il faut <code>int.Parse</code>. « Sept », répète le Souffleur, avec une patience infinie.",
      trouve: "<code>Console.ReadLine()</code> rend toujours du texte."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Mets un dollar devant, souffle la voix, sinon ils liront les accolades. » Tu essaies les deux façons sur Grave, le vieux dragon basse qui dort au premier balcon.",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["string nom = \"Grave\";", "int loge = 12;", "Console.WriteLine($\"{nom}, loge {loge + 1}\");", "Console.WriteLine(\"{nom}, loge {loge + 1}\");"],
      reponses: ["Grave, loge 13\n{nom}, loge {loge + 1}"],
      faux: [
        { t: "Grave, loge 13\nGrave, loge 13", non: "La seconde n'a pas de <code>$</code>. Rien n'est remplacé : elle s'affiche telle quelle." },
        { t: "Grave, loge 12 + 1\n{nom}, loge {loge + 1}", non: "Entre les accolades, C# calcule. Il affiche le résultat." },
        { t: "{nom}, loge {loge + 1}\nGrave, loge 13", non: "À l'envers : c'est la première qui porte le <code>$</code>." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Un seul signe distingue les deux dernières lignes.",
        "Avec <code>$</code>, chaque accolade est remplacée par sa valeur. On peut même y calculer.",
        "La première fait le calcul. La seconde se recopie, accolades comprises."
      ],
      reussite: "« Grave, loge 13 », dit la première. La seconde lit ses accolades à voix haute. Grave se retourne en ronflant, et son ronflement déplace un piano de trois mètres.",
      trouve: "Grave, la plus basse voix du royaume, dort loge 13."
    },
    {
      type: "toucher", code: true,
      recit: "« Combien de dragons chantent demain ? » demandes-tu à Soupir. « Beaucoup », dit-il. Ce n'est pas un nombre, et <code>int.Parse</code> s'écroulerait. Il faut une oreille plus prudente.",
      demande: "Quel test essaie de convertir, sans jamais s'écrouler ?",
      montre: ["string reponse = Console.ReadLine();    // « beaucoup »", "if (@)", "{", "    Console.WriteLine($\"{n} dragons\");", "}", "else", "{", "    Console.WriteLine(\"Ce n'est pas un nombre.\");", "}"],
      choix: [
        { t: "int.Parse(reponse)", non: "Celle-là exige un nombre. Avec « beaucoup », tout s'arrête. Et elle ne répond pas vrai ou faux." },
        { t: "int.TryParse(reponse)", non: "Où ranger le nombre, s'il y en a un ? Il lui manque une boîte de sortie." },
        { t: "int.TryParse(reponse, out int n)", oui: true },
        { t: "reponse.TryParse(out int n)", non: "Un texte ne sait pas faire ça. C'est au type <code>int</code> qu'il faut le demander." }
      ],
      preuve: { lang: "csharp", entree: "beaucoup", sortie: "Ce n'est pas un nombre." },
      indices: [
        "« Essayer », en anglais, se dit <code>try</code>.",
        "Cette méthode répond vrai ou faux, et range le nombre dans une boîte à part.",
        "La boîte à part s'annonce avec <code>out</code>."
      ],
      reussite: "« Ce n'est pas un nombre. — Je sais, dit Soupir. C'est une tristesse. » Le programme, lui, tient bon, et attend la suite.",
      trouve: "<code>int.TryParse(texte, out int n)</code> essaie, et répond vrai ou faux."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Soudain, tout l'opéra se tait. Un silence épais, anormal. Quelque part là-haut, quelqu'un ouvre la bouche, et rien n'en sort. « Demande où, souffle le noir. Vite ! »",
      demande: "Lis un entier au clavier dans <code>loge</code>. Puis affiche <code>Loge 7 !</code>, avec la valeur de <code>loge</code> à la place du 7.",
      reponses: ["int loge = int.Parse(Console.ReadLine());\nConsole.WriteLine($\"Loge {loge} !\");", "int loge = int.Parse(Console.ReadLine());\nConsole.WriteLine(\"Loge \" + loge + \" !\");"],
      faux: [
        { t: "int loge = Console.ReadLine();\nConsole.WriteLine($\"Loge {loge} !\");", non: "Ce que tu lis est un texte. Il faut le convertir avant de le ranger dans un <code>int</code>." },
        { t: "int loge = int.Parse(Console.ReadLine());\nConsole.WriteLine(\"Loge {loge} !\");", non: "Sans <code>$</code>, tu annonces « Loge {loge} ! », accolades comprises. Personne ne trouvera." },
        { t: "string loge = Console.ReadLine();\nConsole.WriteLine($\"Loge {loge} !\");", marche: true, non: "Ça s'affiche bien, mais <code>loge</code> est resté un texte. On voulait un entier." },
        { t: "int loge = int.Parse(Console.ReadLine());\nConsole.WriteLine(\"Loge 7 !\");", non: "Et si la réponse était 12 ? Affiche ce qu'il y a dans <code>loge</code>." }
      ],
      preuve: { lang: "csharp", entree: "12", sortie: "Loge 12 !", dans: ["@"] },
      indices: [
        "Deux lignes : lire et convertir, puis afficher.",
        "La lecture se met à l'intérieur de la conversion : <code>int.Parse(…)</code>.",
        "Pour l'affichage, un <code>$</code> devant les guillemets, et <code>{loge}</code> dedans."
      ],
      reussite: "« Loge 7 ! » Tu montes les marches quatre à quatre. Croche, couic-couic-couic, juste derrière. Contretemps part dans l'autre sens."
    }
  ],
  fin: "Aria est debout, la tête renversée, la gorge tendue. Elle chante de toutes ses forces. On n'entend que la neige. La porte s'ouvre derrière toi : le Maestro, impeccable, une tasse de tisane à la main. « Pauvre Aria, dit-il en la lui tendant. Un courant d'air, sans doute. »",
  acquis: "Tu sais lire ce qu'on te dit, le convertir sans danger, et répondre avec les bonnes valeurs.",
  suite: "Sa voix n'est pas enrouée : elle n'est plus là. Sur le velours, un fil de coton blanc. Croche le compare à ses gants, puis aux tiens, puis à ceux de tout l'orchestre. Tous pareils. « Alors, dit-elle, il va falloir interroger tout le monde. »"
};

/* Leçon 19 — « Les Presque », épisode 19 : refactorer sous les tests, clauses de garde, un petit pas, plus de doublon.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "Changer tout, sans rien changer",
  decor: "salle-preuve",
  decorFin: "maison-rangee",
  avant: "Preuve sait, maintenant. Elle est arrivée au port le lendemain du jour où l'autre est partie. Elle a regardé ses mains, elle a dit « Ah », et elle est restée. On ne jette pas. On répare.",
  debut: "« Je suis une copie. C'est noté. » Elle a ouvert son carnet à une page neuve. « Je ne veux rien perdre de ce que je sais faire. Mais la façon dont c'est fait, là-dedans… » Elle fait une grimace. « C'est un peu emmêlé. » Elle pousse le carnet vers toi. « On range ? »",
  but: "Range Preuve, sans rien changer à ce qu'elle fait.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Un Presque garde l'apparence, et change le résultat, récite-t-elle. Nous, on fait le contraire. » Pour s'échauffer, on récrit le prix des barques, sur une seule ligne sans <code>if</code>.",
      demande: "Laquelle rend toujours la même chose que l'ancienne ?",
      montre: ["def avant(jours):", "    return jours * 3 if jours <= 5 else 15 + (jours - 5) * 2", "", "def apres(jours):", "    return @"],
      choix: [
        { t: "jours * 3", non: "Plus court, et faux dès le sixième jour. On a pêché un passeur pour moins que cela." },
        { t: "15 + (jours - 5) * 2", non: "Pour un seul jour, il réclamerait sept pièces au lieu de trois." },
        { t: "min(jours, 5) * 3 + max(jours - 5, 0) * 2", oui: true }
      ],
      preuve: { lang: "python", sortie: "pareil, 40 fois", dans: ["@", "print(\"pareil, 40 fois\" if all(avant(j) == apres(j) for j in range(1, 41)) else \"différent\")"] },
      indices: [
        "Essaie-les avec un jour, puis avec sept.",
        "Un jour : trois pièces. Sept jours : dix-neuf.",
        "Il faut une part à trois pièces, et une part à deux, qui peut être nulle."
      ],
      reussite: "Quarante durées essayées, quarante fois le même prix. Sur le quai, personne ne verra la différence. C'est justement le but.",
      trouve: "Refactorer : changer la structure du code, jamais ce qu'il fait."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Sa façon d'ouvrir la porte, le soir : trois <code>if</code> l'un dans l'autre. « Quand on frappe, avoue-t-elle, il me faut une minute pour retrouver la poignée. »",
      demande: "Écarte les deux derniers cas, un par un, comme on a écarté le premier.",
      montre: ["def avant(nom, heure, mouille):", "    if nom is not None:", "        if heure < 22:", "            if not mouille:", "                return \"entrez\"", "    return \"non\"", "", "def apres(nom, heure, mouille):", "    if nom is None:", "        return \"non\"", "    @", "    return \"entrez\""],
      reponses: ["if heure >= 22:\n    return \"non\"\nif mouille:\n    return \"non\"", "if mouille:\n    return \"non\"\nif heure >= 22:\n    return \"non\"", "if heure >= 22 or mouille:\n    return \"non\""],
      faux: [
        { t: "if heure < 22:\n    return \"non\"\nif mouille:\n    return \"non\"", non: "Elle n'ouvre plus que la nuit. On écarte le cas <em>gênant</em> : la condition se retourne." },
        { t: "if heure > 22:\n    return \"non\"\nif mouille:\n    return \"non\"", non: "À vingt-deux heures pile, l'ancienne disait déjà non. Toujours au bord." },
        { t: "if mouille:\n    return \"non\"", non: "Il en manque une : elle ouvrirait à trois heures du matin." }
      ],
      preuve: { lang: "python", sortie: "pareil, 96 fois", dans: ["@", "cas = [(n, h, m) for n in (None, \"Rame\") for h in range(24) for m in (True, False)]", "print(\"pareil,\", len(cas), \"fois\" if all(avant(*c) == apres(*c) for c in cas) else \"différent\")"] },
      indices: [
        "Un <code>if</code> par cas gênant, et on répond non tout de suite.",
        "Trop tard : à partir de vingt-deux heures.",
        "Puis les gens mouillés."
      ],
      reussite: "On frappe, elle ouvre. « Oh », dit Preuve, la main sur la poignée. Elle ouvre et ferme la porte six fois de suite, pour le plaisir.",
      trouve: "Clauses de garde : on écarte les cas gênants d'abord, et le cœur reste à plat."
    },
    {
      type: "toucher",
      recit: "« Je n'ouvre pas aux gens <em>mouillés</em> ? relit-elle. C'est idiot. J'enlève. » Elle range encore, elle enlève, et la lampe passe au rouge. À cause du rangement, ou de l'idée ? On ne sait plus.",
      demande: "Que fait-on ?",
      choix: [
        { t: "On cherche ce qui a cassé, et on rafistole jusqu'au vert", non: "On y passera la nuit. Il y a deux minutes, tout marchait." },
        { t: "On enlève la fiche rouge : elle est dépassée", non: "Voilà. On a cassé le thermomètre, et la fièvre est tombée." },
        { t: "On revient au dernier vert, et on refait plus petit : le rangement d'abord, l'idée après", oui: true }
      ],
      indices: [
        "Deux choses ont changé à la fois.",
        "Le dernier moment où tout allait bien n'est pas loin.",
        "Un pas pour la forme. Puis, à part, un pas pour le sens."
      ],
      reussite: "Deux minutes en arrière, et tout est vert. On range. Quand c'est fini, alors seulement, elle enlève les gens mouillés de sa liste, avec sa propre fiche. « Entrez, dit-elle au lac. »",
      trouve: "Un petit pas, les tests, un commit. Rouge ? On annule, et on recommence en plus petit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste le pain. Elle l'a appris deux fois : pour le matin, et pour le soir, à moitié prix. « Le jour où Mie changera la règle, soupire-t-elle, je serai juste le matin, et fausse le soir. »",
      demande: "Récris la dernière ligne : même prix, mais que le calcul n'existe plus qu'une fois.",
      montre: ["def du_matin(pains):", "    return pains * 2 if pains < 12 else (pains - 2) * 2", "", "# avant : return (pains * 2 if pains < 12 else (pains - 2) * 2) // 2", "def du_soir(pains):", "    @"],
      reponses: ["return du_matin(pains) // 2", "return du_matin(pains) / 2"],
      faux: [
        { t: "return (pains * 2 if pains < 12 else (pains - 2) * 2) // 2", non: "C'est la même ligne qu'avant. Le calcul est toujours écrit deux fois." },
        { t: "return du_matin(pains)", non: "Le soir, c'est moitié prix. Mie t'a vu." },
        { t: "return pains", non: "Joli, et juste… jusqu'à onze. À la douzaine, deux pains sont offerts, même le soir." }
      ],
      preuve: { lang: "python", sortie: "pareil, 50 fois\nMie change la règle, et le soir suit", dans: ["@", "avant = lambda pains: (pains * 2 if pains < 12 else (pains - 2) * 2) // 2", "print(\"pareil, 50 fois\" if all(avant(p) == du_soir(p) for p in range(1, 51)) else \"différent\")", "du_matin = lambda pains: 100", "print(\"Mie change la règle,\", \"et le soir suit\" if du_soir(1) == 50 else \"et le soir ne le sait pas\")"] },
      indices: [
        "Le calcul est déjà fait, juste au-dessus. Il a un nom.",
        "On peut appeler une fonction dans une autre.",
        "Puis on divise par deux."
      ],
      reussite: "Une seule recette, deux façons de s'en servir. Preuve referme le carnet. Tout ce qu'elle savait, elle le sait encore. Elle a seulement plus de place. « Pour quoi faire ? » demande-t-elle, un peu inquiète."
    }
  ],
  fin: "Elle a dormi. Trois heures, la première nuit, et elle a trouvé cela très long. Elle a ouvert les volets, changé les draps, jeté la tasse. Quand elle se penche sur l'eau, il n'y a toujours personne à côté de toi. « C'est normal, dit-elle. C'est moi, le reflet. »",
  acquis: "Tu sais refactorer : petits pas, tests verts avant et après, et jamais deux intentions à la fois.",
  suite: "Un télégramme, glissé sous la porte de la capitainerie. La grande ville s'étonne : un port où plus personne ne disparaît ? Elle envoie trois inspecteurs, dimanche. Ils vérifieront tout le monde. « Combien de questions ? demande Tison. — Toutes », dit Preuve."
};

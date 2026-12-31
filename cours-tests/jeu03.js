/* Leçon 3 — « Les Presque », épisode 3 : les noms que pytest reconnaît, lire un échec, n'en lancer que quelques-uns.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "La Lampe travaille seule",
  decor: "port-24",
  avant: "À Reste-Là, des Presque ont pris la place des gens. L'inspectrice Preuve les démasque avec des questions bien posées. Le passeur et la boulangère sont redevenus des flaques.",
  debut: "La Lampe s'appelle pytest. On la pose au milieu de la pièce, on lui dit où sont les fiches, et elle les joue toutes, l'une après l'autre. Verte, tout va bien. Rouge, elle dit laquelle, et pourquoi. Mais elle ne lit que les fiches dont le nom lui convient.",
  but: "Range les fiches, et apprends à lire la Lampe.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tison a rangé la sienne à sa façon. La Lampe est restée éteinte. « <em>No tests ran</em> », dit-elle. Elle n'a rien vu du tout.",
      demande: "Sous quel nom la Lampe trouvera-t-elle la fiche ?",
      montre: ["tests/@"],
      choix: [
        { t: "tarifs.py", non: "Rien ne dit que c'est une fiche de test." },
        { t: "tarifs_tests.py", non: "Presque ! Elle cherche <code>test_</code> au début. Avec un « s » à la fin, elle passe devant sans s'arrêter." },
        { t: "test_tarifs.py", oui: true },
        { t: "questions_tarifs.py", non: "Elle ne connaît pas ce mot-là." }
      ],
      preuve: { lang: "bash", sortie: "1 passed", dans: ["mkdir tests", "cat > nom.txt <<'FIN'", "@", "FIN", "page \"$(cat nom.txt)\" \"def test_trois_jours():\" \"    assert 3 * 3 == 9\"", "pytest -q tests | tail -1 | sed 's/ in .*//'"] },
      indices: [
        "Le mot-clé vient au début.",
        "C'est le même que pour les fonctions.",
        "<code>test_</code>, puis ce qu'on teste."
      ],
      reussite: "La Lampe cligne, trouve la fiche, la joue. Verte. Il suffisait d'une étiquette au bon endroit.",
      trouve: "Fichier <code>test_….py</code>, fonction <code>test_…</code> : sinon, pytest ne voit rien."
    },
    {
      type: "toucher",
      recit: "Dans la remise du passeur, un second passeur, tout neuf. Il a remplacé l'autre pendant la nuit. La Lampe l'a déjà interrogé. Voici ce qu'elle a écrit.",
      demande: "Pour sept jours, qu'a-t-il répondu ?",
      montre: [".F [100%]", "    def test_moins_cher_apres_cinq_jours():", ">       assert prix_barque(7) == 19", "E       assert 21 == 19", "E        +  where 21 = prix_barque(7)", "test_barque.py:7: AssertionError", "1 failed, 1 passed"],
      choix: [
        { t: "19", non: "C'est ce qu'on <em>exigeait</em>. À gauche du double égal, il y a ce qu'on a obtenu." },
        { t: "7", non: "C'est le nombre de jours, et le numéro de la ligne. Une coïncidence." },
        { t: "21", oui: true }
      ],
      preuve: { lang: "bash", avant: ["page barque.py \"def prix_barque(jours):\" \"    return jours * 3\"", "page test_barque.py \"from barque import prix_barque\" \"\" \"def test_trois_jours():\" \"    assert prix_barque(3) == 9\" \"\" \"def test_moins_cher_apres_cinq_jours():\" \"    assert prix_barque(7) == 19\""], ecran: ["pytest -q | sed '/^=/d; /^_/d; /^FAILED/d; /^$/d; s/ in [0-9.]*s$//; s/  *\\[100%\\]/ [100%]/'"], dans: ["python3 -c \"from barque import prix_barque; print(prix_barque(7))\""] },
      indices: [
        "La ligne qui commence par <code>&gt;</code> est celle qui a raté.",
        "Les lignes <code>E</code> disent ce que valaient les deux côtés.",
        "Obtenu, puis attendu."
      ],
      reussite: "Un point : vert. Un F : rouge. Puis la ligne, puis les deux nombres. La Lampe ne dit jamais « c'est lui ». Elle dit : « voici ce qu'il a répondu ».",
      trouve: "Dans <code>E assert 21 == 19</code> : obtenu à gauche, attendu à droite."
    },
    {
      type: "toucher", code: true,
      recit: "Il y a déjà quarante fiches. Preuve n'en veut qu'une, celle dont le nom contient « degressif ». Elle n'a pas envie de tout relire à chaque fois.",
      demande: "Quelle commande choisir ?",
      montre: ["@"],
      choix: [
        { t: "pytest degressif", non: "La Lampe cherche un dossier qui s'appellerait ainsi. Il n'y en a pas." },
        { t: "pytest -v degressif", non: "<code>-v</code> la rend plus bavarde, pas plus sélective." },
        { t: "pytest -k degressif", oui: true },
        { t: "pytest --degressif", non: "Elle ne connaît pas cette option. Il lui faut une lettre, puis le mot cherché." }
      ],
      preuve: { lang: "bash", sortie: "1 passed, 2 deselected", dans: ["page test_barque.py \"def test_trois_jours():\" \"    pass\" \"def test_tarif_degressif():\" \"    pass\" \"def test_zero_jour():\" \"    pass\"", "(", "@", ") 2>&1 | tail -1 | sed 's/=//g; s/ in [0-9.]*s//; s/^ *//; s/ *$//'"] },
      indices: [
        "Une option, une lettre.",
        "La lettre <em>k</em>, comme <em>keyword</em> : le mot-clé.",
        "Le mot vient juste après."
      ],
      reussite: "Une fiche jouée, trente-neuf laissées dans la boîte. « On en choisit une pour chercher, dit Preuve. Mais avant de dormir, on les rejoue toutes. »",
      trouve: "<code>pytest</code> : toutes. <code>pytest -k mot</code> : celles dont le nom contient ce mot."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le nouveau passeur a corrigé une faute : pour sept jours, il répond 19. Il a dû entendre parler de l'autre. Mais Preuve l'a vu hésiter, au sixième jour.",
      demande: "Écris une fiche entière, en deux lignes : pour 6 jours, <code>prix_barque</code> doit rendre 17.",
      reponses: ["def test_six_jours():\n    assert prix_barque(6) == 17", "def test_le_sixieme_jour_coute_deux_pieces():\n    prix = prix_barque(6)\n    assert prix == 17"],
      faux: [
        { t: "def six_jours():\n    assert prix_barque(6) == 17", non: "La question est bonne. Mais sous ce nom, la Lampe ne la verra pas." },
        { t: "def test_six_jours():\n    assert prix_barque(6) == 18", non: "Une pièce de trop : quinze pour cinq jours, puis deux." },
        { t: "def test_six_jours():\n    print(prix_barque(6))", non: "Tu lui fais dire son prix, et tu ne le compares à rien." },
        { t: "def test_trois_jours():\n    assert prix_barque(3) == 9", non: "Il est irréprochable sur trois jours. Ils le sont tous." }
      ],
      preuve: { lang: "python", sortie: "la règle : vert\nle nouveau passeur : rouge", dans: ["def vrai(jours): return jours * 3 if jours <= 5 else 15 + (jours - 5) * 2", "def presque(jours): return jours * 3 if jours <= 6 else 15 + (jours - 5) * 2", "@", "essayer(\"la règle\", prix_barque=vrai)", "essayer(\"le nouveau passeur\", prix_barque=presque)"] },
      indices: [
        "<code>def</code>, un nom qui commence bien, des parenthèses, deux-points.",
        "Puis une ligne décalée, qui exige.",
        "Quinze pièces pour cinq jours, deux de plus pour le sixième."
      ],
      reussite: "Il se trompait d'un seul jour. Un seul. « Ils apprennent », dit Preuve. Pour la première fois, elle a l'air inquiète."
    }
  ],
  fin: "La flaque file entre les planches, plus vite que la première. Vous vous penchez. L'eau est noire et plate. Les maisons s'y reflètent, avec toutes leurs fenêtres allumées. Tison compte. Il recompte, le nez en l'air, puis le nez dans l'eau. « C'est drôle », dit-il. Il ne dit pas quoi.",
  acquis: "Tu sais nommer un test, le lancer, et lire ce que dit un échec.",
  suite: "« Cinq, il était juste. Six, il était faux. Sept, il était juste de nouveau. » Preuve aligne trois cailloux sur le quai, et pose le doigt entre les deux premiers. « Ils n'habitent jamais au milieu. Cherchez au bord. Toujours au bord. »"
};

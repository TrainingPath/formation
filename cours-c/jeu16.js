/* Leçon 16 — « Le Casse à l'envers », épisode 16 : fopen et ses modes, fprintf, fclose, fgets.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "Le registre du Tas",
  decor: "tas",
  avant: "Enfant, Maraude a pris une bille au dragon, et laissé une promesse : « Je reviens demain. » C'était il y a soixante ans.",
  debut: "Le registre est posé contre la patte du dragon, avec un ruban pour marquer la page. « On ouvre, on lit, on <em>referme</em>, récite Flèche. Et l'on fait très attention à la façon d'ouvrir. Il y en a une qui efface tout. » Maraude s'est assise par terre. Elle veut que ce soit toi qui lises.",
  but: "Retrouve la bille dans le registre.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une seule lettre décide de tout : lire, écrire à la fin, ou recommencer à neuf. Soixante ans d'écriture dépendent de la prochaine.",
      demande: "Quel mode permet de lire sans rien abîmer ?",
      montre: ["FILE *f = fopen(\"registre.txt\", @);", "char ligne[80];", "if (f != NULL && fgets(ligne, sizeof(ligne), f) != NULL) {", "    printf(\"%s\", ligne);", "}"],
      choix: [
        { t: "\"w\"", non: "Les pages sont blanches. Toutes. Flèche a poussé un cri que seuls les lézards entendent. Recommence, vite." },
        { t: "\"a\"", non: "On écrirait à la suite, sans rien perdre. Mais on n'y lit pas." },
        { t: "\"r\"", oui: true },
        { t: "'r'", non: "La bonne lettre, mais seule. <code>fopen</code> attend un texte, avec son silence au bout." }
      ],
      preuve: { lang: "c", sortie: "parapluie;Basile", dans: ["FILE *avant = fopen(\"registre.txt\", \"w\");", "fprintf(avant, \"parapluie;Basile\\n\");", "fclose(avant);", "@"] },
      indices: [
        "Lire, écrire, ajouter : trois mots anglais, trois lettres.",
        "Lire se dit <em>read</em>.",
        "Un texte se met entre guillemets, même s'il n'a qu'une lettre."
      ],
      reussite: "Première page : « Parapluie, laissé par Basile. » L'encre est très bleue, et l'écriture très droite, pour une griffe pareille.",
      trouve: "<code>\"r\"</code> lit, <code>\"a\"</code> ajoute à la fin, <code>\"w\"</code> efface et recommence."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Flèche tient son propre journal, sur un coin de page. Il l'a ouvert trois fois cette semaine. La troisième, il était fatigué, et il a pris la mauvaise lettre.",
      demande: "Que contient <code>journal.txt</code> à la fin ?",
      montre: ["FILE *f = fopen(\"journal.txt\", \"w\");", "fprintf(f, \"lundi\\n\");", "fclose(f);", "f = fopen(\"journal.txt\", \"a\");", "fprintf(f, \"mardi\\n\");", "fclose(f);", "f = fopen(\"journal.txt\", \"w\");", "fprintf(f, \"jeudi\\n\");", "fclose(f);"],
      reponses: ["jeudi"],
      faux: [
        { t: "lundi\nmardi\njeudi", non: "Regarde la lettre de la troisième ouverture : elle ne garde rien." },
        { t: "mardi\njeudi", non: "Elle efface tout ce qui précède, pas seulement le début." },
        { t: "lundi\nmardi", non: "Il a bien écrit une dernière fois." }
      ],
      preuve: { lang: "c", dans: ["@", "f = fopen(\"journal.txt\", \"r\");", "char lu[80];", "while (fgets(lu, sizeof(lu), f) != NULL) printf(\"%s\", lu);", "fclose(f);"] },
      indices: [
        "Suis le contenu du fichier après chaque <code>fclose</code>.",
        "Après la deuxième ouverture, il y a deux jours.",
        "La troisième recommence à neuf."
      ],
      reussite: "Jeudi, tout seul. « Lundi était très bien, pourtant, dit Flèche. Il avait plu. »",
      trouve: "<code>fclose</code> après chaque ouverture : sinon, l'encre peut manquer."
    },
    {
      type: "ordonner", code: true,
      recit: "Au Tas, les visiteurs signent. Même la nuit, même en uniforme volé. C'est la règle, et Flèche ne transige pas. Mais si le registre ne s'ouvre pas, on n'insiste pas : on repart.",
      demande: "Remets les lignes de <code>signer</code> dans l'ordre.",
      montre: ["int signer(const char *nom) {", "    @", "    return 0;", "}"],
      morceaux: [
        "FILE *f = fopen(nom, \"a\");",
        "if (f == NULL) return 1;",
        "fprintf(f, \"visite de nuit\\n\");",
        "fclose(f);"
      ],
      preuve: { lang: "c", sortie: "0\nvisite de nuit\n1", dans: ["@", "int main(void) {", "    char lu[80];", "    printf(\"%d\\n\", signer(\"visites.txt\"));", "    FILE *f = fopen(\"visites.txt\", \"r\");", "    while (fgets(lu, sizeof(lu), f) != NULL) printf(\"%s\", lu);", "    fclose(f);", "    printf(\"%d\\n\", signer(\"absent/visites.txt\"));", "    return 0;", "}"] },
      indices: [
        "Ouvrir d'abord. Fermer en dernier.",
        "Avant d'écrire, il faut savoir si l'ouverture a réussi.",
        "Ouvrir, vérifier, écrire, fermer."
      ],
      reussite: "« Visite de nuit. Quatre. » Maraude tend la main vers la plume, hésite, et la repose. « Je signerai après », dit-elle.",
      trouve: "Ouvrir, vérifier, s'en servir, fermer. Toujours dans cet ordre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Maintenant, tout lire. Page après page, jusqu'à la bille. La ligne se range dans <code>ligne</code>, et l'on s'arrête quand il n'y a plus rien.",
      demande: "Écris la boucle qui lit <code>f</code> ligne par ligne avec <code>fgets</code>, et affiche chaque ligne telle quelle.",
      montre: ["FILE *f = fopen(\"registre.txt\", \"r\");", "if (f == NULL) return 1;", "char ligne[128];", "@", "fclose(f);"],
      reponses: [
        "while (fgets(ligne, sizeof(ligne), f) != NULL) {\n    printf(\"%s\", ligne);\n}",
        "while (fgets(ligne, sizeof(ligne), f) != NULL) printf(\"%s\", ligne);",
        "while (fgets(ligne, sizeof(ligne), f)) {\n    printf(\"%s\", ligne);\n}",
        "while (fgets(ligne, sizeof(ligne), f)) printf(\"%s\", ligne);",
        "while (fgets(ligne, sizeof ligne, f) != NULL) {\n    printf(\"%s\", ligne);\n}",
        "while (fgets(ligne, 128, f) != NULL) {\n    printf(\"%s\", ligne);\n}",
        "while (fgets(ligne, 128, f) != NULL) printf(\"%s\", ligne);"
      ],
      faux: [
        { t: "if (fgets(ligne, sizeof(ligne), f) != NULL) {\n    printf(\"%s\", ligne);\n}", non: "Une seule ligne, et tu refermes. La bille est peut-être à la suivante." },
        { t: "while (fgets(ligne, sizeof(ligne), f) == NULL) {\n    printf(\"%s\", ligne);\n}", non: "<code>NULL</code>, c'est quand il n'y a plus rien à lire. Tu t'arrêtes avant d'avoir commencé." },
        { t: "while (fgets(f, sizeof(ligne), ligne) != NULL) {\n    printf(\"%s\", ligne);\n}", non: "L'ordre : où ranger, combien au maximum, d'où ça vient." },
        { t: "while (fgets(ligne, sizeof(ligne), f) != NULL) {\n    printf(\"%s\\n\", ligne);\n}", non: "Chaque ligne lue garde déjà son retour à la ligne. Tu en ajoutes un second." },
        { t: "while (f != NULL) {\n    printf(\"%s\", ligne);\n}", non: "Le registre reste ouvert, donc c'est toujours vrai. Et tu n'as rien lu." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "bouton;le facteur\nchausson;Colin\nbille;Maraude", dans: ["FILE *g = fopen(\"registre.txt\", \"w\");", "fprintf(g, \"bouton;le facteur\\nchausson;Colin\\nbille;Maraude\\n\");", "fclose(g);", "@"] },
      indices: [
        "Une boucle « tant que » : tant que la lecture rend autre chose que <code>NULL</code>.",
        "<code>fgets</code> prend trois choses : où ranger, la taille, le fichier.",
        "Dans le corps, un <code>printf</code> avec <code>%s</code>, sans ajouter de retour à la ligne."
      ],
      reussite: "Bouton, chausson… « Bille bleue. À Maraude, sept ans. Retour : demain. » Et avant la date, un mot. Tu le relis. <em>Prêtée</em>."
    }
  ],
  fin: "« Prêtée ? répète Maraude. Non. Je l'ai <em>volée</em>. C'était mon premier coup. J'ai bâti ma vie là-dessus. » Flèche montre l'encre bleue, bien droite. « C'est son écriture, madame. Il vous l'a prêtée. » Le silence est tel qu'on entend briller les cuillères.",
  acquis: "Tu sais ouvrir un fichier, y lire, y écrire, et le refermer.",
  suite: "« J'ai préféré être une voleuse, dit enfin Maraude. Une voleuse, personne ne l'attend. » Là-haut, la voix s'arrête. Pas au bout, comme d'habitude. Au milieu. « … quatre mille cent… » Plus rien."
};

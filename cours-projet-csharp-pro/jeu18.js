/* Leçon 18 — « Contre vents et petites marées », épisode 18 : la durée d'un pipeline, personne ne passe outre, couper le v, envoyer l'étiquette.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "Qui tire la Chaîne",
  decor: "marees-boules",
  decorFin: "marees-tourbillon",
  avant: "Au fond de la mer, il est écrit « 25 LITRES ». La capitaine en a ri. La chanson dit : <em>Qui tire la Chaîne emporte la mer.</em>",
  debut: "Mardi. La Chaîne monte jusqu'au ciel, boule après boule, chacune grosse comme une baleine. Il suffit d'en faire le tour. <em>L'Insubmersible</em> est arrivé le premier. Il n'en fait pas le tour : il s'y amarre. « On ne répète pas ! crie Pavois. On <em>réussit</em> ! La mer, la vraie, je l'emporte ! »",
  but: "Publier une version, dans les règles, avant qu'il ne soit trop tard.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Radoub déroule tout son contrôle, une dernière fois. Trois travaux partent en même temps, et l'image attend qu'ils soient tous verts. On surveille Pavois du coin de l'œil. Il fait un nœud.",
      demande: "Combien de minutes, du début à la fin ?",
      montre: ["tests    : 4 min  ┐", "qualite  : 1 min  ┤ en même temps", "securite : 2 min  ┘", "image    : 3 min    quand les trois sont verts"],
      reponses: ["7", "7 min", "7 minutes"],
      faux: [
        { t: "10", non: "Tu les fais passer l'un après l'autre. Les trois premiers courent côte à côte." },
        { t: "4", non: "Et l'image ? Elle ne commence qu'après." },
        { t: "3", non: "Elle ne peut pas partir avant les autres : elle les attend." }
      ],
      preuve: { lang: "bash", dans: ["cat > plan <<'FIN'", "@", "FIN", "attendre() { sleep \"$(grep \"^$1 \" plan | grep -o '[0-9]*' | head -1 | awk '{ print $1 / 5 }')\"; }", "debut=$(date +%s%N); attendre tests & attendre qualite & attendre securite & wait; attendre image", "echo $(( ( $(date +%s%N) - debut + 100000000 ) / 200000000 ))"], sortie: "7" },
      indices: [
        "Quand trois coureurs partent ensemble, on attend le plus lent.",
        "Ensuite, l'image court toute seule.",
        "Le plus lent des trois, plus l'image."
      ],
      reussite: "Sept minutes. On a le temps de les attendre. À quarante, tout le monde aurait trouvé une bonne raison de passer à côté. Pavois tire sur son nœud, pour voir.",
      trouve: "En parallèle, on attend le plus lent. Une chaîne courte, on s'en sert."
    },
    {
      type: "toucher",
      recit: "« Fusionnez-moi ça dans <code>main</code>, sans relecture ! » crie le commodore. Il est administrateur : il a tous les droits. Mais sur la branche, quelqu'un a coché une case exprès pour les gens comme lui.",
      demande: "Laquelle ?",
      choix: [
        { t: "« Exiger une relecture »", non: "Elle arrête tout le monde, sauf les chefs. Un administrateur passe par-dessus, si on l'y autorise." },
        { t: "« Exiger une branche à jour »", non: "La sienne est à jour. C'est lui qui est en retard sur les règles." },
        { t: "« Personne ne passe outre, chefs compris »", oui: true }
      ],
      indices: [
        "Les règles sont déjà là. Il veut s'en dispenser.",
        "Quelle case parle des <em>exceptions</em> ?",
        "Celle qui dit qu'il n'y en a pas."
      ],
      reussite: "La barrière ne bouge pas. Pavois lui explique qui il est. La barrière ne bouge toujours pas. Alors il se retourne vers la Chaîne. Elle, personne ne l'a protégée.",
      trouve: "Une règle dont les chefs sont dispensés n'est pas une règle."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Vite, notre version. L'étiquette s'appelle <code>v1.0.0</code>, mais sur la caisse on ne veut que les chiffres. Le shell sait couper le <em>début</em> d'un mot. Là-bas, la corde se tend. On entend un drôle de bruit, sous l'eau.",
      demande: "Donne à VERSION le nom de l'étiquette, sans son v.",
      montre: ["GITHUB_REF_NAME=v1.0.0", "VERSION=@", "echo \"sur la caisse : $VERSION\""],
      reponses: ["${GITHUB_REF_NAME#v}", "\"${GITHUB_REF_NAME#v}\""],
      faux: [
        { t: "${GITHUB_REF_NAME%v}", non: "Ce signe-là coupe à la <em>fin</em>. Il n'y a pas de v à la fin." },
        { t: "${GITHUB_REF_NAME}", non: "Le nom entier, avec son v. Il manque le couteau, juste avant l'accolade." },
        { t: "GITHUB_REF_NAME#v", non: "Sans le dollar et les accolades, le shell recopie bêtement ce que tu as écrit." },
        { t: "${GITHUB_REF_NAME/v}", marche: true, non: "Ça marche ici ! Mais il coupe le premier v venu, où qu'il soit. Prends le signe qui ne regarde que le début." }
      ],
      preuve: { lang: "bash", sortie: "sur la caisse : 1.0.0" },
      indices: [
        "Entre les accolades : le nom, puis un signe, puis ce qu'on coupe.",
        "Le signe ressemble à une petite grille : c'est un dièse.",
        "<code>${NOM…v}</code>"
      ],
      reussite: "<code>1.0.0</code>. La caisse a son numéro, le code a son étiquette, et les deux racontent la même histoire. « Trois… » fait la voix de Pavois.",
      trouve: "<code>${NOM#v}</code> : le nom, sans son v de devant."
    },
    {
      type: "ecrire", comme: "code",
      recit: "L'étiquette est posée. Mais elle est restée <em>ici</em>, chez nous. Tant qu'elle n'arrive pas là-bas, rien ne se publie. « Deux… » La capitaine a pris la barre. Vigie a pris la main de la capitaine.",
      demande: "Envoie l'étiquette v1.0.0 à origin.",
      montre: ["git tag v1.0.0", "@"],
      reponses: ["git push origin v1.0.0", "git push origin --tags", "git push --tags origin", "git push origin tag v1.0.0"],
      faux: [
        { t: "git push origin main", non: "La branche y est déjà. L'étiquette, elle, reste sur ton bureau." },
        { t: "git push v1.0.0", non: "À qui ? Il manque le nom du dépôt de là-bas." },
        { t: "git push origin 1.0.0", non: "Le petit v fait partie du nom de l'étiquette. C'est sur la caisse qu'on l'enlève." }
      ],
      preuve: { lang: "bash", dans: ["git init -q --bare ../quai.git; carnet; git branch -M main; page a.txt un; photo un; git remote add origin ../quai.git; git push -q origin main", "{", "@", "} > /dev/null 2>&1 || true", "git ls-remote origin | grep -o \"refs/tags/v.*\" || echo \"aucune étiquette, là-bas\""], sortie: "refs/tags/v1.0.0" },
      indices: [
        "« Pousser », en anglais, comme pour une branche.",
        "D'abord à qui : <code>origin</code>.",
        "Puis quoi : le nom de l'étiquette, avec son v."
      ],
      reussite: "Partie ! Là-bas, une caisse toute neuve, construite, scannée, rangée. « Un ! » Pavois a tiré."
    }
  ],
  fin: "Il y a eu un énorme <em>plop</em>. Puis la mer s'est mise à tourner, en rond, de plus en plus vite, de plus en plus bas. Les douze bateaux tournent avec elle. « Tiens-toi à moi, petite. » Et quelque chose d'immense saisit la <em>Coquille</em>, par le haut du mât.",
  acquis: "Tu sais publier une version, de l'étiquette jusqu'à la caisse.",
  suite: "On monte. On monte encore. Autour du mât, cinq colonnes roses et tièdes. L'une d'elles porte une bague. Au-dessus des nuages, quelqu'un dit : « <em>Kraken !</em> Descends de là ! »"
};

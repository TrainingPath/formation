/* Leçon 18 — « Le client d'en bas », épisode 18 : ce qui s'arrête quand le lint est rouge, un travail qui attend pour rien, les contrôles obligatoires, image puis scan.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "Vus d'en dessous",
  decor: "bas-coques",
  decorFin: "bas-adresse",
  avant: "La baleine a donné une baleine au Grand-Pépin. Et une bouteille de plus.",
  debut: "1 800 brasses. On y voit comme en plein midi. Et là-haut, contre la lumière, il y a des ombres longues, en forme d'amande. « Des bateaux, dit le capitaine Tirandeau. — Coulés », dit Maître Beaufixe. « Non. » Le capitaine a passé sa vie à les regarder d'en haut. « Ceux-là flottent. On les voit par-dessous. »",
  but: "Ranger tous les contrôles en une seule chaîne.",
  etapes: [
    {
      type: "ecrire",
      recit: "Avant d'ouvrir quoi que ce soit, on met bout à bout tous les contrôles. <code>needs</code> dit qui attend qui. Ce matin, <code>lint</code> trouve quelque chose : il échoue. Les autres vont très bien.",
      demande: "Combien de travaux finissent au vert ? En chiffres.",
      montre: ["jobs:", "  build:", "    runs-on: ubuntu-latest", "    steps: [ { run: \"true\" } ]", "  test:", "    needs: build", "    runs-on: ubuntu-latest", "    steps: [ { run: \"true\" } ]", "  lint:", "    needs: build", "    runs-on: ubuntu-latest", "    steps: [ { run: \"false\" } ]", "  image:", "    needs: [test, lint]", "    runs-on: ubuntu-latest", "    steps: [ { run: \"true\" } ]"],
      reponses: ["2"],
      faux: [
        { t: "3", non: "<code>image</code> irait bien, si on la laissait partir. Mais elle attend quelqu'un qui a échoué." },
        { t: "1", non: "<code>test</code> n'attend que <code>build</code>. Les ennuis de son voisin ne le regardent pas." },
        { t: "0", non: "<code>build</code> n'attend personne, et il réussit." }
      ],
      preuve: { lang: "actions", dans: ["# travaux.yml", "@", "# terminal", "mkdir -p .github/workflows; { printf 'name: CI\\non: push\\n'; cat travaux.yml; } > .github/workflows/ci.yml; rm travaux.yml", "git init -q -b main .; git config user.name T; git config user.email t@cocotte.example; git add -A; git commit -qm un", "act push > journal 2>&1 || true", "grep -c 'Job succeeded' journal"], sortie: "2" },
      indices: [
        "<code>build</code> d'abord. Il passe.",
        "Ensuite, deux travaux partent en même temps. L'un des deux échoue.",
        "Le quatrième les attend tous les deux. Il ne partira pas."
      ],
      reussite: "<code>build</code> et <code>test</code>. L'image n'a même pas commencé. Rien n'a été construit, rien n'a été livré : la chaîne s'est arrêtée au premier maillon qui a craqué. C'est à cela qu'elle sert.",
      trouve: "<code>needs</code> : un travail ne part que si tous ceux qu'il attend ont réussi."
    },
    {
      type: "toucher", code: true,
      recit: "Chaque travail prend une minute. La chaîne en prend quatre. Elle pourrait en prendre trois : quelqu'un fait la queue derrière quelqu'un dont il n'a pas besoin.",
      demande: "Touche la ligne qui attend pour rien.",
      choix: [
        { t: "test:  { needs: build }", non: "On n'essaie que ce qui compile. Il a raison d'attendre." },
        { t: "lint:  { needs: test }", oui: true },
        { t: "asan:  { needs: build }", non: "Il part dès que c'est compilé. Rien à redire." },
        { t: "image: { needs: [test, lint, asan] }", non: "Elle attend tout le monde, et c'est voulu : on n'emballe que ce qui est sûr." }
      ],
      preuve: { lang: "bash", corrige: "lint:  { needs: build }", dans: ["cat > chaine.yml <<'FIN'", "build: {}", "@", "FIN", "python3 - <<'FIN'", "import yaml", "t = yaml.safe_load(open(\"chaine.yml\"))", "def fin(j):", "    n = t[j].get(\"needs\", [])", "    return 1 + max([fin(x) for x in ([n] if isinstance(n, str) else n)], default=0)", "print(max(map(fin, t)), \"minutes\")", "FIN"], sortie: "3 minutes" },
      indices: [
        "Qui a vraiment besoin de qui ?",
        "Le lint lit le code. Il n'exécute aucun essai.",
        "Il pourrait partir en même temps que les autres."
      ],
      reussite: "Lire n'a pas besoin que les essais soient finis. Il part maintenant avec les autres, et l'on gagne une minute à chaque envoi. « On n'attend pas pour attendre », approuve Tourteau.",
      trouve: "Ce qui ne dépend pas l'un de l'autre part en même temps."
    },
    {
      type: "toucher",
      recit: "La chaîne est belle. Mais ce matin, <code>test</code> était rouge, et la demande est entrée quand même dans <code>main</code>. Dans les réglages, un seul contrôle est coché « obligatoire » : <code>build</code>.",
      demande: "Que fallait-il faire ?",
      choix: [
        { t: "Attendre que <code>test</code> se calme", non: "Il ne se calmera pas. Il a raison." },
        { t: "Rendre tous les contrôles obligatoires", oui: true },
        { t: "Supprimer <code>test</code>, puisqu'il gêne", non: "Et la prochaine fois, on coupera la sirène pendant l'incendie." },
        { t: "Demander à tout le monde de regarder avant de fusionner", non: "Tout le monde regardera. Sauf le vendredi à 18 heures." }
      ],
      indices: [
        "Un contrôle rouge qui n'empêche rien, c'est une décoration.",
        "GitHub ne bloque que ce qu'on lui a dit de bloquer.",
        "Et l'on ne compte pas sur la mémoire des gens."
      ],
      reussite: "Un seul rouge, et la porte reste fermée, pour tout le monde. Ce n'est plus de la bonne volonté : c'est une serrure. Mme Embellie coche les cases une par une, avec application.",
      trouve: "Protection de branche : chaque contrôle est obligatoire, sinon il ne protège rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste les deux derniers maillons. On n'emballe l'image que si tout est vert. Et on ne passe au détecteur de failles qu'une image déjà emballée.",
      demande: "En deux lignes, comme au-dessus : <code>image</code> attend test, lint et asan ; <code>scan</code> attend image.",
      montre: ["build: { }", "test:  { needs: build }", "lint:  { needs: build }", "asan:  { needs: build }", "@"],
      reponses: ["image: { needs: [test, lint, asan] }\nscan: { needs: image }", "image: { needs: [test, lint, asan] }\nscan: { needs: [image] }", "image: { needs: [lint, test, asan] }\nscan: { needs: image }", "image: { needs: [asan, lint, test] }\nscan: { needs: image }"],
      faux: [
        { t: "image: { needs: build }\nscan: { needs: image }", non: "Elle partirait dès que cela compile, essais rouges ou pas." },
        { t: "image: { needs: [test, lint, asan] }\nscan: { needs: build }", non: "Il chercherait des failles dans une image qui n'existe pas encore." },
        { t: "image: { needs: test, lint, asan }\nscan: { needs: image }", non: "Trois noms, c'est une liste : il lui faut ses crochets." }
      ],
      preuve: { lang: "actions", dans: ["# chaine.yml", "@", "# terminal", "python3 - <<'FIN'", "import yaml", "t = yaml.safe_load(open(\"chaine.yml\"))", "def liste(j):", "    n = (t.get(j) or {}).get(\"needs\", [])", "    return [n] if isinstance(n, str) else n", "for j in (\"image\", \"scan\"):", "    print(j, \"attend\", \" \".join(sorted(liste(j))))", "FIN"], sortie: "image attend asan lint test\nscan attend image" },
      indices: [
        "Un nom, deux points, et une paire d'accolades.",
        "Quand on attend plusieurs travaux, on les met entre crochets.",
        "Le dernier n'attend qu'un seul nom."
      ],
      reussite: "Compiler, essayer, lire, surveiller, emballer, inspecter. Six maillons, une seule porte. Là-haut, les coques se balancent doucement, comme si quelque chose les berçait par l'autre côté."
    }
  ],
  fin: "On ouvre la bouteille de la baleine. Une lettre, et sur l'étiquette, toujours les deux lignes. <em>Aux Quatre Mille Parapluies. Au fond de la mer.</em> Cresson la lit à voix haute. Il la relit. « Ce ne sont pas deux lignes, dit-il. C'est une adresse. » Un silence. « C'est la <em>nôtre</em>. »",
  acquis: "Tu sais enchaîner les contrôles, sans attente inutile, et leur donner le dernier mot.",
  suite: "« Pour lui, dit lentement Mme Embellie, c'est nous qui… » Elle regarde les coques, là-haut. Elle regarde ses pieds, sur le plafond. Le capitaine a sorti son journal, et tourne les pages à l'envers, très vite. Maître Beaufixe s'assied. « La baleine, dit Tison. C'est le facteur. »"
};

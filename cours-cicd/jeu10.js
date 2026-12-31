/* Leçon 10 — « On livre demain », épisode 10 : lire un essai rouge, un essai qui ne marche que chez soi, l'adresse du service, l'étape des essais.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Un jour vide, et tout est vert",
  decor: "demain-table",
  decorFin: "demain-lampes",
  avant: "La chaîne vérifie chaque changement dans une vallée toute neuve. Le Relecteur vous a parlé d'un chat, en plein soleil. Personne n'a su dire ce que c'était.",
  debut: "Jeudi soir. Pour bien essayer demain, il faut des gens dedans. Alors, à chaque fois, les Secondes installent un petit monde, grand comme une table : une mer, un village, douze habitants, et un registre où tout est noté. On y joue la journée. Et puis on souffle dessus, et il n'y en a plus.",
  but: "Lancer tous les essais dans la chaîne, avec une vraie base de données à côté.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "La lampe est rouge. Pour la première fois. Tout le monde veut voir. Une Seconde tend le journal, à bout de bras. C'est écrit petit, mais c'est écrit.",
      demande: "Combien de midis a-t-on trouvés dans ce jour-là ?",
      montre: ["FAIL: test_un_seul_midi (essais.Journee.test_un_seul_midi)", "    self.assertEqual(jour.count(\"midi\"), 1)", "AssertionError: 2 != 1"],
      reponses: ["2"],
      faux: [
        { t: "1", non: "C'est ce qu'on attendait. Regarde la ligne du milieu : ce qu'on a compté vient en premier." },
        { t: "0", non: "S'il n'y en avait aucun, le journal dirait : 0 != 1." }
      ],
      preuve: { lang: "bash", dans: ["cat > essais.py <<'FIN'", "import unittest", "jour = [\"matin\", \"midi\", \"midi\", \"soir\"]", "class Journee(unittest.TestCase):", "    def test_un_seul_midi(self):", "        self.assertEqual(jour.count(\"midi\"), 1)", "FIN", "python3 -m unittest essais 2>&1 | grep \"FAIL:\\|assertEqual\\|AssertionError\" > journal || true", "cat > vu <<'FIN'", "@", "FIN", "cmp <(sed 's/^ *//' vu) <(sed 's/^ *//' journal) && sed -n 's/AssertionError: \\([0-9]*\\) != .*/\\1/p' journal"] },
      indices: [
        "<code>FAIL</code> donne le nom de l'essai. L'erreur donne deux nombres.",
        "L'essai compare ce qu'il a compté, et ce qu'il attend. Dans quel ordre ?",
        "Le nombre de gauche, c'est ce qu'on a compté."
      ],
      reussite: "Quelqu'un avait remis un second midi, pour les gens qui aiment déjeuner. Tison regarde ailleurs. Il aime déjeuner.",
      trouve: "Un essai rouge dit son nom, ce qu'il a trouvé, et ce qu'il attendait."
    },
    {
      type: "toucher", code: true,
      recit: "Rouge encore. C'est l'essai de Rosée. « Mais il marche, chez moi ! » Il marche, oui. Chez elle, il y a un petit papier, dans le tiroir, avec un nombre écrit dessus. Dans la vallée neuve, il n'y a pas de tiroir.",
      demande: "Touche la ligne qui compte sur le tiroir.",
      montre: ["def test_la_rosee():", "    gouttes = int(open(\"tiroir/papier.txt\").read())", "    feuille = poser(gouttes)", "    assert feuille == gouttes"],
      choix: [
        { t: "def test_la_rosee():", non: "Il a un nom, et il a raison d'exister." },
        { t: "    gouttes = int(open(\"tiroir/papier.txt\").read())", oui: true },
        { t: "    feuille = poser(gouttes)", non: "Elle pose les gouttes qu'on lui donne. Encore faut-il qu'on lui en donne." },
        { t: "    assert feuille == gouttes", non: "C'est ce qu'on veut vérifier. Elle attend, comme tout le monde." }
      ],
      preuve: { lang: "python", corrige: "    gouttes = 12", dans: ["def poser(gouttes):", "    return gouttes", "@", "essayer(\"dans une vallée neuve\", poser=poser)", "essayer(\"une goutte tombée à côté\", poser=lambda n: n - 1)"], sortie: "dans une vallée neuve : vert\nune goutte tombée à côté : rouge" },
      indices: [
        "Laquelle a besoin de quelque chose qui n'est pas dans le dépôt ?",
        "Un essai doit apporter lui-même tout ce qu'il lui faut.",
        "Elle ouvre un fichier."
      ],
      reussite: "Douze gouttes, écrites dans l'essai. Plus de tiroir. « C'est moins joli », dit Rosée. Mais cela marche partout, même dans une vallée où elle n'est jamais allée.",
      trouve: "Un essai vert chez moi et rouge ailleurs compte sur quelque chose que j'ai, moi."
    },
    {
      type: "toucher", code: true,
      recit: "Le registre, c'est un vrai MySQL, dans un conteneur, qu'on lance à côté : un <em>service</em>. Sa porte, la 3306, donne directement sur la machine où tournent les essais. Il ne reste qu'à dire où frapper.",
      demande: "Quelle adresse donner aux essais ?",
      montre: ["services:", "  mysql:", "    image: mysql:8.4", "    ports: [\"3306:3306\"]", "steps:", "  - run: python manage.py test", "    env:", "      DB_HOST: @"],
      choix: [
        { t: "mysql:8.4", non: "C'est le nom du moule. On ne frappe pas à la porte d'un moule." },
        { t: "le-vrai-monde.example", non: "Ce registre-là, c'est celui des vrais gens. On n'y essaie rien. Jamais." },
        { t: "127.0.0.1", oui: true }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# travail.yaml", "@", "# terminal", "hote=$(sed -n 's/^ *DB_HOST: //p' travail.yaml)", "printf 'FROM busybox\\nRUN mkdir /www && echo \"douze habitants\" > /www/index.html\\nCMD [\"httpd\", \"-f\", \"-p\", \"3306\", \"-h\", \"/www\"]\\n' | docker build -q -t registre - > /dev/null 2>&1", "docker run -d --name mysql -p 3399:3306 registre > /dev/null; sleep 1", "curl -s --max-time 5 \"http://$hote:3399/\" || echo \"personne ne répond\""], sortie: "douze habitants" },
      indices: [
        "Les essais tournent sur la machine. Et la porte donne sur la machine.",
        "« Cette machine-ci » a une adresse à elle.",
        "Quatre nombres, avec beaucoup de zéros."
      ],
      reussite: "Toc, toc. « Douze habitants », répond le registre. Un petit monde de douze personnes, avec une adresse, et qui durera quatre minutes.",
      trouve: "Le service publie son port sur la machine du travail : les essais le joignent en <code>127.0.0.1</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste à écrire l'étape. Son nom : <code>Essais</code>. Elle lance <code>python manage.py test</code>. Elle reçoit deux réglages : <code>DB_HOST</code>, tu sais lequel ; et <code>DB_PASSWORD</code>, <code>ci-secret</code>, qui ne protège rien et s'efface avec la vallée.",
      demande: "Écris l'étape entière.",
      montre: ["steps:", "  - uses: actions/checkout@v4", "  @"],
      reponses: ["- name: Essais\n  run: python manage.py test\n  env:\n    DB_HOST: 127.0.0.1\n    DB_PASSWORD: ci-secret", "- name: Essais\n  env:\n    DB_HOST: 127.0.0.1\n    DB_PASSWORD: ci-secret\n  run: python manage.py test", "- name: Essais\n  run: python manage.py test\n  env:\n    DB_PASSWORD: ci-secret\n    DB_HOST: 127.0.0.1"],
      faux: [
        { t: "- name: Essais\n  run: python manage.py test", non: "Les essais partent sans savoir où est le registre, ni comment y entrer." },
        { t: "- name: Essais\n  run: python manage.py test\nenv:\n  DB_HOST: 127.0.0.1\n  DB_PASSWORD: ci-secret", non: "Regarde le décalage : ces réglages-là sont à cette étape. Ils vont dessous." },
        { t: "- name: Essais\n- run: python manage.py test\n  env:\n    DB_HOST: 127.0.0.1\n    DB_PASSWORD: ci-secret", non: "Un seul tiret par étape. Là, il y en a deux : une qui a un nom, et une qui travaille." }
      ],
      preuve: { lang: "actions", dans: ["# etapes.yml", "@", "# manage.py", "import os, sys", "print(sys.argv[1], os.environ.get(\"DB_HOST\"), os.environ.get(\"DB_PASSWORD\"))", "# terminal", "mkdir -p .github/workflows; { printf 'name: CI\\non: push\\njobs:\\n  essais:\\n    runs-on: ubuntu-latest\\n'; sed 's/^/    /' etapes.yml; } > .github/workflows/ci.yml; rm etapes.yml", "command -v python > /dev/null || true", "git init -q -b main . && git config user.name T && git config user.email t@atelier.example && git add -A && git commit -qm un", "chaine() { [ $# -gt 0 ] || set -- push; act \"$@\" > journal 2>&1 || true; sed -n 's/^\\[[^]]*\\] *| //p' journal; }", "chaine | grep \"^test\"", "grep -c \"Run Main Essais\" journal"], sortie: "test 127.0.0.1 ci-secret\n1" },
      indices: [
        "Un tiret, et trois mots l'un sous l'autre : <code>name</code>, <code>run</code>, <code>env</code>.",
        "Sous <code>env</code>, encore un peu à droite, les deux réglages.",
        "Un seul tiret, tout en haut."
      ],
      reussite: "Un petit monde se lève, vit sa journée, et s'éteint. Quarante essais, tous verts. Tout le monde respire. Et c'est là que Rosée demande : « Et le 14 ? »"
    }
  ],
  fin: "On fait passer le 14 mars, tel qu'il est commandé. Un fichier vide. « Ça va être tout rouge », dit Mlle Virgule. Verte. Verte. Verte. « Le jour commence : bon. Il a un midi, un seul : bon. Il finit : bon. » On se penche tous ensemble. « Mais il n'y a rien, là-dedans ! »",
  acquis: "Tu sais lancer des essais dans la chaîne, avec leur base de données, et lire pourquoi ils sont rouges.",
  suite: "« Il y a un midi, insiste la Seconde. Je l'ai vu passer. — Personne ne l'a mis. — Personne ne le met jamais », dit M. Hier. Il ouvre au hasard un jour de 1840. Pas de soleil, pas de midi. Rien d'écrit. « Ils viennent quand même. » Le papier frémit un peu."
};

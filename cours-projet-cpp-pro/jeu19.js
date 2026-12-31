/* Leçon 19 — « Un mont et une merveille », épisode 19 : quelle référence fait partir la livraison, la répétition qui arrête tout, un contrôle qui dit toujours oui, revenir en arrière.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "Tout va bien ?",
  decor: "mont-grue",
  decorFin: "mont-mains",
  avant: "Le prince emporte la montagne ce vendredi. Et la voix a peur du dehors.",
  debut: "Vendredi, midi moins le quart. M. Mont a croisé les bras. « Je ne la porte pas. Pas maintenant. — Pourquoi ? — Parce que. » Le prince sourit : il a prévu une grue, et cent chevaux. Et ton programme, lui, obéit : la livraison est automatique. Plus rien ne peut l'arrêter. Sauf un mauvais bulletin de santé.",
  but: "Livrer tout seul, vérifier pour de vrai, et savoir revenir en arrière.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La livraison ne part pas à chaque envoi. Elle attend une étiquette de version, posée exprès. Le robot regarde le chemin complet de ce qu'on lui envoie, et surtout, comment il commence.",
      demande: "Lequel de ces chemins la fait partir ?",
      montre: ["livrer:", "  if: startsWith(github.ref, 'refs/tags/v')", "", "# github.ref vaut : @"],
      choix: [
        { t: "refs/heads/main", non: "C'est la branche principale. On y envoie dix fois par jour : la montagne aurait le mal de mer." },
        { t: "refs/heads/v2", non: "Elle s'appelle <em>v2</em>, mais c'est une branche. Le chemin commence par <code>refs/heads</code>." },
        { t: "refs/tags/essai", non: "Une étiquette, oui. Mais son nom ne commence pas par un v." },
        { t: "refs/tags/v1.0.0", oui: true }
      ],
      preuve: { lang: "actions", dans: ["# travail.yml", "@", "# terminal", "ref=$(sed -n 's/^# github.ref vaut : //p' travail.yml)", "mkdir -p .github/workflows; { printf 'name: CI\\non: push\\njobs:\\n'; sed 's/^/  /' travail.yml; printf '    runs-on: ubuntu-latest\\n    steps:\\n      - run: echo \"la grue démarre\"\\n'; } > .github/workflows/ci.yml; rm travail.yml", "git init -q -b main .; git config user.name T; git config user.email t@monts.example; git add -A; git commit -qm un", "echo \"{ \\\"ref\\\": \\\"$ref\\\" }\" > evenement.json", "act push -e evenement.json > journal 2>&1 || true", "grep -q '| la grue démarre' journal && echo \"elle part\" || echo \"elle reste\""], sortie: "elle part" },
      indices: [
        "Les branches sont rangées dans <code>heads</code>. Les étiquettes, dans <code>tags</code>.",
        "Il faut le bon dossier, et la bonne première lettre.",
        "Compare signe par signe avec ce qui est entre les apostrophes."
      ],
      reussite: "L'étiquette <em>v1.0.0</em>. Le prince l'a posée lui-même, ce matin, avec un petit marteau d'argent. La grue tousse, et se met à tourner.",
      trouve: "On livre une version, pas un envoi : le job n'écoute que les étiquettes en <code>v</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Avant la vraie, il y a la salle de répétition : une petite montagne en plâtre, sur une table. Si elle va mal, on s'arrête là. Aujourd'hui, elle va mal. Tison s'est assis dessus.",
      demande: "Qu'affiche ce script ? Deux lignes.",
      montre: ["deployer repetition                      # affiche : déployé, repetition", "if ! healthcheck repetition; then        # aujourd'hui, elle échoue", "  echo \"KO\"", "  exit 1", "fi", "deployer production"],
      reponses: ["déployé, repetition\nKO"],
      faux: [
        { t: "déployé, repetition\nKO\ndéployé, production", non: "<code>exit 1</code> : on sort, tout de suite. La dernière ligne n'est jamais lue." },
        { t: "KO", non: "Pour voir qu'elle va mal, il a bien fallu la déployer d'abord." },
        { t: "déployé, repetition\ndéployé, production", non: "Elle est en miettes. Le script a demandé, et on lui a répondu non." }
      ],
      preuve: { lang: "bash", dans: ["deployer() { echo \"déployé, $1\"; }", "healthcheck() { return 1; }", "(", "@", ") || true"] },
      indices: [
        "Suis le script, ligne par ligne. La première affiche quelque chose.",
        "<code>!</code> veut dire « si ce n'est <em>pas</em> le cas ».",
        "Une fois sorti, on ne lit plus rien."
      ],
      reussite: "KO. Le prince fait enlever la petite montagne, et Tison. « Je veux la <em>vraie</em>. Passez à la suite. » Il a le droit : il est pressé, et il a payé.",
      trouve: "La répétition d'abord. Si elle va mal, rien n'arrive à la vraie."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Passons à la vraie. Le programme lui demande : « Tout va bien ? » Puis il l'écoute. Une montagne a un écho. Elle répète toujours la fin de ce qu'on lui crie. Jusqu'ici, le programme a toujours été très satisfait de la réponse.",
      demande: "Qu'affiche ce script ?",
      montre: ["crier() { echo \"${1##*va }\"; }          # l'écho répète la fin", "", "healthcheck() { crier \"Tout va bien\" | grep -q \"bien\"; }", "", "if healthcheck; then echo \"on part\"; else echo \"on reste\"; fi"],
      reponses: ["on part"],
      faux: [
        { t: "on reste", non: "Elle a répété « bien ». Elle répéterait « bien » avec le toit arraché." },
        { t: "bien", non: "Cela, c'est ce que l'écho répond. Le script l'écoute, et n'en montre rien." }
      ],
      preuve: { lang: "bash" },
      indices: [
        "Que répète l'écho, quand on lui crie « Tout va bien » ?",
        "Le script cherche un mot dans cette réponse. Y est-il ?",
        "Il y sera toujours."
      ],
      reussite: "« On part », dit le programme. À cette question-là, il n'y a jamais eu qu'une réponse possible. Ce n'est pas un contrôle, c'est un miroir. Tison vient de comprendre. Il court.",
      trouve: "Un contrôle de santé qui ne peut pas dire non ne contrôle rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La grue se penche. Cent chevaux tirent. « Tout va bien ? » demande le programme. « …bien ! » dit la montagne. Et alors, de dessous, de toutes ses forces, l'autre voix. Le mot qu'elle préfère. « NON ! »",
      demande: "En une ligne : si la santé de <code>production</code> n'est pas bonne, lance <code>rollback</code>.",
      montre: ["deployer production", "@"],
      reponses: ["if ! healthcheck production; then rollback; fi", "healthcheck production || rollback", "if ! healthcheck production\nthen rollback\nfi", "if ! healthcheck production; then\n  rollback\nfi"],
      faux: [
        { t: "if healthcheck production; then rollback; fi", non: "Tu reviens en arrière quand tout va bien. Il manque un petit signe." },
        { t: "healthcheck production && rollback", non: "« Si cela réussit, enchaîne. » Il faut l'inverse : <em>si cela échoue</em>." },
        { t: "rollback", non: "Sans rien demander ? Tu reviendrais en arrière à tous les coups, et l'on ne livrerait plus jamais rien." }
      ],
      preuve: { lang: "bash", dans: ["deployer() { echo \"déployé, $1\"; }", "rollback() { echo \"retour à la version d'avant\"; }", "healthcheck() { return $malade; }", "suite() {", "@", "true", "}", "malade=1; suite; echo ---; malade=0; suite"], sortie: "déployé, production\nretour à la version d'avant\n---\ndéployé, production" },
      indices: [
        "Comme pour la répétition, mais avec une autre punition.",
        "<code>if</code>, le petit signe, la question, puis <code>then</code>.",
        "Tout tient sur une ligne, avec deux points-virgules, et <code>fi</code> à la fin."
      ],
      reussite: "La grue s'arrête. Les chevaux reculent. <em>Contrôle de santé : NON. Retour à la version d'avant.</em> C'est le plus beau message d'erreur que tu aies jamais vu."
    }
  ],
  fin: "« Elle a dit non ! crie le prince. — Ce n'est pas <em>elle</em> », dit M. Mont. Il pose sa grande main à plat sur la montagne. Il pose l'autre sur la Marche, tout doucement. « On ne déplace pas une montagne qui attend un petit. » Silence. « Qui attend <em>quoi</em> ? » dit Mme Niveau.",
  acquis: "Tu sais livrer une version, exiger un vrai contrôle de santé, et revenir en arrière d'un mot.",
  suite: "« Je vous l'avais dit, qu'elle était lourde, dit M. Mont. — Vous n'aviez pas dit <em>pourquoi</em> ! — On ne m'a pas demandé. » Tison s'assied par terre. « Et… le papa ? » Le géant regarde le ciel. « Un nuage, je crois, dit-il. Ça ne reste jamais bien longtemps. »"
};

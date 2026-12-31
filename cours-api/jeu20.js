/* Leçon 20 — « La Tour des choses perdues », épisode 20 : le client : tester le code, ne pas attendre sans fin, réessayer seulement quand cela sert.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Tour des choses perdues",
  titre: "Celui qui redemande toujours",
  decor: "bureau",
  avant: "Chaque nuit, à minuit, depuis cent ans, Maître Cachet demande à la tour si l'on a retrouvé la petite dragonne. Il ne sait pas que c'est sa question qui la garde enfermée. C'est lui, la dernière lettre.",
  debut: "Il ne vous chasse pas. Il fait du thé. Sur son bureau, il y a une drôle de machine, avec des touches et une petite roue. « Mes mains tremblent, maintenant. C'est elle qui écrit. » Il l'a programmée lui-même. Elle écrit, elle attend, elle recommence. Certaines nuits, elle a recommencé neuf cents fois.",
  but: "Comprends la machine de Maître Cachet.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Il en a fait deux. La première, en JavaScript, pour la vitrine de son bureau. Le soir où la tour a répondu 500, elle a affiché : « Trouvée ! » Il a couru jusqu'à la jetée, en chaussons.",
      demande: "Quelle condition manquait ?",
      montre: ["async function demander() {", "  const rep = await fetch(\"https://tour.valbraise.example/objets/1\");", "  if (@) {", "    console.log(\"La tour ne va pas bien : \" + rep.status);", "    return;", "  }", "  console.log(\"Trouvée !\");", "}"],
      choix: [
        { t: "rep.ok", non: "À l'envers : c'est quand tout va bien qu'elle s'inquiéterait." },
        { t: "!rep", non: "Une réponse, il y en a une : c'est un 500. <code>rep</code> n'est donc pas vide." },
        { t: "!rep.ok", oui: true },
        { t: "rep.erreur", non: "Ce champ-là n'existe pas. La condition serait toujours fausse." }
      ],
      preuve: { lang: "web", reseau: { "https://tour.valbraise.example/objets/1": 500 }, essai: ["demander();"], sortie: "La tour ne va pas bien : 500" },
      indices: [
        "Un 500 ne lève pas d'erreur : c'est une réponse comme une autre.",
        "<code>ok</code> est vrai pour les codes de 200 à 299.",
        "On veut le cas contraire."
      ],
      reussite: "« Elle ne m'a pas menti, alors, dit-il en regardant la vitrine. C'est moi qui n'ai pas lu le haut. » Il a un drôle de petit rire.",
      trouve: "<code>fetch</code> ne lève rien sur un 404 ou un 500 : toujours tester <code>rep.ok</code>."
    },
    {
      type: "toucher", code: true,
      recit: "La seconde, en Python, fait tourner la roue. Un hiver, la tour n'a pas répondu du tout. La machine a attendu. Lui aussi. Onze jours, sur cette chaise.",
      demande: "Que fallait-il ajouter à l'appel ?",
      montre: ["rep = requests.get(ADRESSE, @)", "print(rep.status_code)"],
      choix: [
        { t: "patience=0", non: "<code>requests</code> ne connaît pas ce mot. Lui non plus, d'ailleurs." },
        { t: "timeout=5", oui: true },
        { t: "headers={}", non: "Aucun en-tête, et toujours aucune limite. Il serait encore assis." }
      ],
      preuve: { lang: "python", sortie: "", exception: "Timeout", dans: ["module(\"requests\", \"class Timeout(Exception): pass\", \"def get(url, headers=None, timeout=None):\", \"    if timeout: raise Timeout('cinq secondes, et rien')\", \"    raise SystemExit('onze jours')\")", "import requests", "ADRESSE = \"https://tour.valbraise.example/objets/1\"", "@"] },
      indices: [
        "Il faut fixer une limite.",
        "En secondes.",
        "« Délai dépassé », en anglais."
      ],
      reussite: "Cinq secondes, puis on passe à autre chose. « C'est peu, dit-il. — C'est beaucoup, pour une machine », répond Tison, qui a mangé tous les biscuits.",
      trouve: "Toujours une limite : <code>timeout=5</code>. Sans elle, un client peut attendre sans fin."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Et les fameuses nuits où elle recommence ? Voici la boucle. Ce soir-là, la tour était à bout de forces, et répondait 503 à tout le monde : « Réessaie plus tard. »",
      demande: "Combien de lettres la machine a-t-elle envoyées ?",
      montre: ["essais = 0", "while True:", "    rep = requests.get(ADRESSE, timeout=5)", "    essais = essais + 1", "    if rep.status_code == 200 or essais == 900:", "        break", "print(essais)"],
      reponses: ["900"],
      faux: [
        { t: "1", non: "Elle ne s'arrête que pour un 200. Or, on lui répond 503." },
        { t: "899", non: "Elle compte d'abord, et regarde ensuite : elle s'arrête quand le compte y est." }
      ],
      preuve: { lang: "python", dans: ["module(\"requests\", \"from types import SimpleNamespace\", \"def get(url, headers=None, timeout=None): return SimpleNamespace(status_code=503, headers={'Retry-After': '60'})\")", "import requests", "ADRESSE = \"https://tour.valbraise.example/objets/1\"", "@"] },
      indices: [
        "Deux façons de sortir de la boucle.",
        "La première n'arrive jamais, cette nuit-là.",
        "Il reste la seconde."
      ],
      reussite: "Neuf cents lettres, sans une seconde entre elles, à quelqu'un qui demandait une minute. Il pose sa tasse. « C'était moi, dit-il. Les nuits où elle allait mal, c'était moi. »",
      trouve: "Réessayer sur 429 ou 503, oui, mais en attendant (<code>Retry-After</code>), et de plus en plus longtemps."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On ne lui retire pas sa machine. On lui apprend à lire les codes. Lire quand c'est bon. Attendre quand on lui dit d'attendre : 429 ou 503. Renoncer quand insister ne sert à rien : 403 ou 404.",
      demande: "Écris le corps de <code>reagir(code)</code> : elle rend <code>\"attendre\"</code>, <code>\"renoncer\"</code> ou, sinon, <code>\"lire\"</code>.",
      montre: ["def reagir(code):", "    @"],
      reponses: ["if code == 429 or code == 503:\n    return \"attendre\"\nif code == 403 or code == 404:\n    return \"renoncer\"\nreturn \"lire\"", "if code in (429, 503):\n    return \"attendre\"\nif code in (403, 404):\n    return \"renoncer\"\nreturn \"lire\""],
      faux: [
        { t: "if code == 429 or 503:\n    return \"attendre\"\nif code == 403 or 404:\n    return \"renoncer\"\nreturn \"lire\"", non: "Python lit : « le code est 429, ou bien 503 ». Et 503, tout seul, c'est toujours vrai. Elle attend, quoi qu'on lui dise." },
        { t: "if code >= 400:\n    return \"renoncer\"\nreturn \"lire\"", non: "Un 503 n'est pas un refus. C'est quelqu'un qui demande une minute." },
        { t: "if code >= 400:\n    return \"attendre\"\nreturn \"lire\"", non: "Un 403 ne changera pas d'avis. Elle attendrait cent ans. On connaît." }
      ],
      preuve: { lang: "python", sortie: "200 lire\n403 renoncer\n404 renoncer\n429 attendre\n503 attendre", dans: ["@", "for code in (200, 403, 404, 429, 503):", "    print(code, reagir(code))"] },
      indices: [
        "Trois réponses possibles : deux conditions, puis ce qui reste.",
        "Une condition peut regarder deux codes : avec <code>or</code>, ou avec <code>in (…, …)</code>.",
        "Et la dernière ligne n'a pas besoin de condition."
      ],
      reussite: "La roue tourne plus lentement. Elle attend, maintenant, quand il faut attendre. Il la regarde faire, il est très fier. « Comme cela, je peux demander encore longtemps », dit-il."
    }
  ],
  fin: "Alors, tu poses le contrat sur le bureau. Il ne l'avait jamais lu. À six ans, on ne sait pas lire. Après, on n'ose plus. « <em>Le jour où plus personne ne lui demandera rien.</em> » Il le lit une fois. Deux fois. Trois fois. La petite roue fait un bruit de réveil.",
  acquis: "Tu sais écrire un client qui lit les codes, n'attend pas sans fin, et n'insiste pas pour rien.",
  suite: "Il pose la main sur la machine. La roue s'arrête. « C'est demain, le 31, dit-il. Vos murs le disent. Une journée entière, sans une seule lettre. » Il regarde par la fenêtre. « Et si elle croit qu'on l'a oubliée ? » Personne n'a de réponse à cela."
};

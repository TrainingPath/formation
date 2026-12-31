/* Leçon 6 — « Escarbille et Escarbille », épisode 6 : char[], strlen, strcmp, std::string, c_str.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "Conforme",
  decor: "double-exact",
  avant: "Maître Décalque vend des doubles de tout. Il connaît les Escarbille. Et il y a un contrat.",
  debut: "« Tout ce que je vends est <em>garanti conforme</em> », dit Maître Décalque. Il a l'air fier, et un peu transparent. Il étale le contrat sur le comptoir. Les lettres sont si petites qu'il faut les prendre une par une, à l'ancienne, dans leurs petites cases.",
  but: "Lis les petites lettres du contrat.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "À l'ancienne, un texte est une rangée de lettres, avec au bout une case de plus, invisible, qui dit « fini ». On ne la compte pas quand on lit. On la compte quand on range.",
      demande: "Qu'affiche ce programme ?",
      montre: ["char mot[] = \"double\";", "std::cout << strlen(mot) << \" \" << sizeof(mot) << \"\\n\";"],
      reponses: ["6 7"],
      faux: [
        { t: "6 6", non: "<code>sizeof</code> compte aussi la case invisible du bout." },
        { t: "7 7", non: "<code>strlen</code> ne compte que les lettres." },
        { t: "7 6", non: "C'est l'inverse : laquelle des deux range ?" }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Compte les lettres de « double ».",
        "<code>strlen</code> : la longueur du texte.",
        "<code>sizeof</code> : toutes les cases, avec celle de la fin."
      ],
      reussite: "Six lettres, sept cases. « Il y a toujours quelque chose qu'on ne voit pas, dit Maître Décalque. C'est écrit au verso. »",
      trouve: "Un texte à l'ancienne finit par une case de plus : <code>'\\0'</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Les deux Escarbille ont chacune une étiquette au cou. Même nom, mêmes lettres. Mais ce sont deux bouts de carton. Si l'on compare les <em>cartons</em>, on croit qu'elles sont différentes.",
      demande: "Comment comparer les lettres, et non les cartons ?",
      montre: ["char a[] = \"Escarbille\";", "char b[] = \"Escarbille\";", "if (@) std::cout << \"meme nom\\n\";"],
      choix: [
        { t: "a == b", non: "Deux endroits différents : la réponse est toujours non." },
        { t: "strcmp(a, b)", non: "Elle rend zéro quand c'est pareil. Et zéro, dans un <code>if</code>, veut dire non." },
        { t: "strcmp(a, b) == 0", oui: true },
        { t: "a = b", non: "Un seul signe égal, et sur des tableaux : le compilateur s'étrangle." }
      ],
      preuve: { lang: "cpp", sortie: "meme nom" },
      indices: [
        "Il y a une fonction pour comparer deux textes à l'ancienne.",
        "Elle compte les différences, en quelque sorte.",
        "Aucune différence : elle rend zéro. Il faut vérifier cela."
      ],
      reussite: "Même nom. Même encre, même rature sur le « b ». Le tampon est au dos de l'une des deux étiquettes. Elles l'ont échangée si souvent qu'on ne sait plus à qui elle était.",
      trouve: "<code>strcmp(a, b) == 0</code> compare les lettres, <code>==</code> les endroits."
    },
    {
      type: "toucher", code: true,
      recit: "Tison recopie le contrat dans un vrai <code>std::string</code>, plus confortable. Mais la vieille machine à étiqueter du magasin ne lit que l'ancienne écriture. Il faut lui montrer le texte à sa façon.",
      demande: "Quelle méthode donne la version « à l'ancienne » ?",
      montre: ["void etiqueter(const char* t) { printf(\"[%s]\\n\", t); }", "", "int main() {", "    std::string clause = \"conforme\";", "    etiqueter(@);", "    return 0;", "}"],
      choix: [
        { t: "clause", non: "La machine ne connaît pas ce genre de texte. Elle fume." },
        { t: "clause.size()", non: "Tu lui donnes un nombre. Elle cherche un texte à cet endroit." },
        { t: "&clause", non: "L'adresse de la boîte, pas celle des lettres." },
        { t: "clause.c_str()", oui: true }
      ],
      preuve: { lang: "cpp", sortie: "[conforme]" },
      indices: [
        "Une méthode, donc un point et des parenthèses.",
        "Le nom dit : chaîne du C.",
        "<code>c_</code>, puis l'abréviation de <em>string</em>."
      ],
      reussite: "« [conforme] ». La machine a toussé, puis imprimé la suite du contrat, celle du verso : « conforme <em>à l'extérieur</em> ».",
      trouve: "<code>s.c_str()</code> montre un <code>std::string</code> à la façon du C."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« À l'extérieur ? » répète Tenaille, très lentement. Il veut une copie du contrat, avec une mention. Avec le vrai type texte, on compare avec <code>==</code>, et l'on colle avec <code>+</code>.",
      demande: "Déclare <code>titre</code>, un <code>std::string</code> : le texte désigné par <code>c</code>, suivi de <code>&nbsp;(copie)</code>, espace comprise.",
      montre: ["const char* c = \"contrat\";", "@", "std::cout << titre << \"\\n\";"],
      reponses: [
        "std::string titre = std::string(c) + \" (copie)\";",
        "std::string titre = c;\ntitre += \" (copie)\";",
        "std::string titre = c + std::string(\" (copie)\");",
        "std::string titre(c);\ntitre += \" (copie)\";",
        "std::string titre{c};\ntitre += \" (copie)\";"
      ],
      faux: [
        { t: "std::string titre = c + \" (copie)\";", non: "Deux textes à l'ancienne ne s'ajoutent pas. L'un des deux doit d'abord devenir un <code>std::string</code>." },
        { t: "std::string titre = \"c (copie)\";", non: "Entre guillemets, <code>c</code> n'est qu'une lettre." },
        { t: "std::string titre = std::string(c) + \"(copie)\";", non: "Et l'espace ?" },
        { t: "std::string titre = strcat(c, \" (copie)\");", non: "Tu écris à la suite d'un texte qui n'a pas de place pour ça. Et qu'on n'a pas le droit de changer." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "contrat (copie)" },
      indices: [
        "Transforme d'abord <code>c</code> en vrai texte.",
        "Soit <code>std::string(c)</code>, soit une déclaration, puis un ajout.",
        "La mention commence par une espace, et se met entre guillemets."
      ],
      reussite: "« Contrat (copie) ». Maître Décalque regarde la feuille à la lumière. « Très joli travail. Mais vous l'avez refait <em>en entier</em>. Quelle perte de temps ! »"
    }
  ],
  fin: "« Conforme à l'extérieur, dit Tenaille. Et à l'<em>intérieur</em> ? » Maître Décalque a un petit rire de papier. « Mon cher maître, qui regarde l'intérieur ? » Les deux Escarbille ne rient pas. Elles ont chacune une main sur le ventre. La même main.",
  acquis: "Tu sais lire un texte à l'ancienne, et le ranger dans un vrai <code>std::string</code>.",
  suite: "« Vous voulez connaître mon secret ? dit-il. Il est très simple. Il y a quatre façons de donner quelque chose à quelqu'un. J'ai choisi la moins <em>chère</em>. » Et il ouvre la porte de l'arrière-boutique."
};

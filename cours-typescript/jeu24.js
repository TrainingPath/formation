/* Leçon 24 — « La Frontière du Vague », épisode 24 : les modules, export, import type.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Chacun sa sacoche",
  decor: "pont-porte",
  avant: "L'acte est complet : Untel pourra se fermer, si l'on arrive à le lire au bout du pont. La brume est partout.",
  debut: "Quatre sacoches, trois chemins. Chacun garde ses affaires pour lui, et n'en sort que ce dont les autres ont besoin. « Et que tout porte un nom ! dit Agrafe. La dernière fois, on a retrouvé un sandwich étiqueté <code>default</code>. »",
  but: "Rejoins les autres au bout du pont, sans rien perdre d'essentiel.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une voix, dans le blanc : Agrafe, au treuil. Elle te crie l'angle. Elle en sait davantage, mais ce qu'elle garde dans sa sacoche ne te regarde pas.",
      demande: "Que peux-tu importer de sa sacoche ?",
      montre: ["// --- treuil.ts ---", "export const ANGLE = 60;", "const secret = \"tirer doucement\";", "// --- quai.ts ---", "import { @ } from \"./treuil\";", "console.log(ANGLE + \" degrés\");"],
      choix: [
        { t: "secret", non: "Rien n'est écrit devant : ça reste dans sa sacoche." },
        { t: "angle", non: "À la majuscule près, c'est autre chose." },
        { t: "treuil", non: "C'est le nom de la sacoche, pas de ce qu'il y a dedans." },
        { t: "ANGLE", oui: true }
      ],
      preuve: { lang: "typescript", sortie: "60 degrés" },
      indices: [
        "Un mot, devant une ligne, la rend visible des autres fichiers.",
        "Une seule des deux lignes le porte.",
        "Son nom, à la lettre près."
      ],
      reussite: "« Soixante degrés ! » Le pont se redresse sous tes pieds. Du reste de la sacoche, tu n'entends qu'un froissement.",
      trouve: "Sans <code>export</code>, rien ne sort du fichier."
    },
    {
      type: "toucher", code: true,
      recit: "Tison, lui, doit rapporter la clé de l'étude. La vraie, et le modèle, pour comparer. Dans la sacoche de Colvert, il y a les deux. Attention : tout ce qui n'est que papier s'efface en route.",
      demande: "Quelle ligne rapporte le modèle <em>et</em> la clé ?",
      montre: ["// --- sacoche.ts ---", "export type Cle = { dents: number };", "export const cle: Cle = { dents: 5 };", "// --- tison.ts ---", "@", "const copie: Cle = { dents: cle.dents };", "console.log(copie.dents + \" dents\");"],
      choix: [
        { t: "import { type Cle, cle } from \"./sacoche\";", oui: true },
        { t: "import type { Cle, cle } from \"./sacoche\";", non: "Avec <code>type</code> devant tout, tout s'efface : il arriverait avec le dessin de la clé." },
        { t: "import { cle } from \"./sacoche\";", non: "La clé, sans son modèle. La ligne suivante ne sait pas ce qu'est une <code>Cle</code>." },
        { t: "import cle from \"./sacoche\";", non: "Sans accolades, on demande l'affaire anonyme, <code>default</code>. Il n'y en a pas." }
      ],
      preuve: { lang: "typescript", sortie: "5 dents" },
      indices: [
        "Le modèle est un type : il s'effacera. La clé est une valeur : elle doit rester.",
        "On peut marquer l'un sans marquer l'autre.",
        "Le mot se met à l'intérieur des accolades, devant le seul modèle."
      ],
      reussite: "« Compris ! » dit Tison, et il disparaît dans le blanc en répétant la phrase, de moins en moins juste.",
      trouve: "<code>import { type A, b }</code> : A s'efface, b reste."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Colvert laisse tomber un message du ciel. Deux lignes, sorties d'une même sacoche. L'une d'elles a changé de nom à l'arrivée : sur le quai, il y avait déjà un « signal ».",
      demande: "Qu'affiche le second fichier ?",
      montre: ["// --- colvert.ts ---", "export const signal = \"coin\";", "export function crier(mot: string): string { return mot + \" ! \" + mot + \" !\"; }", "// --- quai.ts ---", "import { signal as cri, crier } from \"./colvert\";", "const signal = \"lanterne\";", "console.log(signal);", "console.log(crier(cri));"],
      reponses: ["lanterne\ncoin ! coin !"],
      faux: [
        { t: "coin\ncoin ! coin !", non: "Sur le quai, <code>signal</code>, c'est la lanterne. Celui de Colvert a pris un autre nom en arrivant." },
        { t: "lanterne\nlanterne ! lanterne !", non: "On crie <code>cri</code>. D'où vient-il ?" },
        { t: "lanterne\ncri ! cri !", non: "<code>cri</code> est un nom. Que contient-il ?" }
      ],
      preuve: { lang: "typescript" },
      indices: [
        "Deux choses s'appellent <code>signal</code>, chacune dans son fichier.",
        "<code>as</code>, dans un import, donne un nouveau nom.",
        "<code>cri</code> vaut donc ce que valait le <code>signal</code> de Colvert."
      ],
      reussite: "Ta lanterne, son cri : dans tout ce blanc, vous vous retrouvez à l'oreille.",
      trouve: "<code>import { a as b }</code> : le même objet, sous un autre nom."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste l'acte. Il est dans la sacoche d'Agrafe, avec la manière de le lire. Il te faut la fonction, pour de vrai, et le modèle, juste pour vérifier.",
      demande: "En une ligne, importe la fonction <code>lire</code> et le type <code>Acte</code> depuis <code>./agrafe</code>, en marquant le type.",
      reponses: [
        "import { lire, type Acte } from \"./agrafe\";",
        "import { type Acte, lire } from \"./agrafe\";",
        "import type { Acte } from \"./agrafe\"; import { lire } from \"./agrafe\";",
        "import { lire } from \"./agrafe\"; import type { Acte } from \"./agrafe\";"
      ],
      faux: [
        { t: "import { lire, Acte } from \"./agrafe\";", marche: true, non: "Ça passe ici. Mais marque le type d'un mot : on doit voir d'un coup d'œil ce qui restera, et ce qui s'effacera." },
        { t: "import type { lire, Acte } from \"./agrafe\";", non: "Alors la fonction s'efface aussi, et tu arrives avec le mode d'emploi, mais sans voix." },
        { t: "import { lire, type Acte } from \"agrafe\";", non: "Sans <code>./</code>, TypeScript cherche un paquet installé qui s'appellerait « agrafe »." },
        { t: "import lire, { type Acte } from \"./agrafe\";", non: "Hors des accolades, on demande l'affaire anonyme. <code>lire</code> a un nom : mets-le dedans." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "Clic, dit la porte.", dans: ["// --- agrafe.ts ---", "export type Acte = { mot: string };", "export function lire(a: Acte): string { return a.mot + \", dit la porte.\"; }", "// --- quai.ts ---", "@", "const acte: Acte = { mot: \"Clic\" };", "console.log(lire(acte));"] },
      indices: [
        "Des accolades, avec deux noms.",
        "Le mot qui marque un type se place devant son nom, dans les accolades.",
        "Puis <code>from</code>, et le chemin entre guillemets, qui commence par un point."
      ],
      reussite: "Tu as la voix, tu as le modèle. Et devant, dans la brume, quelque chose de mauve et d'immense."
    }
  ],
  fin: "Tout le monde est là, hors d'haleine. Agrafe a l'acte. Colvert a le cri. Toi, la lanterne. « Et moi, dit Tison, très fier, j'ai la clé ! » Il ouvre sa sacoche. Il a le <em>dessin</em> de la clé.",
  acquis: "Tu sais partager entre fichiers, et ce qui s'efface en route.",
  suite: "Devant vous, la porte mauve, grande ouverte. Autour, un tableau de commandes que Maître Flou a fait installer : des boutons, des cases, des voyants. La moitié n'existe pas. L'autre moitié n'est pas ce qui est écrit dessus."
};

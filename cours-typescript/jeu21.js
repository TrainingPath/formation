/* Leçon 21 — « La Frontière du Vague », épisode 21 : la boîte à outils de types, et une assertion de trop.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Un métier pour Untel",
  decor: "guichet-marteau",
  avant: "Untel ne va dans aucune file. Alors Agrafe lui a fabriqué une boîte à outils, pour qu'il ait au moins un métier.",
  debut: "Assistant du poste. C'est écrit sur l'étiquette. Untel, très ému, essaie d'être un marteau, et s'excuse auprès de chaque clou. Il reste une heure avant que Maître Flou ne monte pour « régulariser ». Une heure, et une boîte presque vide.",
  but: "Remplis la boîte à outils, pour que son métier soit indiscutable.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Premier outil : retrouver n'importe quoi dans n'importe quel tiroir. À une condition : que chaque chose ait un <code>id</code>. Sinon, comment la reconnaître ?",
      demande: "Que faut-il écrire entre les chevrons ?",
      montre: ["type Identifiable = { readonly id: string };", "function trouver<@>(tiroir: T[], id: string): T | undefined {", "  return tiroir.find(x => x.id === id);", "}", "const outils = [{ id: \"marteau\", poids: 2 }, { id: \"lime\", poids: 1 }];", "console.log(\"La lime pèse \" + trouver(outils, \"lime\")?.poids);"],
      choix: [
        { t: "T", non: "N'importe quoi, même sans <code>id</code> : TypeScript refuse de le lui demander." },
        { t: "Identifiable", non: "Il faut une lettre d'abord : c'est elle qui se souvient du reste, le poids par exemple." },
        { t: "T extends string", non: "Les outils ne sont pas des textes." },
        { t: "T extends Identifiable", oui: true }
      ],
      preuve: { lang: "typescript", sortie: "La lime pèse 1" },
      indices: [
        "La place vide, avec une condition.",
        "La condition a déjà un nom : c'est la première ligne.",
        "La lettre, le mot de la condition, puis ce nom."
      ],
      reussite: "La lime est retrouvée, avec son poids. Untel la range. Il range aussi la lampe, deux tampons et Tison.",
      trouve: "Un outil qui marche pour tout ce qui a un <code>id</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Deuxième outil : répondre. Ou bien la chose, ou bien une excuse, jamais un mélange. Tu connais la boîte-réponse. Reste à fabriquer celle des bonnes nouvelles.",
      demande: "Écris l'objet que <code>succes</code> doit rendre.",
      montre: ["type Resultat<T> = { ok: true; valeur: T } | { ok: false; erreur: string };", "", "function succes<T>(valeur: T): Resultat<T> {", "  return @;", "}"],
      reponses: ["{ ok: true, valeur }", "{ ok: true, valeur: valeur }"],
      faux: [
        { t: "valeur", non: "C'est la chose toute nue. Il faut la mettre dans sa boîte, avec le mot qui dit que tout va bien." },
        { t: "{ valeur }", non: "Bonne nouvelle, mais laquelle des deux fiches est-ce ? Il manque la case qui le dit." },
        { t: "{ ok: \"true\", valeur }", non: "Vrai, sans guillemets : ce n'est pas un texte." },
        { t: "{ ok: false, valeur }", non: "La fiche des mauvaises nouvelles porte une erreur, pas une valeur." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "Tout va bien : lime", dans: ["@", "const r = succes(\"lime\");", "console.log(r.ok ? \"Tout va bien : \" + r.valeur : r.erreur);"] },
      indices: [
        "Regarde la première fiche de <code>Resultat</code>.",
        "Deux cases : celle du oui, et celle de la chose.",
        "La chose, c'est le paramètre."
      ],
      reussite: "« Tout va bien », dit la boîte. Untel la relit plusieurs fois. On ne lui avait pas souvent dit.",
      trouve: "Une réponse : la valeur, ou l'erreur, jamais les deux."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Troisième outil : ranger sans doublon. Tison, qui aide, apporte la même lime deux fois. Il soutient que ce n'est pas la même. C'est la même.",
      demande: "Qu'affiche ce programme ?",
      montre: ["const tiroir: { id: string }[] = [];", "", "function ranger(outil: { id: string }): string {", "  if (tiroir.some(o => o.id === outil.id)) { return outil.id + \" : déjà là\"; }", "  tiroir.push(outil);", "  return outil.id + \" : rangé\";", "}", "console.log(ranger({ id: \"lime\" }));", "console.log(ranger({ id: \"lime\" }));", "console.log(tiroir.length);"],
      reponses: ["lime : rangé\nlime : déjà là\n1"],
      faux: [
        { t: "lime : rangé\nlime : rangé\n2", non: "La première est déjà dans le tiroir quand la seconde arrive. Que répond <code>some</code> ?" },
        { t: "lime : rangé\nlime : déjà là\n2", non: "La seconde n'est pas rangée : la fonction s'arrête à son premier <code>return</code>." },
        { t: "lime : déjà là\nlime : déjà là\n0", non: "Au début, le tiroir est vide : la première entre." }
      ],
      preuve: { lang: "typescript" },
      indices: [
        "<code>some</code> répond oui s'il y en a au moins un.",
        "À la première lime, le tiroir est vide.",
        "À la seconde, on s'arrête avant le <code>push</code>."
      ],
      reussite: "Une seule lime, donc. « L'autre avait l'air plus jeune », insiste Tison.",
      trouve: "Un type ne voit pas les doublons : c'est au code de vérifier."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Des pas dans l'escalier. Un dernier outil : la page du registre. Elle porte des éléments, de n'importe quelle nature, qu'on ne peut plus modifier, et le total.",
      demande: "Écris le type générique <code>Page&lt;T></code> : <code>elements</code>, une liste non modifiable de <code>T</code>, puis <code>total</code> (number).",
      reponses: ["type Page<T> = {\n  elements: readonly T[];\n  total: number;\n};", "type Page<T> = {\n  elements: ReadonlyArray<T>;\n  total: number;\n};"],
      faux: [
        { t: "type Page<T> = {\n  elements: T[];\n  total: number;\n};", non: "Quelqu'un avec une grande plume pourrait encore y ajouter une ligne." },
        { t: "type Page = {\n  elements: readonly T[];\n  total: number;\n};", non: "<code>T</code> n'est pas annoncé : entre chevrons, après le nom." },
        { t: "type Page<T> = {\n  readonly elements: T[];\n  total: number;\n};", non: "La case est gravée, mais la liste reste ouverte. Le mot doit protéger la liste elle-même." },
        { t: "type Page<T> = {\n  elements: readonly any[];\n  total: number;\n};", non: "Et la fuite recommence. On a une lettre, exprès." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "2 noms, dont PHILIBERT", dans: ["@", "const p: Page<string> = { elements: [\"Philibert\", \"Suie\"], total: 2 };", "console.log(p.total + \" noms, dont \" + p.elements[0].toUpperCase());", "function flou() {", "  // @ts-expect-error", "  p.elements.push(\"Évêque\");", "  // @ts-expect-error", "  const q: Page<number> = { elements: [\"trois\"], total: 1 };", "}"] },
      indices: [
        "Le nom, la lettre entre chevrons, puis deux cases.",
        "La première case est une liste de <code>T</code>.",
        "Le mot de la lecture seule se place devant le type de la liste."
      ],
      reussite: "Quatre outils, bien alignés. Untel ferme la boîte. On n'a jamais vu un marteau aussi droit."
    }
  ],
  decorFin: "pont-porte",
  fin: "« Un marteau ? s'étonne Maître Flou. Mais non, voyons : c'est une porte ! » Sa plume siffle : <code>untel as Porte</code>. Il croit bien faire. Au bout du pont, là où commence le Vague, se dresse une porte mauve, grande ouverte. Elle ne sait pas se fermer.",
  acquis: "Tu sais bâtir de petits outils génériques, et tu as vu ce que peut une signature.",
  suite: "La brume entre. Au poste, il manque une chaise. Tu te retournes. Tu attends un peu. Il manque <em>vraiment</em> une chaise. « Où est l'original de cet acte ? » demande Agrafe, très calme. Dans le coffre du notaire."
};

/* Du vrai Java, dans la page. java-moteur.js (4,5 Mo, chargé au premier essai, puis gardé par le navigateur) contient javac et TeaVM, compilés en
   WebAssembly. Ils travaillent dans un ouvrier, à part : une boucle sans fin s'arrête sans bloquer la leçon. Rien ne quitte la page, et ça marche sans connexion.
     Java.lancer({ "Main.java": "…" }, "Main")  → { compile, messages: [{ fichier, ligne, dit, grave }], sortie, jete, pile, boucle }
     Java.essayer(fichiers, buts)               → [["ce qu'on doit voir", vrai, raison], …]
   Un but : ["ce qu'on doit voir", "return …;"], du Java qui répond vrai ou faux, avec au besoin des classes de plus : ["…", "return …;", "static class TarifNuit implements Tarif { … }"].
   Ou bien ["…", e => …], qui lit le code écrit : e.code("Caisse.java"), sans ses commentaires, ou ce que Main affiche : e.sortie. */
var Java = (function () {
  "use strict";
  const ICI = document.currentScript.src.replace(/[^/]*$/, ""), LIMITE = 6000, MOI = "Essais__", DEPART = "Depart__";                          // une exception que personne n'attrape dit sa ligne : Depart__ lance Main, et la rattrape
  const net = s => String(s).replace(/\s+/g, " ").trim();
  let ouvrier = null, moteur = null, numero = 0; const attentes = new Map(), deja = new Map();

  /* ---------- l'ouvrier ---------- */
  const charger = () => moteur || (moteur = new Promise((ok, non) => {
    if (window.JAVA_MOTEUR) return ok(); const s = document.createElement("script"); s.src = ICI + "java-moteur.js"; s.onload = () => ok(); s.onerror = () => { moteur = null; non(new Error("Le fichier java-moteur.js n'a pas pu être chargé.")); }; document.head.append(s);
  }));
  const deplier = async t => { const b = Uint8Array.from(atob(t), c => c.charCodeAt(0)); return new Int8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()); };
  const capable = () => typeof WebAssembly === "object" && typeof DecompressionStream === "function" && WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 95, 1, 120, 0]));
  function demander(m, transferts = []) {
    return new Promise((ok, non) => { const n = ++numero; attentes.set(n, { ok, non, minuteur: 0 }); ouvrier.w.postMessage({ n, ...m }, transferts); });
  }
  function recevoir({ data: m }) {
    const a = attentes.get(m.n); if (!a) return;
    if (m.lance) { a.minuteur = setTimeout(() => { attentes.delete(m.n); couper(); a.ok({ compile: true, messages: [], sortie: "", boucle: true }); }, LIMITE); return; }
    clearTimeout(a.minuteur); attentes.delete(m.n); if (m.panne) a.non(new Error(m.panne)); else a.ok(m.fini || m);
  }
  const couper = () => { if (!ouvrier) return; ouvrier.w.terminate(); ouvrier = null; attentes.forEach(a => { clearTimeout(a.minuteur); a.non(new Error("arrêté")); }); attentes.clear(); };
  async function reveiller() {
    if (!capable()) throw new Error("Ce navigateur est trop ancien pour faire tourner Java. Mets-le à jour, puis reviens : la leçon, elle, se lit très bien.");
    await charger();
    if (!ouvrier) {
      const M = JAVA_MOTEUR, u = URL.createObjectURL(new Blob([M.code], { type: "text/javascript" })), w = new Worker(u); w.onmessage = recevoir; w.onerror = e => { const a = [...attentes.values()].pop(); if (a) a.non(new Error(e.message || "l'ouvrier s'arrête")); };
      ouvrier = { w }; ouvrier.pret = Promise.all(["javac", "biblio", "api", "lignes"].map(k => deplier(M[k]))).then(([javac, biblio, api, lignes]) => demander({ quoi: "init", javac, biblio, api, lignes })).finally(() => URL.revokeObjectURL(u));
    }
    return ouvrier.pret;
  }
  async function lancer(fichiers, principale = "", entree = "") {
    const cle = JSON.stringify([fichiers, principale, entree]); if (deja.has(cle)) return deja.get(cle);
    await reveiller(); const r = await demander({ quoi: "faire", entree, ...(principale ? { principale: DEPART, fichiers: { ...fichiers, [DEPART + ".java"]: "public class " + DEPART + " { public static void main(String[] a) throws Throwable { try { " + principale + ".main(a); } catch (Throwable t) { t.printStackTrace(); } } }" } } : { fichiers }) }); if (deja.size > 40) deja.delete(deja.keys().next().value); deja.set(cle, r); return r;
  }

  /* ---------- les messages de javac, en français, sous l'original ---------- */
  const AIDES = [
    [/^cannot find symbol[\s\S]*symbol:\s+class (\w+)/, m => "Java ne connaît pas la classe « " + m[1] + " ». Est-elle écrite dans un de tes fichiers, avec exactement ce nom ? Si elle vient de Java, il manque peut-être une ligne import."],
    [/^cannot find symbol[\s\S]*symbol:\s+method (\w+)\(([^)]*)\)[\s\S]*location:\s+(?:variable \w+ of type |class |interface )(\S+)/, m => "« " + m[3] + " » n'a pas de méthode « " + m[1] + " » qui reçoit " + (m[2] ? "(" + m[2] + ")" : "zéro valeur") + ". Regarde son nom, ses paramètres, et le type de la variable."],
    [/^cannot find symbol[\s\S]*symbol:\s+method (\w+)/, m => "La méthode « " + m[1] + " » n'existe pas ici, ou pas avec ces paramètres."],
    [/^cannot find symbol[\s\S]*symbol:\s+(?:variable|constructor) (\w+)/, m => "« " + m[1] + " » n'est déclaré nulle part. Une faute de frappe, ou un attribut oublié ?"],
    [/^<?(?:anonymous )?([\w.$]+)>? is not abstract and does not override abstract method (\w+)\(([^)]*)\) in (\w+)/, m => "« " + m[1] + " » promet d'être un « " + m[4] + " », mais il lui manque la méthode " + m[2] + "(" + m[3] + ")."],
    [/^method does not override or implement a method from a supertype/, () => "@Override dit « je réécris une méthode du parent », et aucune ne porte ce nom avec ces paramètres. Regarde l'interface."],
    [/attempting to assign weaker access privileges; was public/, () => "Une méthode d'interface est toujours publique : écris « public » devant la tienne."],
    [/^(\w+) is abstract; cannot be instantiated/, m => "« " + m[1] + " » est un contrat, pas un objet : on ne peut pas en faire un avec new. Crée une de ses versions concrètes."],
    [/^incompatible types: (.+?) cannot be converted to (.+)/, m => "On attend « " + m[2] + " », et tu donnes « " + m[1] + " ». Est-ce la bonne variable ? La classe dit-elle bien implements ou extends ?"],
    [/^incompatible types: possible lossy conversion from (\w+) to (\w+)/, m => "Ranger un « " + m[1] + " » dans un « " + m[2] + " » perdrait une partie du nombre. Change le type, ou écris (" + m[2] + ") devant si c'est voulu."],
    [/^(?:constructor|method) (\w+) in (?:class|record|interface|enum) (\S+) cannot be applied to given types;\s+required:\s+(.*?)\s+found:\s+(.*?)\s+reason/, m => "« " + m[1] + " » attend (" + (m[3] === "no arguments" ? "rien" : m[3]) + "), et reçoit (" + (m[4] === "no arguments" ? "rien" : m[4]) + ")."],
    [/^no suitable (?:constructor|method) found for (\w+)/, m => "Aucune version de « " + m[1] + " » n'accepte ces valeurs : regarde leur nombre, leur ordre et leur type."],
    [/^(\w+) has private access in (\w+)/, m => "« " + m[1] + " » est privé dans « " + m[2] + " » : passe par une de ses méthodes."],
    [/^missing return statement/, () => "Un des chemins de cette méthode ne rend rien. Il manque un return, souvent après un if."],
    [/^variable (\w+) (?:might not have been|not) initialized/, m => "« " + m[1] + " » n'a pas encore de valeur à cet endroit. Un attribut final doit en recevoir une dans le constructeur."],
    [/^cannot assign a value to final variable (\w+)/, m => "« " + m[1] + " » est final : il garde sa première valeur."],
    [/^non-static (?:method|variable) (\S+?)(?:\(.*\))? cannot be referenced from a static context/, m => "« " + m[1] + " » appartient à un objet. Il te faut un objet pour t'en servir : « new …() », puis un point."],
    [/^unreported exception (\w+); must be caught or declared to be thrown/, m => "« " + m[1] + " » peut arriver ici : entoure l'appel d'un try, ou annonce-la avec throws."],
    [/^the switch (?:expression|statement) does not cover all possible input values/, () => "Un cas manque dans ce switch."],
    [/^class (\w+) is public, should be declared in a file named (\w+)\.java/, m => "La classe publique « " + m[1] + " » doit être dans un fichier du même nom, " + m[2] + ".java."],
    [/^duplicate class: (\w+)/, m => "« " + m[1] + " » est écrite deux fois."],
    [/^cannot inherit from final (\w+)/, m => "« " + m[1] + " » est final : personne ne peut en hériter."],
    [/^class is not allowed to extend sealed class/, () => "Cette famille est fermée (sealed) : ajoute la nouvelle classe à la liste permits du parent."],
    [/^interface expected here/, () => "On hérite d'une classe avec extends, et l'on tient la promesse d'une interface avec implements."],
    [/^no interface expected here/, () => "« extends » est pour les classes. Pour une interface, écris implements."],
    [/^reached end of file while parsing/, () => "Le fichier s'arrête trop tôt : il manque une accolade fermante."],
    [/^'(.)' expected|^'(.)' or '.' expected/, m => "Il manque « " + (m[1] || m[2]) + " », ici ou à la fin de la ligne d'avant."],
    [/^(?:class, interface, enum, or record|class, interface, annotation type, enum, record, method or field) expected/, () => "Du code se trouve en dehors d'une classe : regarde s'il n'y a pas une accolade fermante de trop, plus haut."],
    [/^<identifier> expected/, () => "Java attend un nom ici. Une instruction hors d'une méthode, ou un type sans nom derrière ?"],
    [/^illegal start of (?:expression|type)/, () => "Cette ligne commence là où Java attendait autre chose : une accolade ou une parenthèse manque souvent juste avant."],
    [/^not a statement/, () => "Cette ligne ne fait rien : il manque un = , un appel, ou un mot."],
    [/^unclosed string literal/, () => "Un texte s'ouvre avec un guillemet, et ne se referme pas."],
    [/^unreachable statement/, () => "Cette ligne ne sera jamais exécutée : un return, ou une boucle sans fin, passe avant elle."],
    [/^package (\S+) does not exist/, m => "Le paquet « " + m[1] + " » n'existe pas ici."],
    [/^bad operand types? for (?:binary|unary) operator/, () => "Cet opérateur ne marche pas entre ces deux types."],
    [/^incomparable types/, () => "Ces deux types ne se comparent pas avec ==."],
    [/^variable (\w+) is already defined/, m => "« " + m[1] + " » existe déjà dans cette méthode : choisis un autre nom, ou enlève le type devant."],
    [/^local variables referenced from (?:a lambda expression|an inner class) must be final or effectively final/, () => "Dans une lambda, on ne peut lire qu'une variable qui ne change plus."],
    [/NullPointerException|null pointer|null reference|dereferenc|null is not an object/i, () => "On appelle une méthode sur null : l'objet n'a jamais été donné. Cherche l'attribut que le constructeur a oublié de ranger."],
    [/ConcurrentModificationException/, () => "Une liste a changé pendant qu'on la parcourait. Parcours une copie : new ArrayList<>(liste)."],
    [/IndexOutOfBounds|out of bounds/i, () => "Un numéro sort de la liste ou du tableau : on compte de 0 à la taille moins un."],
    [/StackOverflowError|Maximum call stack|call stack/i, () => "Une méthode s'appelle elle-même sans fin."],
    [/UnsupportedOperationException/, () => "Cette liste est figée (List.of, toList), ou la méthode refuse de faire ce que l'interface promet."],
    [/ClassCastException/, () => "L'objet n'est pas du type annoncé entre parenthèses."],
    [/ArithmeticException/, () => "Une division entière par zéro."]
  ];
  const court = m => m.replace(/\b(?:[a-z]\w*\.)+(?=[A-Z])/g, "").replace(/\b[A-Z]\w*\.(?=[A-Z]\w*\b(?!\())/g, "");                    // java.lang.String, Main.Tarif : le dernier nom suffit
  const aider = m0 => { const m = court(m0), t = AIDES.find(([r]) => r.test(m)); return t ? t[1](m.match(t[0])) : ""; };
  const dit = m => m.fichier + ", ligne " + m.ligne + " : " + net(court(m.dit).replace(/\n\s*(symbol|location|required|found|reason):\s*/g, " | $1 : ")), graves = r => r.messages.filter(m => m.grave);

  const FATAL = [[/null/i, "NullPointerException"], [/out of bounds/i, "ArrayIndexOutOfBoundsException"], [/call stack|too much recursion/i, "StackOverflowError"]], fatal = r => { const f = FATAL.find(([x]) => x.test(r.jete || "")); return f ? f[1] : r.jete || "le programme s'est arrêté"; };
  const ou = r => (r.ou ? r.ou.fichier + ", ligne " + r.ou.ligne + " : " : "") + fatal(r);

  /* ---------- les buts : une classe de plus, à côté de celles de l'élève ---------- */
  const TETE = ["import java.util.*; import java.util.function.*; import java.util.stream.*; import java.time.*;", "public class " + MOI + " {",
    "  interface But { boolean tenu() throws Throwable; }  static final java.io.PrintStream VRAI = System.out;",
    "  static boolean proche(double a, double b) { return Math.abs(a - b) < 0.005; }",
    "  static String ecrit(Runnable r) { var o = new java.io.ByteArrayOutputStream(); System.setOut(new java.io.PrintStream(o, true, java.nio.charset.StandardCharsets.UTF_8)); try { r.run(); } finally { System.setOut(VRAI); } return o.toString(java.nio.charset.StandardCharsets.UTF_8).replace(\"\\r\", \"\").strip(); }",
    "  static void voir(int n, But b) { String r; try { r = b.tenu() ? \"+\" : \"-\"; } catch (Throwable t) { r = \"!\" + t; } System.setOut(VRAI); VRAI.println(\"\\u0003\" + n + r.replace('\\n', ' ')); }"];
  function banc(buts) {
    const L = TETE.slice(), ou = []; buts.forEach(([n, [, code, classes]]) => { const de = L.length + 1; L.push("  static class But" + n + " {", ...(classes || "").split("\n"), "    static boolean tenu() throws Throwable {", ...code.split("\n"), "    }", "  }"); ou.push([n, de, L.length]); });
    L.push("  public static void main(String[] args) {", ...buts.map(([n]) => "    voir(" + n + ", But" + n + "::tenu);"), "  }", "}"); return { texte: L.join("\n"), ou };
  }
  const nu = t => t.replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])'|\/\*[\s\S]*?\*\/|\/\/.*/g, m => m[0] === "/" ? " " : m);
  async function essayer(fichiers, buts, moteurDe = lancer) {
    const P = buts.map(([d]) => [d, false, ""]), perdu = (n, r) => { P[n][2] = r; }, F = { ...fichiers }; let reste = buts.map((b, n) => [n, b]).filter(([, b]) => typeof b[1] === "string");
    let sortie = null; const lire = { code: f => nu(fichiers[f] || ""), fichiers };
    const seul = await moteurDe(F), G = graves(seul); if (!seul.compile) { P.forEach((p, n) => perdu(n, "ton code ne compile pas encore")); return { points: P, premier: G[0] }; }
    for (const [n, b] of buts.entries()) if (typeof b[1] === "function") { try { if (/\.sortie/.test(b[1]) && sortie === null) { const r = await moteurDe(F, "Main"); sortie = r.sortie.trim(); } P[n][1] = !!b[1]({ ...lire, sortie }); } catch (e) { perdu(n, e.message); } }
    while (reste.length) {
      const B = banc(reste), r = await moteurDe({ ...F, [MOI + ".java"]: B.texte }, MOI);
      if (!r.compile) {                                                                                          // un but qui ne compile pas est perdu, pas les autres
        const fautes = graves(r), pris = new Map(); fautes.forEach(m => { const o = m.fichier === MOI + ".java" && B.ou.find(([, a, b]) => m.ligne >= a && m.ligne <= b); if (o && !pris.has(o[0])) pris.set(o[0], m); });
        if (!pris.size) { reste.forEach(([n]) => perdu(n, fautes[0] ? dit(fautes[0]) : "ne compile pas")); break; }
        pris.forEach((m, n) => perdu(n, aider(m.dit) || net(m.dit))); reste = reste.filter(([n]) => !pris.has(n)); continue;
      }
      if (r.boucle) { reste.forEach(([n]) => perdu(n, "le programme ne s'arrête pas")); break; }
      const vus = new Map([...r.sortie.matchAll(/\u0003(\d+)([-+!])(.*)/g)].map(m => [+m[1], m])); let arret = -1;
      reste.forEach(([n], i) => { const m = vus.get(n); if (!m) { if (arret < 0) { arret = i; perdu(n, ou(r)); } return; } P[n][1] = m[2] === "+"; if (m[2] === "!") perdu(n, court(m[3])); });
      reste = arret < 0 ? [] : reste.slice(arret + 1);                                                           // celui qui a tout arrêté est perdu ; les suivants repartent sans lui
    }
    P.forEach(p => { if (!p[1] && p[2]) p[0] += " (" + p[2] + ")"; }); return { points: P };
  }

  const chute = (r, F) => { if (r.jete) return [ou(r), aider(fatal(r))]; const l = r.erreur.trim().split("\n"), p = l.map(x => x.match(/\((\w+\.java):(\d+)\)/)).find(x => x && x[1] in F); return [(p ? p[1] + ", ligne " + p[2] + " : " : "") + court(l[0]), aider(l[0])]; };

  /* ---------- à l'écran : la sortie du programme ---------- */
  function cadre(boite, x) {
    const t = document.createElement("pre"), C = { java: true, lignes: [], erreurs: [], surLigne: () => {}, pret: Promise.resolve(), hauteur: () => {}, adresse: () => "", calme: async () => {}, aller: async () => {}, sortie: "" }; t.className = "at-terminal"; t.tabIndex = 0; t.setAttribute("aria-label", "Ce que ton programme affiche"); boite.append(t);
    const ligne = (genre, texte, aide) => { const l = { genre, texte, aide }; C.lignes.push(l); if (genre === "erreur") C.erreurs.push(texte); C.surLigne(l); };
    C.attente = () => { t.textContent = window.JAVA_MOTEUR ? "javac compile…" : "Java arrive… (4,5 Mo, la première fois seulement)"; t.classList.add("at-attente"); };
    C.lancer = async F => {
      C.lignes.length = C.erreurs.length = 0; let r; const fin = s => { C.sortie = s; t.classList.remove("at-attente"); t.textContent = s || "(ton programme n'affiche rien)"; };
      try { r = await lancer(F, "Main.java" in F ? "Main" : ""); } catch (e) { fin(""); t.textContent = ""; ligne("erreur", e.message); return false; }
      if (!r.compile) { fin(""); t.textContent = "Le programme ne démarre pas."; graves(r).slice(0, 6).forEach(m => ligne("erreur", dit(m), aider(m.dit))); if (!graves(r).length) ligne("erreur", "Java n'a pas pu fabriquer le programme."); return false; }
      if (r.boucle) { fin(""); t.textContent = "Le programme ne s'arrête pas."; ligne("erreur", "Coupé après " + LIMITE / 1000 + " secondes.", "Une boucle tourne sans fin : sa condition ne devient jamais fausse."); return false; }
      fin(r.sortie.replace(/\n$/, "")); if (r.jete || r.erreur) ligne("erreur", ...chute(r, F));
      return true;
    };
    return C;
  }
  async function eprouver(x, fichiers) {
    const F = { ...x.depart, ...fichiers }, y = x.buts ? await essayer(F, x.buts) : { points: [] }, b = document.createElement("div"), C = cadre(b, x); await C.lancer(F); return { points: y.points, erreurs: C.erreurs.slice(), lignes: C.lignes.slice(), texte: C.sortie, html: b.innerHTML };
  }

  return { lancer, essayer, cadre, eprouver, aider, banc, couper, graves, dit, chute };
})();

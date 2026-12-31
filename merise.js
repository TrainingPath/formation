/* ===== Un modèle Merise, à l'essai, dans la page =====
   La notation est celle des leçons. On en fait des tables, et l'on y fait passer « la file » : chaque fait de l'épisode entre, ou reste dehors, et l'on dit pourquoi.
   Les tables sont celles de mysql.js : à chaque vérification, _outils/jeu/banc-mysql.js rejoue les mêmes ordres sur un vrai MySQL, et compare.

     CREATURE( #billet, nom )                       une entité, ou une table. Les # du début forment l'identifiant ; plus loin, un # est une clé étrangère, et il lui faut sa flèche
     CREATURE 0,1 --( GARDER: depuis )-- 1,1 PONT   une association, avec ou sans cardinalités
     EMPLOYE --( ENCADRER )-- EMPLOYE               réflexive : « côté chef 0,n » et « côté subordonne 0,1 », une ligne chacun
     ( VENDRE: prix ) entre FEE, BALAI, MAGE        à trois ; « FEE 0,n », une ligne chacune
     ( GARDER ) X,T ( REVER )                       une contrainte entre deux associations
     PONT( #idPont, #billet -> CREATURE NULL )      une clé étrangère, ou dessous, sur sa ligne : « billet -> CREATURE, NULL ».
                                                    Après la flèche : NULL, NOT NULL, UNIQUE, RESTRICT, CASCADE, SET NULL

     Merise.jouer(texte, "", { file: [
       { dit: "Grumeau garde le pont 3", dans: "GARDER", CREATURE: "Grumeau", PONT: 3 },       une fiche qui se présente (ou plusieurs : PONT: [3, 4])
       { dit: "Onyx ne garde rien", sans: "GARDER", CREATURE: "Onyx" },                         à la fin, ce lien-là lui manque-t-il ?
       { dit: "le pont 3 s'écroule", efface: "PONT", idPont: 3 }, { dit: "ponts restants", compte: "PONT" }] })
   « non: true » sur un fait : le bon modèle le refuse. La page n'en fait rien ; la vérification compare. */
"use strict";
const Merise = (() => {
  const mal = (extrait, dit) => { throw { dit, extrait }; }, nu = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, ""), M = "([\\p{L}\\d_]+)", CARD = "([01])\\s*,\\s*([1nN])", re = (s, o = "iu") => new RegExp("^\\s*" + s.replace(/ /g, "\\s*") + "\\s*$", o);
  const LIEN = re(M + " (?:" + CARD + ")? [-–—]+ \\( " + M + " (?::([^)]*))?\\) [-–—]+ (?:" + CARD + ")? " + M), TROIS = re("\\( " + M + " (?::([^)]*))?\\) entre (.+)"), PATTE = re("(?:c[oô]t[eé] )?[«\"]? " + M + " [»\"]? :? " + CARD),
    TABLE = re(M + " \\((.*)\\)"), COLONNE = re("(#?) " + M + "(?: (?:->|→) " + M + "(?:\\([^)]*\\))?)?((?: (?:NOT NULL|SET NULL|NULL|UNIQUE|RESTRICT|CASCADE))*)"), FLECHE = re("\\(? " + M + "((?: , " + M + ")*) \\)? (?:->|→) " + M + "(?:\\([^)]*\\))?((?: ,? (?:NOT NULL|SET NULL|NULL|UNIQUE|RESTRICT|CASCADE))*)"),
    ENTRE = re("\\( " + M + " \\) (X|T|X [,+]? T|T [,+]? X) \\( " + M + " \\)"), OPTIONS = /NOT\s*NULL|SET\s*NULL|NULL|UNIQUE|RESTRICT|CASCADE/gi;
  const mots = s => (s || "").split(",").map(x => nu(x.trim())).filter(Boolean), nom = s => nu(s).toUpperCase();

  function lire(texte) {
    const tables = {}, liens = {}, regles = [], options = s => (s.match(OPTIONS) || []).map(o => o.toUpperCase().replace(/\s+/, " ")); let dernier, table;
    const nues = texte.split("\n").map(l => l.replace(/\s*\/\/.*$|\s+--\s.*$/, "").trim()).join("\n").replace(/\([^()]*\)/g, x => x.replace(/\n/g, " "));      // sans les explications ; une parenthèse peut tenir sur plusieurs lignes
    for (const l of nues.split("\n").filter(Boolean)) {
      let m;
      if (m = l.match(LIEN)) { const [, a, m1, n1, v, p, m2, n2, b] = m, soi = nom(a) === nom(b); dernier = liens[nom(v)] = { pattes: soi ? [] : [[nom(a), m1, n1], [nom(b), m2, n2]], soi: soi && nom(a), porte: mots(p) }; if (soi && (m1 || m2)) mal(l, "les deux pattes touchent " + nom(a) + ". Donne un nom à chaque côté, sur sa ligne."); }
      else if (m = l.match(TROIS)) dernier = liens[nom(m[1])] = { pattes: mots(m[3]).map(x => [nom(x)]), porte: mots(m[2]) };
      else if (m = l.match(ENTRE)) regles.push([nom(m[1]), nom(m[3]), m[2].toUpperCase().replace(/[^XT]/g, "")]);
      else if (m = l.match(PATTE)) { const p = dernier && dernier.pattes, q = p && p.find(x => x[0] === nom(m[1])); if (q) q.push(m[2], m[3]); else if (dernier && dernier.soi) p.push([nu(m[1]), m[2], m[3]]); else mal(l, "de quelle association est-ce une patte ?"); }
      else if (m = l.match(TABLE)) {
        const colonnes = m[2].replace(/,\s*(?=(?:NOT NULL|SET NULL|NULL|UNIQUE|RESTRICT|CASCADE)\b)/gi, " ").split(",").filter(x => x.trim()).map(x => { const c = x.match(COLONNE); if (!c) mal(x.trim(), "je ne sais pas lire cela, dans " + nom(m[1]) + "."); return { cle: !!c[1], nom: nu(c[2]), vers: c[3] && nom(c[3]), dit: options(c[4]) }; });
        const k = colonnes.findIndex(c => !c.cle); table = tables[nom(m[1])] = { colonnes, cle: colonnes.slice(0, k < 0 ? colonnes.length : k).map(c => c.nom) };
      } else if (table && l.split(/,(?=[^,()]*(?:->|→))/).every(x => FLECHE.test(x))) l.split(/,(?=[^,()]*(?:->|→))/).map(x => x.match(FLECHE)).forEach(f => mots(f[1] + (f[2] || "")).forEach(n => { const c = table.colonnes.find(c => c.nom.toLowerCase() === n.toLowerCase()); if (!c) mal(n, "ce n'est pas dans la table du dessus."); Object.assign(c, { vers: nom(f[4]), dit: options(f[5]) }); }));
      else mal(l, "je ne sais pas lire cette ligne.");
    }
    for (const t in tables) { const { colonnes, cle } = tables[t], c = colonnes.slice(cle.length).find(c => c.cle && !c.vers); if (c) mal("#" + c.nom, "dans " + t + ", ce n'est ni le début de la clé, ni une clé étrangère : où est sa flèche ?"); }
    for (const v in liens) { const x = liens[v]; if (x.soi && x.pattes.length < 2) mal(v, "de " + x.soi + " à " + x.soi + ". Sans un nom de chaque côté, on ne sait pas qui est qui."); x.pattes.forEach(p => { if (p[2]) p[2] = p[2].toLowerCase(); }); }
    return { tables, liens, regles };
  }

  /* Le modèle, en tables. Une association en est toujours une : un maxi à 1 y devient UNIQUE. */
  const q = x => "`" + x + "`", v = x => x === null || x === undefined ? "NULL" : "'" + String(x).replace(/'/g, "''") + "'";
  function enTables({ tables, liens }) {
    const faites = [], creer = t => {
      if (faites.includes(t)) return; faites.push(t);
      const { colonnes, cle } = tables[t], l = colonnes.map(c => q(c.nom) + " VARCHAR(60)" + (cle.includes(c.nom) || c.dit.includes("NOT NULL") || c.vers && !c.dit.includes("NULL") && !c.dit.includes("SET NULL") ? " NOT NULL" : "") + (c.dit.includes("UNIQUE") ? " UNIQUE" : ""));
      if (cle.length) l.push("PRIMARY KEY (" + cle.map(q).join(", ") + ")");
      for (const c of colonnes.filter(c => c.vers)) {
        const la = tables[c.vers]; if (!la) mal(c.nom + " -> " + c.vers, "il n'y a pas de table " + c.vers + ".");
        if (c.vers !== t) creer(c.vers);
        const pour = la.cle.length > 1 && la.cle.every(x => colonnes.some(y => y.nom === x && y.vers === c.vers)) ? la.cle : [c.nom]; if (pour[0] !== c.nom && pour.length > 1) continue;
        if (la.cle.length !== pour.length) mal(c.nom + " -> " + c.vers, "la clé de " + c.vers + " est (" + la.cle.join(", ") + "). Cette colonne-là ne suffit pas à désigner une ligne.");
        l.push("FOREIGN KEY (" + pour.map(q).join(", ") + ") REFERENCES " + q(c.vers) + " (" + la.cle.map(q).join(", ") + ")" + (c.dit.includes("CASCADE") ? " ON DELETE CASCADE" : c.dit.includes("SET NULL") ? " ON DELETE SET NULL" : ""));
      }
      ordres.push("CREATE TABLE " + q(t) + " (" + l.join(", ") + ");");
    }, ordres = [];
    Object.keys(tables).forEach(creer);
    for (const a in liens) { const { pattes, porte } = liens[a], n = pattes.map(p => p[0]); ordres.push("CREATE TABLE " + q(a) + " (" + [...n.map(x => q(x) + " VARCHAR(60) NOT NULL"), ...porte.map(x => q(x) + " VARCHAR(60)"), "PRIMARY KEY (" + n.map(q).join(", ") + ")", ...pattes.filter(p => p[2] === "1").map(p => "UNIQUE KEY " + q("une_" + p[0]) + " (" + q(p[0]) + ")")].join(", ") + ");"); }
    return ordres.join("\n");
  }

  const qui = f => Object.keys(f).filter(k => !/^(dit|dans|sans|efface|compte|non)$/.test(k)), ou = f => qui(f).map(k => q(nu(k)) + " = " + v(f[k])).join(" AND ");
  const ordre = (f, t = f.dans || f.efface || f.compte || f.sans) => f.dans ? "INSERT INTO " + q(t) + " (" + qui(f).map(k => q(nu(k))).join(", ") + ") VALUES " + [].concat(f[qui(f)[0]]).map((_, i) => "(" + qui(f).map(k => v([].concat(f[k])[i])).join(", ") + ")").join(", ") + ";" : f.efface ? "DELETE FROM " + q(t) + " WHERE " + ou(f) + ";" : "SELECT COUNT(*) AS n FROM " + q(t) + (qui(f).length ? " WHERE " + ou(f) : "") + ";";

  /* Ce que répond le modèle à chaque fait, et les ordres qu'on lui a donnés. */
  function passer(texte, file) {
    const m = lire(texte), base = enTables(m), b = new (typeof MySQL === "undefined" ? require("./mysql.js") : MySQL).Base({ nom: "valbraise" }), ordres = [], jouer = o => { ordres.push(o); return b.jouer(o); }, n = o => +jouer(o).resultats[0].lignes[0][0], e = b.jouer(base).erreur; if (e) mal("", e);
    const refus = (f, e) => {
      const t = f.dans || f.efface, x = m.liens[t], [, code] = e.match(/^ERROR (\d+)/) || [], c = (e.match(/(?:Column|column|Field) '(\w+)'/) || [])[1];
      if (code === "1062") { const k = e.match(/key '(?:\w+\.)?(\w+)'/)[1], p = x && k.startsWith("une_") && x.pattes.find(p => "une_" + p[0] === k); return p ? "déjà une fois dans " + t + " : côté " + p[0] + ", le maxi est 1" : k !== "PRIMARY" ? "« " + k + " » est UNIQUE, et c'est déjà pris" : x ? "déjà noté dans " + t : "l'identifiant (" + m.tables[t].cle.slice().sort().join(", ") + ") est déjà pris"; }
      if (code === "1452") { const [, c, vers] = e.match(/FOREIGN KEY \(`(.+?)`\) REFERENCES `(\w+)`/); return "« " + c.replace(/`/g, "") + " » ne mène à rien : pas de tel " + vers; }
      if (code === "1451") return "encore utilisé dans " + e.match(/`\.`(\w+)`, CONSTRAINT/)[1];
      return code === "1048" || code === "1364" ? "« " + c + " » ne peut pas rester vide" : code === "1054" ? "pas de place pour « " + c + " » dans " + t : e;
    };
    const lignes = file.map(f => {
      const voulus = [].concat(f.dans || f.efface || f.compte || f.sans), absent = voulus.find(t => !m.tables[t] && !m.liens[t]); if (absent) return [f.dit, "⛔ il n'y a pas de " + absent + " dans ton modèle"];
      if (f.compte) return [f.dit, String(n(ordre(f)))];
      if (f.sans) {
        const seul = voulus.map(t => { const p = m.liens[t] && m.liens[t].pattes.find(p => p[0] in f || p[0] in Object.fromEntries(qui(f).map(k => [nu(k), 1]))); return [t, p, n(ordre(f, t))]; }), manque = seul.find(([, p, n]) => !n && p && p[1] === "1");
        if (manque) return [f.dit, "⛔ il en faut au moins un : côté " + manque[1][0] + ", dans " + manque[0] + ", le mini est 1"];
        const r = m.regles.find(([a, b, c]) => c.includes("T") && voulus.includes(a) && voulus.includes(b)); return [f.dit, r && seul.every(([, , n]) => !n) ? "⛔ ni " + voulus.join(" ni ") + " : T en exige au moins un" : "✓"];
      }
      const x = m.liens[f.dans], autre = x && m.regles.filter(r => r[2].includes("X") && r.includes(f.dans)).map(r => r[0] === f.dans ? r[1] : r[0]).find(a => { const la = (m.liens[a] || { pattes: [] }).pattes.map(p => p[0]), k = x.pattes.filter(p => la.includes(p[0])).sort((p, q) => (p[2] !== "1") - (q[2] !== "1")).map(p => qui(f).find(k => nu(k) === p[0]))[0]; return k && n("SELECT COUNT(*) AS n FROM " + q(a) + " WHERE " + q(nu(k)) + " = " + v(f[k]) + ";"); });
      if (autre) return [f.dit, "⛔ déjà dans " + autre + " : X interdit les deux"];
      const r = jouer(ordre(f)); return [f.dit, r.erreur ? "⛔ " + refus(f, r.erreur) : "✓"];
    });
    return { lignes, base, ordres };
  }
  function jouer(texte, entree, { file }) { try { const { lignes } = passer(texte, file); return { lignes, sortie: lignes.map(([dit, r]) => dit + " : " + r).join("\n"), arret: "" }; } catch (x) { if (!x.dit) throw x; return { lignes: [], erreur: x.dit, extrait: x.extrait }; } }
  /* Deux modèles sont les mêmes si l'on y lit la même chose : ni l'ordre des propriétés, ni celui des lignes, ni le sens de lecture n'y changent rien. */
  function plat(texte) {
    try {
      const { tables, liens, regles } = lire(texte), rang = o => Object.keys(o).sort().map(k => [k, o[k]]), sur = l => l.map(x => JSON.stringify(x).toLowerCase()).sort();
      return JSON.stringify([rang(tables).map(([t, x]) => [t, x.cle.map(c => c.toLowerCase()), sur(x.colonnes)]), rang(liens).map(([a, x]) => [a, x.soi, sur(x.pattes), sur(x.porte)]), sur(regles.map(([a, b, c]) => [...[a, b].sort(), [...c].sort().join("")]))]);
    } catch (x) { if (!x.dit) throw x; return texte.toLowerCase().replace(/\s+/g, ""); }
  }
  return { lire, passer, jouer, plat };
})();
if (typeof module === "object" && module.exports) module.exports = Merise;

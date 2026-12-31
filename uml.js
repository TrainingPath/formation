/* ===== Un plan UML, à l'essai, dans la page =====
   La notation est celle des exercices du cours : PlantUML. On lit le plan, et on le joue : « la file » pose ses questions, une par ligne, et c'est le plan qui répond.
   À chaque vérification, _outils/jeu/banc-uml.js donne les mêmes plans au vrai PlantUML, et compare ce qu'il y a lu ; les machines à états sont rejouées par une bibliothèque faite pour cela (banc-etats.py).

   Classes, objets      { lit: "Voeu.texte", de: "Curieux" }  { appelle: "Voeu.estExauce", de: "Curieux" }  { change: "Voeu.jour", de: "Voeu" }     visibilité, {readOnly}, attribut dérivé
                        { cree: "Creature" }                  { est: ["Dragon", "Creature"] }              { a: "Dragon.nom" }                     classe abstraite, héritage
                        { nature: "Desire" }                  { types: "Voeu" }                                                                    ses stéréotypes ; les types de ses membres
                        { relie: ["Tiroir 7", "Voeu a"] }     { sans: ["Tiroir 8", "Voeu"] }               { detruit: "Coffre 1" }                 multiplicités, composition ; par: "nom ou rôle"
                        { couple: ["Gardien", "Porte"], garde: "heure" }  { combien: ["Jour", "Ramassage"] }                classe-association ; la multiplicité, lue telle quelle
                        { va: ["Voeu", "Tiroir"] }            { mene: ["Client 1", "Voeu"] }               { verifie: true }                       navigabilité, chemin, objets du plan
   Cas d'utilisation    { acteur: "Gardien" }                 { lance: "Ouvrir un tiroir", vrai: ["il reste un biscuit"] }
   Paquetages           { voit: ["Guichet", "Archives"] }     { boucle: true }
   Composants, noeuds   { tourne: "Guichet" }                 { entre: "pGuichet" }                        { ou: "voeux.sql" }  { parle: ["Poste", "Base"] }
   Activités            { joue: ["porte ouverte"] }           { joue: [], tours: 3 }                       les conditions vraies ; le nombre de tours d'une boucle
   Séquence             { joue: [] }                          { messages: true, vrai: [] }                 l'enchaînement (qui: true dit aussi qui parle) ; ou chaque message, son numéro, et qui attend
   États                { arrive: "ouvrir()", vrai: ["cle"] }                                              un évènement après l'autre, sur le même objet ; { neuf: true } : un autre objet, depuis le début
   Temps                { durees: true, contraintes: true }                                                l'une, l'autre, ou les deux
   Chaque fait a son « dit », ce qu'on affiche ; « non: true » quand le bon plan doit refuser (la vérification compare).
   « classes: "…" », à côté de la file, donne le plan des classes à une séquence : on ne reçoit que ce qu'on sait faire. « sequence: "…" », l'inverse : on écrit les classes, et la séquence les éprouve. */
"use strict";
const Uml = (() => {
  const mal = (extrait, dit) => { throw { dit, extrait }; }, sans = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim(), k = s => sans(s).toLowerCase(), dep = s => s && s.trim().replace(/^"(.*)"$|^\[(.*)\]$|^\((.*)\)$|^:(.*):$/s, "$1$2$3$4").trim();

  /* Les lignes qui comptent. D'une note posée sur un lien, on garde la condition : c'est elle qui décide d'un extend. */
  function utiles(texte) {
    const lignes = []; let note = null;
    for (const brute of texte.split("\n")) {
      const l = brute.replace(/^\s*'.*$|\s+'\s.*$/, "").trim(), c = l.match(/^condition\s*:\s*\{?\s*(.*?)\s*\}?$/i);
      if (note) { if (/^end ?note$/i.test(l)) note = null; else if (c && note.lien) lignes.push("¤" + c[1]); }
      else if (/^note\b/i.test(l)) { if (!/:/.test(l)) note = { lien: /on link/i.test(l) }; }
      else if (l && !/^(@(start|end)uml|title\b|skinparam\b|hide\b|show\b|scale\b|left to right|top to bottom|autonumber\b|!)/i.test(l)) lignes.push(l);
    }
    return lignes;
  }

  /* ---- Ce que le système est : classes, objets, cas d'utilisation, paquetages, composants, noeuds. ---- */
  const N = '("[^"]+"|\\[[^\\]]+\\]|\\([^()]+\\)|:[^:]+:|[\\p{L}\\d_.]+(?:::[\\p{L}\\d_]+)*)', GENRES = "abstract class|abstract|class|interface|enum|object|actor|usecase|component|node|artifact|package|rectangle|database|folder|portin|portout|port|diamond";
  const DECLARE = new RegExp("^(?:(" + GENRES + ")\\s+)?" + N + "(?:\\s+as\\s+" + N + ")?\\s*((?:<<[^<>]+>>\\s*)*)(\\{)?(\\})?$", "iu"),
    LIEN = new RegExp("^" + N + '\\s*("[^"]*")?\\s*(<\\||[<*o+#])?([-.]+(?:(?:up|down|left|right|u|d|l|r)[-.]+)?)(\\|>|[>*o+#])?\\s*("[^"]*")?\\s*' + N + "\\s*(?::\\s*(.*))?$", "iu"),
    MEMBRE = /^(?:\{(static|abstract)\}\s*)?([-+#~])?\s*(?:\{(static|abstract)\}\s*)?(\/)?\s*([\p{L}\d_]+)\s*(\(.*\))?\s*(?:[:=]\s*(.*))?$/u;
  function bornes(m) {
    if (m === undefined || m === "") return [0, Infinity]; let x;
    if (m === "*") return [0, Infinity]; if (x = m.match(/^(\d+)\.\.(\d+|\*)$/)) return [+x[1], x[2] === "*" ? Infinity : +x[2]]; if (/^\d+$/.test(m)) return [+m, +m];
    if (/^\d+(,\d+)+$/.test(m)) { const l = m.split(",").map(Number); return Object.assign([Math.min(...l), Math.max(...l)], { seulement: l }); }
    mal(m, "ce n'est pas une multiplicité : 1, 0..1, 0..*, 1..*, 2..5…");
  }
  const bout = (id, s, tout) => { const x = (dep(s) || "").replace(/\{.*?\}/g, "").trim(), m = (x.match(/^[\d.*,]+/) || [""])[0]; return { id, mult: m, role: x.slice(m.length).trim(), tout, bornes: bornes(m) }; };
  function structure(texte) {
    const elements = [], liens = [], pile = [], trouve = n => elements.find(e => e.id === n) || elements.find(e => e.nom === n);
    const ajoute = (genre, nom, alias, stereos) => {
      const seul = dep(alias && /^"/.test(alias) ? nom : alias || nom), long = dep(alias && /^"/.test(alias) ? alias : nom), deja = trouve(seul), e = deja || { id: seul, membres: [] };
      Object.assign(e, { nom: long, genre: (genre || e.genre || (/^\[/.test(nom) ? "component" : /^\(/.test(nom) ? "usecase" : /^:/.test(nom) ? "actor" : "class")).toLowerCase().replace(/^abstract$/, "abstract class"), stereos: [...(stereos || "").matchAll(/<<\s*([^<>]+?)\s*>>/g)].map(m => m[1]) });
      if (!deja) { e.dans = pile.length ? pile[pile.length - 1] : null; elements.push(e); } return e;
    }, connu = n => /^\(.*,.*\)$/.test(n) ? n : (trouve(dep(n)) || ajoute("", n)).id;
    for (const l of utiles(texte)) {
      const haut = pile[pile.length - 1], dansClasse = haut && /class|interface|enum|object/.test(haut.genre); let m;
      if (l === "}") { if (!pile.length) mal(l, "cette accolade ne ferme rien."); pile.pop(); }
      else if (dansClasse) {
        if (/^[-=._]{2,}$/.test(l)) continue; if (haut.genre === "enum") { haut.membres.push({ nom: l }); continue; }
        if (!(m = l.match(MEMBRE))) mal(l, "je ne sais pas lire cela, dans " + haut.nom + ".");
        const suite = m[7] || ""; haut.membres.push({ nom: m[5], vis: m[2] || "", derive: !!m[4], op: m[6] !== undefined, args: m[6] || "", statique: /static/i.test((m[1] || "") + (m[3] || "")), abstrait: /abstract/i.test((m[1] || "") + (m[3] || "")), type: suite.replace(/\s*[[{=].*$/, "").trim(), props: [...suite.matchAll(/\{([^}]*)\}/g)].flatMap(x => x[1].split(",").map(k)) });
      } else if (l[0] === "¤") { if (liens.length) liens[liens.length - 1].si = l.slice(1); }
      else if (m = l.match(LIEN)) {
        const [, a, ma, g, trait, d, mb, b, dit = ""] = m, fin = trait.includes("."), A = connu(a), B = connu(b), stereo = (dit.match(/<<\s*(.+?)\s*>>/) || [])[1], si = (dit.match(/\[(.+)\]/) || [])[1], nom = dit.replace(/<<.*?>>|\[.*\]/g, "").replace(/\s*[<>]$/, "").trim();
        const vers = (de, a, sorte) => liens.push({ sorte, de, vers: a, nom, stereo, si, ligne: l });
        if (/^\(/.test(A) || /^\(/.test(B)) { const [couple, c] = /^\(/.test(A) ? [A, B] : [B, A]; vers(c, couple.slice(1, -1).split(",").map(x => connu(x.trim())), "porte"); }
        else if (g === "<|" || d === "|>") vers(g ? B : A, g ? A : B, fin ? "realise" : "herite");
        else if (fin && (d === ">" || g === "<")) vers(d ? A : B, d ? B : A, "depend");
        else liens.push({ sorte: "relie", bouts: [bout(A, ma, g === "*" ? "compo" : g === "o" ? "agreg" : ""), bout(B, mb, d === "*" ? "compo" : d === "o" ? "agreg" : "")], va: [d === ">" || !g || g !== "<", g === "<" || d !== ">"], pointille: fin, nom, stereo, ligne: l });
      } else if ((m = l.match(DECLARE)) && (m[1] || /^[[(:]/.test(m[2]))) { if (/^package$/i.test(m[1]) && !m[5]) mal(l, "un paquetage s'ouvre avec « { », et se ferme."); const e = ajoute(m[1], m[2], m[3], m[4]); if (m[5] && !m[6]) pile.push(e); }
      else if ((m = l.match(/^([\p{L}\d_]+)\s*:\s*([\p{L}\d_]+)\s*=\s*(.*)$/u)) && trouve(m[1])) trouve(m[1]).membres.push({ nom: m[2], valeur: m[3] });
      else mal(l, "je ne sais pas lire cette ligne.");
    }
    if (pile.length) mal(pile[pile.length - 1].nom + " {", "il manque l'accolade qui le ferme.");
    return { elements, liens, trouve };
  }

  function questionner(texte, file) {
    const { elements, liens, trouve } = structure(texte), noues = [], detruits = new Set(), un = n => trouve(n) || mal(n, "il n'est pas dans ton plan."), nom = id => trouve(id).nom;
    const parents = n => { const vus = [], suivre = x => liens.filter(l => /herite|realise/.test(l.sorte) && l.de === x).forEach(l => { if (!vus.includes(l.vers)) { vus.push(l.vers); suivre(l.vers); } }); suivre(n); return vus; }, lignee = n => [n, ...parents(n)];
    const membre = (c, m, op) => { for (const x of lignee(c)) { const e = trouve(x).membres.find(y => k(y.nom) === k(m) && (op === undefined || y.op === op)); if (e) return { ...e, chez: x }; } };
    const acces = (m, de) => { const e = trouve(m.chez), d = trouve(de) || { id: de }; return m.vis === "-" ? d.id === e.id ? "" : "« " + m.nom + " » est privé" : m.vis === "#" ? lignee(d.id).includes(e.id) ? "" : "« " + m.nom + " » est protégé" : m.vis === "~" ? d.dans && d.dans === e.dans ? "" : "« " + m.nom + " » ne sort pas de son paquetage" : ""; };
    const occurrence = s => { const [c, ...i] = s.split(" "); return [un(c).id, s]; }, traits = (A, B, par) => liens.filter(l => l.sorte === "relie").flatMap(l => [[0, 1], [1, 0]].filter(([i, j]) => lignee(A).includes(l.bouts[i].id) && lignee(B).includes(l.bouts[j].id) && (!par || [l.nom, l.bouts[j].role].some(x => k(x) === k(par)))).map(([i, j]) => ({ l, i, j })));
    const voisins = (o, { l, i, j }) => noues.filter(n => n.l === l && n.o[i] === o).map(n => n.o[j]), combien = b => (b.mult || "?") + " " + nom(b.id);
    const losange = l => l.bouts.find(b => b.tout), decor = l => losange(l) ? " (losange " + (losange(l).tout === "compo" ? "plein" : "creux") + ", côté " + nom(losange(l).id) + ")" : l.va[0] !== l.va[1] ? " (sens unique, vers " + nom(l.bouts[l.va[0] ? 1 : 0].id) + ")" : "";
    const suivants = x => liens.filter(l => l.sorte === "relie" && !losange(l)).flatMap(l => [0, 1].filter(i => l.bouts[i].id === x && l.va[i]).map(i => l.bouts[1 - i].id));
    const cibles = (n, quoi) => liens.filter(l => l.sorte === "depend" && l.de === n && (!quoi || quoi.test(k(l.stereo || "")))).map(l => l.vers), contient = e => elements.filter(x => x.dans === e).flatMap(x => [x, ...contient(x)]);
    const reponse = f => {
      if (f.lit || f.appelle || f.change) { const [c, x] = (f.lit || f.appelle || f.change).split("."), m = membre(un(c).id, x, !!f.appelle); return !m ? "⛔ " + nom(un(c).id) + (f.appelle ? " ne sait pas faire « " : " n'a pas de « ") + x + " »" : acces(m, f.de) ? "⛔ " + acces(m, f.de) : f.change && m.derive ? "⛔ « " + x + " » se calcule, il ne s'écrit pas" : f.change && m.props.includes("readonly") ? "⛔ « " + x + " » ne change plus" : "✓"; }
      if (f.a) { const [c, x] = f.a.split("."), m = membre(un(c).id, x); return !m ? "⛔ " + nom(un(c).id) + " n'a pas de « " + x + " »" : "✓" + (m.chez === un(c).id ? "" : " hérité de " + nom(m.chez)); }
      if (f.cree) { const e = un(f.cree); return /abstract|interface/.test(e.genre) || e.stereos.some(s => /abstract|interface/i.test(s)) ? "⛔ " + (/interface/.test(e.genre) ? "une interface n'est qu'une promesse" : e.nom + " est abstraite") : "✓"; }
      if (f.types) return un(f.types).membres.map(m => m.nom + (m.op ? "()" : "") + " : " + (m.type || "?")).sort().join(", ") || "⛔ rien dedans";
      if (f.combien) { const [A, B] = f.combien.map(x => un(x).id), t = traits(A, B, f.par)[0]; return !t ? "⛔ aucun trait entre " + nom(A) + " et " + nom(B) : t.l.bouts[t.j].mult.replace(/^1\.\.1$/, "1").replace(/^\*$/, "0..*") || "⛔ le trait est nu"; }
      if (f.nature) { const { stereos: s } = un(f.nature); return s.length ? s.map(x => "«" + x + "»").join(" ") : "⛔ le plan n'en dit rien"; }
      if (f.est) { const [A, B] = f.est.map(x => un(x).id); return !lignee(A).includes(B) ? "⛔ rien ne le dit" : liens.some(l => l.sorte === "realise" && l.vers === B && lignee(A).includes(l.de)) ? "✓ (il l'a promis)" : "✓"; }
      if (f.relie) {
        const [[A, a], [B, b]] = f.relie.map(occurrence), t = traits(A, B, f.par)[0]; if (!t) return "⛔ aucun trait entre " + nom(A) + " et " + nom(B);
        for (const [o, x] of [[a, t], [b, { l: t.l, i: t.j, j: t.i }]]) if (voisins(o, x).length >= x.l.bouts[x.j].bornes[1]) return "⛔ pas plus de " + combien(x.l.bouts[x.j]) + " par " + nom(x.l.bouts[x.i].id);
        const o = []; o[t.i] = a; o[t.j] = b; noues.push({ l: t.l, o }); return "✓" + decor(t.l);
      }
      if (f.sans) { const [A, a] = occurrence(f.sans[0]), B = un(f.sans[1]).id, t = traits(A, B, f.par)[0]; if (!t) return "⛔ aucun trait entre " + nom(A) + " et " + nom(B); const v = voisins(a, t).length, { bornes: [mini] } = t.l.bouts[t.j]; return v < mini ? "⛔ il faut " + combien(t.l.bouts[t.j]) + " par " + nom(A) : "✓"; }
      if (f.detruit) { const morts = [], tuer = o => { if (morts.includes(o)) return; morts.push(o); noues.forEach(n => [0, 1].forEach(i => { if (n.l.bouts[i].tout === "compo" && n.o[i] === o) tuer(n.o[1 - i]); })); }; tuer(f.detruit); morts.forEach(o => detruits.add(o)); const reste = noues.filter(n => n.o.includes(f.detruit)).flatMap(n => n.o).filter(o => !morts.includes(o)); return (morts.length > 1 ? "disparaît avec : " + morts.slice(1).join(", ") : "disparaît seul") + (reste.length ? " ; reste : " + reste.join(", ") : ""); }
      if (f.couple) { const ici = f.couple.map(x => un(x).id), c = liens.find(l => l.sorte === "porte" && ici.every(x => l.vers.includes(x))), m = c && membre(c.de, f.garde); return !traits(...ici).length ? "⛔ aucun trait entre " + ici.map(nom).join(" et ") : !c ? "⛔ ce couple n'a nulle part où l'écrire" : m ? "✓ dans " + nom(c.de) : "⛔ " + nom(c.de) + " n'a pas de « " + f.garde + " »"; }
      if (f.va) { const [A, B] = f.va.map(x => un(x).id), t = traits(A, B)[0]; return !t ? "⛔ aucun trait entre " + nom(A) + " et " + nom(B) : t.l.va[t.i] ? "✓" : "⛔ la flèche va dans l'autre sens"; }
      if (f.mene) { const [A, a] = occurrence(f.mene[0]), B = un(f.mene[1]).id; let vus = [a], front = [a], n = 0; const arrives = new Set(); while (front.length && !arrives.size && n++ < 9) { front = [...new Set(front.flatMap(o => noues.filter(x => x.o.includes(o)).map(x => x.o[x.o[0] === o ? 1 : 0])))].filter(o => !vus.includes(o)); vus.push(...front); front.filter(o => un(o.split(" ")[0]).id === B).forEach(o => arrives.add(o)); front = front.filter(o => !arrives.has(o)); } return arrives.size === 1 ? "✓ " + [...arrives][0] : arrives.size ? "⛔ " + arrives.size + " réponses : on ne sait pas laquelle" : "⛔ le chemin est coupé"; }
      if (f.acteur) { if (un(f.acteur).genre !== "actor") return "⛔ " + nom(un(f.acteur).id) + " n'est pas déclaré comme acteur"; const l = lignee(un(f.acteur).id), c = liens.filter(x => x.sorte === "relie" && !losange(x) && x.bouts.some(b => l.includes(b.id))).map(x => x.bouts.find(b => !l.includes(b.id)).id); return c.length ? [...new Set(c)].map(nom).join(" · ") : "⛔ rien du tout"; }
      if (f.lance) { const vrais = (f.vrai || []).map(k), fait = [], faire = x => { if (fait.includes(x)) return; fait.push(x); cibles(x, /^includ/).forEach(faire); liens.filter(l => l.sorte === "depend" && /^extend/.test(k(l.stereo || "")) && l.vers === x && (!l.si || vrais.includes(k(l.si)))).forEach(l => faire(l.de)); }; faire(un(f.lance).id); return fait.map(nom).join(" + "); }
      if (f.voit) { if (liens.some(l => l.sorte === "depend" && !l.stereo)) return "⛔ une flèche ne dit ni import, ni access"; const [A, B] = f.voit.map(x => un(x).id), vus = [], suivre = (x, premier) => liens.filter(l => l.sorte === "depend" && l.de === x && (premier || k(l.stereo || "") === "import")).forEach(l => { if (!vus.includes(l.vers)) { vus.push(l.vers); suivre(l.vers); } }); suivre(A, true); return vus.includes(B) ? "✓" : "⛔ " + nom(B) + " lui est invisible"; }
      if (f.boucle) { for (const { id } of elements) { const file = [[id]]; while (file.length) { const c = file.shift(); for (const v of cibles(c[c.length - 1])) { if (v === id) return "⛔ " + [...c, id].map(nom).join(" → "); if (!c.includes(v)) file.push([...c, v]); } } } return "✓ aucune boucle"; }
      if (f.tourne) { const manque = [], vus = [], voir = x => { if (vus.includes(x)) return; vus.push(x); for (const i of cibles(x)) { const qui = liens.filter(l => l.sorte === "relie" && !losange(l) && l.va[0] && l.va[1] && l.bouts.some(b => b.id === i) || l.sorte === "realise" && l.vers === i).map(l => l.sorte === "realise" ? l.de : l.bouts.find(b => b.id !== i).id); if (trouve(i).genre === "interface" && !qui.length) manque.push(nom(i)); (trouve(i).genre === "interface" ? qui : [i]).forEach(voir); } }; voir(un(f.tourne).id); return manque.length ? "⛔ personne ne fournit " + [...new Set(manque)].join(", ") : "✓ avec " + (vus.slice(1).map(nom).join(", ") || "personne d'autre"); }
      if (f.entre) { const p = un(f.entre), vus = [p.id], rangs = []; let front = [p.id]; while ((front = [...new Set(front.flatMap(suivants))].filter(y => !vus.includes(y))).length) { vus.push(...front); rangs.push(front.map(nom).sort().join(" + ")); } return rangs.join(" → ") || "⛔ le port ne mène nulle part"; }
      if (f.ou) { const e = un(f.ou), l = []; for (let x = e.dans || trouve(cibles(e.id, /^deploy/)[0] || ""); x; x = x.dans) l.push(x.nom); return l.length ? l.join(", dans ") : "⛔ nulle part"; }
      if (f.parle) { const [A, B] = f.parle.map(x => un(x)), monte = e => { const l = []; for (let x = e; x; x = x.dans) l.push(x.id); return l; }, fin = [B, ...contient(B)].map(x => x.id).concat(monte(B)), q = [[monte(A), []]], vus = new Set(monte(A)); while (q.length) { const [ici, dit] = q.shift(); if (ici.some(x => fin.includes(x)) && dit.length) return dit.join(", puis "); for (const l of liens.filter(l => l.sorte === "relie" && !losange(l))) { const i = l.bouts.findIndex((b, i) => ici.includes(b.id) && l.va[i]); if (i < 0) continue; const v = l.bouts[1 - i].id; if (!vus.has(v)) { vus.add(v); q.push([[...monte(trouve(v)), ...contient(trouve(v)).map(x => x.id)], [...dit, l.nom || "?"]]); } } } return "⛔ aucun chemin"; }
      mal(f.dit, "je ne sais pas répondre à cela.");
    };
    /* Un plan d'objets se vérifie tout seul : chaque objet, puis chaque lien, contre les classes. */
    const photo = () => {
      const objets = elements.filter(e => e.genre === "object").map(e => { const [n, c] = e.nom.split(":").map(x => x.trim()); return { ...e, court: n || e.id, classe: trouve(c || "") }; }), lignes = [];
      for (const o of objets) {
        const faux = !o.classe ? "aucune classe de ce nom" : (o.membres.find(m => !membre(o.classe.id, m.nom)) || {}).nom, t = o.classe ? elements.filter(e => e !== o.classe && /class/.test(e.genre)).flatMap(c => traits(o.classe.id, c.id)).filter((x, i, a) => a.findIndex(y => y.l === x.l && y.i === x.i) === i) : [];
        const nb = x => liens.filter(l => l.sorte === "relie" && l.bouts.some(b => b.id === o.id)).filter(l => { const v = objets.find(y => y.id === l.bouts.find(b => b.id !== o.id).id); return v && v.classe && lignee(v.classe.id).includes(x.l.bouts[x.j].id); }).length, pas = t.find(x => { const n = nb(x), [a, b] = x.l.bouts[x.j].bornes; return n < a || n > b; });
        const seul = o.classe && liens.filter(l => l.sorte === "relie" && l.bouts.some(b => b.id === o.id)).map(l => objets.find(y => y.id === l.bouts.find(b => b.id !== o.id).id)).find(v => v && v.classe && !traits(o.classe.id, v.classe.id).length);
        lignes.push([o.nom, faux ? "⛔ " + (o.classe ? "sa classe n'a pas de « " + faux + " »" : faux) : liens.some(l => l.sorte === "relie" && l.bouts.some(b => b.id === o.id) && l.bouts.some(b => b.mult)) ? "⛔ un lien ne porte pas de chiffre" : liens.some(l => l.sorte === "relie" && l.bouts.some(b => b.id === o.id) && decor(l)) ? "⛔ entre deux objets, un trait tout simple" : seul ? "⛔ aucun trait entre " + o.classe.nom + " et " + seul.classe.nom : pas ? "⛔ " + nb(pas) + " lien" + (nb(pas) > 1 ? "s" : "") + ", et le plan dit " + combien(pas.l.bouts[pas.j]) : ["✓", o.membres.map(m => m.nom + " = " + m.valeur).sort().join(", ")].join(" ").trim()]);
      }
      return lignes;
    };
    return { colonnes: ["la question", "le plan répond"], lignes: file.flatMap(f => f.verifie ? photo() : [[f.dit, reponse(f)]]) };
  }

  /* ---- Ce que le système fait. D'abord les activités : un jeton part de « start », et suit les flèches. ---- */
  const vraie = (c, vrais) => vrais.includes(k(c).replace(/\s*\?$/, ""));
  function activite(texte) {
    const L = utiles(texte).flatMap(l => { const m = l.match(/^(\|[^|]+\|)\s*(.+)$/); return m ? [m[1], m[2]] : [l]; }); let i = 0, couloir = ""; if (!L.some(l => /^start$/i.test(l))) mal(L[0] || "", "sans « start », rien ne part.");
    const bloc = fins => {
      const suite = [];
      while (i < L.length) {
        const l = L[i]; let m; if (fins.some(f => f.test(l))) return suite; i++;
        if (m = l.match(/^\|\s*(?:#\w+\|)?([^|]+?)\s*\|$/)) couloir = m[1];
        else if (/^start$/i.test(l)) suite.push({ t: "depart" }); else if (/^(stop|end)$/i.test(l)) suite.push({ t: k(l) });
        else if (l[0] === ":") { let dit = l; while (!/[;|<>\]}]$/.test(dit)) { if (i >= L.length) mal(l, "il manque le point-virgule."); dit += " " + L[i++]; } suite.push({ t: "action", dit: dit.slice(1, -1).trim(), couloir }); }
        else if (m = l.match(/^if\s*\((.+)\)\s*then\s*(?:\((.*)\))?$/i)) { const n = { t: "si", choix: [{ si: m[1], corps: null }], sinon: null }, F = [/^else\s*if\b/i, /^elseif\b/i, /^else\b/i, /^end ?if$/i]; n.choix[0].corps = bloc(F); while (m = (L[i] || "").match(/^else\s*if\s*\((.+)\)\s*then\s*(?:\((.*)\))?$/i)) { i++; n.choix.push({ si: m[1], corps: bloc(F) }); } if (/^else\b/i.test(L[i] || "")) { i++; n.sinon = bloc([F[3]]); } if (!/^end ?if$/i.test(L[i++] || "")) mal(l, "il manque « endif »."); suite.push(n); }
        else if (m = l.match(/^while\s*\((.+?)\)(?:\s*is\s*\(.*\))?$/i)) { const corps = bloc([/^end ?while\b/i]); if (i++ >= L.length) mal(l, "il manque « endwhile »."); suite.push({ t: "tant", si: m[1], corps }); }
        else if (/^fork$/i.test(l)) { const n = { t: "fourche", branches: [] }, F = [/^fork again$/i, /^end ?(fork|merge)$/i], ici = couloir; do { couloir = ici; n.branches.push(bloc(F)); } while (/^fork again$/i.test(L[i] || "") && ++i); if (!F[1].test(L[i] || "")) mal(l, "il manque « end fork »."); n.fusion = /merge/i.test(L[i++]); suite.push(n); }
        else mal(l, "je ne sais pas lire cette ligne.");
      }
      return suite;
    }, corps = bloc([]); if (i < L.length) mal(L[i], "cette ligne ne ferme rien.");
    return corps;
  }
  function jouerActivite(texte, f) {
    const vrais = f.joue.map(k), dit = []; let tours = 0;
    const jouer = (corps, ou) => { for (const n of corps) {
      if (n.t === "action") ou.push((n.couloir ? n.couloir + " : " : "") + n.dit); else if (n.t === "stop") { ou.push("■"); return "stop"; } else if (n.t === "end") { ou.push("⊗"); return "end"; }
      else if (n.t === "si") { const c = n.choix.find(c => vraie(c.si, vrais)), r = jouer(c ? c.corps : n.sinon || [], ou); if (r) return r; }
      else if (n.t === "tant") while (vraie(n.si, vrais) && tours++ < (f.tours || 1)) { const r = jouer(n.corps, ou); if (r) return r; }
      else if (n.t === "fourche") { const b = n.branches.map(b => { const o = []; return [jouer(b, o), o]; }); ou.push("[ " + b.map(([, o]) => o.join(", ")).sort().join(" ‖ ") + " ]"); if (b.some(([r]) => r === "stop")) { ou.push("■"); return "stop"; } if (!n.fusion && b.some(([r]) => r === "end")) { ou.push("⛔ la jonction attend quelqu'un qui ne viendra pas"); return "stop"; } }
    } };
    if (!jouer(activite(texte), dit)) dit.push("⛔ et puis plus rien : il manque la fin"); return dit.join(" → ");
  }

  /* Les séquences. Un appel ouvre une barre d'activation : ce qui part de là porte un point de plus. */
  function sequence(texte) {
    const L = utiles(texte), qui = {}, nom = x => { const n = dep(x); if (!qui[n]) qui[n] = { nom: n }; return n; }; let i = 0;
    const bloc = dedans => { const suite = []; while (i < L.length) {
      const l = L[i]; let m; if (dedans && /^(else|also|end)\b/i.test(l)) return suite; i++;
      if (m = !/^(alt|opt|loop|par|break|critical|group|else|also|end)$/i.test(l) && l.match(/^(create\s+)?(?:(?:participant|actor|boundary|control|entity|database|collections)\s+)?("[^"]+"|[\p{L}\d_]+)(?:\s+as\s+([\p{L}\d_]+))?(?:\s*<<.*>>)?$/iu)) { if (/^(activate|deactivate|destroy)$/i.test(m[2])) mal(l, "qui ?"); const n = m[3] || dep(m[2]); qui[n] = { nom: dep(m[2]) }; if (m[1]) { suite.push({ t: "nait", qui: n }); if (!new RegExp(">\\s*\"?" + n + "\"?\\s*(:|$)").test(L[i] || "")) mal(l, "juste après, il faut le message qui le crée."); } }
      else if (m = l.match(/^(activate|deactivate|destroy)\s+(\S+)$/i)) suite.push({ t: k(m[1]), qui: nom(m[2]) });
      else if (m = l.match(/^("[^"]+"|[\p{L}\d_]+)\s*(--?)(>>?)\s*("[^"]+"|[\p{L}\d_]+)\s*(?::\s*(.*))?$/u)) suite.push({ t: m[2] === "--" ? "retour" : m[3] === ">>" ? "file" : "appel", de: nom(m[1]), a: nom(m[4]), dit: (m[5] || "").trim() });
      else if (m = l.match(/^(alt|opt|loop|par|break|critical|group)(?:\s+(.*))?$/i)) { m[2] = m[2] || ""; const n = { t: k(m[1]), parts: [{ si: m[2].replace(/^\[(.*)\]$/, "$1"), corps: bloc(true) }] }; while (m = (L[i] || "").match(/^(?:else|also)\b\s*(.*)$/i)) { i++; n.parts.push({ si: m[1].replace(/^\[(.*)\]$/, "$1"), corps: bloc(true) }); } if (!/^end$/i.test(L[i++] || "")) mal(l, "il manque « end »."); suite.push(n); }
      else if (m = l.match(/^ref over\s+[^:]+:\s*(.*)$/i)) suite.push({ t: "ref", dit: m[1] });
      else mal(l, /^(loop|alt|opt|break)\(/i.test(l) ? "une espace avant la parenthèse : PlantUML y tient." : "je ne sais pas lire cette ligne.");
    } return suite; };
    return { corps: bloc(false), qui };
  }
  function jouerSequence(texte, f, classes) {
    const { corps, qui } = sequence(texte), vrais = (f.joue || f.vrai || []).map(k), lignes = [], pile = [], nes = new Set(), aNaitre = new Set(), tous = c => c.flatMap(n => n.parts ? n.parts.flatMap(p => tous(p.corps)) : [n]); tous(corps).filter(n => n.t === "nait").forEach(n => aNaitre.add(n.qui)); let premiers = 0;
    const S = classes && structure(classes), manque = (n, dit, de) => { const c = S && S.trouve(qui[n].nom.split(":").pop().trim()), op = dit.match(/^([\p{L}\d_]+)\s*\(/u); if (!c || !op) return ""; const m = c.membres.find(m => m.op && k(m.nom) === k(op[1])); return !m ? c.nom + " ne sait pas faire « " + op[1] + " »" : m.vis === "-" && n !== de ? "« " + op[1] + " » est privé" : ""; };
    const envoyer = (n, lettre) => {
      if (n.t === "retour") { while (pile.length && pile[pile.length - 1].a !== n.de) pile.pop(); if (pile.length) pile.pop(); lignes.push(["", qui[n.de].nom + " ⇠ " + qui[n.a].nom, n.dit, "réponse"]); return; }
      const cree = /create/i.test(n.dit); if (aNaitre.has(n.a) && !nes.has(n.a) && !cree) return lignes.push(["", "", n.dit, "⛔ " + qui[n.a].nom + " n'existe pas encore"]); if (qui[n.a].mort) return lignes.push(["", "", n.dit, "⛔ " + qui[n.a].nom + " n'existe plus"]); nes.add(n.a);
      while (pile.length && pile[pile.length - 1].a !== n.de) pile.pop(); const h = pile[pile.length - 1], no = h ? h.no + "." + (lettre && lettre !== "a" ? h.n : ++h.n) + (lettre || "") : String(lettre && lettre !== "a" ? premiers : ++premiers) + (lettre || "");
      lignes.push(Object.assign([no, qui[n.de].nom + " → " + qui[n.a].nom, n.dit, manque(n.a, n.dit, n.de) ? "⛔ " + manque(n.a, n.dit, n.de) : n.t === "file" ? "n'attend pas" : n.de === n.a ? "pour soi" : "attend"], { court: n.de + " → " + n.a })); if (n.t === "appel" && n.de !== n.a) pile.push({ a: n.a, no, n: 0 });
    };
    const jouer = (c, lettre) => { for (const n of c) {
      if (/^(retour|file|appel)$/.test(n.t)) envoyer(n, lettre); else if (n.t === "destroy") qui[n.qui].mort = true; else if (n.t === "ref") lignes.push(["", "", n.dit, "décrit ailleurs"]);
      else if (n.t === "alt") { const p = n.parts.find(p => vraie(p.si, vrais)) || n.parts.find((p, i) => i && /^(else|sinon|)$/.test(k(p.si))); if (p && jouer(p.corps)) return true; }
      else if (n.t === "opt") { if (vraie(n.parts[0].si, vrais) && jouer(n.parts[0].corps)) return true; } else if (n.t === "break") { if (vraie(n.parts[0].si, vrais)) { jouer(n.parts[0].corps); return true; } }
      else if (n.t === "loop") { const b = n.parts[0].si.match(/(\d+)\s*(?:,\s*(\d+|\*))?/), t = b ? Math.min(Math.max(f.tours === undefined ? +b[1] : f.tours, b[2] ? +b[1] : +b[1]), b[2] === "*" ? Infinity : +(b[2] || b[1])) : f.tours || 0; for (let i = 0; i < t; i++) if (jouer(n.parts[0].corps)) return true; }
      else if (n.t === "par") n.parts.forEach((p, i) => jouer(p.corps, "abcdef"[i])); else if (n.parts && jouer(n.parts[0].corps)) return true;
    } };
    jouer(corps); return lignes;
  }

  /* Les états. On sort du plus profond vers le plus large, on fait l'effet, on entre du plus large vers le plus profond. */
  function etats(texte) {
    const E = {}, T = [], pile = [], nom = n => { n = dep(n); if (!E[n]) E[n] = { nom: n, dans: null, region: 0, departs: [], internes: [], regions: 1 }; return E[n]; }, haut = () => pile[pile.length - 1];
    const ici = n => { const neuf = !E[dep(n)], e = nom(n); if (neuf && haut()) { e.dans = haut().nom; e.region = haut().regions - 1; } return e; }, racine = E[""] = { nom: "", departs: [], internes: [], regions: 1, dans: null };
    const libelle = s => { const m = (s || "").match(/^([^[/]*)(?:\[(.*?)\])?\s*(?:\/\s*(.*))?$/) || mal(s, "évènement [garde] / effet, dans cet ordre."); return { evt: m[1].trim(), garde: (m[2] || "").trim(), effet: (m[3] || "").trim() }; };
    for (const l of utiles(texte)) {
      let m; if (l === "}") { if (!pile.length) mal(l, "cette accolade ne ferme rien."); pile.pop(); } else if (/^(--|\|\|)$/.test(l)) { if (!haut()) mal(l, "ce trait-là coupe un état en régions : il se met dedans."); haut().regions++; }
      else if (m = l.match(/^state\s+("[^"]+"\s+as\s+)?([\p{L}\d_]+|"[^"]+")\s*(?:<<(\w+)>>)?\s*(\{)?$/iu)) { const e = ici(m[2]); if (m[1]) e.dit = dep(m[1].replace(/\s+as\s+$/, "")); if (m[3]) e.choix = k(m[3]); if (m[4]) pile.push(e); }
      else if (m = l.match(/^(\[\*\]|[\p{L}\d_]+)(\[H\*?\])?\s*-+(?:(?:up|down|left|right|u|d|l|r)-+)?>\s*(\[\*\]|[\p{L}\d_]+)(\[H\*?\])?\s*(?::\s*(.*))?$/iu)) {
        const d = haut() || racine; if (m[1] === "[*]") { if (d.departs[d.regions - 1]) mal(l, "deux départs au même endroit : un seul par région."); d.departs[d.regions - 1] = m[3]; ici(m[3]); } else { ici(m[1]); if (m[3] !== "[*]") ici(m[3]); T.push({ de: dep(m[1]), vers: m[3] === "[*]" ? "[*]" : dep(m[3]), hist: m[4] ? m[4].length === 4 ? "H*" : "H" : "", ...libelle(m[5]) }); }
      } else if (m = l.match(/^([\p{L}\d_]+)\s*:\s*(.*)$/u)) { const e = ici(m[1]), a = m[2].match(/^(entry|do|exit)\s*\/\s*(.*)$/i); if (a) e[k(a[1])] = a[2].trim(); else if (/\//.test(m[2])) e.internes.push(libelle(m[2])); }
      else mal(l, "je ne sais pas lire cette ligne.");
    }
    if (pile.length) mal("state " + haut().nom + " {", "il manque l'accolade qui le ferme."); if (!racine.departs.length) mal("[*]", "où commence-t-on ? Il manque « [*] --> »."); return { E, T };
  }
  function jouerEtats(texte, file) {
    const { E, T } = etats(texte), actifs = new Set(), garde = {}, faits = [], fait = x => { if (x) faits.push(x); }, chemin = n => { const l = []; for (let x = n; x; x = E[x].dans) l.unshift(x); return l; }, prof = n => chemin(n).length; let fini = false;
    const enfants = (n, r) => Object.values(E).filter(e => e.dans === (n || null) && e.nom && (r === undefined || e.region === r)).map(e => e.nom);
    const descendre = (n, hist) => { const e = E[n]; for (let r = 0; r < e.regions; r++) { const vieux = hist && (garde[n] || [])[r], but = vieux || e.departs[r]; if (!but || enfants(n, r).some(x => actifs.has(x))) continue; actifs.add(but); fait(E[but].entry); fait(E[but].do && "do " + E[but].do); descendre(but, hist === "H*" ? hist : ""); } };
    const entrer = (n, hist) => { for (const x of chemin(n)) if (!actifs.has(x)) { actifs.add(x); fait(E[x].entry); fait(E[x].do && "do " + E[x].do); } chemin(n).slice().reverse().forEach((x, i) => descendre(x, i ? "" : hist)); };
    const sortir = n => { const dessous = [...actifs].filter(x => chemin(x).includes(n)).sort((a, b) => prof(b) - prof(a)); dessous.forEach(x => { const p = E[x].dans; if (p) (garde[p] = garde[p] || [])[E[x].region] = x; }); dessous.forEach(x => { fait(E[x].exit); actifs.delete(x); }); };
    const franchir = (t, vrais) => {
      const vers = t.vers === "[*]" ? E[t.de].dans : t.vers, a = chemin(t.de), b = t.vers === "[*]" ? a.slice(0, -1) : chemin(t.vers); let c = 0; while (c < a.length - 1 && c < b.length - 1 && a[c] === b[c]) c++; if (a[c] === b[c] && c < a.length - 1 && t.de !== t.vers) c++;
      if (!E[t.de].choix) sortir(a[Math.min(c, a.length - 1)]); fait(t.effet);
      if (t.vers === "[*]") { if (!E[t.de].dans) { fini = true; } return; }
      if (E[t.vers].choix) { const s = T.filter(x => x.de === t.vers), bon = s.filter(x => vraie(x.garde, vrais)), x = bon[0] || s.find(x => /^(else|sinon)$/i.test(x.garde)); if (!x) { faits.push("⛔ coincé dans le losange"); return; } return franchir(x, vrais); }
      entrer(vers, t.hist);
    };
    const ouvertes = (n, evt, vrais) => { const s = T.filter(t => t.de === n && k(t.evt) === k(evt)), v = s.filter(t => t.garde && !/^(else|sinon)$/i.test(t.garde) && vraie(t.garde, vrais)); return v.length ? v : s.filter(t => !t.garde || !v.length && /^(else|sinon)$/i.test(t.garde)); };
    const feuilles = () => [...actifs].filter(x => !enfants(x).some(y => actifs.has(y))), automatique = vrais => { for (let n = 0; n < 9; n++) { const t = feuilles().flatMap(x => chemin(x).reverse()).flatMap(x => ouvertes(x, "", vrais))[0]; if (!t) return; franchir(t, vrais); } };
    const ligne = dit => { const f = feuilles().sort((a, b) => Object.keys(E).indexOf(a) - Object.keys(E).indexOf(b)); return [dit, fini ? "● fini" : f.map(x => E[x].dit || x).join(" + "), faits.splice(0).join(" ; ")]; };
    descendre("", ""); automatique([]); const lignes = [ligne("au départ")];
    for (const f of file) {
      const vrais = (f.vrai || []).map(k), dit = f.dit || f.arrive + (f.vrai ? " [" + f.vrai.join(", ") + "]" : ""); if (fini) { lignes.push([dit, "● fini", ""]); continue; } let bouge = false; const vus = new Set();
      for (const feuille of feuilles()) for (const x of chemin(feuille).reverse()) {
        if (!actifs.has(x) || vus.has(x)) continue; const i = E[x].internes.find(y => k(y.evt) === k(f.arrive) && (!y.garde || vraie(y.garde, vrais))), o = ouvertes(x, f.arrive, vrais); if (!i && !o.length) continue; chemin(x).forEach(y => vus.add(y)); bouge = true;
        if (i) { fait(i.effet); break; } if (o.length > 1) { lignes.push([dit, "⛔ deux flèches à la fois", ""]); bouge = null; break; } franchir(o[0], vrais); break;
      }
      if (bouge === null) continue; if (bouge && !fini) automatique(vrais); const l = ligne(dit); if (!bouge) l[2] = "rien ne bouge"; lignes.push(l);
    }
    return lignes;
  }

  /* Le temps. Des états posés sur un axe, et des durées à tenir. */
  function temps(texte, f) {
    const qui = {}, poses = [], C = []; let t = null;
    for (const l of utiles(texte)) {
      let m; if (m = l.match(/^(?:robust|concise)\s+("[^"]+"|[\p{L}\d_]+)(?:\s+as\s+([\p{L}\d_]+))?$/iu)) qui[m[2] || dep(m[1])] = dep(m[1]); else if (/^[\p{L}\d_]+\s+has\s+[\p{L}\d_]+(,[\p{L}\d_]+)*$/iu.test(l)) continue;
      else if (m = l.match(/^@(\d+(?:\.\d+)?)$/)) { if (t !== null && +m[1] < t) mal(l, "le temps ne recule pas."); t = +m[1]; }
      else if (m = l.match(/^([\p{L}\d_]+)\s+is\s+("[^"]+"|[\p{L}\d_]+)$/iu)) { if (!qui[m[1]]) mal(l, "qui est « " + m[1] + " » ?"); if (t === null) mal(l, "à quel moment ? Il manque « @ »."); poses.push([m[1], t, dep(m[2])]); }
      else if (m = l.match(/^([\p{L}\d_]+)@(\d+(?:\.\d+)?)\s*<->\s*@(\d+(?:\.\d+)?)\s*:\s*\{\s*(.*?)\s*\}$/u)) C.push([m[1], +m[2], +m[3], m[4], l]);
      else if (!/^[\p{L}\d_]+\s*-+>\s*[\p{L}\d_]+/u.test(l)) mal(l, "je ne sais pas lire cette ligne.");
    }
    if (f.contraintes) return C.map(([q, a, b, c, l]) => { const d = b - a, m = c.match(/^(?:(<=?)\s*)?(\d+(?:\.\d+)?)(?:\s*\.\.\s*(\d+(?:\.\d+)?))?\s*(.*)$/) || mal(l, "une durée s'écrit {7 jours}, {0..7 jours} ou {<= 7 jours}."), ok = m[1] === "<" ? d < +m[2] : m[1] ? d <= +m[2] : m[3] ? d >= +m[2] && d <= +m[3] : d === +m[2]; return [qui[q] + ", de " + a + " à " + b, "{" + c + "}", (ok ? "✓ " : "⛔ ") + d + (m[4] ? " " + m[4] : "")]; });
    return poses.map(([q, a, e], i) => { const s = poses.slice(i + 1).find(x => x[0] === q); return s ? [qui[q], e, "de " + a + " à " + s[1] + " : " + (s[1] - a)] : [qui[q], e, "à partir de " + a]; });
  }

  function passer(texte, { file, classes, sequence }) {
    if (sequence) return passer(sequence, { file, classes: texte }); const f = file[0];
    if (f.arrive !== undefined) { const lignes = [], neufs = [0, ...file.flatMap((x, i) => x.neuf ? [i + 1] : [])]; neufs.forEach((a, i) => jouerEtats(texte, file.slice(a, (neufs[i + 1] || file.length + 1) - 1)).forEach((l, j) => lignes.push(j || !a ? l : [file[a - 1].dit, ...l.slice(1)]))); return { colonnes: ["ce qui arrive", "où il en est", "ce qu'il fait"], lignes }; }
    if (f.contraintes || f.durees) return { colonnes: f.durees ? ["qui", f.contraintes ? "état, ou règle" : "état", "combien de temps"] : ["la durée", "la règle", ""], lignes: [...(f.durees ? temps(texte, {}) : []), ...(f.contraintes ? temps(texte, f) : [])] };
    if (f.messages) return { colonnes: ["n°", "qui parle", "le message", ""], lignes: jouerSequence(texte, f, classes) };
    if (f.joue) { const act = utiles(texte).some(l => /^(start|fork|:.*[;|])$/i.test(l)); return { colonnes: ["le cas", "ce qui se passe"], lignes: file.map(f => [f.dit, act ? jouerActivite(texte, f) : jouerSequence(texte, f, classes).filter(l => l[3] !== "réponse").map(l => /^⛔/.test(l[3]) ? l[3] : f.qui ? l.court.replace(" → ", l[3] === "n'attend pas" ? " ⇢ " : " → ") + " : " + l[2] : l[2]).join(f.qui ? " ; " : " → ") || "rien"]) }; }
    return questionner(texte, file);
  }
  function jouer(texte, entree, preuve) { try { const { colonnes, lignes } = passer(texte, preuve); return { colonnes, lignes, sortie: lignes.map(l => l.join(" | ")).join("\n"), arret: "" }; } catch (x) { if (!x.dit) throw x; return { lignes: [], erreur: x.dit, extrait: x.extrait }; } }
  const plat = texte => utiles(texte).map(l => l.toLowerCase().replace(/-(up|down|left|right|u|d|l|r)-/g, "--").replace(/\s+/g, "")).join("\n");
  return { structure, activite, sequence, etats, temps, passer, jouer, plat };
})();
if (typeof module !== "undefined") module.exports = Uml;

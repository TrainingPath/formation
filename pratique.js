/* La pratique des cours récents (Trello, Jira, Angular…), à partir de l'objet ECRITURE. Chaque exercice a une des sept formes :
     atelier     du code, dans un ou plusieurs fichiers, et l'écran qu'il dessine pour de vrai (atelier.js) ; la page s'en sert comme une personne ;
     tableau     un tableau à manipuler (tableau.js), ou une règle à construire quand il a des « essais » ;
     recherche   une recherche de Trello, comparée à celle du corrigé sur les mêmes cartes ;
     jql         une recherche de Jira (jql.js), comparée à celle du corrigé, sur deux jeux de tickets ;
     workflow    un workflow à écrire, un passage par ligne, dessiné à mesure ; des essais disent s'il laisse passer ce qu'il faut ;
     message     le message d'une règle d'automatisation, avec ses {{valeurs}}, montré tel que deux tickets différents l'enverraient ;
     rien        un texte à écrire : la page ne le note pas, elle aide à le relire.
   « vrai » est à part : ce qu'on refait dans le vrai outil, et que la page ne peut pas contrôler. Elle le dit. */
(function () {
  "use strict";
  if (typeof ECRITURE === "undefined" || !document.querySelector(".wrap")) return;
  const el = (nom, classe, contenu) => { const e = document.createElement(nom); if (classe) e.className = classe; if (contenu !== undefined) e.innerHTML = contenu; return e; };
  const net = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const lire = k => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }, garder = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* tant pis : rien n'est perdu à l'écran */ } };
  /* Au téléphone, le clavier met des guillemets et des apostrophes courbes : on les redresse avant de lire. */
  const droit = s => s.replace(/«\s*|\s*»|[“”„]/g, '"').replace(/[‘’]/g, "'");
  const bouton = (texte, classe, f) => { const b = el("button", classe, texte); b.type = "button"; b.addEventListener("click", f); return b; };

  ECRITURE.items.forEach(x => {
    const s = el("section", "card ecriture"), titre = el("h2", "", "✍️ " + x.title + ' <span class="niveau" title="Difficulté">' + "★".repeat(x.level) + "☆".repeat(3 - x.level) + "</span>"), exo = el("div", "exo"), verdict = el("div", "verdict"), aides = el("div");
    verdict.setAttribute("role", "status"); aides.setAttribute("role", "status");
    let essaye = false, prevenu = false;
    const controle = x.atelier || x.tableau || x.recherche || x.jql || x.workflow || x.message || x.maquette, noter = () => { s.classList.add("valide"); if (!titre.querySelector(".valide-note")) titre.insertBefore(el("span", "valide-note", "réussi ✅"), titre.lastChild); };
    if (controle) s.classList.add("controle");
    if (controle && lire("ecrpass-" + x.id)) noter();
    s.append(titre, exo); exo.append(el("div", "q", x.statement));
    if (typeof JQL !== "undefined") exo.querySelectorAll(".graphe-texte").forEach(JQL.graphe);

    /* Ce que la page a vérifié, point par point. Tout est vert : c'est gagné, et le parcours le sait. */
    function juger(points, avant = []) {
      const bons = points.filter(p => p[1]).length; essaye = true;
      verdict.replaceChildren(...avant, ...points.map(([dit, ok]) => el("p", "", (ok ? "✅ " : "❌ ") + dit)), el("p", "total" + (bons === points.length ? " ok" : ""), bons === points.length ? "Tout y est. Bravo !" : bons ? "Il reste " + (points.length - bons) + (points.length - bons > 1 ? " points." : " point.") : "Pas encore. Relis la consigne, ou prends un indice."));
      verdict.scrollIntoView({ block: "nearest" });
      if (bons < points.length) return;
      noter(); garder("ecrpass-" + x.id, "1"); const fin = s.querySelector(".reussite button"); if (fin) fin.click();
    }
    const boutons = el("div", "rangee"); let vue = "";

    if (x.atelier) {
      const A = Atelier.poser(x.atelier, { lire: () => lire("ecr-" + x.id), ecrire: v => garder("ecr-" + x.id, v) }), go = bouton("▶ Lancer et vérifier", "check", async () => {
        go.disabled = true; go.textContent = "⏳ Un instant…";
        try { juger((await A.lancer()).points); } catch (e) { juger([[e.message, false]]); }
        go.disabled = false; go.textContent = "▶ Lancer et vérifier";
      });
      exo.append(A.zone); vue = A.vue; boutons.append(go, bouton("↺ Recommencer", "check", () => { A.remettre(); verdict.replaceChildren(); }));
    } else if (x.maquette) {
      const M = Maquette.poser(x.maquette, { lire: () => lire("ecr-" + x.id), ecrire: v => garder("ecr-" + x.id, v) }); exo.append(M.zone);
      boutons.append(bouton("Vérifier", "check", () => juger(Maquette.essayer(x.maquette, M.texte()))), bouton("↺ Recommencer", "check", () => { M.remettre(); verdict.replaceChildren(); }));
    } else if (x.tableau) {
      const T = Tableau.poser(x.tableau), y = x.tableau; exo.append(T.zone);
      boutons.append(bouton("Vérifier", "check", () => y.essais ? T.regles().length ? juger(Tableau.eprouver(y, T.regles())) : juger([["La règle est complète : un déclencheur, et au moins une action", false]]) : juger(Tableau.juger(y.but, T.etat()))), bouton("↺ Repartir du début", "reveal", () => { T.remettre(); verdict.replaceChildren(); }));
    } else if (x.recherche || x.jql) {
      const champ = el("textarea", "requete"), t = x.recherche && Tableau.lire(x.recherche.depart, x.recherche.plus); champ.spellcheck = false; champ.autocapitalize = "off"; champ.setAttribute("autocorrect", "off"); champ.placeholder = x.jql ? "Ta requête JQL…" : "Ta recherche…"; champ.setAttribute("aria-label", champ.placeholder); champ.value = lire("ecr-" + x.id);
      champ.addEventListener("input", () => garder("ecr-" + x.id, champ.value));
      if (t) { const d = el("div", "tb-texte"); d.textContent = x.recherche.depart.replace(/\n# 🗄[\s\S]*/, ""); exo.append(d); Tableau.figure(d); }
      const table = l => { const d = el("div", "resultats"); d.append(el("p", "", "<strong>" + l.length + " résultat" + (l.length > 1 ? "s" : "") + "</strong>"), x.jql ? JQL.tableau(l) : el("table", "", l.map(c => "<tr><td>" + net(c.nom) + "</td><td>" + net((t.listes.find(y => y.cartes.includes(c)) || { nom: "archivée" }).nom.split(" / ").join(" · ")) + "</td></tr>").join(""))); return d; };
      const chercher = () => {
        if (!champ.value.trim()) return juger([["La recherche n'est pas vide", false]]);
        if (x.jql) { const r = JQL.comparer(droit(champ.value), x.solution, x.jql); return r.erreur ? juger([[r.erreur, false]]) : juger(r.points, [table(r.tickets)]); }
        try { const l = Tableau.chercher(t, droit(champ.value), x.recherche.moi), voulu = Tableau.chercher(t, x.solution, x.recherche.moi); juger([[x.recherche.dit, l.length === voulu.length && l.every((c, i) => (/sort:/.test(x.solution) ? voulu[i] === c : voulu.includes(c)))]], [table(l)]); }
        catch (e) { juger([[e.message, false]]); }
      };
      champ.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); chercher(); } });
      exo.append(champ); boutons.append(bouton("Chercher", "check", chercher));
    } else if (x.message) {
      const y = x.message, champ = el("textarea", "requete"), apercu = el("div", "resultats"), lots = y.tickets.map(k => JQL.tickets().find(t => t.cle === k)), ecrit = () => champ.value.replace(/[“”]/g, '"'); champ.spellcheck = false; champ.autocapitalize = "off"; champ.setAttribute("autocorrect", "off"); champ.rows = 4; champ.setAttribute("aria-label", "Ton message"); champ.value = lire("ecr-" + x.id);
      const montrer = () => apercu.replaceChildren(...lots.map(t => { const r = JQL.remplir(ecrit(), t), z = el("p"); z.append(el("small", "", "Pour " + t.cle + " : "), r.rendu || "…"); if (r.inconnues.length) z.append(el("small", "", " ⚠️ " + net(r.inconnues.join(", ")) + " : valeur inconnue, Jira n'écrirait rien.")); return z; }));
      champ.addEventListener("input", () => { garder("ecr-" + x.id, champ.value); montrer(); }); montrer(); exo.append(champ, apercu);
      boutons.append(bouton("Vérifier", "check", () => juger(y.but.map(([dit, vrai]) => [dit, !!champ.value.trim() && lots.every(t => vrai(JQL.remplir(ecrit(), t).rendu, t, ecrit()))]))));
    } else if (x.workflow) {
      const y = x.workflow, champ = el("textarea", "requete"), dessin = el("div"), lu = () => Tableau.workflow(champ.value, y.etats); champ.spellcheck = false; champ.autocapitalize = "off"; champ.setAttribute("autocorrect", "off"); champ.rows = 6; champ.setAttribute("aria-label", "Ton workflow, un passage par ligne"); champ.value = lire("ecr-" + x.id) || y.depart || "";
      const dessiner = () => { try { const d = el("div"); d.textContent = lu().texte(); dessin.replaceChildren(d); Tableau.figure(d); } catch (e) { dessin.replaceChildren(el("p", "note", e.message)); } };
      champ.addEventListener("input", () => { garder("ecr-" + x.id, champ.value); dessiner(); }); dessiner(); exo.append(champ, dessin);
      boutons.append(bouton("Vérifier", "check", () => { try { const w = lu(); juger(y.but.map(([dit, vrai]) => [dit, w.passages.length > 0 && !!vrai(w)])); } catch (e) { juger([[e.message, false]]); } }));
    } else {
      const champ = el("textarea"); champ.placeholder = x.aide || "Écris ta réponse ici…"; champ.setAttribute("aria-label", "Ta réponse"); champ.value = lire("ecr-" + x.id); champ.addEventListener("input", () => garder("ecr-" + x.id, champ.value));
      exo.append(el("p", "note", "Ce que tu écris est gardé dans ce navigateur. La page ne le note pas : elle t'aide à te relire."), champ);
    }

    let vus = 0; const indice = bouton("💡 Indice", "check", () => { aides.append(el("div", "indice", x.hints[vus++])); if (vus === x.hints.length) indice.disabled = true; });
    boutons.append(indice); exo.append(boutons, verdict, vue, aides);

    if (x.checklist) { const d = el("details", "relecture"); d.append(el("summary", "", "🔍 Relire mon travail avant la solution"), ...x.checklist.map(c => el("label", "", '<input type="checkbox"> <span>' + c + "</span>"))); exo.append(d); }
    const solution = el("div", "solution"), voir = bouton("👁 Voir la solution", "reveal", () => {
      const champ = exo.querySelector(":scope > textarea");
      if (controle && !essaye && !prevenu) { prevenu = true; aides.append(el("p", "conseil", "Essaie d'abord, même un seul geste : c'est en cherchant qu'on retient. Appuie encore une fois pour la voir.")); return; }
      if (champ && !champ.value.trim() && !prevenu && !controle) { prevenu = true; return; }                  // parcours.js vient de le dire
      voir.textContent = solution.classList.toggle("show") ? "🙈 Masquer la solution" : "👁 Voir la solution";
    });
    Object.entries(typeof x.solution === "string" ? { "": x.solution } : x.solution).forEach(([f, texte]) => { if (f) solution.append(el("p", "at-nom", f)); const code = el("pre", "pseudo"); code.textContent = texte.trim(); solution.append(code); }); if (x.maquette) solution.append(Maquette.dessiner(x.solution, x.maquette)); if (x.note) solution.append(el("p", "note", "💬 " + x.note));
    exo.append(voir, solution);

    if (x.vrai) { const v = el("div", "vrai-outil"); v.append(el("h3", "", "🧭 " + (ECRITURE.ou || "Dans le vrai " + (ECRITURE.outil || "outil"))), el("ol", "", x.vrai.etapes.map(e => "<li>" + e + "</li>").join("")), el("p", "", "<strong>Tu as réussi si :</strong> " + x.vrai.voir), el("p", "note", "La page ne voit pas ce que tu fais là-bas : ici, c'est toi qui vérifies.")); exo.append(v); }
    document.querySelector(".wrap").append(s);
  });
})();

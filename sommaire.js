/* Le sommaire d'un cours : où reprendre, les étoiles gagnées, un défi par semaine. Les textes de
   présentation restent dans la page ; ils se rangent sous « À propos de ce cours ». */
Carnet.pret(function () {
  "use strict";
  const cours = Carnet.SOMMAIRE[1], [icone, nom] = CATALOGUE[cours], B = Carnet.bilanCours(cours), wrap = document.querySelector(".wrap");
  const hero = wrap.querySelector(".hero"), cartes = [...wrap.querySelectorAll("#days a.daycard")], bandes = [...wrap.querySelectorAll("#days .weekband")];
  const el = (balise, classe, html) => { const e = document.createElement(balise); e.className = classe; e.innerHTML = html || ""; return e; };
  const de = c => +c.getAttribute("href").match(/(\d+)\.html/)[1], pluriel = (k, mot) => k + " " + mot + (k > 1 ? "s" : "");

  /* L'en-tête : le titre, une phrase, un bouton. */
  const actions = el("p", "etiquettes"), apropos = el("details", "a-propos", "<summary>À propos de ce cours : prérequis, conseils, vérifications</summary>");
  [...hero.children].forEach((x, i) => {
    if (x.tagName === "H1" || i === 1) return;
    if (x.id === "globalprog") { x.remove(); return; }
    const liens = [...x.querySelectorAll('a[style*="inline-block"]')];
    if (liens.length) { liens.forEach(a => { a.removeAttribute("style"); a.className = "etiquette"; actions.append(a); }); x.remove(); } else apropos.append(x);
  });
  for (let x; (x = hero.nextElementSibling) && x.id !== "days" && !x.matches(".weekband, .grid"); ) apropos.append(x);

  const suite = B.suivante || 1, carte = cartes[suite - 1], titre = carte.querySelector(".dtitle").textContent, unite = carte.querySelector(".dnum").textContent.split(" ")[0].toLowerCase();
  hero.append(el("p", "", '<a class="etiquette reprendre" href="' + carte.getAttribute("href") + '">' + (B.finies === B.total ? "Cours terminé : revoir la première " + unite : (B.entame ? "Continuer" : "Commencer") + " : " + unite + " " + suite + ", " + titre) + "</a>"));

  const chemin = Carnet.ligne(bandes.map((b, i) => [i + 1, b.textContent.replace(/\s*[—–-].*/, ""), () => b.scrollIntoView({ block: "start" })]), icone, "Les semaines du cours");
  chemin.avancer(B.finies / B.total);
  const suivi = el("section", "card suivi", "<p>" + B.finies + " " + unite + (B.finies > 1 ? "s" : "") + " sur " + B.total + ' · <span aria-label="étoiles">★</span> ' + B.etoiles + " sur " + 3 * B.total + "</p>");
  suivi.prepend(chemin.l);
  hero.after(suivi, actions, apropos);

  cartes.forEach((c, i) => {
    const l = B.L[i], s = c.querySelector(".dscore");
    s.textContent = l.fini ? "★★★".slice(0, l.etoiles) + "☆☆☆".slice(l.etoiles) : l.entamee ? "Commencée" : "";
    s.setAttribute("aria-label", l.fini ? pluriel(l.etoiles, "étoile") + " sur 3" : "");
    c.classList.toggle("completed", l.fini);
    if (i + 1 === suite && B.finies < B.total) { c.classList.add("conseillee"); s.textContent = "Conseillée maintenant"; c.append(el("span", "compagnon", icone)); }
  });

  /* Un défi par semaine : dix questions, un seul essai. */
  const defis = Carnet.lire("defis", {});
  bandes.forEach((b, i) => {
    const grille = b.nextElementSibling, L = [...grille.querySelectorAll("a.daycard")];
    if (L.length < 2) return;
    const [a, z] = [de(L[0]), de(L[L.length - 1])], fait = defis[cours + "/" + a + "-" + z];
    chemin.li[i].className = B.L.slice(a - 1, z).every(l => l.fini) ? "passee" : suite >= a && suite <= z ? "ici" : "";
    const d = el("a", "daycard defi" + (fait >= 80 ? " completed" : ""), '<div class="dnum">🏔️ Défi</div><div class="dtitle">' + b.textContent.replace(/\s*[—–-].*/, "") + ", en 10 questions</div>" +
      '<div class="dscore">' + (fait === undefined ? "80 % pour le réussir" : "Meilleur résultat : " + fait + " %") + "</div>");
    d.href = Carnet.BASE + "defi.html?" + new URLSearchParams({ cours, de: a, a: z, nom: b.textContent });
    grille.append(d);
  });
  document.documentElement.classList.remove("prepare");
});

/* Kubernetes, dans la page. kube-cluster.js est le cluster, kube-ctl.js est kubectl et son terminal ; ici, la leçon leur parle :
   des fichiers « *.yaml », et un fichier « terminal », des commandes jouées l'une après l'autre. Entre deux commandes, la page attend que le
   cluster se calme (sauf avant sleep, -w, rollout status et wait). Tout tourne dans un ouvrier, à part ; le temps est celui de la leçon.
     Atelier.poser({ depart: { "billetterie.yaml": "…", terminal: "kubectl apply -f billetterie.yaml" }, kube: { … }, buts: [["ce qu'on doit voir", e => …], …] }, garde)
     kube : { avant: "des commandes jouées en silence", caches: { "depart.yaml": "…" } (des fichiers que l'élève ne voit pas), maintenant: "2027-06-05T09:55+02:00",
              charge: { service: "billetterie", par: [[0, 20], [60, 300]] } (à partir de la seconde 60, 300 demandes par seconde), vue: false, sansConseil: true }
            { fiche: "reponses.yaml", montrer: r => "…" } : des réponses, sans cluster       { machine: "machine.yaml" } : une machine qui démarre (cloud-init)
     e, dans un but : e.pods("app=billetterie"), e.prets("app=billetterie"), e.objet("deployment", "billetterie"), await e.demander("http://billetterie/"),
     await e.visiter("/", "billets.exemple"), await e.attendre(30), await e.jouer("kubectl …"), await e.charger("billetterie", s => 50, 60), e.debrancher("quai-worker"),
     e.tape(/kubectl rollout undo/), e.sortie, e.code("billetterie.yaml"), e.lire("billetterie.yaml"), e.r (la fiche). */
var Kube = (function () {
  "use strict";
  const PAGE = typeof document === "object", ICI = PAGE ? document.currentScript.src.replace(/[^/]*$/, "") : "", LIMITE = 12000;

  /* ---------- l'ouvrier : une seule fonction, qui ne voit rien de la page ---------- */
  function OUVRIER(Y, C, K, G) {
    "use strict";
    const sauter = G.IMMEDIAT || (f => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); f(); }; c.port2.postMessage(0); }), souffler = () => new Promise(sauter);
    const sansNotes = t => (t || "").replace(/(^|\s)#.*$/gm, "$1").replace(/[ \t]+$/gm, ""), proche = (a, L, max = 2) => { let m = null, d = max + 1; for (const x of L) { const n = a.toLowerCase() === x.toLowerCase() ? 0 : K.distance(a.toLowerCase(), x.toLowerCase()); if (n < d && n < Math.max(2, x.length / 2)) { m = x; d = n; } } return m; }, liste = L => L.map(x => "« " + x + " »").join(", ").replace(/, (?=[^,]*$)/, " et ");

    /* ---------- les erreurs, dites en français sous le message d'origine ---------- */
    const YAMLS = [
      [/mapping values are not allowed/, "deux « : » se suivent sur la même ligne, ou la ligne est décalée de trop. Un texte qui contient « : » s'écrit entre guillemets."],
      [/did not find expected key/, "les clés d'un même objet commencent toutes à la même colonne. Compare les espaces, au début de cette ligne et de la précédente."],
      [/cannot start any token/, "une tabulation, ou un signe que YAML garde pour lui. On décale avec des espaces, jamais avec la touche Tab."],
      [/tab character/, "une tabulation : on décale avec des espaces."],
      [/could not find expected ':'/, "il manque « : », suivi d'une espace, après une clé."],
      [/did not find expected '-' indicator/, "dans une liste, chaque élément commence par un tiret, et tous les tirets sont à la même colonne."],
      [/unexpected end of stream/, "un guillemet s'ouvre et ne se ferme jamais."],
      [/did not find expected ',' or/, "il manque une virgule, ou une fermeture : } ou ]."],
      [/already (set|defined)/, "cette clé est écrite deux fois au même endroit."],
      [/alias|anchor/, "un texte qui commence par * ou par & s'écrit entre guillemets."]
    ];
    const sousType = (T, c) => { let t = T; for (const p of c.replace(/\[\d+\]/g, "[]").split(".").filter(Boolean)) { const k = p.replace(/\[\]$/, ""); t = ((C.TYPES[t] || {})[k] || "").replace(/^[[{]+/, ""); } return t; };
    /* Où ce champ existe-t-il ? Le chemin le plus court depuis le début de l'objet. */
    const ailleurs = (kind, cle) => { let file = [[kind, ""]]; const vus = new Set(); for (let n = 0; n < 7; n++) { const suite = []; for (const [t, c] of file) for (const [k, v] of Object.entries(C.TYPES[t] || {})) { if (!c && k === "status") continue; if (k === cle && c) return c; const u = v.replace(/^[[{]+/, ""); if (C.TYPES[u] && !vus.has(u)) { vus.add(u); suite.push([u, (c ? c + "." : "") + k + (v[0] === "[" ? "[]" : "")]); } } file = suite; } return null; };
    const valeurA = (o, c) => c.split(/\.|(?=\[)/).filter(Boolean).reduce((v, k) => v === undefined || v === null ? v : k[0] === "[" ? v[+k.slice(1, -1)] : v[k], o), parent = c => c.replace(/\.?[^.]*$/, ""), feuille = c => c.split(".").pop().replace(/\[\d+\]$/, ""), dire = c => c.replace(/\[(\d+)\]/g, (_, n) => "[" + n + "]");
    const ou = (d, c) => { const o = d.brut && valeurA(d.brut, parent(c)), l = o && typeof o === "object" && Y.ligne(o, feuille(c)); return (l ? "Ligne " + (l + (d.ligne || 0)) + " de « " + d.fichier + " » : " : d.fichier ? "Dans « " + d.fichier + " » : " : ""); };
    const VALIDES = [
      [/selector.*does not match template `labels`/, () => "les étiquettes de template.metadata.labels doivent contenir celles de selector.matchLabels : c'est ainsi que le Deployment reconnaît ses pods."],
      [/field is immutable/, c => "« " + c + " » ne se change plus après la création. Efface l'objet, puis applique le fichier."],
      [/must be less than or equal to (cpu|memory) limit/, () => "on ne peut pas réserver (requests) plus que le plafond (limits)."],
      [/lowercase RFC 1123/, () => "un nom s'écrit en minuscules, avec des chiffres et des tirets : pas de majuscule, d'accent, d'espace ni de tiret bas."],
      [/a valid label must be|name part must consist/, () => "une étiquette s'écrit sans espace ni accent, avec des lettres, des chiffres, des tirets ou des points."],
      [/^.*: Not found/, () => "ce nom de volume n'existe pas dans « volumes » : les deux « name » doivent être pareils."],
      [/Duplicate value/, () => "deux éléments portent le même nom."],
      [/Unsupported value: "[^"]*": supported values: (.*)$/, (c, m) => "« " + feuille(c) + " » n'accepte que : " + m[1].replace(/"/g, "") + "."],
      [/must be between 1 and 65535/, () => "un port va de 1 à 65535."],
      [/must specify a handler type/, () => "une sonde doit dire comment essayer : httpGet, tcpSocket ou exec."],
      [/greater than or equal to `minReplicas`/, () => "le maximum ne peut pas être plus petit que le minimum."],
      [/apiVersion must specify API group/, () => "scaleTargetRef a besoin de apiVersion: apps/v1."],
      [/Required value/, c => "il manque « " + feuille(c) + " »" + (parent(c) ? " dans « " + parent(c) + " »" : "") + "."]
    ];
    function aiderDefaut(d) {
      const e = d.e; if (d.absent) return "Le fichier « " + d.fichier + " » n'est pas dans cet exercice."; if (d.commande) return d.proches.length ? "Tu voulais sans doute « kubectl " + d.proches[0] + " »." : "kubectl ne connaît pas cette commande.";
      if (d.yaml) return "Ligne " + d.ligne + " de « " + d.fichier + " » : " + (YAMLS.find(([r]) => r.test(e.message)) || [0, "ce n'est pas du YAML bien écrit. Regarde cette ligne, et celle d'avant."])[1]; if (d.vide) return "« " + d.fichier + " » ne contient que du texte : il faut des lignes « clé: valeur »."; if (d.sans) return "Dans « " + d.fichier + " », ligne " + d.ligne + " : un objet commence par " + liste(d.sans) + ".";
      if (d.champs) return "« " + d.champs[0] + " » n'existe pas dans un fichier kustomization.yaml." + (x => x ? " Tu voulais sans doute « " + x + " »." : "")(proche(d.champs[0], ["resources", "namespace", "namePrefix", "nameSuffix", "labels", "images", "replicas", "patches", "configMapGenerator", "secretGenerator"]));
      if (d.kind !== undefined) { const s = C.SORTES[d.kind]; if (s) return "Ligne " + d.ligne + " de « " + d.fichier + " » : un " + d.kind + " s'écrit avec « apiVersion: " + s.api + " »."; const p = proche(d.kind, Object.keys(C.SORTES), 4); return "Ligne " + d.ligne + " de « " + d.fichier + " » : « " + d.kind + " » n'est pas une sorte d'objet." + (p ? " Tu voulais sans doute « " + p + " »." : ""); }
      if (e.inconnus) return e.inconnus.map(c => { const k = feuille(c), T = sousType(d.brut.kind, parent(c)) || d.brut.kind, F = Object.keys(C.TYPES[T] || {}), p = proche(k, F), a = p ? null : ailleurs(d.brut.kind, k); return ou(d, c) + "« " + k + " » n'existe pas " + (parent(c) ? "dans « " + dire(parent(c)) + " »" : "à cet endroit") + "." + (p ? " Tu voulais sans doute « " + p + " »." : a ? " Ce champ va dans « " + a.replace(/\[\]/g, "") + " » : vérifie les espaces au début de la ligne." : ""); }).join("\n");
      if (e.quantite !== undefined) return ou(d, e.chemin) + "« " + e.quantite + " » n'est pas une quantité. Pour le processeur : 250m ou 1. Pour la mémoire : 128Mi ou 1Gi.";
      if (e.chemin && /cannot unmarshal/.test(e.brut || e.message)) { const t = (e.brut || e.message).match(/unmarshal (\w+) into .* of type (\S+)/) || [], v = d.brut && valeurA(d.brut, e.chemin), n = dire(e.chemin); return ou(d, e.chemin) + (/string$/.test(t[2] || "") ? t[1] === "object" || t[1] === "array" ? "« " + n + " » attend un texte." : "« " + n + " » attend du texte" + (v !== undefined && typeof v !== "object" ? " : écris \"" + v + "\", avec des guillemets" : "") + "." : /int/.test(t[2] || "") ? "« " + n + " » attend un nombre entier, sans guillemets." : /bool/.test(t[2] || "") ? "« " + n + " » attend true ou false, sans guillemets." : /^\[\]/.test(t[2] || "") ? "« " + n + " » est une liste : chaque élément commence par un tiret." : "« " + n + " » attend des lignes « clé: valeur », décalées de deux espaces."); }
      if (e.erreurs) return e.erreurs.map(t => { const c = (t.match(/^([\w.[\]]+):/) || [])[1] || "", r = VALIDES.find(([x]) => x.test(t)); return r ? (d.fichier ? ou(d, c) : "") + r[1](c, t.match(r[0])) : ""; }).filter(Boolean).map(t => t[0].toUpperCase() + t.slice(1)).join("\n");
      return "";
    }
    const TEXTES = [
      [/unknown flag: (\S+)/, m => "L'option « " + m[1] + " » n'existe pas pour cette commande."],
      [/unknown shorthand flag: '(.)'/, m => "L'option « -" + m[1] + " » n'existe pas pour cette commande."],
      [/doesn't have a resource type "([^"]+)"/, m => { const p = proche(m[1], Object.values(C.SORTES).flatMap(s => [s.pluriel, s.seul]), 3); return "« " + m[1] + " » n'est pas une sorte d'objet." + (p ? " Tu voulais sans doute « " + p + " »." : ""); }],
      [/violates PodSecurity "(\w+)/, m => "Le namespace exige le niveau « " + m[1] + " » : le message dit, pour chaque conteneur, ce qu'il doit ajouter."],
      [/exceeded quota: (\S+), requested: (.*?), used: (.*?), limited: (\S+)/, m => "Le quota « " + m[1] + " » est atteint : il en reste trop peu pour ce que tu demandes."],
      [/must specify ((?:requests|limits)\.\w+)/, () => "Ce namespace a un quota : chaque conteneur doit dire ce qu'il réserve, dans « resources »."],
      [/User "([^"]+)" cannot (\w+) resource "([^"]+)"/, m => "« " + m[1].split(":").pop() + " » n'a pas le droit « " + m[2] + " » sur « " + m[3] + " » : il manque un Role, ou le RoleBinding qui le lui donne."],
      [/pods "([^"]+)" not found/, m => "Aucun pod ne s'appelle « " + m[1] + " » ici. Les pods d'un Deployment ont un nom à rallonge : « kubectl get pods » les donne."],
      [/namespaces "([^"]+)" not found/, m => "Le namespace « " + m[1] + " » n'existe pas encore : « kubectl create namespace " + m[1] + " »."],
      [/\(NotFound\).*?(\S+) "([^"]+)" not found/, m => "Il n'y a pas de « " + m[2] + " » parmi les " + m[1].split(".")[0] + " de ce namespace."],
      [/already exists/, () => "Cet objet existe déjà. « kubectl apply -f » sait le modifier, « kubectl create » non."],
      [/is waiting to start: (\S+)/, () => "Le conteneur n'a pas encore démarré, il n'a donc rien écrit. « kubectl describe pod » dit ce qui le retient."],
      [/previous terminated container/, () => "Ce conteneur n'a jamais redémarré : il n'a pas de journal précédent."],
      [/exceeded its progress deadline/, () => "La nouvelle version n'est pas prête après dix minutes. L'ancienne tourne toujours. « kubectl rollout undo » revient en arrière."],
      [/timed out waiting for the condition/, () => "Ce que tu attendais n'est pas arrivé à temps. « kubectl get pods » montre où ça coince."],
      [/couldn't find port via/, () => "Dis quel port ouvrir : --port=80 --target-port=8080."],
      [/unable to drain node/, () => "kubectl refuse de vider la machine sans ton accord : le message donne les options à ajouter."],
      [/bad address '([^']+)'/, m => "Personne ne porte le nom « " + m[1] + " » ici. Un Service se joint par son nom, et depuis un autre namespace par nom.namespace."],
      [/Connection refused/, () => "L'adresse existe, mais rien n'écoute derrière : aucun pod prêt, ou un mauvais port. « kubectl get endpointslices » le dit."],
      [/download timed out|curl: \(28\)/, () => "La demande part, et rien ne revient : une règle du réseau l'arrête, ou la machine est muette."],
      [/curl: \(6\)/, () => "Ce nom n'existe pas pour ton ordinateur. Depuis l'extérieur, on passe par l'adresse EXTERNAL-IP, ou par un port-forward."],
      [/curl: \(7\)/, () => "Rien n'écoute à cette adresse, sur ce port."],
      [/(\S+): command not found/, m => "« " + m[1].replace(/^bash: /, "") + " » n'est pas une commande de ce terminal. Il connaît kubectl, curl, et quelques commandes de base."],
      [/parsing jsonpath|unable to match a printer/, () => "Après -o, on écrit wide, yaml, json, name ou jsonpath='{…}'."]
    ];
    const aider = L => { const d = L.defauts.map(aiderDefaut).filter(Boolean); if (d.length) return [...new Set(d)].join("\n"); const t = L.sorties.filter(s => s.f === "erreur").map(s => s.t).join(""), r = TEXTES.find(([x]) => x.test(t)); return r ? r[1](t.match(r[0])) : ""; };

    /* ---------- les conseils : ce que Kubernetes accepte sans rien dire, et qui est sans doute une erreur ---------- */
    function conseiller(W) {
      const R = [], miens = k => W.trouver(k).filter(o => !/^(kube-system|local-path-storage)$/.test(o.metadata.namespace) && o.metadata.name !== "kubernetes"), P = miens("Pod").filter(p => !p.figurant && !p.metadata.deletionTimestamp);
      for (const s of miens("Service")) { const sel = s.spec.selector; if (!sel || s.spec.type === "ExternalName") continue; const ici = P.filter(p => p.metadata.namespace === s.metadata.namespace), V = ici.filter(p => W.porte(sel, p.metadata.labels)), texte = L => Object.entries(L || {}).map(([k, v]) => k + "=" + v).join(","); if (!V.length) { if (ici.length) R.push("Le Service « " + s.metadata.name + " » ne trouve aucun pod : il cherche " + texte(sel) + (ici.some(p => Object.keys(sel).some(k => k in (p.metadata.labels || {}))) ? ", et tes pods portent " + [...new Set(ici.map(p => texte(Object.fromEntries(Object.keys(sel).filter(k => k in (p.metadata.labels || {})).map(k => [k, p.metadata.labels[k]])))).filter(Boolean))].join(" ou ") : "") + "."); continue; }
        const p = V.find(q => W.pretPod(q)); if (p) for (const x of s.spec.ports || []) { const n = typeof x.targetPort === "number" ? x.targetPort : (p.spec.containers.flatMap(c => c.ports || []).find(y => y.name === x.targetPort) || {}).containerPort, v = W.VIES.get(p.metadata.uid), E = v ? [...new Set(v.C.flatMap(c => [...(c.ecoutes || new Map()).keys()]))] : []; if (E.length && !E.includes(n)) R.push("Le Service « " + s.metadata.name + " » frappe au port " + (n || "« " + x.targetPort + " »") + " (targetPort), mais l'application écoute sur " + E.join(" et ") + "."); } }
      for (const h of miens("HorizontalPodAutoscaler")) { const r = h.spec.scaleTargetRef, d = C.SORTES[r.kind] && W.trouver(r.kind, h.metadata.namespace, r.name); if (!d) R.push("« " + h.metadata.name + " » veut régler « " + r.name + " », qui n'existe pas."); else if (d.spec.template.spec.containers.some(c => !((c.resources || {}).requests || {}).cpu) && h.spec.metrics.some(m => m.resource && m.resource.name === "cpu" && m.resource.target.type === "Utilization")) R.push("« " + h.metadata.name + " » compte en pourcentage de ce que les pods réservent. Ajoute « requests: { cpu: … } » dans le Deployment, sinon il ne sait rien calculer."); }
      for (const r of miens("HTTPRoute")) for (const x of (r.status || {}).parents || []) { const b = x.conditions.find(c => c.status === "False"); if (b && b.reason === "BackendNotFound") R.push("La route « " + r.metadata.name + " » mène à un Service qui n'existe pas."); } for (const g of miens("Gateway")) if (!W.trouver("GatewayClass", "", g.spec.gatewayClassName)) R.push("La porte « " + g.metadata.name + " » demande la classe « " + g.spec.gatewayClassName + " », que personne n'installe ici. Dans la page : cloud-provider-kind.");
      const mal = P.filter(p => !/Succeeded/.test(p.status.phase) && !W.pretPod(p)), M = {}; for (const p of mal) { const e = K.etatPod(p).r; (M[e] = M[e] || []).push(p); } for (const e in M) { const p = M[e][0], ns = p.metadata.namespace === "default" ? "" : " -n " + p.metadata.namespace; R.push((M[e].length > 1 ? M[e].length + " pods ne sont pas prêts" : "Le pod « " + p.metadata.name + " » n'est pas prêt") + " (" + e + "). Pour savoir pourquoi : kubectl " + (/^(Error|CrashLoopBackOff)$/.test(e) ? "logs " : "describe pod ") + p.metadata.name + ns); }
      return R;
    }

    /* ---------- le port, vu d'en haut : les machines sont des quais, les pods des péniches ---------- */
    function regarder(W) {
      const P = W.trouver("Pod").filter(p => !p.figurant), vu = p => { const e = K.etatPod(p).r, v = W.VIES.get(p.metadata.uid); return { nom: p.metadata.name, ns: p.metadata.namespace, etat: e, sorte: p.metadata.deletionTimestamp ? "part" : W.pretPod(p) ? "pret" : /Succeeded/.test(p.status.phase) ? "fini" : /Running|ContainerCreating|PodInitializing|^Init:\d|Pending/.test(e) ? "lent" : "mal", version: ((p.spec.containers[0] || {}).image || "").split("/").pop(), tours: v ? v.C.reduce((a, c) => a + c.n, 0) : 0 }; };
      return { quais: W.machines().map(n => ({ nom: n.metadata.name, zone: n.metadata.labels["topology.kubernetes.io/zone"] || "", etat: n.perdue || n.debranchee ? "muette" : n.spec.unschedulable ? "fermée" : "", chef: "node-role.kubernetes.io/control-plane" in n.metadata.labels, pods: P.filter(p => p.spec.nodeName === n.metadata.name).map(vu) })), attente: P.filter(p => !p.spec.nodeName).map(vu) };
    }

    /* ---------- jouer un exercice ---------- */
    async function neuf({ F, x }) {
      if (x.fiche) return fiche(F, x); if (x.machine) return machine(F, x); const { terminal = "", ...fichiers } = F, W = C.Monde({ debut: x.maintenant || undefined, application: x.application, graine: x.graine, souffler, zones: x.zones !== false }), T = K.Terminal(W, { ...x.caches, ...fichiers }), M = { W, T, F, x, charges: [], lignes: [] };
      for (const l of x.avant ? await T.jouer(x.avant) : []) if (l.code) throw new Error("avant, « " + l.commande + " » : " + l.sorties.map(s => s.t).join("")); if (x.avant) await T.calmer();
      if (x.charge) { const par = x.charge.par; M.charges.push(M.charge = W.charger(x.charge.ns || "default", x.charge.service, s => par.filter(p => p[0] <= s).pop()[1])); } M.L = await T.jouer(terminal); await T.calmer(x.repos); M.lignes = M.L.flatMap(ecrire); if (M.charge) { const c = M.charge; M.lignes.push({ genre: "temps", texte: "Pendant ce temps : " + Math.round(c.servies + c.perdues) + " demandes, " + Math.round(c.servies) + " servies, " + Math.round(c.perdues) + " perdues." }); }
      if (!x.sansConseil && !M.lignes.some(l => l.genre === "erreur")) for (const t of conseiller(W)) M.lignes.push({ genre: "attention", texte: t }); return M;
    }
    /* Ce qu'une commande a dit. Les mots de l'erreur standard ne sont une erreur que si la commande a échoué. */
    function ecrire(L) {
      const R = [{ genre: "invite", texte: "$ " + L.commande, fichier: "terminal", ligne: L.ligne }]; for (const s of L.sorties) { const g = s.f !== "erreur" ? "dit" : L.code ? "erreur" : /^Warning/.test(s.t) ? "attention2" : "dit", d = R[R.length - 1]; if (d.genre === g) d.texte += s.t; else R.push({ genre: g, texte: s.t }); } for (const r of R.slice(1)) { r.texte = r.texte.replace(/\n$/, ""); if (r.genre === "attention2") r.genre = "dit"; }
      const S = R.filter((r, i) => !i || r.texte), e = [...S].reverse().find(r => r.genre === "erreur"); if (e) { const a = aider(L); if (a) e.aide = a; } else if (L.code) S.push({ genre: "temps", texte: "(la commande finit sur le code " + L.code + ")" }); return S;
    }
    function main(M) {
      const { W, T, F, x } = M, ns0 = () => T.ns, kind = k => (C.sorte(k) || {}).kind, sale = f => (...a) => { M.sali = true; return f(...a); }, simple = o => o && JSON.parse(JSON.stringify(o)), dans = ns => ({ metadata: { name: "visite", namespace: ns || ns0(), labels: {} }, spec: { nodeName: "quai-worker", containers: [] }, status: { podIP: "10.244.9.9", phase: "Running" } });
      const demander = async (url, o = {}) => { const de = o.de === undefined ? { ...dans(o.ns), metadata: { ...dans(o.ns).metadata, labels: o.etiquettes || {} } } : o.de; try { const r = await W.limite(W.demander({ de, url, methode: o.methode, entetes: Object.fromEntries(Object.entries(o.entetes || {}).map(([k, v]) => [k.toLowerCase(), v])) }), (o.delai || 5) * 1000); return { code: r.code, texte: r.texte }; } catch (e) { if (!e.type) throw e; return { code: 0, texte: "", erreur: e.type }; } };
      const e = { W, T, F, r: M.r, sortie: M.lignes.filter(l => l.genre !== "invite").map(l => l.texte).join("\n"), lignes: M.lignes, L: M.L, code: f => sansNotes(F[f]), lire: f => Y.documents(F[f] || "").map(d => Y.lire(d.texte)).filter(Boolean), tape: r => (M.L || []).some(l => r.test(l.commande) && !l.code), essaie: r => (M.L || []).some(l => r.test(l.commande)), dit: (c, r) => (M.L || []).some(l => c.test(l.commande) && r.test(l.sorties.map(s => s.t).join("")))
        , objet: (k, n, ns) => simple(W.trouver(kind(k), (C.sorte(k) || {}).global ? "" : ns || ns0(), n)), objets: (k, ns) => W.trouver(kind(k), ns === "*" ? undefined : ns || ns0()).map(simple), pods: (sel, ns) => W.trouver("Pod", ns === "*" ? undefined : ns || ns0()).filter(p => !p.figurant && !p.metadata.deletionTimestamp && (!sel || W.selecteur(sel)(p.metadata.labels))), prets: (sel, ns) => e.pods(sel, ns).filter(W.pretPod).length, pret: p => W.pretPod(p), etat: p => K.etatPod(p).r, images: (sel, ns) => [...new Set(e.pods(sel, ns).flatMap(p => p.spec.containers.map(c => c.image)))], servent: (s, ns) => { const S = W.trouver("Service", ns || ns0(), s); return S ? (S.vue || []).length : 0; }
        , demander: sale(demander), visiter: sale(async (chemin, hote, adresse) => { const a = adresse || [...W.trouver("Gateway").flatMap(g => (g.status.addresses || []).map(y => y.value)), ...W.trouver("Service").flatMap(s => ((s.status.loadBalancer || {}).ingress || []).map(i => i.ip))][0]; return a ? demander("http://" + a + chemin, { de: null, entetes: hote ? { Host: hote } : {} }) : { code: 0, texte: "", erreur: "aucune adresse" }; })
        , attendre: sale(s => W.dormir(s * 1000)), jouer: sale(async t => { return T.jouer(t); }), effacer: sale((k, n, ns) => { const o = W.trouver(kind(k), ns || ns0(), n); if (!o) throw new Error("rien à effacer"); W.effacer(o); }), debrancher: sale(n => W.debrancher(n)), rebrancher: sale(n => W.rebrancher(n)), droit: (compte, verbe, quoi, ns) => { const [r, sous] = quoi.split("/"), S = C.sorte(r); return W.permis("system:serviceaccount:" + (ns || ns0()) + ":" + compte, verbe, S.groupe, S.pluriel + (sous ? "/" + sous : ""), S.global ? undefined : ns || ns0()); }
        , charger: sale(async (s, courbe, duree, ns) => { const c = W.charger(ns || ns0(), s, typeof courbe === "number" ? () => courbe : courbe); await W.dormir(duree * 1000); c.fini = true; return { servies: c.servies, perdues: c.perdues, minutes: c.minutes }; }) };
      return e;
    }
    const propre = l => ({ genre: l.genre, texte: l.texte, aide: l.aide, fichier: l.fichier, ligne: l.ligne }); let dernier = null;
    async function faire({ F, x, buts }) {
      const points = []; let M = null; const frais = async () => { if (!M || M.sali) M = await neuf({ F, x }); return M; };
      for (const [dit, source] of buts || []) { const but = (0, eval)("(" + source + ")"); let ok = false, raison = ""; const m = await frais(); try { const p = but(main(m)); ok = !!(m.W && p && p.then ? await m.W.mener(p) : await p); } catch (e) { raison = e.message || String(e); } points.push([dit + (raison ? " (" + raison + ")" : ""), ok, raison]); }
      dernier = await frais(); return { lignes: dernier.lignes.map(propre), points, vue: dernier.W && x.vue !== false ? regarder(dernier.W) : null, ...(x.brut ? { brut: dernier.L.map(l => ({ commande: l.commande, code: l.code, t: l.sorties.map(s => s.t).join("") })) } : {}) };
    }
    /* Une commande de plus, tapée sous la réponse : elle continue où l'on en était. */
    async function encore({ texte }) { const { T, W } = dernier, L = await T.jouer(texte); dernier.sali = true; await T.calmer(); return { lignes: L.flatMap(ecrire).map(propre), vue: dernier.x.vue !== false ? regarder(W) : null }; }

    /* ---------- une fiche : des réponses, en YAML, et ce qu'on en déduit ---------- */
    function lireFiche(F, f) { const R = []; let r = {}; try { r = Y.lire(F[f]) || {}; } catch (e) { if (e.name !== "YAML") throw e; R.push({ genre: "erreur", texte: e.message, aide: "Ligne " + e.vraie + " de « " + f + " » : " + (YAMLS.find(([x]) => x.test(e.message)) || [0, "ce n'est pas du YAML bien écrit."])[1] }); } if (typeof r !== "object" || Array.isArray(r)) { R.push({ genre: "erreur", texte: "Ce fichier ne contient pas de « clé: valeur ».", aide: "Écris chaque réponse après « : », avec une espace." }); r = {}; } return [r, R]; }
    function fiche(F, x) { const [r, R] = lireFiche(F, x.fiche); if (!R.length) { const t = x.montrer ? (0, eval)("(" + x.montrer + ")")(r) : Y.ecrire(r); R.push({ genre: "dit", texte: String(t).replace(/\n$/, "") }); } return { F, x, r, lignes: R, L: [] }; }
    function machine() { throw new Error("la machine n'est pas encore écrite"); }
    return { faire, encore };
  }

  const source = (KYAML, CHAMPS, CLUSTER, KUBECTL, REDIS) => "var OUTIL = ((Y, CH) => { const C = (" + CLUSTER + ")(Y, CH, (" + REDIS + ")()); return (" + OUVRIER + ")(Y, C, (" + KUBECTL + ")(Y, C), globalThis); })((" + KYAML + ")(), " + JSON.stringify(CHAMPS) + ");";
  if (!PAGE) return { source, LIMITE };

  const el = (nom, classe, texte) => { const e = document.createElement(nom); if (classe) e.className = classe; if (texte !== undefined) e.textContent = texte; return e; };
  const demande = (F, a, buts) => ({ quoi: "faire", F, x: { ...a.kube, montrer: a.kube.montrer && String(a.kube.montrer), application: window.BILLETTERIE }, buts: (buts || []).map(([t, f]) => [t, String(f)]) });
  /* Le dessin du port, sous le terminal. */
  const SIGNES = { pret: ["✔", "prête"], lent: ["…", "pas encore prête"], mal: ["✖", "en panne"], fini: ["⚑", "a fini"], part: ["↩", "s'en va"] };
  const peniche = p => { const b = el("li", "kb-peniche kb-" + p.sorte), [s, dit] = SIGNES[p.sorte]; const i = el("span", "kb-signe", s); i.setAttribute("aria-hidden", "true"); b.append(i, el("span", "kb-nom", (p.ns === "default" ? "" : p.ns + "/") + p.nom), el("span", "kb-etat", (p.sorte === "pret" ? dit : p.etat + ", " + dit) + " · " + p.version + (p.tours ? " · " + p.tours + " redémarrage" + (p.tours > 1 ? "s" : "") : ""))); return b; };
  function dessiner(d, boite) {
    const vieux = boite.querySelector(".kb-port"); if (vieux) vieux.remove(); if (!d.vue || !(d.vue.attente.length || d.vue.quais.some(q => q.pods.length || q.etat))) return; const f = el("figure", "kb-port"); f.append(el("figcaption", "", "Le port, à la fin : chaque machine est un quai, chaque pod une péniche."));
    const quai = (titre, sous, pods, classe) => { const q = el("section", "kb-quai " + (classe || "")), t = el("p", "kb-titre", titre); if (sous) t.append(" ", el("span", "kb-zone", sous)); q.append(t); if (pods.length) { const u = el("ul"); pods.forEach(p => u.append(peniche(p))); q.append(u); } else q.append(el("p", "kb-vide", "personne")); return q; }, g = el("div", "kb-quais");
    for (const q of d.vue.quais) if (!q.chef || q.pods.length || q.etat) g.append(quai(q.nom, [q.zone, q.etat].filter(Boolean).join(", "), q.pods, q.etat === "muette" ? "kb-muette" : q.etat ? "kb-fermee" : "")); if (d.vue.attente.length) g.append(quai("au large", "aucun quai ne leur convient", d.vue.attente, "kb-large")); f.append(g); boite.append(f);
  }
  let terminal = null; const T = () => terminal || (terminal = Atelier.terminal({ ici: ICI, fichiers: ["kube-yaml", "kube-champs", "kube-cluster", "kube-ctl", "redis"], noms: { "kube-yaml": "KYAML", "kube-champs": "CHAMPS", "kube-cluster": "CLUSTER", "kube-ctl": "KUBECTL" }, source, limite: LIMITE, demande, titre: "Le terminal", classe: "kb-terminal", attente: "Le cluster démarre…", rien: "(rien à montrer : aucune commande)", boucle: "Une commande ne finit jamais.", invites: [["terminal", "$", "essaie une autre commande, puis Entrée"]], apres: dessiner }));
  return { cadre: (...a) => T().cadre(...a), essayer: (...a) => T().essayer(...a), eprouver: (...a) => T().eprouver(...a), source };
})();
if (typeof module === "object" && module.exports) module.exports = Kube;

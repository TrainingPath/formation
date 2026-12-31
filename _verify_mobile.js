#!/usr/bin/env node
/* Le téléphone d'essai (telephone.js), dans les cours « Une application pour téléphone » et « Maquettes, ergonomie et accessibilité »,
   imite un navigateur : son réseau, sa position, sa mémoire, son service worker, son clavier. Ce contrôle pose les mêmes questions au vrai
   Chrome. Chaque solution est servie par un vrai petit serveur, le réseau se coupe pour de bon, les touches sont de vraies touches, et les
   mêmes buts doivent être atteints. Un but qui demande un vrai téléphone (répondre à une question, la feuille d'appel, le clavier qui monte)
   est compté à part. « Écouter la page » est comparé à l'arbre d'accessibilité de Chrome, et la file de Tab à la sienne.
   Usage : node _verify_mobile.js [cours-ergonomie] [NN…]
           node _verify_mobile.js --java      le code Java de la leçon 16, dans un vrai Spring, sur un vrai MySQL (root / root, ou MYSQL_MDP). Les
                                              bibliothèques sont celles que _verify_jeu.js garde pour le cours Spring : il passe d'abord. */
"use strict";
const fs = require("fs"), os = require("os"), http = require("http"), path = require("path"), vm = require("vm"), zlib = require("zlib"), cp = require("child_process");
const COURS = ["cours-mobile", "cours-ergonomie"], choisis = process.argv.slice(2).filter(a => /^\d+$/.test(a)), voulus = COURS.filter(c => !process.argv.some(a => COURS.includes(a)) || process.argv.includes(c)), dodo = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { html: "text/html; charset=utf-8", js: "text/javascript; charset=utf-8", css: "text/css", webmanifest: "application/manifest+json", png: "image/png" }, type = f => TYPES[f.split(".").pop()] || "application/octet-stream";
const scripts = (c, n) => [...fs.readFileSync(path.join(__dirname, c, "lecon" + n + ".html"), "utf8").matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const lire = (c, n) => { const w = vm.createContext({}); scripts(c, n).forEach(s => vm.runInContext(s, w)); return w; };

/* ---------- dans la page pilote : la même main que dans la leçon, sur une vraie page ---------- */
const PILOTE = `
/* Les buts hors de portée d'un Chrome sans fenêtre : l'installation proposée ou faite, le partage, et une minute entière à attendre. */
const SANS = { "cours-mobile/18-1": [1, 2, 3, 4, 5], "cours-mobile/27-1": [0, 2], "cours-mobile/14-1": [5] };
let P, C; const dodo = ms => new Promise(r => setTimeout(r, ms));
const dehors = (quoi, v) => new Promise(ok => { const n = ++dehors.n; dehors.en[n] = ok; versNode(JSON.stringify({ n, quoi, v })); }); dehors.n = 0; dehors.en = {};
const maintenant = () => P && P.heure ? new Date(Date.parse(P.heure) + performance.now() - P.depuis) : new Date();
async function api(u, o) { P.journal.push(o.method + " " + u); const r = await C.serveur.fetch(u, o); return { statut: r.status, entetes: [...r.headers], corps: await r.text() }; }
async function jouer(i, b, numero) {
  const x = ECRITURE.items[i], a = x.atelier, T = a.telephone === true ? {} : a.telephone, F = { ...a.depart, ...x.solution };
  P = { heure: T.maintenant || "", depuis: performance.now(), journal: [], annonces: [], demandes: 0, enRoute: 0, suivis: 0, reserves: [], etat: "aucun", attente: null };
  C = { vitesse: 1, lignes: [], erreurs: [], serveur: a.serveur ? Object.assign(Atelier.serveur(a.serveur), a.reglages, { maintenant }) : null, P: { set reseau(r) { P.attente = dehors("reseau", r); } } };
  C.calme = async () => {
    await P.attente; await dodo(20); for (let k = 0; k < 400 && P.enRoute > 0; k++) await dodo(20); await dehors("calme"); await dodo(20); const g = await navigator.serviceWorker.getRegistration("/"); P.etat = g && g.active ? g.active.state : "aucun"; P.enAttente = !!(g && g.waiting);
    P.reserves = await Promise.all((await caches.keys()).map(async n => [n, (await (await caches.open(n)).keys()).map(r => new URL(r.url).pathname)]));
  };
  const arrivee = f => new Promise(ok => f.addEventListener("load", ok, { once: true }));
  const prete = () => { C.W = C.f.contentWindow; try { if (T.oreille && C.W.document.body) Telephone.annoncer(C.W, t => P.annonces.push(t)); } catch (e) { /* une page d'erreur de Chrome ne se lit pas */ } };
  const ouvrir = async u => { if (C.f) C.f.remove(); await dodo(30); const f = C.f = document.createElement("iframe"); f.style.cssText = "width:" + (T.largeur || 360) + "px;border:0;height:" + (T.hauteur || 560) + "px"; const la = arrivee(f); f.src = u; document.body.append(f); await la; prete(); await C.calme(); };
  C.lancer = async () => { await ouvrir("/"); return true; };
  await ouvrir("/"); const nomme = e => !e || e === C.W.document.body ? "" : Telephone.lecture(C.W).nom(e) || e.tagName.toLowerCase();
  if (b === "arbre") { const L = Telephone.lecture(C.W, T.oreille), arbre = await dehors("arbre"), file = Telephone.arrets(C.W).map(nomme), vraie = []; for (let k = 0, premier = null; k < 80; k++) { await dehors("touche", "Tab"); const e = C.W.document.activeElement; if (!nomme(e) || e === premier) break; premier = premier || e; vraie.push(nomme(e)); } return { vu: [...L], fiches: L.fiches, arbre, file, vraie }; }
  const M = Atelier.main(C, F), clic = M.clic, m = () => JSON.parse(F["manifest.webmanifest"]);
  Object.assign(M, {
    clic: async c => { await P.attente; await clic(c); }, presser: b => M.bouton(b).click(), memoire: () => ({ ...C.W.localStorage }), journal: () => P.journal.slice(), demandes: () => Array(P.demandes).fill("position"), suivis: () => P.suivis,
    heure: h => { P.heure = h; P.depuis = performance.now(); }, gps: n => { P.attente = dehors("position", n ? null : T.position); }, position: async (a, b) => { await dehors("position", [a, b]); await dodo(100); await C.calme(); },
    reseau: async r => { await dehors("reseau", r); await C.calme(); }, recharger: async () => { const la = arrivee(C.f); try { C.W.location.reload(); } catch (e) { C.f.src = "/"; } await la; prete(); await C.calme(); },
    tab: async (n = 1, sens = 1) => { for (; n > 0; n--) await dehors("touche", sens < 0 ? "Maj+Tab" : "Tab"); await C.calme(); }, arriere: n => M.tab(n, -1), presse: async k => { await dehors("touche", k); await C.calme(); }, focus: () => nomme(C.W.document.activeElement), arrets: () => Telephone.arrets(C.W).map(nomme), anneau: () => Telephone.anneau(C.W),
    contraste: (c, trait) => Telephone.contraste(C.W, typeof c === "string" ? M.cible(c) : c, trait), ligne: c => Telephone.lettres(C.W, typeof c === "string" ? M.cible(c) : c), lu: () => Telephone.lecture(C.W, T.oreille), annonces: () => P.annonces.slice(), sombre: async oui => { await dehors("sombre", oui); await M.recharger(); },
    largeur: async (l, h) => { C.f.style.width = l + "px"; if (h) C.f.style.height = h + "px"; await dodo(60); }, texteAgrandi: async k => { C.W.document.documentElement.style.fontSize = k * 100 + "%"; await dodo(40); }, deborde: () => Math.max(0, C.W.document.documentElement.scrollWidth - C.f.clientWidth), rouvrir: () => ouvrir("/"),
    horsLigne: () => { try { return !C.W.location.host; } catch (e) { return true; } }, etatOuvrier: () => P.etat, enAttente: () => P.enAttente, reserves: () => P.reserves,
    taille: c => { const r = (typeof c === "string" ? M.cible(c) : c).getBoundingClientRect(); return { l: Math.round(r.width), h: Math.round(r.height), x: Math.round(r.left), y: Math.round(r.top), bas: Math.round((T.hauteur || 560) - r.bottom) }; }, style: (c, p) => C.W.getComputedStyle(typeof c === "string" ? M.cible(c) : c).getPropertyValue(p),
    installable: () => dehors("installable"), installer: async () => true, lancerIcone: () => ouvrir(m().start_url), autonome: () => m().display === "standalone", icone: () => m().short_name
  });
  if (SANS[numero] && SANS[numero].includes(b)) return { dit: a.buts[b][0], hors: "un vrai téléphone" }; let hors = ""; const e = new Proxy(M, { get: (o, k) => { if (k in o || typeof k === "symbol") return o[k]; hors = hors || k; throw new Error("hors de portée"); } });
  try { const ok = !!await a.buts[b][1](e); if (P.demandes && T.permission !== "accordée") hors = "la question du téléphone"; return { dit: a.buts[b][0], ok, hors }; } catch (err) { return { dit: a.buts[b][0], ok: false, hors, raison: err.message }; }
}`;
/* Avant les scripts de chaque page : l'horloge de l'exercice, et le compte des questions posées au GPS. */
const AVANT = `if (window !== top && location.host) {
  const Vraie = Date; window.Date = class Date extends Vraie { constructor(...a) { if (a.length) super(...a); else super(top.eval("maintenant()").getTime()); } static now() { return top.eval("maintenant()").getTime(); } };
  const G = Geolocation.prototype, P = () => top.eval("P"); for (const [n, c] of [["getCurrentPosition", "demandes"], ["watchPosition", "suivis"]]) { const v = G[n]; G[n] = function (ok, non, o) { P()[c]++; let la = c === "demandes"; if (la) P().enRoute++; const fini = f => x => { if (la) { la = false; P().enRoute--; } if (f) f(x); }; return v.call(this, fini(ok), fini(non), o); }; }
}`;

/* Une image unie, dont la taille est la vraie : Chrome la mesure avant de proposer l'installation. */
function png(l, h) {
  const bloc = (t, d) => { const k = Buffer.concat([Buffer.from(t), d]), b = Buffer.alloc(12 + d.length); b.writeUInt32BE(d.length); k.copy(b, 4); b.writeUInt32BE(zlib.crc32(k), 8 + d.length); return b; }, e = Buffer.alloc(13); e.writeUInt32BE(l, 0); e.writeUInt32BE(h, 4); e[8] = 8;
  return Buffer.concat([Buffer.from("89504e470d0a1a0a", "hex"), bloc("IHDR", e), bloc("IDAT", zlib.deflateSync(Buffer.alloc((l + 1) * h))), bloc("IEND", Buffer.alloc(0))]);
}

const ROLES = { button: "bouton", DisclosureTriangle: "bouton", link: "lien", heading: "titre de niveau", image: "image", img: "image", checkbox: "case à cocher", radio: "bouton radio", textbox: "champ de texte", searchbox: "champ de recherche", spinbutton: "champ de nombre", combobox: "liste déroulante", ComboBoxSelect: "liste déroulante", ComboBoxMenuButton: "liste déroulante", slider: "curseur" };
const compte = { joues: 0, hors: 0, noms: 0, arrets: 0 }, ko = [];

/* Les vraies touches, telles que Chrome les reçoit : nom, code, texte, touche Maj. */
const TOUCHES = { Tab: ["Tab", 9], "Maj+Tab": ["Tab", 9, "", 8], Enter: ["Enter", 13, "\r"], Espace: [" ", 32, " "], Escape: ["Escape", 27] };

async function eprouver(chrome, c, n, w, i, commun) {
  const x = w.ECRITURE.items[i], a = x.atelier, T = a.telephone === true ? {} : a.telephone, F = { ...commun, ...a.depart, ...x.solution }, ou = c + ", leçon " + n + ", « " + x.title + " »";
  let reseau = "bon", enVol = 0, repos = Date.now(), pilote = null; const parties = new Set();                    // parties de Chrome, pas encore revenues : le serveur ne les a peut-être pas encore vues
  const evaluer = async (s, e) => { const r = await chrome.demander("Runtime.evaluate", { expression: e, awaitPromise: true, returnByValue: true }, s); if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception || {}).description || r.exceptionDetails.text); return r.result.value; };
  const repondre = async (q, r) => {
    const u = new URL(q.url, "http://x"), rendre = (c, t, corps, plus = {}) => { r.writeHead(c, { "Content-Type": t, "Cache-Control": "no-store", ...plus }); r.end(corps); };
    if (u.pathname === "/__pilote") return rendre(200, TYPES.html, "<!DOCTYPE html><meta charset=utf-8><body>" + ["web", "telephone", "atelier"].map(f => "<script src=/__site/" + f + ".js></script>").join("") + scripts(c, n).map(s => "<script>" + s + "</script>").join("") + "<script>" + PILOTE + "</script>");
    if (/^\/(__site|leaflet)\//.test(u.pathname)) return rendre(200, type(u.pathname), fs.readFileSync(path.join(__dirname, u.pathname.replace("/__site", ""))));
    enVol++; let fini = false; const partir = () => { if (!fini) { fini = true; enVol--; repos = Date.now(); } }; r.on("close", partir); q.socket.on("close", partir);
    if (reseau === "coupé") return q.socket.destroy(); if (reseau === "lent") await dodo(9000);
    const nom = u.pathname === "/" ? "index.html" : u.pathname.slice(1), image = (T.images || {})[nom];
    if (u.pathname.startsWith("/api/")) { let corps = ""; for await (const m of q) corps += m; if (!pilote) return r.destroy(); const y = await evaluer(pilote, "api(" + JSON.stringify(u.pathname + u.search) + ", " + JSON.stringify({ method: q.method, headers: { Authorization: q.headers.authorization || "" }, body: corps || undefined }) + ")").catch(() => null); return y ? rendre(y.statut, "application/json", y.statut === 204 ? undefined : y.corps, Object.fromEntries(y.entetes)) : r.destroy(); }
    if (image) return rendre(200, TYPES.png, png(image.l || 192, image.h || 192));
    return nom in F ? rendre(200, type(nom), F[nom]) : rendre(404, "text/plain", "absent");
  }, serveur = http.createServer((q, r) => { repondre(q, r).catch(() => r.destroy()); });                       // la page est partie avant la réponse : rien à dire
  await new Promise(ok => serveur.listen(0, "127.0.0.1", ok)); const base = "http://127.0.0.1:" + serveur.address().port;
  for (const b of ["arbre", ...a.buts.keys()]) {
    reseau = "bon"; const { browserContextId } = await chrome.demander("Target.createBrowserContext"), onglet = async () => { const { targetId } = await chrome.demander("Target.createTarget", { url: "about:blank", browserContextId }); return (await chrome.demander("Target.attachToTarget", { targetId, flatten: true })).sessionId; };
    const s = pilote = await onglet(), cdp = (m, p, qui = s) => chrome.demander(m, p, qui), position = p => cdp("Emulation.setGeolocationOverride", p ? { latitude: p[0], longitude: p[1], accuracy: T.precision || 20 } : {}); let cadre = null, chargee = () => {}; const fautes = [];
    if (T.permission === "accordée") await chrome.demander("Browser.grantPermissions", { origin: base, browserContextId, permissions: ["geolocation"] });
    const FAIRE = {
      touche: async k => { const [key, vk, text = "", modifiers = 0] = TOUCHES[k], o = { key, code: key === " " ? "Space" : key, windowsVirtualKeyCode: vk, modifiers }; await cdp("Input.dispatchKeyEvent", { type: text ? "keyDown" : "rawKeyDown", ...o, ...(text ? { text } : {}) }); await cdp("Input.dispatchKeyEvent", { type: "keyUp", ...o }); },
      sombre: oui => cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: oui ? "dark" : "light" }] }),
      calme: async () => { for (let k = 0; k < 400 && (enVol || (parties.size && k < 80) || Date.now() - repos < 60); k++) await dodo(25); parties.clear(); }, position, reseau: async r => { reseau = r; if (r !== "lent") await cdp("Network.emulateNetworkConditions", { offline: r === "coupé", latency: 0, downloadThroughput: -1, uploadThroughput: -1 }); },
      installable: async () => { const t = await onglet(); await cdp("Page.enable", {}, t); const la = new Promise(ok => chrome.evenements.set(t, m => m === "Page.loadEventFired" && ok())); await cdp("Page.navigate", { url: base + "/" }, t); await la; await dodo(300); return (await cdp("Page.getInstallabilityErrors", {}, t)).installabilityErrors.map(e => e.errorId).filter(e => e !== "in-incognito"); },
      arbre: async () => { const { frameTree } = await cdp("Page.getFrameTree"), { nodes } = await cdp("Accessibility.getFullAXTree", { frameId: frameTree.childFrames[0].frame.id }), N = new Map(nodes.map(y => [y.nodeId, y])), R = []; const voir = y => { if (!y) return; const mot = !y.ignored && y.role && ROLES[y.role.value]; if (mot) { const q = k => ((y.properties || []).find(z => z.name === k) || { value: {} }).value.value; R.push([(y.name && y.name.value || "").replace(/\s+/g, " ").trim(), mot, !!q("required"), q("invalid") === "true", (y.description && y.description.value || "").replace(/\s+/g, " ").trim()]); } if (!mot || mot.startsWith("titre")) (y.childIds || []).forEach(k => voir(N.get(k))); }; voir(nodes[0]); return R; }
    };
    chrome.evenements.set(s, async (m, p) => {
      if (m === "Network.requestWillBeSent") parties.add(p.requestId); if (/^Network\.loadingF/.test(m)) { parties.delete(p.requestId); repos = Date.now(); }
      if (m === "Page.loadEventFired") chargee(); if (m === "Runtime.exceptionThrown") fautes.push(((p.exceptionDetails.exception || {}).description || p.exceptionDetails.text).split("\n")[0]);
      if (m === "Runtime.bindingCalled") { const d = JSON.parse(p.payload); let v = null; try { v = await FAIRE[d.quoi](d.v); } catch (e) { fautes.push(d.quoi + " : " + e.message); } cdp("Runtime.evaluate", { expression: "dehors.en[" + d.n + "](" + JSON.stringify(v === undefined ? null : v) + ")" }).catch(() => {}); }
    });
    for (const m of ["Page.enable", "Runtime.enable", "Network.enable", "Accessibility.enable"]) await cdp(m); await cdp("Runtime.addBinding", { name: "versNode" }); await cdp("Emulation.setFocusEmulationEnabled", { enabled: true }); await FAIRE.sombre(false); await cdp("Page.addScriptToEvaluateOnNewDocument", { source: AVANT }); if (T.position || T.permission) await position(T.position || [50.5, 4]);
    const la = new Promise(ok => { chargee = ok; }); await cdp("Page.navigate", { url: base + "/__pilote" }); await la;
    const r = await Promise.race([evaluer(s, "jouer(" + i + ", " + JSON.stringify(b) + ", " + JSON.stringify(c + "/" + n + "-" + (i + 1)) + ")").catch(e => ({ ok: false, raison: e.message.split("\n")[0] })), dodo(45000).then(() => ({ ok: false, raison: "n'en finit pas" }))]);
    if (b === "arbre") {
      if (!r.arbre) { ko.push(ou + " : " + r.raison); continue; }
      const vu = r.vu.map(l => l.match(/^(.*), (bouton radio|bouton|lien|titre de niveau|image|case à cocher|champ de texte|champ de recherche|champ de nombre|liste déroulante|curseur)\b.*$/)).filter(Boolean).map((m, k) => [m[1] === "sans nom" ? "" : m[1], m[2], ...r.fiches[k]]); compte.noms += vu.length; compte.arrets += r.file.length;
      if (JSON.stringify(r.file) !== JSON.stringify(r.vraie)) ko.push(ou + " : la touche Tab passe par " + JSON.stringify(r.file) + ", dans Chrome par " + JSON.stringify(r.vraie));
      if (JSON.stringify(vu) !== JSON.stringify(r.arbre)) ko.push(ou + " : « Écouter la page » dit " + JSON.stringify(vu) + ", Chrome " + JSON.stringify(r.arbre));
    } else if (r.hors) compte.hors++; else { compte.joues++; if (!r.ok || fautes.length) ko.push(ou + " : le vrai Chrome n'atteint pas « " + (r.dit || a.buts[b][0]) + " »" + (r.raison ? " (" + r.raison + ")" : "") + (fautes.length ? " " + fautes[0] : "")); if (process.env.TOUT) console.log("  " + n + " " + (r.ok ? "✓" : "✗") + " " + r.dit); }
    await chrome.demander("Target.disposeBrowserContext", { browserContextId });
  }
  serveur.close(); serveur.closeAllConnections();
}

/* Le serveur de la leçon 16 : son code tel qu'il est écrit, les imports qu'un éditeur ajoute, et cinq réparateurs. Il doit répondre comme le petit serveur des exercices. */
async function java() {
  const briques = process.env.SPRING || path.join(os.tmpdir(), "formation-spring-4.2.1"), D = fs.mkdtempSync(path.join(os.tmpdir(), "roue-")), theorie = lire("cours-mobile", "16").DAY.theory, clair = t => t.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&"), bloc = f => clair(theorie.split('data-f="' + f + '">')[1].split("</pre>")[0]);
  const classes = [...new Set(["base", "web", "data-jpa", "validation", "mysql"].flatMap(n => fs.readFileSync(path.join(briques, n + ".txt"), "utf8").trim().split(path.delimiter)))].join(path.delimiter), REPARATEURS = [["Margaux Cycles", 50.505, 4.0116], ["Chez Hassan", 50.4937, 4.0059], ["L'Atelier du Parc", 50.5027, 3.9901], ["Vélo Grand-Place", 50.5007, 4.0008], ["Rayon 28", 50.4865, 4.0268]];
  const J = "org.springframework.data.jpa.repository.", F = {
    ReparateurController: "import java.util.List; import jakarta.validation.constraints.*; import org.springframework.web.bind.annotation.*;\n" + bloc("ReparateurController.java"), ReparateurRepository: "import java.util.List; import " + J + "JpaRepository; import " + J + "Query;\n" + bloc("ReparateurRepository.java"), Proche: bloc("Proche.java"),
    Reparateur: "import jakarta.persistence.*;\n@Entity public class Reparateur { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) Long id; String nom; String telephone; double latitude; double longitude; }",
    App: 'import org.springframework.boot.*; import org.springframework.boot.autoconfigure.SpringBootApplication; import org.springframework.context.annotation.Bean; import org.springframework.jdbc.core.JdbcTemplate;\n@SpringBootApplication public class App { public static void main(String[] a) { SpringApplication.run(App.class, a); }\n@Bean CommandLineRunner remplir(JdbcTemplate base) { return a -> { ' + REPARATEURS.map(r => 'base.update("INSERT INTO reparateur (nom, telephone, latitude, longitude) VALUES (?, ?, ?, ?)", "' + r[0] + '", "+32", ' + r[1] + ", " + r[2] + "); ").join("") + "}; } }" };
  for (const n in F) fs.writeFileSync(path.join(D, n + ".java"), "package roue;\n" + F[n]);
  const c = cp.spawnSync("javac", ["-parameters", "-encoding", "UTF-8", "-d", D, "-cp", classes, ...Object.keys(F).map(n => path.join(D, n + ".java"))], { encoding: "utf8" }); if (c.error || c.status) { ko.push("le code de la leçon 16 ne compile pas : " + (c.error || c.stderr.slice(0, 1500))); return finir("Java", ""); }
  const url = "jdbc:mysql://127.0.0.1:3306/roue_libre_essai?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true", app = cp.spawn("java", ["-cp", D + path.delimiter + classes, "roue.App", "--server.port=8095", "--spring.datasource.url=" + url, "--spring.datasource.username=root", "--spring.datasource.password=" + (process.env.MYSQL_MDP ?? "root"), "--spring.jpa.hibernate.ddl-auto=create-drop"], { stdio: ["ignore", "pipe", "pipe"] });
  let journal = ""; for (const f of [app.stdout, app.stderr]) f.on("data", d => { journal += d; }); const base = "http://127.0.0.1:8095/api/reparateurs/proches?"; for (let i = 0; i < 240 && !/Started App/.test(journal) && app.exitCode === null; i++) await dodo(250); await dodo(500);
  const imite = vm.runInNewContext("(" + fs.readFileSync(path.join(__dirname, "atelier.js"), "utf8").match(/function proches\(L, q, rendre\) \{[\s\S]*?\n  \}/)[0] + ")", { Number, Math }), L = REPARATEURS.map(([nom, lat, lon]) => ({ nom, lat, lon })), court = R => R.map(r => r.nom + " " + r.metres).join(", ");
  for (const q of ["lat=50.5&lon=4", "lat=50.500&lon=4.000&rayon=900", "lat=50.65&lon=4.2", "lat=50.65&lon=4.2&rayon=50000", "lat=4&lon=50.5&rayon=50000", "lat=200&lon=4", "lat=50.5&lon=4&rayon=60000"]) {
    const r = await fetch(base + q).catch(e => ({ status: e.message, json: async () => [] })), vrai = r.status === 200 ? court(await r.json()) : r.status, page = imite(L, new URLSearchParams(q), (code, R) => code === 200 ? court(R) : code); compte.joues++; if (process.env.TOUT) console.log("  " + q + " → " + vrai); if (vrai !== page) ko.push(q + " : le vrai serveur répond « " + vrai + " », celui des exercices « " + page + " »");
  }
  if (!/Started App/.test(journal)) ko.push("l'application ne démarre pas : " + (journal.match(/^.*(?:ERROR|Caused by).*$/gm) || [journal.slice(-600)]).slice(0, 4).join(" / "));
  app.kill(); await new Promise(ok => { if (app.exitCode !== null || app.signalCode) ok(); else app.on("exit", ok); }); fs.rmSync(D, { recursive: true, force: true }); finir("Questions posées au serveur Java de la leçon 16 : " + compte.joues, "Le vrai Spring répond comme le petit serveur des exercices.");
}

(async () => {
  if (process.argv.includes("--java")) return java();
  const chrome = await require("./_chrome.js").piloter("--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1", "--disable-background-timer-throttling", "--hide-scrollbars");
  const commun = Object.fromEntries([...fs.readFileSync(path.join(__dirname, "telephone.js"), "utf8").matchAll(/"([\w-]+\.css)": `([^`]*)`/g)].map(m => [m[1], m[2]])), L = voulus.flatMap(c => fs.readdirSync(path.join(__dirname, c)).filter(f => /^lecon\d+\.html$/.test(f)).map(f => [c, f.slice(5, 7)])).filter(([, n]) => !choisis.length || choisis.includes(n)).sort();
  const cas = L.flatMap(([c, n]) => { const w = lire(c, n); return w.ECRITURE.items.map((x, i) => [c, n, w, i]).filter(([, , , i]) => (w.ECRITURE.items[i].atelier || {}).telephone); });
  await Promise.all([0, 1, 2, 3].map(async () => { for (let c; (c = cas.shift());) await eprouver(chrome, ...c, commun).catch(e => ko.push(c[0] + ", leçon " + c[1] + " : " + e.message)); }));
  await chrome.fermer(); finir("Buts rejoués dans le vrai Chrome : " + compte.joues + " (et " + compte.hors + " qui demandent un vrai téléphone). Noms lus par « Écouter la page » : " + compte.noms + ". Arrêts de la touche Tab : " + compte.arrets, "Le vrai Chrome répond comme le téléphone d'essai.");
})().catch(e => { console.error("❌ " + e.stack); process.exit(1); });
function finir(dit, bien) { console.log(dit); ko.slice(0, 40).forEach(k => console.log("   - " + k)); console.log(ko.length ? "❌ " + ko.length + " écart(s)" : "✅ " + bien); process.exit(ko.length ? 1 : 0); }

#!/usr/bin/env node
/* Un jeu ne doit ni accepter le faux, ni refuser le juste. Pour chaque cours-xxx/jeuNN.js, et pour l'exemple
   de _regles-ajout.md, ce fichier rejoue hors du navigateur les juges de jeu.js, ceux-là mêmes de la page.
     A. Forme   — les champs de chaque sorte d'étape, 3 à 5 étapes, 3 indices différents, des textes courts.
     B. Juges   — la réponse de référence passe ; le vide et chaque réponse fausse prévue sont refusés,
                  avec un message qui dit quoi corriger.
     C. Preuves — chaque requête tourne dans SQLite, chaque programme est compilé et lancé pour de vrai : la bonne
                  réponse donne ce qui est annoncé, et aucune des fausses.
     D. Secret  — la réponse n'est écrite ni dans le récit, ni dans la consigne, ni dans un indice, ni dans le carnet.
   Usage : node _verify_jeu.js [--voir] [cours-xxx/jeuNN.js…]      N'écrit rien dans le dépôt. SANS=cours-xxx,cours-yyy laisse ces cours de côté.
   --voir montre ce que chaque réponse, juste ou fausse, donne vraiment dans le compilateur. */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { spawnSync } = require("child_process");
const Jeu = require("./jeu.js");
const Pseudo = require("./pseudo.js");
const Python = require("./python.js");
const { texte } = require("./exercices.js");

const lire = f => fs.readFileSync(path.join(__dirname, f), "utf8");
const problemes = [], compte = { episodes: 0, etapes: 0, justes: 0, fausses: 0, requetes: 0, programmes: 0, ignores: 0 };
let ou;
const ko = quoi => problemes.push(ou + " : " + quoi);

/* ---------- A. forme : [champs requis, champs permis] ---------- */
const EPISODE = ["livre titre decor debut but etapes fin acquis suite", "avant base decorFin serveur moteur projet monde"];
const ETAPE = ["type recit demande indices reussite", "base tables compare moteur monde place"];
const SORTES = {
  requete: ["solution attendu faux", "nomme trie exige voir ensuite"],
  ecrire: ["reponses faux", "comme montre preuve exige"],
  toucher: ["choix", "code titre colonnes montre preuve"],
  ordonner: ["morceaux", "code intrus montre preuve"],
  taper: ["but solution faux", "aussi exige deja montre"]
};
const MOTS = { debut: 60, recit: 40, demande: 25, reussite: 35, trouve: 20, fin: 55, suite: 50 };     // un jeu ne se gagne pas en lisant
const longueur = html => (texte(html).match(/[\p{L}\d'’]+/gu) || []).length;

function champs(objet, requis, permis) {
  requis.split(" ").filter(c => objet[c] === undefined).forEach(c => ko("il manque « " + c + " »"));
  Object.keys(objet).filter(c => !(requis + " " + permis).split(" ").includes(c)).forEach(c => ko("champ inconnu, « " + c + " »"));
  for (const c in MOTS) if (objet[c] && longueur(objet[c]) > MOTS[c]) ko("« " + c + " » a " + longueur(objet[c]) + " mots, " + MOTS[c] + " au plus");
}

/* ---------- B. juges ---------- */
const RIEN = "une réponse vide";                                    // la page la refuse avant le juge, avec son propre message
function accepter(e, reponse, quoi, vu) {
  const [ok, message] = Jeu.juger(e, reponse, vu);
  compte.justes++;
  if (!ok) ko("refuse " + quoi + " (« " + message + " »)");
}
function refuser(e, reponse, quoi, attendu, vu) {
  const [ok, message] = Jeu.juger(e, reponse, vu);
  compte.fausses++;
  if (ok) ko("accepte " + quoi);
  else if (quoi !== RIEN && (!message || /^Ce n'est pas encore ça/.test(message) || (attendu && message !== attendu))) ko("refuse " + quoi + " sans dire quoi corriger (« " + message + " »)");
}

const JUGES = {
  requete(e, base) {
    if (!e.faux.length) ko("aucune réponse fausse prévue");
    if (e.ensuite && (!e.voir || !e.ensuite.titre || !e.ensuite.ordres.every(o => o.nom && o.t))) ko("« ensuite » demande un titre, des ordres { nom, t }, et « voir »");
    const [juste, ...fausses] = (e.moteur ? serveur : sqlite)(base, [e.solution, ...e.faux.map(f => f.t)], e);
    accepter(e, juste, "sa solution", fausses);
    refuser(e, {}, "un ordre qui n'affiche rien");
    fausses.forEach((r, i) => refuser(e, r, "« " + e.faux[i].t + " »", e.faux[i].non, fausses));
  },
  ecrire(e) {
    if (!e.faux.length) ko("aucune réponse fausse prévue");
    const joue = e.comme === "code" && e.preuve && Jeu.seJoue(e), jouees = joue ? banc(e.preuve.lang, ["", ...e.reponses, ...e.faux.map(f => f.t)].map(r => ({ texte: Jeu.entier(e, r), entree: e.preuve.entree, preuve: e.preuve }))) : [];
    e.reponses.forEach((r, i) => accepter(e, r, "« " + r + " »", jouees[1 + i]));
    if (e.comme === "code" && /^(php|typescript|laravel)$/.test((e.preuve || {}).lang)) accepter(e, e.reponses[0].replace(/"([\w .,:!]*)"/g, "'$1'") + " // fini", "la même réponse, avec des apostrophes et un commentaire");
    if (e.comme === "code" && /^(c|cpp)$/.test((e.preuve || {}).lang)) accepter(e, "/* moi */ " + e.reponses[0].replace(/\+\+(\w+)\)/g, "$1++)").replace(/\\n";/g, e.preuve.lang === "cpp" ? '" << std::endl;' : '\\n";') + " // fini", "la même réponse, avec un commentaire");
    if (e.comme === "code" && (e.preuve || {}).lang === "asm") {
      accepter(e, e.reponses[0].split("\n").map(l => "  " + l.replace(/^\w+\b(?!:)/, m => m.toUpperCase()) + "   ; ici").join("\n\n"), "la même réponse, avec des majuscules et des notes");
      if (/\n/.test(e.reponses[0])) refuser(e, e.reponses[0].replace(/\n/g, " "), "tout sur une seule ligne");
    }
    if (e.comme === "code" && /^(yaml|compose|actions)$/.test((e.preuve || {}).lang)) {
      const r = e.reponses[0], colle = r.replace(/: (?=\S)/, ":"), liste = r.replace(/^( *)([\w-]+): \[(.*)\]$/m, (x, m, cle, l) => m + cle + ":" + l.split(/, */).map(v => "\n" + m + "  - " + v).join(""));
      if (colle !== r) refuser(e, colle, "sans l'espace qui suit « : »");
      if (liste !== r) accepter(e, liste, "la même liste, un mot par ligne");
    }
    if (e.comme === "code" && (e.preuve || {}).lang === "dockerfile") {
      accepter(e, " " + e.reponses[0].replace(/^\w+/, m => m.toLowerCase()).replace(/ /g, "  "), "la même réponse, en minuscules, avec des espaces");
      if (/\["/.test(e.reponses[0])) refuser(e, e.reponses[0].replace(/"/g, "'"), "avec des apostrophes entre les crochets");
    }
    if (e.comme === "code" && /^(bash|atelier)$/.test((e.preuve || {}).lang)) {
      accepter(e, "  " + e.reponses[0].replace(/ /g, "  ").replace(/(?<=^|[\s=])"([^"$\\]*)"/gm, (x, y) => "'" + y.replace(/ {2}/g, " ") + "'").replace(/\n/g, "  # ici\n\n"), "la même réponse, avec des espaces, des apostrophes et une note");
      const colle = e.reponses[0].replace(/(?<!>) (?=[^\w"'>&|;])/, "");
      if (colle !== e.reponses[0]) refuser(e, colle, "sans une espace qui compte");
      const fige = e.reponses[0].replace(/"([^"']*\$[^"']*)"/, "'$1'");
      if (fige !== e.reponses[0]) refuser(e, fige, "avec des apostrophes, qui figent le $");
      const UNE = "(?:--rm|--read-only|-[di]+t?|-\\S+ \\S+) ", melee = e.reponses[0].replace(RegExp("^(docker (?:run|create|exec|build) )((?:" + UNE + ")+)", "m"), (x, d, o) => d + o.match(RegExp(UNE, "g")).reverse().join("").replace("-p ", "--publish ").replace("-v ", "--volume ").replace("-d ", "--detach "));
      if (melee !== e.reponses[0]) accepter(e, melee, "les mêmes options, dans un autre ordre");
    }
    refuser(e, "", RIEN, undefined, jouees[0]);
    e.faux.forEach((f, i) => refuser(e, f.t, "« " + f.t + " »", f.non, jouees[1 + e.reponses.length + i]));
    if (joue) e.faux.filter(f => f.marche && !(e.exige && !RegExp(e.exige.motif).test(joue.relire(f.t)))).forEach(f => ko("« " + f.t + " » marche : il faut « exige », sinon une variante passerait"));
  },
  toucher(e) {
    const textes = e.choix.map(c => String(c.t));
    if (e.choix.filter(c => c.oui).length !== 1) ko("il faut un seul choix juste (oui: true)");
    if (new Set(textes).size !== textes.length) ko("deux choix identiques");
    if (!e.code && !e.colonnes && textes.some(t => /<(?!\/?(strong|em|code)>)/.test(t))) ko("dans un choix, « < » s'écrit « &lt; »");
    e.choix.forEach((c, i) => c.oui ? accepter(e, i, "son choix juste") : refuser(e, i, "« " + c.t + " »"));
  },
  ordonner(e) {
    const m = e.morceaux.map(x => x.trim()), intrus = e.intrus || [];
    if (new Set(m).size < 3) ko("il faut au moins trois morceaux différents");
    if (e.preuve && e.preuve.lang === "python" && new Set(m).size !== new Set(e.morceaux).size) ko("deux morceaux ne diffèrent que par leur décalage");
    if (intrus.some(x => m.includes(x.t))) ko("un intrus est aussi un vrai morceau");
    accepter(e, m, "le bon ordre");
    refuser(e, [], RIEN);
    refuser(e, m.slice().reverse(), "l'ordre inverse");
    refuser(e, m.slice(0, -1), "une réponse incomplète");
    intrus.forEach(x => refuser(e, m.slice(0, -1).concat(x.t), "l'intrus « " + x.t + " »", x.non));
  },
  /* Une séance dans le terminal. À la fin, un vrai Bash tape les mêmes ordres, et l'on compare : memesServeurs. */
  taper(e) {
    const b = e.but, dit = l => "« " + [].concat(l).join(" ⏎ ").replace(/\n/g, " ⏎ ") + " »", bons = [e.solution, ...(e.aussi || []).map(l => [].concat(l))], jouer = l => {
      const s = Jeu.seance(e, l).slice(e.deja.length); inscrire("terminal", { monde: e.monde, entrees: [...e.deja, ...l] }); compte.programmes++; if (s.some(r => r.ailleurs)) ko("le petit terminal ne connaît pas " + dit(l));
      if (process.argv.includes("--voir")) console.log(ou.replace(/.*étape /, "étape ") + (bons.includes(l) ? " ✓ " : " ✗ ") + s.map(r => r.invite + r.texte + "\n" + r.sortie).join("").replace(/\uE010/g, "").trimEnd().replace(/\n/g, "\n        ")); return l; };
    if (!e.faux.length) ko("aucune réponse fausse prévue");
    if (b.affiche === undefined && !b.noms && !b.vu && b.voir === undefined || (b.voir === undefined) !== (b.donne === undefined)) ko("« but » demande « affiche », « noms », « vu », ou « voir » et « donne »");
    bons.forEach(l => accepter(e, jouer(l), dit(l)));
    e.solution.slice(1).forEach((x, i) => refuser(e, e.solution.slice(0, i + 1), "la solution, arrêtée en chemin"));
    refuser(e, [], RIEN); e.faux.forEach(f => refuser(e, jouer([].concat(f.t)), dit(f.t), f.non));
    ["ls", "ls -a", "ls -la", "cat *", "cat .*", "history", "ls /"].filter(x => !bons.flat().includes(x) && Jeu.juger(e, [x])[0]).forEach(x => ko("le but s'atteint sans le geste de la leçon : « " + x + " »"));
  }
};

/* ---------- C. preuves ---------- */
const SQLITE = `
import json, sqlite3, sys
base, ordres, ensuite, voir = json.load(sys.stdin)
def lancer(con, ordre):                      # comme sql.js : le dernier résultat qui a des lignes
    r, bouts = {}, [""]
    for c in ordre:
        bouts[-1] += c
        if c == ";" and sqlite3.complete_statement(bouts[-1]): bouts.append("")
    for bout in bouts:
        cur = con.execute(bout)
        lignes = cur.fetchall() if cur.description else []
        if lignes: r = {"colonnes": [d[0] for d in cur.description], "lignes": lignes}
    return r
def tenter(con, ordre):
    try: lancer(con, ordre)
    except sqlite3.Error: pass
def jouer(ordre):
    con = sqlite3.connect(":memory:", isolation_level=None)
    try:
        con.executescript(base)
        r = lancer(con, ordre)
        if not voir: return r
        for o in ensuite: tenter(con, o)
        return lancer(con, voir)
    except sqlite3.Error as e:
        return {"erreur": str(e)}
print(json.dumps([jouer(o) for o in ordres]))`;
function sqlite(base, ordres, { ensuite, voir }) {
  const r = spawnSync("python3", ["-c", SQLITE], { input: JSON.stringify([base, ordres.map(Jeu.sql), ensuite ? ensuite.ordres.map(o => o.t) : [], voir || ""]), encoding: "utf8", env: Object.assign({}, process.env, { PYTHONIOENCODING: "utf8" }) });
  if (r.status !== 0) throw new Error("python3, qui joue le SQL, s'arrête : " + (r.error || r.stderr));
  compte.requetes += ordres.length;
  return JSON.parse(r.stdout).map((x, i) => Object.assign({ ordre: ordres[i] }, x));
}

/* Un épisode qui dit « moteur » : mysql.js, ou sqlserver.js, répond tout de suite, comme dans la page. À la fin, le vrai serveur rejoue tout, et l'on compare. */
const aComparer = {};
const inscrire = (moteur, job) => { const deja = aComparer[moteur] = aComparer[moteur] || new Map(), cle = JSON.stringify(job); if (!deja.has(cle)) deja.set(cle, [ou, job]); };
function serveur(base, ordres, e) {
  compte.requetes += ordres.length;
  return ordres.map(ordre => { inscrire(e.moteur, { base, ordre, voir: e.voir, ensuite: e.ensuite && e.ensuite.ordres.map(o => o.t) }); const r = Jeu.servir(e.moteur, base, ordre, e); if (process.argv.includes("--voir")) console.log(ou.replace(/.*étape /, "étape ") + (ordre === e.solution ? " ✓ " : " ✗ ") + ordre.replace(/\n\s*/g, " ⏎ ") + "\n        → " + (r.erreur || JSON.stringify(r.lignes || r.dit))); return r; });
}
function memesServeurs() {
  for (const moteur in aComparer) {
    const r = spawnSync("node", [path.join(OUTILS, "banc-" + moteur + ".js")], { input: JSON.stringify([...aComparer[moteur].values()]), encoding: "utf8", maxBuffer: 1 << 28 });
    if (r.status === 3 && !process.env.CI) { compte.ignores += aComparer[moteur].size; continue; }     // pas de serveur sur ce poste
    if (r.status !== 0) throw new Error("le vrai serveur, " + moteur + ", s'arrête : " + (r.stderr || "absent"));
    for (const [nom, ecart] of JSON.parse(r.stdout)) { ou = nom; ko(moteur + ".js ne répond pas comme le vrai : " + ecart); }
  }
}

/* Le SQL montré hors d'une requête : seul le bon choix, ou le bon ordre, donne le résultat annoncé. */
const dispositions = l => l.length < 2 ? [l] : l.flatMap((x, i) => dispositions(l.filter((y, k) => k !== i)).map(suite => [x, ...suite]));
function preuveSql(e, base) {
  const p = e.preuve, texte = m => m.map(x => x.trim()).join("\n"), dans = (r, ok) => [p.dans ? p.dans.join("\n").replace("@", () => r) : r, ok];
  const essais = e.choix ? e.choix.map(c => dans(c.t, !!c.oui)) : e.morceaux ? dispositions(e.morceaux).map(m => [texte(m), texte(m) === texte(e.morceaux)])
    : [...e.reponses.map(r => dans(r, true)), ...e.faux.map(f => dans(f.t, false))];
  sqlite(base, essais.map(([t]) => t), p).forEach((r, i) => {
    if (Jeu.juger({ type: "requete", solution: "", faux: [], attendu: p.attendu }, r)[0] !== essais[i][1]) ko((essais[i][1] ? "n'a pas l'effet annoncé : " : "marche aussi : ") + essais[i][0] + " → " + JSON.stringify(r));
  });
}

/* Java et C# : _outils/jeu/Banc.java et Banc.cs compilent et lancent tout en une fois. Chaque programme rend
   { ligne, erreur }, ou { sortie, arret } : arret est l'exception qui l'a fait tomber, « sans fin », ou rien. */
const OUTILS = path.join(__dirname, "_outils", "jeu");
/* ASP.NET Core et EF Core : _outils/jeu/BancWeb.cs, compilé une fois. EF Core, les jetons et l'usine de tests ne sont pas dans le SDK : ils viennent de NuGet, une fois
   pour toutes, dans un dossier à part. DOTNET_PAQUETS, s'il est posé, en désigne un tout prêt. Rien, si .NET ou ces paquets manquent. */
let web;
function bancWeb() {
  if (web !== undefined) return web;
  web = null;
  const commande = require("./_csharp.js")();
  if (!commande) return web;
  const VERSION = "10.0.1", serveur = process.env.SQLSERVER_MDP, mysql = process.env.MYSQL_MDP, EF = mysql ? "9.0.0" : VERSION, paquets = process.env.DOTNET_PAQUETS || path.join(os.tmpdir(), "formation-paquets-" + VERSION + (serveur ? "-sqlserver" : mysql ? "-mysql" : "")), pret = path.join(paquets, "pret");
  if (!process.env.DOTNET_PAQUETS && !fs.existsSync(pret)) {
    const projet = fs.mkdtempSync(path.join(os.tmpdir(), "paquets-"));
    fs.writeFileSync(path.join(projet, "Paquets.csproj"), '<Project Sdk="Microsoft.NET.Sdk.Web"><PropertyGroup><TargetFramework>net10.0</TargetFramework><OutputType>Library</OutputType></PropertyGroup><ItemGroup>'
      + [["Microsoft.EntityFrameworkCore.Sqlite", EF], ["Microsoft.EntityFrameworkCore.Design", EF], ["Microsoft.AspNetCore.Authentication.JwtBearer", VERSION], ["Microsoft.AspNetCore.Mvc.Testing", VERSION], ["Microsoft.AspNetCore.Identity.EntityFrameworkCore", EF], ["BCrypt.Net-Next", "4.0.3"], ["Moq", "4.20.72"], ["FluentAssertions", "7.2.2"], ...(serveur ? [["Microsoft.EntityFrameworkCore.SqlServer", VERSION]] : []), ...(mysql ? [["Pomelo.EntityFrameworkCore.MySql", "9.0.0"]] : [])]
        .map(([n, v]) => '<PackageReference Include="' + n + '" Version="' + v + '"><IncludeAssets>all</IncludeAssets><PrivateAssets>none</PrivateAssets></PackageReference>').join("") + "</ItemGroup></Project>");
    const r = spawnSync("dotnet", ["publish", "-r", process.platform === "win32" ? "win-x64" : "linux-x64", "--self-contained", "false", "-v", "q", "-o", paquets], { cwd: projet, encoding: "utf8", env: Object.assign({}, process.env, { DOTNET_CLI_TELEMETRY_OPTOUT: "1", DOTNET_NOLOGO: "1" }) });
    fs.rmSync(projet, { recursive: true, force: true, maxRetries: 5 });
    if (r.status !== 0) { if (process.env.CI) throw new Error("les paquets de .NET ne viennent pas : " + (r.error || r.stdout.slice(-1500))); return web; }
    fs.writeFileSync(pret, "");
  }
  const roslyn = path.dirname(commande[2]), sdk = path.join(roslyn, "..", ".."), net = commande.filter(x => x.startsWith("-r:")), asp = path.join(sdk, "..", "..", "packs", "Microsoft.AspNetCore.App.Ref");
  const refs = path.join(asp, fs.readdirSync(asp).filter(v => v.startsWith("10.")).pop(), "ref", "net10.0"), liens = [...net.map(x => x.slice(3)), ...fs.readdirSync(refs).filter(f => f.endsWith(".dll")).map(f => path.join(refs, f))];
  const ici = fs.mkdtempSync(path.join(os.tmpdir(), "bancweb-")), siens = ["Microsoft.CodeAnalysis.dll", "Microsoft.CodeAnalysis.CSharp.dll"];
  process.on("exit", () => fs.rmSync(ici, { recursive: true, force: true }));
  siens.forEach(d => fs.copyFileSync(path.join(roslyn, d), path.join(ici, d)));
  fs.writeFileSync(path.join(ici, "BancWeb.runtimeconfig.json"), JSON.stringify({ runtimeOptions: { framework: { name: "Microsoft.AspNetCore.App", version: "10.0.0" } } }));
  const r = spawnSync("dotnet", ["exec", commande[2], "-nologo", "-langversion:preview", "-nowarn:CS1701,CS1702", "-out:BancWeb.dll", ...liens.map(l => "-r:" + l), ...siens.map(d => "-r:" + d),
    ...["", ".Abstractions", ".Relational", ".Sqlite", ".Design"].map(x => "-r:" + path.join(paquets, "Microsoft.EntityFrameworkCore" + x + ".dll")), "-r:" + path.join(paquets, "Microsoft.Data.Sqlite.dll"), ...(mysql ? ["-define:MYSQL", ...["Pomelo.EntityFrameworkCore.MySql", "MySqlConnector"].map(x => "-r:" + path.join(paquets, x + ".dll"))] : []), path.join(OUTILS, "BancWeb.cs")], { cwd: ici, encoding: "utf8" });
  if (r.status !== 0) throw new Error("BancWeb.cs ne compile pas : " + (r.error || r.stdout));
  return web = ["dotnet", ["exec", path.join(ici, "BancWeb.dll"), paquets, path.join(sdk, "Sdks", "Microsoft.NET.Sdk.Razor", "source-generators", "Microsoft.CodeAnalysis.Razor.Compiler.dll"), ...liens, "0/0"]];
}
/* Laravel et Eloquent : un vrai projet, que composer crée une fois. LARAVEL, s'il est posé, en désigne un tout prêt. Rien, si composer manque. */
let projet;
function laravel() {
  if (projet !== undefined) return projet;
  const VERSION = "13.50.0", ici = process.env.LARAVEL || path.join(os.tmpdir(), "formation-laravel-" + VERSION);
  if (!process.env.LARAVEL && !fs.existsSync(path.join(ici, "vendor", "autoload.php"))) {
    fs.rmSync(ici, { recursive: true, force: true });
    for (const ordre of [["create-project", "--no-install", "laravel/laravel", ici, "13.11.0"], ["require", "--working-dir=" + ici, "--with-all-dependencies", "laravel/framework:" + VERSION]]) {
      const r = spawnSync("composer", [...ordre, "--no-scripts", "--no-interaction", "--quiet"], { encoding: "utf8", env: Object.assign({}, process.env, { COMPOSER_ALLOW_SUPERUSER: "1" }) });
      if (r.error || r.status !== 0) { if (process.env.CI) throw new Error("Laravel ne vient pas : " + (r.error || r.stderr || r.stdout)); return projet = ""; }
    }
  }
  return projet = ici;
}
/* Spring et Hibernate : les bibliothèques de chaque brique (web, data-jpa…), que Maven va chercher une fois. SPRING, s'il est posé, désigne un dossier tout prêt. Rien, si Maven manque. */
let briques;
function spring() {
  if (briques !== undefined) return briques;
  const VERSION = "4.2.1", ici = process.env.SPRING || path.join(os.tmpdir(), "formation-spring-" + VERSION), BOOT = "org.springframework.boot", H2 = ["com.h2database", "h2"];
  if (process.env.SPRING || fs.existsSync(path.join(ici, "base.txt"))) return briques = ici;
  const liste = { base: [[BOOT, "spring-boot-starter"]], h2: [H2], mysql: [["com.mysql", "mysql-connector-j"]], hibernate: [["org.hibernate.orm", "hibernate-core"], ["com.mysql", "mysql-connector-j"]], flyway: [[BOOT, "spring-boot-starter-flyway"], ["org.flywaydb", "flyway-mysql"]], test: [[BOOT, "spring-boot-starter-webmvc-test"], ["org.junit.platform", "junit-platform-launcher"]], "security-test": [[BOOT, "spring-boot-starter-security-test"]] };
  ["web", "data-jpa", "validation", "security", "thymeleaf", "actuator"].forEach(n => liste[n] = [[BOOT, "spring-boot-starter-" + n]]);
  const projet = fs.mkdtempSync(path.join(os.tmpdir(), "briques-")), pom = (dossier, parent, reste) => { fs.mkdirSync(path.join(projet, dossier), { recursive: true });
    fs.writeFileSync(path.join(projet, dossier, "pom.xml"), '<project xmlns="http://maven.apache.org/POM/4.0.0"><modelVersion>4.0.0</modelVersion><parent>' + parent + "</parent><groupId>jeux</groupId><version>1</version>" + reste + "</project>"); };
  pom(".", "<groupId>" + BOOT + "</groupId><artifactId>spring-boot-starter-parent</artifactId><version>" + VERSION + "</version><relativePath/>", "<artifactId>jeux</artifactId><packaging>pom</packaging><modules>" + Object.keys(liste).map(n => "<module>" + n + "</module>").join("") + "</modules>");
  for (const n in liste) pom(n, "<groupId>jeux</groupId><artifactId>jeux</artifactId><version>1</version>", "<artifactId>jeux-" + n + "</artifactId><dependencies>" + liste[n].map(([g, a]) => "<dependency><groupId>" + g + "</groupId><artifactId>" + a + "</artifactId></dependency>").join("") + "</dependencies>");
  const r = spawnSync("mvn", ["-B", "-q", "dependency:build-classpath", "-Dmdep.outputFile=liste.txt"], { cwd: projet, encoding: "utf8", shell: process.platform === "win32" });
  if (r.error || r.status !== 0) { fs.rmSync(projet, { recursive: true, force: true }); if (process.env.CI) throw new Error("les bibliothèques de Spring ne viennent pas : " + (r.error || r.stdout.slice(-1500))); return briques = ""; }
  fs.mkdirSync(ici, { recursive: true });
  Object.keys(liste).reverse().forEach(n => fs.copyFileSync(path.join(projet, n, "liste.txt"), path.join(ici, n + ".txt")));      // « base » en dernier : il dit que tout y est
  fs.rmSync(projet, { recursive: true, force: true });
  return briques = ici;
}
let conteneurs;
const docker = () => conteneurs = conteneurs === undefined ? spawnSync("docker", ["info"]).status === 0 : conteneurs;
const BANCS = {
  mysql: () => { }, merise: () => { }, uml: () => { },               // mysql.js, ici, et le vrai à la fin : memesServeurs. merise.js fait ses tables avec lui ; uml.js, comparé au vrai PlantUML
  sqlserver: () => { },
  terminal: () => { },                                             // terminal.js, ici, et un vrai Bash à la fin
  pseudo: () => { },                                               // celui-là se joue ici, avec l'interpréteur de la page
  python: () => ["python3", ["-c", Python.HARNAIS + "\nprint(json.dumps([json.loads(jouer(*x)) for x in json.load(sys.stdin)]))"]],       // comme dans la page
  /* Une page jetable, ouverte dans Chrome : le même web.js que dans la leçon. L'heure y avance toute seule, on n'attend rien. */
  web(ici, travaux) {
    const page = path.join(ici, "banc.html"), sur = js => js.replace(/<(?=[!/])/g, "\\x3c");
    fs.writeFileSync(page, '<!DOCTYPE html><meta charset="utf-8"><body><script>' + sur(lire("web.js")) + "</script><script>(async () => { const L = " + JSON.stringify(travaux).replace(/</g, "\\u003c")
      + ", R = []; let k = 0; await Promise.all(Array.from({ length: 12 }, async () => { while (k < L.length) { const i = k++; R[i] = await Web.jouer(...L[i]); } })); document.body.textContent = \"§\" + encodeURIComponent(JSON.stringify(R)) + \"§\"; })();</script>");
    return [require("./_chrome.js")(), ["--headless=new", "--no-sandbox", "--disable-gpu", "--no-proxy-server", "--host-resolver-rules=MAP * ~NOTFOUND", "--user-data-dir=" + path.join(ici, "profil"), "--virtual-time-budget=3600000", "--dump-dom", require("url").pathToFileURL(page).href]];
  },
  php: () => ["php", ["-d", "xdebug.mode=off", path.join(OUTILS, "banc.php")]],
  typescript: () => ["node", [path.join(OUTILS, "banc-ts.js")]],
  c: () => ["node", [path.join(OUTILS, "banc-c.js"), "c"]],
  cpp: () => ["node", [path.join(OUTILS, "banc-c.js"), "cpp"]],
  bash: () => ["node", [path.join(OUTILS, "banc-bash.js")]],
  gitignore: () => BANCS.bash(),
  ...Object.fromEntries(["compose", "actions", "dockerfile", "atelier"].map(l => [l, () => docker() ? BANCS.bash() : ["node", ["-e", "process.exit(3)"]]])),      // le vrai Docker, qui ne tourne que sur GitHub
  dotnet: () => bancWeb() || ["node", ["-e", "process.exit(3)"]],
  razor: () => BANCS.dotnet(),
  django: () => ["python3", [path.join(OUTILS, "banc-django.py")]],
  "django-html": () => BANCS.django(),
  laravel: () => ["php", ["-d", "xdebug.mode=off", path.join(OUTILS, "banc-laravel.php"), laravel()]],
  blade: () => BANCS.laravel(),
  http: () => ["node", [path.join(OUTILS, "banc-http.js")]],
  yaml: () => ["python3", ["-c", "import json, sys\ntry: import yaml\nexcept ImportError: sys.exit(3)\ndef lire(t):\n    try: return {'sortie': json.dumps(yaml.safe_load(t), ensure_ascii=False, sort_keys=True), 'arret': ''}\n    except yaml.YAMLError as e: return {'sortie': '', 'arret': ' '.join(str(e).split())}\nprint(json.dumps([lire(t) for t, *_ in json.load(sys.stdin)]))"]],     // ce que la machine y lit, en JSON
  ...Object.fromEntries(["asm", "att", "arm64", "c-asm"].map(l => [l, () => ["node", [path.join(OUTILS, "banc-asm.js"), l]]])),
  java: () => ["java", [path.join(OUTILS, "Banc.java")]],
  spring: () => spring() ? ["java", [path.join(OUTILS, "BancSpring.java"), spring(), path.join(OUTILS, "BancSpring.java")]] : ["maven-absent", []],
  thymeleaf: () => BANCS.spring(),
  csharp(ici) {
    const commande = require("./_csharp.js")();
    if (!commande) return ["dotnet", ["--sdk-10-absent"]];
    const roslyn = path.dirname(commande[2]), liens = commande.filter(x => x.startsWith("-r:")), siens = ["Microsoft.CodeAnalysis.dll", "Microsoft.CodeAnalysis.CSharp.dll"];
    siens.forEach(d => fs.copyFileSync(path.join(roslyn, d), path.join(ici, d)));
    fs.writeFileSync(path.join(ici, "prog.runtimeconfig.json"), JSON.stringify({ runtimeOptions: { framework: { name: "Microsoft.NETCore.App", version: "10.0.0" } } }));
    const r = spawnSync(commande[0], [...commande.slice(1, -1), ...siens.map(d => "-r:" + d), path.join(OUTILS, "Banc.cs")], { cwd: ici, encoding: "utf8" });
    if (r.status !== 0) throw new Error("Banc.cs ne compile pas : " + (r.error || r.stdout));
    return ["dotnet", ["exec", path.join(ici, "prog.dll"), ...liens.map(x => x.slice(3))]];
  }
};
const ENVELOPPES = { c: ["int main(void) {", "@", "return 0; }"], cpp: ["int main() {", "@", "return 0; }"], csharp: ["using System; using System.Collections.Generic; using System.IO; using System.Linq; using System.Text; using System.Text.Json; using System.Text.RegularExpressions; using System.Threading.Tasks;", "@"], java: ["import java.util.*; import java.util.function.*; import java.util.stream.*; import java.io.*; import java.nio.file.*; import java.time.*; import java.time.temporal.*; public class Preuve { public static void main(String[] args) throws Exception {", "@", "} }"] };
/* Des instructions seules : à la fin, le résultat (rax, ou x0) s'écrit en chiffres. « jmp montrer » y va tout de suite. */
const EN_CHIFFRES = "lea rsi, [rsp - 1];mov cl, 10;mov [rsi], cl;mov rdi, rax;cmp rax, 0;jge Lplus;neg rax;Lplus: mov rcx, 10;Lchiffre: xor rdx, rdx;div rcx;add rdx, 48;dec rsi;mov [rsi], dl;cmp rax, 0;jne Lchiffre;cmp rdi, 0;jge Lecrire;dec rsi;mov cl, 45;mov [rsi], cl;Lecrire: mov rdx, rsp;sub rdx, rsi;mov rax, 1;mov rdi, 1;syscall;mov rax, 60;xor rdi, rdi;syscall".split(";");
ENVELOPPES.asm = ["section .text", "global _start", "_start:", "@", "montrer:", ...EN_CHIFFRES];
ENVELOPPES.att = [".text", ".global _start", "_start:", "@", "montrer:", ".intel_syntax noprefix", ...EN_CHIFFRES];
ENVELOPPES.arm64 = [".text", ".global _start", "_start:", "@", "montrer:", ..."sub sp, sp, 32;add x1, sp, 31;mov w3, 10;strb w3, [x1];mov x4, 10;Lchiffre: udiv x5, x0, x4;msub x6, x5, x4, x0;add x6, x6, 48;sub x1, x1, 1;strb w6, [x1];mov x0, x5;cbnz x0, Lchiffre;add x2, sp, 32;sub x2, x2, x1;mov x0, 1;mov x8, 64;svc 0;mov x0, 0;mov x8, 93;svc 0".split(";")];
/* JUnit n'est pas dans le JDK. Une classe de test qui « extends Essais » reçoit ce qu'il en faut ici, avec ses messages. */
const JUNIT = `
@java.lang.annotation.Retention(java.lang.annotation.RetentionPolicy.RUNTIME) @interface Test { }
@java.lang.annotation.Retention(java.lang.annotation.RetentionPolicy.RUNTIME) @interface BeforeEach { }
class Essais {
    static void assertEquals(Object attendu, Object obtenu) { if (!java.util.Objects.equals(attendu, obtenu)) throw new AssertionError("expected: <" + attendu + "> but was: <" + obtenu + ">"); }
    static void assertTrue(boolean b) { assertEquals(true, b); }
    static void assertFalse(boolean b) { assertEquals(false, b); }
    static void jouer(Class<?> c) throws Exception {
        int verts = 0;
        for (var m : c.getDeclaredMethods()) if (m.isAnnotationPresent(Test.class)) {
            var o = c.getDeclaredConstructor().newInstance();
            for (var a : c.getDeclaredMethods()) if (a.isAnnotationPresent(BeforeEach.class)) a.invoke(o);
            try { m.invoke(o); verts++; } catch (java.lang.reflect.InvocationTargetException e) { System.out.println("rouge : " + e.getCause()); }
        }
        System.out.println(verts + (verts > 1 ? " tests verts" : " test vert"));
    }
}`;
/* xUnit non plus n'est pas dans le SDK. Essais.Jouer(typeof(…)) lance les [Fact], et chaque [InlineData] des [Theory]. */
const XUNIT = `
class FactAttribute : Attribute { }
class TheoryAttribute : Attribute { }
[AttributeUsage(AttributeTargets.Method, AllowMultiple = true)] class InlineDataAttribute : Attribute { public object[] Valeurs; public InlineDataAttribute(params object[] v) { Valeurs = v; } }
static class Assert
{
    public static void Equal(object attendu, object obtenu) { if (!Equals(attendu, obtenu)) throw new Exception($"Assert.Equal() Failure: Expected: {attendu} Actual: {obtenu}"); }
    public static void True(bool b) => Equal(true, b);
    public static void False(bool b) => Equal(false, b);
    public static void NotNull(object o) { if (o == null) throw new Exception("Assert.NotNull() Failure"); }
    public static void Throws<T>(Action geste) where T : Exception
    {
        try { geste(); } catch (T) { return; }
        throw new Exception("Assert.Throws() Failure: No exception was thrown");
    }
}
static class Essais
{
    public static void Jouer(Type c)
    {
        int verts = 0;
        foreach (var m in c.GetMethods())
        {
            var essais = m.IsDefined(typeof(FactAttribute), false) ? new[] { new object[0] }
                : m.IsDefined(typeof(TheoryAttribute), false) ? m.GetCustomAttributes(typeof(InlineDataAttribute), false).Select(a => ((InlineDataAttribute)a).Valeurs).ToArray() : new object[0][];
            foreach (var valeurs in essais)
                try { m.Invoke(Activator.CreateInstance(c), valeurs); verts++; } catch (Exception e) { Console.WriteLine("rouge : " + (e.InnerException ?? e).Message); }
        }
        Console.WriteLine(verts + (verts > 1 ? " tests verts" : " test vert"));
    }
}`;
function banc(lang, programmes) {
  if (lang === "pseudo") return programmes.map(p => { const r = Pseudo.jouer(p.texte, p.entree); if (p.muet && r.sortie) r.sortie = r.sortie.replace(/^⌨.*\n/gm, ""); return r; });       // deviner ce qui s'affiche, c'est sans ce qu'on tape
  if (lang in Jeu.SERVEURS) return programmes.map(p => { ou = p.ou || ou; inscrire(lang, { base: p.preuve.base, ordre: p.texte, voir: p.preuve.voir }); return Jeu.seJoue(p).de().jouer(p.texte, "", p.preuve); });
  if (lang === "merise") return programmes.map(p => { const M = require("./merise.js"); ou = p.ou || ou; try { const { base, ordres } = M.passer(p.texte, p.preuve.file); inscrire("mysql", { base, ordre: "SELECT 'la file' AS passe;", ensuite: ordres }); } catch (x) { if (!x.dit) throw x; } return M.jouer(p.texte, "", p.preuve); });
  if (lang === "terminal") return programmes.map(p => { ou = p.ou || ou; const M = Jeu.seJoue(p), c = p.preuve.cron;
    if (!c) inscrire(lang, { monde: p.preuve.monde || {}, entrees: M.saisies(p.texte, p.preuve) }); else for (const l of p.texte.split("\n").filter(l => l.trim() && !/^\s*#/.test(l))) { inscrire(lang, { cron: l, de: c.de, n: c.n || 3 }); const o = l.trim().match(/^(?:\S+\s+){5}(.*)$/); if (c.voir && o && !/&>/.test(l)) inscrire(lang, { monde: p.preuve.monde || {}, entrees: M.essaiCron(p.preuve, o[1]) }); }
    return M.de().jouer(p.texte, "", p.preuve); });
  if (lang === "uml") return programmes.map(p => { ou = p.ou || ou; const r = Jeu.seJoue(p).de().jouer(p.texte, "", p.preuve); if (r.erreur === undefined) for (const texte of [p.texte, p.preuve.classes, p.preuve.sequence]) if (texte) inscrire("uml", { texte, file: texte === p.texte ? p.preuve.file : [{}] }); return r; });
  if (/^(python|php|typescript|c|cpp|bash|gitignore|compose|actions|dockerfile|atelier|django(-html)?|laravel|blade|dotnet|razor|http|yaml|asm|att|arm64|c-asm)$/.test(lang)) {
    const ici = fs.mkdtempSync(path.join(os.tmpdir(), "banc-")), entree = programmes.map(p => [p.texte, p.entree || "", ...(lang === "python" ? [] : [lang === "http" ? p.preuve : p.preuve.requetes || p.preuve.options || null])]);
    const r = spawnSync(...BANCS[lang](), { cwd: ici, input: JSON.stringify(entree), encoding: "utf8", maxBuffer: 1 << 28,
      env: Object.assign({}, process.env, { PYTHONIOENCODING: "utf8" }, lang === "bash" && programmes.some(p => /\bdotnet ef\b/.test(p.texte)) ? { BANC_WEB: JSON.stringify((bancWeb() || [])[1] || []) } : {},
        programmes.some(p => /\bcomposer create-project\b/.test(p.texte)) ? { LARAVEL: laravel() } : {}) });
    try { fs.rmSync(ici, { recursive: true, force: true, maxRetries: 5 }); } catch (e) { if (!/EACCES|EPERM/.test(e.code)) throw e; }      // un conteneur y a écrit en root : le système videra son dossier temporaire
    if ((r.error || r.status === 3) && !process.env.CI) return null;                                     // l'outil manque sur ce poste
    if (r.status !== 0) throw new Error("le banc d'essai " + lang + " s'arrête : " + (r.error || r.stderr || r.stdout.slice(-400) || "outil absent"));
    if (!/^\s*\[/.test(r.stdout)) throw new Error("le banc d'essai " + lang + " répond de travers : " + r.stdout.trim().slice(0, 1500));
    return JSON.parse(r.stdout).map(lang === "python" ? Python.expliquer : x => x);
  }
  if (lang === "web") {
    const ici = fs.mkdtempSync(path.join(os.tmpdir(), "banc-")), r = spawnSync(...BANCS.web(ici, programmes.map(p => [p.texte, p.entree || "", p.preuve])), { encoding: "utf8", maxBuffer: 1 << 28, timeout: 300000 });
    fs.rmSync(ici, { recursive: true, force: true, maxRetries: 5 });
    const rendu = (r.stdout || "").match(/§([^§]*)§/);
    if (!rendu) throw new Error("Chrome, qui joue les pages, s'arrête : " + (r.error || r.stderr.slice(-400)));
    return JSON.parse(decodeURIComponent(rendu[1]));
  }
  const b64 = t => Buffer.from(t || "").toString("base64"), clair = t => Buffer.from(t.replace(/\?/g, ""), "base64").toString();
  const ici = fs.mkdtempSync(path.join(os.tmpdir(), "banc-")), table = path.join(ici, "table");           // les fichiers qu'un programme écrit restent là
  fs.mkdirSync(table);
  const r = spawnSync(...BANCS[lang](ici), { cwd: table, input: programmes.map(p => b64(p.texte) + " " + b64(p.entree)).join("\n"), encoding: "utf8", maxBuffer: 1 << 28 });
  fs.rmSync(ici, { recursive: true, force: true });
  if (r.error && !process.env.CI) return null;                                                           // l'outil manque sur ce poste
  if (r.error || r.status !== 0) throw new Error("le banc d'essai " + lang + " s'arrête : " + (r.error || r.stderr));
  return r.stdout.trim().split("\n").map(l => { const [n, e, sortie, arret] = l.split(" "); return +n ? { ligne: +n, erreur: clair(e) } : { sortie: clair(sortie), arret: clair(arret), rouge: clair(e) || undefined }; });       // rouge : ce qu'a dit le test
}

/* Les programmes d'une étape. « @ » marque la place de la réponse, dans ce que la page montre (montre) ou dans ce
   qu'elle ne montre pas (preuve.dans). Sans méthode main, le texte est mis dans une classe toute faite. */
const ordres = m => m.length < 6 ? dispositions(m) : [m, ...m.flatMap((x, i) => m.slice(i + 1).map((y, k) => { const l = m.slice(); l[i] = y; l[i + 1 + k] = x; return l; }))];     // au-delà de cinq, on se contente d'échanger deux morceaux
const { TROU, percer, entier: enPlace } = Jeu;
function programmes(e, base) {
  const p = e.preuve, choix = (e.choix || []).map(c => c.t), lignes = e.montre || e.morceaux || choix;
  if (p && p.lang === "terminal" && p.sortie === undefined && !(e.type === "toucher" && !e.code) && e.comme !== "sortie") ko("il manque « sortie » : ce que le terminal doit montrer, écrit à la main");
  if (!p) { if (e.code || e.montre && e.type !== "taper" || /^(code|sortie|sql)$/.test(e.comme)) ko("du code que rien ne prouve : il manque « preuve »"); return []; }
  if (e.type === "toucher" && !e.code && p.sortie !== undefined && e.choix.some(c => !c.oui && texte(c.t).trim() === String(p.sortie).trim())) ko("la sortie prouvée est celle d'un mauvais choix : « " + p.sortie + " »");
  if (e.type === "ecrire" && !e.comme && p.sortie !== undefined && !e.reponses.some(r => motif(r, "iu").test(p.sortie))) ko("la réponse « " + e.reponses[0] + " » ne se lit pas dans ce que la preuve affiche : « " + p.sortie + " »");
  if (p.moteur in BANCS) return [{ lang: p.moteur, dit: e.reponses[0], texte: e.reponses[0], preuve: { lang: p.moteur, base, voir: p.voir }, juste: true, attendu: p.attendu.lignes.map(l => l.join(" | ")).join("\n") }];
  if (p.moteur) return [{ lang: p.moteur, schema: base, solution: e.reponses[0] + "\n" + p.voir, runnable: false, moteur: p.moteur, tests: [{ label: "effet", expect: p.attendu.lignes }] }];     // ce que SQLite ne sait pas faire
  if (p.lang === "sql") { preuveSql(e, base); return []; }
  if (p.ecran) {                                                   // la page montre un écran : voici les commandes qui l'affichent ; « dans », s'il y est, prouve la réponse
    const avant = p.avant || [], x = { lang: p.lang, preuve: p, juste: true };
    return [{ ...x, dit: "l'écran", texte: [...avant, ...p.ecran].join("\n"), attendu: (e.montre || []).join("\n") }, ...(p.dans ? (e.type === "ecrire" && e.comme === "code" ? [...e.reponses.map(r => [r, true]), ...e.faux.map(f => [f.t, !!f.marche])] : [["", true]])
      .map(([r, juste]) => ({ ...x, juste, dit: r || "la réponse", texte: [...avant, ...p.dans].join("\n").replace(TROU, (x, avant) => avant + r), attendu: p.sortie !== undefined ? p.sortie : e.type === "toucher" ? texte(e.choix.find(c => c.oui).t) : e.reponses[0] })) : [])];
  }
  const entier = r => { const t = enPlace(e, r); if (/\bextends Essais\b/.test(t)) return t + JUNIT; if (/\bAssert\./.test(t) && p.lang === "csharp") return percer(ENVELOPPES.csharp, t + XUNIT); return !ENVELOPPES[p.lang] || p.options && p.options.prog || /\bmain\s*\(|^\s*(_start|main):/im.test(t) ? t : percer(ENVELOPPES[p.lang], t); };
  const troue = (e.montre || []).some(l => TROU.test(l));                                     // sinon, les choix sont les lignes d'un seul programme
  const reference = Jeu.parSolution(p.lang) && p.sortie === undefined && (e.comme === "code" || e.code && (troue || e.type === "ordonner"));      // ce que reçoit la solution, dont on annonce les codes
  if (reference && p.lang === "http") { const vus = [...Jeu.attendue(e).matchAll(p.voir === "codes" ? /^(\d+)$/gm : /^HTTP\/1\.1 (\d+)/gm)].map(m => m[1]).join(" "); if (vus !== (p.codes || "")) ko("la solution reçoit « " + vus + " », et l'épisode annonce « " + p.codes + " »"); }
  if (reference && /^(merise|uml)$/.test(p.lang)) (Jeu.attendue(e) || "").split("\n").slice(p.file[0].arrive === undefined ? 0 : 1).forEach((l, i) => { if (/⛔/.test(l) !== !!(p.file[i] || p.file[0]).non) ko("la solution répond « " + l + " », et l'épisode annonce le contraire"); });
  const joints = m => m.map(x => x.trim()).join("\n"), attendu = reference ? Jeu.attendue(e) : p.sortie !== undefined ? p.sortie : e.comme === "sortie" ? e.reponses[0] : e.type === "toucher" ? texte(e.choix.find(c => c.oui).t) : "", un = (r, juste) => ({ lang: p.lang, dit: r, texte: entier(r), entree: p.entree, preuve: p, muet: e.comme === "sortie", juste, attendu, exception: p.exception });
  if (!BANCS[p.lang]) return (p.dans ? e.reponses : [lignes.join("\n")]).map(r => ({
    lang: p.lang, solution: percer(p.dans, r), faute: p.refuse ? e.choix.findIndex(c => c.oui) + 1 : 0,
    atoi: { expected: p.refuse ? "(ne se lance pas)" : attendu }, tests: [{ code: "assert __output__.rstrip() == " + JSON.stringify(attendu) }]      // les tests : pour Python
  }));
  if (p.corrige) {                                                 // « touche la ligne fautive » : telle quelle, ça rate ; une fois celle-là remplacée, ça marche
    const tout = lignes.join("\n"), fautive = e.choix.find(c => c.oui).t;
    if (e.choix.some(c => tout.split(c.t).length !== 2)) ko("chaque choix doit être une ligne du programme, et n'y être qu'une fois");
    return [Object.assign(un(tout, false), { dit: "avec la ligne fautive" }), Object.assign(un(tout.replace(fautive, () => p.corrige), true), { dit: "une fois corrigée" })];
  }
  if (p.refuse) { const tout = lignes.join("\n"), x = un(tout, true); return [Object.assign(x, { faute: e.choix.findIndex(c => c.oui) + x.texte.slice(0, x.texte.indexOf(tout)).split("\n").length + (+p.refuse - 1) })]; }
  if (e.type === "ecrire" && /^(code|sql)$/.test(e.comme)) return [...e.reponses.map(r => un(r, true)), ...e.faux.map(f => un(f.t, !!f.marche)),
    ...(p.lang === "asm" ? dispositions(e.reponses[0].split("\n")).slice(1).map(m => m.join("\n")).filter(r => Jeu.juger(e, r)[0]).map(r => un(r, true)) : [])];     // l'ordre où la page accepte ces lignes doit marcher, lui aussi
  if (e.type === "ordonner") return ordres(e.morceaux).map(m => un(m.join("\n"), joints(m) === joints(e.morceaux)));
  if (e.type === "toucher" && e.code && troue) return e.choix.map(c => un(c.t, !!c.oui));
  return [lignes.length ? un(lignes.join("\n"), true) : Object.assign(un("", true), { texte: p.dans.join("\n") })];      // rien de montré, rien à percer : la preuve se joue telle quelle
}
/* « projet » : les fichiers que partagent les programmes d'un épisode. L'étape qui ouvre le même fichier garde le sien. */
const FICHIER = /^(\/\/|#|<!--) [\w/-]+\.\w+( -->)?$/;
function partager(projet, texte) {
  const siens = texte.split("\n").filter(l => FICHIER.test(l)); let garde = true;
  return [texte, ...projet.filter(l => FICHIER.test(l) ? garde = !siens.includes(l) : garde)].join("\n");
}
function lancer(liste) {                                           // [[étape, programme]]
  const autres = [], parBanc = {};
  liste.forEach(x => BANCS[x[1].lang] ? (parBanc[x[1].lang] = parBanc[x[1].lang] || []).push(x) : autres.push(x));
  for (const lang in parBanc) {
    const l = parBanc[lang], rendus = banc(lang, l.map(x => Object.assign(x[1], { ou: x[0] })));
    if (!rendus) { compte.ignores += l.length; continue; }
    compte.programmes += l.length;
    l.forEach(([nom, p], i) => {
      if (!rendus[i] && !process.env.CI) { compte.programmes--; return compte.ignores++; }                // un outil manque sur ce poste, pour ce programme-là seulement
      const r = rendus[i], net = s => String(s).replace(/\r/g, "").replace(/[ \t]+$/gm, "").replace(/\s+$/, ""), vu = JSON.stringify(r);
      ou = nom;
      if (process.argv.includes("--voir") && !(p.dit.includes("\n") && !p.juste && r.erreur)) console.log(nom.replace(/.*étape /, "étape ") + (p.juste ? " ✓ " : " ✗ ") + p.dit.replace(/\n\s*/g, " ⏎ ") + "\n        → " + (r.erreur ? "ne compile pas, ligne " + r.ligne + " : " + r.erreur.split("\n")[0] : JSON.stringify(net(r.sortie).slice(0, 160)) + (r.arret ? " puis " + r.arret.slice(0, 120) : "") + (r.rouge ? " car " + r.rouge.slice(0, 200) : "")));
      if (p.faute) return r.ligne === p.faute && !(r.aussi || []).length || ko("la faute devait être à la ligne " + p.faute + ", et là seulement → " + vu);
      const range = t => (p.preuve || {}).desordre ? net(t).split("\n").sort().join("\n") : net(t);              // une requête sans ORDER BY rend ses lignes dans l'ordre qui l'arrange
      const ok = r.sortie !== undefined && range(r.sortie) === range(p.attendu) && (p.exception ? r.arret.includes(p.exception) : !r.arret);
      if (ok !== p.juste) ko((p.juste ? "n'a pas l'effet annoncé : " : "marche aussi : ") + p.dit + " → " + vu.slice(0, 600));
    });
  }
  if (autres.length) ailleurs(autres);
}
function ailleurs(liste) {                                         // les autres langages : _verify.js, tous dans une même page jetable
  const dossier = fs.mkdtempSync(path.join(os.tmpdir(), "jeu-")), page = path.join(dossier, "preuves.html");
  fs.writeFileSync(page, "<script>var ECRITURE = " + JSON.stringify({ items: liste.map(([, p], i) => Object.assign({ id: i }, p)) }).replace(/</g, "\\u003c") + ";</script>");
  const r = spawnSync("node", [path.join(__dirname, "_verify.js"), page], { encoding: "utf8", maxBuffer: 1 << 26 });
  fs.rmSync(dossier, { recursive: true, force: true });
  const dits = (r.stdout + r.stderr).split(page + " ").slice(1);
  liste.forEach(([nom, { faute, lang }], i) => {
    const dit = dits[i] || "rien", erreur = dit.match(/:(\d+):.*error/);
    ou = nom; compte.programmes++;
    if (/END_VERIFY no-(?!tests|atoi)/.test(dit)) { compte.programmes--; compte.ignores++; }              // l'outil manque sur ce poste ; sur GitHub, _verify.js échoue
    else if (faute ? !erreur || +erreur[1] !== faute : !/END_VERIFY pass:/.test(dit)) ko("programme " + lang + (faute ? " : la faute devait être à la ligne " + faute : "") + " → " + dit.trim().slice(0, 500));
  });
}

/* Le petit pytest de la page (python.js) et le vrai : les mêmes tests, les mêmes verts, les mêmes rouges. */
function memePytest() {
  const essai = path.join(OUTILS, "essai_pytest.py"), vrai = spawnSync("python3", ["-m", "pytest", "-v", "--no-header", "-p", "no:cacheprovider", essai], { encoding: "utf8", env: Object.assign({}, process.env, { PYTHONDONTWRITEBYTECODE: "1" }) });
  if (vrai.error || /No module named/.test(vrai.stderr)) { if (process.env.CI) throw new Error("pytest manque"); return compte.ignores++; }
  const dits = (t, m) => [...t.matchAll(m)].map(x => x[1] + (x[2] === "PASSED" ? " : vert" : " : rouge")).sort(), siens = dits(vrai.stdout, /essai_pytest\.py::(\S+) (PASSED|FAILED|ERROR)/g);
  const [r] = banc("python", [{ texte: fs.readFileSync(essai, "utf8") + "\nlancer()" }]), notres = dits(r.sortie || "", /^(\S+) (PASSED|FAILED)$/gm), autres = siens.filter(x => !notres.includes(x));
  ou = "python.js"; compte.programmes++;
  if (siens.length < 20 || siens.length !== notres.length || autres.length) ko("le petit pytest de la page ne dit pas comme le vrai (" + siens.length + " tests, ici " + notres.length + ") : " + (autres.join(", ") || r.dit));
}

/* ---------- D. secret ---------- */
const serre = s => texte(s).replace(/\s+/g, " "), motif = (r, options) => new RegExp("(?<![\\p{L}\\d]|\\d\\.)" + r.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\p{L}\\d]|\\.\\d)", options);      // « 1 » n'est pas écrit dans « 1.1.0 »
function secret(e, carnet) {
  if (e.type === "toucher") return;                                // la réponse y est à l'écran, parmi les autres
  for (const r of e.reponses || (e.type === "taper" ? [e.solution[e.solution.length - 1], ...e.solution.filter(l => / /.test(l))] : [Jeu.solution(e)])) {
    const code = e.code || e.comme === "code" || e.type === "taper", fuite = [e.recit, e.demande, ...e.indices, ...carnet].find(t => motif(code ? r.replace(/\s+/g, " ") : serre(r), code ? "u" : "iu").test(serre(t)));
    if (fuite) ko("la réponse est déjà écrite : « " + serre(fuite) + " »");
  }
}

/* ---------- chaque épisode ---------- */
fs.readdirSync(__dirname).filter(c => fs.existsSync(path.join(__dirname, c, "decors.js"))).forEach(c => require("./" + c + "/decors.js"));
const titres = new Map(), preuves = [];
function episode(nom, source) {
  ou = nom;
  let jeu;
  try { jeu = Jeu.equiper(vm.runInNewContext(source + "\n;JEU", {})); } catch (e) { return ko(e.message); }
  compte.episodes++;
  champs(jeu, ...EPISODE);
  for (const d of [jeu.decor, jeu.decorFin || jeu.decor]) if (!Jeu.DECORS[d]) ko("décor inconnu, « " + d + " »");
  if (titres.has(jeu.titre)) ko("porte le même titre que " + titres.get(jeu.titre));
  titres.set(jeu.titre, nom);
  const N = jeu.etapes.length, carnet = [];
  if (N < 3 || N > 5) ko(N + " étape(s) : il en faut de 3 à 5");
  jeu.etapes.forEach((e, i) => {
    ou = nom + ", étape " + (i + 1);
    compte.etapes++;
    const avant = problemes.length;
    if (!SORTES[e.type]) return ko("sorte d'étape inconnue, « " + e.type + " »");
    champs(e, [ETAPE[0], SORTES[e.type][0], ...(i < N - 1 ? ["trouve"] : [])].join(" "), ETAPE[1] + " " + SORTES[e.type][1]);
    if (problemes.length > avant) return;
    if (e.indices.length !== 3 || new Set(e.indices.map(serre)).size !== 3 || !e.indices.every(x => serre(x).trim())) ko("il faut 3 indices, tous différents");
    const large = [].concat(e.montre || []).filter(l => /^\s*(\/\/|#|--|;).*\S {2,}\S/.test(l) && l.length > 33);
    if (large.length > 1) ko("une petite table de plus de 33 signes se casse sur un téléphone : « " + large[0] + " »");
    if (i === N - 1 && !/requete|ecrire|taper/.test(e.type)) ko("la dernière étape demande de faire le geste de la leçon : requete, ecrire ou taper");
    const base = [jeu.base, e.base].join("\n");                        // la même que dans la page
    JUGES[e.type](e, base);
    secret(e, carnet);
    carnet.push(e.trouve || "");
    preuves.push(...programmes(e, base).map(p => [ou, jeu.projet ? { ...p, texte: partager(jeu.projet, p.texte) } : p]));
  });
  return jeu;
}

const demandes = process.argv.slice(2).filter(f => f !== "--voir").map(f => f.replace(/\\/g, "/"));
const fichiers = demandes.length ? demandes : fs.readdirSync(__dirname).filter(d => /^cours-/.test(d) && !(process.env.SANS || "").split(",").includes(d)).flatMap(d => fs.readdirSync(path.join(__dirname, d)).filter(f => /^jeu.*\.js$/.test(f)).map(f => d + "/" + f));
for (const f of fichiers) {
  const [, cours, n] = f.match(/^(cours-[\w-]+)\/jeu0*(\d+)\.js$/) || [], nn = String(n).padStart(2, "0"), jeu = episode(f, lire(f));
  ou = f;
  if (!n || !f.endsWith("/jeu" + nn + ".js")) ko("ce nom n'est pas celui d'un jeu : jeu01.js, jeu02.js…");
  else if (!["lecon", "jour"].some(l => fs.existsSync(path.join(__dirname, cours, l + nn + ".html")))) ko("aucune leçon ne porte le numéro " + n);
  if (n > 1 && jeu && !jeu.avant) ko("il manque « avant » : qui commence ici doit pouvoir suivre l'histoire");
  if (jeu && jeu.base && !jeu.moteur && !lire(cours + "/exo-ecriture.js").includes('"' + Jeu.SQLJS + '"')) ko("jeu.js et exo-ecriture.js ne chargent pas le SQL à la même adresse");
  if (jeu && jeu.etapes.some(e => e.comme === "code" && (e.preuve || {}).lang === "python") && !lire(cours + "/exo-ecriture.js").includes("window.ExoRuntime =")) ko("Python ne tournera pas dans ce jeu : à la fin d'exo-ecriture.js, il manque window.ExoRuntime");
}
if (!demandes.length) {
  const exemple = lire("_regles-ajout.md").match(/```js\r?\n(var JEU = [\s\S]*?)\r?\n```/);
  if (exemple) episode("l'exemple de _regles-ajout.md", exemple[1]);
  else problemes.push("_regles-ajout.md : l'exemple de jeu a disparu");
}
if (preuves.length) lancer(preuves);
memesServeurs();
if (!demandes.length || demandes.some(f => f.startsWith("cours-tests/"))) memePytest();

console.log("Épisodes : " + compte.episodes + " | étapes : " + compte.etapes);
console.log("Réponses justes acceptées : " + compte.justes + " | réponses fausses refusées : " + compte.fausses);
console.log("Requêtes jouées : " + compte.requetes + " | programmes compilés ou lancés : " + compte.programmes + (compte.ignores ? " | ignorés, outil absent : " + compte.ignores : ""));
if (problemes.length) { console.log("❌ " + problemes.length + " problème(s) :"); problemes.forEach(p => console.log("   - " + p)); }
else console.log("✅ Chaque jeu se gagne, refuse le faux, et tout son code est prouvé.");
process.exit(problemes.length ? 1 : 0);

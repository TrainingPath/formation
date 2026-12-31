/* terminal.js répond-il comme un vrai Linux ? On tape les mêmes ordres dans un vrai Bash (banc-terminal.py), et l'on compare ce qui s'affiche, ordre par ordre.
   Entrée : [[où, { monde, entrees }], …]. Sortie : [[où, écart], …]. Code 3 : ce poste ne permet pas de bâtir une racine à part (il faut être root, ou sudo sans mot de passe).
   Ce qui n'a pas de vrai ici (paquets, services, réseau, éditeurs, tableaux de bord, archive lue comme un texte) n'est pas comparé : la liste est dans AILLEURS. « node banc-terminal.js --essais » joue essais-terminal.js. */
"use strict";
const { spawn, spawnSync } = require("child_process"), path = require("path"), os = require("os"), Terminal = require("../../terminal.js");
const AILLEURS = /(^|[|;&(]\s*|\bsudo\s+|\bnohup\s+|\bxargs\s+)(apt|apt-get|dpkg|systemctl|journalctl|crontab|ip|ping|ss|ssh|scp|curl|wget|ssh-keygen|ssh-copy-id|nano|vim?|man|apropos|whatis|whereis|less|more|top|htop|who|uname|adduser|deluser|locate|updatedb|su|passwd|clear|exit|hostname\s+-I|sudo\s+-i|sudo\s+-s|ps\s+-ef?)\b|--help|tail\s+(-\w+\s+)*-f|\b(cat|head|tail)\b[^|;&]*\.t?gz\b/m;
const comparable = e => !AILLEURS.test(e);
/* Les réglages d'un vrai système, et ce que dit son noyau : on ne compare pas, mais la séance continue. */
const autre = r => /\/proc\b|\bls\b[^|;&]*\s\/(etc|dev|usr|s?bin|lib\w*)\b|\bls\s+-\w*l\w*\s+\/(\s|$)/.test(r.texte) || /:\/(etc|proc|dev|usr)\b/.test(r.invite) && /\bls\b|\*|\bcat\b/.test(r.texte) || /:\/[$#]/.test(r.invite) && /\bls\s+-\w*l/.test(r.texte);
/* Ce qui change d'une machine à l'autre sans rien vouloir dire : tabulations, numéros d'inodes et de processus, ordre de parcours d'un dossier, taille d'une archive. */
function normal(entree, sortie, noms) {
  const large = l => { let s = ""; for (const c of l) s += c === "\t" ? " ".repeat(8 - [...s].length % 8) : c; return s.replace(/\s+$/, ""); }, num = n => { if (!noms.has(n)) noms.set(n, "n" + (noms.size + 1)); return noms.get(n); };
  let l = sortie.replace(/\uE010[^\n]*\n/g, "").split("\n").map(large).filter(x => !/^\^[CZ]$/.test(x));
  if (/\bls\b[^|;&]*\s-\w*i/.test(entree) || /\b(stat|find .*-inum)\b/.test(entree)) l = l.map(x => x.replace(/^\s*(\d{2,})(?=\s)/, (m, n) => num(n)).replace(/(\s)(\d{4,})(?=\s+[\w.~'-])/g, (m, b, n) => /\bls\b[^|;&]*\s-\w*l/.test(entree) ? m : b + num(n)));
  l = l.map(x => x.replace(/^\[(\d+)\] \d+$/, "[$1] n").replace(/^(-[rwxst-]{9}.*\s)\d+( \w{3} [ \d]\d [ \d:]+ .*\.tar\.gz)$/, "$1N$2")).filter(x => !/^\s*(\d+\s+(pts\/\d+|\?)|\S+\s+\d+\s.*(python3|bash --norc|\/sbin\/init|\bbash$|S[sl+]*\s.*\bbash$))/.test(x) || !/\bps\b|\bpgrep\b/.test(entree));
  if (/\bps\s+a/.test(entree)) l = l.map(x => x.replace(/^(\S+)\s+(\d+)\s+[\d.]+\s+[\d.]+\s+\d+\s+\d+\s+(\S+)\s+\S+\s+\S+\s+[\d:]+\s(.*?)( 100000)?$/, (m, u, p, t, c) => u + " " + (+p > 1100 ? "n" : p) + " " + c.replace(/ 1000$/, ""))); if (/\b(ps|pgrep)\b/.test(entree)) l = l.map(x => x.replace(/ 100000$/, ""));
  if (/\bfind\b|\bgrep\b.*\s-\w*r|\btar\b/.test(entree) && !/\|\s*(sort|wc)\b[^|]*$/.test(entree)) l = l.filter(Boolean).sort();
  if (/^\s*env\s*$/.test(entree)) l = l.filter(x => !/^(DECALAGE|PS\d|TZ|TERM|BASH_FUNC_date%%|\}|_)\b/.test(x)).sort();
  if (/\brm\b.*\s-\w*i/.test(entree)) l = l.join("\n").split(/(?<=\? )/).sort();
  if (/\n\^[CZ]/.test(entree)) l = l.filter(Boolean); if (/[^|]\|[^|]/.test(entree) && l.some(x => /^bash: .*: command not found$/.test(x))) l = l.filter(Boolean).sort();          // dans une file, tout part en même temps
  const u = l.findIndex(x => /^Usage:/.test(x)); if (u >= 0) l = l.slice(0, u + 1).filter(Boolean);          // d'un mode d'emploi, la première ligne
  return l.join("\n").replace(/\n+$/, "").replace(/sed\w{6}: Permission/, "sedXXXXXX: Permission");
}
/* Les horaires de cron : croniter, une bibliothèque de Python, calcule les mêmes passages. Une ligne qu'elle refuse donne null. */
function horaires(l) {
  const r = spawnSync("python3", ["-c", "import json, sys\ntry: from croniter import croniter\nexcept ImportError: sys.exit(3)\nfrom datetime import datetime\nfrom zoneinfo import ZoneInfo\ndef f(c, de, n):\n    m = c.split()\n    e = m[0] if c.strip()[0] == '@' else ' '.join(m[:5])\n    if len(m) < (2 if e[0] == '@' else 6) or not croniter.is_valid(e): return None\n    i = croniter(e, datetime.strptime(de, '%Y-%m-%d %H:%M').replace(tzinfo=ZoneInfo('Europe/Brussels')))\n    return [int(i.get_next(float)) for _ in range(n)]\nprint(json.dumps([f(*x) for x in json.load(sys.stdin)]))"], { input: JSON.stringify(l.map(([, p]) => [p.cron, p.de, p.n])), encoding: "utf8" });
  if (r.status === 3) { if (process.env.CI) throw new Error("croniter manque"); return l.map(([, p]) => Terminal.passages(p.cron, p.de, p.n)); }
  if (r.status !== 0) throw new Error("croniter : " + r.stderr); return JSON.parse(r.stdout);
}
const racine = process.getuid && process.getuid() === 0, py = path.join(__dirname, "banc-terminal.py"), ordre = racine ? ["python3", [py]] : ["sudo", ["-n", "--preserve-env=UBUNTU", "python3", py]];
const vrais = l => new Promise((fini, rate) => { const p = spawn(...ordre, { stdio: ["pipe", "pipe", "pipe"] }); let s = "", e = ""; p.stdout.on("data", x => { s += x; }); p.stderr.on("data", x => { e += x; }); p.on("close", c => { if (c === 3 || /sudo:/.test(e) && !s) process.exit(3); try { fini(JSON.parse(s)); } catch (x) { rate(new Error("banc-terminal.py : " + e.slice(-600))); } }); p.stdin.end(JSON.stringify(l)); });
(async () => {
  let tout; if (process.argv.includes("--essais")) tout = require("./essais-terminal.js"); else { let s = ""; for await (const m of process.stdin) s += m; tout = JSON.parse(s); }
  if (spawnSync(ordre[0], [...ordre[1]], { input: "[]" }).status !== 0) process.exit(3);
  const crons = tout.filter(([, p]) => p.cron), rendu = []; tout = tout.filter(([, p]) => !p.cron);
  if (crons.length) horaires(crons).forEach((t, i) => { const [ou, { cron, de, n }] = crons[i], x = JSON.stringify(Terminal.passages(cron, de, n)); if (x !== JSON.stringify(t)) rendu.push([ou, "« " + cron + " »\n      ici     : " + x + "\n      le vrai : " + JSON.stringify(t)]); });
  const faits = tout.map(([ou, p]) => { const nous = Terminal.jouer(p.monde, p.entrees); let n = nous.length; const i = nous.findIndex(r => !comparable(r.texte) || r.ailleurs || r.ferme); if (i >= 0) n = i; return { ou, p, nous, n }; }), lots = Math.min(+process.env.LOTS || os.cpus().length, 8);
  const jeux = faits.filter(f => f.n), paquets = Array.from({ length: lots }, (_, k) => jeux.filter((f, i) => i % lots === k)).filter(l => l.length);
  const sorties = await Promise.all(paquets.map(l => vrais(l.map(f => ({ monde: Terminal.plat(f.p.monde), entrees: f.p.entrees.slice(0, f.n) })))));
  let ordres = 0;
  paquets.forEach((l, k) => l.forEach((f, i) => {
    /* « [1]+  Terminated » : Bash l'annonce à l'invite d'après, ou une invite plus tard si le programme met un instant à finir. On compare ces annonces à part, sur toute la séance. */
    const v = sorties[k][i], a = new Map(), b = new Map(), annonces = [[], []], sans = (t, o, n) => /\bjobs\b/.test(o) ? t : t.split("\n").filter(x => !(/^\[\d+\][-+ ]\s+(Terminated|Killed|Hangup|Done|Exit \d+)\b/.test(x) && annonces[n].push(x.trim()))).join("\n");
    for (let j = 0; j < f.n; j++) {
      const o = f.nous[j].texte, x = normal(o, sans(f.nous[j].sortie, o, 0), a), y = normal(o, sans(v[j] === undefined ? "(rien)" : v[j], o, 1), b); if (autre(f.nous[j])) continue; ordres++;
      if (x !== y) { rendu.push([f.ou, "« " + o.replace(/\n/g, " ⏎ ") + " »\n      ici     : " + JSON.stringify(x) + "\n      le vrai : " + JSON.stringify(y)]); return; }
    }
    const [p, q] = annonces.sort((x, y) => x.length - y.length); if (q.length - p.length > 1 || p.some(x => !q.includes(x))) rendu.push([f.ou, "les tâches qui finissent : " + JSON.stringify(annonces)]);
  }));
  if (process.argv.includes("--essais")) { rendu.forEach(([o, e]) => console.log("✗ " + o + " : " + e)); console.log(tout.length + " séances, " + ordres + " ordres comparés au vrai Bash, " + rendu.length + " écart(s)"); process.exit(rendu.length ? 1 : 0); }
  process.stdout.write(JSON.stringify(rendu));
})().catch(e => { console.error(e.message); process.exit(1); });

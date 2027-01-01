/* Un vrai Kubernetes, pour _verify_kube.js --vrai : kind démarre le cluster des leçons (trois machines, « quai »), et chaque suite de commandes y est tapée dans un vrai terminal,
   puis comparée à ce que répond la page. Ce qui change d'une fois à l'autre (les noms tirés au sort, les adresses, les durées) est mis de côté.
   KUBE_VRAI : un fichier kubeconfig, pour se servir d'un cluster déjà là. essais/*.txt : des commandes, puis les fichiers, chacun après « ### son nom ». Le mot zz y veut dire : le namespace de l'essai. */
"use strict";
const fs = require("fs"), os = require("os"), path = require("path"), cp = require("child_process"), ICI = process.env.KUBE_VRAI || path.join(os.tmpdir(), "quai.kubeconfig");
const dodo = ms => new Promise(ok => setTimeout(ok, ms)), ENV = () => ({ ...process.env, KUBECONFIG: ICI, NO_PROXY: "127.0.0.1,localhost,10.0.0.0/8,172.16.0.0/12" }), sh = (c, o = {}) => cp.spawnSync("bash", ["-c", c], { encoding: "utf8", env: ENV(), maxBuffer: 1e8, timeout: 300000, ...o });
const VERSIONS = { kind: "v0.33.0", kubectl: "v1.37.0", portes: "v0.12.0", mesures: "v0.9.2" };

/* ---------- ouvrir le cluster : ce que la leçon 6 et la leçon 12 font faire, à la machine près ---------- */
const CLUSTER = (cpu, mem) => `kind: Cluster
apiVersion: kind.x-k8s.io/v1alpha4
name: quai
nodes:
  - role: control-plane
  - role: worker
    labels: { topology.kubernetes.io/zone: rive-gauche }
  - role: worker
    labels: { topology.kubernetes.io/zone: rive-droite }
kubeadmConfigPatches:
  - |
    kind: KubeletConfiguration
    systemReserved: { cpu: "${cpu}", memory: "${mem}Ki" }
`;
async function ouvrir(dire = console.log) {
  if (process.env.KUBE_VRAI) return; const B = path.join(os.tmpdir(), "outils-kube"); fs.mkdirSync(B, { recursive: true }); process.env.PATH = B + ":" + process.env.PATH; const faire = (c, o) => { const r = sh("set -eo pipefail; " + c, o); if (r.status) throw new Error(c.slice(0, 200) + "\n" + r.stdout.slice(-1500) + r.stderr.slice(-2500)); return r.stdout; };
  faire(`cd ${B}; curl -fsSLo kind https://github.com/kubernetes-sigs/kind/releases/download/${VERSIONS.kind}/kind-linux-amd64; curl -fsSLo kubectl https://dl.k8s.io/release/${VERSIONS.kubectl}/bin/linux/amd64/kubectl; curl -fsSL https://github.com/kubernetes-sigs/cloud-provider-kind/releases/download/${VERSIONS.portes}/cloud-provider-kind_${VERSIONS.portes.slice(1)}_linux_amd64.tar.gz | tar xz cloud-provider-kind; chmod +x kind kubectl cloud-provider-kind`);
  const cpu = os.cpus().length - 2, mem = Math.round(os.totalmem() / 1024) - 4 * 1024 * 1024; fs.writeFileSync(B + "/quai.yaml", CLUSTER(Math.max(0, cpu), Math.max(0, mem))); dire("Le cluster démarre…");
  const COURS = path.join(__dirname, "../../cours-kubernetes"); await Promise.all([async () => faire(`kind create cluster --config ${B}/quai.yaml --kubeconfig ${ICI} --wait 180s 2>&1`), async () => faire(["1.0", "1.1", "1.2"].map(v => `docker build -q --build-arg VERSION=${v} -t billetterie:${v} ${COURS}`).join(" && ") + " && docker pull -q busybox:1.37 && docker pull -q redis:8")].map(f => new Promise((ok, non) => setImmediate(() => f().then(ok, non)))));
  faire("kind load docker-image billetterie:1.0 billetterie:1.1 billetterie:1.2 --name quai 2>&1"); faire(`curl -fsSL https://github.com/kubernetes-sigs/metrics-server/releases/download/${VERSIONS.mesures}/components.yaml | sed 's/        - --metric-resolution=15s/        - --metric-resolution=15s\\n        - --kubelet-insecure-tls/' | kubectl apply -f -`);
  cp.spawn("sudo", ["-E", B + "/cloud-provider-kind"], { env: ENV(), stdio: ["ignore", fs.openSync(B + "/portes.log", "w"), fs.openSync(B + "/portes.log", "a")], detached: true }).unref(); faire("kubectl -n kube-system rollout status deploy/metrics-server --timeout=120s; kubectl wait --for=create gatewayclass/cloud-provider-kind --timeout=60s"); dire("Le cluster est prêt : " + faire("kubectl get nodes --no-headers | wc -l").trim() + " machines, Kubernetes " + VERSIONS.kubectl);
}

/* ---------- un vrai terminal, ouvert pour tout un essai ---------- */
function terminal(dossier, config) {
  const p = cp.spawn("bash", ["--norc", "--noprofile"], { cwd: dossier, env: { ...ENV(), KUBECONFIG: config }, detached: true }), M = "\u0002"; let recu = "", suite = null; const lire = d => { recu += d; if (suite) suite(); }; p.stdout.setEncoding("utf8"); p.stdout.on("data", lire); p.stdin.write("exec 2>&1\n");
  return { taper: (c, limite = 90000) => new Promise(ok => { recu = ""; const fin = r => { clearTimeout(t); suite = null; ok(r); }, t = setTimeout(() => { try { cp.execSync("pkill -INT -P " + p.pid, { stdio: "ignore" }); } catch (e) { /* rien à arrêter */ } setTimeout(() => fin({ t: recu + "\n(coupé)", code: -1 }), 500); }, limite); suite = () => { const m = recu.match(/\u0002(\d+)\u0002/); if (m) fin({ t: recu.slice(0, m.index), code: +m[1] }); }; p.stdin.write(c + "\nprintf '" + M + "%s" + M + "' $?\n"); }), fermer: () => { try { process.kill(-p.pid, "SIGKILL"); } catch (e) { /* déjà fermé */ } } };
}
/* Attendre que plus rien ne bouge, comme la page entre deux commandes. */
async function calme(config, ns, max = 60000) {
  const fin = Date.now() + max, lire = () => JSON.parse(cp.spawnSync("kubectl", ["--kubeconfig", config, "get", "pods,deployments,services,gateways,pvc", "-n", ns, "-o", "json"], { encoding: "utf8", env: ENV(), maxBuffer: 1e8 }).stdout || '{"items":[]}').items;
  for (let ok = 0; Date.now() < fin && ok < 2;) {
    const L = lire(), muettes = new Set(cp.spawnSync("kubectl", ["--kubeconfig", ICI, "get", "nodes", "--no-headers"], { encoding: "utf8", env: ENV() }).stdout.split("\n").filter(l => /NotReady/.test(l)).map(l => l.split(" ")[0]));
    const bouge = L.some(p => {
      const st = p.status || {}, age = Date.now() - Date.parse(p.metadata.creationTimestamp); if (p.kind === "Deployment") return (st.observedGeneration || 0) < p.metadata.generation; if (p.kind === "Service") return p.spec.type === "LoadBalancer" && !((st.loadBalancer || {}).ingress || []).length && age < 40000; if (p.kind === "Gateway") return p.spec.gatewayClassName === "cloud-provider-kind" && !(st.addresses || []).length && age < 60000; if (p.kind === "PersistentVolumeClaim") return st.phase !== "Bound" && L.some(q => q.kind === "Pod" && q.spec.nodeName && (q.spec.volumes || []).some(v => (v.persistentVolumeClaim || {}).claimName === p.metadata.name)) && age < 60000;
      if (muettes.has(p.spec.nodeName)) return false; if (p.metadata.deletionTimestamp) return true; if (!p.spec.nodeName) return age < 2500; const I = (st.initContainerStatuses || []).length, S = [...(st.initContainerStatuses || []), ...(st.containerStatuses || [])]; if (!S.length) return true;
      return S.some((c, i) => { const w = c.state.waiting, t = c.state.terminated; if (w) return /CrashLoop|RunContainerError/.test(w.reason) ? c.restartCount < 2 : w.reason === "ErrImagePull" || /ContainerCreating|PodInitializing/.test(w.reason) && age < 20000; if (t && i < I && !t.exitCode) return false; if (t) return p.spec.restartPolicy === "Always" && c.restartCount < 2 || p.spec.restartPolicy === "OnFailure" && t.exitCode && c.restartCount < 2; if (i < I) return true; return !c.ready && Date.now() - Date.parse(c.state.running.startedAt) < 40000 || p.spec.restartPolicy !== "Always"; });
    }); ok = bouge ? 0 : ok + 1; await dodo(600);
  }
}

/* ---------- ce qui change d'une fois à l'autre ---------- */
const H = "[bcdf-hj-np-tv-z2456789]", R = (m, a, b) => [new RegExp(m, "g"), a, b];
const NET = [[/\/tmp\/(LIVE|MERGED)-\d+/g, "/tmp/$1"], [/All commands and output from this session.*\n|If you don't see a command prompt.*\n|warning: couldn't attach to pod.*\n|Unable to use a TTY.*\n/g, ""], R("(pod-template-hash[=:] ?)[a-z0-9]+", "$1H"), R("-" + H + "{8,10}-" + H + "{5}\\b", "-H-S"), R("-" + H + "{8,10}\\b", "-H"), R("-" + H + "{5}\\b", "-S"), [/\b10\.244\.\d+\.\d+\b/g, "IP"], [/\b10\.96\.\d+\.\d+\b/g, "IPS"], [/\b172\.\d+\.0\.\d+\b/g, "IPM"], [/\b3\d{4}\/TCP/g, "NP/TCP"], [/(NodePort:.*?)\d{5}/g, "$1NP"], [/(nodePort: )\d+/g, "$1NP"],
  [/\d+[smhd](\d+[smh])?(?= ago)/g, "T"], [/\(x\d+ over [^)]*\)/g, "(xN)"], [/\b\d+(\.\d+)?[smh](\d+[smh])?\b/g, "T"], [/(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d\d \w+ \d{4} [\d:]+ [+-]\d{4}/g, "DATE"], [/\b\d{4}-\d\d-\d\d [\d:]+ [+-]\d{4} \w+/g, "DATE"], [/\d{4}-\d\d-\d\dT[\d:.]+(Z|[+-][\d:]+)/g, "DATE"], [/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}/g, "UID"], [/containerd:\/\/[0-9a-f]+/g, "CID"], [/exec "[0-9a-f]{64}"/g, 'exec "CID"'], [/import-\d{4}-\d\d-\d\d/g, "import"], [/sha256:\w+/g, "SHA"], [/([rR]esource ?[vV]ersion:? "?)\d+/g, "$1N"], [/kube-api-access-\w+/g, "kube-api-access-X"], [/&\{0x\w+ <nil>\}/g, "&{0x <nil>}"], [/lstat \/tmp\/essai-\w+/g, "lstat /peniches"], [/-\d{8}(?=\b)/g, "-MINUTE"], [/https:\/\/127\.0\.0\.1:\d+/g, "https://127.0.0.1:P"],
  [/(memory: +)\d+Mi|(\s)\d+Mi(?=\s*$)/gm, "$1$2Mi"], [/^(service\/)?kubernetes +ClusterIP.*\n|^NAME +TYPE +CLUSTER-IP.*\n/gm, ""], [/\/tmp\/essai-\w+/g, "/peniches"], [/^service\/kubernetes\n/gm, ""], [/[ \t]+/g, " "], [/-{3,}/g, "--"], [/ +$/gm, ""]];
const net = (t, ns) => NET.reduce((s, [a, b]) => s.replace(a, b), ns && ns !== "default" ? t.replace(new RegExp("\\b" + ns + "\\b", "g"), "default") : t), tri = t => [...new Set(t.trim().split("\n"))].sort().join("\n");

/* ---------- jouer un essai des deux côtés ---------- */
const ATTENDRE = /^\s*(sleep\b|kubectl\s+(rollout\s+status|wait)\b|kubectl\s+get\b.*\s(-w|--watch)\b)/, ECRIT = /^\s*kubectl\s+(apply|create|label|annotate|config|taint)\b/, SUIT = /\s(-w|--watch|-f)\b(?!\s*\S+\.ya?ml)|logs .*-f\b/;
/* { nom, F (fichiers, sans le terminal), L (ce que la page a répondu : [{ commande, t, code }]), avant, seul } → [{ commande, vrai, page }], les écarts. */
async function vrai(cas, n) {
  const ns = cas.seul ? "default" : "e" + process.pid % 1000 + "x" + n, dossier = fs.mkdtempSync(path.join(os.tmpdir(), "essai-")), config = path.join(dossier, ".kubeconfig"); for (const f in cas.F) { fs.mkdirSync(path.dirname(path.join(dossier, f)), { recursive: true }); fs.writeFileSync(path.join(dossier, f), cas.F[f]); } fs.copyFileSync(ICI, config);
  const ici = t => ns === "default" ? t : t.replace(/\bzz\b/g, ns), avoir = sh("kubectl get ns -o name").stdout.split("\n"); if (ns !== "default") sh(`kubectl create ns ${ns}; kubectl --kubeconfig ${config} config set-context --current --namespace=${ns}`); for (let i = 0; i < 20 && sh(`kubectl get sa default -n ${ns}`).status; i++) await dodo(300);
  const T = terminal(dossier, config), ecarts = []; try {
    for (const l of cas.avant || []) { await T.taper(ici(l)); } if ((cas.avant || []).length) await calme(config, ns); let avant = "";
    for (const l of cas.L) { const c = ici(l.commande); if (ATTENDRE.test(c)) { /* pas d'attente */ } else if (ECRIT.test(c) && (ECRIT.test(avant) || !avant)) await dodo(200); else await calme(config, ns); avant = c; const suit = SUIT.test(c) && !/-f \S+\.ya?ml|-f -/.test(c), v = await T.taper(suit ? "timeout -s INT 12 " + c : c, 200000), quai = t => cas.seul ? t : t.replace(/quai-worker2?/g, "QUAI"), a = tri(quai(net(l.t, "default"))), b = tri(quai(net(v.t, ns))); if (suit ? a.split("\n").some(x => !b.includes(x)) : a !== b || l.code !== v.code && !(l.code === 130)) ecarts.push({ commande: l.commande, page: a, vrai: b, codes: [l.code, v.code] }); }
  } finally { T.fermer(); fs.rmSync(dossier, { recursive: true, force: true }); if (ns !== "default") sh(`kubectl delete ns ${ns} --wait=false`); else { sh("for n in quai-worker quai-worker2; do docker start $n; docker unpause $n; kubectl uncordon $n; done; kubectl delete all,cm,secret,pvc,ingress,networkpolicy,pdb,hpa,gateway,httproute,role,rolebinding,sa,quota,limitrange --all -n default --wait=true --timeout=100s"); for (const x of sh("kubectl get ns -o name").stdout.split("\n")) if (x && !avoir.includes(x) && !/\/e\d+x/.test(x)) sh("kubectl delete " + x + " --timeout=100s"); } }
  return ecarts;
}
const lireEssai = t => { const [texte, ...M] = t.split(/^### /m); return { texte, F: Object.fromEntries(M.map(m => [m.slice(0, m.indexOf("\n")).trim(), m.slice(m.indexOf("\n") + 1)])) }; };
/* Les essais ensemble (chacun son namespace), puis, un par un, ceux qui touchent aux machines. */
async function comparer(CAS, { dire, connus = () => false, ensemble = 6 } = {}) {
  let n = 0, commandes = 0, bons = 0; const un = async c => { const i = ++n, t = Date.now(); let E; try { E = await vrai(c, i); } catch (e) { E = [{ commande: "(l'essai)", page: "", vrai: String(e && e.stack || e), codes: [] }]; } E = E.filter(e => !connus(c, e)); commandes += c.L.length; bons += c.L.length - E.length; for (const e of E) { const A = new Set(e.page.split("\n")), B = new Set(e.vrai.split("\n")); dire(c.nom + " | $ " + e.commande.slice(0, 160) + (e.codes[0] !== e.codes[1] ? "   [code " + e.codes.join(" / vrai ") + "]" : "") + e.vrai.split("\n").filter(l => !A.has(l)).slice(0, 25).map(l => "\n     vrai : " + l.slice(0, 260)).join("") + e.page.split("\n").filter(l => !B.has(l)).slice(0, 25).map(l => "\n     page : " + l.slice(0, 260)).join("")); } if (process.env.DUREES) console.log(c.nom, Math.round((Date.now() - t) / 1000) + " s"); };
  const file = CAS.filter(c => !c.seul); await Promise.all(Array.from({ length: ensemble }, async () => { while (file.length) await un(file.shift()); })); for (const c of CAS.filter(c => c.seul)) await un(c); return { essais: n, commandes, bons };
}
module.exports = { ouvrir, comparer, lireEssai, net, VERSIONS };

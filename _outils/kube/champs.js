/* Refait kube-champs.js : les champs des objets du cours, tirés de ce qu'un vrai cluster dit de lui-même. Il y faut Gateway API (cloud-provider-kind l'installe) :
     kubectl get --raw /openapi/v2 > openapi.json        puis   node _outils/kube/champs.js openapi.json 1.37
   Une lettre par sorte : s texte, i et I entiers, n nombre, b oui ou non, q quantité (200m, 64Mi), x nombre ou texte, t date, B texte en base64, o n'importe quoi, [ liste, { clés libres. */
"use strict";
const fs = require("fs"), path = require("path"), [fichier, version] = process.argv.slice(2), S = JSON.parse(fs.readFileSync(fichier, "utf8")).definitions;
const RACINES = ["core.v1.Pod", "core.v1.Service", "core.v1.Namespace", "core.v1.Node", "core.v1.ConfigMap", "core.v1.Secret", "core.v1.PersistentVolumeClaim", "core.v1.PersistentVolume", "core.v1.ServiceAccount", "core.v1.ResourceQuota", "core.v1.LimitRange", "apps.v1.Deployment", "apps.v1.ReplicaSet", "apps.v1.StatefulSet", "apps.v1.DaemonSet", "batch.v1.Job", "batch.v1.CronJob", "autoscaling.v2.HorizontalPodAutoscaler", "policy.v1.PodDisruptionBudget", "networking.v1.NetworkPolicy", "networking.v1.Ingress", "rbac.v1.Role", "rbac.v1.RoleBinding", "rbac.v1.ClusterRole", "rbac.v1.ClusterRoleBinding", "storage.v1.StorageClass"].map(n => "io.k8s.api." + n).concat(["GatewayClass", "Gateway", "HTTPRoute"].map(n => "io.k8s.networking.gateway.v1." + n));
const court = n => n.split(".").pop(), vus = {}, D = {}; let champs = 0;
const type = (p, chemin) => {
  if (p.$ref) { const n = p.$ref.split("/").pop(), c = court(n); if (c === "Quantity") return "q"; if (c === "IntOrString") return "x"; if (c === "Time" || c === "MicroTime") return "t"; if (/^(RawExtension|FieldsV1|JSON)$/.test(c)) return "o"; voir(n, c); return c; }
  if (p.type === "array") return "[" + type(p.items, chemin); if (p.type === "object" && p.additionalProperties) return "{" + type(p.additionalProperties, chemin); if (p.type === "object" && p.properties) { const c = chemin; ajouter(c, p); return c; }
  if (p.type === "string") return p.format === "byte" ? "B" : p.format === "date-time" ? "t" : "s"; if (p.type === "integer") return p.format === "int64" ? "I" : "i"; if (p.type === "boolean") return "b"; if (p.type === "number") return "n"; return "o";
};
function ajouter(c, d) { D[c] = {}; for (const [k, p] of Object.entries(d.properties || {})) { champs++; const n = c + k[0].toUpperCase() + k.slice(1); D[c][k] = type(p, n); } }
function voir(n, c) { if (vus[c]) { if (vus[c] !== n) throw new Error("deux " + c + " : " + n + ", " + vus[c]); return; } vus[c] = n; if (!S[n]) throw new Error("absent : " + n); ajouter(c, S[n]); }
for (const r of RACINES) voir(r, court(r));
const t = Object.entries(D).map(([n, F]) => n + ":" + Object.entries(F).map(([k, v]) => k + "=" + v).join(",")).join(";");
fs.writeFileSync(path.join(__dirname, "../../kube-champs.js"), "/* Les champs des objets de Kubernetes " + version + " : type:champ=sorte,…;… Tiré de l'OpenAPI d'un vrai cluster par _outils/kube/champs.js ; ne pas modifier à la main. */\nvar CHAMPS = " + JSON.stringify(t) + ";\nif (typeof module === \"object\" && module.exports) module.exports = CHAMPS;\n");
console.log(Object.keys(D).length + " sortes, " + champs + " champs");

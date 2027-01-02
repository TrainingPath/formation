/* Un faux registre npm, sur cette machine, avec les paquets inventés d'une leçon : pour comparer audit-rapport.js au vrai npm, sans rien demander à npmjs.com. */
"use strict";
const http = require("http"), zlib = require("zlib"), crypto = require("crypto");
/* Une archive .tgz, comme celles du registre : tout est rangé sous « package/ ». */
function archive(fichiers) {
  const B = []; for (const [nom, texte] of Object.entries(fichiers)) { const d = Buffer.from(texte), h = Buffer.alloc(512), champ = (o, t) => h.write(t, o, "latin1"); champ(0, "package/" + nom); champ(100, "000644 \0"); champ(108, "000000 \0"); champ(116, "000000 \0"); champ(124, d.length.toString(8).padStart(11, "0") + " "); champ(136, "00000000000 "); champ(148, "        "); champ(156, "0"); champ(257, "ustar\0" + "00"); champ(148, h.reduce((a, b) => a + b, 0).toString(8).padStart(6, "0") + "\0 "); B.push(h, d, Buffer.alloc((512 - d.length % 512) % 512)); }
  return zlib.gzipSync(Buffer.concat([...B, Buffer.alloc(1024)]));
}
const fichiersDe = (nom, version, p) => ({ "package.json": JSON.stringify({ name: nom, version, type: "module", main: "index.js", ...(p.dependencies ? { dependencies: p.dependencies } : {}), ...(p.scripts ? { scripts: p.scripts } : {}) }, null, 2) + "\n", "index.js": p.code || "export default null;\n", ...p.fichiers });
async function ouvrir(registre, avis = []) {
  const tgz = {}, paquet = (n, v) => tgz[n + "@" + v] || (tgz[n + "@" + v] = archive(fichiersDe(n, v, registre[n][v]))), integrite = (n, v) => "sha512-" + crypto.createHash("sha512").update(paquet(n, v)).digest("base64"), s = http.createServer((q, r) => {
    const M = []; q.on("data", d => M.push(d)); q.on("end", () => {
      const json = (c, o) => { r.writeHead(c, { "Content-Type": "application/json" }); r.end(JSON.stringify(o)); }, u = decodeURIComponent(q.url.split("?")[0]), ici = "http://" + q.headers.host;
      if (u === "/-/npm/v1/security/advisories/bulk") { const b = Buffer.concat(M), voulu = JSON.parse((q.headers["content-encoding"] === "gzip" ? zlib.gunzipSync(b) : b).toString() || "{}"), R = {}; avis.filter(a => voulu[a.paquet]).forEach(a => (R[a.paquet] = R[a.paquet] || []).push({ id: a.id, url: a.url, title: a.titre, severity: a.gravite, vulnerable_versions: a.versions, cwe: [], cvss: { score: 0, vectorString: null } })); return json(200, R); }
      const t = u.match(/^\/(.+)\/-\/.+-(\d[^/]*)\.tgz$/); if (t && registre[t[1]] && registre[t[1]][t[2]]) { r.writeHead(200, { "Content-Type": "application/octet-stream" }); return r.end(paquet(t[1], t[2])); }
      const nom = u.slice(1), P = registre[nom]; if (!P) return json(404, { error: "Not found" }); const V = Object.keys(P), time = { created: P[V[0]].publie, modified: P[V[V.length - 1]].publie }, versions = {};
      for (const v of V) { const a = paquet(nom, v); time[v] = P[v].publie; versions[v] = { name: nom, version: v, type: "module", main: "index.js", ...(P[v].dependencies ? { dependencies: P[v].dependencies } : {}), ...(P[v].scripts ? { scripts: P[v].scripts, hasInstallScript: true } : {}), dist: { tarball: ici + "/" + nom + "/-/" + nom + "-" + v + ".tgz", shasum: crypto.createHash("sha1").update(a).digest("hex"), integrity: integrite(nom, v) } }; }
      json(200, { _id: nom, name: nom, "dist-tags": { latest: V[V.length - 1] }, time, versions });
    });
  });
  await new Promise(ok => s.listen(0, "127.0.0.1", ok)); return { adresse: "http://127.0.0.1:" + s.address().port + "/", integrite, fermer: () => s.close() };
}
module.exports = { ouvrir, archive, fichiersDe };

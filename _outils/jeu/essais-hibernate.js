/* Réglage de BancSpring.java : joue les programmes d'essais-hibernate.md, séparés par « === », et montre ce que répond le vrai Spring. */
const { spawnSync } = require("child_process"), fs = require("fs"), os = require("os"), path = require("path");
process.argv.splice(2, 9, "aucun"); const verif = fs.readFileSync(path.join(__dirname, "../../_verify_jeu.js"), "utf8"), bloc = verif.slice(verif.indexOf("let briques;"), verif.indexOf("const BANCS = {"));
const briques = new Function("fs", "path", "os", "spawnSync", "process", bloc + "; return spring();")(fs, path, os, spawnSync, process), B = path.join(__dirname, "BancSpring.java");
const l = fs.readFileSync(path.join(__dirname, "essais-hibernate.md"), "utf8").replace(/\n$/, "").split(/^===\n/m), clair = t => Buffer.from((t || "").replace(/\?/g, ""), "base64").toString();
const t0 = Date.now(), r = spawnSync("java", [B, briques, B], { cwd: fs.mkdtempSync(path.join(os.tmpdir(), "essai-")), input: l.map(t => Buffer.from(t.replace(/\n$/, "")).toString("base64") + " ").join("\n"), encoding: "utf8", maxBuffer: 1 << 28 });
console.log(briques, fs.readdirSync(briques).map(f => f + " " + fs.readFileSync(path.join(briques, f), "utf8").split(":").length).join(", "));
if (r.status !== 0) console.log("ARRÊT", r.status, r.error, r.stderr.slice(-3000));
r.stdout.trim().split("\n").forEach((x, i) => { const [n, e, s, a] = x.split(" "); console.log("--- " + l[i].split("\n")[0] + "\n" + (+n ? "✗ ligne " + n + " : " + clair(e) : clair(s) + (clair(a) ? "⚠ " + clair(a) : ""))); });
console.log("temps", Date.now() - t0);
/* La leçon 2 ne cite pas les classes dans persistence.xml : avec hibernate-core seul, puis avec hibernate-scan-jandex, sont-elles trouvées ? */
for (const plus of ["", "hibernate-scan-jandex"]) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), "scan-")), dep = (g, a) => "<dependency><groupId>" + g + "</groupId><artifactId>" + a + "</artifactId></dependency>";
  fs.writeFileSync(path.join(d, "pom.xml"), '<project xmlns="http://maven.apache.org/POM/4.0.0"><modelVersion>4.0.0</modelVersion><parent><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-parent</artifactId><version>4.2.1</version><relativePath/></parent><groupId>x</groupId><artifactId>x</artifactId><version>1</version><dependencies>' + dep("org.hibernate.orm", "hibernate-core") + dep("com.mysql", "mysql-connector-j") + (plus ? dep("org.hibernate.orm", plus) : "") + "</dependencies></project>");
  const m = spawnSync("mvn", ["-B", "-q", "dependency:build-classpath", "-Dmdep.outputFile=liste.txt"], { cwd: d, encoding: "utf8" });
  if (m.status !== 0) { console.log("SCAN " + plus + " : introuvable, " + m.stdout.slice(0, 300)); continue; }
  fs.mkdirSync(path.join(d, "c/META-INF"), { recursive: true });
  fs.writeFileSync(path.join(d, "c/META-INF/persistence.xml"), '<persistence xmlns="https://jakarta.ee/xml/ns/persistence" version="3.2"><persistence-unit name="ludothequePU"><properties><property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/scan"/><property name="jakarta.persistence.jdbc.user" value="root"/><property name="jakarta.persistence.jdbc.password" value="root"/><property name="hibernate.hbm2ddl.auto" value="create"/></properties></persistence-unit></persistence>');
  fs.writeFileSync(path.join(d, "Jeu.java"), 'import jakarta.persistence.*; @Entity public class Jeu { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String titre; protected Jeu() { } public Jeu(String t) { titre = t; } public static void main(String[] a) { try { var em = Persistence.createEntityManagerFactory("ludothequePU").createEntityManager(); em.getTransaction().begin(); em.persist(new Jeu("Catan")); em.getTransaction().commit(); System.out.println("trouvée"); } catch (Throwable e) { System.out.println(e); } System.exit(0); } }');
  spawnSync("mysql", ["-uroot", "-proot", "-e", "CREATE DATABASE IF NOT EXISTS scan"]);
  const cp = fs.readFileSync(path.join(d, "liste.txt"), "utf8").trim(), j = spawnSync("javac", ["-d", "c", "-cp", cp, "Jeu.java"], { cwd: d, encoding: "utf8" });
  const e = spawnSync("java", ["-cp", "c:" + cp, "Jeu"], { cwd: d, encoding: "utf8" });
  console.log("SCAN " + (plus || "hibernate-core seul") + " : " + (j.stderr + e.stdout).slice(-300));
}

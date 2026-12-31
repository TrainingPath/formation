/* Compile puis lance les programmes C (banc-c.js c) ou C++ (banc-c.js cpp) des jeux, chacun dans un dossier vide. Reçoit, en JSON, [[texte, entrée, options], …]. Rend, en JSON,
   { ligne, erreur, aussi } quand gcc refuse (aussi : les autres lignes refusées), sinon { sortie, arret } : arret est ce qui l'a fait
   tomber (en C++, l'exception que personne n'attrape et son message), « sans fin », ou rien. options : { averti: true }, un avertissement compte alors comme un refus.
   Chaque programme est surveillé : une case de trop, une mémoire rendue deux fois ou jamais rendue, et il s'arrête en le disant.
   Plusieurs fichiers se séparent par une ligne « // --- tarif.h --- » ; tous les .c sont compilés, ou seulement ceux que nomme une ligne
   « gcc main.c tarif.c -o app ». Un programme sans « #include » reçoit ceux de tous les jours.
   « #include "base.h" » : le vrai MySQL, par sa bibliothèque pour le C, ou pour le C++, dans une base à soi que « // --- base.sql --- » remplit ; ouvrir() rend la connexion.
   MYSQL_MDP : le mot de passe de root, sur cette machine ; ou MYSQL_PRISE, le chemin de sa prise. Sans eux, le programme est ignoré.
   « #include <sodium.h> », « <gtest/gtest.h> », « <catch2/… » : les vraies bibliothèques, si elles sont installées. */
"use strict";
const fs = require("fs"), path = require("path"), { spawnSync } = require("child_process"), { lancer, servir } = require("./banc-commun.js");

const ICI = process.cwd(), lang = process.argv[2];
const SEVERE = ["-Wall", "-Wextra", "-fsanitize=address,undefined", "-fno-sanitize-recover=all"];
const [gcc, reglages, bibliotheques] = {
  c: ["gcc", ["-std=c17", ...SEVERE], "stdio.h stdlib.h string.h math.h stdbool.h ctype.h"],
  cpp: ["g++", ["-std=c++17", "-D_GLIBCXX_ASSERTIONS", ...SEVERE], "iostream iomanip string vector map set memory algorithm numeric functional stdexcept fstream sstream type_traits cstring cstdio cstdlib"]
}[lang], env = Object.assign({}, process.env, { LC_ALL: "C", ASAN_OPTIONS: "color=never", UBSAN_OPTIONS: "color=never" });

/* Ce qu'un programme affiche avant de tomber doit se voir : sa sortie n'attend donc pas dans un tampon. */
fs.writeFileSync("depart.c", "#include <stdio.h>\n__attribute__((constructor)) static void depart(void) { setvbuf(stdout, NULL, _IONBF, 0); }\n");
if (spawnSync("gcc", ["-c", "depart.c", "-o", "depart.o"], { env }).error || spawnSync(gcc, ["--version"], { env }).error) process.exit(3);
/* Les bibliothèques de tous les jours, traduites une fois pour toutes. */
fs.writeFileSync("outils.h", bibliotheques.split(" ").map(b => "#include <" + b + ">\n").join(""));
spawnSync(gcc, [...reglages, "-x", lang === "c" ? "c-header" : "c++-header", "outils.h", "-o", "outils.h.gch"], { env });

function decouper(texte) {                                         // [nom, contenu, ligne de départ]
  const fichiers = [];
  texte.split("\n").forEach((l, i) => { const m = l.match(/^\s*\/\/ --- (\S+) ---\s*$/); if (m || !i) fichiers.push([m ? m[1] : "programme." + lang, [], i]); fichiers[fichiers.length - 1][1].push(l); });
  return fichiers.filter(f => f[1].some(l => l.trim() && !/^\s*\/\/ --- /.test(l)));
}
const { MYSQL_PRISE: prise, MYSQL_MDP: mdp } = process.env;
const BASE_H = lang === "cpp" ? `#include "../outils.h"\n#include <mysql_driver.h>\n#include <mysql_connection.h>
${["statement", "prepared_statement", "resultset", "exception"].map(x => "#include <cppconn/" + x + ".h>\n").join("")}#include <optional>
[[maybe_unused]] static std::unique_ptr<sql::Connection> ouvrir() {
    std::unique_ptr<sql::Connection> con(sql::mysql::get_mysql_driver_instance()->connect(std::getenv("DB_HOST"), std::getenv("DB_USER"), std::getenv("DB_PASSWORD")));
    con->setSchema(std::getenv("DB_NAME"));
    return con;
}
` : `#include <mysql/mysql.h>\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>
__attribute__((unused)) static MYSQL *ouvrir(void) {
    MYSQL *c = mysql_init(NULL);
    if (!mysql_real_connect(c, getenv("DB_HOST"), getenv("DB_USER"), getenv("DB_PASSWORD"), getenv("DB_NAME"), 0, NULL, 0)) { puts(mysql_error(c)); exit(1); }
    mysql_set_character_set(c, "utf8mb4");
    return c;
}
`;
const sql = ordres => lancer("mysql", ["-uroot", ...(prise ? ["--socket=" + prise] : ["-h127.0.0.1"]), "--default-character-set=utf8mb4"], ICI, ordres, 60000, { ...env, MYSQL_PWD: mdp || "" });

const AUTRES = { "sodium.h": ["-lsodium"], "gtest/gtest.h": ["-lgtest"], "catch2/catch_test_macros.hpp": ["-lCatch2Main", "-lCatch2"] };

async function juger([texte, entree, options], i) {
  if (Object.keys(AUTRES).some(b => texte.includes("<" + b + ">") && !fs.existsSync("/usr/include/" + b))) return null;
  if (!texte.includes('#include "base.h"')) return compiler(texte, entree, options, i, env);
  if (!prise && mdp === undefined || !fs.existsSync("/usr/include/" + (lang === "cpp" ? "mysql_driver.h" : "mysql/mysql.h"))) return null;
  const nom = "jeu_c_" + process.pid + "_" + i, [, ordres] = texte.match(/^\/\/ --- base\.sql ---\n([^]*?)(?=^\/\/ --- |(?![^]))/m) || [];
  const r = await sql("CREATE DATABASE " + nom + "; USE " + nom + ";\n" + (ordres || ""));
  const rendu = r.code ? { ligne: 0, erreur: r.bruit.trim(), aussi: [] } : await compiler(texte, entree, options, i, { ...env, ...(prise ? { DB_HOST: "localhost", MYSQL_UNIX_PORT: prise } : { DB_HOST: "127.0.0.1" }), DB_USER: "root", DB_PASSWORD: mdp || "", DB_NAME: nom });
  await sql("DROP DATABASE IF EXISTS " + nom);
  return rendu;
}
async function compiler(texte, entree, options, i, env) {
  const dossier = path.join(ICI, String(i)), ordre = texte.match(/^g(?:cc|\+\+) .*$/m), fichiers = decouper(texte.replace(/^g(?:cc|\+\+) .*$/m, ""));
  fs.mkdirSync(dossier);
  for (const [nom, lignes] of fichiers) fs.writeFileSync(path.join(dossier, nom), lignes.join("\n") + "\n");
  if (env.DB_NAME) fs.writeFileSync(path.join(dossier, "base.h"), BASE_H);
  const c = await lancer(gcc, [...reglages, ...(texte.includes("#include") ? [] : ["-include", path.join(ICI, "outils.h")]), ...(ordre ? ordre[0].match(/\S+\.(?:cpp|[ch])\b/g) || [] : fichiers.map(f => f[0]).filter(n => /\.c(pp)?$/.test(n))), path.join(ICI, "depart.o"), "-o", "programme", "-lm", ...(env.DB_NAME ? [lang === "cpp" ? "-lmysqlcppconn" : "-lmysqlclient"] : []), ...Object.keys(AUTRES).filter(b => texte.includes("<" + b + ">")).flatMap(b => AUTRES[b])], dossier, "", 60000, env);
  const dites = [...c.bruit.matchAll(/^([^\s:]+):(\d+):\d+: (fatal error|error|warning): (.*)$/gm)].filter(m => m[3] !== "warning" || (options || {}).averti).map(([, nom, l, , quoi]) => { const f = fichiers.find(x => x[0] === nom); return [f ? f[2] + +l : 0, quoi]; });
  const la = [...new Set(dites.map(d => d[0]).filter(Boolean))];                       // zéro : la remarque vise une bibliothèque
  if (dites.length || c.code) return { ligne: la[0] || 0, erreur: dites.length ? dites[0][1] : c.bruit.trim().split("\n").slice(-2)[0], aussi: la.slice(1) };
  const r = await lancer("./programme", [], dossier, entree, 4000, env), mal = r.bruit.match(/ERROR: \w+Sanitizer: (?:attempting )?(detected memory leaks|[\w-]+)|runtime error: (.*)|instance of '(.*'(?:\s+what\(\): .*)?)|(Assertion .* failed)/);
  return { sortie: r.sortie, arret: r.sansFin ? "sans fin" : mal ? mal[1] || mal[2] || mal[3] || mal[4] : r.signal || "" };
}

servir(juger);

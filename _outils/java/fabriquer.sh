#!/bin/bash
# Refait java-moteur.js à la racine du site : javac (OpenJDK 25) et TeaVM, compilés en WebAssembly par le paquet @live-codes/java-wasm, en un seul fichier.
# À relancer pour changer de version : modifier le numéro, puis « bash _outils/java/fabriquer.sh ».
set -e
V=0.1.0
ICI=$(cd "$(dirname "$0")" && pwd); D=$(mktemp -d); cd "$D"; npm pack --silent @live-codes/java-wasm@$V > /dev/null; tar xzf ./*.tgz
node -e '
const fs = require("fs"), z = require("zlib"), [, ICI, V] = process.argv, T = "package/dist/teavm/", serrer = f => z.deflateRawSync(fs.readFileSync(T + f), { level: 9 }).toString("base64");
const chargeur = fs.readFileSync(T + "compiler.wasm-runtime.js", "utf8"), m = chargeur.match(/export\s*\{([^}]*)\};?\s*$/), load = m[1].match(/(\w+) as load/)[1];
const crochet = "supplyStackDeobfuscator(e){r.stackDeobfuscator=e}"; if (chargeur.split(crochet).length !== 2) throw new Error("le chargeur a changé : où est supplyStackDeobfuscator ?");     // de quoi retrouver la ligne d\u0027une erreur que WebAssembly signale lui-même
const code = "const TeaVM=(()=>{" + chargeur.slice(0, m.index).replace(crochet, "supplyStackDeobfuscator(e){r.stackDeobfuscator=self.DEPILER=e}") + ";return{load:" + load + "}})();\n" + fs.readFileSync(ICI + "/ouvrier.js", "utf8");
fs.writeFileSync(ICI + "/../../java-moteur.js", "/* javac (OpenJDK 25) et TeaVM, compilés en WebAssembly : @live-codes/java-wasm " + V + ", en un seul fichier fabriqué par _outils/java/fabriquer.sh. Ne pas le modifier à la main.\n   Licences : Apache 2.0 pour TeaVM ; GNU GPL version 2 avec l\u0027exception Classpath pour javac et sa bibliothèque. Les textes, et où trouver les sources : java-licences.txt. */\n"
  + "self.JAVA_MOTEUR = " + JSON.stringify({ code, javac: serrer("compiler.wasm"), biblio: serrer("runtime-classlib-teavm.bin"), api: serrer("compile-classlib-teavm.bin"), lignes: serrer("compiler.wasm-deobfuscator.wasm") }) + ";\n");
fs.writeFileSync(ICI + "/../../java-licences.txt", fs.readFileSync("package/THIRD-PARTY-NOTICES.md", "utf8").trim() + "\n\n---\n\n# Apache License 2.0 (TeaVM, teavm-javac, @live-codes/java-wasm)\n\n" + fs.readFileSync("package/LICENSE", "utf8"));
' "$ICI" $V
rm -rf "$D"; ls -la "$ICI/../../java-moteur.js" "$ICI/../../java-licences.txt"

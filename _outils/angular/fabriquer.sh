#!/bin/bash
# Refait angular.js à la racine du site : le vrai Angular et RxJS, Sucrase qui enlève les types, et le expect de Vitest, en un seul fichier.
# À relancer pour changer de version : modifier les numéros, puis « bash _outils/angular/fabriquer.sh ».
set -e
NG=22.3.4 RXJS=7.8.2 SUCRASE=3.35.1 VITEST=5.1.2 ESBUILD=0.28.2
ICI=$(cd "$(dirname "$0")" && pwd); D=${ATELIER_NG:-$(mktemp -d)}; mkdir -p "$D"; cd "$D"
[ -f package.json ] || npm init -y > /dev/null
npm i --no-audit --no-fund --save-exact @angular/{core,common,compiler,platform-browser,forms,router}@$NG rxjs@$RXJS sucrase@$SUCRASE @vitest/{expect,spy}@$VITEST esbuild@$ESBUILD > /dev/null
cp "$ICI/entree.js" entree.js
printf '/* Angular %s (https://angular.dev), RxJS %s, Sucrase %s et le expect de Vitest %s, en un seul fichier fabriqué par _outils/angular/fabriquer.sh :\n   ne pas le modifier à la main. Les licences (MIT et Apache 2.0) sont dans angular-licences.txt. */' $NG $RXJS $SUCRASE $VITEST > tete.txt
npx esbuild entree.js --bundle --minify --format=iife --target=es2022 --legal-comments=none --charset=utf8 --banner:js="$(cat tete.txt)" --outfile="$ICI/../../angular.js" --metafile=contenu.json
node -e '
const fs = require("fs"), P = new Set(Object.keys(JSON.parse(fs.readFileSync("contenu.json")).inputs).map(f => (f.match(/node_modules\/((?:@[^\/]+\/)?[^\/]+)\//) || [])[1]).filter(Boolean));
fs.writeFileSync(process.argv[1], [...P].sort().map(p => { const f = fs.readdirSync("node_modules/" + p).find(x => /^licen[sc]e/i.test(x)), v = JSON.parse(fs.readFileSync("node_modules/" + p + "/package.json")); return "===== " + p + " " + v.version + " (" + v.license + ")\n\n" + (f ? fs.readFileSync("node_modules/" + p + "/" + f, "utf8").trim() : "(texte non joint par le paquet)") + "\n"; }).join("\n"));
' "$ICI/../../angular-licences.txt"

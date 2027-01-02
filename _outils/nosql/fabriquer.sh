#!/bin/bash
# Fabrique mingo.js, à la racine : la bibliothèque mingo (licence MIT), qui comprend les filtres, les modifications et les agrégations
# de MongoDB, rangée dans une fonction. mongo.js s'en sert, dans la page et dans les contrôles. À relancer pour changer de version.
set -e
VERSION=7.2.8 ICI=$(cd "$(dirname "$0")/../.." && pwd) T=$(mktemp -d)
cd "$T" && npm pack --silent "mingo@$VERSION" > /dev/null && tar xzf mingo-*.tgz
{ echo "/* mingo $VERSION — https://github.com/kofrasa/mingo"; sed 's/^/   /; s/ *$//' package/LICENSE; echo "   Fabriqué par _outils/nosql/fabriquer.sh : ne pas modifier à la main. */"
  echo "var MINGO = function () {"; cat package/dist/mingo.min.js; echo; echo "return mingo; };"
  echo 'if (typeof module === "object" && module.exports) module.exports = MINGO;'; } > "$ICI/mingo.js"
rm -rf "$T"; wc -c "$ICI/mingo.js"

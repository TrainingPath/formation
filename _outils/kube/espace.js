/* L'ouvrier de kube.js, dans Node : le même code, mot pour mot, que celui qui tourne dans la page. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), R = path.join(__dirname, "../.."), APPLICATION = fs.readFileSync(path.join(R, "cours-kubernetes/billetterie.mjs"), "utf8");
module.exports = () => {
  const [Y, CH, C, K, REDIS] = ["kube-yaml", "kube-champs", "kube-cluster", "kube-ctl", "redis"].map(f => require(path.join(R, f + ".js"))), ctx = vm.createContext({ console, Intl, TextEncoder, TextDecoder, IMMEDIAT: setImmediate }); vm.runInContext(require(path.join(R, "kube.js")).source(Y, CH, C, K, REDIS), ctx);
  const O = vm.runInContext("OUTIL", ctx); return { faire: ({ F, x, buts }) => O.faire({ F, x: { ...x, montrer: x.montrer && String(x.montrer), application: APPLICATION }, buts: (buts || []).map(([d, b]) => [d, String(b)]) }) };
};
module.exports.APPLICATION = APPLICATION;

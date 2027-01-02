/* L'ouvrier de nosql.js, sans navigateur : le même code, dans un espace à part. faire(…) joue des fichiers, des ordres et des buts, comme la page. */
"use strict";
const vm = require("vm"), path = require("path"), R = n => require(path.join(__dirname, "../..", n)), CARNET = R("cours-nosql/carnet.js");
module.exports = () => { const x = vm.createContext({ Intl, TextEncoder, TextDecoder, IMMEDIAT: setImmediate }); vm.runInContext(R("nosql.js").source(R("mingo.js"), R("mongo.js"), R("redis.js")), x); return x.OUTIL; };
const JEUX = { carnet: () => [CARNET(1), CARNET(2)], vide: () => [{}, null], mesures: () => [{ mesures: CARNET.mesures(1440) }, null] };
/* Les données que nomme un exercice : [celles de la leçon, les mêmes mélangées]. */
module.exports.donnees = x => { const d = x.donnees ?? "carnet"; if (typeof d !== "string") return [d, x.autre || null]; const T = d.split("+").map(k => JEUX[k]()); return [Object.assign({}, ...T.map(t => t[0])), T.every(t => t[1]) ? Object.assign({}, ...T.map(t => t[1])) : null]; };

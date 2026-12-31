/* Le vrai Angular, tel qu'il est publié, avec de quoi lire du TypeScript dans la page : c'est la source d'angular.js.
   fabriquer.sh en fait un seul fichier. NG.lancer(fichiers) démarre l'application écrite par l'élève dans <app-root>. */
import "@angular/compiler";
import * as core from "@angular/core";
import * as interop from "@angular/core/rxjs-interop";
import * as common from "@angular/common";
import * as http from "@angular/common/http";
import { MockLocationStrategy } from "@angular/common/testing";
import frBE from "@angular/common/locales/fr-BE";
import * as platform from "@angular/platform-browser";
import * as forms from "@angular/forms";
import * as signaux from "@angular/forms/signals";
import * as router from "@angular/router";
import * as rxjs from "rxjs";
import * as essais from "@angular/core/testing";
import * as essaisHttp from "@angular/common/http/testing";
import * as essaisRouteur from "@angular/router/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import * as chai from "chai";
import { JestAsymmetricMatchers, JestChaiExpect, JestExtend, setState } from "@vitest/expect";
import { fn, spyOn } from "@vitest/spy";
import { transform } from "sucrase";
import { parse } from "sucrase/dist/esm/parser/index.js";
import { TokenType as tt } from "sucrase/dist/esm/parser/tokenizer/types.js";

const SIGNAUX = { input: 1, model: 1, output: 1, outputFromObservable: 1, viewChild: 1, viewChildren: 1, contentChild: 1, contentChildren: 1 }, MODIFICATEURS = /^(public|private|protected|readonly|static|override|declare|accessor|async|abstract|get|set)$/;

/* Les navigateurs ne connaissent pas les décorateurs, et Angular doit savoir d'avance quelles propriétés sont des input(),
   des output()… Dans un vrai projet, « ng » s'en charge en compilant. Ici, chaque décorateur est déplacé dans un bloc
   « static » à la fin de sa classe, sans changer aucune ligne de place : les numéros des erreurs restent justes. */
function decorateurs(code) {
  const T = parse(code, false, true, false).tokens, dit = i => T[i] ? code.slice(T[i].start, T[i].end) : "", texte = (i, j) => code.slice(T[i].start, T[j].end);
  const OUVRE = new Set([tt.parenL, tt.braceL, tt.bracketL, tt.dollarBraceL]), FERME = new Set([tt.parenR, tt.braceR, tt.bracketR]);
  const pair = i => { let p = 0; for (let j = i; j < T.length; j++) { if (OUVRE.has(T[j].type)) p++; else if (FERME.has(T[j].type) && !--p) return j; } return T.length - 1; };
  const morceaux = i => { const fin = pair(i), L = []; let a = i + 1, p = 0; for (let j = i + 1; j <= fin; j++) { if (OUVRE.has(T[j].type)) p++; else if (FERME.has(T[j].type) && j < fin) p--; if ((T[j].type === tt.comma && !p) || j === fin) { if (j > a) L.push([a, j - 1]); a = j + 1; } } return L; };
  const coupes = [];                                                                            // [début, fin, texte de remplacement]
  const decorateur = i => { let j = i + 1; while (dit(j + 1) === ".") j += 2; if (T[j + 1] && T[j + 1].type === tt.parenL) j = pair(j + 1); return j; };
  const blanc = (a, b) => code.slice(a, b).replace(/[^\n]/g, " ");
  const lireDecorateurs = i => { const L = []; while (T[i] && T[i].type === tt.at) { const j = decorateur(i); L.push(code.slice(T[i].start + 1, T[j].end)); coupes.push([T[i].start, T[j].end, blanc(T[i].start, T[j].end)]); i = j + 1; } return [L, i]; };

  function classe(i, siens) {                                                                   // i : le mot « class »
    let a = i; while (!(T[a].type === tt.braceL && !T[a].isType)) { if (a >= T.length - 1) return a; a++; }
    const fin = pair(a), S = [];
    for (let j = a + 1; j < fin;) {
      let deco; [deco, j] = lireDecorateurs(j);
      while (MODIFICATEURS.test(dit(j)) && !/^[(=:;!?]$/.test(dit(j + 1)) && !(T[j + 1] && T[j + 1].type === tt.parenL)) j++;
      const nom = dit(j), cle = JSON.stringify(nom.replace(/^['"]|['"]$/g, ""));
      deco.forEach(d => S.push((/\)$/.test(d) ? d : d + "()") + "(this.prototype, " + cle + ");"));
      if (nom === "constructor" && siens.length) {
        const types = morceaux(j + 1).map(([x, y]) => { let k = x; while (k <= y && dit(k) !== ":") k++; const inject = code.slice(T[x].start, T[y].end).match(/@Inject\(\s*([\w.]+)\s*\)/); return inject ? inject[1] : k < y ? dit(k + 1) : "undefined"; });
        if (types.length) S.push("this.ctorParameters = () => [" + types.map(t => "{ type: " + t + " }").join(", ") + "];");
        morceaux(j + 1).forEach(([x]) => lireDecorateurs(x));
      }
      let k = j, p = 0, egal = -1; for (; k < fin; k++) {                                         // jusqu'au membre suivant
        if (OUVRE.has(T[k].type)) p++; else if (FERME.has(T[k].type)) { p--; if (!p && T[k].type === tt.braceR && egal < 0) { k++; break; } }
        if (!p && T[k].type === tt.eq && egal < 0) egal = k;
        if (!p && T[k].type === tt.semi) { k++; break; }
        if (!p && k > j && egal >= 0 && k > egal + 1 && T[k + 1] && code.slice(T[k].end, T[k + 1].start).includes("\n") && !/^[.([+\-*/?:&|`]/.test(dit(k + 1)) && !/^[=+\-*/?:&|(,.]$/.test(dit(k))) { k++; break; }
        if (!p && egal < 0 && k > j && T[k + 1] && T[k].type !== tt.colon && code.slice(T[k].end, T[k + 1].start).includes("\n") && !OUVRE.has(T[k + 1].type) && !T[k + 1].isType && T[k + 1].type !== tt.eq && !FERME.has(T[k].type)) { k++; break; }
      }
      if (egal > 0 && SIGNAUX[dit(egal + 1)]) {
        const f = dit(egal + 1), requis = dit(egal + 2) === "." && dit(egal + 3) === "required"; let o = egal + 2; while (o < k && !(T[o].type === tt.parenL && !T[o].isType)) o++;
        const args = o < k ? morceaux(o).map(([x, y]) => texte(x, y)) : [], alias = (args.join(" ").match(/\balias\s*:\s*(['"][^'"]+['"])/) || [])[1] || cle;
        if (f === "input" || f === "model") S.push("NG.core.Input({ isSignal: true, alias: " + alias + ", required: " + requis + " })(this.prototype, " + cle + ");");
        if (f === "model") S.push("NG.core.Output(" + alias + ' + "Change")(this.prototype, ' + cle + ");");
        if (/^output/.test(f)) S.push("NG.core.Output(" + alias + ")(this.prototype, " + cle + ");");
        if (/^(view|content)Child/.test(f)) S.push("NG.core." + f[0].toUpperCase() + f.slice(1) + "(" + args[0] + ", { ..." + (args[1] || "{}") + ", isSignal: true })(this.prototype, " + cle + ");");
      }
      j = k > j ? k : j + 1;
    }
    siens.slice().reverse().forEach(d => S.push((/\)$/.test(d) ? d : d + "()") + "(this);"));
    if (S.length) coupes.push([T[fin].start, T[fin].start, " static { " + S.join(" ") + " } "]);
    return fin;
  }

  for (let i = 0; i < T.length; i++) {
    if (T[i].type === tt.at) { let L; [L, i] = lireDecorateurs(i); while (/^(export|default|abstract)$/.test(dit(i))) i++; if (T[i] && T[i].type === tt._class) i = classe(i, L); }
    else if (T[i].type === tt._class) i = classe(i, []);
  }
  return coupes.sort((x, y) => y[0] - x[0] || y[1] - x[1]).reduce((c, [a, b, t]) => c.slice(0, a) + t + c.slice(b), code);
}

const MODULES = { "@angular/core": core, "@angular/core/rxjs-interop": interop, "@angular/common": common, "@angular/common/http": http, "@angular/common/locales/fr-BE": { __esModule: true, default: frBE },
  "@angular/platform-browser": platform, "@angular/forms": forms, "@angular/forms/signals": signaux, "@angular/router": router, "rxjs": rxjs, "rxjs/operators": rxjs,
  "@angular/core/testing": essais, "@angular/common/http/testing": essaisHttp, "@angular/router/testing": essaisRouteur };

const chemin = (de, vers) => { const p = de.split("/").slice(0, -1); vers.split("/").forEach(x => { if (x === "..") p.pop(); else if (x !== ".") p.push(x); }); return p.join("/"); };

/* Un fichier .ts devient une fonction. Le modèle et les styles rangés dans leurs propres fichiers y sont recopiés. */
function compiler(nom, fichiers) {
  const joint = (quoi, adresse) => { const f = chemin(nom, adresse); if (!(f in fichiers)) throw new Error("NG2008: Could not find " + quoi + " file '" + adresse + "'."); return JSON.stringify(fichiers[f]); };
  const code = decorateurs(fichiers[nom])
    .replace(/\btemplateUrl\s*:\s*(['"`])([^'"`]+)\1/g, (m, g, a) => "template: " + joint("template", a))
    .replace(/\bstyleUrl\s*:\s*(['"`])([^'"`]+)\1/g, (m, g, a) => "styles: " + joint("stylesheet", a))
    .replace(/\bstyleUrls\s*:\s*\[([^\]]*)\]/g, (m, l) => "styles: [" + (l.match(/['"`][^'"`]+['"`]/g) || []).map(a => joint("stylesheet", a.slice(1, -1))).join(", ") + "]");
  return transform(code, { transforms: ["typescript", "imports"], filePath: nom }).code;
}

let appli = null, adresse = null;
const configurer = config => ({ ...config, providers: [...((config && config.providers) || []), { provide: common.LocationStrategy, useFactory: () => (adresse = Object.assign(new MockLocationStrategy(), { internalPath: NG.depart || "/" })) }] });

/* Les fichiers de l'élève, reliés entre eux par leurs import. « globaux » : ce qu'ils trouvent sans l'importer, comme expect. */
function relier(fichiers, propres = {}, globaux = {}) {
  const faits = {}, noms = Object.keys(fichiers), mots = Object.keys(globaux);
  return function requerir(de) {
    return vers => {
      if (propres[vers]) return propres[vers];
      if (MODULES[vers]) return MODULES[vers];
      if (!/^\./.test(vers)) throw new Error("Cannot find module '" + vers + "'");
      const base = chemin(de, vers), f = noms.find(n => n === base + ".ts" || n === base + "/index.ts");
      if (!f) throw new Error("Cannot find module '" + vers + "' (" + de + ")");
      if (faits[f]) return faits[f].exports;
      const m = faits[f] = { exports: {} };
      new Function("require", "exports", "module", ...mots, compiler(f, fichiers) + "\n//# sourceURL=" + f).call(undefined, requerir(f), m.exports, m, ...mots.map(k => globaux[k]));
      return m.exports;
    };
  };
}

/* Lance les fichiers { "app.ts": "…", "app.html": "…" }. Sans main.ts, la classe App d'app.ts est démarrée, avec app.config.ts s'il existe. */
async function lancer(fichiers, depart = "/") {
  arreter(); NG.depart = depart;
  const requerir = relier(fichiers, { "@angular/platform-browser": { ...platform, bootstrapApplication: async (c, config) => (appli = await platform.bootstrapApplication(c, configurer(config))) } });
  const r = requerir("main.ts");
  if (fichiers["main.ts"] !== undefined) { r("./main"); for (let i = 0; i < 100 && !appli; i++) await new Promise(x => NG.minuteur(x, 5)); if (!appli) return null; }
  else {
    const { App } = r("./app"); if (!App) throw new Error("app.ts n'exporte pas de classe « App »");
    appli = await platform.bootstrapApplication(App, configurer(fichiers["app.config.ts"] !== undefined ? r("./app.config").appConfig : undefined));
  }
  await appli.whenStable();
  return appli;
}
function arreter() { if (appli) try { appli.destroy(); } catch (e) { /* une application en panne se détruit mal : on repart de zéro */ } appli = null; adresse = null; }

/* Les tests de l'élève (*.spec.ts), avec le vrai TestBed d'Angular et le vrai expect de Vitest. Rend [{ nom, ok, message }]. */
[JestExtend, JestChaiExpect, JestAsymmetricMatchers].forEach(m => chai.use(m));
const expect = Object.assign((v, m) => chai.expect(v, m), chai.expect);
let pret = false;
async function tester(fichiers) {
  if (!pret) { essais.getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting()); setState({ assertionCalls: 0, isExpectingAssertions: false, isExpectingAssertionsError: null, expectedAssertionsNumber: null, expectedAssertionsNumberErrorGen: null }, expect); pret = true; }
  const T = [], titres = [], avant = [[]], apres = [[]], dernier = l => l[l.length - 1];
  const describe = (nom, f) => { titres.push(nom); avant.push([]); apres.push([]); try { f(); } finally { titres.pop(); avant.pop(); apres.pop(); } };
  const it = (nom, f) => T.push({ nom: [...titres, nom].join(" > "), f, avant: avant.slice(), apres: apres.slice() });
  const requerir = relier(fichiers, {}, { describe, it, test: it, expect, beforeEach: f => dernier(avant).push(f), afterEach: f => dernier(apres).push(f), vi: { fn, spyOn } })("tests.ts");
  Object.keys(fichiers).filter(f => /\.spec\.ts$/.test(f)).forEach(f => requerir("./" + f.replace(/\.ts$/, "")));
  const R = [];
  for (const t of T) {
    let message = "";
    try { essais.getTestBed().resetTestingModule(); for (const f of t.avant.flat()) await f(); await t.f(); } catch (e) { message = e.message || String(e); }
    try { for (const f of t.apres.flat()) await f(); essais.getTestBed().resetTestingModule(); } catch (e) { message = message || e.message; }
    R.push({ nom: t.nom, ok: !message, message });
  }
  return R;
}

globalThis.NG = { version: core.VERSION.full, core, lancer, tester, arreter, compiler, decorateurs, minuteur: setTimeout.bind(globalThis),
  calme: () => appli ? appli.whenStable() : Promise.resolve(), adresse: () => adresse ? adresse.internalPath : NG.depart || "/", suivre: f => { if (adresse) { const { pushState, replaceState } = adresse; adresse.pushState = function () { pushState.apply(this, arguments); f(this.internalPath, true); }; adresse.replaceState = function () { replaceState.apply(this, arguments); f(this.internalPath, false); }; } },
  aller: async url => { if (adresse) { adresse.simulatePopState(url); await appli.whenStable(); } } };

#!/usr/bin/env node
/*
 * _verify_entrainement.js — Vérificateur de la section « Entraînement du jour ».
 *
 * Le risque de cette section n'est pas qu'elle plante : c'est qu'elle soit
 * PLAUSIBLE ET CREUSE. Trois exercices interchangeables, cinq indices qui
 * paraphrasent la même phrase, une solution qui traîne déjà dans l'énoncé, un
 * champ `tests` inventé pour un langage que rien n'exécute. Tout cela s'affiche
 * très bien et n'apprend rien. Ce fichier existe pour rendre ces quatre fautes
 * impossibles à committer.
 *
 * CONTRÔLES
 *   1. Structure       — 3 exercices, niveaux 1/2/3, champs requis non vides.
 *   2. Indices         — exactement 5, non vides, tous distincts.
 *   3. Anti-paraphrase — deux indices trop proches (recouvrement de vocabulaire)
 *                        sont refusés : ce ne sont pas cinq marches, c'est une.
 *   4. Anti-fuite      — aucune ligne de code de la solution ne se retrouve dans
 *                        l'énoncé, le principe, un indice ou la checklist.
 *                        C'EST LE CONTRÔLE LE PLUS IMPORTANT DU FICHIER : le
 *                        site a déjà eu des encadrés qui donnaient la réponse.
 *   5. Contrat de style— au moins un exercice avec sous-questions, au moins un
 *                        avec question de réflexion, énoncés d'une longueur
 *                        décente (C1, C4, C5 du contrat consigné au CHANGELOG).
 *   6. Tests honnêtes  — champ `tests` présent SI ET SEULEMENT SI le langage
 *                        figure dans EXECUTABLES ; et pour ceux-là, la solution
 *                        de référence est EXÉCUTÉE et doit passer ses tests.
 *                        Si l'outil du langage manque sur cette machine, les
 *                        corrigés concernés ne sont pas rejoués — et le rapport
 *                        le dit, plutôt que de laisser croire à un vert complet
 *                        (sur GitHub, où tous les outils sont là, c'est un échec).
 *                        C# et assembleur n'ont pas de tests : leur corrigé doit
 *                        au moins compiler (COMPILABLES).
 *   7. Unicité         — numéros et clés localStorage uniques dans tout le site.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const ROOT = __dirname;
// Langages réellement exécutables par ce vérificateur. Tout le reste doit se
// passer de `tests` : un test qui ne tourne jamais est un mensonge affiché.
// Chaque entrée dit avec quelle commande on constate que l'outil est là. Si
// l'outil manque sur cette machine, on ne fait PAS semblant : les exercices du
// langage ne sont pas rejoués et le rapport final le dit en toutes lettres.
// `versionMin` : version majeure minimale exigee. Le cours Java enseigne Java 21
// et ses corriges emploient les collections sequencees (getFirst, getLast,
// reversed) apparues dans cette version. Compiles sur un JDK 17, ils echouent
// par quinze « cannot find symbol » successifs — un message qui envoie chercher
// l'erreur dans le code alors qu'elle est dans l'environnement. On verifie donc
// la version AVANT de compiler quoi que ce soit, et on le dit clairement.
const EXECUTABLES = {
  python: { outil: "python3", sonde: ["python3", ["-c", "pass"]] },
  java:   { outil: "javac",   sonde: ["java", ["-version"]], versionMin: 21 },
  php:    { outil: "php",     sonde: ["php", ["-v"]] },
  c:      { outil: "gcc",     sonde: ["gcc", ["--version"]] },
  cpp:    { outil: "g++",     sonde: ["g++", ["--version"]] },
};
// Langages sans tests : aucun n'est montré à l'élève, mais le corrigé doit passer
// son propre outil. Un corrigé qui ne compile pas n'en est pas un. label-orphan : sans lui, NASM
// prend une instruction mal tapée (« syscal ») pour une étiquette et l'accepte.
const COMPILABLES = {
  csharp: { outil: "SDK .NET 10", sonde: ["dotnet", ["--version"]], source: "prog.cs", commande: () => require("./_csharp.js")() },
  asm:    { outil: "nasm",    sonde: ["nasm", ["-v"]], source: "prog.asm", commande: () => ["nasm", "-felf64", "-Werror=label-orphan", "prog.asm", "-o", "prog.o"] },
};
const OUTILS = Object.assign({}, EXECUTABLES, COMPILABLES);

/* Version majeure de l'outil, ou null si on ne sait pas la lire.
   ATTENTION : `java -version` ecrit sur stderr, pas sur stdout. Une premiere
   version de cette fonction lisait stdout et renvoyait donc toujours null,
   ce qui desactivait silencieusement le controle — exactement le genre de
   garde-fou qui rassure sans rien garder. On lit les DEUX flux. */
function versionMajeure(lang) {
  const s = OUTILS[lang].sonde;
  const r = require("child_process").spawnSync(s[0], s[1], { encoding: "utf8", timeout: 30000 });
  const brut = String((r.stdout || "") + "\n" + (r.stderr || ""));
  const m = brut.match(/version "?(\d+)/) || brut.match(/\b(\d+)\.\d+\.\d+/);
  return m ? parseInt(m[1], 10) : null;
}
function outilPresent(lang) {
  const s = OUTILS[lang].sonde;
  try { execFileSync(s[0], s[1], { stdio: "ignore", timeout: 30000 }); }
  catch (e) { return false; }
  if (COMPILABLES[lang] && !COMPILABLES[lang].commande()) return false;   // .NET présent, mais pas le 10
  const min = OUTILS[lang].versionMin;
  if (min) {
    const v = versionMajeure(lang);
    if (v !== null && v < min) {
      ko("[" + lang + "] version " + v + " detectee, " + min + " exigee par le cours. " +
         "Les corriges emploient des constructions absentes de cette version : ils ne " +
         "compileront pas, et les erreurs signaleront le code alors que le probleme est " +
         "l'environnement. Mets a jour le JDK (workflow : java-version \"" + min + "\").");
      return false;
    }
  }
  return true;
}
/* Empreinte de l'outil : sa version exacte. Elle entre dans la clé du cache,
   pour qu'une mise à jour du JDK ou de Python fasse tout rejouer plutôt que de
   laisser croire qu'on a vérifié sur la version actuelle. */
const empreintes = {};
function empreinteOutil(lang) {
  if (empreintes[lang] === undefined) {
    const s = OUTILS[lang].sonde;
    try {
      const r = require("child_process").execFileSync(s[0], s[1],
        { encoding: "utf8", timeout: 30000, stdio: ["ignore", "pipe", "pipe"] });
      empreintes[lang] = String(r).trim().split("\n")[0];
    } catch (e) {
      empreintes[lang] = (e && e.stderr ? String(e.stderr) : "").trim().split("\n")[0] || "inconnue";
    }
  }
  return empreintes[lang];
}

/* ------------------------------------------------------- cache d'exécution */
/* Le cache vit dans le dossier temporaire du système, JAMAIS dans le dépôt :
   un fichier d'état commité par mégarde serait exactement l'artefact que ce
   projet s'interdit. Le prix est qu'il repart froid après un redémarrage —
   c'est-à-dire que tout est rejoué, ce qui est le sens sûr de l'erreur. */
const CACHE = path.join(require("os").tmpdir(), "entr-corriges-verifies.json");
let cacheModifie = false;
const cache = (function () {
  try { return new Set(JSON.parse(fs.readFileSync(CACHE, "utf8"))); }
  catch (e) { return new Set(); }
})();
function cleCorrige(lang, empreinte, x) {
  const brut = JSON.stringify([lang, empreinte, x.solution, x.tests, x.stdin || []]);
  return require("crypto").createHash("sha256").update(brut).digest("hex");
}
function ecrireCache() {
  if (!cacheModifie) return;
  try { fs.writeFileSync(CACHE, JSON.stringify([...cache]), "utf8"); }
  catch (e) { /* un cache non écrit n'est pas une faute : tout sera rejoué */ }
}
const SEUIL_PARAPHRASE = 0.72;   // recouvrement de vocabulaire toléré entre 2 indices
const MIN_ENONCE = 120;          // en dessous, c'est un télégramme
const MIN_LIGNE_FUITE = 26;      // longueur à partir de laquelle une ligne compte

const problemes = [];
const notes = [];
function ko(m) { problemes.push(m); }

/* ------------------------------------------------------------------ outils */
function sansBalises(s) {
  return String(s).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}
function norm(s) {
  return sansBalises(s).toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, " ").trim();
}
function mots(s) {
  return norm(s).split(/[^a-z0-9_]+/).filter(w => w.length > 3);
}
/* Recouvrement de vocabulaire : |A ∩ B| / min(|A|,|B|). On divise par le plus
   court, sinon un indice long et un indice court quasi identiques passeraient. */
function recouvrement(a, b) {
  const A = new Set(mots(a)), B = new Set(mots(b));
  if (!A.size || !B.size) return 0;
  let communs = 0;
  for (const w of A) if (B.has(w)) communs++;
  return communs / Math.min(A.size, B.size);
}
/* Retire le commentaire de fin de ligne SANS toucher à ce qui est entre
   guillemets. La version précédente coupait bêtement au premier « # », ce qui
   mutilait toute ligne affichant un dièse. Et elle ignorait « // », de sorte
   qu'en Java chaque phrase de commentaire comptait comme du code : un indice
   qui explique la même idée avec les mêmes mots était alors dénoncé comme une
   fuite, alors qu'un commentaire n'est justement PAS la réponse. */
function sansCommentaire(l) {
  let out = "", q = null;
  for (let i = 0; i < l.length; i++) {
    const c = l[i];
    if (q) {
      out += c;
      if (c === "\\") { if (i + 1 < l.length) { out += l[i + 1]; i++; } continue; }
      if (c === q) q = null;
      continue;
    }
    if (c === '"' || c === "'") { q = c; out += c; continue; }
    if (c === "#") break;
    if (c === "/" && l[i + 1] === "/") break;
    out += c;
  }
  return out;
}
/* Lignes de CODE d'une solution : commentaires et lignes vides écartés, car un
   commentaire repris dans un indice ne révèle pas la réponse. */
/* Retire les commentaires de BLOC en suivant leur etat d'une ligne a l'autre.
   L'ancien filtre ne reconnaissait qu'une ligne commencant par « /* », « *&#47; »
   ou « * » — la mise en forme des commentaires Javadoc. Les corriges C et C++
   emploient massivement l'autre mise en forme, celle du bandeau : une ligne
   d'ouverture, puis du texte ordinaire indente, puis une ligne de fermeture.
   Ces lignes de texte etaient comptees comme du CODE, si bien qu'une phrase
   d'enonce recopiee dans un commentaire — la commande de compilation, par
   exemple — etait denoncee comme fuite de solution. On suit donc l'etat reel,
   en ignorant ce qui est entre guillemets pour ne pas ouvrir un commentaire
   sur un texte affiche. */
function sansBlocs(lignes) {
  let dedans = false;
  return lignes.map(ligne => {
    let sortie = "", i = 0, guillemet = null;
    while (i < ligne.length) {
      const c = ligne[i];
      if (dedans) {
        if (c === "*" && ligne[i + 1] === "/") { dedans = false; i += 2; continue; }
        i++; continue;
      }
      if (guillemet) {
        sortie += c;
        if (c === "\\") { if (i + 1 < ligne.length) sortie += ligne[i + 1]; i += 2; continue; }
        if (c === guillemet) guillemet = null;
        i++; continue;
      }
      if (c === "\"" || c === "'") { guillemet = c; sortie += c; i++; continue; }
      if (c === "/" && ligne[i + 1] === "*") { dedans = true; i += 2; continue; }
      sortie += c; i++;
    }
    return sortie;
  });
}

function lignesCode(solution) {
  const vues = new Set();
  return sansBlocs(String(solution).split("\n"))
    .map(l => sansCommentaire(l).trim())
    // Commentaires de bloc occupant leur propre ligne (/* … */, * … de Javadoc,
    // et les /* … */ du pseudocode) : même raisonnement que ci-dessus.
    .filter(l => !/^(\/\*|\*\/|\*\s)/.test(l))
    // Les lignes de DÉCLARATION sont exclues : une signature n'est pas la
    // réponse, c'est l'interface — et l'énoncé la donne déjà lui-même quand il
    // écrit « écris allure(distance, duree) ». Les signaler comme fuite pousse
    // à écrire des indices volontairement flous, ce qui dessert l'élève sans
    // rien protéger. Ce qui doit rester caché, c'est la LOGIQUE du corps.
    // Java, C, C++, C# déclarent avec des modificateurs plutôt qu'avec `def` :
    // la même exclusion doit les couvrir, sans quoi l'en-tête obligatoire de
    // tout programme Java serait une « fuite » dans chaque leçon.
    .filter(l => !/^(def |class )/.test(l))
    .filter(l => !/^(public|private|protected|static|final|abstract|synchronized|class|interface|enum|record|@\w+)\b/.test(l))
    // PHP declare ses fonctions avec `function`, exactement comme Java et C#
    // les declarent avec un modificateur : meme raisonnement, meme exclusion.
    // Sans elle, un indice qui montre la SIGNATURE d'une fonction — ce que
    // l'enonce dicte deja, puisqu'il impose les parametres et le type de
    // retour — serait denonce comme fuite, et la lecon 9 en compte quinze.
    .filter(l => !/^function\s/.test(l))
    // Les lignes de BALISAGE STATIQUE d'un fichier PHP (ou de tout fichier
    // melant HTML et code) sont exclues pour la meme raison que les
    // declarations : elles ne contiennent aucune logique, seulement le texte
    // de la page — texte que l'enonce est justement oblige de dicter. Sans
    // cette exclusion, « le cafe s'appelle Le Cafe des Halles » dans l'enonce
    // serait denonce comme fuite de la ligne <h1>Le Cafe des Halles</h1>, ce
    // qui pousserait a ecrire des enonces qui ne nomment pas leur sujet. Est
    // consideree comme balisage statique une ligne qui commence par « < » et
    // ne contient ni ouverture PHP, ni variable, ni mot-cle d'affichage.
    .filter(l => !(/^</.test(l) && !/<\?/.test(l) && l.indexOf("$") === -1
                   && !/\b(echo|print)\b/.test(l)))
    .filter(l => {
      // Dédoublonnage : une ligne répétée dans la solution ne doit pas produire
      // deux fois le même reproche.
      if (l.length < MIN_LIGNE_FUITE || vues.has(l)) return false;
      vues.add(l);
      return true;
    });
}

/* --------------------------------------------------- lecture d'une leçon */
function lireEntrainement(fichier) {
  const src = fs.readFileSync(fichier, "utf8");
  if (src.indexOf("var ENTRAINEMENT") === -1) return null;
  const m = src.match(/var ENTRAINEMENT = \{[\s\S]*?\n\};/);
  if (!m) { ko(fichier + " : bloc ENTRAINEMENT présent mais illisible"); return null; }
  const ctx = {};
  vm.createContext(ctx);
  try { vm.runInContext(m[0], ctx); }
  catch (e) { ko(fichier + " : ENTRAINEMENT ne parse pas — " + e.message); return null; }
  if (!src.includes('src="entrainement.js"')) {
    ko(fichier + " : ENTRAINEMENT déclaré mais entrainement.js n'est pas chargé — " +
       "la section resterait invisible");
  }
  return ctx.ENTRAINEMENT;
}

/* ------------------------------------------------- exécution des solutions */
/* On n'affirme pas qu'une solution est juste : on la fait tourner. Le script
   Python ci-dessous rejoue exactement ce que fait le navigateur — stdout
   capturé, exposé aux tests sous le nom __output__, input() alimenté par stdin. */
const RUNNER = `
import json, sys, io, contextlib, os, tempfile
lot = json.load(open(sys.argv[1], encoding="utf-8"))
echecs = []
# Les exercices sur les fichiers (leçon 17) font écrire sur le disque. On exécute
# donc TOUT dans un dossier temporaire hors du dépôt : sans cela, un corrigé
# laisserait un artefact commité — l'erreur locations.txt / taches.json, déjà
# commise deux fois sur ce site.
_bac = tempfile.mkdtemp(prefix="entr-")
os.chdir(_bac)
for x in lot:
    ns = {}
    it = iter(x.get("stdin") or [])
    ns["input"] = lambda p="", _it=it: next(_it, "")
    buf = io.StringIO()
    try:
        with contextlib.redirect_stdout(buf):
            exec(x["solution"], ns)
    except Exception as e:
        echecs.append([x["ref"], "la solution de référence plante : %s: %s" % (type(e).__name__, e)])
        continue
    ns["__output__"] = buf.getvalue()
    for t in x["tests"]:
        try:
            exec(t["code"], ns)
        except Exception as e:
            echecs.append([x["ref"], "test refusé par la solution de référence : %s (%s)"
                                     % (t["label"], type(e).__name__)])
print(json.dumps(echecs))
`;

/* Java : rien ne s'exécute dans le navigateur, mais la CI, elle, compile et
   lance réellement chaque corrigé (`java Fichier.java`, compilation en mémoire,
   aucun .class écrit). Le contrat est le même que pour Python : la sortie
   standard du programme est exposée aux tests sous le nom __output__, les
   assertions restent écrites en Python pour que les deux langages se vérifient
   de la même façon. Tout se passe dans un dossier temporaire : un corrigé qui
   écrirait un fichier ne salit pas le dépôt. */
const RUNNER_JAVA = `
import json, sys, os, subprocess, tempfile, concurrent.futures
lot = json.load(open(sys.argv[1], encoding="utf-8"))

def joue(x):
    """Compile et execute UN corrige. Rendu : (ref, dossier, sortie, echec)."""
    d = tempfile.mkdtemp(prefix="entr-java-")
    src = os.path.join(d, "Prog.java")
    open(src, "w", encoding="utf-8").write(x["solution"])
    entree = "".join(l + "\\n" for l in (x.get("stdin") or []))
    try:
        # -D...encoding=UTF-8 : sans cela, la sortie depend de la locale de la
        # machine et les accents deviennent des « ? ». Un test qui passe chez
        # l'un et echoue chez l'autre ne prouve rien : on fixe l'encodage.
        r = subprocess.run(["java", "-Dfile.encoding=UTF-8",
                            "-Dstdout.encoding=UTF-8", "-Dstderr.encoding=UTF-8", src],
                           input=entree, capture_output=True,
                           text=True, encoding="utf-8", timeout=90, cwd=d)
    except subprocess.TimeoutExpired:
        return (x, d, None, "la solution de reference ne termine pas (90 s)")
    if r.returncode != 0:
        lignes = [l for l in (r.stderr or "").strip().splitlines() if l.strip()]
        detail = lignes[0] if lignes else ("code de retour %d" % r.returncode)
        return (x, d, None, "la solution de reference ne compile pas ou plante : " + detail)
    return (x, d, r.stdout, None)

# Deux phases. Les PROGRAMMES tournent en parallele - c'est le temps long.
# Les ASSERTIONS, elles, se jouent ensuite une par une, chacune depuis le
# dossier temporaire de son exercice : un test a donc le droit d'ouvrir un
# fichier que le corrige vient d'ecrire (lecon 17 et suivantes). Le faire en
# parallele serait impossible, le dossier courant etant global au processus.
resultats = []
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
    for res in ex.map(joue, lot):
        resultats.append(res)

echecs = []
depart = os.getcwd()
for x, d, sortie, echec in resultats:
    if echec is not None:
        echecs.append([x["ref"], echec])
        continue
    ns = {"__output__": sortie, "__dossier__": d}
    os.chdir(d)
    try:
        for t in x["tests"]:
            try:
                exec(t["code"], ns)
            except Exception as e:
                echecs.append([x["ref"], "test refuse par la solution de reference : %s (%s)"
                                          % (t["label"], type(e).__name__)])
    finally:
        os.chdir(depart)
print(json.dumps(echecs))
`;

/* PHP : interprete, donc pas de compilation — mais la meme discipline que Java.
   Chaque corrige est ecrit dans un dossier temporaire et lance par `php`, sa
   sortie standard est exposee aux tests sous le nom __output__, et les
   assertions restent ecrites en Python pour que les trois langages se
   verifient exactement de la meme facon. Le dossier temporaire evite qu'un
   corrige ecrivant un fichier ne salisse le depot. */
const RUNNER_PHP = `
import json, sys, os, subprocess, tempfile, concurrent.futures
lot = json.load(open(sys.argv[1], encoding="utf-8"))

def joue(x):
    d = tempfile.mkdtemp(prefix="entr-php-")
    src = os.path.join(d, "prog.php")
    open(src, "w", encoding="utf-8").write(x["solution"])
    entree = "".join(l + "\\n" for l in (x.get("stdin") or []))
    try:
        # -d display_errors=1 : une notice silencieuse est une faute qu'on veut voir.
        # -d error_reporting=E_ALL : PHP se tait par defaut sur trop de choses.
        # XDEBUG_MODE=off : charge (c'est le cas sur le runner GitHub), Xdebug
        # remplace var_dump() et ajoute une ligne « fichier:ligne » a la sortie.
        # Six corriges justes etaient refuses la-bas, et seulement la-bas.
        r = subprocess.run(["php", "-d", "display_errors=1",
                            "-d", "error_reporting=E_ALL", src],
                           input=entree, capture_output=True,
                           text=True, encoding="utf-8", timeout=90, cwd=d,
                           env=dict(os.environ, XDEBUG_MODE="off"))
    except subprocess.TimeoutExpired:
        return (x, d, None, "la solution de reference ne termine pas (90 s)")
    if r.returncode != 0:
        lignes = [l for l in (r.stderr or r.stdout or "").strip().splitlines() if l.strip()]
        detail = lignes[0] if lignes else ("code de retour %d" % r.returncode)
        return (x, d, None, "la solution de reference plante : " + detail)
    # PHP ecrit ses avertissements sur la sortie standard quand display_errors
    # est actif : un corrige qui declenche un Warning ou une Deprecation n'est
    # pas un corrige propre, et on le refuse plutot que de le laisser passer.
    for marque in ("Warning:", "Deprecated:", "Notice:", "Fatal error:", "Parse error:"):
        if marque in r.stdout or marque in (r.stderr or ""):
            ligne = ""
            for l in (r.stdout + "\\n" + (r.stderr or "")).splitlines():
                if marque in l:
                    ligne = l.strip()
                    break
            return (x, d, None, "la solution de reference declenche un " + marque + " " + ligne)
    return (x, d, r.stdout, None)

resultats = []
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
    for res in ex.map(joue, lot):
        resultats.append(res)

depart = os.getcwd()
def juge(x, d, sortie, echec):
    if echec is not None:
        return [[x["ref"], echec]]
    ns = {"__output__": sortie, "__dossier__": d}
    refus = []
    os.chdir(d)
    try:
        for t in x["tests"]:
            try:
                exec(t["code"], ns)
            except Exception as e:
                refus.append([x["ref"], "test refuse par la solution de reference : %s (%s)"
                                         % (t["label"], type(e).__name__)])
    finally:
        os.chdir(depart)
    return refus

echecs = []
for x, d, sortie, echec in resultats:
    refus = juge(x, d, sortie, echec)
    # Un corrige qui tire au sort peut tomber sur un hasard rare : une fois sur 64,
    # les deux sels de la lecon 28 commencent par la meme lettre. On le rejoue une fois.
    if refus and ("password_hash" in x["solution"] or "random_" in x["solution"]):
        refus = juge(*joue(x))
    echecs += refus
print(json.dumps(echecs))
`;

/* C et C++ : deux langages COMPILES, UN SEUL lanceur.
   ---------------------------------------------------------------------------
   Le corps de ce script est rigoureusement le meme pour les deux : seuls le
   nom du fichier source, le compilateur et la norme changent. En ecrire deux
   copies, c'est fabriquer exactement la duplication qui doit changer ensemble
   — celle ou une correction faite dans l'une survit dans l'autre. La regle 5
   de `_regles-ajout.md` demande de verifier si la chose existe avant d'en
   ecrire une seconde : elle existe, on la parametre.

   Trois choix, tous defendables a haute voix :
   - `-Wall -Wextra` : les avertissements du compilateur sont la matiere meme
     de ces cours. Un corrige qui en declenche un enseignerait precisement ce
     qu'il faut ne pas faire — il est donc REFUSE, comme un Warning PHP l'est
     plus haut.
   - `-lm` toujours : la bibliotheque mathematique est enseignee des la
     lecon 3 du cours C, et son oubli produit une erreur d'edition de liens
     qui envoie chercher la faute dans le code alors qu'elle est dans la
     commande. En C++ elle est inoffensive.
   - compilation et execution separees, pour que le message dise LEQUEL des
     deux a echoue. */
function runnerCompile(etiquette, source, compilateur, norme) {
  return `
import json, sys, os, subprocess, tempfile, concurrent.futures
lot = json.load(open(sys.argv[1], encoding="utf-8"))

def joue(x):
    d = tempfile.mkdtemp(prefix="entr-${etiquette}-")
    src = os.path.join(d, "${source}")
    exe = os.path.join(d, "prog")
    open(src, "w", encoding="utf-8").write(x["solution"])
    entree = "".join(l + "\\n" for l in (x.get("stdin") or []))
    try:
        c = subprocess.run(["${compilateur}", "${norme}", "-Wall", "-Wextra", "-O0",
                            src, "-o", exe, "-lm"],
                           capture_output=True, text=True, encoding="utf-8",
                           timeout=90, cwd=d)
    except subprocess.TimeoutExpired:
        return (x, d, None, "la compilation de la solution de reference ne termine pas (90 s)")
    if c.returncode != 0:
        lignes = [l for l in (c.stderr or "").strip().splitlines() if l.strip()]
        detail = lignes[0] if lignes else ("code de retour %d" % c.returncode)
        return (x, d, None, "la solution de reference ne compile pas : " + detail)
    if "warning:" in (c.stderr or ""):
        ligne = ""
        for l in (c.stderr or "").splitlines():
            if "warning:" in l:
                ligne = l.strip()
                break
        return (x, d, None, "la solution de reference declenche un avertissement du compilateur : " + ligne)
    try:
        r = subprocess.run([exe], input=entree, capture_output=True,
                           text=True, encoding="utf-8", timeout=90, cwd=d)
    except subprocess.TimeoutExpired:
        return (x, d, None, "la solution de reference ne termine pas (90 s)")
    if r.returncode != 0:
        lignes = [l for l in (r.stderr or "").strip().splitlines() if l.strip()]
        detail = lignes[0] if lignes else ("code de retour %d" % r.returncode)
        return (x, d, None, "la solution de reference plante a l'execution : " + detail)
    return (x, d, r.stdout, None)

resultats = []
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
    for res in ex.map(joue, lot):
        resultats.append(res)

echecs = []
depart = os.getcwd()
for x, d, sortie, echec in resultats:
    if echec is not None:
        echecs.append([x["ref"], echec])
        continue
    ns = {"__output__": sortie, "__dossier__": d}
    os.chdir(d)
    try:
        for t in x["tests"]:
            try:
                exec(t["code"], ns)
            except Exception as e:
                echecs.append([x["ref"], "test refuse par la solution de reference : %s (%s)"
                                          % (t["label"], type(e).__name__)])
    finally:
        os.chdir(depart)
print(json.dumps(echecs))
`;
}

/* Les deux seules lignes qui separent le C du C++ dans ce fichier. */
const RUNNER_C = runnerCompile("c", "prog.c", "gcc", "-std=c17");
const RUNNER_CPP = runnerCompile("cpp", "prog.cpp", "g++", "-std=c++17");

/* C# et assembleur : compiler suffit, il n'y a pas de tests à passer. */
function runnerCompilable({ source, commande }) {
  return `
import json, sys, os, subprocess, tempfile, concurrent.futures
lot = json.load(open(sys.argv[1], encoding="utf-8"))

def joue(x):
    d = tempfile.mkdtemp(prefix="entr-")
    open(os.path.join(d, "${source}"), "w", encoding="utf-8").write(x["solution"])
    r = subprocess.run(${JSON.stringify(commande())}, capture_output=True, text=True,
                       encoding="utf-8", timeout=90, cwd=d)
    lignes = [l for l in (r.stdout + r.stderr).splitlines() if "error" in l] or ["code de retour %d" % r.returncode]
    return None if r.returncode == 0 else [x["ref"], "la solution de reference ne compile pas : " + lignes[0]]

with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
    print(json.dumps([e for e in ex.map(joue, lot) if e]))
`;
}

const RUNNERS = {
  python: RUNNER,
  java: RUNNER_JAVA,
  php: RUNNER_PHP,
  c: RUNNER_C,
  cpp: RUNNER_CPP
};

function executerLot(lang, lot) {
  if (!lot.length) return [];
  const f = path.join(require("os").tmpdir(), "entr-" + lang + "-" + process.pid + ".json");
  const r = path.join(require("os").tmpdir(), "entr-runner-" + lang + "-" + process.pid + ".py");
  fs.writeFileSync(f, JSON.stringify(lot), "utf8");
  fs.writeFileSync(r, RUNNERS[lang] || runnerCompilable(COMPILABLES[lang]), "utf8");
  try {
    const out = execFileSync("python3", [r, f], { encoding: "utf8", timeout: 120000 });
    return JSON.parse(out);
  } catch (e) {
    ko("Exécution des solutions (" + lang + ") impossible : " + (e.message || e));
    return [];
  } finally {
    try { fs.unlinkSync(f); fs.unlinkSync(r); } catch (e) {}
  }
}

/* ------------------------------------------------------------ vérification */
const numsVus = new Map();
const domainesRecents = [];   // { domaine, jour, cours } — pour la règle des 4 leçons
const series = new Map();     // cours/nom -> occurrences, pour vérifier la continuité
const clesVues = new Set();
const aExecuter = new Map();   // langage -> exercices à rejouer
let leconsVues = 0, exercicesVus = 0;

function verifierLecon(fichier, E) {
  const L = path.relative(ROOT, fichier);
  leconsVues++;

  if (!E.cours || E.jour === undefined) ko(L + " : `cours` ou `jour` manquant");
  const lang = E.lang || "python";
  const executable = Object.prototype.hasOwnProperty.call(EXECUTABLES, lang);

  if (!Array.isArray(E.items) || E.items.length !== 3) {
    ko(L + " : " + ((E.items || []).length) + " exercice(s) au lieu de 3");
    return;
  }

  let avecSousQuestions = 0, avecReflexion = 0;
  const domainesLecon = [];

  E.items.forEach((x, i) => {
    const id = L + " [" + (x.num || "?") + "]";
    exercicesVus++;

    /* 1. structure */
    ["num", "titre", "enonce", "solution"].forEach(c => {
      if (!x[c] || !String(x[c]).trim()) ko(id + " : champ `" + c + "` vide ou absent");
    });
    if (x.niveau !== i + 1) {
      ko(id + " : niveau " + x.niveau + " en position " + (i + 1) +
         " — les trois exercices doivent aller croissant (1 direct, 2 combinaison, 3 filé)");
    }
    if (!Array.isArray(x.checklist) || x.checklist.length < 3) {
      ko(id + " : checklist absente ou de moins de 3 critères");
    }
    if (sansBalises(x.enonce || "").trim().length < MIN_ENONCE) {
      ko(id + " : énoncé de " + sansBalises(x.enonce || "").trim().length +
         " caractères — en dessous de " + MIN_ENONCE + ", ce n'est pas un énoncé (contrat C1)");
    }

    /* 7. unicité */
    const cleNum = E.cours + "/" + x.num;
    if (numsVus.has(cleNum)) ko(id + " : numéro déjà utilisé par " + numsVus.get(cleNum));
    else numsVus.set(cleNum, L);
    const cleLS = "entr-" + E.cours + "-" + E.jour + "-" + (i + 1);
    if (clesVues.has(cleLS)) ko(id + " : clé localStorage " + cleLS + " en double");
    clesVues.add(cleLS);

    /* 2-3. indices */
    if (!Array.isArray(x.indices) || x.indices.length !== 5) {
      ko(id + " : " + ((x.indices || []).length) + " indice(s) au lieu de 5");
    } else {
      x.indices.forEach((h, k) => {
        if (!h || sansBalises(h).trim().length < 30) {
          ko(id + " : indice " + (k + 1) + " vide ou trop court pour aider");
        }
      });
      for (let a = 0; a < 5; a++) {
        for (let b = a + 1; b < 5; b++) {
          if (norm(x.indices[a]) === norm(x.indices[b])) {
            ko(id + " : indices " + (a + 1) + " et " + (b + 1) + " identiques");
            continue;
          }
          const r = recouvrement(x.indices[a], x.indices[b]);
          if (r >= SEUIL_PARAPHRASE) {
            ko(id + " : indices " + (a + 1) + " et " + (b + 1) + " se recouvrent à " +
               Math.round(r * 100) + " % — ce sont des paraphrases, pas une gradation");
          }
        }
      }
    }

    /* 4. anti-fuite : LE contrôle central.
       EXCEPTION DÉCLARÉE — certains exercices consistent à ANALYSER du code
       fourni (« voici trois versions, laquelle est correcte ? »). Le code est
       alors dans l'énoncé par construction, et l'y interdire supprimerait tout
       un type d'exercice. L'exception doit être demandée explicitement par le
       champ `analyseDeCode`, qui porte sa justification — et elle ne lève le
       contrôle QUE sur l'énoncé : indices, principe et checklist restent
       couverts, car c'est là que la fuite serait un cadeau et non un sujet. */
    if (x.analyseDeCode !== undefined && !String(x.analyseDeCode).trim()) {
      ko(id + " : `analyseDeCode` présent mais sans justification écrite");
    }
    const zones = x.analyseDeCode
      ? [["principe", x.principe], ["remarque", x.remarque]]
      : [["énoncé", x.enonce], ["principe", x.principe], ["remarque", x.remarque]];
    (x.indices || []).forEach((h, k) => zones.push(["indice " + (k + 1), h]));
    (x.checklist || []).forEach((c, k) => zones.push(["checklist " + (k + 1), c]));
    lignesCode(x.solution).forEach(ligne => {
      const cible = norm(ligne);
      // Le seuil se mesure sur la ligne NORMALISEE, pas sur la ligne brute.
      // Dans un fichier melant HTML et code, « <?php echo min($a, $b); ?>.</p> »
      // fait 40 caracteres bruts et se reduit a « . » une fois les balises
      // retirees : cherchee telle quelle, cette aiguille se trouve dans tous
      // les enonces du site. Un besoin de 26 caracteres UTILES est la seule
      // formulation qui ait un sens.
      if (!cible || cible.length < MIN_LIGNE_FUITE) return;
      zones.forEach(([nom, texte]) => {
        if (!texte) return;
        if (norm(texte).indexOf(cible) !== -1) {
          ko(id + " : FUITE — la ligne de solution « " + ligne.slice(0, 60) +
             " » apparaît dans « " + nom + " ». L'élève lit la réponse au lieu de chercher.");
        }
      });
    });

    /* 5 bis. variété des domaines : le défaut attendu d'une génération en série
       est la monotonie thématique. On la traque mécaniquement. */
    if (!x.domaine || !String(x.domaine).trim()) {
      ko(id + " : champ `domaine` absent — la rotation des sujets n'est plus contrôlable");
    } else {
      const dom = norm(x.domaine);
      domainesLecon.push(dom);
      // Une mini-série a le droit de garder son domaine plusieurs jours ; les
      // exercices 1 et 2, non.
      if (!x.serie) {
        // `r.cours === E.cours` est indispensable : sans lui, le jour 1
        // d'algorithmes se compare au jour 2 de python et déclenche à tort.
        // La monotonie se juge à l'intérieur d'un parcours, pas entre deux.
        const recent = domainesRecents.find(r =>
          r.domaine === dom && r.cours === E.cours && Math.abs(r.jour - E.jour) <= 4);
        if (recent) {
          ko(id + " : domaine « " + x.domaine + " » déjà servi au jour " + recent.jour +
             " — quatre leçons d'écart au minimum (voir _outils/entrainement/plan-domaines.md)");
        }
        domainesRecents.push({ domaine: dom, jour: E.jour, cours: E.cours });
      }
    }

    /* 5 ter. mini-série : bornée à 4 jours, sinon c'est un fil rouge déguisé */
    if (i === 2 && !x.serie) {
      ko(id + " : le 3e exercice doit déclarer sa mini-série (champ `serie`)");
    }
    if (x.serie) {
      const S = x.serie;
      if (!S.nom || !S.jour || !S.sur) ko(id + " : `serie` incomplète (nom, jour, sur)");
      else {
        if (S.sur > 4) ko(id + " : mini-série de " + S.sur + " jours — au-delà de 4, " +
                          "ce n'est plus une mini-série mais un fil rouge déguisé");
        if (S.jour < 1 || S.jour > S.sur) ko(id + " : jour " + S.jour + " hors de la série de " + S.sur);
        const k = E.cours + "/" + S.nom;
        if (!series.has(k)) series.set(k, []);
        series.get(k).push({ jour: S.jour, sur: S.sur, lecon: E.jour });
      }
    }

    /* 5. contrat de style */
    if (Array.isArray(x.sousQuestions) && x.sousQuestions.length) avecSousQuestions++;
    if (x.reflexion && String(x.reflexion).trim()) avecReflexion++;

    /* 6. tests honnêtes */
    const aDesTests = Array.isArray(x.tests) && x.tests.length > 0;
    if (executable && !aDesTests) {
      ko(id + " : langage " + lang + " exécutable ici, mais aucun test — " +
         "l'élève ne saurait pas si sa réponse est juste");
    }
    if (!executable && aDesTests) {
      ko(id + " : langage " + lang + " NON exécuté par la CI, mais un champ `tests` " +
         "est présent — un test qui ne tourne jamais est un mensonge affiché");
    }
    // xUnit vient de NuGet : sans projet, ces corrigés-là ne se compilent pas.
    const compilable = COMPILABLES[lang] && !/^using Xunit;/m.test(x.solution);
    if ((executable && aDesTests) || compilable) {
      if (!aExecuter.has(lang)) aExecuter.set(lang, []);
      aExecuter.get(lang).push({ ref: id, solution: x.solution, tests: x.tests || [], stdin: x.stdin || [] });
    }
  });

  const uniques = new Set(domainesLecon);
  if (domainesLecon.length === 3 && uniques.size < 3) {
    ko(L + " : les 3 exercices ne portent pas sur 3 domaines distincts (" +
       domainesLecon.join(", ") + ")");
  }
  if (!avecSousQuestions) {
    ko(L + " : aucun exercice avec sous-questions a/b/c — contrat C4 non respecté");
  }
  if (!avecReflexion) {
    ko(L + " : aucune question de réflexion « pourquoi ? » — contrat C5 non respecté");
  }
}

/* ---------------------------------------------------------------- balayage */
for (const dossier of fs.readdirSync(ROOT)) {
  const d = path.join(ROOT, dossier);
  if (!dossier.startsWith("cours-") || !fs.statSync(d).isDirectory()) continue;
  // Un cours sans entrainement.js n'a aucune leçon équipée : inutile d'ouvrir
  // ses 31 fichiers pour le constater. Sur ce dépôt (plus de 2 000 leçons), la
  // différence est celle entre deux secondes et deux minutes.
  if (!fs.existsSync(path.join(d, "entrainement.js"))) continue;
  for (const f of fs.readdirSync(d)) {
    if (!/^(lecon|jour)\d+\.html$/.test(f)) continue;
    const E = lireEntrainement(path.join(d, f));
    if (E) verifierLecon(path.join(d, f), E);
  }
}

/* Exécution réelle des solutions, un appel par langage. */
const nonRejoues = [];
for (const [lang, lot] of aExecuter) {
  const nTests = lot.reduce((n, x) => n + x.tests.length, 0);
  if (!outilPresent(lang)) {
    nonRejoues.push(lang + " (" + OUTILS[lang].outil + " absent de cette machine) : " +
      lot.length + " corrigé(s), " + nTests + " test(s)");
    if (process.env.CI) ko("[" + lang + "] outil absent sur GitHub : " + OUTILS[lang].outil);
    continue;
  }

  // Un corrigé dont NI la solution, NI les tests, NI l'entrée, NI la version
  // de l'outil n'ont bougé depuis une exécution réussie donnera exactement le
  // même résultat. Le rejouer coûte une seconde et n'apprend rien ; sur cent
  // corrigés, c'est la différence entre une vérification qu'on lance et une
  // qu'on saute. On mémorise donc les empreintes déjà validées.
  const empreinte = empreinteOutil(lang);
  const aRejouer = lot.filter(x => !cache.has(cleCorrige(lang, empreinte, x)));
  const sautes = lot.length - aRejouer.length;

  // On avance par paquets, et l'on enregistre après chacun. Sur une machine
  // lente, une vérification interrompue avant la fin garde ainsi ce qu'elle a
  // déjà validé : la relancer reprend où elle en était au lieu de tout
  // recommencer. C'est ce qui rend l'outil utilisable là où il est lent.
  const PAQUET = 6;
  for (let d = 0; d < aRejouer.length; d += PAQUET) {
    const paquet = aRejouer.slice(d, d + PAQUET);
    const echecs = executerLot(lang, paquet);
    echecs.forEach(([ref, msg]) => ko(ref + " : " + msg));
    // Seuls les corrigés SANS échec entrent au cache. Un corrigé fautif doit
    // être rejoué tant qu'il n'a pas été corrigé.
    const fautifs = new Set(echecs.map(([ref]) => ref));
    paquet.forEach(x => {
      if (!fautifs.has(x.ref)) cache.add(cleCorrige(lang, empreinte, x));
    });
    cacheModifie = true;
    ecrireCache();
  }

  let note = lang + " : " + aRejouer.length + " solution(s) de référence " + (EXECUTABLES[lang] ? "exécutées" : "compilées");
  if (sautes) {
    note += ", " + sautes + " inchangée(s) depuis une vérification réussie";
  }
  notes.push(note + (nTests ? " · " + nTests + " test(s) couverts" : ""));
}
ecrireCache();

// Continuité des mini-séries : les jours doivent se suivre sans trou ni doublon.
for (const [k, occ] of series) {
  const jours = occ.map(o => o.jour).sort((a, b) => a - b);
  const attendu = occ[0].sur;
  const vus = new Set(jours);
  if (vus.size !== jours.length) ko("Mini-série « " + k + " » : un même jour déclaré deux fois");
  jours.forEach((j, idx) => {
    if (j !== idx + 1) ko("Mini-série « " + k + " » : trou dans la numérotation (jour " + j +
                          " en position " + (idx + 1) + ")");
  });
  if (jours.length === attendu) {
    const leconsSerie = occ.map(o => o.lecon).sort((a, b) => a - b);
    for (let z = 1; z < leconsSerie.length; z++) {
      if (leconsSerie[z] !== leconsSerie[z - 1] + 1) {
        ko("Mini-série « " + k + "  » : leçons non consécutives (" + leconsSerie.join(", ") + ")");
      }
    }
  }
  notes.push("Mini-série « " + k + " » : " + jours.length + "/" + attendu + " jour(s) écrit(s)");
}

notes.push(leconsVues + " leçon(s) équipée(s) · " + exercicesVus + " exercice(s)");
notes.push("Seuils : paraphrase >= " + Math.round(SEUIL_PARAPHRASE * 100) +
  " % refusée · énoncé < " + MIN_ENONCE + " car. refusé · fuite détectée sur les lignes de code de "
  + MIN_LIGNE_FUITE + " car. et plus");

console.log("=== _verify_entrainement.js — rapport ===");
for (const n of notes) console.log("· " + n);
console.log("");
/* L'avertissement de couverture s'affiche AVANT le verdict, et dans les deux cas.
   Il ne le faisait que sur le vert : une exécution rouge masquait donc le fait
   qu'un langage entier n'avait pas été rejoué, et l'on pouvait corriger le
   problème visible en croyant avoir tout vérifié. Un trou de couverture n'est
   pas moins vrai parce qu'un autre défaut l'accompagne. */
if (nonRejoues.length) {
  console.log("⚠  Le verdict ci-dessous NE COUVRE PAS les corrigés suivants, faute d'outil ici :");
  for (const n of nonRejoues) console.log("   - " + n);
  console.log("   Installe l'outil manquant puis relance pour obtenir une couverture complète.");
  console.log("");
}
if (!problemes.length) {
  console.log("✅ Entraînements conformes : structure, indices gradués, aucune fuite de solution, " +
              "tests honnêtes et rejoués.");
  process.exit(0);
}
console.log("❌ " + problemes.length + " problème(s) :");
for (const p of problemes) console.log("   - " + p);
process.exit(1);

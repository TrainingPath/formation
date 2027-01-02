/* Le Python des jeux : il tourne avec l'interpréteur des exercices d'écriture (Pyodide, chargé par exo-ecriture.js).
   Python.jouer(texte, saisies), une saisie par ligne, promet { sortie, ecran, arret, erreur, extrait, dit } : ce que le programme écrit, la même
   chose avec ce qu'on a tapé au clavier (⌨), ce qui l'arrête, ce qui l'empêche de démarrer, la ligne en cause, et le tout
   dit en français. _verify_jeu.js lance le même HARNAIS avec python3 : l'élève voit ce qui a été prouvé. */
var Python = (function () {
  "use strict";
  const HARNAIS = String.raw`
import ast, builtins, contextlib, inspect, io, itertools, json, os, pathlib, re, shutil, sys, tempfile, traceback, types

# Un tout petit pytest : raises, approx, fixture, param, mark.parametrize, monkeypatch, tmp_path. Mêmes règles que le vrai, que _verify_jeu.js lance à côté.
# Un programme de jeu l'emploie par deux mots : lancer(), qui trouve et joue les tests du programme, et essayer("le vrai", prix=vrai), qui rejoue
# les mêmes tests après avoir remplacé un nom, et dit seulement « vert » ou « rouge ».
def _raises(attendue, match=None):
    @contextlib.contextmanager
    def garde():
        vu = types.SimpleNamespace(value=None)
        try: yield vu
        except attendue as e:
            vu.value = e
            if match is not None and not re.search(match, str(e)): raise AssertionError(f"Regex pattern did not match: {match!r} / {str(e)!r}") from None
        else: raise AssertionError(f"DID NOT RAISE {attendue!r}")
    return garde()
def _fixture(f=None, *, scope="function"):
    def poser(g): g._fixture = scope; return g
    return poser(f) if f else poser
def _parametrize(noms, lignes):
    noms = [n.strip() for n in noms.split(",")] if isinstance(noms, str) else list(noms)
    def nommer(l, i): return l.id if isinstance(l, types.SimpleNamespace) and l.id else "-".join(str(v) if isinstance(v, (str, int, float, bool, type(None))) else n + str(i) for n, v in zip(noms, valeurs(l)))
    def valeurs(l): return l.valeurs if isinstance(l, types.SimpleNamespace) else l if len(noms) > 1 else (l,)
    def poser(f): f._cas = getattr(f, "_cas", []) + [[(nommer(l, i), dict(zip(noms, valeurs(l)))) for i, l in enumerate(lignes)]]; return f
    return poser
class _Approx:
    def __init__(self, v): self.v = v
    def __eq__(self, x): return abs(x - self.v) <= max(1e-6 * abs(self.v), 1e-12)
    def __repr__(self): return f"{self.v} ± {max(1e-6 * abs(self.v), 1e-12):.1e}"
class _MonkeyPatch:
    def __init__(self): self.defaire = []
    def setattr(self, cible, nom, valeur=None):
        if isinstance(cible, str): (cible, nom), valeur = cible.rsplit(".", 1), nom; cible = sys.modules[cible]
        ancien = getattr(cible, nom); setattr(cible, nom, valeur); self.defaire.append(lambda: setattr(cible, nom, ancien))
    def setenv(self, nom, valeur):
        ancien = os.environ.get(nom); os.environ[nom] = valeur; self.defaire.append(lambda: os.environ.pop(nom) if ancien is None else os.environ.__setitem__(nom, ancien))
pytest = types.ModuleType("pytest")
pytest.raises, pytest.fixture, pytest.approx = _raises, _fixture, _Approx
pytest.param = lambda *valeurs, id=None: types.SimpleNamespace(valeurs=valeurs, id=id)
pytest.mark = types.SimpleNamespace(parametrize=_parametrize)

def _besoins(f):                                 # ce qu'un test demande, sauf ce que @patch lui donne déjà
    return list(inspect.signature(f).parameters)[sum(p.new is sys.modules["unittest.mock"].DEFAULT for p in getattr(f, "patchings", [])):]
def _tests(espace):                              # [(nom, l'erreur ou None), …], dans l'ordre du fichier
    garde, finir, rendu = {}, [], []
    def fournir(nom, apres):
        if nom in garde: return garde[nom]
        if nom == "monkeypatch": m = _MonkeyPatch(); apres.extend([lambda: [d() for d in reversed(m.defaire)]]); return m
        if nom == "tmp_path": d = tempfile.mkdtemp(); apres.append(lambda: shutil.rmtree(d, ignore_errors=True)); return pathlib.Path(d)
        f = espace.get(nom)
        if not hasattr(f, "_fixture"): raise LookupError(f"fixture '{nom}' not found")
        large = f._fixture != "function"; apres = finir if large else apres
        v = f(**{n: fournir(n, apres) for n in inspect.signature(f).parameters})
        if inspect.isgenerator(v): g = v; v = next(g); apres.append(lambda: next(g, None))
        if large: garde[nom] = v
        return v
    def jouer_un(nom, f, valeurs):
        apres, erreur = [], None
        try: f(**{**{n: fournir(n, apres) for n in _besoins(f) if n not in valeurs}, **valeurs})
        except KeyboardInterrupt: raise
        except BaseException as e: erreur = e
        finally:
            for a in reversed(apres): a()
        rendu.append((nom, erreur))
    def tous(nom, f, lier):
        for cas in itertools.product(*getattr(f, "_cas", [])):
            jouer_un(nom + ("[" + "-".join(c[0] for c in cas) + "]" if cas else ""), lier(), {k: v for c in cas for k, v in c[1].items()})
    for nom, x in list(espace.items()):
        if nom.startswith("test") and inspect.isfunction(x): tous(nom, x, lambda: x)
        elif nom.startswith("Test") and inspect.isclass(x):
            for n, f in list(vars(x).items()):
                if n.startswith("test") and callable(f): tous(nom + "::" + n, f, lambda: getattr(x(), n))
    for a in reversed(finir): a()
    return rendu
def _pourquoi(e, texte):                         # la ligne qui a raté, puis ce que valaient ses deux côtés
    pas = [(f, n) for f, n in traceback.walk_tb(e.__traceback__) if f.f_code.co_filename == "<jeu>"]
    if not pas: return [f"E       {type(e).__name__}: {e}"]
    cadre, n = pas[-1]; dit = f"{type(e).__name__}: {e}" if str(e) or not isinstance(e, AssertionError) else "assert"
    noeud = next((x for x in ast.walk(ast.parse(texte)) if isinstance(x, ast.Assert) and x.lineno <= n <= x.end_lineno), None)
    if dit == "assert" and noeud:
        def vaut(x): return repr(eval(compile(ast.Expression(x), "<jeu>", "eval"), cadre.f_globals, cadre.f_locals))
        t = noeud.test
        dit += " " + (vaut(t.left) + " " + ast.unparse(ast.Compare(ast.Name("_"), t.ops, [ast.Name("_")]))[2:-1] + vaut(t.comparators[0]) if isinstance(t, ast.Compare) and len(t.ops) == 1 else "not " + vaut(t.operand) if isinstance(t, ast.UnaryOp) and isinstance(t.op, ast.Not) else vaut(t))
    return [">       " + texte.split("\n")[n - 1].strip(), "E       " + dit.split("\n")[0]]

def jouer(texte, saisies, tours=200000):
    ecran, sortie, reste, vus = [], [], saisies.split("\n") if saisies else [], [0]
    class Ecran(io.TextIOBase):
        def write(self, t):
            ecran.append(t); sortie.append(t)
            return len(t)
    def lire(invite=""):
        if not reste: raise EOFError
        ecran.append(f"{invite}⌨ {reste[0]}\n")
        return reste.pop(0)
    def compter(cadre, quoi, rien):              # une boucle sans fin s'arrête ici
        if cadre.f_code.co_filename != "<jeu>": return None
        vus[0] += 1
        if vus[0] > tours: raise KeyboardInterrupt
        return compter
    r, ici, la, ligne = {}, os.getcwd(), tempfile.mkdtemp(), None
    try:
        os.chdir(la)                             # un dossier vide pour chaque programme
        programme = compile(texte, "<jeu>", "exec")
        with contextlib.redirect_stdout(Ecran()):
            sys.settrace(compter)
            espace = {"__name__": "__main__", "__builtins__": {**vars(builtins), "input": lire}}
            def lancer():
                vus_ = _tests(espace); rates = [(n, e) for n, e in vus_ if e]
                for n, e in vus_: print(n, "FAILED" if e else "PASSED")
                for n, e in rates: print("\n".join(["", n] + _pourquoi(e, texte)))
                bons = len(vus_) - len(rates)
                print("\n" + (", ".join([f"{len(rates)} failed"] * bool(rates) + [f"{bons} passed"] * bool(bons)) or "no tests ran"))
            def essayer(nom, **versions):
                espace.update(versions); vus_ = _tests(espace)
                if nom: print(nom, ":", "aucun test trouvé" if not vus_ else "rouge" if any(e for n, e in vus_) else "vert")
            def module(nom, *lignes):            # un autre fichier du projet, qu'on peut importer
                m = types.ModuleType(nom); sys.modules[nom] = m; exec("\n".join(lignes), m.__dict__)
            espace["__builtins__"].update(lancer=lancer, essayer=essayer, module=module); sys.modules["pytest"] = pytest
            try: exec(programme, espace)
            finally: sys.settrace(None)
    except SyntaxError as e:
        r["erreur"], ligne = f"{type(e).__name__}: {e.msg}", e.lineno
    except BaseException as e:
        r["arret"] = "sans fin" if isinstance(e, KeyboardInterrupt) else list(traceback.TracebackException.from_exception(e).format_exception_only())[-1].strip()
        ligne = ([f.lineno for f in traceback.extract_tb(e.__traceback__) if f.filename == "<jeu>"] or [None])[-1]
    finally:
        os.chdir(ici); shutil.rmtree(la, ignore_errors=True)
    if ligne: r["ligne"], r["extrait"] = ligne, (texte.split("\n") + [""])[ligne - 1].strip()
    return json.dumps(dict({"sortie": "".join(sortie), "ecran": "".join(ecran), "arret": ""}, **r))
`;

  const DIRE = [
    [/^SyntaxError: expected ':'/, () => "Il manque les deux-points à la fin de la ligne."],
    [/^SyntaxError: '([([{])' was never closed/, m => "« " + m[1] + " » s'ouvre, et ne se referme jamais."],
    [/^SyntaxError: unmatched '(.)'/, m => "« " + m[1] + " » se ferme sans s'être ouvert."],
    [/^SyntaxError: closing parenthesis '(.)' does not match opening parenthesis '(.)'/, m => "« " + m[2] + " » s'ouvre, mais c'est « " + m[1] + " » qui se ferme."],
    [/^SyntaxError: unterminated (f-)?(triple-quoted )?(f-)?string/, () => "Un guillemet s'ouvre, et ne se referme jamais."],
    [/^SyntaxError: f-string: (expecting '}'|.*'}')/, () => "Dans le texte, une accolade n'a pas sa jumelle."],
    [/^SyntaxError: .*Maybe you meant '==' .*instead of '='/, () => "Pour comparer, c'est deux signes égal. Un seul range une valeur."],
    [/^SyntaxError: cannot assign to/, () => "À gauche du signe égal, il faut le nom d'une variable."],
    [/^SyntaxError: Missing parentheses in call to '(\w+)'/, m => m[1] + " a besoin de parenthèses."],
    [/^SyntaxError: '(return|yield)' outside function/, m => m[1] + " n'a de sens que dans une fonction. Regarde le décalage."],
    [/^SyntaxError: '(break|continue)' .*loop/, m => m[1] + " n'a de sens que dans une boucle. Regarde le décalage."],
    [/^SyntaxError: positional argument follows keyword argument/, () => "Les valeurs nommées se mettent après les autres."],
    [/^SyntaxError: .*(parameter without a default|non-default argument) follows/, () => "Un paramètre qui a une valeur par défaut se met après les autres."],
    [/^SyntaxError: invalid (decimal literal|character '(.)')/, m => m[2] ? "Le signe « " + m[2] + " » n'existe pas en Python." : "Un nom ne peut pas commencer par un chiffre."],
    [/^SyntaxError: .*(Perhaps you forgot a comma|forgot a comma)/, () => "Il manque un signe entre deux mots : une virgule, un guillemet, un opérateur…"],
    [/^SyntaxError/, () => "Python ne sait pas lire cette ligne. Relis-la signe par signe."],
    [/^IndentationError: expected an indented block/, () => "Après les deux-points, il faut une ligne décalée vers la droite."],
    [/^IndentationError: unexpected indent/, () => "Cette ligne est décalée sans raison."],
    [/^(IndentationError|TabError)/, () => "Cette ligne ne s'aligne sur aucune autre. Compte les espaces du début."],
    [/^NameError: .*Did you forget to import '(\w+)'/, m => "Python ne connaît pas « " + m[1] + " ». C'est un module : il faut l'importer, tout en haut."],
    [/^NameError: name '(\w+)' is not defined(?:.*Did you mean: '([\w.]+)')?/, m => "Python ne connaît pas « " + m[1] + " »." + (m[2] ? " Tu voulais dire « " + m[2] + " » ?" : " Si c'est un texte, il lui faut des guillemets.")],
    [/^UnboundLocalError: .*'(\w+)'/, m => "« " + m[1] + " » n'a pas encore de valeur dans la fonction."],
    [/^TypeError: can only concatenate str \(not "(\w+)"\)/, m => "On ne colle avec + que des textes, et l'un des deux est de type " + m[1] + "."],
    [/^TypeError: unsupported operand type\(s\) for (\S+?):? '(\w+)' and '(\w+)'/, m => "Entre " + m[2] + " et " + m[3] + ", " + m[1].replace(/:$/, "") + " n'a pas de sens."],
    [/^TypeError: '(\S+)' not supported between instances of '(\w+)' and '(\w+)'/, m => "On ne compare pas " + m[2] + " et " + m[3] + ". Rappelle-toi : input() rend toujours du texte."],
    [/^TypeError: (?:\w+\.)?(\w+)\(\) missing \d+ required positional arguments?: (.+)/, m => "À l'appel de " + m[1] + ", il manque " + m[2].replace(/'(\w+)'/g, "« $1 »").replace(/ and /g, " et ") + "."],
    [/^TypeError: (?:\w+\.)?(\w+)\(\) takes (\d+) positional arguments? but (\d+) (?:was|were) given/, m => m[1] + " attend " + m[2] + " valeur(s) et en reçoit " + m[3] + ". Dans une classe, la première est toujours self."],
    [/^TypeError: (\w+)\(\) takes no arguments/, m => m[1] + " ne reçoit rien : son constructeur manque. Vérifie __init__, deux tirets bas de chaque côté."],
    [/^TypeError: '(\w+)' object does not support item assignment/, m => m[1] === "tuple" ? "Un tuple ne se modifie pas." : "Un objet de type " + m[1] + " ne se modifie pas case par case."],
    [/^TypeError: __(\w+)__ returned non-string/, m => "__" + m[1] + "__ doit rendre un texte, avec return."],
    [/^TypeError: '(\w+)' object is not callable/, m => "Des parenthèses de trop : un " + m[1] + " ne s'appelle pas comme une fonction."],
    [/^TypeError: '(?:builtin_function_or_method|method|function)' object is not/, () => "Il manque les parenthèses : sans elles, on n'appelle rien."],
    [/^TypeError: '(\w+)' object is not subscriptable/, m => "Un objet de type " + m[1] + " n'a pas de cases : les crochets ne lui vont pas."],
    [/^TypeError: '(\w+)' object is not iterable/, m => "On ne peut pas parcourir un objet de type " + m[1] + "."],
    [/^TypeError: (?:list|string|tuple) indices must be integers.*not '?(\w+)/, m => "Un indice est un nombre entier. Celui-ci est de type " + m[1] + "."],
    [/^TypeError: unhashable type: '(\w+)'/, m => "Un objet de type " + m[1] + " ne peut pas servir de clé."],
    [/^ValueError: invalid literal for int\(\) with base 10: (.*)/, m => "int ne sait pas faire un nombre entier avec " + m[1] + "."],
    [/^ValueError: could not convert string to float: (.*)/, m => "float ne sait pas faire un nombre avec " + m[1] + "."],
    [/^ValueError: too many values to unpack/, () => "Il y a plus de valeurs à déballer que de noms pour les recevoir."],
    [/^ValueError: not enough values to unpack/, () => "Il y a moins de valeurs à déballer que de noms pour les recevoir."],
    [/^ValueError: (?:list\.remove\(x\): x|.*) (?:is )?not in list/, () => "Cette valeur n'est pas dans la liste."],
    [/^IndexError: pop from empty list/, () => "La liste est vide : il n'y a plus rien à en retirer."],
    [/^IndexError/, () => "Cette case n'existe pas. La première porte le numéro 0."],
    [/^KeyError: (.*)/, m => "Le dictionnaire n'a pas la clé " + m[1] + "."],
    [/^AttributeError: property '(\w+)' of '\w+' object has no setter/, m => "« " + m[1] + " » se lit, mais personne n'a le droit d'y écrire."],
    [/^AttributeError: (?:type object |module )?'(\w+)'(?: object)? has no attribute '(\w+)'(?:.*Did you mean: '(\w+)')?/, m => m[1] + " n'a rien qui s'appelle « " + m[2] + " »." + (m[3] ? " Tu voulais dire « " + m[3] + " » ?" : "")],
    [/^ZeroDivisionError/, () => "On ne divise pas par zéro."],
    [/^FileNotFoundError: .*'(.*)'/, m => "Le fichier « " + m[1] + " » n'existe pas."],
    [/^ModuleNotFoundError: No module named '(.*)'/, m => "Aucun module ne s'appelle « " + m[1] + " »."],
    [/^ImportError: cannot import name '(\w+)'/, m => "Ce module n'a rien qui s'appelle « " + m[1] + " »."],
    [/^RecursionError/, () => "La fonction s'appelle elle-même, encore et encore, sans jamais s'arrêter."],
    [/^EOFError/, () => "Le programme attend encore une réponse, et personne n'a plus rien à taper."],
    [/^sans fin$/, () => "La boucle tourne sans fin : rien ne la fait sortir."],
    [/UnsupportedOperation: not (readable|writable)/, m => m[1] === "readable" ? "Ce fichier est ouvert pour écrire, pas pour lire." : "Ce fichier est ouvert pour lire, pas pour écrire."],
    [/^ValueError: invalid mode: (.*)/, m => m[1] + " n'est pas une façon d'ouvrir un fichier."],
    [/^\w+$/, m => "Le programme s'arrête sur une erreur " + m[0] + "."],
    [/^(?:\w+\.)*(\w+): (.+)/, m => "Le programme s'arrête sur une erreur " + m[1] + " : « " + m[2] + " »."]
  ];
  const expliquer = r => { const brut = r.erreur || r.arret; for (const [motif, dire] of DIRE) { const m = brut && brut.match(motif); if (m) return Object.assign(r, { dit: dire(m) }); } return Object.assign(r, { dit: brut }); };

  /* « except: » tout nu avalerait aussi l'ordre de s'arrêter, et la page resterait figée. */
  const NU = /^\s*except\s*:/m;
  const pyodide = async () => ExoRuntime.pyodide();
  const jouer = (texte, saisies) => pyodide().then(py => {
    if (NU.test(texte)) return { sortie: "", arret: "nu", extrait: "except:", dit: "Sans le nom d'une erreur, il avale tout, même ce que tu n'attendais pas. Dis laquelle tu guettes." };
    py.runPython(HARNAIS);
    return expliquer(JSON.parse(py.globals.get("jouer")(texte, saisies || "")));
  });
  return { HARNAIS, DIRE, jouer, expliquer, reveiller: () => pyodide().catch(() => { }) };
})();
if (typeof module !== "undefined") module.exports = Python;

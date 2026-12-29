/* Le Python des jeux : il tourne avec l'interpréteur des exercices d'écriture (Pyodide, chargé par exo-ecriture.js).
   Python.jouer(texte, saisies), une saisie par ligne, promet { sortie, ecran, arret, erreur, extrait, dit } : ce que le programme écrit, la même
   chose avec ce qu'on a tapé au clavier (⌨), ce qui l'arrête, ce qui l'empêche de démarrer, la ligne en cause, et le tout
   dit en français. _verify_jeu.js lance le même HARNAIS avec python3 : l'élève voit ce qui a été prouvé. */
var Python = (function () {
  "use strict";
  const HARNAIS = String.raw`
import builtins, contextlib, io, json, os, shutil, sys, tempfile, traceback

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
            try: exec(programme, {"__name__": "__main__", "__builtins__": {**vars(builtins), "input": lire}})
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
  return { HARNAIS, jouer, expliquer, reveiller: () => pyodide().catch(() => { }) };
})();
if (typeof module !== "undefined") module.exports = Python;

/* Des outils de défense écrits en Python, et lancés dans la page : un petit terminal (terminal.js, avec la trousse d'enquete-outils.js) et le vrai Python
   (Pyodide, à la même adresse et dans la même version qu'exo-ecriture.js). Rien ne quitte la page.
     Atelier.poser({ depart: { "compter.py": "…", terminal: "python3 compter.py journaux/lundi.log" }, guet: { … }, buts: [["ce que l'outil doit faire", e => …], …] }, garde)
     guet : { lecon: 9 (les fichiers arrivent leçon après leçon), maintenant: "2027-03-01 07:10:00", plus: { "notes.txt": "…" }, openssl: true (scrypt et pbkdf2), erreur: true (la solution montre une erreur, exprès) }
     e, dans un but : e.py("from compter import compter\ncompter(C)", { C: "journaux/lundi.log" }, { "autre.log": "…" }) → la valeur de la dernière ligne, sur un disque tout neuf,
               e.essai("python3 compter.py rien.log", { "autre.log": "…" }) → { code, sortie, lire("photo.json"), liste("sauvegardes") }, e.V (ce que le monde inventé sait), e.F (ce que l'élève a écrit),
               e.fichier("journaux/lundi.log"), e.sortie (ce qu'affichent ses commandes), e.tape(/--seuil/), e.rate("ce qui cloche") */
var Guet = (function () {
  "use strict";
  const PAGE = typeof document === "object", ICI = PAGE ? document.currentScript.src.replace(/[^/]*$/, "") : "", MONDE = PAGE && document.currentScript.dataset.monde || "cours-python-securite/beffroi", LIMITE = 20000, PATIENCE = 180000, PYTHON = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";

  /* ---------- le côté Python : lancer un fichier comme le ferait « python3 », et remettre tout en ordre après ---------- */
  const HARNAIS = String.raw`
import ast, atexit, builtins, codecs, errno, gc, importlib, io, json, linecache, os, random, re, runpy, socket, sys, time, traceback, types, warnings
sys.dont_write_bytecode, sys.executable = True, "/usr/bin/python3"
# Emscripten ne numérote pas les erreurs comme Linux : on affiche les numéros de Linux.
NUMEROS = {getattr(errno, n): v for n, v in dict(EPERM=1, ENOENT=2, EIO=5, EBADF=9, EAGAIN=11, EACCES=13, EEXIST=17, EXDEV=18, ENOTDIR=20, EISDIR=21, EINVAL=22, EMFILE=24, ENOSPC=28, EROFS=30, EPIPE=32, ENAMETOOLONG=36, ENOTEMPTY=39, ELOOP=40, ECONNRESET=104, ETIMEDOUT=110, ECONNREFUSED=111, EHOSTUNREACH=113).items()}
def linux(t): return re.sub(r"\[Errno (\d+)\]", lambda m: f"[Errno {NUMEROS.get(int(m[1]), m[1])}]", t).replace("/lib/python312.zip/", "/usr/lib/python3.12/") if "[Errno " in t or "/lib/python312.zip/" in t else t
class Brut(io.RawIOBase):
    def __init__(self, n): self.n, self.lire = n, codecs.getincrementaldecoder("utf-8")("replace")
    def writable(self): return True
    def write(self, o): t = self.lire.decode(bytes(o)); t and dire(self.n, linux(t)); return len(o)
def flux(n, erreurs): return io.TextIOWrapper(Brut(n), encoding="utf-8", errors=erreurs, write_through=True)
class Clavier(io.RawIOBase):                     # personne ne tape rien : le terminal le dira
    vide = False
    def readable(self): return True
    def readinto(self, b): Clavier.vide = True; return 0
def raconter(e):                                 # la trace, sans les lignes de la page
    t = traceback.TracebackException.from_exception(e, compact=True); pile = [t]
    while pile: x = pile.pop(); x.stack[:] = [f for f in x.stack if f.filename != "<guet>"]; pile += [y for y in (x.__cause__, x.__context__) if y]
    t.print(file=sys.stderr)

# ---------- un réseau inventé : une adresse, un port, et ce qui répond ----------
SERVEURS, COURRIER = {}, []
class Lecture(io.RawIOBase):
    def __init__(self, fil): self.fil = fil
    def readable(self): return True
    def readinto(self, b):
        f = self.fil
        if not f.a_lire:
            if f.serveur.get("muet"):
                if f.delai is None: avancer(600); raise KeyboardInterrupt      # sans limite, il attendrait toute la nuit : on l'arrête
                avancer(f.delai); raise TimeoutError("timed out")
            return 0
        n = min(len(b), len(f.a_lire)); b[:n] = f.a_lire[:n]; del f.a_lire[:n]; return n
class Fil:                                       # une prise, reliée à un serveur
    def __init__(self, hote, port, delai):
        self.hote, self.port, self.serveur, self.delai, self.recu, self.a_lire, self.lettre = hote, port, SERVEURS[f"{hote}:{port}"], delai, b"", bytearray(), None
        if self.serveur.get("smtp"): self.a_lire += b"220 berthe ESMTP\r\n"
    def settimeout(self, d): self.delai = d
    def gettimeout(self): return self.delai
    def setsockopt(self, *a): pass
    def shutdown(self, *a): pass
    def close(self): pass
    def fileno(self): return -1
    def getpeername(self): return ("127.0.0.1", self.port)
    def __enter__(self): return self
    def __exit__(self, *a): self.close()
    def makefile(self, mode="r", buffering=None, **k): f = io.BufferedReader(Lecture(self)); return f if "b" in mode else io.TextIOWrapper(f, **k)
    def recv(self, n, *a):
        b = bytearray(n); k = Lecture(self).readinto(b); return bytes(b[:k])
    def send(self, o): self.sendall(o); return len(o)
    def sendall(self, o):
        self.recu += bytes(o)
        if not self.serveur.get("muet"): (self.poste if self.serveur.get("smtp") else self.site)()
    def site(self):
        tete, trouve, corps = self.recu.partition(b"\r\n\r\n")
        if not trouve: return
        L = tete.decode("latin-1").split("\r\n"); taille = next((int(l.split(":", 1)[1]) for l in L[1:] if l.lower().startswith("content-length:")), 0)
        if len(corps) < taille: return
        self.recu = corps[taille:]; verbe, adresse = L[0].split(" ")[:2]; R = self.serveur["http"]
        code, entetes, texte = R.get(adresse) or R.get("*") or [404, [["Content-Type", "text/plain; charset=utf-8"]], "Rien ici.\n"]
        o = texte.encode(); self.a_lire += (f"HTTP/1.1 {code} {RAISONS.get(code, '')}\r\n" + "".join(f"{k}: {v}\r\n" for k, v in entetes) + f"Content-Length: {len(o)}\r\nConnection: close\r\n\r\n").encode("latin-1") + (b"" if verbe == "HEAD" else o)
    def poste(self):
        while True:
            if self.lettre is not None:
                i = self.recu.find(b"\r\n.\r\n")
                if i < 0: return
                self.lettre["texte"] = self.recu[:i + 2].decode("utf-8", "replace"); COURRIER.append(self.lettre); self.recu, self.lettre = self.recu[i + 5:], None; self.a_lire += b"250 OK\r\n"; self.pour = []; continue
            i = self.recu.find(b"\r\n")
            if i < 0: return
            l, self.recu = self.recu[:i].decode("latin-1"), self.recu[i + 2:]; mot = l.split(" ")[0].split(":")[0].upper(); nom = l.partition("<")[2].partition(">")[0]
            if mot == "EHLO": r = "250-berthe\r\n250 8BITMIME"
            elif mot == "MAIL": self.de, self.pour, r = nom, [], "250 OK"
            elif mot == "RCPT": connu = nom in self.serveur["smtp"]; r = "250 OK" if connu else "550 No such user"; connu and self.pour.append(nom)
            elif mot == "DATA": self.lettre, r = {"de": self.de, "pour": list(self.pour)}, "354 End data with <CR><LF>.<CR><LF>"
            elif mot == "QUIT": r = "221 Bye"
            else: r = "250 OK" if mot in ("HELO", "RSET", "NOOP") else "502 Command not implemented"
            self.a_lire += r.encode() + b"\r\n"
RAISONS = {200: "OK", 204: "No Content", 301: "Moved Permanently", 302: "Found", 303: "See Other", 304: "Not Modified", 308: "Permanent Redirect", 400: "Bad Request", 401: "Unauthorized", 403: "Forbidden", 404: "Not Found", 429: "Too Many Requests", 500: "Internal Server Error", 503: "Service Unavailable"}
def relier(adresse, timeout=object(), source_address=None, **k):
    hote, port = adresse; delai = timeout if isinstance(timeout, (int, float)) else socket.getdefaulttimeout(); s = SERVEURS.get(f"{hote}:{port}")
    if s: return Fil(hote, int(port), delai)
    if hote in ("localhost", "127.0.0.1") or any(c.rsplit(":", 1)[0] == hote for c in SERVEURS): raise ConnectionRefusedError(errno.ECONNREFUSED, "Connection refused")
    raise socket.gaierror(-2, "Name or service not known")
socket.create_connection = relier

# ---------- ssl : ce qu'il en faut pour vérifier un certificat ----------
ssl = types.ModuleType("ssl"); ssl.__doc__ = "Le ssl de la page : mêmes noms et mêmes réponses que le vrai, pour des serveurs inventés."
class SSLError(OSError):
    def __str__(self): return str(self.args[1]) if len(self.args) > 1 else str(self.args[0]) if self.args else ""
class SSLCertVerificationError(SSLError, ValueError): pass
SSLError.__module__ = SSLCertVerificationError.__module__ = "ssl"
MOIS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
def cert_time_to_seconds(t):
    import calendar
    m = re.fullmatch(r"(\w{3}) +(\d{1,2}) (\d\d):(\d\d):(\d\d) (\d{4}) GMT", t)
    if not m or m[1] not in MOIS: raise ValueError(f"time data {t!r} does not match format \"%b %d %H:%M:%S %Y GMT\"")
    return calendar.timegm((int(m[6]), MOIS.index(m[1]) + 1, int(m[2]), int(m[3]), int(m[4]), int(m[5])))
def en_gmt(t): s = time.gmtime(t); return f"{MOIS[s.tm_mon - 1]} {s.tm_mday:2d} {s.tm_hour:02d}:{s.tm_min:02d}:{s.tm_sec:02d} {s.tm_year} GMT"
class Coffre(Fil):
    def __init__(self, fil, contexte, nom):
        self.__dict__.update(fil.__dict__); self.contexte = contexte; c = self.cert = fil.serveur.get("cert"); faute = ""
        if not c: raise SSLError(1, "[SSL: WRONG_VERSION_NUMBER] wrong version number (_ssl.c:1000)")
        if contexte.verify_mode:
            if c.get("seul"): faute = "self-signed certificate"
            elif time.time() > c["au"]: faute = "certificate has expired"
            elif time.time() < c["du"]: faute = "certificate is not yet valid"
            elif contexte.check_hostname and nom not in c["noms"]: faute = f"Hostname mismatch, certificate is not valid for '{nom}'."
        if faute: e = SSLCertVerificationError(1, f"[SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed: {faute} (_ssl.c:1000)"); e.verify_message, e.verify_code = faute, {"s": 18, "c": 10, "H": 62}[faute[0]] if "yet" not in faute else 9; raise e
    def version(self): return "TLSv1.3"
    def cipher(self): return ("TLS_AES_256_GCM_SHA384", "TLSv1.3", 256)
    def getpeercert(self, binary_form=False):
        if not self.contexte.verify_mode: return {}
        c = self.cert; return {"subject": ((("commonName", c["noms"][0]),),), "issuer": ((("organizationName", "Autorité d'essai"),), (("commonName", "Racine d'essai"),)), "version": 3, "serialNumber": c.get("serie", "0A"), "notBefore": en_gmt(c["du"]), "notAfter": en_gmt(c["au"]), "subjectAltName": tuple(("DNS", n) for n in c["noms"])}
class SSLContext:
    def __init__(self, protocol=None): self.check_hostname, self.verify_mode, self.minimum_version, self.post_handshake_auth = True, 2, None, None
    def wrap_socket(self, sock, server_hostname=None, **k): return Coffre(sock, self, server_hostname)
    def load_verify_locations(self, *a, **k): pass
    def load_default_certs(self, *a): pass
    def set_alpn_protocols(self, *a): pass
def create_default_context(*a, **k): return SSLContext()
def sans_verifier(*a, **k): c = SSLContext(); c.check_hostname, c.verify_mode = False, 0; return c
for nom, v in dict(SSLError=SSLError, SSLCertVerificationError=SSLCertVerificationError, CertificateError=SSLCertVerificationError, SSLContext=SSLContext, SSLSocket=Coffre, create_default_context=create_default_context, _create_default_https_context=create_default_context, _create_unverified_context=sans_verifier, cert_time_to_seconds=cert_time_to_seconds, CERT_NONE=0, CERT_OPTIONAL=1, CERT_REQUIRED=2, PROTOCOL_TLS_CLIENT=16, HAS_ALPN=False, OPENSSL_VERSION="un certificat d'essai").items(): setattr(ssl, nom, v)
ssl.TLSVersion = types.SimpleNamespace(TLSv1_2=771, TLSv1_3=772); sys.modules["ssl"] = ssl

# ---------- lancer ----------
def dormir(s): avancer(s)
time.sleep = dormir
FILTRES = warnings.filters[:]
def propre(ici, env):
    for n in [n for n, m in list(sys.modules.items()) if str(getattr(m, "__file__", "") or "").startswith(("/home/toi", "/srv", "/tmp"))]: del sys.modules[n]
    L = sys.modules.get("logging")
    if L:
        for h in L.root.handlers[:]: L.root.removeHandler(h)
        L.root.manager.loggerDict.clear(); L.root.setLevel(L.WARNING); L.disable(L.NOTSET); L._handlers.clear(); del L._handlerList[:]
    atexit._clear(); L and atexit.register(L.shutdown); warnings.filters[:] = FILTRES; warnings._filters_mutated(); socket.setdefaulttimeout(None); random.seed()
    os.environ.clear(); os.environ.update(env); os.umask(0o022); os.chdir(ici); importlib.invalidate_caches(); linecache.clearcache(); Clavier.vide = False
def regler(j): SERVEURS.clear(); SERVEURS.update(j["serveurs"]); COURRIER.clear()
def courir(texte):
    j = json.loads(texte); mots, ici = j["mots"], j["ici"]; regler(j); propre(ici, j["env"]); code, args = 0, mots
    m = types.ModuleType("__main__"); m.__dict__["__builtins__"] = builtins; garde = sys.stdin, sys.stdout, sys.stderr, sys.argv, sys.path[:], sys.modules["__main__"]; sys.modules["__main__"] = m
    sys.stdout, sys.stderr = flux(1, "strict"), flux(2, "backslashreplace"); sys.stdin = io.TextIOWrapper(io.BufferedReader(Clavier()) if j["entree"] is None else io.BytesIO(j["entree"].encode()), encoding="utf-8")
    try:
        if mots[0] == "-m":
            sys.path[:] = [ici, *garde[4]]
            if importlib.util.find_spec(mots[1]) is None: print(f"/usr/bin/python3: No module named {mots[1]}", file=sys.stderr); raise SystemExit(1)
            sys.argv = mots[1:]; runpy.run_module(mots[1], run_name="__main__", alter_sys=True)
        else:
            if mots[0] == "-c": source, nom, sys.argv, dou = mots[1], "<string>", ["-c", *mots[2:]], ""
            elif mots[0] == "-": source, nom, sys.argv, dou = sys.stdin.read(), "<stdin>", mots, ""
            else:
                nom = os.path.normpath(os.path.join(ici, mots[0])); sys.argv, dou = mots, os.path.dirname(nom)
                if os.path.isdir(nom): print(f"/usr/bin/python3: can't find '__main__' module in '{nom}'", file=sys.stderr); raise SystemExit(1)
                try:
                    with open(nom, "rb") as f: source = f.read()
                except OSError as e: print(f"python3: can't open file '{nom}': {e.args[1].join(['[Errno %d] ' % e.args[0], ''])}", file=sys.stderr); raise SystemExit(2)
                m.__file__ = nom
            sys.path[:] = [dou, *garde[4]]; exec(compile(source, nom, "exec"), m.__dict__)
    except SystemExit as e:
        c = e.code; code = 0 if c is None else c & 255 if isinstance(c, int) else (print(c, file=sys.stderr), 1)[1]
    except BaseException as e:
        raconter(e); code = 130 if isinstance(e, KeyboardInterrupt) else 1; e.__traceback__ = None
    finally:
        try: atexit._run_exitfuncs()
        except BaseException as e: raconter(e)
        m.__dict__.clear(); sys.stdin, sys.stdout, sys.stderr, sys.argv, sys.path[:], sys.modules["__main__"] = garde; gc.collect(); os.chdir("/")
    return json.dumps({"code": code, "attend": Clavier.vide, "courrier": COURRIER})
def simple(v):                                   # ce qu'un but peut relire en JavaScript
    import datetime, pathlib
    if isinstance(v, dict): return {k if isinstance(k, str) else " ".join(map(str, k)) if isinstance(k, tuple) else str(simple(k)): simple(x) for k, x in v.items()}
    if isinstance(v, (set, frozenset)): return sorted((simple(x) for x in v), key=str)
    if isinstance(v, (list, tuple)) or hasattr(v, "__next__"): return [simple(x) for x in v]
    if isinstance(v, (bytes, bytearray)): return v.decode("latin-1")
    if isinstance(v, (datetime.datetime, datetime.date)): return v.isoformat()
    if isinstance(v, datetime.timedelta): return v.total_seconds()
    return v if v is None or isinstance(v, (bool, int, float, str)) else str(v)
def valoir(texte):                               # la valeur de la dernière ligne d'un petit programme qui importe ceux de l'élève
    j = json.loads(texte); ici = j["ici"]; regler(j); propre(ici, j["env"]); r = {}; garde = sys.stdin, sys.stdout, sys.stderr, sys.argv, sys.path[:]; dit = io.StringIO(); importe = [False]
    sys.stdout = sys.stderr = dit; sys.stdin = io.TextIOWrapper(io.BytesIO(b"")); sys.argv, sys.path[:] = ["but"], [ici, *garde[4]]; espace = {"__name__": "but", "__builtins__": builtins, **j["donnees"]}
    try:
        A = ast.parse(j["texte"]); dernier = A.body.pop() if isinstance(A.body[-1], ast.Expr) else None
        for n in A.body: importe[0] = isinstance(n, (ast.Import, ast.ImportFrom)); exec(compile(ast.Module([n], []), "<but>", "exec"), espace)
        importe[0] = False; r["v"] = simple(eval(compile(ast.Expression(dernier.value), "<but>", "eval"), espace)) if dernier else None
    except BaseException as e:
        pas = [f for f in traceback.extract_tb(e.__traceback__) if not f.filename.startswith("<") and "/lib/python" not in f.filename]; r["erreur"] = linux(f"{type(e).__name__}: {e}"); r["importe"] = importe[0]
        if isinstance(e, SyntaxError) and e.filename and not e.filename.startswith("<"): r["fichier"], r["ligne"], r["erreur"] = os.path.relpath(e.filename, ici), e.lineno, f"{type(e).__name__}: {e.msg}"
        elif pas: r["fichier"], r["ligne"] = os.path.relpath(pas[-1].filename, ici), pas[-1].lineno
        e.__traceback__ = None
    finally: espace.clear(); sys.stdin, sys.stdout, sys.stderr, sys.argv, sys.path[:] = garde; gc.collect(); os.chdir("/")
    return json.dumps({**r, "dit": dit.getvalue(), "courrier": COURRIER})
import importlib.util
`;

  /* ---------- l'ouvrier : une seule fonction, qui ne voit rien de la page ---------- */
  function OUVRIER(T, B, MONDE, HARNAIS, DIRE, PYTHON) {
    "use strict";
    const G = globalThis, { existe, enfants, ailleurs, NOEUD } = T.outils, MAISON = "/home/toi/guet", RACINES = ["/home/toi", "/srv", "/tmp"], monde = MONDE(B), ENV = { HOME: "/home/toi", USER: "toi", LANG: "C.UTF-8", TZ: "UTC", PATH: "/usr/local/bin:/usr/bin:/bin" }, rate = dit => { throw Object.assign(new Error(dit), { pour: "toi" }); };

    /* ---------- l'heure de l'histoire : Python la demande à l'horloge du navigateur, qu'on décale ---------- */
    const vraie = G.HORLOGE_VRAIE || (G.HORLOGE_VRAIE = Date.now.bind(Date)); let ecart = 0; const mettreAlHeure = s => { ecart = s * 1000 - vraie(); }; Date.now = () => Math.floor(vraie() + ecart);
    if (!G.PYODIDE) { Date.prototype.getTimezoneOffset = () => 0; for (const k of ["FullYear", "Month", "Date", "Day", "Hours", "Minutes", "Seconds"]) Date.prototype["get" + k] = Date.prototype["getUTC" + k]; }

    /* ---------- Python, chargé une fois ---------- */
    let P = null, PY = null, coffre = false, sortie = () => {}, dormi = 0;
    async function preparer({ F = {}, x = {} } = {}) {
      if (!P) P = (async () => { if (!G.PYODIDE) { try { G.importScripts(PYTHON + "pyodide.js"); } catch (e) { rate("sans connexion"); } } const py = await (G.PYODIDE ? G.PYODIDE() : G.loadPyodide({ indexURL: PYTHON })), o = py.globals.get("dict")(); o.set("__name__", "guet"); o.set("dire", (n, t) => sortie(n, t)); o.set("avancer", s => { dormi += s; ecart += s * 1000; }); o.set("SOURCE", HARNAIS); py.runPython("exec(compile(SOURCE, '<guet>', 'exec'), globals())", { globals: o }); const FS = py.FS, renommer = FS.rename;
        const lire = FS.readlink; FS.readlink = c => { const n = FS.lookupPath(c).node; return n && n.node_ops.readlink ? n.node_ops.readlink(n) : lire.call(FS, c); };      // le lien tel qu'il est écrit, et pas le chemin où il mène
        /* Emscripten garde la trace du fichier remplacé, qui reparaît quand on efface le nouveau : on l'efface d'abord. */
        FS.rename = (de, vers) => { let A, B; try { A = FS.lookupPath(de).node; B = FS.lookupPath(vers).node; } catch (e) { /* rien à remplacer */ } if (A && B && A !== B && !FS.isDir(A.mode) && !FS.isDir(B.mode)) FS.unlink(vers); return renommer.call(FS, de, vers); };
        for (const r of RACINES) py.FS.mkdirTree(r); { const neuf = py.FS.mknod; py.FS.mknod = (c, mode, d) => neuf(c, mode & ~0o022, d); } return PY = { FS: py.FS, py, version: py.runPython("import platform; platform.python_version()"), courir: o.get("courir"), valoir: o.get("valoir") }; })().catch(e => { P = null; throw e; }); await P;
      if (!coffre && (x.openssl || Object.values(F).some(t => /\b(scrypt|pbkdf2_hmac)\b/.test(t)))) { await PY.py.loadPackage("hashlib", { messageCallback: () => {} }); PY.py.runPython("import hashlib, importlib\nimportlib.reload(hashlib)"); coffre = true; } return {};
    }

    /* ---------- un seul disque, vu par Bash et par Python ---------- */
    const enOctets = n => n.binaire ? Uint8Array.from(n.dedans, c => c.charCodeAt()) : B.enOctets(n.dedans), pareils = (a, b) => { if (a.length !== b.length) return false; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; };
    const lireOctets = o => { try { const t = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(o); if (!t.includes("\0")) return { dedans: t, binaire: false }; } catch (e) { /* ce n'est pas du texte */ } let s = ""; for (let i = 0; i < o.length; i += 8192) s += String.fromCharCode(...o.subarray(i, i + 8192)); return { dedans: s, binaire: true }; };
    const PLAN = new Map();                                                                          // ce qui est posé, en ce moment, dans les fichiers de Python
    function poserDisque(L) {
      const FS = PY.FS, vus = new Set(L.map(f => f.c)); FS.ignorePermissions = true;
      for (const [c, f] of [...PLAN].sort((a, b) => b[0].length - a[0].length)) { const g = vus.has(c) && L.find(k => k.c === c); if (g && g.genre === f.genre && (f.genre !== "l" || f.vers === g.vers)) continue; if (f.genre === "d") FS.rmdir(c); else FS.unlink(c); PLAN.delete(c); }
      for (const f of L) { const p = PLAN.get(f.c); if (f.genre === "d") { if (!p) FS.mkdir(f.c); } else if (f.genre === "l") { if (!p) FS.symlink(f.vers, f.c); } else if (!p || p.o !== f.o && !pareils(p.o, f.o)) FS.writeFile(f.c, f.o); if (f.genre !== "l") FS.chmod(f.c, f.mode); PLAN.set(f.c, f); }
      for (const f of [...L].reverse()) if (f.genre !== "l") FS.utime(f.c, f.le * 1000, f.le * 1000); for (const [, f] of PLAN) f.t = f.genre === "l" ? 0 : +FS.lstat(f.c).mtime; FS.ignorePermissions = false;
    }
    /* Ce que Python a changé : [{ c, genre, o, mode, le, parti }]. */
    function relever() {
      const FS = PY.FS, R = [], vus = new Set(); FS.ignorePermissions = true;
      const visiter = d => { for (const nom of FS.readdir(d)) { if (nom === "." || nom === "..") continue; const c = d + "/" + nom, s = FS.lstat(c), genre = FS.isDir(s.mode) ? "d" : FS.isLink(s.mode) ? "l" : "f", p = PLAN.get(c); vus.add(c); const f = { c, genre, mode: s.mode & 0o7777, le: +s.mtime / 1000, t: +s.mtime }; if (genre === "l") f.vers = FS.readlink(c); if (genre === "f") f.o = FS.readFile(c); if (!p || p.genre !== genre || p.mode !== f.mode && genre !== "l" || genre === "f" && (p.t !== f.t || !pareils(p.o, f.o))) { R.push(f); PLAN.set(c, f); } if (genre === "d") visiter(c); } };
      for (const r of RACINES) visiter(r); for (const c of [...PLAN.keys()]) if (!vus.has(c)) { R.push({ c, parti: true }); PLAN.delete(c); } FS.ignorePermissions = false; return R;
    }
    /* Le disque du terminal, à plat. Un fichier inchangé garde les mêmes octets en mémoire. */
    const OCTETS = new WeakMap(), octetsDe = n => { const k = OCTETS.get(n); if (k && k.t === n.dedans) return k.o; const o = enOctets(n); OCTETS.set(n, { t: n.dedans, o }); return o; };
    function aPlat(X) { const L = []; const voir = (n, c) => { if (!RACINES.includes(c)) L.push({ c, genre: n.genre, mode: n.mode & 0o7777, le: n.le, ...(n.genre === "l" ? { vers: n.dedans } : n.genre === "f" ? { o: octetsDe(n) } : {}) }); if (n.genre === "d") for (const k of enfants(n)) voir(n.dedans.get(k), c + "/" + k); }; for (const r of RACINES) { const n = existe(X, r); if (n) voir(n, r); } return L; }
    function reprendre(X, R) {
      const W = X.W; for (const f of R.filter(k => k.parti).sort((a, b) => b.c.length - a.c.length)) { const d = existe(X, f.c.replace(/\/[^/]*$/, "")); if (d && d.genre === "d") d.dedans.delete(f.c.split("/").pop()); }
      for (const f of R) { if (f.parti) continue; const d = existe(X, f.c.replace(/\/[^/]*$/, "")), nom = f.c.split("/").pop(); let n = d.dedans.get(nom); if (n && n.genre !== f.genre) { d.dedans.delete(nom); n = null; } if (!n) { n = NOEUD(W, f.genre, X.u, f.mode, f.genre === "d" ? new Map() : ""); d.dedans.set(nom, n); } n.mode = f.mode; n.le = f.le; if (f.genre === "l") n.dedans = f.vers; if (f.genre === "f") { const l = lireOctets(f.o); n.dedans = l.dedans; if (l.binaire) { n.binaire = true; n.poids = f.o.length; } else { delete n.binaire; delete n.poids; } OCTETS.set(n, { t: n.dedans, o: f.o }); } }
    }

    /* ---------- « python3 », dans le terminal ---------- */
    const serveurs = x => Object.fromEntries(Object.entries(monde.serveurs).map(([c, s]) => [c, s.cert ? { ...s, cert: { ...s.cert, du: Date.parse(s.cert.du) / 1000, au: Date.parse(s.cert.au) / 1000 } } : s]));
    function poster(X, L) { for (const l of L) { const d = existe(X, MAISON + "/courrier") || (() => { const n = NOEUD(X.W, "d", X.u, 0o755, new Map()); existe(X, MAISON).dedans.set("courrier", n); return n; })(), n = NOEUD(X.W, "f", X.u, 0o644, "X-De: " + l.de + "\nX-Pour: " + l.pour.join(", ") + "\n" + l.texte.replace(/\r\n/g, "\n")); d.dedans.set(d.dedans.size + 1 + ".eml", n); } }
    function python3(a, x, io) {
      let i = 0; for (; i < a.length && /^-./.test(a[i]) && !/^-[cm]$/.test(a[i]); i++) { if (/^(-V|--version)$/.test(a[i])) { io[1].put("Python " + PY.version + "\n"); return 0; } if (a[i] === "-W") { i++; continue; } if (!/^-[uBqsES]+$/.test(a[i])) ailleurs("python3 " + a[i]); }
      let mots = a.slice(i); if (!mots.length) { if (io[0].tty) ailleurs("python3 sans nom de fichier (la console, où l'on tape du Python ligne par ligne)"); mots = ["-"]; } if (/^-[cm]$/.test(mots[0]) && !mots[1]) { io[2].put("Argument expected for the " + mots[0] + " option\nusage: python3 [option] ... [-c cmd | -m mod | file | -] [arg] ...\nTry `python -h' for more information.\n"); return 2; }
      const X = { ...x }, entree = io[0].tty ? null : io[0].tout(); poserDisque(aPlat(X)); mettreAlHeure(x.W.heure); dormi = 0; sortie = (n, t) => io[n].put(t);
      const r = JSON.parse(PY.courir(JSON.stringify({ mots, ici: x.ici, env: Object.fromEntries([...x.env].filter(([, v]) => v.x).map(([k, v]) => [k, v.v])), entree, serveurs: serveurs() }))); reprendre(X, relever()); x.W.heure += dormi; poster(X, r.courrier); if (r.attend && io[0].tty) io[0].tout(); return r.code;
    }

    /* ---------- le disque de départ d'un exercice ---------- */
    const visible = (c, n) => { const r = monde.arrive.filter(([p]) => c.startsWith(p)).pop(); return !r || n >= r[1] && n <= (r[2] ?? 99); };
    function fichiersDe(F, x, plus = {}) {
      const S = {}; for (const [c, f] of Object.entries(monde.fichiers)) if (x.toutes || visible(c, x.lecon ?? 99)) S[c] = typeof f === "string" ? { t: f } : f; for (const [c, f] of Object.entries(monde.etat(x.lecon))) if (f) S[c] = f; else delete S[c];
      for (const [c, t] of Object.entries({ ...x.plus, ...F, ...plus })) { if (c === "terminal") continue; if (t === null) delete S[c]; else S[c] = typeof t === "string" ? { t, mode: /^#!/.test(t) ? "755" : "644", le: monde.copie } : { le: monde.copie, ...t }; } return S;
    }
    function ouvrir(F, x, plus) {
      const S = fichiersDe(F, x, plus), fichiers = { "~/guet/": {} }; for (const [c, f] of Object.entries(S)) fichiers[c[0] === "/" ? c : "~/guet/" + c] = f.vers ? { vers: f.vers, le: f.le || monde.pose } : { t: f.b ? atob(f.b) : f.t, brut: true, mode: f.mode || "644", le: f.le || monde.pose };
      const X = T.ouvrir({ machine: "lanterne", qui: "toi", zone: "UTC", heure: x.maintenant || monde.maintenant(x.lecon), ne: monde.pose, ici: "~/guet", largeur: x.largeur || 80, env: { TIME_STYLE: "+%F %T", TZ: "UTC", LANG: "C.UTF-8", USER: "toi", PYTHONUNBUFFERED: "1", PYTHONDONTWRITEBYTECODE: "1", ...x.env }, programmes: { ...B.programmes, python3, python: python3 }, fichiers }); for (const [c, f] of Object.entries(S)) if (f.b) { const n = existe(X, c[0] === "/" ? c : MAISON + "/" + c); n.binaire = true; n.poids = n.dedans.length; } return X;
    }

    /* ---------- ce qu'on montre ---------- */
    const AIDES = [[/error: the following arguments are required: (.+)/, m => "Il manque quelque chose à ta commande : " + m[1] + "."], [/error: unrecognized arguments: (.+)/, m => "L'outil ne connaît pas « " + m[1] + " »."], [/error: argument (\S+): invalid (\w+) value: (.+)/, m => "Après " + m[1] + ", l'outil attend un nombre, pas " + m[3] + "."], [/error: argument (\S+): expected one argument/, m => "Après " + m[1] + ", il manque une valeur."],
      [/can't open file '([^']+)'/, m => "Aucun fichier ne s'appelle « " + m[1].replace(MAISON + "/", "") + " » ici."], [/JSONDecodeError: (.*)/, () => "Ce texte n'est pas du JSON valable : il est vide, coupé, ou écrit autrement."], [/UnicodeDecodeError/, () => "Ce fichier contient des octets qui ne sont pas du texte en UTF-8. Ouvre-le avec errors=\"replace\", ou en binaire (\"rb\") si ce n'est pas du texte."], [/PermissionError: .*'([^']+)'/, m => "Tu n'as pas le droit d'ouvrir « " + m[1] + " »."], [/IsADirectoryError: .*'([^']+)'/, m => "« " + m[1] + " » est un dossier, pas un fichier."], [/FileExistsError: .*'([^']+)'/, m => "« " + m[1] + " » existe déjà."],
      [/(?:re\.)?error: (.*) at position (\d+)/, m => "Ce motif est mal écrit, vers le signe n° " + m[2] + "."], [/can't compare offset-naive and offset-aware|can't subtract offset-naive and offset-aware/, () => "L'une des deux dates connaît son fuseau, l'autre non : on ne peut pas les comparer. Donne un fuseau aux deux."], [/ValueError: time data (.*) does not match format/, m => "La date " + m[1] + " n'a pas la forme annoncée à strptime."], [/KeyboardInterrupt/, () => "Le serveur se tait, et ton programme n'a pas de limite de temps : il attendrait toute la nuit. On l'a arrêté (Ctrl+C)."], [/Header values may not contain linefeed/, () => "Le titre d'un courriel tient sur une seule ligne : enlève les retours à la ligne."], [/certificate has expired/, () => "Le certificat de ce site est périmé."], [/URLError: .*Name or service not known|gaierror/, () => "Aucune machine ne porte ce nom."], [/Connection refused/, () => "La machine existe, mais rien n'écoute à cette porte."], [/^TimeoutError|timed out/m, () => "Le serveur n'a pas répondu à temps."], [/FAILED \(/, () => "Au moins un test échoue : lis la ligne qui commence par AssertionError."]];
    const expliquer = t => { for (const [r, d] of AIDES) { const m = t.match(r); if (m) return d(m); } const l = t.trim().split("\n").pop(); if (!/^[\w.]*(Error|Exception|Interrupt|Warning)\b|^[\w.]+: /.test(l)) return ""; for (const [r, d] of DIRE) { const m = l.match(r); if (m) return d(m); } return ""; };
    const aider = t => expliquer(t) || T.expliquer(t).replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&amp;/g, "&"), ecrire = r => B.montrer(r, { maisons: ["~/guet"], aider, rate: /^Traceback |^(\w+\.)*\w*(Error|Exception): |: error: |FAILED \(|can't open file|No module named/m });

    /* ---------- les buts ---------- */
    function outils(M) {
      const V = monde.V, jeter = r => { const ou = r.fichier ? r.fichier + ", ligne " + r.ligne + " : " : ""; if (/^SystemExit/.test(r.erreur) && r.importe) rate("dès qu'on l'importe, ton fichier se lance tout seul : mets le lancement sous if __name__ == \"__main__\":"); const m = r.erreur.match(/^ImportError: cannot import name '(\w+)' from '(\w+)'/); if (m) rate(m[2] + ".py n'a rien qui s'appelle « " + m[1] + " »"); rate(ou + (expliquer(r.erreur) || r.erreur).replace(/\.$/, "")); };
      const e = { F: M.F, V, L: M.L, sortie: M.L.map(r => r.sortie).join(""), rate, tape: r => M.L.some(l => r.test(l.texte)), sha: t => B.sha256(B.enOctets(t)), fichier: c => { const f = monde.fichiers[c]; return f && (typeof f === "string" ? f : f.t); },
        py: (texte, donnees = {}, plus, options = {}) => { const X = ouvrir(M.F, { ...M.x, ...options }, plus); poserDisque(aPlat(X)); mettreAlHeure(X.W.heure); const r = JSON.parse(PY.valoir(JSON.stringify({ texte, donnees, ici: MAISON, env: { ...ENV, ...M.x.env, ...options.env }, serveurs: serveurs() }))); relever(); e.dit = r.dit; e.courrier = r.courrier; if (r.erreur) { if (options.erreur) return { erreur: r.erreur }; jeter(r); } return r.v; },
        essai: (ordre, plus, options = {}) => { const X = ouvrir(M.F, { ...M.x, ...options }, plus); let code = 0, s = ""; for (const o of T.decouper(ordre)) { const r = T.taper(X, o.texte); s += r.sortie; code = r.code; } s = s.replace(/\r/g, ""); const ou = c => existe(X, c[0] === "/" ? c : MAISON + "/" + c); return { code, sortie: s, lire: c => { const n = ou(c); return n ? n.dedans : undefined; }, mode: c => (ou(c) || { mode: 0 }).mode & 0o777, liste: c => { const n = ou(c); return n && n.genre === "d" ? enfants(n) : []; }, plante: /^Traceback /m.test(s) && (expliquer(s) || s.trim().split("\n").pop()) }; } };
      return e;
    }

    /* ---------- jouer un exercice ---------- */
    let dernier = null;
    async function faire({ F, x, buts }) {
      await preparer({ F, x }); const M = { F, x, L: [], X: ouvrir(F, x) }; for (const o of T.decouper(F.terminal || "")) M.L.push({ ligne: o.ligne, ...T.taper(M.X, o.texte) });
      const lignes = F.terminal === undefined ? [] : M.L.flatMap(ecrire), points = [], E = outils(M); for (const [dit, source] of buts || []) { let ok = false, raison = ""; try { ok = !!(0, eval)("(" + source + ")")(E); } catch (e) { if (e.pour) raison = e.message; } points.push([dit + (raison ? " (" + raison + ")" : ""), ok, raison]); } dernier = M; return { lignes, points, ...(x.brut ? { brut: M.L.map(r => ({ texte: r.texte, sortie: r.sortie, code: r.code })) } : {}) };
    }
    async function encore({ texte }) { const M = dernier; if (!M) return { lignes: [] }; await preparer({ F: { t: texte }, x: M.x }); const n = M.L.length; for (const o of T.decouper(texte)) M.L.push(T.taper(M.X, o.texte)); return { lignes: M.L.slice(n).flatMap(ecrire) }; }
    return { preparer, faire, encore, monde, fichiersDe, serveurs };
  }

  const source = (TERMINAL, TROUSSE, MONDE, DIRE) => "var OUTIL = (() => { const T = (" + TERMINAL + ")(); return (" + OUVRIER + ")(T, (" + TROUSSE + ")(T), " + MONDE + ", " + JSON.stringify(HARNAIS) + ", [" + DIRE.map(([r, f]) => "[" + r + ", " + f + "]").join(", ") + "], " + JSON.stringify(PYTHON) + "); })();";
  if (!PAGE) return { source, LIMITE };

  /* ---------- la page ---------- */
  const demande = (F, a, buts, largeur) => ({ quoi: "faire", F, x: { lecon: (window.DAY || {}).num, ...a.guet, largeur }, buts: (buts || []).map(([t, f]) => [t, String(f)]) });
  let hote = null; const H = () => hote || (hote = Atelier.terminal({ ici: ICI, fichiers: ["terminal", "enquete-outils", MONDE, "python"], noms: { terminal: "TERMINAL", "enquete-outils": "TROUSSE", [MONDE]: "MONDE", python: "Python" }, source: (T, B, M, P) => source(T, B, M, P.DIRE), limite: LIMITE, patience: PATIENCE, demande, titre: "Le terminal", classe: "au-terminal en-terminal", attente: "Python se réveille… La première fois, c'est un peu long.", rien: "(rien à montrer : écris une commande ci-dessous)", boucle: "Une boucle sans fin, dans ton programme ou dans tes commandes.", sansReseau: "Cet exercice a besoin d'Internet, pour charger Python. Vérifie ta connexion, puis relance : ton code est gardé.", invites: [["*", "$", "une commande, puis Entrée"]] }));
  return { cadre: (b, a) => H().cadre(b, a), essayer: (...a) => H().essayer(...a), eprouver: (...a) => H().eprouver(...a), source, demande };
})();
if (typeof module === "object" && module.exports) module.exports = Guet;

"""Joue les programmes Django des jeux, chacun dans un projet neuf, avec une vraie base SQLite en mémoire. Reçoit, en JSON, [[texte, entrée, options], …].
Rend, en JSON, { sortie, arret } : arret est la dernière ligne de l'erreur, « sans fin », ou rien.
Une ligne « # port/models.py », ou « {# templates/page.html #} », ouvre un fichier du projet ; « # console » referme : ce qui n'est dans aucun fichier est joué à la fin, tables créées.
Ce programme-là dispose de essayer("le vrai"), qui joue les fiches de tous les tests.py et affiche « le vrai : vert », « rouge » ou « aucun test trouvé »,
et de visiter("GET /salon/", "POST /diner/ plat=soupe", "ACTUALISER"), qui affiche ce que reçoit un navigateur ; lire(…) n'en garde que le texte. chrome("https://salon.example/") ouvre la page dans le vrai Chrome. dire(qs) écrit le SQL d'un QuerySet, abrégé comme dans les leçons.
« # mysql », seul sur sa ligne : le vrai MySQL, dans une base à soi. MYSQL_MDP : le mot de passe de root, sur cette machine ; ou MYSQL_PRISE, le chemin de sa prise. ensemble(f, g) joue les deux à la même seconde, chacun avec sa connexion.
Un dossier est une application ; les adresses sont dans le premier urls.py, celui de config d'abord ; un settings.py peut ajouter des réglages."""
import contextlib, glob, html, importlib, io, json, logging, multiprocessing, os, re, signal, sys, tempfile, threading, time, traceback, unittest
from urllib.parse import parse_qsl

try:
    import django.core.checks, django.core.management, django.db.models, django.forms, django.test, django.urls, django.views.generic  # noqa: F401
except ImportError:
    sys.exit(3)
from django.conf import settings


def ranger(texte):
    fichiers, ou = {None: []}, None
    for ligne in texte.split("\n"):
        m = re.fullmatch(r"# (console|[\w/-]+\.\w+)|\{# ([\w/-]+\.html) #\}", ligne)
        if m: ou = None if m[1] == "console" else m[1] or m[2]
        fichiers.setdefault(ou, []).append("" if m else ligne)
    return {f: "\n".join(l) for f, l in fichiers.items()}


def essayer(nom):
    fiches, vu = unittest.TestSuite(), unittest.TestResult()
    for f in sorted(glob.glob("*/tests.py")): fiches.addTests(unittest.TestLoader().loadTestsFromModule(importlib.import_module(f[:-3].replace("/", "."))))
    fiches.run(vu)
    if nom: print(nom, ":", "aucun test trouvé" if not vu.testsRun else "vert" if vu.wasSuccessful() else "rouge")


def dire(qs):
    """Le SQL d'un QuerySet, abrégé comme dans les leçons : sans guillemets, « … » pour la liste des colonnes, et leur nom court s'il n'y a qu'une table."""
    sql = re.sub(r"^SELECT (DISTINCT )?\w+\.\w+(, \w+\.\w+)* FROM", r"SELECT \1… FROM", str(qs.query).replace('"', ""))
    print(sql if " JOIN " in sql else re.sub(r"\b[a-z_]+\.(\w+)", r"\1", sql))


class Visiteur:
    """Le même du début à la fin : il garde ses cookies, et renvoie le jeton du dernier formulaire qu'il a vu. Un code ne s'écrit que s'il n'est pas 200."""
    navigateur = jeton = derniere = None

    def demander(self, geste, adresse, champs=""):
        if geste == "GET": r = self.navigateur.get(adresse)
        else: r = self.navigateur.post(adresse, {**dict(parse_qsl(champs, keep_blank_values=True)), **({"csrfmiddlewaretoken": self.jeton} if self.jeton else {})})
        vu = re.search(r'name="csrfmiddlewaretoken" value="(\w+)"', r.content.decode())
        if vu: self.jeton = vu[1]
        return r

    def visiter(self, *demandes, texte=False):
        self.navigateur = self.navigateur or django.test.Client(enforce_csrf_checks=True)
        for d in demandes:
            if d != "ACTUALISER": self.derniere = d.split(" ", 2)
            if self.derniere[0] == "POST" and not self.jeton:                                 # le formulaire, avant de l'envoyer
                self.navigateur.raise_request_exception = False; self.demander("GET", self.derniere[1]); self.navigateur.raise_request_exception = True
            r = self.demander(*self.derniere)
            page = "\n".join(l.strip() for l in re.sub(r'<input type="hidden" name="csrfmiddlewaretoken"[^>]*>', "", r.content.decode()).split("\n") if l.strip())
            if texte: page = " ".join(html.unescape(re.sub(r"<[^>]*>", " ", page)).split())
            if 300 <= r.status_code < 400: self.derniere = ["GET", r.url]; print("→", r.url)
            else: print(*[x for x in [r.status_code if r.status_code != 200 else "", "" if r.status_code >= 400 and "<!doctype" in r.content[:20].decode().lower() else page] if x])


def mysql(ordre):
    """Lance un ordre en root ; rend de quoi y brancher Django, ou rien si aucun MySQL ne répond."""
    mdp, prise = os.environ.get("MYSQL_MDP"), os.environ.get("MYSQL_PRISE")
    if mdp is None and not prise: return None
    import pymysql
    from django.db.backends.mysql.features import DatabaseFeatures
    pymysql.version_info = (2, 2, 7, "final", 0); pymysql.install_as_MySQLdb(); DatabaseFeatures.minimum_database_version = (8, 0)
    c = pymysql.connect(user="root", password=mdp or "", **({"unix_socket": prise} if prise else {"host": "127.0.0.1"})); c.cursor().execute(ordre); c.close()
    return {"ENGINE": "django.db.backends.mysql", "USER": "root", "PASSWORD": mdp or "", "HOST": prise or "127.0.0.1"}


def ensemble(*gens):
    """À la même seconde : l'on traîne un peu après chaque lecture."""
    from django.db import connection
    def lent(suite, sql, *reste):
        r = suite(sql, *reste)
        if sql.startswith("SELECT"): time.sleep(.25)
        return r
    def seul(f):
        with connection.execute_wrapper(lent): f()
        connection.close()
    fils = [threading.Thread(target=seul, args=[f]) for f in gens]
    for f in fils: f.start()
    for f in fils: f.join()


def chrome(*adresses):
    """Le vrai Chrome, devant ce projet servi pour de vrai, en http et en https. Toutes les adresses en .example y mènent : request.get_host() dit laquelle. Écrit ce que la page montre, une fois ses scripts et ses images passés."""
    import ssl, subprocess
    from django.core.handlers.wsgi import WSGIHandler
    from django.core.servers.basehttp import ThreadedWSGIServer
    from django.db import connections
    from django.test.testcases import QuietWSGIRequestHandler
    signal.alarm(40); base = connections["default"]; base.ensure_connection(); base.inc_thread_sharing(); regles, app = [], WSGIHandler()
    subprocess.run(["openssl", "req", "-x509", "-newkey", "ec", "-pkeyopt", "ec_paramgen_curve:prime256v1", "-nodes", "-subj", "/CN=x", "-keyout", "tls.pem", "-out", "tls.crt"], check=True, capture_output=True)
    for porte, schema in ((80, "http"), (443, "https")):
        s = ThreadedWSGIServer(("127.0.0.1", 0), QuietWSGIRequestHandler, connections_override={"default": base})
        if schema == "https": c = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER); c.load_cert_chain("tls.crt", "tls.pem"); s.socket = c.wrap_socket(s.socket, server_side=True)
        s.set_app(lambda env, repondre, schema=schema: app({**env, "wsgi.url_scheme": schema}, repondre)); threading.Thread(target=s.serve_forever, daemon=True).start()
        regles.append(f"MAP *:{porte} 127.0.0.1:{s.server_address[1]}")
    for a in adresses:
        vu = subprocess.run([os.environ.get("CHROME") or "google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu", "--no-proxy-server", "--ignore-certificate-errors", "--host-resolver-rules=" + ", ".join(regles), "--user-data-dir=" + os.path.abspath("profil"), "--virtual-time-budget=8000", "--dump-dom", a], capture_output=True, text=True).stdout
        print(" ".join(html.unescape(re.sub(r"<(script|style|title)\b.*?</\1>|<[^>]*>", " ", vu, flags=re.S)).split()))


def monter(fichiers, base):
    for f, texte in fichiers.items():
        if f:
            os.makedirs(os.path.dirname(f) or ".", exist_ok=True)
            with open(f, "w", encoding="utf8") as s: s.write(texte)
    sys.path.insert(0, os.getcwd())
    applis = sorted({f.split("/")[0] for f in fichiers if f and "/" in f} - {"config", "templates"})
    adresses, reglages = [[f[:-3].replace("/", ".") for f in (a + nom for a in ["config", *applis]) if f in fichiers] for nom in ("/urls.py", "/settings.py")]
    siens = vars(importlib.import_module(reglages[0])) if reglages else {}
    settings.configure(**{**dict(
        SECRET_KEY="jeu", ALLOWED_HOSTS=["*"], USE_TZ=True, TIME_ZONE="Europe/Brussels", LOGIN_URL="/entrer/", STATIC_URL="static/", ROOT_URLCONF=adresses[0] if adresses else "django.contrib.staticfiles.urls",
        INSTALLED_APPS=["django.contrib." + a for a in ("admin", "auth", "contenttypes", "sessions", "messages", "staticfiles")] + applis,
        MIDDLEWARE=["django.contrib.sessions.middleware.SessionMiddleware", "django.middleware.common.CommonMiddleware", "django.middleware.csrf.CsrfViewMiddleware", "django.contrib.auth.middleware.AuthenticationMiddleware", "django.contrib.messages.middleware.MessageMiddleware"],
        TEMPLATES=[{"BACKEND": "django.template.backends.django.DjangoTemplates", "DIRS": ["templates"], "APP_DIRS": True, "OPTIONS": {"context_processors": ["django.template.context_processors.request", "django.contrib.auth.context_processors.auth", "django.contrib.messages.context_processors.messages"]}}],
        DATABASES={"default": base or {"ENGINE": "django.db.backends.sqlite3", "NAME": ":memory:"}}, PASSWORD_HASHERS=["django.contrib.auth.hashers.MD5PasswordHasher"], DEFAULT_AUTO_FIELD="django.db.models.BigAutoField",
        MIGRATION_MODULES=dict.fromkeys(["admin", "auth", "contenttypes", "sessions"])), **{k: v for k, v in siens.items() if k.isupper()}})
    django.setup()
    graves = [e.msg for e in django.core.checks.run_checks() if e.is_serious()]                # ce que Django refuse avant même d'ouvrir
    if graves: raise django.core.management.base.SystemCheckError(graves[0])
    django.core.management.call_command("migrate", run_syncdb=True, verbosity=0)


def jouer(travail):
    texte, arret, dit, moi, nom, base = travail[0], "", io.StringIO(), Visiteur(), f"jeu_{os.getpid()}", None
    if re.search("^# mysql$", texte, re.M):
        base = mysql(f"CREATE DATABASE {nom}")
        if not base: return None                                                               # pas de MySQL ici
        base["NAME"] = nom
    def trop(*_): raise TimeoutError("sans fin")
    signal.signal(signal.SIGALRM, trop); signal.alarm(8)
    logging.disable(logging.CRITICAL)
    with tempfile.TemporaryDirectory() as ici, contextlib.redirect_stdout(dit):
        os.chdir(ici)
        try:
            fichiers = ranger(texte); monter(fichiers, base)
            exec(compile(fichiers[None], "<jeu>", "exec"), {"__name__": "__main__", "essayer": essayer, "dire": dire, "ensemble": ensemble, "visiter": moi.visiter, "lire": lambda *d: moi.visiter(*d, texte=True), "chrome": chrome})
        except BaseException as e:
            arret = "sans fin" if str(e) == "sans fin" else traceback.format_exception_only(e)[-1].strip()
        os.chdir("/")
    if base: mysql(f"DROP DATABASE {nom}")
    return {"sortie": dit.getvalue(), "arret": arret}


if __name__ == "__main__":
    with multiprocessing.get_context("fork").Pool(os.cpu_count() + 1, maxtasksperchild=1) as p:       # un processus neuf par programme : un seul projet Django par processus
        rendu = p.map(jouer, json.load(sys.stdin), chunksize=1)
    print(json.dumps(rendu))          # une fois les ouvriers partis : un remplaçant né à cet instant l'écrirait une seconde fois

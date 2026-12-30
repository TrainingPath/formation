"""Joue les programmes Django des jeux, chacun dans un projet neuf, avec une vraie base SQLite en mémoire. Reçoit, en JSON, [[texte, entrée, options], …].
Rend, en JSON, { sortie, arret } : arret est la dernière ligne de l'erreur, « sans fin », ou rien.
Une ligne « # port/models.py » ouvre un fichier du projet ; « # console » referme : ce qui n'est dans aucun fichier est joué à la fin, tables créées.
Ce programme-là dispose de essayer("le vrai"), qui joue les fiches de tous les tests.py et affiche « le vrai : vert », « rouge » ou « aucun test trouvé ».
Un dossier est une application ; les adresses sont dans config/urls.py ou, à défaut, dans le premier urls.py ; config/settings.py peut ajouter des réglages."""
import contextlib, glob, importlib, io, json, logging, multiprocessing, os, re, signal, sys, tempfile, traceback, unittest

try:
    import django.core.management, django.db.models, django.forms, django.test, django.urls, django.views.generic  # noqa: F401
except ImportError:
    sys.exit(3)
from django.conf import settings


def ranger(texte):
    fichiers, ou = {None: []}, None
    for ligne in texte.split("\n"):
        m = re.fullmatch(r"# (console|[\w/-]+\.\w+)", ligne)
        if m: ou = None if m[1] == "console" else m[1]
        fichiers.setdefault(ou, []).append("" if m else ligne)
    return {f: "\n".join(l) for f, l in fichiers.items()}


def essayer(nom):
    fiches, vu = unittest.TestSuite(), unittest.TestResult()
    for f in sorted(glob.glob("*/tests.py")): fiches.addTests(unittest.TestLoader().loadTestsFromModule(importlib.import_module(f[:-3].replace("/", "."))))
    fiches.run(vu)
    if nom: print(nom, ":", "aucun test trouvé" if not vu.testsRun else "vert" if vu.wasSuccessful() else "rouge")


def monter(fichiers):
    for f, texte in fichiers.items():
        if f:
            os.makedirs(os.path.dirname(f) or ".", exist_ok=True)
            with open(f, "w", encoding="utf8") as s: s.write(texte)
    sys.path.insert(0, os.getcwd())
    applis = sorted({f.split("/")[0] for f in fichiers if f and "/" in f} - {"config", "templates"})
    adresses = [f[:-3].replace("/", ".") for f in ["config/urls.py", *(a + "/urls.py" for a in applis)] if f in fichiers]
    siens = vars(importlib.import_module("config.settings")) if "config/settings.py" in fichiers else {}
    settings.configure(**{**dict(
        SECRET_KEY="jeu", ALLOWED_HOSTS=["*"], USE_TZ=True, TIME_ZONE="Europe/Brussels", LOGIN_URL="/entrer/", STATIC_URL="static/", ROOT_URLCONF=adresses[0] if adresses else "django.contrib.staticfiles.urls",
        INSTALLED_APPS=["django.contrib." + a for a in ("admin", "auth", "contenttypes", "sessions", "messages", "staticfiles")] + applis,
        MIDDLEWARE=["django.contrib.sessions.middleware.SessionMiddleware", "django.middleware.common.CommonMiddleware", "django.middleware.csrf.CsrfViewMiddleware", "django.contrib.auth.middleware.AuthenticationMiddleware", "django.contrib.messages.middleware.MessageMiddleware"],
        TEMPLATES=[{"BACKEND": "django.template.backends.django.DjangoTemplates", "DIRS": ["templates"], "APP_DIRS": True, "OPTIONS": {"context_processors": ["django.template.context_processors.request", "django.contrib.auth.context_processors.auth", "django.contrib.messages.context_processors.messages"]}}],
        DATABASES={"default": {"ENGINE": "django.db.backends.sqlite3", "NAME": ":memory:"}}, PASSWORD_HASHERS=["django.contrib.auth.hashers.MD5PasswordHasher"], DEFAULT_AUTO_FIELD="django.db.models.BigAutoField"), **{k: v for k, v in siens.items() if k.isupper()}})
    django.setup()
    django.core.management.call_command("migrate", run_syncdb=True, verbosity=0)


def jouer(travail):
    texte, arret, dit = travail[0], "", io.StringIO()
    def trop(*_): raise TimeoutError("sans fin")
    signal.signal(signal.SIGALRM, trop); signal.alarm(8)
    logging.disable(logging.CRITICAL)
    with tempfile.TemporaryDirectory() as ici, contextlib.redirect_stdout(dit):
        os.chdir(ici)
        try:
            fichiers = ranger(texte); monter(fichiers)
            exec(compile(fichiers[None], "<jeu>", "exec"), {"__name__": "__main__", "essayer": essayer})
        except BaseException as e:
            arret = "sans fin" if str(e) == "sans fin" else traceback.format_exception_only(e)[-1].strip()
        os.chdir("/")
    return {"sortie": dit.getvalue(), "arret": arret}


if __name__ == "__main__":
    with multiprocessing.get_context("fork").Pool(os.cpu_count() + 1, maxtasksperchild=1) as p:       # un processus neuf par programme : un seul projet Django par processus
        print(json.dumps(p.map(jouer, json.load(sys.stdin), chunksize=1)))

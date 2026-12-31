"""Le vrai Linux, pour comparer. terminal.js joue un petit Linux dans la page ; ici, les mêmes ordres sont tapés dans un vrai Bash,
   sur de vrais fichiers, avec de vrais utilisateurs, dans une racine à part (il faut être root : sudo). On rend ce qui s'affiche, ordre par ordre.
   Entrée : [{ monde: ce que rend Terminal.plat, entrees: ["ls -a", …] }]. Sortie : [[ce que le premier affiche, …], …].
   UBUNTU désigne une racine d'Ubuntu toute prête (docker export) ; sans elle, on prend les outils de la machine."""
import ctypes, fcntl, json, os, pty, re, select, shutil, signal, struct, sys, tempfile, termios, time
from concurrent.futures import ThreadPoolExecutor

UBUNTU = os.environ.get("UBUNTU", "/")
libc = ctypes.CDLL(None, use_errno=True)
NEUF, SUITE = "\x01", "\x02"                                    # l'invite, et celle d'un ordre qui n'est pas fini


def monter(source, cible, genre=None, options=0, plus=None):
    if libc.mount(source.encode(), cible.encode(), genre and genre.encode(), options, plus and plus.encode()):
        raise OSError(ctypes.get_errno(), os.strerror(ctypes.get_errno()), cible)


def ecrire(chemin, texte, mode=0o644):
    with open(chemin, "w", encoding="utf8") as f:
        f.write(texte)
    os.chmod(chemin, mode)


def ecart(monde, decalage, le):
    """Le « maintenant » de l'histoire, c'est le nôtre. Un vieux fichier, dont ls ne donne que le jour, se décale d'un nombre entier de jours : sinon, deux jours pourraient se confondre."""
    return decalage if monde["heure"] - le < 180 * 86400 else round(decalage / 86400) * 86400


def batir(R, monde, decalage):
    """Les fichiers du monde, avec leurs droits et leurs dates."""
    os.chmod(R, 0o755)
    for d in ["usr", "proc", "dev", "sys", "run", "etc", "tmp", "root", "home", "var"]:
        os.makedirs(R + "/" + d, exist_ok=True)
    for d in ["bin", "sbin", "lib", "lib64"]:
        os.symlink("usr/" + d, R + "/" + d)
    for x in ["pam.d", "security", "nsswitch.conf", "login.defs", "ld.so.cache", "ld.so.conf", "ld.so.conf.d", "alternatives", "sudo.conf", "locale.alias", "adduser.conf", "deluser.conf", "skel", "default", "magic", "magic.mime", "shells"]:
        a = os.path.join(UBUNTU, "etc", x)
        if os.path.isdir(a):
            shutil.copytree(a, R + "/etc/" + x, symlinks=True, dirs_exist_ok=True)
        elif os.path.exists(a):
            shutil.copy(a, R + "/etc/" + x)
    ecrire(R + "/etc/hosts", "127.0.0.1 localhost " + monde["machine"] + "\n")
    ecrire(R + "/etc/sudoers", "Defaults env_reset,!use_pty,!admin_flag\nroot ALL=(ALL:ALL) ALL\n%sudo ALL=(ALL:ALL) NOPASSWD: ALL\n", 0o440)
    ecrire(R + "/etc/gshadow", "", 0o640)
    poser(R, [f for f in monde["fichiers"] if not f["chemin"].startswith(("/proc/", "/usr/local"))], monde, decalage)          # dans /proc, c'est le noyau qui parle


def poser(R, fichiers, monde, decalage):
    liens = {}
    for f in fichiers:
        p = R + f["chemin"]
        if f["ino"] in liens:
            os.link(liens[f["ino"]], p)
            continue
        if f["genre"] == "d":
            os.makedirs(p, exist_ok=True)
        elif f["genre"] == "l":
            if os.path.lexists(p):
                continue
            os.symlink(f["texte"], p)
            os.lchown(p, f["uid"], f["gid"])
        else:
            with open(p, "w", encoding="utf8") as g:
                g.write(f["texte"])
            liens[f["ino"]] = p
    for f in reversed(fichiers):
        p = R + f["chemin"]
        if not f["genre"] == "l":
            os.chown(p, f["uid"], f["gid"])
            os.chmod(p, f["mode"])
        os.utime(p, (f["le"] + ecart(monde, decalage, f["le"]),) * 2, follow_symlinks=False)


def jouer(prog):
    """Un processus à part : ses montages, ses numéros de processus, son nom de machine."""
    monde, R = prog["monde"], tempfile.mkdtemp(prefix="terminal-")
    decalage = int(time.time()) - monde["heure"]
    maitre, esclave = pty.openpty()
    fcntl.ioctl(esclave, termios.TIOCSWINSZ, struct.pack("HHHH", 40, monde.get("largeur", 80), 0, 0))
    a = termios.tcgetattr(esclave)
    a[1] &= ~termios.OPOST
    a[3] &= ~termios.ECHO
    termios.tcsetattr(esclave, termios.TCSANOW, a)
    sys.stdout.flush()
    fils = os.fork()
    if not fils:
        try:
            os.close(maitre)
            os.unshare(os.CLONE_NEWNS | os.CLONE_NEWPID | os.CLONE_NEWUTS | os.CLONE_NEWIPC)
            petit = os.fork()
            if petit:
                os._exit(os.waitstatus_to_exitcode(os.waitpid(petit, 0)[1]) & 255)
            monter("none", "/", None, 0x4000 | 0x40000)                                       # rien de ce qui suit ne se voit dehors
            batir(R, monde, decalage)
            monter(os.path.join(UBUNTU, "usr"), R + "/usr", None, 0x1000 | 0x4000)
            monter("tmpfs", R + "/usr/local", "tmpfs", 0, "mode=755")                          # les outils ajoutés à la machine ne sont pas ceux d'un Ubuntu
            poser(R, [f for f in monde["fichiers"] if f["chemin"].startswith("/usr/local/")], monde, decalage)
            monter("proc", R + "/proc", "proc")
            monter("tmpfs", R + "/dev", "tmpfs", 0, "mode=755")
            for n, (x, y) in {"null": (1, 3), "zero": (1, 5), "random": (1, 8), "urandom": (1, 9), "tty": (5, 0)}.items():
                os.mknod(R + "/dev/" + n, 0o20666, os.makedev(x, y))
                os.chmod(R + "/dev/" + n, 0o666)
            os.chroot(R)
            nom = monde["machine"].encode()
            libc.sethostname(nom, len(nom))
            for p in monde["processus"]:                                                      # ils ne font rien, mais ils ont le bon numéro, le bon nom et le bon propriétaire
                open("/proc/sys/kernel/ns_last_pid", "w").write(str(p["pid"] - 1))
                if not os.fork():
                    os.setsid()
                    for x in p.get("ignore", []):
                        signal.signal(getattr(signal, "SIG" + x), signal.SIG_IGN)
                    double = "/run/noms/" + p["cmd"].split()[0].split("/")[-1]                # pgrep et killall lisent le nom du fichier lancé
                    os.makedirs("/run/noms", exist_ok=True)
                    os.path.exists(double) or shutil.copy(os.path.realpath("/usr/bin/sleep"), double)
                    os.setgid(p["gid"])
                    os.setuid(p["uid"])
                    os.closerange(0, 200)
                    os.execv(double, p["cmd"].split() + ["100000"])
            open("/proc/sys/kernel/ns_last_pid", "w").write(str(monde["pid"] - 1))
            shell = os.fork()
            if shell:
                while True:
                    try:
                        if os.wait()[0] == shell:
                            os._exit(0)
                    except ChildProcessError:
                        os._exit(0)
            os.setsid()
            fcntl.ioctl(esclave, termios.TIOCSCTTY, 0)
            for n in (0, 1, 2):
                os.dup2(esclave, n)
            os.closerange(3, 200)
            u = monde["moi"]
            os.setgroups(u["groupes"])
            os.setgid(u["gid"])
            os.setuid(u["uid"])
            os.chdir(monde["ici"])
            for n in (signal.SIGPIPE, signal.SIGXFSZ):                                        # Python les ignore, et ses enfants avec lui ; pas un vrai terminal
                signal.signal(n, signal.SIG_DFL)
            env = {"HOME": u["maison"], "USER": u["nom"], "LOGNAME": u["nom"], "SHELL": "/bin/bash", "PATH": "/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin", "LANG": "C.UTF-8", "TERM": "dumb", "TZ": "Europe/Brussels",
                   "PS1": NEUF, "PS2": SUITE, "HISTFILE": "/dev/null", **monde.get("env", {})}
            os.execve("/usr/bin/bash", ["bash", "--norc", "--noprofile", "--noediting", "-i"], env)
        except BaseException as e:
            os.write(esclave, ("\x03" + repr(e)).encode())
        os._exit(9)
    os.close(esclave)
    tampon = b""

    def attendre(silence, fin=6.0):
        """Jusqu'à la prochaine invite, ou jusqu'à ce que plus rien ne vienne : un ordre attend peut-être une réponse."""
        nonlocal tampon
        limite = time.time() + fin
        while time.time() < limite:
            if not select.select([maitre], [], [], silence)[0]:
                return True
            try:
                x = os.read(maitre, 65536)
            except OSError:
                return False
            if not x:
                return False
            tampon += x
            if b"\x03" in tampon:
                raise RuntimeError(tampon.decode("utf8", "replace"))
            if tampon.endswith((NEUF.encode(), SUITE.encode())) and not select.select([maitre], [], [], .003)[0]:
                return True
        return True

    rendus = []
    try:
        attendre(5)
        # Ici aussi, la pendule est arrêtée : un ordre tapé à cheval sur deux secondes ne doit pas faire un écart.
        for ligne in ["date() { command date -d @" + str(monde["heure"]) + " \"$@\"; }; export -f date; unset HISTFILE; set +o history; set -o history; history -c"] + prog["entrees"]:
            tampon = b""
            for x in ligne.split("\n"):
                try:
                    os.write(maitre, {"^C": b"\x03", "^Z": b"\x1a"}.get(x, (x + "\n").encode()))
                except OSError:
                    break
                if not attendre(3 if "sleep" in ligne else .3):
                    break
            rendus.append(tampon.decode("utf8", "replace").replace(NEUF, "").replace(SUITE, ""))
    finally:
        try:
            os.kill(fils, signal.SIGKILL)
        except ProcessLookupError:
            pass
        os.close(maitre)
        os.waitpid(fils, 0)
        shutil.rmtree(R, ignore_errors=True)
    # Les dates d'ici redeviennent celles de l'histoire.
    dates = {}
    os.environ["TZ"] = "Europe/Brussels"
    time.tzset()
    for f in monde["fichiers"]:
        for forme in ["%b %e %H:%M", "%b %e  %Y"]:
            dates[time.strftime(forme, time.localtime(f["le"] + ecart(monde, decalage, f["le"])))] = time.strftime(forme, time.localtime(f["le"]))
    for m in range(-1, 3):
        dates[time.strftime("%b %e %H:%M", time.localtime(monde["heure"] + decalage + 60 * m))] = time.strftime("%b %e %H:%M", time.localtime(monde["heure"]))
    motif = re.compile("|".join(sorted(map(re.escape, dates), key=len, reverse=True)))
    return [motif.sub(lambda m: dates[m.group(0)], x) for x in rendus[1:]]


if __name__ == "__main__":
    if os.geteuid() or not os.path.exists(os.path.join(UBUNTU, "usr/bin/bash")):
        sys.exit(3)
    programmes = json.load(sys.stdin)
    sorties = []
    for p in programmes:
        try:
            sorties.append(jouer(p))
        except Exception as e:
            sorties.append(["⛔ " + repr(e)[:400]])
    json.dump(sorties, sys.stdout, ensure_ascii=False)

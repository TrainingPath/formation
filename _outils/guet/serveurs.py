# python3 serveurs.py DOSSIER < serveurs.json : les serveurs inventés d'un cours, pour de vrai. Chaque machine a sa propre adresse (127.0.0.2, .3, …), et n'écoute que là où l'histoire le dit.
# DOSSIER reçoit « hosts » (les noms, à ajouter à /etc/hosts), l'autorité d'essai (racine.pem) et les certificats. Le facteur range les lettres dans le dossier que nomme DOSSIER/ici, sous « courrier ».
# Les réponses sont les mêmes, octet pour octet, que celles de guet.js.
import json, os, socketserver, ssl, subprocess, sys, threading, time

DOSSIER, S = sys.argv[1], json.load(sys.stdin)
RAISONS = {200: "OK", 204: "No Content", 301: "Moved Permanently", 302: "Found", 303: "See Other", 304: "Not Modified", 308: "Permanent Redirect", 400: "Bad Request", 401: "Unauthorized", 403: "Forbidden", 404: "Not Found", 429: "Too Many Requests", 500: "Internal Server Error", 503: "Service Unavailable"}
chemin = lambda *a: os.path.join(DOSSIER, *a)
def openssl(*a, quand=None): subprocess.run([*(["faketime", "-f", "@" + quand] if quand else []), "openssl", *a], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
en_ligne = lambda t: t[:10] + " " + t[11:19]

machines = sorted({c.rsplit(":", 1)[0] for c in S}); adresses = {m: "127.0.0.1" if m == "localhost" else f"127.0.0.{i + 2}" for i, m in enumerate(machines)}
openssl("req", "-x509", "-newkey", "rsa:2048", "-nodes", "-keyout", chemin("racine.key"), "-out", chemin("racine.pem"), "-subj", "/O=Autorite d'essai/CN=Racine d'essai", "-days", "3650", "-addext", "keyUsage=critical,keyCertSign,cRLSign", quand="2026-01-01 00:00:00")
def certifier(m, c):
    jours = str((time.mktime(time.strptime(c["au"][:10], "%Y-%m-%d")) - time.mktime(time.strptime(c["du"][:10], "%Y-%m-%d"))) // 86400).split(".")[0]
    openssl("req", "-newkey", "rsa:2048", "-nodes", "-keyout", chemin(m + ".key"), "-out", chemin(m + ".csr"), "-subj", "/CN=" + c["noms"][0])
    with open(chemin(m + ".ext"), "w") as f: f.write("subjectAltName=" + ",".join("DNS:" + n for n in c["noms"]) + "\n")
    signe = ["-signkey", chemin(m + ".key")] if c.get("seul") else ["-CA", chemin("racine.pem"), "-CAkey", chemin("racine.key"), "-CAcreateserial"]
    openssl("x509", "-req", "-in", chemin(m + ".csr"), *signe, "-days", jours, "-extfile", chemin(m + ".ext"), "-out", chemin(m + ".pem"), quand=en_ligne(c["du"]))

class Site(socketserver.BaseRequestHandler):
    def handle(self):
        s, lu = self.server.recit, b""
        prise = self.request
        if s.get("cert"):
            try: prise = self.server.contexte.wrap_socket(prise, server_side=True)
            except (ssl.SSLError, OSError): return
        while b"\r\n\r\n" not in lu:
            o = prise.recv(65536)
            if not o: return
            lu += o
        if s.get("muet"): time.sleep(3600)
        tete, _, corps = lu.partition(b"\r\n\r\n"); L = tete.decode("latin-1").split("\r\n"); taille = next((int(l.split(":", 1)[1]) for l in L[1:] if l.lower().startswith("content-length:")), 0)
        while len(corps) < taille: corps += prise.recv(65536)
        verbe, adresse = L[0].split(" ")[:2]; R = s["http"]; code, entetes, texte = R.get(adresse) or R.get("*") or [404, [["Content-Type", "text/plain; charset=utf-8"]], "Rien ici.\n"]; o = texte.encode()
        prise.sendall((f"HTTP/1.1 {code} {RAISONS.get(code, '')}\r\n" + "".join(f"{k}: {v}\r\n" for k, v in entetes) + f"Content-Length: {len(o)}\r\nConnection: close\r\n\r\n").encode("latin-1") + (b"" if verbe == "HEAD" else o)); prise.close()
class Poste(socketserver.StreamRequestHandler):
    def handle(self):
        dire = lambda t: self.wfile.write(t.encode() + b"\r\n"); dire("220 berthe ESMTP"); de, pour = "", []
        while l := self.rfile.readline().decode("latin-1").strip():
            mot = l.split(" ")[0].split(":")[0].upper(); nom = l.partition("<")[2].partition(">")[0]
            if mot == "EHLO": dire("250-berthe\r\n250 8BITMIME")
            elif mot == "MAIL": de, pour = nom, []; dire("250 OK")
            elif mot == "RCPT": connu = nom in self.server.recit["smtp"]; connu and pour.append(nom); dire("250 OK" if connu else "550 No such user")
            elif mot == "DATA":
                dire("354 End data with <CR><LF>.<CR><LF>"); lettre = b""
                while (o := self.rfile.readline()) != b".\r\n": lettre += o
                with open(chemin("ici")) as f: d = os.path.join(f.read(), "courrier")
                os.makedirs(d, exist_ok=True)
                with open(os.path.join(d, f"{len(os.listdir(d)) + 1}.eml"), "w") as f: f.write(f"X-De: {de}\nX-Pour: {', '.join(pour)}\n" + lettre.decode("utf-8", "replace").replace("\r\n", "\n"))
                dire("250 OK")
            elif mot == "QUIT": dire("221 Bye"); return
            else: dire("250 OK" if mot in ("HELO", "RSET", "NOOP") else "502 Command not implemented")
class Serveur(socketserver.ThreadingTCPServer): allow_reuse_address = daemon_threads = True
for c, recit in S.items():
    m, port = c.rsplit(":", 1); s = Serveur((adresses[m], int(port)), Poste if recit.get("smtp") else Site); s.recit = recit
    if recit.get("cert"): certifier(m, recit["cert"]); s.contexte = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER); s.contexte.load_cert_chain(chemin(m + ".pem"), chemin(m + ".key"))
    threading.Thread(target=s.serve_forever, daemon=True).start()
with open(chemin("hosts"), "w") as f: f.write("".join(f"{a} {m}\n" for m, a in adresses.items() if m != "localhost"))
print("prêts", flush=True); threading.Event().wait()

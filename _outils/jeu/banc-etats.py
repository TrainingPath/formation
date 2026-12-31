"""Rejoue des machines à états dans sismic, une bibliothèque faite pour cela, et dit où elles en sont après chaque évènement.
Entrée : [{ E, T, file }, …], ce qu'uml.js a lu, en JSON. Sortie : pour chacune, la liste « états | actions »."""
import json
import re
import sys

from sismic.exceptions import NonDeterminismError
from sismic.interpreter import Interpreter
from sismic.model import (BasicState, CompoundState, DeepHistoryState, Event, FinalState, OrthogonalState,
                          ShallowHistoryState, Statechart, Transition)


def cle(s):
    return re.sub(r"\s*\?$", "", " ".join(s.split()).lower())


def monter(E, T):
    """uml.js donne des états et des flèches ; sismic veut un arbre."""
    carte = Statechart("jeu")
    enfants = lambda n, r=None: [e for e in E.values() if e["nom"] and (e["dans"] or "") == n and (r is None or e["region"] == r)]
    fait = lambda *actions: "; ".join("faits.append(%r)" % a for a in actions if a) or None

    def poser(n, parent):
        e, regions = E[n], E[n]["regions"]
        code = dict(on_entry=fait(e.get("entry"), e.get("do") and "do " + e["do"]), on_exit=fait(e.get("exit")))
        nom = n or "racine"
        if regions > 1:
            carte.add_state(OrthogonalState(nom, **code), parent)
            for r in range(regions):
                carte.add_state(CompoundState("%s-%d" % (nom, r), initial=e["departs"][r]), nom)
        elif enfants(n):
            carte.add_state(CompoundState(nom, initial=(e["departs"] or [None])[0], **code), parent)
        else:
            carte.add_state(BasicState(nom, **code), parent)
        for r in range(regions):
            for x in enfants(n, r) if enfants(n) else []:
                poser(x["nom"], "%s-%d" % (nom, r) if regions > 1 else nom)

    poser("", None)
    for t in T:
        autres = [x["garde"] for x in T if x["de"] == t["de"] and x["evt"] == t["evt"] and x is not t and x["garde"]]
        garde = "not (%s)" % " or ".join("%r in vrais" % cle(g) for g in autres) if re.fullmatch("else|sinon", t["garde"], re.I) else "%r in vrais" % cle(t["garde"]) if t["garde"] else None
        vers = t["vers"]
        if vers == "[*]":
            dans = E[t["de"]]["dans"] or "racine"
            vers = "fin-" + dans
            if vers not in carte.states:
                carte.add_state(FinalState(vers), dans)
        elif t["hist"]:
            vers = "h-" + t["vers"]
            if vers not in carte.states:
                carte.add_state((DeepHistoryState if t["hist"] == "H*" else ShallowHistoryState)(vers, memory=E[t["vers"]]["departs"][0]), t["vers"])
        carte.add_transition(Transition(t["de"], vers, event=t["evt"] or None, guard=garde, action=fait(t["effet"])))
    for e in E.values():
        for i in e["internes"]:
            carte.add_transition(Transition(e["nom"], None, event=i["evt"], guard="%r in vrais" % cle(i["garde"]) if i["garde"] else None, action=fait(i["effet"])))
    return carte


def jouer(m):
    E, faits, vrais, ordre = m["E"], [], [], list(m["E"])
    naitre = lambda: Interpreter(monter(E, m["T"]), initial_context={"faits": faits, "vrais": vrais})
    machine = naitre()

    def ligne(bouge=True):
        ici = [x for x in machine.configuration if x in E and x]
        feuilles = [x for x in ordre if x in ici and not any(E[y]["dans"] == x for y in ici)]
        dit = " + ".join(E[x].get("dit") or x for x in feuilles) if not machine.final and feuilles else "● fini"
        r = dit + " | " + (" ; ".join(faits) if bouge else "rien ne bouge")
        faits.clear()
        return r

    machine.execute()
    lignes = [ligne()]
    for f in m["file"]:
        if f.get("neuf"):
            vrais.clear()
            machine = naitre()
            machine.execute()
            lignes.append(ligne())
            continue
        if machine.final:
            lignes.append("● fini | ")
            continue
        vrais[:] = [cle(x) for x in f.get("vrai", [])]
        machine.queue(Event(f["arrive"]))
        try:
            pas = machine.execute()
        except NonDeterminismError:
            lignes.append("⛔ deux flèches à la fois | ")
            continue
        lignes.append(ligne(any(p.transitions for p in pas)))
    return lignes


print(json.dumps([jouer(m) for m in json.load(sys.stdin)]))

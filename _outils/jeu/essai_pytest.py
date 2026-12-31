"""Vingt tests, les uns verts, les autres rouges, exprès. _verify_jeu.js les fait jouer par le vrai pytest et par le petit
pytest de python.js, celui de la page : les deux doivent dire la même chose, test par test."""
import os
from unittest.mock import Mock, patch

import pytest

salle, ouvertures = [], []


def prix(jours):
    if jours < 1: raise ValueError("il faut un nombre de jours positif")
    return jours * 3 if jours <= 5 else 15 + (jours - 5) * 2


@pytest.fixture
def quai():
    gens = ["Rame"]
    yield gens
    gens.clear()


@pytest.fixture(scope="module")
def registre():
    ouvertures.append(1)
    return ("Rame", "Mie")


def test_bon(): assert prix(7) == 19
def test_faux(): assert prix(7) == 21
def test_refus():
    with pytest.raises(ValueError, match="positif"): prix(0)
def test_refus_mal_dit():
    with pytest.raises(ValueError, match="impair"): prix(0)
def test_personne_ne_refuse():
    with pytest.raises(ValueError): prix(3)
def test_autre_erreur():
    with pytest.raises(TypeError): prix(0)
def test_entre(): salle.append("Tic"); assert len(salle) == 1
def test_vide(): assert len(salle) == 0
def test_quai(quai): assert quai == ["Rame"]
def test_registre(registre): assert "Mie" in registre
def test_registre_encore(registre): assert ouvertures == [1]
def test_inconnue(tonneau): assert tonneau
@pytest.mark.parametrize("jours, attendu", [(5, 15), (6, 18), pytest.param(7, 19, id="semaine")])
def test_tableau(jours, attendu): assert prix(jours) == attendu
@pytest.mark.parametrize("a", [1, 2])
@pytest.mark.parametrize("b", [True, False])
def test_croise(a, b): assert a == 1 or b
def test_a_peu_pres(): assert 0.1 + 0.2 == pytest.approx(0.3)
def test_dossier(tmp_path): (tmp_path / "a").write_text("x"); assert os.listdir(tmp_path) == ["a"]
def test_reglage(monkeypatch): monkeypatch.setenv("PORT", "R"); assert os.environ["PORT"] == "R"
def test_reglage_oublie(): assert "PORT" not in os.environ
@patch("os.getcwd")
def test_doublure(ou): ou.return_value = "/lac"; assert os.getcwd() == "/lac"
def test_facteur(): f = Mock(); f.porter("x"); f.porter.assert_called_once_with("y")


class TestMie:
    def test_pain(self): assert prix(1) == 3
    def test_brioche(self, quai): assert quai == []

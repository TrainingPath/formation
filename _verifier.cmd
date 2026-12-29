@echo off
chcp 65001 >nul
cd /d "%~dp0"

REM ===========================================================================
REM  _verifier.cmd - lance les verificateurs du site et affiche l'etat git
REM  ---------------------------------------------------------------------------
REM  A lancer par double-clic, ou depuis un terminal a la racine du depot.
REM  Copie la sortie complete et colle-la dans la conversation : elle contient
REM  tout ce qu'il faut pour savoir si un lot est bon.
REM ===========================================================================

echo.
echo ===== NETTOYAGE DES VERROUS GIT =====
del /f /q ".git\index.lock" ".git\HEAD.lock" ".git\objects\maintenance.lock" 2>nul
del /s /q ".git\objects\tmp_obj*" >nul 2>nul
REM  Empeche git de relancer sa maintenance en arriere-plan, qui est la cause
REM  des verrous laisses derriere elle.
git config maintenance.auto false
git config gc.auto 0
echo verrous nettoyes, maintenance automatique desactivee

echo.
echo ===== VERSIONS DES OUTILS =====
REM  Attention : ne PAS echapper les redirections avec des carets a
REM  l'interieur de ces parentheses. Un caret y protege le caractere au
REM  moment de l'analyse, si bien que "2^>^&1" n'est plus une redirection
REM  mais un argument litteral passe a la commande - ce qui faisait
REM  repondre "invalid flag: 2>&1" a javac, puis declarer javac absent
REM  alors qu'il repondait.
where node >nul 2>nul && (node --version) || (echo node : ABSENT)
where g++ >nul 2>nul && (g++ --version | findstr /r "^g++") || (echo g++ : ABSENT)
where python3 >nul 2>nul && (python3 --version) || (where python >nul 2>nul && (python --version) || (echo python : ABSENT))
where javac >nul 2>nul && (javac -version) || (echo javac : ABSENT)
where php >nul 2>nul && (php -v | findstr /r "^PHP") || (echo php : ABSENT)
REM  Sous Windows, PHP est livre SANS php.ini : il demarre alors avec son
REM  seul noyau, sans pdo_sqlite ni mbstring, et les 979 tests php echouent
REM  tous pour une raison qui n'est pas dans le site. Ce garde-fou evite de
REM  chercher la cause dans les corriges.
where php >nul 2>nul && (php -m | findstr /c:"pdo_sqlite" >nul || echo    ATTENTION php : pdo_sqlite absent. Verifie que php.ini existe a cote de php.exe et qu'il charge pdo_sqlite, sqlite3 et mbstring.)

echo.
echo ===== VERIFICATION DE L'ENTRAINEMENT =====
node _verify_entrainement.js
echo.

echo ===== COHERENCE DU SITE =====
node _coherence.js
echo.

echo ===== TEXTES AFFICHES ET QUESTIONS =====
node _check_affichage.js
node _check_qcm.js
echo.

echo ===== JEUX =====
node _verify_jeu.js
echo.

echo ===== ETAT GIT =====
git log --oneline -1
git status --short
echo.

echo ===== FIN =====
pause

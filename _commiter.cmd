@echo off
chcp 65001 >nul
cd /d "%~dp0"

REM ===========================================================================
REM  _commiter.cmd - nettoie les verrous puis commite le lot en cours
REM  ---------------------------------------------------------------------------
REM  Usage :
REM     _commiter.cmd "Entrainement: cours-x lecons 4 a 6 - serie ... (3/3)"
REM  ou double-clic : le message sera demande.
REM
REM  Attention : ce script fait "git add -A", donc il ajoute TOUT ce qui a
REM  change, y compris les fichiers non suivis. Regarde la liste affichee
REM  avant de confirmer.
REM ===========================================================================

echo.
echo ===== NETTOYAGE DES VERROUS GIT =====
del /f /q ".git\index.lock" ".git\HEAD.lock" ".git\objects\maintenance.lock" 2>nul
del /s /q ".git\objects\tmp_obj*" >nul 2>nul
git config maintenance.auto false
git config gc.auto 0
echo verrous nettoyes

set "MSG=%~1"
if "%MSG%"=="" (
    echo.
    set /p MSG=Message de commit :
)

if "%MSG%"=="" (
    echo Aucun message donne : rien n'est commite.
    pause
    exit /b 1
)

REM  _dates.js met la date du jour en bas des pages modifiees.
where node >nul 2>nul && node _dates.js

echo.
echo ===== CE QUI SERA COMMITE =====
git status --short
echo.
echo Message : %MSG%
echo.
choice /c ON /n /m "Commiter ? [O]ui / [N]on : "
if errorlevel 2 (
    echo Annule. Rien n'a ete commite.
    pause
    exit /b 0
)

git add -A
git commit -m "%MSG%"

echo.
echo ===== RESULTAT =====
git log --oneline -3
echo.
git status --short
echo.
pause

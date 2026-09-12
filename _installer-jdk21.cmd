@echo off
chcp 65001 >nul

REM ===========================================================================
REM  _installer-jdk21.cmd
REM  ---------------------------------------------------------------------------
REM  Le verificateur du site exige un JDK 21 : les corriges de cours-java
REM  emploient des constructions absentes des versions plus anciennes. Tant
REM  qu'une version inferieure est sur le PATH, chaque rapport se termine par
REM  un echec qui ne concerne AUCUNE ligne du site.
REM
REM  L'integration continue, elle, epingle deja la 21 : ce probleme est
REM  purement local.
REM
REM  Ce script : diagnostique, propose l'installation, puis verifie.
REM ===========================================================================

echo.
echo ===== ETAT ACTUEL =====
where javac >nul 2>nul
if errorlevel 1 (
    echo javac : ABSENT du PATH
) else (
    echo javac trouve ici :
    where javac
    echo version :
    javac -version 2>&1
)
echo.
where java >nul 2>nul
if errorlevel 1 (
    echo java : ABSENT du PATH
) else (
    echo java version :
    java -version 2>&1
)

echo.
echo ===== INSTALLATION =====
echo Le paquet installe est Eclipse Temurin 21 (OpenJDK, gratuit).
echo Windows demandera peut-etre une elevation de privileges.
echo.
choice /c ON /n /m "Lancer l'installation ? [O]ui / [N]on : "
if errorlevel 2 (
    echo Installation annulee.
    goto :verif
)

winget install -e --id EclipseAdoptium.Temurin.21.JDK --accept-source-agreements --accept-package-agreements

:verif
echo.
echo ===== VERIFICATION =====
echo.
echo IMPORTANT : le PATH n'est PAS relu par ce terminal. Ferme cette fenetre
echo et relance ce script pour que la verification soit valable.
echo.
where javac >nul 2>nul
if errorlevel 1 (
    echo javac : toujours absent du PATH de CE terminal.
) else (
    javac -version 2>&1 | findstr /c:"21." >nul
    if errorlevel 1 (
        echo.
        echo javac repond, mais ce n'est pas la version 21 :
        javac -version 2>&1
        echo.
        echo Deux causes possibles :
        echo   1. ce terminal n'a pas relu le PATH - ferme-le et relance ;
        echo   2. une autre version de Java est placee AVANT la 21 dans le
        echo      PATH. Dans ce cas, ouvre :
        echo         Parametres ^> Systeme ^> Informations systeme
        echo         ^> Parametres avances ^> Variables d'environnement
        echo      et remonte le dossier bin du JDK 21 au-dessus de l'autre.
    ) else (
        echo.
        echo javac est bien en version 21 :
        javac -version 2>&1
        echo.
        echo Relance _verifier.cmd : le rapport devrait afficher
        echo   "Aucun probleme" au lieu de l'echec sur java.
    )
)

echo.
pause

#!/bin/bash
# audit/entrer.sh alba : se connecte avec un compte d'essai, et garde son cookie dans alba.txt
case "$1" in
  alba) mdp=valise-bleue-41 ;;
  bruno) mdp=trois-sacs-a-dos ;;
  ines) mdp=casier-du-fond-7 ;;
  *) echo "Les comptes d'essai : alba, bruno, ines"; exit 1 ;;
esac
curl -s -o /dev/null -w "$1 : %{http_code}\n" -c "$1.txt" -d "courriel=$1@essai.example" -d "mdp=$mdp" http://localhost:3000/connexion
# Le jour où le site demandera un code à Ines (leçon 13), son téléphone d'essai le donnera
if [ "$1" = ines ] && curl -s -b ines.txt http://localhost:3000/code | grep -q 'name="code"'; then
  curl -s -o /dev/null -w "ines, avec son code : %{http_code}\n" -b ines.txt -c ines.txt -d "code=$(node audit/telephone.js)" http://localhost:3000/code
fi

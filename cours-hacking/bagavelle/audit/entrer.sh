#!/bin/bash
# audit/entrer.sh alba : se connecte avec un compte d'essai, et garde son cookie dans alba.txt
case "$1" in
  alba) mdp=valise-bleue-41 ;;
  bruno) mdp=trois-sacs-a-dos ;;
  ines) mdp=casier-du-fond-7 ;;
  *) echo "Les comptes d'essai : alba, bruno, ines"; exit 1 ;;
esac
curl -s -o /dev/null -w "$1 : %{http_code}\n" -c "$1.txt" -d "courriel=$1@essai.example" -d "mdp=$mdp" http://localhost:3000/connexion

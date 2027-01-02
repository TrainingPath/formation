/* Les données du site d'essai. Aucune de ces personnes n'existe. */
import { ranger } from "./motdepasse.js";

export const clients = [
  { id: 41, nom: "Alba Essai", courriel: "alba@essai.example", ville: "Vielrive", mdp: ranger("valise-bleue-41"), role: "client" },
  { id: 42, nom: "Bruno Essai", courriel: "bruno@essai.example", ville: "Mornelieu", mdp: ranger("trois-sacs-a-dos"), role: "client" },
  { id: 7, nom: "Ines Essai", courriel: "ines@essai.example", ville: "Vielrive", mdp: ranger("casier-du-fond-7"), role: "agent", secret: "JBSWY3DPEHPK3PXP" },
];

export const gares = [
  { nom: "Basse-Écluse", casiers: 18, libres: 11, prix: 3.5, photo: "basse-ecluse.svg" },
  { nom: "L'Étoile", casiers: 31, libres: 4, prix: 5, photo: "l-etoile.svg" },
  { nom: "Mornelieu", casiers: 57, libres: 20, prix: 5.5, photo: "mornelieu.svg" },
  { nom: "Pont-des-Ormes", casiers: 36, libres: 9, prix: 4, photo: "pont-des-ormes.svg" },
  { nom: "Saint-Elme", casiers: 24, libres: 0, prix: 4.5, photo: "saint-elme.svg" },
  { nom: "Vielrive-Centre", casiers: 48, libres: 15, prix: 4.5, photo: "vielrive-centre.svg" },
];

export const factures = [
  { numero: 116, client: 41, gare: "Saint-Elme", casier: "C12", jours: 1, montant: 4.5, date: "2027-01-22", etat: "payée" },
  { numero: 118, client: 41, gare: "Vielrive-Centre", casier: "A07", jours: 3, montant: 13.5, date: "2027-02-18", etat: "payée" },
  { numero: 119, client: 42, gare: "L'Étoile", casier: "B31", jours: 10, montant: 50, date: "2027-02-19", etat: "payée" },
  { numero: 121, client: 42, gare: "Mornelieu", casier: "D02", jours: 2, montant: 11, date: "2027-02-26", etat: "à payer" },
];

export const avis = [
  { par: "Bruno Essai", note: 5, texte: "Casier propre, code reçu tout de suite.", site: "https://sacs-a-dos.example/" },
  { par: "Ines Essai", note: 4, texte: "Pratique. Le casier du haut est vraiment haut.", site: "" },
];

/* Le Carnet des Haies, le fil rouge du cours NoSQL : ce que des promeneurs ont vu, au bord de cinq chemins inventés. Les espèces existent, le reste non.
   CARNET(1) : le carnet de la leçon. CARNET(2) : le même, mélangé : une requête juste l'est sur les deux, une requête qui recopie des numéros ne l'est que sur le premier.
   Une ligne, une observation : numéro | espèce | combien | quand, en UTC | lieu | par | détails | étiquettes | photo | remarques (qui : quoi : mercis) */
var CARNET = function (version) {
  "use strict";
  const ESPECES = `
Amanite tue-mouches | Amanita muscaria | champignon | 2 | toxique
Chouette hulotte | Strix aluco | oiseau | 4 | nocturne
Cigogne noire | Ciconia nigra | oiseau | 10 |
Cèpe de Bordeaux | Boletus edulis | champignon | 3 |
Grenouille rousse | Rana temporaria | amphibien | 2 |
Hérisson d'Europe | Erinaceus europaeus | mammifère | 3 | nocturne
Héron cendré | Ardea cinerea | oiseau | 2 |
Libellule déprimée | Libellula depressa | insecte | 3 |
Martin-pêcheur d'Europe | Alcedo atthis | oiseau | 5 |
Mésange bleue | Cyanistes caeruleus | oiseau | 1 |
Mésange charbonnière | Parus major | oiseau | 1 |
Paon-du-jour | Aglais io | insecte | 1 |
Renard roux | Vulpes vulpes | mammifère | 3 |
Rougegorge familier | Erithacus rubecula | oiseau | 1 |
Écureuil roux | Sciurus vulgaris | mammifère | 2 |`;
  const LIEUX = `
étang des Joncs | eau | 5.512 | 50.108
mare Noire | eau | 5.506 | 50.104
haie Double | haie | 5.509 | 50.101
pré aux Ânes | prairie | 5.517 | 50.102
bois Rond | forêt | 5.524 | 50.106`;
  const MEMBRES = `
leonie | Léonie | 1994 | garde-carnet
nour | Nour | 2019 | photographe
bastien | Bastien | 2023 | informaticien
mireille | Mireille | 2008 |
hugo | Hugo | 2025 |
samuel | Samuel | 2021 |
ysaline | Ysaline | 2026 |`;
  const OBSERVATIONS = `
1 | Grenouille rousse | 12 | 2026-03-14T08:10 | mare Noire | Léonie | ponte: true | eau, printemps | | Bastien : Les œufs flottent près du bord. : 2
2 | Rougegorge familier | 1 | 2026-03-21T07:40 | haie Double | Nour | chante: true | chant, matin | 240 |
3 | Mésange bleue | 4 | 2026-03-28T09:00 | haie Double | Hugo | activite: "mange" | mangeoire | |
4 | Héron cendré | 1 | 2026-04-05T06:20 | étang des Joncs | Léonie | activite: "pêche" | eau, matin | | Nour : Il revient tous les matins. : 4 ; Hugo : Il est immense ! : 1
5 | Paon-du-jour | 3 | 2026-04-11T13:30 | pré aux Ânes | Mireille | fleur: "pissenlit" | fleur | |
6 | Renard roux | 1 | 2026-04-18T20:45 | pré aux Ânes | Bastien | empreintes: 6, direction: "nord" | soir | | Léonie : Le même qu'en mars ? : 1 ; Mireille : Il boite un peu. : 3
7 | Mésange charbonnière | 2 | 2026-04-19T08:15 | haie Double | Nour | nid: true | mangeoire, matin | 310 |
8 | Martin-pêcheur d'Europe | 1 | 2026-05-02T07:05 | étang des Joncs | Nour | activite: "pêche" | eau, matin, rare | 880 | Léonie : Trente ans que je l'attends ici ! : 6 ; Bastien : Quelle photo ! : 2
9 | Écureuil roux | 2 | 2026-05-03T10:00 | bois Rond | Hugo | activite: "grimpe" | | |
10 | Héron cendré | 2 | 2026-05-09T06:40 | étang des Joncs | Samuel | activite: "pêche" | eau, matin | |
11 | Rougegorge familier | 2 | 2026-05-10T07:20 | bois Rond | Léonie | chante: true, nid: true | chant | | Hugo : Je l'ai entendu aussi. : 1
12 | Grenouille rousse | 5 | 2026-05-16T21:10 | mare Noire | Samuel | | eau, soir | |
13 | Libellule déprimée | 3 | 2026-05-23T14:00 | mare Noire | Mireille | fleur: "iris" | eau | 420 |
14 | Hérisson d'Europe | 1 | 2026-05-31T22:30 | haie Double | Bastien | empreintes: 4 | soir | |
15 | Mésange bleue | 6 | 2026-06-06T08:00 | haie Double | Hugo | nid: true | mangeoire | | Nour : Les petits sont sortis ! : 5
16 | Héron cendré | 1 | 2026-06-07T06:10 | mare Noire | Léonie | activite: "pêche" | eau | |
17 | Libellule déprimée | 5 | 2026-06-13T15:20 | étang des Joncs | Mireille | fleur: "iris" | eau | | Samuel : Cinq d'un coup ! : 2
18 | Renard roux | 3 | 2026-06-20T20:50 | bois Rond | Nour | direction: "est" | soir | 650 | Hugo : Des petits ! : 3 ; Léonie : Restons loin du terrier. : 5
19 | Paon-du-jour | 8 | 2026-07-04T12:40 | pré aux Ânes | Mireille | fleur: "chardon" | fleur | |
20 | Écureuil roux | 1 | 2026-07-11T09:30 | bois Rond | Samuel | activite: "dort" | | |
21 | Chouette hulotte | 1 | 2026-07-18T22:15 | bois Rond | Bastien | chante: true | chant, soir | | Mireille : On l'entend de chez moi. : 2
22 | Martin-pêcheur d'Europe | 1 | 2026-08-01T06:50 | étang des Joncs | Léonie | activite: "pêche" | eau, matin, rare | | Nour : Et moi qui dormais… : 3
23 | Paon-du-jour | 11 | 2026-08-08T13:10 | haie Double | Hugo | fleur: "ronce" | fleur | |
24 | Hérisson d'Europe | 2 | 2026-08-22T20:30 | pré aux Ânes | Samuel | empreintes: 9 | soir | |
25 | Cèpe de Bordeaux | 4 | 2026-09-12T09:45 | bois Rond | Mireille | chapeauCm: 14, odeur: "noisette" | | 530 | Bastien : On regarde, on ne cueille pas. : 4
26 | Amanite tue-mouches | 7 | 2026-09-19T10:20 | bois Rond | Mireille | chapeauCm: 11 | toxique | | Hugo : Comme dans les contes ! : 2
27 | Héron cendré | 1 | 2026-09-27T07:15 | étang des Joncs | Nour | activite: "vole" | eau | |
28 | Rougegorge familier | 3 | 2026-10-04T08:05 | haie Double | Léonie | chante: true | chant, matin | |
29 | Cèpe de Bordeaux | 2 | 2026-10-10T11:00 | bois Rond | Léonie | chapeauCm: 9 | | |
30 | Mésange bleue | 9 | 2026-10-17T08:45 | haie Double | Hugo | activite: "mange" | mangeoire, matin | | Nour : Neuf ! Un record. : 1`;
  const lire = t => t.trim().split("\n").map(l => l.split("|").map(c => c.trim())), liste = (t, s) => t ? t.split(s).map(x => x.trim()) : [], groupes = {}, autre = version === 2;
  const especes = lire(ESPECES).map(([nom, latin, groupe, points, plus]) => { groupes[nom] = groupe; return { _id: nom, latin, groupe, points: +points, ...(plus ? { [plus]: true } : {}) }; });
  const lieux = lire(LIEUX).map(([nom, milieu, lon, lat]) => ({ _id: nom, milieu, position: { type: "Point", coordinates: [+lon, +lat] } }));
  const membres = lire(MEMBRES).map(([id, nom, depuis, role]) => ({ _id: id, nom, depuis: +depuis, ...(role ? { role } : {}) }));
  let observations = lire(OBSERVATIONS).map(([n, espece, nombre, quand, lieu, par, details, tags, ko, remarques]) => ({
    _id: +n, espece, groupe: groupes[espece], nombre: +nombre, quand: new Date(quand + ":00Z"), lieu, par,
    details: Object.fromEntries(liste(details, ",").map(d => { const [c, v] = d.split(": "); return [c, JSON.parse(v)]; })), tags: liste(tags, ","), ...(ko ? { photo: { ko: +ko } } : {}),
    remarques: liste(remarques, ";").map(r => { const m = r.match(/^(\S+) : (.*) : (\d+)$/); return { par: m[1], texte: m[2], mercis: +m[3] }; }) }));
  /* Le second carnet : les lieux et les noms tournent, les nombres changent, les dates glissent d'un mois, et tout est rangé à l'envers. */
  if (autre) {
    const suivant = (L, v) => L[(L.indexOf(v) + 2) % L.length], ou = lieux.map(l => l._id), qui = membres.slice(0, 6).map(m => m.nom);
    observations = observations.map(o => ({ ...o, _id: o._id + 100, nombre: (o.nombre * 5 + o._id) % 13 + 1, quand: new Date(+o.quand + 31 * 864e5), lieu: suivant(ou, o.lieu), par: suivant(qui, o.par), remarques: o.remarques.map(r => ({ ...r, par: suivant(qui, r.par), mercis: (r.mercis * 3 + 1) % 7 })) })).reverse();
    especes.forEach(e => { e.points = e.points % 5 + 1; }); especes.reverse(); lieux.forEach(l => { l.position.coordinates = [5.53 - (l.position.coordinates[0] - 5.5), l.position.coordinates[1]].map(c => +c.toFixed(3)); });
  }
  const materiel = [{ _id: "jumelles", libres: 2, prets: [] }, { _id: "loupe", libres: 3, prets: [] }, { _id: "filet à papillons", libres: 1, prets: [] }];
  return { especes, lieux, materiel, membres, observations };
};
/* La sonde des nichoirs : une température par heure et par nichoir, de quoi remplir une collection. */
CARNET.mesures = n => Array.from({ length: n }, (_, i) => { const nichoir = i % 3 + 1, h = Math.floor(i / 3); return { _id: i + 1, nichoir, quand: new Date(Date.UTC(2026, 4, 1) + h * 36e5), temperature: Math.round((14 + 6 * Math.sin((h % 24 - 9) * Math.PI / 12) + nichoir + (h * 7 % 5) / 5) * 10) / 10 }; });
if (typeof module === "object" && module.exports) module.exports = CARNET;

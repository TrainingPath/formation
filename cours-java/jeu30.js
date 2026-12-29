/* Leçon 30 — « Le Golem », épisode 30 : le projet : partir(), null et false, la boucle entre deux fichiers, chercher().
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Tout ensemble",
  decor: "vallee4",
  decorFin: "vallee5",
  avant: "C'est la dernière nuit. Chacun sait quoi faire. Il ne manque que le grand programme qui fera marcher tout le monde ensemble.",
  debut: "Le dernier jour se lève dans une heure. Sur l'établi, tout ce que tu as appris depuis le pont : des moules, des listes, des filets, des tablettes. « On dirait un tas, dit Tison. — On dirait un plan », dit Basalte. Une classe pour un dragon. Une autre pour la vallée. Et tout en haut, la boucle.",
  but: "Assemble le programme de la grande sortie, pièce après pièce.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "D'abord, un dragon. Il ne peut partir qu'une fois. S'il est déjà parti, le geste échoue, sans faire d'histoires. Sinon, il s'en souvient, et répond que c'est fait.",
      demande: "Écris <code>partir</code>, publique : si <code>parti</code> est vrai, elle rend <code>false</code>. Sinon, elle met <code>parti</code> à vrai, et rend <code>true</code>.",
      montre: ["class Dragon {", "    private boolean parti = false;", "", "    @", "}"],
      reponses: ["public boolean partir() {\n    if (parti) { return false; }\n    parti = true;\n    return true;\n}", "public boolean partir() {\n    if (parti) return false;\n    parti = true;\n    return true;\n}", "public boolean partir() {\n    if (parti) {\n        return false;\n    } else {\n        parti = true;\n        return true;\n    }\n}", "public boolean partir() {\n    if (parti == true) { return false; }\n    parti = true;\n    return true;\n}"],
      faux: [
        { t: "public boolean partir() {\n    if (parti) { return false; }\n    return true;\n}", non: "Il répond « c'est fait », mais il ne s'en souvient pas. Demain, il repartira une deuxième fois." },
        { t: "public boolean partir() {\n    parti = true;\n    if (parti) { return false; }\n    return true;\n}", non: "Tu notes le départ avant de regarder. Il répondra toujours qu'il est déjà parti." },
        { t: "public void partir() {\n    parti = true;\n}", non: "Il part, mais ne répond rien. La boucle a besoin de savoir si ça a marché." },
        { t: "public boolean partir() {\n    if (parti) { return false; }\n    parti = true;\n}", non: "Après avoir noté le départ, il reste muet. Java exige une réponse sur tous les chemins." }
      ],
      preuve: { lang: "java", sortie: "true\nfalse", dans: ["@", "class Essai { public static void main(String[] args) { Dragon d = new Dragon(); System.out.println(d.partir()); System.out.println(d.partir()); } }"] },
      indices: [
        "Trois temps : regarder, noter, répondre.",
        "On regarde d'abord. S'il est déjà parti, la réponse part tout de suite.",
        "<code>if (parti) { return false; }</code>, puis <code>parti = true;</code>, puis la bonne réponse."
      ],
      reussite: "Vrai, la première fois. Faux, la seconde. Suie s'exerce dans la neige, encore et encore, très déçue de ne pouvoir partir qu'une fois.",
      trouve: "Un geste qui peut échouer répond vrai ou faux."
    },
    {
      type: "toucher", code: true,
      recit: "Dans la liste d'appel, Suie s'est inscrite deux fois, par enthousiasme. Et Marbre a ajouté son propre nom, au cas où. Rien de tout ça ne doit arrêter la sortie.",
      demande: "<code>chercher</code> rend <code>null</code> si le nom est inconnu. Quelle condition tient bon dans tous les cas ?",
      montre: ["Dragon d = vallee.chercher(nom);", "if (@) {", "    System.out.println(\"Envol de \" + nom);", "} else {", "    System.out.println(\"Pas possible : \" + nom);", "}"],
      choix: [
        { t: "d.partir()", non: "Avec Suie, tout va bien. Mais Marbre n'est pas dans la vallée : <code>d</code> est vide, et tout s'écroule." },
        { t: "d.partir() && d != null", non: "Les deux bonnes questions, dans le mauvais ordre. Quand tu vérifies le vide, il est déjà trop tard." },
        { t: "d != null && d.partir()", oui: true },
        { t: "d != null", non: "Suie s'envolerait une seconde fois : personne ne demande si le départ a réussi." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "Envol de Suie\nPas possible : Suie\nPas possible : Marbre", dans: ["class Dragon { private boolean parti; boolean partir() { if (parti) return false; parti = true; return true; } }", "class Vallee { Map<String, Dragon> nids = new HashMap<>(Map.of(\"Suie\", new Dragon())); Dragon chercher(String nom) { return nids.get(nom); } }", "Vallee vallee = new Vallee();", "for (String nom : List.of(\"Suie\", \"Suie\", \"Marbre\")) {", "@", "}"] },
      indices: [
        "Deux choses peuvent rater : le nom est inconnu, ou le dragon est déjà parti.",
        "Java lit <code>&&</code> de gauche à droite, et s'arrête au premier faux.",
        "D'abord, s'assurer qu'il y a quelqu'un. Ensuite seulement, lui parler."
      ],
      reussite: "Suie s'envole, une fois. « Pas possible », dit le programme à Marbre, sans se fâcher. Marbre raye son nom, et fait comme si c'était celui d'un autre.",
      trouve: "On vérifie <code>null</code> avant d'appeler quoi que ce soit."
    },
    {
      type: "ordonner", code: true,
      recit: "Maintenant, la grande boucle. Au départ, on relit la tablette, pour savoir où l'on en est. À la fin, une seule fois, on grave ce qui a changé. Entre les deux, on agit.",
      demande: "Remets le programme principal en ordre.",
      montre: ["Vallee vallee = new Vallee();", "@"],
      morceaux: ["vallee.charger(\"vallee.txt\");", "do {", "    vallee.faireSortirLeSuivant();", "} while (!vallee.estVide());", "vallee.sauvegarder(\"vallee.txt\");"],
      preuve: { lang: "java", sortie: "On relit.\nEnvol de Suie\nEnvol de Griselle\nEnvol de Première\nOn grave.", dans: ["class Vallee { ArrayDeque<String> nids = new ArrayDeque<>(); void charger(String f) { System.out.println(\"On relit.\"); nids.addAll(List.of(\"Suie\", \"Griselle\", \"Première\")); } void faireSortirLeSuivant() { System.out.println(\"Envol de \" + nids.removeFirst()); } int tours; boolean estVide() { if (++tours > 50) throw new Error(\"sans fin\"); return nids.isEmpty(); } void sauvegarder(String f) { System.out.println(\"On grave.\"); } }", "@"] },
      indices: [
        "La première ligne remplit la vallée. Sans elle, il n'y a personne à faire sortir.",
        "La boucle entoure le geste : <code>do</code>, le geste, <code>while</code>.",
        "On relit, on boucle, on grave. Une seule fois, tout à la fin."
      ],
      reussite: "On relit, on boucle, on grave. Et si tout s'arrêtait au milieu de la nuit, la tablette saurait encore qui est là. Éclat la serre contre lui. « Comme une mémoire », dit-il.",
      trouve: "Charger au départ, agir en boucle, sauvegarder à la fin."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le programme démarre, tourne, et s'arrête net. Il manque une pièce, la dernière : un nom, et le dragon qui le porte. Ou rien, si personne ne le porte. Dehors, le ciel pâlit.",
      demande: "Écris <code>chercher</code>, publique : avec un for-each et <code>d</code>, elle rend le <code>Dragon</code> dont <code>getNom()</code> vaut <code>nom</code>. Sinon, <code>null</code>.",
      montre: ["class Vallee {", "    private ArrayList<Dragon> dragons = new ArrayList<>();", "", "    @", "}"],
      reponses: ["public Dragon chercher(String nom) {\n    for (Dragon d : dragons) {\n        if (d.getNom().equals(nom)) { return d; }\n    }\n    return null;\n}", "public Dragon chercher(String nom) {\n    for (Dragon d : dragons) {\n        if (d.getNom().equals(nom)) return d;\n    }\n    return null;\n}", "public Dragon chercher(String nom) {\n    for (Dragon d : dragons) {\n        if (nom.equals(d.getNom())) { return d; }\n    }\n    return null;\n}"],
      faux: [
        { t: "public Dragon chercher(String nom) {\n    for (Dragon d : dragons) {\n        if (d.getNom() == nom) { return d; }\n    }\n    return null;\n}", non: "Le piège de Grès, au tout premier jour : <code>==</code> ne compare pas deux textes." },
        { t: "public Dragon chercher(String nom) {\n    for (Dragon d : dragons) {\n        if (d.getNom().equals(nom)) { return d; }\n        return null;\n    }\n}", non: "Tu abandonnes après le premier dragon. On ne répond « personne » qu'une fois la liste finie." },
        { t: "public Dragon chercher(String nom) {\n    for (Dragon d : dragons) {\n        if (d.getNom().equals(nom)) { return nom; }\n    }\n    return null;\n}", non: "On connaît déjà le nom. C'est le dragon qu'on veut." },
        { t: "public void chercher(String nom) {\n    for (Dragon d : dragons) {\n        if (d.getNom().equals(nom)) { return d; }\n    }\n    return null;\n}", non: "<code>void</code> ne rend rien. Celle-ci doit rendre un <code>Dragon</code>." }
      ],
      preuve: { lang: "java", sortie: "Griselle\nnull", dans: ["import java.util.ArrayList;", "@", "class Dragon { private String nom; Dragon(String nom) { this.nom = nom; } public String getNom() { return nom; } }", "class Essai { public static void main(String[] args) throws Exception { Vallee v = new Vallee(); java.lang.reflect.Field f = Vallee.class.getDeclaredField(\"dragons\"); f.setAccessible(true); ArrayList<Dragon> l = new ArrayList<>(); l.add(new Dragon(\"Suie\")); l.add(new Dragon(\"Griselle\")); f.set(v, l); Dragon g = v.chercher(new String(\"Griselle\")); System.out.println(g.getNom()); System.out.println(v.chercher(\"Marbre\")); } }"] },
      indices: [
        "Case par case : si c'est lui, on le rend tout de suite.",
        "Deux textes se comparent avec <code>equals</code>. Et <code>null</code> attend la fin de la boucle.",
        "<code>public Dragon chercher(String nom) {</code>, un <code>for</code>, un <code>if</code> qui rend <code>d</code>. Puis, dehors, <code>return null;</code>"
      ],
      reussite: "La dernière pièce tombe à sa place. Le programme tourne, rond et doux, comme un gros chat de pierre. Tison hurle de joie. « RITRAP ! » Et le dernier doigt lâche."
    }
  ],
  fin: "Grès a tenu jusqu'au bout, et même un peu après. L'auriculaire s'abat, la paume se referme, et le ciel disparaît. Il fait noir. Alors trois cent quarante ventres s'allument, comme des veilleuses. Dans la tempe de Basalte, le casier fait tic. Puis il ne fait plus rien.",
  acquis: "Tu sais découper un vrai programme en classes, et faire travailler ensemble tout ce que tu as appris.",
  suite: "« C'est maintenant », dit Basalte dans le noir. D'habitude, c'est ici que tout recommence : le pont, la neige, l'oubli. Une main minuscule se glisse dans la tienne. C'est Éclat. « Pourquoi tu trembles ? » demande-t-il."
};

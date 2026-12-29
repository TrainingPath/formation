/* Leçon 29 — « Le Golem », épisode 29 : start ou run, join, l'ajout perdu, synchronized.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "En même temps",
  decor: "vallee4",
  avant: "Basalte sait enfin quel mot crier, et le cristal neuf est prêt. Mais tout devra se faire au même instant, et le dernier doigt plie déjà.",
  debut: "Retenir le doigt. Poser le cristal. Guider les dragons. Crier le mot. « D'abord je retiens, dit Grès, ensuite je pose, ensuite… » Ensuite, il sera trop tard. Basalte secoue la tête. « On a toujours fait une chose après l'autre. » Dehors, l'auriculaire descend encore d'un cran.",
  but: "Apprends aux golems à agir en même temps, sans se marcher dessus.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Un roc bouche le passage. Pour le pousser, il faut être deux, au même moment. Chacun se met en place, attend l'autre, et ils ne poussent qu'ensemble.",
      demande: "Quelle ligne envoie Ardoise pousser <strong>pendant</strong> que Grès pousse ?",
      montre: ["// pousser(nom) : se place, attend l'autre, puis pousse", "Thread ardoise = new Thread(() -> pousser(\"Ardoise\"));", "@", "pousser(\"Grès\");"],
      choix: [
        { t: "ardoise.run();", non: "<code>run()</code> n'ouvre pas de nouveau fil : c'est le tien qui part pousser, et qui attend. Grès n'arrivera jamais." },
        { t: "ardoise.join();", non: "Tu attends la fin d'un travail que personne n'a commencé. Ardoise n'a pas bougé." },
        { t: "ardoise.start();", oui: true },
        { t: "ardoise.pousser();", non: "Un fil ne sait que démarrer, attendre, finir. Le geste est déjà à l'intérieur." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "Ensemble !", dans: ["public class Roc { static final java.util.concurrent.CyclicBarrier DEUX = new java.util.concurrent.CyclicBarrier(2, () -> System.out.println(\"Ensemble !\"));", "static void pousser(String nom) { try { DEUX.await(700, java.util.concurrent.TimeUnit.MILLISECONDS); } catch (Exception e) { } }", "public static void main(String[] args) throws Exception {", "@", "} }"] },
      indices: [
        "Il faut un fil de plus, qui parte travailler de son côté.",
        "Deux méthodes lancent le geste. Une seule ouvre vraiment un nouveau fil.",
        "« Démarrer », en anglais."
      ],
      reussite: "« Ensemble ! » Le roc roule. Grès et Ardoise se regardent, un peu surpris. À part ne pas se parler, ils n'avaient jamais rien fait en même temps.",
      trouve: "<code>start()</code> ouvre un nouveau fil. <code>run()</code> reste dans le tien."
    },
    {
      type: "ordonner", code: true,
      recit: "Quartz part voir si le ciel est libre. Il faut attendre son retour avant de lancer le premier dragon. L'attendre vraiment. Tison, lui, est déjà en position de départ.",
      demande: "Remets en ordre : on doit lire « Ciel libre. », puis « On y va ! ».",
      morceaux: ["Thread guet = new Thread(() -> surveiller());", "guet.start();", "guet.join();", "System.out.println(\"On y va !\");"],
      preuve: { lang: "java", sortie: "Ciel libre.\nOn y va !", dans: ["public class Guet { static void surveiller() { try { Thread.sleep(80); } catch (InterruptedException e) { } System.out.println(\"Ciel libre.\"); }", "public static void main(String[] args) throws Exception {", "@", "} }"] },
      indices: [
        "On fabrique le fil, puis on le lance.",
        "Attendre quelqu'un qui n'est pas parti ne sert à rien.",
        "<code>start()</code> l'envoie, <code>join()</code> attend qu'il revienne."
      ],
      reussite: "« Ciel libre », crie Quartz, de très haut. Tison démarre, freine, regarde derrière lui. Personne ne le suit : ce n'était qu'une répétition.",
      trouve: "<code>join()</code> attend qu'un fil ait fini."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Ardoise et Marbre compteront les dragons au passage, sur le même casier. Deux dragons passent, exactement au même instant. Regarde la scène au ralenti.",
      demande: "Que vaut le casier, à la fin ? Écris ce qu'affiche ce programme.",
      montre: ["int casier = 0;                  // partagé", "int vuParMarbre = casier;        // Marbre lit", "int vuParArdoise = casier;       // Ardoise lit aussi", "casier = vuParMarbre + 1;        // Marbre écrit", "casier = vuParArdoise + 1;       // Ardoise écrit", "System.out.println(casier);"],
      reponses: ["1"],
      faux: [
        { t: "2", non: "C'est ce qu'on voudrait. Mais au moment où Ardoise a lu, Marbre n'avait encore rien écrit." },
        { t: "0", non: "Chacun a bien ajouté un à ce qu'il avait lu." },
        { t: "11", non: "Ce sont des nombres : <code>+</code> additionne." }
      ],
      preuve: { lang: "java" },
      indices: [
        "Que vaut <code>casier</code> au moment où chacun le lit ?",
        "Tous les deux ont lu 0.",
        "Tous les deux écrivent donc la même chose."
      ],
      reussite: "Un. Deux dragons passés, un seul compté. Personne ne s'est trompé, et le compte est faux. Marbre regarde Ardoise. Ardoise regarde Marbre. « C'est lui », disent-ils.",
      trouve: "Lire, ajouter, écrire : à deux en même temps, on perd un ajout."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un dragon perdu dans le compte, c'est un dragon qu'on laisse derrière. Il faut un verrou : un seul golem à la fois touche au casier. L'autre attend, même si c'est Marbre.",
      demande: "Mets <code>casier = casier + 1;</code> à l'abri : un seul fil à la fois, avec l'objet <code>verrou</code>.",
      montre: ["// ce que chacun exécute à chaque passage :", "@"],
      reponses: ["synchronized (verrou) {\n    casier = casier + 1;\n}", "synchronized (verrou) {\n    casier++;\n}", "synchronized (verrou) {\n    casier += 1;\n}"],
      faux: [
        { t: "synchronized {\n    casier = casier + 1;\n}", non: "Sur quel verrou ? Il se met entre parenthèses, avant l'accolade." },
        { t: "synchronized (casier) {\n    casier = casier + 1;\n}", non: "Un <code>int</code> ne peut pas servir de verrou : il faut un objet." },
        { t: "verrou.synchronized() {\n    casier = casier + 1;\n}", non: "Ce n'est pas une méthode du verrou. C'est un mot du langage, qui vient en premier." },
        { t: "synchronized (verrou);\ncasier = casier + 1;", non: "Le verrou s'ouvre et se referme sur rien. L'addition reste dehors." }
      ],
      preuve: { lang: "java", sortie: "2000", dans: ["public class Compte { static int casier = 0; static final Object verrou = new Object();", "static void compter() { for (int i = 0; i < 1000; i++) {", "@", "} }", "public static void main(String[] args) throws Exception { Thread a = new Thread(Compte::compter), b = new Thread(Compte::compter); a.start(); b.start(); a.join(); b.join(); System.out.println(casier); } }"] },
      indices: [
        "Un mot, le verrou entre parenthèses, et un bloc entre accolades.",
        "Le mot veut dire « synchronisé », en anglais.",
        "<code>synchronized (verrou) {</code>, l'addition, <code>}</code>"
      ],
      reussite: "Mille passages chacun, et deux mille au casier, tout rond. Marbre attend son tour en soupirant. Ardoise prend tout son temps. « C'est mon tour », précise-t-elle."
    }
  ],
  fin: "La nuit tombe sur le trente. Grès tient le doigt, Quartz guette le ciel, Ardoise et Marbre comptent, chacun son tour. Éclat porte le cristal contre lui, comme un œuf. Toi, tu ne dors pas. Basalte non plus. « J'ai peur de me tromper de mot », avoue-t-il.",
  acquis: "Tu sais lancer plusieurs fils, attendre leur retour, et protéger ce qu'ils partagent.",
  suite: "Il reste à mettre tous ces gestes ensemble, dans un seul programme. L'appel, la sortie, la tablette qui se souvient. Un vrai. « Et si quelque chose casse pendant la nuit ? » demande Tison. Dehors, justement, quelque chose casse."
};

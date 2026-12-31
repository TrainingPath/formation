/* Leçon 3 — « Dragons à louer », épisode 3 : les messages de commit, la CI sur pull_request, Spotless (check et apply).
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragons à louer",
  titre: "Couac",
  decor: "relais-oie",
  decorFin: "relais-lanterne",
  avant: "Quelqu'un a glissé un papier méchant dans le box de Grandiose. Le Relais cherche un gardien.",
  debut: "Samedi. Elle s'appelle Capitoline, et c'est une oie. Elle ne dort pas, ne sourit pas, et relit tout. Quand c'est bon, elle se tait. Quand ce ne l'est pas : « COUAC ! » Maître Barème la regarde comme on regarde un coucher de soleil. Il lui confie l'entrée de <code>main</code>.",
  but: "Donner à Capitoline sa liste de contrôles.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "D'abord, le carnet. Tison y a noté ses journées : « truc », « retruc », « ça marche presque ». Dans dix ans, quelqu'un voudra savoir ce qu'on a <em>réparé</em>.",
      demande: "On a recollé la porte de l'écurie. Quel message ?",
      montre: ["git commit -m @"],
      choix: [
        { t: "\"porte\"", non: "Et alors ? Qu'est-ce qu'elle a, la porte ?" },
        { t: "\"feat: la porte de l'écurie\"", non: "« Feat » annonce une nouveauté. Cette porte a deux cents ans, et une forme de dragon." },
        { t: "\"fix: la porte de l'écurie\"", oui: true },
        { t: "\"test: la porte de l'écurie\"", non: "Elle a été testée, en effet. Par Grandiose. Mais ce qu'on a fait, nous, c'est la réparer." }
      ],
      preuve: { lang: "bash", dans: ["carnet; page porte.txt \"une planche\"; git add -A", "@ > journal", "git log --pretty=%s | sed -n 's/^fix: /réparé : /p'"], sortie: "réparé : la porte de l'écurie" },
      indices: [
        "Quatre mots : <code>feat</code>, <code>fix</code>, <code>chore</code>, <code>test</code>.",
        "Était-ce cassé ?",
        "Lequel veut dire « réparer » ?"
      ],
      reussite: "Et le journal des réparations s'écrit tout seul : une ligne. Enfin, une ligne pour <em>cette</em> semaine.",
      trouve: "<code>feat:</code> une nouveauté, <code>fix:</code> une réparation. Le journal des changements s'écrit tout seul."
    },
    {
      type: "toucher", code: true,
      recit: "Une charrette arrive. Capitoline la laisse entrer, la regarde se garer, et <em>ensuite</em>, elle crie. Trop tard : Grandiose est déjà assis dessus.",
      demande: "Elle doit crier <em>avant</em>, quand on demande à entrer. Quel événement ?",
      montre: ["on:", "  push: { branches: [main] }", "  @: { branches: [main] }"],
      choix: [
        { t: "pull_request", oui: true },
        { t: "release", non: "Ça, c'est quand on livre au-dehors. La charrette est dans la cour depuis longtemps." },
        { t: "create", non: "Quand une branche vient de naître, il n'y a encore rien à contrôler." }
      ],
      preuve: { lang: "actions", dans: ["# .github/workflows/ci.yml", "name: CI", "@", "jobs:", "  verifier:", "    runs-on: ubuntu-latest", "    steps:", "      - run: mvn -B verify", "# terminal", "git init -q; act pull_request -l 2>/dev/null | awk 'NR > 1 { print $2 }'"], sortie: "verifier" },
      indices: [
        "On ne pousse pas la porte : on demande.",
        "Une demande d'intégration, en deux lettres, c'est une PR.",
        "PR : <em>pull</em>…"
      ],
      reussite: "« COUAC ! » La charrette recule. Il lui manquait une ridelle. Le marchand trouve que l'oie exagère. Une oie n'exagère jamais : elle lit la liste.",
      trouve: "<code>pull_request</code> : on contrôle avant l'entrée, pas après."
    },
    {
      type: "toucher", code: true,
      recit: "Le contrat d'Esquive a été tapé avec des gants de fer. Des espaces partout. Capitoline doit le voir, et le <em>dire</em>. Surtout pas le corriger en douce : l'oie ferait tout, et personne n'apprendrait rien.",
      demande: "Quelle commande mets-tu sur sa liste ?",
      montre: ["mvn -B @"],
      choix: [
        { t: "spotless:apply", non: "Elle corrige, et ne dit rien. Dans un mois, c'est l'oie qui écrit tous les contrats." },
        { t: "spotless:check", oui: true },
        { t: "verify", non: "Ça compile, ça teste… Le contrat est affreux, mais il <em>marche</em>. Elle ne remarque rien." }
      ],
      preuve: { lang: "atelier", dans: ["# pom.xml", "<project xmlns=\"http://maven.apache.org/POM/4.0.0\">", "  <modelVersion>4.0.0</modelVersion><groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>", "  <properties><maven.compiler.release>21</maven.compiler.release><project.build.sourceEncoding>UTF-8</project.build.sourceEncoding></properties>", "  <build><plugins><plugin><groupId>com.diffplug.spotless</groupId><artifactId>spotless-maven-plugin</artifactId><version>3.12.0</version>", "    <configuration><java><googleJavaFormat/></java></configuration></plugin></plugins></build>", "</project>", "# src/main/java/Contrat.java", "public class Contrat{", "      int jours=7 ;", "  String dragon ( ) {return \"Grandiose\";}", "}", "# terminal", "{", "@", "} > journal 2>&1 && echo vert || echo rouge"], sortie: "rouge" },
      indices: [
        "Elle regarde. Elle ne touche pas.",
        "Spotless sait faire deux choses : contrôler, ou remettre en forme.",
        "Contrôler, en anglais, comme on contrôle un billet."
      ],
      reussite: "« COUAC ! » Esquive reprend son contrat. « Mais ce ne sont que des <em>espaces</em> ! » L'oie le fixe. Longtemps. Il corrige les espaces.",
      trouve: "En CI, on contrôle le format. On ne le corrige pas en douce."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Trois contrats, trois « couac ». Tison a mal aux oreilles. « Et si on rangeait <em>avant</em> de venir ? » C'est la première chose sensée de la semaine.",
      demande: "Chez toi, avant de pousser : fais remettre tout le code en forme par Spotless.",
      montre: ["@", "mvn spotless:check"],
      reponses: ["mvn spotless:apply", "mvn -B spotless:apply"],
      faux: [
        { t: "mvn spotless:check", non: "Elle dit ce qui cloche, et elle n'y touche pas. Tu viens de l'expliquer à l'oie." },
        { t: "mvn spotless", non: "« Oui, mais quoi ? » demande Spotless. Contrôler, ou remettre en forme ?" },
        { t: "spotless:apply", non: "Voilà le travail. Il manque le chef de chantier qui le fait faire." }
      ],
      preuve: { lang: "atelier", dans: ["# pom.xml", "<project xmlns=\"http://maven.apache.org/POM/4.0.0\">", "  <modelVersion>4.0.0</modelVersion><groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>", "  <properties><maven.compiler.release>21</maven.compiler.release><project.build.sourceEncoding>UTF-8</project.build.sourceEncoding></properties>", "  <build><plugins><plugin><groupId>com.diffplug.spotless</groupId><artifactId>spotless-maven-plugin</artifactId><version>3.12.0</version>", "    <configuration><java><googleJavaFormat/></java></configuration></plugin></plugins></build>", "</project>", "# src/main/java/Contrat.java", "public class Contrat{", "      int jours=7 ;", "  String dragon ( ) {return \"Grandiose\";}", "}", "# terminal", "mvn() { command mvn \"$@\" > journal 2>&1; }", "@", "echo vert"], sortie: "vert" },
      indices: [
        "Maven d'abord : c'est lui, le chef de chantier.",
        "Puis l'outil, deux-points, et ce qu'on lui demande.",
        "« Appliquer », en anglais : <code>mvn spotless:app…</code>"
      ],
      reussite: "Vert du premier coup. Capitoline se tait. C'est très impressionnant, une oie qui se tait."
    }
  ],
  fin: "La nuit, « COUAC ! » Devant le portail, une lanterne, une valise, une silhouette large et basse. Pas de badge. Capitoline ne connaît pas les gens : elle connaît la liste. La lanterne redescend vers l'étang, doucement. Dans les écuries, vingt et une têtes la suivent des yeux.",
  acquis: "Tu sais faire contrôler chaque changement par une machine, avant qu'il n'entre.",
  suite: "Dimanche. Sur le comptoir, Eulalie a laissé le registre de l'année. Trois colonnes : <em>dragon</em>, <em>loué le</em>, <em>termes</em>. Maître Barème tourne les pages, et il pâlit. « Tous les dragons. Tous les jours. Mais c'est <em>impossible</em>. »"
};

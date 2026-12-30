/* Leçon 17 — « Dragons à louer », épisode 17 : l'ordre des lignes d'un Dockerfile, USER, ENTRYPOINT, COPY --from=builder.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragons à louer",
  titre: "Trop léger",
  decor: "relais-rafale",
  decorFin: "relais-bascule",
  avant: "Le docteur Pommade sait que Grandiose dort chaque nuit sur le Trésor du roi. Et ce matin, une rafale a soulevé Grandiose.",
  debut: "On emballe l'application pour le grand jour. Dans la première boîte, il y a tout : Maven, le compilateur, les sources, les miettes. « Huit cents mégaoctets ! dit Maître Barème. — Et combien devrait-elle peser ? — Le moins possible. » Tison te regarde. « Et un <em>dragon</em> ? »",
  but: "Fabriquer une boîte légère, qui n'offre rien à voler.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tison change une virgule. On refait la boîte : Maven retélécharge le monde entier. Encore une virgule, encore le monde entier. C'est que Docker recommence tout, à partir de la première ligne qui a changé.",
      demande: "Touche la ligne qui arrive trop tôt.",
      montre: ["FROM maven:3.9-eclipse-temurin-21 AS builder", "WORKDIR /app", "COPY . .", "RUN mvn -B dependency:go-offline", "COPY src ./src", "RUN mvn -B -DskipTests package"],
      choix: [
        { t: "COPY . .", oui: true },
        { t: "RUN mvn -B dependency:go-offline", non: "Elle, c'est la victime. Regarde plutôt ce qu'on a posé juste avant elle." },
        { t: "RUN mvn -B -DskipTests package", non: "Celle-là <em>doit</em> se refaire : une virgule a changé, il faut recompiler." }
      ],
      preuve: { lang: "dockerfile", corrige: "COPY pom.xml .", dans: ["# pom.xml", "<project xmlns=\"http://maven.apache.org/POM/4.0.0\">", "  <modelVersion>4.0.0</modelVersion><groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>", "  <properties><maven.compiler.release>21</maven.compiler.release><project.build.sourceEncoding>UTF-8</project.build.sourceEncoding></properties>", "  <build><finalName>relais</finalName><plugins><plugin><groupId>org.apache.maven.plugins</groupId><artifactId>maven-jar-plugin</artifactId>", "    <configuration><archive><manifest><mainClass>App</mainClass></manifest></archive></configuration></plugin></plugins></build>", "</project>", "# src/main/java/App.java", "public class App { public static void main(String[] a) { System.out.println(\"je suis \" + System.getProperty(\"user.name\")); } }", "# Dockerfile", "@", "# terminal", "echo \"<!-- $RANDOM$RANDOM -->\" >> pom.xml", "docker build -q . > /dev/null", "echo \"// une virgule $RANDOM$RANDOM\" >> src/main/java/App.java", "docker build --progress=plain . > journal 2>&1", "grep -q \"INFO.*go-offline\" journal && echo \"on retélécharge le monde entier\" || echo \"les bibliothèques étaient déjà là\""], sortie: "les bibliothèques étaient déjà là" },
      indices: [
        "Quelle ligne contient la virgule de Tison ?",
        "Pour télécharger les bibliothèques, Maven n'a besoin que d'une liste : <code>pom.xml</code>.",
        "Les deux points veulent dire : « prends tout, mets tout »."
      ],
      reussite: "On copie d'abord la liste de courses, <code>pom.xml</code>. Le code vient après. Une virgule ne coûte plus que trois secondes. Tison en met partout.",
      trouve: "Dans un Dockerfile, ce qui change souvent va en bas."
    },
    {
      type: "toucher", code: true,
      recit: "Par défaut, dans sa boîte, l'application est <em>root</em> : elle a toutes les clés. Si quelqu'un entre par elle, il les a aussi. On a donc créé un utilisateur sans aucun pouvoir : <code>relais</code>.",
      demande: "Quelle ligne lui passe la main ?",
      montre: ["FROM eclipse-temurin:25-jre", "RUN useradd --create-home relais", "WORKDIR /app", "COPY relais.jar app.jar", "@", "ENTRYPOINT [\"java\",\"-jar\",\"app.jar\"]"],
      choix: [
        { t: "RUN su relais", non: "Il devient <code>relais</code>… le temps d'une ligne. À la suivante, le revoilà root." },
        { t: "USER relais", oui: true },
        { t: "ENV USER=relais", non: "Tu as collé une étiquette sur la boîte. À l'intérieur, c'est toujours root." }
      ],
      preuve: { lang: "dockerfile", dans: ["# pom.xml", "<project xmlns=\"http://maven.apache.org/POM/4.0.0\">", "  <modelVersion>4.0.0</modelVersion><groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>", "  <properties><maven.compiler.release>21</maven.compiler.release><project.build.sourceEncoding>UTF-8</project.build.sourceEncoding></properties>", "  <build><finalName>relais</finalName><plugins><plugin><groupId>org.apache.maven.plugins</groupId><artifactId>maven-jar-plugin</artifactId>", "    <configuration><archive><manifest><mainClass>App</mainClass></manifest></archive></configuration></plugin></plugins></build>", "</project>", "# src/main/java/App.java", "public class App { public static void main(String[] a) { System.out.println(\"je suis \" + System.getProperty(\"user.name\")); } }", "# Dockerfile", "FROM maven:3.9-eclipse-temurin-21 AS builder", "WORKDIR /app", "COPY pom.xml .", "RUN mvn -B dependency:go-offline", "COPY src ./src", "RUN mvn -B -DskipTests package", "# Dockerfile.essai", "@", "# terminal", "docker build -q --target builder -t $COMPOSE_PROJECT_NAME-b . > /dev/null; docker create --name $COMPOSE_PROJECT_NAME-c $COMPOSE_PROJECT_NAME-b > /dev/null; docker cp -q $COMPOSE_PROJECT_NAME-c:/app/target/relais.jar relais.jar; docker rm $COMPOSE_PROJECT_NAME-c > /dev/null", "docker build -q -f Dockerfile.essai -t $COMPOSE_PROJECT_NAME . > /dev/null; docker run --rm $COMPOSE_PROJECT_NAME"], sortie: "je suis relais" },
      indices: [
        "Il faut un changement qui <em>dure</em> jusqu'à la fin.",
        "Le Dockerfile a un mot pour cela, comme il en a un pour le dossier.",
        "« Utilisateur », en anglais."
      ],
      reussite: "<code>je suis relais</code> : l'application n'a plus une seule clé. Un voleur qui entrerait par elle repartirait avec un trombone.",
      trouve: "<code>USER</code> : dans sa boîte, l'application n'est pas root."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Que fait la boîte, quand on l'ouvre ? Elle lance <code>java</code>, avec l'option <code>-jar</code>, sur <code>app.jar</code>. Trois mots : chacun entre guillemets, une virgule entre eux, et le tout entre crochets.",
      demande: "Écris le « point d'entrée » de la boîte.",
      montre: ["FROM eclipse-temurin:25-jre", "RUN useradd --create-home relais", "WORKDIR /app", "COPY relais.jar app.jar", "USER relais", "@"],
      reponses: ["ENTRYPOINT [\"java\",\"-jar\",\"app.jar\"]", "ENTRYPOINT [\"java\", \"-jar\", \"app.jar\"]"],
      faux: [
        { t: "ENTRYPOINT [\"java -jar app.jar\"]", non: "D'un seul bloc ? Elle cherche un programme qui s'appellerait <em>java -jar app.jar</em>." },
        { t: "RUN java -jar app.jar", non: "<code>RUN</code>, c'est pendant qu'on <em>fabrique</em> la boîte. Pas quand on l'ouvre." },
        { t: "ENTRYPOINT [\"java\",\"app.jar\"]", non: "Il manque l'option qui dit : « c'est un paquet, lance-le »." }
      ],
      preuve: { lang: "dockerfile", dans: ["# pom.xml", "<project xmlns=\"http://maven.apache.org/POM/4.0.0\">", "  <modelVersion>4.0.0</modelVersion><groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>", "  <properties><maven.compiler.release>21</maven.compiler.release><project.build.sourceEncoding>UTF-8</project.build.sourceEncoding></properties>", "  <build><finalName>relais</finalName><plugins><plugin><groupId>org.apache.maven.plugins</groupId><artifactId>maven-jar-plugin</artifactId>", "    <configuration><archive><manifest><mainClass>App</mainClass></manifest></archive></configuration></plugin></plugins></build>", "</project>", "# src/main/java/App.java", "public class App { public static void main(String[] a) { System.out.println(\"je suis \" + System.getProperty(\"user.name\")); } }", "# Dockerfile", "FROM maven:3.9-eclipse-temurin-21 AS builder", "WORKDIR /app", "COPY pom.xml .", "RUN mvn -B dependency:go-offline", "COPY src ./src", "RUN mvn -B -DskipTests package", "# Dockerfile.essai", "@", "# terminal", "docker build -q --target builder -t $COMPOSE_PROJECT_NAME-b . > /dev/null; docker create --name $COMPOSE_PROJECT_NAME-c $COMPOSE_PROJECT_NAME-b > /dev/null; docker cp -q $COMPOSE_PROJECT_NAME-c:/app/target/relais.jar relais.jar; docker rm $COMPOSE_PROJECT_NAME-c > /dev/null", "docker build -q -f Dockerfile.essai -t $COMPOSE_PROJECT_NAME . > /dev/null; docker run --rm $COMPOSE_PROJECT_NAME < /dev/null"], sortie: "je suis relais" },
      indices: [
        "« Entrée », puis « point », collés, en majuscules, en anglais.",
        "Puis la liste, entre crochets.",
        "<code>ENTRY… [\"…\",\"…\",\"…\"]</code>"
      ],
      reussite: "On ouvre la boîte, et l'application se lance toute seule. <code>je suis relais</code>, dit-elle. Tison la salue. Il trouve ça plus poli.",
      trouve: "<code>ENTRYPOINT</code> : ce que fait la boîte quand on l'ouvre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Maintenant, l'essentiel. Le premier étage, <code>builder</code>, est une cuisine : tout y est, le plat aussi, dans <code>/app/target/relais.jar</code>. Le second étage est vide. On n'y monte que le plat, sous le nom <code>app.jar</code>.",
      demande: "Copie-le depuis l'autre étage.",
      montre: ["FROM eclipse-temurin:25-jre", "RUN useradd --create-home relais", "WORKDIR /app", "@", "USER relais", "ENTRYPOINT [\"java\",\"-jar\",\"app.jar\"]"],
      reponses: ["COPY --from=builder /app/target/relais.jar app.jar", "COPY --from=builder /app/target/*.jar app.jar", "COPY --from=builder /app/target/relais.jar /app/app.jar", "COPY --from=builder /app/target/relais.jar ./app.jar"],
      faux: [
        { t: "COPY /app/target/relais.jar app.jar", non: "Il cherche dans <em>ton</em> dossier, pas à l'autre étage. Il ne trouve rien." },
        { t: "COPY --from=builder relais.jar app.jar", non: "Le bon étage. Mais à quel endroit ? Donne le chemin entier." },
        { t: "COPY builder /app/target/relais.jar app.jar", non: "Là, <code>builder</code> est un fichier de plus à copier. Dis que c'est de là que tout <em>vient</em>." }
      ],
      preuve: { lang: "dockerfile", dans: ["# pom.xml", "<project xmlns=\"http://maven.apache.org/POM/4.0.0\">", "  <modelVersion>4.0.0</modelVersion><groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>", "  <properties><maven.compiler.release>21</maven.compiler.release><project.build.sourceEncoding>UTF-8</project.build.sourceEncoding></properties>", "  <build><finalName>relais</finalName><plugins><plugin><groupId>org.apache.maven.plugins</groupId><artifactId>maven-jar-plugin</artifactId>", "    <configuration><archive><manifest><mainClass>App</mainClass></manifest></archive></configuration></plugin></plugins></build>", "</project>", "# src/main/java/App.java", "public class App { public static void main(String[] a) { System.out.println(\"je suis \" + System.getProperty(\"user.name\")); } }", "# Dockerfile", "FROM maven:3.9-eclipse-temurin-21 AS builder", "WORKDIR /app", "COPY pom.xml .", "RUN mvn -B dependency:go-offline", "COPY src ./src", "RUN mvn -B -DskipTests package", "@", "# terminal", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null; docker run --rm $COMPOSE_PROJECT_NAME"], sortie: "je suis relais" },
      indices: [
        "L'ordre qui copie, puis une option à deux tirets, puis deux chemins.",
        "L'option veut dire « depuis », en anglais. L'étage la suit, après un signe égal.",
        "<code>COPY --fr…=builder /app/…/relais.jar app.jar</code>"
      ],
      reussite: "Le plat, sans la cuisine. Deux cents mégaoctets au lieu de huit cents, et pas une source à voler. « Quatre fois plus léger ! » chante Maître Barème."
    }
  ],
  fin: "« Et c'est <em>bien</em>, d'être léger ? demande Tison. — Pour une boîte ? C'est parfait. » Pendant qu'on admire, Tison pousse Grandiose sur la vieille bascule à foin. Soixante mètres de long, une envergure de cathédrale. L'aiguille frémit. Trois kilos.",
  acquis: "Tu sais bâtir une image légère, rapide à refaire, et sans pouvoirs.",
  suite: "« Il est <em>vide</em>, dit Tison. Vide ! » Il réfléchit. Cela fait un petit bruit. « Le docteur… il leur passe de la pommade. — Oui, dit Maître Barème. C'est son métier. — Non. Il leur <em>passe de la pommade</em>. »"
};

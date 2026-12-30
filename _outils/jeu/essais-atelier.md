# seul
# pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion><groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>
  <properties><maven.compiler.release>21</maven.compiler.release><project.build.sourceEncoding>UTF-8</project.build.sourceEncoding></properties>
  <build><finalName>relais</finalName><plugins><plugin><groupId>org.apache.maven.plugins</groupId><artifactId>maven-jar-plugin</artifactId>
    <configuration><archive><manifest><mainClass>App</mainClass></manifest></archive></configuration></plugin></plugins></build>
</project>
# src/main/java/App.java
public class App { public static void main(String[] a) { System.out.println("je suis " + System.getProperty("user.name")); } }
# Dockerfile
FROM maven:3.9-eclipse-temurin-21 AS builder
WORKDIR /app
COPY pom.xml .
RUN mvn -B dependency:go-offline
COPY src ./src
RUN mvn -B -DskipTests package
# terminal
echo "<!-- $RANDOM$RANDOM -->" >> pom.xml
docker build -q . > /dev/null
echo "// une virgule $RANDOM$RANDOM" >> src/main/java/App.java
docker build --progress=plain . > journal 2>&1
grep -q "INFO.*go-offline" journal && echo "on retélécharge le monde entier" || echo "les bibliothèques étaient déjà là"
cat journal | cut -c1-200 | head -60
===
# premier visible
# pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion><groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>
  <properties><maven.compiler.release>21</maven.compiler.release><project.build.sourceEncoding>UTF-8</project.build.sourceEncoding></properties>
  <build><finalName>relais</finalName><plugins><plugin><groupId>org.apache.maven.plugins</groupId><artifactId>maven-jar-plugin</artifactId>
    <configuration><archive><manifest><mainClass>App</mainClass></manifest></archive></configuration></plugin></plugins></build>
</project>
# src/main/java/App.java
public class App { public static void main(String[] a) { System.out.println("je suis " + System.getProperty("user.name")); } }
# Dockerfile
FROM maven:3.9-eclipse-temurin-21 AS builder
WORKDIR /app
COPY pom.xml .
RUN mvn -B dependency:go-offline
COPY src ./src
RUN mvn -B -DskipTests package
# terminal
echo "<!-- $RANDOM$RANDOM -->" >> pom.xml
docker build . > premier 2>&1
echo "// une virgule $RANDOM$RANDOM" >> src/main/java/App.java
docker build --progress=plain . > journal 2>&1
grep -q "INFO.*go-offline" journal && echo "on retélécharge le monde entier" || echo "les bibliothèques étaient déjà là"
grep -n 'go-offline\|CACHED\|DONE' premier journal | cut -c1-160
===
# pom sans numéro
# pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion><groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>
  <properties><maven.compiler.release>21</maven.compiler.release><project.build.sourceEncoding>UTF-8</project.build.sourceEncoding></properties>
  <build><finalName>relais</finalName><plugins><plugin><groupId>org.apache.maven.plugins</groupId><artifactId>maven-jar-plugin</artifactId>
    <configuration><archive><manifest><mainClass>App</mainClass></manifest></archive></configuration></plugin></plugins></build>
</project>
# src/main/java/App.java
public class App { public static void main(String[] a) { System.out.println("je suis " + System.getProperty("user.name")); } }
# Dockerfile
FROM maven:3.9-eclipse-temurin-21 AS builder
WORKDIR /app
COPY pom.xml .
RUN mvn -B dependency:go-offline
COPY src ./src
RUN mvn -B -DskipTests package
# terminal
docker build -q . > /dev/null
echo "// une virgule $RANDOM$RANDOM" >> src/main/java/App.java
docker build --progress=plain . > journal 2>&1
grep -q "INFO.*go-offline" journal && echo "on retélécharge le monde entier" || echo "les bibliothèques étaient déjà là"
grep -n 'go-offline\|CACHED\|DONE' journal | cut -c1-160
===
# deux étages
# pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion><groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>
  <properties><maven.compiler.release>21</maven.compiler.release><project.build.sourceEncoding>UTF-8</project.build.sourceEncoding></properties>
  <build><finalName>relais</finalName><plugins><plugin><groupId>org.apache.maven.plugins</groupId><artifactId>maven-jar-plugin</artifactId>
    <configuration><archive><manifest><mainClass>App</mainClass></manifest></archive></configuration></plugin></plugins></build>
</project>
# src/main/java/App.java
public class App { public static void main(String[] a) { System.out.println("je suis " + System.getProperty("user.name")); } }
# Dockerfile
FROM maven:3.9-eclipse-temurin-21 AS builder
WORKDIR /app
COPY pom.xml .
RUN mvn -B dependency:go-offline
COPY src ./src
RUN mvn -B -DskipTests package
FROM eclipse-temurin:25-jre
WORKDIR /app
COPY --from=builder /app/target/relais.jar app.jar
# terminal
echo "<!-- $RANDOM$RANDOM -->" >> pom.xml
docker build -q . > /dev/null
echo "// une virgule $RANDOM$RANDOM" >> src/main/java/App.java
docker build --progress=plain . > journal 2>&1
grep -q "INFO.*go-offline" journal && echo "on retélécharge le monde entier" || echo "les bibliothèques étaient déjà là"
grep -n 'go-offline\|CACHED\|DONE' journal | cut -c1-160

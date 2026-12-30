# compose service_healthy
# compose.yaml
services:
  app:
    image: mysql:8.4
    command: ["mysql", "-hbdd", "-uroot", "-pci", "-Ne", "SELECT 'la base répond'"]
    depends_on:
      bdd: { condition: service_healthy }
  bdd:
    image: mysql:8.4
    environment: { MYSQL_ROOT_PASSWORD: ci, MYSQL_DATABASE: relais }
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "127.0.0.1"]
      interval: 1s
      retries: 60
# terminal
timeout 60 docker compose run --rm -T --quiet-pull app
===
# compose service_started
# compose.yaml
services:
  app:
    image: mysql:8.4
    command: ["mysql", "-hbdd", "-uroot", "-pci", "-Ne", "SELECT 'la base répond'"]
    depends_on:
      bdd: { condition: service_started }
  bdd:
    image: mysql:8.4
    environment: { MYSQL_ROOT_PASSWORD: ci, MYSQL_DATABASE: relais }
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "127.0.0.1"]
      interval: 1s
      retries: 60
# terminal
timeout 60 docker compose run --rm -T --quiet-pull app
===
# compose service_completed_successfully
# compose.yaml
services:
  app:
    image: mysql:8.4
    command: ["mysql", "-hbdd", "-uroot", "-pci", "-Ne", "SELECT 'la base répond'"]
    depends_on:
      bdd: { condition: service_completed_successfully }
  bdd:
    image: mysql:8.4
    environment: { MYSQL_ROOT_PASSWORD: ci, MYSQL_DATABASE: relais }
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "127.0.0.1"]
      interval: 1s
      retries: 60
# terminal
timeout 60 docker compose run --rm -T --quiet-pull app
===
# compose healthy, ping sur localhost, essai 0
# compose.yaml
services:
  app:
    image: mysql:8.4
    command: ["mysql", "-hbdd", "-uroot", "-pci", "-Ne", "SELECT 'la base répond'"]
    depends_on:
      bdd: { condition: service_healthy }
  bdd:
    image: mysql:8.4
    environment: { MYSQL_ROOT_PASSWORD: ci, MYSQL_DATABASE: relais }
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
      interval: 1s
      retries: 60
# terminal
timeout 60 docker compose run --rm -T --quiet-pull app
===
# compose healthy, ping sur localhost, essai 1
# compose.yaml
services:
  app:
    image: mysql:8.4
    command: ["mysql", "-hbdd", "-uroot", "-pci", "-Ne", "SELECT 'la base répond'"]
    depends_on:
      bdd: { condition: service_healthy }
  bdd:
    image: mysql:8.4
    environment: { MYSQL_ROOT_PASSWORD: ci, MYSQL_DATABASE: relais }
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
      interval: 1s
      retries: 60
# terminal
timeout 60 docker compose run --rm -T --quiet-pull app
===
# compose healthy, ping sur localhost, essai 2
# compose.yaml
services:
  app:
    image: mysql:8.4
    command: ["mysql", "-hbdd", "-uroot", "-pci", "-Ne", "SELECT 'la base répond'"]
    depends_on:
      bdd: { condition: service_healthy }
  bdd:
    image: mysql:8.4
    environment: { MYSQL_ROOT_PASSWORD: ci, MYSQL_DATABASE: relais }
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
      interval: 1s
      retries: 60
# terminal
timeout 60 docker compose run --rm -T --quiet-pull app
===
# compose healthy, ping sur localhost, essai 3
# compose.yaml
services:
  app:
    image: mysql:8.4
    command: ["mysql", "-hbdd", "-uroot", "-pci", "-Ne", "SELECT 'la base répond'"]
    depends_on:
      bdd: { condition: service_healthy }
  bdd:
    image: mysql:8.4
    environment: { MYSQL_ROOT_PASSWORD: ci, MYSQL_DATABASE: relais }
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
      interval: 1s
      retries: 60
# terminal
timeout 60 docker compose run --rm -T --quiet-pull app
===
# compose hôte bdd
# compose.yaml
services:
  app:
    image: mysql:8.4
    environment:
      SPRING_DATASOURCE_URL: jdbc:mysql://bdd:3306/relais
    command: ["sh", "-c", "h=$${SPRING_DATASOURCE_URL#jdbc:mysql://}; mysql -h$${h%%:*} -P3306 --protocol=tcp -uroot -pci -Ne \"SELECT 'la base répond'\""]
    depends_on:
      bdd: { condition: service_healthy }
  bdd:
    image: mysql:8.4
    environment: { MYSQL_ROOT_PASSWORD: ci, MYSQL_DATABASE: relais }
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "127.0.0.1"]
      interval: 1s
      retries: 60
# terminal
timeout 60 docker compose run --rm -T --quiet-pull app
===
# compose hôte localhost
# compose.yaml
services:
  app:
    image: mysql:8.4
    environment:
      SPRING_DATASOURCE_URL: jdbc:mysql://localhost:3306/relais
    command: ["sh", "-c", "h=$${SPRING_DATASOURCE_URL#jdbc:mysql://}; mysql -h$${h%%:*} -P3306 --protocol=tcp -uroot -pci -Ne \"SELECT 'la base répond'\""]
    depends_on:
      bdd: { condition: service_healthy }
  bdd:
    image: mysql:8.4
    environment: { MYSQL_ROOT_PASSWORD: ci, MYSQL_DATABASE: relais }
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "127.0.0.1"]
      interval: 1s
      retries: 60
# terminal
timeout 60 docker compose run --rm -T --quiet-pull app
===
# compose hôte 127.0.0.1
# compose.yaml
services:
  app:
    image: mysql:8.4
    environment:
      SPRING_DATASOURCE_URL: jdbc:mysql://127.0.0.1:3306/relais
    command: ["sh", "-c", "h=$${SPRING_DATASOURCE_URL#jdbc:mysql://}; mysql -h$${h%%:*} -P3306 --protocol=tcp -uroot -pci -Ne \"SELECT 'la base répond'\""]
    depends_on:
      bdd: { condition: service_healthy }
  bdd:
    image: mysql:8.4
    environment: { MYSQL_ROOT_PASSWORD: ci, MYSQL_DATABASE: relais }
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "127.0.0.1"]
      interval: 1s
      retries: 60
# terminal
timeout 60 docker compose run --rm -T --quiet-pull app
===
# compose hôte mysql
# compose.yaml
services:
  app:
    image: mysql:8.4
    environment:
      SPRING_DATASOURCE_URL: jdbc:mysql://mysql:3306/relais
    command: ["sh", "-c", "h=$${SPRING_DATASOURCE_URL#jdbc:mysql://}; mysql -h$${h%%:*} -P3306 --protocol=tcp -uroot -pci -Ne \"SELECT 'la base répond'\""]
    depends_on:
      bdd: { condition: service_healthy }
  bdd:
    image: mysql:8.4
    environment: { MYSQL_ROOT_PASSWORD: ci, MYSQL_DATABASE: relais }
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "127.0.0.1"]
      interval: 1s
      retries: 60
# terminal
timeout 60 docker compose run --rm -T --quiet-pull app
===
# compose volume donnees-mysql:/var/lib/mysql
# compose.yaml
services:
  bdd:
    image: mysql:8.4
    environment: { MYSQL_ROOT_PASSWORD: ci, MYSQL_DATABASE: relais }
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "127.0.0.1"]
      interval: 1s
      retries: 60
    volumes: ["donnees-mysql:/var/lib/mysql"]
volumes: { donnees-mysql: {} }
# terminal
m() { docker compose exec -T bdd mysql -uroot -pci -Ne "$1" relais 2>/dev/null; }
docker compose up -d --wait --quiet-pull 2>/dev/null
m "CREATE TABLE registre (dragon VARCHAR(20)); INSERT INTO registre VALUES ('Grandiose')"
docker compose down 2>/dev/null; docker compose up -d --wait 2>/dev/null
m "SELECT dragon FROM registre" || echo "le registre est vide"
===
# compose volume donnees-mysql:/data
# compose.yaml
services:
  bdd:
    image: mysql:8.4
    environment: { MYSQL_ROOT_PASSWORD: ci, MYSQL_DATABASE: relais }
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "127.0.0.1"]
      interval: 1s
      retries: 60
    volumes: ["donnees-mysql:/data"]
volumes: { donnees-mysql: {} }
# terminal
m() { docker compose exec -T bdd mysql -uroot -pci -Ne "$1" relais 2>/dev/null; }
docker compose up -d --wait --quiet-pull 2>/dev/null
m "CREATE TABLE registre (dragon VARCHAR(20)); INSERT INTO registre VALUES ('Grandiose')"
docker compose down 2>/dev/null; docker compose up -d --wait 2>/dev/null
m "SELECT dragon FROM registre" || echo "le registre est vide"
===
# compose volume donnees-mysql
# compose.yaml
services:
  bdd:
    image: mysql:8.4
    environment: { MYSQL_ROOT_PASSWORD: ci, MYSQL_DATABASE: relais }
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "127.0.0.1"]
      interval: 1s
      retries: 60
    volumes: ["donnees-mysql"]
volumes: { donnees-mysql: {} }
# terminal
m() { docker compose exec -T bdd mysql -uroot -pci -Ne "$1" relais 2>/dev/null; }
docker compose up -d --wait --quiet-pull 2>/dev/null
m "CREATE TABLE registre (dragon VARCHAR(20)); INSERT INTO registre VALUES ('Grandiose')"
docker compose down 2>/dev/null; docker compose up -d --wait 2>/dev/null
m "SELECT dragon FROM registre" || echo "le registre est vide"
===
# compose volume aucun
# compose.yaml
services:
  bdd:
    image: mysql:8.4
    environment: { MYSQL_ROOT_PASSWORD: ci, MYSQL_DATABASE: relais }
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "127.0.0.1"]
      interval: 1s
      retries: 60
volumes: { donnees-mysql: {} }
# terminal
m() { docker compose exec -T bdd mysql -uroot -pci -Ne "$1" relais 2>/dev/null; }
docker compose up -d --wait --quiet-pull 2>/dev/null
m "CREATE TABLE registre (dragon VARCHAR(20)); INSERT INTO registre VALUES ('Grandiose')"
docker compose down 2>/dev/null; docker compose up -d --wait 2>/dev/null
m "SELECT dragon FROM registre" || echo "le registre est vide"
===
# compose config ${MYSQL_PASSWORD}
# compose.yaml
services:
  bdd:
    image: mysql:8.4
    environment:
      MYSQL_PASSWORD: ${MYSQL_PASSWORD}
# terminal
export MYSQL_PASSWORD=paillasson
docker compose config | grep MYSQL_PASSWORD
===
# compose config $MYSQL_PASSWORD
# compose.yaml
services:
  bdd:
    image: mysql:8.4
    environment:
      MYSQL_PASSWORD: $MYSQL_PASSWORD
# terminal
export MYSQL_PASSWORD=paillasson
docker compose config | grep MYSQL_PASSWORD
===
# compose config MYSQL_PASSWORD
# compose.yaml
services:
  bdd:
    image: mysql:8.4
    environment:
      MYSQL_PASSWORD: MYSQL_PASSWORD
# terminal
export MYSQL_PASSWORD=paillasson
docker compose config | grep MYSQL_PASSWORD
===
# compose config $(MYSQL_PASSWORD)
# compose.yaml
services:
  bdd:
    image: mysql:8.4
    environment:
      MYSQL_PASSWORD: $(MYSQL_PASSWORD)
# terminal
export MYSQL_PASSWORD=paillasson
docker compose config | grep MYSQL_PASSWORD
===
# compose config {MYSQL_PASSWORD}
# compose.yaml
services:
  bdd:
    image: mysql:8.4
    environment:
      MYSQL_PASSWORD: {MYSQL_PASSWORD}
# terminal
export MYSQL_PASSWORD=paillasson
docker compose config | grep MYSQL_PASSWORD
===
# act liste
# .github/workflows/ci.yml
name: CI
on:
  push: { branches: [main] }
  pull_request: { branches: [main] }
jobs:
  tests: { runs-on: ubuntu-latest, steps: [ { run: "echo les tests passent" } ] }
  qualite: { runs-on: ubuntu-latest, steps: [ { run: "echo le format est propre" } ] }
  securite: { runs-on: ubuntu-latest, steps: [ { run: "echo rien ne traîne" } ] }
  image:
    needs: [tests, qualite, securite]
    runs-on: ubuntu-latest
    steps:
      - run: echo on emballe
# terminal
git init -q -b main; git config user.name R; git config user.email r@relais.vb; git add -A; git commit -qm un
act -l; echo ----; act pull_request -l; echo ----; act release -l || true; echo ----; act pull -l || true
===
# act joue
# .github/workflows/ci.yml
name: CI
on:
  push: { branches: [main] }
  pull_request: { branches: [main] }
jobs:
  tests: { runs-on: ubuntu-latest, steps: [ { run: "echo les tests passent" } ] }
  qualite: { runs-on: ubuntu-latest, steps: [ { run: "echo le format est propre" } ] }
  securite: { runs-on: ubuntu-latest, steps: [ { run: "echo rien ne traîne" } ] }
  image:
    needs: [tests, qualite, securite]
    runs-on: ubuntu-latest
    steps:
      - run: echo on emballe
# terminal
git init -q -b main; git config user.name R; git config user.email r@relais.vb; git add -A; git commit -qm un
act push
===
# act joue, un rouge, needs les trois
# .github/workflows/ci.yml
name: CI
on:
  push: { branches: [main] }
  pull_request: { branches: [main] }
jobs:
  tests: { runs-on: ubuntu-latest, steps: [ { run: "echo les tests passent" } ] }
  qualite: { runs-on: ubuntu-latest, steps: [ { run: "echo le format est propre" } ] }
  securite: { runs-on: ubuntu-latest, steps: [ { run: "exit 1" } ] }
  image:
    needs: [tests, qualite, securite]
    runs-on: ubuntu-latest
    steps:
      - run: echo on emballe
# terminal
git init -q -b main; git config user.name R; git config user.email r@relais.vb; git add -A; git commit -qm un
act push || echo ROUGE
===
# act joue, un rouge, needs tests
# .github/workflows/ci.yml
name: CI
on:
  push: { branches: [main] }
  pull_request: { branches: [main] }
jobs:
  tests: { runs-on: ubuntu-latest, steps: [ { run: "echo les tests passent" } ] }
  qualite: { runs-on: ubuntu-latest, steps: [ { run: "echo le format est propre" } ] }
  securite: { runs-on: ubuntu-latest, steps: [ { run: "exit 1" } ] }
  image:
    needs: tests
    runs-on: ubuntu-latest
    steps:
      - run: echo on emballe
# terminal
git init -q -b main; git config user.name R; git config user.email r@relais.vb; git add -A; git commit -qm un
act push || echo ROUGE
===
# act needs inconnu
# .github/workflows/ci.yml
name: CI
on:
  push: { branches: [main] }
  pull_request: { branches: [main] }
jobs:
  tests: { runs-on: ubuntu-latest, steps: [ { run: "echo les tests passent" } ] }
  qualite: { runs-on: ubuntu-latest, steps: [ { run: "echo le format est propre" } ] }
  securite: { runs-on: ubuntu-latest, steps: [ { run: "exit 1" } ] }
  image:
    needs: [tests, qualité]
    runs-on: ubuntu-latest
    steps:
      - run: echo on emballe
# terminal
git init -q -b main; git config user.name R; git config user.email r@relais.vb; git add -A; git commit -qm un
act push || echo ROUGE
===
# act release tags: ["v*"]
# .github/workflows/release.yml
name: Release
on: { push: { tags: ["v*"] } }
jobs:
  publier:
    runs-on: ubuntu-latest
    steps:
      - run: echo "VERSION=${GITHUB_REF_NAME#v}" >> "$GITHUB_ENV"
      - run: echo "on publie $VERSION"
# terminal
git init -q -b main; git config user.name R; git config user.email r@relais.vb; git add -A; git commit -qm un
git tag v1.0.0
echo '{"ref": "refs/tags/v1.0.0", "ref_name": "v1.0.0", "ref_type": "tag"}' > ev.json
act push -l; echo ----; act push -e ev.json; echo ---- sans; act push
===
# act release branches: [main]
# .github/workflows/release.yml
name: Release
on: { push: { branches: [main] } }
jobs:
  publier:
    runs-on: ubuntu-latest
    steps:
      - run: echo "VERSION=${GITHUB_REF_NAME#v}" >> "$GITHUB_ENV"
      - run: echo "on publie $VERSION"
# terminal
git init -q -b main; git config user.name R; git config user.email r@relais.vb; git add -A; git commit -qm un
git tag v1.0.0
echo '{"ref": "refs/tags/v1.0.0", "ref_name": "v1.0.0", "ref_type": "tag"}' > ev.json
act push -l; echo ----; act push -e ev.json; echo ---- sans; act push
===
# act checkout et mvn
# .github/workflows/ci.yml
name: CI
on: push
jobs:
  verifier:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { distribution: "temurin", java-version: "21" }
      - run: ls; java -version; mvn --version | head -1
# LISEZ.md
bonjour
# terminal
git init -q -b main; git config user.name R; git config user.email r@relais.vb; git add -A; git commit -qm un
act push 2>&1 | tail -40
===
# versions
# terminal
m() { curl -fsS "https://repo1.maven.org/maven2/$1/maven-metadata.xml" | grep -oP '(?<=<release>)[^<]+'; }
m com/diffplug/spotless/spotless-maven-plugin; m org/jacoco/jacoco-maven-plugin; m org/junit/jupiter/junit-jupiter; m org/assertj/assertj-core
docker --version; docker compose version; act --version; gitleaks version; mvn --version | head -1; java -version 2>&1 | head -1; gpg --version | head -1; mysqldump --version
===
# spotless
# pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>
  <properties><maven.compiler.release>21</maven.compiler.release><project.build.sourceEncoding>UTF-8</project.build.sourceEncoding></properties>
  <build><plugins><plugin>
    <groupId>com.diffplug.spotless</groupId><artifactId>spotless-maven-plugin</artifactId><version>VERSION</version>
    <configuration><java><googleJavaFormat/></java></configuration>
  </plugin></plugins></build>
</project>
# src/main/java/Contrat.java
public class Contrat{
      int jours=7 ;
  String dragon ( ) {return "Grandiose";}
}
# terminal
m() { curl -fsS "https://repo1.maven.org/maven2/$1/maven-metadata.xml" | grep -oP '(?<=<release>)[^<]+'; }
sed -i "s/VERSION/$(m com/diffplug/spotless/spotless-maven-plugin)/" pom.xml
mvn -q spotless:check > journal 2>&1 && echo vert || echo rouge; head -c 900 journal
mvn -q spotless:apply; cat src/main/java/Contrat.java; mvn -q spotless:check && echo vert || echo rouge
mvn -q verify > /dev/null 2>&1 && echo vert || echo rouge
===
# jacoco 0.80, sans version de plugin
# pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>
  <properties><maven.compiler.release>21</maven.compiler.release><project.build.sourceEncoding>UTF-8</project.build.sourceEncoding></properties>
  <dependencies><dependency><groupId>org.junit.jupiter</groupId><artifactId>junit-jupiter</artifactId><version>VERSION</version><scope>test</scope></dependency></dependencies>
  <build><plugins><plugin>
    <groupId>org.jacoco</groupId><artifactId>jacoco-maven-plugin</artifactId>
    <executions>
      <execution><goals><goal>prepare-agent</goal></goals></execution>
      <execution><id>verifier-couverture</id><phase>verify</phase><goals><goal>check</goal></goals>
        <configuration><rules><rule><element>BUNDLE</element><limits><limit><counter>LINE</counter><value>COVEREDRATIO</value>
          <minimum>0.80</minimum>
        </limit></limits></rule></rules></configuration>
      </execution>
    </executions>
  </plugin></plugins></build>
</project>
# src/main/java/Stock.java
public class Stock {
  private int n;
  public Stock(int n) {
    this.n = n;
  }
  public boolean estLouable() {
    return n > 0;
  }
  public int combien() {
    return n;
  }
  public void rendre() {
    n++;
  }
}
# src/test/java/StockTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;
class StockTest {
  @Test void louable() { assertTrue(new Stock(1).estLouable()); }
  @Test void compte() { assertEquals(1, new Stock(1).combien()); }
  @Test void retour() { Stock s = new Stock(0); s.rendre(); assertEquals(1, s.combien()); }
}
# terminal
m() { curl -fsS "https://repo1.maven.org/maven2/$1/maven-metadata.xml" | grep -oP '(?<=<release>)[^<]+'; }
sed -i "s/VERSION/$(m org/junit/jupiter/junit-jupiter)/" pom.xml
mvn -q verify > journal 2>&1 && echo vert || echo rouge; tail -5 journal
sed -i "/void compte/d;/void retour/d" src/test/java/StockTest.java
mvn -q clean verify > journal 2>&1 && echo vert || { echo rouge; grep -m2 -i "coverage\|covered" journal; }
===
# docker image complète
# pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>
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
RUN useradd --create-home --shell /bin/false relais
WORKDIR /app
COPY --from=builder /app/target/relais.jar app.jar
USER relais
EXPOSE 8080
ENTRYPOINT ["java","-jar","app.jar"]
# terminal
docker build -q -t $COMPOSE_PROJECT_NAME . ; docker run --rm $COMPOSE_PROJECT_NAME
docker build -q --target builder -t $COMPOSE_PROJECT_NAME-b . ; docker image inspect -f '{{.Size}}' $COMPOSE_PROJECT_NAME $COMPOSE_PROJECT_NAME-b
docker history --format '{{.Size}} {{.CreatedBy}}' $COMPOSE_PROJECT_NAME | head -5
===
# docker COPY /app/target/relais.jar app.jar
# pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>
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
RUN useradd --create-home --shell /bin/false relais
WORKDIR /app
COPY /app/target/relais.jar app.jar
USER relais
EXPOSE 8080
ENTRYPOINT ["java","-jar","app.jar"]
# terminal
docker build -q -t $COMPOSE_PROJECT_NAME . ; docker run --rm $COMPOSE_PROJECT_NAME
===
# docker COPY --from=maven /app/target/relais.jar app.jar
# pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>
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
RUN useradd --create-home --shell /bin/false relais
WORKDIR /app
COPY --from=maven /app/target/relais.jar app.jar
USER relais
EXPOSE 8080
ENTRYPOINT ["java","-jar","app.jar"]
# terminal
docker build -q -t $COMPOSE_PROJECT_NAME . ; docker run --rm $COMPOSE_PROJECT_NAME
===
# docker COPY builder /app/target/relais.jar app.jar
# pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>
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
RUN useradd --create-home --shell /bin/false relais
WORKDIR /app
COPY builder /app/target/relais.jar app.jar
USER relais
EXPOSE 8080
ENTRYPOINT ["java","-jar","app.jar"]
# terminal
docker build -q -t $COMPOSE_PROJECT_NAME . ; docker run --rm $COMPOSE_PROJECT_NAME
===
# docker COPY --from=builder target/relais.jar app.jar
# pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>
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
RUN useradd --create-home --shell /bin/false relais
WORKDIR /app
COPY --from=builder target/relais.jar app.jar
USER relais
EXPOSE 8080
ENTRYPOINT ["java","-jar","app.jar"]
# terminal
docker build -q -t $COMPOSE_PROJECT_NAME . ; docker run --rm $COMPOSE_PROJECT_NAME
===
# docker COPY --from=builder /app/target/*.jar app.jar
# pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>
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
RUN useradd --create-home --shell /bin/false relais
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar
USER relais
EXPOSE 8080
ENTRYPOINT ["java","-jar","app.jar"]
# terminal
docker build -q -t $COMPOSE_PROJECT_NAME . ; docker run --rm $COMPOSE_PROJECT_NAME
===
# docker sans USER
# pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>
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
RUN useradd --create-home --shell /bin/false relais
WORKDIR /app
COPY --from=builder /app/target/relais.jar app.jar

EXPOSE 8080
ENTRYPOINT ["java","-jar","app.jar"]
# terminal
docker build -q -t $COMPOSE_PROJECT_NAME . ; docker run --rm $COMPOSE_PROJECT_NAME
===
# docker USER root
# pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>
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
RUN useradd --create-home --shell /bin/false relais
WORKDIR /app
COPY --from=builder /app/target/relais.jar app.jar
USER root
EXPOSE 8080
ENTRYPOINT ["java","-jar","app.jar"]
# terminal
docker build -q -t $COMPOSE_PROJECT_NAME . ; docker run --rm $COMPOSE_PROJECT_NAME
===
# docker USER ludo
# pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>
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
RUN useradd --create-home --shell /bin/false relais
WORKDIR /app
COPY --from=builder /app/target/relais.jar app.jar
USER ludo
EXPOSE 8080
ENTRYPOINT ["java","-jar","app.jar"]
# terminal
docker build -q -t $COMPOSE_PROJECT_NAME . ; docker run --rm $COMPOSE_PROJECT_NAME
===
# docker cache, pom d'abord
# pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>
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
RUN useradd --create-home --shell /bin/false relais
WORKDIR /app
COPY --from=builder /app/target/relais.jar app.jar
USER relais
EXPOSE 8080
ENTRYPOINT ["java","-jar","app.jar"]
# terminal
docker build -q . > /dev/null
echo "// une virgule $RANDOM$RANDOM" >> src/main/java/App.java
docker build --progress=plain . > journal 2>&1
grep -E "go-offline|CACHED" journal | head -20
===
# docker cache, tout d'abord
# pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <groupId>relais</groupId><artifactId>relais</artifactId><version>1</version>
  <properties><maven.compiler.release>21</maven.compiler.release><project.build.sourceEncoding>UTF-8</project.build.sourceEncoding></properties>
  <build><finalName>relais</finalName><plugins><plugin><groupId>org.apache.maven.plugins</groupId><artifactId>maven-jar-plugin</artifactId>
    <configuration><archive><manifest><mainClass>App</mainClass></manifest></archive></configuration></plugin></plugins></build>
</project>
# src/main/java/App.java
public class App { public static void main(String[] a) { System.out.println("je suis " + System.getProperty("user.name")); } }
# Dockerfile
FROM maven:3.9-eclipse-temurin-21 AS builder
WORKDIR /app
COPY . .
RUN mvn -B dependency:go-offline
COPY src ./src
RUN mvn -B -DskipTests package
FROM eclipse-temurin:25-jre
RUN useradd --create-home --shell /bin/false relais
WORKDIR /app
COPY --from=builder /app/target/relais.jar app.jar
USER relais
EXPOSE 8080
ENTRYPOINT ["java","-jar","app.jar"]
# terminal
docker build -q . > /dev/null
echo "// une virgule $RANDOM$RANDOM" >> src/main/java/App.java
docker build --progress=plain . > journal 2>&1
grep -E "go-offline|CACHED" journal | head -20
===
# gitleaks
# terminal
git init -q -b main depot; cd depot; git config user.name R; git config user.email r@relais.vb
s=$(openssl rand -hex 20); echo "bonjour" > a.txt; git add -A; git commit -qm un
printf 'spring:\n  datasource:\n    password: "%s"\n' "$s" > application.yml; git add -A; git commit -qm deux
git rm -q application.yml; git commit -qm trois
cd ..; git clone -q "file://$PWD/depot" tout; git clone -q --depth 1 "file://$PWD/depot" un; git clone -q --depth 2 "file://$PWD/depot" deux
for d in tout un deux; do (cd $d; echo "== $d $(git log --oneline | wc -l)"; gitleaks detect --source . --redact --exit-code 1 2>&1 | tail -4; echo "code ${PIPESTATUS[0]}"); done
===
# mysqldump et gpg
# terminal
sauvegarde() { mysqldump -uroot -proot --no-tablespaces "$1" 2>/dev/null; }
b=essai_$$; mysql -uroot -proot -e "CREATE DATABASE $b; USE $b; CREATE TABLE registre (dragon VARCHAR(20), termes VARCHAR(80)); INSERT INTO registre VALUES ('Moyen', 'tu écoutes bien')" 2>/dev/null
gpg --batch --quiet --passphrase "" --quick-gen-key sauvegarde@relais default default never 2>/dev/null
sauvegarde $b | gpg --encrypt --recipient sauvegarde@relais --trust-model always > registre.sql.gpg
grep -c "écoutes" registre.sql.gpg || true
mysql -uroot -proot -e "DROP DATABASE $b; CREATE DATABASE $b" 2>/dev/null
gpg --quiet --decrypt registre.sql.gpg | mysql -uroot -proot $b 2>/dev/null; mysql -uroot -proot -Ne "SELECT termes FROM registre" $b 2>/dev/null; mysql -uroot -proot -e "DROP DATABASE $b" 2>/dev/null

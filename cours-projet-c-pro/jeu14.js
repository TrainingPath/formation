/* Leçon 14 — « Le client d'en bas », épisode 14 : un secret n'a pas de valeur par défaut, le journal de la CI le masque, Git se souvient, l'hôte par défaut.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "Une chaussette à rayures",
  decor: "bas-chaussette",
  decorFin: "bas-louer",
  avant: "« C'est vrai qu'il fait sec, chez vous ? » demandait l'autre sous-marin. Et la corde revient toute seule.",
  debut: "1 400 brasses. On démêle le tas. De la corde, des pinces, une chemise de nuit, deux torchons : tout cela vient du port. Et puis une chaussette à rayures. « Pas à moi », dit le capitaine. Elle n'est à personne. Elle est trempée. Tison la goûte. Tout le monde attend. « Pas salée », dit-il.",
  but: "Garder les secrets hors du code, et hors du carnet.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Quatre lignes, au réveil du programme. Il cherche l'adresse de la base, puis son mot de passe, dans l'environnement. S'il ne trouve rien, il se débrouille. Pour l'une des deux, c'est gentil. Pour l'autre, c'est grave.",
      demande: "Touche la ligne qui ouvre à n'importe qui.",
      choix: [
        { t: "const char *hote = getenv(\"DB_HOST\");", non: "Elle demande. Elle prend ce qu'on lui donne." },
        { t: "if (!hote) hote = \"cale\";", non: "Une adresse n'est pas un secret. Une valeur par défaut, ici, rend service." },
        { t: "const char *pass = getenv(\"DB_PASSWORD\");", non: "Très bien : elle le lit dehors. C'est la suite qui m'inquiète." },
        { t: "if (!pass) pass = \"cale\";", oui: true }
      ],
      preuve: { lang: "c", corrige: "if (!pass) { fprintf(stderr, \"[ERREUR] DB_PASSWORD manquant\\n\"); return NULL; }", dans: ["#define _POSIX_C_SOURCE 200809L", "#include <stdio.h>", "#include <stdlib.h>", "static const char *db_connect(void) {", "@", "(void)hote;", "return pass;", "}", "int main(void) { unsetenv(\"DB_PASSWORD\"); unsetenv(\"DB_HOST\"); printf(\"%s\\n\", db_connect() ? \"ouvert, sans mot de passe\" : \"on ne démarre pas\"); }"], sortie: "on ne démarre pas" },
      indices: [
        "Deux lignes donnent une valeur de secours.",
        "Tout le monde peut lire ton code. Que lirait-on, à ces deux endroits ?",
        "Une adresse, cela se dit. Un mot de passe, jamais."
      ],
      reussite: "Un secret qui manque doit empêcher de démarrer. Avec une valeur de secours, le jour où l'on oublie le vrai, tout marche. Et tout est ouvert. Personne ne s'en aperçoit.",
      trouve: "Une adresse peut avoir une valeur par défaut. Un mot de passe, jamais : on s'arrête."
    },
    {
      type: "ecrire",
      recit: "Dans le sas, le vrai mot de passe vient du coffre de GitHub : <code>secrets</code>. Quelqu'un, pour vérifier, a eu l'idée de l'écrire dans le journal du contrôle. Le journal, lui, est affiché au mur.",
      demande: "Combien de fois y lit-on le vrai mot de passe ? En chiffres.",
      montre: ["name: CI", "on: push", "jobs:", "  sas:", "    runs-on: ubuntu-latest", "    env:", "      DB_PASSWORD: ${{ secrets.DB_PASSWORD }}", "    steps:", "      - run: echo \"le mot de passe est $DB_PASSWORD\"", "      - run: echo \"vraiment, $DB_PASSWORD\""],
      reponses: ["0"],
      faux: [
        { t: "2", non: "Deux lignes l'écrivent, c'est vrai. Mais ce qui sort du coffre est surveillé jusqu'au bout." },
        { t: "1", non: "Il n'y a pas de première fois gratuite." }
      ],
      preuve: { lang: "actions", dans: ["# .github/workflows/ci.yml", "@", "# terminal", "git init -q -b main .; git config user.name T; git config user.email t@cocotte.example; git add -A; git commit -qm un", "act push -s DB_PASSWORD=courgette-ravie > journal 2>&1", "grep -q 'le mot de passe est' journal && grep -c 'courgette-ravie' journal || true"], sortie: "0" },
      indices: [
        "GitHub connaît la valeur : c'est lui qui la prête.",
        "Il relit tout ce qui s'écrit au journal.",
        "Et il remplace, partout, par des étoiles."
      ],
      reussite: "<code>***</code>, deux fois. GitHub masque ce qui sort de son coffre. Mais il ne reconnaît que le mot exact : à l'envers, ou coupé en deux, il passerait. Le mieux reste de ne rien écrire du tout.",
      trouve: "Le secret vient du coffre de la CI, et le journal le masque."
    },
    {
      type: "ecrire",
      recit: "Aïe. Lundi, dans <code>config.c</code>, il y avait encore un mot de passe : <code>gontran</code>. Maître Beaufixe l'enlève, et committe. « Voilà, dit-il en se frottant les mains. Il est dehors. »",
      demande: "Quel nombre s'affiche ?",
      montre: ["sed -i 's/\"gontran\"/getenv(\"DB_PASSWORD\")/' config.c", "git commit -q -am \"fix: plus de mot de passe dans le code\"", "git log -p | grep -c gontran"],
      reponses: ["2"],
      faux: [
        { t: "0", non: "Dans le fichier, il n'y est plus. Mais <code>log -p</code> raconte toute l'histoire." },
        { t: "1", non: "Il est entré un jour. Et il est sorti un autre jour. Le carnet a noté les deux." }
      ],
      preuve: { lang: "bash", dans: ["git init -q -b main .; git config user.name T; git config user.email t@cocotte.example", "echo 'const char *pass = \"gontran\";' > config.c; git add .; git commit -qm \"feat: la configuration\"", "@"], sortie: "2" },
      indices: [
        "<code>git log -p</code> montre chaque commit, avec ce qu'il ajoute et ce qu'il enlève.",
        "Un premier commit l'a ajouté : une ligne qui commence par +.",
        "Un second l'a retiré : une ligne qui commence par −."
      ],
      reussite: "Deux fois : le jour où il entre, et le jour où il sort. Dans un carnet, « dehors » n'existe pas. Un secret qui a fui ne se cache pas : il se change.",
      trouve: "Effacer un secret du code ne l'efface pas de Git. On le remplace par un autre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On réécrit le réveil au propre. Pour l'adresse, une valeur de secours suffit : à bord, la base est toujours dans la cale.",
      demande: "En deux lignes : range dans <code>hote</code> la variable DB_HOST ; si elle manque, mets \"cale\".",
      reponses: ["const char *hote = getenv(\"DB_HOST\");\nif (!hote) hote = \"cale\";", "const char *hote = getenv(\"DB_HOST\");\nif (hote == NULL) hote = \"cale\";", "const char *hote = getenv(\"DB_HOST\");\nif (!hote) { hote = \"cale\"; }", "const char *hote = getenv(\"DB_HOST\");\nif (hote == NULL) { hote = \"cale\"; }"],
      faux: [
        { t: "const char *hote = \"DB_HOST\";\nif (!hote) hote = \"cale\";", non: "C'est le nom de la boîte. Il faut aller regarder dedans." },
        { t: "const char *hote = getenv(\"DB_HOST\");\nif (hote) hote = \"cale\";", non: "Tu remplaces l'adresse justement quand on t'en donne une." },
        { t: "const char *hote = getenv(\"DB_HOST\");", non: "Et si personne n'a rien dit ? Il manque le secours." },
        { t: "const char *hote = getenv(DB_HOST);\nif (!hote) hote = \"cale\";", non: "Le nom de la variable est un texte : il lui faut des guillemets." }
      ],
      preuve: { lang: "c", dans: ["#define _POSIX_C_SOURCE 200809L", "#include <stdio.h>", "#include <stdlib.h>", "static void reveil(void) {", "@", "printf(\"%s\\n\", hote ? hote : \"nulle part\");", "}", "int main(void) { unsetenv(\"DB_HOST\"); reveil(); setenv(\"DB_HOST\", \"port-au-sec\", 1); reveil(); }"], sortie: "cale\nport-au-sec" },
      indices: [
        "La fonction qui lit l'environnement : <code>getenv</code>.",
        "Elle rend <code>NULL</code> quand il n'y a rien.",
        "Un point d'exclamation devant <code>hote</code> demande : il n'y a rien ?"
      ],
      reussite: "Rien de secret dans ces deux lignes : on peut les lire à voix haute. Tison les lit à voix haute. Il cherche un effet dramatique, et n'en trouve pas."
    }
  ],
  fin: "Le soir, Mme Embellie parle, en pliant la chaussette. « Dimanche, j'avais fermé. Pour de bon. J'avais mis l'écriteau sur la vitrine : À LOUER. Et lundi, la bouteille. » Elle plie encore. « Trois ans sans un client. Alors celui-là, même au fond de la mer, vous comprenez… » Tout le monde comprend. Le capitaine se mouche.",
  acquis: "Tu sais ce qui peut avoir une valeur de secours, et ce qui n'en aura jamais.",
  suite: "« Gontran dort dans le mauvais sens », dit Cresson. Un tournesol se tourne vers le soleil. Lui, depuis ce matin, il se tourne vers là où l'on va. Vers le fond. « Il est comme le manomètre, dit Maître Beaufixe : cassé. — Non, dit Cresson. Lui, il ne se casse jamais. »"
};

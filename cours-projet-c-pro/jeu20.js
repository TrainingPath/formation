/* Leçon 20 — « Le client d'en bas », épisode 20 : ce que disait le journal, ce qui ne s'y écrit pas, une sauvegarde relue, une ligne de journal.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "De si bas",
  decor: "bas-quai",
  decorFin: "bas-jetee",
  avant: "Le couvercle s'est ouvert. Ni poissons, ni fond : un ciel, un port, et il pleut.",
  debut: "« En bas ? Nous ? » dit Mme Embellie. Le petit monsieur s'appelle Giboulée. Il loue des arrosoirs. Il en a quatre mille, et il pleut depuis trois ans. « Ça va se lever », dit-il, comme tous les matins. Puis il voit le Grand-Pépin. Il ôte son chapeau, en pleine averse. « Vous êtes venus. »",
  but: "Relire le journal, garder les lettres, et ne pas tout raconter.",
  etapes: [
    {
      type: "ecrire",
      recit: "Le capitaine s'est assis sous un auvent avec son journal. Il a tout noté. Il n'avait rien lu. À gauche, la corde déroulée. À droite, la pression.",
      demande: "À combien de brasses de corde la pression a-t-elle cessé de monter ? En chiffres.",
      montre: ["[INFO] corde=900 pression=900", "[INFO] corde=1000 pression=1000", "[INFO] corde=1050 pression=1050", "[INFO] corde=1200 pression=900", "[INFO] corde=1500 pression=600", "[INFO] corde=1800 pression=300", "[INFO] corde=2000 pression=100"],
      reponses: ["1050", "1 050"],
      faux: [
        { t: "2000", non: "Là, il n'y en a presque plus. Remonte la colonne de droite, à la recherche du plus grand nombre." },
        { t: "1000", non: "Une ligne plus bas, elle montait encore." },
        { t: "1200", non: "À cet endroit, elle baisse déjà. C'était juste avant." }
      ],
      preuve: { lang: "bash", dans: ["cat > journal.txt <<'FIN'", "@", "FIN", "sed 's/[^0-9 ]//g' journal.txt | sort -k2 -n | tail -1 | tr -s ' ' '\\n' | grep . | head -1"], sortie: "1050" },
      indices: [
        "Suis la colonne de droite, de haut en bas.",
        "Elle monte, elle monte… Et à un moment, elle redescend.",
        "Le plus grand nombre, à droite. Puis lis ce qu'il y a à sa gauche."
      ],
      reussite: "Le milieu. Ce soir-là, on a fini de descendre, et l'on s'est mis à monter. La mer a deux surfaces : la Doublure ! Le capitaine se lève. Il va présenter ses excuses à deux manomètres.",
      trouve: "Le journal disait tout, depuis le début. Encore faut-il le lire."
    },
    {
      type: "toucher",
      recit: "On ouvre un compte à M. Giboulée. Le programme raconte ce qu'il fait dans son journal, et le journal est affiché dans la boutique, au-dessus des arrosoirs. M. Giboulée le lit, et devient rose.",
      demande: "Quelle ligne n'a rien à y faire ?",
      choix: [
        { t: "<code>[INFO] location creee user=12 parapluie=1</code>", non: "Des numéros. Celui qui répare en a besoin, et le voisin n'y apprend rien." },
        { t: "<code>[ERREUR] cale injoignable, nouvel essai</code>", non: "Un ennui, raconté sobrement. C'est à cela que sert un journal." },
        { t: "<code>[INFO] motif : pour quelqu'un qui ne supporte pas l'eau</code>", oui: true },
        { t: "<code>[INFO] version 1.5.0 demarree</code>", non: "Très utile, le jour où l'on cherche depuis quand cela ne marche plus." }
      ],
      indices: [
        "Trois de ces lignes parlent de la machine.",
        "La quatrième parle de quelqu'un.",
        "Aimerais-tu qu'on affiche cela au mur, s'il s'agissait de toi ?"
      ],
      reussite: "Un numéro suffisait. Le reste est à lui. On efface la ligne, sans poser de question. Mais tout le monde a lu. Et derrière la jambe de M. Giboulée, quelque chose vient de bouger.",
      trouve: "Le journal raconte la machine, jamais les gens."
    },
    {
      type: "ecrire",
      recit: "« Mes lettres… Vous les avez gardées ? » Toutes. Et sauvegardées. Encore faut-il que la sauvegarde se relise. On l'essaie, sur une base à part. Ce matin, elle compte trente-sept lettres. À midi, la trente-huitième arrive.",
      demande: "Quel nombre s'affiche, à la fin ?",
      montre: ["mysqldump boutique > sauvegarde.sql", "mysql boutique -e \"INSERT INTO lettre VALUES (38)\"", "mysql boutique -e \"DROP TABLE lettre\"", "mysql boutique < sauvegarde.sql", "mysql -N boutique -e \"SELECT COUNT(*) FROM lettre\""],
      reponses: ["37"],
      faux: [
        { t: "38", non: "Elle est arrivée après la sauvegarde. Et la sauvegarde ne devine pas l'avenir." },
        { t: "0", non: "On a tout perdu à la troisième ligne. Regarde la quatrième." }
      ],
      preuve: { lang: "bash", dans: ["base=jeu_cocotte_$$", "mysql() { command mysql \"${1/#boutique/$base}\" ${2+\"${2/#boutique/$base}\"} ${3+\"$3\"} ${4+\"$4\"}; }", "mysqldump() { command mysqldump \"$base\" 2> /dev/null; }", "command mysql -e \"CREATE DATABASE $base\"", "trap 'command mysql -e \"DROP DATABASE $base\"' EXIT", "mysql boutique -e \"CREATE TABLE lettre (id INT); INSERT INTO lettre WITH RECURSIVE n AS (SELECT 1 AS i UNION ALL SELECT i + 1 FROM n WHERE i < 37) SELECT i FROM n\"", "@"], sortie: "37" },
      indices: [
        "La sauvegarde a été faite à la première ligne. Combien de lettres, à ce moment-là ?",
        "La suivante est arrivée trop tard pour y être.",
        "Et l'on remet tout comme c'était au moment de la sauvegarde."
      ],
      reussite: "Trente-sept. Elle s'arrête au jour où on l'a faite : c'est pourquoi l'on en fait une chaque jour. Et tant qu'on ne l'a pas relue, ce n'est pas une sauvegarde. C'est un espoir.",
      trouve: "Une sauvegarde s'arrête au moment où on la fait. Et elle ne vaut que si on l'a restaurée."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La location est signée. Client 12, parapluie 1. On le note au journal, sur la sortie qui lui est réservée. Des numéros, et pas un mot de plus.",
      demande: "En une ligne, avec <code>uid</code> et <code>pepin</code>, écris sur <code>stderr</code> : [INFO] location creee user=12 parapluie=1, puis va à la ligne.",
      montre: ["void noter(int uid, int pepin) {", "    @", "}"],
      reponses: ["fprintf(stderr, \"[INFO] location creee user=%d parapluie=%d\\n\", uid, pepin);"],
      faux: [
        { t: "printf(\"[INFO] location creee user=%d parapluie=%d\\n\", uid, pepin);", non: "Les clients vont le lire à l'écran, entre deux arrosoirs. Le journal a sa propre sortie." },
        { t: "fprintf(stderr, \"[INFO] location creee user=12 parapluie=1\\n\");", non: "C'est juste aujourd'hui. Demain, le client 13 s'appellera 12 aussi." },
        { t: "fprintf(stderr, \"[INFO] location creee user=%d parapluie=%d\\n\", pepin, uid);", non: "Tu as échangé les deux : c'est le parapluie qui loue un monsieur." },
        { t: "fprintf(stderr, \"[INFO] location creee user=%d parapluie=%d\", uid, pepin);", non: "Sans passage à la ligne, la suite se collera derrière." }
      ],
      preuve: { lang: "c", dans: ["#include <stdio.h>", "@", "int main(void) {", "    if (!freopen(\"journal.txt\", \"w\", stderr)) return 1;", "    noter(12, 1); noter(13, 4); fputs(\"fin\\n\", stderr); fflush(stderr); fflush(stdout);", "    char l[200]; FILE *f = fopen(\"journal.txt\", \"r\");", "    while (f && fgets(l, sizeof l, f)) printf(\"au journal : %s\", l);", "    if (f) fclose(f);", "}"], sortie: "au journal : [INFO] location creee user=12 parapluie=1\nau journal : [INFO] location creee user=13 parapluie=4\nau journal : fin" },
      indices: [
        "<code>fprintf</code> : d'abord où écrire, ensuite quoi.",
        "Deux trous <code>%d</code>, puis les deux variables, dans le même ordre.",
        "Et la fin de la ligne, avant de refermer les guillemets."
      ],
      reussite: "« C'est tout ? » dit M. Giboulée. C'est tout. Il signe, d'une main qui tremble un peu. À la case « jours », il hésite. Il relit ce qui est écrit au crayon. « Oui, dit-il. C'est exactement ça. »"
    }
  ],
  fin: "Derrière sa jambe, il y a quelqu'un. Rouge, minuscule, avec une flamme au bout de la queue, grosse comme une allumette. « C'est Flammèche. Elle ne supporte pas l'eau. Elle n'est pas sortie depuis trois ans. Je voudrais lui montrer la mer. » Tison ouvre le Grand-Pépin. Il tient, droit, des huit côtés. « Viens », dit-il.",
  acquis: "Tu sais écrire un journal utile, y taire ce qui est privé, et relire une sauvegarde.",
  suite: "Ils marchent sur la jetée, serrés tous les deux sous le même parapluie. Maître Beaufixe ne bouge pas. Il a tendu la main, et il regarde la pluie tomber dedans. Il ne dit pas que c'est la pression. « Cette pluie, dit-il enfin. C'est la mienne. »"
};

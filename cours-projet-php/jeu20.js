/* Leçon 20 — « Chut, elle dort », épisode 20 : installer sans les outils d'essai, APP_DEBUG, l'ordre de la mise en ligne, migrate --force.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Chut, elle dort",
  titre: "Par politesse",
  decor: "chut-confidence",
  decorFin: "chut-horizon",
  avant: "Elle ne dort pas. Elle n'a jamais dormi. Et tu es la seule personne à le savoir.",
  debut: "Elle s'appelle Baliverne. Elle parle en soufflant à peine. « Il y a trois cents ans, j'ai parlé quarante jours de suite. J'avais tant à dire. Ils n'en pouvaient plus. Ils ont demandé, très gentiment, si je n'avais pas un peu sommeil. J'ai fermé les yeux, pour être polie. Et là, quelqu'un m'a lu une histoire. »",
  but: "Mettre le comptoir en ligne, la veille du grand jour. Et garder un secret.",
  etapes: [
    {
      type: "toucher",
      recit: "« À <em>moi</em>. C'était toujours moi qui les racontais. » Alors elle n'a plus rouvert les yeux. Au comptoir, Tic prépare la mise en ligne. Les trompettes en carton, le balai, la ville en papier : tout ça reste à l'atelier.",
      demande: "Quelle commande installe le comptoir, sans les outils d'essai ?",
      choix: [
        { t: "<code>composer install</code>", non: "Il emballe tout, trompettes en carton comprises. En vitrine, elles prendraient la poussière." },
        { t: "<code>composer install --no-dev --optimize-autoloader</code>", oui: true },
        { t: "<code>composer update</code>", non: "Il va chercher des versions toutes neuves, que personne n'a essayées. La veille du grand jour." }
      ],
      indices: [
        "On <em>installe</em> ce qui a été essayé, rien de plus neuf.",
        "Les outils d'essai, c'est pour le développement : <code>dev</code>.",
        "Et l'on dit non à ceux-là."
      ],
      reussite: "« Trois cents ans ? — On fait semblant un soir, dit-elle. Et puis l'histoire a une suite. » Elle a une voix de pain chaud. Elle fait très attention.",
      trouve: "<code>--no-dev</code> : en production, on laisse à l'atelier les outils de développement."
    },
    {
      type: "toucher", code: true,
      recit: "En ligne, une erreur ne doit pas raconter sur la place tout ce qu'elle sait : le code, les requêtes, parfois les secrets. « Ah, dit Baliverne. Comme moi, quoi. »",
      demande: "Touche la ligne qui parlerait trop.",
      montre: ["# .env", "APP_ENV=production", "APP_DEBUG=true", "APP_LOCALE=fr"],
      choix: [
        { t: "APP_ENV=production", non: "Elle dit seulement où l'on est : sur la vraie place, avec de vraies gens." },
        { t: "APP_DEBUG=true", oui: true },
        { t: "APP_LOCALE=fr", non: "La langue de la maison. Elle ne raconte rien à personne." }
      ],
      preuve: { lang: "laravel", corrige: "APP_DEBUG=false", dans: ["// routes/web.php", "Route::get('/louer', function () { throw new Exception('Le puits est à sec depuis minuit'); });", "@", "// console", "echo str_contains(page('GET /louer'), 'à sec') ? 'toute la place est au courant' : 'une page discrète';"], sortie: "une page discrète" },
      indices: [
        "Laquelle sert à chercher les bugs, à l'atelier ?",
        "Elle montre les détails de chaque erreur à qui passe.",
        "En production, elle doit dire <code>false</code>."
      ],
      reussite: "« Vous ne leur direz rien ? » Elle se recroqueville. Trois rues se décalent. « Ils arrêteraient. Plus d'histoires. Plus de <em>bonne nuit, Madame</em>. On ne dit pas bonne nuit à quelqu'un qui ne dort pas. »",
      trouve: "<code>APP_DEBUG=false</code> en production, toujours : l'erreur va au journal, pas au visiteur."
    },
    {
      type: "ordonner",
      recit: "« Et la plaque ? N'en verra pas la fin ? — De mes <em>histoires</em>, dit-elle. C'était pour rire. » Tic attend tes ordres. Attention : une fois la boutique installée sans ses outils d'essai, on ne peut plus rien essayer.",
      demande: "Range les trois gestes de la mise en ligne.",
      morceaux: ["Lancer tous les tests, une dernière fois", "Installer, sans les outils d'essai", "Appliquer les migrations, avec Laravel installé"],
      indices: [
        "Pour essayer, il faut encore les outils.",
        "Pour migrer, il faut que Laravel soit là.",
        "L'atelier d'abord, la vitrine ensuite, la cave à la fin."
      ],
      reussite: "« Ils ont mis du feutre partout, dit-elle. Ils m'ont cousu un édredon. Trois mille carrés. » Elle renifle. Un volet s'envole. « Alors, quand il y a un bruit, je ronfle. Pour les <em>rassurer</em>. »",
      trouve: "On teste, <em>puis</em> on installe sans les outils, puis on migre. Rien de rouge ne part en ligne."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Les rayons, maintenant, sur la vraie base. En production, Artisan s'inquiète : il demande si l'on est bien sûr, et il attend. À quatre heures du matin, personne ne viendra lui répondre.",
      demande: "Applique les migrations, sans qu'il pose la question.",
      montre: ["# sur le serveur, dans le dossier du comptoir", "@"],
      reponses: ["php artisan migrate --force"],
      faux: [
        { t: "php artisan migrate", non: "« Êtes-vous sûr ? » demande-t-il à la nuit. La nuit ne répond pas, et il range tout." },
        { t: "php artisan migrate:fresh --force", non: "Il ne demande rien, en effet. Il efface <em>tout</em> d'abord. Trois cents ans de registre." },
        { t: "php artisan migrate --no-dev", non: "Cette option-là, c'est pour Composer. Artisan ne la connaît pas." },
        { t: "php artisan db:seed --force", non: "Ça sème des données d'essai, dans la vraie boutique. Les rayons, eux, ne sont toujours pas là." }
      ],
      preuve: { lang: "bash", dans: ["composer create-project laravel/laravel comptoir; cd comptoir; sed -i 's/APP_ENV=local/APP_ENV=production/' .env", "php artisan migrate --force > /dev/null", "base() { command php -r 'echo (new PDO(\"sqlite:database/database.sqlite\"))->query($argv[1])->fetchColumn();' \"$1\"; }", "base \"INSERT INTO users (name, email, password) VALUES ('Duvet', 'd@chut', 'x')\"", "echo '<?php use Illuminate\\Support\\Facades\\Schema; return new class extends Illuminate\\Database\\Migrations\\Migration { function up() { Schema::create(\"silences\", fn ($t) => $t->id()); } };' > database/migrations/2027_07_20_000000_silences.php", "{", "@", "} > /dev/null 2>&1 < /dev/null || true", "echo \"$(base \"SELECT COUNT(*) FROM sqlite_master WHERE name = 'silences'\") rayon posé, $(base 'SELECT COUNT(*) FROM users') habitant au registre\""], sortie: "1 rayon posé, 1 habitant au registre" },
      indices: [
        "La même commande qu'au tout début, avec un mot de plus.",
        "Une option, deux tirets devant.",
        "« Forcer », presque pareil en anglais."
      ],
      reussite: "C'est en ligne. Et tu as promis. Elle remonte l'édredon jusqu'au menton, du bout d'une griffe, comme toutes les nuits. « Merci, dit-elle. C'était agréable, de parler. »"
    }
  ],
  fin: "« Demain, dis-tu, il y aura trois cents trompettes, et plus une goutte de silence. Comment ferez-vous ? — Je dormirai, répond Baliverne, très digne. <em>Très fort.</em> » Puis, tout bas : « Dites. Votre petit dragon. La magicienne, elle lui répond <em>quoi</em> ? »",
  acquis: "Tu sais installer, régler, migrer, et mettre une vraie boutique en ligne.",
  suite: "Tu ne sais pas. Personne ne sait : on ne l'a jamais laissé finir. À l'horizon, quelque chose brille. Trois cents quelque chose. Le puits est à sec, le comptoir est ouvert, et tu as promis de te taire. À Chut, d'habitude, c'est facile."
};

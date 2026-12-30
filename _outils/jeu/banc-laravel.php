<?php
/* Joue les programmes Laravel des jeux, chacun dans un projet neuf, avec une vraie base SQLite. Argument : un vrai projet Laravel, avec son dossier vendor.
   Reçoit, en JSON, [[texte, entrée, options], …]. Rend, en JSON, { sortie, arret } : arret est l'erreur, « sans fin », ou rien.
   Une ligne « // routes/web.php » ouvre un fichier du projet (de même « {{-- resources/views/x.blade.php --}} » et « # .env ») ; « // console » referme : ce qui n'est
   dans aucun fichier est joué à la fin, tables créées. Les « use » habituels et l'espace de noms sont mis tout seuls ; une migration peut se réduire à ses Schema::create, un contrôleur, un modèle ou un test à ses méthodes.
   Ce programme-là dispose de visiter("GET /messages", "POST /messages auteur=Tison&contenu=Oui", "ACTUALISER"), qui affiche ce que reçoit un vrai navigateur : le code
   s'il n'est pas 200, « → /messages » pour une redirection, et la page ; lire(…) n'en garde que le texte, page(…) la rend sans rien écrire. Un corps qui s'ouvre par { est du JSON. comme($user) entre sous ce nom.
   ensemble(fn () => …, fn () => …) joue les deux à la même seconde, chacun dans son processus. dire($requete) écrit son SQL, valeurs comprises ; ordres(fn () => …) rend la liste de ceux qu'elle envoie. essayer("le vrai") joue les tests, et dit « le vrai : vert ». */
use Illuminate\Contracts\Console\Kernel as Console;
use Illuminate\Contracts\Http\Kernel as Http;
use Illuminate\Http\Request;
use Illuminate\Support\Env;

const HABITUELS = ['Closure', 'Exception', 'Carbon\Carbon', 'Symfony\Component\HttpFoundation\Response', 'Symfony\Component\HttpKernel\Exception\HttpException', 'Tests\TestCase', 'App\Models\User', 'App\Http\Controllers\Controller',
    'Illuminate\Http\{Request,JsonResponse,RedirectResponse,Resources\Json\JsonResource}', 'Illuminate\Foundation\Http\FormRequest', 'Illuminate\Support\{Collection,ServiceProvider,Str}', 'Illuminate\Database\Seeder', 'Illuminate\Database\Schema\Blueprint', 'Illuminate\Database\Migrations\Migration',
    'Illuminate\Support\Facades\{Artisan,Auth,Cache,Config,DB,Gate,Hash,Log,Route,Schema,Session,Validator}', 'Illuminate\Foundation\Testing\RefreshDatabase',
    'Illuminate\Database\Eloquent\{Builder,Model,ModelNotFoundException,SoftDeletes,Casts\Attribute,Factories\Factory,Factories\HasFactory,Relations\BelongsTo,Relations\BelongsToMany,Relations\HasMany,Relations\HasOne,Relations\Pivot}'];
const CLASSES = ['App\\' => 'app', 'Database\\Factories\\' => 'database/factories', 'Database\\Seeders\\' => 'database/seeders', 'Tests\\' => 'tests'];
const REGLAGES = "APP_NAME=Laravel\nAPP_ENV=local\nAPP_KEY=base64:YWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWE=\nAPP_DEBUG=true\nAPP_URL=http://localhost\nBCRYPT_ROUNDS=4\nLOG_CHANNEL=single\nDB_CONNECTION=sqlite\nSESSION_DRIVER=file\nCACHE_STORE=file\nQUEUE_CONNECTION=sync\nMAIL_MAILER=log\n";

$projet = realpath($argv[1] ?? '');
if (!$projet || !is_file("$projet/vendor/autoload.php") || !function_exists('pcntl_fork')) exit(3);
error_reporting(E_ALL & ~E_DEPRECATED);
define('VIERGES', [$_ENV, $_SERVER]);
$chargeur = require "$projet/vendor/autoload.php";
if (isset($argv[2])) { neuf($argv[2]); exit; }

function ranger(string $texte): array
{
    $fichiers = ['' => '']; $ou = '';
    foreach (explode("\n", $texte) as $l) {
        if (preg_match('~^(?://|#|\{\{--) (console|\.env|[\w./-]*\w\.\w+)(?: --\}\})?$~', $l, $m)) { $ou = $m[1] === 'console' ? '' : $m[1]; $fichiers[$ou] ??= ''; } else $fichiers[$ou] .= "$l\n";
    }
    return $fichiers;
}

/* Ce qu'un épisode ne montre pas : <?php, l'espace de noms d'après le dossier, et les « use » qui manquent. */
function vetir(string $f, string $texte, array $siens): string
{
    if (!str_ends_with($f, '.php') || str_ends_with($f, '.blade.php') || str_starts_with($texte, '<?php')) return $texte;
    if (str_starts_with($f, 'database/migrations/') && !str_contains($texte, 'extends Migration')) $texte = "return new class extends Migration {\n" . (str_contains($texte, 'function up') ? $texte : "public function up(): void {\n$texte}") . "\n};";
    foreach (['app/Http/Controllers/' => ' extends Controller', 'app/Models/' => ' extends Model', 'app/Http/Middleware/' => '', 'app/Http/Requests/' => ' extends FormRequest', 'app/Http/Resources/' => ' extends JsonResource', 'app/Policies/' => '', 'app/Services/' => '', 'tests/Feature/' => ' extends TestCase'] as $d => $herite)        // des méthodes toutes seules : voici leur classe
        if (str_starts_with($f, $d) && !preg_match('~^\s*class ~m', $texte)) $texte = 'class ' . basename($f, '.php') . "$herite\n{\n$texte}\n";
    $espace = preg_match('~^(app|database/(factories|seeders)|tests)/~', $f) && !preg_match('~^namespace ~m', $texte) ? strtr(ucwords(dirname($f), '/'), '/', '\\') : '';
    preg_match_all('~^\s*use\s+[\w\\\\]+?(\w+)\s*;|\bas (\w+);|^\s*(?:final |abstract )*(?:class|interface|trait|enum)\s+(\w+)~m', $texte, $pris);
    $uses = '';
    foreach ([...HABITUELS, ...$siens] as $u)
        foreach (preg_match('~(.*)\{(.*)\}~', $u, $m) ? array_map(fn ($x) => $m[1] . $x, explode(',', $m[2])) : [$u] as $classe)
            if (!in_array($nom = class_basename($classe), array_merge(...$pris)) && ($espace || str_contains($classe, '\\')) && $classe !== "$espace\\$nom") { $uses .= " use $classe;"; $pris[0][] = $nom; }
    if (str_contains($texte, 'extends Authenticatable') && !str_contains($texte, 'as Authenticatable;')) $uses .= ' use Illuminate\Foundation\Auth\User as Authenticatable;';        // le nom que Laravel lui donne
    return '<?php ' . ($espace ? "namespace $espace;" : '') . $uses . "\n" . $texte;
}

function poser(string $f, string $texte): void { if (!is_dir(dirname($f))) mkdir(dirname($f), 0777, true); file_put_contents($f, $texte); }

/* Où ce projet-ci range les classes que composer va chercher, les yeux fermés, dans le projet partagé (User, AppServiceProvider…). */
function siennes(string $ici): array
{
    global $chargeur; $l = [];
    foreach (array_keys($chargeur->getClassMap()) as $c) foreach (CLASSES as $e => $d) if (str_starts_with($c, $e)) $l[$c] = "$ici/$d/" . strtr(substr($c, strlen($e)), '\\', '/') . '.php';
    return $l;
}

/* Le dossier vendor est partagé, mais il charge les classes de ce projet-ci. */
function meubler(string $ici): void
{
    global $projet;
    poser("$ici/vendor/autoload.php", '<?php $c = require ' . var_export("$projet/vendor/autoload.php", true) . '; foreach (' . var_export(CLASSES, true) . ' as $e => $d) $c->setPsr4($e, dirname(__DIR__) . "/$d"); $c->addClassMap(array_filter(' . var_export(siennes($ici), true) . ', "is_file")); $_ENV["APP_BASE_PATH"] ??= dirname(__DIR__); return $c;');
    foreach (glob("$projet/vendor/*", GLOB_ONLYDIR) as $d) symlink($d, "$ici/vendor/" . basename($d));
    touch("$ici/database/database.sqlite");
}

/* Ce que ferait « composer create-project laravel/laravel dossier », avec ce qu'il a déjà téléchargé. */
function neuf(string $ici): void
{
    global $projet;
    if (is_dir($ici)) { fwrite(STDERR, "Project directory \"$ici\" is not empty."); exit(1); }
    mkdir($ici);
    foreach (array_diff(scandir($projet), ['.', '..', 'vendor', '.env']) as $f) exec('cp -r ' . escapeshellarg("$projet/$f") . ' ' . escapeshellarg($ici));
    meubler(realpath($ici)); poser("$ici/.env", REGLAGES);
}

function monter(string $ici, array $fichiers): void
{
    global $projet, $chargeur;
    foreach (['bootstrap/cache', 'resources/views', 'storage/logs', 'storage/framework/sessions', 'storage/framework/views', 'storage/framework/cache/data', 'tests/Unit', 'tests/Feature'] as $d) mkdir("$ici/$d", 0777, true);
    foreach (['app/Http/Controllers/Controller.php', 'app/Models/User.php', 'app/Providers/AppServiceProvider.php', 'bootstrap/app.php', 'bootstrap/providers.php', 'database/factories/UserFactory.php', 'routes/console.php', 'tests/TestCase.php', 'phpunit.xml', 'composer.json', 'artisan',
        ...(preg_grep('~create_users~', array_keys($fichiers)) ? [] : ['database/migrations/0001_01_01_000000_create_users_table.php'])] as $f) poser("$ici/$f", file_get_contents("$projet/$f"));
    meubler($ici);
    if (isset($fichiers['routes/api.php'])) poser("$ici/bootstrap/app.php", str_replace("commands:", "api: __DIR__.'/../routes/api.php', commands:", file_get_contents("$projet/bootstrap/app.php")));
    $siens = array_map(fn ($f) => 'App' . strtr(substr($f, 3, -4), '/', '\\'), array_values(preg_grep('~^app/.*\.php$~', array_keys($fichiers))));
    foreach ($fichiers + ['routes/web.php' => ''] as $f => $texte) if ($f !== '') poser("$ici/$f", $f === '.env' ? REGLAGES . $texte : vetir($f, $texte, $siens));
    if (!isset($fichiers['.env'])) poser("$ici/.env", REGLAGES);
    poser("$ici/jeu.php", vetir('jeu.php', $fichiers[''], $siens));
    foreach (CLASSES as $e => $d) $chargeur->setPsr4($e, "$ici/$d");
    $chargeur->addClassMap(array_filter(siennes($ici), 'is_file'));
}

/* « // mysql », seul sur sa ligne : le vrai MySQL, dans une base à soi. MYSQL_MDP : le mot de passe de root, sur cette machine ; ou MYSQL_PRISE, le chemin de sa prise. */
function mysql(): ?PDO
{
    [$mdp, $prise] = [getenv('MYSQL_MDP'), getenv('MYSQL_PRISE')];
    try { return $mdp === false && !$prise ? null : new PDO('mysql:' . ($prise ? "unix_socket=$prise" : 'host=127.0.0.1'), 'root', $mdp ?: ''); } catch (PDOException) { return null; }
}
function sous_mysql(string $base): string { return "DB_CONNECTION=mysql\nDB_HOST=127.0.0.1\nDB_SOCKET=" . getenv('MYSQL_PRISE') . "\nDB_DATABASE=$base\nDB_USERNAME=root\nDB_PASSWORD=" . getenv('MYSQL_MDP') . "\n"; }

/* Un projet qui vient de s'ouvrir, comme à chaque requête : rien ne reste de la précédente, sauf ce qui est écrit sur le disque. */
function ouvrir(string $ici, bool $console)
{
    [$_ENV, $_SERVER] = VIERGES;
    $_ENV['APP_BASE_PATH'] = $ici;
    $_ENV['APP_RUNNING_IN_CONSOLE'] = $console ? 'true' : 'false';
    Env::disablePutenv();
    \Illuminate\Support\Facades\Facade::clearResolvedInstances();
    return require "$ici/bootstrap/app.php";
}

class Visiteur
{
    public static array $moi = ['cookies' => [], 'jeton' => null, 'derniere' => null, 'qui' => null];

    static function demander(string $geste, string $adresse, string $corps = ''): array
    {
        $m = &self::$moi; $json = str_starts_with($corps, '{') || str_starts_with($adresse, '/api/'); $champs = [];
        if (!$json) parse_str($corps, $champs);
        if ($geste !== 'GET' && !$json && $m['jeton']) $champs += ['_token' => $m['jeton']];
        $app = ouvrir(getcwd(), false);
        $q = Request::create("http://localhost$adresse", $geste, $json ? [] : $champs, $m['cookies'], [], $json ? ['HTTP_ACCEPT' => 'application/json', 'CONTENT_TYPE' => 'application/json'] : [], $json ? $corps : null);
        $noyau = $app->make(Http::class);
        if ($m['qui']) { $app->instance('request', $q); $noyau->bootstrap(); $app['auth']->guard()->setUser($m['qui']); }
        $r = $noyau->handle($q); $noyau->terminate($q, $r);
        foreach ($r->headers->getCookies() as $c) $m['cookies'][$c->getName()] = $c->getValue();
        $page = (string) $r->getContent();
        if (preg_match('~name="_token" value="(\w+)"~', $page, $vu)) $m['jeton'] = $vu[1];
        elseif ($m['jeton'] && $q->hasSession() && $q->session()->token() !== $m['jeton']) $m['jeton'] = null;           // on vient d'entrer, ou de sortir : le vieux jeton ne vaut plus rien
        return [$r->getStatusCode(), $r, $page];
    }

    static function visiter(bool $texte, string ...$demandes): void
    {
        $m = &self::$moi;
        foreach ($demandes as $d) {
            if ($d !== 'ACTUALISER') $m['derniere'] = explode(' ', $d, 3);
            [$geste, $adresse] = $m['derniere']; $corps = $m['derniere'][2] ?? '';
            if ($geste !== 'GET' && !$m['jeton'] && !str_starts_with($corps, '{') && !str_starts_with($adresse, '/api/')) self::demander('GET', $adresse);       // le formulaire, avant de l'envoyer
            [$code, $r, $page] = self::demander($geste, $adresse, $corps);
            if ($code >= 300 && $code < 400) { $ou = str_replace('http://localhost', '', $r->headers->get('Location')) ?: '/'; $m['derniere'] = ['GET', $ou]; echo "→ $ou\n"; continue; }
            if (is_array($j = json_decode($page, true))) $page = json_encode(isset($j['exception']) ? array_intersect_key($j, ['message' => 1, 'errors' => 1]) : $j, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
            $page = implode("\n", array_filter(array_map('trim', explode("\n", preg_replace('~<input type="hidden" name="_token"[^>]*>~', '', $page))), 'strlen'));
            if ($code === 500 && $e = $r->exception ?? null) { while ($e instanceof \Illuminate\View\ViewException && $e->getPrevious()) $e = $e->getPrevious(); $page = $e->getMessage(); }
            if ($texte) $page = trim(preg_replace('~\s+~u', ' ', html_entity_decode(preg_replace('~<[^>]*>~', ' ', $page), ENT_QUOTES)));
            echo implode(' ', array_filter([$code === 200 ? '' : $code, $code >= 400 && stripos($page, '<!doctype') === 0 ? '' : $page], 'strlen')), "\n";
        }
    }
}
function visiter(string ...$d): void { Visiteur::visiter(false, ...$d); }
function lire(string ...$d): void { Visiteur::visiter(true, ...$d); }
function page(string $d): string { return Visiteur::demander(...explode(' ', $d, 3))[2]; }
function comme($user): void { Visiteur::$moi['qui'] = $user; }
function dire($requete): void { echo str_replace('"', '', $requete->toRawSql()), "\n"; }
function ordres(Closure $f): array { $l = []; app('db')->listen(function ($q) use (&$l) { $l[] = str_replace('"', '', $q->toRawSql()); }); $f(); return $l; }
function essayer(string $nom, bool $mysql = false): void              // true : les mêmes essais, mais dans une base MySQL toute neuve
{
    if ($mysql) { $base = 'jeu_essai_' . getmypid(); mysql()->exec("CREATE DATABASE $base"); }
    exec(($mysql ? 'env ' . strtr(trim(sous_mysql($base)), "\n", ' ') . ' ' : '') . 'php -d xdebug.mode=off vendor/bin/phpunit --colors=never --no-progress --do-not-cache-result 2>&1', $dit, $code);
    if ($mysql) mysql()->exec("DROP DATABASE $base");
    echo "$nom : ", preg_grep('~No tests executed~', $dit) ? 'aucun test trouvé' : ($code ? 'rouge' : 'vert'), "\n";
}

/* Deux gens, à la même seconde : chacun son processus et sa connexion, et l'on traîne un peu après chaque lecture. */
function ensemble(Closure ...$gens): void
{
    $app = app(); $app['db']->purge();
    foreach ($gens as $f) if (!pcntl_fork()) { $GLOBALS['fin'] = null; ob_start(); $app['db']->listen(fn ($q) => str_starts_with($q->sql, 'select') && usleep(250000)); try { $f(); } catch (Throwable) { } posix_kill(getmypid(), SIGKILL); }
    while (pcntl_wait($s) > 0);
}

function jouer(array $travail, string $ici): void
{
    global $fin; $arret = ''; $base = preg_match('~^// mysql$~m', $travail[0]) ? 'jeu_' . getmypid() : '';
    if ($base && !($m = mysql())) { file_put_contents("$ici.json", 'null'); return; }                                // pas de MySQL ici
    if ($base) $m->exec("CREATE DATABASE $base");
    $fin = function () use (&$arret, $ici, $base) {                 // même après un exit, un dd(), ou une erreur que rien n'attrape
        $e = error_get_last(); while (ob_get_level() > 1) ob_end_flush();
        if (!$arret && $e && $e['type'] & (E_ERROR | E_PARSE | E_COMPILE_ERROR | E_CORE_ERROR)) $arret = strtok($e['message'], "\n");
        file_put_contents("$ici.json", json_encode(['sortie' => ob_get_clean(), 'arret' => $arret], JSON_INVALID_UTF8_SUBSTITUTE));
        if ($base) mysql()->exec("DROP DATABASE $base");
    };
    pcntl_async_signals(true); pcntl_signal(SIGALRM, fn () => throw new Error('sans fin')); pcntl_alarm(5);
    ob_start();
    try {
        mkdir($ici); chdir($ici);
        $f = ranger($travail[0]); if ($base) $f['.env'] = ($f['.env'] ?? '') . sous_mysql($base);
        monter($ici, $f);
        ouvrir($ici, true)->make(Console::class)->call('migrate', ['--force' => true]);
        (static function () { require 'jeu.php'; })();
    } catch (Throwable $e) {
        while ($e->getMessage() !== 'sans fin' && $e instanceof \Illuminate\View\ViewException && $e->getPrevious()) $e = $e->getPrevious();
        $arret = $e->getMessage() === 'sans fin' ? 'sans fin' : class_basename($e) . ' : ' . strtok($e->getMessage(), "\n");
    }
}

$tout = sys_get_temp_dir() . '/banc-laravel-' . getmypid(); mkdir($tout);
/* Posé avant tout le monde : Laravel, à la fermeture, écrirait lui aussi l'erreur, au milieu de notre réponse. */
$fin = null; register_shutdown_function(function () { global $fin; if ($fin) { $fin(); exit; } });
/* Un premier projet, pour rien : les classes de Laravel se chargent une seule fois, et les autres en profitent. Mais ni User, ni AppServiceProvider : un épisode peut écrire les siens. */
mkdir("$tout/_"); chdir("$tout/_");
monter("$tout/_", ['bootstrap/providers.php' => '<?php return [];', 'routes/web.php' => "Route::get('/', fn () => view('a', ['x' => (new class extends \Illuminate\Foundation\Auth\User { protected \$table = 'users'; })->count()]));", 'resources/views/a.blade.php' => '@if ($x) oui @endif {{ $x }}', '' => '']);
ob_start(); ouvrir("$tout/_", true)->make(Console::class)->call('migrate', ['--force' => true]); visiter('GET /', 'POST /'); ob_end_clean();
app('db')->purge(); Visiteur::$moi = ['cookies' => [], 'jeton' => null, 'derniere' => null, 'qui' => null]; restore_error_handler(); restore_exception_handler();

$travaux = json_decode(stream_get_contents(STDIN), true); $places = (int) (@shell_exec('nproc') ?: 2) + 1; $la = 0;
foreach ($travaux as $i => $t) {
    if ($la === $places) { pcntl_wait($s); $la--; }
    if (!pcntl_fork()) { jouer($t, "$tout/$i"); exit; }
    $la++;
}
while (pcntl_wait($s) > 0);
echo json_encode(array_map(fn ($i) => json_decode(@file_get_contents("$tout/$i.json") ?: '{"sortie":"","arret":"le programme a disparu"}', true), array_keys($travaux)));
exec('rm -rf ' . escapeshellarg($tout));

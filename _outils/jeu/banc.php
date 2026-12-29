<?php
/* Lance les programmes PHP des jeux, chacun dans son processus et dans un dossier vide, quatre à la fois.
   Reçoit, en JSON, [[texte, entrée, requêtes], …]. Rend, en JSON, { ligne, erreur } quand PHP refuse de lire le programme,
   sinon { sortie, arret } : arret est ce qui l'a fait tomber, « sans fin », ou rien.
   requêtes : ["GET ?plat=soupe", "POST nom=Ana&age=12"]. La page est alors servie pour de vrai, et le visiteur garde ses cookies. */

const REGLAGES = ["display_errors=1", "error_reporting=-1", "html_errors=0", "log_errors=0", "xdebug.mode=off", "max_execution_time=2",
    "date.timezone=Europe/Paris", "session.save_path=.", "expose_php=0", "fatal_error_backtraces=0"];     // PHP 8.5 ajoute sinon « Stack trace » après l'erreur

/* PHPUnit ne vient pas avec PHP. Une classe qui « extends TestCase » reçoit ce qu'il en faut ici, avec ses messages. */
const PHPUNIT = <<<'FIN'
<?php
namespace PHPUnit\Framework;
class ExpectationFailedException extends \Exception {}
abstract class TestCase {
    public $attendue = null;
    private static function dire($x) { return is_object($x) ? "an object" : (is_array($x) ? "an array" : var_export($x, true)); }
    private function verifier($ok, $message) { if (!$ok) throw new ExpectationFailedException("Failed asserting that $message."); }
    public function assertEquals($attendu, $obtenu) { $this->verifier($attendu == $obtenu, self::dire($obtenu) . " matches expected " . self::dire($attendu)); }
    public function assertSame($attendu, $obtenu) { $this->verifier($attendu === $obtenu, self::dire($obtenu) . " is identical to " . self::dire($attendu)); }
    public function assertTrue($b) { $this->verifier($b === true, self::dire($b) . " is true"); }
    public function assertFalse($b) { $this->verifier($b === false, self::dire($b) . " is false"); }
    public function assertNull($x) { $this->verifier($x === null, self::dire($x) . " is null"); }
    public function assertCount($n, $t) { $this->verifier(count($t) === $n, "actual size " . count($t) . " matches expected size $n"); }
    public function assertContains($x, $t) { $this->verifier(in_array($x, $t, true), "an array contains " . self::dire($x)); }
    public function expectException($classe) { $this->attendue = $classe; }
}
register_shutdown_function(function () {
    $verts = 0;
    foreach (get_declared_classes() as $classe) if (is_subclass_of($classe, TestCase::class)) foreach (get_class_methods($classe) as $m) if (str_starts_with($m, "test")) {
        $essai = new $classe(); $souci = null;
        try { $essai->$m(); if ($essai->attendue) $souci = "Failed asserting that exception of type \"$essai->attendue\" is thrown."; }
        catch (\Throwable $t) { if (!$essai->attendue || !($t instanceof $essai->attendue)) $souci = ($t instanceof ExpectationFailedException ? "" : get_class($t) . ": ") . $t->getMessage(); }
        if ($souci) echo "rouge : $m : $souci\n"; else $verts++;
    }
    echo $verts . ($verts > 1 ? " tests verts" : " test vert") . "\n";
});
FIN;

$travaux = json_decode(stream_get_contents(STDIN), true);
$ici = getcwd();
file_put_contents("$ici/phpunit.php", PHPUNIT);
$rendus = $lances = [];

function ouvrir($suite, $dossier) {
    $commande = [PHP_BINARY];
    foreach (REGLAGES as $r) array_push($commande, "-d", $r);
    return proc_open(array_merge($commande, $suite), [["file", "$dossier/.entree", "r"], ["file", "$dossier/.sortie", "w"], ["file", "$dossier/.bruit", "w"]], $tuyaux, $dossier);
}
/* Une page servie : chaque requête, ce qu'elle rend, et où elle envoie. */
function servir($requetes, $port) {
    $dit = []; $cookies = [];
    foreach ($requetes as $r) {
        [$verbe, $reste] = explode(" ", $r . " ", 2);
        $reste = trim($reste); $url = "http://127.0.0.1:$port/page.php" . ($verbe === "GET" ? $reste : ""); $json = str_starts_with($reste, "{") || str_starts_with($reste, "[");
        $entetes = $cookies ? ["Cookie: " . implode("; ", array_map(fn($k, $v) => "$k=$v", array_keys($cookies), $cookies))] : [];
        if ($verbe !== "GET") $entetes[] = "Content-Type: " . ($json ? "application/json" : "application/x-www-form-urlencoded");
        for ($i = 0; $i < 100 && !($prise = @fsockopen("127.0.0.1", $port)); $i++) usleep(20000);
        if ($prise) fclose($prise);
        $corps = file_get_contents($url, false, stream_context_create(["http" => ["method" => $verbe, "header" => $entetes, "content" => $verbe === "GET" ? "" : $reste, "ignore_errors" => true, "follow_location" => 0, "timeout" => 5]]));
        $code = explode(" ", $http_response_header[0])[1]; $vers = "";
        foreach ($http_response_header as $h) {
            if (preg_match("/^Set-Cookie: ([^=]+)=([^;]*)/i", $h, $m)) { if ($m[2] === "deleted") unset($cookies[$m[1]]); else $cookies[$m[1]] = $m[2]; }
            if (preg_match("/^Location: (.*)/i", $h, $m)) $vers = "→ " . $m[1];
        }
        $dit[] = implode("\n", array_filter([$code === "200" || $vers ? "" : $code, rtrim($corps), $vers], fn($x) => $x !== ""));
    }
    return implode("\n", $dit);
}
function lire($texte, $dossier) {
    $dossiers = [realpath($dossier) . DIRECTORY_SEPARATOR, $dossier . "/"];
    $t = str_replace("\r", "", str_replace($dossiers, "", $texte));
    if (preg_match("/^\s*(?:Parse|Fatal) error: (?!Uncaught|Maximum)(.*) in page\.php on line (\d+)\s*$/s", $t, $m)) return ["ligne" => (int) $m[2], "erreur" => $m[1]];
    if (preg_match("/^(.*?)\nFatal error: (?:Uncaught )?(.*?)(?: in page\.php[: ].*)?$/s", $t, $m)) return ["sortie" => $m[1], "arret" => str_starts_with($m[2], "Maximum execution") ? "sans fin" : trim($m[2])];
    return ["sortie" => $t, "arret" => ""];
}
foreach (array_chunk($travaux, 4, true) as $lot) {
    foreach ($lot as $i => [$texte, $entree, $requetes]) {
        $dossier = "$ici/$i"; mkdir($dossier);
        file_put_contents("$dossier/page.php", str_contains($texte, "<?") ? $texte : "<?php " . $texte);
        file_put_contents("$dossier/.entree", $entree);
        $devant = preg_match('/\bPDO|\bmb_/', $texte) ? [] : ["-n"];                    // sans ses extensions, PHP démarre quatre fois plus vite
        if (str_contains($texte, 'PHPUnit\Framework')) array_push($devant, "-d", "auto_prepend_file=$ici/phpunit.php");
        $port = 18100 + $i % 400;
        $lances[$i] = [ouvrir($requetes ? array_merge($devant, ["-S", "127.0.0.1:$port", "-t", $dossier]) : array_merge($devant, ["page.php"]), $dossier), $dossier, $requetes, $port];
    }
    foreach ($lances as $i => [$p, $dossier, $requetes, $port]) {
        if ($requetes) { $texte = servir($requetes, $port); proc_terminate($p); proc_close($p); }
        else { while (proc_get_status($p)["running"]) usleep(2000); proc_close($p); $texte = file_get_contents("$dossier/.sortie", false, null, 0, 200000); }
        $rendus[$i] = lire($texte, $dossier);
    }
    $lances = [];
}
echo json_encode($rendus, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);

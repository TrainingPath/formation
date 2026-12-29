/* Le même banc que Banc.java, pour C# : une ligne par programme en entrée (source et clavier, en base64), une ligne en
   sortie (ligne fautive, message, ce qui s'affiche, ce qui a arrêté le programme). Les bibliothèques arrivent en arguments. */
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Runtime.Loader;
using System.Text;
using System.Threading;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;

/* Une boucle qui affiche sans fin s'arrête toute seule. */
class Bornee : StringWriter
{
    public override void Write(char c) { if (GetStringBuilder().Length > 20_000) throw new Exception("sans fin"); lock (this) base.Write(c); }
    public override void Write(string s) { foreach (char c in s ?? "") Write(c); }
    public override void WriteLine(string s) { Write(s); Write('\n'); }
    public override void WriteLine() { Write('\n'); }
}

static class Banc
{
    static string Lire(string s) => Encoding.UTF8.GetString(Convert.FromBase64String(s));
    static string Ecrire(string s) => Convert.ToBase64String(Encoding.UTF8.GetBytes(s));

    static string Essayer(MetadataReference[] bibliotheques, string texte, string clavier)
    {
        var essai = CSharpCompilation.Create("essai" + Guid.NewGuid().ToString("N"), new[] { CSharpSyntaxTree.ParseText(texte) }, bibliotheques, new CSharpCompilationOptions(OutputKind.ConsoleApplication));
        var octets = new MemoryStream();
        var faute = essai.Emit(octets).Diagnostics.Where(d => d.Severity == DiagnosticSeverity.Error).OrderBy(d => d.Location.SourceSpan.Start).FirstOrDefault();
        if (faute != null) return Math.Max(1, faute.Location.GetLineSpan().StartLinePosition.Line + 1) + " " + Ecrire(faute.Id + " " + faute.GetMessage(System.Globalization.CultureInfo.InvariantCulture)) + " ? ?";
        octets.Position = 0;
        var depart = new AssemblyLoadContext(null, true).LoadFromStream(octets).EntryPoint;
        TextWriter avant = Console.Out;
        var ecran = new Bornee();
        Console.SetOut(ecran);
        Console.SetIn(new StringReader(clavier));
        string fin = "sans fin";
        var fil = new Thread(() =>
        {
            try { depart.Invoke(null, depart.GetParameters().Length > 0 ? new object[] { new string[0] } : null); fin = ""; }
            catch (System.Reflection.TargetInvocationException e) { fin = e.InnerException.GetType().FullName + ": " + e.InnerException.Message; }
        }) { IsBackground = true };
        fil.Start();
        fil.Join(1500);
        Console.SetOut(avant);
        return "0 ? " + Ecrire(ecran.ToString()) + "? " + Ecrire(fin) + "?";
    }

    static void Main(string[] bibliotheques)
    {
        var liens = bibliotheques.Select(b => (MetadataReference)MetadataReference.CreateFromFile(b)).ToArray();
        for (string l; (l = Console.ReadLine()) != null;)
        {
            foreach (string reste in Directory.GetFiles(".")) File.Delete(reste);   // chacun part d'un dossier vide
            string[] p = l.Split(' ', 2);
            TextReader entree = Console.In;
            string rendu = Essayer(liens, Lire(p[0]), Lire(p[1]));
            Console.SetIn(entree);
            Console.WriteLine(rendu);
        }
        Environment.Exit(0);                                                   // même si un programme tourne encore
    }
}

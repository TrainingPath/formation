/* Compile et lance, dans une seule machine Java, tous les programmes que lui donnent _verify_jeu.js et _outils/java/vrai.js.
   Entrée : une ligne par programme, « source en base64 » puis « ce qu'on tape au clavier en base64 ».
   Une source en plusieurs fichiers commence chacun par \1Nom, à la ligne : le premier porte le main, et toutes les fautes sont dites.
   Sortie : une ligne par programme : la ligne fautive (0 si tout compile), puis en base64 le message du
   compilateur, ce qui s'affiche, et ce qui a arrêté le programme (une exception, ou « sans fin »). */
import java.io.*;
import java.lang.reflect.*;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.regex.*;
import javax.tools.*;

public class Banc {
    static final Base64.Encoder COUDRE = Base64.getEncoder();
    static String lire(String s) { return new String(Base64.getDecoder().decode(s), StandardCharsets.UTF_8); }
    static String ecrire(String s) { return COUDRE.encodeToString(s.getBytes(StandardCharsets.UTF_8)); }

    static class Source extends SimpleJavaFileObject {
        final String texte;
        Source(String nom, String texte) { super(URI.create("memoire:///" + nom + ".java"), Kind.SOURCE); this.texte = texte; }
        @Override public CharSequence getCharContent(boolean x) { return texte; }
    }
    static class Classe extends SimpleJavaFileObject {
        final ByteArrayOutputStream octets = new ByteArrayOutputStream();
        Classe(String nom) { super(URI.create("memoire:///" + nom.replace('.', '/') + ".class"), Kind.CLASS); }
        @Override public OutputStream openOutputStream() { return octets; }
    }

    /* Une boucle qui affiche sans fin s'arrête toute seule. */
    static class Bornee extends ByteArrayOutputStream {
        @Override public synchronized void write(byte[] b, int d, int n) { if (count > 20_000) throw new Error("sans fin"); super.write(b, d, n); }
    }

    static String essayer(JavaCompiler javac, String texte, String clavier) throws Exception {
        Matcher m = Pattern.compile("public\\s+(?:abstract\\s+|final\\s+)?(?:class|interface|enum|record)\\s+(\\w+)").matcher(texte);
        List<Source> sources = new ArrayList<>();
        String premier = null;
        if (texte.startsWith("\1")) for (String f : texte.substring(1).split("\1")) {
            String nom = f.substring(0, f.indexOf('\n'));
            if (premier == null) premier = nom;
            sources.add(new Source(nom, f.substring(nom.length() + 1)));
        }
        else sources.add(new Source(m.find() ? m.group(1) : "Preuve", texte));
        Map<String, Classe> classes = new LinkedHashMap<>();
        DiagnosticCollector<JavaFileObject> avis = new DiagnosticCollector<>();
        JavaFileManager fichiers = new ForwardingJavaFileManager<>(javac.getStandardFileManager(avis, null, null)) {
            @Override public JavaFileObject getJavaFileForOutput(Location l, String nom, JavaFileObject.Kind k, FileObject f) { return classes.computeIfAbsent(nom, Classe::new); }
        };
        if (!javac.getTask(null, fichiers, avis, List.of("-Xlint:none", "-proc:none", "-source", "21"), null, sources).call()) {
            if (premier != null) return "1 " + ecrire(avis.getDiagnostics().stream().filter(d -> d.getKind() == Diagnostic.Kind.ERROR)
                .map(d -> (d.getSource() == null ? "" : d.getSource().getName().substring(1)) + "\2" + d.getLineNumber() + "\2" + d.getMessage(Locale.ENGLISH)).collect(java.util.stream.Collectors.joining("\1"))) + " ? ?";
            Diagnostic<?> e = avis.getDiagnostics().stream().filter(d -> d.getKind() == Diagnostic.Kind.ERROR).findFirst().get();
            return e.getLineNumber() + " " + ecrire(e.getMessage(Locale.ENGLISH)) + " ? ?";
        }
        ClassLoader chargeur = new ClassLoader(Banc.class.getClassLoader()) {
            @Override protected Class<?> findClass(String nom) throws ClassNotFoundException {
                Classe c = classes.get(nom);
                if (c == null) throw new ClassNotFoundException(nom);
                byte[] b = c.octets.toByteArray();
                return defineClass(nom, b, 0, b.length);
            }
        };
        Method depart = null;
        for (String nom : classes.keySet()) if (premier == null || nom.equals(premier)) for (Method x : chargeur.loadClass(nom).getDeclaredMethods()) if (x.getName().equals("main") && Modifier.isStatic(x.getModifiers())) depart = x;
        if (depart == null) return "1 " + ecrire("aucune méthode main") + " ? ?";
        depart.setAccessible(true);
        PrintStream avant = System.out;
        Bornee ecran = new Bornee();
        System.setOut(new PrintStream(ecran, true, StandardCharsets.UTF_8));
        System.setIn(new ByteArrayInputStream(clavier.getBytes(StandardCharsets.UTF_8)));
        Method x = depart;
        boolean plusieurs = premier != null;
        String[] fin = { "sans fin" };
        ThreadGroup equipe = new ThreadGroup("programme");
        Thread t = new Thread(equipe, () -> {
            try { x.invoke(null, (Object) new String[0]); fin[0] = ""; }
            catch (InvocationTargetException e) {
                fin[0] = String.valueOf(e.getCause());
                if (plusieurs) for (StackTraceElement f : e.getCause().getStackTrace()) if (sources.stream().anyMatch(s -> s.getName().equals("/" + f.getFileName()))) { fin[0] += "\n\tat " + f; break; }     // où, dans ses fichiers
            }
            catch (Exception e) { fin[0] = String.valueOf(e); }
        });
        t.setDaemon(true); t.start(); t.join(1500);
        for (int i = 0; i < 150 && fin[0].isEmpty() && equipe.activeCount() > 0; i++) Thread.sleep(10);   // main a fini, pas forcément ses fils
        System.setOut(avant);
        return "0 ? " + ecrire(ecran.toString(StandardCharsets.UTF_8)) + "? " + ecrire(fin[0]) + "?";
    }

    public static void main(String[] args) throws Exception {
        Locale.setDefault(Locale.forLanguageTag("fr-BE"));                     // comme chez l'élève
        JavaCompiler javac = ToolProvider.getSystemJavaCompiler();
        BufferedReader entree = new BufferedReader(new InputStreamReader(System.in));
        System.setErr(new PrintStream(OutputStream.nullOutputStream()));
        for (String l; (l = entree.readLine()) != null; ) {
            for (File reste : new File(".").listFiles()) reste.delete();       // chacun part d'un dossier vide
            String[] p = l.split(" ", 2);
            System.out.println(essayer(javac, lire(p[0]), lire(p[1])));
        }
        System.exit(0);                                                        // même si un programme tourne encore
    }
}

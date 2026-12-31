/* Leçon 9 — « Dragons à louer », épisode 9 : la longueur d'un mot de passe, BCrypt et son sel, matches, permitAll.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragons à louer",
  titre: "Trente et un",
  decor: "relais-file",
  decorFin: "relais-capuche",
  avant: "Le docteur Pommade a passé de la pommade à vingt dragons. Tous grandissent ! Moyen, on l'a oublié. Le royaume accourt.",
  debut: "Vendredi. Vingt mètres quarante ! On fait la queue jusqu'au village. Un badge pour chacun : client, vendeur, administrateur. Et un mot de passe. Celui d'Esquive, c'est <em>esquive</em>. Celui de Tison, <em>immense</em>. Maître Barème trouve que 31 « va droit au but ».",
  but: "Ouvrir des comptes sans jamais connaître les mots de passe.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Nouvelle règle : douze signes au moins, et rien de ce que tout le monde essaie. Inutile d'y mettre des dollars. Une cliente, sous une grande capuche, propose le sien sans hésiter.",
      demande: "Lequel est accepté ?",
      montre: ["if (mdp.length() < 12", "    || courants.contains(mdp))", "  throw new MotDePasseFaibleException();", "", "// mdp :", "@"],
      choix: [
        { t: "\"Dr4g0n!\"", non: "Des chiffres, une majuscule, un point d'exclamation… et sept signes en tout. Trop court." },
        { t: "\"immense\"", non: "Sept lettres, Tison. Ça ne l'est pas tellement." },
        { t: "\"motdepasse123\"", non: "Treize signes. Mais c'est le premier que tout le monde essaie." },
        { t: "\"vingt et une lanternes\"", oui: true }
      ],
      preuve: { lang: "java", dans: ["import java.util.*;", "public class Preuve {", "  static class MotDePasseFaibleException extends RuntimeException { }", "  public static void main(String[] args) {", "    Set<String> courants = Set.of(\"motdepasse123\", \"azertyuiopqsd\");", "    String t = \"\"\"", "@", "    \"\"\", mdp = t.substring(t.indexOf(\"mdp :\") + 5).strip().replace(\"\\\"\", \"\");", "    try { if (mdp.length() < 12 || courants.contains(mdp)) throw new MotDePasseFaibleException(); System.out.println(\"accepté\"); } catch (MotDePasseFaibleException e) { System.out.println(\"trop faible\"); }", "  }", "}"], sortie: "accepté" },
      indices: [
        "Compte les signes, espaces compris.",
        "Deux sont trop courts. Un est trop connu.",
        "Le plus long n'est pas le plus compliqué."
      ],
      reussite: "Une petite phrase : facile à retenir, impossible à deviner. La cliente signe d'une large patte palmée, et rabat sa capuche. Elle sera la cliente numéro 42.",
      trouve: "Un bon mot de passe est surtout <em>long</em>."
    },
    {
      type: "toucher",
      recit: "Esquive et son écuyer ont choisi la même phrase. On la passe deux fois dans la moulinette, BCrypt. Maître Barème se penche sur le registre des empreintes, et il fronce le nez.",
      demande: "Que lit-il, pour ces deux-là ?",
      montre: ["PasswordEncoder encoder =", "  new BCryptPasswordEncoder(12);", "String esquive = encoder.encode(mdp);", "String ecuyer = encoder.encode(mdp);"],
      choix: [
        { t: "Deux fois la même empreinte", non: "Non : BCrypt ajoute chaque fois une pincée de hasard. On appelle ça le <em>sel</em>." },
        { t: "Deux empreintes différentes", oui: true },
        { t: "Leur mot de passe, à l'envers", non: "À l'envers, on saurait le relire. Une empreinte ne se relit pas." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, security", "// console", "String mdp = \"les joues roses du héros\";", "@", "System.out.println(esquive.equals(ecuyer) ? \"Deux fois la même empreinte\" : \"Deux empreintes différentes\");"] },
      indices: [
        "Si c'était la même, un voleur saurait qu'ils ont le même mot de passe.",
        "Avant de moudre, BCrypt sale.",
        "Et jamais avec la même pincée."
      ],
      reussite: "Deux bouillies, sans rapport. Voler le registre n'apprend donc rien, même pas que ces deux-là se ressemblent.",
      trouve: "On garde une empreinte salée, jamais le mot de passe."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Esquive revient, et tape sa phrase. On n'a d'elle qu'une empreinte, et une empreinte ne se relit pas. Alors, est-ce bien lui ?",
      demande: "Demande à <code>encoder</code> si ce qu'il a <code>saisi</code> correspond à l'empreinte <code>hache</code>.",
      montre: ["if (@)", "  ouvrir();", "else", "  refuser();"],
      reponses: ["encoder.matches(saisi, hache)"],
      faux: [
        { t: "saisi.equals(hache)", non: "D'un côté une phrase, de l'autre de la bouillie. Jamais pareils." },
        { t: "encoder.encode(saisi).equals(hache)", non: "Nouvelle pincée de sel, nouvelle empreinte : on lui refuse la porte à chaque fois." },
        { t: "encoder.matches(hache, saisi)", non: "Dans l'autre sens. D'abord ce qu'on tape, ensuite l'empreinte." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, security", "// Essai.java", "public class Essai { static void ouvrir() { System.out.println(\"ouvert\"); } static void refuser() { System.out.println(\"refusé\"); }", "static void essayer2(PasswordEncoder encoder, String saisi, String hache) {", "@", "} }", "// console", "PasswordEncoder e = new BCryptPasswordEncoder(4); String h = e.encode(\"les joues roses du héros\"); Essai.essayer2(e, \"les joues roses du héros\", h); Essai.essayer2(e, \"esquive\", h);"], sortie: "ouvert\nrefusé" },
      indices: [
        "Il a une méthode exprès : « correspond ».",
        "Correspondre, en anglais : <code>match</code>, avec un « es ».",
        "<code>encoder.mat…(…, …)</code>, la saisie d'abord."
      ],
      reussite: "« Ouvert. » Il repasse la phrase dans la moulinette, avec le même sel, et compare les bouillies. Esquive entre, très digne.",
      trouve: "<code>matches</code> compare une saisie à une empreinte, sans jamais la relire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La vitrine, c'est pour tout le monde, même sans badge. Le reste, non. Spring Security lit la liste de haut en bas. La première ligne n'est pas finie.",
      demande: "Ouvre ces deux adresses à tous.",
      montre: [".requestMatchers(\"/\", \"/catalogue\")", "  .@", ".anyRequest()", "  .authenticated()"],
      reponses: ["permitAll()"],
      faux: [
        { t: "authenticated()", non: "Un badge pour regarder la vitrine ? Il n'y aura plus personne devant." },
        { t: "denyAll()", non: "Fermé à tous. Même à Maître Barème, qui se trouve justement dehors." },
        { t: "anonymous()", non: "Seulement ceux qui n'ont <em>pas</em> de badge ? Les clients vont adorer." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, security", "// SecuriteConfig.java", "@Configuration public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.authorizeHttpRequests(a -> a", "@", ").httpBasic(Customizer.withDefaults()); return http.build(); }", "@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername(\"esquive\").password(\"{noop}x\").roles(\"CLIENT\").build()); } }", "// Pages.java", "@RestController class Pages { @GetMapping(\"/catalogue\") String catalogue() { return \"la vitrine\"; } @GetMapping(\"/mes-locations\") String mes() { return \"rien\"; } }", "// console", "codes(\"GET /catalogue\", \"GET /mes-locations\"); comme(\"esquive\", \"x\"); codes(\"GET /catalogue\", \"GET /mes-locations\");"], sortie: "200\n401\n200\n200" },
      indices: [
        "Deux mots collés : « permettre », et « tout ».",
        "En anglais, avec une majuscule au milieu.",
        "<code>per…All()</code>"
      ],
      reussite: "La vitrine est ouverte, le reste attend un badge. Maître Barème change même son mot de passe. Il choisit <em>trente et un mètres</em>. C'est un progrès."
    }
  ],
  fin: "À la fermeture, la cliente 42 loue Berceuse. Une heure. « Pour aller où ? demande Tison. — Nulle part. Je m'assieds avec elle. » Drôle d'idée, au prix que ça coûte. À travers la porte, on entend une très belle voix grave. Puis la petite flamme de Berceuse, toute droite.",
  acquis: "Tu sais ouvrir des comptes, garder des empreintes, et dire qui passe sans badge.",
  suite: "Au matin, Maître Barème mesure. « Berceuse a <em>perdu</em> deux mètres ! » Les autres en ont pris trois. « Qui l'a louée, hier soir ? » La réponse est quelque part dans l'application. Et dans l'adresse de la page, il y a un petit numéro : 41. Tison avance la griffe."
};

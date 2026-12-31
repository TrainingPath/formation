// Le vrai PlantUML lit les plans des jeux, et dit ce qu'il y a compris. _verify_jeu.js compare avec ce qu'uml.js y a lu.
//   java -Djava.awt.headless=true -cp plantuml-1.2026.8.jar BancUml.java < plans
// Un plan par bloc, séparés par une ligne « ¶ ». Pour chacun : « # genre », puis une ligne par lien, par membre de classe ou par message.
import java.io.PrintStream;
import java.nio.charset.StandardCharsets;
import net.atmp.CucaDiagram;
import net.sourceforge.plantuml.SourceStringReader;
import net.sourceforge.plantuml.abel.*;
import net.sourceforge.plantuml.core.Diagram;
import net.sourceforge.plantuml.cucadiagram.Member;
import net.sourceforge.plantuml.decoration.LinkDecor;
import net.sourceforge.plantuml.klimt.creole.Display;
import net.sourceforge.plantuml.sequencediagram.*;

public class BancUml {
  static String dit(Display d) { if (Display.isNull(d)) return ""; var l = new java.util.ArrayList<String>(); for (CharSequence x : d) l.add(x.toString()); return String.join(" ", l); }
  static String bout(Entity e, String mult, LinkDecor deco) { return e.getName() + "\t" + (mult == null ? "" : mult) + "\t" + deco; }

  public static void main(String[] a) throws Exception {
    PrintStream o = new PrintStream(System.out, true, StandardCharsets.UTF_8);
    for (String plan : new String(System.in.readAllBytes(), StandardCharsets.UTF_8).split("\n¶\n")) {
      var blocs = new SourceStringReader("@startuml\n" + plan + "\n@enduml").getBlocks();
      Diagram d = blocs.isEmpty() ? null : blocs.get(0).getDiagram();
      o.println("# " + (d == null ? "rien" : d.getClass().getSimpleName()));
      if (d instanceof CucaDiagram c) {
        for (Link l : c.getLinks()) if (!l.isInvis())
          o.println("lien\t" + bout(l.getEntity1(), l.getQuantifier1(), l.getType().getDecor2()) + "\t" + (l.getType().getStyle().toString().startsWith("NORMAL") ? "plein" : "points") + "\t" + bout(l.getEntity2(), l.getQuantifier2(), l.getType().getDecor1()) + "\t" + dit(l.getLabel()));
        for (Entity e : c.leafs())
          if (e.getLeafType().isLikeClass() || e.getLeafType() == LeafType.OBJECT)
            for (Display membres : new Display[]{e.getBodier().getFieldsToDisplay(), e.getBodier().getMethodsToDisplay()}) for (CharSequence x : membres) if (x instanceof Member m)
              o.println("membre\t" + e.getName() + "\t" + (m.getVisibilityModifier() == null ? "" : m.getVisibilityModifier()) + "\t" + (m.isStatic() ? "static" : m.isAbstract() ? "abstract" : "") + "\t" + m.getDisplay(false));
      } else if (d instanceof SequenceDiagram s)
        for (Event e : s.events())
          if (e instanceof Message m) o.println("message\t" + m.getParticipant1().getCode() + "\t" + m.getParticipant2().getCode() + "\t" + (m.getArrowConfiguration().isDotted() ? "retour" : m.getArrowConfiguration().isAsync1() || m.getArrowConfiguration().isAsync2() ? "file" : "appel") + "\t" + dit(m.getLabel()));
    }
  }
}

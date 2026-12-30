/* Leçon 8 — « Pas l'ombre d'un dragon », épisode 8 : is_valid et errors, clean_prix, une case absente de cleaned_data, la règle entre deux dates.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "Rendue avant d'être louée",
  decor: "cagnard-fiche",
  decorFin: "cagnard-couvercle",
  avant: "Le capitaine a saisi tous les œufs. Tous, sauf un. Et sous sa brouette, il y avait une fiche : celle de l'ombre numéro 41.",
  debut: "« La grande ! » Tout le monde se penche. <em>Louée le 23/09/27. Rendue le 02/09/27.</em> On relit. « Rendue <em>avant</em> d'être louée, dit la mairesse. Quelqu'un a rempli ça à l'envers. — C'était un jeudi soir, dit Mme Persienne, très digne. Il y avait du monde. » On ne vérifie rien, ici. Il est temps.",
  but: "Refuser ce qui ne tient pas debout, dès la porte, et dire pourquoi.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tu commences par la fiche des nouvelles ombres. La dernière n'a pas de nom, et coûte moins quatre écus. On paierait donc les gens pour la prendre.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["class OmbreForm(forms.Form):", "    nom = forms.CharField()", "    prix = forms.DecimalField(min_value=0)", "", "form = OmbreForm({\"nom\": \"\", \"prix\": \"-4\"})", "print(form.is_valid())", "print(list(form.errors))"],
      reponses: ["False\n['nom', 'prix']"],
      faux: [
        { t: "False\n['nom']", non: "Le prix aussi : il ne devait pas descendre sous zéro. Django ne s'arrête pas à la première faute." },
        { t: "False\n['prix']", non: "Un <code>CharField</code> ne veut pas du vide, sauf si on lui dit le contraire." },
        { t: "True\n[]", non: "Sans nom, et à moins quatre ? Il serait bien indulgent." }
      ],
      preuve: { lang: "django", dans: ["# console", "from django import forms", "@"] },
      indices: [
        "Deux cases, et deux raisons de se plaindre.",
        "<code>is_valid</code> répond par oui ou par non. En Python, bien sûr.",
        "<code>errors</code> se range par champ. Ici, une liste de noms : crochets, apostrophes."
      ],
      reussite: "Il dit tout d'un coup, et à la bonne place : ici, le nom ; là, le prix. « Comme un bon docteur », dit Mme Persienne. Elle s'ouvre.",
      trouve: "<code>is_valid()</code> regarde tous les champs. <code>form.errors</code> dit lesquels, et pourquoi."
    },
    {
      type: "toucher", code: true,
      recit: "« Et zéro écu ? — Zéro, ce n'est pas négatif, dit Tison. — <em>Gratuit ?</em> » Mme Persienne a pâli. Il faut une règle à toi, rien que pour le prix.",
      demande: "Quelle première ligne Django va-t-il trouver tout seul ?",
      montre: ["class OmbreForm(forms.Form):", "    prix = forms.DecimalField(min_value=0)", "", "    @", "        v = self.cleaned_data[\"prix\"]", "        if v == 0:", "            raise forms.ValidationError(\"Rien n'est gratuit\")", "        return v"],
      choix: [
        { t: "def valider_prix(self):", non: "Un joli nom. Personne ne l'appellera jamais." },
        { t: "def prix_clean(self):", non: "Presque. Mais Django lit dans l'autre sens : le mot d'abord, le champ ensuite." },
        { t: "def clean_prix(self):", oui: true },
        { t: "def clean(self, prix):", non: "<code>clean</code> tout court, c'est pour tous les champs ensemble. Et il ne reçoit rien entre ses parenthèses." }
      ],
      preuve: { lang: "django", dans: ["# console", "from django import forms", "@", "for p in (\"0\", \"4\"): f = OmbreForm({\"prix\": p}); print(p, \":\", \"accepté\" if f.is_valid() else f.errors[\"prix\"][0])"], sortie: "0 : Rien n'est gratuit\n4 : accepté" },
      indices: [
        "Django cherche une méthode dont le nom suit une règle précise.",
        "Un mot anglais qui veut dire « nettoyer », un tiret bas, et le nom du champ.",
        "Elle ne reçoit que <code>self</code>."
      ],
      reussite: "Zéro : refusé. Mme Persienne reprend des couleurs. « Gratuit, dit-elle encore, pour elle-même. Et puis quoi. »",
      trouve: "<code>clean_&lt;champ&gt;</code> : une règle pour ce champ-là. Django l'appelle tout seul."
    },
    {
      type: "toucher", code: true,
      recit: "Et louer ne doit pas coûter plus cher qu'acheter : cette règle-là regarde deux cases à la fois. Tison essaie. Location : « cher ». Achat : 40. Le formulaire aurait dû se plaindre. Il s'écroule.",
      demande: "Quelle condition tient debout, même quand une case ne vaut rien ?",
      montre: ["def clean(self):", "    d = super().clean()", "    if @:", "        raise forms.ValidationError(\"Plus cher qu'à l'achat ?\")", "    return d"],
      choix: [
        { t: "d[\"location\"] > d[\"achat\"]", non: "« Cher » a été refusé : la case n'est plus dans <code>d</code>. Les crochets la cherchent quand même, et tout s'arrête." },
        { t: "d.get(\"location\") and d.get(\"achat\") and d[\"location\"] > d[\"achat\"]", oui: true },
        { t: "d.get(\"location\") > d.get(\"achat\")", non: "<code>get</code> rend <code>None</code>. Et Python ne sait pas si « rien » est plus grand que quarante." }
      ],
      preuve: { lang: "django", dans: ["# boutique/forms.py", "from django import forms", "class PrixForm(forms.Form):", "    location = forms.DecimalField()", "    achat = forms.DecimalField()", "    @", "# console", "from boutique.forms import PrixForm", "for l in (\"cher\", \"50\", \"4\"):", "    f = PrixForm({\"location\": l, \"achat\": \"40\"})", "    print(l, \":\", \"accepté\" if f.is_valid() else \"\".join(f.non_field_errors()) or f\"champ {list(f.errors)[0]}\")"], sortie: "cher : champ location\n50 : Plus cher qu'à l'achat ?\n4 : accepté" },
      indices: [
        "Dans <code>d</code>, il n'y a que les cases valides. Une case refusée n'y est pas.",
        "Avant de comparer, il faut s'assurer que les deux sont là.",
        "<code>get</code> ne s'étrangle pas, si la clé manque. Puis on compare, et seulement alors."
      ],
      reussite: "« Cher » : <em>entrez un nombre.</em> Cinquante : <em>plus cher qu'à l'achat ?</em> Quatre : accepté. Chacun a sa réponse, et personne ne tombe.",
      trouve: "<code>clean()</code> voit tous les champs. Mais une case refusée manque : on demande d'abord si elle est là."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste la fiche 41. Rendre avant d'avoir loué : cela n'existe pas. Cela n'aurait jamais dû passer. Et si l'on te rend le jour même, c'est permis.",
      demande: "Si les deux dates sont là, et que rendue est avant louee, lève une ValidationError « On ne rend pas avant d'avoir loué ».",
      montre: ["class RetourForm(forms.Form):", "    louee = forms.DateField()", "    rendue = forms.DateField()", "", "    def clean(self):", "        d = super().clean()", "        @", "        return d"],
      reponses: ["if d.get(\"louee\") and d.get(\"rendue\") and d[\"rendue\"] < d[\"louee\"]:\n    raise forms.ValidationError(\"On ne rend pas avant d'avoir loué\")", "if d.get(\"rendue\") and d.get(\"louee\") and d[\"rendue\"] < d[\"louee\"]:\n    raise forms.ValidationError(\"On ne rend pas avant d'avoir loué\")", "if d.get(\"louee\") and d.get(\"rendue\") and d[\"louee\"] > d[\"rendue\"]:\n    raise forms.ValidationError(\"On ne rend pas avant d'avoir loué\")", "if d.get(\"rendue\") and d.get(\"louee\") and d[\"louee\"] > d[\"rendue\"]:\n    raise forms.ValidationError(\"On ne rend pas avant d'avoir loué\")"],
      faux: [
        { t: "if d.get(\"louee\") and d.get(\"rendue\") and d[\"rendue\"] > d[\"louee\"]:\n    raise forms.ValidationError(\"On ne rend pas avant d'avoir loué\")", non: "Tu refuses tous ceux qui rendent après avoir loué. Toute la ville, donc." },
        { t: "if d[\"rendue\"] < d[\"louee\"]:\n    raise forms.ValidationError(\"On ne rend pas avant d'avoir loué\")", non: "Et si quelqu'un écrit « hier » dans la case ? Elle n'est plus là, et tout s'écroule." },
        { t: "if d.get(\"louee\") and d.get(\"rendue\") and d[\"rendue\"] <= d[\"louee\"]:\n    raise forms.ValidationError(\"On ne rend pas avant d'avoir loué\")", non: "Louer le matin, rendre le soir : on a le droit." },
        { t: "if d.get(\"louee\") and d.get(\"rendue\") and d[\"rendue\"] < d[\"louee\"]:\n    return forms.ValidationError(\"On ne rend pas avant d'avoir loué\")", non: "Tu la rends, comme un parapluie. Il faut la lever." }
      ],
      preuve: { lang: "django", dans: ["# console", "from django import forms", "@", "for louee, rendue in ((\"2027-09-23\", \"2027-09-02\"), (\"2027-09-03\", \"hier\"), (\"2027-09-03\", \"2027-09-03\"), (\"2027-09-03\", \"2027-09-10\")):", "    f = RetourForm({\"louee\": louee, \"rendue\": rendue})", "    print(rendue, \":\", \"accepté\" if f.is_valid() else \"\".join(f.non_field_errors()) or f\"champ {list(f.errors)[0]}\")"], sortie: "2027-09-02 : On ne rend pas avant d'avoir loué\nhier : champ rendue\n2027-09-03 : accepté\n2027-09-10 : accepté" },
      indices: [
        "La même forme que tout à l'heure : les deux cases sont-elles là, puis la comparaison.",
        "Une date plus petite qu'une autre, c'est une date d'avant.",
        "Trois conditions reliées par <code>and</code>. Puis, dessous, <code>raise</code>."
      ],
      reussite: "Tu enregistres. La règle entre en service. Dans le registre, la fiche 41 passe au rouge : <em>retour refusé</em>. « C'est propre », dit Mme Persienne. Cinq lames. Elle sourit presque."
    }
  ],
  fin: "« Dix-sept heures quarante-deux », dit M. Cadran, dehors. C'est bonsoir. Puis quelqu'un crie. Vous sortez. La lumière vous tombe dessus comme un couvercle. La place est blanche, nue, d'un bout à l'autre. La grande ombre n'est plus là.",
  acquis: "Tu sais vérifier ce qu'on t'envoie, champ par champ, puis tout ensemble.",
  suite: "Elle ne s'est pas enroulée, elle n'a pas glissé. Elle s'est éteinte, d'un coup. « Elle est fâchée », dit Tison. Tout le monde regarde le capitaine, et sa brouette, et ses deux cent cinq œufs. Sur la mairie, le thermomètre se réveille. Quarante-quatre. Quarante-cinq. Quarante-six."
};

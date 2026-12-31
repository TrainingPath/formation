/* Leçon 1 — « Contre vents et petites marées », épisode 1 : la Definition of Done, .gitignore, une branche par changement, dotnet format.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "Signez ici",
  decor: "marees-passerelle",
  decorFin: "marees-souffle",
  debut: "Samedi 1er mai. GRANDE RÉGATE DE LA MER RONDE, dit l'affiche. <em>Au vainqueur : la mer. La vraie.</em> « Il y en a une autre ? » demande Tison. Personne ne rit. Au bout de la passerelle, la <em>Coquille</em>, trois mâts. De loin, on dirait un jouet. À chaque pas, elle grandit. C'est une très longue passerelle.",
  but: "Embarquer, et décider quand une chose est vraiment finie.",
  etapes: [
    {
      type: "toucher",
      recit: "Mme Échelle, l'armatrice, te regarde à travers d'énormes lunettes. « Rien ne quitte mon quai sans preuve. » Sur son contrat, une liste. Chaque ligne, une machine doit pouvoir la vérifier, sans te croire sur parole.",
      demande: "Laquelle garde-t-elle sur la liste ?",
      choix: [
        { t: "Chez moi, ça flotte", non: "Chez toi, oui. La machine n'habite pas chez toi." },
        { t: "Tous les tests passent", oui: true },
        { t: "On y a mis tout notre cœur", non: "C'est beau. Mais aucune machine ne sait le mesurer." }
      ],
      indices: [
        "Imagine un robot qui ne te connaît pas.",
        "Il faut qu'il puisse répondre par oui ou par non.",
        "Il lance une commande, et il regarde ce qui sort."
      ],
      reussite: "Écrit, testé, propre, emballé, relu. « Signez ici, dit-elle. À l'échelle. » Tison signe, de la pointe d'une griffe. C'est minuscule, à côté du tampon.",
      trouve: "Fini, c'est ce qu'une machine peut vérifier."
    },
    {
      type: "toucher", code: true,
      recit: "Dans le coffre du bord, le dépôt Git, on garde tout, et pour toujours. On construit la <em>Coquille</em>, pour voir. Aussitôt, deux dossiers débordent de copeaux : <code>bin</code> et <code>obj</code>. Ils se refont en dix secondes.",
      demande: "Que mettre dans .gitignore, pour les laisser à quai ?",
      montre: ["# .gitignore", "@"],
      choix: [
        { t: "*.cs", non: "Voilà les copeaux dans le coffre, et les plans du bateau à la mer." },
        { t: "bin/ obj/", non: "Sur une seule ligne, Git cherche un dossier au nom très étrange. Il ne le trouve pas." },
        { t: "bin/\nobj/", oui: true }
      ],
      preuve: { lang: "bash", dans: ["carnet", "page Program.cs \"app.Run();\"; page Coquille.csproj \"<Project/>\"; page bin/Coquille.dll \"copeau\"; page obj/Coquille.cache \"copeau\"", "cat > .gitignore <<'FIN'", "@", "FIN", "git add .", "echo \"dans le coffre : $(git ls-files | grep -c 'Program.cs' || true) plan, $(git ls-files | grep -c '^bin/\\|^obj/' || true) copeau\""], sortie: "dans le coffre : 1 plan, 0 copeau" },
      indices: [
        "On écarte ce qui se refabrique. On garde ce qu'on a écrit.",
        "Un dossier s'écrit avec une barre au bout.",
        "Une ligne par dossier."
      ],
      reussite: "Les copeaux restent sur le quai. C'est un quai très droit, avec un trait tous les pas, et un numéro tous les dix. Il s'arrête à trente. « Trente quoi ? » demande Tison.",
      trouve: "Ce qui se refabrique n'entre pas dans le dépôt."
    },
    {
      type: "ordonner", code: true,
      recit: "À bord, tu tiens le <em>Comptoir des Vents</em>. On y loue des vents, en bouteille, aux douze bateaux de la course. C'est ton premier ajout. Or la branche <code>main</code> doit pouvoir partir à toute heure : personne n'y écrit tout droit.",
      demande: "Range les gestes, sans que main ne bouge.",
      morceaux: ["git switch -c feature/comptoir", "git add . && git commit -m \"feat: louer un vent\"", "git push -u origin feature/comptoir"],
      intrus: [
        { t: "git push origin main", non: "Tout droit dans <code>main</code> ! Mme Échelle a levé un sourcil. On l'a entendu." }
      ],
      preuve: { lang: "bash", dans: ["git init -q --bare ../quai.git; carnet; git branch -M main; page quille.txt \"posée\"; photo \"chore: la quille\"; git remote add origin ../quai.git; git push -q -u origin main; page comptoir.txt \"vents à louer\"", "{", "@", "} > /dev/null 2>&1", "echo \"main : $(git rev-list --count main), sur le quai : $(git ls-remote --heads origin | wc -l) branches, $(git --git-dir=../quai.git rev-list --count feature/comptoir) gestes\""], sortie: "main : 1, sur le quai : 2 branches, 2 gestes" },
      indices: [
        "On quitte <code>main</code> avant de toucher à quoi que ce soit.",
        "Ensuite on enregistre, chez soi.",
        "Et l'on n'envoie qu'à la fin, sous le nom de la branche."
      ],
      reussite: "Dans chaque bouteille, un vent. Loué, il te pousse jusqu'à l'île d'après, puis il rentre tout seul. Acheté, il ne rentre plus, et il s'essouffle. Derrière une étiquette, un tout petit fait toc, toc.",
      trouve: "Une branche courte, puis une relecture. Jamais tout droit dans <code>main</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et le format ? » dit Mme Échelle. Dans ton code, les espaces vont et viennent comme des mouettes. .NET a un outil qui remet tout d'équerre, sans changer ce que fait le programme.",
      demande: "Fais-lui remettre tout le code en forme.",
      montre: ["# dans le dossier de la Coquille", "@"],
      reponses: ["dotnet format"],
      faux: [
        { t: "dotnet build", non: "Elle construit. De travers ou non, ça lui est égal." },
        { t: "dotnet format --verify-no-changes", non: "Celle-là regarde, et fait les gros yeux. On lui demande de <em>ranger</em>." },
        { t: "dotnet clean", non: "Elle balaie les copeaux. Les espaces, eux, volent toujours." },
        { t: "format", non: "Qui doit le faire ? Commence par le nom de l'outil." }
      ],
      preuve: { lang: "bash", dans: ["# terminal", "echo '<Project><PropertyGroup><NuGetAudit>false</NuGetAudit></PropertyGroup></Project>' > Directory.Build.props", "{ dotnet new web -n Coquille -o . ; dotnet restore ; } > /dev/null 2>&1", "printf 'var app = WebApplication.CreateBuilder(args).Build();\\n   app.MapGet( \"/\",()=>\"ohé\" );\\napp.Run();\\n' > Program.cs", "{", "@", "} > /dev/null 2>&1 || true", "sed -n 2p Program.cs"], sortie: "app.MapGet(\"/\", () => \"ohé\");" },
      indices: [
        "L'outil s'appelle comme tout le reste : <code>dotnet</code>.",
        "« Mettre en forme », en anglais.",
        "Deux mots, sans option."
      ],
      reussite: "Tout est d'équerre. Mme Échelle coche la dernière case. Puis elle sort une règle de sa poche, mesure Tison, et note un chiffre. « Parfait », dit-elle. Elle ne dit pas pour quoi."
    }
  ],
  fin: "Une vieille dame astique la barre. Capitaine Bernique : vingt ans qu'elle garde la <em>Coquille</em>, et qu'elle ne quitte plus le quai. « Moi, en mer ? Bernique ! » Trop tard, on a largué les amarres. À neuf heures, un grand souffle passe dans le ciel. <em>Fffff.</em> Et il fait nuit, d'un coup.",
  acquis: "Tu sais quand une chose est finie, et par où elle entre.",
  suite: "Au matin, une île. Ronde, blanche, lisse, avec une arche assez haute pour un trois-mâts. Sur le rivage, un grand oiseau raide attend, un drapeau dans chaque aile. Il était là avant nous. Il n'a pas de bateau."
};

var JEU = {
  livre: "La Fenêtre de fil",
  titre: "Qui est là ?",
  decor: "chambre",
  avant: "Un coup, puis deux : Maître Volet connaît le signal. Il est l'enfant que Filigrane attend depuis soixante-quatre ans. Mais Filigrane a peur, et veut en être sûr.",
  debut: "Sous le cadre, la Fileuse coud un petit formulaire : quelques champs, un bouton. Maître Volet le regarde comme s'il allait mordre. « C'est pour quoi ? » « Pour entrer, dit Tison, très officiel. On répond à tout. Et on vérifie. » Il a mis des lunettes. Elles ne sont pas à lui.",
  but: "Vérifie les réponses de Maître Volet.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Il écrit son nom, il appuie, et tout disparaît : la page s'est rechargée, sa réponse avec. « J'avais tout bien fait, pourtant », dit-il. Il a l'habitude que les choses disparaissent.",
      demande: "Complète la fonction : que l'envoi ne recharge plus la page.",
      montre: ["const form = document.querySelector(\"form\");", "form.addEventListener(\"submit\", function (event) {", "  @", "  console.log(\"Réponse lue.\");", "});"],
      reponses: ["event.preventDefault();"],
      faux: [
        { t: "event.preventDefault;", non: "Tu nommes le geste, sans le faire. Il lui faut ses parenthèses." },
        { t: "form.preventDefault();", non: "Ce n'est pas le formulaire qu'on arrête, c'est ce qui vient de se passer : l'événement." },
        { t: "return;", non: "La fonction s'arrête là. La page, elle, se recharge quand même." }
      ],
      preuve: { lang: "web", dans: ["<form>", "  <label for=\"nom\">Ton nom ?</label>", "  <input id=\"nom\" name=\"nom\" value=\"Volet\">", "  <button>Répondre</button>", "</form>", "<script>", "@", "</script>"], essai: ["$(\"button\").click()"], sortie: "Réponse lue." },
      indices: ["Le navigateur a un geste par défaut, à l'envoi. Il faut l'empêcher.", "La fonction reçoit l'événement : c'est à lui qu'on parle.", "En anglais : empêcher, <em>prevent</em> ; par défaut, <em>default</em>."],
      reussite: "Il recommence. Son nom reste là, bien droit, dans son champ. Il le relit, comme s'il venait de l'apprendre.",
      trouve: "Sans <code>preventDefault</code>, l'envoi recharge la page."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et ton nom d'avant ? » Il hésite. Il tape quatre espaces, et il appuie. La page accepte. « Il triche ! » dit Tison. « Il a peur », dit la Fileuse.",
      demande: "Range dans une constante <code>nom</code> ce qu'on a tapé dans <code>#nom</code>, sans les espaces du début et de la fin.",
      reponses: ["const nom = document.querySelector(\"#nom\").value.trim();"],
      faux: [
        { t: "const nom = document.querySelector(\"#nom\").value;", non: "Les espaces sont restés. Quatre espaces passeraient encore pour un nom." },
        { t: "const nom = document.querySelector(\"#nom\").trim();", non: "Tu rabotes le champ lui-même. C'est ce qu'il <strong>contient</strong> qu'il faut raboter." },
        { t: "const nom = document.querySelector(\"#nom\").textContent.trim();", non: "Entre les balises d'un champ, il n'y a rien. Ce qu'on y tape se lit ailleurs." }
      ],
      preuve: { lang: "web", dans: ["<label for=\"nom\">Ton nom d'avant ?</label> <input id=\"nom\" value=\"   Petite Main  \">", "<script>", "@", "</script>"], essai: ["console.log(\"[\" + nom + \"]\")"], sortie: "[Petite Main]" },
      indices: ["Trois morceaux : trouver le champ, lire son contenu, enlever les espaces.", "Ce qu'on tape dans un champ est dans <code>value</code>.", "Le geste qui rabote les deux bouts s'appelle <code>trim</code>, avec ses parenthèses."],
      reussite: "Il efface les espaces. Il écrit, d'une écriture toute ronde : « Petite Main ». C'est comme ça qu'on l'appelait. Filigrane se serre contre la toile.",
      trouve: "<code>.value</code> lit le champ, <code>.trim()</code> enlève les espaces des deux bouts."
    },
    {
      type: "toucher", code: true,
      recit: "« Ton âge ? » Il écrit 71. Il barre. Il écrit 7. Il barre encore. « Entre un et cent vingt, précise Tison. Sinon, ce n'est pas sérieux. »",
      demande: "Quelle condition refuse un âge en dehors de 1 à 120 ?",
      montre: ["function verifierAge(age) {", "  @ {", "    return \"refusé\";", "  }", "  return \"accepté\";", "}"],
      choix: [
        { t: "if (age < 1 && age > 120)", non: "Plus petit que 1 <strong>et</strong> plus grand que 120 à la fois ? Personne n'est comme ça : tout passe." },
        { t: "if (age > 1 || age < 120)", non: "Plus de 1, ou moins de 120 : c'est tout le monde. Tout le monde est refusé." },
        { t: "if (age < 1 || age > 120)", oui: true },
        { t: "if (age !== 1 && age !== 120)", non: "Il n'accepte plus que deux âges : 1 et 120. Il manque du monde." }
      ],
      preuve: { lang: "web", essai: ["[0, 7, 71, 130].forEach(a => console.log(a + \" ans : \" + verifierAge(a)))"], sortie: "0 ans : refusé\n7 ans : accepté\n71 ans : accepté\n130 ans : refusé" },
      indices: ["On décrit ce qui est mauvais, pas ce qui est bon.", "Trop petit, ou trop grand : l'un des deux suffit.", "« Ou » s'écrit avec deux barres droites."],
      reussite: "7 est accepté. 71 aussi. Il laisse les deux, l'un à côté de l'autre. Personne ne lui dit de choisir.",
      trouve: "Hors d'un intervalle : trop petit <strong>ou</strong> trop grand."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière question : « Qui cherches-tu ? » Tison veut une vraie réponse. Dix signes, au moins. « Sinon, il va encore écrire : personne. »",
      demande: "Écris <code>verifier(reponse)</code>. Vide : elle rend <strong>Réponds</strong>. Moins de 10 caractères : <strong>Trop court</strong>. Sinon : <strong>Merci</strong>.",
      reponses: ["function verifier(reponse) {\n  if (reponse === \"\") {\n    return \"Réponds\";\n  }\n  if (reponse.length < 10) {\n    return \"Trop court\";\n  }\n  return \"Merci\";\n}"],
      faux: [
        { t: "function verifier(reponse) {\n  if (reponse.length < 10) {\n    return \"Trop court\";\n  }\n  if (reponse === \"\") {\n    return \"Réponds\";\n  }\n  return \"Merci\";\n}", non: "Une réponse vide a, elle aussi, moins de 10 caractères : la mauvaise règle l'attrape la première." },
        { t: "function verifier(reponse) {\n  if (reponse === \"\") {\n    return \"Réponds\";\n  }\n  if (reponse.length <= 10) {\n    return \"Trop court\";\n  }\n  return \"Merci\";\n}", non: "Dix, c'est assez. On refuse seulement en dessous." },
        { t: "function verifier(reponse) {\n  if (reponse === \"\") {\n    return \"Réponds\";\n  }\n  if (reponse < 10) {\n    return \"Trop court\";\n  }\n  return \"Merci\";\n}", non: "Tu compares la phrase elle-même à 10. C'est sa <strong>longueur</strong> qu'il faut regarder." }
      ],
      preuve: { lang: "web", essai: ["[\"\", \"personne\", \"mon dragon\", \"un ami tout blanc\"].forEach(r => console.log(\"« \" + r + \" » : \" + verifier(r)))"], sortie: "«  » : Réponds\n« personne » : Trop court\n« mon dragon » : Merci\n« un ami tout blanc » : Merci" },
      indices: ["Deux questions l'une après l'autre, et une dernière réponse si aucune n'a arrêté la fonction.", "Un texte vide s'écrit avec deux guillemets collés. On commence par lui.", "La longueur d'un texte est dans <code>length</code>, et chaque réponse sort avec <code>return</code>."],
      reussite: "Il écrit « personne ». Trop court. Il regarde le mot. Il l'efface, lettre après lettre. Et il recommence."
    }
  ],
  fin: "« <em>Mon ami. Il s'est envolé par une fenêtre ouverte. J'avais sept ans. Depuis, je les ferme.</em> » Tison se tourne vers Filigrane. Filigrane n'a pas bougé. Il n'a jamais bougé. « Oh, dit Tison. Oh, non. Il croit que tu es <strong>parti</strong>. »",
  acquis: "Tu sais vérifier un formulaire avant qu'il parte.",
  suite: "« <em>JE SUIS LÀ</em> », écrit Filigrane, du haut en bas de la toile. En blanc sur blanc. Maître Volet ne voit rien. Il ne croira ni Tison, ni une araignée. « Il se croira lui-même, dit-elle. Ce qu'il m'a dicté ce jour-là dort aux archives. Envoyons quelqu'un. »"
};

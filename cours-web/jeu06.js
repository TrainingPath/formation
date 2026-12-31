var JEU = {
  livre: "La Fenêtre de fil",
  titre: "La boîte aux lettres",
  decor: "metier",
  avant: "Quelqu'un vit dans la marge de la fenêtre 404, et mange les goûters de Tison. Il ne dit jamais rien. On va lui donner de quoi répondre.",
  debut: "Tison a préparé sa liste. « Qui es-tu ? Pourquoi tu te caches ? Où est passée ma brioche ? » La Fileuse secoue la tête. « Une seule à la fois. Et chaque question bien attachée à sa réponse. Sinon, on ne saura jamais à quoi il a dit oui. »",
  but: "Tisse un formulaire, et attends sa réponse.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "« D'abord, son nom. » Tison colle la question à côté du champ, d'un coup de langue. Elle tombe. « Il faut un fil entre les deux, dit la Fileuse. Le même mot des deux côtés. »",
      demande: "Attache l'étiquette <strong>Ton nom ?</strong> au champ qui est en dessous.",
      montre: ["@", "<input type=\"text\" id=\"nom\" name=\"nom\">"],
      reponses: ["<label for=\"nom\">Ton nom ?</label>"],
      faux: [
        { t: "<label>Ton nom ?</label>", non: "Une étiquette, et pas de fil : elle ne sait pas à quel champ elle appartient." },
        { t: "<p>Ton nom ?</p>", non: "Un texte posé à côté. On le voit, mais rien ne le relie au champ." },
        { t: "<label id=\"nom\">Ton nom ?</label>" },
        { t: "<label for=\"Ton nom ?\">nom</label>" }
      ],
      preuve: { lang: "web", essai: ["const e = $$(\"label\")[0]; console.log(\"Étiquette : \" + (e ? e.textContent.trim() : \"aucune\"))", "console.log(\"Elle tient au champ : \" + (e && e.control ? e.control.name : \"non\"))"], sortie: "Étiquette : Ton nom ?\nElle tient au champ : nom" },
      indices: ["La balise s'appelle comme « étiquette », en anglais.", "Son attribut veut dire « pour ».", "Il répète exactement l'<code>id</code> du champ."],
      reussite: "On touche la question, et c'est le champ qui s'allume. « Ça, dit la Fileuse, je peux le lire. »",
      trouve: "Le <code>for</code> de l'étiquette répète l'<code>id</code> du champ."
    },
    {
      type: "toucher", code: true,
      recit: "Au matin, quelqu'un a répondu. C'est sûr : le tissu est froissé. Mais la réponse s'est perdue en route. Elle n'avait pas de nom.",
      demande: "Quel champ enverra vraiment son message ?",
      montre: ["<form action=\"/marge\" method=\"post\">", "  @", "</form>"],
      choix: [
        { t: "<input type=\"text\" id=\"message\" value=\"Bonjour\">", non: "L'<code>id</code> sert à la page, pas à l'envoi. Ce champ-là reste muet." },
        { t: "<input type=\"text\" name=\"message\" value=\"Bonjour\">", oui: true },
        { t: "<input type=\"text\" placeholder=\"message\" value=\"Bonjour\">", non: "Un exemple en gris, pour aider. Il ne nomme rien du tout." },
        { t: "<input type=\"message\" value=\"Bonjour\">", non: "Ce type de champ n'existe pas. Et il lui manque toujours un nom." }
      ],
      preuve: { lang: "web", essai: ["console.log(\"Reçu : \" + ([...new FormData($(\"form\"))].map(([n, v]) => n + \" = \" + v).join(\", \") || \"rien\"))"], sortie: "Reçu : message = Bonjour" },
      indices: ["Ils ont tous la même valeur. C'est l'autre attribut qui change.", "Le serveur reçoit des couples : un nom, une valeur.", "En anglais, « nom » se dit <em>name</em>."],
      reussite: "« Bonjour », dit la toile, en toutes petites lettres. Tison en lâche sa brioche.",
      trouve: "Sans <code>name</code>, un champ n'envoie rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Demande-lui s'il est prisonnier. Oui, ou non ! » Tout à l'heure, il a coché les deux. Il a l'air de vouloir faire plaisir à tout le monde.",
      demande: "Deux boutons radio qui s'excluent : même groupe <code>prisonnier</code>, valeurs <code>oui</code> et <code>non</code>, chacun dans son étiquette.",
      reponses: ["<label><input type=\"radio\" name=\"prisonnier\" value=\"oui\"> Oui</label>\n<label><input type=\"radio\" name=\"prisonnier\" value=\"non\"> Non</label>"],
      faux: [
        { t: "<label><input type=\"radio\" name=\"oui\" value=\"oui\"> Oui</label>\n<label><input type=\"radio\" name=\"non\" value=\"non\"> Non</label>", non: "Deux noms, donc deux groupes : il peut encore cocher les deux." },
        { t: "<label><input type=\"checkbox\" name=\"prisonnier\" value=\"oui\"> Oui</label>\n<label><input type=\"checkbox\" name=\"prisonnier\" value=\"non\"> Non</label>", non: "Des cases à cocher : rien ne l'empêche de tout cocher. Il ne s'en prive pas." },
        { t: "<label><input type=\"radio\" name=\"prisonnier\"> Oui</label>\n<label><input type=\"radio\" name=\"prisonnier\"> Non</label>", non: "Sans valeur, les deux répondent « on ». Impossible de savoir lequel il a choisi." }
      ],
      preuve: { lang: "web", essai: ["const r = $$(\"input[type=radio]\"); r.forEach(x => x.click()); console.log(\"Choix : \" + (r.map(x => x.value).join(\" ou \") || \"aucun bouton radio\"))", "console.log(\"Cochés à la fin : \" + r.filter(x => x.checked).length + \", étiquetés : \" + r.filter(x => x.labels.length).length)"], sortie: "Choix : oui ou non\nCochés à la fin : 1, étiquetés : 2" },
      indices: ["Le type du champ, c'est <code>radio</code>.", "Ce qui les rend exclusifs, c'est leur <code>name</code> commun.", "Deux lignes jumelles. Seuls changent <code>value</code>, et le mot qu'on lit."],
      reussite: "Le rond du bas se noircit tout seul. Non. Il n'est pas prisonnier. « Alors pourquoi il ne sort pas ? » dit Tison.",
      trouve: "Même <code>name</code>, un seul choix. Et il a répondu : non."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« La vraie question, maintenant, dit la Fileuse. Avec beaucoup de place. Et qu'il ne puisse pas nous renvoyer une feuille blanche. »",
      demande: "Un <code>form</code> : l'étiquette <strong>Que fais-tu là ?</strong>, une grande zone de texte <code>reponse</code>, obligatoire, et un bouton.",
      reponses: ["<form action=\"/marge\" method=\"post\">\n  <label for=\"reponse\">Que fais-tu là ?</label>\n  <textarea id=\"reponse\" name=\"reponse\" required></textarea>\n  <button>Envoyer</button>\n</form>"],
      faux: [
        { t: "<form>\n  <label for=\"reponse\">Que fais-tu là ?</label>\n  <textarea id=\"reponse\" name=\"reponse\"></textarea>\n  <button>Envoyer</button>\n</form>", non: "Il a renvoyé une feuille blanche. Rien ne l'en empêchait." },
        { t: "<form>\n  <label for=\"reponse\">Que fais-tu là ?</label>\n  <input type=\"text\" id=\"reponse\" name=\"reponse\" required>\n  <button>Envoyer</button>\n</form>", non: "Une seule petite ligne ! Il lui faut de la place." },
        { t: "<form>\n  <label for=\"reponse\">Que fais-tu là ?</label>\n  <textarea id=\"reponse\" name=\"reponse\" required></textarea>\n</form>", non: "Et comment l'envoie-t-il ? Il manque de quoi appuyer." },
        { t: "<form>\n  <label for=\"question\">Que fais-tu là ?</label>\n  <textarea id=\"reponse\" name=\"reponse\" required></textarea>\n  <button>Envoyer</button>\n</form>" }
      ],
      preuve: { lang: "web", essai: ["const z = $(\"textarea\"); console.log(\"Question : \" + (z.labels && z.labels[0] ? z.labels[0].textContent.trim() : \"détachée, ou sans grande zone\"))", "console.log(\"Il envoie une feuille blanche :\"); $(\"button\").click()", "console.log(\"Il écrit, puis il envoie :\"); z.value = \"…\"; $(\"button\").click()"], sortie: "Question : Que fais-tu là ?\nIl envoie une feuille blanche :\n✋ envoi bloqué : reponse\nIl écrit, puis il envoie :\n↻ envoyé : la page se recharge" },
      indices: ["Trois choses dans le formulaire : l'étiquette, la zone, le bouton.", "La grande zone s'appelle <code>textarea</code> : elle s'ouvre et elle se ferme.", "Pour rendre un champ obligatoire, un seul mot suffit, dans sa balise."],
      reussite: "Toute la nuit, on entend gratter. Au matin, la zone est pleine, du haut en bas. De blanc. « Il écrit en blanc sur du blanc, dit Tison. C'est malin, ça. »"
    }
  ],
  fin: "La Fileuse pose ses huit pattes sur la feuille, et lit au toucher. « <em>Je m'appelle Filigrane. J'attends quelqu'un. Il a dit qu'il revenait ce soir.</em> » Elle tâte plus bas. Sous cette ligne, il y a la même. Et dessous, la même. Et encore. Des centaines de fois.",
  acquis: "Tu sais construire un formulaire, et attacher chaque question à son champ.",
  suite: "Cent vingt volets. Demain soir, Maître Volet monte à cet étage, lanterne à la main, et il passera juste derrière la toile. « Pas de couleurs, pas de mouvement, elle n'est même pas finie, dit la Fileuse. Mais elle peut au moins tenir debout. On reprend tout. »"
};

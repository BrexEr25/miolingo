/* MioLingo · Francés para hispanohablantes (A1 → B2, MCER).
   Gramática según los descriptores del MCER y el formato del DELF (France Éducation international).
   En cada ejercicio la PRIMERA opción es la correcta; la app las baraja. */
window.ML = window.ML || { courses: {} };
ML.courses.fr = { id: "fr", name: "Francés", native: "Français", voice: "fr-FR", voice2: "fr-CA", dir: "ltr", color: "#3d5af1",
  levels: ["A1", "A2", "B1", "B2"],
  grade: { max: 100, pass: 50, pct: false, src: "DELF, sobre 100" },
  exams: { A1: "DELF A1", A2: "DELF A2", B1: "DELF B1", B2: "DELF B2 (el más pedido por universidades francesas)", C1: "DALF C1 · también TCF y TEF (pruebas de nivel)" },
  links: [["France Éducation international (DELF/DALF)", "https://www.france-education-international.fr/"]],
  units: [
    { id: "fr-a1-1", lv: "A1", t: "Saludos y presentarse",
      tip: "<p><b>être</b> (ser/estar): je <b>suis</b>, tu <b>es</b>, il/elle <b>est</b>.</p><p>Presentarse: <b>Je m'appelle</b> Ana. · <b>Je viens d'</b>Espagne. · <b>Enchanté(e)</b>.</p><p><b>Bonjour</b> sirve todo el día hasta la tarde; por la noche, <b>bonsoir</b>.</p>",
      ex: [
        { t: "pairs", p: [["bonjour", "buenos días"], ["merci", "gracias"], ["au revoir", "adiós"], ["oui", "sí"], ["s'il vous plaît", "por favor"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["Je m'appelle Ana.", "Je suis appelle Ana.", "Mon appelle Ana."], e: "s'appeler: je m'appelle." },
        { t: "gap", s: "Je ___ espagnol.", o: ["suis", "es", "est"], e: "être: je suis, tu es, il est." },
        { t: "gap", s: "Tu ___ d'où ?", o: ["es", "suis", "est"], e: "Tu es d'où ? = ¿De dónde eres? (informal)." },
        { t: "build", es: "Vengo de España.", w: ["Je", "viens", "d'Espagne"], x: ["suis", "de", "la"], e: "venir: je viens. «de» + vocal → d'." },
        { t: "listen", say: "Comment ça va ?", w: ["Comment", "ça", "va"], x: ["vas", "est", "tu"], e: "Comment ça va ? = ¿Qué tal?" },
        { t: "mc", q: "«Enchanté» significa…", o: ["Encantado (de conocerte)", "Hasta luego", "Lo siento"], e: "Una mujer lo escribe «enchantée» (se pronuncia igual)." },
        { t: "write", es: "Gracias, adiós.", ac: ["Merci, au revoir"], e: "Merci, au revoir." }
      ] },
    { id: "fr-a1-2", lv: "A1", t: "Números, edad y familia",
      tip: "<p><b>avoir</b> (tener): j'<b>ai</b>, tu <b>as</b>, il/elle <b>a</b>, nous <b>avons</b>, vous <b>avez</b>, ils <b>ont</b>.</p><p>La edad va con <i>avoir</i>, como en español: <b>J'ai vingt ans</b>.</p><p>Posesivos: <b>mon</b> frère, <b>ma</b> sœur, <b>mes</b> parents (delante de vocal, mon: <b>mon</b> amie).</p>",
      ex: [
        { t: "pairs", p: [["un", "uno"], ["deux", "dos"], ["trois", "tres"], ["dix", "diez"], ["vingt", "veinte"]] },
        { t: "gap", s: "J'___ vingt ans.", o: ["ai", "suis", "a"], e: "La edad se dice con avoir: j'ai vingt ans." },
        { t: "gap", s: "Elle ___ deux frères.", o: ["a", "as", "est"], e: "il/elle a." },
        { t: "gap", s: "C'est ___ sœur.", o: ["ma", "mon", "mes"], e: "sœur es femenino singular → ma." },
        { t: "gap", s: "Ce sont ___ parents.", o: ["mes", "mon", "ma"], e: "Plural → mes." },
        { t: "mc", q: "«J'habite à Paris» significa…", o: ["Vivo en París", "Trabajo en París", "Voy a París"], e: "habiter = vivir." },
        { t: "build", es: "Tengo un hermano y una hermana.", w: ["J'ai", "un", "frère", "et", "une", "sœur"], x: ["suis", "des", "mon"], e: "J'ai un frère et une sœur." },
        { t: "listen", say: "Quel âge as-tu ?", w: ["Quel", "âge", "as-tu"], x: ["es-tu", "ans", "quelle"], e: "¿Cuántos años tienes?" },
        { t: "write", es: "Tengo veinte años.", ac: ["J'ai vingt ans", "J'ai 20 ans"], e: "J'ai vingt ans." },
        { t: "read", p: "Je m'appelle Léa. J'ai vingt-cinq ans et j'habite à Lyon avec mon frère, Hugo. Hugo est étudiant. Moi, je suis infirmière.", q: "¿Quién es estudiante?", o: ["Hugo", "Léa", "Los dos"], e: "«Hugo est étudiant»; Léa es enfermera." }
      ] },
    { id: "fr-a1-3", lv: "A1", t: "La vida diaria",
      tip: "<p>Verbos en -er: je parl<b>e</b>, tu parl<b>es</b>, il parl<b>e</b>, nous parl<b>ons</b>, vous parl<b>ez</b>, ils parl<b>ent</b>.</p><p>Negación: <b>ne</b> + verbo + <b>pas</b>: je <b>ne</b> travaille <b>pas</b>.</p><p><b>aller</b>: je vais, tu vas, il va, nous allons, vous allez, ils vont.</p><p>La hora: il est huit heures <b>et demie</b> (8:30).</p>",
      ex: [
        { t: "gap", s: "Nous ___ français.", o: ["parlons", "parlez", "parle"], e: "nous → -ons." },
        { t: "gap", s: "Je n'___ pas le café.", o: ["aime", "aimes", "aimons"], e: "je aime → j'aime; en negativa: je n'aime pas." },
        { t: "mc", q: "Elige la negación correcta:", o: ["Je ne travaille pas le dimanche.", "Je travaille ne pas le dimanche.", "Je pas travaille le dimanche."], e: "ne + verbo + pas." },
        { t: "gap", s: "Vous ___ au cinéma ce soir ?", o: ["allez", "allons", "vont"], e: "vous allez." },
        { t: "gap", s: "Il est huit heures et ___.", o: ["demie", "moitié", "trente"], e: "8:30 = huit heures et demie (o huit heures trente)." },
        { t: "build", es: "Me levanto a las siete.", w: ["Je", "me", "lève", "à", "sept", "heures"], x: ["lève-moi", "en", "les"], e: "se lever: je me lève." },
        { t: "listen", say: "Qu'est-ce que tu fais le week-end ?", w: ["Qu'est-ce", "que", "tu", "fais", "le", "week-end"], x: ["fait", "faites", "la"], e: "¿Qué haces el fin de semana?" },
        { t: "write", es: "No hablo alemán.", ac: ["Je ne parle pas allemand", "Je ne parle pas l'allemand"], e: "Je ne parle pas allemand." },
        { t: "pairs", p: [["lundi", "lunes"], ["mardi", "martes"], ["mercredi", "miércoles"], ["jeudi", "jueves"], ["vendredi", "viernes"]] },
        { t: "read", p: "Marc travaille dans une banque. Il commence à neuf heures et finit à dix-sept heures. Le soir, il fait du sport ou il regarde la télévision. Le samedi, il ne travaille pas : il va au marché avec sa femme.", q: "¿Qué hace Marc los sábados?", o: ["Va al mercado con su mujer", "Trabaja en el banco", "Hace deporte por la mañana"], e: "«Le samedi… il va au marché avec sa femme»." }
      ] },
    { id: "fr-a2-1", lv: "A2", t: "El passé composé",
      tip: "<p><b>avoir / être + participio</b>: j'<b>ai mangé</b>, je <b>suis allé(e)</b>.</p><p>Con <b>être</b> van los verbos de movimiento y cambio de estado (aller, venir, partir, arriver, naître, mourir…) y los pronominales. Con <i>être</i>, el participio concuerda: elle est allé<b>e</b>, nous sommes parti<b>s</b>.</p><p>Participios irregulares: fait, pris, vu, eu, été, écrit.</p><p>Negación: je <b>n'</b>ai <b>pas</b> vu.</p>",
      ex: [
        { t: "gap", s: "Hier, j'___ mangé une pizza.", o: ["ai", "suis", "avais"], e: "manger va con avoir: j'ai mangé." },
        { t: "gap", s: "Elle est ___ à Madrid en 2020.", o: ["allée", "allé", "allés"], e: "Con être, el participio concuerda con el sujeto: elle est allée." },
        { t: "gap", s: "Nous ___ partis à huit heures.", o: ["sommes", "avons", "êtes"], e: "partir va con être: nous sommes partis." },
        { t: "mc", q: "Elige la frase correcta:", o: ["Je n'ai pas vu le film.", "Je n'ai vu pas le film.", "Je ne pas ai vu le film."], e: "La negación rodea al auxiliar: n'ai pas vu." },
        { t: "gap", s: "Ils ont ___ une lettre.", o: ["écrit", "écrivé", "écrits"], e: "écrire → écrit." },
        { t: "build", es: "Ayer fuimos a la playa.", w: ["Hier", "nous", "sommes", "allés", "à", "la", "plage"], x: ["avons", "allé", "au"], al: ["Hier nous sommes allées à la plage"], e: "aller + être; plural: allés." },
        { t: "listen", say: "Tu as fini tes devoirs ?", w: ["Tu", "as", "fini", "tes", "devoirs"], x: ["es", "finis", "ton"], e: "¿Has terminado los deberes?" },
        { t: "write", es: "He perdido mis llaves.", ac: ["J'ai perdu mes clés", "J'ai perdu mes clefs"], e: "perdre → perdu." },
        { t: "pairs", p: [["faire", "fait"], ["prendre", "pris"], ["voir", "vu"], ["avoir", "eu"], ["être", "été"]] },
        { t: "read", p: "Samedi dernier, Paul et Julie sont allés à la montagne. Ils sont partis tôt le matin et ils ont marché pendant cinq heures. Le soir, ils ont dîné dans un petit restaurant. Ils sont rentrés très fatigués, mais contents.", q: "¿Cómo volvieron?", o: ["Muy cansados, pero contentos", "Enfadados", "Temprano por la mañana"], e: "«très fatigués, mais contents»." }
      ] },
    { id: "fr-a2-2", lv: "A2", t: "El imparfait y los recuerdos",
      tip: "<p><b>Imparfait</b>: raíz de <i>nous</i> en presente + -ais, -ais, -ait, -ions, -iez, -aient (nous parlons → je parl<b>ais</b>). Être: j'<b>étais</b>.</p><p>Se usa para describir, hablar de costumbres y del contexto: Quand j'étais petit, je jouais…</p><p>El <b>passé composé</b> cuenta la acción puntual que ocurre: Je lisais quand le téléphone <b>a sonné</b>.</p>",
      ex: [
        { t: "gap", s: "Quand j'étais petit, je ___ au foot tous les jours.", o: ["jouais", "ai joué", "joue"], e: "Costumbre en el pasado → imparfait." },
        { t: "gap", s: "Il ___ beau quand nous sommes sortis.", o: ["faisait", "a fait", "fait"], e: "Descripción del tiempo → imparfait." },
        { t: "gap", s: "Je lisais quand le téléphone ___.", o: ["a sonné", "sonnait", "sonne"], e: "Acción puntual que interrumpe → passé composé." },
        { t: "mc", q: "Elige la frase correcta:", o: ["Avant, nous habitions à Lille.", "Avant, nous habitons à Lille.", "Avant, nous habitaient à Lille."], e: "nous habitions (imparfait)." },
        { t: "gap", s: "Tu ___ fatigué hier soir ?", o: ["étais", "es", "été"], e: "être en imparfait: tu étais." },
        { t: "build", es: "Cuando era niña, vivía en el campo.", w: ["Quand", "j'étais", "petite", "j'habitais", "à", "la", "campagne"], x: ["je", "suis", "habité"], e: "Dos descripciones del pasado → imparfait." },
        { t: "listen", say: "Il faisait très froid ce matin-là.", w: ["Il", "faisait", "très", "froid", "ce", "matin-là"], x: ["fait", "chaud", "était"], e: "Hacía mucho frío aquella mañana." },
        { t: "write", es: "Antes leía mucho.", ac: ["Avant, je lisais beaucoup", "Autrefois, je lisais beaucoup", "Avant je lisais beaucoup"], e: "lire → nous lisons → je lisais." },
        { t: "read", p: "Quand ma grand-mère était jeune, il n'y avait pas de téléphone portable. Pour parler avec ses amies, elle écrivait des lettres ou elle allait chez elles à vélo. Un jour, elle a rencontré mon grand-père sur la route : son vélo était cassé et il l'a aidée.", q: "¿Cómo conoció la abuela al abuelo?", o: ["Él la ayudó cuando se le rompió la bici", "Le escribió una carta", "Se llamaron por teléfono"], e: "«son vélo était cassé et il l'a aidée»." }
      ] },
    { id: "fr-a2-3", lv: "A2", t: "El futuro y los planes",
      tip: "<p><b>Futur proche</b>: aller + infinitivo: je <b>vais partir</b>.</p><p><b>Futur simple</b>: infinitivo + -ai, -as, -a, -ons, -ez, -ont (je parler<b>ai</b>). Irregulares: aller → <b>ir</b>-, faire → <b>fer</b>-, être → <b>ser</b>-, avoir → <b>aur</b>-, venir → <b>viendr</b>-.</p><p>Países: <b>en</b> France / Italie (femeninos), <b>au</b> Portugal / Canada (masculinos), <b>aux</b> États-Unis.</p><p>Pronombres: le, la, les van delante del verbo: je <b>la</b> connais.</p>",
      ex: [
        { t: "gap", s: "Ce soir, je ___ regarder un film.", o: ["vais", "vas", "va"], e: "Futur proche: je vais + infinitivo." },
        { t: "gap", s: "L'année prochaine, nous ___ au Canada.", o: ["irons", "allerons", "iront"], e: "aller → ir-: nous irons." },
        { t: "gap", s: "Je voudrais habiter ___ Portugal.", o: ["au", "en", "à"], e: "Portugal es masculino → au." },
        { t: "gap", s: "Elle part ___ Italie demain.", o: ["en", "au", "à la"], e: "Italie es femenino → en." },
        { t: "gap", s: "Tu connais Marie ? — Oui, je ___ connais bien.", o: ["la", "le", "lui"], e: "Complemento directo femenino → la." },
        { t: "build", es: "Mañana va a llover.", w: ["Demain", "il", "va", "pleuvoir"], x: ["pleut", "fait", "vais"], e: "Futur proche: il va pleuvoir." },
        { t: "listen", say: "Qu'est-ce que tu feras après tes études ?", w: ["Qu'est-ce", "que", "tu", "feras", "après", "tes", "études"], x: ["fera", "faire", "les"], e: "faire → fer-: tu feras." },
        { t: "write", es: "Te llamaré mañana.", ac: ["Je t'appellerai demain", "Je vais t'appeler demain"], e: "appeler → j'appellerai." },
        { t: "pairs", p: [["bientôt", "pronto"], ["demain", "mañana"], ["la semaine prochaine", "la semana que viene"], ["ce soir", "esta noche"], ["plus tard", "más tarde"]] },
        { t: "read", p: "Salut Inès ! Grande nouvelle : en septembre, je vais faire un stage à Montréal pendant six mois. Je partirai le 2 et je logerai chez une famille québécoise. Tu viendras me voir ?", q: "¿Dónde se alojará?", o: ["Con una familia de Quebec", "En un hotel", "En casa de Inès"], e: "«je logerai chez une famille québécoise»." }
      ] },
    { id: "fr-b1-1", lv: "B1", t: "El subjuntivo",
      tip: "<p>Se forma con la raíz de <i>ils</i> en presente + -e, -es, -e, -ions, -iez, -ent: ils finissent → que je finiss<b>e</b>.</p><p>Irregulares: être → que je <b>sois</b>; avoir → que j'<b>aie</b>; faire → que je <b>fasse</b>; aller → que j'<b>aille</b>; venir → que je <b>vienne</b>.</p><p>Tras <b>il faut que, vouloir que, bien que, pour que, avant que</b>, emociones y dudas.</p><p>¡Ojo! <b>Je pense que</b> + indicativo; <b>je ne pense pas que</b> + subjuntivo.</p>",
      ex: [
        { t: "gap", s: "Il faut que tu ___ tes devoirs.", o: ["fasses", "fais", "feras"], e: "il faut que + subjuntivo: que tu fasses." },
        { t: "gap", s: "Je veux que vous ___ à l'heure.", o: ["soyez", "êtes", "serez"], e: "vouloir que + subjuntivo: que vous soyez." },
        { t: "gap", s: "Bien qu'il ___ malade, il est venu.", o: ["soit", "est", "était"], e: "bien que + subjuntivo." },
        { t: "gap", s: "Je pense qu'elle ___ raison.", o: ["a", "ait", "avoir"], e: "penser que en afirmativa → indicativo." },
        { t: "gap", s: "Je ne pense pas qu'elle ___ raison.", o: ["ait", "a", "aura"], e: "En negativa → subjuntivo." },
        { t: "mc", q: "Elige la frase correcta:", o: ["Je suis content que tu viennes.", "Je suis content que tu viens.", "Je suis content que tu venir."], e: "Emoción + que → subjuntivo." },
        { t: "build", es: "Es necesario que nos vayamos.", w: ["Il", "faut", "que", "nous", "partions"], x: ["partons", "qu'il", "faire"], e: "partir → que nous partions." },
        { t: "listen", say: "J'aimerais que tu m'aides.", w: ["J'aimerais", "que", "tu", "m'aides"], x: ["aides", "me", "aider"], e: "Me gustaría que me ayudaras." },
        { t: "write", es: "Quiero que vengas.", ac: ["Je veux que tu viennes", "Je voudrais que tu viennes"], e: "venir → que tu viennes." },
        { t: "read", p: "Chers parents, pour que la sortie scolaire se passe bien, il est indispensable que chaque élève apporte un pique-nique et des chaussures de marche. Il faut aussi que vous signiez l'autorisation avant vendredi.", q: "¿Qué deben hacer los padres?", o: ["Firmar la autorización antes del viernes", "Acompañar a los alumnos", "Pagar la excursión"], e: "«Il faut aussi que vous signiez l'autorisation avant vendredi»." }
      ] },
    { id: "fr-b1-2", lv: "B1", t: "Pronombres y, en y relativos",
      tip: "<p><b>y</b> sustituye un lugar o «à + cosa»: Je vais à Paris → J'<b>y</b> vais. Je pense à mes vacances → J'<b>y</b> pense.</p><p><b>en</b> sustituye «de + cosa» o una cantidad: J'ai deux enfants → J'<b>en</b> ai deux.</p><p>Relativos: <b>qui</b> (sujeto), <b>que</b> (complemento directo), <b>où</b> (lugar o tiempo), <b>dont</b> (de + …): le livre <b>dont</b> je t'ai parlé.</p>",
      ex: [
        { t: "gap", s: "Tu vas à la piscine ? — Oui, j'___ vais demain.", o: ["y", "en", "la"], e: "Lugar → y." },
        { t: "gap", s: "Tu as des enfants ? — Oui, j'___ ai deux.", o: ["en", "y", "les"], e: "Cantidad → en." },
        { t: "gap", s: "Je pense à mes vacances. → J'___ pense.", o: ["y", "en", "lui"], e: "penser à + cosa → y." },
        { t: "gap", s: "C'est le livre ___ je t'ai parlé.", o: ["dont", "que", "où"], e: "parler de → dont." },
        { t: "gap", s: "La ville ___ je suis né est petite.", o: ["où", "que", "dont"], e: "Lugar → où." },
        { t: "gap", s: "Le film ___ j'ai vu hier était génial.", o: ["que", "qui", "dont"], e: "Complemento directo de «voir» → que." },
        { t: "build", es: "Es la chica que vive al lado.", w: ["C'est", "la", "fille", "qui", "habite", "à", "côté"], x: ["que", "dont", "où"], e: "Sujeto del verbo habiter → qui." },
        { t: "listen", say: "Il n'y en a plus.", w: ["Il", "n'y", "en", "a", "plus"], x: ["y", "pas", "la"], e: "Ya no queda (de eso)." },
        { t: "write", es: "Hablamos de ello mañana.", ac: ["On en parle demain", "Nous en parlons demain", "On en parlera demain", "Nous en parlerons demain"], e: "parler de quelque chose → en parler." },
        { t: "read", p: "Le quartier où j'habite a beaucoup changé. Il y avait une boulangerie dont tout le monde parlait ; elle a fermé l'an dernier. À sa place, il y a maintenant un café qui attire beaucoup d'étudiants.", q: "¿Qué hay ahora donde estaba la panadería?", o: ["Una cafetería con muchos estudiantes", "Otra panadería", "Un local vacío"], e: "«À sa place, il y a maintenant un café qui attire beaucoup d'étudiants»." }
      ] },
    { id: "fr-b1-3", lv: "B1", t: "El condicional y las hipótesis",
      tip: "<p><b>Conditionnel</b>: raíz del futuro + terminaciones del imparfait: je voudr<b>ais</b>, je pourr<b>ais</b>, j'aimer<b>ais</b>.</p><p>Hipótesis: <b>si + imparfait → conditionnel</b> (Si j'avais le temps, j'apprendrais…). <b>si + présent → futur</b> (Si tu viens, nous irons…).</p><p>Nunca futuro ni condicional justo después de «si».</p><p>Consejo: <b>Tu devrais</b>… · <b>À ta place, je</b>…</p>",
      ex: [
        { t: "gap", s: "Si j'avais le temps, j'___ le piano.", o: ["apprendrais", "apprendrai", "apprenais"], e: "si + imparfait → conditionnel." },
        { t: "gap", s: "Si tu viens, nous ___ au restaurant.", o: ["irons", "irions", "allions"], e: "si + présent → futur." },
        { t: "gap", s: "À ta place, je ___ avec lui.", o: ["parlerais", "parlerai", "parlais"], e: "Consejo → conditionnel." },
        { t: "gap", s: "Tu ___ te reposer un peu.", o: ["devrais", "devriez", "devrait"], e: "tu devrais = deberías." },
        { t: "mc", q: "«Je voudrais un café, s'il vous plaît» es…", o: ["Una petición educada", "Una orden", "Un recuerdo del pasado"], e: "El condicional suaviza las peticiones." },
        { t: "gap", s: "S'il ___ beau demain, on ira à la plage.", o: ["fait", "faisait", "fera"], e: "Después de «si» nunca futuro: s'il fait beau." },
        { t: "build", es: "Si fuera rico, viajaría.", w: ["Si", "j'étais", "riche", "je", "voyagerais"], x: ["serais", "voyagerai", "suis"], e: "si + imparfait, conditionnel." },
        { t: "listen", say: "Pourriez-vous m'aider, s'il vous plaît ?", w: ["Pourriez-vous", "m'aider", "s'il", "vous", "plaît"], x: ["Pouvez", "aidez", "te"], e: "¿Podría ayudarme, por favor?" },
        { t: "write", es: "Me gustaría vivir en Francia.", ac: ["J'aimerais vivre en France", "J'aimerais habiter en France", "Je voudrais vivre en France", "Je voudrais habiter en France"], e: "J'aimerais / Je voudrais + infinitivo." },
        { t: "read", p: "« Si je gagnais au loto, je ne changerais pas grand-chose », explique Nadia. « J'achèterais peut-être une maison plus grande, mais je garderais mon travail : j'aime trop mes collègues ! »", q: "¿Qué haría Nadia?", o: ["Seguiría trabajando", "Dejaría su trabajo", "Se iría a vivir lejos"], e: "«je garderais mon travail»." }
      ] },
    { id: "fr-b2-1", lv: "B2", t: "La voz pasiva y la nominalización",
      tip: "<p><b>Pasiva</b>: être + participio (concuerda): La lettre <b>a été écrite</b> par…</p><p><b>se faire + infinitivo</b>: Il s'est fait arrêter.</p><p><b>Nominalización</b> (muy útil en la producción escrita del DELF B2): augmenter → l'<b>augmentation</b>; ouvrir → l'<b>ouverture</b>; décider → la <b>décision</b>.</p>",
      ex: [
        { t: "gap", s: "Le pont a été ___ en 1890.", o: ["construit", "construire", "construisait"], e: "Pasiva: a été + participio." },
        { t: "gap", s: "Les résultats seront ___ demain.", o: ["publiés", "publié", "publier"], e: "Concordancia con «les résultats» (masculino plural)." },
        { t: "gap", s: "Cette décision ___ par le directeur.", o: ["a été prise", "a pris", "était prenant"], e: "Pasiva en passé composé; prise concuerda con décision." },
        { t: "mc", q: "Nominaliza: «Les prix augmentent».", o: ["L'augmentation des prix", "L'augmentement des prix", "L'augmentage des prix"], e: "augmenter → l'augmentation." },
        { t: "gap", s: "L'___ du musée aura lieu en mai.", o: ["ouverture", "ouvrement", "ouvrage"], e: "ouvrir → l'ouverture (ouvrage = obra)." },
        { t: "gap", s: "Le voleur s'est fait ___ par la police.", o: ["arrêter", "arrêté", "arrêtant"], e: "se faire + infinitivo." },
        { t: "build", es: "La carta fue escrita por mi abuelo.", w: ["La", "lettre", "a", "été", "écrite", "par", "mon", "grand-père"], x: ["écrit", "est", "de"], e: "écrite concuerda con lettre." },
        { t: "listen", say: "Le projet a été accepté à l'unanimité.", w: ["Le", "projet", "a", "été", "accepté", "à", "l'unanimité"], x: ["est", "acceptée", "par"], e: "El proyecto fue aceptado por unanimidad." },
        { t: "write", es: "La reunión ha sido aplazada.", ac: ["La réunion a été reportée", "La réunion a été repoussée", "La réunion a été ajournée"], e: "reporter = aplazar; réunion es femenino → reportée." },
        { t: "read", p: "Le nouveau tramway, dont la construction avait été annoncée il y a dix ans, a finalement été inauguré lundi. Selon la mairie, la circulation automobile devrait être réduite d'environ 20 % dans le centre-ville.", q: "¿Qué espera el ayuntamiento?", o: ["Que se reduzca el tráfico de coches en el centro", "Construir otro tranvía en diez años", "Que el tráfico aumente un 20 %"], e: "«la circulation automobile devrait être réduite d'environ 20 %»." }
      ] },
    { id: "fr-b2-2", lv: "B2", t: "Conectores lógicos",
      tip: "<p>Causa: <b>car, puisque, grâce à</b> (positivo), <b>à cause de</b> (negativo).</p><p>Consecuencia: <b>donc, c'est pourquoi, si bien que</b> + indicativo.</p><p>Oposición y concesión: <b>pourtant, en revanche, alors que</b>; <b>malgré</b> + sustantivo; <b>bien que</b> + subjuntivo.</p><p>Finalidad: <b>pour / afin de</b> + infinitivo; <b>pour que / afin que</b> + subjuntivo.</p>",
      ex: [
        { t: "gap", s: "___ la pluie, le match a eu lieu.", o: ["Malgré", "Bien que", "Pourtant"], e: "malgré + sustantivo." },
        { t: "gap", s: "Il a réussi ___ à son travail acharné.", o: ["grâce", "à cause", "malgré"], e: "Causa positiva: grâce à." },
        { t: "gap", s: "Elle est restée chez elle, ___ elle avait de la fièvre.", o: ["car", "donc", "pourtant"], e: "car = porque (causa)." },
        { t: "gap", s: "Il a beaucoup travaillé ; ___, il n'a pas réussi l'examen.", o: ["pourtant", "donc", "ainsi"], e: "pourtant = sin embargo." },
        { t: "gap", s: "Je parle lentement ___ tout le monde me comprenne.", o: ["pour que", "parce que", "alors que"], e: "Finalidad con otro sujeto: pour que + subjuntivo." },
        { t: "gap", s: "Il pleuvait, ___ nous sommes restés à la maison.", o: ["si bien que", "bien que", "malgré"], e: "Consecuencia: si bien que + indicativo." },
        { t: "mc", q: "En «Il dort alors que je travaille», alors que expresa…", o: ["Oposición (mientras que)", "Causa", "Finalidad"], e: "alors que = mientras que (contraste)." },
        { t: "build", es: "Puesto que insistes, iré.", w: ["Puisque", "tu", "insistes", "j'irai"], x: ["Donc", "pourtant", "j'irais"], e: "puisque = puesto que." },
        { t: "write", es: "A pesar del frío, salimos.", ac: ["Malgré le froid, nous sommes sortis", "Malgré le froid, on est sortis", "Malgré le froid, nous sortons", "Malgré le froid, on sort"], e: "malgré + sustantivo." },
        { t: "read", p: "Le télétravail présente de nombreux avantages : il permet d'éviter les transports et offre une plus grande autonomie. Toutefois, certains salariés se sentent isolés. C'est pourquoi de nombreuses entreprises proposent désormais un modèle hybride, afin de concilier flexibilité et vie d'équipe.", q: "¿Por qué muchas empresas proponen un modelo híbrido?", o: ["Para combinar flexibilidad y vida de equipo", "Porque el teletrabajo es caro", "Porque los empleados lo rechazan"], e: "«afin de concilier flexibilité et vie d'équipe»." }
      ] },
    { id: "fr-b2-3", lv: "B2", t: "Opinar y argumentar",
      tip: "<p>En el DELF B2 se pide un texto argumentado. Expresiones útiles: <b>il me semble que, j'estime que, force est de constater que</b>.</p><p>Organizar: <b>d'une part… d'autre part; en premier lieu; en revanche; en effet</b> (confirma); <b>pour conclure</b>.</p><p>Matiz: <b>il est vrai que…, mais…</b>; <b>je doute que</b> + subjuntivo.</p>",
      ex: [
        { t: "mc", q: "¿Qué frase tiene el registro adecuado para un ensayo?", o: ["Force est de constater que la situation s'est aggravée.", "Franchement, c'est devenu vraiment nul.", "Bon ben, ça va de pire en pire, quoi."], e: "Registro formal (soutenu)." },
        { t: "gap", s: "D'une part, c'est pratique ; d'___ part, c'est cher.", o: ["autre", "une", "l'autre"], e: "d'une part… d'autre part." },
        { t: "gap", s: "Il est vrai que ce projet est ambitieux ; ___, il manque de financement.", o: ["en revanche", "en effet", "par exemple"], e: "Contraste → en revanche." },
        { t: "gap", s: "Il me semble que cette mesure ___ efficace.", o: ["est", "soit", "être"], e: "il me semble que + indicativo." },
        { t: "gap", s: "Je doute que cette solution ___ suffisante.", o: ["soit", "est", "sera"], e: "douter que + subjuntivo." },
        { t: "mc", q: "«En effet» sirve para…", o: ["Confirmar o justificar lo dicho", "Expresar oposición", "Concluir el texto"], e: "en effet = efectivamente, de hecho." },
        { t: "build", es: "En mi opinión, hay que actuar rápido.", w: ["À", "mon", "avis", "il", "faut", "agir", "vite"], x: ["Selon", "moi", "faire"], al: ["Selon moi il faut agir vite"], e: "À mon avis / Selon moi." },
        { t: "listen", say: "Je ne partage pas tout à fait votre point de vue.", w: ["Je", "ne", "partage", "pas", "tout", "à", "fait", "votre", "point", "de", "vue"], x: ["vos", "partager", "du"], e: "No comparto del todo su punto de vista." },
        { t: "write", es: "En conclusión, esta medida es necesaria.", ac: ["En conclusion, cette mesure est nécessaire", "Pour conclure, cette mesure est nécessaire"], e: "En conclusion / Pour conclure." },
        { t: "read", p: "Faut-il interdire les voitures dans les centres-villes ? Les partisans de cette mesure mettent en avant la réduction de la pollution et du bruit. Ses opposants, en revanche, craignent qu'elle ne pénalise les commerçants et les personnes qui habitent loin. Une interdiction progressive, accompagnée d'un meilleur réseau de transports publics, pourrait constituer un compromis.", q: "¿Qué propone el texto como término medio?", o: ["Una prohibición gradual con mejor transporte público", "Prohibir los coches de inmediato", "No cambiar nada"], e: "«Une interdiction progressive, accompagnée d'un meilleur réseau de transports publics»." }
      ] }

  ],
  test: {
    A1: [
      { t: "gap", s: "Comment tu t'___ ?", o: ["appelles", "appelle", "appeler"], e: "tu t'appelles." },
      { t: "gap", s: "J'ai vingt ___.", o: ["ans", "années", "âges"], e: "J'ai vingt ans." },
      { t: "gap", s: "Il y ___ un chat dans le jardin.", o: ["a", "est", "ont"], e: "il y a = hay." },
      { t: "mc", q: "«Il est midi» significa…", o: ["Son las doce del mediodía", "Es medianoche", "Es la una"], e: "midi = mediodía; minuit = medianoche." },
      { t: "lmc", say: "J'habite à Marseille avec ma sœur.", q: "¿Qué has oído?", o: ["Vive en Marsella con su hermana", "Trabaja en Marsella con su hermana", "Vive en Marsella con su madre"], e: "habiter = vivir; sœur = hermana." }
    ],
    A2: [
      { t: "gap", s: "Hier, nous ___ allés au cinéma.", o: ["sommes", "avons", "étions"], e: "aller → être: nous sommes allés." },
      { t: "gap", s: "Quand j'étais jeune, j'___ souvent à la mer.", o: ["allais", "suis allé", "vais"], e: "Costumbre en el pasado → imparfait." },
      { t: "gap", s: "Je vais ___ Espagne cet été.", o: ["en", "au", "à"], e: "Espagne es femenino → en." },
      { t: "gap", s: "Tu aimes le chocolat ? — Oui, je l'___.", o: ["adore", "adores", "adorer"], e: "je l'adore." },
      { t: "read", p: "Chère Sophie, je suis désolée, je ne peux pas venir samedi : ma fille est malade. On se voit la semaine prochaine ? Bises, Claire", q: "¿Por qué no puede ir Claire?", o: ["Su hija está enferma", "Tiene que trabajar", "Se va de viaje"], e: "«ma fille est malade»." }
    ],
    B1: [
      { t: "gap", s: "Il faut que vous ___ ce formulaire.", o: ["remplissiez", "remplissez", "remplirez"], e: "il faut que + subjuntivo." },
      { t: "gap", s: "Si j'étais toi, j'___ ce poste.", o: ["accepterais", "accepterai", "acceptais"], e: "si + imparfait → conditionnel." },
      { t: "gap", s: "C'est la personne ___ je t'ai parlé.", o: ["dont", "que", "qui"], e: "parler de → dont." },
      { t: "gap", s: "Des fraises ? J'___ ai acheté un kilo.", o: ["en", "y", "les"], e: "Cantidad → en." },
      { t: "lmc", say: "Je regrette, mais le train de huit heures a été supprimé.", q: "¿Qué ha pasado?", o: ["Han cancelado el tren de las ocho", "El tren de las ocho va con retraso", "El tren de las ocho está lleno"], e: "supprimé = cancelado." }
    ],
    B2: [
      { t: "gap", s: "Bien qu'il ___ beaucoup travaillé, il n'a pas obtenu le poste.", o: ["ait", "a", "avait"], e: "bien que + subjuntivo pasado: qu'il ait travaillé." },
      { t: "gap", s: "___ la grève, les trains circulent normalement.", o: ["Malgré", "Bien que", "Puisque"], e: "malgré + sustantivo." },
      { t: "gap", s: "Je doute qu'il ___ la vérité.", o: ["dise", "dit", "dira"], e: "douter que + subjuntivo." },
      { t: "gap", s: "La décision a été ___ à l'unanimité.", o: ["prise", "pris", "prendre"], e: "Concordancia con décision (femenino)." },
      { t: "read", p: "Si la plupart des usagers saluent l'extension des pistes cyclables, certains commerçants regrettent la suppression de places de stationnement, qui, selon eux, aurait fait baisser leur chiffre d'affaires.", q: "¿Qué critican algunos comerciantes?", o: ["La eliminación de plazas de aparcamiento", "La ampliación de los horarios", "El precio de las bicicletas"], e: "«regrettent la suppression de places de stationnement»." }
    ]
  },
  /* Simulacros con el formato del DELF (France Éducation international): comprensión oral, comprensión escrita y
     estructuras de la lengua. Aprobado como en el DELF: 50/100 y al menos 5/25 (20 %) en cada parte.
     Las producciones oral y escrita del DELF no se pueden corregir automáticamente: practícalas aparte. */
  exam: {
    A1: { time: 25, pass: 50, minPart: 20, model: "Formato tipo DELF A1 (compréhension de l'oral, compréhension des écrits y lengua)", parts: [
      { name: "Compréhension de l'oral", items: [
        { t: "lmc", say: "Le magasin ouvre à neuf heures et ferme à dix-neuf heures.", q: "¿A qué hora cierra la tienda?", o: ["A las siete de la tarde", "A las nueve", "A las diez"], e: "dix-neuf heures = 19:00." },
        { t: "lmc", say: "Rendez-vous devant la gare, à midi.", q: "¿Dónde quedan?", o: ["Delante de la estación", "En el restaurante", "Detrás de la estación"], e: "devant = delante de." },
        { t: "lmc", say: "Un café et un croissant, s'il vous plaît.", q: "¿Qué pide?", o: ["Un café y un cruasán", "Un té y un cruasán", "Un café con leche"], e: "un café et un croissant." }
      ] },
      { name: "Compréhension des écrits", items: [
        { t: "read", p: "Bonjour Tom ! Je fais une fête samedi soir chez moi, à 20 heures. Apporte une boisson ! Julie", q: "¿Qué tiene que llevar Tom?", o: ["Una bebida", "Un regalo", "Comida"], e: "Apporte une boisson = trae una bebida." },
        { t: "mc", q: "¿Qué significa el cartel?", s: "FERMÉ LE LUNDI", o: ["Cierra los lunes", "Abre solo los lunes", "Cierra a mediodía"], e: "fermé = cerrado; le lundi = los lunes." },
        { t: "mc", q: "¿Qué significa el cartel?", s: "Interdit de fumer", o: ["Prohibido fumar", "Se puede fumar", "Zona de fumadores"], e: "interdit = prohibido." }
      ] },
      { name: "Structures de la langue", items: [
        { t: "gap", s: "Nous ___ en France.", o: ["habitons", "habitez", "habitent"], e: "nous → -ons." },
        { t: "gap", s: "Elle ___ un chien.", o: ["a", "as", "ont"], e: "elle a." },
        { t: "gap", s: "Je ne mange ___ de viande.", o: ["pas", "rien", "non"], e: "ne … pas." },
        { t: "gap", s: "Ma mère est ___.", o: ["française", "français", "françaises"], e: "Femenino singular: française." }
      ] }
    ] },
    A2: { time: 30, pass: 50, minPart: 20, model: "Formato tipo DELF A2 (compréhension de l'oral, compréhension des écrits y lengua)", parts: [
      { name: "Compréhension de l'oral", items: [
        { t: "lmc", say: "Attention, le train à destination de Lyon partira avec vingt minutes de retard.", q: "¿Qué pasa con el tren?", o: ["Sale con veinte minutos de retraso", "Está cancelado", "Sale veinte minutos antes"], e: "retard = retraso." },
        { t: "lmc", say: "Allô, c'est Marc. Je ne peux pas venir ce soir, je suis malade. On peut se voir jeudi ?", q: "¿Qué propone Marc?", o: ["Verse el jueves", "Verse esta noche", "No volver a verse"], e: "On peut se voir jeudi ?" },
        { t: "lmc", say: "Pour aller à la poste, prenez la deuxième rue à gauche, puis continuez tout droit.", q: "¿Cómo se llega a correos?", o: ["Segunda calle a la izquierda y todo recto", "Primera calle a la derecha", "Segunda a la derecha y luego girar"], e: "à gauche = a la izquierda; tout droit = todo recto." }
      ] },
      { name: "Compréhension des écrits", items: [
        { t: "read", p: "Appartement à louer : 2 pièces, 45 m², proche du métro, 750 € par mois charges comprises. Libre le 1er juin. Animaux non acceptés.", q: "¿Qué es cierto?", o: ["No se aceptan animales", "Los gastos no están incluidos", "Está lejos del metro"], e: "Animaux non acceptés; charges comprises = gastos incluidos." },
        { t: "read", p: "Salut Emma ! Merci pour ton invitation. Malheureusement, je ne pourrai pas venir à ton anniversaire parce que je pars en vacances avec mes parents. Je t'appelle à mon retour ! Lucas", q: "¿Por qué no irá Lucas?", o: ["Se va de vacaciones con sus padres", "Está enfermo", "Tiene que trabajar"], e: "je pars en vacances avec mes parents." }
      ] },
      { name: "Structures de la langue", items: [
        { t: "cloze", title: "Un week-end à Bordeaux", text: "Le week-end dernier, je [1] allée à Bordeaux avec mon amie Chloé. Nous [2] visité le centre-ville et nous avons mangé [3] un petit restaurant. Il [4] très beau, alors nous nous sommes promenées au bord de la Garonne. C'était [5] week-end génial !",
          g: [{ o: ["suis", "ai", "étais"], e: "aller va con être." }, { o: ["avons", "sommes", "étions"], e: "visiter va con avoir." }, { o: ["dans", "en", "sur"], e: "dans un restaurant." }, { o: ["faisait", "était", "avait"], e: "il faisait beau = hacía buen tiempo." }, { o: ["un", "une", "des"], e: "week-end es masculino." }] }
      ] }
    ] },
    B1: { time: 35, pass: 50, minPart: 20, model: "Formato tipo DELF B1 (compréhension de l'oral, compréhension des écrits y lengua)", parts: [
      { name: "Compréhension de l'oral", items: [
        { t: "lmc", say: "Suite à des travaux, la ligne 4 du métro sera fermée tout le week-end. Des bus remplaceront les trains entre les stations Châtelet et Montparnasse.", q: "¿Qué ocurrirá este fin de semana?", o: ["Autobuses sustituirán al metro en un tramo", "La línea 4 funcionará con normalidad", "Todas las líneas estarán cerradas"], e: "Des bus remplaceront les trains." },
        { t: "lmc", say: "Personnellement, je trouve que le film est un peu long, mais les acteurs sont excellents, donc je vous le conseille quand même.", q: "¿Qué opina de la película?", o: ["Es algo larga, pero la recomienda", "No la recomienda", "Los actores son malos"], e: "je vous le conseille quand même = se la recomiendo de todos modos." },
        { t: "lmc", say: "Nous recherchons des bénévoles pour aider à l'organisation du festival. Si vous êtes intéressé, inscrivez-vous avant le 15 mai.", q: "¿Qué deben hacer los interesados?", o: ["Inscribirse antes del 15 de mayo", "Comprar una entrada", "Llamar el 15 de mayo"], e: "inscrivez-vous avant le 15 mai." }
      ] },
      { name: "Compréhension des écrits", items: [
        { t: "read", pts: 2, p: "Depuis trois ans, l'association « Vélo pour tous » répare gratuitement les vélos des habitants du quartier. Les bénévoles, souvent des retraités, transmettent aussi leur savoir : chaque samedi matin, un atelier permet d'apprendre à réparer soi-même son vélo.", q: "¿Qué ofrece la asociación los sábados por la mañana?", o: ["Un taller para aprender a reparar la bici", "Bicis gratis", "Rutas en bici por el barrio"], e: "un atelier permet d'apprendre à réparer soi-même son vélo." },
        { t: "read", pts: 2, p: "Depuis trois ans, l'association « Vélo pour tous » répare gratuitement les vélos des habitants du quartier. Les bénévoles, souvent des retraités, transmettent aussi leur savoir.", q: "¿Quiénes son a menudo los voluntarios?", o: ["Personas jubiladas", "Estudiantes", "Mecánicos profesionales"], e: "des retraités = jubilados." }
      ] },
      { name: "Structures de la langue", items: [
        { t: "open", title: "Une lettre formelle", text: "Chère Madame, je vous écris [1] vous informer que je ne pourrai pas assister à la réunion de jeudi. En effet, je dois me rendre à Lyon pour un rendez-vous [2] je ne peux pas reporter. [3] vous remerciant par avance, je vous prie d'agréer, Madame, mes salutations distinguées.",
          g: [{ a: ["pour"], e: "pour + infinitivo (finalidad)." }, { a: ["que"], e: "Relativo complemento directo: que." }, { a: ["en"], e: "En vous remerciant… (gerundio)." }] },
        { t: "cloze", title: "Bonnes résolutions", text: "Si j'[1] plus de temps, je ferais du sport. Mon médecin dit qu'il faut que je [2] plus actif. Je pense que je [3] commencer la semaine prochaine.",
          g: [{ o: ["avais", "aurais", "ai"], e: "si + imparfait." }, { o: ["sois", "suis", "serai"], e: "il faut que + subjuntivo." }, { o: ["vais", "allais", "irais"], e: "je pense que + indicativo: je vais commencer." }] }
      ] }
    ] },
    B2: { time: 45, pass: 50, minPart: 20, model: "Formato tipo DELF B2 (compréhension de l'oral, compréhension des écrits y lengua)", parts: [
      { name: "Compréhension de l'oral", items: [
        { t: "lmc", say: "Contrairement à ce que l'on pourrait croire, les jeunes lisent toujours autant ; ce sont plutôt leurs supports de lecture qui ont changé.", q: "¿Qué afirma la persona que habla?", o: ["Los jóvenes leen lo mismo, pero en otros soportes", "Los jóvenes leen mucho menos", "Los jóvenes solo leen en papel"], e: "lisent toujours autant = siguen leyendo lo mismo." },
        { t: "lmc", say: "Si le gouvernement maintient cette réforme sans concertation, les syndicats ont d'ores et déjà annoncé une grève pour le mois prochain.", q: "¿Qué han anunciado los sindicatos?", o: ["Una huelga el mes que viene si se mantiene la reforma sin diálogo", "Que apoyan la reforma", "Una huelga hoy mismo"], e: "d'ores et déjà = desde ya; sans concertation = sin diálogo." },
        { t: "lmc", say: "Ce qui m'a frappé, ce n'est pas tant la taille du projet que le manque de consultation des habitants.", q: "¿Qué le llamó la atención?", o: ["Que no se consultara a los vecinos", "El tamaño del proyecto", "El coste del proyecto"], e: "ce n'est pas tant… que… = no tanto… como…" }
      ] },
      { name: "Compréhension des écrits", items: [
        { t: "read", pts: 2, p: "Longtemps considérée comme un simple loisir, la randonnée connaît aujourd'hui un véritable engouement. Les sentiers de montagne, autrefois fréquentés par une poignée de passionnés, voient désormais affluer des milliers de visiteurs chaque été. Si les élus locaux se réjouissent des retombées économiques, les associations de protection de la nature s'inquiètent de l'érosion des sols et du dérangement de la faune. Certaines communes ont déjà instauré des quotas journaliers sur les itinéraires les plus fréquentés, une mesure qui, bien qu'impopulaire, semble porter ses fruits.", q: "¿Qué preocupa a las asociaciones ecologistas?", o: ["La erosión del suelo y las molestias a la fauna", "La falta de turistas", "Los ingresos de los municipios"], e: "s'inquiètent de l'érosion des sols et du dérangement de la faune." },
        { t: "read", pts: 2, p: "Certaines communes ont déjà instauré des quotas journaliers sur les itinéraires les plus fréquentés, une mesure qui, bien qu'impopulaire, semble porter ses fruits.", q: "¿Qué han hecho algunos municipios?", o: ["Limitar el número de visitantes diarios en algunas rutas", "Cerrar todos los senderos", "Cobrar entrada"], e: "quotas journaliers = cupos diarios." },
        { t: "read", pts: 2, p: "…une mesure qui, bien qu'impopulaire, semble porter ses fruits.", q: "¿Cómo valora el texto esa medida?", o: ["Impopular, pero parece funcionar", "Popular y eficaz", "Inútil y cara"], e: "porter ses fruits = dar resultado." }
      ] },
      { name: "Structures de la langue", items: [
        { t: "cloze", title: "Économies d'énergie", text: "Le gouvernement a annoncé un plan [1] réduire la consommation d'énergie. [2] les critiques de l'opposition, le ministre a défendu cette mesure, [3] il juge indispensable. Il a toutefois reconnu qu'il faudrait que les entreprises [4] davantage soutenues. Les détails [5] présentés la semaine prochaine.",
          g: [{ o: ["visant à", "pour que", "bien que"], e: "visant à + infinitivo = destinado a." }, { o: ["Malgré", "Bien que", "Pourtant"], e: "malgré + sustantivo." }, { o: ["qu'", "dont", "laquelle"], e: "juger quelque chose → complemento directo: qu'." }, { o: ["soient", "sont", "seront"], e: "il faudrait que + subjuntivo." }, { o: ["seront", "soient", "sont été"], e: "Futuro pasivo: seront présentés." }] }
      ] }
    ] }
  }
};

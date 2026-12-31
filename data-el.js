/* MioLingo · Griego moderno para hispanohablantes (A1 → B2, MCER).
   Formato del Certificado de Griego (Πιστοποίηση Ελληνομάθειας, Centro de la Lengua Griega).
   Aprobado oficial: 50 de 100 y aprobar cada destreza (B2: mínimo 10 de 20 por parte).
   En cada ejercicio la PRIMERA opción es la correcta; la app las baraja. */
window.ML = window.ML || { courses: {} };
ML.courses.el = { id: "el", name: "Griego", native: "Ελληνικά", voice: "el-GR", dir: "ltr", color: "#1565c0",
    exams: { A1: "Certificado de griego (Ellinomatheia) A1 – Centro de la Lengua Griega", A2: "Ellinomatheia A2", B1: "Ellinomatheia B1", B2: "Ellinomatheia B2", C1: "Ellinomatheia C1" },
    links: [["Centro de la Lengua Griega (Ellinomatheia)", "https://www.greek-language.gr/"]],
    rom: { "Είμαι": "eímai", "από": "apó", "την": "tin", "Ισπανία": "Ispanía", "είναι": "eínai", "στην": "stin", "η": "i", "Χαίρω": "chaíro", "πολύ": "polý", "ευχαριστώ": "efcharistó", "ναι": "nai" , "Έχω": "écho", "Έχει": "échei", "έναν": "énan", "αδερφό": "aderfó", "αδερφή": "aderfí", "Η": "i", "Ο": "o", "μητέρα": "mitéra", "μου": "mou", "σου": "sou", "δασκάλα": "daskála", "Το": "to", "το": "to", "πρωί": "proí", "πίνω": "píno", "πίνει": "pínei", "καφέ": "kafé", "τσάι": "tsái", "Τι": "ti", "ώρα": "óra", "αρχίζει": "archízei", "μάθημα": "máthima", "Πότε": "póte" },
    levels: ["A1", "A2", "B1", "B2"],
    grade: { max: 100, pct: false, pass: 50, src: "Certificado de Griego (Ellinomatheia), sobre 100" },
    units: [
    { id: "el-a1-1", voc: [["Με λένε","me léne","me llamo"], ["Χαίρω πολύ","jéro polí","encantado/a"], ["Είμαι","íme","soy, estoy"], ["από","apó","de, desde"], ["Ισπανία","Ispanía","España"], ["Τι κάνεις;","ti kánis","¿qué tal?"]],
      lv: "A1", t: "Saludos y presentarse",
      tip: "<p>Alfabeto griego: 24 letras. Debajo de cada palabra verás cómo se lee.</p><p><b>¡Ojo!</b> <b>ναι</b> (nai) significa «sí» y <b>όχι</b> (óchi), «no».</p><p>El signo de interrogación griego es <b>;</b> (punto y coma).</p><p>Presentarse: <b>Με λένε</b> Άννα (me léne Ánna) · <b>Χαίρω πολύ</b> (encantado/a).</p>",
      ex: [
        { t: "pairs", p: [["γεια σου (geia sou)", "hola (a una persona)"], ["ευχαριστώ (efcharistó)", "gracias"], ["ναι (nai)", "sí"], ["όχι (óchi)", "no"], ["αντίο (antío)", "adiós"]] },
        { t: "mc", q: "«ναι» (nai) significa…", o: ["Sí", "No", "Nunca"], e: "Un clásico: ναι = sí; όχι = no." },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["Με λένε Άννα. (Me léne Ánna)", "Εγώ λένε Άννα. (Egó léne Ánna)", "Μου λένε Άννα. (Mou léne Ánna)"], e: "Με λένε = me llaman." },
        { t: "mc", q: "«Τι κάνεις;» (Ti káneis?) significa…", o: ["¿Qué tal? / ¿Cómo estás?", "¿Qué es esto?", "¿Cuánto cuesta?"], e: "El «;» final es la interrogación griega." },
        { t: "build", es: "Soy de España.", w: ["Είμαι", "από", "την", "Ισπανία"], x: ["είναι", "στην", "η"], e: "Είμαι = soy; los países llevan artículo: την Ισπανία." },
        { t: "listen", say: "Χαίρω πολύ", w: ["Χαίρω", "πολύ"], x: ["ευχαριστώ", "ναι"], e: "Χαίρω πολύ = encantado/a." }
      ] },
    { id: "el-a1-2", voc: [["έχω","éjo","tengo"], ["μου","mu","mi (va detrás: η μητέρα μου)"], ["είναι","íne","es, está"], ["χρονών","jronón","años (de edad)"], ["μένω","méno","vivo"], ["γονείς","gonís","padres"], ["δύο","dío","dos"], ["γιατρός","yatrós","médico/a"], ["δασκάλα","daskála","maestra"], ["μικρό","mikró","pequeño"]],
      lv: "A1", t: "Familia, artículos y έχω",
      tip: "<p>Artículos: <b>ο</b> (masc.: ο πατέρας), <b>η</b> (fem.: η μητέρα), <b>το</b> (neutro: το παιδί).</p><p>El posesivo va <b>detrás</b>: ο αδερφός <b>μου</b> (mi hermano), η μητέρα <b>σου</b> (tu madre).</p><p><b>έχω</b> (écho, tener): έχω, έχεις, έχει.</p>",
      ex: [
        { t: "pairs", p: [["ο πατέρας (o patéras)", "el padre"], ["η μητέρα (i mitéra)", "la madre"], ["ο αδερφός (o aderfós)", "el hermano"], ["η αδερφή (i aderfí)", "la hermana"], ["το παιδί (to paidí)", "el niño / la niña"]] },
        { t: "gap", s: "Εγώ ___ δύο αδερφούς. (Egó … dýo aderfoús)", o: ["έχω", "έχει", "έχεις"], e: "εγώ έχω (écho)." },
        { t: "mc", q: "¿Cómo se dice «mi madre»?", o: ["η μητέρα μου (i mitéra mou)", "μου η μητέρα (mou i mitéra)", "η μου μητέρα (i mou mitéra)"], e: "El posesivo va detrás del sustantivo." },
        { t: "gap", s: "___ παιδί είναι μικρό. (… paidí eínai mikró)", o: ["Το", "Ο", "Η"], e: "παιδί es neutro → το." },
        { t: "mc", q: "«Πόσων χρονών είσαι;» (Póson chronón eísai?) significa…", o: ["¿Cuántos años tienes?", "¿Cuántos hermanos tienes?", "¿Qué hora es?"], e: "χρονών = de años." },
        { t: "gap", s: "Η αδερφή ___ είναι γιατρός. (I aderfí … eínai giatrós)", o: ["μου", "μας είναι", "εγώ"], e: "Mi hermana → η αδερφή μου." },
        { t: "build", es: "Tengo un hermano.", w: ["Έχω", "έναν", "αδερφό"], x: ["Έχει", "αδερφή"], e: "Acusativo masculino: έναν αδερφό." },
        { t: "listen", say: "Η μητέρα μου είναι δασκάλα.", w: ["Η", "μητέρα", "μου", "είναι", "δασκάλα"], x: ["Ο", "σου"], e: "δασκάλα = maestra." },
        { t: "mc", q: "«Δεν έχω παιδιά» (Den écho paidiá) significa…", o: ["No tengo hijos", "Tengo dos hijos", "Mis hijos no están"], e: "δεν = no (ante el verbo)." },
        { tr: "Yia! Me léne Eléni. Íme 16 (dekaéxi) jronón ke méno sti Zesaloníki me tus gonís mu ke ton aderfó mu, ton Níko. O Níkos íne 10 (déka) jronón.", t: "read", p: "Γεια! Με λένε Ελένη. Είμαι 16 χρονών και μένω στη Θεσσαλονίκη με τους γονείς μου και τον αδερφό μου, τον Νίκο. Ο Νίκος είναι 10 χρονών.", q: "¿Cuántos años tiene Nikos?", o: ["10", "16", "6"], e: "Ο Νίκος είναι 10 χρονών." }
      ] },
    { id: "el-a1-3", voc: [["μιλάω","miláo","hablo"], ["ελληνικά","eliniká","griego (idioma)"], ["δουλεύω","dulévo","trabajo"], ["Ξυπνάω","xipnáo","me despierto"], ["στις","stis","a las (hora)"], ["πρωί","proí","mañana (parte del día)"], ["πίνω","píno","bebo"], ["κρέας","kréas","carne"], ["Φαρμακείο","farmakío","farmacia"], ["Δευτέρα","Deftéra","lunes"], ["Παρασκευή","Paraskeví","viernes"], ["Σάββατο","Sávato","sábado"], ["Κυριακή","Kiriakí","domingo"], ["κλειστό","klistó","cerrado"]],
      lv: "A1", t: "Rutina, horas y comida",
      tip: "<p>Verbos en <b>-ω</b>: δουλεύ<b>ω</b>, δουλεύ<b>εις</b>, δουλεύ<b>ει</b>, δουλεύ<b>ουμε</b>. Verbos en <b>-άω</b>: μιλ<b>άω</b>, μιλ<b>άς</b>, μιλ<b>άει</b>.</p><p>Horas: <b>Τι ώρα είναι;</b> – <b>Είναι οκτώ</b>. A las ocho: <b>στις οκτώ</b>.</p>",
      ex: [
        { t: "pairs", p: [["ψωμί (psomí)", "pan"], ["νερό (neró)", "agua"], ["τσάι (tsái)", "té"], ["καφές (kafés)", "café"], ["σούπα (soúpa)", "sopa"]] },
        { t: "gap", s: "Εγώ ___ ελληνικά. (Egó … elliniká)", o: ["μιλάω", "μιλάει", "μιλάς"], e: "εγώ μιλάω (miláo)." },
        { t: "gap", s: "Εμείς ___ σε γραφείο. (Emeís … se grafeío)", o: ["δουλεύουμε", "δουλεύει", "δουλεύω"], e: "εμείς → -ουμε." },
        { t: "gap", s: "Ξυπνάω ___ επτά. (Xypnáo … eptá)", o: ["στις", "στο", "σε η"], e: "A las + hora → στις." },
        { t: "mc", q: "«Ένα καφέ, παρακαλώ» (Éna kafé, parakaló) significa…", o: ["Un café, por favor", "Un té, gracias", "Dos cafés"], e: "παρακαλώ = por favor." },
        { t: "mc", q: "«Είναι τρεις και μισή» (Eínai treis kai misí) es…", o: ["Las 3:30", "Las 2:30", "Las 3:15"], e: "και μισή = y media." },
        { t: "build", es: "Por la mañana bebo café.", w: ["Το", "πρωί", "πίνω", "καφέ"], x: ["πίνει", "τσάι"], e: "το πρωί (to proí) = por la mañana." },
        { t: "listen", say: "Τι ώρα αρχίζει το μάθημα;", w: ["Τι", "ώρα", "αρχίζει", "το", "μάθημα"], x: ["Πότε", "η"], e: "¿A qué hora empieza la clase?" },
        { t: "mc", q: "«Δεν τρώω κρέας» (Den tróo kréas) significa…", o: ["No como carne", "No bebo agua", "Como pescado"], e: "τρώω = como." },
        { tr: "Farmakío. Deftéra – Paraskeví: 8:00 – 20:00. Sávato: 9:00 – 14:00. Kiriakí: klistó.", t: "read", p: "Φαρμακείο. Δευτέρα – Παρασκευή: 8:00 – 20:00. Σάββατο: 9:00 – 14:00. Κυριακή: κλειστό.", q: "¿Cuándo está cerrada la farmacia?", o: ["El domingo", "El sábado", "El lunes"], e: "Κυριακή: κλειστό." }
      ] },
    { id: "el-a2-1", lv: "A2", t: "Pasado (aoristo)",
      tip: "<p>Aoristo = pasado puntual: δούλεψα (trabajé), έφαγα (comí), πήγα (fui), είδα (vi).</p><p>Terminaciones: -α, -ες, -ε, -αμε, -ατε, -αν. En formas cortas se añade <b>ε-</b> acentuada: <b>έ</b>γραψα, <b>έ</b>παιξα.</p><p>Imperfecto = hábito: Όταν ήμουν μικρός, <b>έπαιζα</b> μπάλα.</p>",
      ex: [
        { t: "gap", s: "Χθες ___ στον κινηματογράφο.", o: ["πήγα", "πάω", "θα πάω"], e: "πηγαίνω → πήγα (fui)." },
        { t: "gap", s: "Χθες ___ ψάρι.", o: ["φάγαμε", "τρώμε", "θα φάμε"], e: "τρώω → φάγαμε (comimos)." },
        { t: "gap", s: "Τι ___ το Σαββατοκύριακο;", o: ["έκανες", "κάνεις", "θα κάνεις"], e: "κάνω → έκανες." },
        { t: "gap", s: "Η Μαρία ___ ένα γράμμα.", o: ["έγραψε", "γράφει", "γράψε"], e: "γράφω → έγραψε." },
        { t: "gap", s: "Όταν ήμουν παιδί, ___ πολύ ποδόσφαιρο.", o: ["έπαιζα", "έπαιξα χθες", "παίζω"], e: "Hábito pasado → imperfecto." },
        { t: "mc", q: "«Είδα μια ωραία ταινία» significa…", o: ["Vi una película bonita", "Veo una película bonita", "Veré una película bonita"], e: "βλέπω → είδα." },
        { t: "build", es: "El verano pasado fuimos a Creta.", w: ["Το", "περασμένο", "καλοκαίρι", "πήγαμε", "στην", "Κρήτη"], x: ["πάμε", "η"], e: "πήγαμε = fuimos." },
        { t: "listen", say: "Χθες αγόρασα ένα καινούργιο φόρεμα.", w: ["Χθες", "αγόρασα", "ένα", "καινούργιο", "φόρεμα"], x: ["αγοράζω", "μια"], e: "αγοράζω → αγόρασα." },
        { t: "write", es: "Ayer trabajé mucho.", ac: ["Χθες δούλεψα πολύ", "Δούλεψα πολύ χθες"], e: "δουλεύω → δούλεψα." },
        { tr: "Ayapití Ána, i diakopés ítan ipérojes! Kolimbúsame káze méra ke fágame polí psári. Móno tin Tetárti évrexe. Filiá, María", t: "read", p: "Αγαπητή Άννα, οι διακοπές ήταν υπέροχες! Κολυμπούσαμε κάθε μέρα και φάγαμε πολύ ψάρι. Μόνο την Τετάρτη έβρεξε. Φιλιά, Μαρία", q: "¿Qué pasó el miércoles?", o: ["Llovió", "Nadaron", "Comieron pescado"], e: "την Τετάρτη έβρεξε." }
      ] },
    { id: "el-a2-2", lv: "A2", t: "Ciudad, σε + artículo y direcciones",
      tip: "<p><b>σε</b> + artículo se contrae: σε + τον = <b>στον</b>, σε + την = <b>στην</b>, σε + το = <b>στο</b>.</p><p>Πάω <b>στο</b> σούπερ μάρκετ. Μένω <b>στην</b> Αθήνα.</p><p>Direcciones: <b>δεξιά</b>, <b>αριστερά</b>, <b>ευθεία</b>, <b>απέναντι από</b>, <b>δίπλα σε</b>.</p>",
      ex: [
        { t: "gap", s: "Μένω ___ Αθήνα.", o: ["στην", "στον", "στο"], e: "η Αθήνα → στην." },
        { t: "gap", s: "Πάω ___ γιατρό.", o: ["στον", "στην", "στο"], e: "ο γιατρός → στον." },
        { t: "gap", s: "Το βιβλίο είναι ___ τραπέζι.", o: ["στο", "στον", "στην"], e: "το τραπέζι → στο." },
        { t: "gap", s: "Πηγαίνω στη δουλειά με ___.", o: ["το λεωφορείο", "λεωφορείο το", "στο λεωφορείο με"], e: "με το λεωφορείο." },
        { t: "gap", s: "Το φαρμακείο είναι ___ στην τράπεζα.", o: ["δίπλα", "απέναντι από", "ευθεία"], e: "δίπλα σε = al lado de." },
        { t: "mc", q: "«Ευθεία» significa…", o: ["Todo recto", "A la derecha", "Enfrente"], e: "δεξιά = derecha; αριστερά = izquierda." },
        { t: "build", es: "Correos está enfrente del parque.", w: ["Το", "ταχυδρομείο", "είναι", "απέναντι", "από", "το", "πάρκο"], x: ["δίπλα", "στο"], e: "απέναντι από = enfrente de." },
        { t: "listen", say: "Στρίψτε αριστερά και μετά πηγαίνετε ευθεία.", w: ["Στρίψτε", "αριστερά", "και", "μετά", "πηγαίνετε", "ευθεία"], x: ["δεξιά", "πάμε"], e: "στρίψτε = gire." },
        { t: "write", es: "Voy en metro.", ac: ["Πάω με το μετρό", "Πηγαίνω με το μετρό"], e: "με το μετρό." },
        { tr: "Prosojí! Apó 3 éos 10 Maíu, lógo érgon, to leoforío 5 den stamatá stin platía Sindágmatos. Parakalúme jrisimopiíste ti stási «Párko».", t: "read", p: "Προσοχή! Από 3 έως 10 Μαΐου, λόγω έργων, το λεωφορείο 5 δεν σταματά στην πλατεία Συντάγματος. Παρακαλούμε χρησιμοποιήστε τη στάση «Πάρκο».", q: "¿Qué deben hacer los pasajeros?", o: ["Usar la parada «Parque»", "Coger el autobús 3", "Esperar hasta el 10 de mayo"], e: "χρησιμοποιήστε τη στάση «Πάρκο»." }
      ] },
    { id: "el-a2-3", lv: "A2", t: "Gustos y comparar",
      tip: "<p><b>μου αρέσει</b> (me gusta) / <b>μου αρέσουν</b> (me gustan).</p><p>Comparativo: <b>πιο</b> + adjetivo + <b>από</b>: πιο μεγάλος από. Irregulares: καλός → <b>καλύτερος</b>.</p><p>Superlativo: <b>ο πιο</b> … : ο πιο ψηλός.</p>",
      ex: [
        { t: "gap", s: "Μου ___ η ελληνική μουσική.", o: ["αρέσει", "αρέσουν", "αρέσω"], e: "Singular → αρέσει." },
        { t: "gap", s: "Μου ___ τα γλυκά.", o: ["αρέσουν", "αρέσει", "αρέσεις"], e: "Plural → αρέσουν." },
        { t: "gap", s: "Το τρένο είναι πιο γρήγορο ___ το λεωφορείο.", o: ["από", "σαν", "με"], e: "πιο … από." },
        { t: "gap", s: "Αυτό το εστιατόριο είναι ___ από εκείνο.", o: ["καλύτερο", "πιο καλύτερο", "καλότερο"], e: "καλό → καλύτερο." },
        { t: "gap", s: "Η Αθήνα είναι η ___ μεγάλη πόλη της Ελλάδας.", o: ["πιο", "πολύ", "από"], e: "Superlativo: η πιο μεγάλη." },
        { t: "mc", q: "«Προτιμώ τη θάλασσα από το βουνό» significa…", o: ["Prefiero el mar a la montaña", "Me gusta la montaña", "Vivo en el mar"], e: "προτιμώ = prefiero." },
        { t: "build", es: "Este piso es más barato que aquel.", w: ["Αυτό", "το", "διαμέρισμα", "είναι", "πιο", "φτηνό", "από", "εκείνο"], x: ["σαν", "ακριβό"], e: "πιο φτηνό από." },
        { t: "listen", say: "Μου αρέσει πολύ να διαβάζω.", w: ["Μου", "αρέσει", "πολύ", "να", "διαβάζω"], x: ["αρέσουν", "εγώ"], e: "μου αρέσει να + verbo." },
        { t: "write", es: "Me gusta el café.", ac: ["Μου αρέσει ο καφές", "Μου αρέσει ο καφές."], e: "Μου αρέσει ο καφές." },
        { tr: "Diamérisma A: 55 tetragoniká métra, 600 evró ton mína, kéndro. Diamérisma B: 70 tetragoniká métra, 520 evró ton mína, 20 leptá apó to kéndro.", t: "read", p: "Διαμέρισμα Α: 55 τ.μ., 600 ευρώ τον μήνα, κέντρο. Διαμέρισμα Β: 70 τ.μ., 520 ευρώ τον μήνα, 20 λεπτά από το κέντρο.", q: "¿Qué es cierto?", o: ["El B es más grande y más barato", "El A es más grande", "El B está en el centro"], e: "Β: 70 m², 520 euros." }
      ] },
    { id: "el-b1-1", lv: "B1", t: "Futuro, subjuntivo y condicional",
      tip: "<p>Futuro: <b>θα</b> + verbo. Continuo: θα γράφω; puntual: θα <b>γράψω</b>.</p><p>Subjuntivo con <b>να</b>: Θέλω <b>να πάω</b>. Πρέπει <b>να φύγεις</b>.</p><p>Condicional: <b>θα</b> + imperfecto: Αν είχα χρόνο, <b>θα ταξίδευα</b>.</p>",
      ex: [
        { t: "gap", s: "Αύριο ___ δουλέψω όλη μέρα.", o: ["θα", "να", "έχω"], e: "Futuro: θα + verbo." },
        { t: "gap", s: "Θέλω ___ μάθω ελληνικά.", o: ["να", "θα", "ότι"], e: "θέλω να." },
        { t: "gap", s: "Αν είχα χρόνο, θα σε ___.", o: ["βοηθούσα", "βοηθήσω", "βοηθάω"], e: "Condicional: θα + imperfecto." },
        { t: "gap", s: "Πρέπει ___ φύγω νωρίς.", o: ["να", "θα", "που"], e: "πρέπει να." },
        { t: "gap", s: "Νομίζω ___ έχει δίκιο.", o: ["ότι", "να", "αν"], e: "νομίζω ότι = creo que." },
        { t: "mc", q: "«Θα ήθελα έναν καφέ» significa…", o: ["Quisiera un café", "Quería un café ayer", "Querré un café"], e: "θα ήθελα = quisiera." },
        { t: "build", es: "Cuando termine la universidad, buscaré trabajo.", w: ["Όταν", "τελειώσω", "το", "πανεπιστήμιο,", "θα", "ψάξω", "δουλειά"], x: ["τελειώνω", "να"], e: "Όταν + subjuntivo puntual; θα ψάξω." },
        { t: "listen", say: "Στη θέση σου θα πήγαινα στον γιατρό.", w: ["Στη", "θέση", "σου", "θα", "πήγαινα", "στον", "γιατρό"], x: ["πάω", "να"], e: "Consejo: θα πήγαινα." },
        { t: "write", es: "Mañana iré a Atenas.", ac: ["Αύριο θα πάω στην Αθήνα", "Θα πάω στην Αθήνα αύριο"], e: "θα πάω." },
        { t: "read", p: "Σύμφωνα με πρόσφατη έρευνα, επτά στους δέκα Έλληνες θα ήθελαν να δουλεύουν από το σπίτι τουλάχιστον δύο μέρες την εβδομάδα. Πολλές εταιρείες, όμως, προτιμούν ακόμα τη δουλειά στο γραφείο.", q: "¿Qué prefieren muchas empresas?", o: ["El trabajo en la oficina", "El teletrabajo total", "Dos días libres"], e: "προτιμούν τη δουλειά στο γραφείο." }
      ] },
    { id: "el-b1-2", lv: "B1", t: "Pronombres y relativas",
      tip: "<p>Pronombres átonos antes del verbo: <b>τον / την / το</b> ξέρω. Con imperativo, después: Δώσ' <b>το μου</b>.</p><p>Relativo invariable <b>που</b>: ο άνθρωπος <b>που</b> είδα. Formal: <b>ο οποίος, η οποία, το οποίο</b>.</p>",
      ex: [
        { t: "gap", s: "Ξέρεις τη Μαρία; – Ναι, ___ ξέρω.", o: ["την", "τον", "το"], e: "Femenino → την." },
        { t: "gap", s: "Πού είναι το κλειδί; – Δεν ___ βρίσκω.", o: ["το", "τον", "την"], e: "Neutro → το." },
        { t: "gap", s: "Ο άνθρωπος ___ μου μίλησε είναι γιατρός.", o: ["που", "ότι", "αν"], e: "Relativo → που." },
        { t: "gap", s: "Η πόλη στην ___ μένω είναι μικρή.", o: ["οποία", "οποίο", "οποίος"], e: "η πόλη → η οποία (στην οποία)." },
        { t: "gap", s: "___ μου το βιβλίο, σε παρακαλώ.", o: ["Δώσε", "Δίνω", "Να δίνεις"], e: "Imperativo: δώσε." },
        { t: "mc", q: "«Σου το είπα χθες» significa…", o: ["Te lo dije ayer", "Me lo dijiste ayer", "Se lo dije ayer"], e: "σου = a ti; το = lo." },
        { t: "build", es: "El libro que lees es interesante.", w: ["Το", "βιβλίο", "που", "διαβάζεις", "είναι", "ενδιαφέρον"], x: ["ότι", "οποίος"], e: "που = que." },
        { t: "listen", say: "Δεν ξέρω αν θα έρθει αύριο.", w: ["Δεν", "ξέρω", "αν", "θα", "έρθει", "αύριο"], x: ["ότι", "να"], e: "αν = si (pregunta indirecta)." },
        { t: "write", es: "No lo sé.", ac: ["Δεν ξέρω", "Δεν το ξέρω"], e: "Δεν (το) ξέρω." },
        { t: "read", p: "Το μουσείο, το οποίο άνοιξε το 1902, παραμένει κλειστό για ανακαίνιση μέχρι τον Μάρτιο. Τα βιβλία της βιβλιοθήκης του μπορείτε να τα επιστρέψετε στο παράρτημα δίπλα στον σταθμό.", q: "¿Dónde se pueden devolver los libros?", o: ["En la sucursal junto a la estación", "En el museo", "No se pueden devolver hasta marzo"], e: "στο παράρτημα δίπλα στον σταθμό." }
      ] },
    { id: "el-b1-3", lv: "B1", t: "Opinar y argumentar",
      tip: "<p>Opinar: <b>Κατά τη γνώμη μου</b>, <b>Πιστεύω ότι</b>, <b>Από τη μία … από την άλλη</b>.</p><p>Acuerdo: <b>Συμφωνώ</b> / <b>Διαφωνώ</b>. Matizar: <b>εν μέρει</b> (en parte).</p><p>Causa y consecuencia: <b>γιατί / επειδή</b>, <b>γι' αυτό</b>.</p>",
      ex: [
        { t: "gap", s: "___ τη γνώμη μου, είναι καλή ιδέα.", o: ["Κατά", "Για", "Με"], e: "Κατά τη γνώμη μου = en mi opinión." },
        { t: "gap", s: "Πιστεύω ___ έχεις δίκιο.", o: ["ότι", "να", "αν"], e: "πιστεύω ότι." },
        { t: "gap", s: "Έβρεχε, γι' ___ μείναμε σπίτι.", o: ["αυτό", "αυτός", "αυτή"], e: "γι' αυτό = por eso." },
        { t: "gap", s: "Δεν ήρθε ___ ήταν άρρωστος.", o: ["επειδή", "γι' αυτό", "ότι"], e: "επειδή = porque." },
        { t: "gap", s: "Συμφωνώ μαζί σου εν ___.", o: ["μέρει", "μέρος", "μέρη"], e: "εν μέρει = en parte." },
        { t: "mc", q: "«Από τη μία… από την άλλη…» sirve para…", o: ["Presentar dos puntos de vista", "Dar una orden", "Contar un recuerdo"], e: "= por un lado… por otro…" },
        { t: "build", es: "No estoy de acuerdo contigo.", w: ["Δεν", "συμφωνώ", "μαζί", "σου"], x: ["διαφωνώ", "εσύ"], e: "Δεν συμφωνώ = Διαφωνώ." },
        { t: "listen", say: "Από τη μία είναι βολικό, από την άλλη είναι ακριβό.", w: ["Από", "τη", "μία", "είναι", "βολικό,", "από", "την", "άλλη", "είναι", "ακριβό"], x: ["φτηνό", "πρώτη"], e: "βολικό = cómodo." },
        { t: "write", es: "En mi opinión, es caro.", ac: ["Κατά τη γνώμη μου, είναι ακριβό", "Κατά τη γνώμη μου είναι ακριβό"], e: "Κατά τη γνώμη μου, είναι ακριβό." },
        { t: "read", p: "Πολλές πόλεις συζητούν αν πρέπει να απαγορευτούν τα αυτοκίνητα στο κέντρο. Οι υποστηρικτές λένε ότι ο αέρας θα γίνει πιο καθαρός. Οι επικριτές πιστεύουν ότι τα καταστήματα θα χάσουν πελάτες.", q: "¿Qué temen los críticos?", o: ["Que las tiendas pierdan clientes", "Que el aire empeore", "Que haya más coches"], e: "θα χάσουν πελάτες." }
      ] },
    { id: "el-b2-1", lv: "B2", t: "Pasiva y participios",
      tip: "<p>Voz pasiva en <b>-ομαι</b>: χτίζω → χτίζ<b>εται</b> (se construye), χτίστηκε (fue construido).</p><p>Participio pasivo en <b>-μένος</b>: κλεισμένος, γραμμένος. Ενεργητική μετοχή en <b>-οντας</b>: διαβάζοντας (leyendo).</p>",
      ex: [
        { t: "gap", s: "Η γέφυρα ___ το 1950.", o: ["χτίστηκε", "έχτισε", "χτίζει"], e: "Pasiva aoristo: χτίστηκε." },
        { t: "gap", s: "Το μαγαζί είναι ___ την Κυριακή.", o: ["κλειστό", "κλείνοντας", "έκλεισε"], e: "Estado: κλειστό." },
        { t: "gap", s: "Άκουγε μουσική ___ φαγητό.", o: ["μαγειρεύοντας", "μαγειρεμένο", "μαγείρεψε"], e: "Gerundio: -οντας." },
        { t: "gap", s: "Τα αποτελέσματα θα ___ την επόμενη εβδομάδα.", o: ["ανακοινωθούν", "ανακοινώσουν τα", "ανακοινώνονταν"], e: "Futuro pasivo: θα ανακοινωθούν." },
        { t: "gap", s: "Το βιβλίο είναι ___ στα αγγλικά.", o: ["γραμμένο", "γράφοντας", "έγραψε"], e: "Participio: γραμμένο." },
        { t: "mc", q: "«Τελειώνοντας τη δουλειά, πήγε σπίτι» significa…", o: ["Al terminar el trabajo, se fue a casa", "Terminará el trabajo en casa", "No terminó el trabajo"], e: "-οντας = gerundio." },
        { t: "build", es: "La carta fue enviada ayer.", w: ["Το", "γράμμα", "στάλθηκε", "χθες"], x: ["έστειλε", "στέλνεται"], e: "στέλνω → στάλθηκε." },
        { t: "listen", say: "Η απόφαση θα παρθεί τον επόμενο μήνα.", w: ["Η", "απόφαση", "θα", "παρθεί", "τον", "επόμενο", "μήνα"], x: ["πάρει", "πάρθηκε"], e: "παίρνω απόφαση → θα παρθεί." },
        { t: "write", es: "La tienda está cerrada.", ac: ["Το μαγαζί είναι κλειστό", "Το κατάστημα είναι κλειστό"], e: "είναι κλειστό." },
        { t: "read", p: "Λόγω της αύξησης των τιμών της ενέργειας, πολλές επιχειρήσεις εξετάζουν την τετραήμερη εργασία. Τα πρώτα πειράματα έδειξαν ότι η παραγωγικότητα δεν μειώνεται απαραίτητα.", q: "¿Qué mostraron los experimentos?", o: ["Que la productividad no baja necesariamente", "Que la productividad sube siempre", "Que la energía es más barata"], e: "δεν μειώνεται απαραίτητα." }
      ] },
    { id: "el-b2-2", lv: "B2", t: "Conectores e hipótesis",
      tip: "<p>Concesión: <b>αν και</b> / <b>παρόλο που</b> (aunque), <b>ωστόσο</b> (sin embargo), <b>παρά</b> + acusativo (a pesar de).</p><p>Hipótesis pasada: <b>Αν είχα ξέρει</b>, <b>θα είχα έρθει</b>.</p><p>Cuanto más…: <b>όσο πιο</b> …, <b>τόσο πιο</b> …</p>",
      ex: [
        { t: "gap", s: "___ ήταν αργά, συνεχίσαμε να δουλεύουμε.", o: ["Αν και", "Επειδή", "Γι' αυτό"], e: "αν και = aunque." },
        { t: "gap", s: "Η πτήση ακυρώθηκε λόγω ___.", o: ["της ομίχλης", "η ομίχλη", "την ομίχλη"], e: "λόγω + genitivo." },
        { t: "gap", s: "Αν το ___ ξέρει, θα σου το είχα πει.", o: ["είχα", "έχω", "θα"], e: "Hipótesis pasada: αν είχα ξέρει." },
        { t: "gap", s: "Όσο περισσότερο εξασκείσαι, ___ καλύτερα μιλάς.", o: ["τόσο", "όσο", "πιο"], e: "όσο …, τόσο …" },
        { t: "gap", s: "Το σχέδιο είναι ενδιαφέρον· ___, κοστίζει πολύ.", o: ["ωστόσο", "επειδή", "αν και"], e: "ωστόσο = sin embargo." },
        { t: "mc", q: "«Παρά τη βροχή» significa…", o: ["A pesar de la lluvia", "Por la lluvia", "Antes de la lluvia"], e: "παρά + acusativo." },
        { t: "build", es: "Si hubiera llovido, nos habríamos quedado en casa.", w: ["Αν", "είχε", "βρέξει,", "θα", "είχαμε", "μείνει", "σπίτι"], x: ["βρέχει", "να"], e: "Hipótesis pasada." },
        { t: "listen", say: "Δεν μπορεί να αρνηθεί κανείς ότι τα μέσα κοινωνικής δικτύωσης άλλαξαν τη συμπεριφορά μας.", w: ["Δεν", "μπορεί", "να", "αρνηθεί", "κανείς", "ότι", "τα", "μέσα", "κοινωνικής", "δικτύωσης", "άλλαξαν", "τη", "συμπεριφορά", "μας"], x: ["αν", "αλλάζουν"], e: "Nadie puede negar que…" },
        { t: "write", es: "A pesar del frío, salimos.", ac: ["Παρά το κρύο, βγήκαμε", "Παρά το κρύο βγήκαμε", "Παρόλο το κρύο, βγήκαμε"], e: "Παρά το κρύο, βγήκαμε." },
        { t: "read", p: "Αν και οι σπουδές στο εξωτερικό προσφέρουν πολλά πλεονεκτήματα, δεν πρέπει να υποτιμάται το οικονομικό κόστος. Ωστόσο, οι υποτροφίες μπορούν να το μειώσουν σημαντικά.", q: "¿Qué pueden hacer las becas?", o: ["Reducir mucho el coste", "Eliminar las ventajas", "Sustituir los estudios"], e: "να το μειώσουν σημαντικά." }
      ] },
    { id: "el-b2-3", lv: "B2", t: "Estilo indirecto y registro formal",
      tip: "<p>Estilo indirecto con <b>ότι / πως</b>; el tiempo suele mantenerse: Είπε ότι <b>είναι</b> κουρασμένος / ότι <b>θα έρθει</b>.</p><p>Preguntas indirectas: <b>αν</b> (si): Με ρώτησε <b>αν</b> ξέρω.</p><p>Formal: 2.ª plural (<b>εσείς</b>); cartas: <b>Αξιότιμε κύριε</b>, <b>Με εκτίμηση</b>.</p>",
      ex: [
        { t: "gap", s: "Με ρώτησε ___ ξέρω τη διεύθυνσή του.", o: ["αν", "ότι", "να"], e: "Pregunta sí/no indirecta → αν." },
        { t: "gap", s: "Είπε ότι ___ αύριο.", o: ["θα τηλεφωνήσει", "τηλεφώνησε χθες", "να τηλεφωνεί"], e: "Se mantiene el futuro." },
        { t: "gap", s: "Ο υπουργός δήλωσε ότι η κατάσταση ___ υπό έλεγχο.", o: ["είναι", "να είναι", "θα ήταν είναι"], e: "Presente conservado." },
        { t: "gap", s: "Παρακαλούμε ___ στείλετε τα έγγραφα έως την Παρασκευή.", o: ["να", "θα", "ότι"], e: "παρακαλώ να." },
        { t: "gap", s: "Μπορείτε να με ___, παρακαλώ;", o: ["βοηθήσετε", "βοηθήσεις", "βοηθάω"], e: "Formal (εσείς): βοηθήσετε." },
        { t: "mc", q: "«Με εκτίμηση» se usa…", o: ["Para despedirse en una carta formal", "Para saludar a un amigo", "Para pedir perdón"], e: "= Atentamente." },
        { t: "build", es: "Me preguntó si vendría.", w: ["Με", "ρώτησε", "αν", "θα", "έρθω"], x: ["ότι", "να"], e: "αν θα έρθω." },
        { t: "listen", say: "Σύμφωνα με τον εκπρόσωπο της εταιρείας, εξετάζονται όλες οι επιλογές.", w: ["Σύμφωνα", "με", "τον", "εκπρόσωπο", "της", "εταιρείας,", "εξετάζονται", "όλες", "οι", "επιλογές"], x: ["εξετάζει", "την"], e: "σύμφωνα με = según." },
        { t: "write", es: "Dijo que estaba cansado.", ac: ["Είπε ότι ήταν κουρασμένος", "Είπε ότι είναι κουρασμένος", "Είπε πως ήταν κουρασμένος"], e: "Είπε ότι ήταν κουρασμένος." },
        { t: "read", p: "Αγαπητέ πελάτη, σας ενημερώνουμε ότι η παραγγελία σας έχει αποσταλεί. Σε περίπτωση που δεν την παραλάβετε εντός πέντε εργάσιμων ημερών, παρακαλούμε επικοινωνήστε με την εξυπηρέτηση πελατών.", q: "¿Qué debe hacer el cliente si no llega en cinco días?", o: ["Contactar con atención al cliente", "Hacer otro pedido", "Esperar otros cinco días"], e: "επικοινωνήστε με την εξυπηρέτηση πελατών." }
      ] }
  ],
  test: {
    A1: [
      { t: "mc", q: "«Πώς σε λένε;» (Pos se léne?) significa…", o: ["¿Cómo te llamas?", "¿Cómo estás?", "¿De dónde eres?"], e: "Πώς σε λένε;" },
      { tr: "Egó ___ apó tin Ispanía.", t: "gap", s: "Εγώ ___ από την Ισπανία.", o: ["είμαι", "είναι", "έχω"], e: "εγώ είμαι." },
      { tr: "___ mitéra mu íne yatrós.", t: "gap", s: "___ μητέρα μου είναι γιατρός.", o: ["Η", "Ο", "Το"], e: "μητέρα (fem.) → η." },
      { t: "mc", q: "«Πεινάω» (Peináo) significa…", o: ["Tengo hambre", "Tengo sed", "Tengo sueño"], e: "πεινάω = tengo hambre; διψάω = tengo sed." },
      { t: "lmc", say: "Μένω στην Πάτρα και δουλεύω σε μια τράπεζα.", q: "¿Qué has oído?", o: ["Vive en Patras y trabaja en un banco", "Estudia en Patras", "Vive en Atenas y trabaja en un banco"], e: "τράπεζα = banco." }
    ],
    A2: [
      { t: "gap", s: "Χθες ___ στη θάλασσα.", o: ["πήγαμε", "πάμε", "θα πάμε"], e: "Aoristo: πήγαμε." },
      { t: "gap", s: "Η γάτα κοιμάται ___ καναπέ.", o: ["στον", "στην", "στο"], e: "ο καναπές → στον." },
      { t: "gap", s: "Μου ___ τα βιβλία.", o: ["αρέσουν", "αρέσει", "αρέσω"], e: "Plural → αρέσουν." },
      { t: "gap", s: "Το τρένο είναι πιο γρήγορο ___ το αυτοκίνητο.", o: ["από", "σαν", "με"], e: "πιο … από." },
      { t: "lmc", say: "Το τρένο για τη Θεσσαλονίκη φεύγει από τη γραμμή επτά.", q: "¿De qué vía sale el tren?", o: ["De la 7", "De la 17", "De la 70"], e: "γραμμή επτά." }
    ],
    B1: [
      { t: "gap", s: "Θέλω ___ έρθεις μαζί μου.", o: ["να", "θα", "ότι"], e: "θέλω να." },
      { t: "gap", s: "Αν είχα χρόνο, θα ___ περισσότερο.", o: ["ταξίδευα", "ταξιδέψω", "ταξιδεύω"], e: "θα + imperfecto." },
      { t: "gap", s: "Ξέρεις τον Νίκο; – Ναι, ___ ξέρω.", o: ["τον", "την", "το"], e: "Masc. → τον." },
      { t: "gap", s: "Η γυναίκα ___ μένει δίπλα είναι δασκάλα.", o: ["που", "ότι", "αν"], e: "που." },
      { t: "lmc", say: "Αν και το ξενοδοχείο ήταν ακριβό, δεν μας άρεσε καθόλου η εξυπηρέτηση.", q: "¿Qué opinan del hotel?", o: ["Caro y con mal servicio", "Barato y con buen servicio", "Caro pero con buen servicio"], e: "δεν μας άρεσε η εξυπηρέτηση." }
    ],
    B2: [
      { t: "gap", s: "Το κτίριο ___ τον περασμένο αιώνα.", o: ["χτίστηκε", "έχτισε", "χτίζει"], e: "Pasiva aoristo." },
      { t: "gap", s: "Αν το είχα ξέρει, θα ___ έρθει.", o: ["είχα", "έχω", "να"], e: "θα είχα έρθει." },
      { t: "gap", s: "Με ρώτησε ___ θα έρθω.", o: ["αν", "ότι", "να"], e: "αν." },
      { t: "gap", s: "___ τις δυσκολίες, το έργο ολοκληρώθηκε.", o: ["Παρά", "Αν και", "Επειδή"], e: "παρά + acusativo." },
      { t: "lmc", say: "Το μέτρο, αν και προκάλεσε αντιδράσεις, οδήγησε σε σημαντική μείωση των ατυχημάτων.", q: "¿Qué se dice de la medida?", o: ["Fue polémica, pero redujo los accidentes", "Fue popular y no cambió nada", "Aumentó los accidentes"], e: "μείωση των ατυχημάτων." }
    ]
  },
  exam: {
    A1: { time: 25, pass: 50, minPart: 50, model: "Formato tipo Πιστοποίηση Ελληνομάθειας A1 (Centro de la Lengua Griega): κατανόηση προφορικού λόγου, κατανόηση γραπτού λόγου, χρήση της γλώσσας. Aprobado: 50 de 100 y cada parte aprobada.", parts: [
      { name: "Κατανόηση προφορικού λόγου", items: [
        { t: "lmc", say: "Το μάθημα των ελληνικών αρχίζει τη Δευτέρα στις εννιά, στην αίθουσα έξι.", q: "¿En qué aula es la clase?", o: ["En la 6", "En la 9", "En la 1"], e: "στην αίθουσα έξι." },
        { t: "lmc", say: "Ένα τσάι με λεμόνι και μια τυρόπιτα, παρακαλώ.", q: "¿Qué pide?", o: ["Un té con limón y una empanada de queso", "Un café y un bocadillo", "Agua con limón"], e: "τσάι με λεμόνι, τυρόπιτα." },
        { t: "lmc", say: "Μαμά, θα είμαι σπίτι στις οκτώ.", q: "¿A qué hora llega?", o: ["A las ocho", "A las siete", "A las once"], e: "στις οκτώ." }
      ] },
      { name: "Κατανόηση γραπτού λόγου", items: [
        { tr: "Yia su, Katerína! To Sávato éjo ta yenézliá mu. Éla sto spíti mu stis eptá. Fére musikí, se parakaló! Yiórgos", t: "read", p: "Γεια σου, Κατερίνα! Το Σάββατο έχω τα γενέθλιά μου. Έλα στο σπίτι μου στις επτά. Φέρε μουσική, σε παρακαλώ! Γιώργος", q: "¿Qué debe llevar Katerina?", o: ["Música", "Un regalo", "Comida"], e: "Φέρε μουσική." },
        { tr: "klistó", t: "mc", q: "¿Qué significa el cartel?", s: "ΚΛΕΙΣΤΟ", o: ["Cerrado", "Abierto", "Salida"], e: "κλειστό = cerrado; ανοιχτό = abierto." },
        { tr: "apagorévete to kápnizma", t: "mc", q: "¿Qué significa el cartel?", s: "ΑΠΑΓΟΡΕΥΕΤΑΙ ΤΟ ΚΑΠΝΙΣΜΑ", o: ["Prohibido fumar", "Zona de fumadores", "Prohibido el paso"], e: "απαγορεύεται = está prohibido." }
      ] },
      { name: "Χρήση της γλώσσας", items: [
        { tr: "Emís ___ stin Ispanía.", t: "gap", s: "Εμείς ___ στην Ισπανία.", o: ["μένουμε", "μένει", "μένω"], e: "εμείς μένουμε." },
        { tr: "Aftós ___ mia aderfí.", t: "gap", s: "Αυτός ___ μια αδερφή.", o: ["έχει", "έχω", "είναι"], e: "αυτός έχει." },
        { tr: "___ pedí pézi.", t: "gap", s: "___ παιδί παίζει.", o: ["Το", "Ο", "Η"], e: "παιδί → το." },
        { tr: "Den ___ kafé.", t: "gap", s: "Δεν ___ καφέ.", o: ["πίνω", "πίνει", "πίνουν"], e: "εγώ πίνω." }
      ] }
    ] },
    A2: { time: 30, pass: 50, minPart: 50, model: "Formato tipo Πιστοποίηση Ελληνομάθειας A2. Aprobado: 50 de 100 y cada parte aprobada.", parts: [
      { name: "Κατανόηση προφορικού λόγου", items: [
        { t: "lmc", say: "Προσοχή! Το τρένο από την Αθήνα για τη Θεσσαλονίκη έχει καθυστέρηση είκοσι λεπτών.", q: "¿Qué pasa con el tren?", o: ["Llega veinte minutos tarde", "Está cancelado", "Sale de la vía 20"], e: "καθυστέρηση = retraso." },
        { t: "lmc", say: "Καλημέρα σας, από το ιατρείο σας παίρνουμε. Το ραντεβού σας την Τρίτη ακυρώνεται. Μπορείτε να έρθετε την Πέμπτη στις δέκα;", q: "¿Qué le proponen?", o: ["Ir el jueves a las diez", "Ir el martes a las diez", "Llamar el jueves"], e: "την Πέμπτη στις δέκα." },
        { t: "lmc", say: "Δοκίμασα το μπλε μπουφάν, αλλά ήταν μικρό, γι' αυτό αγόρασα το μαύρο.", q: "¿Qué chaqueta compró?", o: ["La negra", "La azul", "Ninguna"], e: "αγόρασα το μαύρο." }
      ] },
      { name: "Κατανόηση γραπτού λόγου", items: [
        { tr: "Ómilos sizítisis káze Tetárti stis 18:00 sti dimotikí vivliozíki. I ísodos íne eléfzeri, o kafés kostízi 1 evró. Den jriázete engrafí.", t: "read", p: "Όμιλος συζήτησης κάθε Τετάρτη στις 18:00 στη δημοτική βιβλιοθήκη. Η είσοδος είναι ελεύθερη, ο καφές κοστίζει 1 ευρώ. Δεν χρειάζεται εγγραφή.", q: "¿Qué es cierto?", o: ["No hace falta inscribirse", "La entrada cuesta 1 euro", "Es solo los martes"], e: "Δεν χρειάζεται εγγραφή." },
        { tr: "Yia su, Sofía! Efjaristó ya tin prósklisi. Distijós tin Paraskeví den boró, yatí dulévo. Íse eléfzeri tin Kiriakí? Ána", t: "read", p: "Γεια σου, Σοφία! Ευχαριστώ για την πρόσκληση. Δυστυχώς την Παρασκευή δεν μπορώ, γιατί δουλεύω. Είσαι ελεύθερη την Κυριακή; Άννα", q: "¿Por qué no puede ir Anna el viernes?", o: ["Porque trabaja", "Porque está enferma", "Porque está de viaje"], e: "γιατί δουλεύω." },
        { t: "mc", q: "¿Qué significa «Εξαντλήθηκε»?", o: ["Agotado", "Rebajado", "Cerrado"], e: "εξαντλήθηκε = se agotó." }
      ] },
      { name: "Χρήση της γλώσσας", items: [
        { t: "gap", s: "Την περασμένη εβδομάδα ___ τη γιαγιά μου.", o: ["επισκέφτηκα", "επισκέπτομαι", "θα επισκεφτώ"], e: "Aoristo." },
        { t: "gap", s: "Το εστιατόριο είναι απέναντι ___ τον κινηματογράφο.", o: ["από", "σε", "με"], e: "απέναντι από." },
        { t: "gap", s: "Το καινούργιο μου κινητό είναι πιο ακριβό ___ το παλιό.", o: ["από", "σαν", "με"], e: "πιο … από." },
        { t: "gap", s: "Μαθαίνω ελληνικά, γιατί θέλω ___ δουλέψω στην Ελλάδα.", o: ["να", "θα", "ότι"], e: "θέλω να." }
      ] }
    ] },
    B1: { time: 35, pass: 50, minPart: 50, model: "Formato tipo Πιστοποίηση Ελληνομάθειας B1. Aprobado: 50 de 100 y cada parte aprobada.", parts: [
      { name: "Κατανόηση προφορικού λόγου", items: [
        { t: "lmc", say: "Λόγω ατυχήματος, η εθνική οδός Αθηνών – Κορίνθου είναι κλειστή και προς τις δύο κατευθύνσεις. Οι οδηγοί παρακαλούνται να ακολουθήσουν την παράκαμψη.", q: "¿Qué deben hacer los conductores?", o: ["Seguir el desvío", "Esperar en la autopista", "Ir más despacio"], e: "παράκαμψη = desvío." },
        { t: "lmc", say: "Κατά τη γνώμη μου, είναι καλό που τα μαθήματα αρχίζουν αργότερα. Το πρωί τα παιδιά είναι πιο ξεκούραστα και συγκεντρώνονται καλύτερα.", q: "¿Por qué le parece bien?", o: ["Los niños se concentran mejor", "Los profesores trabajan menos", "Las clases son más cortas"], e: "συγκεντρώνονται καλύτερα." },
        { t: "lmc", say: "Στην αρχή ήθελα να γίνω γιατρός, αλλά μετά από μια πρακτική σε ένα εργαστήριο κατάλαβα ότι προτιμώ να δουλεύω με τα χέρια μου.", q: "¿Qué descubrió?", o: ["Que prefiere un trabajo manual", "Que quiere ser médico", "Que no le gustan las prácticas"], e: "με τα χέρια μου." }
      ] },
      { name: "Κατανόηση γραπτού λόγου", items: [
        { t: "read", pts: 2, p: "Όλο και περισσότεροι νέοι στις μεγάλες πόλεις παραιτούνται από το δικό τους αυτοκίνητο. Προτιμούν τα κοινόχρηστα αυτοκίνητα, το ποδήλατο ή τα μέσα μαζικής μεταφοράς. Στα χωριά, όμως, το αυτοκίνητο παραμένει απαραίτητο.", q: "¿Qué pasa en los pueblos?", o: ["El coche sigue siendo imprescindible", "Se usa más el coche compartido", "Los jóvenes prefieren la bici"], e: "παραμένει απαραίτητο." },
        { t: "read", pts: 2, p: "Αξιότιμοι κύριοι, στις 12 Μαΐου αγόρασα από το ηλεκτρονικό σας κατάστημα μια καφετιέρα, η οποία δυστυχώς δεν λειτουργεί. Παρακαλώ να μου επιστρέψετε τα χρήματα ή να μου στείλετε μια καινούργια.", q: "¿Qué pide la persona?", o: ["Que le devuelvan el dinero o le envíen otra", "Que reparen la cafetera", "Un descuento"], e: "επιστρέψετε τα χρήματα ή στείλετε καινούργια." }
      ] },
      { name: "Χρήση της γλώσσας", items: [
        { t: "cloze", title: "Ένα email σε μια φίλη", text: "Αγαπητή Ιουλία, χαίρομαι πολύ [1] θα έρθεις να μας δεις το καλοκαίρι! Δεν ξέρω ακόμα [2] θα πάρω άδεια τον Ιούλιο. Μόλις το [3], θα σου γράψω. Το σπίτι [4] αγοράσαμε πέρσι είναι αρκετά μεγάλο για όλους. Τα λέμε σύντομα!",
          g: [{ o: ["που", "να", "αν"], e: "χαίρομαι που = me alegro de que." }, { o: ["αν", "ότι", "να"], e: "Pregunta indirecta → αν." }, { o: ["μάθω", "μαθαίνω", "έμαθα"], e: "Μόλις + subjuntivo puntual: μάθω." }, { o: ["που", "ότι", "αν"], e: "Relativo: που." }] }
      ] }
    ] },
    B2: { time: 45, pass: 50, minPart: 50, model: "Formato tipo Πιστοποίηση Ελληνομάθειας B2: cada destreza y el uso de la lengua valen 20 puntos. Aprobado: 50 de 100 y al menos 10 de 20 en cada parte.", parts: [
      { name: "Κατανόηση προφορικού λόγου", items: [
        { t: "lmc", say: "Οι έρευνες δείχνουν ότι η τηλεργασία δεν μειώνει καθόλου την παραγωγικότητα. Το πρόβλημα είναι μάλλον ότι τα όρια ανάμεσα στη δουλειά και τον ελεύθερο χρόνο γίνονται όλο και πιο θολά.", q: "¿Cuál es el problema según el audio?", o: ["Se difumina el límite entre trabajo y ocio", "Baja la productividad", "Se trabaja menos"], e: "πιο θολά = más difusos." },
        { t: "lmc", say: "Ποτέ δεν φανταζόμουν ότι θα γινόμουν εθελόντρια, αλλά από τότε που βοηθάω στην τράπεζα τροφίμων νιώθω ότι κάνω κάτι χρήσιμο.", q: "¿Qué siente la persona?", o: ["Que hace algo útil", "Que pierde el tiempo", "Que le pagan poco"], e: "κάτι χρήσιμο." },
        { t: "lmc", say: "Ο δήμος αποφάσισε να μην κατεδαφίσει τον παλιό ηλεκτρικό σταθμό, αλλά να τον μετατρέψει σε πολιτιστικό κέντρο.", q: "¿Qué ha decidido el ayuntamiento?", o: ["Convertir la central en un centro cultural", "Derribar la central", "Construir otra central"], e: "να μην κατεδαφίσει, αλλά να μετατρέψει." }
      ] },
      { name: "Κατανόηση γραπτού λόγου", items: [
        { t: "read", pts: 2, p: "Για πολύ καιρό το πλαστικό θεωρούνταν θαυματουργό υλικό: φτηνό, ελαφρύ και σχεδόν απεριόριστα εύπλαστο. Σήμερα όμως κυριαρχούν οι αμφιβολίες. Μικροπλαστικά έχουν βρεθεί στο πόσιμο νερό, στα τρόφιμα, ακόμη και στο ανθρώπινο αίμα.", q: "¿Qué ha cambiado?", o: ["Ahora predominan las dudas", "El plástico es más caro", "Ya no hay microplásticos"], e: "κυριαρχούν οι αμφιβολίες." },
        { t: "read", pts: 2, p: "Παρόλο που πολλά σούπερ μάρκετ έχουν καταργήσει τις πλαστικές σακούλες, οι ειδικοί αμφιβάλλουν αν αυτό αρκεί. Καθοριστική θα ήταν, κατά τη γνώμη τους, η μείωση των συσκευασιών γενικά και η επέκταση των συστημάτων επιστροφής.", q: "¿Qué sería decisivo según los expertos?", o: ["Reducir envases y ampliar los sistemas de devolución", "Prohibir solo las bolsas", "Reciclar más"], e: "μείωση συσκευασιών, συστήματα επιστροφής." }
      ] },
      { name: "Χρήση της γλώσσας", items: [
        { t: "cloze", title: "Η τετραήμερη εργασία", text: "Η τετραήμερη εβδομάδα εργασίας [1] αυτή την περίοδο σε αρκετές επιχειρήσεις. [2] τον αρχικό σκεπτικισμό, πολλοί εργαζόμενοι δηλώνουν πιο ικανοποιημένοι. Όσο πιο ξεκούραστοι είναι οι εργαζόμενοι, [3] λιγότερα λάθη κάνουν. Οι επικριτές, [4], υποστηρίζουν ότι το μοντέλο δεν ταιριάζει σε όλους τους κλάδους.",
          g: [{ o: ["δοκιμάζεται", "δοκιμάζει", "δοκίμασε"], e: "Pasiva presente: δοκιμάζεται." }, { o: ["Παρά", "Αν και", "Επειδή"], e: "παρά + acusativo." }, { o: ["τόσο", "όσο", "πιο"], e: "όσο …, τόσο …" }, { o: ["ωστόσο", "επειδή", "αν"], e: "ωστόσο = sin embargo." }] }
      ] }
    ] }
  }
};

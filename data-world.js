/* MioLingo · Otros idiomas (primeros pasos, nivel A1).
   Idiomas: los 10 más hablados del mundo (Ethnologue) + los 10 más hablados de la UE, sin repetir.
   El español no aparece como curso porque la app está en español.
   En cada ejercicio la PRIMERA opción es la correcta. «rom» da la transcripción de las fichas. */
window.ML = window.ML || { courses: {} };
(function () {
  const C = ML.courses;
  const greet = "Saludos y presentarse";

  C.fr = { id: "fr", name: "Francés", native: "Français", voice: "fr-FR", dir: "ltr", color: "#3d5af1",
    exams: { A1: "DELF A1", A2: "DELF A2", B1: "DELF B1", B2: "DELF B2 (el más pedido por universidades)", C1: "DALF C1 · también TCF y TEF (pruebas de nivel)" },
    links: [["France Éducation international (DELF/DALF)", "https://www.france-education-international.fr/"]],
    units: [{ id: "fr-a1-1", lv: "A1", t: greet,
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
      ] }] };

  C.de = { id: "de", name: "Alemán", native: "Deutsch", voice: "de-DE", dir: "ltr", color: "#e0a800",
    exams: { A1: "Goethe-Zertifikat A1 (Start Deutsch 1)", A2: "Goethe-Zertifikat A2 · telc Deutsch A2", B1: "Goethe-Zertifikat B1 · telc B1 · ÖSD B1", B2: "Goethe-Zertifikat B2 · telc B2 · TestDaF (TDN 3–4)", C1: "Goethe-Zertifikat C1 · TestDaF (TDN 4–5) · telc C1 Hochschule" },
    links: [["Goethe-Institut", "https://www.goethe.de/"]],
    units: [{ id: "de-a1-1", lv: "A1", t: greet,
      tip: "<p>Presentarse: <b>Ich heiße</b> Ana. · <b>Ich komme aus</b> Spanien. · <b>Freut mich!</b></p><p>Verbos: ich komm<b>e</b>, du komm<b>st</b>, er/sie komm<b>t</b>.</p><p>Con profesiones no se usa artículo: <b>Ich bin Student / Studentin</b>.</p><p><b>du</b> = tú · <b>Sie</b> = usted (siempre con mayúscula).</p>",
      ex: [
        { t: "pairs", p: [["Hallo", "hola"], ["danke", "gracias"], ["tschüss", "adiós"], ["ja", "sí"], ["bitte", "por favor"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["Ich heiße Ana.", "Ich bin heiße Ana.", "Mein heiße Ana."], e: "heißen = llamarse: ich heiße. (También: Mein Name ist Ana.)" },
        { t: "gap", s: "Ich ___ aus Spanien.", o: ["komme", "kommst", "kommt"], e: "ich komme, du kommst, er/sie kommt." },
        { t: "gap", s: "Wie ___ du?", o: ["heißt", "heiße", "heißen"], e: "du heißt: Wie heißt du? = ¿Cómo te llamas?" },
        { t: "build", es: "¿Cómo estás?", w: ["Wie", "geht", "es", "dir"], x: ["du", "bist", "Sie"], e: "Wie geht es dir? (con usted: Wie geht es Ihnen?)" },
        { t: "listen", say: "Ich wohne in Berlin.", w: ["Ich", "wohne", "in", "Berlin"], x: ["wohnst", "nach", "aus"], e: "wohnen in = vivir en." },
        { t: "mc", q: "«Freut mich!» significa…", o: ["¡Encantado/a!", "¡De nada!", "¡Perdón!"], e: "Freut mich = me alegra (conocerte)." },
        { t: "write", es: "Soy estudiante.", ac: ["Ich bin Student", "Ich bin Studentin"], e: "Sin artículo: Ich bin Student (hombre) / Studentin (mujer)." }
      ] }] };

  C.it = { id: "it", name: "Italiano", native: "Italiano", voice: "it-IT", dir: "ltr", color: "#12a37f",
    exams: { A1: "CILS A1 · CELI Impatto · PLIDA A1", A2: "CILS A2 · CELI 1 · PLIDA A2", B1: "CILS Uno (B1) · CELI 2 · PLIDA B1", B2: "CILS Due (B2) · CELI 3 · PLIDA B2", C1: "CILS Tre (C1) · CELI 4 · PLIDA C1" },
    links: [["CILS (Univ. de Siena)", "https://cils.unistrasi.it/"], ["CELI (Univ. de Perugia)", "https://www.cvcl.it/"]],
    units: [{ id: "it-a1-1", lv: "A1", t: greet,
      tip: "<p><b>essere</b>: io <b>sono</b>, tu <b>sei</b>, lui/lei <b>è</b>.</p><p>Presentarse: <b>Mi chiamo</b> Ana. · <b>Sono di</b> Madrid / <b>Sono spagnolo</b>. · <b>Piacere!</b></p><p>Ciudades con <b>a</b>: Abito <b>a</b> Madrid. Países con <b>in</b>: Abito <b>in</b> Spagna.</p><p><b>Buonasera</b> saluda por la tarde-noche; <b>buonanotte</b> es para despedirse antes de dormir.</p>",
      ex: [
        { t: "pairs", p: [["ciao", "hola / adiós"], ["grazie", "gracias"], ["arrivederci", "adiós"], ["sì", "sí"], ["per favore", "por favor"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["Mi chiamo Ana.", "Io chiamo Ana.", "Mi chiamo è Ana."], e: "chiamarsi: mi chiamo." },
        { t: "gap", s: "Io ___ spagnolo.", o: ["sono", "è", "sei"], e: "io sono, tu sei, lui è." },
        { t: "gap", s: "Tu di dove ___?", o: ["sei", "sono", "siamo"], e: "Di dove sei? = ¿De dónde eres?" },
        { t: "build", es: "Vivo en Madrid.", w: ["Abito", "a", "Madrid"], x: ["in", "sono", "al"], al: ["Vivo a Madrid"], e: "Con ciudades: a Madrid." },
        { t: "listen", say: "Piacere, io sono Luca.", w: ["Piacere", "io", "sono", "Luca"], x: ["sei", "è", "mi"], e: "Piacere = encantado." },
        { t: "mc", q: "«Come stai?» significa…", o: ["¿Cómo estás?", "¿Dónde estás?", "¿Quién eres?"], e: "Formal: Come sta?" },
        { t: "write", es: "Buenas noches (para despedirse antes de dormir).", ac: ["Buonanotte", "Buona notte"], e: "Buonanotte. (Para saludar por la noche: buonasera)." }
      ] }] };

  C.pt = { id: "pt", name: "Portugués", native: "Português", voice: "pt-PT", voice2: "pt-BR", dir: "ltr", color: "#1a9e5c",
    exams: { A1: "ACESSO (CAPLE, Portugal)", A2: "CIPLE (CAPLE)", B1: "DEPLE (CAPLE) · Celpe-Bras Intermediário (Brasil)", B2: "DIPLE (CAPLE) · Celpe-Bras Intermediário Superior", C1: "DAPLE (CAPLE) · Celpe-Bras Avançado" },
    links: [["CAPLE (Univ. de Lisboa)", "https://caple.letras.ulisboa.pt/"], ["Celpe-Bras", "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/celpe-bras"]],
    units: [{ id: "pt-a1-1", lv: "A1", t: greet,
      tip: "<p>Como en español, hay <b>ser</b> (eu <b>sou</b>) y <b>estar</b> (eu <b>estou</b>).</p><p>Presentarse: <b>O meu nome é</b> Ana (en Brasil también «Meu nome é»). · <b>Muito prazer!</b></p><p><b>Obrigado</b> lo dice un hombre; <b>obrigada</b>, una mujer.</p>",
      ex: [
        { t: "pairs", p: [["olá", "hola"], ["bom dia", "buenos días"], ["até logo", "hasta luego"], ["sim", "sí"], ["boa noite", "buenas noches"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["O meu nome é Ana.", "Eu nome é Ana.", "Meu chamo Ana."], e: "O meu nome é… (en Brasil: Meu nome é… o Eu me chamo…)." },
        { t: "gap", s: "Eu ___ espanhol.", o: ["sou", "estou", "é"], e: "Nacionalidad → ser: eu sou." },
        { t: "gap", s: "Ela ___ cansada hoje.", o: ["está", "é", "estou"], e: "Estado pasajero → estar: ela está." },
        { t: "mc", q: "¿Quién dice «obrigado»?", o: ["Un hombre (una mujer dice «obrigada»)", "Solo la gente de Brasil", "Solo se usa por escrito"], e: "Concuerda con quien da las gracias." },
        { t: "build", es: "Mucho gusto.", w: ["Muito", "prazer"], x: ["gosto", "bom", "obrigado"], e: "Muito prazer = mucho gusto." },
        { t: "listen", say: "Bom dia, tudo bem?", w: ["Bom", "dia", "tudo", "bem"], x: ["boa", "noite", "mal"], e: "Tudo bem? = ¿Qué tal?" },
        { t: "write", es: "Buenas noches.", ac: ["Boa noite"], e: "noite es femenino: boa noite." }
      ] }] };

  C.ru = { id: "ru", name: "Ruso", native: "Русский", voice: "ru-RU", dir: "ltr", color: "#c2410c",
    exams: { A1: "ТЭУ · TORFL Elemental", A2: "ТБУ · TORFL Básico", B1: "ТРКИ-1 (TORFL-1)", B2: "ТРКИ-2 (TORFL-2)", C1: "ТРКИ-3 (TORFL-3)" },
    links: [["Sistema TORFL / ТРКИ (información)", "https://en.wikipedia.org/wiki/Test_of_Russian_as_a_Foreign_Language"]],
    rom: { "Меня": "menya", "зовут": "zovut", "Пабло": "Pablo", "Я": "ya", "имя": "imya", "как": "kak", "Очень": "ochen'", "приятно": "priyatno", "спасибо": "spasibo", "привет": "privet", "да": "da" },
    units: [{ id: "ru-a1-1", lv: "A1", t: greet,
      tip: "<p>Alfabeto cirílico: 33 letras. Debajo de cada palabra verás cómo se lee.</p><p>Presentarse: <b>Меня зовут</b> Пабло (menya zovut Pablo) = «me llaman Pablo».</p><p>En presente el verbo «ser» no se dice: <b>Я студент</b> (ya student) = soy estudiante.</p><p><b>Привет</b> (privet) es informal; <b>Здравствуйте</b> (zdravstvuyte), formal.</p>",
      ex: [
        { t: "pairs", p: [["привет (privet)", "hola"], ["спасибо (spasibo)", "gracias"], ["пока (poka)", "adiós (informal)"], ["да (da)", "sí"], ["нет (net)", "no"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["Меня зовут Анна. (Menya zovut Anna)", "Я зовут Анна. (Ya zovut Anna)", "Моё зовут Анна. (Moyo zovut Anna)"], e: "Меня зовут… = literalmente «a mí me llaman…»." },
        { t: "mc", q: "«Как дела?» (Kak dela?) significa…", o: ["¿Qué tal?", "¿Cómo te llamas?", "¿De dónde eres?"], e: "Respuesta típica: Хорошо (khorosho) = bien." },
        { t: "mc", q: "«Soy de España»:", o: ["Я из Испании. (Ya iz Ispanii)", "Я в Испания. (Ya v Ispaniya)", "Я Испания. (Ya Ispaniya)"], e: "из (iz) = de (procedencia) + caso genitivo: Испании." },
        { t: "build", es: "Me llamo Pablo.", w: ["Меня", "зовут", "Пабло"], x: ["Я", "имя", "как"], e: "Меня зовут Пабло." },
        { t: "listen", say: "Очень приятно", w: ["Очень", "приятно"], x: ["спасибо", "привет", "да"], e: "Очень приятно (ochen' priyatno) = encantado/a." },
        { t: "mc", q: "«Soy estudiante»:", o: ["Я студент. (Ya student)", "Я есть студент. (Ya yest' student)", "Студент я есть."], e: "En presente no se dice el verbo «ser»." },
        { t: "mc", q: "«Здравствуйте» (Zdravstvuyte) es…", o: ["Un saludo formal (hola, buenos días)", "Una despedida", "Una disculpa"], e: "Saludo formal o a varias personas." }
      ] }] };

  C.zh = { id: "zh", name: "Chino mandarín", native: "中文", voice: "zh-CN", dir: "ltr", color: "#d62839",
    exams: { A1: "HSK 1–2 (el HSK no equivale oficialmente al MCER)", A2: "HSK 3", B1: "HSK 4", B2: "HSK 5", C1: "HSK 6 · nuevo HSK 3.0: niveles 7–9" },
    links: [["Chinese Testing International (HSK)", "https://www.chinesetest.cn/"]],
    rom: { "我": "wǒ", "不": "bù", "是": "shì", "老师": "lǎoshī", "你": "nǐ", "很": "hěn", "吗": "ma", "好": "hǎo" },
    units: [{ id: "zh-a1-1", lv: "A1", t: greet,
      tip: "<p>El chino se escribe con caracteres (汉字) y se aprende con <b>pinyin</b>, la transcripción con letras.</p><p>Tiene <b>4 tonos</b>: mā (madre), má (cáñamo), mǎ (caballo), mà (regañar). Cambiar el tono cambia la palabra.</p><p>Presentarse: <b>我叫</b> Ana (wǒ jiào…). Nacionalidad: país + <b>人</b> (rén, persona): 西班牙人 = español/a.</p><p>Negación: <b>不</b> delante del verbo. Pregunta: añade <b>吗</b> (ma) al final.</p>",
      ex: [
        { t: "pairs", p: [["你好 (nǐ hǎo)", "hola"], ["谢谢 (xièxie)", "gracias"], ["再见 (zàijiàn)", "adiós"], ["是 (shì)", "ser"], ["不 (bù)", "no"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["我叫安娜。(Wǒ jiào Ānnà)", "我是叫安娜。(Wǒ shì jiào Ānnà)", "我名字安娜。(Wǒ míngzi Ānnà)"], e: "叫 (jiào) = llamarse. No se combina con 是." },
        { t: "mc", q: "«你是哪国人？» (Nǐ shì nǎ guó rén?) significa…", o: ["¿De qué país eres?", "¿Cómo te llamas?", "¿Cuántos años tienes?"], e: "哪国 = qué país; 人 = persona." },
        { t: "mc", q: "«Soy español/a»:", o: ["我是西班牙人。(Wǒ shì Xībānyá rén)", "我西班牙人是。", "我是西班牙。(Wǒ shì Xībānyá)"], e: "País + 人 = nacionalidad. 我是西班牙 diría «soy España»." },
        { t: "build", es: "No soy profesor.", w: ["我", "不", "是", "老师"], x: ["你", "很", "吗"], e: "不 va delante del verbo. Ojo: delante de un 4.º tono (是 shì), 不 se pronuncia bú." },
        { t: "listen", say: "你好吗？", w: ["你", "好", "吗"], x: ["我", "是", "不"], e: "你好吗？= ¿Qué tal? (吗 hace la pregunta). En la calle es más frecuente un simple 你好." },
        { t: "mc", q: "mā, má, mǎ, mà son…", o: ["Cuatro palabras distintas por el tono", "La misma palabra escrita de cuatro formas", "Cuatro formas de decir «mamá»"], e: "妈 madre · 麻 cáñamo · 马 caballo · 骂 regañar." },
        { t: "mc", q: "Te dicen «谢谢» (xièxie). Respondes:", o: ["不客气 (bú kèqi) – de nada", "对不起 (duìbuqǐ) – perdón", "再见 (zàijiàn) – adiós"], e: "不客气 = de nada." }
      ] }] };

  C.hi = { id: "hi", name: "Hindi", native: "हिन्दी", voice: "hi-IN", dir: "ltr", color: "#f08a24",
    exams: { A1: "No hay un examen internacional estándar alineado con el MCER.", A2: "Opciones: cursos certificados de universidades y del Central Hindi Directorate (India).", B1: "Prueba oral ACTFL OPI (escala estadounidense) en algunos centros.", B2: "Certificados universitarios (p. ej., diplomas de hindi para extranjeros).", C1: "Diplomas avanzados de universidades indias." },
    links: [["ACTFL (pruebas de dominio)", "https://www.actfl.org/"]],
    rom: { "मैं": "ma͠i", "स्पेन": "Spen", "से": "se", "हूँ": "hū̃", "है": "hai", "मेरा": "merā", "में": "mẽ", "नमस्ते": "namaste", "ठीक": "ṭhīk", "आप": "āp", "नहीं": "nahī̃" },
    units: [{ id: "hi-a1-1", lv: "A1", t: greet,
      tip: "<p>El hindi se escribe en <b>devanagari</b>, de izquierda a derecha. Debajo de cada ficha verás la transcripción.</p><p>El verbo va <b>al final</b>: मैं स्पेन से हूँ (ma͠i Spen se hū̃) = «yo España de soy».</p><p><b>नमस्ते</b> (namaste) sirve para saludar y despedirse.</p>",
      ex: [
        { t: "pairs", p: [["नमस्ते (namaste)", "hola"], ["धन्यवाद (dhanyavād)", "gracias"], ["हाँ (hā̃)", "sí"], ["नहीं (nahī̃)", "no"], ["पानी (pānī)", "agua"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Pablo»?", o: ["मेरा नाम पाब्लो है। (merā nām Pāblo hai)", "मैं नाम पाब्लो है। (ma͠i nām Pāblo hai)", "मेरा पाब्लो नाम। (merā Pāblo nām)"], e: "मेरा नाम … है = mi nombre … es." },
        { t: "mc", q: "En hindi, el orden normal de la frase es…", o: ["Sujeto – objeto – verbo (verbo al final)", "Sujeto – verbo – objeto, como en español", "Verbo – sujeto – objeto"], e: "El verbo cierra la frase." },
        { t: "build", es: "Soy de España.", w: ["मैं", "स्पेन", "से", "हूँ"], x: ["है", "मेरा", "में"], e: "से (se) = de (procedencia); हूँ (hū̃) = soy." },
        { t: "mc", q: "«आप कैसे हैं?» (āp kaise ha͠i?) significa…", o: ["¿Cómo está usted?", "¿Dónde está usted?", "¿Quién es usted?"], e: "A una mujer: आप कैसी हैं? (kaisī)." },
        { t: "listen", say: "नमस्ते, मैं ठीक हूँ", w: ["नमस्ते", "मैं", "ठीक", "हूँ"], x: ["है", "आप", "नहीं"], e: "Hola, estoy bien." }
      ] }] };

  C.ar = { id: "ar", name: "Árabe", native: "العربية", voice: "ar-SA", dir: "rtl", color: "#0e8a74",
    exams: { A1: "No hay un certificado único: se aprende árabe estándar moderno (MSA).", A2: "Opciones: certificados de institutos y universidades (p. ej., en Egipto, Jordania, Marruecos).", B1: "Prueba ACTFL OPI / OPIc de árabe (escala estadounidense).", B2: "Diplomas universitarios de árabe para extranjeros.", C1: "Diplomas avanzados universitarios · ACTFL Advanced/Superior." },
    links: [["ACTFL (pruebas de dominio)", "https://www.actfl.org/"]],
    rom: { "أنا": "anā", "من": "min", "إسبانيا": "Isbāniyā", "في": "fī", "اسمي": "ismī", "هو": "huwa", "كيف": "kayfa", "حالك": "ḥāluk", "أنت": "anta" },
    units: [{ id: "ar-a1-1", lv: "A1", t: greet,
      tip: "<p>El árabe se escribe <b>de derecha a izquierda</b> y las letras se unen entre sí.</p><p>Aquí aprendes árabe estándar moderno, el de los medios y los exámenes; en cada país se habla además un dialecto.</p><p>Saludo: <b>السلام عليكم</b> (as-salāmu ʿalaykum) → respuesta <b>وعليكم السلام</b> (wa-ʿalaykumu s-salām).</p>",
      ex: [
        { t: "pairs", p: [["مرحبا (marḥaban)", "hola"], ["شكرا (shukran)", "gracias"], ["نعم (naʿam)", "sí"], ["لا (lā)", "no"], ["مع السلامة (maʿa s-salāma)", "adiós"]] },
        { t: "mc", q: "Te dicen «السلام عليكم». Respondes:", o: ["وعليكم السلام (wa-ʿalaykumu s-salām)", "صباح الخير (ṣabāḥ al-khayr)", "شكرا (shukran)"], e: "«Y sobre vosotros la paz»." },
        { t: "mc", q: "¿Cómo se dice «Me llamo Pablo»?", o: ["اسمي بابلو (ismī Bāblū)", "أنا اسم بابلو (anā ism Bāblū)", "اسمك بابلو (ismuk Bāblū)"], e: "اسمي = mi nombre; اسمك = tu nombre." },
        { t: "mc", q: "El árabe se escribe…", o: ["De derecha a izquierda", "De izquierda a derecha", "De arriba abajo"], e: "Los números, en cambio, se leen de izquierda a derecha." },
        { t: "build", es: "Soy de España.", w: ["أنا", "من", "إسبانيا"], x: ["في", "اسمي", "هو"], e: "أنا (anā) yo · من (min) de · إسبانيا (Isbāniyā)." },
        { t: "listen", say: "كيف حالك؟", w: ["كيف", "حالك"], x: ["أنت", "من"], e: "كيف حالك؟ = ¿Cómo estás?" },
        { t: "mc", q: "«تشرفنا» (tasharrafnā) significa…", o: ["Encantados (de conocerte)", "Hasta mañana", "Lo siento"], e: "Se dice al conocer a alguien." }
      ] }] };

  C.bn = { id: "bn", name: "Bengalí", native: "বাংলা", voice: "bn-BD", voice2: "bn-IN", dir: "ltr", color: "#0b7a4b",
    exams: { A1: "No hay un examen internacional estándar alineado con el MCER.", A2: "Opciones: cursos certificados de universidades (Bangladés, India).", B1: "Prueba ACTFL OPI en algunos centros.", B2: "Diplomas universitarios de bengalí para extranjeros.", C1: "Diplomas avanzados universitarios." },
    links: [["ACTFL (pruebas de dominio)", "https://www.actfl.org/"]],
    rom: { "আমি": "ami", "ভালো": "bhalo", "আছি": "achhi", "আমার": "amar", "না": "na", "তুমি": "tumi", "ধন্যবাদ": "dhonnobad", "আবার": "abar", "দেখা": "dekha", "হবে": "hobe" },
    units: [{ id: "bn-a1-1", lv: "A1", t: greet,
      tip: "<p>El bengalí tiene su propio alfabeto y se escribe de izquierda a derecha.</p><p>Como en hindi, el verbo va <b>al final</b>: আমি ভালো আছি (ami bhalo achhi) = estoy bien.</p><p>Saludo: en Bangladés es habitual <b>আসসালামু আলাইকুম</b>; en Bengala Occidental (India), <b>নমস্কার</b> (nomoshkar).</p>",
      ex: [
        { t: "pairs", p: [["নমস্কার (nomoshkar)", "hola"], ["ধন্যবাদ (dhonnobad)", "gracias"], ["হ্যাঁ (hyã)", "sí"], ["না (na)", "no"], ["বন্ধু (bondhu)", "amigo"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Pablo»?", o: ["আমার নাম পাবলো। (amar nam Pablo)", "আমি নাম পাবলো। (ami nam Pablo)", "তোমার নাম পাবলো। (tomar nam Pablo)"], e: "আমার = mi; তোমার = tu." },
        { t: "mc", q: "«আপনি কেমন আছেন?» (apni kemon achhen?) significa…", o: ["¿Cómo está usted?", "¿Cómo se llama usted?", "¿De dónde es usted?"], e: "আপনি (apni) = usted." },
        { t: "build", es: "Estoy bien.", w: ["আমি", "ভালো", "আছি"], x: ["আমার", "না", "তুমি"], e: "আমি ভালো আছি (ami bhalo achhi)." },
        { t: "mc", q: "«Soy de España»:", o: ["আমি স্পেন থেকে এসেছি। (ami Spen theke eshechhi)", "আমি স্পেন। (ami Spen)", "আমার স্পেন। (amar Spen)"], e: "থেকে এসেছি = he venido de." },
        { t: "listen", say: "ধন্যবাদ, আবার দেখা হবে", w: ["ধন্যবাদ", "আবার", "দেখা", "হবে"], x: ["আমি", "না"], e: "Gracias, nos volveremos a ver." }
      ] }] };

  C.ur = { id: "ur", name: "Urdu", native: "اردو", voice: "ur-PK", dir: "rtl", color: "#2f6f4f",
    exams: { A1: "No hay un examen internacional estándar alineado con el MCER.", A2: "Opciones: cursos certificados de universidades (Pakistán, India).", B1: "Prueba ACTFL OPI en algunos centros.", B2: "Diplomas universitarios de urdu para extranjeros.", C1: "Diplomas avanzados universitarios." },
    links: [["ACTFL (pruebas de dominio)", "https://www.actfl.org/"]],
    rom: { "میں": "ma͠i", "اسپین": "Ispain", "سے": "se", "ہوں": "hū̃", "ہے": "hai", "میرا": "merā", "نہیں": "nahī̃", "ٹھیک": "ṭhīk", "شکریہ": "shukriyā" },
    units: [{ id: "ur-a1-1", lv: "A1", t: greet,
      tip: "<p>El urdu se escribe con alfabeto árabe-persa, <b>de derecha a izquierda</b>.</p><p>Hablado, se parece mucho al hindi; la escritura y parte del vocabulario culto cambian.</p><p>El verbo va al final: میں اسپین سے ہوں (ma͠i Ispain se hū̃) = soy de España.</p>",
      ex: [
        { t: "pairs", p: [["السلام علیکم (assalām-o-alaikum)", "hola"], ["شکریہ (shukriyā)", "gracias"], ["جی ہاں (jī hā̃)", "sí"], ["نہیں (nahī̃)", "no"], ["خدا حافظ (khudā hāfiz)", "adiós"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Pablo»?", o: ["میرا نام پابلو ہے۔ (merā nām Pāblo hai)", "میں نام پابلو ہے۔ (ma͠i nām Pāblo hai)", "میرا پابلو نام۔ (merā Pāblo nām)"], e: "میرا نام … ہے = mi nombre … es." },
        { t: "mc", q: "El urdu y el hindi…", o: ["Se parecen mucho al hablar, pero usan alfabetos distintos", "No tienen ninguna relación", "Se escriben igual, pero se pronuncian distinto"], e: "Comparten gramática y vocabulario básico." },
        { t: "build", es: "Soy de España.", w: ["میں", "اسپین", "سے", "ہوں"], x: ["ہے", "میرا", "نہیں"], e: "سے (se) = de; ہوں (hū̃) = soy." },
        { t: "mc", q: "«آپ کیسے ہیں؟» (āp kaise ha͠i?) significa…", o: ["¿Cómo está usted?", "¿Quién es usted?", "¿Dónde vive usted?"], e: "A una mujer: آپ کیسی ہیں؟ (kaisī)." },
        { t: "listen", say: "میں ٹھیک ہوں، شکریہ", w: ["میں", "ٹھیک", "ہوں", "شکریہ"], x: ["ہے", "نہیں"], e: "Estoy bien, gracias." }
      ] }] };

  C.pl = { id: "pl", name: "Polaco", native: "Polski", voice: "pl-PL", dir: "ltr", color: "#dc143c",
    exams: { A1: "Certificado estatal de polaco como lengua extranjera A1", A2: "Certificado estatal A2", B1: "Certificado estatal B1", B2: "Certificado estatal B2", C1: "Certificado estatal C1" },
    links: [["Certificación estatal de polaco", "https://certyfikatpolski.pl/"]],
    units: [{ id: "pl-a1-1", lv: "A1", t: greet,
      tip: "<p>Presentarse: <b>Mam na imię</b> Ana (o <b>Nazywam się</b> Ana).</p><p><b>być</b> (ser): ja <b>jestem</b>, ty <b>jesteś</b>, on/ona <b>jest</b>.</p><p>El polaco tiene casos: tras «jestem», la profesión cambia: <b>Jestem studentem</b> / <b>studentką</b>.</p><p><b>Cześć</b> es informal; <b>Dzień dobry</b>, formal.</p>",
      ex: [
        { t: "pairs", p: [["cześć", "hola (informal)"], ["dziękuję", "gracias"], ["do widzenia", "adiós"], ["tak", "sí"], ["nie", "no"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["Mam na imię Ana.", "Jestem imię Ana.", "Mam imię na Ana."], e: "Mam na imię… = literalmente «tengo de nombre…»." },
        { t: "gap", s: "Ja ___ z Hiszpanii.", o: ["jestem", "jest", "jesteś"], e: "ja jestem, ty jesteś, on jest." },
        { t: "mc", q: "«Jak się masz?» significa…", o: ["¿Qué tal estás?", "¿Cómo te llamas?", "¿Dónde vives?"], e: "Respuesta: Dobrze, dziękuję (bien, gracias)." },
        { t: "build", es: "Soy estudiante (hombre).", w: ["Jestem", "studentem"], x: ["student", "jest", "studentka"], e: "Tras «jestem», caso instrumental: studentem (mujer: studentką)." },
        { t: "listen", say: "Miło mi cię poznać.", w: ["Miło", "mi", "cię", "poznać"], x: ["ja", "się", "jest"], e: "Encantado/a de conocerte." },
        { t: "write", es: "Gracias.", ac: ["Dziękuję", "Dzięki"], e: "Dziękuję (informal: dzięki)." }
      ] }] };

  C.ro = { id: "ro", name: "Rumano", native: "Română", voice: "ro-RO", dir: "ltr", color: "#1e4fd8",
    exams: { A1: "Certificado de competencia lingüística (Institutul Limbii Române y universidades) A1", A2: "Certificado de competencia lingüística A2", B1: "Certificado de competencia lingüística B1", B2: "Certificado de competencia lingüística B2", C1: "Certificado de competencia lingüística C1" },
    links: [["Institutul Limbii Române", "https://www.ilr.ro/"]],
    units: [{ id: "ro-a1-1", lv: "A1", t: greet,
      tip: "<p>El rumano es una lengua románica: verás muchas palabras conocidas.</p><p><b>a fi</b> (ser): eu <b>sunt</b>, tu <b>ești</b>, el/ea <b>este</b>.</p><p>Presentarse: <b>Mă numesc</b> Ana / <b>Mă cheamă</b> Ana. · <b>Sunt din</b> Spania.</p><p>¡Cuidado! <b>Îmi pare bine</b> = encantado; <b>Îmi pare rău</b> = lo siento.</p>",
      ex: [
        { t: "pairs", p: [["bună", "hola"], ["mulțumesc", "gracias"], ["la revedere", "adiós"], ["da", "sí"], ["nu", "no"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["Mă numesc Ana.", "Eu numesc Ana.", "Mă cheamă pe Ana."], e: "Mă numesc Ana o Mă cheamă Ana." },
        { t: "gap", s: "Eu ___ din Spania.", o: ["sunt", "este", "ești"], e: "eu sunt, tu ești, el este." },
        { t: "mc", q: "«Ce faci?» significa…", o: ["¿Qué tal? / ¿Qué haces?", "¿Cuántos años tienes?", "¿Dónde está?"], e: "Saludo informal muy común." },
        { t: "build", es: "Soy de España.", w: ["Sunt", "din", "Spania"], x: ["de", "este", "la"], al: ["Eu sunt din Spania"], e: "din = de (procedencia)." },
        { t: "listen", say: "Îmi pare bine.", w: ["Îmi", "pare", "bine"], x: ["rău", "eu", "sunt"], e: "Îmi pare bine = encantado/a. (Îmi pare rău = lo siento)." },
        { t: "write", es: "Gracias.", ac: ["Mulțumesc"], e: "Mulțumesc." }
      ] }] };

  C.nl = { id: "nl", name: "Neerlandés", native: "Nederlands", voice: "nl-NL", dir: "ltr", color: "#ff7a00",
    exams: { A1: "Aún no hay un examen habitual a este nivel. Tu objetivo: CNaVT A2.", A2: "CNaVT A2 (Profiel Toeristische en Informele Taalvaardigheid)", B1: "Staatsexamen NT2 Programa I · CNaVT B1", B2: "Staatsexamen NT2 Programa II · CNaVT B2", C1: "CNaVT C1 (Profiel Academische Taalvaardigheid)" },
    links: [["CNaVT", "https://cnavt.org/"], ["Staatsexamen NT2", "https://www.staatsexamensnt2.nl/"]],
    units: [{ id: "nl-a1-1", lv: "A1", t: greet,
      tip: "<p>Presentarse: <b>Ik heet</b> Ana · <b>Ik kom uit</b> Spanje.</p><p>Verbos: ik <b>kom</b>, jij <b>komt</b>, hij/zij <b>komt</b>.</p><p>Truco: si <b>je/jij</b> va detrás del verbo, se quita la -t: Waar <b>kom je</b> vandaan?</p>",
      ex: [
        { t: "pairs", p: [["hallo", "hola"], ["dank je", "gracias"], ["tot ziens", "adiós"], ["ja", "sí"], ["nee", "no"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["Ik heet Ana.", "Ik ben heet Ana.", "Mijn heet Ana."], e: "heten = llamarse: ik heet. (También: Mijn naam is Ana.)" },
        { t: "gap", s: "Ik ___ uit Spanje.", o: ["kom", "komt", "komen"], e: "ik kom." },
        { t: "gap", s: "Waar ___ je vandaan?", o: ["kom", "komt", "komen"], e: "Con «je» detrás del verbo se quita la -t: kom je." },
        { t: "build", es: "Hablo un poco de neerlandés.", w: ["Ik", "spreek", "een", "beetje", "Nederlands"], x: ["spreekt", "van", "de"], e: "een beetje = un poco." },
        { t: "listen", say: "Hoe gaat het met je?", w: ["Hoe", "gaat", "het", "met", "je"], x: ["gaan", "jij", "is"], e: "¿Cómo estás?" },
        { t: "write", es: "Gracias.", ac: ["Dank je", "Dank u", "Bedankt", "Dank je wel", "Dank u wel"], e: "Dank je (wel) · formal: dank u (wel) · bedankt." }
      ] }] };

  C.el = { id: "el", name: "Griego", native: "Ελληνικά", voice: "el-GR", dir: "ltr", color: "#1565c0",
    exams: { A1: "Certificado de griego (Ellinomatheia) A1 – Centro de la Lengua Griega", A2: "Ellinomatheia A2", B1: "Ellinomatheia B1", B2: "Ellinomatheia B2", C1: "Ellinomatheia C1" },
    links: [["Centro de la Lengua Griega (Ellinomatheia)", "https://www.greek-language.gr/"]],
    rom: { "Είμαι": "eímai", "από": "apó", "την": "tin", "Ισπανία": "Ispanía", "είναι": "eínai", "στην": "stin", "η": "i", "Χαίρω": "chaíro", "πολύ": "polý", "ευχαριστώ": "efcharistó", "ναι": "nai" },
    units: [{ id: "el-a1-1", lv: "A1", t: greet,
      tip: "<p>Alfabeto griego: 24 letras. Debajo de cada palabra verás cómo se lee.</p><p><b>¡Ojo!</b> <b>ναι</b> (nai) significa «sí» y <b>όχι</b> (óchi), «no».</p><p>El signo de interrogación griego es <b>;</b> (punto y coma).</p><p>Presentarse: <b>Με λένε</b> Άννα (me léne Ánna) · <b>Χαίρω πολύ</b> (encantado/a).</p>",
      ex: [
        { t: "pairs", p: [["γεια σου (geia sou)", "hola (a una persona)"], ["ευχαριστώ (efcharistó)", "gracias"], ["ναι (nai)", "sí"], ["όχι (óchi)", "no"], ["αντίο (antío)", "adiós"]] },
        { t: "mc", q: "«ναι» (nai) significa…", o: ["Sí", "No", "Nunca"], e: "Un clásico: ναι = sí; όχι = no." },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["Με λένε Άννα. (Me léne Ánna)", "Εγώ λένε Άννα. (Egó léne Ánna)", "Μου λένε Άννα. (Mou léne Ánna)"], e: "Με λένε = me llaman." },
        { t: "mc", q: "«Τι κάνεις;» (Ti káneis?) significa…", o: ["¿Qué tal? / ¿Cómo estás?", "¿Qué es esto?", "¿Cuánto cuesta?"], e: "El «;» final es la interrogación griega." },
        { t: "build", es: "Soy de España.", w: ["Είμαι", "από", "την", "Ισπανία"], x: ["είναι", "στην", "η"], e: "Είμαι = soy; los países llevan artículo: την Ισπανία." },
        { t: "listen", say: "Χαίρω πολύ", w: ["Χαίρω", "πολύ"], x: ["ευχαριστώ", "ναι"], e: "Χαίρω πολύ = encantado/a." }
      ] }] };
})();

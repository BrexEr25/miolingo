/* MioLingo · Alfabetos (unidades de inicio, antes de las primeras palabras) para los idiomas que no usan el alfabeto latino.
   Cada unidad: t (título), tip (explicación opcional), l (letras: [letra, cómo se lee, nota opcional, texto para el audio opcional])
   y w (palabras para practicar la lectura con lo aprendido: [palabra, cómo se lee, significado]).
   sayLetters: true si la voz del navegador lee bien la letra sola (sílabas); si no, solo se escuchan las palabras. */
window.ML = window.ML || { courses: {} };
ML.script = {
  ja: { sayLetters: true,
    note: "El japonés se escribe con dos silabarios, hiragana y katakana (cada signo es una sílaba), y con kanji. Antes de leer frases vas a aprender el hiragana y lo básico del katakana. Las frases de las primeras unidades llevan debajo cómo se leen (romaji).",
    units: [
      { t: "Hiragana 1: vocales, K y S", tip: "Cada signo es una sílaba. Las vocales suenan como en español.",
        l: [["あ", "a"], ["い", "i"], ["う", "u"], ["え", "e"], ["お", "o"], ["か", "ka"], ["き", "ki"], ["く", "ku"], ["け", "ke"], ["こ", "ko"], ["さ", "sa"], ["し", "shi"], ["す", "su"], ["せ", "se"], ["そ", "so"]],
        w: [["あい", "ai", "amor"], ["いえ", "ie", "casa"], ["かお", "kao", "cara"], ["あさ", "asa", "mañana (parte del día)"], ["すし", "sushi", "sushi"], ["いす", "isu", "silla"]] },
      { t: "Hiragana 2: T, N, H y M",
        l: [["た", "ta"], ["ち", "chi"], ["つ", "tsu"], ["て", "te"], ["と", "to"], ["な", "na"], ["に", "ni"], ["ぬ", "nu"], ["ね", "ne"], ["の", "no"], ["は", "ha", "se lee «wa» cuando es partícula"], ["ひ", "hi"], ["ふ", "fu"], ["へ", "he", "se lee «e» cuando es partícula"], ["ほ", "ho"], ["ま", "ma"], ["み", "mi"], ["む", "mu"], ["め", "me"], ["も", "mo"]],
        w: [["ねこ", "neko", "gato"], ["いぬ", "inu", "perro"], ["はな", "hana", "flor"], ["ひと", "hito", "persona"], ["みみ", "mimi", "oreja"], ["て", "te", "mano"], ["なまえ", "namae", "nombre"]] },
      { t: "Hiragana 3: Y, R, W, N y las comillas",
        tip: "Las comillas ゛ hacen sonora la consonante: か ka → が ga, さ sa → ざ za, た ta → だ da, は ha → ば ba; el circulito ゜ hace は → ぱ pa. Una っ pequeña dobla la consonante siguiente (きって kitte, sello) y ゃ ゅ ょ pequeñas se unen a la sílaba anterior (きゃ kya). Una vocal repetida se alarga: おかあさん okāsan.",
        l: [["や", "ya"], ["ゆ", "yu"], ["よ", "yo"], ["ら", "ra"], ["り", "ri"], ["る", "ru"], ["れ", "re"], ["ろ", "ro"], ["わ", "wa"], ["を", "o", "solo como partícula"], ["ん", "n"], ["が", "ga"], ["ざ", "za"], ["だ", "da"], ["ば", "ba"], ["ぱ", "pa"]],
        w: [["やま", "yama", "montaña"], ["わたし", "watashi", "yo"], ["りんご", "ringo", "manzana"], ["ほん", "hon", "libro"], ["ごはん", "gohan", "arroz / comida"], ["よる", "yoru", "noche"], ["かぞく", "kazoku", "familia"]] },
      { t: "Katakana: palabras extranjeras",
        tip: "El katakana suena igual que el hiragana, pero se usa para palabras y nombres extranjeros. La raya ー alarga la vocal anterior: コーヒー kōhī.",
        l: [["ア", "a"], ["イ", "i"], ["ウ", "u"], ["エ", "e"], ["オ", "o"], ["カ", "ka"], ["コ", "ko"], ["サ", "sa"], ["ス", "su"], ["タ", "ta"], ["テ", "te"], ["ト", "to"], ["ナ", "na"], ["ニ", "ni"], ["ヒ", "hi"], ["パ", "pa"], ["マ", "ma"], ["メ", "me"], ["ラ", "ra"], ["ル", "ru"], ["ン", "n"]],
        w: [["パン", "pan", "pan"], ["テニス", "tenisu", "tenis"], ["カメラ", "kamera", "cámara de fotos"], ["トマト", "tomato", "tomate"], ["コーヒー", "kōhī", "café"], ["アニメ", "anime", "dibujos animados"], ["ラーメン", "rāmen", "ramen (sopa de fideos)"]] }
    ] },
  zh: { sayLetters: true,
    note: "El chino no tiene alfabeto: cada carácter es una sílaba con significado. Para leerlo se usa el pinyin (letras latinas con marcas de tono). Primero vas a aprender los tonos y los sonidos del pinyin que engañan, y después tus primeros caracteres. Las frases de las primeras unidades llevan el pinyin debajo.",
    units: [
      { t: "Pinyin y los cuatro tonos",
        tip: "La misma sílaba cambia de significado según el tono: ā alto y plano, á sube, ǎ baja y sube, à baja fuerte; sin marca, tono neutro (corto y suave). Escucha cada uno varias veces.",
        l: [["妈", "mā", "madre · tono 1, alto y plano"], ["麻", "má", "cáñamo · tono 2, sube"], ["马", "mǎ", "caballo · tono 3, baja y sube"], ["骂", "mà", "regañar · tono 4, baja fuerte"], ["吗", "ma", "¿…? (pregunta) · tono neutro"], ["八", "bā", "ocho"], ["爸", "bà", "papá"], ["不", "bù", "no"]],
        w: [["妈妈", "māma", "mamá"], ["爸爸", "bàba", "papá"], ["马", "mǎ", "caballo"], ["你好", "nǐ hǎo", "hola"]] },
      { t: "Sonidos del pinyin que engañan",
        tip: "Algunas letras del pinyin no suenan como en español: x ≈ «s» suave con la lengua abajo; q ≈ «ch» con aire; j ≈ «ch» suave; zh ≈ «ch» con la lengua hacia atrás; z ≈ «ds»; c ≈ «ts» con aire; h ≈ «j» española; r ≈ entre «y» y la «j» francesa; ü ≈ «i» con los labios redondeados.",
        l: [["谢", "xiè", "x ≈ «s» suave · dar las gracias"], ["去", "qù", "q ≈ «ch» con aire · ir"], ["几", "jǐ", "j ≈ «ch» suave · cuántos"], ["这", "zhè", "zh ≈ «ch» con la lengua atrás · este"], ["是", "shì", "sh ≈ «sh» · ser"], ["吃", "chī", "ch con aire · comer"], ["在", "zài", "z ≈ «ds» · estar en"], ["菜", "cài", "c ≈ «ts» con aire · plato, verdura"], ["喝", "hē", "h ≈ «j» española · beber"], ["日", "rì", "r ≈ «y» suave · día, sol"], ["女", "nǚ", "ü ≈ «i» con labios de «u» · mujer"]],
        w: [["谢谢", "xièxie", "gracias"], ["吃饭", "chī fàn", "comer"], ["喝茶", "hē chá", "beber té"], ["中国", "Zhōngguó", "China"], ["女儿", "nǚ'ér", "hija"]] },
      { t: "Caracteres 1: los números",
        l: [["一", "yī", "uno"], ["二", "èr", "dos"], ["三", "sān", "tres"], ["四", "sì", "cuatro"], ["五", "wǔ", "cinco"], ["六", "liù", "seis"], ["七", "qī", "siete"], ["八", "bā", "ocho"], ["九", "jiǔ", "nueve"], ["十", "shí", "diez"]],
        w: [["十一", "shíyī", "once"], ["二十", "èrshí", "veinte"], ["三十五", "sānshíwǔ", "treinta y cinco"], ["九十九", "jiǔshíjiǔ", "noventa y nueve"]] },
      { t: "Caracteres 2: los de las primeras frases",
        l: [["我", "wǒ", "yo"], ["你", "nǐ", "tú"], ["他", "tā", "él"], ["好", "hǎo", "bien, bueno"], ["是", "shì", "ser"], ["不", "bù", "no"], ["人", "rén", "persona"], ["有", "yǒu", "tener, haber"], ["家", "jiā", "casa, familia"], ["的", "de", "de (posesión)"], ["很", "hěn", "muy"], ["口", "kǒu", "boca (y miembros de una familia)"]],
        w: [["你好", "nǐ hǎo", "hola"], ["我家", "wǒ jiā", "mi casa, mi familia"], ["很好", "hěn hǎo", "muy bien"], ["我的", "wǒ de", "mío, mi"], ["中国人", "Zhōngguó rén", "chino (persona)"]] }
    ] },
  ru: {
    note: "El ruso se escribe en alfabeto cirílico: 33 letras. Algunas se parecen a las nuestras pero suenan distinto. Vas a aprenderlas en tres unidades; las frases de las primeras lecciones llevan debajo cómo se leen.",
    units: [
      { t: "Cirílico 1: letras conocidas y falsas amigas",
        tip: "Cuidado con las falsas amigas: В suena «v», Н suena «n», Р suena «r», С suena «s», У suena «u» y Х suena como nuestra «j».",
        l: [["А а", "a"], ["К к", "k"], ["М м", "m"], ["О о", "o", "suena «a» si no lleva el acento"], ["Т т", "t"], ["Е е", "ye", "como «ie»; tras consonante, casi «e»"], ["В в", "v", "¡no es la B!"], ["Н н", "n", "¡no es la H!"], ["Р р", "r", "¡no es la P!"], ["С с", "s", "¡no es la C!"], ["У у", "u", "¡no es la Y!"], ["Х х", "j", "como la «j» española"]],
        w: [["мама", "mama", "mamá"], ["кот", "kot", "gato"], ["нет", "nyet", "no"], ["сок", "sok", "zumo"], ["метро", "metró", "metro"], ["рука", "ruká", "mano, brazo"], ["ресторан", "restorán", "restaurante"]] },
      { t: "Cirílico 2: letras nuevas",
        l: [["Б б", "b"], ["Г г", "g", "siempre como en «gato»"], ["Д д", "d"], ["З з", "z", "una «s» que zumba"], ["И и", "i"], ["Й й", "y", "una «i» corta: мой (moy)"], ["Л л", "l"], ["П п", "p"], ["Ф ф", "f"], ["Э э", "e"], ["Ю ю", "yu"], ["Я я", "ya"]],
        w: [["да", "da", "sí"], ["папа", "papa", "papá"], ["я", "ya", "yo"], ["вода", "vodá", "agua"], ["книга", "kníga", "libro"], ["привет", "privyet", "hola"], ["люблю", "lyublyú", "quiero, me encanta"]] },
      { t: "Cirílico 3: sonidos «ch», «sh», «zh» y signos",
        l: [["Ж ж", "zh", "como la «j» francesa"], ["Ц ц", "ts"], ["Ч ч", "ch"], ["Ш ш", "sh"], ["Щ щ", "shch", "una «sh» larga y suave"], ["Ы ы", "y (i oscura)", "una «i» con la lengua hacia atrás"], ["Ё ё", "yo", "siempre lleva el acento"], ["Ь ь", "signo blando", "no suena: ablanda la consonante anterior"]],
        w: [["чай", "chay", "té"], ["мы", "my", "nosotros"], ["ты", "ty", "tú"], ["жена", "zhená", "esposa"], ["школа", "shkóla", "escuela"], ["ещё", "yeshchó", "todavía, más"], ["день", "dyen'", "día"], ["хорошо", "jorosho", "bien"]] }
    ] },
  el: {
    note: "El griego tiene su propio alfabeto de 24 letras. Muchas te sonarán de las matemáticas (α, β, π…), pero ojo con cómo se pronuncian hoy. Las frases de las primeras lecciones llevan debajo cómo se leen.",
    units: [
      { t: "Alfabeto griego 1: de alfa a mi",
        tip: "La tilde (΄) marca la sílaba fuerte, como en español. Η, Ι y (más adelante) Υ suenan las tres «i».",
        l: [["Α α", "a"], ["Β β", "v", "¡no es la B!"], ["Γ γ", "g / y", "«y» delante de e, i"], ["Δ δ", "d", "suave, como en «nada»"], ["Ε ε", "e"], ["Ζ ζ", "z", "una «s» que zumba"], ["Η η", "i"], ["Θ θ", "z", "como la «z» española"], ["Ι ι", "i"], ["Κ κ", "k"], ["Λ λ", "l"], ["Μ μ", "m"]],
        w: [["μαμά", "mamá", "mamá"], ["καλά", "kalá", "bien"], ["γάλα", "gála", "leche"], ["μέλι", "méli", "miel"], ["θέμα", "zéma", "tema"], ["κιλό", "kiló", "kilo"]] },
      { t: "Alfabeto griego 2: de ni a omega",
        tip: "Σ σ se escribe ς al final de palabra. Ο y Ω suenan las dos «o».",
        l: [["Ν ν", "n", "¡no es la V!"], ["Ξ ξ", "x (ks)"], ["Ο ο", "o"], ["Π π", "p"], ["Ρ ρ", "r", "¡no es la P!"], ["Σ σ ς", "s"], ["Τ τ", "t"], ["Υ υ", "i (y griega)"], ["Φ φ", "f"], ["Χ χ", "j", "como la «j» española"], ["Ψ ψ", "ps"], ["Ω ω", "o (omega)"]],
        w: [["νερό", "neró", "agua"], ["όχι", "óji", "no"], ["ψωμί", "psomí", "pan"], ["φίλος", "fílos", "amigo"], ["σπίτι", "spíti", "casa"], ["ταξί", "taxí", "taxi"]] },
      { t: "Alfabeto griego 3: letras que van juntas",
        tip: "Algunas parejas de letras suenan como un solo sonido. ¡Ojo!: ναι (ne) significa SÍ.",
        l: [["ου", "u"], ["αι", "e"], ["ει", "i (ei)"], ["οι", "i (oi)"], ["μπ", "b"], ["ντ", "d"], ["γκ", "g"], ["αυ", "av / af"], ["ευ", "ev / ef"], ["τσ", "ts"]],
        w: [["ναι", "ne", "sí"], ["καλημέρα", "kaliméra", "buenos días"], ["μπίρα", "bíra", "cerveza"], ["ντομάτα", "domáta", "tomate"], ["ευχαριστώ", "efjaristó", "gracias"], ["τσάι", "tsái", "té"], ["ουρανός", "uranós", "cielo"]] }
    ] },
  ar: {
    note: "El árabe se escribe de derecha a izquierda, con 28 letras que se unen entre sí. Las vocales cortas casi nunca se escriben, por eso al principio te damos siempre cómo se lee. Vas a aprender las letras en tres unidades.",
    units: [
      { t: "Alifato 1: primeras letras y vocales",
        tip: "Las letras cambian un poco de forma según vayan al principio, en medio o al final, pero conservan su rasgo principal; fíjate en los puntos: ب uno debajo, ت dos encima, ث tres encima. Las vocales cortas se marcan, en los libros para aprender, con signos: بَ ba, بِ bi, بُ bu.",
        l: [["ا", "ā", "alif: «a» larga"], ["ب", "b"], ["ت", "t"], ["ث", "th", "como la «z» española"], ["ن", "n"], ["ي", "y / ī"], ["و", "w / ū"], ["م", "m"], ["ل", "l"], ["ك", "k"], ["بَ", "ba", "signo de «a» encima"], ["بِ", "bi", "signo de «i» debajo"], ["بُ", "bu", "signo de «u» encima"]],
        w: [["باب", "bāb", "puerta"], ["بيت", "bayt", "casa"], ["كتاب", "kitāb", "libro"], ["لا", "lā", "no"], ["تمر", "tamr", "dátil"], ["ليمون", "laymūn", "limón"]] },
      { t: "Alifato 2: de jīm a ḍād",
        l: [["ج", "j"], ["ح", "ḥ", "una «h» fuerte, desde la garganta"], ["خ", "kh", "como la «j» española"], ["د", "d"], ["ذ", "dh", "como la «d» de «nada»"], ["ر", "r"], ["ز", "z", "una «s» que zumba"], ["س", "s"], ["ش", "sh"], ["ص", "ṣ", "una «s» grave"], ["ض", "ḍ", "una «d» grave"]],
        w: [["خبز", "khubz", "pan"], ["شكرا", "shukran", "gracias"], ["سلام", "salām", "paz, hola"], ["رجل", "rajul", "hombre"], ["دجاج", "dajāj", "pollo"], ["صباح", "ṣabāḥ", "mañana (parte del día)"]] },
      { t: "Alifato 3: de ṭāʾ a hāʾ",
        tip: "ة (tāʾ marbūṭa) aparece al final de muchas palabras femeninas y se lee «a». ء (hamza) es un pequeño corte de la voz.",
        l: [["ط", "ṭ", "una «t» grave"], ["ظ", "ẓ", "una «dh» grave"], ["ع", "ʿ", "sonido de garganta, sin equivalente en español"], ["غ", "gh", "como la «r» francesa"], ["ف", "f"], ["ق", "q", "una «k» desde el fondo de la garganta"], ["ه", "h", "aspirada y suave"], ["ة", "-a", "final femenino"], ["ء", "ʾ", "corte de voz"]],
        w: [["قهوة", "qahwa", "café"], ["طفل", "ṭifl", "niño"], ["عربي", "ʿarabī", "árabe"], ["فيل", "fīl", "elefante"], ["غرفة", "ghurfa", "habitación"], ["ماء", "māʾ", "agua"]] }
    ] },
  ur: {
    note: "El urdu se escribe de derecha a izquierda con letras de origen árabe y persa, más algunas propias para sonidos del sur de Asia. Las vocales cortas no se escriben, así que al principio te damos siempre cómo se lee.",
    units: [
      { t: "Alfabeto urdu 1: de alif a re",
        tip: "Las letras con ط pequeño encima (ٹ, ڈ, ڑ) son retroflejas: se dicen con la punta de la lengua doblada hacia atrás. آ (alif con raya) es una «ā» larga al principio de palabra.",
        l: [["ا", "a / ā"], ["ب", "b"], ["پ", "p"], ["ت", "t"], ["ٹ", "ṭ", "t con la lengua hacia atrás"], ["ج", "j"], ["چ", "ch"], ["خ", "kh", "como la «j» española"], ["د", "d"], ["ڈ", "ḍ", "d con la lengua hacia atrás"], ["ر", "r"]],
        w: [["آپ", "āp", "usted"], ["باپ", "bāp", "padre"], ["اب", "ab", "ahora"], ["جب", "jab", "cuando"], ["چار", "chār", "cuatro"], ["دادا", "dādā", "abuelo (paterno)"]] },
      { t: "Alfabeto urdu 2: de ṛe a nun",
        l: [["ڑ", "ṛ", "r con la lengua hacia atrás"], ["ز", "z"], ["س", "s"], ["ش", "sh"], ["ف", "f"], ["ق", "q"], ["ک", "k"], ["گ", "g"], ["ل", "l"], ["م", "m"], ["ن", "n"], ["ں", "~", "nasaliza la vocal anterior"]],
        w: [["نام", "nām", "nombre"], ["کام", "kām", "trabajo"], ["سال", "sāl", "año"], ["شام", "shām", "tarde"], ["مکان", "makān", "casa"]] },
      { t: "Alfabeto urdu 3: vocales y aspiradas",
        tip: "ھ (do-chashmi he) añade aire a la consonante anterior: بھ bh, گھ gh. ی se lee «y» o «ī», y ے, que solo va al final, «e».",
        l: [["و", "v / ū / o"], ["ہ", "h"], ["ھ", "h (aspirada)", "añade aire: گھ = gh"], ["ی", "y / ī"], ["ے", "e", "solo al final"], ["ع", "ʿ", "casi no suena"], ["غ", "gh", "como la «r» francesa"], ["ح", "h"], ["ص", "s"], ["ط", "t"]],
        w: [["گھر", "ghar", "casa"], ["پانی", "pānī", "agua"], ["دودھ", "dūdh", "leche"], ["گاڑی", "gāṛī", "coche"], ["میں", "maĩ", "yo"], ["ہے", "hai", "es, está"]] }
    ] },
  hi: { sayLetters: true,
    note: "El hindi se escribe en devanagari, de izquierda a derecha y con una línea por encima. Cada consonante lleva una «a» incluida (क = ka). Vas a aprender las vocales, las consonantes y cómo se pegan las vocales a las consonantes.",
    units: [
      { t: "Devanagari 1: las vocales",
        tip: "Estas son las vocales cuando van solas o al principio de palabra. La raya encima (ā, ī, ū) indica vocal larga.",
        l: [["अ", "a"], ["आ", "ā", "a larga"], ["इ", "i"], ["ई", "ī", "i larga"], ["उ", "u"], ["ऊ", "ū", "u larga"], ["ए", "e"], ["ऐ", "ai", "como una «e» abierta"], ["ओ", "o"], ["औ", "au", "como una «o» abierta"]] },
      { t: "Devanagari 2: consonantes de K a N",
        tip: "Hay consonantes con aire (aspiradas): kh, gh, chh, th, dh… Pon la mano delante de la boca: con ellas notas el aire. ṭ y ḍ se dicen con la punta de la lengua doblada hacia atrás. En las transcripciones del curso, «c» se lee «ch» (चाय cāy, té).",
        l: [["क", "ka"], ["ख", "kha", "k con aire"], ["ग", "ga"], ["घ", "gha", "g con aire"], ["च", "cha"], ["छ", "chha", "ch con aire"], ["ज", "ja", "como «dj»"], ["झ", "jha", "dj con aire"], ["ट", "ṭa", "t con la lengua hacia atrás"], ["ड", "ḍa", "d con la lengua hacia atrás"], ["त", "ta"], ["थ", "tha", "t con aire"], ["द", "da"], ["ध", "dha", "d con aire"], ["न", "na"]] },
      { t: "Devanagari 3: más consonantes y vocales pegadas",
        tip: "Detrás de una consonante, la vocal se escribe con un signo pegado: का kā, कि ki, की kī, कु ku, के ke, को ko. Al final de palabra la «a» incluida normalmente no se pronuncia: घर se lee ghar.",
        l: [["प", "pa"], ["फ", "pha", "p con aire (a veces «fa»)"], ["ब", "ba"], ["भ", "bha"], ["म", "ma"], ["य", "ya"], ["र", "ra"], ["ल", "la"], ["व", "va"], ["स", "sa"], ["श", "sha"], ["ह", "ha"], ["का", "kā"], ["कि", "ki"], ["की", "kī"], ["कु", "ku"], ["के", "ke"], ["को", "ko"]],
        w: [["घर", "ghar", "casa"], ["नाम", "nām", "nombre"], ["पानी", "pānī", "agua"], ["कमल", "kamal", "loto"], ["दस", "das", "diez"], ["फल", "phal", "fruta"], ["बस", "bas", "autobús; ¡basta!"]] }
    ] },
  bn: { sayLetters: true,
    note: "El bengalí tiene su propio alfabeto, con una línea por arriba como el hindi. Cada consonante lleva una «o» abierta incluida (ক = ko). Vas a aprender las vocales, las consonantes y cómo se pegan las vocales.",
    units: [
      { t: "Alfabeto bengalí 1: las vocales",
        tip: "Estas son las vocales cuando van solas o al principio de palabra. অ es una «o» abierta. ই e ঈ suenan casi igual, igual que উ y ঊ.",
        l: [["অ", "o", "«o» abierta"], ["আ", "a"], ["ই", "i"], ["ঈ", "ī", "suena como ই"], ["উ", "u"], ["ঊ", "ū", "suena como উ"], ["ঋ", "ri"], ["এ", "e"], ["ঐ", "oi"], ["ও", "ō", "«o» cerrada"], ["ঔ", "ou"]] },
      { t: "Alfabeto bengalí 2: consonantes de K a N",
        tip: "Hay consonantes con aire (aspiradas): kh, gh, chh, th, dh… ṭ y ḍ se dicen con la punta de la lengua doblada hacia atrás.",
        l: [["ক", "ko"], ["খ", "kho", "k con aire"], ["গ", "go"], ["ঘ", "gho", "g con aire"], ["চ", "cho"], ["ছ", "chho", "ch con aire"], ["জ", "jo", "como «dj»"], ["ঝ", "jho", "dj con aire"], ["ট", "ṭo", "t con la lengua hacia atrás"], ["ড", "ḍo", "d con la lengua hacia atrás"], ["ত", "to"], ["থ", "tho", "t con aire"], ["দ", "do"], ["ধ", "dho", "d con aire"], ["ন", "no"]] },
      { t: "Alfabeto bengalí 3: más consonantes y vocales pegadas",
        tip: "Detrás de una consonante, la vocal se escribe con un signo pegado: কা ka, কি ki, কু ku, কে ke, কো ko. Al final de palabra la «o» incluida suele no pronunciarse: নাম se lee nam.",
        l: [["প", "po"], ["ফ", "pho", "p con aire (a menudo «fo»)"], ["ব", "bo"], ["ভ", "bho"], ["ম", "mo"], ["য", "jo (y)", "suena como জ"], ["র", "ro"], ["ল", "lo"], ["শ", "sho"], ["হ", "ho"], ["কা", "ka"], ["কি", "ki"], ["কু", "ku"], ["কে", "ke"], ["কো", "kō"]],
        w: [["নাম", "nam", "nombre"], ["মা", "ma", "mamá"], ["বাবা", "baba", "papá"], ["কলম", "kolom", "bolígrafo"], ["বই", "boi", "libro"], ["পানি", "pani", "agua"], ["দশ", "dosh", "diez"]] }
    ] }
};

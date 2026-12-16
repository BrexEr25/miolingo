/* MioLingo · Primeras palabras con imagen (unidades de inicio, antes de las frases).
   Mismo orden de conceptos en todos los idiomas. Cada palabra: [palabra, lectura] (lectura solo si no usa alfabeto latino).
   art: true = los sustantivos se aprenden con su artículo. */
window.ML = window.ML || { courses: {} };
ML.words = {
  concepts: [["👋", "hola"], ["🙏", "gracias"], ["✅", "sí"], ["❌", "no"], ["💧", "agua"], ["☕", "café"], ["🍞", "pan"], ["🍎", "manzana"],
    ["🙋", "yo"], ["👉", "tú"], ["👨", "hombre"], ["👩", "mujer"], ["🧒", "niño / niña"], ["🏠", "casa"], ["🐶", "perro"], ["🐱", "gato"], ["📖", "libro"]],
  units: [{ t: "Primeras palabras", from: 0, to: 8 }, { t: "Personas, animales y cosas", from: 8, to: 17 }],
  lang: {
    en: { w: [["hello"], ["thank you"], ["yes"], ["no"], ["water"], ["coffee"], ["bread"], ["apple"], ["I"], ["you"], ["man"], ["woman"], ["child"], ["house"], ["dog"], ["cat"], ["book"]],
      note: "En inglés no hay género: «the» vale para el, la, los y las. «I» (yo) siempre va en mayúscula." },
    fr: { art: true, w: [["bonjour"], ["merci"], ["oui"], ["non"], ["l'eau"], ["le café"], ["le pain"], ["la pomme"], ["je"], ["tu"], ["l'homme"], ["la femme"], ["l'enfant"], ["la maison"], ["le chien"], ["le chat"], ["le livre"]],
      note: "«le» es masculino y «la» femenino; delante de vocal o h muda se escribe «l'». Muchas letras finales no se pronuncian." },
    de: { art: true, w: [["hallo"], ["danke"], ["ja"], ["nein"], ["das Wasser"], ["der Kaffee"], ["das Brot"], ["der Apfel"], ["ich"], ["du"], ["der Mann"], ["die Frau"], ["das Kind"], ["das Haus"], ["der Hund"], ["die Katze"], ["das Buch"]],
      note: "El alemán tiene tres géneros: der (masculino), die (femenino) y das (neutro). Los sustantivos se escriben siempre con mayúscula." },
    it: { art: true, w: [["ciao"], ["grazie"], ["sì"], ["no"], ["l'acqua"], ["il caffè"], ["il pane"], ["la mela"], ["io"], ["tu"], ["l'uomo"], ["la donna"], ["il bambino"], ["la casa"], ["il cane"], ["il gatto"], ["il libro"]],
      note: "«il» es masculino y «la» femenino; delante de vocal, «l'». Se lee casi como se escribe." },
    pt: { art: true, w: [["olá"], ["obrigado"], ["sim"], ["não"], ["a água"], ["o café"], ["o pão"], ["a maçã"], ["eu"], ["tu"], ["o homem"], ["a mulher"], ["a criança"], ["a casa"], ["o cão"], ["o gato"], ["o livro"]],
      note: "Portugués de Portugal: «o» es masculino y «a» femenino. Una mujer dice «obrigada». La «ã» suena nasal." },
    ru: { w: [["привет", "privet"], ["спасибо", "spasibo"], ["да", "da"], ["нет", "net"], ["вода", "vodá"], ["кофе", "kófe"], ["хлеб", "jleb"], ["яблоко", "yábloko"], ["я", "ya"], ["ты", "ty"], ["мужчина", "muzhchína"], ["женщина", "zhénshchina"], ["ребёнок", "rebiónok"], ["дом", "dom"], ["собака", "sobáka"], ["кошка", "kóshka"], ["книга", "kníga"]],
      note: "El ruso usa el alfabeto cirílico. Debajo de cada palabra tienes cómo se lee; la tilde marca la sílaba fuerte (no se escribe en ruso)." },
    pl: { w: [["cześć"], ["dziękuję"], ["tak"], ["nie"], ["woda"], ["kawa"], ["chleb"], ["jabłko"], ["ja"], ["ty"], ["mężczyzna"], ["kobieta"], ["dziecko"], ["dom"], ["pies"], ["kot"], ["książka"]],
      note: "El polaco no tiene artículos. Ojo a las letras especiales: «ł» suena como «u», «ę» y «ą» son nasales, «cz» como «ch»." },
    ro: { w: [["salut"], ["mulțumesc"], ["da"], ["nu"], ["apă"], ["cafea"], ["pâine"], ["măr"], ["eu"], ["tu"], ["bărbat"], ["femeie"], ["copil"], ["casă"], ["câine"], ["pisică"], ["carte"]],
      note: "En rumano el artículo «el/la» va pegado al final de la palabra (casa = casă, la casa = casa). «ă» es una vocal neutra y «â/î» suenan muy cerradas." },
    nl: { art: true, w: [["hallo"], ["dank je"], ["ja"], ["nee"], ["het water"], ["de koffie"], ["het brood"], ["de appel"], ["ik"], ["jij"], ["de man"], ["de vrouw"], ["het kind"], ["het huis"], ["de hond"], ["de kat"], ["het boek"]],
      note: "Hay dos artículos: «de» (la mayoría) y «het» (neutro). La «g» suena como una «j» suave española." },
    el: { w: [["γεια", "yia"], ["ευχαριστώ", "efjaristó"], ["ναι", "ne"], ["όχι", "óji"], ["νερό", "neró"], ["καφές", "kafés"], ["ψωμί", "psomí"], ["μήλο", "mílo"], ["εγώ", "egó"], ["εσύ", "esí"], ["άντρας", "ándras"], ["γυναίκα", "yinéka"], ["παιδί", "pedí"], ["σπίτι", "spíti"], ["σκύλος", "skílos"], ["γάτα", "gáta"], ["βιβλίο", "vivlío"]],
      note: "El griego usa su propio alfabeto. Ojo: «ναι» (ne) significa SÍ. La tilde marca la sílaba fuerte, como en español." },
    zh: { w: [["你好", "nǐ hǎo"], ["谢谢", "xièxie"], ["是", "shì"], ["不是", "bú shì"], ["水", "shuǐ"], ["咖啡", "kāfēi"], ["面包", "miànbāo"], ["苹果", "píngguǒ"], ["我", "wǒ"], ["你", "nǐ"], ["男人", "nánrén"], ["女人", "nǚrén"], ["孩子", "háizi"], ["房子", "fángzi"], ["狗", "gǒu"], ["猫", "māo"], ["书", "shū"]],
      note: "Cada carácter es una sílaba con significado. La lectura va en pinyin; las marcas son los 4 tonos (ā alto, á sube, ǎ baja y sube, à baja). Escucha cada palabra varias veces." },
    ja: { w: [["こんにちは", "konnichiwa"], ["ありがとう", "arigatō"], ["はい", "hai"], ["いいえ", "iie"], ["みず", "mizu"], ["コーヒー", "kōhī"], ["パン", "pan"], ["りんご", "ringo"], ["わたし", "watashi"], ["あなた", "anata"], ["おとこのひと", "otoko no hito"], ["おんなのひと", "onna no hito"], ["こども", "kodomo"], ["いえ", "ie"], ["いぬ", "inu"], ["ねこ", "neko"], ["ほん", "hon"]],
      note: "Empezamos con hiragana (あいう…). Las palabras extranjeras, como コーヒー (café) o パン (pan), van en katakana. La raya larga ー alarga la vocal." },
    hi: { w: [["नमस्ते", "namaste"], ["धन्यवाद", "dhanyavād"], ["हाँ", "hā̃"], ["नहीं", "nahī̃"], ["पानी", "pānī"], ["कॉफ़ी", "kôfī"], ["रोटी", "roṭī"], ["सेब", "seb"], ["मैं", "ma͠i"], ["तुम", "tum"], ["आदमी", "ādmī"], ["औरत", "aurat"], ["बच्चा", "baccā"], ["घर", "ghar"], ["कुत्ता", "kuttā"], ["बिल्ली", "billī"], ["किताब", "kitāb"]],
      note: "El hindi se escribe en devanagari, con una línea por encima de las letras. La lectura usa ā, ī, ū para vocales largas y ~ para las nasales." },
    ur: { w: [["سلام", "salām"], ["شکریہ", "shukriyā"], ["ہاں", "hā̃"], ["نہیں", "nahī̃"], ["پانی", "pānī"], ["کافی", "kāfī"], ["روٹی", "roṭī"], ["سیب", "seb"], ["میں", "ma͠i"], ["تم", "tum"], ["آدمی", "ādmī"], ["عورت", "aurat"], ["بچہ", "baccā"], ["گھر", "ghar"], ["کتا", "kuttā"], ["بلی", "billī"], ["کتاب", "kitāb"]],
      note: "El urdu se escribe de derecha a izquierda con letras de origen árabe-persa. Hablado, se parece mucho al hindi." },
    ar: { w: [["مرحبا", "marḥaban"], ["شكرا", "shukran"], ["نعم", "naʿam"], ["لا", "lā"], ["ماء", "māʾ"], ["قهوة", "qahwa"], ["خبز", "khubz"], ["تفاحة", "tuffāḥa"], ["أنا", "anā"], ["أنت", "anta"], ["رجل", "rajul"], ["امرأة", "imraʾa"], ["طفل", "ṭifl"], ["بيت", "bayt"], ["كلب", "kalb"], ["قطة", "qiṭṭa"], ["كتاب", "kitāb"]],
      note: "El árabe se escribe de derecha a izquierda y las letras se unen entre sí. Normalmente no se escriben las vocales cortas: por eso te damos la lectura." },
    bn: { w: [["নমস্কার", "nomoshkar"], ["ধন্যবাদ", "dhonnobad"], ["হ্যাঁ", "hyã"], ["না", "na"], ["পানি", "pani"], ["কফি", "kofi"], ["রুটি", "ruti"], ["আপেল", "apel"], ["আমি", "ami"], ["তুমি", "tumi"], ["পুরুষ", "purush"], ["মহিলা", "mohila"], ["শিশু", "shishu"], ["বাড়ি", "bari"], ["কুকুর", "kukur"], ["বিড়াল", "biral"], ["বই", "boi"]],
      note: "El bengalí tiene su propio alfabeto, con una línea por arriba como el hindi. «Agua» es পানি (pani) en Bangladés y জল (jol) en Bengala Occidental." }
  }
};

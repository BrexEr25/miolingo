/* MioLingo · Bengalí para hispanohablantes (A1 → B2, MCER).
   No existe un examen internacional de bengalí alineado con el MCER: las pruebas de nivel son de MioLingo,
   con un aprobado orientativo del 60 %, y se indican las certificaciones reales disponibles.
   En cada ejercicio la PRIMERA opción es la correcta; la app las baraja. */
window.ML = window.ML || { courses: {} };
ML.courses.bn = { id: "bn", name: "Bengalí", native: "বাংলা", voice: "bn-BD", voice2: "bn-IN", dir: "ltr", color: "#0b7a4b",
    exams: { A1: "No hay un examen internacional estándar alineado con el MCER.", A2: "Opciones: cursos certificados de universidades (Bangladés, India).", B1: "Prueba ACTFL OPI en algunos centros.", B2: "Diplomas universitarios de bengalí para extranjeros.", C1: "Diplomas avanzados universitarios." },
    links: [["ACTFL (pruebas de dominio)", "https://www.actfl.org/"]],
    rom: { "আমি": "ami", "ভালো": "bhalo", "আছি": "achhi", "আমার": "amar", "না": "na", "তুমি": "tumi", "ধন্যবাদ": "dhonnobad", "আবার": "abar", "দেখা": "dekha", "হবে": "hobe", "একটা": "ekta", "বোন": "bon", "আছে": "achhe", "ভাই": "bhai", "ছাত্র": "chhatro", "দুটো": "duto", "নেই": "nei", "মাংস": "mangsho", "খাই": "khai", "খায়": "khay", "আপনি": "apni", "কি": "ki", "কফি": "kofi", "খান": "khan", "চা": "cha", "আমাকে": "amake", "এক": "ek", "কাপ": "kap", "দিন": "din", "দাও": "dao" },
    levels: ["A1", "A2", "B1", "B2"],
    grade: { max: 100, pct: true, pass: 60, src: "orientativo, en porcentaje: no hay un examen oficial de bengalí alineado con el MCER" },
    units: [
    { id: "bn-a1-1", voc: [["আমি","ami","yo"], ["আমার","amar","mi"], ["নাম","nam","nombre"], ["আপনি","apni","usted"], ["কেমন","kemon","cómo"], ["ভালো","bhalo","bien, bueno"], ["আছি","achhi","estoy"], ["স্পেন থেকে","Spen theke","de España"], ["আবার দেখা হবে","abar dekha hobe","hasta la vista"]],
      lv: "A1", t: "Saludos y presentarse",
      tip: "<p>El bengalí tiene su propio alfabeto y se escribe de izquierda a derecha.</p><p>Como en hindi, el verbo va <b>al final</b>: আমি ভালো আছি (ami bhalo achhi) = estoy bien.</p><p>Saludo: en Bangladés es habitual <b>আসসালামু আলাইকুম</b>; en Bengala Occidental (India), <b>নমস্কার</b> (nomoshkar).</p>",
      ex: [
        { t: "pairs", p: [["নমস্কার (nomoshkar)", "hola"], ["ধন্যবাদ (dhonnobad)", "gracias"], ["হ্যাঁ (hyã)", "sí"], ["না (na)", "no"], ["বন্ধু (bondhu)", "amigo"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Pablo»?", o: ["আমার নাম পাবলো। (amar nam Pablo)", "আমি নাম পাবলো। (ami nam Pablo)", "তোমার নাম পাবলো। (tomar nam Pablo)"], e: "আমার = mi; তোমার = tu." },
        { t: "mc", q: "«আপনি কেমন আছেন?» (apni kemon achhen?) significa…", o: ["¿Cómo está usted?", "¿Cómo se llama usted?", "¿De dónde es usted?"], e: "আপনি (apni) = usted." },
        { t: "build", es: "Estoy bien.", w: ["আমি", "ভালো", "আছি"], x: ["আমার", "না", "তুমি"], e: "আমি ভালো আছি (ami bhalo achhi)." },
        { t: "mc", q: "«Soy de España»:", o: ["আমি স্পেন থেকে এসেছি। (ami Spen theke eshechhi)", "আমি স্পেন। (ami Spen)", "আমার স্পেন। (amar Spen)"], e: "থেকে এসেছি = he venido de." },
        { t: "listen", say: "ধন্যবাদ, আবার দেখা হবে", w: ["ধন্যবাদ", "আবার", "দেখা", "হবে"], x: ["আমি", "না"], e: "Gracias, nos volveremos a ver." }
      ] },
    { id: "bn-a1-2", voc: [["একটা","ekta","un, una"], ["আছে","achhe","hay, tiene"], ["নেই","nei","no hay"], ["কোনো","kono","ningún"], ["বয়স","boyosh","edad"], ["ওর","or","su (de él o de ella)"], ["শিক্ষক","shikkhok","profesor/a"], ["ছাত্র","chhatro","estudiante"], ["দুটো","duto","dos"], ["ষোলো","sholo","dieciséis"], ["দশ","dosh","diez"], ["লম্বা","lomba","alto/a"]],
      lv: "A1", t: "Familia y «tengo»",
      tip: "<p>El bengalí <b>no tiene género gramatical</b>: el verbo y el adjetivo no cambian por hombre o mujer.</p><p>Posesivos: <b>আমার</b> (amar, mi), <b>তোমার</b> (tomar, tu), <b>আপনার</b> (apnar, su, usted), <b>ওর</b> (or, su de él/ella).</p><p>«Tengo»: <b>আমার একটা ভাই আছে</b> (amar ekta bhai achhe) = «de mí un hermano hay». Negativo: <b>নেই</b> (nei).</p>",
      ex: [
        { t: "pairs", p: [["বাবা (baba)", "papá"], ["মা (ma)", "mamá"], ["ভাই (bhai)", "hermano"], ["বোন (bon)", "hermana"], ["ছেলে (chhele)", "hijo / chico"]] },
        { tr: "___ ekta bon achhe.", t: "gap", s: "___ একটা বোন আছে। = Tengo una hermana.", o: ["আমার", "আমি", "আমাকে"], e: "Posesión: আমার … আছে." },
        { tr: "amar kono bhai ___.", t: "gap", s: "আমার কোনো ভাই ___ । = No tengo hermanos.", o: ["নেই", "আছে", "না আছি"], e: "নেই = no hay / no tengo." },
        { t: "mc", q: "«আপনার বয়স কত?» (apnar boyosh koto?) significa…", o: ["¿Cuántos años tiene usted?", "¿Cómo se llama usted?", "¿Dónde vive usted?"], e: "বয়স = edad; কত = cuánto." },
        { t: "mc", q: "«আমার মা শিক্ষক» (amar ma shikkhok) significa…", o: ["Mi madre es profesora", "Mi madre es médica", "Mi padre es profesor"], e: "শিক্ষক = profesor/a. En presente no hace falta verbo «ser»." },
        { tr: "or ___ Rahul.", t: "gap", s: "ওর ___ রাহুল। = Su nombre es Rahul.", o: ["নাম", "নামে", "নামটা আছি"], e: "ওর নাম = su nombre." },
        { t: "build", es: "Mi hermano es estudiante.", w: ["আমার", "ভাই", "ছাত্র"], x: ["আমি", "আছি"], e: "amar bhai chhatro." },
        { t: "listen", say: "আমার দুটো বোন আছে।", w: ["আমার", "দুটো", "বোন", "আছে"], x: ["আমি", "নেই"], e: "Tengo dos hermanas." },
        { t: "mc", q: "En bengalí, «alto» para un chico y para una chica…", o: ["Es la misma palabra: লম্বা", "Cambia de -o a -i", "Lleva -ā o -ī como en hindi"], e: "No hay género gramatical." },
        { tr: "amar nam Mita. amar boyosh sholo. amar ekta bhai achhe. or nam Roni. or boyosh dosh.", t: "read", p: "আমার নাম মিতা। আমার বয়স ষোলো। আমার একটা ভাই আছে। ওর নাম রনি। ওর বয়স দশ।", q: "¿Cuántos años tiene Roni?", o: ["10", "16", "6"], e: "ওর বয়স দশ (dosh = 10)." }
      ] },
    { id: "bn-a1-3", voc: [["রোজ","roj","cada día"], ["খাই","khai","como, tomo (también bebidas)"], ["বলে","bole","habla"], ["কোথায়","kothay","dónde"], ["থাকেন","thaken","vive (usted)"], ["মাংস","mangsho","carne"], ["কাপ","kap","taza"], ["দিন","din","dé (por favor)"], ["ওষুধের দোকান","oshudher dokan","farmacia"], ["সোমবার","shombar","lunes"], ["শনিবার","shonibar","sábado"], ["রবিবার","robibar","domingo"], ["সকাল","shokal","mañana (parte del día)"], ["রাত","rat","noche"], ["বন্ধ","bondho","cerrado"]],
      lv: "A1", t: "Rutina, presente y comida",
      tip: "<p>Presente simple, el verbo cambia por <b>persona</b>: আমি খাই (ami khai, como), তুমি খাও (tumi khao), সে খায় (she khay), আপনি খান (apni khan).</p><p>Hora: <b>কটা বাজে?</b> (kota baje?) – <b>আটটা বাজে</b> (son las ocho).</p><p>Pedir: <b>আমাকে এক কাপ চা দিন</b> (déme una taza de té).</p>",
      ex: [
        { t: "pairs", p: [["ভাত (bhat)", "arroz cocido"], ["মাছ (machh)", "pescado"], ["জল / পানি (jol / pani)", "agua"], ["চা (cha)", "té"], ["রুটি (ruti)", "pan plano"]] },
        { tr: "ami roj cha ___.", t: "gap", s: "আমি রোজ চা ___ । = Bebo té todos los días.", o: ["খাই", "খায়", "খান"], e: "আমি → খাই. (En bengalí el té se «come»: চা খাওয়া)." },
        { tr: "she bangla ___.", t: "gap", s: "সে বাংলা ___ । = Él/ella habla bengalí.", o: ["বলে", "বলি", "বলো"], e: "সে → বলে (bole)." },
        { tr: "apni kothay ___?", t: "gap", s: "আপনি কোথায় ___ ? = ¿Dónde vive usted?", o: ["থাকেন", "থাকি", "থাকে"], e: "আপনি → -েন (thaken)." },
        { t: "mc", q: "«কটা বাজে?» significa…", o: ["¿Qué hora es?", "¿Cuánto cuesta?", "¿Cuántos son?"], e: "বাজা = sonar (la hora)." },
        { t: "mc", q: "«সাড়ে সাতটা» (share satta) es…", o: ["Las 7:30", "Las 7:15", "Las 6:30"], e: "সাড়ে = y media." },
        { t: "build", es: "No como carne.", w: ["আমি", "মাংস", "খাই", "না"], x: ["খায়", "নেই"], e: "La negación না va detrás del verbo." },
        { t: "listen", say: "আপনি কি কফি খান?", w: ["আপনি", "কি", "কফি", "খান"], x: ["খাই", "চা"], e: "কি = partícula de pregunta sí/no." },
        { t: "build", es: "Déme una taza de té, por favor.", w: ["আমাকে", "এক", "কাপ", "চা", "দিন"], x: ["আমি", "দাও"], e: "দিন = dé (usted)." },
        { tr: "oshudher dokan: shombar theke shonibar, shokal nota theke rat atta. robibar bondho.", t: "read", p: "ওষুধের দোকান: সোমবার থেকে শনিবার, সকাল নটা থেকে রাত আটটা। রবিবার বন্ধ।", q: "¿Cuándo está cerrada la farmacia?", o: ["El domingo", "El sábado", "El lunes"], e: "রবিবার বন্ধ." }
      ] },
    { id: "bn-a2-1", lv: "A2", t: "Pasado simple",
      tip: "<p>Pasado simple: raíz + <b>-লাম</b> (yo), <b>-লে</b> (tú), <b>-ল</b> (él/ella), <b>-লেন</b> (usted).</p><p>যাওয়া (ir): আমি <b>গেলাম</b>, সে <b>গেল</b>. খাওয়া (comer): আমি <b>খেলাম</b>. দেখা (ver): আমি <b>দেখলাম</b>.</p><p>Negación del pasado: <b>নি</b> + presente: আমি যাইনি (no fui).</p>",
      ex: [
        { t: "gap", s: "গতকাল আমি বাজারে ___ । = Ayer fui al mercado.", o: ["গেলাম", "গেল", "যাই"], e: "আমি → গেলাম." },
        { t: "gap", s: "গতকাল সে ঢাকায় ___ । = Ayer fue a Daca.", o: ["গেল", "গেলাম", "যাবে"], e: "সে → গেল." },
        { t: "gap", s: "আমরা একটা সিনেমা ___ । = Vimos una película.", o: ["দেখলাম", "দেখি", "দেখবে"], e: "আমরা usa la forma de 1.ª persona: দেখলাম." },
        { t: "mc", q: "En «আমি এখনো খাইনি» (no he comido todavía), «নি» indica…", o: ["negación en pasado", "futuro", "pregunta"], e: "Raíz + -ি + নি = no (pasado)." },
        { t: "mc", q: "«আপনি কী করলেন?» (apni ki korlen?) significa…", o: ["¿Qué hizo usted?", "¿Qué hace usted?", "¿Qué hará usted?"], e: "করলেন = hizo (usted)." },
        { t: "mc", q: "«আমি সেখানে যাইনি» significa…", o: ["No fui allí", "Iré allí", "Voy allí"], e: "-নি = negación en pasado." },
        { t: "build", es: "Ayer escribí una carta.", w: ["গতকাল", "আমি", "একটা", "চিঠি", "লিখলাম"], x: ["লেখে", "লিখব"], e: "লেখা → লিখলাম." },
        { t: "listen", say: "গত বছর আমরা কলকাতায় গেলাম।", w: ["গত", "বছর", "আমরা", "কলকাতায়", "গেলাম"], x: ["যাব", "গেল"], e: "গত বছর = el año pasado." },
        { t: "mc", q: "«গতকাল» significa…", o: ["Ayer", "Mañana", "Hoy"], e: "আজ = hoy; আগামীকাল = mañana." },
        { tr: "priyo Sara, chhuti khub bhalo katlo! amra roj shomudre shatar katlam ar onek machh khelam. shudhu budhbar brishti holo. iti, Mina", t: "read", p: "প্রিয় সারা, ছুটি খুব ভালো কাটল! আমরা রোজ সমুদ্রে সাঁতার কাটলাম আর অনেক মাছ খেলাম। শুধু বুধবার বৃষ্টি হল। ইতি, মিনা", q: "¿Qué pasó el miércoles?", o: ["Llovió", "Nadaron", "Comieron pescado"], e: "বুধবার বৃষ্টি হল." }
      ] },
    { id: "bn-a2-2", lv: "A2", t: "Lugares y direcciones",
      tip: "<p>Lugar: terminación <b>-এ / -য় / -তে</b>: বাড়িতে (en casa), ঢাকায় (en Daca).</p><p>Posposiciones con genitivo <b>-এর / -র</b>: টেবিলের <b>উপরে</b> (sobre la mesa), ব্যাংকের <b>কাছে</b> (cerca del banco), স্টেশনের <b>সামনে</b> (frente a la estación); <b>থেকে</b> (desde).</p><p>Direcciones: <b>ডান দিকে</b> (a la derecha), <b>বাঁ দিকে</b> (a la izquierda), <b>সোজা</b> (recto).</p>",
      ex: [
        { t: "gap", s: "বইটা টেবিলের ___ । = El libro está sobre la mesa.", o: ["উপরে", "থেকে", "কাছে"], e: "উপরে = encima." },
        { t: "gap", s: "আমি ঢাকা ___ এসেছি। = Vengo de Daca.", o: ["থেকে", "উপরে", "সামনে"], e: "থেকে = desde." },
        { t: "gap", s: "ওষুধের দোকানটা ব্যাংকের ___ । = La farmacia está cerca del banco.", o: ["কাছে", "থেকে", "উপরে"], e: "-এর কাছে = cerca de." },
        { t: "mc", q: "«সোজা যান, তারপর ডান দিকে ঘুরুন» significa…", o: ["Siga recto y luego gire a la derecha", "Gire a la izquierda y siga recto", "Vuelva atrás"], e: "ডান = derecha; বাঁ = izquierda." },
        { t: "mc", q: "«স্টেশনটা কোথায়?» (sṭeshonṭa kothay?) significa…", o: ["¿Dónde está la estación?", "¿Cuándo sale el tren?", "¿Está lejos?"], e: "কোথায় = dónde." },
        { t: "gap", s: "আমি বাসে ___ অফিসে যাই। = Voy a la oficina en autobús.", o: ["করে", "থেকে", "উপরে"], e: "বাসে করে = en autobús." },
        { t: "build", es: "El hotel está frente a la estación.", w: ["হোটেলটা", "স্টেশনের", "সামনে"], x: ["থেকে", "উপরে"], e: "-এর সামনে = enfrente de." },
        { t: "listen", say: "এখান থেকে বাঁ দিকে যান।", w: ["এখান", "থেকে", "বাঁ", "দিকে", "যান"], x: ["ডান", "উপরে"], e: "Vaya a la izquierda desde aquí." },
        { t: "mc", q: "«এটা কি এখান থেকে দূরে?» significa…", o: ["¿Está lejos de aquí?", "¿Está cerca de aquí?", "¿Es aquí?"], e: "দূরে = lejos; কাছে = cerca." },
        { tr: "biggopti: meramoter jonno 3 theke 10 me porjonto 5 nombor bas Mein Roḍe thambe na. onugroho kore parker sṭop byabohar korun.", t: "read", p: "বিজ্ঞপ্তি: মেরামতের জন্য ৩ থেকে ১০ মে পর্যন্ত ৫ নম্বর বাস মেইন রোডে থামবে না। অনুগ্রহ করে পার্কের স্টপ ব্যবহার করুন।", q: "¿Qué deben hacer los pasajeros?", o: ["Usar la parada del parque", "Coger el autobús 3", "Esperar hasta el 10 de mayo"], e: "পার্কের স্টপ ব্যবহার করুন." }
      ] },
    { id: "bn-a2-3", lv: "A2", t: "Gustos y comparar",
      tip: "<p>Gustar: <b>আমার … ভালো লাগে</b> (amar … bhalo lage).</p><p>Comparar: A, B<b>-এর চেয়ে</b> + adjetivo: ট্রেন বাসের <b>চেয়ে</b> দ্রুত. «Más»: <b>বেশি</b>.</p><p>Superlativo: <b>সবচেয়ে</b> + adjetivo: সবচেয়ে বড় (el más grande).</p>",
      ex: [
        { t: "gap", s: "আমার বাংলা খাবার ___ লাগে। = Me gusta la comida bengalí.", o: ["ভালো", "বেশি", "চেয়ে"], e: "ভালো লাগে = me gusta." },
        { t: "gap", s: "ট্রেন বাসের ___ দ্রুত। = El tren es más rápido que el autobús.", o: ["চেয়ে", "থেকে উপরে", "সবচেয়ে"], e: "B-এর চেয়ে." },
        { t: "gap", s: "ঢাকা বাংলাদেশের ___ বড় শহর।", o: ["সবচেয়ে", "চেয়ে", "বেশি"], e: "সবচেয়ে = el más." },
        { t: "mc", q: "«আমার ভাই আমার চেয়ে বড়» significa…", o: ["Mi hermano es mayor que yo", "Mi hermano es como yo", "Soy mayor que mi hermano"], e: "আমার চেয়ে = que yo." },
        { t: "gap", s: "আমার কফির চেয়ে চা ___ ভালো লাগে।", o: ["বেশি", "সবচেয়ে", "কম চেয়ে"], e: "Me gusta más el té que el café." },
        { t: "mc", q: "«আমার গান গাইতে ভালো লাগে না» significa…", o: ["No me gusta cantar", "Me gusta cantar", "Quiero cantar"], e: "ভালো লাগে না = no me gusta." },
        { t: "build", es: "Este piso es más barato que aquel.", w: ["এই", "ফ্ল্যাটটা", "ওটার", "চেয়ে", "সস্তা"], x: ["সবচেয়ে", "দামি"], e: "সস্তা = barato; দামি = caro." },
        { t: "listen", say: "আমার পাহাড়ের চেয়ে সমুদ্র বেশি ভালো লাগে।", w: ["আমার", "পাহাড়ের", "চেয়ে", "সমুদ্র", "বেশি", "ভালো", "লাগে"], x: ["সবচেয়ে", "না"], e: "Prefiero el mar a la montaña." },
        { t: "mc", q: "«সবচেয়ে ভালো» significa…", o: ["El mejor", "Mejor que", "Bastante bien"], e: "সবচেয়ে + adjetivo." },
        { tr: "flyaṭ ko: 50 borgomiṭar, mashe 20,000 ṭaka, shohorer kendre. flyaṭ kho: 70 borgomiṭar, mashe 15,000 ṭaka, shohor theke 20 miniṭ dure.", t: "read", p: "ফ্ল্যাট ক: ৫০ বর্গমিটার, মাসে ২০,০০০ টাকা, শহরের কেন্দ্রে। ফ্ল্যাট খ: ৭০ বর্গমিটার, মাসে ১৫,০০০ টাকা, শহর থেকে ২০ মিনিট দূরে।", q: "¿Qué es cierto?", o: ["El খ es más grande y más barato", "El ক es más grande", "El খ está en el centro"], e: "খ: 70 m², 15 000 taka." }
      ] },
    { id: "bn-b1-1", lv: "B1", t: "Futuro, deber y condiciones",
      tip: "<p>Futuro: raíz + <b>-ব</b> (yo), <b>-বে</b> (tú/él), <b>-বেন</b> (usted): আমি যাব, সে যাবে, আপনি যাবেন.</p><p>Obligación: <b>আমাকে যেতে হবে</b> (tengo que ir). Consejo: <b>তোমার যাওয়া উচিত</b> (deberías ir).</p><p>Condición: <b>যদি</b> … <b>তাহলে</b> …</p>",
      ex: [
        { t: "gap", s: "আগামী বছর আমি বাংলাদেশে ___ । = El año que viene iré a Bangladés.", o: ["যাব", "গেলাম", "যাই"], e: "Futuro 1.ª persona: যাব." },
        { t: "gap", s: "কাল সে আপনাকে ফোন ___ । = Mañana le llamará.", o: ["করবে", "করব", "করল"], e: "সে → করবে." },
        { t: "gap", s: "আমাকে কাল কাজ করতে ___ । = Mañana tengo que trabajar.", o: ["হবে", "আছে", "উচিত"], e: "-তে হবে = tener que." },
        { t: "gap", s: "আপনার ডাক্তারের কাছে যাওয়া ___ । = Debería ir al médico.", o: ["উচিত", "হবে না", "ভালো লাগে"], e: "উচিত = debería." },
        { t: "gap", s: "যদি বৃষ্টি হয়, ___ আমরা বাড়িতে থাকব।", o: ["তাহলে", "কারণ", "যে"], e: "যদি … তাহলে." },
        { t: "mc", q: "«আমি চাই তুমি আমার সঙ্গে এসো» significa…", o: ["Quiero que vengas conmigo", "Vine contigo", "Vendrás conmigo"], e: "চাই = quiero." },
        { t: "build", es: "Creo que tiene razón.", w: ["আমার", "মনে", "হয়", "উনি", "ঠিক", "বলছেন"], x: ["আমি", "হবে"], e: "আমার মনে হয় = me parece." },
        { t: "listen", say: "পড়াশোনা শেষ করার পর আমি বিদেশে চাকরি খুঁজব।", w: ["পড়াশোনা", "শেষ", "করার", "পর", "আমি", "বিদেশে", "চাকরি", "খুঁজব"], x: ["আগে", "খুঁজলাম"], e: "করার পর = después de hacer." },
        { t: "mc", q: "«যদি আমার সময় থাকত, আমি আরও ঘুরতাম» significa…", o: ["Si tuviera tiempo, viajaría más", "Tengo tiempo y viajo", "No viajé por falta de tiempo"], e: "Hipótesis irreal: -ত / -তাম." },
        { t: "read", p: "একটি জরিপ অনুযায়ী, দশজনের মধ্যে সাতজন কর্মী সপ্তাহে অন্তত দুই দিন বাড়ি থেকে কাজ করতে চান। তবে অনেক কোম্পানি এখনো অফিসে কাজ করাই পছন্দ করে।", q: "¿Qué prefieren muchas empresas?", o: ["El trabajo en la oficina", "El teletrabajo total", "Dos días libres"], e: "অফিসে কাজ করাই পছন্দ করে." }
      ] },
    { id: "bn-b1-2", lv: "B1", t: "Relativas y perfecto",
      tip: "<p>Relativas correlativas: <b>যে</b> ছেলেটা ওখানে দাঁড়িয়ে আছে, <b>সে</b> আমার ভাই. Lugar: <b>যেখানে … সেখানে</b>. Tiempo: <b>যখন … তখন</b>.</p><p>Perfecto: raíz + <b>-েছি / -েছে</b>: আমি খেয়েছি (he comido), সে এসেছে (ha venido).</p>",
      ex: [
        { t: "gap", s: "___ বইটা আমি পড়লাম, সেটা খুব ভালো ছিল।", o: ["যে", "সে", "কে"], e: "যে … সেটা." },
        { t: "gap", s: "যে মেয়েটা ওখানে বসে আছে, ___ আমার বোন।", o: ["সে", "যে", "যদি"], e: "Correlativo: সে." },
        { t: "gap", s: "___ আমি থাকি, সেখানে খুব শান্তি।", o: ["যেখানে", "যখন", "যে"], e: "যেখানে … সেখানে." },
        { t: "gap", s: "আমি ইতিমধ্যে খেয়ে ___ । = Ya he comido.", o: ["নিয়েছি", "নেব", "নিই"], e: "খেয়ে নেওয়া (perfecto: নিয়েছি)." },
        { t: "gap", s: "সে এইমাত্র ___ । = Acaba de llegar.", o: ["এসেছে", "আসবে", "আসে"], e: "Perfecto: এসেছে." },
        { t: "mc", q: "«যখন আমি বাড়ি পৌঁছলাম, তখন সবাই ঘুমিয়ে পড়েছিল» significa…", o: ["Cuando llegué a casa, todos se habían dormido", "Cuando llegue, dormirán", "Todos llegaron a casa dormidos"], e: "যখন … তখন." },
        { t: "build", es: "Ya he terminado este trabajo.", w: ["আমি", "এই", "কাজটা", "শেষ", "করেছি"], x: ["করব", "করে"], e: "করেছি = he hecho." },
        { t: "listen", say: "যে পরিশ্রম করে, সে সফল হয়।", w: ["যে", "পরিশ্রম", "করে,", "সে", "সফল", "হয়"], x: ["যদি", "হবে"], e: "Quien se esfuerza, tiene éxito." },
        { t: "mc", q: "«আপনি কি কখনো ভারতে গেছেন?» significa…", o: ["¿Ha estado alguna vez en la India?", "¿Irá a la India?", "¿Vive en la India?"], e: "গেছেন = ha ido (usted)." },
        { t: "read", p: "যে জাদুঘরটি ১৯০২ সালে খোলা হয়েছিল, সেটি মেরামতের জন্য মার্চ পর্যন্ত বন্ধ থাকবে। জাদুঘরের লাইব্রেরির বই রেলস্টেশনের কাছের শাখায় ফেরত দেওয়া যাবে।", q: "¿Dónde se pueden devolver los libros?", o: ["En la sucursal junto a la estación", "En el museo", "No se pueden devolver hasta marzo"], e: "রেলস্টেশনের কাছের শাখায়." }
      ] },
    { id: "bn-b1-3", lv: "B1", t: "Opinar y conectores",
      tip: "<p>Opinar: <b>আমার মতে</b> (en mi opinión), <b>আমার মনে হয়</b> (me parece).</p><p>Conectores: <b>কারণ</b> (porque), <b>তাই</b> (por eso), <b>কিন্তু</b> (pero), <b>যদিও</b> (aunque), <b>তবুও</b> (aun así), <b>একদিকে … অন্যদিকে</b>.</p>",
      ex: [
        { t: "gap", s: "আমার ___ এটা একটা ভালো ধারণা। = En mi opinión, es una buena idea.", o: ["মতে", "মনে", "চেয়ে"], e: "আমার মতে." },
        { t: "gap", s: "বৃষ্টি হচ্ছিল, ___ আমরা বাড়িতে থাকলাম।", o: ["তাই", "কারণ", "যদিও"], e: "তাই = por eso." },
        { t: "gap", s: "সে আসেনি, ___ সে অসুস্থ ছিল।", o: ["কারণ", "তাই", "তবুও"], e: "কারণ = porque." },
        { t: "gap", s: "___ সে ক্লান্ত ছিল, তবুও কাজ করে গেল।", o: ["যদিও", "কারণ", "তাই"], e: "যদিও … তবুও." },
        { t: "mc", q: "«আমি আপনার সঙ্গে একমত» significa…", o: ["Estoy de acuerdo con usted", "No estoy de acuerdo", "Le entiendo"], e: "একমত = de acuerdo." },
        { t: "mc", q: "«একদিকে… অন্যদিকে…» sirve para…", o: ["Presentar dos puntos de vista", "Dar una orden", "Contar un recuerdo"], e: "= por un lado… por otro…" },
        { t: "build", es: "No estoy de acuerdo con usted.", w: ["আমি", "আপনার", "সঙ্গে", "একমত", "নই"], x: ["আছি", "আমার"], e: "নই = no soy/estoy." },
        { t: "listen", say: "একদিকে এটা আরামদায়ক, অন্যদিকে দামি।", w: ["একদিকে", "এটা", "আরামদায়ক,", "অন্যদিকে", "দামি"], x: ["সস্তা", "তাই"], e: "আরামদায়ক = cómodo." },
        { t: "mc", q: "«তবুও» significa…", o: ["Aun así", "Por eso", "Además"], e: "তবুও = sin embargo." },
        { t: "read", p: "অনেক শহরে আলোচনা চলছে, শহরের কেন্দ্রে গাড়ি নিষিদ্ধ করা উচিত কিনা। সমর্থকরা বলেন বাতাস পরিষ্কার হবে, অন্যদিকে বিরোধীরা মনে করেন দোকানগুলোর ক্রেতা কমে যাবে।", q: "¿Qué temen los opositores?", o: ["Que las tiendas pierdan clientes", "Que el aire empeore", "Que haya más coches"], e: "ক্রেতা কমে যাবে." }
      ] },
    { id: "bn-b2-1", lv: "B2", t: "Pasiva y registro formal",
      tip: "<p>Pasiva: sustantivo verbal + <b>করা হয় / হয়েছিল / হবে</b>: সেতুটি ১৯৫০ সালে তৈরি <b>করা হয়েছিল</b>. Agente: <b>দ্বারা</b>.</p><p>Bengalí formal: <b>অনুগ্রহ করে</b> (por favor), <b>নিষিদ্ধ</b> (prohibido), <b>প্রয়োজনীয়</b> (necesario), <b>স্থগিত</b> (aplazado), <b>বিজ্ঞপ্তি</b> (aviso).</p>",
      ex: [
        { t: "gap", s: "সেতুটি ১৯৫০ সালে তৈরি করা ___ ।", o: ["হয়েছিল", "করেছিল", "হবে"], e: "Pasiva pasada: করা হয়েছিল." },
        { t: "gap", s: "ফলাফল আগামী সপ্তাহে প্রকাশ করা ___ ।", o: ["হবে", "হয়েছিল", "করবে"], e: "Pasiva futura." },
        { t: "gap", s: "এই উপন্যাসটি রবীন্দ্রনাথ ঠাকুর ___ লেখা।", o: ["দ্বারা", "থেকে", "চেয়ে"], e: "দ্বারা = por (agente)." },
        { t: "mc", q: "«এখানে ধূমপান নিষিদ্ধ» significa…", o: ["Aquí está prohibido fumar", "Aquí se puede fumar", "Zona de fumadores"], e: "নিষিদ্ধ = prohibido." },
        { t: "gap", s: "___ আপনার টিকিট সঙ্গে রাখুন।", o: ["অনুগ্রহ করে", "কারণ", "তাই"], e: "অনুগ্রহ করে = por favor (formal)." },
        { t: "mc", q: "«সভা স্থগিত করা হয়েছে» significa…", o: ["La reunión ha sido aplazada", "La reunión ha empezado", "La reunión fue larga"], e: "স্থগিত = aplazado." },
        { t: "build", es: "La carta fue enviada ayer.", w: ["চিঠিটা", "গতকাল", "পাঠানো", "হয়েছিল"], x: ["পাঠাব", "করবে"], e: "পাঠানো হয়েছিল." },
        { t: "listen", say: "এই বিষয়ে আগামী মাসে সিদ্ধান্ত নেওয়া হবে।", w: ["এই", "বিষয়ে", "আগামী", "মাসে", "সিদ্ধান্ত", "নেওয়া", "হবে"], x: ["হয়েছিল", "গত"], e: "সিদ্ধান্ত নেওয়া = tomar una decisión." },
        { t: "mc", q: "«প্রয়োজনীয়» significa…", o: ["Necesario", "Prohibido", "Opcional"], e: "প্রয়োজনীয় = necesario." },
        { t: "read", p: "জ্বালানির ক্রমবর্ধমান দামের কারণে অনেক কোম্পানি চার দিনের কর্মসপ্তাহ নিয়ে ভাবছে। প্রাথমিক পরীক্ষায় দেখা গেছে যে এতে উৎপাদনশীলতা অবশ্যই কমে না।", q: "¿Qué mostraron las pruebas?", o: ["Que la productividad no baja necesariamente", "Que la productividad siempre sube", "Que la energía es más barata"], e: "উৎপাদনশীলতা অবশ্যই কমে না." }
      ] },
    { id: "bn-b2-2", lv: "B2", t: "Hipótesis y conectores avanzados",
      tip: "<p>Hipótesis irreal: <b>যদি আমি জানতাম, তাহলে আসতাম</b> (si lo hubiera sabido, habría venido).</p><p>Conectores: <b>সত্ত্বেও</b> (a pesar de), <b>কারণে</b> (a causa de), <b>যত … তত</b> (cuanto más… más), <b>শুধু … নয়, … ও</b> (no solo… sino también).</p>",
      ex: [
        { t: "gap", s: "বৃষ্টি ___ খেলা চলতে থাকল। = A pesar de la lluvia, el partido siguió.", o: ["সত্ত্বেও", "কারণে", "তাই"], e: "সত্ত্বেও = a pesar de." },
        { t: "gap", s: "কুয়াশার ___ ফ্লাইট বাতিল হল।", o: ["কারণে", "সত্ত্বেও", "চেয়ে"], e: "-এর কারণে = a causa de." },
        { t: "gap", s: "যদি আমি জানতাম, তাহলে অবশ্যই ___ ।", o: ["আসতাম", "আসব", "এসেছি"], e: "Hipótesis irreal: আসতাম." },
        { t: "gap", s: "তুমি ___ বেশি অনুশীলন করবে, তত ভালো বলতে পারবে।", o: ["যত", "তত", "সবচেয়ে"], e: "যত … তত." },
        { t: "gap", s: "পরিকল্পনাটা ভালো; ___ খরচ অনেক বেশি।", o: ["তবে", "তাই", "কারণ"], e: "তবে = sin embargo." },
        { t: "mc", q: "«আপনার সাহায্যের কারণেই আমি পাস করেছি» significa…", o: ["Gracias a su ayuda aprobé", "A pesar de su ayuda suspendí", "Necesito su ayuda"], e: "কারণেই = precisamente gracias a." },
        { t: "build", es: "A pesar del frío, salimos.", w: ["ঠান্ডা", "সত্ত্বেও", "আমরা", "বাইরে", "গেলাম"], x: ["কারণে", "যাব"], e: "সত্ত্বেও." },
        { t: "listen", say: "এটা অস্বীকার করা যায় না যে সামাজিক মাধ্যম আমাদের আচরণ বদলে দিয়েছে।", w: ["এটা", "অস্বীকার", "করা", "যায়", "না", "যে", "সামাজিক", "মাধ্যম", "আমাদের", "আচরণ", "বদলে", "দিয়েছে"], x: ["যাবে", "দেবে"], e: "No se puede negar que…" },
        { t: "mc", q: "«শুধু … নয়, … ও» significa…", o: ["No solo … sino también …", "Ni … ni …", "O … o …"], e: "শুধু সে নয়, আমিও = no solo él, también yo." },
        { t: "read", p: "যদিও বিদেশে পড়াশোনার অনেক সুবিধা আছে, তবুও এর আর্থিক চাপকে উপেক্ষা করা যায় না। তবে বৃত্তি এই চাপ অনেকটাই কমাতে পারে।", q: "¿Qué pueden hacer las becas?", o: ["Reducir mucho la carga económica", "Eliminar las ventajas", "Sustituir los estudios"], e: "অনেকটাই কমাতে পারে." }
      ] },
    { id: "bn-b2-3", lv: "B2", t: "Noticias y estilo indirecto",
      tip: "<p>Estilo indirecto con <b>যে</b>: সে বলল <b>যে</b> সে ক্লান্ত. Pregunta indirecta con <b>কিনা</b>: সে জিজ্ঞেস করল আমি আসব <b>কিনা</b>.</p><p>Noticias: <b>অনুযায়ী</b> (según), <b>জানিয়েছে</b> (ha informado), <b>বর্তমানে</b> (actualmente), <b>আশা করা হচ্ছে</b> (se espera).</p><p>Cartas: <b>মাননীয়</b> (estimado/a), <b>বিনীত</b> (atentamente).</p>",
      ex: [
        { t: "gap", s: "মন্ত্রী বললেন ___ পরিস্থিতি নিয়ন্ত্রণে আছে।", o: ["যে", "কিনা", "তাই"], e: "বলা যে." },
        { t: "gap", s: "সে জিজ্ঞেস করল আমি ওর ঠিকানা জানি ___ ।", o: ["কিনা", "যে", "তাহলে"], e: "Pregunta indirecta: কিনা." },
        { t: "gap", s: "কোম্পানির মুখপাত্রের ___ সব বিকল্প বিবেচনা করা হচ্ছে।", o: ["মতে", "চেয়ে", "থেকে"], e: "-এর মতে = según." },
        { t: "gap", s: "সে বলল যে সে কাল ফোন ___ ।", o: ["করবে", "করব", "করলাম"], e: "Se mantiene la persona del sujeto: করবে." },
        { t: "mc", q: "«বিনীত» al final de una carta se usa…", o: ["Para cerrar una carta formal", "Para saludar a un amigo", "Para pedir perdón"], e: "= Atentamente." },
        { t: "mc", q: "«বর্তমানে» significa…", o: ["Actualmente", "Antes", "Pronto"], e: "বর্তমানে = en la actualidad." },
        { t: "build", es: "Me preguntó si vendría.", w: ["সে", "আমাকে", "জিজ্ঞেস", "করল", "আমি", "আসব", "কিনা"], x: ["যে", "এলাম"], e: "… আসব কিনা." },
        { t: "listen", say: "পৌরসভা জানিয়েছে যে সপ্তাহান্তে তীব্র যানজট আশা করা হচ্ছে।", w: ["পৌরসভা", "জানিয়েছে", "যে", "সপ্তাহান্তে", "তীব্র", "যানজট", "আশা", "করা", "হচ্ছে"], x: ["কিনা", "হবে"], e: "যানজট = atasco." },
        { t: "mc", q: "«মাননীয়» se usa…", o: ["Para dirigirse con respeto (estimado/a)", "Para hablar con un niño", "Para despedirse de un amigo"], e: "Fórmula formal de saludo." },
        { t: "read", p: "প্রিয় গ্রাহক, আপনার অর্ডার পাঠানো হয়েছে। যদি পাঁচ কর্মদিবসের মধ্যে পার্সেল না পান, তাহলে অনুগ্রহ করে আমাদের গ্রাহক সেবার সঙ্গে যোগাযোগ করুন।", q: "¿Qué debe hacer el cliente si no llega en cinco días?", o: ["Contactar con atención al cliente", "Hacer otro pedido", "Esperar otros cinco días"], e: "গ্রাহক সেবার সঙ্গে যোগাযোগ করুন." }
      ] }
  ],
  test: {
    A1: [
      { t: "mc", q: "«আপনার নাম কী?» (apnar nam ki?) significa…", o: ["¿Cómo se llama usted?", "¿Cómo está usted?", "¿De dónde es usted?"], e: "নাম = nombre." },
      { tr: "ami roj bhat ___.", t: "gap", s: "আমি রোজ ভাত ___ ।", o: ["খাই", "খায়", "খান"], e: "আমি → খাই." },
      { tr: "amar ekta bon ___.", t: "gap", s: "আমার একটা বোন ___ ।", o: ["আছে", "আছি", "নেই আছে"], e: "আমার … আছে." },
      { t: "mc", q: "«আমার খিদে পেয়েছে» significa…", o: ["Tengo hambre", "Tengo sed", "Tengo sueño"], e: "খিদে = hambre; তেষ্টা = sed." },
      { t: "lmc", say: "আমি ঢাকায় থাকি আর একটা ব্যাংকে কাজ করি।", q: "¿Qué has oído?", o: ["Vive en Daca y trabaja en un banco", "Estudia en Daca", "Vive en Calcuta y trabaja en un banco"], e: "ব্যাংকে কাজ করি." }
    ],
    A2: [
      { t: "gap", s: "গতকাল আমরা সমুদ্রে ___ ।", o: ["গেলাম", "যাব", "যাই"], e: "Pasado: গেলাম." },
      { t: "mc", q: "En «সে গতকাল আসেনি», «আসেনি» es…", o: ["pasado negativo", "futuro", "presente"], e: "-নি = no (pasado)." },
      { t: "gap", s: "ট্রেন বাসের ___ দ্রুত।", o: ["চেয়ে", "থেকে", "উপরে"], e: "চেয়ে." },
      { t: "gap", s: "বইটা টেবিলের ___ ।", o: ["উপরে", "থেকে", "চেয়ে"], e: "উপরে." },
      { t: "lmc", say: "চট্টগ্রামের ট্রেন সাত নম্বর প্ল্যাটফর্ম থেকে ছাড়বে।", q: "¿De qué andén sale el tren?", o: ["Del 7", "Del 17", "Del 70"], e: "সাত নম্বর প্ল্যাটফর্ম." }
    ],
    B1: [
      { t: "gap", s: "আগামী সপ্তাহে আমি কলকাতায় ___ ।", o: ["যাব", "গেলাম", "যাই"], e: "Futuro: যাব." },
      { t: "gap", s: "আমাকে কাল কাজ করতে ___ ।", o: ["হবে", "উচিত", "আছে"], e: "-তে হবে." },
      { t: "gap", s: "___ ছেলেটা ওখানে দাঁড়িয়ে আছে, সে আমার ভাই।", o: ["যে", "সে", "কে"], e: "যে … সে." },
      { t: "gap", s: "সে আসেনি ___ সে অসুস্থ ছিল।", o: ["কারণ", "তাই", "তবুও"], e: "কারণ." },
      { t: "lmc", say: "যদিও হোটেলটা দামি ছিল, তবুও সেবা একদম ভালো ছিল না।", q: "¿Qué opinan del hotel?", o: ["Caro y con mal servicio", "Barato y con buen servicio", "Caro pero con buen servicio"], e: "সেবা ভালো ছিল না." }
    ],
    B2: [
      { t: "gap", s: "ভবনটি গত শতাব্দীতে তৈরি করা ___ ।", o: ["হয়েছিল", "করেছিল", "হবে"], e: "Pasiva: করা হয়েছিল." },
      { t: "gap", s: "যদি আমি জানতাম, তাহলে ___ ।", o: ["আসতাম", "আসব", "এসেছি"], e: "Hipótesis irreal." },
      { t: "gap", s: "অসুবিধা ___ প্রকল্পটি শেষ হল।", o: ["সত্ত্বেও", "কারণে যে", "তাই"], e: "সত্ত্বেও." },
      { t: "gap", s: "সে জিজ্ঞেস করল আমি আসব ___ ।", o: ["কিনা", "যে", "তাহলে"], e: "কিনা." },
      { t: "lmc", say: "যদিও এই সিদ্ধান্ত নিয়ে বিতর্ক হয়েছিল, তবুও এতে দুর্ঘটনা অনেক কমেছে।", q: "¿Qué se dice de la decisión?", o: ["Fue polémica, pero redujo los accidentes", "Fue popular y no cambió nada", "Aumentó los accidentes"], e: "দুর্ঘটনা অনেক কমেছে." }
    ]
  },
  exam: {
    A1: { time: 25, pass: 60, model: "Prueba de nivel A1 de MioLingo (no hay un examen internacional de bengalí alineado con el MCER): audición, lectura y gramática. Aprobado orientativo: 60 %.", parts: [
      { name: "শোনা (audición)", items: [
        { t: "lmc", say: "বাংলা ক্লাস সোমবার নটায় ছয় নম্বর ঘরে শুরু হবে।", q: "¿En qué aula es la clase?", o: ["En la 6", "En la 9", "En la 1"], e: "ছয় নম্বর ঘর." },
        { t: "lmc", say: "এক কাপ চা আর দুটো শিঙাড়া দিন, প্লিজ।", q: "¿Qué pide?", o: ["Un té y dos samosas", "Un café y un bocadillo", "Agua y arroz"], e: "চা আর দুটো শিঙাড়া." },
        { t: "lmc", say: "মা, আমি আটটায় বাড়ি ফিরব।", q: "¿A qué hora vuelve?", o: ["A las ocho", "A las siete", "A las once"], e: "আটটায়." }
      ] },
      { name: "পড়া (lectura)", items: [
        { tr: "hai Riya! shonibar amar jonmodin. shondhya sattay amar barite esho. gan niye esho kintu! — Onu", t: "read", p: "হাই রিয়া! শনিবার আমার জন্মদিন। সন্ধ্যা সাতটায় আমার বাড়িতে এসো। গান নিয়ে এসো কিন্তু! — অনু", q: "¿Qué debe llevar Ría?", o: ["Música", "Un regalo", "Comida"], e: "গান নিয়ে এসো." },
        { tr: "bondho", t: "mc", q: "¿Qué significa el cartel?", s: "বন্ধ", o: ["Cerrado", "Abierto", "Salida"], e: "বন্ধ = cerrado; খোলা = abierto." },
        { tr: "dhumpan nishiddho", t: "mc", q: "¿Qué significa el cartel?", s: "ধূমপান নিষিদ্ধ", o: ["Prohibido fumar", "Zona de fumadores", "Prohibido el paso"], e: "নিষিদ্ধ = prohibido." }
      ] },
      { name: "ব্যাকরণ (gramática)", items: [
        { tr: "amra Dhakay ___.", t: "gap", s: "আমরা ঢাকায় ___ ।", o: ["থাকি", "থাকে", "থাকেন"], e: "আমরা → থাকি." },
        { tr: "or ekta bhai ___.", t: "gap", s: "ওর একটা ভাই ___ ।", o: ["আছে", "আছি", "আছো"], e: "Posesión: আছে." },
        { tr: "___ ma shikkhok.", t: "gap", s: "___ মা শিক্ষক।", o: ["আমার", "আমি", "আমাকে"], e: "Posesivo: আমার." },
        { tr: "ami kofi khai ___.", t: "gap", s: "আমি কফি খাই ___ ।", o: ["না", "নেই", "নি"], e: "Negación de presente: না." }
      ] }
    ] },
    A2: { time: 30, pass: 60, model: "Prueba de nivel A2 de MioLingo. Aprobado orientativo: 60 %.", parts: [
      { name: "শোনা (audición)", items: [
        { t: "lmc", say: "যাত্রীদের দৃষ্টি আকর্ষণ করছি, খুলনাগামী ট্রেন বিশ মিনিট দেরিতে ছাড়বে।", q: "¿Qué pasa con el tren?", o: ["Saldrá veinte minutos tarde", "Está cancelado", "Sale del andén 20"], e: "দেরিতে = con retraso." },
        { t: "lmc", say: "হ্যালো, আমি ক্লিনিক থেকে বলছি। মঙ্গলবারের অ্যাপয়েন্টমেন্ট বাতিল হয়েছে। আপনি কি বৃহস্পতিবার দশটায় আসতে পারবেন?", q: "¿Qué le proponen?", o: ["Ir el jueves a las diez", "Ir el martes a las diez", "Llamar el jueves"], e: "বৃহস্পতিবার দশটায়." },
        { t: "lmc", say: "আমি নীল শার্টটা পরে দেখলাম, কিন্তু ছোট ছিল, তাই কালো শার্টটা কিনলাম।", q: "¿Qué camisa compró?", o: ["La negra", "La azul", "Ninguna"], e: "কালো শার্টটা কিনলাম." }
      ] },
      { name: "পড়া (lectura)", items: [
        { tr: "bangla aḍḍa klab: proti budhbar shondhya chhoṭay laibrerite. probesh binamulle. nibondhoner proyojon nei.", t: "read", p: "বাংলা আড্ডা ক্লাব: প্রতি বুধবার সন্ধ্যা ছটায় লাইব্রেরিতে। প্রবেশ বিনামূল্যে। নিবন্ধনের প্রয়োজন নেই।", q: "¿Qué es cierto?", o: ["No hace falta inscribirse", "Hay que pagar", "Es los martes"], e: "নিবন্ধনের প্রয়োজন নেই." },
        { tr: "priyo Sana, nimontroner jonno dhonnobad! shukrobar ami ashte parbo na, karon amake kaj korte hobe. tumi ki robibar phaka achho? — Ayesha", t: "read", p: "প্রিয় সানা, নিমন্ত্রণের জন্য ধন্যবাদ! শুক্রবার আমি আসতে পারব না, কারণ আমাকে কাজ করতে হবে। তুমি কি রবিবার ফাঁকা আছ? — আয়েশা", q: "¿Por qué no puede ir Aisha el viernes?", o: ["Porque tiene que trabajar", "Porque está enferma", "Porque está de viaje"], e: "আমাকে কাজ করতে হবে." },
        { t: "mc", q: "¿Qué significa «স্টক শেষ»?", o: ["Agotado", "En oferta", "Cerrado"], e: "শেষ = terminado." }
      ] },
      { name: "ব্যাকরণ (gramática)", items: [
        { t: "gap", s: "গত সপ্তাহে আমি দাদির সঙ্গে দেখা ___ ।", o: ["করলাম", "করব", "করি"], e: "Pasado: করলাম." },
        { t: "gap", s: "রেস্তোরাঁটা সিনেমা হলের ___ ।", o: ["সামনে", "থেকে", "চেয়ে"], e: "-এর সামনে." },
        { t: "gap", s: "আমার নতুন ফোনটা পুরোনোটার ___ দামি।", o: ["চেয়ে", "থেকে উপরে", "সবচেয়ে"], e: "Comparativo: চেয়ে." },
        { t: "gap", s: "আমি বাংলা শিখি ___ আমি বাংলাদেশে কাজ করতে চাই।", o: ["কারণ", "তাই", "কিন্তু"], e: "কারণ = porque." }
      ] }
    ] },
    B1: { time: 35, pass: 60, model: "Prueba de nivel B1 de MioLingo. Aprobado orientativo: 60 %.", parts: [
      { name: "শোনা (audición)", items: [
        { t: "lmc", say: "একটি দুর্ঘটনার কারণে মহাসড়ক দুই দিকেই বন্ধ। চালকদের বিকল্প পথ ব্যবহার করার অনুরোধ করা হচ্ছে।", q: "¿Qué deben hacer los conductores?", o: ["Usar una ruta alternativa", "Esperar en la autopista", "Ir más despacio"], e: "বিকল্প পথ." },
        { t: "lmc", say: "আমার মতে স্কুল একটু দেরিতে শুরু হওয়া ভালো, কারণ সকালে বাচ্চারা বেশি সতেজ থাকে আর ভালো মনোযোগ দেয়।", q: "¿Por qué le parece bien?", o: ["Los niños se concentran mejor", "Los profesores trabajan menos", "Las clases son más cortas"], e: "ভালো মনোযোগ দেয়." },
        { t: "lmc", say: "আগে আমি ডাক্তার হতে চাইতাম, কিন্তু একটা কারখানায় প্রশিক্ষণের পর বুঝলাম যে হাতের কাজ আমার বেশি ভালো লাগে।", q: "¿Qué descubrió?", o: ["Que prefiere el trabajo manual", "Que quiere ser médico", "Que no le gustan las prácticas"], e: "হাতের কাজ বেশি ভালো লাগে." }
      ] },
      { name: "পড়া (lectura)", items: [
        { t: "read", pts: 2, p: "বড় শহরগুলোতে এখন অনেক তরুণ নিজের গাড়ি কেনে না। তারা মেট্রো, বাস বা সাইকেল বেশি পছন্দ করে। কিন্তু গ্রামে বেশিরভাগ মানুষের জন্য গাড়ি এখনো জরুরি।", q: "¿Qué pasa en los pueblos?", o: ["El coche sigue siendo necesario", "Se usa más el metro", "Los jóvenes prefieren la bici"], e: "গাড়ি এখনো জরুরি." },
        { t: "read", pts: 2, p: "মহাশয়, আমি ১২ মে আপনাদের ওয়েবসাইট থেকে একটি কফি মেশিন কিনেছিলাম, যেটা দুর্ভাগ্যবশত কাজ করছে না। অনুগ্রহ করে আমার টাকা ফেরত দিন অথবা নতুন মেশিন পাঠান।", q: "¿Qué pide la persona?", o: ["Que le devuelvan el dinero o le envíen otra", "Que reparen la máquina", "Un descuento"], e: "টাকা ফেরত দিন অথবা নতুন মেশিন পাঠান." }
      ] },
      { name: "ব্যাকরণ (gramática)", items: [
        { t: "cloze", title: "বন্ধুকে ইমেইল", text: "প্রিয় সুমি, আমি খুব খুশি [1] তুমি গরমের ছুটিতে আমাদের কাছে আসবে! আমি এখনো জানি না জুলাইয়ে ছুটি পাব [2] । [3] জানতে পারব, তোমাকে সঙ্গে সঙ্গে লিখব। [4] বাড়িটা আমরা গত বছর কিনেছি, সেটা সবার জন্য যথেষ্ট বড়।",
          g: [{ o: ["যে", "কিনা", "তাই"], e: "খুশি যে…" }, { o: ["কিনা", "যে", "তাহলে"], e: "Pregunta indirecta: কিনা." }, { o: ["যখনই", "কারণ", "যদিও"], e: "যখনই = en cuanto." }, { o: ["যে", "সে", "কিনা"], e: "Relativo: যে … সেটা." }] }
      ] }
    ] },
    B2: { time: 45, pass: 60, model: "Prueba de nivel B2 de MioLingo (bengalí formal y de prensa). Aprobado orientativo: 60 %.", parts: [
      { name: "শোনা (audición)", items: [
        { t: "lmc", say: "গবেষণায় দেখা গেছে যে বাড়ি থেকে কাজ করলে উৎপাদনশীলতা মোটেও কমে না। আসল সমস্যা হল কাজ আর বিশ্রামের মধ্যে সীমারেখা ঝাপসা হয়ে যাচ্ছে।", q: "¿Cuál es el problema según el audio?", o: ["Se difumina el límite entre trabajo y descanso", "Baja la productividad", "Se trabaja menos"], e: "সীমারেখা ঝাপসা হয়ে যাচ্ছে." },
        { t: "lmc", say: "আমি কখনো ভাবিনি যে আমি স্বেচ্ছাসেবক হব, কিন্তু খাদ্য ব্যাংকে সাহায্য শুরু করার পর থেকে মনে হয় আমি অর্থপূর্ণ কিছু করছি।", q: "¿Qué siente la persona?", o: ["Que hace algo con sentido", "Que pierde el tiempo", "Que le pagan poco"], e: "অর্থপূর্ণ কিছু." },
        { t: "lmc", say: "পৌরসভা পুরোনো বিদ্যুৎকেন্দ্রটি ভেঙে ফেলার বদলে সেটিকে একটি সাংস্কৃতিক কেন্দ্রে রূপান্তর করার সিদ্ধান্ত নিয়েছে।", q: "¿Qué ha decidido el ayuntamiento?", o: ["Convertir la central en un centro cultural", "Derribar la central", "Construir otra central"], e: "ভেঙে ফেলার বদলে … রূপান্তর." }
      ] },
      { name: "পড়া (lectura)", items: [
        { t: "read", pts: 2, p: "দীর্ঘদিন ধরে প্লাস্টিককে এক বিস্ময়কর উপাদান মনে করা হত: সস্তা, হালকা এবং প্রায় যেকোনো আকার দেওয়া যায়। কিন্তু আজ উদ্বেগ বেড়েছে। পানীয় জল, খাবার, এমনকি মানুষের রক্তেও মাইক্রোপ্লাস্টিক পাওয়া গেছে।", q: "¿Qué ha cambiado?", o: ["Ahora hay más preocupación", "El plástico es más caro", "Ya no hay microplásticos"], e: "উদ্বেগ বেড়েছে." },
        { t: "read", pts: 2, p: "যদিও অনেক সুপারমার্কেট প্লাস্টিকের ব্যাগ দেওয়া বন্ধ করেছে, বিশেষজ্ঞরা সন্দেহ করেন যে এটা যথেষ্ট। তাঁদের মতে আসল সমাধান হল সামগ্রিকভাবে মোড়ক কমানো এবং পুনর্ব্যবহারযোগ্য পাত্রকে উৎসাহ দেওয়া।", q: "¿Cuál es la solución según los expertos?", o: ["Reducir envases y promover los reutilizables", "Prohibir solo las bolsas", "Reciclar más"], e: "মোড়ক কমানো, পুনর্ব্যবহারযোগ্য পাত্র." }
      ] },
      { name: "ব্যাকরণ (gramática)", items: [
        { t: "cloze", title: "চার দিনের কর্মসপ্তাহ", text: "বর্তমানে অনেক কোম্পানিতে চার দিনের কর্মসপ্তাহ পরীক্ষা করা [1] । প্রাথমিক সন্দেহ [2] অনেক কর্মী বেশি সন্তুষ্ট। কর্মীরা [3] বেশি বিশ্রাম নেন, তত কম ভুল করেন। [4] সমালোচকরা মনে করেন এই মডেল সব খাতের জন্য উপযুক্ত নয়।",
          g: [{ o: ["হচ্ছে", "করছে", "হবেন"], e: "Pasiva continua: করা হচ্ছে." }, { o: ["সত্ত্বেও", "কারণে", "চেয়ে"], e: "সত্ত্বেও." }, { o: ["যত", "তত", "সবচেয়ে"], e: "যত … তত." }, { o: ["তবে", "কারণ", "তাই"], e: "তবে = sin embargo." }] }
      ] }
    ] }
  }
};

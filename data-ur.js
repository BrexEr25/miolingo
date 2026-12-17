/* MioLingo · Urdu para hispanohablantes (A1 → B2, MCER).
   No existe un examen internacional de urdu alineado con el MCER: las pruebas de nivel son de MioLingo,
   con un aprobado orientativo del 60 %, y se indican las certificaciones reales disponibles.
   En cada ejercicio la PRIMERA opción es la correcta; la app las baraja. */
window.ML = window.ML || { courses: {} };
ML.courses.ur = { id: "ur", name: "Urdu", native: "اردو", voice: "ur-PK", dir: "rtl", color: "#2f6f4f",
    exams: { A1: "No hay un examen internacional estándar alineado con el MCER.", A2: "Opciones: cursos certificados de universidades (Pakistán, India).", B1: "Prueba ACTFL OPI en algunos centros.", B2: "Diplomas universitarios de urdu para extranjeros.", C1: "Diplomas avanzados universitarios." },
    links: [["ACTFL (pruebas de dominio)", "https://www.actfl.org/"]],
    rom: { "میں": "ma͠i", "اسپین": "Ispain", "سے": "se", "ہوں": "hū̃", "ہے": "hai", "میرا": "merā", "نہیں": "nahī̃", "ٹھیک": "ṭhīk", "شکریہ": "shukriyā" , "میری": "merī", "امی": "ammī", "استانی": "ustānī", "ہیں": "ha͠i", "ایک": "ek", "بھائی": "bhāī", "بہن": "bahan", "گوشت": "gosht", "کھاتا": "khātā", "کھاتی": "khātī", "کیا": "kyā", "آپ": "āp", "کافی": "kāfī", "پیتے": "pīte", "پیتا": "pītā", "چائے": "cāe", "مجھے": "mujhe", "چاہیے": "cāhie", "پانی": "pānī" },
    levels: ["A1", "A2", "B1", "B2"],
    grade: { max: 100, pct: true, pass: 60, src: "orientativo, en porcentaje: no hay un examen oficial de urdu alineado con el MCER" },
    units: [
    { id: "ur-a1-1", voc: [["میں","ma͠i","yo"], ["ہوں","hū̃","soy, estoy"], ["ہے","hai","es, está"], ["میرا نام","merā nām","mi nombre"], ["اسپین سے","Ispain se","de España"], ["آپ","āp","usted"], ["کیسے","kaise","cómo"], ["ٹھیک","ṭhīk","bien"]],
      lv: "A1", t: "Saludos y presentarse",
      tip: "<p>El urdu se escribe con alfabeto árabe-persa, <b>de derecha a izquierda</b>.</p><p>Hablado, se parece mucho al hindi; la escritura y parte del vocabulario culto cambian.</p><p>El verbo va al final: میں اسپین سے ہوں (ma͠i Ispain se hū̃) = soy de España.</p>",
      ex: [
        { t: "pairs", p: [["السلام علیکم (assalām-o-alaikum)", "hola"], ["شکریہ (shukriyā)", "gracias"], ["جی ہاں (jī hā̃)", "sí"], ["نہیں (nahī̃)", "no"], ["خدا حافظ (khudā hāfiz)", "adiós"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Pablo»?", o: ["میرا نام پابلو ہے۔ (merā nām Pāblo hai)", "میں نام پابلو ہے۔ (ma͠i nām Pāblo hai)", "میرا پابلو نام۔ (merā Pāblo nām)"], e: "میرا نام … ہے = mi nombre … es." },
        { t: "mc", q: "El urdu y el hindi…", o: ["Se parecen mucho al hablar, pero usan alfabetos distintos", "No tienen ninguna relación", "Se escriben igual, pero se pronuncian distinto"], e: "Comparten gramática y vocabulario básico." },
        { t: "build", es: "Soy de España.", w: ["میں", "اسپین", "سے", "ہوں"], x: ["ہے", "میرا", "نہیں"], e: "سے (se) = de; ہوں (hū̃) = soy." },
        { t: "mc", q: "«آپ کیسے ہیں؟» (āp kaise ha͠i?) significa…", o: ["¿Cómo está usted?", "¿Quién es usted?", "¿Dónde vive usted?"], e: "A una mujer: آپ کیسی ہیں؟ (kaisī)." },
        { t: "listen", say: "میں ٹھیک ہوں، شکریہ", w: ["میں", "ٹھیک", "ہوں", "شکریہ"], x: ["ہے", "نہیں"], e: "Estoy bien, gracias." }
      ] },
    { id: "ur-a1-2", voc: [["میرا","merā","mi (masculino)"], ["میری","merī","mi (femenino)"], ["میرے","mere","mis; tengo (میرے دو بھائی ہیں)"], ["ایک","ek","uno, un"], ["دس","das","diez"], ["سولہ","solah","dieciséis"], ["سال","sāl","años"], ["اس کا","us kā","su (de él o de ella)"], ["وہ","voh","él, ella; ese, esa"], ["عمر","umr","edad"], ["ڈاکٹر","ḍākṭar","médico/a"], ["طالب علم","tālib-e-ilm","estudiante"], ["استانی","ustānī","profesora"], ["بچے","bacce","hijos, niños"], ["لمبی","lambī","alta"]],
      lv: "A1", t: "Familia, género y «tengo»",
      tip: "<p>Género: muchos masculinos acaban en <b>-ā</b> (لڑکا laṛkā, chico) y femeninos en <b>-ī</b> (لڑکی laṛkī, chica).</p><p>Posesivo concuerda con lo poseído: <b>میرا</b> بھائی (mi hermano), <b>میری</b> بہن (mi hermana), <b>میرے</b> والدین (mis padres).</p><p>«Tengo» (familia): <b>میرا ایک بھائی ہے</b> (merā ek bhāī hai).</p>",
      ex: [
        { t: "pairs", p: [["ابو (abbū)", "papá"], ["امی (ammī)", "mamá"], ["بھائی (bhāī)", "hermano"], ["بہن (bahan)", "hermana"], ["بیٹا (beṭā)", "hijo"]] },
        { t: "gap", s: "___ بہن ڈاکٹر ہے۔ (… bahan ḍākṭar hai)", o: ["میری", "میرا", "میرے"], e: "بہن (fem.) → میری (merī)." },
        { t: "gap", s: "___ بھائی طالب علم ہے۔ (… bhāī tālib-e-ilm hai)", o: ["میرا", "میری", "میرے"], e: "بھائی (masc.) → میرا (merā)." },
        { t: "mc", q: "«میرے دو بھائی ہیں» (mere do bhāī ha͠i) significa…", o: ["Tengo dos hermanos", "Mis hermanos no están", "Soy el hermano mayor"], e: "Literalmente «míos dos hermanos son»." },
        { t: "mc", q: "«آپ کی عمر کیا ہے؟» (āp kī umr kyā hai?) significa…", o: ["¿Qué edad tiene usted?", "¿Cómo se llama usted?", "¿Dónde vive usted?"], e: "عمر = edad." },
        { t: "gap", s: "وہ لڑکی ___ ہے۔ (voh laṛkī … hai) = Esa chica es alta.", o: ["لمبی", "لمبا", "لمبے"], e: "Femenino -ī." },
        { t: "build", es: "Mi madre es profesora.", w: ["میری", "امی", "استانی", "ہیں"], x: ["میرا", "ہوں"], e: "Por respeto se usa el plural ہیں con los padres." },
        { t: "listen", say: "میرا ایک بھائی ہے۔", w: ["میرا", "ایک", "بھائی", "ہے"], x: ["میری", "بہن"], e: "merā ek bhāī hai = tengo un hermano." },
        { t: "mc", q: "«میرے بچے نہیں ہیں» (mere bacce nahī̃ ha͠i) significa…", o: ["No tengo hijos", "Mis hijos están aquí", "Tengo un hijo"], e: "نہیں = no." },
        { tr: "assalām-o-alaikum! merā nām Āisha hai. ma͠i solah sāl kī hū̃. merā ek bhāī hai. us kā nām Alī hai. voh das sāl kā hai.", t: "read", p: "السلام علیکم! میرا نام عائشہ ہے۔ میں سولہ سال کی ہوں۔ میرا ایک بھائی ہے۔ اس کا نام علی ہے۔ وہ دس سال کا ہے۔", q: "¿Cuántos años tiene Ali?", o: ["10", "16", "6"], e: "وہ دس سال کا ہے." }
      ] },
    { id: "ur-a1-3", voc: [["روز","roz","cada día"], ["پیتا","pītā","bebo (hombre)"], ["بولتی","boltī","habla (mujer)"], ["اٹھتے","uṭhte","nos levantamos"], ["بجے","baje","en punto (hora)"], ["چاہیے","cāhie","se necesita (مجھے … چاہیے = quiero)"], ["گوشت","gosht","carne"], ["کھاتا","khātā","como (hombre)"], ["دوا خانہ","davā khāna","farmacia"], ["پیر","pīr","lunes"], ["ہفتہ","hafta","sábado"], ["اتوار","itvār","domingo"], ["صبح","subah","mañana (parte del día)"], ["رات","rāt","noche"], ["تک","tak","hasta"], ["بند","band","cerrado"]],
      lv: "A1", t: "Rutina, presente y comida",
      tip: "<p>Presente habitual: raíz + <b>-tā / -tī / -te</b> + ہے/ہوں/ہیں: میں چائے پیتا ہوں (hombre), میں چائے پیتی ہوں (mujer).</p><p>Horas: <b>کتنے بجے ہیں؟</b> (kitne baje ha͠i?) – <b>آٹھ بجے ہیں</b> (son las ocho).</p><p>Pedir: <b>مجھے … چاہیے</b> (mujhe … cāhie).</p>",
      ex: [
        { t: "pairs", p: [["روٹی (roṭī)", "pan plano"], ["پانی (pānī)", "agua"], ["چائے (cāe)", "té"], ["کافی (kāfī)", "café"], ["چاول (cāval)", "arroz"]] },
        { tr: "ma͠i roz cāe ___ hū̃.", t: "gap", s: "میں (hombre) روز چائے ___ ہوں۔", o: ["پیتا", "پیتی", "پیتے"], e: "Hombre → پیتا (pītā)." },
        { tr: "voh urdū ___ hai.", t: "gap", s: "وہ (mujer) اردو ___ ہے۔", o: ["بولتی", "بولتا", "بولتے"], e: "Mujer → بولتی (boltī)." },
        { tr: "ham sāt baje ___ ha͠i.", t: "gap", s: "ہم سات بجے ___ ہیں۔ = Nos levantamos a las siete.", o: ["اٹھتے", "اٹھتا", "اٹھتی"], e: "Plural → اٹھتے (uṭhte)." },
        { t: "mc", q: "«مجھے پانی چاہیے» (mujhe pānī cāhie) significa…", o: ["Necesito / quiero agua", "Bebo agua", "No hay agua"], e: "مجھے … چاہیے = me hace falta…" },
        { t: "mc", q: "«ساڑھے سات بجے» (sāṛhe sāt baje) es…", o: ["Las 7:30", "Las 7:15", "Las 6:30"], e: "ساڑھے = y media." },
        { t: "build", es: "No como carne (hombre).", w: ["میں", "گوشت", "نہیں", "کھاتا"], x: ["کھاتی", "ہوں"], e: "گوشت (gosht) = carne." },
        { t: "listen", say: "کیا آپ کافی پیتے ہیں؟", w: ["کیا", "آپ", "کافی", "پیتے", "ہیں"], x: ["پیتا", "چائے"], e: "کیا al inicio = pregunta sí/no." },
        { t: "build", es: "Quiero té.", w: ["مجھے", "چائے", "چاہیے"], x: ["میں", "پانی"], e: "mujhe cāe cāhie." },
        { tr: "davā khāna: pīr se hafta – subah nau baje se rāt āṭh baje tak. itvār – band.", t: "read", p: "دوا خانہ: پیر سے ہفتہ – صبح نو بجے سے رات آٹھ بجے تک۔ اتوار – بند۔", q: "¿Cuándo está cerrada la farmacia?", o: ["El domingo", "El sábado", "El lunes"], e: "اتوار – بند (domingo cerrado)." }
      ] },
    { id: "ur-a2-1", lv: "A2", t: "Pasado y la partícula نے",
      tip: "<p>Verbos sin objeto: el pasado concuerda con el sujeto: میں گیا (fui, hombre), میں گئی (fui, mujer).</p><p>Verbos con objeto: el sujeto lleva <b>نے</b> y el verbo concuerda con el <b>objeto</b>: میں نے چائے پی (bebí té), میں نے کھانا کھایا (comí).</p>",
      ex: [
        { t: "gap", s: "کل میں (hombre) بازار ___ ۔", o: ["گیا", "گئی", "گئے"], e: "Hombre → گیا (gayā)." },
        { t: "gap", s: "کل وہ (mujer) لاہور ___ ۔", o: ["گئی", "گیا", "گئے"], e: "Mujer → گئی (gaī)." },
        { t: "gap", s: "میں نے کھانا ___ ۔", o: ["کھایا", "کھائی", "کھائے"], e: "Concuerda con کھانا (masc.)." },
        { t: "gap", s: "اس نے چائے ___ ۔", o: ["پی", "پیا", "پیے"], e: "چائے es femenino → پی (pī)." },
        { t: "mc", q: "«ہم نے ایک فلم دیکھی» (ham ne ek film dekhī) significa…", o: ["Vimos una película", "Vemos una película", "Veremos una película"], e: "فلم (fem.) → دیکھی." },
        { t: "mc", q: "¿Por qué «میں نے» en «میں نے کتاب پڑھی»?", o: ["Porque el verbo tiene objeto y está en pasado", "Porque es femenino", "Porque es futuro"], e: "نے con verbos transitivos en pasado." },
        { t: "build", es: "Ayer escribí una carta.", w: ["کل", "میں", "نے", "ایک", "خط", "لکھا"], x: ["لکھی", "گیا"], e: "خط (masc.) → لکھا." },
        { t: "listen", say: "پچھلے سال ہم کراچی گئے۔", w: ["پچھلے", "سال", "ہم", "کراچی", "گئے"], x: ["گیا", "نے"], e: "جانا no lleva نے." },
        { t: "mc", q: "«آپ نے کیا کیا؟» (āp ne kyā kiyā?) significa…", o: ["¿Qué hizo usted?", "¿Qué hace usted?", "¿Qué hará usted?"], e: "کرنا → کیا." },
        { tr: "pyārī Sāra, chuṭṭiyā̃ bahut acchī thī̃! ham har roz samandar me͠ taire aur bahut machhlī khāī. sirf budh ko bārish huī. tumhārī, Maryam", t: "read", p: "پیاری سارہ، چھٹیاں بہت اچھی تھیں! ہم ہر روز سمندر میں تیرے اور بہت مچھلی کھائی۔ صرف بدھ کو بارش ہوئی۔ تمہاری، مریم", q: "¿Qué pasó el miércoles?", o: ["Llovió", "Nadaron", "Comieron pescado"], e: "بدھ کو بارش ہوئی." }
      ] },
    { id: "ur-a2-2", lv: "A2", t: "Posposiciones y la ciudad",
      tip: "<p>Posposiciones (detrás): گھر <b>میں</b> (en casa), میز <b>پر</b> (sobre la mesa), لاہور <b>سے</b> (desde Lahore), بینک <b>کے پاس</b> (cerca del banco), اسٹیشن <b>کے سامنے</b> (frente a la estación).</p><p>Direcciones: <b>دائیں</b> (derecha), <b>بائیں</b> (izquierda), <b>سیدھا</b> (recto).</p>",
      ex: [
        { t: "gap", s: "کتاب میز ___ ہے۔", o: ["پر", "میں", "سے"], e: "پر = sobre." },
        { t: "gap", s: "میں اسلام آباد ___ رہتا ہوں۔", o: ["میں", "پر", "کو"], e: "میں = en." },
        { t: "gap", s: "دوا خانہ بینک ___ پاس ہے۔", o: ["کے", "کا", "کی"], e: "کے پاس = cerca de." },
        { t: "mc", q: "«سیدھا جائیے، پھر دائیں مڑیے» significa…", o: ["Siga recto y luego gire a la derecha", "Gire a la izquierda y siga recto", "Vuelva atrás"], e: "دائیں = derecha." },
        { t: "mc", q: "«اسٹیشن کہاں ہے؟» (isṭeshan kahā̃ hai?) significa…", o: ["¿Dónde está la estación?", "¿Cuándo sale el tren?", "¿Está lejos?"], e: "کہاں = dónde." },
        { t: "gap", s: "میں بس ___ دفتر جاتا ہوں۔ = Voy a la oficina en autobús.", o: ["سے", "میں کو", "پر کا"], e: "سے = por medio de." },
        { t: "build", es: "El hotel está frente a la estación.", w: ["ہوٹل", "اسٹیشن", "کے", "سامنے", "ہے"], x: ["پر", "کا"], e: "کے سامنے = enfrente de." },
        { t: "listen", say: "یہاں سے بائیں مڑیے۔", w: ["یہاں", "سے", "بائیں", "مڑیے"], x: ["دائیں", "میں"], e: "Gire a la izquierda desde aquí." },
        { t: "mc", q: "«کیا یہ یہاں سے دور ہے؟» significa…", o: ["¿Está lejos de aquí?", "¿Está cerca de aquí?", "¿Es aquí?"], e: "دور = lejos; قریب = cerca." },
        { tr: "ittilāʿ: 3 se 10 maī tak marammat kī vajah se bas nambar 5 Māl Roḍ par nahī̃ rukegī. barāh-e-mehrbānī pārk vāle isṭŏp ko istemāl kare͠.", t: "read", p: "اطلاع: 3 سے 10 مئی تک مرمت کی وجہ سے بس نمبر 5 مال روڈ پر نہیں رکے گی۔ براہ مہربانی پارک والے اسٹاپ کو استعمال کریں۔", q: "¿Qué deben hacer los pasajeros?", o: ["Usar la parada del parque", "Coger el autobús 3", "Esperar hasta el 10 de mayo"], e: "پارک والے اسٹاپ کو استعمال کریں." }
      ] },
    { id: "ur-a2-3", lv: "A2", t: "Gustos y comparar",
      tip: "<p>Gustar: <b>مجھے … پسند ہے</b> (mujhe … pasand hai).</p><p>Comparar: A, B <b>سے</b> + adjetivo: ٹرین بس <b>سے</b> تیز ہے. «Más»: <b>زیادہ</b>.</p><p>Superlativo: <b>سب سے</b> + adjetivo: سب سے بڑا (el más grande).</p>",
      ex: [
        { t: "gap", s: "مجھے پاکستانی کھانا ___ ہے۔", o: ["پسند", "چاہتا", "کھاتا"], e: "مجھے … پسند ہے = me gusta." },
        { t: "gap", s: "ٹرین بس ___ تیز ہے۔", o: ["سے", "میں", "کو"], e: "Comparativo: B + سے." },
        { t: "gap", s: "کراچی پاکستان کا ___ بڑا شہر ہے۔", o: ["سب سے", "سے", "زیادہ سے"], e: "سب سے = el más." },
        { t: "mc", q: "«میرا بھائی مجھ سے بڑا ہے» significa…", o: ["Mi hermano es mayor que yo", "Mi hermano es como yo", "Soy mayor que mi hermano"], e: "مجھ سے = que yo." },
        { t: "gap", s: "مجھے کافی سے ___ چائے پسند ہے۔", o: ["زیادہ", "سب سے", "کم سے"], e: "Me gusta más el té que el café." },
        { t: "mc", q: "«مجھے گانا پسند نہیں ہے» significa…", o: ["No me gusta cantar", "Me gusta cantar", "Quiero cantar"], e: "پسند نہیں = no gusta." },
        { t: "build", es: "Este piso es más barato que aquel.", w: ["یہ", "فلیٹ", "اس", "سے", "سستا", "ہے"], x: ["سب", "مہنگا"], e: "اس سے = que aquel." },
        { t: "listen", say: "مجھے پہاڑوں سے زیادہ سمندر پسند ہے۔", w: ["مجھے", "پہاڑوں", "سے", "زیادہ", "سمندر", "پسند", "ہے"], x: ["سب", "نہیں"], e: "Prefiero el mar a la montaña." },
        { t: "mc", q: "«سب سے اچھا» significa…", o: ["El mejor", "Mejor que", "Bastante bien"], e: "سب سے + adjetivo." },
        { tr: "flaiṭ A: 50 murabbaʿ mīṭar, 60,000 rupe mahīna, shahar ke bīc me͠. flaiṭ B: 70 murabbaʿ mīṭar, 50,000 rupe mahīna, shahar se 20 minaṭ dūr.", t: "read", p: "فلیٹ A: 50 مربع میٹر، 60,000 روپے مہینہ، شہر کے بیچ میں۔ فلیٹ B: 70 مربع میٹر، 50,000 روپے مہینہ، شہر سے 20 منٹ دور۔", q: "¿Qué es cierto?", o: ["El B es más grande y más barato", "El A es más grande", "El B está en el centro"], e: "B: 70 m², 50 000 rupias." }
      ] },
    { id: "ur-b1-1", lv: "B1", t: "Futuro, subjuntivo y deber",
      tip: "<p>Futuro: <b>-ūṅgā / -ūṅgī</b>: میں جاؤں گا (iré, hombre), میں جاؤں گی (mujer), وہ جائے گا.</p><p>Subjuntivo: <b>میں چاہتا ہوں کہ تم آؤ</b> (quiero que vengas).</p><p>Obligación: <b>مجھے جانا ہے / جانا پڑے گا / جانا چاہیے</b>.</p>",
      ex: [
        { t: "gap", s: "اگلے سال میں (hombre) پاکستان ___ ۔", o: ["جاؤں گا", "جاؤں گی", "گیا"], e: "Futuro masculino." },
        { t: "gap", s: "کل وہ (mujer) آپ کو فون ___ ۔", o: ["کرے گی", "کرے گا", "کی"], e: "Futuro femenino." },
        { t: "gap", s: "میں چاہتا ہوں ___ تم میرے ساتھ آؤ۔", o: ["کہ", "سے", "تو"], e: "چاہنا کہ + subjuntivo." },
        { t: "gap", s: "آپ کو ڈاکٹر کے پاس جانا ___ ۔", o: ["چاہیے", "چاہتا", "پسند"], e: "-نا چاہیے = debería." },
        { t: "gap", s: "اگر بارش ہوگی، ___ ہم گھر پر رہیں گے۔", o: ["تو", "کہ", "سے"], e: "اگر … تو …" },
        { t: "mc", q: "«مجھے کل کام کرنا پڑے گا» significa…", o: ["Tendré que trabajar mañana", "Me gusta trabajar", "Trabajé ayer"], e: "-نا پڑے گا = tendré que." },
        { t: "build", es: "Creo que tiene razón.", w: ["مجھے", "لگتا", "ہے", "کہ", "وہ", "صحیح", "ہے"], x: ["میں", "سے"], e: "مجھے لگتا ہے کہ = me parece que." },
        { t: "listen", say: "پڑھائی ختم کرنے کے بعد میں بیرون ملک نوکری ڈھونڈوں گا۔", w: ["پڑھائی", "ختم", "کرنے", "کے", "بعد", "میں", "بیرون", "ملک", "نوکری", "ڈھونڈوں", "گا"], x: ["پہلے", "ڈھونڈا"], e: "کے بعد = después de." },
        { t: "mc", q: "«اگر میرے پاس وقت ہوتا تو میں زیادہ گھومتا» significa…", o: ["Si tuviera tiempo, viajaría más", "Tengo tiempo y viajo", "No viajé por falta de tiempo"], e: "Hipótesis irreal." },
        { t: "read", p: "ایک سروے کے مطابق دس میں سے سات ملازمین ہفتے میں کم از کم دو دن گھر سے کام کرنا چاہتے ہیں۔ لیکن کئی کمپنیاں اب بھی دفتر میں کام کو ترجیح دیتی ہیں۔", q: "¿Qué prefieren muchas empresas?", o: ["El trabajo en la oficina", "El teletrabajo total", "Dos días libres"], e: "دفتر میں کام کو ترجیح." }
      ] },
    { id: "ur-b1-2", lv: "B1", t: "Relativas y verbos compuestos",
      tip: "<p>Relativas correlativas: <b>جو … وہ</b>: <b>جو</b> لڑکا وہاں کھڑا ہے، <b>وہ</b> میرا بھائی ہے. Lugar: <b>جہاں … وہاں</b>.</p><p>Verbos compuestos: raíz + <b>لینا / دینا / جانا</b>: کھا <b>لیا</b>, بتا <b>دیا</b>, سو <b>گیا</b>.</p>",
      ex: [
        { t: "gap", s: "___ کتاب میں نے پڑھی، وہ بہت اچھی تھی۔", o: ["جو", "وہ", "کون"], e: "جو … وہ." },
        { t: "gap", s: "جو لڑکی وہاں بیٹھی ہے، ___ میری بہن ہے۔", o: ["وہ", "جو", "کہ"], e: "Correlativo: وہ." },
        { t: "gap", s: "___ میں رہتا ہوں، وہاں بہت سکون ہے۔", o: ["جہاں", "جب", "جو"], e: "جہاں … وہاں." },
        { t: "gap", s: "میں نے کھانا کھا ___ ہے۔", o: ["لیا", "دیا", "گیا"], e: "کھا لینا." },
        { t: "gap", s: "میں نے اسے سب کچھ بتا ___ ۔", o: ["دیا", "لیا", "گیا"], e: "بتا دینا." },
        { t: "mc", q: "«وہ سو گیا» significa…", o: ["Se quedó dormido", "Va a dormir", "Durmió mal"], e: "سو جانا = dormirse." },
        { t: "build", es: "Ya he terminado este trabajo.", w: ["میں", "یہ", "کام", "کر", "چکا", "ہوں"], x: ["گیا", "دیا"], e: "چکنا = ya haber hecho." },
        { t: "listen", say: "جب میں گھر پہنچا تو سب سو چکے تھے۔", w: ["جب", "میں", "گھر", "پہنچا", "تو", "سب", "سو", "چکے", "تھے"], x: ["جو", "گیا"], e: "جب … تو = cuando … entonces." },
        { t: "mc", q: "«جو محنت کرتا ہے، وہ کامیاب ہوتا ہے» significa…", o: ["Quien se esfuerza, tiene éxito", "No trabaja y tiene éxito", "Trabajó mucho ayer"], e: "Relativa correlativa." },
        { t: "read", p: "جو عجائب گھر 1902 میں کھلا تھا، وہ مرمت کی وجہ سے مارچ تک بند رہے گا۔ عجائب گھر کی لائبریری کی کتابیں ریلوے اسٹیشن کے پاس والی شاخ میں واپس کی جا سکتی ہیں۔", q: "¿Dónde se pueden devolver los libros?", o: ["En la sucursal junto a la estación", "En el museo", "No se pueden devolver hasta marzo"], e: "اسٹیشن کے پاس والی شاخ." }
      ] },
    { id: "ur-b1-3", lv: "B1", t: "Opinar y conectores",
      tip: "<p>Opinar: <b>میری رائے میں</b> (en mi opinión), <b>مجھے لگتا ہے کہ</b>, <b>میرے خیال میں</b>.</p><p>Conectores: <b>کیونکہ</b> (porque), <b>اس لیے</b> (por eso), <b>لیکن</b> (pero), <b>اگرچہ</b> (aunque), <b>ایک طرف … دوسری طرف</b>.</p>",
      ex: [
        { t: "gap", s: "میری ___ میں یہ اچھا خیال ہے۔", o: ["رائے", "خیال سے", "لگتا"], e: "میری رائے میں." },
        { t: "gap", s: "بارش ہو رہی تھی، ___ ہم گھر پر رہے۔", o: ["اس لیے", "کیونکہ", "اگرچہ"], e: "اس لیے = por eso." },
        { t: "gap", s: "وہ نہیں آیا ___ وہ بیمار تھا۔", o: ["کیونکہ", "اس لیے", "لیکن"], e: "کیونکہ = porque." },
        { t: "gap", s: "___ وہ تھکا ہوا تھا، پھر بھی کام کرتا رہا۔", o: ["اگرچہ", "کیونکہ", "اس لیے"], e: "اگرچہ … پھر بھی." },
        { t: "mc", q: "«میں آپ سے متفق ہوں» significa…", o: ["Estoy de acuerdo con usted", "No estoy de acuerdo", "Le entiendo"], e: "متفق = de acuerdo." },
        { t: "mc", q: "«ایک طرف… دوسری طرف…» sirve para…", o: ["Presentar dos puntos de vista", "Dar una orden", "Contar un recuerdo"], e: "= por un lado… por otro…" },
        { t: "build", es: "No estoy de acuerdo con usted.", w: ["میں", "آپ", "سے", "متفق", "نہیں", "ہوں"], x: ["ہے", "کو"], e: "متفق نہیں ہوں." },
        { t: "listen", say: "ایک طرف یہ آرام دہ ہے، دوسری طرف مہنگا ہے۔", w: ["ایک", "طرف", "یہ", "آرام", "دہ", "ہے،", "دوسری", "طرف", "مہنگا", "ہے"], x: ["سستا", "پہلی"], e: "آرام دہ = cómodo." },
        { t: "mc", q: "«پھر بھی» significa…", o: ["Aun así", "Por eso", "Además"], e: "پھر بھی = sin embargo." },
        { t: "read", p: "کئی شہر اس بات پر بحث کر رہے ہیں کہ کیا شہر کے مرکز میں گاڑیوں پر پابندی لگانی چاہیے۔ حامی کہتے ہیں کہ ہوا صاف ہوگی، جبکہ مخالفین کا خیال ہے کہ دکانوں کے گاہک کم ہو جائیں گے۔", q: "¿Qué temen los opositores?", o: ["Que las tiendas pierdan clientes", "Que el aire empeore", "Que haya más coches"], e: "گاہک کم ہو جائیں گے." }
      ] },
    { id: "ur-b2-1", lv: "B2", t: "Pasiva y registro formal",
      tip: "<p>Pasiva: participio + <b>جانا</b>: یہ پل 1950 میں بنایا <b>گیا</b>. Agente formal: <b>کے ذریعے</b>.</p><p>Urdu formal (persa-árabe): <b>استعمال</b> (uso), <b>اطلاع</b> (aviso), <b>ضروری</b> (necesario), <b>براہ مہربانی</b> (por favor).</p>",
      ex: [
        { t: "gap", s: "یہ پل 1950 میں بنایا ___ ۔", o: ["گیا", "دیا", "لیا"], e: "Pasiva: participio + گیا." },
        { t: "gap", s: "نتائج اگلے ہفتے جاری کیے ___ ۔", o: ["جائیں گے", "جائے گا", "گئے تھے کل"], e: "Futuro pasivo plural." },
        { t: "gap", s: "یہ ناول منٹو ___ ذریعے لکھا گیا تھا؟", o: ["کے", "کا", "کی"], e: "کے ذریعے = por (agente)." },
        { t: "mc", q: "«یہاں سگریٹ نوشی منع ہے» significa…", o: ["Aquí está prohibido fumar", "Aquí se puede fumar", "Zona de fumadores"], e: "منع = prohibido." },
        { t: "gap", s: "___ اپنا ٹکٹ ساتھ رکھیں۔", o: ["براہ مہربانی", "کیونکہ", "اس لیے"], e: "براہ مہربانی = por favor (formal)." },
        { t: "mc", q: "«اجلاس ملتوی کر دیا گیا» significa…", o: ["La reunión fue aplazada", "La reunión empezó", "La reunión fue larga"], e: "ملتوی = aplazado." },
        { t: "build", es: "La carta fue enviada ayer.", w: ["خط", "کل", "بھیجا", "گیا"], x: ["بھیجی", "دیا"], e: "خط (masc.) → بھیجا گیا." },
        { t: "listen", say: "اس معاملے پر اگلے مہینے فیصلہ کیا جائے گا۔", w: ["اس", "معاملے", "پر", "اگلے", "مہینے", "فیصلہ", "کیا", "جائے", "گا"], x: ["گیا", "دیا"], e: "فیصلہ کرنا = decidir." },
        { t: "mc", q: "«ضروری» significa…", o: ["Necesario", "Prohibido", "Opcional"], e: "ضروری = necesario." },
        { t: "read", p: "توانائی کی بڑھتی قیمتوں کی وجہ سے کئی کمپنیاں چار دن کے کام کے ہفتے پر غور کر رہی ہیں۔ ابتدائی تجربات سے معلوم ہوا ہے کہ اس سے پیداوار لازمی طور پر کم نہیں ہوتی۔", q: "¿Qué mostraron los experimentos?", o: ["Que la productividad no baja necesariamente", "Que la productividad siempre sube", "Que la energía es más barata"], e: "لازمی طور پر کم نہیں ہوتی." }
      ] },
    { id: "ur-b2-2", lv: "B2", t: "Hipótesis y conectores avanzados",
      tip: "<p>Hipótesis pasada: <b>اگر مجھے معلوم ہوتا تو میں آتا</b>.</p><p>Conectores: <b>کے باوجود</b> (a pesar de), <b>کی وجہ سے</b> (a causa de), <b>جتنا … اتنا</b> (cuanto más… más), <b>نہ صرف … بلکہ</b> (no solo… sino).</p>",
      ex: [
        { t: "gap", s: "بارش ___ باوجود میچ جاری رہا۔", o: ["کے", "کا", "کی"], e: "کے باوجود." },
        { t: "gap", s: "دھند ___ وجہ سے پرواز منسوخ ہو گئی۔", o: ["کی", "کے", "کا"], e: "کی وجہ سے." },
        { t: "gap", s: "اگر مجھے معلوم ہوتا تو میں ضرور ___ ۔", o: ["آتا", "آؤں گا", "آیا ہوں"], e: "Hipótesis irreal." },
        { t: "gap", s: "آپ ___ زیادہ مشق کریں گے، اتنا بہتر بولیں گے۔", o: ["جتنا", "اتنا", "سب سے"], e: "جتنا … اتنا." },
        { t: "gap", s: "منصوبہ اچھا ہے؛ ___ خرچ بہت زیادہ ہے۔", o: ["پھر بھی", "اس لیے", "کیونکہ"], e: "پھر بھی." },
        { t: "mc", q: "«آپ کی مدد کی وجہ سے میں پاس ہو گیا» significa…", o: ["Gracias a su ayuda aprobé", "A pesar de su ayuda suspendí", "Necesito su ayuda"], e: "کی وجہ سے." },
        { t: "build", es: "A pesar del frío, salimos.", w: ["سردی", "کے", "باوجود", "ہم", "باہر", "گئے"], x: ["وجہ", "کا"], e: "کے باوجود." },
        { t: "listen", say: "اس بات سے انکار نہیں کیا جا سکتا کہ سوشل میڈیا نے ہمارا رویہ بدل دیا ہے۔", w: ["اس", "بات", "سے", "انکار", "نہیں", "کیا", "جا", "سکتا", "کہ", "سوشل", "میڈیا", "نے", "ہمارا", "رویہ", "بدل", "دیا", "ہے"], x: ["سکتی", "لیا"], e: "No se puede negar que…" },
        { t: "mc", q: "«نہ صرف … بلکہ …» significa…", o: ["No solo … sino también …", "Ni … ni …", "O … o …"], e: "نہ صرف … بلکہ … بھی." },
        { t: "read", p: "اگرچہ بیرون ملک تعلیم کے بہت سے فائدے ہیں، پھر بھی اس کے مالی بوجھ کو نظر انداز نہیں کیا جا سکتا۔ تاہم وظائف اس بوجھ کو کافی حد تک کم کر سکتے ہیں۔", q: "¿Qué pueden hacer las becas?", o: ["Reducir mucho la carga económica", "Eliminar las ventajas", "Sustituir los estudios"], e: "کافی حد تک کم." }
      ] },
    { id: "ur-b2-3", lv: "B2", t: "Noticias y estilo indirecto",
      tip: "<p>Estilo indirecto con <b>کہ</b>; suele mantenerse el tiempo: اس نے کہا <b>کہ</b> وہ تھکا ہوا ہے.</p><p>Noticias: <b>کے مطابق</b> (según), <b>بتایا</b> (informó), <b>فی الحال</b> (por ahora), <b>توقع ہے</b> (se espera).</p><p>Cartas: <b>جناب</b> / <b>محترمہ</b>, <b>آپ کا مخلص</b> (atentamente).</p>",
      ex: [
        { t: "gap", s: "وزیر نے کہا ___ صورتحال قابو میں ہے۔", o: ["کہ", "تو", "جو"], e: "کہنا کہ." },
        { t: "gap", s: "اس نے پوچھا ___ میں اس کا پتہ جانتا ہوں۔", o: ["کہ کیا", "تو", "جو"], e: "Pregunta indirecta: کہ کیا." },
        { t: "gap", s: "کمپنی کے ترجمان ___ مطابق تمام آپشنز پر غور ہو رہا ہے۔", o: ["کے", "کا", "کی"], e: "کے مطابق = según." },
        { t: "gap", s: "اس نے کہا کہ وہ کل فون ___ ۔", o: ["کرے گی", "کی تھی کل", "کرتی تھی"], e: "Futuro conservado." },
        { t: "mc", q: "«آپ کا مخلص» se usa…", o: ["Para cerrar una carta formal", "Para saludar a un amigo", "Para pedir perdón"], e: "= Atentamente." },
        { t: "mc", q: "«فی الحال» significa…", o: ["Por ahora / actualmente", "Antes", "Pronto"], e: "فی الحال = de momento." },
        { t: "build", es: "Me preguntó si vendría.", w: ["اس", "نے", "پوچھا", "کہ", "کیا", "میں", "آؤں", "گا"], x: ["جو", "آیا"], e: "کہ کیا میں آؤں گا." },
        { t: "listen", say: "بلدیہ نے بتایا کہ ہفتے کے آخر میں شدید ٹریفک کی توقع ہے۔", w: ["بلدیہ", "نے", "بتایا", "کہ", "ہفتے", "کے", "آخر", "میں", "شدید", "ٹریفک", "کی", "توقع", "ہے"], x: ["کہا", "کا"], e: "توقع ہے = se espera." },
        { t: "mc", q: "«محترمہ» se usa para dirigirse a…", o: ["Una señora (formal)", "Un amigo", "Un niño"], e: "جناب = señor." },
        { t: "read", p: "محترم گاہک، آپ کا آرڈر بھیج دیا گیا ہے۔ اگر آپ کو پانچ کاروباری دنوں میں پارسل نہ ملے تو براہ مہربانی ہماری کسٹمر سروس سے رابطہ کریں۔", q: "¿Qué debe hacer el cliente si no llega en cinco días?", o: ["Contactar con atención al cliente", "Hacer otro pedido", "Esperar otros cinco días"], e: "کسٹمر سروس سے رابطہ کریں." }
      ] }
  ],
  test: {
    A1: [
      { t: "mc", q: "«آپ کا نام کیا ہے؟» (āp kā nām kyā hai?) significa…", o: ["¿Cómo se llama usted?", "¿Cómo está usted?", "¿De dónde es usted?"], e: "نام = nombre." },
      { tr: "ma͠i Ispain se ___.", t: "gap", s: "میں اسپین سے ___ ۔", o: ["ہوں", "ہے", "ہیں"], e: "میں … ہوں." },
      { tr: "___ bahan ḍākṭar hai.", t: "gap", s: "___ بہن ڈاکٹر ہے۔", o: ["میری", "میرا", "میرے"], e: "بہن (fem.) → میری." },
      { t: "mc", q: "«مجھے بھوک لگی ہے» significa…", o: ["Tengo hambre", "Tengo sed", "Tengo sueño"], e: "بھوک = hambre; پیاس = sed." },
      { t: "lmc", say: "میں لاہور میں رہتا ہوں اور بینک میں کام کرتا ہوں۔", q: "¿Qué has oído?", o: ["Vive en Lahore y trabaja en un banco", "Estudia en Lahore", "Vive en Karachi y trabaja en un banco"], e: "بینک میں کام کرتا ہوں." }
    ],
    A2: [
      { t: "gap", s: "کل ہم سمندر ___ ۔", o: ["گئے", "گیا", "گئی"], e: "Plural → گئے." },
      { t: "gap", s: "میں نے چائے ___ ۔", o: ["پی", "پیا", "پیتا"], e: "چائے (fem.) → پی." },
      { t: "gap", s: "ٹرین بس ___ تیز ہے۔", o: ["سے", "میں", "پر"], e: "سے." },
      { t: "gap", s: "کتاب میز ___ ہے۔", o: ["پر", "سے", "کو"], e: "پر." },
      { t: "lmc", say: "اسلام آباد جانے والی ٹرین پلیٹ فارم نمبر سات سے جائے گی۔", q: "¿De qué andén sale el tren?", o: ["Del 7", "Del 17", "Del 70"], e: "پلیٹ فارم نمبر سات." }
    ],
    B1: [
      { t: "gap", s: "اگلے ہفتے میں (hombre) کراچی ___ ۔", o: ["جاؤں گا", "جاؤں گی", "گیا"], e: "Futuro masc." },
      { t: "gap", s: "میں چاہتا ہوں ___ تم آؤ۔", o: ["کہ", "تو", "سے"], e: "کہ." },
      { t: "gap", s: "___ لڑکا وہاں کھڑا ہے، وہ میرا بھائی ہے۔", o: ["جو", "وہ", "کون"], e: "جو … وہ." },
      { t: "gap", s: "وہ نہیں آیا ___ وہ بیمار تھا۔", o: ["کیونکہ", "اس لیے", "تو"], e: "کیونکہ." },
      { t: "lmc", say: "اگرچہ ہوٹل مہنگا تھا، پھر بھی سروس بالکل اچھی نہیں تھی۔", q: "¿Qué opinan del hotel?", o: ["Caro y con mal servicio", "Barato y con buen servicio", "Caro pero con buen servicio"], e: "سروس اچھی نہیں تھی." }
    ],
    B2: [
      { t: "gap", s: "یہ عمارت پچھلی صدی میں بنائی ___ ۔", o: ["گئی", "گیا", "دی"], e: "عمارت (fem.) → بنائی گئی." },
      { t: "gap", s: "اگر مجھے معلوم ہوتا تو میں ___ ۔", o: ["آتا", "آؤں گا", "آیا ہوں"], e: "Hipótesis irreal." },
      { t: "gap", s: "مشکلات کے ___ منصوبہ مکمل ہوا۔", o: ["باوجود", "وجہ سے کہ", "اس لیے"], e: "کے باوجود." },
      { t: "gap", s: "اس نے پوچھا کہ ___ میں آؤں گا۔", o: ["کیا", "جو", "تو"], e: "کہ کیا." },
      { t: "lmc", say: "اگرچہ اس فیصلے پر تنازع ہوا، پھر بھی اس سے حادثات کافی کم ہو گئے۔", q: "¿Qué se dice de la decisión?", o: ["Fue polémica, pero redujo los accidentes", "Fue popular y no cambió nada", "Aumentó los accidentes"], e: "حادثات کم ہو گئے." }
    ]
  },
  exam: {
    A1: { time: 25, pass: 60, model: "Prueba de nivel A1 de MioLingo (no hay un examen internacional de urdu alineado con el MCER): audición, lectura y gramática. Aprobado orientativo: 60 %.", parts: [
      { name: "سننا (audición)", items: [
        { t: "lmc", say: "اردو کی کلاس پیر کو نو بجے کمرہ نمبر چھ میں شروع ہوگی۔", q: "¿En qué aula es la clase?", o: ["En la 6", "En la 9", "En la 1"], e: "کمرہ نمبر چھ." },
        { t: "lmc", say: "ایک کپ چائے اور دو سموسے، براہ مہربانی۔", q: "¿Qué pide?", o: ["Un té y dos samosas", "Un café y un bocadillo", "Agua y arroz"], e: "چائے اور دو سموسے." },
        { t: "lmc", say: "امی، میں آٹھ بجے گھر آؤں گی۔", q: "¿A qué hora llega?", o: ["A las ocho", "A las siete", "A las once"], e: "آٹھ بجے." }
      ] },
      { name: "پڑھنا (lectura)", items: [
        { tr: "assalām-o-alaikum Zainab! hafte ko merī sālgirah hai. shām sāt baje mere ghar āo. barāh-e-mehrbānī mūsīqī le kar ānā! Hasan", t: "read", p: "السلام علیکم زینب! ہفتے کو میری سالگرہ ہے۔ شام سات بجے میرے گھر آؤ۔ براہ مہربانی موسیقی لے کر آنا! حسن", q: "¿Qué debe llevar Zainab?", o: ["Música", "Un regalo", "Comida"], e: "موسیقی لے کر آنا." },
        { tr: "band", t: "mc", q: "¿Qué significa el cartel?", s: "بند", o: ["Cerrado", "Abierto", "Salida"], e: "بند = cerrado; کھلا = abierto." },
        { tr: "sigreṭ noshī manaʿ hai", t: "mc", q: "¿Qué significa el cartel?", s: "سگریٹ نوشی منع ہے", o: ["Prohibido fumar", "Zona de fumadores", "Prohibido el paso"], e: "منع = prohibido." }
      ] },
      { name: "قواعد (gramática)", items: [
        { tr: "ham Lāhaur me͠ ___ ha͠i.", t: "gap", s: "ہم لاہور میں ___ ہیں۔", o: ["رہتے", "رہتا", "رہتی ہوں"], e: "Plural → رہتے." },
        { tr: "us kā ek bhāī ___.", t: "gap", s: "اس کا ایک بھائی ___ ۔", o: ["ہے", "ہوں", "ہیں"], e: "Singular → ہے." },
        { tr: "___ ammī ustānī ha͠i.", t: "gap", s: "___ امی استانی ہیں۔", o: ["میری", "میرا", "میرے"], e: "امی (fem.) → میری." },
        { tr: "ma͠i kāfī nahī̃ ___.", t: "gap", s: "میں (hombre) کافی نہیں ___ ۔", o: ["پیتا", "پیتی", "پیتے"], e: "Hombre → پیتا." }
      ] }
    ] },
    A2: { time: 30, pass: 60, model: "Prueba de nivel A2 de MioLingo. Aprobado orientativo: 60 %.", parts: [
      { name: "سننا (audición)", items: [
        { t: "lmc", say: "مسافر حضرات توجہ فرمائیں، ملتان جانے والی ٹرین بیس منٹ تاخیر سے روانہ ہوگی۔", q: "¿Qué pasa con el tren?", o: ["Saldrá veinte minutos tarde", "Está cancelado", "Sale del andén 20"], e: "تاخیر = retraso." },
        { t: "lmc", say: "السلام علیکم، میں کلینک سے بول رہی ہوں۔ منگل کو آپ کی ملاقات منسوخ ہو گئی ہے۔ کیا آپ جمعرات کو دس بجے آ سکتے ہیں؟", q: "¿Qué le proponen?", o: ["Ir el jueves a las diez", "Ir el martes a las diez", "Llamar el jueves"], e: "جمعرات کو دس بجے." },
        { t: "lmc", say: "میں نے نیلی قمیض پہن کر دیکھی، لیکن وہ چھوٹی تھی، اس لیے میں نے کالی قمیض خریدی۔", q: "¿Qué camisa compró?", o: ["La negra", "La azul", "Ninguna"], e: "کالی قمیض خریدی." }
      ] },
      { name: "پڑھنا (lectura)", items: [
        { tr: "urdū guftagū klab har budh shām chhe baje lāibrerī me͠. dākhila muft hai. rajisṭreshan kī zarūrat nahī̃.", t: "read", p: "اردو گفتگو کلب ہر بدھ شام چھ بجے لائبریری میں۔ داخلہ مفت ہے۔ رجسٹریشن کی ضرورت نہیں۔", q: "¿Qué es cierto?", o: ["No hace falta inscribirse", "Hay que pagar", "Es los martes"], e: "رجسٹریشن کی ضرورت نہیں." },
        { tr: "pyārī Sanā, daʿvat kā shukriyā! jumʿa ko ma͠i nahī̃ ā saktī kyõ-ki mujhe kām karnā hai. kyā tum itvār ko fārigh ho? Āisha", t: "read", p: "پیاری ثنا، دعوت کا شکریہ! جمعہ کو میں نہیں آ سکتی کیونکہ مجھے کام کرنا ہے۔ کیا تم اتوار کو فارغ ہو؟ عائشہ", q: "¿Por qué no puede ir Aisha el viernes?", o: ["Porque tiene que trabajar", "Porque está enferma", "Porque está de viaje"], e: "مجھے کام کرنا ہے." },
        { t: "mc", q: "¿Qué significa «اسٹاک ختم»?", o: ["Agotado", "En oferta", "Cerrado"], e: "ختم = terminado." }
      ] },
      { name: "قواعد (gramática)", items: [
        { t: "gap", s: "پچھلے ہفتے میں نے اپنی دادی سے ___ کی۔", o: ["ملاقات", "ملا", "ملتا"], e: "ملاقات کرنا = visitar / reunirse." },
        { t: "gap", s: "ریسٹورنٹ سینما ___ سامنے ہے۔", o: ["کے", "کا", "کی"], e: "کے سامنے." },
        { t: "gap", s: "میرا نیا فون پرانے ___ مہنگا ہے۔", o: ["سے", "میں", "کو"], e: "Comparativo con سے." },
        { t: "gap", s: "میں اردو سیکھتا ہوں ___ میں پاکستان میں کام کرنا چاہتا ہوں۔", o: ["کیونکہ", "اس لیے", "لیکن"], e: "کیونکہ = porque." }
      ] }
    ] },
    B1: { time: 35, pass: 60, model: "Prueba de nivel B1 de MioLingo. Aprobado orientativo: 60 %.", parts: [
      { name: "سننا (audición)", items: [
        { t: "lmc", say: "ایک حادثے کی وجہ سے موٹروے دونوں طرف سے بند ہے۔ ڈرائیوروں سے گزارش ہے کہ متبادل راستہ استعمال کریں۔", q: "¿Qué deben hacer los conductores?", o: ["Usar una ruta alternativa", "Esperar en la autopista", "Ir más despacio"], e: "متبادل راستہ." },
        { t: "lmc", say: "میرے خیال میں اسکول دیر سے شروع ہونا اچھا ہے، کیونکہ صبح بچے زیادہ تازہ دم ہوتے ہیں اور بہتر توجہ دیتے ہیں۔", q: "¿Por qué le parece bien?", o: ["Los niños se concentran mejor", "Los profesores trabajan menos", "Las clases son más cortas"], e: "بہتر توجہ دیتے ہیں." },
        { t: "lmc", say: "پہلے میں ڈاکٹر بننا چاہتا تھا، لیکن ایک ورکشاپ میں تربیت کے بعد مجھے سمجھ آیا کہ مجھے ہاتھ سے کام کرنا زیادہ پسند ہے۔", q: "¿Qué descubrió?", o: ["Que prefiere el trabajo manual", "Que quiere ser médico", "Que no le gustan las prácticas"], e: "ہاتھ سے کام کرنا پسند ہے." }
      ] },
      { name: "پڑھنا (lectura)", items: [
        { t: "read", pts: 2, p: "بڑے شہروں میں اب زیادہ سے زیادہ نوجوان اپنی گاڑی نہیں خریدتے۔ وہ میٹرو، بس یا سائیکل کو ترجیح دیتے ہیں۔ لیکن دیہات میں زیادہ تر لوگوں کے لیے گاڑی اب بھی ضروری ہے۔", q: "¿Qué pasa en los pueblos?", o: ["El coche sigue siendo necesario", "Se usa más el metro", "Los jóvenes prefieren la bici"], e: "گاڑی اب بھی ضروری ہے." },
        { t: "read", pts: 2, p: "جناب، میں نے 12 مئی کو آپ کی ویب سائٹ سے ایک کافی مشین خریدی تھی، جو بدقسمتی سے کام نہیں کرتی۔ براہ مہربانی میرے پیسے واپس کریں یا نئی مشین بھیجیں۔", q: "¿Qué pide la persona?", o: ["Que le devuelvan el dinero o le envíen otra", "Que reparen la máquina", "Un descuento"], e: "پیسے واپس کریں یا نئی مشین بھیجیں." }
      ] },
      { name: "قواعد (gramática)", items: [
        { t: "cloze", title: "دوست کو ای میل", text: "پیاری سمیرا، مجھے بہت خوشی ہے [1] تم گرمیوں میں ہم سے ملنے آؤ گی! مجھے ابھی معلوم نہیں [2] مجھے جولائی میں چھٹی ملے گی یا نہیں۔ [3] مجھے پتہ چلے گا، میں تمہیں فوراً لکھوں گی۔ [4] گھر ہم نے پچھلے سال خریدا، وہ سب کے لیے کافی بڑا ہے۔",
          g: [{ o: ["کہ", "تو", "جو"], e: "خوشی ہے کہ…" }, { o: ["کہ", "جو", "تو"], e: "معلوم نہیں کہ … یا نہیں." }, { o: ["جیسے ہی", "کیونکہ", "اگرچہ"], e: "جیسے ہی = en cuanto." }, { o: ["جو", "وہ", "کہ"], e: "Relativo: جو … وہ." }] }
      ] }
    ] },
    B2: { time: 45, pass: 60, model: "Prueba de nivel B2 de MioLingo (urdu formal y de prensa). Aprobado orientativo: 60 %.", parts: [
      { name: "سننا (audición)", items: [
        { t: "lmc", say: "تحقیق سے پتہ چلتا ہے کہ گھر سے کام کرنے سے پیداوار بالکل کم نہیں ہوتی۔ اصل مسئلہ یہ ہے کہ کام اور آرام کے درمیان حد دھندلی ہوتی جا رہی ہے۔", q: "¿Cuál es el problema según el audio?", o: ["Se difumina el límite entre trabajo y descanso", "Baja la productividad", "Se trabaja menos"], e: "حد دھندلی ہوتی جا رہی ہے." },
        { t: "lmc", say: "میں نے کبھی نہیں سوچا تھا کہ میں رضاکار بنوں گی، لیکن جب سے میں فوڈ بینک میں مدد کر رہی ہوں، مجھے لگتا ہے کہ میں کچھ بامقصد کر رہی ہوں۔", q: "¿Qué siente la persona?", o: ["Que hace algo con sentido", "Que pierde el tiempo", "Que le pagan poco"], e: "کچھ بامقصد." },
        { t: "lmc", say: "بلدیہ نے پرانے بجلی گھر کو گرانے کے بجائے اسے ثقافتی مرکز میں تبدیل کرنے کا فیصلہ کیا ہے۔", q: "¿Qué ha decidido el ayuntamiento?", o: ["Convertir la central en un centro cultural", "Derribar la central", "Construir otra central"], e: "گرانے کے بجائے … تبدیل کرنے کا فیصلہ." }
      ] },
      { name: "پڑھنا (lectura)", items: [
        { t: "read", pts: 2, p: "طویل عرصے تک پلاسٹک کو ایک کرشماتی مادہ سمجھا جاتا رہا: سستا، ہلکا اور تقریباً کسی بھی شکل میں ڈھلنے والا۔ لیکن آج خدشات بڑھ گئے ہیں۔ مائیکرو پلاسٹک پینے کے پانی، خوراک اور یہاں تک کہ انسانی خون میں بھی پایا گیا ہے۔", q: "¿Qué ha cambiado?", o: ["Ahora hay más preocupación", "El plástico es más caro", "Ya no hay microplásticos"], e: "خدشات بڑھ گئے ہیں." },
        { t: "read", pts: 2, p: "اگرچہ کئی سپر مارکیٹوں نے پلاسٹک کے تھیلے دینا بند کر دیا ہے، ماہرین کو شک ہے کہ یہ کافی ہے۔ ان کے مطابق اصل حل یہ ہے کہ پیکنگ کو مجموعی طور پر کم کیا جائے اور دوبارہ استعمال ہونے والے برتنوں کو فروغ دیا جائے۔", q: "¿Cuál es la solución según los expertos?", o: ["Reducir envases y promover los reutilizables", "Prohibir solo las bolsas", "Reciclar más"], e: "پیکنگ کم کرنا، دوبارہ استعمال." }
      ] },
      { name: "قواعد (gramática)", items: [
        { t: "cloze", title: "چار دن کا کام کا ہفتہ", text: "فی الحال کئی کمپنیوں میں چار دن کے کام کے ہفتے کا تجربہ کیا [1] رہا ہے۔ ابتدائی شکوک [2] باوجود کئی ملازمین زیادہ مطمئن ہیں۔ ملازمین [3] زیادہ آرام کرتے ہیں، اتنی کم غلطیاں کرتے ہیں۔ [4] ناقدین کا خیال ہے کہ یہ ماڈل ہر شعبے کے لیے موزوں نہیں۔",
          g: [{ o: ["جا", "گیا", "دیا"], e: "Pasiva continua: کیا جا رہا ہے." }, { o: ["کے", "کا", "کی"], e: "کے باوجود." }, { o: ["جتنا", "اتنا", "سب سے"], e: "جتنا … اتنی." }, { o: ["تاہم", "کیونکہ", "اس لیے"], e: "تاہم = sin embargo." }] }
      ] }
    ] }
  }
};

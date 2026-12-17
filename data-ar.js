/* MioLingo · Árabe estándar moderno para hispanohablantes (A1 → B2, MCER).
   No existe un examen oficial internacional de árabe alineado con el MCER: las pruebas de nivel son de MioLingo,
   con un aprobado orientativo del 60 %, y se indican las certificaciones reales disponibles.
   En cada ejercicio la PRIMERA opción es la correcta; la app las baraja. */
window.ML = window.ML || { courses: {} };
ML.courses.ar = { id: "ar", name: "Árabe", native: "العربية", voice: "ar-SA", dir: "rtl", color: "#0e8a74",
    exams: { A1: "No hay un certificado único: se aprende árabe estándar moderno (MSA).", A2: "Opciones: certificados de institutos y universidades (p. ej., en Egipto, Jordania, Marruecos).", B1: "Prueba ACTFL OPI / OPIc de árabe (escala estadounidense).", B2: "Diplomas universitarios de árabe para extranjeros.", C1: "Diplomas avanzados universitarios · ACTFL Advanced/Superior." },
    links: [["ACTFL (pruebas de dominio)", "https://www.actfl.org/"]],
    rom: { "أنا": "anā", "من": "min", "إسبانيا": "Isbāniyā", "في": "fī", "اسمي": "ismī", "هو": "huwa", "كيف": "kayfa", "حالك": "ḥāluk", "أنت": "anta", "عندي": "ʿindī", "عندك": "ʿindak", "أخ": "akh", "أخت": "ukht", "أبي": "abī", "أمي": "ummī", "طبيب": "ṭabīb", "طبيبة": "ṭabība", "معلمة": "muʿallima", "معلم": "muʿallim", "أريد": "urīd", "ماء": "māʾ", "أشرب": "ashrab", "خبز": "khubz", "لا": "lā", "آكل": "ākul", "اللحم": "al-laḥm", "ليس": "laysa" },
    levels: ["A1", "A2", "B1", "B2"],
    grade: { max: 100, pct: true, pass: 60, src: "orientativo, en porcentaje: no hay un examen oficial de árabe alineado con el MCER" },
    units: [
    { id: "ar-a1-1", voc: [["أنا","anā","yo"], ["اسمي","ismī","me llamo"], ["من","min","de (procedencia)"], ["إسبانيا","isbāniyā","España"], ["كيف حالك","kayfa ḥāluk","¿cómo estás?"], ["تشرفنا","tasharrafnā","encantados"], ["صباح الخير","ṣabāḥ al-khayr","buenos días"]],
      lv: "A1", t: "Saludos y presentarse",
      tip: "<p>El árabe se escribe <b>de derecha a izquierda</b> y las letras se unen entre sí.</p><p>Aquí aprendes árabe estándar moderno, el de los medios y los exámenes; en cada país se habla además un dialecto.</p><p>Saludo: <b>السلام عليكم</b> (as-salāmu ʿalaykum) → respuesta <b>وعليكم السلام</b> (wa-ʿalaykumu s-salām).</p>",
      ex: [
        { t: "pairs", p: [["مرحبا (marḥaban)", "hola"], ["شكرا (shukran)", "gracias"], ["نعم (naʿam)", "sí"], ["لا (lā)", "no"], ["مع السلامة (maʿa s-salāma)", "adiós"]] },
        { t: "mc", q: "Te dicen «السلام عليكم». Respondes:", o: ["وعليكم السلام (wa-ʿalaykumu s-salām)", "صباح الخير (ṣabāḥ al-khayr)", "شكرا (shukran)"], e: "«Y sobre vosotros la paz»." },
        { t: "mc", q: "¿Cómo se dice «Me llamo Pablo»?", o: ["اسمي بابلو (ismī Bāblū)", "أنا اسم بابلو (anā ism Bāblū)", "اسمك بابلو (ismuk Bāblū)"], e: "اسمي = mi nombre; اسمك = tu nombre." },
        { t: "mc", q: "El árabe se escribe…", o: ["De derecha a izquierda", "De izquierda a derecha", "De arriba abajo"], e: "Los números, en cambio, se leen de izquierda a derecha." },
        { t: "build", es: "Soy de España.", w: ["أنا", "من", "إسبانيا"], x: ["في", "اسمي", "هو"], e: "أنا (anā) yo · من (min) de · إسبانيا (Isbāniyā)." },
        { t: "listen", say: "كيف حالك؟", w: ["كيف", "حالك"], x: ["أنت", "من"], e: "كيف حالك؟ = ¿Cómo estás?" },
        { t: "mc", q: "«تشرفنا» (tasharrafnā) significa…", o: ["Encantados (de conocerte)", "Hasta mañana", "Lo siento"], e: "Se dice al conocer a alguien." }
      ] },
    { id: "ar-a1-2", voc: [["عندي","ʿindī","tengo"], ["اسمه","ismuh","se llama (él)"], ["عمري","ʿumrī","mi edad (tengo … años)"], ["عمره","ʿumruh","su edad (él tiene … años)"], ["سنة","sana","año"], ["سنوات","sanawāt","años"], ["طالبة","ṭāliba","estudiante (mujer)"], ["طبيب","ṭabīb","médico"], ["معلمة","muʿallima","profesora"], ["أطفال","aṭfāl","niños, hijos"], ["ليس","laysa","no (es / hay)"]],
      lv: "A1", t: "Familia, género y «tengo»",
      tip: "<p>Femenino casi siempre en <b>ة</b> (-a): طالب / طالبة (estudiante).</p><p>Posesivos pegados al final: كتاب<b>ي</b> (mi libro), كتاب<b>ك</b> (tu libro), كتاب<b>ه</b> (su libro, de él).</p><p>«Tengo» = <b>عندي</b> (ʿindī), literalmente «junto a mí»: عندي أخ (tengo un hermano).</p>",
      ex: [
        { t: "pairs", p: [["أب (ab)", "padre"], ["أم (umm)", "madre"], ["أخ (akh)", "hermano"], ["أخت (ukht)", "hermana"], ["ابن (ibn)", "hijo"]] },
        { t: "mc", q: "«عندي أخت» (ʿindī ukht) significa…", o: ["Tengo una hermana", "Mi hermana está aquí", "No tengo hermanas"], e: "عندي = tengo." },
        { t: "mc", q: "¿Cómo se dice «mi madre»?", o: ["أمي (ummī)", "أمك (ummuk)", "أمه (ummuh)"], e: "-ي = mi; -ك = tu; -ه = su (de él)." },
        { t: "gap", s: "هي ___ (hiya …) = Ella es estudiante.", o: ["طالبة", "طالب", "طلاب"], e: "Femenino: طالبة (ṭāliba)." },
        { t: "mc", q: "«ليس عندي أطفال» (laysa ʿindī aṭfāl) significa…", o: ["No tengo hijos", "Tengo dos hijos", "Mis hijos no están"], e: "ليس = no (negación de frase nominal)." },
        { t: "mc", q: "«كم عمرك؟» (kam ʿumruk?) significa…", o: ["¿Cuántos años tienes?", "¿Cuántos hermanos tienes?", "¿Qué hora es?"], e: "عمر = edad." },
        { t: "build", es: "Tengo un hermano.", w: ["عندي", "أخ"], x: ["أخت", "عندك"], e: "عندي أخ (ʿindī akh)." },
        { t: "listen", say: "أبي طبيب.", w: ["أبي", "طبيب"], x: ["أمي", "طبيبة"], e: "abī ṭabīb = mi padre es médico." },
        { t: "build", es: "Mi madre es profesora.", w: ["أمي", "معلمة"], x: ["أبي", "معلم"], e: "Femenino: معلمة (muʿallima)." },
        { tr: "marḥaban! ismī Laylā. ʿumrī 16 (sittata ʿashar) sana. ʿindī akh ismuh Sāmī. ʿumruh 10 (ʿashr) sanawāt.", t: "read", p: "مرحبا! اسمي ليلى. عمري ١٦ سنة. عندي أخ اسمه سامي. عمره ١٠ سنوات.", q: "¿Cuántos años tiene Sami?", o: ["10", "16", "6"], e: "عمره ١٠ سنوات." }
      ] },
    { id: "ar-a1-3", voc: [["أريد","urīd","quiero"], ["من فضلك","min faḍlik","por favor"], ["أشرب","ashrab","bebo"], ["آكل","ākul","como (de comer)"], ["اللحم","al-laḥm","la carne"], ["الساعة","as-sāʿa","la hora"], ["صيدلية","ṣaydaliyya","farmacia"], ["إلى","ilā","hasta, a"], ["الأحد","al-aḥad","domingo"], ["الخميس","al-khamīs","jueves"], ["الجمعة","al-jumʿa","viernes"], ["السبت","as-sabt","sábado"], ["مغلق","mughlaq","cerrado"]],
      lv: "A1", t: "Números, horas y comida",
      tip: "<p>Cifras árabes orientales: ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ (0–9). Se leen de izquierda a derecha.</p><p>Horas: <b>كم الساعة؟</b> (kam as-sāʿa?) – <b>الساعة الثامنة</b> (las ocho).</p><p>Pedir: <b>أريد</b> (urīd) = quiero.</p>",
      ex: [
        { t: "pairs", p: [["خبز (khubz)", "pan"], ["ماء (māʾ)", "agua"], ["شاي (shāy)", "té"], ["قهوة (qahwa)", "café"], ["أرز (aruzz)", "arroz"]] },
        { t: "mc", q: "¿Qué número es «٧»?", o: ["7", "8", "6"], e: "٧ = 7; ٨ = 8; ٦ = 6." },
        { t: "mc", q: "¿Qué número es «١٥»?", o: ["15", "51", "10"], e: "Se lee de izquierda a derecha: ١ ٥ = 15." },
        { t: "mc", q: "«أريد قهوة من فضلك» (urīd qahwa min faḍlik) significa…", o: ["Quiero un café, por favor", "No quiero café", "¿Tienes café?"], e: "من فضلك = por favor." },
        { t: "mc", q: "«كم الساعة؟» significa…", o: ["¿Qué hora es?", "¿Cuánto cuesta?", "¿Cuántas horas?"], e: "الساعة = la hora." },
        { t: "gap", s: "أنا ___ الشاي. (anā … ash-shāy) = Bebo té.", o: ["أشرب", "آكل", "أكتب"], e: "أشرب (ashrabu) = bebo." },
        { t: "build", es: "Quiero agua.", w: ["أريد", "ماء"], x: ["أشرب", "خبز"], e: "urīd māʾ." },
        { t: "listen", say: "أنا لا آكل اللحم.", w: ["أنا", "لا", "آكل", "اللحم"], x: ["ليس", "أشرب"], e: "lā + verbo = no (presente)." },
        { t: "mc", q: "«صباح الخير» (ṣabāḥ al-khayr) se dice…", o: ["Por la mañana (buenos días)", "Por la noche", "Al despedirse"], e: "Respuesta: صباح النور (ṣabāḥ an-nūr)." },
        { tr: "ṣaydaliyya. min al-aḥad ilā l-khamīs: 8:00 – 20:00. al-jumʿa: mughlaq. as-sabt: 9:00 – 14:00.", t: "read", p: "صيدلية. من الأحد إلى الخميس: ٨:٠٠ – ٢٠:٠٠. الجمعة: مغلق. السبت: ٩:٠٠ – ١٤:٠٠.", q: "¿Cuándo está cerrada la farmacia?", o: ["El viernes", "El sábado", "El domingo"], e: "الجمعة: مغلق (en muchos países árabes el viernes es festivo)." }
      ] },
    { id: "ar-a2-1", lv: "A2", t: "El pasado (الماضي)",
      tip: "<p>El pasado se forma con sufijos: كتب<b>تُ</b> (escribí), كتب<b>تَ</b> (escribiste, masc.), كتب (escribió él), كتب<b>تْ</b> (escribió ella), كتب<b>نا</b> (escribimos).</p><p>Negación del pasado: <b>ما</b> + pasado o <b>لم</b> + presente: لم أذهب (no fui).</p>",
      ex: [
        { t: "gap", s: "أمس ___ إلى السوق. (ams … ilā s-sūq) = Ayer fui al mercado.", o: ["ذهبتُ", "أذهب", "ذهبتْ"], e: "Yo → -tu: ذهبتُ (dhahabtu)." },
        { t: "gap", s: "هي ___ رسالة. (hiya … risāla) = Ella escribió una carta.", o: ["كتبتْ", "كتبتُ", "كتبوا"], e: "Ella → -at: كتبتْ (katabat)." },
        { t: "gap", s: "نحن ___ فيلما جميلا. = Vimos una película bonita.", o: ["شاهدنا", "شاهدتُ", "نشاهد"], e: "Nosotros → -nā." },
        { t: "gap", s: "___ أذهب إلى العمل أمس. = No fui al trabajo ayer.", o: ["لم", "لا", "ليس"], e: "لم + presente = negación del pasado." },
        { t: "mc", q: "«أكلنا السمك» (akalnā s-samak) significa…", o: ["Comimos pescado", "Comemos pescado", "Comeremos pescado"], e: "-nā en pasado = nosotros." },
        { t: "mc", q: "«هم سافروا» (hum sāfarū) significa…", o: ["Ellos viajaron", "Él viajó", "Viajaremos"], e: "-ū = ellos (pasado)." },
        { t: "build", es: "Ayer estudié árabe.", w: ["أمس", "درستُ", "العربية"], x: ["أدرس", "درستْ"], e: "درستُ (darastu) = estudié." },
        { t: "listen", say: "اشتريتُ كتابا جديدا.", w: ["اشتريتُ", "كتابا", "جديدا"], x: ["أشتري", "جديدة"], e: "ishtaraytu kitāban jadīdan." },
        { t: "mc", q: "«ماذا فعلتَ في عطلة نهاية الأسبوع؟» significa…", o: ["¿Qué hiciste el fin de semana?", "¿Qué harás el fin de semana?", "¿Trabajas el fin de semana?"], e: "فعلتَ = hiciste." },
        { tr: "ʿazīzatī Sāra, kānat al-ʿuṭla rāʾiʿa! sabaḥnā kulla yawm wa-akalnā samakan kathīran. faqaṭ yawm al-arbiʿāʾ nazala l-maṭar. maʿa taḥiyyātī, Munā", t: "read", p: "عزيزتي سارة، كانت العطلة رائعة! سبحنا كل يوم وأكلنا سمكا كثيرا. فقط يوم الأربعاء نزل المطر. مع تحياتي، منى", q: "¿Qué pasó el miércoles?", o: ["Llovió", "Nadaron", "Comieron pescado"], e: "يوم الأربعاء نزل المطر." }
      ] },
    { id: "ar-a2-2", lv: "A2", t: "Ciudad, lugares y direcciones",
      tip: "<p>Preposiciones: <b>في</b> (en), <b>إلى</b> (a, hacia), <b>من</b> (de, desde), <b>بجانب</b> (al lado de), <b>أمام</b> (delante de), <b>مقابل</b> (enfrente de).</p><p>Direcciones: <b>على اليمين</b> (a la derecha), <b>على اليسار</b> (a la izquierda), <b>إلى الأمام</b> / <b>على طول</b> (todo recto).</p>",
      ex: [
        { t: "gap", s: "أسكن ___ القاهرة. = Vivo en El Cairo.", o: ["في", "إلى", "من"], e: "في = en." },
        { t: "gap", s: "أذهب ___ المدرسة. = Voy a la escuela.", o: ["إلى", "في", "على"], e: "إلى = a, hacia." },
        { t: "gap", s: "الصيدلية ___ البنك. = La farmacia está al lado del banco.", o: ["بجانب", "إلى", "من"], e: "بجانب = al lado de." },
        { t: "mc", q: "«على اليمين» significa…", o: ["A la derecha", "A la izquierda", "Todo recto"], e: "اليسار = la izquierda." },
        { t: "mc", q: "«أين المحطة؟» (ayna l-maḥaṭṭa?) significa…", o: ["¿Dónde está la estación?", "¿Cuándo sale el tren?", "¿Está lejos?"], e: "أين = dónde." },
        { t: "gap", s: "أذهب إلى العمل ___ الحافلة. = Voy al trabajo en autobús.", o: ["بـ", "في", "إلى"], e: "بـ (bi-) = en/con (medio): بالحافلة." },
        { t: "build", es: "El hotel está enfrente del parque.", w: ["الفندق", "مقابل", "الحديقة"], x: ["بجانب", "في"], e: "مقابل = enfrente de." },
        { t: "listen", say: "اذهب على طول ثم إلى اليسار.", w: ["اذهب", "على", "طول", "ثم", "إلى", "اليسار"], x: ["اليمين", "في"], e: "ثم = luego." },
        { t: "mc", q: "«هل هو بعيد من هنا؟» significa…", o: ["¿Está lejos de aquí?", "¿Está cerca de aquí?", "¿Está aquí?"], e: "بعيد = lejos; قريب = cerca." },
        { tr: "tanbīh: min 3 ilā 10 māyū, bi-sabab al-ashghāl, lā tatawaqqaf al-ḥāfila raqm 5 fī sāḥat at-Taḥrīr. yurjā istikhdām maḥaṭṭat al-ḥadīqa.", t: "read", p: "تنبيه: من ٣ إلى ١٠ مايو، بسبب الأشغال، لا تتوقف الحافلة رقم ٥ في ساحة التحرير. يرجى استخدام محطة الحديقة.", q: "¿Qué deben hacer los pasajeros?", o: ["Usar la parada del parque", "Coger el autobús 3", "Esperar hasta el 10 de mayo"], e: "يرجى استخدام محطة الحديقة." }
      ] },
    { id: "ar-a2-3", lv: "A2", t: "Gustos y comparar",
      tip: "<p>Gustar: <b>أحب</b> (uḥibb) + sustantivo con artículo: أحب القهوة.</p><p>Comparativo (elativo) con el patrón <b>أفعل</b> + <b>من</b>: كبير → <b>أكبر من</b> (más grande que), جميل → <b>أجمل</b>.</p><p>Superlativo: <b>أكبر</b> + sustantivo: أكبر مدينة (la ciudad más grande).</p>",
      ex: [
        { t: "gap", s: "أنا ___ الموسيقى العربية. = Me gusta la música árabe.", o: ["أحب", "أريد أن", "أشرب"], e: "أحب = me gusta / amo." },
        { t: "gap", s: "القطار أسرع ___ الحافلة. = El tren es más rápido que el autobús.", o: ["من", "في", "إلى"], e: "Comparativo + من." },
        { t: "mc", q: "Comparativo de «كبير» (grande):", o: ["أكبر", "كبيرة", "كبار"], e: "Patrón أفعل: أكبر." },
        { t: "mc", q: "«القاهرة أكبر مدينة في مصر» significa…", o: ["El Cairo es la ciudad más grande de Egipto", "El Cairo es una ciudad grande", "El Cairo es más grande que Egipto"], e: "أكبر + sustantivo = superlativo." },
        { t: "gap", s: "هذا المطعم ___ من ذلك. = Este restaurante es mejor que aquel.", o: ["أفضل", "جيد", "أجود في"], e: "أفضل = mejor." },
        { t: "mc", q: "«لا أحب القهوة» significa…", o: ["No me gusta el café", "Me gusta mucho el café", "Quiero café"], e: "لا + presente." },
        { t: "build", es: "Este piso es más barato que aquel.", w: ["هذه", "الشقة", "أرخص", "من", "تلك"], x: ["في", "رخيصة"], e: "رخيص → أرخص." },
        { t: "listen", say: "أحب البحر أكثر من الجبل.", w: ["أحب", "البحر", "أكثر", "من", "الجبل"], x: ["في", "أقل"], e: "أكثر من = más que." },
        { t: "mc", q: "«أفضّل الشاي» (ufaḍḍil ash-shāy) significa…", o: ["Prefiero el té", "Me gusta el café", "No bebo té"], e: "أفضّل = prefiero." },
        { tr: "shaqqa A: 60 mitran murabbaʿan, 500 dūlār fī sh-shahr, fī wasaṭ al-madīna. shaqqa B: 75 mitran murabbaʿan, 450 dūlāran fī sh-shahr, ʿalā buʿd 20 daqīqa min al-wasaṭ.", t: "read", p: "شقة أ: ٦٠ مترا مربعا، ٥٠٠ دولار في الشهر، في وسط المدينة. شقة ب: ٧٥ مترا مربعا، ٤٥٠ دولارا في الشهر، على بعد ٢٠ دقيقة من الوسط.", q: "¿Qué es cierto?", o: ["La B es más grande y más barata", "La A es más grande", "La B está en el centro"], e: "ب: ٧٥ m², ٤٥٠ $." }
      ] },
    { id: "ar-b1-1", lv: "B1", t: "Futuro, «que» y deseos",
      tip: "<p>Futuro: <b>سـ</b> / <b>سوف</b> + presente: سأسافر (viajaré).</p><p><b>أن</b> + subjuntivo tras querer, poder, deber: أريد <b>أن أتعلم</b>. يجب <b>أن</b> تدرس.</p><p><b>أنّ</b> (que, declarativo) + sustantivo/pronombre: أعتقد <b>أنّه</b> على حق.</p>",
      ex: [
        { t: "gap", s: "___ أسافر إلى المغرب في الصيف القادم.", o: ["سوف", "لم", "قد"], e: "سوف + presente = futuro." },
        { t: "gap", s: "أريد ___ أتعلم اللغة العربية.", o: ["أن", "أنّ", "لن"], e: "أريد أن + subjuntivo." },
        { t: "gap", s: "أعتقد ___ الفكرة جيدة.", o: ["أنّ", "أن", "لم"], e: "أعتقد أنّ + sustantivo." },
        { t: "gap", s: "___ أذهب غدا لأنني مريض. = No iré mañana porque estoy enfermo.", o: ["لن", "لم", "ما"], e: "لن + subjuntivo = negación del futuro." },
        { t: "gap", s: "يجب ___ تنام مبكرا.", o: ["أن", "أنّ", "سوف"], e: "يجب أن = hay que / debes." },
        { t: "mc", q: "«لو كان عندي وقت لسافرت» significa…", o: ["Si tuviera tiempo, viajaría", "Tengo tiempo para viajar", "No viajé por falta de tiempo"], e: "لو … لـ = hipótesis irreal." },
        { t: "build", es: "Mañana estudiaré en la biblioteca.", w: ["غدا", "سأدرس", "في", "المكتبة"], x: ["درست", "إلى"], e: "سأدرس = estudiaré." },
        { t: "listen", say: "عندما أنهي الجامعة سأبحث عن عمل في الخارج.", w: ["عندما", "أنهي", "الجامعة", "سأبحث", "عن", "عمل", "في", "الخارج"], x: ["أنهيت", "إلى"], e: "عندما = cuando." },
        { t: "mc", q: "«أود أن أشرب قهوة» significa…", o: ["Me gustaría tomar un café", "Bebí un café", "No quiero café"], e: "أود أن = me gustaría (cortés)." },
        { t: "read", p: "حسب استطلاع حديث، يرغب سبعة من كل عشرة موظفين في العمل من المنزل يومين في الأسبوع على الأقل. لكن كثيرا من الشركات ما زالت تفضل العمل في المكتب.", q: "¿Qué prefieren muchas empresas?", o: ["El trabajo en la oficina", "El teletrabajo total", "Dos días libres"], e: "تفضل العمل في المكتب." }
      ] },
    { id: "ar-b1-2", lv: "B1", t: "Relativas y la construcción إضافة",
      tip: "<p>Relativo: <b>الذي</b> (masc.), <b>التي</b> (fem.), <b>الذين</b> (plural personas). Solo si el antecedente es definido: الكتاب <b>الذي</b> قرأته.</p><p><b>إضافة</b> (posesión): sustantivo + sustantivo con artículo: كتاب <b>الطالب</b> (el libro del estudiante); el primero no lleva artículo.</p>",
      ex: [
        { t: "gap", s: "الكتاب ___ قرأته ممتع. = El libro que leí es interesante.", o: ["الذي", "التي", "الذين"], e: "كتاب (masc.) → الذي." },
        { t: "gap", s: "المدينة ___ أسكن فيها صغيرة.", o: ["التي", "الذي", "الذين"], e: "مدينة (fem.) → التي." },
        { t: "gap", s: "الطلاب ___ يدرسون هنا من إسبانيا.", o: ["الذين", "الذي", "التي"], e: "Plural de personas → الذين." },
        { t: "mc", q: "¿Cuál significa «la casa del profesor»?", o: ["بيت المعلم", "البيت المعلم", "البيت للمعلم الذي"], e: "إضافة: el primer sustantivo sin artículo." },
        { t: "mc", q: "«قرأت كتابا جديدا» — ¿por qué no se usa الذي?", o: ["Porque «كتابا» es indefinido", "Porque es femenino", "Porque es pasado"], e: "Con antecedente indefinido no se pone relativo." },
        { t: "gap", s: "هذه سيارة ___. = Este es el coche de mi hermano.", o: ["أخي", "الأخ لي", "أخ"], e: "سيارة أخي." },
        { t: "build", es: "La mujer que vive aquí es médica.", w: ["المرأة", "التي", "تسكن", "هنا", "طبيبة"], x: ["الذي", "طبيب"], e: "التي para femenino." },
        { t: "listen", say: "هذا هو الرجل الذي تكلمت معه.", w: ["هذا", "هو", "الرجل", "الذي", "تكلمت", "معه"], x: ["التي", "معها"], e: "معه = con él (pronombre de retorno)." },
        { t: "mc", q: "«مدير الشركة» significa…", o: ["El director de la empresa", "Una empresa directora", "El director y la empresa"], e: "إضافة." },
        { t: "read", p: "المتحف الذي افتُتح عام ١٩٠٢ مغلق للترميم حتى شهر مارس. يمكن إرجاع كتب مكتبة المتحف إلى الفرع الذي بجانب محطة القطار.", q: "¿Dónde se pueden devolver los libros?", o: ["En la sucursal junto a la estación de tren", "En el museo", "No se pueden devolver hasta marzo"], e: "إلى الفرع الذي بجانب محطة القطار." }
      ] },
    { id: "ar-b1-3", lv: "B1", t: "Opinar y conectores",
      tip: "<p>Opinar: <b>في رأيي</b> (en mi opinión), <b>أعتقد أنّ</b>, <b>من ناحية … ومن ناحية أخرى</b>.</p><p>Conectores: <b>لأنّ</b> (porque), <b>لذلك</b> (por eso), <b>لكنّ</b> (pero), <b>رغم أنّ</b> (aunque).</p>",
      ex: [
        { t: "gap", s: "___ رأيي، هذه فكرة جيدة.", o: ["في", "من", "على"], e: "في رأيي = en mi opinión." },
        { t: "gap", s: "كان الجو ممطرا، ___ بقينا في البيت.", o: ["لذلك", "لأنّ", "رغم"], e: "لذلك = por eso." },
        { t: "gap", s: "لم يأتِ ___ كان مريضا.", o: ["لأنه", "لذلك", "لكن"], e: "لأنّ + pronombre: لأنه." },
        { t: "gap", s: "___ أنه كان متعبا، استمر في العمل.", o: ["رغم", "لأن", "لذلك"], e: "رغم أنّ = aunque." },
        { t: "mc", q: "«أنا موافق» significa…", o: ["Estoy de acuerdo", "No estoy de acuerdo", "Estoy cansado"], e: "غير موافق = no de acuerdo." },
        { t: "mc", q: "«من ناحية… ومن ناحية أخرى…» sirve para…", o: ["Presentar dos puntos de vista", "Dar una orden", "Contar un recuerdo"], e: "= por un lado… por otro…" },
        { t: "build", es: "Creo que tienes razón.", w: ["أعتقد", "أنك", "على", "حق"], x: ["أن", "في"], e: "على حق = tener razón." },
        { t: "listen", say: "من ناحية هو مريح، ومن ناحية أخرى هو غالٍ.", w: ["من", "ناحية", "هو", "مريح،", "ومن", "ناحية", "أخرى", "هو", "غالٍ"], x: ["رخيص", "في"], e: "مريح = cómodo; غالٍ = caro." },
        { t: "mc", q: "«لا أتفق معك» significa…", o: ["No estoy de acuerdo contigo", "Estoy contigo", "No te entiendo"], e: "اتفق مع = estar de acuerdo con." },
        { t: "read", p: "تناقش مدن كثيرة منع السيارات في وسط المدينة. يقول المؤيدون إن الهواء سيصبح أنظف، بينما يرى المعارضون أن المحلات ستفقد زبائنها.", q: "¿Qué temen los opositores?", o: ["Que las tiendas pierdan clientes", "Que el aire empeore", "Que haya más coches"], e: "المحلات ستفقد زبائنها." }
      ] },
    { id: "ar-b2-1", lv: "B2", t: "Pasiva y masdar",
      tip: "<p>Pasiva interna (cambio de vocales): كَتَبَ → <b>كُتِبَ</b> (fue escrito); يُكتَب (se escribe). En prensa se usa mucho: <b>تمّ</b> + masdar: تمّ افتتاح المتحف (se inauguró el museo).</p><p><b>المصدر</b> (sustantivo verbal): دراسة (estudio), افتتاح (inauguración), تطوير (desarrollo).</p>",
      ex: [
        { t: "gap", s: "___ بناء الجسر عام ١٩٥٠. = El puente se construyó en 1950.", o: ["تمّ", "كان قد", "سوف"], e: "تمّ + masdar = pasiva periodística." },
        { t: "mc", q: "«كُتِبَت الرسالة بالعربية» significa…", o: ["La carta fue escrita en árabe", "Escribió la carta en árabe", "Escribirá la carta"], e: "Pasiva interna: كُتِبَت." },
        { t: "gap", s: "سيتمّ ___ النتائج الأسبوع القادم. = Se publicarán los resultados.", o: ["نشر", "نشرت", "ينشر"], e: "تمّ + masdar: نشر." },
        { t: "mc", q: "Masdar de «طوّر» (desarrollar):", o: ["تطوير", "مطوّر", "طوّرت"], e: "تطوير = desarrollo." },
        { t: "gap", s: "يُمنع ___ في هذا المكان. = Está prohibido fumar aquí.", o: ["التدخين", "يدخن", "دخن"], e: "يُمنع + masdar." },
        { t: "mc", q: "«تمّ تأجيل الاجتماع» significa…", o: ["La reunión se aplazó", "La reunión empezó", "La reunión fue larga"], e: "تأجيل = aplazamiento." },
        { t: "build", es: "Se inauguró el nuevo hospital.", w: ["تمّ", "افتتاح", "المستشفى", "الجديد"], x: ["افتتح", "الجديدة"], e: "تمّ افتتاح." },
        { t: "listen", say: "سيتمّ اتخاذ القرار في الشهر القادم.", w: ["سيتمّ", "اتخاذ", "القرار", "في", "الشهر", "القادم"], x: ["تمّ", "اتخذ"], e: "اتخاذ القرار = tomar la decisión." },
        { t: "mc", q: "«المحل مغلق» significa…", o: ["La tienda está cerrada", "La tienda cierra pronto", "Cerré la tienda"], e: "مغلق = cerrado (participio)." },
        { t: "read", p: "نتيجة لارتفاع أسعار الطاقة، تفكر شركات كثيرة في تطبيق أسبوع عمل من أربعة أيام. وقد أظهرت التجارب الأولى أن الإنتاجية لا تنخفض بالضرورة.", q: "¿Qué mostraron los experimentos?", o: ["Que la productividad no baja necesariamente", "Que la productividad siempre sube", "Que la energía es más barata"], e: "لا تنخفض بالضرورة." }
      ] },
    { id: "ar-b2-2", lv: "B2", t: "Conectores formales y condicional",
      tip: "<p>Formales: <b>إلا أنّ</b> (sin embargo), <b>بالرغم من</b> (a pesar de), <b>بسبب</b> (por causa de), <b>نظرا لـ</b> (dado que), <b>لذا</b> (por ello).</p><p>Condicional: <b>إذا</b> (real) + pasado; <b>لو</b> (irreal) … <b>لـ</b>: لو درستَ لنجحتَ.</p><p><b>كلّما … كلّما</b> = cuanto más… más.</p>",
      ex: [
        { t: "gap", s: "___ المطر، استمرت المباراة.", o: ["بالرغم من", "لأنّ", "إذا"], e: "بالرغم من + sustantivo." },
        { t: "gap", s: "أُلغيت الرحلة ___ الضباب.", o: ["بسبب", "رغم", "لذا"], e: "بسبب = a causa de." },
        { t: "gap", s: "المشروع مهم، ___ تكلفته عالية.", o: ["إلا أنّ", "لأنّ", "إذا"], e: "إلا أنّ = sin embargo." },
        { t: "gap", s: "___ درستَ جيدا لنجحتَ في الامتحان.", o: ["لو", "إذا", "لأنّ"], e: "Hipótesis irreal → لو … لـ." },
        { t: "gap", s: "___ تدربتَ أكثر، تحسنت لغتك أكثر.", o: ["كلّما", "لو", "بسبب"], e: "كلّما = cuanto más." },
        { t: "mc", q: "«نظرا لارتفاع الأسعار» significa…", o: ["Dado el aumento de los precios", "A pesar de la subida de precios", "Para subir los precios"], e: "نظرا لـ = dado." },
        { t: "build", es: "Si tienes tiempo, visítanos.", w: ["إذا", "كان", "عندك", "وقت،", "زرنا"], x: ["لو", "لـ"], e: "إذا = condición real." },
        { t: "listen", say: "لا يمكن إنكار أن وسائل التواصل الاجتماعي غيّرت سلوكنا.", w: ["لا", "يمكن", "إنكار", "أن", "وسائل", "التواصل", "الاجتماعي", "غيّرت", "سلوكنا"], x: ["يجب", "تغير"], e: "لا يمكن إنكار = no se puede negar." },
        { t: "mc", q: "Sinónimo de «لذلك»:", o: ["لذا", "لكنّ", "رغم"], e: "لذا = por ello." },
        { t: "read", p: "بالرغم من أن الدراسة في الخارج لها فوائد كثيرة، إلا أنه لا يجوز التقليل من أعبائها المالية. غير أن المنح الدراسية يمكن أن تخففها بشكل كبير.", q: "¿Qué pueden hacer las becas?", o: ["Aliviar mucho la carga económica", "Eliminar las ventajas", "Sustituir los estudios"], e: "تخففها بشكل كبير." }
      ] },
    { id: "ar-b2-3", lv: "B2", t: "Prensa, discurso indirecto y cartas",
      tip: "<p>Prensa: <b>صرّح</b> (declaró), <b>أفاد</b> (informó), <b>وفقا لـ</b> (según), <b>حاليا</b> (actualmente).</p><p>Estilo indirecto: <b>قال إنّ</b> + sustantivo: قال إنّه متعب. Preguntas: <b>سأل إذا كان</b>… / <b>هل</b>.</p><p>Cartas: <b>السيد المحترم</b>, <b>وتفضلوا بقبول فائق الاحترام</b>.</p>",
      ex: [
        { t: "gap", s: "قال الوزير ___ الوضع تحت السيطرة.", o: ["إنّ", "أن", "لن"], e: "Tras قال → إنّ." },
        { t: "gap", s: "سألني ___ كنتُ أعرف عنوانه.", o: ["إذا", "إنّ", "لن"], e: "Pregunta indirecta → إذا." },
        { t: "gap", s: "___ للمتحدث باسم الشركة، تتم دراسة كل الخيارات.", o: ["وفقا", "بسبب", "رغم"], e: "وفقا لـ = según." },
        { t: "gap", s: "قالت إنها ___ غدا.", o: ["ستتصل", "اتصلت أمس", "لم تتصل"], e: "Futuro conservado." },
        { t: "mc", q: "«وتفضلوا بقبول فائق الاحترام» se usa…", o: ["Para cerrar una carta formal", "Para saludar a un amigo", "Para pedir perdón"], e: "Fórmula de despedida formal." },
        { t: "mc", q: "«صرّح المدير بأن…» significa…", o: ["El director declaró que…", "El director preguntó si…", "El director negó que…"], e: "صرّح = declaró." },
        { t: "build", es: "Me preguntó si vendría.", w: ["سألني", "إذا", "كنتُ", "سآتي"], x: ["إنّ", "أن"], e: "سألني إذا…" },
        { t: "listen", say: "أفادت البلدية بأنه من المتوقع حدوث ازدحام كبير في نهاية الأسبوع.", w: ["أفادت", "البلدية", "بأنه", "من", "المتوقع", "حدوث", "ازدحام", "كبير", "في", "نهاية", "الأسبوع"], x: ["قالت", "صغير"], e: "من المتوقع = se prevé." },
        { t: "mc", q: "«حاليا» significa…", o: ["Actualmente", "Antes", "Pronto"], e: "حاليا = en la actualidad." },
        { t: "read", p: "عزيزي العميل، نود إعلامكم بأنه تم شحن طلبكم. في حال عدم استلام الطرد خلال خمسة أيام عمل، يرجى التواصل مع خدمة العملاء.", q: "¿Qué debe hacer el cliente si el paquete no llega en cinco días?", o: ["Contactar con atención al cliente", "Hacer otro pedido", "Esperar otros cinco días"], e: "يرجى التواصل مع خدمة العملاء." }
      ] }
  ],
  test: {
    A1: [
      { t: "mc", q: "«ما اسمك؟» (mā smuk?) significa…", o: ["¿Cómo te llamas?", "¿Cómo estás?", "¿De dónde eres?"], e: "اسم = nombre." },
      { t: "mc", q: "«عندي أخ» significa…", o: ["Tengo un hermano", "Soy hermano", "Mi hermano está aquí"], e: "عندي = tengo." },
      { t: "mc", q: "¿Qué número es «٩»?", o: ["9", "6", "8"], e: "٩ = 9." },
      { t: "mc", q: "«أنا جوعان» (anā jawʿān) significa…", o: ["Tengo hambre", "Tengo sed", "Tengo sueño"], e: "عطشان = sediento." },
      { t: "lmc", say: "أسكن في عمّان وأعمل في بنك.", q: "¿Qué has oído?", o: ["Vive en Amán y trabaja en un banco", "Estudia en Amán", "Vive en El Cairo y trabaja en un banco"], e: "بنك = banco." }
    ],
    A2: [
      { t: "gap", s: "أمس ___ إلى البحر. = Ayer fuimos al mar.", o: ["ذهبنا", "نذهب", "ذهبتْ"], e: "-nā = nosotros." },
      { t: "gap", s: "القطار أسرع ___ السيارة.", o: ["من", "في", "إلى"], e: "Comparativo + من." },
      { t: "gap", s: "البنك ___ المدرسة. = El banco está enfrente de la escuela.", o: ["مقابل", "إلى", "من"], e: "مقابل." },
      { t: "gap", s: "___ أذهب إلى العمل أمس.", o: ["لم", "لن", "ليس"], e: "لم + presente." },
      { t: "lmc", say: "القطار إلى الإسكندرية يغادر من الرصيف رقم سبعة.", q: "¿De qué andén sale el tren?", o: ["Del 7", "Del 17", "Del 70"], e: "رقم سبعة." }
    ],
    B1: [
      { t: "gap", s: "أريد ___ أسافر إلى تونس.", o: ["أن", "أنّ", "لم"], e: "أريد أن." },
      { t: "gap", s: "البنت ___ تدرس معي من لبنان.", o: ["التي", "الذي", "الذين"], e: "التي." },
      { t: "gap", s: "___ أذهب غدا.", o: ["لن", "لم", "ما"], e: "لن = no (futuro)." },
      { t: "gap", s: "كان متعبا، ___ نام مبكرا.", o: ["لذلك", "لأنّ", "رغم"], e: "لذلك." },
      { t: "lmc", say: "رغم أن الفندق كان غاليا، لم تعجبنا الخدمة أبدا.", q: "¿Qué opinan del hotel?", o: ["Caro y con mal servicio", "Barato y con buen servicio", "Caro pero con buen servicio"], e: "لم تعجبنا الخدمة." }
    ],
    B2: [
      { t: "gap", s: "___ افتتاح المكتبة الجديدة أمس.", o: ["تمّ", "سوف", "لن"], e: "تمّ + masdar." },
      { t: "gap", s: "___ درستَ لنجحتَ.", o: ["لو", "إذا", "لأنّ"], e: "لو … لـ." },
      { t: "gap", s: "قال ___ الاجتماع تأجل.", o: ["إنّ", "أن", "إذا"], e: "قال إنّ." },
      { t: "gap", s: "___ الصعوبات، نجح المشروع.", o: ["بالرغم من", "بسبب", "لذا"], e: "بالرغم من." },
      { t: "lmc", say: "رغم أن الإجراء أثار جدلا، إلا أنه أدى إلى انخفاض واضح في عدد الحوادث.", q: "¿Qué se dice de la medida?", o: ["Fue polémica, pero redujo los accidentes", "Fue popular y no cambió nada", "Aumentó los accidentes"], e: "انخفاض في عدد الحوادث." }
    ]
  },
  exam: {
    A1: { time: 25, pass: 60, model: "Prueba de nivel A1 de MioLingo (no hay un examen oficial de árabe estándar alineado con el MCER): comprensión auditiva, lectura y gramática. Aprobado orientativo: 60 %.", parts: [
      { name: "الاستماع (audición)", items: [
        { t: "lmc", say: "يبدأ درس العربية يوم الاثنين الساعة التاسعة في القاعة رقم ستة.", q: "¿En qué aula es la clase?", o: ["En la 6", "En la 9", "En la 1"], e: "القاعة رقم ستة." },
        { t: "lmc", say: "أريد كوب شاي بالنعناع وقطعة كعك، من فضلك.", q: "¿Qué pide?", o: ["Un té con menta y un pastel", "Un café y un bocadillo", "Agua con limón"], e: "شاي بالنعناع." },
        { t: "lmc", say: "يا أمي، سأرجع إلى البيت الساعة الثامنة.", q: "¿A qué hora vuelve?", o: ["A las ocho", "A las siete", "A las once"], e: "الساعة الثامنة." }
      ] },
      { name: "القراءة (lectura)", items: [
        { tr: "marḥaban yā Salmā! yawm as-sabt ʿīd mīlādī. taʿālay ilā baytī as-sāʿa as-sābiʿa. aḥḍirī mūsīqā min faḍlik! Hind", t: "read", p: "مرحبا يا سلمى! يوم السبت عيد ميلادي. تعالي إلى بيتي الساعة السابعة. أحضري موسيقى من فضلك! هند", q: "¿Qué debe llevar Salma?", o: ["Música", "Un regalo", "Comida"], e: "أحضري موسيقى." },
        { tr: "mughlaq", t: "mc", q: "¿Qué significa el cartel?", s: "مغلق", o: ["Cerrado", "Abierto", "Salida"], e: "مغلق = cerrado; مفتوح = abierto." },
        { tr: "mamnūʿ at-tadkhīn", t: "mc", q: "¿Qué significa el cartel?", s: "ممنوع التدخين", o: ["Prohibido fumar", "Zona de fumadores", "Prohibido el paso"], e: "ممنوع = prohibido." }
      ] },
      { name: "القواعد (gramática)", items: [
        { t: "mc", q: "«نحن نسكن في دمشق» significa…", o: ["Vivimos en Damasco", "Vivo en Damasco", "Viven en Damasco"], e: "نحن = nosotros." },
        { tr: "hiya ___", t: "gap", s: "هي ___ (= ella es profesora)", o: ["معلمة", "معلم", "معلمون"], e: "Femenino: معلمة." },
        { t: "mc", q: "¿Cómo se dice «tu libro» (a un hombre)?", o: ["كتابك", "كتابي", "كتابه"], e: "-ك = tu." },
        { tr: "anā ___ al-qahwa.", t: "gap", s: "أنا ___ القهوة. = No bebo café.", o: ["لا أشرب", "ليس أشرب", "لم أشربُ"], e: "لا + presente." }
      ] }
    ] },
    A2: { time: 30, pass: 60, model: "Prueba de nivel A2 de MioLingo (árabe estándar moderno). Aprobado orientativo: 60 %.", parts: [
      { name: "الاستماع (audición)", items: [
        { t: "lmc", say: "انتباه من فضلكم، القطار المتجه إلى الإسكندرية سيتأخر عشرين دقيقة.", q: "¿Qué pasa con el tren?", o: ["Saldrá veinte minutos tarde", "Está cancelado", "Sale del andén 20"], e: "سيتأخر = se retrasará." },
        { t: "lmc", say: "مرحبا، هنا العيادة. تم إلغاء موعدك يوم الثلاثاء. هل يمكنك أن تأتي يوم الخميس الساعة العاشرة؟", q: "¿Qué le proponen?", o: ["Ir el jueves a las diez", "Ir el martes a las diez", "Llamar el jueves"], e: "يوم الخميس الساعة العاشرة." },
        { t: "lmc", say: "جربتُ القميص الأزرق لكنه كان صغيرا، لذلك اشتريتُ القميص الأسود.", q: "¿Qué camisa compró?", o: ["La negra", "La azul", "Ninguna"], e: "اشتريت القميص الأسود." }
      ] },
      { name: "القراءة (lectura)", items: [
        { tr: "nādī al-muḥādatha kulla yawm arbiʿāʾ as-sāʿa as-sādisa masāʾan fī maktabat al-madīna. ad-dukhūl majjānī, wa-lā ḥāja ilā t-tasjīl.", t: "read", p: "نادي المحادثة كل يوم أربعاء الساعة السادسة مساء في مكتبة المدينة. الدخول مجاني، ولا حاجة إلى التسجيل.", q: "¿Qué es cierto?", o: ["No hace falta inscribirse", "Hay que pagar", "Es los martes"], e: "لا حاجة إلى التسجيل." },
        { tr: "ʿazīzatī Rīm, shukran ʿalā d-daʿwa! lil-asaf lā astaṭīʿ yawm al-jumʿa li-annanī aʿmal. hal anti mutafarrigha yawm al-aḥad? Nūr", t: "read", p: "عزيزتي ريم، شكرا على الدعوة! للأسف لا أستطيع يوم الجمعة لأنني أعمل. هل أنتِ متفرغة يوم الأحد؟ نور", q: "¿Por qué no puede ir Nur el viernes?", o: ["Porque trabaja", "Porque está enferma", "Porque está de viaje"], e: "لأنني أعمل." },
        { t: "mc", q: "¿Qué significa «نفدت الكمية»?", o: ["Agotado", "En oferta", "Cerrado"], e: "نفد = agotarse." }
      ] },
      { name: "القواعد (gramática)", items: [
        { t: "gap", s: "في الأسبوع الماضي ___ جدتي.", o: ["زرتُ", "أزور", "سأزور"], e: "Pasado: زرتُ (zurtu)." },
        { t: "gap", s: "المطعم ___ السينما.", o: ["مقابل", "إلى", "من"], e: "مقابل = enfrente de." },
        { t: "gap", s: "هاتفي الجديد أغلى ___ القديم.", o: ["من", "في", "على"], e: "Comparativo + من." },
        { t: "gap", s: "أتعلم العربية ___ أريد أن أعمل في الأردن.", o: ["لأنني", "لذلك", "لكن"], e: "لأنّ + -ni: لأنني." }
      ] }
    ] },
    B1: { time: 35, pass: 60, model: "Prueba de nivel B1 de MioLingo (árabe estándar moderno). Aprobado orientativo: 60 %.", parts: [
      { name: "الاستماع (audición)", items: [
        { t: "lmc", say: "بسبب حادث سير، الطريق السريع مغلق في الاتجاهين. يرجى من السائقين استخدام الطريق البديل.", q: "¿Qué deben hacer los conductores?", o: ["Usar la ruta alternativa", "Esperar en la autopista", "Ir más despacio"], e: "الطريق البديل." },
        { t: "lmc", say: "في رأيي من الجيد أن تبدأ الدروس متأخرة، لأن الطلاب في الصباح يكونون أكثر نشاطا ويركزون بشكل أفضل.", q: "¿Por qué le parece bien?", o: ["Los alumnos se concentran mejor", "Los profesores trabajan menos", "Las clases son más cortas"], e: "يركزون بشكل أفضل." },
        { t: "lmc", say: "في البداية أردت أن أصبح طبيبا، لكن بعد تدريب في ورشة فهمت أنني أفضّل العمل بيدي.", q: "¿Qué descubrió?", o: ["Que prefiere el trabajo manual", "Que quiere ser médico", "Que no le gustan las prácticas"], e: "أفضّل العمل بيدي." }
      ] },
      { name: "القراءة (lectura)", items: [
        { t: "read", pts: 2, p: "يتخلى عدد متزايد من الشباب في المدن الكبرى عن امتلاك سيارة خاصة، ويفضلون الدراجات أو وسائل النقل العام. أما في القرى، فما زالت السيارة ضرورية لمعظم الناس.", q: "¿Qué pasa en los pueblos?", o: ["El coche sigue siendo necesario", "Se usa más la bici", "Los jóvenes prefieren el transporte público"], e: "ما زالت السيارة ضرورية." },
        { t: "read", pts: 2, p: "السادة المحترمون، في ١٢ مايو اشتريت من متجركم الإلكتروني آلة قهوة لا تعمل للأسف. أرجو إعادة المبلغ أو إرسال آلة جديدة.", q: "¿Qué pide la persona?", o: ["Que le devuelvan el dinero o le envíen otra", "Que reparen la máquina", "Un descuento"], e: "إعادة المبلغ أو إرسال آلة جديدة." }
      ] },
      { name: "القواعد (gramática)", items: [
        { t: "cloze", title: "رسالة إلى صديقة", text: "عزيزتي هدى، أنا سعيدة جدا [1] ستزورينا في الصيف! لا أعرف بعد [2] كنت سأحصل على إجازة في يوليو. [3] أعرف سأكتب لك فورا. البيت [4] اشتريناه العام الماضي كبير ويكفي الجميع. إلى اللقاء!",
          g: [{ o: ["لأنكِ", "لكنكِ", "إذا"], e: "سعيدة لأنكِ = contenta porque tú…" }, { o: ["إذا", "إنّ", "لن"], e: "Pregunta indirecta → إذا." }, { o: ["عندما", "لأنّ", "لكن"], e: "عندما = cuando." }, { o: ["الذي", "التي", "الذين"], e: "البيت (masc.) → الذي." }] }
      ] }
    ] },
    B2: { time: 45, pass: 60, model: "Prueba de nivel B2 de MioLingo (árabe estándar moderno, registro de prensa). Aprobado orientativo: 60 %.", parts: [
      { name: "الاستماع (audición)", items: [
        { t: "lmc", say: "تظهر الدراسات أن العمل عن بعد لا يقلل الإنتاجية أبدا، بل المشكلة أن الحدود بين العمل ووقت الفراغ أصبحت غير واضحة.", q: "¿Cuál es el problema según el audio?", o: ["Se difumina el límite entre trabajo y ocio", "Baja la productividad", "Se trabaja menos"], e: "غير واضحة = poco clara." },
        { t: "lmc", say: "لم أتوقع أبدا أن أصبح متطوعة، لكن منذ أن بدأت المساعدة في بنك الطعام أشعر أنني أقوم بشيء مفيد.", q: "¿Qué siente la persona?", o: ["Que hace algo útil", "Que pierde el tiempo", "Que le pagan poco"], e: "بشيء مفيد." },
        { t: "lmc", say: "قررت البلدية عدم هدم محطة الكهرباء القديمة، بل تحويلها إلى مركز ثقافي.", q: "¿Qué ha decidido el ayuntamiento?", o: ["Convertir la central en un centro cultural", "Derribar la central", "Construir otra central"], e: "عدم هدم … بل تحويلها." }
      ] },
      { name: "القراءة (lectura)", items: [
        { t: "read", pts: 2, p: "لفترة طويلة اعتُبر البلاستيك مادة سحرية: رخيص وخفيف ويمكن تشكيله بلا حدود تقريبا. أما اليوم فتسود الشكوك، إذ عُثر على جزيئات البلاستيك الدقيقة في مياه الشرب والطعام وحتى في دم الإنسان.", q: "¿Qué ha cambiado?", o: ["Ahora predominan las dudas", "El plástico es más caro", "Ya no hay microplásticos"], e: "تسود الشكوك." },
        { t: "read", pts: 2, p: "رغم أن متاجر كثيرة توقفت عن تقديم الأكياس البلاستيكية، إلا أن الخبراء يشكون في أن ذلك كافٍ. فالحل في رأيهم هو تقليل التغليف بشكل عام وتوسيع أنظمة إعادة العبوات.", q: "¿Cuál es la solución según los expertos?", o: ["Reducir envases y ampliar la devolución de envases", "Prohibir solo las bolsas", "Reciclar más"], e: "تقليل التغليف وتوسيع أنظمة إعادة العبوات." }
      ] },
      { name: "القواعد (gramática)", items: [
        { t: "cloze", title: "أسبوع العمل من أربعة أيام", text: "[1] حاليا تجربة أسبوع العمل من أربعة أيام في عدة شركات. [2] الشكوك الأولى، يقول كثير من الموظفين إنهم أكثر رضا. [3] ارتاح الموظفون أكثر، قلّت أخطاؤهم. [4] المنتقدين يرون أن هذا النموذج لا يناسب كل القطاعات.",
          g: [{ o: ["تتم", "تمّت سوف", "لن"], e: "تتم + masdar = pasiva de presente." }, { o: ["بالرغم من", "بسبب", "إذا"], e: "بالرغم من." }, { o: ["كلّما", "لو", "لذا"], e: "كلّما = cuanto más." }, { o: ["إلا أنّ", "لأنّ", "إذا"], e: "إلا أنّ = sin embargo." }] }
      ] }
    ] }
  }
};

/* MioLingo · Hindi para hispanohablantes (A1 → B2, MCER).
   No existe un examen internacional de hindi alineado con el MCER: las pruebas de nivel son de MioLingo,
   con un aprobado orientativo del 60 %, y se indican las certificaciones reales disponibles.
   En cada ejercicio la PRIMERA opción es la correcta; la app las baraja. */
window.ML = window.ML || { courses: {} };
ML.courses.hi = { id: "hi", name: "Hindi", native: "हिन्दी", voice: "hi-IN", dir: "ltr", color: "#f08a24",
    exams: { A1: "No hay un examen internacional estándar alineado con el MCER.", A2: "Opciones: cursos certificados de universidades y del Central Hindi Directorate (India).", B1: "Prueba oral ACTFL OPI (escala estadounidense) en algunos centros.", B2: "Certificados universitarios (p. ej., diplomas de hindi para extranjeros).", C1: "Diplomas avanzados de universidades indias." },
    links: [["ACTFL (pruebas de dominio)", "https://www.actfl.org/"]],
    rom: { "मैं": "ma͠i", "स्पेन": "Spen", "से": "se", "हूँ": "hū̃", "है": "hai", "मेरा": "merā", "में": "mẽ", "नमस्ते": "namaste", "ठीक": "ṭhīk", "आप": "āp", "नहीं": "nahī̃" , "मेरी": "merī", "मेरा": "merā", "माँ": "mā̃", "अध्यापिका": "adhyāpikā", "एक": "ek", "भाई": "bhāī", "बहन": "bahan", "मांस": "mā̃s", "खाता": "khātā", "खाती": "khātī", "क्या": "kyā", "कॉफ़ी": "kôfī", "पीते": "pīte", "पीता": "pītā", "चाय": "cāy", "मुझे": "mujhe", "चाहिए": "cāhie", "पानी": "pānī", "हैं": "ha͠i" },
    levels: ["A1", "A2", "B1", "B2"],
    grade: { max: 100, pct: true, pass: 60, src: "orientativo, en porcentaje: no hay un examen oficial de hindi alineado con el MCER" },
    units: [
    { id: "hi-a1-1", voc: [["मैं","ma͠i","yo"], ["हूँ","hū̃","soy, estoy"], ["है","hai","es, está"], ["मेरा नाम","merā nām","mi nombre"], ["स्पेन से","Spen se","de España"], ["आप","āp","usted"], ["कैसे","kaise","cómo"], ["ठीक","ṭhīk","bien"]],
      lv: "A1", t: "Saludos y presentarse",
      tip: "<p>El hindi se escribe en <b>devanagari</b>, de izquierda a derecha. Debajo de cada ficha verás la transcripción.</p><p>El verbo va <b>al final</b>: मैं स्पेन से हूँ (ma͠i Spen se hū̃) = «yo España de soy».</p><p><b>नमस्ते</b> (namaste) sirve para saludar y despedirse.</p>",
      ex: [
        { t: "pairs", p: [["नमस्ते (namaste)", "hola"], ["धन्यवाद (dhanyavād)", "gracias"], ["हाँ (hā̃)", "sí"], ["नहीं (nahī̃)", "no"], ["पानी (pānī)", "agua"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Pablo»?", o: ["मेरा नाम पाब्लो है। (merā nām Pāblo hai)", "मैं नाम पाब्लो है। (ma͠i nām Pāblo hai)", "मेरा पाब्लो नाम। (merā Pāblo nām)"], e: "मेरा नाम … है = mi nombre … es." },
        { t: "mc", q: "En hindi, el orden normal de la frase es…", o: ["Sujeto – objeto – verbo (verbo al final)", "Sujeto – verbo – objeto, como en español", "Verbo – sujeto – objeto"], e: "El verbo cierra la frase." },
        { t: "build", es: "Soy de España.", w: ["मैं", "स्पेन", "से", "हूँ"], x: ["है", "मेरा", "में"], e: "से (se) = de (procedencia); हूँ (hū̃) = soy." },
        { t: "mc", q: "«आप कैसे हैं?» (āp kaise ha͠i?) significa…", o: ["¿Cómo está usted?", "¿Dónde está usted?", "¿Quién es usted?"], e: "A una mujer: आप कैसी हैं? (kaisī)." },
        { t: "listen", say: "नमस्ते, मैं ठीक हूँ", w: ["नमस्ते", "मैं", "ठीक", "हूँ"], x: ["है", "आप", "नहीं"], e: "Hola, estoy bien." }
      ] },
    { id: "hi-a1-2", voc: [["मेरा","merā","mi (masculino)"], ["मेरी","merī","mi (femenino)"], ["मेरे","mere","mis; tengo (मेरे दो भाई हैं)"], ["एक","ek","uno, un"], ["दो","do","dos"], ["दस","das","diez"], ["सोलह","solah","dieciséis"], ["साल","sāl","años"], ["उसका","uskā","su (de él o de ella)"], ["वह","vah","él, ella; ese, esa"], ["डॉक्टर","ḍākṭar","médico/a"], ["छात्र","chātra","estudiante"], ["अध्यापिका","adhyāpikā","profesora"], ["बच्चे","bacce","hijos, niños"]],
      lv: "A1", t: "Familia, género y «tengo»",
      tip: "<p>Género: muchos masculinos acaban en <b>-ā</b> (लड़का laṛkā, chico) y femeninos en <b>-ī</b> (लड़की laṛkī, chica).</p><p>Posesivo concuerda con lo poseído: <b>मेरा</b> भाई (mi hermano), <b>मेरी</b> बहन (mi hermana), <b>मेरे</b> माता-पिता (mis padres).</p><p>«Tengo» (familia): <b>मेरा एक भाई है</b> (merā ek bhāī hai).</p>",
      ex: [
        { t: "pairs", p: [["पिता (pitā)", "padre"], ["माँ (mā̃)", "madre"], ["भाई (bhāī)", "hermano"], ["बहन (bahan)", "hermana"], ["बेटा (beṭā)", "hijo"]] },
        { t: "gap", s: "___ बहन डॉक्टर है। (… bahan ḍākṭar hai)", o: ["मेरी", "मेरा", "मेरे"], e: "बहन (fem.) → मेरी (merī)." },
        { t: "gap", s: "___ भाई छात्र है। (… bhāī chātra hai)", o: ["मेरा", "मेरी", "मेरे"], e: "भाई (masc.) → मेरा (merā)." },
        { t: "mc", q: "«मेरे दो भाई हैं» (mere do bhāī ha͠i) significa…", o: ["Tengo dos hermanos", "Mis hermanos no están", "Soy el hermano mayor"], e: "Literalmente «míos dos hermanos son»." },
        { t: "mc", q: "«आपकी उम्र क्या है?» (āpkī umr kyā hai?) significa…", o: ["¿Qué edad tiene usted?", "¿Cómo se llama usted?", "¿Dónde vive usted?"], e: "उम्र = edad." },
        { t: "gap", s: "वह लड़की ___ है। (vah laṛkī … hai) = Esa chica es alta.", o: ["लंबी", "लंबा", "लंबे"], e: "Adjetivo en -ā concuerda: femenino -ī." },
        { t: "build", es: "Mi madre es profesora.", w: ["मेरी", "माँ", "अध्यापिका", "है"], x: ["मेरा", "हूँ"], e: "merī mā̃ adhyāpikā hai." },
        { t: "listen", say: "मेरा एक भाई है।", w: ["मेरा", "एक", "भाई", "है"], x: ["मेरी", "बहन"], e: "merā ek bhāī hai = tengo un hermano." },
        { t: "mc", q: "«मेरे बच्चे नहीं हैं» (mere bacce nahī̃ ha͠i) significa…", o: ["No tengo hijos", "Mis hijos están aquí", "Tengo un hijo"], e: "नहीं = no." },
        { tr: "namaste! merā nām Priyā hai. ma͠i solah sāl kī hū̃. merā ek bhāī hai. uskā nām Rāhul hai. vah das sāl kā hai.", t: "read", p: "नमस्ते! मेरा नाम प्रिया है। मैं सोलह साल की हूँ। मेरा एक भाई है। उसका नाम राहुल है। वह दस साल का है।", q: "¿Cuántos años tiene Rahul?", o: ["10", "16", "6"], e: "वह दस साल का है." }
      ] },
    { id: "hi-a1-3", voc: [["रोज़","roz","cada día"], ["पीता","pītā","bebo (hombre)"], ["बोलती","boltī","habla (mujer)"], ["उठते","uṭhte","nos levantamos"], ["बजे","baje","en punto (hora)"], ["चाहिए","cāhie","se necesita (मुझे … चाहिए = quiero)"], ["मांस","mā̃s","carne"], ["खाता","khātā","como (hombre)"], ["दवाखाना","davākhānā","farmacia"], ["सोमवार","somvār","lunes"], ["शनिवार","shanivār","sábado"], ["रविवार","ravivār","domingo"], ["सुबह","subah","mañana (parte del día)"], ["रात","rāt","noche"], ["तक","tak","hasta"], ["बंद","band","cerrado"]],
      lv: "A1", t: "Rutina, presente y comida",
      tip: "<p>Presente habitual: raíz + <b>-tā / -tī / -te</b> + है/हूँ/हैं: मैं चाय पीता हूँ (hombre), मैं चाय पीती हूँ (mujer).</p><p>Horas: <b>कितने बजे हैं?</b> (kitne baje ha͠i?) – <b>आठ बजे हैं</b> (son las ocho).</p><p>Pedir: <b>मुझे … चाहिए</b> (mujhe … cāhie) = necesito / quiero.</p>",
      ex: [
        { t: "pairs", p: [["रोटी (roṭī)", "pan plano"], ["पानी (pānī)", "agua"], ["चाय (cāy)", "té"], ["कॉफ़ी (kôfī)", "café"], ["चावल (cāval)", "arroz"]] },
        { t: "gap", s: "मैं (hombre) रोज़ चाय ___ हूँ। (ma͠i roz cāy … hū̃)", o: ["पीता", "पीती", "पीते"], e: "Hombre → पीता (pītā)." },
        { t: "gap", s: "वह (mujer) हिंदी ___ है। (vah hindī … hai)", o: ["बोलती", "बोलता", "बोलते"], e: "Mujer → बोलती (boltī)." },
        { t: "gap", s: "हम सात बजे ___ हैं। (ham sāt baje … ha͠i) = Nos levantamos a las siete.", o: ["उठते", "उठता", "उठती"], e: "Plural → उठते (uṭhte)." },
        { t: "mc", q: "«मुझे पानी चाहिए» (mujhe pānī cāhie) significa…", o: ["Necesito / quiero agua", "Bebo agua", "No hay agua"], e: "मुझे … चाहिए = me hace falta…" },
        { t: "mc", q: "«साढ़े सात बजे» (sāṛhe sāt baje) es…", o: ["Las 7:30", "Las 7:15", "Las 6:30"], e: "साढ़े = y media." },
        { t: "build", es: "No como carne (hombre).", w: ["मैं", "मांस", "नहीं", "खाता"], x: ["खाती", "हूँ"], e: "Con नहीं se suele omitir हूँ." },
        { t: "listen", say: "क्या आप कॉफ़ी पीते हैं?", w: ["क्या", "आप", "कॉफ़ी", "पीते", "हैं"], x: ["पीता", "चाय"], e: "क्या al inicio = pregunta sí/no." },
        { t: "build", es: "Quiero té.", w: ["मुझे", "चाय", "चाहिए"], x: ["मैं", "पानी"], e: "mujhe cāy cāhie." },
        { tr: "davākhānā: somvār se shanivār – subah 9 baje se rāt 8 baje tak. ravivār – band.", t: "read", p: "दवाखाना: सोमवार से शनिवार – सुबह 9 बजे से रात 8 बजे तक। रविवार – बंद।", q: "¿Cuándo está cerrada la farmacia?", o: ["El domingo", "El sábado", "El lunes"], e: "रविवार – बंद (domingo cerrado)." }
      ] },
    { id: "hi-a2-1", lv: "A2", t: "Pasado y la partícula ने",
      tip: "<p>Pasado de verbos sin objeto: concuerda con el sujeto: मैं गया (fui, hombre), मैं गई (fui, mujer).</p><p>Verbos con objeto: el sujeto lleva <b>ने</b> y el verbo concuerda con el <b>objeto</b>: मैंने चाय पी (bebí té; चाय fem.), मैंने खाना खाया (comí; खाना masc.).</p>",
      ex: [
        { t: "gap", s: "कल मैं (hombre) बाज़ार ___ । (kal ma͠i bāzār …)", o: ["गया", "गई", "गए"], e: "Hombre → गया (gayā)." },
        { t: "gap", s: "कल वह (mujer) दिल्ली ___ । (kal vah dillī …)", o: ["गई", "गया", "गए"], e: "Mujer → गई (gaī)." },
        { t: "gap", s: "मैंने खाना ___ । (maĩne khānā …)", o: ["खाया", "खाई", "खाए"], e: "Con ने concuerda con खाना (masc.)." },
        { t: "gap", s: "उसने चाय ___ । (usne cāy …)", o: ["पी", "पिया", "पिए"], e: "चाय es femenino → पी (pī)." },
        { t: "mc", q: "«हमने एक फ़िल्म देखी» (hamne ek film dekhī) significa…", o: ["Vimos una película", "Vemos una película", "Veremos una película"], e: "फ़िल्म (fem.) → देखी." },
        { t: "mc", q: "¿Por qué «मैंने» y no «मैं» en «मैंने किताब पढ़ी»?", o: ["Porque el verbo tiene objeto y está en pasado", "Porque es femenino", "Porque es futuro"], e: "ने se usa con verbos transitivos en pasado." },
        { t: "build", es: "Ayer escribí una carta.", w: ["कल", "मैंने", "एक", "चिट्ठी", "लिखी"], x: ["मैं", "लिखा"], e: "चिट्ठी (fem.) → लिखी." },
        { t: "listen", say: "पिछले साल हम गोवा गए।", w: ["पिछले", "साल", "हम", "गोवा", "गए"], x: ["गया", "हमने"], e: "जाना no lleva ने." },
        { t: "mc", q: "«आपने क्या किया?» (āpne kyā kiyā?) significa…", o: ["¿Qué hizo usted?", "¿Qué hace usted?", "¿Qué hará usted?"], e: "करना → किया." },
        { tr: "priy Sīmā, chuṭṭiyā̃ bahut acchī thī̃! ham har din samudra me͠ taire aur bahut machlī khāī. sirf budhvār ko bārish huī. tumhārī, Anjali", t: "read", p: "प्रिय सीमा, छुट्टियाँ बहुत अच्छी थीं! हम हर दिन समुद्र में तैरे और बहुत मछली खाई। सिर्फ़ बुधवार को बारिश हुई। तुम्हारी, अंजलि", q: "¿Qué pasó el miércoles?", o: ["Llovió", "Nadaron", "Comieron pescado"], e: "बुधवार को बारिश हुई." }
      ] },
    { id: "hi-a2-2", lv: "A2", t: "Posposiciones y la ciudad",
      tip: "<p>El hindi usa <b>posposiciones</b> (detrás): घर <b>में</b> (en casa), मेज़ <b>पर</b> (sobre la mesa), दिल्ली <b>से</b> (desde Delhi), बैंक <b>के पास</b> (cerca del banco), स्टेशन <b>के सामने</b> (frente a la estación).</p><p>Direcciones: <b>दाएँ</b> (a la derecha), <b>बाएँ</b> (a la izquierda), <b>सीधे</b> (recto).</p>",
      ex: [
        { t: "gap", s: "किताब मेज़ ___ है। (kitāb mez … hai)", o: ["पर", "में", "से"], e: "पर = sobre." },
        { t: "gap", s: "मैं मुंबई ___ रहता हूँ। (ma͠i Mumbaī … rahtā hū̃)", o: ["में", "पर", "को"], e: "में = en." },
        { t: "gap", s: "दवाखाना बैंक ___ पास है। (davākhānā baĩk … pās hai)", o: ["के", "का", "की"], e: "के पास = cerca de." },
        { t: "mc", q: "«सीधे जाइए, फिर दाएँ मुड़िए» significa…", o: ["Siga recto y luego gire a la derecha", "Gire a la izquierda y siga recto", "Vuelva atrás"], e: "दाएँ = derecha." },
        { t: "mc", q: "«स्टेशन कहाँ है?» (sṭeśan kahā̃ hai?) significa…", o: ["¿Dónde está la estación?", "¿Cuándo sale el tren?", "¿Está lejos?"], e: "कहाँ = dónde." },
        { t: "gap", s: "मैं बस ___ दफ़्तर जाता हूँ। = Voy a la oficina en autobús.", o: ["से", "में को", "पर का"], e: "से = en / por medio de." },
        { t: "build", es: "El hotel está frente a la estación.", w: ["होटल", "स्टेशन", "के", "सामने", "है"], x: ["पर", "का"], e: "के सामने = enfrente de." },
        { t: "listen", say: "यहाँ से बाएँ मुड़िए।", w: ["यहाँ", "से", "बाएँ", "मुड़िए"], x: ["दाएँ", "में"], e: "Gire a la izquierda desde aquí." },
        { t: "mc", q: "«क्या यह यहाँ से दूर है?» significa…", o: ["¿Está lejos de aquí?", "¿Está cerca de aquí?", "¿Es aquí?"], e: "दूर = lejos; पास = cerca." },
        { tr: "sūcnā: 3 se 10 maī tak marammat ke kāraṇ bas nambar 5 Gāndhī Cauk par nahī̃ rukegī. kṛpayā pārk vāle sṭŏp kā istemāl kare͠.", t: "read", p: "सूचना: 3 से 10 मई तक मरम्मत के कारण बस नंबर 5 गांधी चौक पर नहीं रुकेगी। कृपया पार्क वाले स्टॉप का इस्तेमाल करें।", q: "¿Qué deben hacer los pasajeros?", o: ["Usar la parada del parque", "Coger el autobús 3", "Esperar hasta el 10 de mayo"], e: "पार्क वाले स्टॉप का इस्तेमाल करें." }
      ] },
    { id: "hi-a2-3", lv: "A2", t: "Gustos y comparar",
      tip: "<p>Gustar: <b>मुझे … पसंद है</b> (mujhe … pasand hai): मुझे चाय पसंद है.</p><p>Comparar: A, B <b>से</b> + adjetivo: ट्रेन बस <b>से</b> तेज़ है (el tren es más rápido que el autobús). «Más»: <b>ज़्यादा</b>.</p><p>Superlativo: <b>सबसे</b> + adjetivo: सबसे बड़ा (el más grande).</p>",
      ex: [
        { t: "gap", s: "मुझे भारतीय खाना ___ है। (mujhe bhāratīya khānā … hai)", o: ["पसंद", "चाहता", "खाता"], e: "मुझे … पसंद है = me gusta." },
        { t: "gap", s: "ट्रेन बस ___ तेज़ है। (ṭren bas … tez hai)", o: ["से", "में", "को"], e: "Comparativo: B + से." },
        { t: "gap", s: "दिल्ली भारत का ___ बड़ा शहर है? (Dillī Bhārat kā … baṛā śahar hai?)", o: ["सबसे", "से", "ज़्यादा से"], e: "सबसे = el más." },
        { t: "mc", q: "«मेरा भाई मुझसे बड़ा है» significa…", o: ["Mi hermano es mayor que yo", "Mi hermano es como yo", "Soy mayor que mi hermano"], e: "मुझसे = que yo." },
        { t: "gap", s: "मुझे कॉफ़ी से ___ चाय पसंद है।", o: ["ज़्यादा", "सबसे", "कम से"], e: "Me gusta más el té que el café." },
        { t: "mc", q: "«मुझे गाना पसंद नहीं है» significa…", o: ["No me gusta cantar", "Me gusta cantar", "Quiero cantar"], e: "पसंद नहीं = no gusta." },
        { t: "build", es: "Este piso es más barato que aquel.", w: ["यह", "फ़्लैट", "उससे", "सस्ता", "है"], x: ["सबसे", "महँगा"], e: "उससे = que aquel." },
        { t: "listen", say: "मुझे पहाड़ों से ज़्यादा समुद्र पसंद है।", w: ["मुझे", "पहाड़ों", "से", "ज़्यादा", "समुद्र", "पसंद", "है"], x: ["सबसे", "नहीं"], e: "Prefiero el mar a la montaña." },
        { t: "mc", q: "«सबसे अच्छा» significa…", o: ["El mejor", "Mejor que", "Bastante bien"], e: "सबसे + adjetivo." },
        { tr: "flaiṭ A: 50 varg mīṭar, 20,000 rupaye mahīnā, shahar ke bīc me͠. flaiṭ B: 70 varg mīṭar, 17,000 rupaye mahīnā, shahar se 20 minaṭ dūr.", t: "read", p: "फ़्लैट A: 50 वर्ग मीटर, 20,000 रुपये महीना, शहर के बीच में। फ़्लैट B: 70 वर्ग मीटर, 17,000 रुपये महीना, शहर से 20 मिनट दूर।", q: "¿Qué es cierto?", o: ["El B es más grande y más barato", "El A es más grande", "El B está en el centro"], e: "B: 70 m², 17 000 rupias." }
      ] },
    { id: "hi-b1-1", lv: "B1", t: "Futuro, subjuntivo y deber",
      tip: "<p>Futuro: <b>-ūgā / -ūgī</b>: मैं जाऊँगा (iré, hombre), मैं जाऊँगी (mujer), वह जाएगा.</p><p>Subjuntivo (deseos, «que»): <b>मैं चाहता हूँ कि तुम आओ</b> (quiero que vengas).</p><p>Obligación: <b>मुझे जाना है / जाना पड़ेगा / जाना चाहिए</b> (tengo que / tendré que / debería ir).</p>",
      ex: [
        { t: "gap", s: "अगले साल मैं (hombre) भारत ___ । (agle sāl ma͠i Bhārat …)", o: ["जाऊँगा", "जाऊँगी", "गया"], e: "Futuro masculino: जाऊँगा." },
        { t: "gap", s: "कल वह (mujer) आपको फ़ोन ___ ।", o: ["करेगी", "करेगा", "की"], e: "Futuro femenino: करेगी." },
        { t: "gap", s: "मैं चाहता हूँ ___ तुम मेरे साथ आओ।", o: ["कि", "से", "तो"], e: "चाहना कि + subjuntivo." },
        { t: "gap", s: "आपको डॉक्टर के पास जाना ___ ।", o: ["चाहिए", "चाहता", "पसंद"], e: "-ना चाहिए = debería." },
        { t: "gap", s: "अगर बारिश होगी, ___ हम घर पर रहेंगे।", o: ["तो", "कि", "से"], e: "अगर … तो … = si … entonces …" },
        { t: "mc", q: "«मुझे कल काम करना पड़ेगा» significa…", o: ["Tendré que trabajar mañana", "Me gusta trabajar", "Trabajé ayer"], e: "-ना पड़ेगा = tendré que (obligación externa)." },
        { t: "build", es: "Creo que tiene razón.", w: ["मुझे", "लगता", "है", "कि", "वह", "सही", "है"], x: ["मैं", "से"], e: "मुझे लगता है कि = me parece que." },
        { t: "listen", say: "पढ़ाई ख़त्म करने के बाद मैं विदेश में नौकरी ढूँढूँगा।", w: ["पढ़ाई", "ख़त्म", "करने", "के", "बाद", "मैं", "विदेश", "में", "नौकरी", "ढूँढूँगा"], x: ["पहले", "ढूँढा"], e: "के बाद = después de." },
        { t: "mc", q: "«अगर मेरे पास समय होता, तो मैं ज़्यादा घूमता» significa…", o: ["Si tuviera tiempo, viajaría más", "Tengo tiempo y viajo", "No viajé por falta de tiempo"], e: "Hipótesis irreal: होता … घूमता." },
        { t: "read", p: "एक सर्वे के अनुसार दस में से सात कर्मचारी हफ़्ते में कम से कम दो दिन घर से काम करना चाहते हैं। लेकिन कई कंपनियाँ अब भी दफ़्तर में काम को पसंद करती हैं।", q: "¿Qué prefieren muchas empresas?", o: ["El trabajo en la oficina", "El teletrabajo total", "Dos días libres"], e: "दफ़्तर में काम को पसंद करती हैं." }
      ] },
    { id: "hi-b1-2", lv: "B1", t: "Relativas y verbos compuestos",
      tip: "<p>Relativas correlativas: <b>जो … वह</b>: <b>जो</b> लड़का वहाँ खड़ा है, <b>वह</b> मेरा भाई है. Lugar: <b>जहाँ … वहाँ</b>.</p><p>Verbos compuestos: raíz + <b>लेना / देना / जाना</b> dan matiz de acción completa: खा <b>लिया</b> (ya comí), बता <b>दिया</b> (lo dije).</p>",
      ex: [
        { t: "gap", s: "___ किताब मैंने पढ़ी, वह बहुत अच्छी थी।", o: ["जो", "वह", "कौन"], e: "Relativo: जो … वह." },
        { t: "gap", s: "जो लड़की वहाँ बैठी है, ___ मेरी बहन है।", o: ["वह", "जो", "कि"], e: "Correlativo: वह." },
        { t: "gap", s: "___ मैं रहता हूँ, वहाँ बहुत शांति है।", o: ["जहाँ", "जब", "जो"], e: "Lugar: जहाँ … वहाँ." },
        { t: "gap", s: "मैंने खाना खा ___ है।", o: ["लिया", "दिया", "गया"], e: "खा लेना = comer (para uno mismo, acción completa)." },
        { t: "gap", s: "मैंने उसे सब कुछ बता ___ ।", o: ["दिया", "लिया", "गया"], e: "बता देना = decir (a otro)." },
        { t: "mc", q: "«वह सो गया» significa…", o: ["Se quedó dormido", "Va a dormir", "Durmió mal"], e: "सो जाना = dormirse." },
        { t: "build", es: "La ciudad donde vivo es pequeña.", w: ["जिस", "शहर", "में", "मैं", "रहता", "हूँ,", "वह", "छोटा", "है"], x: ["जो", "बड़ा"], e: "जिस (forma oblicua de जो) + में." },
        { t: "listen", say: "जब मैं घर पहुँचा, तब सब सो चुके थे।", w: ["जब", "मैं", "घर", "पहुँचा,", "तब", "सब", "सो", "चुके", "थे"], x: ["जो", "गया"], e: "चुकना = ya haber hecho." },
        { t: "mc", q: "«मैं यह काम कर चुका हूँ» significa…", o: ["Ya he terminado este trabajo", "Voy a hacer este trabajo", "No puedo hacer este trabajo"], e: "-चुका = ya." },
        { t: "read", p: "जो संग्रहालय 1902 में खुला था, वह मरम्मत के कारण मार्च तक बंद रहेगा। संग्रहालय की लाइब्रेरी की किताबें रेलवे स्टेशन के पास वाली शाखा में लौटाई जा सकती हैं।", q: "¿Dónde se pueden devolver los libros?", o: ["En la sucursal junto a la estación", "En el museo", "No se pueden devolver hasta marzo"], e: "स्टेशन के पास वाली शाखा में." }
      ] },
    { id: "hi-b1-3", lv: "B1", t: "Opinar y conectores",
      tip: "<p>Opinar: <b>मेरे विचार से</b> / <b>मेरी राय में</b> (en mi opinión), <b>मुझे लगता है कि</b>.</p><p>Conectores: <b>क्योंकि</b> (porque), <b>इसलिए</b> (por eso), <b>लेकिन</b> (pero), <b>हालाँकि</b> (aunque), <b>एक तरफ़ … दूसरी तरफ़</b>.</p>",
      ex: [
        { t: "gap", s: "मेरी ___ में यह अच्छा विचार है।", o: ["राय", "विचार से", "लगता"], e: "मेरी राय में = en mi opinión." },
        { t: "gap", s: "बारिश हो रही थी, ___ हम घर पर रहे।", o: ["इसलिए", "क्योंकि", "हालाँकि"], e: "इसलिए = por eso." },
        { t: "gap", s: "वह नहीं आया ___ वह बीमार था।", o: ["क्योंकि", "इसलिए", "लेकिन"], e: "क्योंकि = porque." },
        { t: "gap", s: "___ वह थका हुआ था, फिर भी काम करता रहा।", o: ["हालाँकि", "क्योंकि", "इसलिए"], e: "हालाँकि … फिर भी = aunque … aun así." },
        { t: "mc", q: "«मैं आपसे सहमत हूँ» significa…", o: ["Estoy de acuerdo con usted", "No estoy de acuerdo", "Le entiendo"], e: "सहमत = de acuerdo." },
        { t: "mc", q: "«एक तरफ़… दूसरी तरफ़…» sirve para…", o: ["Presentar dos puntos de vista", "Dar una orden", "Contar un recuerdo"], e: "= por un lado… por otro…" },
        { t: "build", es: "No estoy de acuerdo con usted.", w: ["मैं", "आपसे", "सहमत", "नहीं", "हूँ"], x: ["है", "से"], e: "सहमत नहीं हूँ." },
        { t: "listen", say: "एक तरफ़ यह आरामदायक है, दूसरी तरफ़ महँगा है।", w: ["एक", "तरफ़", "यह", "आरामदायक", "है,", "दूसरी", "तरफ़", "महँगा", "है"], x: ["सस्ता", "पहली"], e: "आरामदायक = cómodo." },
        { t: "mc", q: "«फिर भी» significa…", o: ["Aun así", "Por eso", "Además"], e: "फिर भी = sin embargo / aun así." },
        { t: "read", p: "कई शहर इस बात पर चर्चा कर रहे हैं कि क्या शहर के बीच में गाड़ियों पर रोक लगानी चाहिए। समर्थक कहते हैं कि हवा साफ़ होगी, जबकि विरोधी मानते हैं कि दुकानों के ग्राहक कम हो जाएँगे।", q: "¿Qué temen los opositores?", o: ["Que las tiendas pierdan clientes", "Que el aire empeore", "Que haya más coches"], e: "ग्राहक कम हो जाएँगे." }
      ] },
    { id: "hi-b2-1", lv: "B2", t: "Pasiva y registro formal",
      tip: "<p>Pasiva: participio + <b>जाना</b>: यह पुल 1950 में बनाया <b>गया</b> (este puente fue construido). Con agente: … <b>द्वारा</b>.</p><p>Hindi formal (sánscrito): <b>प्रयोग</b> (uso), <b>सूचना</b> (aviso), <b>आवश्यक</b> (necesario), <b>कृपया</b> (por favor).</p>",
      ex: [
        { t: "gap", s: "यह पुल 1950 में बनाया ___ ।", o: ["गया", "दिया", "लिया"], e: "Pasiva: participio + गया." },
        { t: "gap", s: "परिणाम अगले हफ़्ते घोषित किए ___ ।", o: ["जाएँगे", "जाएगा", "गए थे कल"], e: "Futuro pasivo plural: किए जाएँगे." },
        { t: "gap", s: "यह किताब प्रेमचंद ___ लिखी गई थी।", o: ["द्वारा", "से में", "को"], e: "Agente formal: द्वारा." },
        { t: "mc", q: "«यहाँ धूम्रपान वर्जित है» significa…", o: ["Aquí está prohibido fumar", "Aquí se puede fumar", "Zona de fumadores"], e: "वर्जित = prohibido (formal)." },
        { t: "gap", s: "___ अपना टिकट साथ रखें।", o: ["कृपया", "क्योंकि", "इसलिए"], e: "कृपया = por favor (formal)." },
        { t: "mc", q: "«बैठक स्थगित कर दी गई» significa…", o: ["La reunión fue aplazada", "La reunión empezó", "La reunión fue larga"], e: "स्थगित = aplazada." },
        { t: "build", es: "La carta fue enviada ayer.", w: ["पत्र", "कल", "भेजा", "गया"], x: ["भेजी", "दिया"], e: "पत्र (masc.) → भेजा गया." },
        { t: "listen", say: "इस विषय पर अगले महीने निर्णय लिया जाएगा।", w: ["इस", "विषय", "पर", "अगले", "महीने", "निर्णय", "लिया", "जाएगा"], x: ["गया", "दिया"], e: "निर्णय लेना = tomar una decisión." },
        { t: "mc", q: "«आवश्यक» significa…", o: ["Necesario", "Prohibido", "Opcional"], e: "Sinónimo coloquial: ज़रूरी." },
        { t: "read", p: "ऊर्जा की बढ़ती कीमतों के कारण कई कंपनियाँ चार दिन के कार्य-सप्ताह पर विचार कर रही हैं। शुरुआती प्रयोगों से पता चला है कि इससे उत्पादकता ज़रूरी नहीं कि घटे।", q: "¿Qué mostraron los experimentos?", o: ["Que la productividad no baja necesariamente", "Que la productividad siempre sube", "Que la energía es más barata"], e: "ज़रूरी नहीं कि घटे." }
      ] },
    { id: "hi-b2-2", lv: "B2", t: "Hipótesis y conectores avanzados",
      tip: "<p>Hipótesis pasada: <b>अगर मुझे पता होता, तो मैं आता</b> (si lo hubiera sabido, habría venido).</p><p>Conectores: <b>के बावजूद</b> (a pesar de), <b>के कारण</b> (a causa de), <b>की वजह से</b>, <b>जितना … उतना</b> (cuanto más… más).</p>",
      ex: [
        { t: "gap", s: "बारिश ___ बावजूद मैच जारी रहा।", o: ["के", "का", "की"], e: "के बावजूद = a pesar de." },
        { t: "gap", s: "कोहरे ___ कारण उड़ान रद्द हो गई।", o: ["के", "की", "का"], e: "के कारण = a causa de." },
        { t: "gap", s: "अगर मुझे पता होता, तो मैं ज़रूर ___ ।", o: ["आता", "आऊँगा", "आया हूँ"], e: "Hipótesis irreal: आता." },
        { t: "gap", s: "आप ___ ज़्यादा अभ्यास करेंगे, उतना बेहतर बोलेंगे।", o: ["जितना", "उतना", "सबसे"], e: "जितना … उतना = cuanto más… más." },
        { t: "gap", s: "योजना अच्छी है; ___, ख़र्च बहुत ज़्यादा है।", o: ["फिर भी", "इसलिए", "क्योंकि"], e: "फिर भी = sin embargo." },
        { t: "mc", q: "«तुम्हारी मदद की वजह से मैं पास हो गया» significa…", o: ["Gracias a tu ayuda aprobé", "A pesar de tu ayuda suspendí", "Necesito tu ayuda"], e: "की वजह से = a causa de / gracias a." },
        { t: "build", es: "A pesar del frío, salimos.", w: ["ठंड", "के", "बावजूद", "हम", "बाहर", "गए"], x: ["कारण", "का"], e: "के बावजूद." },
        { t: "listen", say: "इस बात से इनकार नहीं किया जा सकता कि सोशल मीडिया ने हमारा व्यवहार बदल दिया है।", w: ["इस", "बात", "से", "इनकार", "नहीं", "किया", "जा", "सकता", "कि", "सोशल", "मीडिया", "ने", "हमारा", "व्यवहार", "बदल", "दिया", "है"], x: ["सकती", "लिया"], e: "No se puede negar que…" },
        { t: "mc", q: "«न केवल … बल्कि …» significa…", o: ["No solo … sino también …", "Ni … ni …", "O … o …"], e: "न केवल … बल्कि भी." },
        { t: "read", p: "हालाँकि विदेश में पढ़ाई के कई फ़ायदे हैं, फिर भी इसके आर्थिक बोझ को नज़रअंदाज़ नहीं किया जा सकता। फिर भी छात्रवृत्तियाँ इस बोझ को काफ़ी कम कर सकती हैं।", q: "¿Qué pueden hacer las becas?", o: ["Reducir mucho la carga económica", "Eliminar las ventajas", "Sustituir los estudios"], e: "काफ़ी कम कर सकती हैं." }
      ] },
    { id: "hi-b2-3", lv: "B2", t: "Noticias y estilo indirecto",
      tip: "<p>Estilo indirecto con <b>कि</b>; en hindi suele mantenerse el tiempo original: उसने कहा <b>कि</b> वह थका हुआ है.</p><p>Noticias: <b>के अनुसार</b> (según), <b>बताया</b> (informó), <b>फ़िलहाल</b> (por ahora), <b>उम्मीद है</b> (se espera).</p><p>Cartas: <b>महोदय/महोदया</b>, <b>भवदीय</b> (atentamente).</p>",
      ex: [
        { t: "gap", s: "मंत्री ने कहा ___ स्थिति नियंत्रण में है।", o: ["कि", "तो", "जो"], e: "कहना कि." },
        { t: "gap", s: "उसने पूछा ___ मैं उसका पता जानता हूँ।", o: ["कि क्या", "तो", "जो"], e: "Pregunta indirecta: कि क्या." },
        { t: "gap", s: "कंपनी के प्रवक्ता ___ अनुसार सभी विकल्पों पर विचार हो रहा है।", o: ["के", "का", "की"], e: "के अनुसार = según." },
        { t: "gap", s: "उसने कहा कि वह कल फ़ोन ___ ।", o: ["करेगी", "की थी कल", "करती थी"], e: "Futuro conservado." },
        { t: "mc", q: "«भवदीय» se usa…", o: ["Para cerrar una carta formal", "Para saludar a un amigo", "Para pedir perdón"], e: "= Atentamente." },
        { t: "mc", q: "«फ़िलहाल» significa…", o: ["Por ahora / actualmente", "Antes", "Pronto"], e: "फ़िलहाल = de momento." },
        { t: "build", es: "Me preguntó si vendría.", w: ["उसने", "पूछा", "कि", "क्या", "मैं", "आऊँगा"], x: ["जो", "आया"], e: "कि क्या मैं आऊँगा." },
        { t: "listen", say: "नगर निगम ने बताया कि सप्ताहांत में भारी ट्रैफ़िक की उम्मीद है।", w: ["नगर", "निगम", "ने", "बताया", "कि", "सप्ताहांत", "में", "भारी", "ट्रैफ़िक", "की", "उम्मीद", "है"], x: ["कहा", "का"], e: "उम्मीद है = se espera." },
        { t: "mc", q: "«महोदया» se usa para dirigirse a…", o: ["Una señora (formal)", "Un amigo", "Un niño"], e: "महोदय = señor; महोदया = señora." },
        { t: "read", p: "प्रिय ग्राहक, आपका ऑर्डर भेज दिया गया है। यदि आपको पाँच कार्य-दिवसों में पैकेट नहीं मिलता है, तो कृपया हमारी ग्राहक सेवा से संपर्क करें।", q: "¿Qué debe hacer el cliente si no llega en cinco días?", o: ["Contactar con atención al cliente", "Hacer otro pedido", "Esperar otros cinco días"], e: "ग्राहक सेवा से संपर्क करें." }
      ] }
  ],
  test: {
    A1: [
      { t: "mc", q: "«आपका नाम क्या है?» (āpkā nām kyā hai?) significa…", o: ["¿Cómo se llama usted?", "¿Cómo está usted?", "¿De dónde es usted?"], e: "नाम = nombre." },
      { t: "gap", s: "मैं स्पेन से ___ । (ma͠i Spen se …)", o: ["हूँ", "है", "हैं"], e: "मैं … हूँ." },
      { tr: "___ bahan ḍākṭar hai.", t: "gap", s: "___ बहन डॉक्टर है।", o: ["मेरी", "मेरा", "मेरे"], e: "बहन (fem.) → मेरी." },
      { t: "mc", q: "«मुझे भूख लगी है» (mujhe bhūkh lagī hai) significa…", o: ["Tengo hambre", "Tengo sed", "Tengo sueño"], e: "भूख = hambre; प्यास = sed." },
      { t: "lmc", say: "मैं जयपुर में रहता हूँ और बैंक में काम करता हूँ।", q: "¿Qué has oído?", o: ["Vive en Jaipur y trabaja en un banco", "Estudia en Jaipur", "Vive en Delhi y trabaja en un banco"], e: "बैंक में काम करता हूँ." }
    ],
    A2: [
      { t: "gap", s: "कल हम समुद्र तट ___ ।", o: ["गए", "गया", "गई"], e: "Plural → गए." },
      { t: "gap", s: "मैंने चाय ___ ।", o: ["पी", "पिया", "पीता"], e: "चाय (fem.) → पी." },
      { t: "gap", s: "ट्रेन बस ___ तेज़ है।", o: ["से", "में", "पर"], e: "से." },
      { t: "gap", s: "किताब मेज़ ___ है।", o: ["पर", "से", "को"], e: "पर." },
      { t: "lmc", say: "आगरा जाने वाली ट्रेन प्लेटफ़ॉर्म नंबर सात से जाएगी।", q: "¿De qué andén sale el tren?", o: ["Del 7", "Del 17", "Del 70"], e: "प्लेटफ़ॉर्म नंबर सात." }
    ],
    B1: [
      { t: "gap", s: "अगले हफ़्ते मैं (hombre) दिल्ली ___ ।", o: ["जाऊँगा", "जाऊँगी", "गया"], e: "Futuro masc." },
      { t: "gap", s: "मैं चाहता हूँ ___ तुम आओ।", o: ["कि", "तो", "से"], e: "कि." },
      { t: "gap", s: "___ लड़का वहाँ खड़ा है, वह मेरा भाई है।", o: ["जो", "वह", "कौन"], e: "जो … वह." },
      { t: "gap", s: "वह नहीं आया ___ वह बीमार था।", o: ["क्योंकि", "इसलिए", "तो"], e: "क्योंकि." },
      { t: "lmc", say: "हालाँकि होटल महँगा था, फिर भी सेवा बिल्कुल अच्छी नहीं थी।", q: "¿Qué opinan del hotel?", o: ["Caro y con mal servicio", "Barato y con buen servicio", "Caro pero con buen servicio"], e: "सेवा अच्छी नहीं थी." }
    ],
    B2: [
      { t: "gap", s: "यह इमारत पिछली सदी में बनाई ___ ।", o: ["गई", "गया", "दी"], e: "इमारत (fem.) → बनाई गई." },
      { t: "gap", s: "अगर मुझे पता होता, तो मैं ___ ।", o: ["आता", "आऊँगा", "आया हूँ"], e: "Hipótesis irreal." },
      { t: "gap", s: "मुश्किलों के ___ परियोजना पूरी हुई।", o: ["बावजूद", "कारण से कि", "इसलिए"], e: "के बावजूद." },
      { t: "gap", s: "उसने पूछा कि ___ मैं आऊँगा।", o: ["क्या", "जो", "तो"], e: "कि क्या." },
      { t: "lmc", say: "हालाँकि इस फ़ैसले पर विवाद हुआ, फिर भी इससे दुर्घटनाएँ काफ़ी कम हो गईं।", q: "¿Qué se dice de la decisión?", o: ["Fue polémica, pero redujo los accidentes", "Fue popular y no cambió nada", "Aumentó los accidentes"], e: "दुर्घटनाएँ कम हो गईं." }
    ]
  },
  exam: {
    A1: { time: 25, pass: 60, model: "Prueba de nivel A1 de MioLingo (no hay un examen internacional de hindi alineado con el MCER): audición, lectura y gramática. Aprobado orientativo: 60 %.", parts: [
      { name: "सुनना (audición)", items: [
        { t: "lmc", say: "हिंदी की कक्षा सोमवार को नौ बजे कमरा नंबर छह में शुरू होगी।", q: "¿En qué aula es la clase?", o: ["En la 6", "En la 9", "En la 1"], e: "कमरा नंबर छह." },
        { t: "lmc", say: "एक कप चाय और दो समोसे, कृपया।", q: "¿Qué pide?", o: ["Un té y dos samosas", "Un café y un bocadillo", "Agua y arroz"], e: "चाय और दो समोसे." },
        { t: "lmc", say: "माँ, मैं आठ बजे घर आऊँगी।", q: "¿A qué hora llega?", o: ["A las ocho", "A las siete", "A las once"], e: "आठ बजे." }
      ] },
      { name: "पढ़ना (lectura)", items: [
        { tr: "namaste Rīnā! shanivār ko merā janmdin hai. shām sāt baje mere ghar āo. kṛpayā sangīt lekar ānā! Amit", t: "read", p: "नमस्ते रीना! शनिवार को मेरा जन्मदिन है। शाम सात बजे मेरे घर आओ। कृपया संगीत लेकर आना! अमित", q: "¿Qué debe llevar Rina?", o: ["Música", "Un regalo", "Comida"], e: "संगीत लेकर आना." },
        { tr: "band", t: "mc", q: "¿Qué significa el cartel?", s: "बंद", o: ["Cerrado", "Abierto", "Salida"], e: "बंद = cerrado; खुला = abierto." },
        { tr: "dhūmrapān nishedh", t: "mc", q: "¿Qué significa el cartel?", s: "धूम्रपान निषेध", o: ["Prohibido fumar", "Zona de fumadores", "Prohibido el paso"], e: "निषेध = prohibición." }
      ] },
      { name: "व्याकरण (gramática)", items: [
        { tr: "ham Dillī me͠ ___ ha͠i.", t: "gap", s: "हम दिल्ली में ___ हैं।", o: ["रहते", "रहता", "रहती हूँ"], e: "Plural → रहते." },
        { tr: "uskā ek bhāī ___.", t: "gap", s: "उसका एक भाई ___ ।", o: ["है", "हूँ", "हैं"], e: "Singular → है." },
        { tr: "___ mā̃ adhyāpikā hai.", t: "gap", s: "___ माँ अध्यापिका है।", o: ["मेरी", "मेरा", "मेरे"], e: "माँ (fem.) → मेरी." },
        { tr: "ma͠i kôfī nahī̃ ___.", t: "gap", s: "मैं (hombre) कॉफ़ी नहीं ___ ।", o: ["पीता", "पीती", "पीते"], e: "Hombre → पीता." }
      ] }
    ] },
    A2: { time: 30, pass: 60, model: "Prueba de nivel A2 de MioLingo. Aprobado orientativo: 60 %.", parts: [
      { name: "सुनना (audición)", items: [
        { t: "lmc", say: "यात्रीगण कृपया ध्यान दें, जयपुर जाने वाली ट्रेन बीस मिनट देर से चलेगी।", q: "¿Qué pasa con el tren?", o: ["Saldrá veinte minutos tarde", "Está cancelado", "Sale del andén 20"], e: "देर से = con retraso." },
        { t: "lmc", say: "नमस्ते, मैं क्लिनिक से बोल रही हूँ। मंगलवार की आपकी अपॉइंटमेंट रद्द हो गई है। क्या आप गुरुवार को दस बजे आ सकते हैं?", q: "¿Qué le proponen?", o: ["Ir el jueves a las diez", "Ir el martes a las diez", "Llamar el jueves"], e: "गुरुवार को दस बजे." },
        { t: "lmc", say: "मैंने नीली कमीज़ पहनकर देखी, लेकिन वह छोटी थी, इसलिए मैंने काली कमीज़ ख़रीदी।", q: "¿Qué camisa compró?", o: ["La negra", "La azul", "Ninguna"], e: "काली कमीज़ ख़रीदी." }
      ] },
      { name: "पढ़ना (lectura)", items: [
        { tr: "hindī bātcīt klab har budhvār shām chah baje pustakālay me͠. pravesh muft hai. rajisṭreshan kī zarūrat nahī̃ hai.", t: "read", p: "हिंदी बातचीत क्लब हर बुधवार शाम छह बजे पुस्तकालय में। प्रवेश मुफ़्त है। रजिस्ट्रेशन की ज़रूरत नहीं है।", q: "¿Qué es cierto?", o: ["No hace falta inscribirse", "Hay que pagar", "Es los martes"], e: "रजिस्ट्रेशन की ज़रूरत नहीं है." },
        { tr: "priy Nehā, nimantraṇ ke lie dhanyavād! shukravār ko ma͠i nahī̃ ā saktī kyõki mujhe kām karnā hai. kyā tum ravivār ko khālī ho? Pūjā", t: "read", p: "प्रिय नेहा, निमंत्रण के लिए धन्यवाद! शुक्रवार को मैं नहीं आ सकती क्योंकि मुझे काम करना है। क्या तुम रविवार को ख़ाली हो? पूजा", q: "¿Por qué no puede ir Puja el viernes?", o: ["Porque tiene que trabajar", "Porque está enferma", "Porque está de viaje"], e: "मुझे काम करना है." },
        { t: "mc", q: "¿Qué significa «स्टॉक ख़त्म»?", o: ["Agotado", "En oferta", "Cerrado"], e: "ख़त्म = terminado." }
      ] },
      { name: "व्याकरण (gramática)", items: [
        { t: "gap", s: "पिछले हफ़्ते मैंने अपनी दादी से ___ की।", o: ["मुलाक़ात", "मिला", "मिलता"], e: "मुलाक़ात करना = visitar / reunirse." },
        { t: "gap", s: "रेस्टोरेंट सिनेमा ___ सामने है।", o: ["के", "का", "की"], e: "के सामने." },
        { t: "gap", s: "मेरा नया फ़ोन पुराने ___ महँगा है।", o: ["से", "में", "को"], e: "Comparativo con से." },
        { t: "gap", s: "मैं हिंदी सीखता हूँ ___ मैं भारत में काम करना चाहता हूँ।", o: ["क्योंकि", "इसलिए", "लेकिन"], e: "क्योंकि = porque." }
      ] }
    ] },
    B1: { time: 35, pass: 60, model: "Prueba de nivel B1 de MioLingo. Aprobado orientativo: 60 %.", parts: [
      { name: "सुनना (audición)", items: [
        { t: "lmc", say: "एक दुर्घटना के कारण राजमार्ग दोनों तरफ़ से बंद है। ड्राइवरों से अनुरोध है कि वे दूसरे रास्ते का इस्तेमाल करें।", q: "¿Qué deben hacer los conductores?", o: ["Usar otra ruta", "Esperar en la carretera", "Ir más despacio"], e: "दूसरे रास्ते का इस्तेमाल करें." },
        { t: "lmc", say: "मेरे विचार से स्कूल देर से शुरू होना अच्छा है, क्योंकि सुबह बच्चे ज़्यादा तरोताज़ा होते हैं और बेहतर ध्यान लगाते हैं।", q: "¿Por qué le parece bien?", o: ["Los niños se concentran mejor", "Los profesores trabajan menos", "Las clases son más cortas"], e: "बेहतर ध्यान लगाते हैं." },
        { t: "lmc", say: "पहले मैं डॉक्टर बनना चाहता था, लेकिन एक वर्कशॉप में इंटर्नशिप के बाद मुझे समझ आया कि मुझे हाथ से काम करना ज़्यादा पसंद है।", q: "¿Qué descubrió?", o: ["Que prefiere el trabajo manual", "Que quiere ser médico", "Que no le gustan las prácticas"], e: "हाथ से काम करना पसंद है." }
      ] },
      { name: "पढ़ना (lectura)", items: [
        { t: "read", pts: 2, p: "बड़े शहरों में अब ज़्यादा से ज़्यादा युवा अपनी गाड़ी नहीं ख़रीदते। वे मेट्रो, बस या साइकिल को पसंद करते हैं। लेकिन गाँवों में ज़्यादातर लोगों के लिए गाड़ी अब भी ज़रूरी है।", q: "¿Qué pasa en los pueblos?", o: ["El coche sigue siendo necesario", "Se usa más el metro", "Los jóvenes prefieren la bici"], e: "गाड़ी अब भी ज़रूरी है." },
        { t: "read", pts: 2, p: "महोदय, मैंने 12 मई को आपकी वेबसाइट से एक कॉफ़ी मशीन ख़रीदी थी, जो दुर्भाग्य से काम नहीं करती। कृपया मेरे पैसे वापस करें या नई मशीन भेजें।", q: "¿Qué pide la persona?", o: ["Que le devuelvan el dinero o le envíen otra", "Que reparen la máquina", "Un descuento"], e: "पैसे वापस करें या नई मशीन भेजें." }
      ] },
      { name: "व्याकरण (gramática)", items: [
        { t: "cloze", title: "दोस्त को ईमेल", text: "प्रिय सुमन, मुझे बहुत ख़ुशी है [1] तुम गर्मियों में हमसे मिलने आओगी! मुझे अभी नहीं पता [2] मुझे जुलाई में छुट्टी मिलेगी या नहीं। [3] मुझे पता चलेगा, मैं तुम्हें तुरंत लिखूँगी। [4] घर हमने पिछले साल ख़रीदा, वह सबके लिए काफ़ी बड़ा है।",
          g: [{ o: ["कि", "तो", "जो"], e: "ख़ुशी है कि…" }, { o: ["कि", "जो", "तो"], e: "पता नहीं कि … या नहीं." }, { o: ["जैसे ही", "क्योंकि", "हालाँकि"], e: "जैसे ही = en cuanto." }, { o: ["जो", "वह", "कि"], e: "Relativo: जो … वह." }] }
      ] }
    ] },
    B2: { time: 45, pass: 60, model: "Prueba de nivel B2 de MioLingo (hindi formal y de prensa). Aprobado orientativo: 60 %.", parts: [
      { name: "सुनना (audición)", items: [
        { t: "lmc", say: "अध्ययनों से पता चलता है कि घर से काम करने से उत्पादकता बिल्कुल कम नहीं होती। असली समस्या यह है कि काम और आराम के बीच की सीमा धुँधली होती जा रही है।", q: "¿Cuál es el problema según el audio?", o: ["Se difumina el límite entre trabajo y descanso", "Baja la productividad", "Se trabaja menos"], e: "सीमा धुँधली होती जा रही है." },
        { t: "lmc", say: "मैंने कभी नहीं सोचा था कि मैं स्वयंसेविका बनूँगी, लेकिन जब से मैं फ़ूड बैंक में मदद कर रही हूँ, मुझे लगता है कि मैं कुछ सार्थक कर रही हूँ।", q: "¿Qué siente la persona?", o: ["Que hace algo con sentido", "Que pierde el tiempo", "Que le pagan poco"], e: "कुछ सार्थक." },
        { t: "lmc", say: "नगर निगम ने पुराने बिजलीघर को गिराने के बजाय उसे सांस्कृतिक केंद्र में बदलने का फ़ैसला किया है।", q: "¿Qué ha decidido el ayuntamiento?", o: ["Convertir la central en un centro cultural", "Derribar la central", "Construir otra central"], e: "गिराने के बजाय … बदलने का फ़ैसला." }
      ] },
      { name: "पढ़ना (lectura)", items: [
        { t: "read", pts: 2, p: "लंबे समय तक प्लास्टिक को एक चमत्कारी पदार्थ माना गया: सस्ता, हल्का और लगभग किसी भी आकार में ढलने वाला। लेकिन आज चिंताएँ बढ़ गई हैं। माइक्रोप्लास्टिक पीने के पानी, भोजन और यहाँ तक कि इंसानी ख़ून में भी पाया गया है।", q: "¿Qué ha cambiado?", o: ["Ahora hay más preocupación", "El plástico es más caro", "Ya no hay microplásticos"], e: "चिंताएँ बढ़ गई हैं." },
        { t: "read", pts: 2, p: "हालाँकि कई सुपरमार्केट ने प्लास्टिक की थैलियाँ देना बंद कर दिया है, विशेषज्ञों को संदेह है कि यह काफ़ी है। उनके अनुसार असली समाधान पैकेजिंग को कुल मिलाकर कम करना और दोबारा इस्तेमाल होने वाले डिब्बों को बढ़ावा देना है।", q: "¿Cuál es la solución según los expertos?", o: ["Reducir envases y promover los reutilizables", "Prohibir solo las bolsas", "Reciclar más"], e: "पैकेजिंग कम करना, दोबारा इस्तेमाल." }
      ] },
      { name: "व्याकरण (gramática)", items: [
        { t: "cloze", title: "चार दिन का कार्य-सप्ताह", text: "फ़िलहाल कई कंपनियों में चार दिन के कार्य-सप्ताह का प्रयोग किया [1] रहा है। शुरुआती संदेह [2] बावजूद कई कर्मचारी ज़्यादा संतुष्ट हैं। कर्मचारी [3] ज़्यादा आराम करते हैं, उतनी कम ग़लतियाँ करते हैं। [4], आलोचकों का मानना है कि यह मॉडल हर क्षेत्र के लिए सही नहीं है।",
          g: [{ o: ["जा", "गया", "दिया"], e: "Pasiva continua: किया जा रहा है." }, { o: ["के", "का", "की"], e: "के बावजूद." }, { o: ["जितना", "उतना", "सबसे"], e: "जितना … उतनी." }, { o: ["फिर भी", "क्योंकि", "इसलिए"], e: "फिर भी = sin embargo." }] }
      ] }
    ] }
  }
};

/* MioLingo · Ruso para hispanohablantes (A1 → B2, MCER).
   Formato del sistema estatal ТРКИ / TORFL (ТЭУ, ТБУ, ТРКИ-1, ТРКИ-2).
   Aprobado oficial: 66 % en cada subtest (se admite un subtest con el 60 %).
   En cada ejercicio la PRIMERA opción es la correcta; la app las baraja. */
window.ML = window.ML || { courses: {} };
ML.courses.ru = { id: "ru", name: "Ruso", native: "Русский", voice: "ru-RU", dir: "ltr", color: "#c2410c",
    exams: { A1: "ТЭУ · TORFL Elemental", A2: "ТБУ · TORFL Básico", B1: "ТРКИ-1 (TORFL-1)", B2: "ТРКИ-2 (TORFL-2)", C1: "ТРКИ-3 (TORFL-3)" },
    links: [["Sistema TORFL / ТРКИ (información)", "https://en.wikipedia.org/wiki/Test_of_Russian_as_a_Foreign_Language"]],
    rom: { "Меня": "menya", "зовут": "zovut", "Пабло": "Pablo", "Я": "ya", "имя": "imya", "как": "kak", "Очень": "ochen'", "приятно": "priyatno", "спасибо": "spasibo", "привет": "privet", "да": "da", "Моя": "moya", "Мой": "moy", "мой": "moy", "моя": "moya", "мама": "mama", "папа": "papa", "врач": "vrach", "есть": "yest'", "У": "u", "меня": "menya", "сестра": "sestra", "Утром": "utrom", "я": "ya", "пью": "p'yu", "пьёт": "p'yot", "кофе": "kofe", "чай": "chay", "Сколько": "skol'ko", "стоит": "stoit", "Как": "kak", "Это": "eto", "ем": "yem", "ест": "yest", "суп": "sup", "хлеб": "khleb" },
    levels: ["A1", "A2", "B1", "B2"],
    grade: { max: 100, pct: true, pass: 66, src: "ТРКИ / TORFL, en porcentaje" },
    units: [
    { id: "ru-a1-1", voc: [["Меня зовут","menyá zovút","me llamo"], ["Здравствуйте","zdrávstvuyte","hola (formal)"], ["Как дела?","kak delá","¿qué tal?"], ["студент","studyént","estudiante"], ["из Испании","iz Ispánii","de España"], ["Очень приятно","óchen' priyátno","encantado/a"]],
      lv: "A1", t: "Saludos y presentarse",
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
      ] },
    { id: "ru-a1-2", voc: [["Это","éto","esto es, este es"], ["мой","moy","mi (masculino)"], ["моя","moyá","mi (femenino)"], ["моё","moyó","mi (neutro)"], ["У меня есть","u menyá yest'","tengo"], ["Мне","mne","a mí (Мне 16 лет = tengo 16 años)"], ["Ему","yemú","a él (Ему 10 лет = él tiene 10 años)"], ["лет","lyet","años (de edad)"], ["двадцать","dvádtsat'","veinte"], ["врач","vrach","médico/a"], ["окно","oknó","ventana"]],
      lv: "A1", t: "Familia, género y «tengo»",
      tip: "<p>Género por la terminación: <b>-consonante</b> masculino (брат), <b>-а/-я</b> femenino (мама), <b>-о/-е</b> neutro (окно).</p><p>Posesivos: <b>мой</b> брат, <b>моя</b> мама, <b>моё</b> окно, <b>мои</b> родители.</p><p>«Tengo» = <b>У меня есть</b>… (u menya yest') = «junto a mí hay…».</p>",
      ex: [
        { t: "pairs", p: [["мама (mama)", "mamá"], ["папа (papa)", "papá"], ["брат (brat)", "hermano"], ["сестра (sestra)", "hermana"], ["дети (deti)", "hijos / niños"]] },
        { t: "gap", s: "Это ___ сестра. (Eto … sestra)", o: ["моя", "мой", "моё"], e: "сестра es femenino → моя (moya)." },
        { t: "gap", s: "Это ___ брат. (Eto … brat)", o: ["мой", "моя", "мои"], e: "брат es masculino → мой (moy)." },
        { t: "mc", q: "¿Cómo se dice «Tengo un hermano»?", o: ["У меня есть брат. (U menya yest' brat)", "Я имею брат. (Ya imeyu brat)", "Мой есть брат. (Moy yest' brat)"], e: "Posesión: у меня есть…" },
        { t: "gap", s: "У тебя ___ сестра? (U tebya … sestra?)", o: ["есть", "это", "мой"], e: "¿Tienes…? = У тебя есть…?" },
        { t: "mc", q: "«Мне двадцать лет» (Mne dvadtsat' let) significa…", o: ["Tengo veinte años", "Tengo dos hermanos", "Son las ocho"], e: "La edad va en dativo: мне (a mí) … лет." },
        { t: "build", es: "Mi madre es médica.", w: ["Моя", "мама", "врач"], x: ["Мой", "есть"], e: "Sin verbo «ser» en presente: Моя мама врач." },
        { t: "listen", say: "У меня есть сестра.", w: ["У", "меня", "есть", "сестра"], x: ["Я", "моя"], e: "u menya yest' sestra." },
        { t: "build", es: "Este es mi padre.", w: ["Это", "мой", "папа"], x: ["моя", "есть"], e: "Это мой папа (eto moy papa)." },
        { tr: "Privyét! Menyá zovút Ólya. Mne 16 (shestnádtsat') lyet. U menyá yest' brat Iván. Yemú 10 (dyésyat') lyet.", t: "read", p: "Привет! Меня зовут Оля. Мне 16 лет. У меня есть брат Иван. Ему 10 лет.", q: "¿Cuántos años tiene Iván?", o: ["10", "16", "6"], e: "Ему 10 лет = él tiene 10 años." }
      ] },
    { id: "ru-a1-3", voc: [["говорю","govoryú","hablo"], ["читаешь","chitáyesh'","lees"], ["живём","zhivyóm","vivimos"], ["ем","yem","como (de comer)"], ["мясо","myáso","carne"], ["Утром","útrom","por la mañana"], ["пью","p'yu","bebo"], ["Сколько стоит","skól'ko stóit","¿cuánto cuesta?"], ["Аптека","aptyéka","farmacia"], ["Понедельник","ponedyél'nik","lunes"], ["пятница","pyátnitsa","viernes"], ["Суббота","subbóta","sábado"], ["Воскресенье","voskresyén'ye","domingo"], ["выходной","vyjodnóy","día libre, cerrado"]],
      lv: "A1", t: "Rutina, verbos y comida",
      tip: "<p>Conjugación 1 (читать): я чита<b>ю</b>, ты чита<b>ешь</b>, он чита<b>ет</b>, мы чита<b>ем</b>, вы чита<b>ете</b>, они чита<b>ют</b>.</p><p>Conjugación 2 (говорить): я говор<b>ю</b>, ты говор<b>ишь</b>, он говор<b>ит</b>…</p><p>Horas: <b>Сколько времени?</b> – <b>Три часа</b>. <b>В</b> + hora: в семь часов (a las siete).</p>",
      ex: [
        { t: "pairs", p: [["хлеб (khleb)", "pan"], ["вода (voda)", "agua"], ["чай (chay)", "té"], ["кофе (kofe)", "café"], ["суп (sup)", "sopa"]] },
        { t: "gap", s: "Я ___ по-русски. (Ya … po-russki)", o: ["говорю", "говорит", "говоришь"], e: "я говорю (govoryu)." },
        { t: "gap", s: "Ты ___ книгу? (Ty … knigu?)", o: ["читаешь", "читаю", "читает"], e: "ты читаешь (chitayesh')." },
        { t: "gap", s: "Мы ___ в Москве. (My … v Moskve)", o: ["живём", "живёт", "живут"], e: "жить: мы живём (zhivyom)." },
        { t: "mc", q: "«Я встаю в семь часов» significa…", o: ["Me levanto a las siete", "Me acuesto a las siete", "Trabajo siete horas"], e: "вставать (vstavat') = levantarse." },
        { t: "gap", s: "Я не ___ мясо. (Ya ne … myaso)", o: ["ем", "ест", "едим"], e: "есть (comer) es irregular: я ем (yem)." },
        { t: "build", es: "Por la mañana bebo café.", w: ["Утром", "я", "пью", "кофе"], x: ["пьёт", "чай"], e: "утром (utrom) = por la mañana; пить: я пью." },
        { t: "listen", say: "Сколько стоит чай?", w: ["Сколько", "стоит", "чай"], x: ["Как", "кофе"], e: "Skol'ko stoit chay? = ¿Cuánto cuesta el té?" },
        { t: "build", es: "Yo como sopa.", w: ["Я", "ем", "суп"], x: ["ест", "хлеб"], e: "Я ем суп (ya yem sup)." },
        { tr: "Aptyéka. Ponedyél'nik – pyátnitsa: 8:00 – 20:00. Subbóta: 9:00 – 15:00. Voskresyén'ye: vyjodnóy.", t: "read", p: "Аптека. Понедельник – пятница: 8:00 – 20:00. Суббота: 9:00 – 15:00. Воскресенье: выходной.", q: "¿Cuándo está cerrada la farmacia?", o: ["El domingo", "El sábado", "El lunes"], e: "воскресенье (domingo): выходной (cerrado / día libre)." }
      ] },
    { id: "ru-a2-1", lv: "A2", t: "Pasado y aspecto verbal",
      tip: "<p>Pasado: raíz + <b>-л</b> (masc.), <b>-ла</b> (fem.), <b>-ло</b> (neutro), <b>-ли</b> (plural): он читал, она читала.</p><p><b>Aspecto</b>: imperfectivo = proceso o hábito (читать); perfectivo = acción acabada, con resultado (прочитать).</p><p>Вчера я <b>читал</b> книгу (estuve leyendo) / Я <b>прочитал</b> книгу (la terminé).</p>",
      ex: [
        { t: "gap", s: "Вчера Анна ___ в театр.", o: ["ходила", "ходил", "ходили"], e: "Анна (femenino) → ходила." },
        { t: "gap", s: "Они ___ дома весь вечер.", o: ["были", "был", "была"], e: "Plural → были." },
        { t: "gap", s: "Я уже ___ это письмо. Вот оно!", o: ["написал", "писал каждый день", "пишу"], e: "Resultado acabado → perfectivo: написал." },
        { t: "gap", s: "Раньше я часто ___ в бассейн.", o: ["ходил", "сходил", "пойду"], e: "Hábito en el pasado → imperfectivo." },
        { t: "mc", q: "«Я прочитала книгу» significa…", o: ["Terminé de leer el libro (mujer)", "Leía el libro (hombre)", "Leeré el libro"], e: "Perfectivo, femenino." },
        { t: "gap", s: "Где ты ___ летом?", o: ["был", "есть", "будешь был"], e: "быть en pasado: был." },
        { t: "build", es: "Ayer vimos una película.", w: ["Вчера", "мы", "смотрели", "фильм"], x: ["смотрел", "смотрим"], e: "мы → -ли." },
        { t: "listen", say: "Вчера я купила новое платье.", w: ["Вчера", "я", "купила", "новое", "платье"], x: ["купил", "новый"], e: "Mujer → купила; платье (neutro) → новое." },
        { t: "write", es: "Ayer estuve en casa (hombre).", ac: ["Вчера я был дома", "Я был дома вчера", "Вчера я был дома."], e: "был дома." },
        { tr: "Dorogáya Lyéna! Ótpusk byl otlíchnyy. My kázhdyy dyen' kupális' v mórye i yéli mnógo frúktov. Tól'ko v srédu shol dozhd'. Poká! Másha", t: "read", p: "Дорогая Лена! Отпуск был отличный. Мы каждый день купались в море и ели много фруктов. Только в среду шёл дождь. Пока! Маша", q: "¿Qué pasó el miércoles?", o: ["Llovió", "Fueron a la playa", "Comieron fruta"], e: "в среду шёл дождь = el miércoles llovió." }
      ] },
    { id: "ru-a2-2", lv: "A2", t: "Ciudad, transporte y casos",
      tip: "<p>¿Dónde? → <b>в / на</b> + prepositivo: в парк<b>е</b>, на работ<b>е</b>.</p><p>¿Adónde? → <b>в / на</b> + acusativo: в парк, на работ<b>у</b>.</p><p>Transporte: <b>на</b> автобус<b>е</b>, <b>на</b> метро. Verbos de movimiento: <b>идти</b> (a pie, ahora) / <b>ехать</b> (en vehículo, ahora).</p>",
      ex: [
        { t: "gap", s: "Я живу в ___.", o: ["Москве", "Москва", "Москву"], e: "¿Dónde? → prepositivo: в Москве." },
        { t: "gap", s: "Я еду в ___.", o: ["Москву", "Москве", "Москва"], e: "¿Adónde? → acusativo: в Москву." },
        { t: "gap", s: "Он работает на ___.", o: ["почте", "почта", "почту"], e: "на + prepositivo: на почте (en correos)." },
        { t: "gap", s: "Мы едем на работу на ___.", o: ["автобусе", "автобус", "автобуса"], e: "Medio de transporte: на автобусе." },
        { t: "gap", s: "Сейчас я ___ в магазин пешком.", o: ["иду", "еду", "хожу каждый"], e: "A pie y ahora → идти: я иду." },
        { t: "mc", q: "«Прямо, потом направо» significa…", o: ["Recto y luego a la derecha", "A la izquierda y luego recto", "Aquí al lado"], e: "прямо = recto; направо = a la derecha." },
        { t: "build", es: "La farmacia está al lado del banco.", w: ["Аптека", "рядом", "с", "банком"], x: ["банк", "в"], e: "рядом с + instrumental: с банком." },
        { t: "listen", say: "Как доехать до вокзала?", w: ["Как", "доехать", "до", "вокзала"], x: ["вокзал", "где"], e: "до + genitivo: до вокзала (hasta la estación)." },
        { t: "write", es: "Voy en metro (en vehículo).", ac: ["Я еду на метро", "Еду на метро"], e: "ехать на метро (метро no se declina)." },
        { tr: "Vnimániye! S 3 po 10 máya avtóbus nómer 5 ne ostanávlivayetsya na Tsentrál'noy plóshchadi. Pozhálusta, ispól'zuyte ostanóvku «Park».", t: "read", p: "Внимание! С 3 по 10 мая автобус номер 5 не останавливается на Центральной площади. Пожалуйста, используйте остановку «Парк».", q: "¿Qué deben hacer los pasajeros?", o: ["Usar la parada «Parque»", "Coger el autobús 3", "Esperar hasta el 10 de mayo"], e: "используйте остановку «Парк»." }
      ] },
    { id: "ru-a2-3", lv: "A2", t: "Gustos, comparar y genitivo",
      tip: "<p>Gustar: <b>Мне нравится</b> музыка / <b>Мне нравятся</b> фильмы (dativo + нравиться).</p><p>Comparativo: <b>-ее</b>: быстр<b>ее</b>; irregulares: <b>лучше</b>, <b>хуже</b>, <b>больше</b>. «Que» = <b>чем</b> o genitivo: Он старше <b>меня</b>.</p><p>Genitivo tras <b>нет</b>: У меня нет <b>времени</b>.</p>",
      ex: [
        { t: "gap", s: "Мне ___ этот город.", o: ["нравится", "нравятся", "нравлюсь"], e: "Sujeto singular → нравится." },
        { t: "gap", s: "Мне ___ русские песни.", o: ["нравятся", "нравится", "нравит"], e: "Plural → нравятся." },
        { t: "gap", s: "Поезд идёт быстрее, ___ автобус.", o: ["чем", "как", "что"], e: "Comparativo + чем." },
        { t: "gap", s: "У меня нет ___.", o: ["времени", "время", "временем"], e: "нет + genitivo: времени." },
        { t: "gap", s: "Этот ресторан ___, чем тот.", o: ["лучше", "хорошее", "более хороший чем"], e: "хороший → лучше." },
        { t: "mc", q: "«Он старше меня» significa…", o: ["Es mayor que yo", "Es más alto que yo", "Es como yo"], e: "старше = mayor; меня = genitivo." },
        { t: "build", es: "Esta casa es más barata que aquella.", w: ["Эта", "квартира", "дешевле,", "чем", "та"], x: ["как", "дешёвая"], e: "дешёвый → дешевле." },
        { t: "listen", say: "Я больше люблю чай, чем кофе.", w: ["Я", "больше", "люблю", "чай,", "чем", "кофе"], x: ["как", "лучше"], e: "больше люблю = prefiero." },
        { t: "write", es: "Me gusta Moscú.", ac: ["Мне нравится Москва"], e: "Мне нравится + nominativo." },
        { tr: "Kvartíra A: 40 m², 35 000 rublyéy v myésyats, tsentr. Kvartíra B: 55 m², 30 000 rublyéy v myésyats, 20 minút ot tséntra.", t: "read", p: "Квартира А: 40 м², 35 000 рублей в месяц, центр. Квартира Б: 55 м², 30 000 рублей в месяц, 20 минут от центра.", q: "¿Qué es cierto?", o: ["La B es más grande y más barata", "La A es más grande", "La B está en el centro"], e: "Б: 55 м² y 30 000 rublos." }
      ] },
    { id: "ru-b1-1", lv: "B1", t: "Futuro, condicional y subordinadas",
      tip: "<p>Futuro imperfectivo: <b>буду</b> + infinitivo (я буду читать). Perfectivo: se conjuga en presente con valor de futuro (я прочитаю).</p><p>Condicional: pasado + <b>бы</b>: Я бы <b>поехал</b>, если бы у меня <b>было</b> время.</p><p><b>что</b> (que), <b>чтобы</b> (para que / que + deseo), <b>если</b> (si), <b>когда</b> (cuando).</p>",
      ex: [
        { t: "gap", s: "Завтра я ___ работать весь день.", o: ["буду", "был", "будет"], e: "Futuro imperfectivo: буду + infinitivo." },
        { t: "gap", s: "Когда я ___ университет, я поеду в Россию.", o: ["окончу", "оканчивал", "оканчиваю каждый"], e: "Acción única futura → perfectivo: окончу." },
        { t: "gap", s: "Если бы у меня было время, я ___ тебе помог.", o: ["бы", "был", "буду"], e: "Condicional: я бы помог." },
        { t: "gap", s: "Я хочу, ___ ты пришёл.", o: ["чтобы", "что", "если"], e: "Deseo sobre otro → чтобы + pasado." },
        { t: "gap", s: "Он сказал, ___ придёт завтра.", o: ["что", "чтобы", "если бы"], e: "Discurso indirecto → что." },
        { t: "mc", q: "«Я бы хотел кофе» significa…", o: ["Quisiera un café", "Quería un café ayer", "Querré un café"], e: "хотел бы = quisiera (cortesía)." },
        { t: "build", es: "Si llueve, nos quedaremos en casa.", w: ["Если", "будет", "дождь,", "мы", "останемся", "дома"], x: ["бы", "был"], e: "Condición real en futuro: если будет…" },
        { t: "listen", say: "Я позвоню тебе, когда приеду домой.", w: ["Я", "позвоню", "тебе,", "когда", "приеду", "домой"], x: ["звоню", "дома"], e: "Futuro perfectivo en ambas partes." },
        { t: "write", es: "Mañana escribiré la carta (perfectivo).", ac: ["Завтра я напишу письмо", "Я напишу письмо завтра", "Завтра напишу письмо"], e: "написать → я напишу." },
        { t: "read", p: "По данным опроса, семь из десяти россиян хотели бы работать из дома хотя бы два дня в неделю. Однако многие компании по-прежнему предпочитают работу в офисе.", q: "¿Qué prefieren muchas empresas?", o: ["El trabajo en la oficina", "El teletrabajo total", "Dos días libres"], e: "предпочитают работу в офисе." }
      ] },
    { id: "ru-b1-2", lv: "B1", t: "Verbos de movimiento con prefijos",
      tip: "<p>Prefijos: <b>при-</b> (llegar), <b>у-</b> (irse), <b>в-</b> (entrar), <b>вы-</b> (salir), <b>пере-</b> (cruzar), <b>за-</b> (pasarse por).</p><p>Он <b>пришёл</b> домой. Она <b>ушла</b> на работу. Я <b>зайду</b> к тебе вечером.</p><p>Unidireccional (идти, ехать) / multidireccional (ходить, ездить).</p>",
      ex: [
        { t: "gap", s: "Папа уже ___ домой.", o: ["пришёл", "ушёл из", "вошёл в"], e: "Llegar → прийти: пришёл." },
        { t: "gap", s: "Её нет: она ___ на работу.", o: ["ушла", "пришла", "зашла в"], e: "Irse → уйти: ушла." },
        { t: "gap", s: "Осторожно ___ улицу!", o: ["переходите", "приходите", "уходите"], e: "Cruzar → переходить." },
        { t: "gap", s: "Я ___ к тебе после работы.", o: ["зайду", "уйду", "выйду"], e: "Pasarse por → зайти." },
        { t: "gap", s: "Каждое лето мы ___ на море.", o: ["ездим", "едем", "поедем сейчас"], e: "Hábito → multidireccional: ездим." },
        { t: "mc", q: "«Выход» en un cartel significa…", o: ["Salida", "Entrada", "Paso prohibido"], e: "вы- = fuera; вход = entrada." },
        { t: "build", es: "El tren sale a las nueve.", w: ["Поезд", "отправляется", "в", "девять", "часов"], x: ["приходит", "на"], e: "отправляться = partir (transporte)." },
        { t: "listen", say: "Он вышел из дома в восемь утра.", w: ["Он", "вышел", "из", "дома", "в", "восемь", "утра"], x: ["вошёл", "в дом"], e: "выйти из = salir de." },
        { t: "write", es: "Ella llegó ayer (en vehículo).", ac: ["Она приехала вчера", "Вчера она приехала"], e: "приехать → она приехала." },
        { t: "read", p: "Музей, который открылся в 1902 году, закрыт на ремонт до марта. Книги из библиотеки музея можно вернуть в филиал у вокзала.", q: "¿Dónde se pueden devolver los libros?", o: ["En la sucursal junto a la estación", "En el museo", "No se pueden devolver hasta marzo"], e: "в филиал у вокзала." }
      ] },
    { id: "ru-b1-3", lv: "B1", t: "Relativas con «который» y opinar",
      tip: "<p><b>который</b> concuerda en género y número con el antecedente, y toma el caso de su función: дом, <b>который</b> стоит… / девушка, <b>которую</b> я знаю…</p><p>Opinar: <b>По-моему</b>, <b>Я считаю, что</b>, <b>С одной стороны … с другой стороны</b>.</p>",
      ex: [
        { t: "gap", s: "Это девушка, ___ я вчера видел.", o: ["которую", "которая", "которой"], e: "Objeto directo femenino → acusativo: которую." },
        { t: "gap", s: "Это дом, в ___ я живу.", o: ["котором", "который", "которого"], e: "в + prepositivo masculino: в котором." },
        { t: "gap", s: "Друг, ___ я помог, сказал спасибо.", o: ["которому", "который", "которого"], e: "помочь + dativo: которому." },
        { t: "gap", s: "Книга, ___ лежит на столе, моя.", o: ["которая", "которую", "который"], e: "Sujeto femenino → которая." },
        { t: "gap", s: "___, это хорошая идея.", o: ["По-моему", "Мне думаю", "Я по-моему"], e: "По-моему = en mi opinión." },
        { t: "mc", q: "«Я считаю, что он прав» significa…", o: ["Creo que tiene razón", "Cuento que tiene razón", "Dudo que tenga razón"], e: "считать, что = considerar que." },
        { t: "build", es: "El hombre con el que hablé es médico.", w: ["Человек,", "с", "которым", "я", "говорил,", "врач"], x: ["который", "которого"], e: "с + instrumental: с которым." },
        { t: "listen", say: "С одной стороны, это удобно, с другой стороны, дорого.", w: ["С", "одной", "стороны,", "это", "удобно,", "с", "другой", "стороны,", "дорого"], x: ["первой", "дешево"], e: "Estructura de argumentación." },
        { t: "write", es: "En mi opinión, es caro.", ac: ["По-моему, это дорого", "По-моему это дорого"], e: "По-моему, это дорого." },
        { t: "read", p: "Многие города обсуждают, стоит ли запретить машины в центре. Сторонники говорят, что воздух станет чище. Критики считают, что магазины потеряют клиентов.", q: "¿Qué temen los críticos?", o: ["Que las tiendas pierdan clientes", "Que el aire empeore", "Que haya más coches"], e: "магазины потеряют клиентов." }
      ] },
    { id: "ru-b2-1", lv: "B2", t: "Participios y gerundios",
      tip: "<p>Participio activo: читающий (que lee), прочитавший (que leyó). Pasivo: прочитанный (leído).</p><p>Gerundio (деепричастие): <b>читая</b> (leyendo, a la vez), <b>прочитав</b> (tras leer).</p><p>Son típicos del ruso escrito y de los textos del ТРКИ-2.</p>",
      ex: [
        { t: "gap", s: "Студент, ___ на скамейке, читает книгу.", o: ["сидящий", "сидевший вчера", "сидя"], e: "Participio activo presente: сидящий = que está sentado." },
        { t: "gap", s: "___ письмо, она заплакала.", o: ["Прочитав", "Читающая", "Прочитанное"], e: "Gerundio perfectivo: прочитав = tras leer." },
        { t: "gap", s: "Он слушал музыку, ___ ужин.", o: ["готовя", "приготовив", "готовящий"], e: "Acción simultánea → gerundio imperfectivo: готовя." },
        { t: "gap", s: "Это ___ в прошлом году здание.", o: ["построенное", "построившее", "строя"], e: "Participio pasivo: построенное (construido)." },
        { t: "gap", s: "Дом был ___ в 1950 году.", o: ["построен", "построенный", "построил"], e: "Forma corta en pasiva: был построен." },
        { t: "mc", q: "«Закончив работу, он ушёл домой» significa…", o: ["Tras terminar el trabajo, se fue a casa", "Mientras trabajaba, se fue", "Terminará y se irá"], e: "закончив = habiendo terminado." },
        { t: "build", es: "El libro escrito por este autor es famoso.", w: ["Книга,", "написанная", "этим", "автором,", "известна"], x: ["написавшая", "этот"], e: "написанная + instrumental del agente." },
        { t: "listen", say: "Результаты будут опубликованы на следующей неделе.", w: ["Результаты", "будут", "опубликованы", "на", "следующей", "неделе"], x: ["были", "опубликовали"], e: "Pasiva futura: будут опубликованы." },
        { t: "write", es: "La tienda está cerrada.", ac: ["Магазин закрыт", "Магазин закрыт."], e: "Participio corto: закрыт." },
        { t: "read", p: "Учитывая рост цен на энергию, многие компании обсуждают переход на четырёхдневную рабочую неделю. Первые эксперименты показали, что производительность при этом не обязательно снижается.", q: "¿Qué mostraron los experimentos?", o: ["Que la productividad no baja necesariamente", "Que la productividad siempre sube", "Que la energía es más barata"], e: "не обязательно снижается." }
      ] },
    { id: "ru-b2-2", lv: "B2", t: "Conectores y textos argumentativos",
      tip: "<p>Concesión: <b>хотя</b> (aunque), <b>несмотря на</b> + acusativo (a pesar de), <b>тем не менее</b> (no obstante).</p><p>Causa: <b>так как</b>, <b>поскольку</b>, <b>из-за</b> + genitivo (por culpa de), <b>благодаря</b> + dativo (gracias a).</p><p>Consecuencia: <b>поэтому</b>, <b>следовательно</b>.</p>",
      ex: [
        { t: "gap", s: "___ на дождь, мы пошли гулять.", o: ["Несмотря", "Хотя", "Благодаря"], e: "несмотря на + acusativo." },
        { t: "gap", s: "___ было поздно, мы продолжали работать.", o: ["Хотя", "Несмотря", "Поэтому"], e: "хотя + oración." },
        { t: "gap", s: "Рейс отменили из-за ___.", o: ["тумана", "туману", "туман"], e: "из-за + genitivo: тумана." },
        { t: "gap", s: "___ твоей помощи я сдал экзамен.", o: ["Благодаря", "Из-за", "Несмотря на"], e: "благодаря + dativo (algo positivo)." },
        { t: "gap", s: "Цены выросли, ___ спрос упал.", o: ["поэтому", "хотя", "несмотря на"], e: "поэтому = por eso." },
        { t: "mc", q: "Sinónimo formal de «поэтому»:", o: ["следовательно", "однако", "хотя"], e: "следовательно = por consiguiente." },
        { t: "build", es: "Cuanto más practicas, mejor hablas.", w: ["Чем", "больше", "практикуешься,", "тем", "лучше", "говоришь"], x: ["как", "так"], e: "чем …, тем … = cuanto más …, más …" },
        { t: "listen", say: "Нельзя отрицать, что социальные сети изменили наше поведение.", w: ["Нельзя", "отрицать,", "что", "социальные", "сети", "изменили", "наше", "поведение"], x: ["чтобы", "изменят"], e: "Нельзя отрицать = no se puede negar." },
        { t: "write", es: "A pesar del frío, salimos.", ac: ["Несмотря на холод, мы вышли", "Несмотря на холод мы вышли", "Несмотря на холод, мы пошли гулять"], e: "несмотря на холод." },
        { t: "read", p: "Хотя учёба за границей даёт много преимуществ, не стоит недооценивать финансовую нагрузку. Тем не менее стипендии могут значительно её уменьшить.", q: "¿Qué pueden hacer las becas?", o: ["Reducir mucho la carga económica", "Eliminar las ventajas", "Sustituir los estudios"], e: "значительно уменьшить." }
      ] },
    { id: "ru-b2-3", lv: "B2", t: "Discurso indirecto y registro oficial",
      tip: "<p>En ruso el estilo indirecto <b>no cambia el tiempo</b>: Он сказал, что <b>устал</b> / что <b>придёт</b>.</p><p>Preguntas indirectas con <b>ли</b>: Он спросил, <b>приду ли</b> я.</p><p>Registro oficial: <b>Уважаемый</b> (Estimado), <b>в связи с</b> (con motivo de), <b>просим</b> (rogamos).</p>",
      ex: [
        { t: "gap", s: "Он спросил, знаю ___ я его адрес.", o: ["ли", "что", "если"], e: "Pregunta sí/no indirecta → ли." },
        { t: "gap", s: "Она сказала, что ___ завтра.", o: ["позвонит", "позвонила бы", "звонил"], e: "No se cambia el tiempo: позвонит." },
        { t: "gap", s: "___ с ремонтом магазин закрыт.", o: ["В связи", "Из-за", "Благодаря"], e: "в связи с = con motivo de (oficial)." },
        { t: "gap", s: "Министр заявил, что ситуация ___ под контролем.", o: ["находится", "находилась бы", "будет быть"], e: "Presente conservado: находится." },
        { t: "gap", s: "Просим вас ___ документы до пятницы.", o: ["предоставить", "предоставили", "предоставляете"], e: "Просим + infinitivo." },
        { t: "mc", q: "«Уважаемая Анна Петровна» se usa…", o: ["Al empezar una carta formal", "Para despedirse", "Entre amigos"], e: "Nombre + patronímico + уважаемая." },
        { t: "build", es: "Me preguntó si vendría.", w: ["Он", "спросил,", "приду", "ли", "я"], x: ["если", "пришёл"], e: "приду ли я." },
        { t: "listen", say: "По словам представителя компании, все варианты сейчас рассматриваются.", w: ["По", "словам", "представителя", "компании,", "все", "варианты", "сейчас", "рассматриваются"], x: ["рассматривали", "слова"], e: "по словам = según (palabras de)." },
        { t: "write", es: "Dijo que estaba cansado (él).", ac: ["Он сказал, что устал", "Он сказал что устал", "Он сказал, что он устал"], e: "Он сказал, что устал." },
        { t: "read", p: "Как сообщила администрация города, в выходные ожидаются серьёзные затруднения движения. Водителям рекомендуется по возможности объезжать центр.", q: "¿Qué se aconseja a los conductores?", o: ["Evitar el centro si es posible", "Circular más despacio", "Aparcar en el centro"], e: "объезжать центр = rodear el centro." }
      ] }
  ],
  test: {
    A1: [
      { t: "gap", s: "Как тебя ___? (Kak tebya …?)", o: ["зовут", "зовёт", "имя"], e: "Как тебя зовут?" },
      { tr: "Éto ___ máma.", t: "gap", s: "Это ___ мама.", o: ["моя", "мой", "моё"], e: "мама → моя." },
      { tr: "Ya ___ po-ispánski.", t: "gap", s: "Я ___ по-испански.", o: ["говорю", "говорит", "говорят"], e: "я говорю." },
      { t: "mc", q: "«Я хочу пить» significa…", o: ["Tengo sed", "Tengo hambre", "Tengo sueño"], e: "пить = beber." },
      { t: "lmc", say: "Я живу в Петербурге и работаю в банке.", q: "¿Qué has oído?", o: ["Vive en San Petersburgo y trabaja en un banco", "Estudia en San Petersburgo", "Vive en Moscú y trabaja en un banco"], e: "в банке = en un banco." }
    ],
    A2: [
      { t: "gap", s: "Вчера она ___ в кино.", o: ["ходила", "ходил", "ходит"], e: "Femenino pasado." },
      { t: "gap", s: "Я еду в ___.", o: ["Москву", "Москве", "Москва"], e: "¿Adónde? → acusativo." },
      { t: "gap", s: "Мне ___ эти книги.", o: ["нравятся", "нравится", "нравлю"], e: "Plural." },
      { t: "gap", s: "У меня нет ___.", o: ["машины", "машина", "машину"], e: "нет + genitivo." },
      { t: "lmc", say: "Поезд в Москву отправляется с седьмого пути.", q: "¿De qué vía sale el tren?", o: ["De la 7", "De la 17", "De la 70"], e: "седьмой путь = vía 7." }
    ],
    B1: [
      { t: "gap", s: "Я хочу, ___ ты знал правду.", o: ["чтобы", "что", "если"], e: "Deseo sobre otro → чтобы." },
      { t: "gap", s: "Это город, в ___ я родился.", o: ["котором", "который", "которого"], e: "в + prepositivo." },
      { t: "gap", s: "Её нет дома, она ___ в магазин.", o: ["ушла", "пришла", "вошла"], e: "Irse → ушла." },
      { t: "gap", s: "Если бы я знал, я ___ сказал.", o: ["бы", "был", "буду"], e: "Condicional." },
      { t: "lmc", say: "Хотя отель был дорогой, сервис нам совсем не понравился.", q: "¿Qué opinan del hotel?", o: ["Caro y con mal servicio", "Barato y con buen servicio", "Caro pero con buen servicio"], e: "не понравился = no les gustó." }
    ],
    B2: [
      { t: "gap", s: "___ работу, он пошёл домой.", o: ["Закончив", "Закончивший", "Законченный"], e: "Gerundio perfectivo." },
      { t: "gap", s: "Несмотря ___ трудности, проект завершён.", o: ["на", "из-за", "с"], e: "несмотря на." },
      { t: "gap", s: "Он спросил, приду ___ я.", o: ["ли", "что", "бы"], e: "Pregunta indirecta → ли." },
      { t: "gap", s: "Здание было ___ в прошлом веке.", o: ["построено", "построило", "строя"], e: "Pasiva corta neutra." },
      { t: "lmc", say: "Эта мера, хотя и вызвала споры, привела к заметному сокращению аварий.", q: "¿Qué se dice de la medida?", o: ["Fue polémica, pero redujo los accidentes", "Fue popular y no cambió nada", "Aumentó los accidentes"], e: "сокращение аварий = reducción de accidentes." }
    ]
  },
  exam: {
    A1: { time: 25, pass: 66, minPart: 60, model: "Formato tipo ТЭУ (TORFL elemental): лексика и грамматика, чтение, аудирование. Aprobado: 66 % (al menos 60 % en cada parte).", parts: [
      { name: "Аудирование (audición)", items: [
        { t: "lmc", say: "Урок русского языка начинается в понедельник в девять часов в аудитории шесть.", q: "¿En qué aula es la clase?", o: ["En la 6", "En la 9", "En la 1"], e: "в аудитории шесть." },
        { t: "lmc", say: "Дайте, пожалуйста, чай с лимоном и пирожок.", q: "¿Qué pide?", o: ["Un té con limón y una empanadilla", "Un café y un bocadillo", "Agua con limón"], e: "чай с лимоном." },
        { t: "lmc", say: "Мама, я приду домой в восемь.", q: "¿A qué hora llega?", o: ["A las ocho", "A las siete", "A las once"], e: "в восемь." }
      ] },
      { name: "Чтение (lectura)", items: [
        { tr: "Privyét, Kátya! V subbótu u menyá dyen' rozhdyéniya. Prijodí ko mnye v syem' chasóv. Prinesí, pozhálusta, múzyku! Dima", t: "read", p: "Привет, Катя! В субботу у меня день рождения. Приходи ко мне в семь часов. Принеси, пожалуйста, музыку! Дима", q: "¿Qué debe llevar Katia?", o: ["Música", "Un regalo", "Comida"], e: "Принеси музыку." },
        { tr: "zakryto", t: "mc", q: "¿Qué significa el cartel?", s: "ЗАКРЫТО", o: ["Cerrado", "Abierto", "Salida"], e: "закрыто = cerrado; открыто = abierto." },
        { tr: "ne kurít'", t: "mc", q: "¿Qué significa el cartel?", s: "НЕ КУРИТЬ", o: ["No fumar", "No hablar", "No entrar"], e: "курить = fumar." }
      ] },
      { name: "Лексика и грамматика", items: [
        { tr: "My ___ v Ispánii.", t: "gap", s: "Мы ___ в Испании.", o: ["живём", "живёт", "живу"], e: "мы живём." },
        { tr: "U menyá ___ brat.", t: "gap", s: "У меня ___ брат.", o: ["есть", "это", "мой"], e: "У меня есть…" },
        { tr: "Éto ___ oknó.", t: "gap", s: "Это ___ окно.", o: ["моё", "мой", "моя"], e: "окно (neutro) → моё." },
        { tr: "Ya ne ___ myáso.", t: "gap", s: "Я не ___ мясо.", o: ["ем", "ест", "едят"], e: "я ем." }
      ] }
    ] },
    A2: { time: 30, pass: 66, minPart: 60, model: "Formato tipo ТБУ (TORFL básico): лексика и грамматика, чтение, аудирование. Aprobado: 66 % (al menos 60 % en cada parte).", parts: [
      { name: "Аудирование (audición)", items: [
        { t: "lmc", say: "Внимание! Поезд Москва – Казань опаздывает на двадцать минут.", q: "¿Qué pasa con el tren?", o: ["Llega veinte minutos tarde", "Está cancelado", "Sale de la vía 20"], e: "опаздывает = se retrasa." },
        { t: "lmc", say: "Здравствуйте, это поликлиника. Ваш приём во вторник отменяется. Можете прийти в четверг в десять?", q: "¿Qué le proponen?", o: ["Ir el jueves a las diez", "Ir el martes a las diez", "Llamar el jueves"], e: "в четверг в десять." },
        { t: "lmc", say: "Я примерила синюю куртку, но она была маленькая, поэтому я купила чёрную.", q: "¿Qué chaqueta compró?", o: ["La negra", "La azul", "Ninguna"], e: "купила чёрную." }
      ] },
      { name: "Чтение (lectura)", items: [
        { tr: "Razgovórnyy klub kázhduyu srédu v 18:00 v gorodskóy bibliotyéke. Vjod svobódnyy, chay – 50 rublyéy. Zapisyvát'sya ne núzhno.", t: "read", p: "Разговорный клуб каждую среду в 18:00 в городской библиотеке. Вход свободный, чай – 50 рублей. Записываться не нужно.", q: "¿Qué es cierto?", o: ["No hace falta apuntarse", "La entrada cuesta 50 rublos", "Es solo los martes"], e: "Записываться не нужно." },
        { tr: "Privyét, Sásha! Spasíbo za priglashéniye. K sozhalyéniyu, v pyátnitsu ya ne mogú, potomú chto rabótayu. Ty svobóden v voskresyén'ye? Mísha", t: "read", p: "Привет, Саша! Спасибо за приглашение. К сожалению, в пятницу я не могу, потому что работаю. Ты свободен в воскресенье? Миша", q: "¿Por qué no puede ir Misha el viernes?", o: ["Porque trabaja", "Porque está enfermo", "Porque está de viaje"], e: "потому что работаю." },
        { t: "mc", q: "¿Qué significa «Билетов нет»?", o: ["Entradas agotadas", "Entradas gratis", "Taquilla cerrada"], e: "No hay entradas." }
      ] },
      { name: "Лексика и грамматика", items: [
        { t: "gap", s: "На прошлой неделе я ___ бабушку.", o: ["навестил", "навещаю", "навещу"], e: "Acción acabada → perfectivo pasado." },
        { t: "gap", s: "Ресторан находится напротив ___.", o: ["кинотеатра", "кинотеатр", "кинотеатре"], e: "напротив + genitivo." },
        { t: "gap", s: "Мой новый телефон дороже, ___ старый.", o: ["чем", "как", "что"], e: "Comparativo + чем." },
        { t: "gap", s: "Я учу русский, потому что ___ работать в Москве.", o: ["хочу", "хотеть", "хочет"], e: "я хочу." }
      ] }
    ] },
    B1: { time: 35, pass: 66, minPart: 60, model: "Formato tipo ТРКИ-1: лексика и грамматика, чтение, аудирование. Aprobado: 66 % (al menos 60 % en cada parte).", parts: [
      { name: "Аудирование (audición)", items: [
        { t: "lmc", say: "Из-за аварии трасса М-11 закрыта в обоих направлениях. Водителям рекомендуется использовать объезд.", q: "¿Qué deben hacer los conductores?", o: ["Tomar el desvío", "Esperar en la autopista", "Ir más despacio"], e: "объезд = desvío." },
        { t: "lmc", say: "По-моему, хорошо, что занятия в школе начинаются позже. Утром дети лучше высыпаются и лучше концентрируются.", q: "¿Por qué le parece bien?", o: ["Los niños se concentran mejor", "Los profesores trabajan menos", "Las clases son más cortas"], e: "лучше концентрируются." },
        { t: "lmc", say: "Сначала я хотел стать врачом, но после практики в мастерской понял, что мне больше нравится работать руками.", q: "¿Qué descubrió?", o: ["Que prefiere un trabajo manual", "Que quiere ser médico", "Que no le gustan las prácticas"], e: "работать руками." }
      ] },
      { name: "Чтение (lectura)", items: [
        { t: "read", pts: 2, p: "Всё больше молодых людей в больших городах отказываются от собственной машины. Они предпочитают каршеринг, велосипед или общественный транспорт. В деревне же без машины по-прежнему трудно обойтись.", q: "¿Qué pasa en el campo?", o: ["Sigue siendo difícil vivir sin coche", "Se usa más el carsharing", "Los jóvenes prefieren la bici"], e: "без машины трудно обойтись." },
        { t: "read", pts: 2, p: "Уважаемые господа! 12 мая я купил в вашем интернет-магазине кофеварку, которая, к сожалению, не работает. Прошу вернуть мне деньги или прислать новую.", q: "¿Qué pide la persona?", o: ["Que le devuelvan el dinero o le envíen otra", "Que reparen la cafetera", "Un descuento"], e: "вернуть деньги или прислать новую." }
      ] },
      { name: "Лексика и грамматика", items: [
        { t: "cloze", title: "Письмо подруге", text: "Дорогая Юля! Я очень рада, [1] ты летом приедешь к нам в гости. Пока не знаю, дадут [2] мне отпуск в июле. Как только [3], сразу напишу. Квартира, [4] мы купили в прошлом году, достаточно большая для всех. До встречи!",
          g: [{ o: ["что", "чтобы", "если"], e: "рада, что…" }, { o: ["ли", "что", "бы"], e: "Pregunta indirecta → ли." }, { o: ["узнаю", "узнавала", "знаю"], e: "Futuro perfectivo: узнаю." }, { o: ["которую", "которая", "которой"], e: "Objeto directo femenino → которую." }] }
      ] }
    ] },
    B2: { time: 45, pass: 66, minPart: 60, model: "Formato tipo ТРКИ-2: лексика и грамматика, чтение, аудирование. Aprobado: 66 % (al menos 60 % en cada parte).", parts: [
      { name: "Аудирование (audición)", items: [
        { t: "lmc", say: "Исследования показывают, что удалённая работа вовсе не снижает производительность. Проблема скорее в том, что граница между работой и отдыхом постепенно стирается.", q: "¿Cuál es el problema según el audio?", o: ["Se difumina el límite entre trabajo y ocio", "Baja la productividad", "Se trabaja menos"], e: "граница стирается = el límite se borra." },
        { t: "lmc", say: "Я никогда не думала, что стану волонтёром, но с тех пор как помогаю в фонде, чувствую, что делаю что-то полезное.", q: "¿Qué siente la persona?", o: ["Que hace algo útil", "Que pierde el tiempo", "Que le pagan poco"], e: "что-то полезное." },
        { t: "lmc", say: "Город решил не сносить старую электростанцию, а превратить её в культурный центр.", q: "¿Qué ha decidido la ciudad?", o: ["Convertir la central en un centro cultural", "Derribar la central", "Construir otra central"], e: "не сносить, а превратить." }
      ] },
      { name: "Чтение (lectura)", items: [
        { t: "read", pts: 2, p: "Долгое время пластик считался чудо-материалом: дешёвым, лёгким и почти бесконечно пластичным. Однако сегодня преобладают сомнения. Микропластик обнаружен уже в питьевой воде, продуктах и даже в крови человека.", q: "¿Qué ha cambiado?", o: ["Ahora predominan las dudas", "El plástico es más caro", "Ya no hay microplástico"], e: "преобладают сомнения." },
        { t: "read", pts: 2, p: "Хотя многие супермаркеты отказались от пластиковых пакетов, эксперты сомневаются, что этого достаточно. Решающим, по их мнению, является сокращение упаковки в целом и развитие систем многоразовой тары.", q: "¿Qué es decisivo según los expertos?", o: ["Reducir envases y desarrollar los reutilizables", "Prohibir solo las bolsas", "Reciclar más"], e: "сокращение упаковки, многоразовая тара." }
      ] },
      { name: "Лексика и грамматика", items: [
        { t: "cloze", title: "Четырёхдневная неделя", text: "Четырёхдневную рабочую неделю сейчас [1] в нескольких компаниях. Несмотря [2] первоначальный скептицизм, многие сотрудники довольны. Чем лучше отдыхают работники, [3] меньше ошибок они делают. Критики, однако, считают, что такая модель подходит не [4] отраслей.",
          g: [{ o: ["тестируют", "тестировали бы", "тестирует"], e: "Impersonal: тестируют (se prueba)." }, { o: ["на", "из-за", "с"], e: "несмотря на." }, { o: ["тем", "чем", "так"], e: "чем …, тем …" }, { o: ["для всех", "всем", "все"], e: "подходит для всех = es adecuada para todos." }] }
      ] }
    ] }
  }
};

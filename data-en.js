/* MioLingo · Inglés para hispanohablantes (A1 → C1, MCER)
   Formato: en cada ejercicio la PRIMERA opción (o[0]) es la correcta; la app las baraja. */
window.ML = window.ML || { courses: {} };
ML.courses.en = {
  id: "en", name: "Inglés", native: "English", voice: "en-GB", voice2: "en-US", dir: "ltr", color: "#ff4f5e",
  levels: ["A1", "A2", "B1", "B2", "C1"],
  /* Aprobado por nivel según las tablas oficiales de conversión de Cambridge English (Reading/Listening):
     A2 Key ≈ 20/30 (≈67–72 %), B1 Preliminary ≈ 23/32 (≈72 %), B2 First ≈ 24/42 y 18/28 (≈57–64 %), C1 Advanced ≈ 32/50 (≈64 %). */
  grade: { max: 100, pct: true, src: "porcentaje, como los tests de práctica de Cambridge", pass: { A1: 60, A2: 70, B1: 70, B2: 60, C1: 60 } },
  exams: {
    A1: "Aún no hay un examen oficial de adultos que merezca la pena a este nivel. Tu objetivo: A2 Key.",
    A2: "Cambridge A2 Key (KET) · Trinity ISE Foundation · certificado A2 de una Escuela Oficial de Idiomas (EOI).",
    B1: "Cambridge B1 Preliminary (PET) · IELTS 4.0–5.0 · TOEFL iBT 3 (escala 1–6 desde 2026) · Trinity ISE I · EOI B1.",
    B2: "Cambridge B2 First (FCE) · IELTS 5.5–6.5 · TOEFL iBT 4 · Trinity ISE II · EOI B2.",
    C1: "Cambridge C1 Advanced (CAE) · IELTS 7.0–8.0 · TOEFL iBT 5 · Trinity ISE III · EOI C1."
  },
  links: [["Cambridge English", "https://www.cambridgeenglish.org/"], ["IELTS", "https://ielts.org/"], ["TOEFL (ETS)", "https://www.ets.org/toefl.html"]],
  units: [
    /* ───────────── A1 ───────────── */
    { id: "en-a1-1", lv: "A1", t: "Saludos y el verbo «to be»",
      tip: "<p><b>To be</b> = ser / estar.</p><p>I <b>am</b> · you <b>are</b> · he / she / it <b>is</b> · we / they <b>are</b>.</p><p>Contracciones habituales: I'm, you're, he's, she's, it's, we're, they're.</p><p>Negativa: I'm <b>not</b>, she <b>isn't</b>, they <b>aren't</b>. Pregunta: el verbo va delante: <b>Are</b> you ready? <b>Is</b> he Spanish?</p><p>La edad va con <i>to be</i>: <b>I am 20</b> (nunca «I have 20»).</p>",
      ex: [
        { t: "pairs", p: [["hello", "hola"], ["goodbye", "adiós"], ["please", "por favor"], ["thank you", "gracias"], ["good morning", "buenos días"]] },
        { t: "gap", s: "I ___ from Spain.", o: ["am", "is", "are"], e: "Con «I» siempre va «am»: I am (I'm) from Spain." },
        { t: "gap", s: "She ___ a teacher.", o: ["is", "are", "am"], e: "He, she, it → is. She is (she's) a teacher." },
        { t: "build", es: "Me llamo Ana.", en: "My name is Ana", x: ["I", "call", "me"], al: ["I am Ana"], e: "«Me llamo…» se dice My name is… o I'm… (no «I call me»)." },
        { t: "mc", q: "¿Cómo se pregunta «¿Cómo estás?»?", o: ["How are you?", "How old are you?", "Who are you?"], e: "How old are you? = ¿Cuántos años tienes? · Who are you? = ¿Quién eres?" },
        { t: "listen", en: "Nice to meet you", x: ["see", "your", "me"], e: "Nice to meet you = Encantado/a de conocerte." },
        { t: "write", es: "Somos estudiantes.", ac: ["We are students"], e: "We are (we're) + plural: students." },
        { t: "gap", s: "They ___ not at home.", o: ["are", "is", "am"], e: "They → are. They are not (they aren't) at home." },
        { t: "mc", q: "Elige la pregunta correcta:", o: ["Are you Mexican?", "You are Mexican?", "Is you Mexican?"], e: "En las preguntas con «to be», el verbo va antes del sujeto: Are you…?" },
        { t: "gap", s: "I ___ 20 years old.", o: ["am", "have", "is"], e: "La edad se dice con «to be»: I am 20 (years old). «I have 20» es un error típico de hispanohablantes." },
        { t: "read", p: "Hi! I'm Leo. I'm 25 years old and I'm from Argentina. I'm a nurse. My sister Ana is 30. She's a teacher.", q: "¿A qué se dedica Ana?", o: ["Es profesora", "Es enfermera", "Es estudiante"], e: "«She's a teacher» = es profesora. Leo es enfermero (nurse)." }
      ] },
    { id: "en-a1-2", lv: "A1", t: "La familia y los posesivos",
      tip: "<p>Posesivos: <b>my</b> (mi), <b>your</b> (tu/su), <b>his</b> (de él), <b>her</b> (de ella), <b>its</b> (de una cosa), <b>our</b> (nuestro), <b>their</b> (de ellos).</p><p>En inglés el posesivo concuerda con el <b>poseedor</b>: María → <b>her</b> husband; Tom → <b>his</b> sister.</p><p>Genitivo sajón: <b>my father's car</b> = el coche de mi padre.</p><p>Tener: I/you/we/they <b>have</b> · he/she/it <b>has</b>. En inglés británico también: I've got, she's got.</p>",
      ex: [
        { t: "pairs", p: [["mother", "madre"], ["brother", "hermano"], ["daughter", "hija"], ["grandfather", "abuelo"], ["aunt", "tía"]] },
        { t: "gap", s: "Maria is my sister. ___ husband is Italian.", o: ["Her", "His", "Their"], e: "El posesivo depende del poseedor: María (ella) → her husband." },
        { t: "gap", s: "Tom loves ___ dog.", o: ["his", "her", "its"], e: "Tom (él) → his dog." },
        { t: "gap", s: "She ___ two children.", o: ["has", "have", "is"], e: "He / she / it → has." },
        { t: "build", es: "El coche de mi padre es rojo.", en: "My father's car is red", x: ["of", "the", "blue"], e: "Posesión con 's: my father's car." },
        { t: "write", es: "Tenemos un perro.", ac: ["We have a dog", "We have got a dog"], e: "We have a dog. En Reino Unido también: We've got a dog." },
        { t: "mc", q: "«Their house» significa…", o: ["Su casa (de ellos)", "Nuestra casa", "Tu casa"], e: "their = de ellos/ellas. our = nuestro." },
        { t: "listen", en: "My brother has a new job", x: ["have", "her", "old"], e: "My brother has… (3.ª persona → has)." },
        { t: "gap", s: "Do you have any brothers? — No, I ___.", o: ["don't", "haven't", "doesn't"], e: "Pregunta con «do» → respuesta corta con «do»: No, I don't. (Have you got…? → No, I haven't.)" },
        { t: "read", p: "This is my family. My parents are Carmen and Luis. I have one brother, Pablo, and no sisters. Pablo's wife is called Emma. Their son, Leo, is three.", q: "¿Quién es Leo para el narrador?", o: ["Su sobrino", "Su hermano", "Su hijo"], e: "Leo es hijo de Pablo y Emma (their son), y Pablo es el hermano del narrador: Leo es su sobrino (nephew)." }
      ] },
    { id: "en-a1-3", lv: "A1", t: "La rutina: presente simple",
      tip: "<p>I / you / we / they <b>work</b> · he / she / it <b>works</b>.</p><p>-es tras -ch, -sh, -s, -x, -o: watch<b>es</b>, go<b>es</b>. Consonante + y → <b>-ies</b>: stud<b>ies</b>.</p><p>Negativa: <b>don't / doesn't</b> + verbo base: She <b>doesn't like</b> coffee.</p><p>Pregunta: <b>Do / Does</b> + sujeto + verbo base: <b>Does</b> he <b>speak</b> English?</p><p>Frecuencia (always, usually, never) va <b>antes</b> del verbo, pero <b>después</b> de «to be»: I <b>always</b> get up early · She <b>is always</b> late.</p>",
      ex: [
        { t: "gap", s: "He ___ in a bank.", o: ["works", "work", "working"], e: "3.ª persona del singular → works." },
        { t: "gap", s: "My sister ___ TV every night.", o: ["watches", "watchs", "watch"], e: "Los verbos en -ch añaden -es: watches." },
        { t: "gap", s: "She ___ like coffee.", o: ["doesn't", "don't", "isn't"], e: "Negativa en 3.ª persona: doesn't + verbo base (like, sin -s)." },
        { t: "mc", q: "Elige la frase correcta:", o: ["Does he speak English?", "Does he speaks English?", "Do he speak English?"], e: "«Does» ya marca la 3.ª persona; el verbo va en forma base: speak." },
        { t: "build", es: "Siempre me levanto a las siete.", en: "I always get up at seven", x: ["in", "on", "am"], e: "Adverbio de frecuencia antes del verbo: I always get up. La hora va con «at»." },
        { t: "write", es: "Ella no trabaja los domingos.", ac: ["She does not work on Sundays"], e: "She doesn't work on Sundays. Los días llevan «on»." },
        { t: "listen", en: "What time do you have breakfast?", x: ["does", "lunch", "take"], e: "Have breakfast = desayunar." },
        { t: "gap", s: "They ___ to school by bus.", o: ["go", "goes", "going"], e: "They → go (sin -s)." },
        { t: "mc", q: "«Ella siempre llega tarde.»", o: ["She is always late.", "She always is late.", "Always she is late."], e: "Con «to be», el adverbio de frecuencia va detrás: is always." },
        { t: "pairs", p: [["breakfast", "desayuno"], ["dinner", "cena"], ["usually", "normalmente"], ["never", "nunca"], ["every day", "todos los días"]] },
        { t: "read", p: "Sara is a doctor. She gets up at six every day and takes the train to the hospital. She works until four. In the evening, she usually goes to the gym, but she never goes on Fridays.", q: "¿Qué hace Sara los viernes por la tarde?", o: ["No va al gimnasio", "Va al gimnasio", "Trabaja hasta las seis"], e: "«She never goes on Fridays»: los viernes nunca va." }
      ] },
    /* ───────────── A2 ───────────── */
    { id: "en-a2-1", lv: "A2", t: "El pasado simple",
      tip: "<p>Regulares: + <b>-ed</b> (worked, played, studied, stopped).</p><p>Irregulares que hay que memorizar: go → <b>went</b>, eat → <b>ate</b>, see → <b>saw</b>, buy → <b>bought</b>, have → <b>had</b>, write → <b>wrote</b>.</p><p>Negativa: <b>didn't</b> + verbo base: I didn't <b>see</b> it. Pregunta: <b>Did</b> you <b>buy</b>…?</p><p>To be: I/he/she/it <b>was</b> · you/we/they <b>were</b>.</p>",
      ex: [
        { t: "gap", s: "Yesterday we ___ to the beach.", o: ["went", "goed", "go"], e: "go es irregular: go → went." },
        { t: "gap", s: "I ___ see the film last night.", o: ["didn't", "don't", "wasn't"], e: "Negativa en pasado: didn't + verbo base." },
        { t: "mc", q: "Elige la frase correcta:", o: ["Did you buy the tickets?", "Did you bought the tickets?", "Do you bought the tickets?"], e: "Con «did», el verbo vuelve a la forma base: buy." },
        { t: "gap", s: "They ___ very tired after the trip.", o: ["were", "was", "did"], e: "They → were." },
        { t: "pairs", p: [["go", "went"], ["eat", "ate"], ["buy", "bought"], ["see", "saw"], ["write", "wrote"]] },
        { t: "build", es: "Comí pasta anoche.", en: "I ate pasta last night", x: ["eated", "yesterday", "the"], e: "eat → ate. «Anoche» = last night." },
        { t: "write", es: "¿Dónde viviste en 2020?", ac: ["Where did you live in 2020"], e: "Pregunta en pasado: Where did you live…?" },
        { t: "listen", en: "She studied English at university", x: ["studies", "the", "in"], e: "study → studied (consonante + y → -ied)." },
        { t: "gap", s: "He ___ the bus, so he arrived late.", o: ["missed", "lost", "failed"], e: "Perder un transporte = miss. «Lose» es perder un objeto." },
        { t: "read", p: "Last summer, Marta travelled to Scotland with two friends. They visited Edinburgh and walked in the Highlands. It rained almost every day, but they had a great time. On the last day, Marta lost her passport, but a taxi driver found it and took it to the hotel.", q: "¿Qué pasó con el pasaporte?", o: ["Un taxista lo encontró y lo llevó al hotel", "Marta lo encontró en el hotel", "No lo recuperó"], e: "«A taxi driver found it and took it to the hotel». (Travelled es la ortografía británica; en EE. UU., traveled.)" }
      ] },
    { id: "en-a2-2", lv: "A2", t: "Comparativos y superlativos",
      tip: "<p>Adjetivos cortos: cheap → cheap<b>er</b> → the cheap<b>est</b>; big → big<b>ger</b>; easy → eas<b>ier</b>.</p><p>Largos: <b>more</b> expensive → <b>the most</b> expensive.</p><p>Irregulares: good → <b>better</b> → <b>the best</b>; bad → <b>worse</b> → <b>the worst</b>.</p><p>Comparar: tall<b>er than</b> (nunca «that»). Igualdad: <b>as</b> fast <b>as</b>.</p>",
      ex: [
        { t: "gap", s: "Madrid is ___ than Seville.", o: ["bigger", "biger", "more big"], e: "big → bigger (se dobla la consonante final)." },
        { t: "gap", s: "This is the ___ restaurant in town.", o: ["best", "better", "goodest"], e: "good → better → the best." },
        { t: "gap", s: "Flying is ___ than going by train.", o: ["more expensive", "expensiver", "most expensive"], e: "Adjetivo largo → more + adjetivo + than." },
        { t: "mc", q: "Elige la frase correcta:", o: ["My brother is taller than me.", "My brother is more tall than me.", "My brother is taller that me."], e: "Se compara con «than». «Than me» es lo habitual; en registro formal: than I am." },
        { t: "gap", s: "Today is ___ than yesterday. It's freezing!", o: ["colder", "coldest", "more cold"], e: "cold → colder." },
        { t: "build", es: "Es el día más feliz de mi vida.", en: "It's the happiest day of my life", x: ["in", "most", "happier"], e: "happy → the happiest. Con periodos de tiempo se usa «of»: of my life." },
        { t: "write", es: "Mi coche no es tan rápido como el tuyo.", ac: ["My car is not as fast as yours", "My car is not so fast as yours"], e: "Igualdad negativa: not as … as. Tuyo = yours." },
        { t: "listen", en: "This test was easier than the last one", x: ["easy", "more", "then"], e: "easy → easier. Ojo: than (que) ≠ then (entonces)." },
        { t: "gap", s: "She is the ___ student in the class.", o: ["most intelligent", "intelligentest", "more intelligent"], e: "Superlativo de adjetivo largo: the most intelligent." },
        { t: "read", p: "Three friends compare their phones. Ana's phone cost €300. Ben's phone was €450, and Carla's was the cheapest: only €200. However, Carla says her phone's camera is the worst of the three.", q: "¿Cuál es el móvil más caro?", o: ["El de Ben", "El de Ana", "El de Carla"], e: "Ben: 450 € > Ana: 300 € > Carla: 200 €." }
      ] },
    { id: "en-a2-3", lv: "A2", t: "Hablar del futuro",
      tip: "<p><b>be going to</b>: planes e intenciones, y predicciones con pruebas delante (Look at those clouds! It's going to rain).</p><p><b>will</b>: decisiones en el momento, promesas, ofrecimientos y opiniones sobre el futuro (I think…).</p><p><b>Presente continuo</b>: planes ya organizados, con fecha u hora (I'm meeting Tom at six).</p>",
      ex: [
        { t: "gap", s: "Look at those black clouds! It ___ rain.", o: ["is going to", "rains", "is raining to"], e: "Predicción con pruebas delante → be going to." },
        { t: "gap", s: "The phone is ringing. — OK, I ___ get it!", o: ["will", "am going to", "get"], e: "Decisión tomada en el momento → will (I'll get it)." },
        { t: "gap", s: "I ___ my grandparents this weekend. I've already bought the train ticket.", o: ["am visiting", "visit", "visited"], e: "Plan ya organizado → presente continuo (o going to)." },
        { t: "mc", q: "Promesa: «Te llamaré mañana, te lo prometo».", o: ["I'll call you tomorrow, I promise.", "I call you tomorrow, I promise.", "I'm calling you tomorrow, I promise."], e: "Las promesas van con will." },
        { t: "build", es: "Vamos a comprar una casa nueva.", en: "We are going to buy a new house", x: ["will", "buying", "home"], e: "Intención → be going to + verbo base." },
        { t: "write", es: "Creo que lloverá mañana.", ac: ["I think it will rain tomorrow", "I think it is going to rain tomorrow"], e: "Opinión sobre el futuro → I think + will." },
        { t: "listen", en: "What are you doing tonight?", x: ["do", "will", "tomorrow"], e: "Pregunta por planes → presente continuo." },
        { t: "gap", s: "___ you help me with this box? It's very heavy.", o: ["Will", "Are", "Do"], e: "Petición: Will / Can / Could you…?" },
        { t: "pairs", p: [["tomorrow", "mañana"], ["next week", "la semana que viene"], ["tonight", "esta noche"], ["soon", "pronto"], ["later", "más tarde"]] },
        { t: "read", p: "Hi Jo! Big news: I'm moving to Dublin next month! I'm starting a new job there on 3 May. I'm going to look for a flat near the city centre. I'm sure you'll love it when you visit!", q: "¿Cuándo empieza el nuevo trabajo?", o: ["El 3 de mayo", "Dentro de un año", "Todavía no lo sabe"], e: "«I'm starting a new job there on 3 May»." }
      ] },
    /* ───────────── B1 ───────────── */
    { id: "en-b1-1", lv: "B1", t: "Presente perfecto",
      tip: "<p><b>have / has + participio</b>.</p><p>Usos: experiencias (ever, never), acciones recientes con resultado (just, already, yet) y situaciones que empezaron en el pasado y siguen (for, since).</p><p><b>for</b> + periodo (for ten years) · <b>since</b> + punto de inicio (since 2015).</p><p>Con un momento terminado (yesterday, in 2019, two days ago) → <b>pasado simple</b>.</p><p>been ≠ gone: She has <b>been</b> to Paris (fue y volvió) · She has <b>gone</b> to Paris (está allí).</p>",
      ex: [
        { t: "gap", s: "I ___ to Japan twice in my life, and I want to go again.", o: ["have been", "have gone", "was"], e: "Experiencia de vida → present perfect. «Been» = ir y volver." },
        { t: "gap", s: "She has lived here ___ 2015.", o: ["since", "for", "from"], e: "since + punto de inicio." },
        { t: "gap", s: "We have known each other ___ ten years.", o: ["for", "since", "during"], e: "for + duración." },
        { t: "gap", s: "I ___ him yesterday.", o: ["saw", "have seen", "have saw"], e: "«Yesterday» es un momento terminado → pasado simple." },
        { t: "mc", q: "Elige la frase correcta:", o: ["Have you finished your homework yet?", "Have you finish your homework yet?", "Have you finished yet your homework?"], e: "have + participio (finished); «yet» va al final en preguntas y negativas." },
        { t: "build", es: "Nunca he comido sushi.", en: "I have never eaten sushi", x: ["ate", "ever", "eat"], e: "eat → ate → eaten (participio)." },
        { t: "write", es: "Acabo de llegar.", ac: ["I have just arrived", "I just arrived"], e: "Británico: I've just arrived. En inglés americano también es normal «I just arrived»." },
        { t: "listen", en: "Has she ever been to London?", x: ["gone", "did", "in"], e: "Ever = alguna vez." },
        { t: "gap", s: "It's the best film I've ___ seen.", o: ["ever", "never", "yet"], e: "Superlativo + present perfect + ever." },
        { t: "read", p: "Tom has worked as a chef for twelve years. He started in a small café in Bristol, and in 2018 he opened his own restaurant. He has just written his first cookbook, but he hasn't found a publisher yet.", q: "¿Qué ha hecho Tom recientemente?", o: ["Terminar de escribir un libro de cocina", "Abrir su restaurante", "Encontrar una editorial"], e: "«He has just written his first cookbook». El restaurante lo abrió en 2018 y aún no tiene editorial." }
      ] },
    { id: "en-b1-2", lv: "B1", t: "Condicionales 0, 1 y 2",
      tip: "<p><b>Tipo 0</b> (verdades): If + presente, presente. If you heat ice, it melts.</p><p><b>Tipo 1</b> (posible): If + presente, <b>will</b> + verbo. If it rains, we'll stay at home.</p><p><b>Tipo 2</b> (hipotético): If + pasado, <b>would</b> + verbo. If I had time, I would learn Japanese.</p><p>Consejo: <b>If I were you</b>, I'd… (were es lo estándar para todas las personas).</p><p><b>unless</b> = if … not.</p>",
      ex: [
        { t: "gap", s: "If it rains tomorrow, we ___ at home.", o: ["will stay", "would stay", "stay will"], e: "Condicional 1: If + presente, will + verbo." },
        { t: "gap", s: "If I ___ rich, I would travel around the world.", o: ["were", "am", "will be"], e: "Condicional 2: If + pasado. Con «to be», «were» es la forma estándar." },
        { t: "gap", s: "If you heat ice, it ___.", o: ["melts", "will melted", "melted"], e: "Condicional 0 (verdad general): presente + presente." },
        { t: "mc", q: "Consejo: «Yo que tú, hablaría con ella».", o: ["If I were you, I'd talk to her.", "If I am you, I will talk to her.", "If I was you, I talk to her."], e: "If I were you, I would (I'd) + verbo." },
        { t: "gap", s: "I won't go ___ you come with me.", o: ["unless", "if", "when"], e: "unless = a menos que (if … not)." },
        { t: "build", es: "Si tuviera tiempo, aprendería japonés.", en: "If I had time I would learn Japanese", x: ["have", "will", "learnt"], e: "Condicional 2: had / would learn." },
        { t: "write", es: "Si estudias, aprobarás.", ac: ["If you study you will pass", "You will pass if you study"], e: "Condicional 1: If you study, you'll pass." },
        { t: "listen", en: "What would you do if you lost your phone?", x: ["will", "lose", "did"], e: "Condicional 2: would do / lost." },
        { t: "gap", s: "If she ___ harder, she would get better marks.", o: ["studied", "studies", "will study"], e: "Condicional 2 → pasado en la parte del «if»." },
        { t: "read", p: "Our gym has a new rule: if you book a class and don't come, you will lose your place for the following week. However, if you cancel at least two hours before, nothing will happen.", q: "¿Qué pasa si cancelas con tres horas de antelación?", o: ["No pasa nada", "Pierdes la plaza de la semana siguiente", "Pagas una multa"], e: "Tres horas son más de dos: «nothing will happen»." }
      ] },
    { id: "en-b1-3", lv: "B1", t: "Verbos modales",
      tip: "<p><b>must</b>: obligación (sobre todo la que siente quien habla o normas escritas). <b>have to</b>: obligación externa.</p><p><b>mustn't</b> = está prohibido · <b>don't have to</b> = no es necesario.</p><p><b>should</b>: consejo. <b>might / may</b>: posibilidad. <b>can / could</b>: capacidad, permiso, peticiones.</p><p>Los modales van con verbo base sin «to»: you should go (no «should to go»). En pasado, must → <b>had to</b>.</p>",
      ex: [
        { t: "gap", s: "You ___ smoke here. It's forbidden.", o: ["mustn't", "don't have to", "shouldn't to"], e: "Prohibición → mustn't." },
        { t: "gap", s: "Tomorrow is Sunday, so I ___ get up early.", o: ["don't have to", "mustn't", "haven't"], e: "No es necesario → don't have to." },
        { t: "gap", s: "You look tired. You ___ go to bed early.", o: ["should", "must to", "ought"], e: "Consejo → should + verbo base (o «ought to»)." },
        { t: "gap", s: "Take an umbrella. It ___ rain later.", o: ["might", "must", "should to"], e: "Posibilidad → might / may." },
        { t: "mc", q: "«Tuve que trabajar el sábado».", o: ["I had to work on Saturday.", "I must worked on Saturday.", "I musted work on Saturday."], e: "«Must» no tiene pasado: se usa had to." },
        { t: "build", es: "¿Puedo abrir la ventana?", en: "Can I open the window", x: ["Do", "to", "a"], al: ["May I open the window", "Could I open the window"], e: "Pedir permiso: Can / Could / May I…?" },
        { t: "write", es: "No deberías comer tanto azúcar.", ac: ["You should not eat so much sugar", "You should not eat that much sugar"], e: "Consejo negativo: shouldn't. «Azúcar» es incontable → much." },
        { t: "listen", en: "You must wear a helmet on the building site", x: ["have", "should", "in"], e: "Norma obligatoria → must." },
        { t: "pairs", p: [["must", "deber (obligación)"], ["should", "deber (consejo)"], ["might", "quizá"], ["can", "poder"], ["have to", "tener que"]] },
        { t: "read", p: "SWIMMING POOL RULES. Children under 12 must be with an adult. You don't have to bring a towel; we provide them. You mustn't eat or drink in the pool area.", q: "Según el cartel, ¿qué es cierto?", o: ["No hace falta traer toalla", "Está prohibido traer toalla", "Los niños de 10 años pueden entrar solos"], e: "«You don't have to bring a towel» = no es necesario, no que esté prohibido." }
      ] },
    /* ───────────── B2 ───────────── */
    { id: "en-b2-1", lv: "B2", t: "La voz pasiva",
      tip: "<p><b>be + participio</b> en el tiempo que toque: is made · was built · has been sold · will be announced · is being repaired · must be done.</p><p>El agente va con <b>by</b>: written by my grandmother.</p><p>Pasiva impersonal: <b>It is said that</b> he is… = <b>He is said to be</b>…</p><p>Causativa: <b>have something done</b> (que te lo hagan): I had my hair cut.</p>",
      ex: [
        { t: "gap", s: "This bridge ___ in 1890.", o: ["was built", "built", "has built"], e: "Pasiva en pasado: was + participio." },
        { t: "gap", s: "The results ___ next week.", o: ["will be announced", "will announce", "are announcing"], e: "Pasiva en futuro: will be + participio." },
        { t: "gap", s: "My car ___ at the moment, so I'm taking the bus.", o: ["is being repaired", "is repairing", "has repaired"], e: "Pasiva continua: is being + participio." },
        { t: "gap", s: "English ___ in many countries.", o: ["is spoken", "speaks", "is speaking"], e: "Pasiva en presente: is spoken." },
        { t: "mc", q: "Pasa a pasiva: «Someone has stolen my bike».", o: ["My bike has been stolen.", "My bike has stolen.", "My bike was being stolen."], e: "Present perfect pasivo: has been + participio." },
        { t: "build", es: "Se dice que es el mejor chef del país.", en: "He is said to be the best chef in the country", x: ["says", "of", "that"], e: "Pasiva impersonal: He is said to be… Superlativo + in + lugar." },
        { t: "write", es: "La carta fue escrita por mi abuela.", ac: ["The letter was written by my grandmother", "The letter was written by my grandma"], e: "was written by…" },
        { t: "listen", en: "The meeting has been cancelled", x: ["was", "being", "cancel"], al: ["The meeting has been canceled"], e: "cancelled (británico) / canceled (americano)." },
        { t: "gap", s: "I had my hair ___ yesterday.", o: ["cut", "cutted", "to cut"], e: "Causativa: have + objeto + participio (cut → cut)." },
        { t: "read", p: "The Eiffel Tower was completed in 1889 for the World's Fair. At first, it was criticised by many artists, who thought it was ugly. It was supposed to be taken down after twenty years, but it was kept because it was useful as a radio antenna.", q: "¿Por qué no se desmontó la torre?", o: ["Porque era útil como antena de radio", "Porque a los artistas les gustaba", "Porque desmontarla era demasiado caro"], e: "«It was kept because it was useful as a radio antenna»." }
      ] },
    { id: "en-b2-2", lv: "B2", t: "Estilo indirecto",
      tip: "<p>Al contar lo que alguien dijo, el tiempo suele «retroceder»: am → <b>was</b>; have finished → <b>had finished</b>; will → <b>would</b>; can → <b>could</b>.</p><p>Referencias: tomorrow → <b>the next day</b>; here → <b>there</b>; today → <b>that day</b>.</p><p><b>say</b> (sin persona) vs <b>tell</b> + persona: He told <b>me</b> that…</p><p>Preguntas indirectas: orden de afirmación, sin do: She asked me where <b>I lived</b>.</p><p>Órdenes: He told me <b>(not) to</b> + verbo.</p>",
      ex: [
        { t: "gap", s: "“I am tired,” she said. → She said that she ___ tired.", o: ["was", "is being", "were"], e: "am → was." },
        { t: "gap", s: "He ___ me that he would be late.", o: ["told", "said", "spoke"], e: "tell + persona: told me." },
        { t: "gap", s: "She asked me where ___.", o: ["I lived", "did I live", "do I live"], e: "Pregunta indirecta: orden normal (sujeto + verbo), sin «did»." },
        { t: "gap", s: "“Don't touch it!” → He told me ___ it.", o: ["not to touch", "don't touch", "to not touching"], e: "Orden negativa: told me not to + verbo." },
        { t: "mc", q: "“I will call you tomorrow,” Ana said.", o: ["Ana said she would call me the next day.", "Ana said she will called me tomorrow.", "Ana said me she would call the next day."], e: "will → would; tomorrow → the next day; say no lleva persona directa." },
        { t: "build", es: "Me preguntó si tenía hambre.", en: "He asked me if I was hungry", x: ["am", "did", "had"], al: ["He asked me whether I was hungry", "She asked me if I was hungry"], e: "Pregunta sí/no indirecta: if / whether + sujeto + verbo." },
        { t: "write", es: "Dijo que había perdido las llaves.", ac: ["He said that he had lost his keys", "He said he had lost his keys", "She said that she had lost her keys", "She said she had lost her keys", "He said that he had lost the keys", "He said he had lost the keys", "She said that she had lost the keys", "She said she had lost the keys"], e: "Pluscuamperfecto: had lost." },
        { t: "listen", en: "She told us to wait outside", x: ["said", "waiting", "for"], e: "tell + persona + to + verbo." },
        { t: "gap", s: "“We have finished,” they said. → They said they ___ finished.", o: ["had", "have", "were"], e: "have finished → had finished." },
        { t: "read", p: "Yesterday my boss called me into her office. She told me that the company was opening a new branch in Lisbon and asked me if I would be interested in managing it. She said I didn't have to decide immediately, but she needed an answer by Friday.", q: "¿Qué le dijo la jefa?", o: ["Que podía pensárselo, pero debía responder antes del viernes", "Que tenía que decidir en ese momento", "Que ya la habían trasladado a Lisboa"], e: "«I didn't have to decide immediately, but she needed an answer by Friday»." }
      ] },
    { id: "en-b2-3", lv: "B2", t: "3.º condicional y «wish»",
      tip: "<p><b>Tipo 3</b> (pasado imposible): If + past perfect, <b>would have</b> + participio. If I had known, I would have told you.</p><p><b>Mixto</b>: If I had accepted (pasado), I would live (ahora) in London.</p><p><b>I wish / If only</b> + pasado = deseo sobre el presente (I wish I were taller). + past perfect = arrepentimiento (I wish I hadn't said that). + would = queja sobre otra persona (I wish you would stop).</p><p><b>It's time</b> + sujeto + pasado: It's time we went home.</p>",
      ex: [
        { t: "gap", s: "If I had known, I ___ you.", o: ["would have told", "would told", "had told"], e: "Condicional 3: would have + participio." },
        { t: "gap", s: "If she ___ the bus, she wouldn't have been late.", o: ["hadn't missed", "didn't miss", "wouldn't miss"], e: "Condicional 3: If + past perfect." },
        { t: "gap", s: "I wish I ___ taller.", o: ["were", "am", "would be"], e: "Deseo sobre el presente: wish + pasado («were», o «was» en registro informal)." },
        { t: "gap", s: "I wish I ___ so much last night. I've got a headache.", o: ["hadn't drunk", "didn't drink", "haven't drunk"], e: "Arrepentimiento sobre el pasado: wish + past perfect." },
        { t: "mc", q: "«Si hubiera aceptado ese trabajo, ahora viviría en Londres».", o: ["If I had accepted that job, I would live in London now.", "If I accepted that job, I would have lived in London now.", "If I would have accepted that job, I would live in London now."], e: "Condicional mixto: condición pasada (had accepted) + resultado presente (would live)." },
        { t: "build", es: "Ojalá dejaras de interrumpirme.", en: "I wish you would stop interrupting me", x: ["will", "to", "interrupt"], e: "Queja: wish + would. stop + -ing." },
        { t: "write", es: "Si hubiéramos salido antes, habríamos cogido el tren.", ac: ["If we had left earlier we would have caught the train", "If we had left earlier we would have got the train", "We would have caught the train if we had left earlier"], e: "If we'd left earlier, we'd have caught the train." },
        { t: "listen", en: "If only I had listened to your advice", x: ["have", "would", "advices"], e: "If only + past perfect. «Advice» es incontable: nunca «advices»." },
        { t: "gap", s: "It's late. It's time we ___ home.", o: ["went", "go", "will go"], e: "It's time + sujeto + pasado." },
        { t: "read", p: "Looking back, Daniel regrets not studying abroad. “If I had gone to Canada with my friends, I would speak much better English now,” he says. “I wish someone had pushed me a little.”", q: "¿Qué lamenta Daniel?", o: ["No haber estudiado en el extranjero", "Haber ido a Canadá", "No tener amigos en Canadá"], e: "«regrets not studying abroad»: no fue a Canadá." }
      ] },
    /* ───────────── C1 ───────────── */
    { id: "en-c1-1", lv: "C1", t: "Inversión y énfasis",
      tip: "<p>Tras expresiones negativas o restrictivas al principio, el auxiliar va delante del sujeto: <b>Never have I</b> seen… · <b>Not only did she</b>… · <b>Hardly had I</b>… <b>when</b> · <b>No sooner had</b>… <b>than</b> · <b>Under no circumstances should</b> you… · <b>Little did they know</b>…</p><p>Condicional con inversión (formal): <b>Had I known</b> = If I had known · <b>Should you need</b> = If you need · <b>Were I</b> you.</p><p>Frases escindidas: <b>What I need is</b>… · <b>It was Ana who</b>…</p>",
      ex: [
        { t: "gap", s: "Never ___ such a beautiful sunset.", o: ["have I seen", "I have seen", "I saw"], e: "Never al principio → inversión: have I seen." },
        { t: "gap", s: "Not only ___ late, but she also forgot the documents.", o: ["did she arrive", "she arrived", "she did arrive"], e: "Not only + auxiliar + sujeto: did she arrive." },
        { t: "gap", s: "No sooner had we sat down ___ the phone rang.", o: ["than", "when", "that"], e: "No sooner … than (comparativo)." },
        { t: "gap", s: "Hardly had I closed the door ___ someone knocked.", o: ["when", "than", "then"], e: "Hardly / Scarcely … when." },
        { t: "gap", s: "___ you need any further information, please contact us.", o: ["Should", "Would", "Had"], e: "Should you need… = If you need… (muy usado en cartas formales)." },
        { t: "mc", q: "«Si lo hubiera sabido, habría venido» (inversión formal):", o: ["Had I known, I would have come.", "Had I knew, I would have come.", "If had I known, I would have come."], e: "Had + sujeto + participio, sin «if»." },
        { t: "build", es: "Bajo ninguna circunstancia debes abrir esta puerta.", en: "Under no circumstances should you open this door", x: ["must", "circumstance", "not"], e: "Under no circumstances + should + sujeto." },
        { t: "write", es: "Lo que necesito es un buen descanso.", ac: ["What I need is a good rest", "What I need is a good break"], e: "Frase escindida con «what»." },
        { t: "listen", en: "Little did they know what was about to happen", x: ["knew", "that", "will"], e: "Little did they know… = No tenían ni idea de…" },
        { t: "read", p: "Not until the final chapter does the reader discover who the narrator really is. Only then do the strange details scattered throughout the novel begin to make sense.", q: "¿Cuándo descubre el lector quién es el narrador?", o: ["En el último capítulo", "Desde el principio", "Nunca llega a saberlo"], e: "«Not until the final chapter does the reader discover…»." }
      ] },
    { id: "en-c1-2", lv: "C1", t: "Phrasal verbs y expresiones",
      tip: "<p>Un <b>phrasal verb</b> cambia de significado con la partícula: put <b>off</b> (aplazar), put <b>up with</b> (aguantar), come <b>up with</b> (idear), look <b>into</b> (investigar), turn <b>down</b> (rechazar), run <b>out of</b> (quedarse sin), get <b>over</b> (superar), carry <b>out</b> (llevar a cabo).</p><p>Algunos son separables: turn the offer down = turn down the offer.</p><p>Expresiones: a piece of cake (muy fácil), on the fence (indeciso), it's not rocket science (no es tan difícil).</p>",
      ex: [
        { t: "gap", s: "I can't ___ his rudeness any longer.", o: ["put up with", "put off", "put out"], e: "put up with = aguantar, tolerar." },
        { t: "gap", s: "We need to ___ a solution before Monday.", o: ["come up with", "come across", "come down with"], e: "come up with = idear. come across = encontrarse por casualidad; come down with = caer enfermo de." },
        { t: "gap", s: "The meeting has been ___ until next week.", o: ["put off", "put out", "put up"], e: "put off = aplazar." },
        { t: "gap", s: "The police are ___ the matter.", o: ["looking into", "looking after", "looking up to"], e: "look into = investigar. look after = cuidar; look up to = admirar." },
        { t: "mc", q: "«It's a piece of cake» significa…", o: ["Es muy fácil", "Es un trozo de tarta", "Es muy caro"], e: "Expresión: algo muy fácil." },
        { t: "mc", q: "«I'm still on the fence» significa…", o: ["Todavía estoy indeciso", "Todavía estoy en peligro", "Todavía estoy castigado"], e: "be on the fence = no decidirse entre dos opciones." },
        { t: "pairs", p: [["give up", "rendirse"], ["turn down", "rechazar"], ["run out of", "quedarse sin"], ["get over", "superar"], ["carry out", "llevar a cabo"]] },
        { t: "build", es: "Nos quedamos sin leche.", en: "We ran out of milk", x: ["run", "off", "from"], e: "run out of → pasado: ran out of." },
        { t: "write", es: "Rechazó la oferta.", ac: ["He turned down the offer", "She turned down the offer", "He turned the offer down", "She turned the offer down", "He rejected the offer", "She rejected the offer", "He declined the offer", "She declined the offer"], e: "turn down (separable), reject o decline." },
        { t: "listen", en: "It took her months to get over the flu", x: ["by", "got", "through"], e: "get over = recuperarse de." },
        { t: "gap", s: "Don't worry, it's not rocket ___.", o: ["science", "engineering", "physics"], e: "It's not rocket science = no es tan complicado." }
      ] },
    { id: "en-c1-3", lv: "C1", t: "Conectores y colocaciones",
      tip: "<p>Contraste: <b>although</b> + frase · <b>despite / in spite of</b> + sustantivo o -ing · <b>however / nevertheless</b> unen dos oraciones · <b>whereas</b> contrapone dos datos.</p><p>Causa y consecuencia: <b>owing to / due to</b> + sustantivo · <b>therefore, consequently, hence</b>.</p><p>Colocaciones: <b>make</b> a decision · <b>do</b> research · <b>meet</b> a deadline · <b>take</b> into account · <b>bear</b> in mind · <b>raise</b> awareness.</p>",
      ex: [
        { t: "gap", s: "___ the heavy rain, the match went ahead.", o: ["Despite", "Although", "However"], e: "Despite + sustantivo. Although necesitaría una frase: Although it rained heavily…" },
        { t: "gap", s: "___ it was late, she kept working.", o: ["Although", "Despite", "In spite"], e: "Although + sujeto + verbo." },
        { t: "gap", s: "Prices have risen sharply. ___, demand remains high.", o: ["Nevertheless", "Despite", "Whereas"], e: "Nevertheless / However al inicio de la segunda oración." },
        { t: "gap", s: "We need to ___ a decision by tomorrow.", o: ["make", "do", "get"], e: "make a decision (en inglés británico también «take a decision»)." },
        { t: "gap", s: "She has ___ extensive research on climate migration.", o: ["done", "made", "taken"], e: "do research (o carry out research)." },
        { t: "gap", s: "Applicants must ___ the deadline of 30 June.", o: ["meet", "arrive", "fulfil"], e: "meet a deadline = cumplir un plazo." },
        { t: "mc", q: "¿Cuál es la más adecuada para un ensayo formal?", o: ["The results were therefore inconclusive.", "So, the results were kind of inconclusive.", "The results weren't really clear, you know."], e: "Registro formal: therefore, sin muletillas coloquiales." },
        { t: "build", es: "Deberíamos tener en cuenta todas las opiniones.", en: "We should take all opinions into account", x: ["count", "in", "have"], al: ["We should take into account all opinions"], e: "take something into account." },
        { t: "write", es: "Ten en cuenta que la tienda cierra a las ocho.", ac: ["Bear in mind that the shop closes at eight", "Bear in mind the shop closes at eight", "Keep in mind that the shop closes at eight", "Keep in mind the shop closes at eight", "Bear in mind that the store closes at eight", "Keep in mind that the store closes at eight"], e: "bear in mind / keep in mind." },
        { t: "listen", en: "Owing to a technical fault, the flight was delayed", x: ["Due", "delay", "for"], e: "Owing to + sustantivo = debido a." },
        { t: "read", p: "While remote work offers employees greater flexibility, it can also blur the boundaries between professional and personal life. Some studies suggest that productivity rises; others, however, point to increased isolation. Consequently, many companies are now opting for hybrid models.", q: "¿Qué hacen muchas empresas, según el texto?", o: ["Optar por modelos híbridos", "Eliminar el teletrabajo", "Pasar todo al teletrabajo"], e: "«Consequently, many companies are now opting for hybrid models»." }
      ] }
  ],
  /* Test de nivel: 5 preguntas por nivel. Hace falta 4/5 para dar el nivel por superado. */
  test: {
    A1: [
      { t: "gap", s: "Where ___ you from?", o: ["are", "is", "do"], e: "Where are you from?" },
      { t: "gap", s: "There ___ two apples on the table.", o: ["are", "is", "have"], e: "There are + plural." },
      { t: "gap", s: "He ___ football on Saturdays.", o: ["plays", "play", "playing"], e: "3.ª persona → plays." },
      { t: "mc", q: "«It's half past seven» significa…", o: ["Son las siete y media", "Son las seis y media", "Son las siete menos cuarto"], e: "half past seven = 7:30." },
      { t: "lmc", say: "I usually have dinner at nine", q: "¿Qué has oído?", o: ["Normalmente ceno a las nueve", "Normalmente desayuno a las nueve", "Nunca ceno a las nueve"], e: "have dinner = cenar." }
    ],
    A2: [
      { t: "gap", s: "When I was a child, I ___ in a small village.", o: ["lived", "have lived", "was live"], e: "Etapa terminada → pasado simple." },
      { t: "gap", s: "There isn't ___ milk in the fridge.", o: ["any", "some", "many"], e: "Negativa con incontable → any." },
      { t: "gap", s: "This book is ___ interesting than the film.", o: ["more", "most", "much"], e: "more + adjetivo largo + than." },
      { t: "gap", s: "What ___ you doing when I called?", o: ["were", "did", "was"], e: "Pasado continuo: were you doing." },
      { t: "read", p: "Dear Sam, I'm sorry I can't come to your party on Saturday. My cousin is getting married that day. Can we meet next week instead? Love, Kate", q: "¿Por qué no puede ir Kate?", o: ["Tiene una boda familiar", "Está enferma", "Trabaja el sábado"], e: "«My cousin is getting married that day»." }
    ],
    B1: [
      { t: "gap", s: "I ___ here since March.", o: ["have worked", "work", "am working"], e: "since + present perfect." },
      { t: "gap", s: "If I ___ you, I would accept the offer.", o: ["were", "am", "would be"], e: "If I were you…" },
      { t: "gap", s: "You ___ pay. The museum is free.", o: ["don't have to", "mustn't", "can't"], e: "No es necesario → don't have to." },
      { t: "gap", s: "She is used to ___ early.", o: ["getting up", "get up", "got up"], e: "be used to + -ing = estar acostumbrado a." },
      { t: "lmc", say: "I've been waiting for over an hour", q: "¿Qué has oído?", o: ["Lleva más de una hora esperando", "Esperará una hora más", "Esperó solo una hora"], e: "Present perfect continuous: lleva … esperando." }
    ],
    B2: [
      { t: "gap", s: "The new hospital ___ by the end of next year.", o: ["will have been built", "will be building", "has been built"], e: "Futuro perfecto pasivo con «by the end of»." },
      { t: "gap", s: "She asked me what time ___.", o: ["the train left", "did the train leave", "does the train leave"], e: "Pregunta indirecta: orden de afirmación." },
      { t: "gap", s: "If he had taken the medicine, he ___ better now.", o: ["would feel", "would have felt", "will feel"], e: "Mixto: condición pasada, resultado presente (now)." },
      { t: "gap", s: "I'd rather you ___ smoke in the house.", o: ["didn't", "don't", "won't"], e: "I'd rather + otra persona + pasado." },
      { t: "read", p: "Although the city council insists that the new parking fees are intended to reduce traffic, critics argue that the measure will mainly hurt small shops in the centre, whose customers may simply choose to shop online instead.", q: "¿Qué temen los críticos?", o: ["Que perjudique al pequeño comercio", "Que aumente el tráfico", "Que suban los precios en internet"], e: "«will mainly hurt small shops in the centre»." }
    ],
    C1: [
      { t: "gap", s: "Scarcely ___ the stage when the lights went out.", o: ["had she stepped onto", "she had stepped onto", "did she stepped onto"], e: "Scarcely + had + sujeto + participio … when." },
      { t: "gap", s: "The proposal was rejected on the ___ that it was too costly.", o: ["grounds", "causes", "motives"], e: "on the grounds that = alegando que." },
      { t: "gap", s: "Had it not been for your help, I ___ finished on time.", o: ["would never have", "would never", "had never"], e: "Had it not been for… = Si no hubiera sido por… + would have + participio." },
      { t: "gap", s: "It is high time the government ___ action.", o: ["took", "takes", "will take"], e: "It's (high) time + pasado." },
      { t: "read", p: "The author's argument, compelling as it may seem at first glance, rests on a number of assumptions that are never made explicit, let alone justified.", q: "¿Qué opina quien escribe del argumento?", o: ["Parece convincente, pero se apoya en supuestos no justificados", "Es convincente y está bien fundamentado", "Es explícito pero aburrido"], e: "«compelling as it may seem» = por convincente que parezca; «let alone justified» = y mucho menos justificados." }
    ]
  }
};

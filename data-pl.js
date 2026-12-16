/* MioLingo · Polaco para hispanohablantes (A1 → B2, MCER).
   Formato del examen estatal de polaco como lengua extranjera (certyfikatpolski.pl).
   Aprobado oficial (adultos): A1 y A2, 50 % en la parte escrita; B1, 50 % en cada módulo; B2, 60 % en cada módulo.
   En cada ejercicio la PRIMERA opción es la correcta; la app las baraja. */
window.ML = window.ML || { courses: {} };
ML.courses.pl = { id: "pl", name: "Polaco", native: "Polski", voice: "pl-PL", dir: "ltr", color: "#dc143c",
    exams: { A1: "Certificado estatal de polaco como lengua extranjera A1", A2: "Certificado estatal A2", B1: "Certificado estatal B1", B2: "Certificado estatal B2", C1: "Certificado estatal C1" },
    links: [["Certificación estatal de polaco", "https://certyfikatpolski.pl/"]],
    levels: ["A1", "A2", "B1", "B2"],
    grade: { max: 100, pct: true, pass: { A1: 50, A2: 50, B1: 50, B2: 60 }, src: "examen estatal de polaco, en porcentaje" },
    units: [
    { id: "pl-a1-1", lv: "A1", t: "Saludos y presentarse",
      tip: "<p>Presentarse: <b>Mam na imię</b> Ana (o <b>Nazywam się</b> Ana).</p><p><b>być</b> (ser): ja <b>jestem</b>, ty <b>jesteś</b>, on/ona <b>jest</b>.</p><p>El polaco tiene casos: tras «jestem», la profesión cambia: <b>Jestem studentem</b> / <b>studentką</b>.</p><p><b>Cześć</b> es informal; <b>Dzień dobry</b>, formal.</p>",
      ex: [
        { t: "pairs", p: [["cześć", "hola (informal)"], ["dziękuję", "gracias"], ["do widzenia", "adiós"], ["tak", "sí"], ["nie", "no"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["Mam na imię Ana.", "Jestem imię Ana.", "Mam imię na Ana."], e: "Mam na imię… = literalmente «tengo de nombre…»." },
        { t: "gap", s: "Ja ___ z Hiszpanii.", o: ["jestem", "jest", "jesteś"], e: "ja jestem, ty jesteś, on jest." },
        { t: "mc", q: "«Jak się masz?» significa…", o: ["¿Qué tal estás?", "¿Cómo te llamas?", "¿Dónde vives?"], e: "Respuesta: Dobrze, dziękuję (bien, gracias)." },
        { t: "build", es: "Soy estudiante (hombre).", w: ["Jestem", "studentem"], x: ["student", "jest", "studentka"], e: "Tras «jestem», caso instrumental: studentem (mujer: studentką)." },
        { t: "listen", say: "Miło mi cię poznać.", w: ["Miło", "mi", "cię", "poznać"], x: ["ja", "się", "jest"], e: "Encantado/a de conocerte." },
        { t: "write", es: "Gracias.", ac: ["Dziękuję", "Dzięki"], e: "Dziękuję (informal: dzięki)." }
      ] },
    { id: "pl-a1-2", lv: "A1", t: "Familia, género y mieć",
      tip: "<p>Género: <b>-consonante</b> masculino (brat), <b>-a</b> femenino (siostra), <b>-o/-e</b> neutro (dziecko).</p><p>Posesivos: <b>mój</b> brat, <b>moja</b> siostra, <b>moje</b> dziecko.</p><p><b>mieć</b> (tener): ja <b>mam</b>, ty <b>masz</b>, on/ona <b>ma</b>. Tras «mieć» va el acusativo; con negación, el genitivo: Nie mam <b>brata</b>.</p>",
      ex: [
        { t: "pairs", p: [["mama", "mamá"], ["tata", "papá"], ["brat", "hermano"], ["siostra", "hermana"], ["dziecko", "niño/a, hijo/a"]] },
        { t: "gap", s: "To jest ___ siostra.", o: ["moja", "mój", "moje"], e: "siostra (femenino) → moja." },
        { t: "gap", s: "Ja ___ dwóch braci.", o: ["mam", "ma", "masz"], e: "mieć: ja mam." },
        { t: "gap", s: "Nie mam ___.", o: ["brata", "brat", "bratem"], e: "Negación → genitivo: brata." },
        { t: "gap", s: "Ile ___ lat?", o: ["masz", "jesteś", "mam"], e: "La edad va con mieć: Ile masz lat?" },
        { t: "mc", q: "«Mam dwadzieścia lat» significa…", o: ["Tengo veinte años", "Tengo dos hermanos", "Son las ocho"], e: "lat = años (tras números a partir de 5)." },
        { t: "build", es: "Mi madre es médica.", w: ["Moja", "mama", "jest", "lekarką"], x: ["Mój", "lekarka"], e: "Tras «jest» + sustantivo: instrumental (lekarką)." },
        { t: "listen", say: "Mam siostrę i brata.", w: ["Mam", "siostrę", "i", "brata"], x: ["siostra", "brat"], e: "Acusativo: siostrę, brata." },
        { t: "write", es: "Tengo un perro.", ac: ["Mam psa"], e: "pies → acusativo: psa." },
        { t: "read", p: "Cześć! Mam na imię Ola. Mam 16 lat i mieszkam w Krakowie z rodzicami i bratem Piotrem. Piotr ma 10 lat.", q: "¿Cuántos años tiene Piotr?", o: ["10", "16", "6"], e: "Piotr ma 10 lat." }
      ] },
    { id: "pl-a1-3", lv: "A1", t: "Rutina, horas y comida",
      tip: "<p>Conjugaciones: <b>-am</b> (czytam, czytasz, czyta), <b>-ę/-isz</b> (mówię, mówisz, mówi), <b>-ę/-esz</b> (piszę, piszesz, pisze).</p><p>Horas: <b>Która jest godzina?</b> – <b>Jest ósma</b>. A las ocho: <b>o ósmej</b>.</p><p>Reflexivos con <b>się</b>: Budzę <b>się</b> o siódmej.</p>",
      ex: [
        { t: "pairs", p: [["chleb", "pan"], ["woda", "agua"], ["herbata", "té"], ["kawa", "café"], ["zupa", "sopa"]] },
        { t: "gap", s: "Ja ___ po polsku.", o: ["mówię", "mówi", "mówisz"], e: "mówić: ja mówię." },
        { t: "gap", s: "Ty ___ książkę?", o: ["czytasz", "czytam", "czyta"], e: "czytać: ty czytasz." },
        { t: "gap", s: "Budzę ___ o siódmej.", o: ["się", "sobie", "mnie"], e: "Reflexivo: budzić się." },
        { t: "gap", s: "Poproszę ___ kawę.", o: ["jedną", "jedna", "jeden"], e: "kawa → acusativo femenino: jedną kawę." },
        { t: "mc", q: "«Jest wpół do ósmej» es…", o: ["Las 7:30", "Las 8:30", "Las 8:00"], e: "wpół do ósmej = media hacia las ocho." },
        { t: "build", es: "Por la mañana bebo café.", w: ["Rano", "piję", "kawę"], x: ["kawa", "pije"], e: "pić: ja piję; acusativo: kawę." },
        { t: "listen", say: "O której zaczyna się lekcja?", w: ["O", "której", "zaczyna", "się", "lekcja"], x: ["Kiedy", "lekcję"], e: "O której…? = ¿A qué hora…?" },
        { t: "write", es: "No como carne.", ac: ["Nie jem mięsa", "Ja nie jem mięsa"], e: "Negación → genitivo: mięsa." },
        { t: "read", p: "Apteka. Poniedziałek–piątek: 8:00–20:00. Sobota: 9:00–14:00. Niedziela: nieczynne.", q: "¿Cuándo está cerrada la farmacia?", o: ["El domingo", "El sábado", "El lunes"], e: "niedziela: nieczynne (cerrado)." }
      ] },
    { id: "pl-a2-1", lv: "A2", t: "Pasado y aspecto",
      tip: "<p>Pasado: <b>-łem/-łam</b> (yo), <b>-łeś/-łaś</b> (tú), <b>-ł/-ła</b> (él/ella): byłem, byłam.</p><p>Aspecto: imperfectivo = proceso o hábito (czytać); perfectivo = acción acabada (przeczytać).</p><p>Wczoraj <b>czytałem</b> książkę (estuve leyendo) / <b>Przeczytałem</b> ją (la terminé).</p>",
      ex: [
        { t: "gap", s: "Wczoraj Anna ___ w kinie.", o: ["była", "był", "byli"], e: "Anna (femenino) → była." },
        { t: "gap", s: "Ja (hombre) ___ w domu cały dzień.", o: ["byłem", "byłam", "był"], e: "yo, masculino → byłem." },
        { t: "gap", s: "Już ___ ten list. Proszę, tu jest.", o: ["napisałem", "pisałem codziennie", "piszę"], e: "Resultado acabado → perfectivo." },
        { t: "gap", s: "Kiedyś często ___ na basen.", o: ["chodziłam", "poszłam", "pójdę"], e: "Hábito → imperfectivo." },
        { t: "mc", q: "«Przeczytałam książkę» significa…", o: ["Terminé de leer el libro (mujer)", "Leía el libro (hombre)", "Leeré el libro"], e: "Perfectivo, femenino." },
        { t: "gap", s: "Co ___ w weekend? (tú, mujer)", o: ["robiłaś", "robiłeś", "robiła"], e: "tú, femenino → -łaś." },
        { t: "build", es: "Ayer vimos una película.", w: ["Wczoraj", "oglądaliśmy", "film"], x: ["oglądałem", "filmu"], e: "nosotros → -liśmy." },
        { t: "listen", say: "Wczoraj kupiłam nową sukienkę.", w: ["Wczoraj", "kupiłam", "nową", "sukienkę"], x: ["kupiłem", "nowa"], e: "Mujer → kupiłam; acusativo: nową sukienkę." },
        { t: "write", es: "Ayer estuve en casa (mujer).", ac: ["Wczoraj byłam w domu", "Byłam wczoraj w domu"], e: "byłam w domu." },
        { t: "read", p: "Kochana Kasiu! Urlop był super. Codziennie pływaliśmy w morzu i jedliśmy dużo ryb. Tylko w środę padał deszcz. Buziaki, Ola", q: "¿Qué pasó el miércoles?", o: ["Llovió", "Nadaron", "Comieron pescado"], e: "w środę padał deszcz." }
      ] },
    { id: "pl-a2-2", lv: "A2", t: "Ciudad, transporte y casos",
      tip: "<p>¿Dónde? → <b>w / na</b> + locativo: w Warszaw<b>ie</b>, na poczc<b>ie</b>.</p><p>¿Adónde? → <b>do</b> + genitivo (do sklepu) o <b>na</b> + acusativo (na pocztę).</p><p>Transporte: <b>autobusem</b>, <b>tramwajem</b> (instrumental). <b>iść</b> = a pie / <b>jechać</b> = en vehículo.</p>",
      ex: [
        { t: "gap", s: "Mieszkam w ___.", o: ["Warszawie", "Warszawa", "Warszawę"], e: "Locativo: w Warszawie." },
        { t: "gap", s: "Jadę do ___.", o: ["Krakowa", "Kraków", "Krakowie"], e: "do + genitivo: do Krakowa." },
        { t: "gap", s: "Ona pracuje na ___.", o: ["poczcie", "poczta", "pocztę"], e: "na + locativo: na poczcie." },
        { t: "gap", s: "Jeżdżę do pracy ___.", o: ["autobusem", "autobus", "autobusie"], e: "Medio → instrumental: autobusem." },
        { t: "gap", s: "Teraz ___ do sklepu pieszo.", o: ["idę", "jadę", "chodzę codziennie"], e: "A pie, ahora → iść: idę." },
        { t: "mc", q: "«Prosto, potem w prawo» significa…", o: ["Recto y luego a la derecha", "A la izquierda y luego recto", "Aquí al lado"], e: "w prawo = a la derecha; w lewo = a la izquierda." },
        { t: "build", es: "La farmacia está al lado del banco.", w: ["Apteka", "jest", "obok", "banku"], x: ["bank", "w"], e: "obok + genitivo: obok banku." },
        { t: "listen", say: "Jak dojechać do dworca?", w: ["Jak", "dojechać", "do", "dworca"], x: ["dworzec", "gdzie"], e: "do + genitivo: do dworca." },
        { t: "write", es: "Voy en tranvía.", ac: ["Jadę tramwajem"], e: "jechać + instrumental." },
        { t: "read", p: "Uwaga! Od 3 do 10 maja autobus nr 5 nie zatrzymuje się na Rynku. Prosimy korzystać z przystanku „Park”.", q: "¿Qué deben hacer los pasajeros?", o: ["Usar la parada «Park»", "Coger el autobús 3", "Esperar hasta el 10 de mayo"], e: "korzystać z przystanku „Park”." }
      ] },
    { id: "pl-a2-3", lv: "A2", t: "Gustos y comparar",
      tip: "<p><b>lubić</b> + acusativo: Lubię <b>kawę</b>. <b>podobać się</b>: Podoba mi się to miasto.</p><p>Comparativo: <b>-szy / bardziej</b>: tańszy, bardziej interesujący. Irregulares: dobry → <b>lepszy</b>, zły → <b>gorszy</b>.</p><p>«Que» = <b>niż</b> o <b>od</b> + genitivo: starszy <b>od</b> brata.</p>",
      ex: [
        { t: "gap", s: "Lubię ___.", o: ["herbatę", "herbata", "herbaty"], e: "lubić + acusativo: herbatę." },
        { t: "gap", s: "Ten film bardzo mi się ___.", o: ["podoba", "podobają", "lubi"], e: "Sujeto singular → podoba." },
        { t: "gap", s: "Pociąg jest szybszy ___ autobus.", o: ["niż", "jak", "że"], e: "Comparativo + niż." },
        { t: "gap", s: "Ta restauracja jest ___ niż tamta.", o: ["lepsza", "dobrsza", "bardziej dobra"], e: "dobra → lepsza." },
        { t: "gap", s: "Mój brat jest starszy ___ mnie.", o: ["ode", "niż mnie", "jak"], e: "od + genitivo (ante «mnie»: ode mnie)." },
        { t: "mc", q: "«Najlepszy» significa…", o: ["El mejor", "Mejor que", "Bastante bueno"], e: "naj- + comparativo = superlativo." },
        { t: "build", es: "Este piso es más barato que aquel.", w: ["To", "mieszkanie", "jest", "tańsze", "niż", "tamto"], x: ["jak", "tanie"], e: "tani → tańszy (neutro: tańsze)." },
        { t: "listen", say: "Wolę morze niż góry.", w: ["Wolę", "morze", "niż", "góry"], x: ["Lubię", "jak"], e: "woleć = preferir." },
        { t: "write", es: "Me gusta leer.", ac: ["Lubię czytać"], e: "lubić + infinitivo." },
        { t: "read", p: "Mieszkanie A: 40 m², 3000 zł miesięcznie, centrum. Mieszkanie B: 55 m², 2600 zł miesięcznie, 20 minut od centrum.", q: "¿Qué es cierto?", o: ["El B es más grande y más barato", "El A es más grande", "El B está en el centro"], e: "B: 55 m² y 2600 zł." }
      ] },
    { id: "pl-b1-1", lv: "B1", t: "Futuro, condicional y subordinadas",
      tip: "<p>Futuro imperfectivo: <b>będę</b> + infinitivo o + forma en -ł (będę czytać / będę czytał). Perfectivo: forma de presente con valor futuro (przeczytam).</p><p>Condicional: <b>-łbym / -łabym</b>: Chciałbym… Gdybym miał czas, <b>pojechałbym</b>.</p><p><b>że</b> (que), <b>żeby</b> (para que / que + deseo), <b>jeśli</b> (si), <b>gdy/kiedy</b> (cuando).</p>",
      ex: [
        { t: "gap", s: "Jutro ___ pracować cały dzień.", o: ["będę", "byłem", "będzie"], e: "Futuro imperfectivo: będę + infinitivo." },
        { t: "gap", s: "Kiedy ___ studia, pojadę do Hiszpanii.", o: ["skończę", "kończę codziennie", "kończyłem"], e: "Acción futura única → perfectivo: skończę." },
        { t: "gap", s: "Gdybym miał czas, ___ ci.", o: ["pomógłbym", "pomogę", "pomagam"], e: "Condicional: pomógłbym." },
        { t: "gap", s: "Chcę, ___ przyszedł.", o: ["żebyś", "że", "jeśli"], e: "Deseo sobre otro → żeby (+ persona: żebyś)." },
        { t: "gap", s: "Powiedział, ___ przyjdzie jutro.", o: ["że", "żeby", "gdyby"], e: "Discurso indirecto → że." },
        { t: "mc", q: "«Chciałabym kawę» significa…", o: ["Quisiera un café (mujer)", "Quise un café", "Querré un café"], e: "Condicional de cortesía, femenino." },
        { t: "build", es: "Si llueve, nos quedaremos en casa.", w: ["Jeśli", "będzie", "padać,", "zostaniemy", "w", "domu"], x: ["Gdyby", "został"], e: "Condición real → jeśli + futuro." },
        { t: "listen", say: "Zadzwonię do ciebie, kiedy wrócę do domu.", w: ["Zadzwonię", "do", "ciebie,", "kiedy", "wrócę", "do", "domu"], x: ["dzwonię", "wracam"], e: "Futuro perfectivo en ambas partes." },
        { t: "write", es: "Me gustaría vivir en Polonia (hombre).", ac: ["Chciałbym mieszkać w Polsce"], e: "Chciałbym + infinitivo; locativo: w Polsce." },
        { t: "read", p: "Według sondażu siedmiu na dziesięciu Polaków chciałoby pracować z domu przynajmniej dwa dni w tygodniu. Wiele firm nadal jednak woli pracę w biurze.", q: "¿Qué prefieren muchas empresas?", o: ["El trabajo en la oficina", "El teletrabajo total", "Dos días libres"], e: "woli pracę w biurze." }
      ] },
    { id: "pl-b1-2", lv: "B1", t: "Verbos de movimiento con prefijos",
      tip: "<p>Prefijos: <b>przy-</b> (llegar), <b>wy-</b> (salir), <b>w-/wej-</b> (entrar), <b>prze-</b> (cruzar), <b>za-</b> (pasarse por), <b>od-</b> (alejarse).</p><p>Ona <b>przyszła</b> do domu. On <b>wyszedł</b> z biura. <b>Wpadnę</b> do ciebie wieczorem.</p>",
      ex: [
        { t: "gap", s: "Tata już ___ do domu.", o: ["przyszedł", "wyszedł z", "odszedł"], e: "Llegar → przyjść: przyszedł." },
        { t: "gap", s: "Nie ma jej, ___ do pracy.", o: ["wyszła", "przyszła", "weszła"], e: "Salir/irse → wyjść: wyszła." },
        { t: "gap", s: "Uważaj, kiedy ___ przez ulicę!", o: ["przechodzisz", "przychodzisz", "wychodzisz"], e: "Cruzar → przechodzić." },
        { t: "gap", s: "Pociąg ___ z Warszawy o ósmej.", o: ["odjeżdża", "przyjeżdża do", "wjeżdża"], e: "Partir → odjeżdżać." },
        { t: "gap", s: "Co roku ___ nad morze.", o: ["jeździmy", "jedziemy teraz", "pojedziemy wczoraj"], e: "Hábito → jeździć." },
        { t: "mc", q: "«Wyjście» en un cartel significa…", o: ["Salida", "Entrada", "Paso prohibido"], e: "wejście = entrada." },
        { t: "build", es: "Entró en la habitación.", w: ["Wszedł", "do", "pokoju"], x: ["Wyszedł", "pokój"], e: "wejść do + genitivo." },
        { t: "listen", say: "Wyszedł z domu o ósmej rano.", w: ["Wyszedł", "z", "domu", "o", "ósmej", "rano"], x: ["Wszedł", "do"], e: "wyjść z + genitivo." },
        { t: "write", es: "Ella llegó ayer (en vehículo).", ac: ["Przyjechała wczoraj", "Ona przyjechała wczoraj", "Wczoraj przyjechała"], e: "przyjechać → przyjechała." },
        { t: "read", p: "Muzeum, które zostało otwarte w 1902 roku, jest zamknięte z powodu remontu do marca. Książki z biblioteki muzeum można oddać w filii przy dworcu.", q: "¿Dónde se pueden devolver los libros?", o: ["En la sucursal junto a la estación", "En el museo", "No se pueden devolver hasta marzo"], e: "w filii przy dworcu." }
      ] },
    { id: "pl-b1-3", lv: "B1", t: "Relativas con «który» y opinar",
      tip: "<p><b>który / która / które</b> concuerda con el antecedente y toma el caso de su función: dziewczyna, <b>którą</b> znam…</p><p>Opinar: <b>Moim zdaniem</b>, <b>Uważam, że</b>, <b>Z jednej strony … z drugiej strony</b>.</p>",
      ex: [
        { t: "gap", s: "To dziewczyna, ___ wczoraj widziałem.", o: ["którą", "która", "której"], e: "Objeto directo femenino → acusativo: którą." },
        { t: "gap", s: "To dom, w ___ mieszkam.", o: ["którym", "który", "którego"], e: "w + locativo: w którym." },
        { t: "gap", s: "Kolega, ___ pomogłem, podziękował mi.", o: ["któremu", "który", "którego"], e: "pomóc + dativo: któremu." },
        { t: "gap", s: "Książka, ___ leży na stole, jest moja.", o: ["która", "którą", "który"], e: "Sujeto femenino → która." },
        { t: "gap", s: "___ zdaniem, to dobry pomysł.", o: ["Moim", "Mój", "Mojej"], e: "Moim zdaniem = en mi opinión." },
        { t: "mc", q: "«Uważam, że on ma rację» significa…", o: ["Creo que tiene razón", "Tengo cuidado con él", "Dudo que tenga razón"], e: "uważać, że = considerar que." },
        { t: "build", es: "El hombre con el que hablé es médico.", w: ["Człowiek,", "z", "którym", "rozmawiałem,", "jest", "lekarzem"], x: ["który", "lekarz"], e: "z + instrumental: z którym." },
        { t: "listen", say: "Z jednej strony to wygodne, z drugiej strony drogie.", w: ["Z", "jednej", "strony", "to", "wygodne,", "z", "drugiej", "strony", "drogie"], x: ["pierwszej", "tanie"], e: "Estructura de argumentación." },
        { t: "write", es: "En mi opinión, es caro.", ac: ["Moim zdaniem to jest drogie", "Moim zdaniem, to jest drogie", "Moim zdaniem to drogie", "Moim zdaniem, to drogie"], e: "Moim zdaniem to (jest) drogie." },
        { t: "read", p: "Wiele miast zastanawia się, czy zakazać wjazdu samochodów do centrum. Zwolennicy mówią, że powietrze będzie czystsze. Krytycy uważają, że sklepy stracą klientów.", q: "¿Qué temen los críticos?", o: ["Que las tiendas pierdan clientes", "Que el aire empeore", "Que haya más coches"], e: "sklepy stracą klientów." }
      ] },
    { id: "pl-b2-1", lv: "B2", t: "Pasiva y participios",
      tip: "<p>Pasiva: <b>zostać</b> (acción) o <b>być</b> (estado) + participio: Most <b>został zbudowany</b> w 1950 roku.</p><p>Participios: czytający (que lee), przeczytany (leído). Gerundios: <b>czytając</b> (leyendo), <b>przeczytawszy</b> (tras leer).</p><p>Impersonal con <b>-no/-to</b>: Zbudowano most (se construyó).</p>",
      ex: [
        { t: "gap", s: "Most ___ zbudowany w 1950 roku.", o: ["został", "zostało", "była"], e: "Acción pasada → został + participio." },
        { t: "gap", s: "Sklep jest ___ w niedzielę.", o: ["zamknięty", "zamykający", "zamknął"], e: "Estado → być + participio pasivo." },
        { t: "gap", s: "Słuchał muzyki, ___ kolację.", o: ["gotując", "ugotowawszy", "gotujący"], e: "Simultaneidad → gerundio: gotując." },
        { t: "gap", s: "W zeszłym roku ___ nową szkołę.", o: ["otwarto", "otworzono się", "otwarty"], e: "Impersonal -no/-to: otwarto (se abrió)." },
        { t: "gap", s: "Wyniki ___ opublikowane w przyszłym tygodniu.", o: ["zostaną", "zostały", "są byli"], e: "Futuro pasivo: zostaną opublikowane." },
        { t: "mc", q: "«Skończywszy pracę, poszedł do domu» significa…", o: ["Tras terminar el trabajo, se fue a casa", "Mientras trabajaba, se fue", "Terminará y se irá"], e: "Gerundio anterior: skończywszy." },
        { t: "build", es: "La carta fue enviada ayer.", w: ["List", "został", "wysłany", "wczoraj"], x: ["została", "wysłała"], e: "list (masc.) → został wysłany." },
        { t: "listen", say: "Decyzja zostanie podjęta w przyszłym miesiącu.", w: ["Decyzja", "zostanie", "podjęta", "w", "przyszłym", "miesiącu"], x: ["została", "podjęty"], e: "podjąć decyzję = tomar una decisión." },
        { t: "write", es: "La tienda está cerrada.", ac: ["Sklep jest zamknięty"], e: "być + zamknięty." },
        { t: "read", p: "W związku z rosnącymi cenami energii wiele firm rozważa wprowadzenie czterodniowego tygodnia pracy. Pierwsze eksperymenty pokazały, że wydajność wcale nie musi spadać.", q: "¿Qué mostraron los experimentos?", o: ["Que la productividad no tiene por qué bajar", "Que la productividad siempre sube", "Que la energía es más barata"], e: "wydajność nie musi spadać." }
      ] },
    { id: "pl-b2-2", lv: "B2", t: "Conectores y argumentación",
      tip: "<p>Concesión: <b>chociaż / choć</b> (aunque), <b>mimo</b> + genitivo, <b>mimo że</b>, <b>jednak</b> (sin embargo).</p><p>Causa: <b>ponieważ</b>, <b>z powodu</b> + genitivo, <b>dzięki</b> + dativo (gracias a).</p><p>Cuanto más…: <b>im</b> więcej, <b>tym</b> lepiej.</p>",
      ex: [
        { t: "gap", s: "___ deszczu poszliśmy na spacer.", o: ["Mimo", "Chociaż", "Dzięki"], e: "mimo + genitivo: mimo deszczu." },
        { t: "gap", s: "___ było późno, pracowaliśmy dalej.", o: ["Chociaż", "Mimo", "Dlatego"], e: "chociaż + oración." },
        { t: "gap", s: "Lot odwołano z powodu ___.", o: ["mgły", "mgła", "mgłę"], e: "z powodu + genitivo." },
        { t: "gap", s: "___ twojej pomocy zdałem egzamin.", o: ["Dzięki", "Z powodu", "Mimo"], e: "dzięki + dativo (positivo)." },
        { t: "gap", s: "Im więcej ćwiczysz, ___ lepiej mówisz.", o: ["tym", "niż", "jak"], e: "im …, tym …" },
        { t: "mc", q: "Sinónimo formal de «dlatego»:", o: ["w związku z tym", "jednak", "chociaż"], e: "w związku z tym = por consiguiente." },
        { t: "build", es: "No solo es caro, sino también poco práctico.", w: ["Nie", "tylko", "jest", "drogi,", "ale", "też", "mało", "praktyczny"], x: ["ani", "bardzo"], e: "nie tylko …, ale też …" },
        { t: "listen", say: "Nie da się zaprzeczyć, że media społecznościowe zmieniły nasze zachowanie.", w: ["Nie", "da", "się", "zaprzeczyć,", "że", "media", "społecznościowe", "zmieniły", "nasze", "zachowanie"], x: ["żeby", "zmienią"], e: "Nie da się zaprzeczyć = no se puede negar." },
        { t: "write", es: "A pesar del frío, salimos.", ac: ["Mimo zimna wyszliśmy", "Mimo zimna, wyszliśmy", "Pomimo zimna wyszliśmy", "Pomimo zimna, wyszliśmy"], e: "mimo + genitivo: zimna." },
        { t: "read", p: "Chociaż studia za granicą mają wiele zalet, nie należy lekceważyć kosztów. Stypendia mogą jednak znacznie je zmniejszyć.", q: "¿Qué pueden hacer las becas?", o: ["Reducir mucho los costes", "Eliminar las ventajas", "Sustituir los estudios"], e: "znacznie zmniejszyć." }
      ] },
    { id: "pl-b2-3", lv: "B2", t: "Discurso indirecto y registro formal",
      tip: "<p>En polaco el estilo indirecto <b>mantiene el tiempo</b>: Powiedział, że <b>jest</b> zmęczony.</p><p>Preguntas sí/no indirectas con <b>czy</b>: Zapytał, <b>czy</b> przyjdę.</p><p>Formal: <b>Pan/Pani</b> + 3.ª persona; cartas: <b>Szanowni Państwo</b>, <b>Z poważaniem</b>.</p>",
      ex: [
        { t: "gap", s: "Zapytał, ___ znam jego adres.", o: ["czy", "że", "jeśli"], e: "Pregunta sí/no indirecta → czy." },
        { t: "gap", s: "Powiedziała, że ___ jutro.", o: ["zadzwoni", "zadzwoniłaby", "dzwoniła"], e: "Se mantiene el futuro." },
        { t: "gap", s: "Czy ___ mi pomóc? (a usted, hombre)", o: ["może pan", "możesz pan", "możecie"], e: "Pan + 3.ª persona: może pan." },
        { t: "gap", s: "Minister oświadczył, że sytuacja ___ pod kontrolą.", o: ["jest", "byłaby", "będzie być"], e: "Presente conservado." },
        { t: "gap", s: "Prosimy o ___ dokumentów do piątku.", o: ["przesłanie", "przesłać", "przesłali"], e: "prosić o + sustantivo verbal: przesłanie." },
        { t: "mc", q: "«Z poważaniem» se usa…", o: ["Para despedirse en una carta formal", "Para saludar a un amigo", "Para pedir perdón"], e: "= Atentamente." },
        { t: "build", es: "Me preguntó si vendría.", w: ["Zapytał,", "czy", "przyjdę"], x: ["że", "jeśli"], e: "czy przyjdę." },
        { t: "listen", say: "Według rzecznika firmy wszystkie możliwości są obecnie analizowane.", w: ["Według", "rzecznika", "firmy", "wszystkie", "możliwości", "są", "obecnie", "analizowane"], x: ["były", "analizują"], e: "według + genitivo = según." },
        { t: "write", es: "Dijo que estaba cansado.", ac: ["Powiedział, że jest zmęczony", "Powiedział że jest zmęczony"], e: "Se mantiene el presente: jest zmęczony." },
        { t: "read", p: "Jak poinformował urząd miasta, w weekend należy spodziewać się poważnych utrudnień w ruchu. Kierowcom zaleca się, w miarę możliwości, omijanie centrum.", q: "¿Qué se aconseja a los conductores?", o: ["Evitar el centro si es posible", "Circular más despacio", "Aparcar en el centro"], e: "omijanie centrum = evitar el centro." }
      ] }
  ],
  test: {
    A1: [
      { t: "gap", s: "Jak masz na ___?", o: ["imię", "imienia", "imieniem"], e: "Jak masz na imię?" },
      { t: "gap", s: "To jest ___ brat.", o: ["mój", "moja", "moje"], e: "brat → mój." },
      { t: "gap", s: "Ja ___ po hiszpańsku.", o: ["mówię", "mówi", "mówią"], e: "ja mówię." },
      { t: "mc", q: "«Jestem głodny» significa…", o: ["Tengo hambre", "Tengo sed", "Tengo sueño"], e: "głodny = hambriento." },
      { t: "lmc", say: "Mieszkam w Gdańsku i pracuję w banku.", q: "¿Qué has oído?", o: ["Vive en Gdansk y trabaja en un banco", "Estudia en Gdansk", "Vive en Varsovia y trabaja en un banco"], e: "w banku = en un banco." }
    ],
    A2: [
      { t: "gap", s: "Wczoraj ona ___ w kinie.", o: ["była", "był", "jest"], e: "Femenino pasado." },
      { t: "gap", s: "Jadę do ___.", o: ["Warszawy", "Warszawie", "Warszawa"], e: "do + genitivo." },
      { t: "gap", s: "Nie mam ___.", o: ["samochodu", "samochód", "samochodem"], e: "Negación → genitivo." },
      { t: "gap", s: "Pociąg jest szybszy ___ autobus.", o: ["niż", "jak", "od"], e: "niż." },
      { t: "lmc", say: "Pociąg do Krakowa odjeżdża z peronu siódmego.", q: "¿De qué andén sale el tren?", o: ["Del 7", "Del 17", "Del 70"], e: "peron siódmy = andén 7." }
    ],
    B1: [
      { t: "gap", s: "Chcę, ___ znał prawdę.", o: ["żebyś", "że", "jeśli"], e: "Deseo sobre otro → żeby." },
      { t: "gap", s: "To miasto, w ___ się urodziłem.", o: ["którym", "który", "którego"], e: "w + locativo." },
      { t: "gap", s: "Nie ma jej, ___ do sklepu.", o: ["wyszła", "przyszła", "weszła"], e: "Salir → wyszła." },
      { t: "gap", s: "Gdybym wiedział, ___ ci.", o: ["powiedziałbym", "powiem", "mówię"], e: "Condicional." },
      { t: "lmc", say: "Chociaż hotel był drogi, obsługa w ogóle nam się nie podobała.", q: "¿Qué opinan del hotel?", o: ["Caro y con mal servicio", "Barato y con buen servicio", "Caro pero con buen servicio"], e: "nie podobała się = no les gustó." }
    ],
    B2: [
      { t: "gap", s: "Budynek ___ zbudowany w XIX wieku.", o: ["został", "zostało", "była"], e: "Pasiva: został zbudowany." },
      { t: "gap", s: "___ trudności projekt został ukończony.", o: ["Mimo", "Chociaż", "Dzięki temu"], e: "mimo + genitivo." },
      { t: "gap", s: "Zapytał, ___ przyjdę.", o: ["czy", "że", "żeby"], e: "czy." },
      { t: "gap", s: "Im szybciej zaczniemy, ___ wcześniej skończymy.", o: ["tym", "niż", "jak"], e: "im …, tym …" },
      { t: "lmc", say: "Ten środek, choć budził kontrowersje, doprowadził do wyraźnego spadku liczby wypadków.", q: "¿Qué se dice de la medida?", o: ["Fue polémica, pero redujo los accidentes", "Fue popular y no cambió nada", "Aumentó los accidentes"], e: "spadek liczby wypadków." }
    ]
  },
  exam: {
    A1: { time: 25, pass: 50, model: "Formato tipo examen estatal de polaco A1 (Komisja ds. Poświadczania Znajomości Języka Polskiego): rozumienie ze słuchu, czytanie, gramatyka. Aprobado: 50 %.", parts: [
      { name: "Rozumienie ze słuchu", items: [
        { t: "lmc", say: "Lekcja polskiego zaczyna się w poniedziałek o dziewiątej w sali szóstej.", q: "¿En qué aula es la clase?", o: ["En la 6", "En la 9", "En la 1"], e: "w sali szóstej." },
        { t: "lmc", say: "Poproszę herbatę z cytryną i pączka.", q: "¿Qué pide?", o: ["Un té con limón y un dónut", "Un café y un bocadillo", "Agua con limón"], e: "herbata z cytryną, pączek." },
        { t: "lmc", say: "Mamo, będę w domu o ósmej.", q: "¿A qué hora llega?", o: ["A las ocho", "A las siete", "A las once"], e: "o ósmej." }
      ] },
      { name: "Czytanie", items: [
        { t: "read", p: "Cześć Kasia! W sobotę mam urodziny. Przyjdź do mnie o siódmej. Przynieś, proszę, muzykę! Tomek", q: "¿Qué debe llevar Kasia?", o: ["Música", "Un regalo", "Comida"], e: "Przynieś muzykę." },
        { t: "mc", q: "¿Qué significa el cartel?", s: "ZAMKNIĘTE", o: ["Cerrado", "Abierto", "Salida"], e: "zamknięte = cerrado; otwarte = abierto." },
        { t: "mc", q: "¿Qué significa el cartel?", s: "ZAKAZ PALENIA", o: ["Prohibido fumar", "Prohibido aparcar", "Prohibido entrar"], e: "palenie = fumar." }
      ] },
      { name: "Poprawność gramatyczna", items: [
        { t: "gap", s: "My ___ w Hiszpanii.", o: ["mieszkamy", "mieszka", "mieszkam"], e: "my mieszkamy." },
        { t: "gap", s: "On ___ siostrę.", o: ["ma", "mam", "jest"], e: "on ma." },
        { t: "gap", s: "To jest ___ dziecko.", o: ["moje", "mój", "moja"], e: "dziecko (neutro) → moje." },
        { t: "gap", s: "Nie piję ___.", o: ["kawy", "kawa", "kawę"], e: "Negación → genitivo." }
      ] }
    ] },
    A2: { time: 30, pass: 50, model: "Formato tipo examen estatal de polaco A2: rozumienie ze słuchu, czytanie, gramatyka. Aprobado: 50 %.", parts: [
      { name: "Rozumienie ze słuchu", items: [
        { t: "lmc", say: "Uwaga! Pociąg z Warszawy do Gdańska jest opóźniony o dwadzieścia minut.", q: "¿Qué pasa con el tren?", o: ["Llega veinte minutos tarde", "Está cancelado", "Sale del andén 20"], e: "opóźniony = con retraso." },
        { t: "lmc", say: "Dzień dobry, tu przychodnia. Pani wizyta we wtorek jest odwołana. Czy może pani przyjść w czwartek o dziesiątej?", q: "¿Qué le proponen?", o: ["Ir el jueves a las diez", "Ir el martes a las diez", "Llamar el jueves"], e: "w czwartek o dziesiątej." },
        { t: "lmc", say: "Przymierzyłam niebieską kurtkę, ale była za mała, więc kupiłam czarną.", q: "¿Qué chaqueta compró?", o: ["La negra", "La azul", "Ninguna"], e: "kupiłam czarną." }
      ] },
      { name: "Czytanie", items: [
        { t: "read", p: "Klub konwersacyjny w każdą środę o 18:00 w bibliotece miejskiej. Wstęp wolny, kawa – 5 zł. Zapisy nie są potrzebne.", q: "¿Qué es cierto?", o: ["No hace falta apuntarse", "La entrada cuesta 5 zł", "Es solo los martes"], e: "Zapisy nie są potrzebne." },
        { t: "read", p: "Cześć Marta! Dzięki za zaproszenie. Niestety w piątek nie mogę, bo pracuję. Masz czas w niedzielę? Ola", q: "¿Por qué no puede ir Ola el viernes?", o: ["Porque trabaja", "Porque está enferma", "Porque está de viaje"], e: "bo pracuję." },
        { t: "mc", q: "¿Qué significa «Brak biletów»?", o: ["Entradas agotadas", "Entradas gratis", "Taquilla cerrada"], e: "brak = falta." }
      ] },
      { name: "Poprawność gramatyczna", items: [
        { t: "gap", s: "W zeszłym tygodniu ___ babcię.", o: ["odwiedziłem", "odwiedzam", "odwiedzę"], e: "Acción acabada → perfectivo pasado." },
        { t: "gap", s: "Restauracja jest naprzeciwko ___.", o: ["kina", "kino", "kinie"], e: "naprzeciwko + genitivo." },
        { t: "gap", s: "Mój nowy telefon jest droższy ___ stary.", o: ["niż", "jak", "że"], e: "niż." },
        { t: "gap", s: "Uczę się polskiego, bo ___ pracować w Polsce.", o: ["chcę", "chcieć", "chce"], e: "ja chcę." }
      ] }
    ] },
    B1: { time: 35, pass: 50, minPart: 50, model: "Formato tipo examen estatal de polaco B1: rozumienie ze słuchu, czytanie, gramatyka. Aprobado: 50 % en cada módulo.", parts: [
      { name: "Rozumienie ze słuchu", items: [
        { t: "lmc", say: "Z powodu wypadku autostrada A4 jest zamknięta w obu kierunkach. Kierowcom zaleca się korzystanie z objazdu.", q: "¿Qué deben hacer los conductores?", o: ["Tomar el desvío", "Esperar en la autopista", "Ir más despacio"], e: "objazd = desvío." },
        { t: "lmc", say: "Moim zdaniem to dobrze, że lekcje zaczynają się później. Rano dzieci są bardziej wyspane i lepiej się koncentrują.", q: "¿Por qué le parece bien?", o: ["Los niños se concentran mejor", "Los profesores trabajan menos", "Las clases son más cortas"], e: "lepiej się koncentrują." },
        { t: "lmc", say: "Najpierw chciałem zostać lekarzem, ale po praktykach w warsztacie zrozumiałem, że wolę pracować rękami.", q: "¿Qué descubrió?", o: ["Que prefiere un trabajo manual", "Que quiere ser médico", "Que no le gustan las prácticas"], e: "wolę pracować rękami." }
      ] },
      { name: "Czytanie", items: [
        { t: "read", pts: 2, p: "Coraz więcej młodych ludzi w dużych miastach rezygnuje z własnego samochodu. Wybierają carsharing, rower albo komunikację miejską. Na wsi natomiast bez samochodu nadal trudno się obejść.", q: "¿Qué pasa en el campo?", o: ["Sigue siendo difícil vivir sin coche", "Se usa más el carsharing", "Los jóvenes prefieren la bici"], e: "trudno się obejść bez samochodu." },
        { t: "read", pts: 2, p: "Szanowni Państwo, 12 maja kupiłem w Państwa sklepie internetowym ekspres do kawy, który niestety nie działa. Proszę o zwrot pieniędzy lub przesłanie nowego urządzenia.", q: "¿Qué pide la persona?", o: ["Que le devuelvan el dinero o le envíen otro", "Que reparen la cafetera", "Un descuento"], e: "zwrot pieniędzy lub nowe urządzenie." }
      ] },
      { name: "Poprawność gramatyczna", items: [
        { t: "cloze", title: "List do przyjaciółki", text: "Droga Julio! Bardzo się cieszę, [1] przyjedziesz do nas latem. Jeszcze nie wiem, [2] dostanę urlop w lipcu. Jak tylko się [3], od razu napiszę. Mieszkanie, [4] kupiliśmy w zeszłym roku, jest wystarczająco duże dla wszystkich. Do zobaczenia!",
          g: [{ o: ["że", "żeby", "jeśli"], e: "cieszę się, że…" }, { o: ["czy", "że", "żeby"], e: "Pregunta indirecta → czy." }, { o: ["dowiem", "dowiadywałam", "wiem"], e: "Futuro perfectivo: dowiem się." }, { o: ["które", "który", "którym"], e: "mieszkanie (neutro), objeto directo → które." }] }
      ] }
    ] },
    B2: { time: 45, pass: 60, minPart: 60, model: "Formato tipo examen estatal de polaco B2: rozumienie ze słuchu, czytanie, gramatyka. Aprobado: 60 % en cada módulo.", parts: [
      { name: "Rozumienie ze słuchu", items: [
        { t: "lmc", say: "Badania pokazują, że praca zdalna wcale nie obniża wydajności. Problem polega raczej na tym, że granica między pracą a odpoczynkiem stopniowo się zaciera.", q: "¿Cuál es el problema según el audio?", o: ["Se difumina el límite entre trabajo y ocio", "Baja la productividad", "Se trabaja menos"], e: "granica się zaciera." },
        { t: "lmc", say: "Nigdy nie myślałam, że zostanę wolontariuszką, ale odkąd pomagam w fundacji, czuję, że robię coś pożytecznego.", q: "¿Qué siente la persona?", o: ["Que hace algo útil", "Que pierde el tiempo", "Que le pagan poco"], e: "coś pożytecznego." },
        { t: "lmc", say: "Miasto postanowiło nie burzyć starej elektrowni, lecz przekształcić ją w centrum kultury.", q: "¿Qué ha decidido la ciudad?", o: ["Convertir la central en un centro cultural", "Derribar la central", "Construir otra central"], e: "nie burzyć, lecz przekształcić." }
      ] },
      { name: "Czytanie", items: [
        { t: "read", pts: 2, p: "Przez długi czas plastik uchodził za cudowny materiał: tani, lekki i niemal dowolnie formowalny. Dziś jednak przeważają wątpliwości. Mikroplastik wykryto już w wodzie pitnej, żywności, a nawet w ludzkiej krwi.", q: "¿Qué ha cambiado?", o: ["Ahora predominan las dudas", "El plástico es más caro", "Ya no hay microplástico"], e: "przeważają wątpliwości." },
        { t: "read", pts: 2, p: "Choć wiele supermarketów zrezygnowało z plastikowych reklamówek, eksperci wątpią, czy to wystarczy. Kluczowe jest ich zdaniem ograniczenie opakowań w ogóle i rozwój systemów kaucyjnych.", q: "¿Qué es clave según los expertos?", o: ["Reducir envases y desarrollar sistemas de depósito", "Prohibir solo las bolsas", "Reciclar más"], e: "ograniczenie opakowań, systemy kaucyjne." }
      ] },
      { name: "Poprawność gramatyczna", items: [
        { t: "cloze", title: "Czterodniowy tydzień pracy", text: "Czterodniowy tydzień pracy jest obecnie [1] w kilku firmach. [2] początkowego sceptycyzmu wielu pracowników jest zadowolonych. Im lepiej pracownicy wypoczywają, [3] mniej błędów popełniają. Krytycy uważają jednak, że taki model nie jest odpowiedni [4] wszystkich branż.",
          g: [{ o: ["testowany", "testujący", "testował"], e: "Pasiva de estado: jest testowany." }, { o: ["Mimo", "Chociaż", "Dzięki"], e: "mimo + genitivo." }, { o: ["tym", "niż", "jak"], e: "im …, tym …" }, { o: ["dla", "do", "na"], e: "odpowiedni dla = adecuado para." }] }
      ] }
    ] }
  }
};

/* MioLingo · Rumano para hispanohablantes (A1 → B2, MCER).
   Formato de los exámenes de rumano como lengua extranjera (Universidad Babeș-Bolyai, ILR).
   Aprobado oficial: 50 de 100 puntos (nota 5); cada una de las cinco pruebas vale 20 puntos.
   En cada ejercicio la PRIMERA opción es la correcta; la app las baraja. */
window.ML = window.ML || { courses: {} };
ML.courses.ro = { id: "ro", name: "Rumano", native: "Română", voice: "ro-RO", dir: "ltr", color: "#1e4fd8",
    exams: { A1: "Certificado de competencia lingüística (Institutul Limbii Române y universidades) A1", A2: "Certificado de competencia lingüística A2", B1: "Certificado de competencia lingüística B1", B2: "Certificado de competencia lingüística B2", C1: "Certificado de competencia lingüística C1" },
    links: [["Institutul Limbii Române", "https://www.ilr.ro/"]],
    levels: ["A1", "A2", "B1", "B2"],
    grade: { max: 100, pct: false, pass: 50, src: "examen de rumano de la Universidad Babeș-Bolyai, sobre 100" },
    units: [
    { id: "ro-a1-1", lv: "A1", t: "Saludos y presentarse",
      tip: "<p>El rumano es una lengua románica: verás muchas palabras conocidas.</p><p><b>a fi</b> (ser): eu <b>sunt</b>, tu <b>ești</b>, el/ea <b>este</b>.</p><p>Presentarse: <b>Mă numesc</b> Ana / <b>Mă cheamă</b> Ana. · <b>Sunt din</b> Spania.</p><p>¡Cuidado! <b>Îmi pare bine</b> = encantado; <b>Îmi pare rău</b> = lo siento.</p>",
      ex: [
        { t: "pairs", p: [["bună", "hola"], ["mulțumesc", "gracias"], ["la revedere", "adiós"], ["da", "sí"], ["nu", "no"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["Mă numesc Ana.", "Eu numesc Ana.", "Mă cheamă pe Ana."], e: "Mă numesc Ana o Mă cheamă Ana." },
        { t: "gap", s: "Eu ___ din Spania.", o: ["sunt", "este", "ești"], e: "eu sunt, tu ești, el este." },
        { t: "mc", q: "«Ce faci?» significa…", o: ["¿Qué tal? / ¿Qué haces?", "¿Cuántos años tienes?", "¿Dónde está?"], e: "Saludo informal muy común." },
        { t: "build", es: "Soy de España.", w: ["Sunt", "din", "Spania"], x: ["de", "este", "la"], al: ["Eu sunt din Spania"], e: "din = de (procedencia)." },
        { t: "listen", say: "Îmi pare bine.", w: ["Îmi", "pare", "bine"], x: ["rău", "eu", "sunt"], e: "Îmi pare bine = encantado/a. (Îmi pare rău = lo siento)." },
        { t: "write", es: "Gracias.", ac: ["Mulțumesc"], e: "Mulțumesc." }
      ] },
    { id: "ro-a1-2", lv: "A1", t: "Familia, artículo pospuesto y a avea",
      tip: "<p>El artículo definido va <b>pegado al final</b>: frate → frate<b>le</b> (el hermano), mamă → mam<b>a</b> (la madre), copil → copil<b>ul</b> (el niño).</p><p>Posesivos: fratele <b>meu</b>, mama <b>mea</b>.</p><p><b>a avea</b> (tener): eu <b>am</b>, tu <b>ai</b>, el/ea <b>are</b>.</p>",
      ex: [
        { t: "pairs", p: [["mama", "la madre"], ["tata", "el padre"], ["fratele", "el hermano"], ["sora", "la hermana"], ["copiii", "los niños / los hijos"]] },
        { t: "gap", s: "Eu ___ doi frați.", o: ["am", "are", "ai"], e: "a avea: eu am." },
        { t: "gap", s: "Sora ___ se numește Ioana.", o: ["mea", "meu", "mei"], e: "sora (femenino) → mea." },
        { t: "gap", s: "Fratele ___ are douăzeci de ani.", o: ["meu", "mea", "mele"], e: "fratele (masculino) → meu." },
        { t: "mc", q: "«Câți ani ai?» significa…", o: ["¿Cuántos años tienes?", "¿Cuántos hermanos tienes?", "¿Qué hora es?"], e: "La edad va con a avea, como en español." },
        { t: "mc", q: "«Copilul» significa…", o: ["El niño", "Un niño", "Los niños"], e: "copil + -ul (artículo pospuesto) = el niño." },
        { t: "build", es: "Mis padres viven en Bucarest.", w: ["Părinții", "mei", "locuiesc", "în", "București"], x: ["mea", "la"], e: "părinții mei; ciudad → în." },
        { t: "listen", say: "Am o soră și un frate.", w: ["Am", "o", "soră", "și", "un", "frate"], x: ["are", "una"], e: "o soră (fem.), un frate (masc.)." },
        { t: "write", es: "Tengo un perro.", ac: ["Am un câine", "Eu am un câine"], e: "un câine." },
        { t: "read", p: "Bună! Mă numesc Elena. Am 16 ani și locuiesc în Cluj cu părinții mei și cu fratele meu, Andrei. Andrei are 10 ani.", q: "¿Cuántos años tiene Andrei?", o: ["10", "16", "6"], e: "Andrei are 10 ani." }
      ] },
    { id: "ro-a1-3", lv: "A1", t: "Rutina, horas y comida",
      tip: "<p>Verbos: a lucra → eu lucr<b>ez</b>; a vorbi → eu vorb<b>esc</b>; a mânca → eu mănânc.</p><p>Horas: <b>Cât e ceasul?</b> – <b>E ora</b> opt. A las ocho: <b>la ora</b> opt.</p><p>Reflexivos: eu <b>mă</b> trezesc, tu <b>te</b> trezești, el <b>se</b> trezește.</p>",
      ex: [
        { t: "pairs", p: [["pâine", "pan"], ["apă", "agua"], ["ceai", "té"], ["cafea", "café"], ["supă", "sopa"]] },
        { t: "gap", s: "Eu ___ românește.", o: ["vorbesc", "vorbește", "vorbești"], e: "a vorbi: eu vorbesc." },
        { t: "gap", s: "Dimineața ___ trezesc la șapte.", o: ["mă", "se", "te"], e: "eu mă trezesc." },
        { t: "gap", s: "Noi ___ la birou.", o: ["lucrăm", "lucrează", "lucrez"], e: "noi lucrăm." },
        { t: "gap", s: "Vreau ___ cafea, vă rog.", o: ["o", "un", "una"], e: "cafea (fem.) → o cafea." },
        { t: "mc", q: "«E ora trei și jumătate» es…", o: ["Las 3:30", "Las 2:30", "Las 3:15"], e: "și jumătate = y media." },
        { t: "build", es: "Por la mañana bebo café.", w: ["Dimineața", "beau", "cafea"], x: ["bea", "ceai"], e: "a bea: eu beau." },
        { t: "listen", say: "La ce oră începe cursul?", w: ["La", "ce", "oră", "începe", "cursul"], x: ["Când", "încep"], e: "La ce oră…? = ¿A qué hora…?" },
        { t: "write", es: "No como carne.", ac: ["Nu mănânc carne", "Eu nu mănânc carne"], e: "nu mănânc." },
        { t: "read", p: "Farmacie. Luni–vineri: 8:00–20:00. Sâmbătă: 9:00–14:00. Duminică: închis.", q: "¿Cuándo está cerrada la farmacia?", o: ["El domingo", "El sábado", "El lunes"], e: "duminică: închis." }
      ] },
    { id: "ro-a2-1", lv: "A2", t: "Pasado (perfectul compus)",
      tip: "<p>Pasado hablado: <b>am / ai / a / am / ați / au</b> + participio: Eu <b>am mâncat</b>. Ea <b>a plecat</b>.</p><p>Participios: a fi → fost, a face → făcut, a vedea → văzut, a merge → mers, a scrie → scris.</p>",
      ex: [
        { t: "gap", s: "Ieri ___ fost la cinema.", o: ["am", "sunt", "a fost"], e: "eu am fost." },
        { t: "gap", s: "Noi am ___ un film bun.", o: ["văzut", "vedea", "vezut"], e: "a vedea → văzut." },
        { t: "gap", s: "Ce ai ___ în weekend?", o: ["făcut", "facut", "făcat"], e: "a face → făcut." },
        { t: "gap", s: "Ei ___ ajuns târziu.", o: ["au", "a", "am"], e: "ei au + participio." },
        { t: "gap", s: "Maria ___ plecat la Iași.", o: ["a", "au", "ai"], e: "ea a plecat." },
        { t: "mc", q: "«Am scris o scrisoare» significa…", o: ["He escrito / escribí una carta", "Escribiré una carta", "Escribo una carta"], e: "a scrie → scris." },
        { t: "build", es: "El verano pasado fuimos al mar.", w: ["Vara", "trecută", "am", "mers", "la", "mare"], x: ["merge", "au"], e: "a merge → mers." },
        { t: "listen", say: "Am cumpărat o rochie nouă.", w: ["Am", "cumpărat", "o", "rochie", "nouă"], x: ["cumpăra", "nou"], e: "rochie (fem.) → nouă." },
        { t: "write", es: "Ayer comí mucho.", ac: ["Ieri am mâncat mult", "Am mâncat mult ieri"], e: "am mâncat." },
        { t: "read", p: "Dragă Ana, vacanța a fost minunată! Am înotat în fiecare zi și am mâncat mult pește. Doar miercuri a plouat. Pupici, Ioana", q: "¿Qué pasó el miércoles?", o: ["Llovió", "Nadaron", "Comieron pescado"], e: "miercuri a plouat." }
      ] },
    { id: "ro-a2-2", lv: "A2", t: "Ciudad, preposiciones e imperfecto",
      tip: "<p>Tras preposición, normalmente <b>sin artículo</b>: pe masă (sobre la mesa), în parc. Pero con adjetivo o posesivo sí: în parcul mare.</p><p><b>Imperfectul</b> para describir y hábitos: Când eram mic, <b>mergeam</b> des la bunici.</p><p>Direcciones: <b>la dreapta</b>, <b>la stânga</b>, <b>drept înainte</b>.</p>",
      ex: [
        { t: "gap", s: "Cartea este ___ masă.", o: ["pe", "la", "în"], e: "pe = sobre." },
        { t: "gap", s: "Merg ___ doctor.", o: ["la", "în", "pe"], e: "A un lugar/persona → la doctor." },
        { t: "gap", s: "Locuiesc ___ centru.", o: ["în", "pe", "la"], e: "în centru." },
        { t: "gap", s: "Când eram copil, ___ mult fotbal.", o: ["jucam", "am jucat ieri", "joc"], e: "Hábito pasado → imperfectul." },
        { t: "gap", s: "Pe vremuri ___ la Brașov.", o: ["locuiam", "locuiesc", "voi locui"], e: "Descripción del pasado → imperfectul." },
        { t: "mc", q: "«Drept înainte» significa…", o: ["Todo recto", "A la derecha", "Enfrente"], e: "drept înainte = todo recto." },
        { t: "build", es: "La farmacia está al lado del banco.", w: ["Farmacia", "este", "lângă", "bancă"], x: ["banca", "la"], e: "lângă = al lado de (sin artículo)." },
        { t: "listen", say: "Luați-o la stânga și apoi mergeți drept înainte.", w: ["Luați-o", "la", "stânga", "și", "apoi", "mergeți", "drept", "înainte"], x: ["dreapta", "pe"], e: "la stânga = a la izquierda." },
        { t: "write", es: "Voy en autobús.", ac: ["Merg cu autobuzul", "Mă duc cu autobuzul"], e: "cu autobuzul (con artículo)." },
        { t: "read", p: "Atenție! Între 3 și 10 mai, din cauza lucrărilor, autobuzul 5 nu oprește în Piața Unirii. Vă rugăm să folosiți stația Parc.", q: "¿Qué deben hacer los pasajeros?", o: ["Usar la parada Parc", "Coger el autobús 3", "Esperar hasta el 10 de mayo"], e: "folosiți stația Parc." }
      ] },
    { id: "ro-a2-3", lv: "A2", t: "Gustos, comparar y pronombres",
      tip: "<p><b>a plăcea</b>: <b>Îmi place</b> muzica / <b>Îmi plac</b> filmele.</p><p>Comparativo: <b>mai … decât</b>: mai mare decât. Igualdad: <b>la fel de … ca</b>. Superlativo: <b>cel mai</b> / <b>cea mai</b>.</p><p>Objeto directo de persona con <b>pe</b> y pronombre doble: <b>O</b> cunosc <b>pe</b> Ana.</p>",
      ex: [
        { t: "gap", s: "Îmi ___ filmele românești.", o: ["plac", "place", "plăcea"], e: "Plural → îmi plac." },
        { t: "gap", s: "Trenul e mai rapid ___ autobuzul.", o: ["decât", "ca", "de"], e: "mai … decât." },
        { t: "gap", s: "Ana e la fel de înaltă ___ sora ei.", o: ["ca", "decât", "cum"], e: "la fel de … ca." },
        { t: "gap", s: "Bucureștiul este ___ mai mare oraș din România.", o: ["cel", "cea", "cei"], e: "oraș (neutro, masc. en singular) → cel mai." },
        { t: "gap", s: "O cunoști ___ Maria?", o: ["pe", "la", "cu"], e: "Objeto directo de persona → pe." },
        { t: "mc", q: "«Îmi pare rău» significa…", o: ["Lo siento", "Me parece mal", "Me gusta"], e: "Expresión fija: lo siento." },
        { t: "build", es: "Este piso es más barato que aquel.", w: ["Apartamentul", "acesta", "e", "mai", "ieftin", "decât", "acela"], x: ["ca", "puțin"], e: "mai ieftin decât." },
        { t: "listen", say: "Prefer marea decât muntele.", w: ["Prefer", "marea", "decât", "muntele"], x: ["ca", "îmi"], e: "a prefera … decât …" },
        { t: "write", es: "Me gusta leer.", ac: ["Îmi place să citesc"], e: "Îmi place să + subjuntivo." },
        { t: "read", p: "Apartamentul A: 50 m², 450 euro pe lună, centru. Apartamentul B: 65 m², 400 euro pe lună, la 20 de minute de centru.", q: "¿Qué es cierto?", o: ["El B es más grande y más barato", "El A es más grande", "El B está en el centro"], e: "B: 65 m², 400 euros." }
      ] },
    { id: "ro-b1-1", lv: "B1", t: "Futuro, condicional y subjuntivo",
      tip: "<p>Futuro: <b>o să</b> + subjuntivo (hablado): O să plec mâine. Formal: <b>voi</b> pleca.</p><p>Subjuntivo con <b>să</b>: Vreau <b>să merg</b>. Trebuie <b>să înveți</b>. 3.ª persona cambia: el <b>să meargă</b>, ea <b>să fie</b>.</p><p>Condicional: <b>aș / ai / ar</b> + infinitivo: Aș vrea o cafea.</p>",
      ex: [
        { t: "gap", s: "Anul viitor ___ să plec în Italia.", o: ["o", "voi", "am"], e: "Futuro hablado: o să + subjuntivo." },
        { t: "gap", s: "Vreau ___ învăț româna.", o: ["să", "că", "de"], e: "a vrea + să." },
        { t: "gap", s: "Trebuie ca el să ___ mâine.", o: ["vină", "vine", "venea"], e: "3.ª persona del subjuntivo: să vină." },
        { t: "gap", s: "___ vrea un pahar cu apă, vă rog.", o: ["Aș", "Am", "Voi"], e: "Condicional de cortesía: aș vrea." },
        { t: "gap", s: "În locul tău, ___ merge la doctor.", o: ["aș", "voi", "am"], e: "Consejo → condicional." },
        { t: "mc", q: "«Ar trebui să dormi mai mult» expresa…", o: ["Un consejo", "Una orden pasada", "Algo seguro"], e: "ar trebui = deberías." },
        { t: "build", es: "Me gustaría vivir en Rumanía.", w: ["Mi-ar", "plăcea", "să", "locuiesc", "în", "România"], x: ["îmi", "că"], e: "Mi-ar plăcea să…" },
        { t: "listen", say: "Când o să termin facultatea, o să caut de lucru în străinătate.", w: ["Când", "o", "să", "termin", "facultatea,", "o", "să", "caut", "de", "lucru", "în", "străinătate"], x: ["am", "voi"], e: "Futuro hablado en ambas partes." },
        { t: "write", es: "Podría ayudarte mañana.", ac: ["Aș putea să te ajut mâine", "Te-aș putea ajuta mâine", "Mâine aș putea să te ajut"], e: "aș putea." },
        { t: "read", p: "Potrivit unui sondaj recent, șapte din zece români ar vrea să lucreze de acasă cel puțin două zile pe săptămână. Multe firme preferă însă munca la birou.", q: "¿Qué prefieren muchas empresas?", o: ["El trabajo en la oficina", "El teletrabajo total", "Dos días libres"], e: "preferă munca la birou." }
      ] },
    { id: "ro-b1-2", lv: "B1", t: "Casos: genitivo-dativo",
      tip: "<p>Genitivo-dativo con artículo: <b>-ului</b> (masc./neutro), <b>-ei</b> (fem.), <b>-lor</b> (plural): casa prietenului, cartea fetei, părerea copiilor.</p><p>Artículo posesivo <b>al, a, ai, ale</b> si no va pegado: o carte <b>a</b> profesorului.</p>",
      ex: [
        { t: "gap", s: "Mașina ___ este nouă.", o: ["prietenului", "prietenul", "prieten"], e: "Genitivo masc.: prietenului." },
        { t: "gap", s: "Numele ___ este Ana.", o: ["fetei", "fata", "fetii"], e: "Genitivo fem.: fetei." },
        { t: "gap", s: "Am dat cadoul ___.", o: ["mamei", "mama", "mamă"], e: "Dativo fem.: mamei." },
        { t: "gap", s: "Este o prietenă ___ mele.", o: ["a", "al", "ale"], e: "Artículo posesivo concuerda con prietenă: a." },
        { t: "gap", s: "Părerea ___ contează.", o: ["copiilor", "copiii", "copii"], e: "Genitivo plural: -lor." },
        { t: "mc", q: "«Casa bunicilor» significa…", o: ["La casa de los abuelos", "La casa de la abuela", "Los abuelos en casa"], e: "-lor = de los." },
        { t: "build", es: "Le he escrito al profesor.", w: ["I-am", "scris", "profesorului"], x: ["profesorul", "le"], e: "Dativo: profesorului (+ i- doble)." },
        { t: "listen", say: "Acesta este biroul directorului.", w: ["Acesta", "este", "biroul", "directorului"], x: ["directorul", "lui"], e: "Genitivo: directorului." },
        { t: "write", es: "Es el coche de mi hermano.", ac: ["Este mașina fratelui meu", "E mașina fratelui meu"], e: "fratelui meu." },
        { t: "read", p: "Muzeul orașului, deschis în 1902, este închis pentru renovare până în martie. Cărțile bibliotecii muzeului pot fi returnate la filiala de lângă gară.", q: "¿Dónde se pueden devolver los libros?", o: ["En la sucursal junto a la estación", "En el museo", "No se pueden devolver hasta marzo"], e: "la filiala de lângă gară." }
      ] },
    { id: "ro-b1-3", lv: "B1", t: "Relativas y opinar",
      tip: "<p>Relativos: <b>care</b> (que, el cual), <b>pe care</b> (objeto directo de persona/cosa concreta), <b>căruia/căreia</b> (a quien).</p><p>Opinar: <b>După părerea mea</b>, <b>Cred că</b>, <b>Pe de o parte … pe de altă parte</b>.</p>",
      ex: [
        { t: "gap", s: "Fata ___ am văzut-o ieri e spaniolă.", o: ["pe care", "care", "căreia"], e: "Objeto directo → pe care (+ pronombre -o)." },
        { t: "gap", s: "Casa în ___ locuiesc e mică.", o: ["care", "pe care", "cărei"], e: "Tras preposición → care." },
        { t: "gap", s: "Prietenul ___ i-am dat cartea a plecat.", o: ["căruia", "care", "pe care"], e: "Dativo masc. → căruia." },
        { t: "gap", s: "___ părerea mea, e o idee bună.", o: ["După", "Pe", "La"], e: "După părerea mea = en mi opinión." },
        { t: "gap", s: "Cred ___ are dreptate.", o: ["că", "să", "care"], e: "a crede că + indicativo." },
        { t: "mc", q: "«Pe de o parte… pe de altă parte…» sirve para…", o: ["Presentar dos puntos de vista", "Dar una orden", "Contar un recuerdo"], e: "= por un lado… por otro…" },
        { t: "build", es: "El hombre con el que hablé es médico.", w: ["Omul", "cu", "care", "am", "vorbit", "este", "medic"], x: ["pe", "căruia"], e: "cu care." },
        { t: "listen", say: "Sunt de acord cu tine doar în parte.", w: ["Sunt", "de", "acord", "cu", "tine", "doar", "în", "parte"], x: ["pe", "tu"], e: "a fi de acord = estar de acuerdo." },
        { t: "write", es: "En mi opinión, es caro.", ac: ["După părerea mea, e scump", "După părerea mea, este scump", "După părerea mea e scump", "După părerea mea este scump"], e: "După părerea mea, e scump." },
        { t: "read", p: "Multe orașe se întreabă dacă să interzică mașinile în centru. Susținătorii spun că aerul va fi mai curat. Criticii cred că magazinele vor pierde clienți.", q: "¿Qué temen los críticos?", o: ["Que las tiendas pierdan clientes", "Que el aire empeore", "Que haya más coches"], e: "magazinele vor pierde clienți." }
      ] },
    { id: "ro-b2-1", lv: "B2", t: "Hipótesis y pasiva",
      tip: "<p>Hipótesis: <b>Dacă aș avea</b> timp, <b>aș călători</b> mai mult. Pasado: <b>Dacă aș fi știut</b>, <b>aș fi venit</b>.</p><p>Pasiva: <b>a fi</b> + participio concordado: Podul <b>a fost construit</b>; legea <b>a fost adoptată</b>. Con se: <b>Se vând</b> apartamente.</p>",
      ex: [
        { t: "gap", s: "Dacă ___ mai mulți bani, aș cumpăra o casă.", o: ["aș avea", "am", "voi avea"], e: "Dacă + condicional." },
        { t: "gap", s: "Dacă m-ai fi sunat, aș ___ venit.", o: ["fi", "fost", "a"], e: "Condicional perfecto: aș fi venit." },
        { t: "gap", s: "Podul a fost ___ în 1950.", o: ["construit", "construită", "construi"], e: "podul (neutro, sg. = masc.) → construit." },
        { t: "gap", s: "Legea a fost ___ ieri.", o: ["adoptată", "adoptat", "adoptate"], e: "legea (fem.) → adoptată." },
        { t: "gap", s: "Se ___ apartamente noi.", o: ["vând", "vinde", "vândute"], e: "Plural → se vând." },
        { t: "mc", q: "«Dacă aș fi în locul tău, n-aș face asta» significa…", o: ["Yo que tú, no haría eso", "Si fui tú, no lo hice", "Si estás aquí, no lo hagas"], e: "Hipótesis presente." },
        { t: "build", es: "Los resultados serán publicados la semana que viene.", w: ["Rezultatele", "vor", "fi", "publicate", "săptămâna", "viitoare"], x: ["publicat", "au"], e: "Futuro pasivo: vor fi publicate." },
        { t: "listen", say: "Dacă ar fi plouat, am fi rămas acasă.", w: ["Dacă", "ar", "fi", "plouat,", "am", "fi", "rămas", "acasă"], x: ["a", "vom"], e: "Hipótesis pasada." },
        { t: "write", es: "Si tuviera tiempo, aprendería japonés.", ac: ["Dacă aș avea timp, aș învăța japoneză", "Dacă aș avea timp, aș învăța japoneza", "Dacă aș avea timp aș învăța japoneză"], e: "Dacă aș avea…, aș învăța…" },
        { t: "read", p: "Dacă guvernul ar fi investit mai devreme în energie regenerabilă, facturile ar fi astăzi mai mici, susțin experții. Totuși, adaugă ei, nu este prea târziu pentru o schimbare.", q: "¿Qué dicen los expertos?", o: ["Que aún se está a tiempo de cambiar", "Que ya es tarde", "Que las facturas bajarán pronto"], e: "nu este prea târziu." }
      ] },
    { id: "ro-b2-2", lv: "B2", t: "Conectores y argumentación",
      tip: "<p>Concesión: <b>deși</b> (aunque), <b>cu toate că</b>, <b>totuși</b> (sin embargo), <b>în ciuda</b> + genitivo.</p><p>Causa y consecuencia: <b>deoarece</b>, <b>din cauza</b> + genitivo, <b>datorită</b> + dativo (gracias a), <b>prin urmare</b>.</p><p>Finalidad: <b>pentru ca … să</b>.</p>",
      ex: [
        { t: "gap", s: "___ era târziu, am continuat să lucrăm.", o: ["Deși", "Deoarece", "Prin urmare"], e: "deși = aunque." },
        { t: "gap", s: "Zborul a fost anulat din cauza ___.", o: ["ceții", "ceața", "ceață"], e: "din cauza + genitivo: ceții." },
        { t: "gap", s: "___ ajutorului tău, am luat examenul.", o: ["Datorită", "Din cauza", "Deși"], e: "datorită = gracias a." },
        { t: "gap", s: "Prețurile au crescut; ___, cererea a scăzut.", o: ["prin urmare", "deși", "în ciuda"], e: "prin urmare = por consiguiente." },
        { t: "gap", s: "Repet ca toată lumea ___ înțeleagă.", o: ["să", "că", "de"], e: "ca … să = para que." },
        { t: "mc", q: "Sinónimo de «totuși»:", o: ["cu toate acestea", "deoarece", "adică"], e: "cu toate acestea = no obstante." },
        { t: "build", es: "A pesar de la lluvia, el concierto continuó.", w: ["În", "ciuda", "ploii,", "concertul", "a", "continuat"], x: ["Deși", "ploaia"], e: "în ciuda + genitivo: ploii." },
        { t: "listen", say: "Nu numai că e scump, dar e și puțin practic.", w: ["Nu", "numai", "că", "e", "scump,", "dar", "e", "și", "puțin", "practic"], x: ["ci", "foarte"], e: "nu numai că …, dar și …" },
        { t: "write", es: "Aunque es difícil, lo intentaré.", ac: ["Deși e greu, o să încerc", "Deși este greu, o să încerc", "Deși e greu, voi încerca", "Deși este greu, voi încerca", "Deși e dificil, o să încerc", "Deși este dificil, voi încerca"], e: "Deși + indicativo." },
        { t: "read", p: "Deși munca de acasă a redus traficul în marile orașe, a avut și consecințe negative pentru cafenelele și restaurantele din zonele de birouri, care și-au pierdut o mare parte din clienți.", q: "¿Quién ha salido perjudicado?", o: ["Cafeterías y restaurantes de zonas de oficinas", "Los conductores", "Los teletrabajadores"], e: "și-au pierdut clienții." }
      ] },
    { id: "ro-b2-3", lv: "B2", t: "Estilo indirecto y registro formal",
      tip: "<p>Estilo indirecto: el tiempo suele mantenerse: A spus că <b>vine</b> mâine / că <b>va veni</b>.</p><p>Preguntas indirectas: <b>dacă</b> (si): M-a întrebat <b>dacă</b> știu.</p><p>Formal: <b>dumneavoastră</b> + 2.ª plural; cartas: <b>Stimate domnule</b>, <b>Cu stimă</b>.</p>",
      ex: [
        { t: "gap", s: "M-a întrebat ___ îi știu adresa.", o: ["dacă", "că", "să"], e: "Pregunta sí/no indirecta → dacă." },
        { t: "gap", s: "A spus că ___ mâine.", o: ["va suna", "ar fi sunat", "suna ieri"], e: "Se mantiene el futuro." },
        { t: "gap", s: "Puteți ___ ajutați, vă rog?", o: ["să mă", "să mi", "mă să"], e: "Formal: Puteți să mă ajutați?" },
        { t: "gap", s: "Ministrul a declarat că situația ___ sub control.", o: ["este", "ar fi fost", "va fi fost"], e: "Presente conservado." },
        { t: "gap", s: "Vă rugăm ___ trimiteți documentele până vineri.", o: ["să", "că", "dacă"], e: "a ruga + să." },
        { t: "mc", q: "«Cu stimă» se usa…", o: ["Para despedirse en una carta formal", "Para saludar a un amigo", "Para pedir perdón"], e: "= Atentamente." },
        { t: "build", es: "Me preguntó si vendría.", w: ["M-a", "întrebat", "dacă", "vin"], x: ["că", "să"], e: "dacă vin." },
        { t: "listen", say: "Potrivit purtătorului de cuvânt, toate variantele sunt analizate în prezent.", w: ["Potrivit", "purtătorului", "de", "cuvânt,", "toate", "variantele", "sunt", "analizate", "în", "prezent"], x: ["au", "analizează"], e: "potrivit + dativo = según." },
        { t: "write", es: "Dijo que estaba cansado.", ac: ["A spus că este obosit", "A spus că e obosit", "A zis că e obosit", "A zis că este obosit", "A spus că era obosit"], e: "A spus că e obosit." },
        { t: "read", p: "Stimate client, vă informăm că pachetul dumneavoastră a fost expediat. În cazul în care nu îl primiți în cinci zile lucrătoare, vă rugăm să contactați serviciul nostru de relații cu clienții.", q: "¿Qué debe hacer el cliente si no llega en cinco días?", o: ["Contactar con atención al cliente", "Hacer otro pedido", "Esperar otros cinco días"], e: "contactați serviciul de relații cu clienții." }
      ] }
  ],
  test: {
    A1: [
      { t: "gap", s: "Cum te ___?", o: ["numești", "numesc", "numește"], e: "Cum te numești?" },
      { t: "gap", s: "Eu ___ spaniolă.", o: ["sunt", "este", "am"], e: "eu sunt." },
      { t: "gap", s: "Fratele ___ e student.", o: ["meu", "mea", "mei"], e: "fratele → meu." },
      { t: "mc", q: "«Mi-e foame» significa…", o: ["Tengo hambre", "Tengo sed", "Tengo sueño"], e: "foame = hambre." },
      { t: "lmc", say: "Locuiesc în Timișoara și lucrez la o bancă.", q: "¿Qué has oído?", o: ["Vive en Timisoara y trabaja en un banco", "Estudia en Timisoara", "Vive en Bucarest y trabaja en un banco"], e: "la o bancă = en un banco." }
    ],
    A2: [
      { t: "gap", s: "Ieri ___ mers la mare.", o: ["am", "sunt", "eram"], e: "Perfectul compus: am mers." },
      { t: "gap", s: "Pisica doarme ___ canapea.", o: ["pe", "la", "în"], e: "pe = sobre." },
      { t: "gap", s: "Îmi ___ cărțile vechi.", o: ["plac", "place", "plăcut"], e: "Plural → plac." },
      { t: "gap", s: "Când eram mic, ___ foarte timid.", o: ["eram", "am fost ieri", "sunt"], e: "Descripción → imperfectul." },
      { t: "lmc", say: "Trenul spre Cluj pleacă de la linia patru la ora unsprezece și un sfert.", q: "¿A qué hora sale el tren?", o: ["A las 11:15", "A las 4:15", "A las 11:45"], e: "unsprezece și un sfert = 11:15." }
    ],
    B1: [
      { t: "gap", s: "Vreau ca tu ___ vii.", o: ["să", "că", "dacă"], e: "a vrea ca … să." },
      { t: "gap", s: "Cartea ___ e pe masă.", o: ["profesorului", "profesorul", "profesor"], e: "Genitivo: profesorului." },
      { t: "gap", s: "Fata pe ___ am cunoscut-o e din Iași.", o: ["care", "căreia", "cui"], e: "pe care." },
      { t: "gap", s: "___ vrea o cafea, vă rog.", o: ["Aș", "Am", "O"], e: "Condicional de cortesía." },
      { t: "lmc", say: "Aș fi vrut să vin la petrecere, dar din păcate eram bolnav.", q: "¿Fue a la fiesta?", o: ["No, estaba enfermo", "Sí, pero tarde", "No, no quería"], e: "eram bolnav." }
    ],
    B2: [
      { t: "gap", s: "Dacă aș fi ___, ți-aș fi spus.", o: ["știut", "știu", "știa"], e: "Condicional perfecto." },
      { t: "gap", s: "___ eram obosiți, am continuat.", o: ["Deși", "Datorită", "Prin urmare"], e: "deși = aunque." },
      { t: "gap", s: "Legea a fost ___ ieri.", o: ["votată", "votat", "votate"], e: "legea (fem.) → votată." },
      { t: "gap", s: "M-a întrebat ___ vin.", o: ["dacă", "că", "să"], e: "dacă." },
      { t: "lmc", say: "Deși propunerea a fost criticată, a fost adoptată cu o largă majoritate.", q: "¿Qué pasó con la propuesta?", o: ["Fue aprobada por amplia mayoría", "Fue rechazada", "Se aplazó"], e: "adoptată cu o largă majoritate." }
    ]
  },
  exam: {
    A1: { time: 25, pass: 50, model: "Formato tipo examen de rumano como lengua extranjera A1 (Universidad Babeș-Bolyai / ILR): înțelegere după auz, citire, gramatică. Aprobado: 50 de 100 (nota 5).", parts: [
      { name: "Înțelegere după auz", items: [
        { t: "lmc", say: "Cursul de română începe luni la ora nouă, în sala șase.", q: "¿En qué aula es el curso?", o: ["En la 6", "En la 9", "En la 1"], e: "în sala șase." },
        { t: "lmc", say: "Un ceai cu lămâie și un covrig, vă rog.", q: "¿Qué pide?", o: ["Un té con limón y una rosca de pan", "Un café y un bocadillo", "Agua con limón"], e: "ceai cu lămâie, covrig." },
        { t: "lmc", say: "Mamă, ajung acasă pe la opt.", q: "¿A qué hora llega?", o: ["Hacia las ocho", "A las siete", "A las once"], e: "pe la opt." }
      ] },
      { name: "Citire", items: [
        { t: "read", p: "Bună, Ioana! Sâmbătă e ziua mea. Vino la mine la ora șapte. Adu, te rog, muzică! Mihai", q: "¿Qué debe llevar Ioana?", o: ["Música", "Un regalo", "Comida"], e: "Adu muzică." },
        { t: "mc", q: "¿Qué significa el cartel?", s: "ÎNCHIS", o: ["Cerrado", "Abierto", "Salida"], e: "închis = cerrado; deschis = abierto." },
        { t: "mc", q: "¿Qué significa el cartel?", s: "FUMATUL INTERZIS", o: ["Prohibido fumar", "Zona de fumadores", "Prohibido el paso"], e: "interzis = prohibido." }
      ] },
      { name: "Gramatică și vocabular", items: [
        { t: "gap", s: "Noi ___ în Spania.", o: ["locuim", "locuiește", "locuiesc eu"], e: "noi locuim." },
        { t: "gap", s: "El ___ o soră.", o: ["are", "am", "este"], e: "el are." },
        { t: "gap", s: "Mama ___ e profesoară.", o: ["mea", "meu", "mei"], e: "mama → mea." },
        { t: "gap", s: "Nu ___ cafea.", o: ["beau", "bea", "bem eu"], e: "eu beau." }
      ] }
    ] },
    A2: { time: 30, pass: 50, model: "Formato tipo examen de rumano A2: înțelegere după auz, citire, gramatică. Aprobado: 50 de 100.", parts: [
      { name: "Înțelegere după auz", items: [
        { t: "lmc", say: "Atenție! Trenul de la București spre Constanța are o întârziere de douăzeci de minute.", q: "¿Qué pasa con el tren?", o: ["Llega veinte minutos tarde", "Está cancelado", "Sale de la vía 20"], e: "întârziere = retraso." },
        { t: "lmc", say: "Bună ziua, vă sun de la cabinetul medical. Programarea de marți se anulează. Puteți veni joi la zece?", q: "¿Qué le proponen?", o: ["Ir el jueves a las diez", "Ir el martes a las diez", "Llamar el jueves"], e: "joi la zece." },
        { t: "lmc", say: "Am probat geaca albastră, dar era prea mică, așa că am cumpărat-o pe cea neagră.", q: "¿Qué chaqueta compró?", o: ["La negra", "La azul", "Ninguna"], e: "pe cea neagră." }
      ] },
      { name: "Citire", items: [
        { t: "read", p: "Club de conversație în fiecare miercuri, la ora 18, la biblioteca orașului. Intrarea este liberă, ceaiul costă 5 lei. Nu este nevoie de înscriere.", q: "¿Qué es cierto?", o: ["No hace falta inscribirse", "La entrada cuesta 5 lei", "Es solo los martes"], e: "Nu este nevoie de înscriere." },
        { t: "read", p: "Bună, Maria! Mulțumesc pentru invitație. Din păcate vineri nu pot, pentru că lucrez. Ești liberă duminică? Ana", q: "¿Por qué no puede ir Ana el viernes?", o: ["Porque trabaja", "Porque está enferma", "Porque está de viaje"], e: "pentru că lucrez." },
        { t: "mc", q: "¿Qué significa «Stoc epuizat»?", o: ["Agotado", "Rebajado", "Cerrado"], e: "epuizat = agotado." }
      ] },
      { name: "Gramatică și vocabular", items: [
        { t: "gap", s: "Săptămâna trecută ___ vizitat-o pe bunica.", o: ["am", "sunt", "eram"], e: "am vizitat." },
        { t: "gap", s: "Restaurantul este vizavi ___ cinematograf.", o: ["de", "la", "pe"], e: "vizavi de." },
        { t: "gap", s: "Telefonul meu nou e mai scump ___ cel vechi.", o: ["decât", "ca", "de"], e: "mai … decât." },
        { t: "gap", s: "Învăț română pentru că vreau ___ lucrez în România.", o: ["să", "că", "de"], e: "vreau să." }
      ] }
    ] },
    B1: { time: 35, pass: 50, model: "Formato tipo examen de rumano B1: înțelegere după auz, citire, gramatică. Aprobado: 50 de 100.", parts: [
      { name: "Înțelegere după auz", items: [
        { t: "lmc", say: "Din cauza unui accident, autostrada A1 este închisă în ambele sensuri. Șoferii sunt rugați să folosească ruta ocolitoare.", q: "¿Qué deben hacer los conductores?", o: ["Tomar el desvío", "Esperar en la autopista", "Ir más despacio"], e: "ruta ocolitoare = desvío." },
        { t: "lmc", say: "După părerea mea, e bine că orele încep mai târziu. Dimineața copiii sunt mai odihniți și se concentrează mai bine.", q: "¿Por qué le parece bien?", o: ["Los niños se concentran mejor", "Los profesores trabajan menos", "Las clases son más cortas"], e: "se concentrează mai bine." },
        { t: "lmc", say: "La început voiam să fiu medic, dar după un stagiu într-un atelier am înțeles că prefer să lucrez cu mâinile.", q: "¿Qué descubrió?", o: ["Que prefiere un trabajo manual", "Que quiere ser médico", "Que no le gustan las prácticas"], e: "prefer să lucrez cu mâinile." }
      ] },
      { name: "Citire", items: [
        { t: "read", pts: 2, p: "Tot mai mulți tineri din orașele mari renunță la mașina personală. Ei preferă car-sharingul, bicicleta sau transportul în comun. La sat, în schimb, mașina rămâne indispensabilă pentru cei mai mulți.", q: "¿Qué pasa en el campo?", o: ["El coche sigue siendo imprescindible", "Se usa más el car-sharing", "Los jóvenes prefieren la bici"], e: "mașina rămâne indispensabilă." },
        { t: "read", pts: 2, p: "Stimată doamnă, stimate domn, pe 12 mai am cumpărat de pe site-ul dumneavoastră un espressor care, din păcate, nu funcționează. Vă rog să-mi returnați banii sau să-mi trimiteți un aparat nou.", q: "¿Qué pide la persona?", o: ["Que le devuelvan el dinero o le envíen otro", "Que reparen la cafetera", "Un descuento"], e: "returnați banii sau trimiteți un aparat nou." }
      ] },
      { name: "Gramatică și vocabular", items: [
        { t: "cloze", title: "Un e-mail către o prietenă", text: "Dragă Iulia, mă bucur mult că [1] vii în vizită la vară! Încă nu știu [2] o să primesc concediu în iulie. Imediat ce [3] afla, îți scriu. Apartamentul pe [4] l-am cumpărat anul trecut e destul de mare pentru toți. Pe curând!",
          g: [{ o: ["o să", "ai", "ar"], e: "Futuro hablado: o să vii." }, { o: ["dacă", "că", "să"], e: "Pregunta indirecta → dacă." }, { o: ["voi", "am", "aș fi"], e: "Futuro formal: voi afla." }, { o: ["care", "cine", "ce"], e: "pe care l-am cumpărat." }] }
      ] }
    ] },
    B2: { time: 45, pass: 50, model: "Formato tipo examen de rumano B2: înțelegere după auz, citire, gramatică. Aprobado: 50 de 100.", parts: [
      { name: "Înțelegere după auz", items: [
        { t: "lmc", say: "Studiile arată că munca de acasă nu scade deloc productivitatea. Problema este mai degrabă că granița dintre muncă și timpul liber devine tot mai neclară.", q: "¿Cuál es el problema según el audio?", o: ["Se difumina el límite entre trabajo y ocio", "Baja la productividad", "Se trabaja menos"], e: "granița devine neclară." },
        { t: "lmc", say: "Nu m-am gândit niciodată că o să fac voluntariat, dar de când ajut la banca de alimente simt că fac ceva util.", q: "¿Qué siente la persona?", o: ["Que hace algo útil", "Que pierde el tiempo", "Que le pagan poco"], e: "fac ceva util." },
        { t: "lmc", say: "Primăria a hotărât să nu demoleze vechea centrală electrică, ci să o transforme într-un centru cultural.", q: "¿Qué ha decidido el ayuntamiento?", o: ["Convertir la central en un centro cultural", "Derribar la central", "Construir otra central"], e: "nu demoleze, ci transforme." }
      ] },
      { name: "Citire", items: [
        { t: "read", pts: 2, p: "Multă vreme, plasticul a fost considerat un material miraculos: ieftin, ușor și modelabil aproape la infinit. Astăzi însă predomină îndoielile. Microplasticul a fost găsit deja în apa potabilă, în alimente și chiar în sângele uman.", q: "¿Qué ha cambiado?", o: ["Ahora predominan las dudas", "El plástico es más caro", "Ya no hay microplástico"], e: "predomină îndoielile." },
        { t: "read", pts: 2, p: "Deși multe supermarketuri au renunțat la pungile de plastic, experții se îndoiesc că acest lucru este suficient. Decisivă ar fi, în opinia lor, reducerea ambalajelor în general și extinderea sistemelor de garanție-returnare.", q: "¿Qué sería decisivo según los expertos?", o: ["Reducir envases y extender el sistema de depósito", "Prohibir solo las bolsas", "Reciclar más"], e: "reducerea ambalajelor, garanție-returnare." }
      ] },
      { name: "Gramatică și vocabular", items: [
        { t: "cloze", title: "Săptămâna de patru zile", text: "Săptămâna de lucru de patru zile [1] testată în prezent de mai multe firme. În ciuda scepticismului [2], mulți angajați se declară mai mulțumiți. Cu cât angajații sunt mai odihniți, [3] fac mai puține greșeli. Criticii susțin însă că acest model nu [4] potrivit pentru toate domeniile.",
          g: [{ o: ["este", "a fi", "va fost"], e: "Pasiva presente: este testată." }, { o: ["inițial", "inițială", "inițiale"], e: "scepticism (neutro) → inițial." }, { o: ["cu atât", "decât", "ca"], e: "cu cât …, cu atât …" }, { o: ["ar fi", "ar", "fi"], e: "Condicional en una opinión atenuada: n-ar fi potrivit." }] }
      ] }
    ] }
  }
};

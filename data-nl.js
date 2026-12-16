/* MioLingo · Neerlandés para hispanohablantes (A1 → B2, MCER).
   Formato de los exámenes CNaVT (Bélgica/Países Bajos) y Staatsexamen NT2.
   El CNaVT y el Staatsexamen no publican un porcentaje fijo de aprobado (usan escalas propias): se usa un 60 % orientativo.
   En cada ejercicio la PRIMERA opción es la correcta; la app las baraja. */
window.ML = window.ML || { courses: {} };
ML.courses.nl = { id: "nl", name: "Neerlandés", native: "Nederlands", voice: "nl-NL", dir: "ltr", color: "#ff7a00",
    exams: { A1: "Aún no hay un examen habitual a este nivel. Tu objetivo: CNaVT A2.", A2: "CNaVT INFO (Maatschappelijk Informeel, A2)", B1: "Staatsexamen NT2 programma I · CNaVT FORM (B1)", B2: "Staatsexamen NT2 programma II · CNaVT PROF o STRT (B2)", C1: "CNaVT EDUP (Educatief Professioneel, C1)" },
    links: [["CNaVT", "https://cnavt.org/"], ["Staatsexamen NT2", "https://www.staatsexamensnt2.nl/"]],
    levels: ["A1", "A2", "B1", "B2"],
    grade: { max: 100, pct: true, pass: 60, src: "orientativo, en porcentaje: el CNaVT no publica un porcentaje fijo" },
    units: [
    { id: "nl-a1-1", lv: "A1", t: "Saludos y presentarse",
      tip: "<p>Presentarse: <b>Ik heet</b> Ana · <b>Ik kom uit</b> Spanje.</p><p>Verbos: ik <b>kom</b>, jij <b>komt</b>, hij/zij <b>komt</b>.</p><p>Truco: si <b>je/jij</b> va detrás del verbo, se quita la -t: Waar <b>kom je</b> vandaan?</p>",
      ex: [
        { t: "pairs", p: [["hallo", "hola"], ["dank je", "gracias"], ["tot ziens", "adiós"], ["ja", "sí"], ["nee", "no"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["Ik heet Ana.", "Ik ben heet Ana.", "Mijn heet Ana."], e: "heten = llamarse: ik heet. (También: Mijn naam is Ana.)" },
        { t: "gap", s: "Ik ___ uit Spanje.", o: ["kom", "komt", "komen"], e: "ik kom." },
        { t: "gap", s: "Waar ___ je vandaan?", o: ["kom", "komt", "komen"], e: "Con «je» detrás del verbo se quita la -t: kom je." },
        { t: "build", es: "Hablo un poco de neerlandés.", w: ["Ik", "spreek", "een", "beetje", "Nederlands"], x: ["spreekt", "van", "de"], e: "een beetje = un poco." },
        { t: "listen", say: "Hoe gaat het met je?", w: ["Hoe", "gaat", "het", "met", "je"], x: ["gaan", "jij", "is"], e: "¿Cómo estás?" },
        { t: "write", es: "Gracias.", ac: ["Dank je", "Dank u", "Bedankt", "Dank je wel", "Dank u wel"], e: "Dank je (wel) · formal: dank u (wel) · bedankt." }
      ] },
    { id: "nl-a1-2", lv: "A1", t: "Familia, de/het y hebben",
      tip: "<p>Dos artículos: <b>de</b> (la mayoría: de man, de vrouw) y <b>het</b> (neutros y diminutivos: het kind, het huis, het meisje). Plural: siempre <b>de</b>.</p><p>Posesivos: <b>mijn</b>, <b>jouw/je</b>, <b>zijn</b> (de él), <b>haar</b> (de ella).</p><p><b>hebben</b>: ik <b>heb</b>, jij <b>hebt</b>, hij/zij <b>heeft</b>.</p>",
      ex: [
        { t: "pairs", p: [["de vader", "el padre"], ["de moeder", "la madre"], ["de broer", "el hermano"], ["de zus", "la hermana"], ["het kind", "el niño / la niña"]] },
        { t: "gap", s: "Ik ___ twee broers.", o: ["heb", "heeft", "hebt"], e: "hebben: ik heb." },
        { t: "gap", s: "Mijn zus ___ een hond.", o: ["heeft", "heb", "hebben"], e: "zij heeft." },
        { t: "mc", q: "¿Qué artículo lleva «kind»?", o: ["het", "de", "een de"], e: "het kind." },
        { t: "gap", s: "Hoe oud ___ je?", o: ["ben", "heb", "bent"], e: "La edad va con zijn: Hoe oud ben je? (je detrás → sin -t)." },
        { t: "gap", s: "Ik heb ___ kinderen.", o: ["geen", "niet", "nee"], e: "Negar un sustantivo sin artículo definido → geen." },
        { t: "build", es: "Mis padres viven en Utrecht.", w: ["Mijn", "ouders", "wonen", "in", "Utrecht"], x: ["woont", "op"], e: "Plural → wonen." },
        { t: "listen", say: "Ik heb een broer en een zus.", w: ["Ik", "heb", "een", "broer", "en", "een", "zus"], x: ["heeft", "het"], e: "een = un/una." },
        { t: "write", es: "Tengo un perro.", ac: ["Ik heb een hond"], e: "Ik heb een hond." },
        { t: "read", p: "Hoi! Ik ben Sanne. Ik ben 16 jaar en ik woon met mijn ouders en mijn broer Daan in Gent. Daan is 10.", q: "¿Cuántos años tiene Daan?", o: ["10", "16", "6"], e: "Daan is 10." }
      ] },
    { id: "nl-a1-3", lv: "A1", t: "Rutina, horas y comida",
      tip: "<p>El <b>verbo en segunda posición</b>: Morgen <b>ga</b> ik naar Amsterdam.</p><p>Verbos separables: <b>opstaan</b> → Ik <b>sta</b> om zeven uur <b>op</b>.</p><p>Horas: <b>Het is half acht</b> = son las 7:30 (¡media hacia las ocho!).</p>",
      ex: [
        { t: "pairs", p: [["het ontbijt", "el desayuno"], ["het brood", "el pan"], ["de kaas", "el queso"], ["het water", "el agua"], ["de appel", "la manzana"]] },
        { t: "gap", s: "Ik ___ om zeven uur op.", o: ["sta", "opsta", "staat"], e: "Separable: ik sta … op." },
        { t: "gap", s: "Op zaterdag ___ ik voetbal.", o: ["speel", "ik speel", "spelen"], e: "Verbo en 2.ª posición: Op zaterdag speel ik…" },
        { t: "mc", q: "«Het is half negen» es…", o: ["Las 8:30", "Las 9:30", "Las 9:00"], e: "half negen = media hacia las nueve." },
        { t: "gap", s: "Ik wil graag ___ koffie, alstublieft.", o: ["een", "de een", "het"], e: "een koffie." },
        { t: "gap", s: "Hij ___ graag pizza.", o: ["eet", "eten", "eetst"], e: "hij eet." },
        { t: "build", es: "Por la mañana bebo café.", w: ["'s Ochtends", "drink", "ik", "koffie"], x: ["Ik", "drinkt"], e: "Inversión: 's Ochtends drink ik…" },
        { t: "listen", say: "Hoe laat begint de les?", w: ["Hoe", "laat", "begint", "de", "les"], x: ["Wanneer", "het"], e: "Hoe laat…? = ¿A qué hora…?" },
        { t: "write", es: "Son las tres.", ac: ["Het is drie uur", "Het is drie"], e: "Het is drie uur." },
        { t: "read", p: "Bakkerij De Vries – Openingstijden: maandag t/m vrijdag 7–18 uur, zaterdag 8–14 uur, zondag gesloten.", q: "¿Cuándo está cerrada la panadería?", o: ["El domingo", "El sábado por la tarde y el lunes", "Todas las tardes"], e: "zondag gesloten." }
      ] },
    { id: "nl-a2-1", lv: "A2", t: "Contar el pasado (perfectum)",
      tip: "<p>Pasado hablado: <b>hebben/zijn</b> + participio al final: Ik <b>heb</b> pizza <b>gegeten</b>. · Ik <b>ben</b> naar Gent <b>gegaan</b>.</p><p>Con <b>zijn</b>: movimiento hacia un lugar o cambio de estado (gaan, komen, worden, blijven).</p><p>Participio regular: ge- + raíz + <b>-t/-d</b> ('t kofschip): gewerkt, gewoond.</p>",
      ex: [
        { t: "gap", s: "Gisteren ___ ik naar de bioscoop gegaan.", o: ["ben", "heb", "is"], e: "gaan (movimiento) → zijn." },
        { t: "gap", s: "We hebben een film ___.", o: ["gezien", "gezient", "zien"], e: "zien → gezien." },
        { t: "gap", s: "Ik heb de hele dag ___.", o: ["gewerkt", "gewerkd", "werken"], e: "werken → gewerkt (k está en 't kofschip)." },
        { t: "gap", s: "Ze ___ vorig jaar naar Spanje gevlogen.", o: ["is", "heeft", "zijn"], e: "vliegen a un destino → zijn." },
        { t: "mc", q: "¿Cuál es correcta?", o: ["Ik heb het boek gelezen.", "Ik heb gelezen het boek.", "Ik ben het boek gelezen."], e: "Participio al final; lezen → hebben." },
        { t: "gap", s: "Ik ___ moe, dus ik ben thuisgebleven.", o: ["was", "ben geweest", "had"], e: "zijn en pasado: was." },
        { t: "build", es: "He vivido en Ámsterdam.", w: ["Ik", "heb", "in", "Amsterdam", "gewoond"], x: ["ben", "gewoont"], e: "wonen → gewoond (n no está en 't kofschip)." },
        { t: "listen", say: "Afgelopen weekend heb ik mijn oma bezocht.", w: ["Afgelopen", "weekend", "heb", "ik", "mijn", "oma", "bezocht"], x: ["ben", "gebezocht"], e: "bezoeken → bezocht (sin ge-)." },
        { t: "write", es: "Ayer me levanté temprano.", ac: ["Gisteren ben ik vroeg opgestaan", "Ik ben gisteren vroeg opgestaan"], e: "opstaan → ben opgestaan." },
        { t: "read", p: "Lieve Anna, de vakantie was super! We hebben elke dag gezwommen en veel vis gegeten. Alleen op woensdag heeft het geregend. Groetjes, Tom", q: "¿Qué pasó el miércoles?", o: ["Llovió", "Nadaron", "Comieron pescado"], e: "op woensdag heeft het geregend." }
      ] },
    { id: "nl-a2-2", lv: "A2", t: "Ciudad, preposiciones y er",
      tip: "<p>Preposiciones: <b>in</b> de stad, <b>op</b> het station / op straat, <b>naar</b> (hacia), <b>naast</b> (al lado de), <b>tegenover</b> (enfrente).</p><p>Direcciones: <b>linksaf</b>, <b>rechtsaf</b>, <b>rechtdoor</b>.</p><p><b>er</b> = allí / de eso: Ik woon <b>er</b> al tien jaar.</p>",
      ex: [
        { t: "gap", s: "Ik ga ___ de fiets naar mijn werk.", o: ["met", "op", "in"], e: "met de fiets = en bici." },
        { t: "gap", s: "Hoe kom ik ___ het station?", o: ["bij", "op", "in"], e: "Hoe kom ik bij… = ¿cómo llego a…?" },
        { t: "gap", s: "Het boek ligt ___ de tafel.", o: ["op", "in", "aan"], e: "op = sobre." },
        { t: "gap", s: "De apotheek is ___ de bank.", o: ["naast", "tussen", "door"], e: "naast = al lado de." },
        { t: "gap", s: "Woon je al lang in Leiden? – Ja, ik woon ___ al tien jaar.", o: ["er", "het", "daar is"], e: "er = allí." },
        { t: "mc", q: "«Rechtdoor» significa…", o: ["Todo recto", "A la derecha", "Enfrente"], e: "rechtdoor = todo recto; rechtsaf = a la derecha." },
        { t: "build", es: "Correos está enfrente del ayuntamiento.", w: ["Het", "postkantoor", "is", "tegenover", "het", "gemeentehuis"], x: ["naast", "de"], e: "tegenover = enfrente de." },
        { t: "listen", say: "Ga hier linksaf en dan rechtdoor tot het stoplicht.", w: ["Ga", "hier", "linksaf", "en", "dan", "rechtdoor", "tot", "het", "stoplicht"], x: ["rechtsaf", "naar"], e: "tot = hasta." },
        { t: "write", es: "Voy en tren.", ac: ["Ik ga met de trein", "Ik neem de trein", "Ik reis met de trein"], e: "met de trein." },
        { t: "read", p: "Let op! Door werkzaamheden stopt lijn 5 van 3 tot en met 10 mei niet op de Grote Markt. Gebruik de halte Kerkstraat.", q: "¿Qué deben hacer los pasajeros?", o: ["Usar la parada Kerkstraat", "Coger la línea 3", "Esperar hasta el 10 de mayo"], e: "Gebruik de halte Kerkstraat." }
      ] },
    { id: "nl-a2-3", lv: "A2", t: "Comparar y dar razones",
      tip: "<p>Comparativo: <b>-er … dan</b>: Amsterdam is groter <b>dan</b> Utrecht. Igualdad: <b>even … als</b>.</p><p>Superlativo: <b>het …st</b>: het snelst. Irregulares: goed → <b>beter</b> → best; graag → <b>liever</b> → het liefst.</p><p><b>omdat</b> manda el verbo al final: …, omdat ik ziek <b>ben</b>. <b>want</b> no cambia el orden.</p>",
      ex: [
        { t: "gap", s: "De trein is sneller ___ de bus.", o: ["dan", "als", "dat"], e: "Comparativo + dan." },
        { t: "gap", s: "Mijn broer is even groot ___ ik.", o: ["als", "dan", "zo"], e: "even … als." },
        { t: "gap", s: "Ik drink ___ thee dan koffie.", o: ["liever", "graagder", "meer graag"], e: "graag → liever." },
        { t: "gap", s: "Ik kom niet, omdat ik geen tijd ___.", o: ["heb", "heb ik", "hebben"], e: "omdat → verbo al final." },
        { t: "gap", s: "Ik kom niet, want ik ___ ziek.", o: ["ben", "zijn", "ziek ben"], e: "want no cambia el orden." },
        { t: "mc", q: "Superlativo de «goed»:", o: ["het best", "het goedst", "het betterst"], e: "goed, beter, best." },
        { t: "build", es: "Este piso es más barato que el otro.", w: ["Dit", "appartement", "is", "goedkoper", "dan", "het", "andere"], x: ["als", "goedkoop"], e: "goedkoop → goedkoper dan." },
        { t: "listen", say: "In de zomer is het hier het mooist.", w: ["In", "de", "zomer", "is", "het", "hier", "het", "mooist"], x: ["mooier", "dan"], e: "mooi → het mooist." },
        { t: "write", es: "Estudio neerlandés porque quiero trabajar en Bélgica.", ac: ["Ik leer Nederlands, omdat ik in België wil werken", "Ik leer Nederlands omdat ik in België wil werken", "Ik leer Nederlands, omdat ik in België wil werken."], e: "omdat … wil werken." },
        { t: "read", p: "Appartement A: 60 m², € 1.100 per maand, centrum. Appartement B: 75 m², € 950 per maand, 20 minuten van het centrum.", q: "¿Qué es cierto?", o: ["El B es más grande y más barato", "El A es más grande", "El B está en el centro"], e: "B: 75 m² y € 950." }
      ] },
    { id: "nl-b1-1", lv: "B1", t: "Oraciones subordinadas",
      tip: "<p><b>dat, of, als, toen, hoewel</b> mandan el verbo al final.</p><p><b>als</b> = cuando (presente/repetido) o si. <b>toen</b> = cuando (una vez en el pasado).</p><p><b>hoewel</b> = aunque. <b>toch</b> = aun así.</p>",
      ex: [
        { t: "gap", s: "___ ik een kind was, woonde ik in Madrid.", o: ["Toen", "Als", "Wanneer"], e: "Periodo único pasado → toen." },
        { t: "gap", s: "___ het regent, blijf ik thuis.", o: ["Als", "Toen", "Of"], e: "Condición/repetición → als." },
        { t: "gap", s: "Ik weet niet, ___ hij morgen komt.", o: ["of", "dat", "als"], e: "of = si (pregunta indirecta)." },
        { t: "gap", s: "___ hij ziek was, ging hij naar zijn werk.", o: ["Hoewel", "Toch", "Omdat"], e: "hoewel = aunque." },
        { t: "gap", s: "Het was koud. ___ gingen we wandelen.", o: ["Toch", "Hoewel", "Omdat"], e: "toch + verbo: aun así." },
        { t: "mc", q: "¿Cuál es correcta?", o: ["Ik denk dat ze gelijk heeft.", "Ik denk dat ze heeft gelijk.", "Ik denk dat heeft ze gelijk."], e: "dat → verbo al final." },
        { t: "build", es: "Me alegro de que hayas venido.", w: ["Ik", "ben", "blij", "dat", "je", "gekomen", "bent"], x: ["hebt", "of"], e: "dat … gekomen bent." },
        { t: "listen", say: "Weet jij hoe laat de film begint?", w: ["Weet", "jij", "hoe", "laat", "de", "film", "begint"], x: ["of", "beginnen"], e: "Pregunta indirecta: verbo al final." },
        { t: "write", es: "No sé si tengo tiempo.", ac: ["Ik weet niet of ik tijd heb", "Ik weet niet, of ik tijd heb"], e: "of ik tijd heb." },
        { t: "read", p: "Hoewel steeds meer mensen thuiswerken, voelen velen zich eenzaam. Deskundigen raden daarom aan minstens één keer per week naar kantoor te gaan.", q: "¿Qué recomiendan los expertos?", o: ["Ir a la oficina al menos una vez por semana", "Trabajar siempre desde casa", "Cambiar de trabajo"], e: "minstens één keer per week naar kantoor." }
      ] },
    { id: "nl-b1-2", lv: "B1", t: "Relativas e imperfectum",
      tip: "<p>Relativos: <b>die</b> (palabras de-) y <b>dat</b> (palabras het- en singular): de man <b>die</b>…, het huis <b>dat</b>…</p><p>Con preposición: persona → <b>met wie</b>; cosa → <b>waarmee</b>, <b>waarin</b>…</p><p>Para contar por escrito: <b>imperfectum</b>: werkte, woonde; irregulares: ging, kwam, was, had.</p>",
      ex: [
        { t: "gap", s: "Dat is de man ___ ik gisteren zag.", o: ["die", "dat", "wie"], e: "de man → die." },
        { t: "gap", s: "Het huis ___ daar staat, is van mijn vader.", o: ["dat", "die", "wat"], e: "het huis → dat." },
        { t: "gap", s: "De vrouw met ___ ik praatte, is lerares.", o: ["wie", "die", "wat"], e: "Preposición + persona → wie." },
        { t: "gap", s: "De pen ___ ik schrijf, is nieuw.", o: ["waarmee", "met die", "met wat"], e: "Preposición + cosa → waar + prep.: waarmee." },
        { t: "gap", s: "Gisteren ___ hij laat thuis.", o: ["kwam", "komde", "kwamt"], e: "komen → kwam." },
        { t: "mc", q: "Imperfectum de «wonen» (ik):", o: ["woonde", "woonte", "wonde"], e: "wonen → woonde ('t kofschip: n → -de)." },
        { t: "build", es: "La ciudad en la que vivo es pequeña.", w: ["De", "stad", "waar", "ik", "woon,", "is", "klein"], x: ["die", "dat"], e: "Lugar → waar." },
        { t: "listen", say: "Toen ze het nieuws hoorde, lachte ze hard.", w: ["Toen", "ze", "het", "nieuws", "hoorde,", "lachte", "ze", "hard"], x: ["Als", "hoort"], e: "Imperfectum regular: hoorde, lachte." },
        { t: "write", es: "El libro que estoy leyendo es interesante.", ac: ["Het boek dat ik lees, is interessant", "Het boek dat ik lees is interessant", "Het boek dat ik aan het lezen ben, is interessant"], e: "het boek → dat." },
        { t: "read", p: "De bibliotheek, die in 1902 werd geopend, is tot maart gesloten wegens verbouwing. Boeken die u heeft geleend, kunt u inleveren bij het filiaal bij het station.", q: "¿Dónde se pueden devolver los libros?", o: ["En la sucursal junto a la estación", "En la biblioteca principal", "No se pueden devolver hasta marzo"], e: "bij het filiaal bij het station." }
      ] },
    { id: "nl-b1-3", lv: "B1", t: "Opinar, proponer y condicional",
      tip: "<p>Condicional y cortesía: <b>zou</b> + infinitivo: Ik <b>zou</b> graag… <b>Zou</b> u mij kunnen helpen?</p><p>Hipótesis: <b>Als</b> ik meer tijd <b>had</b>, <b>zou</b> ik meer reizen.</p><p>Opinar: <b>Volgens mij</b> + verbo: Volgens mij <b>is</b> dat fout. <b>Ik vind dat</b> …</p>",
      ex: [
        { t: "gap", s: "Als ik meer geld ___, zou ik een huis kopen.", o: ["had", "heb", "zou hebben gehad"], e: "Als + pasado, zou + infinitivo." },
        { t: "gap", s: "___ u mij kunnen helpen?", o: ["Zou", "Zal", "Wilde"], e: "Petición cortés: Zou u…?" },
        { t: "gap", s: "Als ik jou was, ___ ik naar de dokter gaan.", o: ["zou", "zal", "wou"], e: "Consejo: zou." },
        { t: "gap", s: "Volgens mij ___ dat een goed idee.", o: ["is", "dat is", "zijn"], e: "Volgens mij ocupa la 1.ª posición → verbo después." },
        { t: "gap", s: "Ik ___ graag een glas water.", o: ["wil", "willen", "wilt"], e: "Ik wil graag…" },
        { t: "mc", q: "«Dat zou leuk zijn» significa…", o: ["Eso sería divertido", "Eso fue divertido", "Eso será divertido"], e: "zou … zijn = sería." },
        { t: "build", es: "¿Qué te parece si vamos al cine?", w: ["Zullen", "we", "naar", "de", "bioscoop", "gaan?"], x: ["Zouden", "gaan we"], e: "Zullen we…? = ¿Vamos a…? (propuesta)." },
        { t: "listen", say: "Ik stel voor dat we vrijdag afspreken.", w: ["Ik", "stel", "voor", "dat", "we", "vrijdag", "afspreken"], x: ["spreken af", "of"], e: "voorstellen = proponer; afspreken = quedar." },
        { t: "write", es: "Si hiciera buen tiempo, iríamos a la playa.", ac: ["Als het mooi weer was, zouden we naar het strand gaan", "Als het mooi weer was zouden we naar het strand gaan", "Als het goed weer was, zouden we naar het strand gaan"], e: "Als … was, zouden we … gaan." },
        { t: "read", p: "Veel steden overwegen om auto's uit het centrum te weren. Voorstanders zeggen dat de lucht schoner zou worden. Critici vinden dat winkels klanten zouden verliezen.", q: "¿Qué temen los críticos?", o: ["Que las tiendas pierdan clientes", "Que el aire esté más sucio", "Que haya más coches"], e: "winkels zouden klanten verliezen." }
      ] },
    { id: "nl-b2-1", lv: "B2", t: "Pasiva y nominalización",
      tip: "<p>Pasiva: <b>worden</b> + participio: Het huis <b>wordt</b> gerenoveerd. Pasado: <b>werd</b>. Perfectum: <b>is</b> gerenoveerd (¡sin «geworden»!).</p><p>Con modal: Dit <b>moet</b> gerepareerd <b>worden</b>.</p><p>Estilo formal: <b>na afloop van</b>, <b>vanwege</b>, <b>ondanks</b> + sustantivo.</p>",
      ex: [
        { t: "gap", s: "De brug ___ in 1990 gebouwd.", o: ["werd", "wordt", "is geworden"], e: "Pasado: werd + participio." },
        { t: "gap", s: "Het contract ___ gisteren ondertekend.", o: ["is", "is geworden", "heeft"], e: "Perfectum pasivo: is + participio." },
        { t: "gap", s: "Deze taak moet vóór vrijdag afgerond ___.", o: ["worden", "zijn geworden", "wordt"], e: "Modal + participio + worden." },
        { t: "gap", s: "___ het slechte weer werd het concert afgelast.", o: ["Vanwege", "Ondanks", "Sinds"], e: "vanwege = a causa de." },
        { t: "gap", s: "___ zijn ziekte is hij geslaagd.", o: ["Ondanks", "Vanwege", "Tijdens"], e: "ondanks = a pesar de." },
        { t: "mc", q: "Forma nominal de «Voordat we vertrekken…»", o: ["Voor ons vertrek…", "Na ons vertrek…", "Tijdens we vertrekken…"], e: "voordat → voor + sustantivo." },
        { t: "build", es: "En Bélgica se habla mucho de este tema.", w: ["In", "België", "wordt", "veel", "over", "dit", "onderwerp", "gepraat"], x: ["werd", "praat"], e: "Pasiva impersonal: er wordt gepraat." },
        { t: "listen", say: "De resultaten worden volgende week bekendgemaakt.", w: ["De", "resultaten", "worden", "volgende", "week", "bekendgemaakt"], x: ["werden", "zijn"], e: "worden + participio." },
        { t: "write", es: "La carta fue enviada ayer.", ac: ["De brief werd gisteren verstuurd", "De brief is gisteren verstuurd", "De brief werd gisteren verzonden", "De brief is gisteren verzonden"], e: "werd/is verstuurd." },
        { t: "read", p: "Als gevolg van de gestegen energieprijzen wordt in veel bedrijven nagedacht over een vierdaagse werkweek. Eerste proefprojecten laten zien dat de productiviteit daarbij niet per se daalt.", q: "¿Qué muestran los proyectos piloto?", o: ["Que la productividad no baja necesariamente", "Que la productividad sube siempre", "Que la energía es más barata"], e: "niet per se = no necesariamente." }
      ] },
    { id: "nl-b2-2", lv: "B2", t: "Conectores y argumentación",
      tip: "<p>Pares: <b>zowel … als</b> (tanto … como), <b>noch … noch</b> (ni … ni), <b>óf … óf</b> (o … o), <b>hoe … hoe</b> (cuanto más … más).</p><p>Finalidad: <b>zodat</b> (para que) / <b>om … te</b> (para + infinitivo).</p><p>Concesión: <b>weliswaar … maar</b>; consecuencia: <b>dus</b>, <b>daardoor</b>, <b>bijgevolg</b>.</p>",
      ex: [
        { t: "gap", s: "Hoe meer je oefent, ___ beter je spreekt.", o: ["hoe", "dan", "des te als"], e: "hoe …, hoe …" },
        { t: "gap", s: "Hij spreekt ___ Engels noch Frans.", o: ["noch", "zowel", "óf"], e: "noch … noch = ni … ni." },
        { t: "gap", s: "Ze spreekt zowel Nederlands ___ Spaans.", o: ["als", "noch", "of"], e: "zowel … als." },
        { t: "gap", s: "Ik spaar geld ___ een auto te kopen.", o: ["om", "zodat", "dat"], e: "om … te + infinitivo." },
        { t: "gap", s: "Ik leg het nog eens uit, ___ iedereen het begrijpt.", o: ["zodat", "om", "omdat te"], e: "Sujetos distintos → zodat." },
        { t: "gap", s: "Het aanbod is ___ goedkoop, maar de kwaliteit is slecht.", o: ["weliswaar", "noch", "hoe"], e: "weliswaar … maar = si bien … pero." },
        { t: "mc", q: "Sinónimo formal de «dus»:", o: ["bijgevolg", "hoewel", "toch"], e: "bijgevolg = por consiguiente." },
        { t: "build", es: "O vienes ahora o me voy sin ti.", w: ["Óf", "je", "komt", "nu,", "óf", "ik", "ga", "zonder", "jou"], x: ["noch", "jij"], e: "óf … óf; zonder + jou." },
        { t: "listen", say: "Het valt niet te ontkennen dat sociale media ons gedrag hebben veranderd.", w: ["Het", "valt", "niet", "te", "ontkennen", "dat", "sociale", "media", "ons", "gedrag", "hebben", "veranderd"], x: ["of", "veranderen"], e: "Het valt niet te ontkennen = no se puede negar." },
        { t: "read", p: "Weliswaar biedt studeren in het buitenland veel voordelen, maar de financiële last mag men niet onderschatten. Beurzen kunnen die last echter aanzienlijk verlichten.", q: "¿Qué pueden hacer las becas?", o: ["Aliviar mucho la carga económica", "Eliminar las ventajas", "Sustituir los estudios"], e: "aanzienlijk verlichten." }
      ] },
    { id: "nl-b2-3", lv: "B2", t: "Estilo indirecto y registro formal",
      tip: "<p>Estilo indirecto con <b>dat</b> y verbo al final; el tiempo se adapta: Hij zei dat hij moe <b>was</b>. Futuro en el pasado: dat hij zou komen.</p><p>Preguntas indirectas con <b>of</b>: Ze vroeg <b>of</b> ik kwam.</p><p>Formal: <b>u</b>; cartas: <b>Geachte heer/mevrouw</b>, <b>Met vriendelijke groet</b>.</p>",
      ex: [
        { t: "gap", s: "Hij vroeg ___ ik zijn adres kende.", o: ["of", "dat", "als"], e: "Pregunta sí/no indirecta → of." },
        { t: "gap", s: "Ze zei dat ze de volgende dag ___ bellen.", o: ["zou", "zal", "zullen"], e: "Futuro en el pasado → zou." },
        { t: "gap", s: "De minister verklaarde dat de situatie onder controle ___.", o: ["was", "is geweest geworden", "wordt zijn"], e: "Concordancia: was." },
        { t: "gap", s: "Wilt ___ het formulier vóór vrijdag terugsturen?", o: ["u", "jij u", "uw"], e: "Formal: u." },
        { t: "gap", s: "Volgens de politie ___ de bestuurder te hard hebben gereden.", o: ["zou", "zal", "werd"], e: "zou = supuestamente (información no confirmada)." },
        { t: "mc", q: "«Met vriendelijke groet» se usa…", o: ["Para despedirse en una carta formal", "Para saludar a un amigo", "Para pedir perdón"], e: "= Atentamente." },
        { t: "build", es: "Me preguntó si vendría.", w: ["Hij", "vroeg", "of", "ik", "zou", "komen"], x: ["dat", "kom"], e: "of ik zou komen." },
        { t: "listen", say: "Een woordvoerder liet weten dat alle mogelijkheden worden onderzocht.", w: ["Een", "woordvoerder", "liet", "weten", "dat", "alle", "mogelijkheden", "worden", "onderzocht"], x: ["werden", "of"], e: "liet weten = comunicó." },
        { t: "write", es: "Dijo que estaba cansado.", ac: ["Hij zei dat hij moe was", "Hij zei, dat hij moe was"], e: "Hij zei dat hij moe was." },
        { t: "read", p: "Geachte klant, hierbij laten wij u weten dat uw bestelling is verzonden. Mocht u het pakket niet binnen vijf werkdagen ontvangen, dan verzoeken wij u contact op te nemen met onze klantenservice.", q: "¿Qué debe hacer el cliente si el paquete no llega en cinco días?", o: ["Contactar con atención al cliente", "Hacer otro pedido", "Esperar otros cinco días"], e: "contact opnemen met de klantenservice." }
      ] }
  ],
  test: {
    A1: [
      { t: "gap", s: "Hoe ___ je?", o: ["heet", "heten", "heetst"], e: "Hoe heet je?" },
      { t: "gap", s: "Ik ___ uit Spanje.", o: ["kom", "komt", "komen"], e: "ik kom." },
      { t: "gap", s: "Ik ___ een zus.", o: ["heb", "heeft", "ben"], e: "ik heb." },
      { t: "mc", q: "«Ik heb honger» significa…", o: ["Tengo hambre", "Tengo sed", "Tengo frío"], e: "honger = hambre." },
      { t: "lmc", say: "Ik woon in Rotterdam en ik werk als verpleegster.", q: "¿Qué has oído?", o: ["Vive en Róterdam y es enfermera", "Estudia en Róterdam", "Vive en Róterdam y es médica"], e: "verpleegster = enfermera." }
    ],
    A2: [
      { t: "gap", s: "Gisteren ___ we naar Gent gegaan.", o: ["zijn", "hebben", "waren"], e: "gaan → zijn." },
      { t: "gap", s: "Ik ga ___ de bus.", o: ["met", "op", "in"], e: "met de bus." },
      { t: "gap", s: "Zij is ouder ___ ik.", o: ["dan", "als", "dat"], e: "dan." },
      { t: "gap", s: "Ik blijf thuis, omdat ik ziek ___.", o: ["ben", "is", "zijn"], e: "omdat → verbo al final." },
      { t: "lmc", say: "De trein naar Utrecht vertrekt vandaag van spoor zeven.", q: "¿De qué vía sale el tren?", o: ["De la 7", "De la 17", "De la 70"], e: "spoor zeven = vía 7." }
    ],
    B1: [
      { t: "gap", s: "___ ik jong was, speelde ik piano.", o: ["Toen", "Als", "Of"], e: "toen." },
      { t: "gap", s: "Het boek ___ ik lees, is spannend.", o: ["dat", "die", "wat"], e: "het boek → dat." },
      { t: "gap", s: "Als ik tijd had, ___ ik komen.", o: ["zou", "zal", "wil"], e: "zou." },
      { t: "gap", s: "Ik weet niet ___ ze vandaag komt.", o: ["of", "als", "dat"], e: "of." },
      { t: "lmc", say: "Hoewel het hotel duur was, waren we niet tevreden over de service.", q: "¿Qué opinan del hotel?", o: ["Caro y con mal servicio", "Barato y con buen servicio", "Caro pero con buen servicio"], e: "niet tevreden = no satisfechos." }
    ],
    B2: [
      { t: "gap", s: "Het gebouw ___ vorig jaar gerenoveerd.", o: ["werd", "wordt", "is geworden"], e: "werd." },
      { t: "gap", s: "Hoe eerder we beginnen, ___ eerder we klaar zijn.", o: ["hoe", "dan", "zo"], e: "hoe … hoe." },
      { t: "gap", s: "Ze vroeg ___ ik mee wilde.", o: ["of", "dat", "als"], e: "of." },
      { t: "gap", s: "___ de staking vielen veel vluchten uit.", o: ["Vanwege", "Hoewel", "Zodat"], e: "vanwege." },
      { t: "lmc", say: "De maatregel is weliswaar omstreden, maar heeft aantoonbaar tot minder ongelukken geleid.", q: "¿Qué se dice de la medida?", o: ["Es polémica, pero ha reducido los accidentes", "Es popular y no ha cambiado nada", "Ha aumentado los accidentes"], e: "minder ongelukken." }
    ]
  },
  exam: {
    A1: { time: 25, pass: 60, model: "Prueba de nivel A1 con formato tipo CNaVT (luisteren, lezen, taalbeschouwing). Aprobado orientativo: 60 % (el CNaVT no publica un porcentaje fijo).", parts: [
      { name: "Luisteren", items: [
        { t: "lmc", say: "De les Nederlands begint maandag om negen uur in lokaal zes.", q: "¿En qué aula es la clase?", o: ["En la 6", "En la 9", "En la 1"], e: "in lokaal zes." },
        { t: "lmc", say: "Een broodje kaas en een jus d'orange, graag.", q: "¿Qué pide?", o: ["Un bocadillo de queso y un zumo de naranja", "Un bocadillo de jamón y un café", "Queso y agua"], e: "broodje kaas, jus d'orange." },
        { t: "lmc", say: "Hoi mam, ik ben vanavond pas om acht uur thuis.", q: "¿A qué hora llega?", o: ["A las ocho", "A las siete", "Ahora mismo"], e: "om acht uur." }
      ] },
      { name: "Lezen", items: [
        { t: "read", p: "Hoi Lisa! Zaterdag ben ik jarig. Ik geef een feestje in de tuin. Kom je ook? Neem je muziek mee? Groetjes, Bram", q: "¿Qué debe llevar Lisa?", o: ["Música", "Un regalo", "Comida"], e: "Neem je muziek mee?" },
        { t: "mc", q: "¿Qué significa el cartel?", s: "Vandaag gesloten", o: ["Hoy cerrado", "Abierto hoy", "Cerrado mañana"], e: "gesloten = cerrado." },
        { t: "mc", q: "¿Qué significa el cartel?", s: "Niet roken", o: ["No fumar", "Zona de fumadores", "No hacer ruido"], e: "roken = fumar." }
      ] },
      { name: "Taalbeschouwing", items: [
        { t: "gap", s: "Wij ___ in Brussel.", o: ["wonen", "woont", "woon"], e: "wij wonen." },
        { t: "gap", s: "Hij ___ een kat.", o: ["heeft", "heb", "hebt"], e: "hij heeft." },
        { t: "gap", s: "Ik drink ___ koffie.", o: ["geen", "niet", "nee"], e: "geen + sustantivo." },
        { t: "gap", s: "Morgen ___ ik naar huis.", o: ["ga", "ik ga", "gaan"], e: "Verbo en 2.ª posición." }
      ] }
    ] },
    A2: { time: 30, pass: 60, model: "Formato tipo CNaVT INFO (A2): luisteren, lezen, taalbeschouwing. Aprobado orientativo: 60 %.", parts: [
      { name: "Luisteren", items: [
        { t: "lmc", say: "Let op: de intercity naar Antwerpen heeft vandaag ongeveer vijftien minuten vertraging.", q: "¿Qué pasa con el tren?", o: ["Llega unos 15 minutos tarde", "Está cancelado", "Sale de la vía 15"], e: "vertraging = retraso." },
        { t: "lmc", say: "Goedemorgen, u spreekt met de praktijk van dokter Peeters. Uw afspraak op dinsdag gaat helaas niet door. Kunt u donderdag om tien uur komen?", q: "¿Qué le proponen?", o: ["Ir el jueves a las diez", "Ir el martes a las diez", "Llamar el jueves"], e: "donderdag om tien uur." },
        { t: "lmc", say: "Ik heb de blauwe jas gepast, maar die was te klein. Daarom heb ik de zwarte genomen.", q: "¿Qué abrigo compró?", o: ["El negro", "El azul", "Ninguno"], e: "de zwarte genomen." }
      ] },
      { name: "Lezen", items: [
        { t: "read", p: "Taalcafé elke woensdag vanaf 18 uur in de bibliotheek. De toegang is gratis, drankjes kosten € 1,50. Inschrijven is niet nodig.", q: "¿Qué es cierto?", o: ["No hace falta inscribirse", "La entrada cuesta € 1,50", "Es solo por la mañana"], e: "Inschrijven is niet nodig." },
        { t: "read", p: "Hoi Sara, bedankt voor je uitnodiging! Helaas kan ik vrijdag niet, omdat ik moet werken. Heb je zondag tijd? Groetjes, Ben", q: "¿Por qué no puede ir Ben el viernes?", o: ["Porque tiene que trabajar", "Porque está enfermo", "Porque está de viaje"], e: "omdat ik moet werken." },
        { t: "mc", q: "¿Qué significa «Uitverkocht»?", o: ["Agotado", "Rebajas", "Cerrado por vacaciones"], e: "uitverkocht = agotado." }
      ] },
      { name: "Taalbeschouwing", items: [
        { t: "gap", s: "Vorige week ___ ik mijn vrienden bezocht.", o: ["heb", "ben", "had gehad"], e: "bezoeken → hebben." },
        { t: "gap", s: "Het restaurant is ___ de bioscoop.", o: ["tegenover", "tussen", "door"], e: "tegenover = enfrente de." },
        { t: "gap", s: "Mijn nieuwe telefoon is duurder ___ de oude.", o: ["dan", "als", "zo"], e: "dan." },
        { t: "gap", s: "Ik leer Nederlands, omdat ik in Gent wil ___.", o: ["werken", "werk", "werkt"], e: "omdat … wil werken." }
      ] }
    ] },
    B1: { time: 35, pass: 60, model: "Formato tipo CNaVT FORM (B1) / Staatsexamen NT2 programma I: luisteren, lezen, taalbeschouwing. Aprobado orientativo: 60 %.", parts: [
      { name: "Luisteren", items: [
        { t: "lmc", say: "Door een ongeval is de A2 tussen Utrecht en Amsterdam in beide richtingen afgesloten. Volg de omleiding.", q: "¿Qué deben hacer los conductores?", o: ["Seguir el desvío", "Esperar en la autopista", "Ir más despacio"], e: "omleiding = desvío." },
        { t: "lmc", say: "Ik vind het goed dat de school later begint. Leerlingen zijn 's ochtends gewoon uitgeruster en kunnen zich beter concentreren.", q: "¿Por qué le parece bien?", o: ["Los alumnos se concentran mejor", "Los profesores trabajan menos", "Las clases son más cortas"], e: "zich beter concentreren." },
        { t: "lmc", say: "Eigenlijk wilde ik geneeskunde studeren, maar na een stage in een werkplaats merkte ik dat ik veel liever met mijn handen werk.", q: "¿Qué descubrió?", o: ["Que prefiere un trabajo manual", "Que quiere estudiar Medicina", "Que no le gustan las prácticas"], e: "liever met mijn handen werken." }
      ] },
      { name: "Lezen", items: [
        { t: "read", pts: 2, p: "Steeds meer jongeren in Nederland zien af van een eigen auto. Vooral in grote steden kiezen ze liever voor deelauto's, de fiets of het openbaar vervoer. Op het platteland blijft een auto voor de meesten echter onmisbaar.", q: "¿Qué pasa en el campo?", o: ["El coche sigue siendo imprescindible", "Se usan más coches compartidos", "Los jóvenes prefieren la bici"], e: "onmisbaar = imprescindible." },
        { t: "read", pts: 2, p: "Geachte heer, mevrouw, op 12 mei heb ik bij u een koffiezetapparaat besteld. Helaas werkt het niet. Ik verzoek u mij het geld terug te betalen of een nieuw apparaat te sturen.", q: "¿Qué pide la persona?", o: ["Que le devuelvan el dinero o le envíen otro", "Que reparen la cafetera en casa", "Un descuento"], e: "geld terugbetalen of een nieuw apparaat sturen." }
      ] },
      { name: "Taalbeschouwing", items: [
        { t: "cloze", title: "Een e-mail aan een vriendin", text: "Lieve Julia, wat leuk [1] je deze zomer bij ons op bezoek wilt komen! Ik weet nog niet [2] ik in juli vakantie krijg. Zodra ik het weet, [3] ik je meteen. Het huis [4] we vorig jaar hebben gekocht, is groot genoeg voor iedereen. Tot snel!",
          g: [{ o: ["dat", "of", "als"], e: "wat leuk dat…" }, { o: ["of", "dat", "wanneer dat"], e: "no sé si → of." }, { o: ["mail", "mailde", "mailen"], e: "Inversión tras la subordinada: Zodra …, mail ik." }, { o: ["dat", "die", "wat"], e: "het huis → dat." }] }
      ] }
    ] },
    B2: { time: 45, pass: 60, model: "Formato tipo CNaVT PROF/STRT (B2) / Staatsexamen NT2 programma II: luisteren, lezen, taalbeschouwing. Aprobado orientativo: 60 %.", parts: [
      { name: "Luisteren", items: [
        { t: "lmc", say: "Onderzoek laat zien dat thuiswerken de productiviteit allerminst verlaagt. Het probleem is eerder dat de grens tussen werk en vrije tijd steeds meer vervaagt.", q: "¿Cuál es el problema según el audio?", o: ["Se difumina el límite entre trabajo y ocio", "Baja la productividad", "Se trabaja menos"], e: "vervagen = difuminarse." },
        { t: "lmc", say: "Ik had nooit gedacht dat ik vrijwilligerswerk zou doen. Maar sinds ik bij de voedselbank help, heb ik het gevoel dat ik iets zinvols doe.", q: "¿Qué siente la persona?", o: ["Que hace algo con sentido", "Que pierde el tiempo", "Que le pagan poco"], e: "iets zinvols." },
        { t: "lmc", say: "De gemeente heeft besloten de oude elektriciteitscentrale niet te slopen, maar om te bouwen tot een cultureel centrum.", q: "¿Qué ha decidido el ayuntamiento?", o: ["Convertir la central en un centro cultural", "Derribar la central", "Construir otra central"], e: "niet slopen, maar ombouwen." }
      ] },
      { name: "Lezen", items: [
        { t: "read", pts: 2, p: "Lange tijd gold plastic als wondermateriaal: goedkoop, licht en vrijwel onbeperkt vormbaar. Inmiddels overheersen echter de zorgen. Microplastics worden aangetroffen in drinkwater, voedsel en zelfs in menselijk bloed.", q: "¿Qué ha cambiado?", o: ["Ahora predominan las preocupaciones", "El plástico es más caro", "Ya no hay microplásticos"], e: "overheersen de zorgen." },
        { t: "read", pts: 2, p: "Weliswaar hebben veel supermarkten plastic tasjes afgeschaft, maar deskundigen betwijfelen of dat voldoende is. Doorslaggevend zou zijn om verpakkingen in het algemeen te verminderen en statiegeldsystemen uit te breiden.", q: "¿Qué sería decisivo según los expertos?", o: ["Reducir envases y ampliar el sistema de depósito", "Prohibir solo las bolsas", "Reciclar más plástico"], e: "verpakkingen verminderen, statiegeld uitbreiden." }
      ] },
      { name: "Taalbeschouwing", items: [
        { t: "cloze", title: "De vierdaagse werkweek", text: "De vierdaagse werkweek [1] momenteel in verschillende bedrijven getest. [2] aanvankelijke scepsis zijn veel werknemers tevredener. Hoe uitgeruster de medewerkers zijn, [3] minder fouten ze maken. Critici wijzen er echter op dat het model niet voor alle sectoren geschikt [4].",
          g: [{ o: ["wordt", "werd geworden", "is geworden"], e: "Pasiva de presente: wordt getest." }, { o: ["Ondanks", "Hoewel", "Vanwege"], e: "ondanks + sustantivo." }, { o: ["hoe", "dan", "zo"], e: "hoe …, hoe …" }, { o: ["zou zijn", "is geweest geworden", "wordt zijn"], e: "Opinión atenuada: zou zijn." }] }
      ] }
    ] }
  }
};

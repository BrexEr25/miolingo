/* MioLingo · Italiano para hispanohablantes (A1 → B2, MCER).
   Formato de los exámenes CELI (Università per Stranieri di Perugia) y CILS (Siena).
   Aprobado según las tablas oficiales del CELI: A1 (Impatto) 16/32 = 50 %; A2, B1 y B2: 60 % de la prueba escrita (54/90, 72/120, 84/140).
   En cada ejercicio la PRIMERA opción es la correcta; la app las baraja. */
window.ML = window.ML || { courses: {} };
ML.courses.it = { id: "it", name: "Italiano", native: "Italiano", voice: "it-IT", dir: "ltr", color: "#12a37f",
    exams: { A1: "CILS A1 · CELI Impatto · PLIDA A1", A2: "CILS A2 · CELI 1 · PLIDA A2", B1: "CILS Uno (B1) · CELI 2 · PLIDA B1", B2: "CILS Due (B2) · CELI 3 · PLIDA B2", C1: "CILS Tre (C1) · CELI 4 · PLIDA C1" },
    links: [["CILS (Univ. de Siena)", "https://cils.unistrasi.it/"], ["CELI (Univ. de Perugia)", "https://www.cvcl.it/"]],
    levels: ["A1", "A2", "B1", "B2"],
    grade: { max: 100, pct: true, pass: { A1: 50, A2: 60, B1: 60, B2: 60 }, src: "CELI de Perugia, en porcentaje" },
    units: [
    { id: "it-a1-1", lv: "A1", t: "Saludos y presentarse",
      tip: "<p><b>essere</b>: io <b>sono</b>, tu <b>sei</b>, lui/lei <b>è</b>.</p><p>Presentarse: <b>Mi chiamo</b> Ana. · <b>Sono di</b> Madrid / <b>Sono spagnolo</b>. · <b>Piacere!</b></p><p>Ciudades con <b>a</b>: Abito <b>a</b> Madrid. Países con <b>in</b>: Abito <b>in</b> Spagna.</p><p><b>Buonasera</b> saluda por la tarde-noche; <b>buonanotte</b> es para despedirse antes de dormir.</p>",
      ex: [
        { t: "pairs", p: [["ciao", "hola / adiós"], ["grazie", "gracias"], ["arrivederci", "adiós"], ["sì", "sí"], ["per favore", "por favor"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["Mi chiamo Ana.", "Io chiamo Ana.", "Mi chiamo è Ana."], e: "chiamarsi: mi chiamo." },
        { t: "gap", s: "Io ___ spagnolo.", o: ["sono", "è", "sei"], e: "io sono, tu sei, lui è." },
        { t: "gap", s: "Tu di dove ___?", o: ["sei", "sono", "siamo"], e: "Di dove sei? = ¿De dónde eres?" },
        { t: "build", es: "Vivo en Madrid.", w: ["Abito", "a", "Madrid"], x: ["in", "sono", "al"], al: ["Vivo a Madrid"], e: "Con ciudades: a Madrid." },
        { t: "listen", say: "Piacere, io sono Luca.", w: ["Piacere", "io", "sono", "Luca"], x: ["sei", "è", "mi"], e: "Piacere = encantado." },
        { t: "mc", q: "«Come stai?» significa…", o: ["¿Cómo estás?", "¿Dónde estás?", "¿Quién eres?"], e: "Formal: Come sta?" },
        { t: "write", es: "Buenas noches (para despedirse antes de dormir).", ac: ["Buonanotte", "Buona notte"], e: "Buonanotte. (Para saludar por la noche: buonasera)." }
      ] },
    { id: "it-a1-2", lv: "A1", t: "Familia, artículos y avere",
      tip: "<p>Artículos: <b>il</b> libro, <b>lo</b> studente (s+consonante, z), <b>l'</b>amico, <b>la</b> casa. Plural: i, gli, le.</p><p><b>avere</b>: io <b>ho</b>, tu <b>hai</b>, lui/lei <b>ha</b> (la h no suena).</p><p>Con familiares en singular, el posesivo va sin artículo: <b>mia</b> madre, pero <b>le mie</b> sorelle.</p>",
      ex: [
        { t: "pairs", p: [["il padre", "el padre"], ["la madre", "la madre"], ["il fratello", "el hermano"], ["la sorella", "la hermana"], ["i figli", "los hijos"]] },
        { t: "gap", s: "Io ___ due fratelli.", o: ["ho", "ha", "hai"], e: "avere: io ho." },
        { t: "gap", s: "___ zio abita a Roma.", o: ["Lo", "Il", "La"], e: "zio empieza por z → lo zio." },
        { t: "gap", s: "Quanti anni ___ tua sorella?", o: ["ha", "è", "hai"], e: "La edad va con avere: ha 20 anni." },
        { t: "gap", s: "___ madre si chiama Lucia.", o: ["Mia", "La mia", "Mio"], e: "Familiar en singular: mia madre, sin artículo." },
        { t: "mc", q: "Plural de «l'amico»:", o: ["gli amici", "i amici", "le amiche"], e: "l'amico → gli amici." },
        { t: "build", es: "Mis padres viven en Milán.", w: ["I", "miei", "genitori", "abitano", "a", "Milano"], x: ["in", "mie"], e: "Plural: i miei genitori; ciudad → a." },
        { t: "listen", say: "Ho una sorella e un fratello.", w: ["Ho", "una", "sorella", "e", "un", "fratello"], x: ["uno", "ha"], e: "un fratello, una sorella." },
        { t: "write", es: "Tengo un perro.", ac: ["Ho un cane"], e: "avere: ho un cane." },
        { t: "read", p: "Ciao! Sono Marco, ho 16 anni e abito a Bologna con i miei genitori e mia sorella Giulia. Giulia ha 10 anni.", q: "¿Cuántos años tiene Giulia?", o: ["10", "16", "6"], e: "Giulia ha 10 anni." }
      ] },
    { id: "it-a1-3", lv: "A1", t: "Rutina, horas y comida",
      tip: "<p>Verbos: <b>-are</b> (parlo), <b>-ere</b> (prendo), <b>-ire</b> (dormo / finisco).</p><p>Horas: <b>Che ore sono?</b> – <b>Sono le</b> otto. <b>È l'una</b>. <b>È mezzogiorno</b>.</p><p>Reflexivos: <b>mi alzo</b>, ti alzi, si alza.</p>",
      ex: [
        { t: "pairs", p: [["la colazione", "el desayuno"], ["il pranzo", "la comida"], ["la cena", "la cena"], ["il pane", "el pan"], ["l'acqua", "el agua"]] },
        { t: "gap", s: "La mattina io ___ alle sette.", o: ["mi alzo", "alzo", "si alza"], e: "alzarsi: io mi alzo." },
        { t: "gap", s: "___ le dieci e mezza.", o: ["Sono", "È", "Ha"], e: "Sono le + hora (salvo l'una)." },
        { t: "gap", s: "Noi ___ la pizza il sabato.", o: ["mangiamo", "mangiate", "mangiano"], e: "noi → -iamo." },
        { t: "gap", s: "Vorrei ___ caffè, per favore.", o: ["un", "uno", "una"], e: "il caffè → un caffè." },
        { t: "mc", q: "«Che ore sono?» – «È mezzanotte» significa…", o: ["Son las doce de la noche", "Son las doce del mediodía", "Es la una"], e: "mezzanotte = medianoche." },
        { t: "build", es: "Por la tarde estudio italiano.", w: ["Il", "pomeriggio", "studio", "italiano"], x: ["studia", "sera"], e: "il pomeriggio = por la tarde." },
        { t: "listen", say: "A che ora comincia la lezione?", w: ["A", "che", "ora", "comincia", "la", "lezione"], x: ["quando", "cominciano"], e: "A che ora…? = ¿A qué hora…?" },
        { t: "write", es: "Es la una.", ac: ["È l'una", "E l'una"], e: "È l'una (singular)." },
        { t: "read", p: "Farmacia Centrale – Orario: lunedì–venerdì 8:30–13:00 e 15:30–19:30. Sabato solo mattina. Domenica chiuso.", q: "¿Cuándo abre el sábado?", o: ["Solo por la mañana", "Todo el día", "No abre"], e: "Sabato solo mattina." }
      ] },
    { id: "it-a2-1", lv: "A2", t: "Contar el pasado (passato prossimo)",
      tip: "<p><b>avere/essere</b> + participio: Ho <b>mangiato</b>. · Sono <b>andato/a</b>.</p><p>Con <b>essere</b> el participio concuerda: Maria è <b>andata</b>; siamo <b>arrivati</b>.</p><p>Participios irregulares: fatto, detto, visto, preso, scritto, letto, venuto, stato.</p>",
      ex: [
        { t: "gap", s: "Ieri ___ andata al cinema.", o: ["sono", "ho", "è"], e: "andare → essere; io (mujer) sono andata." },
        { t: "gap", s: "Abbiamo ___ un bel film.", o: ["visto", "veduto", "vedato"], e: "vedere → visto." },
        { t: "gap", s: "Luca e Paolo sono ___ tardi.", o: ["arrivati", "arrivato", "arrivate"], e: "Concordancia masc. plural: arrivati." },
        { t: "gap", s: "Che cosa hai ___ ieri sera?", o: ["fatto", "fatte", "facciato"], e: "fare → fatto." },
        { t: "gap", s: "Stamattina mi ___ alzato presto.", o: ["sono", "ho", "è"], e: "Reflexivos → essere." },
        { t: "mc", q: "¿Cuál es correcta?", o: ["Ho letto il libro.", "Sono letto il libro.", "Ho leggiuto il libro."], e: "leggere → ho letto." },
        { t: "build", es: "El verano pasado fuimos a Sicilia.", w: ["L'estate", "scorsa", "siamo", "andati", "in", "Sicilia"], x: ["abbiamo", "a"], e: "isla grande → in Sicilia." },
        { t: "listen", say: "Ho scritto una lettera a mia nonna.", w: ["Ho", "scritto", "una", "lettera", "a", "mia", "nonna"], x: ["scrivuto", "sono"], e: "scrivere → scritto." },
        { t: "write", es: "He comido mucho.", ac: ["Ho mangiato molto", "Ho mangiato tanto"], e: "Ho mangiato molto." },
        { t: "read", p: "Cara Sara, la vacanza a Napoli è stata fantastica! Abbiamo visitato Pompei e mangiato la pizza più buona del mondo. Solo l'ultimo giorno ha piovuto. Baci, Elena", q: "¿Qué pasó el último día?", o: ["Llovió", "Visitaron Pompeya", "Comieron pizza"], e: "l'ultimo giorno ha piovuto." }
      ] },
    { id: "it-a2-2", lv: "A2", t: "Ciudad, preposiciones e imperfecto",
      tip: "<p>Preposiciones articuladas: di+il = <b>del</b>, a+il = <b>al</b>, da+la = <b>dalla</b>, in+il = <b>nel</b>, su+la = <b>sulla</b>.</p><p><b>Imperfetto</b> para describir y hábitos del pasado: Da bambino <b>giocavo</b> a calcio.</p><p>Indicaciones: <b>a destra</b>, <b>a sinistra</b>, <b>sempre dritto</b>.</p>",
      ex: [
        { t: "gap", s: "Il libro è ___ tavolo.", o: ["sul", "sullo", "sulla"], e: "su + il = sul." },
        { t: "gap", s: "Vado ___ medico.", o: ["dal", "al", "nel"], e: "A casa de/consulta de una persona → da: dal medico." },
        { t: "gap", s: "Abito ___ centro.", o: ["in", "a", "al"], e: "Abito in centro (expresión fija)." },
        { t: "gap", s: "Da piccolo ___ sempre al parco.", o: ["giocavo", "ho giocato", "giocai"], e: "Hábito del pasado → imperfetto." },
        { t: "gap", s: "Quando ero bambina, ___ a Torino.", o: ["abitavo", "ho abitato", "abito"], e: "Descripción del pasado → imperfetto." },
        { t: "mc", q: "«Sempre dritto» significa…", o: ["Todo recto", "Siempre a la derecha", "Al fondo"], e: "dritto = recto." },
        { t: "build", es: "La farmacia está al lado del banco.", w: ["La", "farmacia", "è", "accanto", "alla", "banca"], x: ["al", "della"], e: "accanto a + la → alla." },
        { t: "listen", say: "Gira a sinistra e poi prendi la seconda strada.", w: ["Gira", "a", "sinistra", "e", "poi", "prendi", "la", "seconda", "strada"], x: ["destra", "secondo"], e: "a sinistra = a la izquierda." },
        { t: "write", es: "Voy en tren.", ac: ["Vado in treno", "Vado col treno", "Vado con il treno"], e: "Medios de transporte: in treno." },
        { t: "read", p: "Avviso: dal 4 al 9 giugno, per lavori, la linea 12 non ferma in Piazza Garibaldi. Usate la fermata di Via Roma.", q: "¿Qué deben hacer los pasajeros?", o: ["Usar la parada de Via Roma", "Coger la línea 9", "Esperar hasta el 4 de junio"], e: "Usate la fermata di Via Roma." }
      ] },
    { id: "it-a2-3", lv: "A2", t: "Comparar, gustos y pronombres",
      tip: "<p>Comparativo: <b>più … di</b> / <b>meno … di</b>: Roma è più grande <b>di</b> Firenze. Igualdad: <b>(così) … come</b>.</p><p><b>piacere</b>: mi <b>piace</b> il gelato / mi <b>piacciono</b> i dolci.</p><p>Pronombres directos: <b>lo, la, li, le</b>. Lo compro. La conosco.</p>",
      ex: [
        { t: "gap", s: "Il treno è più veloce ___ autobus.", o: ["dell'", "che l'", "come l'"], e: "più … di + artículo: dell'autobus." },
        { t: "gap", s: "Mi ___ molto i film italiani.", o: ["piacciono", "piace", "piacere"], e: "Sujeto plural → piacciono." },
        { t: "gap", s: "A Marco non ___ piace il caffè.", o: ["gli", "le", "lo"], e: "a lui → gli." },
        { t: "gap", s: "Conosci Anna? – Sì, ___ conosco bene.", o: ["la", "lo", "le"], e: "Anna (objeto femenino) → la." },
        { t: "gap", s: "Questo ristorante è ___ di quello.", o: ["migliore", "più buono di più", "meglio"], e: "buono → migliore (adjetivo)." },
        { t: "mc", q: "«Meglio» es…", o: ["Adverbio (mejor: «canta meglio»)", "Adjetivo (un piatto meglio)", "Superlativo de «male»"], e: "meglio adverbio; migliore adjetivo." },
        { t: "build", es: "Este piso es más barato que el otro.", w: ["Questo", "appartamento", "è", "più", "economico", "dell'altro"], x: ["che", "meno"], e: "più … di + l'altro." },
        { t: "listen", say: "Preferisco il mare alla montagna.", w: ["Preferisco", "il", "mare", "alla", "montagna"], x: ["che", "di"], e: "preferire A a B." },
        { t: "write", es: "Me gusta leer.", ac: ["Mi piace leggere"], e: "Mi piace + infinitivo." },
        { t: "read", p: "Appartamento A: 55 m², 700 € al mese, centro. Appartamento B: 70 m², 620 € al mese, periferia.", q: "¿Qué es cierto?", o: ["El B es más grande y más barato", "El A es más grande", "El B está en el centro"], e: "B: 70 m², 620 €." }
      ] },
    { id: "it-b1-1", lv: "B1", t: "Futuro, condicional y opinar",
      tip: "<p>Futuro: parler<b>ò</b>, andr<b>ò</b>, sar<b>ò</b>, avr<b>ò</b>. También para suposiciones: Sarà a casa.</p><p>Condicional: vorr<b>ei</b>, potr<b>ei</b>, dovr<b>esti</b>.</p><p>Opinión: <b>Secondo me</b> + indicativo; <b>Penso che</b> + congiuntivo.</p>",
      ex: [
        { t: "gap", s: "L'anno prossimo ___ in Italia.", o: ["andrò", "anderò", "vado andato"], e: "andare → andrò." },
        { t: "gap", s: "Che ore sono? Non so, ___ le tre.", o: ["saranno", "sono state", "sarebbero"], e: "Futuro de suposición: saranno." },
        { t: "gap", s: "___ un caffè, per favore.", o: ["Vorrei", "Volevo essere", "Voglio stato"], e: "Petición cortés: vorrei." },
        { t: "gap", s: "Al posto tuo ___ dal medico.", o: ["andrei", "andrò", "vado"], e: "Consejo → condicional." },
        { t: "gap", s: "Secondo me, questa soluzione ___ migliore.", o: ["è", "sia", "sarebbe stata"], e: "Secondo me + indicativo." },
        { t: "mc", q: "«Dovresti studiare di più» expresa…", o: ["Un consejo", "Una orden obligatoria", "Algo pasado"], e: "dovresti = deberías." },
        { t: "build", es: "Me gustaría vivir en Roma.", w: ["Mi", "piacerebbe", "vivere", "a", "Roma"], x: ["piacerà", "in"], e: "Mi piacerebbe + infinitivo." },
        { t: "listen", say: "Quando finirò l'università, cercherò lavoro all'estero.", w: ["Quando", "finirò", "l'università,", "cercherò", "lavoro", "all'estero"], x: ["finisco", "cerco"], e: "Futuro en las dos partes." },
        { t: "write", es: "Podría ayudarte mañana.", ac: ["Potrei aiutarti domani", "Domani potrei aiutarti", "Ti potrei aiutare domani"], e: "Potrei aiutarti." },
        { t: "read", p: "Secondo un recente sondaggio, sette italiani su dieci vorrebbero lavorare da casa almeno due giorni a settimana. Molte aziende, però, preferiscono ancora la presenza in ufficio.", q: "¿Qué prefieren muchas empresas?", o: ["El trabajo presencial", "El teletrabajo total", "Dos días de vacaciones"], e: "preferiscono la presenza in ufficio." }
      ] },
    { id: "it-b1-2", lv: "B1", t: "Congiuntivo presente",
      tip: "<p>Tras verbos de opinión, deseo o duda: <b>penso che</b>, <b>credo che</b>, <b>voglio che</b>, <b>spero che</b> + congiuntivo.</p><p>Formas: (che io) parl<b>i</b>, prend<b>a</b>, dorm<b>a</b>; sia, abbia, vada, faccia.</p><p>También tras <b>benché</b>, <b>affinché</b>, <b>prima che</b>.</p>",
      ex: [
        { t: "gap", s: "Penso che Marco ___ ragione.", o: ["abbia", "ha", "avrà avuto"], e: "Penso che + congiuntivo: abbia." },
        { t: "gap", s: "Spero che tu ___ bene.", o: ["stia", "stai", "sta"], e: "stare → che tu stia." },
        { t: "gap", s: "È importante che voi ___ in orario.", o: ["arriviate", "arrivate", "arrivano"], e: "È importante che + congiuntivo." },
        { t: "gap", s: "Benché ___ stanco, continua a lavorare.", o: ["sia", "è", "era"], e: "benché + congiuntivo." },
        { t: "gap", s: "So che lui ___ in Spagna.", o: ["è", "sia", "fosse"], e: "sapere (certeza) → indicativo." },
        { t: "mc", q: "¿Cuál es correcta?", o: ["Voglio che tu venga.", "Voglio che tu vieni.", "Voglio tu venire."], e: "venire → che tu venga." },
        { t: "build", es: "Creo que es demasiado tarde.", w: ["Credo", "che", "sia", "troppo", "tardi"], x: ["è", "di"], e: "Credo che sia…" },
        { t: "listen", say: "Ti spiego tutto prima che arrivino gli altri.", w: ["Ti", "spiego", "tutto", "prima", "che", "arrivino", "gli", "altri"], x: ["arrivano", "di"], e: "prima che + congiuntivo." },
        { t: "write", es: "Espero que haga buen tiempo.", ac: ["Spero che faccia bel tempo", "Spero che ci sia bel tempo"], e: "fare → faccia." },
        { t: "read", p: "Il sindaco ha dichiarato: «È necessario che tutti i cittadini facciano la raccolta differenziata. Solo così potremo ridurre i costi dei rifiuti.»", q: "¿Qué pide el alcalde?", o: ["Que todos separen la basura", "Que se paguen más impuestos", "Que se cierre el vertedero"], e: "raccolta differenziata = reciclaje selectivo." }
      ] },
    { id: "it-b1-3", lv: "B1", t: "Pronombres combinados y relativos",
      tip: "<p>Combinados: <b>me lo</b>, <b>te la</b>, <b>glielo</b> (a él/ella/usted + lo). Ne = de eso / de ello: <b>Ne</b> voglio due.</p><p>Relativos: <b>che</b> (sujeto/objeto), <b>cui</b> tras preposición: la città <b>in cui</b> vivo.</p><p><b>ci</b> = allí: <b>Ci</b> vado domani.</p>",
      ex: [
        { t: "gap", s: "Dai il libro a Luca? – Sì, ___ do domani.", o: ["glielo", "lo gli", "gli lo"], e: "gli + lo → glielo (una sola palabra)." },
        { t: "gap", s: "Quante mele vuoi? – ___ voglio tre.", o: ["Ne", "Le", "Ci"], e: "ne para cantidades." },
        { t: "gap", s: "Vai a Roma? – Sì, ___ vado domani.", o: ["ci", "ne", "lo"], e: "ci = allí." },
        { t: "gap", s: "La ragazza ___ ho conosciuto è spagnola.", o: ["che", "cui", "la quale di"], e: "Objeto directo → che." },
        { t: "gap", s: "È il motivo per ___ sono venuto.", o: ["cui", "che", "quale"], e: "Tras preposición → cui." },
        { t: "mc", q: "«Me lo puoi spiegare?» significa…", o: ["¿Me lo puedes explicar?", "¿Puedo explicártelo?", "¿Se lo puedes explicar?"], e: "me lo = me lo." },
        { t: "build", es: "La casa en la que vivo es pequeña.", w: ["La", "casa", "in", "cui", "abito", "è", "piccola"], x: ["che", "piccolo"], e: "in cui." },
        { t: "listen", say: "Te lo dico domani, va bene?", w: ["Te", "lo", "dico", "domani,", "va", "bene?"], x: ["Ti", "dici"], e: "ti + lo → te lo." },
        { t: "write", es: "Se lo he dicho (a ella).", ac: ["Gliel'ho detto"], e: "le + lo → glielo." },
        { t: "read", p: "Il museo, che è stato restaurato l'anno scorso, riapre domenica. L'ingresso, per cui di solito si pagano 12 euro, sarà gratuito per tutto il mese.", q: "¿Cuánto costará la entrada este mes?", o: ["Nada", "12 euros", "6 euros"], e: "sarà gratuito." }
      ] },
    { id: "it-b2-1", lv: "B2", t: "Periodo ipotetico e imperfetto del congiuntivo",
      tip: "<p>Hipótesis posible: <b>Se avessi</b> tempo, <b>viaggerei</b> di più.</p><p>Hipótesis en el pasado: <b>Se avessi studiato</b>, <b>avrei superato</b> l'esame.</p><p>Concordancia: <b>Pensavo che</b> fosse / avesse (pasado → congiuntivo imperfetto).</p>",
      ex: [
        { t: "gap", s: "Se ___ più soldi, comprerei una casa al mare.", o: ["avessi", "avrei", "ho"], e: "Se + congiuntivo imperfetto." },
        { t: "gap", s: "Se mi avessi chiamato, ___ venuto.", o: ["sarei", "fossi", "ero"], e: "Condizionale passato: sarei venuto." },
        { t: "gap", s: "Pensavo che tu ___ già partito.", o: ["fossi", "sei", "saresti"], e: "Pensavo che + congiuntivo." },
        { t: "gap", s: "Vorrei che voi ___ più attenzione.", o: ["faceste", "fate", "facciate"], e: "Vorrei che + congiuntivo imperfetto." },
        { t: "gap", s: "Parla come se ___ tutto.", o: ["sapesse", "sa", "saprebbe"], e: "come se + congiuntivo imperfetto." },
        { t: "mc", q: "«Se fossi in te, non lo farei» significa…", o: ["Yo que tú, no lo haría", "Si fuera tú, lo haría", "Si eres tú, no lo hagas"], e: "Se fossi in te = yo que tú." },
        { t: "build", es: "Si hubiera llovido, nos habríamos quedado en casa.", w: ["Se", "avesse", "piovuto,", "saremmo", "rimasti", "a", "casa"], x: ["avremmo", "fosse"], e: "rimanere → essere: saremmo rimasti." },
        { t: "listen", say: "Magari potessi venire anch'io!", w: ["Magari", "potessi", "venire", "anch'io"], x: ["posso", "potrei"], e: "Magari + congiuntivo imperfetto = ojalá." },
        { t: "write", es: "Si tuviera tiempo, aprendería japonés.", ac: ["Se avessi tempo, imparerei il giapponese", "Se avessi tempo imparerei il giapponese", "Se avessi tempo, imparerei giapponese", "Se avessi tempo imparerei giapponese"], e: "Se avessi…, imparerei…" },
        { t: "read", p: "Se il governo avesse investito prima nelle energie rinnovabili, oggi le bollette sarebbero meno care, sostengono gli esperti. Ma, aggiungono, non è troppo tardi per cambiare rotta.", q: "¿Qué dicen los expertos?", o: ["Que aún se está a tiempo de cambiar", "Que ya es demasiado tarde", "Que las facturas bajarán pronto"], e: "non è troppo tardi." }
      ] },
    { id: "it-b2-2", lv: "B2", t: "Conectores y textos argumentativos",
      tip: "<p>Concesión: <b>sebbene / nonostante</b> + congiuntivo; <b>tuttavia</b>, <b>eppure</b>.</p><p>Causa y consecuencia: <b>dato che</b>, <b>poiché</b>, <b>quindi</b>, <b>pertanto</b>.</p><p>Finalidad: <b>affinché</b> + congiuntivo; <b>per</b> + infinitivo.</p>",
      ex: [
        { t: "gap", s: "___ fosse tardi, siamo usciti.", o: ["Nonostante", "Perché", "Quindi"], e: "nonostante + congiuntivo = aunque." },
        { t: "gap", s: "Il progetto è interessante; ___, costa troppo.", o: ["tuttavia", "affinché", "poiché"], e: "tuttavia = sin embargo." },
        { t: "gap", s: "Te lo ripeto ___ tu lo capisca.", o: ["affinché", "perciò", "sebbene"], e: "affinché + congiuntivo = para que." },
        { t: "gap", s: "___ pioveva, abbiamo preso un taxi.", o: ["Dato che", "Sebbene", "Affinché"], e: "dato che = dado que." },
        { t: "gap", s: "I costi sono aumentati, ___ i prezzi saliranno.", o: ["pertanto", "benché", "nonostante"], e: "pertanto = por lo tanto." },
        { t: "mc", q: "Sinónimo de «eppure»:", o: ["Sin embargo / y aun así", "Por lo tanto", "Es decir"], e: "eppure = y sin embargo." },
        { t: "build", es: "A pesar de la lluvia, el concierto continuó.", w: ["Nonostante", "la", "pioggia,", "il", "concerto", "è", "continuato"], x: ["Sebbene", "ha"], e: "nonostante + sustantivo." },
        { t: "listen", say: "Non solo è caro, ma è anche poco pratico.", w: ["Non", "solo", "è", "caro,", "ma", "è", "anche", "poco", "pratico"], x: ["però", "pure"], e: "non solo … ma anche." },
        { t: "write", es: "Aunque sea difícil, lo intentaré.", ac: ["Anche se è difficile, ci proverò", "Sebbene sia difficile, ci proverò", "Benché sia difficile, ci proverò", "Nonostante sia difficile, ci proverò", "Anche se è difficile, lo proverò"], e: "sebbene/benché + congiuntivo, o anche se + indicativo." },
        { t: "read", p: "Sebbene lo smart working abbia ridotto il traffico nelle grandi città, ha anche avuto conseguenze negative per bar e ristoranti dei quartieri d'affari, che hanno perso gran parte della clientela.", q: "¿Quién ha salido perjudicado?", o: ["Bares y restaurantes de zonas de oficinas", "Los conductores", "Los trabajadores en casa"], e: "hanno perso gran parte della clientela." }
      ] },
    { id: "it-b2-3", lv: "B2", t: "Pasiva, discurso indirecto y registro formal",
      tip: "<p>Pasiva: <b>essere</b> o <b>venire</b> + participio: La legge <b>viene approvata</b>. Con deber: <b>va fatto</b> = debe hacerse.</p><p>Si pasiva: <b>Si vendono</b> case.</p><p>Discurso indirecto: Ha detto che <b>sarebbe venuto</b> (futuro en el pasado = condizionale passato).</p>",
      ex: [
        { t: "gap", s: "Il ponte ___ costruito nel 1950.", o: ["fu", "ha", "venne stato"], e: "Pasiva con passato remoto: fu costruito." },
        { t: "gap", s: "Questo modulo ___ compilato in stampatello.", o: ["va", "viene stato", "ha"], e: "andare + participio = debe ser." },
        { t: "gap", s: "In questo negozio si ___ prodotti biologici.", o: ["vendono", "vende", "venduti"], e: "Si pasiva + plural → vendono." },
        { t: "gap", s: "Mi ha detto che ___ il giorno dopo.", o: ["sarebbe venuto", "verrà", "viene"], e: "Futuro en el pasado → condizionale passato." },
        { t: "gap", s: "Ha chiesto se ___ aiutarlo.", o: ["potessimo", "possiamo", "potremo"], e: "Pregunta indirecta en pasado → congiuntivo imperfetto." },
        { t: "mc", q: "En una carta formal, «La ringrazio» se dirige a…", o: ["Usted (Lei)", "Ella, una tercera persona", "Vosotros"], e: "Lei de cortesía, con mayúscula." },
        { t: "build", es: "Los resultados serán publicados la semana que viene.", w: ["I", "risultati", "verranno", "pubblicati", "la", "settimana", "prossima"], x: ["pubblicato", "hanno"], e: "venire + participio." },
        { t: "listen", say: "La riunione è stata rinviata a data da destinarsi.", w: ["La", "riunione", "è", "stata", "rinviata", "a", "data", "da", "destinarsi"], x: ["ha", "stato"], e: "rinviata = aplazada." },
        { t: "write", es: "Dijo que estaba cansado.", ac: ["Ha detto che era stanco", "Disse che era stanco"], e: "Discurso indirecto: era stanco." },
        { t: "read", p: "Gentile cliente, La informiamo che il Suo ordine è stato spedito. Qualora il pacco non venisse consegnato entro cinque giorni lavorativi, La preghiamo di contattare il nostro servizio clienti.", q: "¿Qué debe hacer el cliente si el paquete no llega en cinco días?", o: ["Contactar con atención al cliente", "Hacer otro pedido", "Esperar otros cinco días"], e: "La preghiamo di contattare il servizio clienti." }
      ] }
  ],
  test: {
    A1: [
      { t: "gap", s: "Come ti ___?", o: ["chiami", "chiama", "chiamo"], e: "tu ti chiami." },
      { t: "gap", s: "Io ___ spagnola.", o: ["sono", "ho", "è"], e: "essere: io sono." },
      { t: "gap", s: "Abito ___ Madrid.", o: ["a", "in", "di"], e: "Ciudad → a." },
      { t: "mc", q: "«Ho fame» significa…", o: ["Tengo hambre", "Tengo sed", "Tengo sueño"], e: "fame = hambre." },
      { t: "lmc", say: "Lavoro in un ospedale, sono infermiera.", q: "¿Qué has oído?", o: ["Es enfermera en un hospital", "Es médica en un hospital", "Trabaja en una escuela"], e: "infermiera = enfermera." }
    ],
    A2: [
      { t: "gap", s: "Ieri siamo ___ al mare.", o: ["andati", "andato", "andate a"], e: "essere + participio en plural." },
      { t: "gap", s: "Il gatto dorme ___ divano.", o: ["sul", "sulla", "su il"], e: "su + il = sul." },
      { t: "gap", s: "Mi ___ le lasagne.", o: ["piacciono", "piace", "piaccio"], e: "Plural → piacciono." },
      { t: "gap", s: "Da bambino ___ molto timido.", o: ["ero", "sono stato", "fui stato"], e: "Descripción del pasado → imperfetto." },
      { t: "lmc", say: "Il treno per Firenze parte dal binario quattro alle undici e un quarto.", q: "¿A qué hora sale el tren?", o: ["A las 11:15", "A las 4:15", "A las 11:45"], e: "undici e un quarto = 11:15." }
    ],
    B1: [
      { t: "gap", s: "Penso che lei ___ ragione.", o: ["abbia", "ha", "avere"], e: "Penso che + congiuntivo." },
      { t: "gap", s: "L'anno prossimo ___ a Milano.", o: ["vivrò", "vivevo", "ho vissuto"], e: "Futuro." },
      { t: "gap", s: "Quanti libri hai? – ___ ho dieci.", o: ["Ne", "Li", "Ci"], e: "Cantidad → ne." },
      { t: "gap", s: "La città ___ cui vivo è bellissima.", o: ["in", "che", "di che"], e: "in cui." },
      { t: "lmc", say: "Avrei voluto venire alla festa, ma purtroppo stavo male.", q: "¿Fue a la fiesta?", o: ["No, estaba enfermo", "Sí, pero tarde", "No, no quería ir"], e: "stavo male = estaba enfermo." }
    ],
    B2: [
      { t: "gap", s: "Se ___ saputo, ti avrei avvisato.", o: ["avessi", "avrei", "ho"], e: "Se + congiuntivo trapassato." },
      { t: "gap", s: "Nonostante ___ stanchi, abbiamo continuato.", o: ["fossimo", "eravamo", "saremmo"], e: "nonostante + congiuntivo." },
      { t: "gap", s: "Ha detto che ___ il giorno dopo.", o: ["avrebbe chiamato", "chiamerà", "chiama"], e: "Futuro en el pasado." },
      { t: "gap", s: "Questa pratica ___ consegnata entro venerdì.", o: ["va", "ha", "viene stata"], e: "andare + participio = debe." },
      { t: "lmc", say: "Sebbene la proposta sia stata criticata, alla fine è stata approvata a larga maggioranza.", q: "¿Qué pasó con la propuesta?", o: ["Fue aprobada por amplia mayoría", "Fue rechazada", "Se aplazó"], e: "approvata a larga maggioranza." }
    ]
  },
  exam: {
    A1: { time: 25, pass: 50, model: "Formato tipo CELI Impatto (A1, Università per Stranieri di Perugia): ascolto, lettura y lengua. Aprobado: 50 %.", parts: [
      { name: "Ascolto", items: [
        { t: "lmc", say: "Il corso di italiano comincia lunedì alle nove, in aula sei.", q: "¿En qué aula es el curso?", o: ["En la 6", "En la 9", "En la 1"], e: "in aula sei." },
        { t: "lmc", say: "Un cappuccino e un cornetto alla crema, per favore.", q: "¿Qué pide?", o: ["Un capuchino y un cruasán de crema", "Un café y un bocadillo", "Un té y un cruasán"], e: "cappuccino e cornetto." },
        { t: "lmc", say: "Mamma, arrivo a casa verso le otto.", q: "¿A qué hora llega?", o: ["Sobre las ocho", "A las siete", "A las once"], e: "verso le otto." }
      ] },
      { name: "Lettura", items: [
        { t: "read", p: "Ciao Paola! Sabato faccio una festa per il mio compleanno, a casa mia alle 20. Porta qualcosa da bere! Luca", q: "¿Qué tiene que llevar Paola?", o: ["Algo de beber", "Un regalo", "Un pastel"], e: "qualcosa da bere." },
        { t: "mc", q: "¿Qué significa el cartel?", s: "CHIUSO PER FERIE", o: ["Cerrado por vacaciones", "Cerrado por obras", "Abierto en festivos"], e: "ferie = vacaciones." },
        { t: "mc", q: "¿Qué significa el cartel?", s: "VIETATO FUMARE", o: ["Prohibido fumar", "Zona de fumadores", "Prohibido el paso"], e: "vietato = prohibido." }
      ] },
      { name: "Lingua", items: [
        { t: "gap", s: "Noi ___ a Napoli.", o: ["abitiamo", "abitate", "abitano"], e: "noi → -iamo." },
        { t: "gap", s: "Lei ___ un fratello.", o: ["ha", "è", "hai"], e: "lei ha." },
        { t: "gap", s: "___ studenti sono simpatici.", o: ["Gli", "I", "Le"], e: "s + consonante → gli studenti." },
        { t: "gap", s: "Non ___ la carne.", o: ["mangio", "mangia", "mangi io"], e: "io mangio." }
      ] }
    ] },
    A2: { time: 30, pass: 60, model: "Formato tipo CELI 1 (A2): comprensión auditiva, lectura y competencia lingüística. Aprobado: 60 % del escrito.", parts: [
      { name: "Comprensione dell'ascolto", items: [
        { t: "lmc", say: "Attenzione: il treno regionale per Bologna partirà con circa venti minuti di ritardo.", q: "¿Qué pasa con el tren?", o: ["Sale con unos veinte minutos de retraso", "Está cancelado", "Sale de la vía 20"], e: "ritardo = retraso." },
        { t: "lmc", say: "Buongiorno, sono la segreteria del dottor Bianchi. Il suo appuntamento di martedì è annullato. Può venire giovedì alle dieci?", q: "¿Qué le proponen?", o: ["Ir el jueves a las diez", "Ir el martes a las diez", "Llamar el jueves"], e: "giovedì alle dieci." },
        { t: "lmc", say: "Ho provato la giacca blu, ma era troppo piccola, così ho preso quella nera.", q: "¿Qué chaqueta se llevó?", o: ["La negra", "La azul", "Ninguna"], e: "ho preso quella nera." }
      ] },
      { name: "Comprensione della lettura", items: [
        { t: "read", p: "Corso di cucina ogni mercoledì dalle 18 alle 20 presso la biblioteca comunale. Iscrizione gratuita, ingredienti a carico dei partecipanti (5 euro).", q: "¿Qué hay que pagar?", o: ["Los ingredientes, 5 euros", "La inscripción", "Nada"], e: "ingredienti a carico dei partecipanti." },
        { t: "read", p: "Cara Anna, grazie dell'invito! Purtroppo venerdì non posso venire perché devo lavorare. Sei libera domenica? Un abbraccio, Sara", q: "¿Por qué no puede ir Sara el viernes?", o: ["Porque tiene que trabajar", "Porque está enferma", "Porque está de viaje"], e: "perché devo lavorare." },
        { t: "mc", q: "¿Qué significa «Esaurito»?", o: ["Agotado", "Rebajado", "Cerrado"], e: "esaurito = agotado." }
      ] },
      { name: "Competenza linguistica", items: [
        { t: "gap", s: "La settimana scorsa ___ visitato i nonni.", o: ["ho", "sono", "avevo stato"], e: "visitare → avere." },
        { t: "gap", s: "Il ristorante è di fronte ___ cinema.", o: ["al", "del", "il"], e: "di fronte a + il = al." },
        { t: "gap", s: "Questo telefono è più caro ___ quello.", o: ["di", "che", "come"], e: "più … di." },
        { t: "gap", s: "A Laura ___ piace ballare.", o: ["le", "gli", "la"], e: "a lei → le." }
      ] }
    ] },
    B1: { time: 35, pass: 60, model: "Formato tipo CELI 2 (B1): comprensión auditiva, lectura y competencia lingüística. Aprobado: 60 % del escrito (72 de 120).", parts: [
      { name: "Comprensione dell'ascolto", items: [
        { t: "lmc", say: "A causa di un incidente, l'autostrada A1 è chiusa tra Firenze e Bologna. Si consiglia di uscire a Barberino e seguire la deviazione.", q: "¿Qué se aconseja?", o: ["Salir en Barberino y seguir el desvío", "Esperar en la autopista", "Volver a Florencia"], e: "seguire la deviazione." },
        { t: "lmc", say: "Secondo me è giusto che le scuole inizino più tardi: i ragazzi la mattina sono più riposati e si concentrano meglio.", q: "¿Por qué le parece bien?", o: ["Los chicos se concentran mejor", "Los profesores trabajan menos", "Las clases son más cortas"], e: "si concentrano meglio." },
        { t: "lmc", say: "Volevo fare medicina, ma dopo uno stage in una falegnameria ho capito che il lavoro manuale mi piace molto di più.", q: "¿Qué descubrió?", o: ["Que prefiere un oficio manual", "Que quiere estudiar Medicina", "Que no le gustan las prácticas"], e: "il lavoro manuale mi piace di più." }
      ] },
      { name: "Comprensione della lettura", items: [
        { t: "read", pts: 2, p: "Sempre più giovani italiani rinunciano all'auto di proprietà. Nelle grandi città preferiscono il car sharing, la bicicletta o i mezzi pubblici. Nei piccoli centri, invece, la macchina resta per molti indispensabile.", q: "¿Qué pasa en los pueblos?", o: ["El coche sigue siendo imprescindible", "Se usa más el car sharing", "Los jóvenes prefieren la bici"], e: "resta indispensabile." },
        { t: "read", pts: 2, p: "Spettabile ditta, il 12 maggio ho acquistato sul vostro sito una macchina da caffè che purtroppo non funziona. Vi chiedo di rimborsarmi o di inviarmene una nuova.", q: "¿Qué pide la persona?", o: ["Que le devuelvan el dinero o le envíen otra", "Que reparen la cafetera en casa", "Un descuento"], e: "rimborsarmi o inviarmene una nuova." }
      ] },
      { name: "Competenza linguistica", items: [
        { t: "cloze", title: "Una mail a un'amica", text: "Cara Giulia, che bello che tu [1] venire a trovarci quest'estate! Non so ancora [2] avrò le ferie a luglio. Appena lo [3], ti scrivo. La casa [4] abbiamo comprato l'anno scorso è abbastanza grande per tutti. A presto!",
          g: [{ o: ["voglia", "vuoi", "volessi"], e: "che bello che + congiuntivo." }, { o: ["se", "che", "quando che"], e: "non so se = no sé si." }, { o: ["saprò", "so", "sapevo"], e: "Appena + futuro." }, { o: ["che", "cui", "la quale di"], e: "Objeto directo → che." }] }
      ] }
    ] },
    B2: { time: 45, pass: 60, model: "Formato tipo CELI 3 (B2): comprensión auditiva, lectura y competencia lingüística. Aprobado: 60 % del escrito (84 de 140).", parts: [
      { name: "Comprensione dell'ascolto", items: [
        { t: "lmc", say: "Diversi studi dimostrano che il lavoro da casa non riduce affatto la produttività. Il vero problema, semmai, è che il confine tra lavoro e tempo libero diventa sempre più sfumato.", q: "¿Cuál es el problema según el audio?", o: ["Se difumina el límite entre trabajo y ocio", "Baja la productividad", "Se trabaja menos"], e: "sfumato = difuminado." },
        { t: "lmc", say: "Non avrei mai pensato di fare volontariato, ma da quando aiuto al banco alimentare sento di fare qualcosa di utile.", q: "¿Qué siente la persona?", o: ["Que hace algo útil", "Que pierde el tiempo", "Que le pagan poco"], e: "qualcosa di utile." },
        { t: "lmc", say: "Il comune ha deciso di non demolire la vecchia centrale elettrica, bensì di trasformarla in un centro culturale.", q: "¿Qué ha decidido el ayuntamiento?", o: ["Convertir la central en un centro cultural", "Derribar la central", "Construir otra central"], e: "non demolire, bensì trasformare." }
      ] },
      { name: "Comprensione della lettura", items: [
        { t: "read", pts: 2, p: "A lungo la plastica è stata considerata un materiale miracoloso: economica, leggera e modellabile quasi all'infinito. Oggi, però, prevalgono i dubbi. Le microplastiche si trovano ormai nell'acqua potabile, negli alimenti e persino nel sangue umano.", q: "¿Qué ha cambiado?", o: ["Ahora predominan las dudas", "El plástico es más caro", "Ya no hay microplásticos"], e: "prevalgono i dubbi." },
        { t: "read", pts: 2, p: "Anche se molti supermercati hanno eliminato i sacchetti di plastica, gli esperti dubitano che basti. Sarebbe decisivo, piuttosto, ridurre gli imballaggi in generale e diffondere i sistemi di vuoto a rendere.", q: "¿Qué sería decisivo según los expertos?", o: ["Reducir envases y extender los retornables", "Prohibir solo las bolsas", "Reciclar más"], e: "ridurre gli imballaggi e il vuoto a rendere." }
      ] },
      { name: "Competenza linguistica", items: [
        { t: "cloze", title: "La settimana corta", text: "La settimana lavorativa di quattro giorni [1] sperimentata in diverse aziende. [2] lo scetticismo iniziale, molti dipendenti si dicono più soddisfatti. I critici sostengono però che il modello non [3] adatto a tutti i settori e che, se fosse applicato ovunque, [4] aumentare i costi.",
          g: [{ o: ["viene", "è stata stata", "ha"], e: "Pasiva con venire: viene sperimentata." }, { o: ["Nonostante", "Sebbene", "Perché"], e: "nonostante + sustantivo." }, { o: ["sia", "è", "sarà"], e: "sostenere che (opinión) + congiuntivo." }, { o: ["farebbe", "fa", "facesse"], e: "Periodo ipotetico: se fosse…, farebbe." }] }
      ] }
    ] }
  }
};

/* MioLingo · Alemán para hispanohablantes (A1 → B2, MCER).
   Gramática según los descriptores del MCER y el formato del Goethe-Zertifikat (Goethe-Institut).
   Aprobado según el reglamento Goethe: A1 y A2, 60 de 100 puntos; B1 y B2 son modulares y cada módulo se aprueba con el 60 %.
   En cada ejercicio la PRIMERA opción es la correcta; la app las baraja. */
window.ML = window.ML || { courses: {} };
ML.courses.de = { id: "de", name: "Alemán", native: "Deutsch", voice: "de-DE", voice2: "de-AT", dir: "ltr", color: "#e0a800",
  levels: ["A1", "A2", "B1", "B2"],
  grade: { max: 100, pass: 60, pct: false, src: "Goethe-Zertifikat, sobre 100" },
  exams: { A1: "Goethe-Zertifikat A1 (Start Deutsch 1)", A2: "Goethe-Zertifikat A2 · telc Deutsch A2", B1: "Goethe-Zertifikat B1 · telc B1 · ÖSD B1", B2: "Goethe-Zertifikat B2 · telc B2 · TestDaF (TDN 3–4)", C1: "Goethe-Zertifikat C1 · TestDaF (TDN 4–5) · telc C1 Hochschule" },
  links: [["Goethe-Institut: exámenes", "https://www.goethe.de/de/spr/prf.html"]],
  units: [
    { id: "de-a1-1", lv: "A1", t: "Saludos y presentarse",
      tip: "<p>Presentarse: <b>Ich heiße</b> Ana. · <b>Ich komme aus</b> Spanien. · <b>Freut mich!</b></p><p>Verbos: ich komm<b>e</b>, du komm<b>st</b>, er/sie komm<b>t</b>.</p><p>Con profesiones no se usa artículo: <b>Ich bin Student / Studentin</b>.</p><p><b>du</b> = tú · <b>Sie</b> = usted (siempre con mayúscula).</p>",
      ex: [
        { t: "pairs", p: [["Hallo", "hola"], ["danke", "gracias"], ["tschüss", "adiós"], ["ja", "sí"], ["bitte", "por favor"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["Ich heiße Ana.", "Ich bin heiße Ana.", "Mein heiße Ana."], e: "heißen = llamarse: ich heiße. (También: Mein Name ist Ana.)" },
        { t: "gap", s: "Ich ___ aus Spanien.", o: ["komme", "kommst", "kommt"], e: "ich komme, du kommst, er/sie kommt." },
        { t: "gap", s: "Wie ___ du?", o: ["heißt", "heiße", "heißen"], e: "du heißt: Wie heißt du? = ¿Cómo te llamas?" },
        { t: "build", es: "¿Cómo estás?", w: ["Wie", "geht", "es", "dir"], x: ["du", "bist", "Sie"], e: "Wie geht es dir? (con usted: Wie geht es Ihnen?)" },
        { t: "listen", say: "Ich wohne in Berlin.", w: ["Ich", "wohne", "in", "Berlin"], x: ["wohnst", "nach", "aus"], e: "wohnen in = vivir en." },
        { t: "mc", q: "«Freut mich!» significa…", o: ["¡Encantado/a!", "¡De nada!", "¡Perdón!"], e: "Freut mich = me alegra (conocerte)." },
        { t: "write", es: "Soy estudiante.", ac: ["Ich bin Student", "Ich bin Studentin"], e: "Sin artículo: Ich bin Student (hombre) / Studentin (mujer)." }
      ] },
    { id: "de-a1-2", lv: "A1", t: "Familia y artículos",
      tip: "<p>Tres géneros: <b>der</b> (masculino), <b>die</b> (femenino), <b>das</b> (neutro). Plural: siempre <b>die</b>.</p><p>Posesivos: <b>mein</b> Vater, <b>meine</b> Mutter, <b>mein</b> Kind. Negación de sustantivos: <b>kein / keine</b>.</p><p><b>haben</b>: ich habe, du hast, er/sie hat.</p>",
      ex: [
        { t: "pairs", p: [["der Vater", "el padre"], ["die Mutter", "la madre"], ["der Bruder", "el hermano"], ["die Schwester", "la hermana"], ["das Kind", "el niño / la niña"]] },
        { t: "gap", s: "___ Mutter heißt Carmen.", o: ["Meine", "Mein", "Meinen"], e: "Mutter es femenino (die): meine Mutter." },
        { t: "gap", s: "Ich ___ zwei Brüder.", o: ["habe", "hast", "hat"], e: "haben: ich habe." },
        { t: "gap", s: "Hast du Geschwister? – Nein, ich habe ___ Geschwister.", o: ["keine", "nicht", "kein"], e: "Plural: keine. «nicht» niega verbos y adjetivos." },
        { t: "mc", q: "¿Qué artículo lleva «Kind»?", o: ["das", "der", "die"], e: "das Kind (neutro)." },
        { t: "gap", s: "Mein Bruder ___ zwanzig Jahre alt.", o: ["ist", "hat", "bist"], e: "En alemán la edad va con sein: er ist 20 Jahre alt." },
        { t: "build", es: "Mi hermana vive en Berlín.", w: ["Meine", "Schwester", "wohnt", "in", "Berlin"], x: ["Mein", "lebt"], e: "wohnen = vivir (residir): sie wohnt." },
        { t: "listen", say: "Das ist mein Vater.", w: ["Das", "ist", "mein", "Vater"], x: ["meine", "Mutter"], e: "Vater → mein (masculino)." },
        { t: "write", es: "Tengo un hijo.", ac: ["Ich habe einen Sohn", "Ich hab einen Sohn"], e: "Acusativo masculino: einen Sohn." },
        { t: "read", p: "Hallo, ich bin Lena. Ich bin 15 und wohne mit meinen Eltern in Köln. Ich habe einen Bruder, Tim. Er ist 12.", q: "¿Cuántos años tiene Tim?", o: ["12", "15", "20"], e: "Er ist 12." }
      ] },
    { id: "de-a1-3", lv: "A1", t: "Rutina, horas y comida",
      tip: "<p>Orden de la frase: el <b>verbo en segunda posición</b>. Morgen <b>gehe</b> ich ins Kino.</p><p>Verbos separables: <b>aufstehen</b> → Ich <b>stehe</b> um 7 Uhr <b>auf</b>.</p><p>Horas: <b>Es ist halb acht</b> = son las 7:30 (¡media hacia las ocho!).</p>",
      ex: [
        { t: "pairs", p: [["das Frühstück", "el desayuno"], ["das Brot", "el pan"], ["der Käse", "el queso"], ["das Wasser", "el agua"], ["der Apfel", "la manzana"]] },
        { t: "gap", s: "Ich ___ um sieben Uhr auf.", o: ["stehe", "aufstehe", "steht"], e: "Verbo separable: ich stehe … auf." },
        { t: "gap", s: "Am Samstag ___ ich Fußball.", o: ["spiele", "ich spiele", "spielen"], e: "Verbo en 2.ª posición: Am Samstag spiele ich…" },
        { t: "mc", q: "«Es ist halb neun» es…", o: ["Las 8:30", "Las 9:30", "Las 9:00"], e: "halb neun = media hora antes de las nueve." },
        { t: "gap", s: "Ich möchte ___ Kaffee, bitte.", o: ["einen", "ein", "eine"], e: "der Kaffee → acusativo: einen Kaffee." },
        { t: "gap", s: "Er ___ gern Pizza.", o: ["isst", "esst", "esse"], e: "essen cambia de vocal: du isst, er isst." },
        { t: "build", es: "Por la mañana bebo café.", w: ["Morgens", "trinke", "ich", "Kaffee"], x: ["Ich", "trinkt"], e: "Morgens + verbo + sujeto." },
        { t: "listen", say: "Wann beginnt der Kurs?", w: ["Wann", "beginnt", "der", "Kurs"], x: ["Wo", "die"], e: "Wann = cuándo." },
        { t: "write", es: "Son las tres.", ac: ["Es ist drei Uhr", "Es ist drei"], e: "Es ist drei (Uhr)." },
        { t: "read", p: "Öffnungszeiten Bäckerei Müller: Montag bis Freitag 6–18 Uhr, Samstag 7–13 Uhr, Sonntag geschlossen.", q: "¿Cuándo está cerrada la panadería?", o: ["El domingo", "El sábado por la tarde y el lunes", "Todas las tardes"], e: "Sonntag geschlossen." }
      ] },
    { id: "de-a2-1", lv: "A2", t: "Contar el pasado (Perfekt)",
      tip: "<p>El pasado hablado es el <b>Perfekt</b>: <b>haben/sein</b> + participio al final.</p><p>Ich <b>habe</b> Pizza <b>gegessen</b>. · Ich <b>bin</b> nach Wien <b>gefahren</b>.</p><p>Con <b>sein</b>: verbos de movimiento o cambio de estado (gehen, fahren, kommen, aufstehen…).</p>",
      ex: [
        { t: "gap", s: "Gestern ___ ich ins Kino gegangen.", o: ["bin", "habe", "hat"], e: "gehen (movimiento) → sein." },
        { t: "gap", s: "Wir haben einen Film ___.", o: ["gesehen", "gesieht", "sehen"], e: "sehen → gesehen." },
        { t: "gap", s: "Hast du schon ___?", o: ["gegessen", "geesst", "gegesst"], e: "essen → gegessen." },
        { t: "gap", s: "Sie ___ letztes Jahr nach Spanien geflogen.", o: ["ist", "hat", "sind"], e: "fliegen (movimiento) → sein." },
        { t: "mc", q: "¿Cuál es correcta?", o: ["Ich habe das Buch gelesen.", "Ich habe gelesen das Buch.", "Ich bin das Buch gelesen."], e: "El participio va al final; lesen → haben." },
        { t: "gap", s: "Ich ___ müde, deshalb bin ich zu Hause geblieben.", o: ["war", "bin gewesen", "habe"], e: "sein y haben suelen usar Präteritum: ich war, ich hatte." },
        { t: "build", es: "He trabajado mucho.", w: ["Ich", "habe", "viel", "gearbeitet"], x: ["bin", "arbeitet"], e: "arbeiten → gearbeitet." },
        { t: "listen", say: "Am Wochenende habe ich meine Oma besucht.", w: ["Am", "Wochenende", "habe", "ich", "meine", "Oma", "besucht"], x: ["bin", "gebesucht"], e: "besuchen → besucht (sin ge-, prefijo be-)." },
        { t: "write", es: "Ayer me levanté temprano.", ac: ["Gestern bin ich früh aufgestanden", "Ich bin gestern früh aufgestanden"], e: "aufstehen → ist aufgestanden." },
        { t: "read", p: "Liebe Anna, der Urlaub war super! Wir sind jeden Tag geschwommen und haben viel Fisch gegessen. Nur am Mittwoch hat es geregnet. Bis bald, Paul", q: "¿Qué pasó el miércoles?", o: ["Llovió", "Fueron a nadar", "Comieron pescado"], e: "am Mittwoch hat es geregnet." }
      ] },
    { id: "de-a2-2", lv: "A2", t: "Ciudad, direcciones y dativo",
      tip: "<p>Preposiciones con <b>dativo</b>: aus, bei, mit, nach, seit, von, zu. <b>mit dem</b> Bus, <b>mit der</b> U-Bahn.</p><p>Contracciones: zu + dem = <b>zum</b>, zu + der = <b>zur</b>, in + dem = <b>im</b>.</p><p>Wechselpräpositionen: <b>Wo?</b> → dativo (im Park). <b>Wohin?</b> → acusativo (in den Park).</p>",
      ex: [
        { t: "gap", s: "Ich fahre mit ___ Fahrrad zur Arbeit.", o: ["dem", "das", "den"], e: "mit + dativo; das Fahrrad → dem Fahrrad." },
        { t: "gap", s: "Wie komme ich ___ Bahnhof?", o: ["zum", "zur", "zu die"], e: "der Bahnhof → zu dem = zum." },
        { t: "gap", s: "Gehen Sie hier links und dann ___ zur Ampel.", o: ["bis", "seit", "von"], e: "bis zur Ampel = hasta el semáforo." },
        { t: "gap", s: "Das Buch liegt auf ___ Tisch.", o: ["dem", "den", "der"], e: "Wo? → dativo: auf dem Tisch." },
        { t: "gap", s: "Ich lege das Buch auf ___ Tisch.", o: ["den", "dem", "der"], e: "Wohin? (movimiento) → acusativo: auf den Tisch." },
        { t: "mc", q: "«geradeaus» significa…", o: ["Todo recto", "A la derecha", "Enfrente"], e: "geradeaus = todo recto." },
        { t: "build", es: "La farmacia está al lado del banco.", w: ["Die", "Apotheke", "ist", "neben", "der", "Bank"], x: ["die", "den"], e: "neben + dativo (Wo?): neben der Bank." },
        { t: "listen", say: "Die Post ist gegenüber vom Rathaus.", w: ["Die", "Post", "ist", "gegenüber", "vom", "Rathaus"], x: ["zum", "neben"], e: "gegenüber = enfrente." },
        { t: "write", es: "Voy en autobús.", ac: ["Ich fahre mit dem Bus", "Ich fahre mit dem Bus."], e: "fahren mit dem Bus." },
        { t: "read", p: "Achtung! Wegen Bauarbeiten hält die Linie 5 vom 3. bis 10. Mai nicht am Marktplatz. Bitte benutzen Sie die Haltestelle Kirchstraße.", q: "¿Qué deben hacer los pasajeros?", o: ["Usar la parada Kirchstraße", "Coger la línea 3", "Ir andando hasta el 10 de mayo"], e: "Bitte benutzen Sie die Haltestelle Kirchstraße." }
      ] },
    { id: "de-a2-3", lv: "A2", t: "Comparar y dar razones",
      tip: "<p>Comparativo: <b>-er … als</b>: Berlin ist größer <b>als</b> Bonn. Igualdad: <b>so … wie</b>.</p><p>Superlativo: <b>am …sten</b>: am schnellsten. Irregulares: gut → <b>besser</b> → am besten; gern → <b>lieber</b> → am liebsten.</p><p><b>weil</b> manda el verbo al final: …, weil ich krank <b>bin</b>. <b>denn</b> no cambia el orden.</p>",
      ex: [
        { t: "gap", s: "Der Zug ist schneller ___ der Bus.", o: ["als", "wie", "dann"], e: "Comparativo + als." },
        { t: "gap", s: "Mein Bruder ist so groß ___ ich.", o: ["wie", "als", "so"], e: "so … wie = tan … como." },
        { t: "gap", s: "Ich trinke ___ Tee als Kaffee.", o: ["lieber", "gerner", "mehr gern"], e: "gern → lieber → am liebsten." },
        { t: "gap", s: "Ich komme nicht, weil ich keine Zeit ___.", o: ["habe", "hab ich", "haben"], e: "weil → verbo al final." },
        { t: "gap", s: "Ich komme nicht, denn ich ___ krank.", o: ["bin", "sein", "krank bin"], e: "denn no cambia el orden: denn ich bin krank." },
        { t: "mc", q: "Superlativo de «gut»:", o: ["am besten", "am gutesten", "am bessersten"], e: "gut, besser, am besten." },
        { t: "build", es: "Este piso es más barato que el otro.", w: ["Diese", "Wohnung", "ist", "billiger", "als", "die", "andere"], x: ["wie", "billig"], e: "billig → billiger als." },
        { t: "listen", say: "Im Sommer ist es hier am schönsten.", w: ["Im", "Sommer", "ist", "es", "hier", "am", "schönsten"], x: ["schöner", "als"], e: "schön → am schönsten." },
        { t: "write", es: "Estudio alemán porque quiero trabajar en Alemania.", ac: ["Ich lerne Deutsch, weil ich in Deutschland arbeiten will", "Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte", "Ich lerne Deutsch weil ich in Deutschland arbeiten will", "Ich lerne Deutsch weil ich in Deutschland arbeiten möchte"], e: "weil … arbeiten will (verbo conjugado al final)." },
        { t: "read", p: "Wohnung A: 60 m², 750 € warm, Zentrum. Wohnung B: 75 m², 680 € warm, 20 Minuten vom Zentrum.", q: "¿Qué es cierto?", o: ["La B es más grande y más barata", "La A es más grande", "La B está en el centro"], e: "B: 75 m² y 680 €." }
      ] },
    { id: "de-b1-1", lv: "B1", t: "Oraciones subordinadas",
      tip: "<p><b>dass, ob, wenn, als, obwohl</b> mandan el verbo al final.</p><p><b>wenn</b> = cuando (presente o repetido) / si. <b>als</b> = cuando (una vez en el pasado).</p><p><b>obwohl</b> = aunque. <b>trotzdem</b> = sin embargo (verbo justo detrás).</p>",
      ex: [
        { t: "gap", s: "___ ich ein Kind war, wohnte ich in Madrid.", o: ["Als", "Wenn", "Wann"], e: "Un periodo único en el pasado → als." },
        { t: "gap", s: "Immer ___ es regnet, bleibe ich zu Hause.", o: ["wenn", "als", "ob"], e: "Acción repetida → wenn." },
        { t: "gap", s: "Ich weiß nicht, ___ er morgen kommt.", o: ["ob", "dass", "wenn"], e: "ob = si (pregunta indirecta)." },
        { t: "gap", s: "___ er krank war, ist er zur Arbeit gegangen.", o: ["Obwohl", "Trotzdem", "Weil"], e: "obwohl = aunque (concesiva)." },
        { t: "gap", s: "Es war kalt. ___ sind wir spazieren gegangen.", o: ["Trotzdem", "Obwohl", "Deshalb"], e: "trotzdem + verbo: sin embargo." },
        { t: "mc", q: "¿Cuál es correcta?", o: ["Ich glaube, dass sie recht hat.", "Ich glaube, dass sie hat recht.", "Ich glaube, dass hat sie recht."], e: "dass → verbo al final." },
        { t: "build", es: "Me alegro de que hayas venido.", w: ["Ich", "freue", "mich,", "dass", "du", "gekommen", "bist"], x: ["hast", "bist gekommen"], e: "dass … gekommen bist." },
        { t: "listen", say: "Kannst du mir sagen, wann der Film anfängt?", w: ["Kannst", "du", "mir", "sagen,", "wann", "der", "Film", "anfängt"], x: ["fängt", "ob"], e: "Pregunta indirecta: el verbo separable va unido al final." },
        { t: "write", es: "No sé si tengo tiempo.", ac: ["Ich weiß nicht, ob ich Zeit habe", "Ich weiß nicht ob ich Zeit habe"], e: "ob ich Zeit habe." },
        { t: "read", p: "Obwohl immer mehr Menschen im Homeoffice arbeiten, fühlen sich viele einsam. Experten empfehlen deshalb, mindestens einmal pro Woche ins Büro zu gehen.", q: "¿Qué recomiendan los expertos?", o: ["Ir a la oficina al menos una vez por semana", "Trabajar siempre desde casa", "Cambiar de trabajo"], e: "mindestens einmal pro Woche ins Büro." }
      ] },
    { id: "de-b1-2", lv: "B1", t: "Relativas y Präteritum",
      tip: "<p>Pronombre relativo = artículo (casi siempre): der Mann, <b>der</b>… · die Frau, <b>die</b>… · das Kind, <b>das</b>… Dativo plural: <b>denen</b>.</p><p>El caso depende de su función en la relativa: der Mann, <b>den</b> ich kenne (acusativo).</p><p>En textos escritos se cuenta en <b>Präteritum</b>: ging, kam, sagte, hatte, war.</p>",
      ex: [
        { t: "gap", s: "Das ist der Mann, ___ ich gestern gesehen habe.", o: ["den", "der", "dem"], e: "sehen + acusativo → den." },
        { t: "gap", s: "Die Frau, ___ ich geholfen habe, war sehr dankbar.", o: ["der", "die", "den"], e: "helfen + dativo; femenino → der." },
        { t: "gap", s: "Das Auto, ___ dort steht, gehört meinem Vater.", o: ["das", "der", "dem"], e: "Sujeto neutro → das." },
        { t: "gap", s: "Die Kinder, mit ___ ich spiele, sind meine Nachbarn.", o: ["denen", "den", "die"], e: "Dativo plural → denen." },
        { t: "gap", s: "Gestern ___ er nach Hause und schlief sofort ein.", o: ["kam", "kommte", "kamte"], e: "kommen → kam (irregular)." },
        { t: "mc", q: "Präteritum de «gehen» (er):", o: ["ging", "gehte", "gang"], e: "gehen → ging." },
        { t: "build", es: "La ciudad en la que vivo es pequeña.", w: ["Die", "Stadt,", "in", "der", "ich", "wohne,", "ist", "klein"], x: ["die", "wohne ich"], e: "in + dativo (Wo?) → in der." },
        { t: "listen", say: "Als sie das hörte, lachte sie laut.", w: ["Als", "sie", "das", "hörte,", "lachte", "sie", "laut"], x: ["Wenn", "hört"], e: "Präteritum regular: hörte, lachte." },
        { t: "write", es: "El libro que estoy leyendo es interesante.", ac: ["Das Buch, das ich lese, ist interessant", "Das Buch das ich lese ist interessant", "Das Buch, das ich gerade lese, ist interessant"], e: "das Buch, das ich lese, …" },
        { t: "read", p: "Die Bibliothek, die 1902 gegründet wurde, bleibt wegen Renovierung bis März geschlossen. Bücher, die Sie ausgeliehen haben, können Sie in der Filiale am Bahnhof zurückgeben.", q: "¿Dónde se pueden devolver los libros?", o: ["En la sucursal de la estación", "En la biblioteca principal", "No se pueden devolver hasta marzo"], e: "in der Filiale am Bahnhof zurückgeben." }
      ] },
    { id: "de-b1-3", lv: "B1", t: "Opinar, proponer y Konjunktiv II",
      tip: "<p>Cortesía y deseos: <b>würde</b> + infinitivo, <b>hätte</b>, <b>wäre</b>, <b>könnte</b>.</p><p>Hipótesis: <b>Wenn</b> ich Zeit <b>hätte</b>, <b>würde</b> ich mehr reisen.</p><p>Opinar: <b>Meiner Meinung nach</b> + verbo: Meiner Meinung nach <b>ist</b> das falsch.</p>",
      ex: [
        { t: "gap", s: "Wenn ich mehr Geld ___, würde ich ein Haus kaufen.", o: ["hätte", "habe", "hatte"], e: "Hipótesis → Konjunktiv II: hätte." },
        { t: "gap", s: "___ Sie mir bitte helfen?", o: ["Könnten", "Konnten", "Können zu"], e: "Petición cortés: Könnten Sie…?" },
        { t: "gap", s: "An deiner Stelle ___ ich zum Arzt gehen.", o: ["würde", "werde", "wurde"], e: "Consejo: An deiner Stelle würde ich…" },
        { t: "gap", s: "Meiner Meinung nach ___ das eine gute Idee.", o: ["ist", "das ist", "sei ist"], e: "Meiner Meinung nach ocupa la 1.ª posición → verbo después." },
        { t: "gap", s: "Ich ___ gern ein Glas Wasser.", o: ["hätte", "habe gern", "hatte"], e: "Ich hätte gern… = quisiera…" },
        { t: "mc", q: "«Das wäre schön» significa…", o: ["Eso sería bonito", "Eso fue bonito", "Eso será bonito"], e: "wäre = sería (Konjunktiv II de sein)." },
        { t: "build", es: "¿Qué te parece si vamos al cine?", w: ["Was", "hältst", "du", "davon,", "ins", "Kino", "zu", "gehen?"], x: ["denkst", "gehen wir"], e: "Was hältst du davon, … zu + infinitivo?" },
        { t: "listen", say: "Ich schlage vor, dass wir uns am Freitag treffen.", w: ["Ich", "schlage", "vor,", "dass", "wir", "uns", "am", "Freitag", "treffen"], x: ["treffen uns", "ob"], e: "vorschlagen = proponer." },
        { t: "write", es: "Si hiciera buen tiempo, iríamos a la playa.", ac: ["Wenn das Wetter gut wäre, würden wir an den Strand gehen", "Wenn das Wetter schön wäre, würden wir an den Strand gehen", "Wenn das Wetter gut wäre, würden wir zum Strand gehen", "Wenn das Wetter schön wäre, würden wir zum Strand gehen", "Wenn das Wetter gut wäre, gingen wir an den Strand"], e: "Wenn … wäre, würden wir … gehen." },
        { t: "read", p: "Viele Städte überlegen, ob sie Autos aus dem Zentrum verbannen sollen. Befürworter sagen, die Luft wäre sauberer. Kritiker meinen, Geschäfte würden Kunden verlieren.", q: "¿Qué temen los críticos?", o: ["Que las tiendas pierdan clientes", "Que el aire esté más sucio", "Que haya más coches"], e: "Geschäfte würden Kunden verlieren." }
      ] },
    { id: "de-b2-1", lv: "B2", t: "Pasiva y nominalización",
      tip: "<p>Pasiva de proceso: <b>werden</b> + participio: Das Haus <b>wird</b> renoviert. Pasado: wurde renoviert. Perfekt: ist renoviert <b>worden</b>.</p><p>Con modal: Das <b>muss</b> repariert <b>werden</b>.</p><p>Estilo formal: nominalizar. <b>Nach dem Essen</b> (= nachdem wir gegessen hatten), <b>wegen</b> + genitivo.</p>",
      ex: [
        { t: "gap", s: "Die Brücke ___ 1990 gebaut.", o: ["wurde", "wird", "worden"], e: "Pasado de la pasiva: wurde + participio." },
        { t: "gap", s: "Der Vertrag ist gestern unterschrieben ___.", o: ["worden", "geworden", "wurde"], e: "Perfekt pasiva: ist … worden (sin ge-)." },
        { t: "gap", s: "Diese Aufgabe muss bis Freitag erledigt ___.", o: ["werden", "worden", "wird"], e: "Modal + participio + werden." },
        { t: "gap", s: "___ des schlechten Wetters wurde das Konzert abgesagt.", o: ["Wegen", "Trotz", "Seit"], e: "wegen + genitivo = a causa de." },
        { t: "gap", s: "___ seiner Krankheit hat er die Prüfung bestanden.", o: ["Trotz", "Wegen", "Während"], e: "trotz = a pesar de." },
        { t: "mc", q: "Forma nominal de «Bevor wir abreisen…»", o: ["Vor unserer Abreise…", "Nach unserer Abreise…", "Während wir abreisen…"], e: "bevor → vor + sustantivo." },
        { t: "build", es: "En Alemania se habla mucho de este tema.", w: ["In", "Deutschland", "wird", "viel", "über", "dieses", "Thema", "gesprochen"], x: ["wurde", "spricht"], e: "Pasiva impersonal: es wird gesprochen." },
        { t: "listen", say: "Die Ergebnisse werden nächste Woche veröffentlicht.", w: ["Die", "Ergebnisse", "werden", "nächste", "Woche", "veröffentlicht"], x: ["wurden", "worden"], e: "werden (presente/futuro) + participio." },
        { t: "write", es: "La carta fue enviada ayer.", ac: ["Der Brief wurde gestern geschickt", "Der Brief wurde gestern verschickt", "Der Brief wurde gestern abgeschickt", "Der Brief wurde gestern gesendet"], e: "wurde + geschickt/verschickt." },
        { t: "read", p: "Infolge der gestiegenen Energiepreise wird in vielen Betrieben über eine Vier-Tage-Woche nachgedacht. Erste Pilotprojekte zeigen, dass die Produktivität dabei nicht zwangsläufig sinkt.", q: "¿Qué muestran los proyectos piloto?", o: ["Que la productividad no baja necesariamente", "Que la productividad sube siempre", "Que la energía es más barata"], e: "nicht zwangsläufig = no necesariamente." }
      ] },
    { id: "de-b2-2", lv: "B2", t: "Conectores y argumentación",
      tip: "<p>Conectores dobles: <b>sowohl … als auch</b> (tanto … como), <b>weder … noch</b> (ni … ni), <b>entweder … oder</b>, <b>je … desto</b>.</p><p>Finalidad: <b>damit</b> (sujetos distintos) / <b>um … zu</b> (mismo sujeto).</p><p>Concesión formal: <b>zwar … aber</b>; consecuencia: <b>folglich</b>, <b>somit</b>.</p>",
      ex: [
        { t: "gap", s: "Je mehr man übt, ___ besser spricht man.", o: ["desto", "als", "so dass"], e: "je + comparativo …, desto + comparativo." },
        { t: "gap", s: "Er spricht ___ Englisch noch Französisch.", o: ["weder", "sowohl", "entweder"], e: "weder … noch = ni … ni." },
        { t: "gap", s: "Sie spricht sowohl Deutsch ___ Spanisch.", o: ["als auch", "noch", "oder"], e: "sowohl … als auch." },
        { t: "gap", s: "Ich spare Geld, ___ ein Auto zu kaufen.", o: ["um", "damit", "dass"], e: "Mismo sujeto → um … zu." },
        { t: "gap", s: "Ich erkläre es noch einmal, ___ alle es verstehen.", o: ["damit", "um", "um zu"], e: "Sujetos distintos → damit." },
        { t: "gap", s: "Das Angebot ist ___ günstig, aber die Qualität ist schlecht.", o: ["zwar", "weder", "je"], e: "zwar … aber = si bien … pero." },
        { t: "mc", q: "Sinónimo formal de «deshalb»:", o: ["folglich", "obwohl", "trotzdem"], e: "folglich = por consiguiente." },
        { t: "build", es: "O vienes ahora o me voy sin ti.", w: ["Entweder", "kommst", "du", "jetzt,", "oder", "ich", "gehe", "ohne", "dich"], x: ["weder", "dir"], e: "entweder … oder; ohne + acusativo." },
        { t: "listen", say: "Es lässt sich nicht leugnen, dass soziale Medien unser Verhalten verändert haben.", w: ["Es", "lässt", "sich", "nicht", "leugnen,", "dass", "soziale", "Medien", "unser", "Verhalten", "verändert", "haben"], x: ["haben verändert", "ob"], e: "Es lässt sich nicht leugnen = no se puede negar." },
        { t: "read", p: "Zwar bietet das Studium im Ausland zahlreiche Vorteile, doch sollte man die finanzielle Belastung nicht unterschätzen. Stipendien können diese allerdings erheblich verringern.", q: "¿Qué pueden hacer las becas?", o: ["Reducir mucho la carga económica", "Eliminar las ventajas", "Sustituir los estudios"], e: "erheblich verringern = reducir considerablemente." }
      ] },
    { id: "de-b2-3", lv: "B2", t: "Estilo indirecto y Konjunktiv I",
      tip: "<p>En prensa y textos formales se cita con <b>Konjunktiv I</b>: Er sagt, er <b>sei</b> krank. Sie erklärt, sie <b>habe</b> keine Zeit.</p><p>Si el Konjunktiv I coincide con el indicativo, se usa el II: Sie sagen, sie <b>hätten</b> keine Zeit.</p><p>Pasado: er <b>habe</b> … gemacht / er <b>sei</b> … gegangen.</p>",
      ex: [
        { t: "gap", s: "Der Minister sagte, die Lage ___ unter Kontrolle.", o: ["sei", "ist gewesen", "wäre gewesen"], e: "Konjunktiv I de sein: sei." },
        { t: "gap", s: "Sie behauptet, sie ___ nichts davon gewusst.", o: ["habe", "hat gehabt", "hätte gehabt"], e: "Pasado en Konjunktiv I: habe … gewusst." },
        { t: "gap", s: "Die Firma teilte mit, sie ___ 200 neue Stellen schaffen.", o: ["werde", "wird", "wurde"], e: "Futuro en estilo indirecto: werde." },
        { t: "gap", s: "Die Zeugen sagten, sie ___ nichts gesehen.", o: ["hätten", "haben", "habe"], e: "sie haben = indicativo → se usa Konjunktiv II: hätten." },
        { t: "mc", q: "«Er sagt, er sei müde.» Quien habla…", o: ["Reproduce lo que dijo otro sin valorarlo", "Afirma que está cansado él mismo", "Duda claramente de que sea cierto"], e: "Konjunktiv I = cita neutra." },
        { t: "gap", s: "Laut Polizei ___ der Fahrer zu schnell gefahren.", o: ["sei", "habe", "wäre gewesen"], e: "fahren (movimiento) → sei … gefahren." },
        { t: "build", es: "Dijo que vendría mañana.", w: ["Er", "sagte,", "er", "komme", "morgen"], x: ["kommt", "kam"], e: "Konjunktiv I: er komme." },
        { t: "listen", say: "Ein Sprecher erklärte, man prüfe derzeit alle Möglichkeiten.", w: ["Ein", "Sprecher", "erklärte,", "man", "prüfe", "derzeit", "alle", "Möglichkeiten"], x: ["prüft", "prüfte"], e: "man prüfe (Konjunktiv I)." },
        { t: "write", es: "Ella dice que no tiene tiempo.", ac: ["Sie sagt, sie habe keine Zeit", "Sie sagt sie habe keine Zeit", "Sie sagt, dass sie keine Zeit habe", "Sie sagt, dass sie keine Zeit hat"], e: "sie habe keine Zeit." },
        { t: "read", p: "Wie die Stadtverwaltung mitteilte, sei mit erheblichen Verkehrsbehinderungen zu rechnen. Autofahrer sollten den Innenstadtbereich nach Möglichkeit meiden.", q: "¿Qué se aconseja a los conductores?", o: ["Evitar el centro si es posible", "Circular más despacio", "Aparcar en el centro"], e: "meiden = evitar." }
      ] }
  ],
  test: {
    A1: [
      { t: "gap", s: "Wie ___ du?", o: ["heißt", "heiße", "heißen"], e: "du heißt." },
      { t: "gap", s: "Ich ___ aus Spanien.", o: ["komme", "kommt", "kommst"], e: "ich komme." },
      { t: "gap", s: "Das ist ___ Schwester.", o: ["meine", "mein", "meinen"], e: "die Schwester → meine." },
      { t: "mc", q: "«Ich habe Hunger» significa…", o: ["Tengo hambre", "Tengo sed", "Tengo frío"], e: "Hunger = hambre." },
      { t: "lmc", say: "Ich wohne in Hamburg und arbeite als Lehrerin.", q: "¿Qué has oído?", o: ["Vive en Hamburgo y es profesora", "Estudia en Hamburgo", "Vive en Hamburgo y es médica"], e: "Lehrerin = profesora." }
    ],
    A2: [
      { t: "gap", s: "Gestern ___ wir nach Berlin gefahren.", o: ["sind", "haben", "waren"], e: "fahren → sein." },
      { t: "gap", s: "Ich fahre mit ___ U-Bahn.", o: ["der", "die", "den"], e: "mit + dativo femenino → der." },
      { t: "gap", s: "Sie ist älter ___ ich.", o: ["als", "wie", "dass"], e: "Comparativo + als." },
      { t: "gap", s: "Ich bleibe zu Hause, weil ich krank ___.", o: ["bin", "ist", "sein"], e: "weil → verbo al final: bin." },
      { t: "lmc", say: "Der Zug nach München fährt heute von Gleis sieben ab.", q: "¿De qué vía sale el tren?", o: ["De la 7", "De la 17", "De la 70"], e: "Gleis sieben = vía 7." }
    ],
    B1: [
      { t: "gap", s: "___ ich jung war, spielte ich Klavier.", o: ["Als", "Wenn", "Ob"], e: "Pasado único → als." },
      { t: "gap", s: "Das ist die Frau, ___ ich geholfen habe.", o: ["der", "die", "den"], e: "helfen + dativo → der." },
      { t: "gap", s: "Wenn ich Zeit ___, würde ich kommen.", o: ["hätte", "habe", "hatte"], e: "Konjunktiv II." },
      { t: "gap", s: "Ich weiß nicht, ___ sie heute kommt.", o: ["ob", "wenn", "dass"], e: "Pregunta indirecta → ob." },
      { t: "lmc", say: "Obwohl das Hotel teuer war, waren wir mit dem Service nicht zufrieden.", q: "¿Qué opinan del hotel?", o: ["Caro y con mal servicio", "Barato y con buen servicio", "Caro pero con buen servicio"], e: "nicht zufrieden = no satisfechos." }
    ],
    B2: [
      { t: "gap", s: "Das Gebäude ist letztes Jahr renoviert ___.", o: ["worden", "geworden", "wurde"], e: "Perfekt pasiva: worden." },
      { t: "gap", s: "Je früher wir anfangen, ___ eher sind wir fertig.", o: ["desto", "als", "so"], e: "je … desto." },
      { t: "gap", s: "Er behauptet, er ___ nichts gewusst.", o: ["habe", "hat", "hatte"], e: "Konjunktiv I." },
      { t: "gap", s: "___ des Streiks fielen viele Flüge aus.", o: ["Wegen", "Obwohl", "Damit"], e: "wegen + genitivo." },
      { t: "lmc", say: "Die Maßnahme ist zwar umstritten, hat aber nachweislich zu weniger Unfällen geführt.", q: "¿Qué se dice de la medida?", o: ["Es polémica, pero ha reducido los accidentes", "Es popular y no ha cambiado nada", "Ha aumentado los accidentes"], e: "umstritten = polémica; weniger Unfälle." }
    ]
  },
  exam: {
    A1: { time: 25, pass: 60, model: "Formato tipo Goethe-Zertifikat A1 (Hören, Lesen y Sprachbausteine). Aprobado: 60 de 100.", parts: [
      { name: "Hören", items: [
        { t: "lmc", say: "Der Deutschkurs beginnt am Montag um neun Uhr im Raum zwölf.", q: "¿En qué aula es el curso?", o: ["En la 12", "En la 9", "En la 2"], e: "im Raum zwölf." },
        { t: "lmc", say: "Ich nehme ein Brötchen mit Käse und einen Orangensaft.", q: "¿Qué pide?", o: ["Un panecillo con queso y un zumo de naranja", "Un panecillo con jamón y un café", "Queso y agua"], e: "Brötchen mit Käse, Orangensaft." },
        { t: "lmc", say: "Hallo Mama, ich komme heute später, so um acht.", q: "¿A qué hora llega?", o: ["Sobre las ocho", "A las siete", "Ahora mismo"], e: "so um acht = sobre las ocho." }
      ] },
      { name: "Lesen", items: [
        { t: "read", p: "Liebe Maria, am Samstag habe ich Geburtstag. Ich mache eine Party im Garten. Kommst du? Bring bitte Musik mit! Jonas", q: "¿Qué debe llevar María?", o: ["Música", "Un regalo", "Comida"], e: "Bring bitte Musik mit." },
        { t: "mc", q: "¿Qué significa el cartel?", s: "Heute geschlossen", o: ["Hoy cerrado", "Abierto hoy", "Cerrado mañana"], e: "geschlossen = cerrado." },
        { t: "mc", q: "¿Qué significa el cartel?", s: "Bitte nicht rauchen", o: ["Por favor, no fumar", "Zona de fumadores", "No hacer ruido"], e: "rauchen = fumar." }
      ] },
      { name: "Sprachbausteine", items: [
        { t: "gap", s: "Wir ___ in Köln.", o: ["wohnen", "wohnt", "wohnst"], e: "wir wohnen." },
        { t: "gap", s: "Er ___ einen Hund.", o: ["hat", "hast", "habe"], e: "er hat." },
        { t: "gap", s: "Ich trinke ___ Kaffee.", o: ["keinen", "nicht", "kein"], e: "der Kaffee → keinen (acusativo)." },
        { t: "gap", s: "Morgen ___ ich nach Hause.", o: ["fahre", "ich fahre", "fahren"], e: "Verbo en 2.ª posición." }
      ] }
    ] },
    A2: { time: 30, pass: 60, model: "Formato tipo Goethe-Zertifikat A2 (Hören, Lesen y Sprachbausteine). Aprobado: 60 de 100.", parts: [
      { name: "Hören", items: [
        { t: "lmc", say: "Achtung am Gleis drei: Der Regionalexpress nach Dresden hat heute etwa fünfzehn Minuten Verspätung.", q: "¿Qué pasa con el tren a Dresde?", o: ["Llega unos 15 minutos tarde", "Está cancelado", "Sale de la vía 15"], e: "Verspätung = retraso." },
        { t: "lmc", say: "Hallo, hier ist die Praxis Doktor Weber. Ihr Termin am Dienstag muss leider ausfallen. Können Sie am Donnerstag um zehn kommen?", q: "¿Qué le proponen?", o: ["Ir el jueves a las diez", "Ir el martes a las diez", "Llamar el jueves"], e: "am Donnerstag um zehn." },
        { t: "lmc", say: "Ich habe die blaue Jacke anprobiert, aber sie war zu klein. Deshalb habe ich die schwarze genommen.", q: "¿Qué chaqueta compró?", o: ["La negra", "La azul", "Ninguna"], e: "die schwarze genommen." }
      ] },
      { name: "Lesen", items: [
        { t: "read", p: "Sprachcafé jeden Mittwoch ab 18 Uhr in der Stadtbibliothek. Der Eintritt ist frei, Getränke kosten 1 Euro. Anmeldung nicht nötig.", q: "¿Qué es cierto?", o: ["No hace falta inscribirse", "La entrada cuesta 1 euro", "Es solo los miércoles por la mañana"], e: "Anmeldung nicht nötig." },
        { t: "read", p: "Hallo Sara, danke für deine Einladung! Leider kann ich am Freitag nicht, weil ich arbeiten muss. Hast du am Sonntag Zeit? Liebe Grüße, Ben", q: "¿Por qué no puede ir Ben el viernes?", o: ["Porque tiene que trabajar", "Porque está enfermo", "Porque está de viaje"], e: "weil ich arbeiten muss." },
        { t: "mc", q: "¿Qué significa «Ausverkauft»?", o: ["Agotado", "Rebajas", "Cerrado por vacaciones"], e: "ausverkauft = agotado." }
      ] },
      { name: "Sprachbausteine", items: [
        { t: "gap", s: "Letzte Woche ___ ich meine Freunde besucht.", o: ["habe", "bin", "hatte gehabt"], e: "besuchen → haben." },
        { t: "gap", s: "Das Restaurant ist gegenüber ___ Kino.", o: ["dem", "das", "den"], e: "gegenüber + dativo." },
        { t: "gap", s: "Mein neues Handy ist teurer ___ das alte.", o: ["als", "wie", "so"], e: "Comparativo + als." },
        { t: "gap", s: "Ich lerne Deutsch, ___ ich in Wien arbeiten möchte.", o: ["weil", "denn", "deshalb"], e: "Verbo al final → weil." }
      ] }
    ] },
    B1: { time: 35, pass: 60, minPart: 60, model: "Formato tipo Goethe-Zertifikat B1 (modular: Hören, Lesen y Sprachbausteine). Cada parte se aprueba con el 60 %.", parts: [
      { name: "Hören", items: [
        { t: "lmc", say: "Wegen eines Unfalls ist die Autobahn A3 zwischen Würzburg und Nürnberg in beide Richtungen gesperrt. Bitte nutzen Sie die Umleitung.", q: "¿Qué deben hacer los conductores?", o: ["Tomar el desvío", "Esperar en la autopista", "Ir más despacio"], e: "Umleitung = desvío." },
        { t: "lmc", say: "Ich finde es gut, dass die Schule später anfängt. Die Schüler sind morgens einfach ausgeschlafener und können sich besser konzentrieren.", q: "¿Por qué le parece bien?", o: ["Los alumnos se concentran mejor", "Los profesores trabajan menos", "Las clases son más cortas"], e: "sich besser konzentrieren." },
        { t: "lmc", say: "Eigentlich wollte ich Medizin studieren, aber dann habe ich ein Praktikum in einer Werkstatt gemacht und gemerkt, dass mir Handwerk viel mehr Spaß macht.", q: "¿Qué descubrió?", o: ["Que prefiere un oficio manual", "Que quiere estudiar Medicina", "Que no le gustan las prácticas"], e: "Handwerk macht mir mehr Spaß." }
      ] },
      { name: "Lesen", items: [
        { t: "read", pts: 2, p: "Immer mehr junge Menschen in Deutschland verzichten auf ein eigenes Auto. Vor allem in Großstädten nutzen sie lieber Carsharing, Fahrräder oder öffentliche Verkehrsmittel. Auf dem Land dagegen ist ein Auto für die meisten weiterhin unverzichtbar.", q: "¿Qué ocurre en el campo?", o: ["El coche sigue siendo imprescindible", "Se usa más el carsharing", "Los jóvenes prefieren la bicicleta"], e: "unverzichtbar = imprescindible." },
        { t: "read", pts: 2, p: "Sehr geehrte Damen und Herren, am 12. Mai habe ich bei Ihnen eine Kaffeemaschine bestellt. Leider funktioniert sie nicht. Ich bitte Sie, mir das Geld zurückzuzahlen oder ein neues Gerät zu schicken.", q: "¿Qué pide la persona?", o: ["Que le devuelvan el dinero o le envíen otra", "Que reparen la máquina en casa", "Un descuento en su próxima compra"], e: "Geld zurückzahlen oder ein neues Gerät schicken." }
      ] },
      { name: "Sprachbausteine", items: [
        { t: "cloze", title: "Eine E-Mail an eine Freundin", text: "Liebe Julia, vielen Dank für deine Nachricht. Ich freue mich sehr, [1] du uns im Sommer besuchen willst. Leider weiß ich noch nicht, [2] ich im Juli Urlaub bekomme. [3] ich es weiß, schreibe ich dir sofort. Die Wohnung, [4] wir letztes Jahr gekauft haben, ist groß genug für alle. Bis bald!",
          g: [{ o: ["dass", "ob", "wenn"], e: "sich freuen, dass…" }, { o: ["ob", "dass", "wann"], e: "no sé si → ob." }, { o: ["Sobald", "Obwohl", "Als"], e: "sobald = en cuanto." }, { o: ["die", "der", "den"], e: "die Wohnung (acusativo femenino) → die." }] }
      ] }
    ] },
    B2: { time: 45, pass: 60, minPart: 60, model: "Formato tipo Goethe-Zertifikat B2 (modular: Hören, Lesen y Sprachbausteine). Cada parte se aprueba con el 60 %.", parts: [
      { name: "Hören", items: [
        { t: "lmc", say: "Studien zeigen, dass Homeoffice die Produktivität keineswegs senkt. Problematisch sei vielmehr, dass die Grenze zwischen Arbeit und Freizeit zunehmend verschwimme.", q: "¿Cuál es el problema según el audio?", o: ["Se difumina el límite entre trabajo y ocio", "Baja la productividad", "Los empleados trabajan menos"], e: "verschwimmen = difuminarse." },
        { t: "lmc", say: "Ich hätte nie gedacht, dass ich mal ein Ehrenamt übernehmen würde. Aber seit ich in der Tafel helfe, habe ich das Gefühl, etwas Sinnvolles zu tun.", q: "¿Qué siente la persona?", o: ["Que hace algo con sentido", "Que pierde el tiempo", "Que le pagan poco"], e: "etwas Sinnvolles tun." },
        { t: "lmc", say: "Die Stadt hat beschlossen, das alte Kraftwerk nicht abzureißen, sondern zu einem Kulturzentrum umzubauen.", q: "¿Qué ha decidido la ciudad?", o: ["Convertir la central en un centro cultural", "Derribar la central", "Construir una nueva central"], e: "nicht abreißen, sondern umbauen." }
      ] },
      { name: "Lesen", items: [
        { t: "read", pts: 2, p: "Lange galt Plastik als Wundermaterial: billig, leicht und nahezu unbegrenzt formbar. Inzwischen überwiegen jedoch die Bedenken. Mikroplastik findet sich mittlerweile im Trinkwasser, in Lebensmitteln und sogar im menschlichen Blut.", q: "¿Qué ha cambiado?", o: ["Ahora predominan las preocupaciones", "El plástico es más caro", "Ya no se encuentra microplástico"], e: "überwiegen die Bedenken = predominan las dudas." },
        { t: "read", pts: 2, p: "Zwar haben viele Supermärkte Plastiktüten abgeschafft, doch Experten bezweifeln, dass dies allein ausreicht. Entscheidend sei vielmehr, Verpackungen insgesamt zu reduzieren und Mehrwegsysteme auszubauen.", q: "¿Qué es decisivo según los expertos?", o: ["Reducir envases y ampliar los reutilizables", "Prohibir solo las bolsas", "Reciclar más plástico"], e: "Verpackungen reduzieren, Mehrwegsysteme ausbauen." }
      ] },
      { name: "Sprachbausteine", items: [
        { t: "cloze", title: "Vier-Tage-Woche", text: "Die Vier-Tage-Woche [1] derzeit in mehreren Unternehmen getestet. [2] anfänglicher Skepsis berichten viele Beschäftigte von mehr Zufriedenheit. Je ausgeruhter die Mitarbeiter sind, [3] weniger Fehler machen sie. Kritiker wenden ein, das Modell [4] nicht für alle Branchen geeignet.",
          g: [{ o: ["wird", "wurde worden", "ist"], e: "Pasiva de presente: wird getestet." }, { o: ["Trotz", "Obwohl", "Wegen"], e: "trotz + genitivo (a pesar de)." }, { o: ["desto", "als", "so"], e: "je … desto." }, { o: ["sei", "ist gewesen", "wäre gewesen"], e: "Estilo indirecto: Konjunktiv I." }] }
      ] }
    ] }
  }
};

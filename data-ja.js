/* MioLingo · Japonés para hispanohablantes (A1 → B2 orientativo; equivalencias aproximadas JLPT N5 → N2).
   Formato del JLPT (Japan Foundation y JEES): 言語知識 (vocabulario y gramática), 読解 (lectura) y 聴解 (audición).
   El JLPT no equivale oficialmente al MCER. Aprobado oficial, todos sobre 180 puntos: N5 80, N4 90, N3 95, N2 90,
   y además un mínimo en cada sección (19 de 60; en N4 y N5, 38 de 120 en vocabulario, gramática y lectura).
   En cada ejercicio la PRIMERA opción es la correcta; la app las baraja. */
window.ML = window.ML || { courses: {} };
ML.courses.ja = { id: "ja", name: "Japonés", native: "日本語", voice: "ja-JP", dir: "ltr", color: "#bc002d",
    exams: { A1: "JLPT N5 (el JLPT no equivale oficialmente al MCER)", A2: "JLPT N4 · JFT-Basic (A2, para trabajar en Japón)", B1: "JLPT N3", B2: "JLPT N2", C1: "JLPT N1" },
    links: [["JLPT (Japan Foundation)", "https://www.jlpt.jp/"], ["JF Standard y JFT-Basic", "https://www.jpf.go.jp/"]],
    rom: { "わたし": "watashi", "は": "wa", "です": "desu", "がくせい": "gakusei", "の": "no", "じゃ": "ja", "ありません": "arimasen", "か": "ka", "あに": "ani", "が": "ga", "います": "imasu", "あります": "arimasu", "ねこ": "neko", "ほん": "hon", "を": "o", "に": "ni", "で": "de", "たべます": "tabemasu", "のみます": "nomimasu", "ません": "masen", "おちゃ": "ocha", "コーヒー": "kōhī", "みず": "mizu", "ください": "kudasai", "きのう": "kinō", "ました": "mashita", "いきました": "ikimashita", "えいが": "eiga", "みました": "mimashita", "すし": "sushi", "すき": "suki", "より": "yori", "いちばん": "ichiban", "えき": "eki", "まえ": "mae", "みぎ": "migi", "ひだり": "hidari", "まっすぐ": "massugu", "いって": "itte" },
    levels: ["A1", "A2", "B1", "B2"],
    grade: { max: 180, pct: false, pass: { A1: 80, A2: 90, B1: 95, B2: 90 }, src: "JLPT, en puntos sobre 180: A1 ≈ N5, se aprueba con 80; A2 ≈ N4, con 90; B1 ≈ N3, con 95; B2 ≈ N2, con 90" },
    units: [
    { id: "ja-a1-1", voc: [["はじめまして","hajimemashite","encantado/a (al conocer a alguien)"], ["よろしくおねがいします","yoroshiku onegaishimasu","un placer, cuento contigo"], ["がくせい","gakusei","estudiante"], ["だいがくせい","daigakusei","estudiante universitario/a"], ["せんせい","sensei","profesor/a"], ["スペインじん","supeinjin","español/a (persona)"], ["にほんじん","nihonjin","japonés/a (persona)"]],
      lv: "A1", t: "Saludos y presentarse",
      tip: "<p>El japonés usa tres escrituras: <b>hiragana</b> (あいう), <b>katakana</b> (アイウ, para palabras extranjeras) y <b>kanji</b> (日本). Empezamos con hiragana y romaji entre paréntesis.</p><p>El verbo va <b>al final</b>. <b>AはBです</b> (A wa B desu) = A es B. La partícula は se lee <b>wa</b>.</p><p>Pregunta: añade <b>か</b> al final. Negación: <b>じゃありません</b>.</p>",
      ex: [
        { t: "pairs", p: [["こんにちは (konnichiwa)", "hola / buenas tardes"], ["ありがとう (arigatō)", "gracias"], ["はい (hai)", "sí"], ["いいえ (iie)", "no"], ["すみません (sumimasen)", "perdone"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["わたしはアナです。(watashi wa Ana desu)", "アナはわたしか。(Ana wa watashi ka)", "わたしのアナです。(watashi no Ana desu)"], e: "AはBです = A es B. Los nombres extranjeros van en katakana: アナ." },
        { t: "mc", q: "«はじめまして» (hajimemashite) se dice…", o: ["Al conocer a alguien por primera vez", "Al despedirse", "Al dar las gracias"], e: "Equivale a «encantado/a». Suele seguir よろしくおねがいします." },
        { t: "build", es: "Soy estudiante.", w: ["わたし", "は", "がくせい", "です"], x: ["の", "か"], e: "watashi wa gakusei desu." },
        { t: "build", es: "No soy estudiante.", w: ["わたし", "は", "がくせい", "じゃ", "ありません"], x: ["です", "か"], e: "Negación de です: じゃありません (ja arimasen)." },
        { tr: "supeinjin ___ ka.", t: "gap", s: "スペインじん ___ か。= ¿Es usted español/a?", o: ["です", "は", "の"], e: "です + か = pregunta. スペインじん = persona española." },
        { t: "mc", q: "«おげんきですか» (ogenki desu ka) significa…", o: ["¿Cómo está?", "¿Cómo se llama?", "¿De dónde es?"], e: "げんき = bien de salud, con energía." },
        { t: "listen", say: "わたしはがくせいです。", w: ["わたし", "は", "がくせい", "です"], x: ["か", "の"], e: "Soy estudiante." },
        { t: "mc", q: "¿Cómo se lee la partícula は en «わたしは»?", o: ["wa", "ha", "ka"], e: "Como partícula de tema, は se pronuncia wa." },
        { tr: "hajimemashite. watashi wa Maria desu. supeinjin desu. daigakusei desu. yoroshiku onegaishimasu.", t: "read", p: "はじめまして。わたしはマリアです。スペインじんです。だいがくせいです。よろしくおねがいします。", q: "¿Qué es María?", o: ["Estudiante universitaria", "Profesora", "Japonesa"], e: "だいがくせい = estudiante universitario/a." }
      ] },
    { id: "ja-a1-2", voc: [["かぞく","kazoku","familia"], ["さんにん","sannin","tres personas"], ["よにん","yonin","cuatro personas"], ["にじゅっさい","nijussai","veinte años (de edad)"], ["います","imasu","hay, tengo (personas y animales)"],["あります","arimasu","hay, tengo (cosas)"],["と","to","y (entre nombres)"], ["も","mo","también"], ["つくえ","tsukue","mesa, escritorio"], ["うえ","ue","encima"], ["かばん","kaban","bolso, cartera"]],
      lv: "A1", t: "Familia, cosas y «hay»",
      tip: "<p>Posesivo con <b>の</b> (no): わたし<b>の</b>ほん = mi libro.</p><p>«Hay / tener»: <b>います</b> para seres vivos (あにがいます = tengo un hermano mayor) y <b>あります</b> para cosas (ほんがあります).</p><p>Tu familia: はは (mi madre), ちち (mi padre). La de otros, más respetuosa: おかあさん, おとうさん.</p><p>これ (esto), それ (eso), あれ (aquello).</p>",
      ex: [
        { t: "pairs", p: [["はは (haha)", "mi madre"], ["ちち (chichi)", "mi padre"], ["あに (ani)", "mi hermano mayor"], ["あね (ane)", "mi hermana mayor"], ["いもうと (imōto)", "mi hermana menor"]] },
        { tr: "ani ga ___.", t: "gap", s: "あにが ___ 。= Tengo un hermano mayor.", o: ["います", "あります", "です"], e: "Personas y animales → います." },
        { tr: "tsukue no ue ni hon ga ___.", t: "gap", s: "つくえのうえにほんが ___ 。= Hay un libro sobre la mesa.", o: ["あります", "います", "です"], e: "Cosas → あります." },
        { tr: "kore wa watashi ___ kaban desu.", t: "gap", s: "これはわたし ___ かばんです。= Este es mi bolso.", o: ["の", "は", "を"], e: "の = de (posesión)." },
        { t: "mc", q: "Para hablar de la madre de otra persona se dice…", o: ["おかあさん (okāsan)", "はは (haha)", "あね (ane)"], e: "はは es solo para la propia madre, al hablar con otros." },
        { t: "mc", q: "«それはなんですか» (sore wa nan desu ka) significa…", o: ["¿Qué es eso?", "¿Dónde está eso?", "¿De quién es esto?"], e: "なん = qué." },
        { t: "build", es: "Tengo un gato.", w: ["ねこ", "が", "います"], x: ["あります", "を"], e: "Animal → います." },
        { t: "listen", say: "あにがいます。", w: ["あに", "が", "います"], x: ["あります", "の"], e: "Tengo un hermano mayor." },
        { t: "mc", q: "«なんさいですか» (nansai desu ka) significa…", o: ["¿Cuántos años tiene?", "¿Cuántos hermanos tiene?", "¿Qué hora es?"], e: "さい = años de edad." },
        { tr: "watashi no kazoku wa yonin desu. chichi to haha to ani to watashi desu. ani wa nijussai desu. neko mo imasu.", t: "read", p: "わたしのかぞくはよにんです。ちちとははとあにとわたしです。あにはにじゅっさいです。ねこもいます。", q: "¿Cuántas personas hay en su familia?", o: ["Cuatro", "Tres", "Cinco"], e: "よにん = cuatro personas (el gato no cuenta)." }
      ] },
    { id: "ja-a1-3", voc: [["まいあさ","maiasa","cada mañana"], ["おきます","okimasu","me levanto"], ["がっこう","gakkō","escuela"], ["にほんご","nihongo","japonés (idioma)"], ["べんきょうします","benkyō shimasu","estudio"], ["にく","niku","carne"], ["いま","ima","ahora"], ["やっきょく","yakkyoku","farmacia"], ["げつようび","getsuyōbi","lunes"], ["どようび","doyōbi","sábado"], ["にちようび","nichiyōbi","domingo"], ["ごぜん","gozen","por la mañana (a. m.)"], ["ごご","gogo","por la tarde (p. m.)"], ["から / まで","kara / made","desde / hasta"], ["やすみ","yasumi","descanso, cerrado"]],
      lv: "A1", t: "Rutina, verbos y comida",
      tip: "<p>Verbos educados en <b>-ます</b>: たべます (como), のみます (bebo), いきます (voy). Negativo: <b>-ません</b>.</p><p>Partículas: <b>を</b> (o) marca el objeto, <b>に</b> la hora y el destino, <b>で</b> el lugar de la acción.</p><p>Hora: <b>〜じ</b> (ji): しちじ = las siete; はん = y media. Pedir: <b>〜をください</b>.</p>",
      ex: [
        { t: "pairs", p: [["ごはん (gohan)", "arroz / comida"], ["さかな (sakana)", "pescado"], ["みず (mizu)", "agua"], ["おちゃ (ocha)", "té"], ["パン (pan)", "pan"]] },
        { tr: "maiasa kōhī ___ nomimasu.", t: "gap", s: "まいあさコーヒー ___ のみます。= Bebo café cada mañana.", o: ["を", "に", "で"], e: "を marca el objeto directo." },
        { tr: "shichiji ___ okimasu.", t: "gap", s: "しちじ ___ おきます。= Me levanto a las siete.", o: ["に", "を", "で"], e: "Hora concreta + に." },
        { tr: "gakkō ___ nihongo o benkyō shimasu.", t: "gap", s: "がっこう ___ にほんごをべんきょうします。= Estudio japonés en la escuela.", o: ["で", "に", "を"], e: "Lugar donde ocurre la acción → で." },
        { t: "mc", q: "«にくをたべません» (niku o tabemasen) significa…", o: ["No como carne", "Como carne", "Quiero carne"], e: "-ません = negativo." },
        { t: "mc", q: "«いまなんじですか» significa…", o: ["¿Qué hora es ahora?", "¿Qué día es hoy?", "¿Cuánto cuesta?"], e: "なんじ = qué hora." },
        { t: "build", es: "Agua, por favor.", w: ["みず", "を", "ください"], x: ["は", "です"], e: "〜をください = deme…, por favor." },
        { t: "listen", say: "おちゃをのみます。", w: ["おちゃ", "を", "のみます"], x: ["たべます", "に"], e: "Bebo té." },
        { t: "mc", q: "«くじはん» (kuji han) es…", o: ["Las 9:30", "Las 9:15", "Las 7:30"], e: "く = 9; はん = media." },
        { tr: "yakkyoku: getsuyōbi kara doyōbi made, gozen kuji kara gogo hachiji made. nichiyōbi wa yasumi desu.", t: "read", p: "やっきょく：げつようびからどようびまで、ごぜんくじからごごはちじまで。にちようびはやすみです。", q: "¿Cuándo cierra la farmacia?", o: ["El domingo", "El sábado", "El lunes"], e: "にちようびはやすみ = el domingo cierra." }
      ] },
    { id: "ja-a2-1", lv: "A2", t: "Pasado y adjetivos",
      tip: "<p>Pasado educado: <b>-ました</b> (たべました, comí), negativo <b>-ませんでした</b>.</p><p>Adjetivos <b>-い</b>: たかい → たか<b>かった</b> (era caro), negativo たか<b>くない</b>. Adjetivos <b>-な</b>: しずか → しずか<b>でした</b>.</p><p>Excepción: いい (bueno) → <b>よかった</b>.</p>",
      ex: [
        { t: "gap", s: "きのうきょうとへ ___ 。= Ayer fui a Kioto.", o: ["いきました", "いきます", "いきません"], e: "Pasado: -ました." },
        { t: "gap", s: "きのうはなにもたべ ___ 。= Ayer no comí nada.", o: ["ませんでした", "ました", "ます"], e: "Pasado negativo: -ませんでした." },
        { t: "gap", s: "りょこうはとてもたのし ___ です。= El viaje fue muy divertido.", o: ["かった", "でした", "い"], e: "Adjetivo -い en pasado: -かった." },
        { t: "gap", s: "そのまちはしずか ___ 。= Esa ciudad era tranquila.", o: ["でした", "かった", "くない"], e: "Adjetivo -な en pasado: でした." },
        { t: "mc", q: "El pasado de いい (bueno) es…", o: ["よかった", "いかった", "いいでした"], e: "いい se conjuga desde よい: よかった." },
        { t: "mc", q: "«えいがはおもしろくなかったです» significa…", o: ["La película no fue interesante", "La película fue interesante", "La película es interesante"], e: "-くなかった = no era." },
        { t: "build", es: "Ayer vi una película.", w: ["きのう", "えいが", "を", "みました"], x: ["みます", "に"], e: "kinō eiga o mimashita." },
        { t: "listen", say: "きのうすしをたべました。", w: ["きのう", "すし", "を", "たべました"], x: ["たべます", "の"], e: "Ayer comí sushi." },
        { t: "mc", q: "«どうでしたか» (dō deshita ka) significa…", o: ["¿Qué tal fue?", "¿Qué es?", "¿Adónde fue?"], e: "Para preguntar cómo fue algo." },
        { tr: "Sara-san, yasumi wa totemo tanoshikatta desu! mainichi umi de oyogimashita. sakana mo takusan tabemashita. suiyōbi dake ame deshita. Mina", t: "read", p: "サラさん、やすみはとてもたのしかったです！まいにちうみでおよぎました。さかなもたくさんたべました。すいようびだけあめでした。ミナ", q: "¿Qué pasó el miércoles?", o: ["Llovió", "Nadaron en el mar", "Comieron pescado"], e: "すいようびだけあめでした = solo el miércoles llovió." }
      ] },
    { id: "ja-a2-2", lv: "A2", t: "Forma て y direcciones",
      tip: "<p>La <b>forma て</b> sirve para pedir (<b>〜てください</b>), para acciones en curso (<b>〜ています</b>) y para unir acciones.</p><p>たべる → たべて, のむ → のんで, いく → <b>いって</b> (irregular), する → して, くる → きて.</p><p>Lugar: 〜の<b>まえ</b> (delante), 〜の<b>となり</b> (al lado), 〜の<b>うえ</b> (encima). <b>みぎ</b> (derecha), <b>ひだり</b> (izquierda), <b>まっすぐ</b> (recto).</p>",
      ex: [
        { t: "gap", s: "ちょっとまっ ___ ください。= Espere un momento, por favor.", o: ["て", "た", "で"], e: "まつ → まって." },
        { t: "gap", s: "いまテレビをみ ___ 。= Ahora estoy viendo la tele.", o: ["ています", "てください", "ました"], e: "-ています = acción en curso." },
        { t: "gap", s: "ぎんこうはえき ___ まえにあります。= El banco está delante de la estación.", o: ["の", "に", "を"], e: "〜のまえ = delante de." },
        { t: "mc", q: "«まっすぐいって、みぎにまがってください» significa…", o: ["Siga recto y gire a la derecha", "Gire a la izquierda y siga recto", "Vuelva atrás"], e: "みぎ = derecha; ひだり = izquierda." },
        { t: "mc", q: "«えきはどこですか» significa…", o: ["¿Dónde está la estación?", "¿Cuándo sale el tren?", "¿Está lejos?"], e: "どこ = dónde." },
        { t: "mc", q: "La forma て de いく (ir) es…", o: ["いって", "いいて", "いきて"], e: "いく es irregular: いって." },
        { t: "build", es: "Vaya recto, por favor.", w: ["まっすぐ", "いって", "ください"], x: ["みぎ", "です"], e: "massugu itte kudasai." },
        { t: "listen", say: "えきのまえでまっています。", w: ["えき", "の", "まえ", "で", "まっています"], x: ["に", "みぎ"], e: "Estoy esperando delante de la estación." },
        { t: "gap", s: "こうえんはびょういんの ___ にあります。= El parque está al lado del hospital.", o: ["となり", "うえ", "まっすぐ"], e: "となり = al lado." },
        { tr: "oshirase: gogatsu mikka kara tōka made, kōji no tame go-ban no basu wa ekimae ni tomarimasen. kōen no basutei o tsukatte kudasai.", t: "read", p: "おしらせ：5がつ3かから10かまで、こうじのため5ばんのバスはえきまえにとまりません。こうえんのバスていをつかってください。", q: "¿Qué deben hacer los pasajeros?", o: ["Usar la parada del parque", "Coger el autobús 3", "Esperar hasta el día 10"], e: "こうえんのバスていをつかってください." }
      ] },
    { id: "ja-a2-3", lv: "A2", t: "Gustos, deseos y comparar",
      tip: "<p>Gustar: <b>〜がすきです</b> (me gusta), <b>〜がきらいです</b> (no me gusta).</p><p>Deseo: raíz + <b>たい</b>: たべ<b>たい</b>です (quiero comer).</p><p>Comparar: <b>AはBより</b> + adjetivo: でんしゃはバス<b>より</b>はやいです. Superlativo: <b>いちばん</b>.</p>",
      ex: [
        { t: "gap", s: "わたしはすし ___ すきです。= Me gusta el sushi.", o: ["が", "を", "で"], e: "すき va con が." },
        { t: "gap", s: "でんしゃはバス ___ はやいです。= El tren es más rápido que el autobús.", o: ["より", "が", "の"], e: "AはBより = A es más… que B." },
        { t: "gap", s: "ふじさんはにほんで ___ たかいやまです。", o: ["いちばん", "より", "もっと"], e: "いちばん = el más." },
        { t: "gap", s: "にほんへいき ___ です。= Quiero ir a Japón.", o: ["たい", "ます", "て"], e: "Raíz + たい = querer hacer." },
        { t: "mc", q: "«コーヒーとおちゃとどちらがすきですか» pregunta…", o: ["Qué prefieres, café o té", "Si quieres café", "Dónde hay té"], e: "どちら = cuál de los dos." },
        { t: "mc", q: "«やさいがきらいです» significa…", o: ["No me gusta la verdura", "Me gusta la verdura", "Quiero verdura"], e: "きらい = no gustar." },
        { t: "build", es: "Me gusta más el mar que la montaña.", w: ["やま", "より", "うみ", "が", "すき", "です"], x: ["いちばん", "を"], e: "やまよりうみがすきです." },
        { t: "listen", say: "すしがいちばんすきです。", w: ["すし", "が", "いちばん", "すき", "です"], x: ["より", "を"], e: "El sushi es lo que más me gusta." },
        { t: "mc", q: "«なにがたべたいですか» significa…", o: ["¿Qué quieres comer?", "¿Qué comiste?", "¿Qué comes normalmente?"], e: "たべたい = querer comer." },
        { tr: "A no apāto: nijūgo heihō mētoru, yachin hachiman en, eki kara aruite sanpun. B no apāto: yonjū heihō mētoru, yachin rokuman en, eki kara basu de nijuppun.", t: "read", p: "Aのアパート：25へいほうメートル、やちん8まんえん、えきからあるいて3ぷん。Bのアパート：40へいほうメートル、やちん6まんえん、えきからバスで20ぷん。", q: "¿Qué es cierto?", o: ["B es más grande y más barato", "A es más grande", "B está más cerca de la estación"], e: "B: 40 m² y 60 000 yenes." }
      ] },
    { id: "ja-b1-1", lv: "B1", t: "Forma simple, opinar y deber",
      tip: "<p><b>Forma simple</b> (con amigos y dentro de frases): たべる, たべない, たべた, たべなかった.</p><p>Opinión: forma simple + <b>とおもいます</b>. Obligación: <b>〜なければなりません</b>. Consejo: <b>〜たほうがいいです</b>.</p><p>Condición: <b>〜たら</b> (si / cuando): あめがふっ<b>たら</b>、いきません.</p><p>A partir de aquí aparecen kanji de nivel N3 con su lectura.</p>",
      ex: [
        { t: "gap", s: "明日は雨がふる ___ 思います。= Creo que mañana lloverá.", o: ["と", "を", "が"], e: "Forma simple + と思います (to omoimasu)." },
        { t: "gap", s: "明日までにレポートを出さ ___ 。= Tengo que entregar el informe mañana.", o: ["なければなりません", "たほうがいいです", "たいです"], e: "-なければなりません = tener que." },
        { t: "gap", s: "熱があるなら、病院へ行った ___ いいですよ。", o: ["ほうが", "より", "から"], e: "〜たほうがいい = deberías." },
        { t: "gap", s: "雨がふっ ___ 、家にいます。= Si llueve, me quedo en casa.", o: ["たら", "て", "ても"], e: "〜たら = si / cuando." },
        { t: "mc", q: "La forma simple de たべませんでした es…", o: ["たべなかった", "たべない", "たべた"], e: "Pasado negativo simple: -なかった." },
        { t: "mc", q: "«日本で働きたいと思っています» (nihon de hatarakitai to omotte imasu) significa…", o: ["Estoy pensando en trabajar en Japón", "Trabajé en Japón", "No quiero trabajar en Japón"], e: "〜たいと思っている = tener la idea de." },
        { t: "build", es: "Creo que tiene razón.", w: ["その", "とおり", "だ", "と", "思います"], x: ["です", "を"], e: "そのとおりだと思います." },
        { t: "listen", say: "卒業したら、海外で仕事を探すつもりです。", w: ["卒業したら、", "海外で", "仕事を", "探す", "つもりです"], x: ["探した", "まえに"], e: "Cuando me gradúe, pienso buscar trabajo en el extranjero. (つもり = intención)." },
        { t: "mc", q: "«時間があれば、もっと旅行するのに» expresa…", o: ["Un deseo irreal: si tuviera tiempo, viajaría más", "Un plan seguro", "Algo que ya pasó"], e: "〜ば…のに = lástima que no." },
        { t: "read", p: "ある調査によると、会社員の10人に7人が、週に2日以上は家で働きたいと考えている。しかし、多くの会社はまだオフィスでの仕事を好んでいる。", q: "¿Qué prefieren muchas empresas?", o: ["El trabajo en la oficina", "El teletrabajo total", "Dos días libres"], e: "オフィスでの仕事を好んでいる." }
      ] },
    { id: "ja-b1-2", lv: "B1", t: "Frases de relativo y experiencias",
      tip: "<p>Relativas: la frase va <b>delante</b> del sustantivo, en forma simple: きのう<b>買った</b>本 (el libro que compré ayer), あそこに<b>立っている</b>人 (la persona que está allí).</p><p>Experiencia: <b>〜たことがあります</b> (he … alguna vez). Cambio: <b>〜ようになりました</b> (he llegado a…). Potencial: 食べ<b>られる</b>, 話<b>せる</b>.</p>",
      ex: [
        { t: "gap", s: "きのう ___ 本はとてもおもしろかったです。= El libro que leí ayer fue muy interesante.", o: ["読んだ", "読みます", "読んで"], e: "Relativa en forma simple delante del nombre." },
        { t: "gap", s: "日本へ行った ___ があります。= He estado en Japón.", o: ["こと", "もの", "ところ"], e: "〜たことがある = experiencia." },
        { t: "gap", s: "やっと日本語が話せる ___ なりました。= Por fin puedo hablar japonés.", o: ["ように", "ことに", "ために"], e: "〜ようになる = llegar a (poder)." },
        { t: "gap", s: "わたしはさしみが ___ 。= Puedo comer sashimi.", o: ["食べられます", "食べます", "食べたいです"], e: "Potencial: 食べられる." },
        { t: "mc", q: "«あそこに立っている人はわたしの兄です» significa…", o: ["La persona que está de pie allí es mi hermano", "Mi hermano está allí de pie", "Mi hermano se levantó"], e: "Relativa: あそこに立っている → 人." },
        { t: "mc", q: "«すしを食べたことがありません» significa…", o: ["Nunca he comido sushi", "No como sushi", "No quiero sushi"], e: "〜たことがない = nunca." },
        { t: "build", es: "Este es el restaurante al que fui ayer.", w: ["これは", "きのう", "行った", "レストラン", "です"], x: ["行く", "の"], e: "La frase きのう行った describe a レストラン." },
        { t: "listen", say: "家に着いたとき、みんなもう寝ていました。", w: ["家に", "着いた", "とき、", "みんな", "もう", "寝ていました"], x: ["着く", "まだ"], e: "Cuando llegué a casa, todos estaban ya durmiendo." },
        { t: "mc", q: "«話せる» es la forma potencial de…", o: ["話す (hablar)", "話した (habló)", "話して (hable)"], e: "Verbos en -す: -せる." },
        { t: "read", p: "1902年に開館した市立博物館は、工事のため3月まで休館します。図書室の本は、駅の近くの分館に返すことができます。", q: "¿Dónde se pueden devolver los libros?", o: ["En la sucursal cerca de la estación", "En el museo", "No se pueden devolver hasta marzo"], e: "駅の近くの分館に返すことができます." }
      ] },
    { id: "ja-b1-3", lv: "B1", t: "Razones y conectores",
      tip: "<p>Causa: <b>〜から</b> y <b>〜ので</b> (más suave y formal). Contraste: <b>でも</b>, <b>しかし</b>, <b>〜のに</b> (a pesar de que, con queja).</p><p>Enumerar razones: <b>〜し、〜し</b>. Opinar: <b>わたしの意見では</b>, <b>〜と思います</b>. Dos lados: <b>一方で</b> (por otro lado).</p>",
      ex: [
        { t: "gap", s: "雨がふっていた ___ 、家にいました。= Como llovía, me quedé en casa.", o: ["ので", "のに", "でも"], e: "ので = como, porque." },
        { t: "gap", s: "たくさん勉強した ___ 、試験に落ちました。= Aunque estudié mucho, suspendí.", o: ["のに", "ので", "から"], e: "のに = a pesar de que (con decepción)." },
        { t: "gap", s: "この店は安い ___ 、おいしいし、よく来ます。", o: ["し", "のに", "から"], e: "〜し、〜し = enumerar razones." },
        { t: "gap", s: "わたしの意見 ___ 、それはいい考えです。= En mi opinión, es una buena idea.", o: ["では", "より", "から"], e: "〜の意見では = en opinión de." },
        { t: "mc", q: "«あなたの意見に賛成です» significa…", o: ["Estoy de acuerdo con su opinión", "No estoy de acuerdo", "No tengo opinión"], e: "賛成 (sansei) = a favor; 反対 (hantai) = en contra." },
        { t: "mc", q: "«一方で» (ippō de) sirve para…", o: ["Presentar el otro lado de un tema", "Dar una orden", "Contar un recuerdo"], e: "= por otro lado." },
        { t: "build", es: "Estoy en contra de esa idea.", w: ["その", "考え", "に", "反対", "です"], x: ["賛成", "を"], e: "〜に反対です." },
        { t: "listen", say: "便利ですが、一方で値段が高いです。", w: ["便利ですが、", "一方で", "値段が", "高いです"], x: ["安いです", "から"], e: "Es práctico, pero por otro lado es caro." },
        { t: "mc", q: "Entre から y ので, en una carta formal se prefiere…", o: ["ので", "から", "da igual en todos los casos"], e: "ので suena más suave y explicativo." },
        { t: "read", p: "町の中心で車の通行を禁止するべきかどうか、多くの町で議論が続いている。賛成する人は空気がきれいになると言うが、反対する人は店の客が減ると心配している。", q: "¿Qué temen los que están en contra?", o: ["Que las tiendas pierdan clientes", "Que el aire empeore", "Que haya más coches"], e: "店の客が減ると心配している." }
      ] },
    { id: "ja-b2-1", lv: "B2", t: "Pasiva, causativa y lenguaje de respeto",
      tip: "<p>Pasiva: <b>-られる / -れる</b>: このはしは1950年に作<b>られた</b>. Agente con <b>に</b> (o <b>によって</b> en textos formales).</p><p>Causativa: <b>-させる / -せる</b>: 子どもに野菜を食べ<b>させる</b> (hacer comer).</p><p><b>Keigo</b>: いらっしゃる (estar/venir, respetuoso), おります (estar, humilde), <b>〜ていただけますか</b> (¿podría…?).</p>",
      ex: [
        { t: "gap", s: "このはしは1950年に作 ___ 。= Este puente fue construido en 1950.", o: ["られました", "させました", "りました"], e: "Pasiva de 作る: 作られる." },
        { t: "gap", s: "この小説は夏目漱石 ___ 書かれました。", o: ["によって", "から", "より"], e: "Autor de una obra: によって." },
        { t: "gap", s: "母は子どもに野菜を食べ ___ 。= La madre hace comer verdura al niño.", o: ["させます", "られます", "たいです"], e: "Causativa: -させる." },
        { t: "gap", s: "もう一度説明して ___ か。= ¿Podría explicarlo otra vez?", o: ["いただけます", "あげます", "くれます"], e: "〜ていただけますか = petición muy cortés." },
        { t: "mc", q: "«ここでたばこを吸わないでください» significa…", o: ["No fume aquí, por favor", "Aquí se puede fumar", "Zona de fumadores"], e: "〜ないでください = por favor, no…" },
        { t: "mc", q: "«社長はいらっしゃいますか» se usa para preguntar…", o: ["Si el director está (con respeto)", "Si el director ha comido", "Si usted es el director"], e: "いらっしゃる = いる / 来る, respetuoso." },
        { t: "build", es: "El partido fue aplazado.", w: ["試合は", "延期", "されました"], x: ["させました", "しました"], e: "延期する → pasiva 延期される." },
        { t: "listen", say: "この件については来月決定される予定です。", w: ["この件", "については", "来月", "決定される", "予定です"], x: ["決定させる", "先月"], e: "Sobre este asunto, está previsto que se decida el mes que viene." },
        { t: "mc", q: "«わたしは東京に住んでおります» suena…", o: ["Humilde y formal", "Muy coloquial", "Grosero"], e: "おります = います, humilde." },
        { t: "read", p: "エネルギー価格の上昇を受けて、週4日勤務を検討する企業が増えている。初期の試みでは、必ずしも生産性が下がるわけではないことが示された。", q: "¿Qué mostraron las primeras pruebas?", o: ["Que la productividad no baja necesariamente", "Que la productividad siempre sube", "Que la energía es más barata"], e: "必ずしも…わけではない = no necesariamente." }
      ] },
    { id: "ja-b2-2", lv: "B2", t: "Matices y conectores avanzados",
      tip: "<p><b>〜にもかかわらず</b> (a pesar de), <b>〜によって</b> (según / debido a), <b>〜ば〜ほど</b> (cuanto más… más), <b>〜わけではない</b> (no es que…), <b>〜ばよかった</b> (ojalá hubiera…), <b>〜だけでなく〜も</b> (no solo… sino también).</p>",
      ex: [
        { t: "gap", s: "雨 ___ 、試合は続けられた。= A pesar de la lluvia, el partido continuó.", o: ["にもかかわらず", "によって", "ば"], e: "〜にもかかわらず = a pesar de." },
        { t: "gap", s: "練習すれ ___ するほど上手になります。", o: ["ば", "たら", "て"], e: "〜ば〜ほど = cuanto más… más." },
        { t: "gap", s: "肉がきらいな ___ ではありませんが、あまり食べません。", o: ["わけ", "こと", "もの"], e: "〜わけではない = no es que…" },
        { t: "gap", s: "もっと早く出発すれ ___ よかった。= Ojalá hubiera salido antes.", o: ["ば", "たら", "て"], e: "〜ばよかった = arrepentimiento." },
        { t: "gap", s: "霧 ___ 、飛行機が欠航になった。= El vuelo se canceló a causa de la niebla.", o: ["のため", "のに", "ばかり"], e: "〜のため = a causa de (formal)." },
        { t: "mc", q: "«彼は英語だけでなく、中国語も話せる» significa…", o: ["No solo habla inglés, sino también chino", "Solo habla inglés", "No habla ni inglés ni chino"], e: "〜だけでなく〜も." },
        { t: "build", es: "A pesar del frío, salimos.", w: ["寒い", "にもかかわらず", "出かけました"], x: ["ので", "によって"], e: "寒いにもかかわらず." },
        { t: "listen", say: "SNSがわたしたちの行動を変えたことは否定できない。", w: ["SNSが", "わたしたちの", "行動を", "変えたことは", "否定できない"], x: ["否定できる", "変える"], e: "No se puede negar que las redes sociales han cambiado nuestra conducta." },
        { t: "mc", q: "«人によって意見が違う» significa…", o: ["Las opiniones varían según la persona", "Las personas no tienen opinión", "Todos opinan igual"], e: "〜によって = según, dependiendo de." },
        { t: "read", p: "留学には多くのメリットがあるが、経済的な負担は無視できない。ただし、奨学金を利用すれば、その負担をかなり減らすことができる。", q: "¿Qué permiten las becas?", o: ["Reducir mucho la carga económica", "Eliminar las ventajas", "Sustituir los estudios"], e: "負担をかなり減らすことができる." }
      ] },
    { id: "ja-b2-3", lv: "B2", t: "Noticias y estilo indirecto",
      tip: "<p>Lo que se oye o se lee: <b>〜そうだ</b> (dicen que), <b>〜によると</b> (según), <b>〜とのことだ</b> (formal). Pregunta indirecta: <b>〜かどうか</b> (si… o no).</p><p>Noticias: <b>〜見込みだ</b> (se prevé), <b>現在</b> (actualmente), <b>発表した</b> (anunció).</p><p>Cartas formales: empiezan con <b>拝啓</b> y terminan con <b>敬具</b>.</p>",
      ex: [
        { t: "gap", s: "天気予報 ___ 、明日は雪だそうです。= Según el pronóstico, mañana nevará.", o: ["によると", "にもかかわらず", "より"], e: "〜によると…そうだ." },
        { t: "gap", s: "彼が来るか ___ 、まだわかりません。= Aún no sé si vendrá o no.", o: ["どうか", "どこか", "なにか"], e: "〜かどうか = si… o no." },
        { t: "gap", s: "大臣は「状況は安定している」 ___ 述べた。", o: ["と", "を", "が"], e: "Cita + と述べた / と言った." },
        { t: "gap", s: "週末は道路が混雑する ___ だ。= Se prevé que las carreteras estén congestionadas el fin de semana.", o: ["見込み", "ところ", "ばかり"], e: "〜見込みだ = se prevé." },
        { t: "mc", q: "«敬具» se escribe…", o: ["Al final de una carta formal", "Al principio de un correo a un amigo", "Para pedir perdón"], e: "拝啓 abre, 敬具 cierra." },
        { t: "mc", q: "«担当者によると、現在すべての選択肢を検討中とのことです» significa…", o: ["Según el responsable, ahora se estudian todas las opciones", "El responsable ha decidido ya", "No hay opciones"], e: "とのことだ = dicen que (formal)." },
        { t: "build", es: "Me preguntó si vendría.", w: ["彼は", "わたしが", "来るか", "どうか", "聞きました"], x: ["来た", "なにか"], e: "〜かどうか聞く." },
        { t: "listen", say: "市の発表によると、週末は道路の混雑が予想されるとのことです。", w: ["市の", "発表によると、", "週末は", "道路の", "混雑が", "予想されるとのことです"], x: ["予想した", "平日は"], e: "Según el anuncio del ayuntamiento, se esperan atascos el fin de semana." },
        { t: "mc", q: "«〜そうです» después de forma simple (雨が降るそうです) indica…", o: ["Que lo has oído o leído", "Que lo ves con tus ojos", "Una orden"], e: "Información de oídas." },
        { t: "read", p: "お客様へ。ご注文の商品を発送いたしました。5営業日以内に届かない場合は、お手数ですがカスタマーサービスまでご連絡ください。", q: "¿Qué debe hacer el cliente si no llega en cinco días?", o: ["Contactar con atención al cliente", "Hacer otro pedido", "Esperar otros cinco días"], e: "カスタマーサービスまでご連絡ください." }
      ] }
  ],
  test: {
    A1: [
      { t: "mc", q: "«おなまえは？» (onamae wa?) significa…", o: ["¿Cómo te llamas?", "¿Cómo estás?", "¿De dónde eres?"], e: "なまえ = nombre." },
      { tr: "watashi wa gakusei ___.", t: "gap", s: "わたしはがくせい ___ 。", o: ["です", "が", "を"], e: "AはBです." },
      { tr: "ani ga ___.", t: "gap", s: "あにが ___ 。", o: ["います", "あります", "です"], e: "Personas → います." },
      { tr: "maiasa pan ___ tabemasu.", t: "gap", s: "まいあさパン ___ たべます。", o: ["を", "に", "で"], e: "Objeto → を." },
      { t: "lmc", say: "わたしはとうきょうにすんでいます。ぎんこうではたらいています。", q: "¿Qué has oído?", o: ["Vive en Tokio y trabaja en un banco", "Estudia en Tokio", "Vive en Osaka y trabaja en un banco"], e: "ぎんこうではたらいています." }
    ],
    A2: [
      { t: "gap", s: "きのうともだちとえいがを ___ 。", o: ["みました", "みます", "みて"], e: "Pasado: -ました." },
      { t: "gap", s: "りょこうはたのし ___ です。", o: ["かった", "でした", "くて"], e: "Adjetivo -い en pasado." },
      { t: "gap", s: "でんしゃはバス ___ はやいです。", o: ["より", "が", "の"], e: "より." },
      { t: "gap", s: "ちょっとまって ___ 。", o: ["ください", "います", "ました"], e: "〜てください." },
      { t: "lmc", say: "おおさかゆきのでんしゃは、7ばんせんからでます。", q: "¿De qué andén sale el tren?", o: ["Del 7", "Del 17", "Del 70"], e: "7ばんせん = andén 7." }
    ],
    B1: [
      { t: "gap", s: "明日は晴れる ___ 思います。", o: ["と", "を", "に"], e: "〜と思います." },
      { t: "gap", s: "レポートを出さ ___ 。", o: ["なければなりません", "たほうがいい", "たいです"], e: "Obligación." },
      { t: "gap", s: "日本へ行った ___ があります。", o: ["こと", "もの", "ところ"], e: "Experiencia." },
      { t: "gap", s: "たくさん勉強した ___ 、落ちました。", o: ["のに", "ので", "から"], e: "のに." },
      { t: "lmc", say: "ホテルは高かったのに、サービスはぜんぜんよくなかったです。", q: "¿Qué opina del hotel?", o: ["Caro y con mal servicio", "Barato y con buen servicio", "Caro pero con buen servicio"], e: "高かったのに…よくなかった." }
    ],
    B2: [
      { t: "gap", s: "この建物は前の世紀に建て ___ 。", o: ["られました", "させました", "ました"], e: "Pasiva." },
      { t: "gap", s: "困難 ___ 、計画は完成した。", o: ["にもかかわらず", "によると", "ばかりに"], e: "A pesar de." },
      { t: "gap", s: "練習すれ ___ するほど上手になる。", o: ["ば", "て", "たら"], e: "〜ば〜ほど." },
      { t: "gap", s: "彼が来るか ___ わかりません。", o: ["どうか", "なにか", "どこか"], e: "かどうか." },
      { t: "lmc", say: "この決定は議論を呼んだが、事故の数は大幅に減った。", q: "¿Qué se dice de la decisión?", o: ["Fue polémica, pero redujo los accidentes", "Fue popular y no cambió nada", "Aumentó los accidentes"], e: "事故の数は大幅に減った." }
    ]
  },
  exam: {
    A1: { time: 30, pass: 44.4, minPart: 32, model: "Examen de nivel A1 con el formato del JLPT N5: audición (聴解), lectura (読解) y vocabulario y gramática (言語知識). Aprobado: 80 de 180 puntos y un mínimo en cada sección, como el JLPT", parts: [
      { name: "聴解 (audición)", items: [
        { t: "lmc", say: "にほんごのクラスは、げつようびのくじから、ろくばんのきょうしつです。", q: "¿En qué aula es la clase?", o: ["En la 6", "En la 9", "En la 1"], e: "ろくばんのきょうしつ." },
        { t: "lmc", say: "すみません、コーヒーをひとつと、サンドイッチをふたつください。", q: "¿Qué pide?", o: ["Un café y dos sándwiches", "Dos cafés y un sándwich", "Un té y dos sándwiches"], e: "コーヒーをひとつ、サンドイッチをふたつ." },
        { t: "lmc", say: "おかあさん、きょうははちじにかえります。", q: "¿A qué hora vuelve?", o: ["A las ocho", "A las siete", "A las cuatro"], e: "はちじ = las ocho." }
      ] },
      { name: "読解 (lectura)", items: [
        { tr: "Risa-san, doyōbi wa watashi no tanjōbi desu. gogo shichiji ni uchi ni kite kudasai. ongaku o motte kite kudasai. Ken", t: "read", p: "リサさん、どようびはわたしのたんじょうびです。ごごしちじにうちにきてください。おんがくをもってきてください。ケン", q: "¿Qué debe llevar Lisa?", o: ["Música", "Un regalo", "Comida"], e: "おんがくをもってきてください." },
        { t: "mc", q: "¿Qué significa el cartel?", s: "休み (やすみ)", o: ["Cerrado / descanso", "Abierto", "Salida"], e: "休み = día de cierre." },
        { t: "mc", q: "¿Qué significa el cartel?", s: "出口 (でぐち)", o: ["Salida", "Entrada", "Aseos"], e: "入口 (いりぐち) = entrada." }
      ] },
      { name: "言語知識 (vocabulario y gramática)", items: [
        { tr: "watashi wa Tōkyō ___ sunde imasu.", t: "gap", s: "わたしはとうきょう ___ すんでいます。", o: ["に", "を", "が"], e: "すむ va con に." },
        { tr: "tsukue no ue ni hon ga ___.", t: "gap", s: "つくえのうえにほんが ___ 。", o: ["あります", "います", "です"], e: "Cosas → あります." },
        { tr: "kore wa dare ___ kasa desu ka.", t: "gap", s: "これはだれ ___ かさですか。", o: ["の", "を", "に"], e: "だれの = de quién." },
        { tr: "watashi wa osake o nomi ___.", t: "gap", s: "わたしはおさけをのみ ___ 。", o: ["ません", "ない", "なかった"], e: "Negativo educado: -ません." }
      ] }
    ] },
    A2: { time: 35, pass: 50, minPart: 32, model: "Examen de nivel A2 con el formato del JLPT N4. Aprobado: 90 de 180 puntos y un mínimo en cada sección, como el JLPT", parts: [
      { name: "聴解 (audición)", items: [
        { t: "lmc", say: "おしらせします。おおさかゆきのでんしゃは、20ぷんおくれています。", q: "¿Qué pasa con el tren?", o: ["Lleva veinte minutos de retraso", "Está cancelado", "Sale del andén 20"], e: "おくれています = va con retraso." },
        { t: "lmc", say: "もしもし、びょういんです。かようびのよやくはキャンセルになりました。もくようびのじゅうじはどうですか。", q: "¿Qué le proponen?", o: ["Ir el jueves a las diez", "Ir el martes a las diez", "Llamar el jueves"], e: "もくようびのじゅうじ." },
        { t: "lmc", say: "あおいシャツをきてみましたが、ちいさかったので、くろいシャツをかいました。", q: "¿Qué camisa compró?", o: ["La negra", "La azul", "Ninguna"], e: "くろいシャツをかいました." }
      ] },
      { name: "読解 (lectura)", items: [
        { tr: "Nihongo kaiwa kurabu: maishū suiyōbi, gogo rokuji kara, toshokan de. sanka wa muryō desu. mōshikomi wa irimasen.", t: "read", p: "日本語会話クラブ：毎週水曜日、午後6時から、図書館で。参加は無料です。申し込みはいりません。", q: "¿Qué es cierto?", o: ["No hace falta inscribirse", "Hay que pagar", "Es los martes"], e: "申し込みはいりません." },
        { tr: "Sana-san, pātī ni sasotte kurete arigatō. demo, kin'yōbi wa arubaito ga aru node, ikemasen. nichiyōbi wa hima desu ka. Ai", t: "read", p: "サナさん、パーティーにさそってくれてありがとう。でも、金曜日はアルバイトがあるので、行けません。日曜日はひまですか。アイ", q: "¿Por qué no puede ir Ai el viernes?", o: ["Porque tiene que trabajar", "Porque está enferma", "Porque está de viaje"], e: "アルバイト = trabajo a tiempo parcial." },
        { t: "mc", q: "¿Qué significa «売り切れ» (urikire) en una tienda?", o: ["Agotado", "En oferta", "Cerrado"], e: "売り切れ = se ha vendido todo." }
      ] },
      { name: "言語知識 (vocabulario y gramática)", items: [
        { t: "gap", s: "先週、おばあさんに会い ___ 。", o: ["ました", "ます", "たい"], e: "Pasado: -ました." },
        { t: "gap", s: "レストランは映画館の ___ にあります。", o: ["となり", "より", "から"], e: "〜のとなり = al lado de." },
        { t: "gap", s: "新しいスマホは古いの ___ 高いです。", o: ["より", "が", "で"], e: "Comparativo: より." },
        { t: "gap", s: "日本で働きたい ___ 、日本語を勉強しています。", o: ["から", "のに", "でも"], e: "から = porque." }
      ] }
    ] },
    B1: { time: 40, pass: 52.7, minPart: 32, model: "Examen de nivel B1 con el formato del JLPT N3. Aprobado: 95 de 180 puntos y al menos 19 de 60 en cada sección, como el JLPT", parts: [
      { name: "聴解 (audición)", items: [
        { t: "lmc", say: "事故のため、高速道路は上りも下りも通行止めです。ほかの道をご利用ください。", q: "¿Qué deben hacer los conductores?", o: ["Usar otra carretera", "Esperar en la autopista", "Ir más despacio"], e: "ほかの道をご利用ください." },
        { t: "lmc", say: "学校が少し遅く始まるのはいいと思います。朝、子どもたちはまだ眠くて、集中できないからです。", q: "¿Por qué le parece bien?", o: ["Los niños se concentran mejor", "Los profesores trabajan menos", "Las clases son más cortas"], e: "Por la mañana temprano los niños no se concentran." },
        { t: "lmc", say: "前は医者になりたかったんですが、工場で研修をして、手を使う仕事のほうが好きだとわかりました。", q: "¿Qué descubrió?", o: ["Que prefiere el trabajo manual", "Que quiere ser médico", "Que no le gustan las prácticas"], e: "手を使う仕事のほうが好き." }
      ] },
      { name: "読解 (lectura)", items: [
        { t: "read", pts: 2, p: "大きな町では、自分の車を買わない若者が増えている。電車やバス、自転車のほうが便利だと考えているからだ。しかし、地方では車がないと生活できない人がまだ多い。", q: "¿Qué pasa en el campo?", o: ["Mucha gente sigue necesitando el coche", "Se usa más el tren", "Los jóvenes prefieren la bici"], e: "車がないと生活できない人がまだ多い." },
        { t: "read", pts: 2, p: "5月12日に御社のサイトでコーヒーメーカーを買いましたが、残念ながら動きません。代金を返していただくか、新しい商品を送っていただけないでしょうか。", q: "¿Qué pide la persona?", o: ["Que le devuelvan el dinero o le envíen otra", "Que reparen la máquina", "Un descuento"], e: "代金を返していただくか、新しい商品を送って." }
      ] },
      { name: "言語知識 (vocabulario y gramática)", items: [
        { t: "cloze", title: "友だちへのメール", text: "ユミさん、夏休みに遊びに来てくれる [1] 、とてもうれしいです！ 7月に休みが取れるか [2] 、まだわかりません。わかった [3] 、すぐに連絡します。去年 [4] 家は、みんなが泊まれるくらい広いですよ。",
          g: [{ o: ["と聞いて", "のに", "ばかりで"], e: "〜と聞いて = al oír que…" }, { o: ["どうか", "なにか", "どこか"], e: "〜かどうか." }, { o: ["ら", "ので", "のに"], e: "わかったら = en cuanto lo sepa." }, { o: ["買った", "買う", "買って"], e: "Relativa en pasado: 去年買った家." }] }
      ] }
    ] },
    B2: { time: 50, pass: 50, minPart: 32, model: "Examen de nivel B2 con el formato del JLPT N2 (japonés formal y de prensa). Aprobado: 90 de 180 puntos y al menos 19 de 60 en cada sección, como el JLPT", parts: [
      { name: "聴解 (audición)", items: [
        { t: "lmc", say: "研究によると、在宅勤務で生産性が下がるわけではありません。むしろ問題は、仕事と休みの境目があいまいになっていることです。", q: "¿Cuál es el problema según el audio?", o: ["Se difumina el límite entre trabajo y descanso", "Baja la productividad", "Se trabaja menos"], e: "境目があいまいになっている." },
        { t: "lmc", say: "ボランティアをするなんて考えたこともなかったんですが、フードバンクを手伝うようになってから、意味のあることをしていると感じています。", q: "¿Qué siente la persona?", o: ["Que hace algo con sentido", "Que pierde el tiempo", "Que le pagan poco"], e: "意味のあること." },
        { t: "lmc", say: "市は古い発電所を取り壊すのではなく、文化センターに作り変えることを決定しました。", q: "¿Qué ha decidido el ayuntamiento?", o: ["Convertir la central en un centro cultural", "Derribar la central", "Construir otra central"], e: "取り壊すのではなく、作り変える." }
      ] },
      { name: "読解 (lectura)", items: [
        { t: "read", pts: 2, p: "プラスチックは長い間、安くて軽く、どんな形にもできる夢の素材だと考えられてきた。しかし、今ではその心配が広がっている。マイクロプラスチックは、飲み水や食べ物、さらには人間の血液からも見つかっている。", q: "¿Qué ha cambiado?", o: ["Ahora hay más preocupación", "El plástico es más caro", "Ya no hay microplásticos"], e: "心配が広がっている." },
        { t: "read", pts: 2, p: "多くのスーパーがレジ袋の配布をやめたにもかかわらず、専門家はそれだけでは不十分だと考えている。本当に必要なのは、包装そのものを減らし、繰り返し使える容器を広めることだという。", q: "¿Cuál es la solución según los expertos?", o: ["Reducir envases y promover los reutilizables", "Prohibir solo las bolsas", "Reciclar más"], e: "包装を減らし、繰り返し使える容器を広める." }
      ] },
      { name: "言語知識 (vocabulario y gramática)", items: [
        { t: "cloze", title: "週4日勤務", text: "現在、多くの企業で週4日勤務が試 [1] いる。最初の不安 [2] 、満足している社員は多い。休みが多けれ [3] 多いほど、ミスも減るという。 [4] 、このモデルがすべての業界に合うわけではないという意見もある。",
          g: [{ o: ["されて", "させて", "して"], e: "Pasiva continua: 試されている." }, { o: ["にもかかわらず", "によって", "のために"], e: "〜にもかかわらず." }, { o: ["ば", "て", "たら"], e: "〜ば〜ほど." }, { o: ["ただし", "だから", "そのため"], e: "ただし = no obstante." }] }
      ] }
    ] }
  }
};

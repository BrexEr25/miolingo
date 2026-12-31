/* MioLingo · Chino mandarín para hispanohablantes (A1 → B2 orientativo; equivalencias aproximadas HSK 2 → HSK 5).
   Formato del HSK (Chinese Testing International). El HSK no equivale oficialmente al MCER.
   Aprobado oficial: HSK 1–2, 120 de 200; HSK 3–6, 180 de 300.
   En cada ejercicio la PRIMERA opción es la correcta; la app las baraja. */
window.ML = window.ML || { courses: {} };
ML.courses.zh = { id: "zh", name: "Chino mandarín", native: "中文", voice: "zh-CN", dir: "ltr", color: "#d62839",
    exams: { A1: "HSK 1–2 (el HSK no equivale oficialmente al MCER)", A2: "HSK 3", B1: "HSK 4", B2: "HSK 5", C1: "HSK 6 · nuevo HSK 3.0: niveles 7–9" },
    links: [["Chinese Testing International (HSK)", "https://www.chinesetest.cn/"]],
    rom: { "我": "wǒ", "不": "bù", "是": "shì", "老师": "lǎoshī", "你": "nǐ", "很": "hěn", "吗": "ma", "好": "hǎo", "妈妈": "māma", "医生": "yīshēng", "的": "de", "有": "yǒu", "一个": "yí ge", "两个": "liǎng ge", "哥哥": "gēge", "这": "zhè", "那": "nà", "书": "shū", "吃": "chī", "肉": "ròu", "没": "méi", "喝": "hē", "茶": "chá", "咖啡": "kāfēi", "早上": "zǎoshang", "晚上": "wǎnshang" },
    levels: ["A1", "A2", "B1", "B2"],
    grade: { max: 300, maxBy: { A1: 200 }, pct: false, pass: { A1: 120, A2: 180, B1: 180, B2: 180 }, src: "HSK, en puntos: A1 ≈ HSK 2 sobre 200, el resto sobre 300" },
    units: [
    { id: "zh-a1-1", voc: [["叫","jiào","llamarse"], ["名字","míngzi","nombre"], ["老师","lǎoshī","profesor/a"], ["学生","xuésheng","estudiante"], ["西班牙人","Xībānyá rén","español/a (persona)"], ["哪国人","nǎ guó rén","¿de qué país?"]],
      lv: "A1", t: "Saludos y presentarse",
      tip: "<p>El chino se escribe con caracteres (汉字) y se aprende con <b>pinyin</b>, la transcripción con letras.</p><p>Tiene <b>4 tonos</b>: mā (madre), má (cáñamo), mǎ (caballo), mà (regañar). Cambiar el tono cambia la palabra.</p><p>Presentarse: <b>我叫</b> Ana (wǒ jiào…). Nacionalidad: país + <b>人</b> (rén, persona): 西班牙人 = español/a.</p><p>Negación: <b>不</b> delante del verbo. Pregunta: añade <b>吗</b> (ma) al final.</p>",
      ex: [
        { t: "pairs", p: [["你好 (nǐ hǎo)", "hola"], ["谢谢 (xièxie)", "gracias"], ["再见 (zàijiàn)", "adiós"], ["是 (shì)", "ser"], ["不 (bù)", "no"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["我叫安娜。(Wǒ jiào Ānnà)", "我是叫安娜。(Wǒ shì jiào Ānnà)", "我名字安娜。(Wǒ míngzi Ānnà)"], e: "叫 (jiào) = llamarse. No se combina con 是." },
        { t: "mc", q: "«你是哪国人？» (Nǐ shì nǎ guó rén?) significa…", o: ["¿De qué país eres?", "¿Cómo te llamas?", "¿Cuántos años tienes?"], e: "哪国 = qué país; 人 = persona." },
        { t: "mc", q: "«Soy español/a»:", o: ["我是西班牙人。(Wǒ shì Xībānyá rén)", "我西班牙人是。", "我是西班牙。(Wǒ shì Xībānyá)"], e: "País + 人 = nacionalidad. 我是西班牙 diría «soy España»." },
        { t: "build", es: "No soy profesor.", w: ["我", "不", "是", "老师"], x: ["你", "很", "吗"], e: "不 va delante del verbo. Ojo: delante de un 4.º tono (是 shì), 不 se pronuncia bú." },
        { t: "listen", say: "你好吗？", w: ["你", "好", "吗"], x: ["我", "是", "不"], e: "你好吗？= ¿Qué tal? (吗 hace la pregunta). En la calle es más frecuente un simple 你好." },
        { t: "mc", q: "mā, má, mǎ, mà son…", o: ["Cuatro palabras distintas por el tono", "La misma palabra escrita de cuatro formas", "Cuatro formas de decir «mamá»"], e: "妈 madre · 麻 cáñamo · 马 caballo · 骂 regañar." },
        { t: "mc", q: "Te dicen «谢谢» (xièxie). Respondes:", o: ["不客气 (bú kèqi) – de nada", "对不起 (duìbuqǐ) – perdón", "再见 (zàijiàn) – adiós"], e: "不客气 = de nada." }
      ] },
    { id: "zh-a1-2", voc: [["弟弟","dìdi","hermano menor"], ["和","hé","y"], ["今年","jīnnián","este año"], ["岁","suì","años (de edad)"], ["口","kǒu","miembros (de una familia)"], ["个","gè","clasificador general"], ["两","liǎng","dos (delante de clasificador)"], ["没有","méiyǒu","no tener, no haber"], ["医生","yīshēng","médico/a"], ["这","zhè","este, esta"], ["书","shū","libro"]],
      lv: "A1", t: "Familia, 有 y números",
      tip: "<p><b>有</b> (yǒu) = tener. Su negación es <b>没有</b> (méiyǒu), nunca 不有.</p><p>Clasificador general <b>个</b> (gè): 两<b>个</b>哥哥 (dos hermanos mayores). «Dos» delante de clasificador es <b>两</b> (liǎng), no 二.</p><p>Posesión con <b>的</b> (de): 我<b>的</b>书. Con familia se omite: 我妈妈.</p>",
      ex: [
        { t: "pairs", p: [["爸爸 (bàba)", "papá"], ["妈妈 (māma)", "mamá"], ["哥哥 (gēge)", "hermano mayor"], ["妹妹 (mèimei)", "hermana menor"], ["孩子 (háizi)", "niño/a, hijo/a"]] },
        { t: "gap", s: "我___一个哥哥。(Wǒ … yí ge gēge)", o: ["有", "是", "在"], e: "有 (yǒu) = tener." },
        { t: "gap", s: "我___有妹妹。(Wǒ … yǒu mèimei)", o: ["没", "不", "很"], e: "Negación de 有 → 没有 (méiyǒu)." },
        { t: "gap", s: "我有___个孩子。(Wǒ yǒu … ge háizi)", o: ["两", "二", "第二"], e: "Delante de clasificador: 两 (liǎng)." },
        { t: "mc", q: "«你家有几口人？» (Nǐ jiā yǒu jǐ kǒu rén?) significa…", o: ["¿Cuántas personas hay en tu familia?", "¿Dónde está tu casa?", "¿Cuántos años tienes?"], e: "口 = clasificador para miembros de la familia." },
        { t: "mc", q: "«我今年二十岁» (Wǒ jīnnián èrshí suì) significa…", o: ["Este año tengo veinte años", "Tengo dos hermanos", "Son las ocho"], e: "岁 (suì) = años de edad." },
        { t: "build", es: "Mi madre es médica.", w: ["我", "妈妈", "是", "医生"], x: ["的", "有"], e: "医生 (yīshēng) = médico/a." },
        { t: "listen", say: "我有一个哥哥。", w: ["我", "有", "一个", "哥哥"], x: ["是", "两个"], e: "Wǒ yǒu yí ge gēge." },
        { t: "build", es: "Este es mi libro.", w: ["这", "是", "我", "的", "书"], x: ["那", "有"], e: "这 (zhè) = este; 的 marca posesión." },
        { tr: "Wǒ jiào Xiǎo Lì. Wǒ jīnnián shíliù suì. Wǒ jiā yǒu sì kǒu rén: bàba, māma, dìdi hé wǒ. Dìdi shí suì.", t: "read", p: "我叫小丽。我今年十六岁。我家有四口人：爸爸、妈妈、弟弟和我。弟弟十岁。", q: "¿Cuántos años tiene el hermano?", o: ["10", "16", "4"], e: "弟弟十岁 (dìdi shí suì)." }
      ] },
    { id: "zh-a1-3", voc: [["现在","xiànzài","ahora"], ["点","diǎn","en punto (hora)"], ["半","bàn","y media"], ["要","yào","querer, pedir"], ["杯","bēi","vaso, taza"], ["每天","měitiān","cada día"], ["起床","qǐchuáng","levantarse"], ["肉","ròu","carne"], ["早上","zǎoshang","por la mañana"], ["药店","yàodiàn","farmacia"], ["营业时间","yíngyè shíjiān","horario de apertura"], ["星期一","xīngqīyī","lunes"], ["星期六","xīngqīliù","sábado"], ["星期天","xīngqītiān","domingo"], ["休息","xiūxi","descansar, cerrado"]],
      lv: "A1", t: "Horas, rutina y comida",
      tip: "<p>Orden: <b>sujeto + tiempo + lugar + verbo</b>: 我<b>八点</b><b>在家</b>吃早饭.</p><p>Horas: <b>点</b> (diǎn) = en punto; <b>半</b> (bàn) = y media: 七点半.</p><p>Querer/pedir: <b>要</b> (yào) / <b>想</b> (xiǎng): 我要一杯咖啡.</p>",
      ex: [
        { t: "pairs", p: [["米饭 (mǐfàn)", "arroz cocido"], ["水 (shuǐ)", "agua"], ["茶 (chá)", "té"], ["咖啡 (kāfēi)", "café"], ["面条 (miàntiáo)", "fideos"]] },
        { t: "mc", q: "«现在几点？» (Xiànzài jǐ diǎn?) significa…", o: ["¿Qué hora es ahora?", "¿Cuántos son?", "¿Dónde estás ahora?"], e: "几点 = qué hora." },
        { t: "mc", q: "«七点半» (qī diǎn bàn) es…", o: ["Las 7:30", "Las 7:15", "Las 6:30"], e: "半 = y media." },
        { t: "gap", s: "我___一杯咖啡。(Wǒ … yì bēi kāfēi)", o: ["要", "是", "有了"], e: "要 (yào) = quiero (pedir)." },
        { t: "gap", s: "我每天七点___床。(Wǒ měitiān qī diǎn … chuáng)", o: ["起", "去", "吃"], e: "起床 (qǐchuáng) = levantarse." },
        { t: "mc", q: "¿Qué orden es correcto?", o: ["我八点在家吃饭。", "我吃饭在家八点。", "八点吃饭我在家。"], e: "Sujeto + tiempo + lugar + verbo." },
        { t: "build", es: "No como carne.", w: ["我", "不", "吃", "肉"], x: ["没", "喝"], e: "肉 (ròu) = carne; 不 + verbo para costumbres." },
        { t: "listen", say: "你喝茶吗？", w: ["你", "喝", "茶", "吗"], x: ["吃", "咖啡"], e: "Nǐ hē chá ma? = ¿Bebes té?" },
        { t: "build", es: "Por la mañana bebo café.", w: ["我", "早上", "喝", "咖啡"], x: ["吃", "晚上"], e: "早上 (zǎoshang) = por la mañana." },
        { tr: "Yàodiàn yíngyè shíjiān: xīngqīyī dào xīngqīwǔ 8:00–20:00, xīngqīliù 9:00–14:00, xīngqītiān xiūxi.", t: "read", p: "药店营业时间：星期一到星期五 8:00–20:00，星期六 9:00–14:00，星期天休息。", q: "¿Cuándo está cerrada la farmacia?", o: ["El domingo", "El sábado", "El lunes"], e: "星期天休息 = el domingo descansa (cerrado)." }
      ] },
    { id: "zh-a2-1", lv: "A2", t: "Pasado con 了 y 过",
      tip: "<p><b>了</b> (le) tras el verbo = acción completada: 我买<b>了</b>一本书.</p><p>Negación del pasado: <b>没</b> + verbo (sin 了): 我<b>没</b>去.</p><p><b>过</b> (guo) = experiencia: 我去<b>过</b>中国 (he estado en China alguna vez).</p>",
      ex: [
        { t: "gap", s: "昨天我买___一件衣服。(Zuótiān wǒ mǎi … yí jiàn yīfu)", o: ["了", "过去", "的"], e: "Acción completada → 了." },
        { t: "gap", s: "昨天我___去学校。(Zuótiān wǒ … qù xuéxiào)", o: ["没", "不", "没有了"], e: "Pasado negativo → 没 + verbo." },
        { t: "gap", s: "你去___北京吗？(Nǐ qù … Běijīng ma?)", o: ["过", "了过", "在"], e: "Experiencia → 过." },
        { t: "mc", q: "«我吃过北京烤鸭» significa…", o: ["He probado alguna vez el pato pekinés", "Estoy comiendo pato pekinés", "Comeré pato pekinés"], e: "过 = experiencia." },
        { t: "gap", s: "他___中国学了两年汉语。(Tā … Zhōngguó xué le liǎng nián Hànyǔ)", o: ["在", "是", "有"], e: "在 + lugar + verbo." },
        { t: "mc", q: "¿Cuál es la negación correcta de «我看了电影»?", o: ["我没看电影。", "我不看了电影。", "我没看了电影。"], e: "没 + verbo, sin 了." },
        { t: "build", es: "Ayer vimos una película.", w: ["昨天", "我们", "看", "了", "一个", "电影"], x: ["过", "明天"], e: "看了 = vimos." },
        { t: "listen", say: "上个星期我去了上海。", w: ["上个", "星期", "我", "去", "了", "上海"], x: ["下个", "过"], e: "上个星期 = la semana pasada." },
        { t: "mc", q: "«你吃饭了吗？» se responde «Ya he comido» con…", o: ["吃了。", "不吃。", "吃过了没有。"], e: "吃了 (chī le) = he comido." },
        { tr: "Ānnà: Shàng ge yuè wǒ hé péngyou qùle Xī'ān. Wǒmen cānguānle bīngmǎyǒng, yě chīle hěn duō hǎochī de dōngxi. Zhǐshì xīngqīsān xià yǔ le.", t: "read", p: "安娜：上个月我和朋友去了西安。我们参观了兵马俑，也吃了很多好吃的东西。只是星期三下雨了。", q: "¿Qué pasó el miércoles?", o: ["Llovió", "Visitaron los guerreros de terracota", "Comieron mucho"], e: "星期三下雨了." }
      ] },
    { id: "zh-a2-2", lv: "A2", t: "Ciudad, transporte y 在",
      tip: "<p>Lugar: <b>在</b> + sitio: 银行<b>在</b>邮局旁边 (el banco está al lado de correos).</p><p>Posiciones: <b>旁边</b> (al lado), <b>对面</b> (enfrente), <b>前面</b> (delante), <b>后面</b> (detrás).</p><p>Transporte: <b>坐</b>公共汽车 / 地铁; <b>骑</b>自行车. Direcciones: 往左拐 (gira a la izquierda), 一直走 (todo recto).</p>",
      ex: [
        { t: "gap", s: "银行___邮局旁边。(Yínháng … yóujú pángbiān)", o: ["在", "是", "有"], e: "Ubicación → 在." },
        { t: "gap", s: "我每天___地铁上班。(Wǒ měitiān … dìtiě shàngbān)", o: ["坐", "骑", "开"], e: "Transporte público → 坐." },
        { t: "gap", s: "他___自行车去学校。(Tā … zìxíngchē qù xuéxiào)", o: ["骑", "坐", "走"], e: "Bici → 骑 (montar)." },
        { t: "mc", q: "«一直走，然后往右拐» significa…", o: ["Todo recto y luego a la derecha", "A la izquierda y luego recto", "Detrás a la derecha"], e: "往右拐 = girar a la derecha." },
        { t: "gap", s: "超市在学校___。(Chāoshì zài xuéxiào …)", o: ["对面", "里面去", "在"], e: "对面 = enfrente." },
        { t: "mc", q: "«火车站怎么走？» significa…", o: ["¿Cómo se va a la estación de tren?", "¿Cuándo sale el tren?", "¿Cuánto cuesta el tren?"], e: "怎么走 = cómo se va." },
        { t: "build", es: "La farmacia está al lado del banco.", w: ["药店", "在", "银行", "旁边"], x: ["是", "对面"], e: "A + 在 + B + 旁边." },
        { t: "listen", say: "我坐公共汽车去机场。", w: ["我", "坐", "公共汽车", "去", "机场"], x: ["骑", "来"], e: "公共汽车 = autobús; 机场 = aeropuerto." },
        { t: "mc", q: "«离这儿远吗？» significa…", o: ["¿Está lejos de aquí?", "¿Se va por aquí?", "¿Hay mucha gente aquí?"], e: "离 = distancia de; 远 = lejos." },
        { tr: "Tōngzhī: wǔ yuè sān rì dào shí rì, yīnwèi xiū lù, wǔ lù gōnggòng qìchē bú zài Rénmín Guǎngchǎng tíng chē. Qǐng zài Gōngyuán zhàn shàng chē.", t: "read", p: "通知：五月三日到十日，因为修路，5路公共汽车不在人民广场停车。请在公园站上车。", q: "¿Qué deben hacer los pasajeros?", o: ["Subir en la parada del parque", "Coger el autobús 3", "Esperar hasta el 10 de mayo"], e: "请在公园站上车." }
      ] },
    { id: "zh-a2-3", lv: "A2", t: "Comparar y gustos",
      tip: "<p>Comparativo con <b>比</b> (bǐ): A <b>比</b> B + adjetivo: 火车<b>比</b>汽车快. ¡Sin 很!</p><p>Igualdad: A <b>跟</b> B <b>一样</b> + adj. Negación: A <b>没有</b> B + adj.</p><p>Gustar: <b>喜欢</b> (xǐhuan) + sustantivo o verbo.</p>",
      ex: [
        { t: "gap", s: "火车___汽车快。(Huǒchē … qìchē kuài)", o: ["比", "跟", "很"], e: "A 比 B + adjetivo." },
        { t: "mc", q: "¿Cuál es correcta?", o: ["他比我高。", "他比我很高。", "他很比我高。"], e: "Con 比 no se usa 很." },
        { t: "gap", s: "我___你一样高。(Wǒ … nǐ yíyàng gāo)", o: ["跟", "比", "没"], e: "A 跟 B 一样 + adj." },
        { t: "gap", s: "这个___那个贵。(Zhège … nàge guì) = Este no es tan caro como aquel.", o: ["没有", "不比是", "不"], e: "A 没有 B + adj." },
        { t: "gap", s: "我很___看书。(Wǒ hěn … kàn shū)", o: ["喜欢", "喝", "要是"], e: "喜欢 + verbo." },
        { t: "mc", q: "«最好» significa…", o: ["El mejor / lo mejor", "Mejor que", "Bastante bien"], e: "最 = el más." },
        { t: "build", es: "Este piso es más barato que aquel.", w: ["这个", "房子", "比", "那个", "便宜"], x: ["很", "跟"], e: "比 + adjetivo sin 很." },
        { t: "listen", say: "我更喜欢喝茶。", w: ["我", "更", "喜欢", "喝", "茶"], x: ["比", "最"], e: "更 = más (preferencia)." },
        { t: "mc", q: "«我哥哥比我大三岁» significa…", o: ["Mi hermano es tres años mayor que yo", "Mi hermano tiene tres años", "Tengo tres hermanos mayores"], e: "比 … 大三岁." },
        { tr: "A fángzi: wǔshí píngfāngmǐ, měi yuè sānqiān kuài, zài shì zhōngxīn. B fángzi: qīshí píngfāngmǐ, měi yuè liǎngqiān wǔbǎi kuài, lí shì zhōngxīn èrshí fēnzhōng.", t: "read", p: "A房子：五十平方米，每月三千块，在市中心。B房子：七十平方米，每月两千五百块，离市中心二十分钟。", q: "¿Qué es cierto?", o: ["La B es más grande y más barata", "La A es más grande", "La B está en el centro"], e: "B: 70 m², 2500." }
      ] },
    { id: "zh-b1-1", lv: "B1", t: "Complementos de resultado y potencial",
      tip: "<p>Resultado: verbo + <b>完</b> (terminar), <b>到</b> (lograr), <b>懂</b> (entender), <b>好</b> (bien hecho): 我看<b>完</b>了.</p><p>Potencial: verbo + <b>得</b>/<b>不</b> + resultado: 听<b>得懂</b> (puedo entender) / 听<b>不懂</b> (no logro entender).</p><p>Grado con <b>得</b>: 他说<b>得</b>很快.</p>",
      ex: [
        { t: "gap", s: "这本书我看___了。(Zhè běn shū wǒ kàn … le)", o: ["完", "过来", "得"], e: "看完 = terminar de leer." },
        { t: "gap", s: "老师说得太快，我听不___。(Lǎoshī shuō de tài kuài, wǒ tīng bu …)", o: ["懂", "完了", "过"], e: "听不懂 = no logro entender." },
        { t: "gap", s: "他汉语说___很好。(Tā Hànyǔ shuō … hěn hǎo)", o: ["得", "的", "地"], e: "Complemento de grado: 得." },
        { t: "gap", s: "我找___我的手机了！(Wǒ zhǎo … wǒ de shǒujī le)", o: ["到", "完", "懂"], e: "找到 = encontrar (lograr buscar)." },
        { t: "mc", q: "«这么多菜，我吃不完» significa…", o: ["Tanta comida, no puedo terminarla", "No me gusta esta comida", "Ya he terminado de comer"], e: "吃不完 = no puedo terminar de comer." },
        { t: "gap", s: "黑板上的字你看得___吗？(Hēibǎn shang de zì nǐ kàn de … ma?)", o: ["见", "完了", "过"], e: "看得见 = poder ver." },
        { t: "build", es: "Ya he terminado los deberes.", w: ["我", "已经", "做", "完", "作业", "了"], x: ["得", "过"], e: "做完 + 了." },
        { t: "listen", say: "你听得懂上海话吗？", w: ["你", "听", "得", "懂", "上海话", "吗"], x: ["不", "的"], e: "¿Entiendes el dialecto de Shanghái?" },
        { t: "write", es: "Escribe en caracteres: «No entiendo» (escuchando). Pista: tīng bu dǒng", ac: ["听不懂", "我听不懂"], e: "听不懂." },
        { t: "read", p: "根据一项调查，十个中国年轻人里有七个希望每周至少在家工作两天。不过，很多公司还是更喜欢员工在办公室工作。", q: "¿Qué prefieren muchas empresas?", o: ["El trabajo en la oficina", "El teletrabajo total", "Dos días libres"], e: "更喜欢员工在办公室工作." }
      ] },
    { id: "zh-b1-2", lv: "B1", t: "把 y 被",
      tip: "<p><b>把</b> pone el objeto delante del verbo cuando se hace algo <b>con</b> él: 请<b>把</b>门关上 (cierra la puerta).</p><p><b>被</b> marca la pasiva, a menudo para algo negativo: 我的自行车<b>被</b>偷了 (me robaron la bici).</p><p>El verbo con 把/被 necesita algo detrás (了, 完, 上, 到…).</p>",
      ex: [
        { t: "gap", s: "请___窗户打开。(Qǐng … chuānghu dǎkāi)", o: ["把", "被", "给"], e: "把 + objeto + verbo + resultado." },
        { t: "gap", s: "我的钱包___偷了。(Wǒ de qiánbāo … tōu le)", o: ["被", "把", "让给"], e: "Pasiva → 被." },
        { t: "mc", q: "¿Cuál es correcta?", o: ["我把作业做完了。", "我把作业做。", "我做把作业完了。"], e: "El verbo necesita complemento: 做完了." },
        { t: "gap", s: "蛋糕___弟弟吃完了。(Dàngāo … dìdi chī wán le)", o: ["被", "把", "比"], e: "El pastel fue comido por mi hermano → 被." },
        { t: "gap", s: "你___这本书放在桌子上吧。(Nǐ … zhè běn shū fàng zài zhuōzi shang ba)", o: ["把", "被", "对"], e: "Mover algo a un lugar → 把 … 放在." },
        { t: "mc", q: "«他被老师批评了» significa…", o: ["El profesor le reprendió", "Él reprendió al profesor", "El profesor le felicitó"], e: "被 = pasiva; 批评 = criticar/reprender." },
        { t: "build", es: "He puesto las llaves en la mesa.", w: ["我", "把", "钥匙", "放在", "桌子上", "了"], x: ["被", "在"], e: "把 + objeto + 放在 + lugar." },
        { t: "listen", say: "我的手机被弟弟弄坏了。", w: ["我的", "手机", "被", "弟弟", "弄坏", "了"], x: ["把", "好"], e: "弄坏 = estropear." },
        { t: "write", es: "Escribe en caracteres: «Cierra la puerta, por favor». Pista: qǐng bǎ mén guān shang", ac: ["请把门关上", "请把门关上。", "请你把门关上"], e: "请把门关上." },
        { t: "read", p: "这座博物馆1902年建成，因为装修要关到三月。从博物馆图书馆借的书可以还到火车站旁边的分馆。", q: "¿Dónde se pueden devolver los libros?", o: ["En la sucursal junto a la estación de tren", "En el museo", "No se pueden devolver hasta marzo"], e: "还到火车站旁边的分馆." }
      ] },
    { id: "zh-b1-3", lv: "B1", t: "Conectores y opinar",
      tip: "<p>Pares: <b>因为…所以…</b> (porque… por eso…), <b>虽然…但是…</b> (aunque… pero…), <b>如果…就…</b> (si… entonces…), <b>不但…而且…</b> (no solo… sino también…).</p><p>Opinar: <b>我觉得</b>, <b>我认为</b>, <b>一方面…另一方面…</b>.</p>",
      ex: [
        { t: "gap", s: "因为下雨，___我们没去公园。(Yīnwèi xià yǔ, … wǒmen méi qù gōngyuán)", o: ["所以", "但是", "如果"], e: "因为…所以…" },
        { t: "gap", s: "___很累，但是他还在工作。(… hěn lèi, dànshì tā hái zài gōngzuò)", o: ["虽然", "因为", "如果"], e: "虽然…但是…" },
        { t: "gap", s: "如果明天不下雨，我们___去爬山。(Rúguǒ míngtiān bú xià yǔ, wǒmen … qù páshān)", o: ["就", "才", "都"], e: "如果…就…" },
        { t: "gap", s: "她不但会说英语，___会说法语。(Tā búdàn huì shuō Yīngyǔ, … huì shuō Fǎyǔ)", o: ["而且", "但是", "所以"], e: "不但…而且…" },
        { t: "gap", s: "我___这个办法不错。(Wǒ … zhège bànfǎ búcuò)", o: ["觉得", "知道了", "会"], e: "我觉得 = me parece / creo." },
        { t: "mc", q: "«一方面…另一方面…» sirve para…", o: ["Presentar dos puntos de vista", "Contar un recuerdo", "Dar una orden"], e: "= por un lado… por otro…" },
        { t: "build", es: "Creo que tienes razón.", w: ["我", "觉得", "你", "说", "得", "对"], x: ["的", "错"], e: "你说得对 = tienes razón." },
        { t: "listen", say: "虽然很贵，但是质量很好。", w: ["虽然", "很", "贵，", "但是", "质量", "很", "好"], x: ["因为", "所以"], e: "Aunque es caro, la calidad es buena." },
        { t: "write", es: "Escribe en caracteres: «Me parece bien». Pista: wǒ juéde hěn hǎo", ac: ["我觉得很好", "我觉得很好。", "我觉得不错"], e: "我觉得很好." },
        { t: "read", p: "很多城市在讨论要不要禁止汽车进入市中心。支持的人认为空气会变得更干净；反对的人担心商店会失去顾客。", q: "¿Qué temen los que se oponen?", o: ["Que las tiendas pierdan clientes", "Que el aire empeore", "Que haya más coches"], e: "商店会失去顾客." }
      ] },
    { id: "zh-b2-1", lv: "B2", t: "Lenguaje escrito y formal",
      tip: "<p>El chino escrito formal usa palabras propias: <b>因此</b> (por tanto), <b>然而</b> (sin embargo), <b>由于</b> (debido a), <b>进行</b> (llevar a cabo), <b>对…进行调查</b>.</p><p>Estructuras: <b>随着</b> + cambio (a medida que…), <b>对于</b> (en cuanto a), <b>以…为…</b>.</p>",
      ex: [
        { t: "gap", s: "___天气原因，航班被取消了。(… tiānqì yuányīn, hángbān bèi qǔxiāo le)", o: ["由于", "虽然", "如果"], e: "由于 = debido a (formal)." },
        { t: "gap", s: "___经济的发展，人们的生活水平不断提高。", o: ["随着", "因为是", "对于是"], e: "随着 = a medida que / con." },
        { t: "gap", s: "这个计划很有意思，___费用太高。", o: ["然而", "因此", "随着"], e: "然而 = sin embargo (escrito)." },
        { t: "gap", s: "专家们对这个问题___了深入的研究。", o: ["进行", "做好了的", "被"], e: "对…进行研究 = investigar sobre." },
        { t: "gap", s: "成本增加了，___价格也会上涨。", o: ["因此", "然而", "虽然"], e: "因此 = por tanto." },
        { t: "mc", q: "«对于这个问题，大家意见不同» significa…", o: ["En cuanto a este problema, las opiniones difieren", "Este problema es para todos", "Todos están de acuerdo"], e: "对于 = en cuanto a." },
        { t: "build", es: "Debido al tráfico, llegó tarde.", w: ["由于", "堵车，", "他", "迟到", "了"], x: ["虽然", "因此"], e: "由于 + causa." },
        { t: "listen", say: "随着科技的发展，网上购物越来越普遍。", w: ["随着", "科技", "的", "发展，", "网上", "购物", "越来越", "普遍"], x: ["因为", "最"], e: "越来越 = cada vez más." },
        { t: "mc", q: "«以人为本» significa…", o: ["Poner a las personas en el centro", "Personas sin libros", "El libro es para la gente"], e: "以 A 为 B = tomar A como B." },
        { t: "read", p: "由于能源价格上涨，许多企业开始考虑实行四天工作制。初步试验表明，工作效率并不一定会因此下降。", q: "¿Qué mostraron los experimentos?", o: ["Que la eficiencia no baja necesariamente", "Que la eficiencia siempre sube", "Que la energía es más barata"], e: "并不一定会下降." }
      ] },
    { id: "zh-b2-2", lv: "B2", t: "Estructuras de énfasis y concesión",
      tip: "<p><b>连…都/也…</b> (incluso): 他<b>连</b>饭<b>都</b>没吃.</p><p><b>即使…也…</b> (aunque / incluso si), <b>无论…都…</b> (sea lo que sea), <b>越…越…</b> (cuanto más… más…).</p><p><b>是…的</b> para enfatizar cuándo, dónde o cómo: 我<b>是</b>坐飞机来<b>的</b>.</p>",
      ex: [
        { t: "gap", s: "他忙得___饭都没吃。", o: ["连", "就", "越"], e: "连…都… = ni siquiera." },
        { t: "gap", s: "___下雨，我们也要去。", o: ["即使", "因为", "越"], e: "即使…也… = aunque / incluso si." },
        { t: "gap", s: "___你说什么，他都不听。", o: ["无论", "虽然", "因为"], e: "无论…都… = digas lo que digas." },
        { t: "gap", s: "汉语越学___有意思。", o: ["越", "更", "最"], e: "越…越…" },
        { t: "gap", s: "我___坐火车来的。", o: ["是", "在", "就"], e: "是…的 enfatiza el modo." },
        { t: "mc", q: "«他连一句汉语也不会说» significa…", o: ["No sabe decir ni una frase en chino", "Habla un poco de chino", "Habla chino muy bien"], e: "连…也… = ni siquiera." },
        { t: "build", es: "Cuanto más practicas, mejor hablas.", w: ["你", "越", "练习，", "说", "得", "越", "好"], x: ["更", "最"], e: "越…越…" },
        { t: "listen", say: "不可否认，社交媒体改变了我们的生活方式。", w: ["不可否认，", "社交媒体", "改变", "了", "我们的", "生活", "方式"], x: ["可以", "过"], e: "不可否认 = no se puede negar." },
        { t: "write", es: "Escribe en caracteres: «Vine en avión» (con 是…的). Pista: wǒ shì zuò fēijī lái de", ac: ["我是坐飞机来的", "我是坐飞机来的。"], e: "我是坐飞机来的." },
        { t: "read", p: "虽然出国留学有很多好处，但是经济负担也不能忽视。不过，奖学金可以大大减轻这种负担。", q: "¿Qué pueden hacer las becas?", o: ["Reducir mucho la carga económica", "Eliminar las ventajas", "Sustituir los estudios"], e: "大大减轻." }
      ] },
    { id: "zh-b2-3", lv: "B2", t: "Noticias, avisos y cartas",
      tip: "<p>Avisos y noticias: <b>据…报道</b> (según informa…), <b>表示</b> (declarar), <b>目前</b> (actualmente), <b>预计</b> (se prevé).</p><p>Cartas formales: <b>尊敬的</b>… (Estimado…), <b>此致敬礼</b> (despedida formal), <b>您</b> (usted).</p>",
      ex: [
        { t: "gap", s: "___新闻报道，明天会有大雨。", o: ["据", "被", "把"], e: "据…报道 = según informa…" },
        { t: "gap", s: "部长___，情况已经得到控制。", o: ["表示", "表演", "表达了的"], e: "表示 = declarar, indicar." },
        { t: "gap", s: "___，所有方案都在研究中。", o: ["目前", "以前的", "将来了"], e: "目前 = actualmente." },
        { t: "gap", s: "___经理：您好！", o: ["尊敬的", "亲爱", "敬礼"], e: "Encabezado formal: 尊敬的." },
        { t: "gap", s: "这条地铁线___明年年底开通。", o: ["预计", "已经了", "曾经"], e: "预计 = se prevé." },
        { t: "mc", q: "«此致敬礼» se usa…", o: ["Para cerrar una carta formal", "Para saludar a un amigo", "Para pedir perdón"], e: "Fórmula de despedida formal." },
        { t: "build", es: "Él preguntó si yo vendría.", w: ["他", "问", "我", "来", "不", "来"], x: ["吗", "是"], e: "Pregunta indirecta con verbo-不-verbo." },
        { t: "listen", say: "据报道，周末市中心交通会非常拥堵。", w: ["据", "报道，", "周末", "市中心", "交通", "会", "非常", "拥堵"], x: ["被", "不"], e: "拥堵 = atascado." },
        { t: "write", es: "Escribe en caracteres: «Estimado cliente». Pista: zūnjìng de kèhù", ac: ["尊敬的客户", "尊敬的顾客"], e: "尊敬的客户." },
        { t: "read", p: "尊敬的顾客：您的订单已经发货。如果五个工作日内没有收到包裹，请联系我们的客服中心。", q: "¿Qué debe hacer el cliente si no llega en cinco días?", o: ["Contactar con atención al cliente", "Hacer otro pedido", "Esperar otros cinco días"], e: "请联系客服中心." }
      ] }
  ],
  test: {
    A1: [
      { t: "mc", q: "«你叫什么名字？» (Nǐ jiào shénme míngzi?) significa…", o: ["¿Cómo te llamas?", "¿Cómo estás?", "¿De dónde eres?"], e: "名字 = nombre." },
      { t: "gap", s: "我___西班牙人。(Wǒ … Xībānyá rén)", o: ["是", "有", "在"], e: "是 = ser." },
      { t: "gap", s: "我___有哥哥。(Wǒ … yǒu gēge)", o: ["没", "不", "很"], e: "没有." },
      { t: "mc", q: "«我饿了» (Wǒ è le) significa…", o: ["Tengo hambre", "Tengo sed", "Tengo sueño"], e: "饿 = hambriento." },
      { t: "lmc", say: "我住在北京，在银行工作。", q: "¿Qué has oído?", o: ["Vive en Pekín y trabaja en un banco", "Estudia en Pekín", "Vive en Shanghái y trabaja en un banco"], e: "银行 = banco." }
    ],
    A2: [
      { t: "gap", s: "昨天我___去上班。", o: ["没", "不", "没有了"], e: "Pasado negativo → 没." },
      { t: "gap", s: "火车___汽车快。", o: ["比", "跟", "很"], e: "比." },
      { t: "gap", s: "银行___邮局对面。", o: ["在", "是", "有"], e: "在." },
      { t: "gap", s: "你去___长城吗？", o: ["过", "了过", "在"], e: "Experiencia → 过." },
      { t: "lmc", say: "去上海的火车从七号站台出发。", q: "¿De qué andén sale el tren?", o: ["Del 7", "Del 17", "Del 70"], e: "七号站台." }
    ],
    B1: [
      { t: "gap", s: "这本书我看___了。", o: ["完", "得", "过来"], e: "看完." },
      { t: "gap", s: "请___门关上。", o: ["把", "被", "比"], e: "把." },
      { t: "gap", s: "虽然很累，___他还在学习。", o: ["但是", "所以", "就"], e: "虽然…但是…" },
      { t: "gap", s: "他说得太快，我听不___。", o: ["懂", "完了", "过"], e: "听不懂." },
      { t: "lmc", say: "虽然这家酒店很贵，但是服务一点儿也不好。", q: "¿Qué opinan del hotel?", o: ["Caro y con mal servicio", "Barato y con buen servicio", "Caro pero con buen servicio"], e: "服务一点儿也不好." }
    ],
    B2: [
      { t: "gap", s: "___天气原因，比赛推迟了。", o: ["由于", "虽然", "即使"], e: "由于." },
      { t: "gap", s: "___下雨，比赛也照常进行。", o: ["即使", "因为", "由于"], e: "即使…也…" },
      { t: "gap", s: "他忙得___水都没喝。", o: ["连", "越", "就"], e: "连…都…" },
      { t: "gap", s: "___科技的发展，生活越来越方便。", o: ["随着", "然而", "因此"], e: "随着." },
      { t: "lmc", say: "这项措施虽然引起了争议，但是交通事故明显减少了。", q: "¿Qué se dice de la medida?", o: ["Fue polémica, pero redujo los accidentes", "Fue popular y no cambió nada", "Aumentó los accidentes"], e: "交通事故明显减少了." }
    ]
  },
  exam: {
    A1: { time: 25, pass: 60, model: "Formato tipo HSK 2 (听力 y 阅读). Aprobado oficial: 120 de 200.", parts: [
      { name: "听力 (comprensión auditiva)", items: [
        { t: "lmc", say: "汉语课星期一上午九点开始，在六号教室。", q: "¿En qué aula es la clase?", o: ["En la 6", "En la 9", "En la 1"], e: "六号教室." },
        { t: "lmc", say: "我要一杯茶和一个包子。", q: "¿Qué pide?", o: ["Un té y un bollo relleno", "Un café y un bocadillo", "Agua y arroz"], e: "一杯茶，一个包子." },
        { t: "lmc", say: "妈妈，我晚上八点回家。", q: "¿A qué hora llega?", o: ["A las ocho", "A las siete", "A las once"], e: "八点." }
      ] },
      { name: "阅读 (lectura)", items: [
        { tr: "Xiǎo Wáng: xīngqīliù shì wǒ de shēngrì, wǎnshang qī diǎn lái wǒ jiā ba! Qǐng dài yìxiē yīnyuè lái. Xiǎo Lǐ", t: "read", p: "小王：星期六是我的生日，晚上七点来我家吧！请带一些音乐来。小李", q: "¿Qué debe llevar Xiao Wang?", o: ["Música", "Un regalo", "Comida"], e: "带一些音乐来." },
        { tr: "jìnzhǐ xīyān", t: "mc", q: "¿Qué significa el cartel?", s: "禁止吸烟", o: ["Prohibido fumar", "Zona de fumadores", "Prohibido el paso"], e: "禁止 = prohibido; 吸烟 = fumar." },
        { tr: "chūkǒu", t: "mc", q: "¿Qué significa el cartel?", s: "出口", o: ["Salida", "Entrada", "Cerrado"], e: "出口 = salida; 入口 = entrada." },
        { tr: "Wǒmen ___ Běijīng.", t: "gap", s: "我们___北京。", o: ["住在", "是在了", "有"], e: "住在 = vivir en." },
        { tr: "Tā ___ yí ge mèimei.", t: "gap", s: "他___一个妹妹。", o: ["有", "是", "在"], e: "有." },
        { tr: "Wǒ bù ___ kāfēi.", t: "gap", s: "我不___咖啡。", o: ["喝", "吃", "看"], e: "喝 = beber." }
      ] }
    ] },
    A2: { time: 30, pass: 60, model: "Formato tipo HSK 3 (听力, 阅读 y 书写). Aprobado oficial: 180 de 300.", parts: [
      { name: "听力 (comprensión auditiva)", items: [
        { t: "lmc", say: "各位旅客请注意，开往天津的火车晚点二十分钟。", q: "¿Qué pasa con el tren?", o: ["Llega veinte minutos tarde", "Está cancelado", "Sale del andén 20"], e: "晚点 = con retraso." },
        { t: "lmc", say: "您好，这里是医院。您星期二的预约取消了，星期四上午十点可以来吗？", q: "¿Qué le proponen?", o: ["Ir el jueves a las diez", "Ir el martes a las diez", "Llamar el jueves"], e: "星期四上午十点." },
        { t: "lmc", say: "我试了那件蓝色的衣服，但是太小了，所以买了黑色的。", q: "¿Qué ropa compró?", o: ["La negra", "La azul", "Ninguna"], e: "买了黑色的." }
      ] },
      { name: "阅读 (lectura)", items: [
        { tr: "Hànyǔ jiǎo měi ge xīngqīsān wǎnshang liù diǎn zài túshūguǎn jǔxíng. Miǎnfèi cānjiā, búyòng bàomíng.", t: "read", p: "汉语角每个星期三晚上六点在图书馆举行。免费参加，不用报名。", q: "¿Qué es cierto?", o: ["No hace falta inscribirse", "Hay que pagar", "Es los martes"], e: "免费参加，不用报名." },
        { tr: "Xiǎo Měi: xièxie nǐ de yāoqǐng! Kěshì xīngqīwǔ wǒ yào gōngzuò, qù bù liǎo. Xīngqītiān nǐ yǒu kòng ma? Ān'ān", t: "read", p: "小美：谢谢你的邀请！可是星期五我要工作，去不了。星期天你有空吗？安安", q: "¿Por qué no puede ir An An el viernes?", o: ["Porque tiene que trabajar", "Porque está enferma", "Porque está de viaje"], e: "星期五我要工作." },
        { t: "mc", q: "¿Qué significa «售完»?", o: ["Agotado", "En oferta", "Cerrado"], e: "售完 = vendido todo." }
      ] },
      { name: "书写 (escritura / gramática)", items: [
        { t: "gap", s: "上个星期我去看___奶奶。", o: ["了", "过来", "得"], e: "Acción completada → 了." },
        { t: "gap", s: "饭馆在电影院___。", o: ["对面", "里面去", "在"], e: "对面 = enfrente." },
        { t: "gap", s: "我的新手机___旧的贵。", o: ["比", "跟", "很"], e: "比." },
        { t: "gap", s: "我学汉语，___我想在中国工作。", o: ["因为", "所以", "但是"], e: "因为 = porque." }
      ] }
    ] },
    B1: { time: 35, pass: 60, model: "Formato tipo HSK 4 (听力, 阅读 y 书写). Aprobado oficial: 180 de 300.", parts: [
      { name: "听力 (comprensión auditiva)", items: [
        { t: "lmc", say: "因为发生了交通事故，高速公路两个方向都关闭了，请司机朋友们绕行。", q: "¿Qué deben hacer los conductores?", o: ["Tomar otra ruta", "Esperar en la autopista", "Ir más despacio"], e: "绕行 = dar un rodeo." },
        { t: "lmc", say: "我觉得学校晚一点上课挺好的，孩子们早上睡得更饱，上课的时候也更能集中注意力。", q: "¿Por qué le parece bien?", o: ["Los niños se concentran mejor", "Los profesores trabajan menos", "Las clases son más cortas"], e: "更能集中注意力." },
        { t: "lmc", say: "我本来想当医生，可是在工厂实习以后，我发现自己更喜欢动手做东西。", q: "¿Qué descubrió?", o: ["Que prefiere el trabajo manual", "Que quiere ser médico", "Que no le gustan las prácticas"], e: "更喜欢动手做东西." }
      ] },
      { name: "阅读 (lectura)", items: [
        { t: "read", pts: 2, p: "现在，大城市里越来越多的年轻人不买车了，他们更愿意用共享汽车、骑自行车或者坐公共交通。可是在农村，汽车对大多数人来说还是离不开的。", q: "¿Qué pasa en el campo?", o: ["El coche sigue siendo imprescindible", "Se usa más el coche compartido", "Los jóvenes prefieren la bici"], e: "还是离不开的." },
        { t: "read", pts: 2, p: "您好！我5月12日在你们网店买了一台咖啡机，可是它不能用。请你们退钱或者给我换一台新的。", q: "¿Qué pide la persona?", o: ["Que le devuelvan el dinero o se la cambien", "Que la reparen", "Un descuento"], e: "退钱或者换一台新的." }
      ] },
      { name: "书写 (escritura / gramática)", items: [
        { t: "cloze", title: "给朋友的邮件", text: "小雨：听说你今年夏天要来看我们，我真高兴！[1]我还不知道七月能不能请假，[2]我一知道就马上告诉你。我们去年买的房子很大，你[3]住在我们家。[4]你有什么想去的地方，告诉我吧！",
          g: [{ o: ["虽然", "因为", "如果"], e: "虽然…但是…" }, { o: ["但是", "所以", "就"], e: "虽然…但是…" }, { o: ["可以", "会了", "得"], e: "可以 = poder (permiso)." }, { o: ["如果", "虽然", "因为"], e: "如果 = si." }] }
      ] }
    ] },
    B2: { time: 45, pass: 60, model: "Formato tipo HSK 5 (听力, 阅读 y 书写). Aprobado oficial: 180 de 300.", parts: [
      { name: "听力 (comprensión auditiva)", items: [
        { t: "lmc", say: "研究表明，在家办公并不会降低工作效率，真正的问题是工作和休息的界限越来越模糊。", q: "¿Cuál es el problema según el audio?", o: ["Se difumina el límite entre trabajo y descanso", "Baja la eficiencia", "Se trabaja menos"], e: "界限越来越模糊." },
        { t: "lmc", say: "我从来没想过自己会当志愿者，但是自从在食物银行帮忙以后，我觉得自己在做一件有意义的事。", q: "¿Qué siente la persona?", o: ["Que hace algo con sentido", "Que pierde el tiempo", "Que le pagan poco"], e: "有意义的事." },
        { t: "lmc", say: "市政府决定不拆除老电厂，而是把它改造成一个文化中心。", q: "¿Qué ha decidido el gobierno municipal?", o: ["Convertir la central en un centro cultural", "Derribar la central", "Construir otra central"], e: "不拆除，而是改造成文化中心." }
      ] },
      { name: "阅读 (lectura)", items: [
        { t: "read", pts: 2, p: "很长时间以来，塑料被看作一种神奇的材料：便宜、轻便，几乎可以做成任何形状。然而如今，人们的担忧越来越多。微塑料已经在饮用水、食物甚至人的血液中被发现。", q: "¿Qué ha cambiado?", o: ["Ahora hay cada vez más preocupación", "El plástico es más caro", "Ya no hay microplásticos"], e: "担忧越来越多." },
        { t: "read", pts: 2, p: "虽然很多超市已经不再提供塑料袋，但专家怀疑这样做是否足够。他们认为，关键在于全面减少包装，并推广可回收的容器。", q: "¿Qué es clave según los expertos?", o: ["Reducir envases y promover recipientes reutilizables", "Prohibir solo las bolsas", "Reciclar más"], e: "减少包装，推广可回收的容器." }
      ] },
      { name: "书写 (escritura / gramática)", items: [
        { t: "cloze", title: "四天工作制", text: "目前，一些公司正在试行四天工作制。[1]一开始很多人表示怀疑，[2]现在不少员工觉得更满意了。员工休息得越好，犯的错误[3]少。[4]，批评者认为这种模式并不适合所有行业。",
          g: [{ o: ["虽然", "因为", "随着"], e: "虽然…但…" }, { o: ["但", "所以", "就"], e: "虽然…但…" }, { o: ["就越", "更", "最"], e: "越…（就）越…" }, { o: ["然而", "因此", "由于"], e: "然而 = sin embargo." }] }
      ] }
    ] }
  }
};

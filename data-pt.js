/* MioLingo · Portugués (europeo, con notas de Brasil) para hispanohablantes (A1 → B2, MCER).
   Formato de los exámenes CAPLE (Universidade de Lisboa): ACESSO, CIPLE, DEPLE, DIPLE.
   Aprobado oficial CAPLE: 55 % en todos los niveles (Suficiente 55–69 %, Bom 70–84 %, Muito Bom 85–100 %).
   En cada ejercicio la PRIMERA opción es la correcta; la app las baraja. */
window.ML = window.ML || { courses: {} };
ML.courses.pt = { id: "pt", name: "Portugués", native: "Português", voice: "pt-PT", voice2: "pt-BR", dir: "ltr", color: "#1a9e5c",
    exams: { A1: "ACESSO (CAPLE, Portugal)", A2: "CIPLE (CAPLE)", B1: "DEPLE (CAPLE) · Celpe-Bras Intermediário (Brasil)", B2: "DIPLE (CAPLE) · Celpe-Bras Intermediário Superior", C1: "DAPLE (CAPLE) · Celpe-Bras Avançado" },
    links: [["CAPLE (Univ. de Lisboa)", "https://caple.letras.ulisboa.pt/"], ["Celpe-Bras", "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/celpe-bras"]],
    levels: ["A1", "A2", "B1", "B2"],
    grade: { max: 100, pct: true, pass: 55, src: "CAPLE de Lisboa, en porcentaje" },
    units: [
    { id: "pt-a1-1", lv: "A1", t: "Saludos y presentarse",
      tip: "<p>Como en español, hay <b>ser</b> (eu <b>sou</b>) y <b>estar</b> (eu <b>estou</b>).</p><p>Presentarse: <b>O meu nome é</b> Ana (en Brasil también «Meu nome é»). · <b>Muito prazer!</b></p><p><b>Obrigado</b> lo dice un hombre; <b>obrigada</b>, una mujer.</p>",
      ex: [
        { t: "pairs", p: [["olá", "hola"], ["bom dia", "buenos días"], ["até logo", "hasta luego"], ["sim", "sí"], ["boa noite", "buenas noches"]] },
        { t: "mc", q: "¿Cómo se dice «Me llamo Ana»?", o: ["O meu nome é Ana.", "Eu nome é Ana.", "Meu chamo Ana."], e: "O meu nome é… (en Brasil: Meu nome é… o Eu me chamo…)." },
        { t: "gap", s: "Eu ___ espanhol.", o: ["sou", "estou", "é"], e: "Nacionalidad → ser: eu sou." },
        { t: "gap", s: "Ela ___ cansada hoje.", o: ["está", "é", "estou"], e: "Estado pasajero → estar: ela está." },
        { t: "mc", q: "¿Quién dice «obrigado»?", o: ["Un hombre (una mujer dice «obrigada»)", "Solo la gente de Brasil", "Solo se usa por escrito"], e: "Concuerda con quien da las gracias." },
        { t: "build", es: "Mucho gusto.", w: ["Muito", "prazer"], x: ["gosto", "bom", "obrigado"], e: "Muito prazer = mucho gusto." },
        { t: "listen", say: "Bom dia, tudo bem?", w: ["Bom", "dia", "tudo", "bem"], x: ["boa", "noite", "mal"], e: "Tudo bem? = ¿Qué tal?" },
        { t: "write", es: "Buenas noches.", ac: ["Boa noite"], e: "noite es femenino: boa noite." }
      ] },
    { id: "pt-a1-2", lv: "A1", t: "Familia, artículos y ter",
      tip: "<p>Artículos: <b>o</b>, <b>a</b>, <b>os</b>, <b>as</b>. En Portugal se usan con posesivos: <b>a minha</b> mãe, <b>o meu</b> pai.</p><p><b>ter</b>: eu <b>tenho</b>, tu <b>tens</b>, ele/ela/você <b>tem</b>.</p><p>Contracciones: de + o = <b>do</b>, em + a = <b>na</b>.</p>",
      ex: [
        { t: "pairs", p: [["o pai", "el padre"], ["a mãe", "la madre"], ["o irmão", "el hermano"], ["a irmã", "la hermana"], ["os filhos", "los hijos"]] },
        { t: "gap", s: "Eu ___ dois irmãos.", o: ["tenho", "tem", "tens"], e: "ter: eu tenho." },
        { t: "gap", s: "___ minha mãe chama-se Teresa.", o: ["A", "O", "Da"], e: "En Portugal: a minha mãe." },
        { t: "gap", s: "Quantos anos ___ a tua irmã?", o: ["tem", "é", "está"], e: "La edad con ter: tem 20 anos." },
        { t: "gap", s: "O carro ___ meu pai é azul.", o: ["do", "da", "de o"], e: "de + o = do." },
        { t: "mc", q: "En Portugal, «Chamo-me Ana» lleva el pronombre…", o: ["Detrás del verbo, con guion", "Delante del verbo", "No lleva pronombre"], e: "Portugal: chamo-me (Brasil: me chamo)." },
        { t: "build", es: "Mis padres viven en Oporto.", w: ["Os", "meus", "pais", "moram", "no", "Porto"], x: ["em", "minhas"], e: "em + o Porto = no Porto." },
        { t: "listen", say: "Tenho uma irmã e um irmão.", w: ["Tenho", "uma", "irmã", "e", "um", "irmão"], x: ["tem", "uns"], e: "uma irmã, um irmão." },
        { t: "write", es: "Tengo un perro.", ac: ["Tenho um cão", "Tenho um cachorro"], e: "Portugal: cão; Brasil: cachorro." },
        { t: "read", p: "Olá! Sou a Inês, tenho 16 anos e moro em Coimbra com os meus pais e o meu irmão Rui. O Rui tem 10 anos.", q: "¿Cuántos años tiene Rui?", o: ["10", "16", "6"], e: "O Rui tem 10 anos." }
      ] },
    { id: "pt-a1-3", lv: "A1", t: "Rutina, horas y comida",
      tip: "<p>Verbos: <b>-ar</b> (falo), <b>-er</b> (como), <b>-ir</b> (parto).</p><p>Horas: <b>Que horas são?</b> – <b>São</b> oito horas. <b>É</b> uma hora. <b>É meio-dia</b>.</p><p>En Portugal: <b>o pequeno-almoço</b> (desayuno), <b>o almoço</b> (comida), <b>o jantar</b> (cena).</p>",
      ex: [
        { t: "pairs", p: [["o pequeno-almoço", "el desayuno"], ["o almoço", "la comida"], ["o jantar", "la cena"], ["o pão", "el pan"], ["a água", "el agua"]] },
        { t: "gap", s: "De manhã eu ___ às sete.", o: ["levanto-me", "me levanta", "levanta-se"], e: "Portugal: levanto-me." },
        { t: "gap", s: "___ dez e meia.", o: ["São", "É", "Está"], e: "São + horas (salvo é uma hora)." },
        { t: "gap", s: "Nós ___ peixe às sextas-feiras.", o: ["comemos", "comem", "comeis"], e: "nós → -emos." },
        { t: "gap", s: "Queria ___ café, por favor.", o: ["um", "uma", "uns"], e: "o café → um café." },
        { t: "mc", q: "«É meia-noite» significa…", o: ["Es medianoche", "Es mediodía", "Son las doce y media"], e: "meia-noite = medianoche." },
        { t: "build", es: "Por la tarde estudio portugués.", w: ["À", "tarde", "estudo", "português"], x: ["estuda", "Na"], e: "à tarde = por la tarde." },
        { t: "listen", say: "A que horas começa a aula?", w: ["A", "que", "horas", "começa", "a", "aula"], x: ["quando", "começam"], e: "A que horas…?" },
        { t: "write", es: "Es la una.", ac: ["É uma hora", "É uma"], e: "É uma (hora): singular." },
        { t: "read", p: "Farmácia Central – Horário: segunda a sexta 9h–19h. Sábado só de manhã. Domingo fechada.", q: "¿Cuándo abre el sábado?", o: ["Solo por la mañana", "Todo el día", "No abre"], e: "Sábado só de manhã." }
      ] },
    { id: "pt-a2-1", lv: "A2", t: "Contar el pasado (pretérito perfeito)",
      tip: "<p>El pasado acabado es el <b>pretérito perfeito simples</b>: falei, comi, parti.</p><p>Irregulares: <b>fui</b> (ir y ser), <b>tive</b>, <b>fiz</b>, <b>estive</b>, <b>disse</b>, <b>pude</b>.</p><p>¡Ojo! «Tenho feito» significa «he estado haciendo (últimamente)», no «he hecho».</p>",
      ex: [
        { t: "gap", s: "Ontem ___ ao cinema.", o: ["fui", "foi", "ia"], e: "ir → eu fui." },
        { t: "gap", s: "Nós ___ um filme ótimo.", o: ["vimos", "vemos ontem", "viram"], e: "ver → nós vimos." },
        { t: "gap", s: "O que ___ no fim de semana?", o: ["fizeste", "fazeste", "fez-te"], e: "fazer → tu fizeste." },
        { t: "gap", s: "Eles ___ tarde à festa.", o: ["chegaram", "chegámos", "chegou"], e: "eles → -aram." },
        { t: "gap", s: "Ontem ___ doente e não fui trabalhar.", o: ["estive", "estava sido", "esteve"], e: "estar → eu estive." },
        { t: "mc", q: "«Tenho estudado muito» significa…", o: ["He estado estudiando mucho (últimamente)", "Estudié mucho una vez", "Tengo que estudiar mucho"], e: "Pretérito perfeito composto = acción repetida hasta ahora." },
        { t: "build", es: "El verano pasado fuimos al Algarve.", w: ["No", "verão", "passado", "fomos", "ao", "Algarve"], x: ["vamos", "a"], e: "ir a + o = ao." },
        { t: "listen", say: "Escrevi uma carta à minha avó.", w: ["Escrevi", "uma", "carta", "à", "minha", "avó"], x: ["Escreveu", "a"], e: "a + a = à." },
        { t: "write", es: "Ayer comí mucho.", ac: ["Ontem comi muito", "Comi muito ontem"], e: "comer → comi." },
        { t: "read", p: "Querida Sofia, as férias em Lisboa foram fantásticas! Visitámos Belém e comemos pastéis de nata todos os dias. Só no último dia choveu. Beijinhos, Marta", q: "¿Qué pasó el último día?", o: ["Llovió", "Visitaron Belém", "Comieron pastéis de nata"], e: "no último dia choveu." }
      ] },
    { id: "pt-a2-2", lv: "A2", t: "Ciudad, preposiciones e imperfecto",
      tip: "<p>Contracciones: em + o = <b>no</b>, em + a = <b>na</b>, de + a = <b>da</b>, a + o = <b>ao</b>, por + o = <b>pelo</b>.</p><p><b>Pretérito imperfeito</b> para describir y hábitos: Quando era pequeno, <b>jogava</b> à bola.</p><p>Direcciones: <b>à direita</b>, <b>à esquerda</b>, <b>sempre em frente</b>.</p>",
      ex: [
        { t: "gap", s: "O livro está ___ mesa.", o: ["na", "no", "em a"], e: "em + a = na." },
        { t: "gap", s: "Vou ___ médico amanhã.", o: ["ao", "no", "do"], e: "ir a + o = ao." },
        { t: "gap", s: "Passámos ___ centro da cidade.", o: ["pelo", "pela", "por o"], e: "por + o = pelo." },
        { t: "gap", s: "Quando era criança, ___ muito à bola.", o: ["jogava", "joguei", "jogo"], e: "Hábito del pasado → imperfeito." },
        { t: "gap", s: "Antigamente ___ em Braga.", o: ["morava", "morei ontem", "moro"], e: "Descripción del pasado → imperfeito." },
        { t: "mc", q: "«Sempre em frente» significa…", o: ["Todo recto", "Siempre a la derecha", "Enfrente"], e: "em frente = recto." },
        { t: "build", es: "La farmacia está al lado del banco.", w: ["A", "farmácia", "fica", "ao", "lado", "do", "banco"], x: ["da", "no"], e: "ficar = estar situado; ao lado de." },
        { t: "listen", say: "Vire à esquerda e depois siga sempre em frente.", w: ["Vire", "à", "esquerda", "e", "depois", "siga", "sempre", "em", "frente"], x: ["direita", "a"], e: "à esquerda = a la izquierda." },
        { t: "write", es: "Voy en autobús.", ac: ["Vou de autocarro", "Vou de ônibus", "Vou de autocarro."], e: "Portugal: autocarro; Brasil: ônibus." },
        { t: "read", p: "Aviso: de 4 a 9 de junho, devido a obras, a linha 12 não para na Praça do Comércio. Utilize a paragem da Rua Augusta.", q: "¿Qué deben hacer los pasajeros?", o: ["Usar la parada de Rua Augusta", "Coger la línea 9", "Esperar hasta el 4 de junio"], e: "Utilize a paragem da Rua Augusta." }
      ] },
    { id: "pt-a2-3", lv: "A2", t: "Comparar, gustos y pronombres",
      tip: "<p>Comparativo: <b>mais … (do) que</b> / <b>menos … (do) que</b>; igualdad: <b>tão … como</b>. Irregulares: <b>melhor</b>, <b>pior</b>, <b>maior</b>, <b>menor</b>.</p><p><b>gostar de</b>: Gosto <b>de</b> café. Gosto <b>do</b> filme.</p><p>Pronombres en Portugal detrás del verbo: <b>Conheço-a</b>. <b>Comprei-o</b>.</p>",
      ex: [
        { t: "gap", s: "O comboio é mais rápido ___ o autocarro.", o: ["do que", "como", "de"], e: "mais … do que." },
        { t: "gap", s: "Gosto muito ___ música brasileira.", o: ["da", "a", "de a"], e: "gostar de + a = da." },
        { t: "gap", s: "Este restaurante é ___ do que aquele.", o: ["melhor", "mais bom", "mais melhor"], e: "bom → melhor." },
        { t: "gap", s: "O Pedro é tão alto ___ o irmão.", o: ["como", "que", "do que"], e: "tão … como." },
        { t: "gap", s: "Conheces a Ana? – Sim, ___ bem.", o: ["conheço-a", "a conheço-a", "conheço-o"], e: "Portugal: pronombre detrás, con guion." },
        { t: "mc", q: "«O Porto é a segunda maior cidade de Portugal». «Maior» es…", o: ["Más grande", "Mayor de edad", "Mejor"], e: "maior = más grande." },
        { t: "build", es: "Este piso es más barato que el otro.", w: ["Este", "apartamento", "é", "mais", "barato", "do", "que", "o", "outro"], x: ["como", "menos"], e: "mais … do que." },
        { t: "listen", say: "Prefiro a praia à montanha.", w: ["Prefiro", "a", "praia", "à", "montanha"], x: ["do", "que"], e: "preferir A a B." },
        { t: "write", es: "Me gusta leer.", ac: ["Gosto de ler", "Eu gosto de ler"], e: "gostar de + infinitivo." },
        { t: "read", p: "Apartamento A: 55 m², 900 € por mês, centro. Apartamento B: 70 m², 780 € por mês, arredores.", q: "¿Qué es cierto?", o: ["El B es más grande y más barato", "El A es más grande", "El B está en el centro"], e: "B: 70 m², 780 €." }
      ] },
    { id: "pt-b1-1", lv: "B1", t: "Futuro, condicional y opinar",
      tip: "<p>En el habla, el futuro suele ser <b>ir + infinitivo</b>: Vou viajar. El futuro simple (falarei, farei) es más formal.</p><p>Condicional: gostar<b>ia</b>, poder<b>ia</b>, far<b>ia</b>, dir<b>ia</b>. En Portugal se usa mucho el imperfecto con valor de cortesía: <b>Queria</b> um café.</p><p>Opinar: <b>Na minha opinião</b>, <b>Acho que</b> + indicativo.</p>",
      ex: [
        { t: "gap", s: "No próximo ano ___ viver para Lisboa.", o: ["vou", "fui", "ia ido"], e: "ir + infinitivo = futuro próximo." },
        { t: "gap", s: "___ de viver numa casa com jardim.", o: ["Gostaria", "Gostarei ter", "Gostei"], e: "Deseo → condicional." },
        { t: "gap", s: "No teu lugar, eu ___ ao médico.", o: ["iria", "irei", "vou"], e: "Consejo → condicional." },
        { t: "gap", s: "Acho que ele ___ razão.", o: ["tem", "tenha", "teria tido"], e: "Achar que (afirmación) + indicativo." },
        { t: "gap", s: "Amanhã ___ sol em todo o país.", o: ["fará", "fazerá", "faz-á"], e: "fazer → fará." },
        { t: "mc", q: "«Devias descansar mais» expresa…", o: ["Un consejo", "Una obligación pasada", "Una orden"], e: "devias = deberías (consejo)." },
        { t: "build", es: "Podría ayudarte mañana.", w: ["Podia", "ajudar-te", "amanhã"], x: ["te", "ajudar-me"], e: "Portugal: podia/poderia ajudar-te." },
        { t: "listen", say: "Quando acabar o curso, vou procurar trabalho no estrangeiro.", w: ["Quando", "acabar", "o", "curso,", "vou", "procurar", "trabalho", "no", "estrangeiro"], x: ["acabo", "fui"], e: "Quando + futuro de conjuntivo (acabar)." },
        { t: "write", es: "Me gustaría viajar a Brasil.", ac: ["Gostaria de viajar para o Brasil", "Gostava de viajar para o Brasil", "Gostaria de viajar ao Brasil", "Gostava de viajar ao Brasil"], e: "Gostaria/Gostava de + infinitivo." },
        { t: "read", p: "Segundo um inquérito recente, sete em cada dez portugueses gostariam de trabalhar a partir de casa pelo menos dois dias por semana. Muitas empresas, no entanto, ainda preferem o trabalho presencial.", q: "¿Qué prefieren muchas empresas?", o: ["El trabajo presencial", "El teletrabajo total", "Dos días libres"], e: "preferem o trabalho presencial." }
      ] },
    { id: "pt-b1-2", lv: "B1", t: "Conjuntivo presente y futuro",
      tip: "<p><b>Presente do conjuntivo</b> tras deseo, duda o emoción: <b>Espero que</b> estejas bem. <b>Talvez</b> chova.</p><p>Formas: fale, coma, parta; seja, esteja, tenha, vá, faça, saiba.</p><p>El portugués tiene <b>futuro do conjuntivo</b>: <b>Quando</b> puderes, liga-me. <b>Se</b> tiveres tempo, vem.</p>",
      ex: [
        { t: "gap", s: "Espero que tu ___ bem.", o: ["estejas", "estás", "estarás"], e: "Espero que + conjuntivo." },
        { t: "gap", s: "Talvez ___ amanhã.", o: ["chova", "chove", "choverá"], e: "talvez + conjuntivo." },
        { t: "gap", s: "Quando ___ a Lisboa, visita-me.", o: ["vieres", "vens", "venhas"], e: "Quando + futuro do conjuntivo: vieres." },
        { t: "gap", s: "Se ___ tempo, vou ao ginásio.", o: ["tiver", "tenho tido", "tenha"], e: "Se + futuro do conjuntivo: tiver." },
        { t: "gap", s: "É importante que vocês ___ a horas.", o: ["cheguem", "chegam", "chegarem"], e: "É importante que + conjuntivo." },
        { t: "mc", q: "¿Cuál es correcta?", o: ["Quero que faças os trabalhos.", "Quero que fazes os trabalhos.", "Quero tu fazer os trabalhos."], e: "fazer → que tu faças." },
        { t: "build", es: "Cuando sepas algo, dímelo.", w: ["Quando", "souberes", "alguma", "coisa,", "diz-me"], x: ["sabes", "saibas"], e: "saber → futuro do conjuntivo: souberes." },
        { t: "listen", say: "Embora esteja cansado, vou sair com os amigos.", w: ["Embora", "esteja", "cansado,", "vou", "sair", "com", "os", "amigos"], x: ["estou", "está"], e: "embora + conjuntivo." },
        { t: "write", es: "Espero que haga buen tiempo.", ac: ["Espero que faça bom tempo", "Espero que esteja bom tempo"], e: "fazer → faça." },
        { t: "read", p: "A Câmara Municipal declarou: «É fundamental que todos os cidadãos separem o lixo. Só assim poderemos reduzir os custos da recolha.»", q: "¿Qué pide el ayuntamiento?", o: ["Que todos separen la basura", "Que se paguen más impuestos", "Que se recoja menos basura"], e: "separem o lixo." }
      ] },
    { id: "pt-b1-3", lv: "B1", t: "Relativos y colocación de pronombres",
      tip: "<p>En Portugal el pronombre va <b>detrás</b> del verbo (Dei-lhe), pero <b>delante</b> con negación, preguntas con qu-, <b>que</b>, <b>já</b>, <b>também</b>, <b>nunca</b>: Não <b>lhe</b> dei. Já <b>o</b> vi.</p><p>Relativos: <b>que</b>, <b>onde</b>, <b>o qual</b>, <b>cujo</b> (cuyo).</p>",
      ex: [
        { t: "gap", s: "Ainda não ___ disse nada.", o: ["lhe", "disse-lhe", "a ele lhe"], e: "Con «não», el pronombre va delante." },
        { t: "gap", s: "Ontem ___ o livro.", o: ["dei-lhe", "lhe dei", "dei lhe a"], e: "Frase afirmativa simple → detrás con guion." },
        { t: "gap", s: "Já ___ vi esse filme.", o: ["o", "-o", "lo"], e: "Con «já», el pronombre va delante: já o vi." },
        { t: "gap", s: "A cidade ___ nasci é pequena.", o: ["onde", "que", "cuja"], e: "Lugar → onde." },
        { t: "gap", s: "O escritor, ___ livros li, vem a Lisboa.", o: ["cujos", "cujo", "que os"], e: "cujo concuerda con lo poseído: cujos livros." },
        { t: "mc", q: "En Portugal, «Não me digas!» lleva el pronombre delante porque…", o: ["Hay negación", "Es una pregunta", "Es futuro"], e: "La negación atrae el pronombre." },
        { t: "build", es: "La chica que conocí es brasileña.", w: ["A", "rapariga", "que", "conheci", "é", "brasileira"], x: ["onde", "cuja"], e: "Portugal: rapariga = chica (en Brasil: moça/garota)." },
        { t: "listen", say: "Também me disseram que a reunião foi adiada.", w: ["Também", "me", "disseram", "que", "a", "reunião", "foi", "adiada"], x: ["disseram-me", "é"], e: "Con «também», delante." },
        { t: "write", es: "No lo sé.", ac: ["Não sei", "Não o sei", "Eu não sei"], e: "Não sei (lo habitual)." },
        { t: "read", p: "O museu, que foi renovado no ano passado, reabre no domingo. A entrada, cujo preço habitual é de 12 euros, será gratuita durante todo o mês.", q: "¿Cuánto costará la entrada este mes?", o: ["Nada", "12 euros", "6 euros"], e: "será gratuita." }
      ] },
    { id: "pt-b2-1", lv: "B2", t: "Hipótesis e imperfeito do conjuntivo",
      tip: "<p>Hipótesis posible: <b>Se tivesse</b> tempo, <b>viajaria</b> mais (en Portugal también: viajava).</p><p>Pasado: <b>Se tivesse estudado</b>, <b>teria passado</b> no exame.</p><p>Tras un pasado: <b>Queria que</b> viesses. <b>Como se</b> + imperfeito do conjuntivo.</p>",
      ex: [
        { t: "gap", s: "Se ___ mais dinheiro, comprava uma casa na praia.", o: ["tivesse", "tiver", "tenho"], e: "Se + imperfeito do conjuntivo." },
        { t: "gap", s: "Se me tivesses ligado, eu ___ ido.", o: ["teria", "tivesse", "terei"], e: "Condicional composto: teria ido." },
        { t: "gap", s: "Pensei que tu já ___ saído.", o: ["tivesses", "tinhas tido", "terias"], e: "Duda en el pasado → conjuntivo." },
        { t: "gap", s: "Ele fala como se ___ tudo.", o: ["soubesse", "sabe", "saberia"], e: "como se + imperfeito do conjuntivo." },
        { t: "gap", s: "Queria que vocês ___ mais atenção.", o: ["prestassem", "prestam", "prestem"], e: "Queria que + imperfeito do conjuntivo." },
        { t: "mc", q: "«Se eu fosse a ti, não fazia isso» significa…", o: ["Yo que tú, no haría eso", "Si fui a ti, no lo hice", "Si voy contigo, no lo hago"], e: "Se eu fosse a ti = yo que tú." },
        { t: "build", es: "Ojalá pudiera ir yo también.", w: ["Quem", "me", "dera", "poder", "ir", "também"], x: ["posso", "Oxalá"], e: "Quem me dera + infinitivo = ojalá." },
        { t: "listen", say: "Se tivesse chovido, teríamos ficado em casa.", w: ["Se", "tivesse", "chovido,", "teríamos", "ficado", "em", "casa"], x: ["tiver", "tínhamos"], e: "Hipótesis pasada." },
        { t: "write", es: "Si tuviera tiempo, aprendería japonés.", ac: ["Se tivesse tempo, aprenderia japonês", "Se tivesse tempo aprenderia japonês", "Se tivesse tempo, aprendia japonês", "Se tivesse tempo aprendia japonês"], e: "Se tivesse…, aprenderia/aprendia…" },
        { t: "read", p: "Se o governo tivesse investido mais cedo nas energias renováveis, hoje as faturas seriam mais baratas, defendem os especialistas. Ainda assim, acrescentam, não é tarde demais para mudar de rumo.", q: "¿Qué dicen los expertos?", o: ["Que aún se está a tiempo de cambiar", "Que ya es tarde", "Que las facturas bajarán pronto"], e: "não é tarde demais." }
      ] },
    { id: "pt-b2-2", lv: "B2", t: "Conectores y argumentación",
      tip: "<p>Concesión: <b>embora</b> / <b>ainda que</b> + conjuntivo; <b>no entanto</b>, <b>contudo</b>, <b>todavia</b> (= sin embargo, ¡no «todavía»!).</p><p>Causa y consecuencia: <b>uma vez que</b>, <b>visto que</b>, <b>por isso</b>, <b>portanto</b>.</p><p>Finalidad: <b>para que</b> + conjuntivo.</p>",
      ex: [
        { t: "gap", s: "___ fosse tarde, saímos.", o: ["Embora", "Porque", "Portanto"], e: "embora + conjuntivo = aunque." },
        { t: "gap", s: "O projeto é interessante; ___, é caro demais.", o: ["contudo", "embora", "para que"], e: "contudo = sin embargo." },
        { t: "mc", q: "En portugués, «todavia» significa…", o: ["Sin embargo", "Todavía", "Todavía no"], e: "Falso amigo: «todavía» se dice «ainda»." },
        { t: "gap", s: "Repito ___ todos percebam.", o: ["para que", "portanto", "embora"], e: "para que + conjuntivo." },
        { t: "gap", s: "___ estava a chover, apanhámos um táxi.", o: ["Visto que", "Embora", "Para que"], e: "visto que = dado que." },
        { t: "gap", s: "Os custos subiram; ___, os preços vão aumentar.", o: ["portanto", "embora", "ainda que"], e: "portanto = por lo tanto." },
        { t: "build", es: "A pesar de la lluvia, el concierto continuó.", w: ["Apesar", "da", "chuva,", "o", "concerto", "continuou"], x: ["Embora", "de"], e: "apesar de + a = apesar da." },
        { t: "listen", say: "Não só é caro, como também é pouco prático.", w: ["Não", "só", "é", "caro,", "como", "também", "é", "pouco", "prático"], x: ["mas", "muito"], e: "não só … como também." },
        { t: "write", es: "Aunque sea difícil, lo intentaré.", ac: ["Embora seja difícil, vou tentar", "Ainda que seja difícil, vou tentar", "Embora seja difícil, tentarei", "Ainda que seja difícil, tentarei"], e: "Embora/Ainda que + conjuntivo." },
        { t: "read", p: "Embora o teletrabalho tenha reduzido o trânsito nas grandes cidades, também teve consequências negativas para os cafés e restaurantes das zonas de escritórios, que perderam grande parte da clientela.", q: "¿Quién ha salido perjudicado?", o: ["Cafés y restaurantes de zonas de oficinas", "Los conductores", "Los teletrabajadores"], e: "perderam grande parte da clientela." }
      ] },
    { id: "pt-b2-3", lv: "B2", t: "Pasiva, discurso indirecto e infinitivo personal",
      tip: "<p>Pasiva: <b>ser</b> + participio: A lei <b>foi aprovada</b>. Pasiva con se: <b>Vendem-se</b> casas.</p><p><b>Infinitivo pessoal</b> (exclusivo del portugués): É melhor <b>saírem</b> cedo. Para <b>fazermos</b> isso…</p><p>Discurso indirecto: Disse que <b>viria</b> no dia seguinte.</p>",
      ex: [
        { t: "gap", s: "A ponte ___ construída em 1966.", o: ["foi", "era sido", "esteve"], e: "Pasiva: ser + participio." },
        { t: "gap", s: "___ apartamentos no centro.", o: ["Vendem-se", "Vende-se", "Vendidos"], e: "Se pasiva + plural → vendem-se." },
        { t: "gap", s: "É melhor vocês ___ cedo.", o: ["saírem", "sair", "saiam"], e: "Infinitivo pessoal: saírem." },
        { t: "gap", s: "Para ___ o comboio, temos de sair já.", o: ["apanharmos", "apanhar nós", "apanhemos"], e: "Infinitivo pessoal: apanharmos." },
        { t: "gap", s: "Ele disse que ___ no dia seguinte.", o: ["viria", "virá", "vem"], e: "Futuro en el pasado → condicional." },
        { t: "mc", q: "En una carta formal en Portugal, «Exmo. Senhor» es…", o: ["Excelentísimo señor (fórmula de cortesía)", "Ex señor", "Señor examinador"], e: "Exmo. = Excelentíssimo." },
        { t: "build", es: "Los resultados serán publicados la semana que viene.", w: ["Os", "resultados", "serão", "publicados", "na", "próxima", "semana"], x: ["publicado", "foram"], e: "ser (futuro) + participio." },
        { t: "listen", say: "A reunião foi adiada para uma data a anunciar.", w: ["A", "reunião", "foi", "adiada", "para", "uma", "data", "a", "anunciar"], x: ["é", "adiado"], e: "adiada = aplazada." },
        { t: "write", es: "Dijo que estaba cansado.", ac: ["Disse que estava cansado", "Ele disse que estava cansado"], e: "Disse que estava cansado." },
        { t: "read", p: "Caro cliente, informamos que a sua encomenda foi enviada. Caso não a receba no prazo de cinco dias úteis, agradecemos que contacte o nosso apoio ao cliente.", q: "¿Qué debe hacer el cliente si el paquete no llega en cinco días?", o: ["Contactar con atención al cliente", "Hacer otro pedido", "Esperar otros cinco días"], e: "contacte o apoio ao cliente." }
      ] }
  ],
  test: {
    A1: [
      { t: "gap", s: "Como te ___?", o: ["chamas", "chama", "chamo"], e: "Como te chamas? (Portugal)." },
      { t: "gap", s: "Eu ___ espanhola.", o: ["sou", "estou", "é"], e: "Nacionalidad → ser." },
      { t: "gap", s: "Moro ___ Madrid.", o: ["em", "a", "no"], e: "morar em." },
      { t: "mc", q: "«Tenho fome» significa…", o: ["Tengo hambre", "Tengo sed", "Tengo sueño"], e: "fome = hambre." },
      { t: "lmc", say: "Trabalho num hospital, sou enfermeira.", q: "¿Qué has oído?", o: ["Es enfermera en un hospital", "Es médica en un hospital", "Trabaja en una escuela"], e: "enfermeira." }
    ],
    A2: [
      { t: "gap", s: "Ontem ___ à praia.", o: ["fomos", "vamos", "íamos ontem"], e: "ir → nós fomos." },
      { t: "gap", s: "O gato dorme ___ sofá.", o: ["no", "na", "em o"], e: "em + o = no." },
      { t: "gap", s: "Gosto ___ chocolate.", o: ["de", "o", "a"], e: "gostar de." },
      { t: "gap", s: "Quando era pequeno, ___ muito tímido.", o: ["era", "fui", "sou"], e: "Descripción del pasado → imperfeito." },
      { t: "lmc", say: "O comboio para o Porto parte da linha quatro às onze e um quarto.", q: "¿A qué hora sale el tren?", o: ["A las 11:15", "A las 4:15", "A las 11:45"], e: "onze e um quarto = 11:15." }
    ],
    B1: [
      { t: "gap", s: "Espero que ___ boa viagem.", o: ["tenhas", "tens", "terás"], e: "Espero que + conjuntivo." },
      { t: "gap", s: "Quando ___ tempo, liga-me.", o: ["tiveres", "tens", "tenhas"], e: "Quando + futuro do conjuntivo." },
      { t: "gap", s: "Não ___ disse a verdade.", o: ["lhe", "disse-lhe", "lo"], e: "Negación → pronombre delante." },
      { t: "gap", s: "A casa ___ moro é antiga.", o: ["onde", "que", "cuja"], e: "Lugar → onde." },
      { t: "lmc", say: "Queria ter ido à festa, mas infelizmente estava doente.", q: "¿Fue a la fiesta?", o: ["No, estaba enfermo", "Sí, pero tarde", "No, no quería ir"], e: "estava doente." }
    ],
    B2: [
      { t: "gap", s: "Se ___ sabido, tinha-te avisado.", o: ["tivesse", "tiver", "tinha"], e: "Se + mais-que-perfeito do conjuntivo." },
      { t: "gap", s: "Embora ___ cansados, continuámos.", o: ["estivéssemos", "estávamos", "estaríamos"], e: "embora + conjuntivo." },
      { t: "gap", s: "É importante ___ cedo (nós).", o: ["chegarmos", "chegar nós", "cheguemos a"], e: "Infinitivo pessoal." },
      { t: "gap", s: "Ele disse que ___ no dia seguinte.", o: ["telefonaria", "telefonará", "telefona"], e: "Futuro en el pasado → condicional." },
      { t: "lmc", say: "Ainda que a proposta tenha sido criticada, acabou por ser aprovada por larga maioria.", q: "¿Qué pasó con la propuesta?", o: ["Fue aprobada por amplia mayoría", "Fue rechazada", "Se aplazó"], e: "aprovada por larga maioria." }
    ]
  },
  exam: {
    A1: { time: 25, pass: 55, model: "Formato tipo ACESSO (A1, CAPLE · Universidade de Lisboa): compreensão oral, leitura y lengua. Aprobado: 55 %.", parts: [
      { name: "Compreensão do oral", items: [
        { t: "lmc", say: "O curso de português começa na segunda-feira às nove horas, na sala seis.", q: "¿En qué aula es el curso?", o: ["En la 6", "En la 9", "En la 2"], e: "na sala seis." },
        { t: "lmc", say: "Um galão e uma torrada, se faz favor.", q: "¿Qué pide?", o: ["Un café con leche y una tostada", "Un té y un pastel", "Un zumo y una tostada"], e: "galão = café con leche en vaso." },
        { t: "lmc", say: "Mãe, chego a casa por volta das oito.", q: "¿A qué hora llega?", o: ["Hacia las ocho", "A las siete", "A las once"], e: "por volta das oito." }
      ] },
      { name: "Compreensão da leitura", items: [
        { t: "read", p: "Olá Rita! No sábado faço uma festa de anos em minha casa, às 20h. Traz alguma coisa para beber! Tiago", q: "¿Qué tiene que llevar Rita?", o: ["Algo de beber", "Un regalo", "Una tarta"], e: "alguma coisa para beber." },
        { t: "mc", q: "¿Qué significa el cartel?", s: "FECHADO PARA FÉRIAS", o: ["Cerrado por vacaciones", "Cerrado por obras", "Abierto en festivos"], e: "férias = vacaciones." },
        { t: "mc", q: "¿Qué significa el cartel?", s: "PROIBIDO FUMAR", o: ["Prohibido fumar", "Zona de fumadores", "Prohibido el paso"], e: "proibido = prohibido." }
      ] },
      { name: "Gramática e vocabulário", items: [
        { t: "gap", s: "Nós ___ em Faro.", o: ["moramos", "moram", "moro"], e: "nós → -amos." },
        { t: "gap", s: "Ela ___ um irmão.", o: ["tem", "é", "tens"], e: "ela tem." },
        { t: "gap", s: "O pai ___ Joana é professor.", o: ["da", "do", "de a"], e: "de + a = da." },
        { t: "gap", s: "Não ___ carne.", o: ["como", "come", "comes eu"], e: "eu como." }
      ] }
    ] },
    A2: { time: 30, pass: 55, model: "Formato tipo CIPLE (A2, CAPLE): compreensão oral, leitura y lengua. Aprobado: 55 % (Suficiente).", parts: [
      { name: "Compreensão do oral", items: [
        { t: "lmc", say: "Atenção: o comboio intercidades com destino a Faro vai partir com cerca de vinte minutos de atraso.", q: "¿Qué pasa con el tren?", o: ["Sale con unos veinte minutos de retraso", "Está cancelado", "Sale de la vía 20"], e: "atraso = retraso." },
        { t: "lmc", say: "Bom dia, fala da clínica do doutor Silva. A sua consulta de terça-feira foi desmarcada. Pode vir na quinta às dez?", q: "¿Qué le proponen?", o: ["Ir el jueves a las diez", "Ir el martes a las diez", "Llamar el jueves"], e: "quinta às dez." },
        { t: "lmc", say: "Experimentei o casaco azul, mas era pequeno demais, por isso comprei o preto.", q: "¿Qué abrigo compró?", o: ["El negro", "El azul", "Ninguno"], e: "comprei o preto." }
      ] },
      { name: "Compreensão da leitura", items: [
        { t: "read", p: "Curso de culinária todas as quartas-feiras, das 18h às 20h, na biblioteca municipal. Inscrição gratuita; os ingredientes ficam a cargo dos participantes (5 euros).", q: "¿Qué hay que pagar?", o: ["Los ingredientes, 5 euros", "La inscripción", "Nada"], e: "ingredientes a cargo dos participantes." },
        { t: "read", p: "Querida Ana, obrigada pelo convite! Infelizmente não posso ir na sexta porque tenho de trabalhar. Estás livre no domingo? Um beijinho, Sara", q: "¿Por qué no puede ir Sara el viernes?", o: ["Porque tiene que trabajar", "Porque está enferma", "Porque está de viaje"], e: "tenho de trabalhar." },
        { t: "mc", q: "¿Qué significa «Esgotado»?", o: ["Agotado", "Rebajado", "Cerrado"], e: "esgotado = agotado." }
      ] },
      { name: "Gramática e vocabulário", items: [
        { t: "gap", s: "Na semana passada ___ os meus avós.", o: ["visitei", "visito", "visitava ontem"], e: "Acción acabada → pretérito perfeito." },
        { t: "gap", s: "O restaurante fica em frente ___ cinema.", o: ["ao", "do", "o"], e: "em frente a + o = ao." },
        { t: "gap", s: "Este telemóvel é mais caro ___ aquele.", o: ["do que", "como", "de"], e: "mais … do que." },
        { t: "gap", s: "A Laura gosta muito ___ dançar.", o: ["de", "a", "em"], e: "gostar de." }
      ] }
    ] },
    B1: { time: 35, pass: 55, model: "Formato tipo DEPLE (B1, CAPLE): compreensão oral, leitura y lengua. Aprobado: 55 % (Suficiente).", parts: [
      { name: "Compreensão do oral", items: [
        { t: "lmc", say: "Devido a um acidente, a autoestrada A1 está cortada entre Coimbra e Leiria. Aconselha-se a saída em Pombal e o desvio pela estrada nacional.", q: "¿Qué se aconseja?", o: ["Salir en Pombal y tomar el desvío", "Esperar en la autopista", "Volver a Coímbra"], e: "saída em Pombal e o desvio." },
        { t: "lmc", say: "Acho bem que as aulas comecem mais tarde: os alunos de manhã estão mais descansados e concentram-se melhor.", q: "¿Por qué le parece bien?", o: ["Los alumnos se concentran mejor", "Los profesores trabajan menos", "Las clases son más cortas"], e: "concentram-se melhor." },
        { t: "lmc", say: "Queria estudar Medicina, mas depois de um estágio numa carpintaria percebi que gosto muito mais de trabalho manual.", q: "¿Qué descubrió?", o: ["Que prefiere un oficio manual", "Que quiere estudiar Medicina", "Que no le gustan las prácticas"], e: "gosto mais de trabalho manual." }
      ] },
      { name: "Compreensão da leitura", items: [
        { t: "read", pts: 2, p: "Cada vez mais jovens portugueses abdicam de ter carro próprio. Nas grandes cidades preferem a partilha de carros, a bicicleta ou os transportes públicos. No interior, pelo contrário, o carro continua a ser indispensável para a maioria.", q: "¿Qué pasa en el interior del país?", o: ["El coche sigue siendo imprescindible", "Se usa más el coche compartido", "Los jóvenes prefieren la bici"], e: "continua a ser indispensável." },
        { t: "read", pts: 2, p: "Exmos. Senhores, no dia 12 de maio comprei no vosso site uma máquina de café que, infelizmente, não funciona. Solicito o reembolso do valor pago ou o envio de uma máquina nova.", q: "¿Qué pide la persona?", o: ["Que le devuelvan el dinero o le envíen otra", "Que reparen la máquina en casa", "Un descuento"], e: "reembolso ou envio de uma máquina nova." }
      ] },
      { name: "Gramática e vocabulário", items: [
        { t: "cloze", title: "Um e-mail a uma amiga", text: "Querida Joana, que bom que [1] vir visitar-nos este verão! Ainda não sei [2] vou ter férias em julho. Quando [3], escrevo-te logo. A casa [4] comprámos no ano passado tem espaço para todos. Até breve!",
          g: [{ o: ["queiras", "queres", "quiseres"], e: "que bom que + conjuntivo." }, { o: ["se", "que", "quando que"], e: "não sei se = no sé si." }, { o: ["souber", "sei", "saiba"], e: "Quando + futuro do conjuntivo." }, { o: ["que", "onde", "cuja"], e: "Objeto directo → que." }] }
      ] }
    ] },
    B2: { time: 45, pass: 55, model: "Formato tipo DIPLE (B2, CAPLE): compreensão oral, leitura y lengua. Aprobado: 55 % (Suficiente).", parts: [
      { name: "Compreensão do oral", items: [
        { t: "lmc", say: "Vários estudos mostram que o teletrabalho não reduz a produtividade. O verdadeiro problema é que a fronteira entre trabalho e lazer se torna cada vez mais difusa.", q: "¿Cuál es el problema según el audio?", o: ["Se difumina el límite entre trabajo y ocio", "Baja la productividad", "Se trabaja menos"], e: "difusa = difuminada." },
        { t: "lmc", say: "Nunca pensei fazer voluntariado, mas desde que ajudo no banco alimentar sinto que faço algo útil.", q: "¿Qué siente la persona?", o: ["Que hace algo útil", "Que pierde el tiempo", "Que le pagan poco"], e: "algo útil." },
        { t: "lmc", say: "A câmara decidiu não demolir a antiga central elétrica, mas sim transformá-la num centro cultural.", q: "¿Qué ha decidido el ayuntamiento?", o: ["Convertir la central en un centro cultural", "Derribar la central", "Construir otra central"], e: "não demolir, mas sim transformar." }
      ] },
      { name: "Compreensão da leitura", items: [
        { t: "read", pts: 2, p: "Durante muito tempo, o plástico foi visto como um material milagroso: barato, leve e moldável quase sem limites. Hoje, porém, predominam as dúvidas. Os microplásticos encontram-se já na água potável, nos alimentos e até no sangue humano.", q: "¿Qué ha cambiado?", o: ["Ahora predominan las dudas", "El plástico es más caro", "Ya no hay microplásticos"], e: "predominam as dúvidas." },
        { t: "read", pts: 2, p: "Embora muitos supermercados tenham eliminado os sacos de plástico, os especialistas duvidam que isso baste. Seria decisivo, isso sim, reduzir as embalagens em geral e alargar os sistemas de tara retornável.", q: "¿Qué sería decisivo según los expertos?", o: ["Reducir envases y extender los retornables", "Prohibir solo las bolsas", "Reciclar más"], e: "reduzir embalagens e tara retornável." }
      ] },
      { name: "Gramática e vocabulário", items: [
        { t: "cloze", title: "A semana de quatro dias", text: "A semana de trabalho de quatro dias [1] testada em várias empresas portuguesas. [2] o ceticismo inicial, muitos trabalhadores dizem-se mais satisfeitos. Os críticos defendem, no entanto, que o modelo talvez não [3] adequado a todos os setores e que, se fosse aplicado em todo o lado, [4] aumentar os custos.",
          g: [{ o: ["está a ser", "foi sido", "tem"], e: "Pasiva en curso: está a ser testada." }, { o: ["Apesar de", "Embora", "Porque"], e: "apesar de + sustantivo." }, { o: ["seja", "é", "será"], e: "talvez + conjuntivo." }, { o: ["poderia", "pode", "pudesse"], e: "Se fosse…, poderia." }] }
      ] }
    ] }
  }
};

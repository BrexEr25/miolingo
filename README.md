# MioLingo

Academia de idiomas gratuita, pensada para el móvil (PWA instalable) y orientada a los exámenes oficiales (MCER A1 → C1).

## Cómo funciona
- **Matrícula y prueba de acceso**: eliges idiomas, dices cuánto sabes y una prueba te coloca en tu curso.
- **Horario y asistencia**: eliges tus días de clase; la semana y el boletín muestran si has venido.
- **Cada clase** sigue el mismo guion: objetivos → explicación en la pizarra → pronunciación o diálogo → práctica guiada sin nota → 10 ejercicios evaluados → deberes para el día siguiente.
- **14 clases de conversación por idioma** (7 en A1, 4 en A2, 2 en B1 y 1 en B2): 12 palabras, un diálogo de una situación real y conversación por turnos, con reconocimiento de voz si el navegador lo tiene (salvo en japonés).
- **Taller de escritura** en A1 y A2: redacción, texto modelo y lista de autoevaluación. La app no corrige texto libre.
- **Ejercicios**: elección, huecos, ordenar palabras, escucha, dictado, detección de errores, respuesta en conversación, lectura, traducción escrita y parejas. En los exámenes, además, formatos oficiales (cloze, word formation…).
- **Mini pruebas** por destreza y **examen final** cronometrado en cada nivel, con el aprobado del examen oficial de cada idioma (60 % orientativo donde no hay nota de corte publicada).
- **Expediente**: nota media, asistencia, deberes, acierto por destreza, comentario del profesor y certificados a los que podrías presentarte. Es orientativo: la app no emite certificados.
- 3 intentos evaluables al día por idioma, Repaso con tus fallos, retos diarios, rachas y logros.

16 idiomas: inglés de A1 a C1 y el resto de A1 a B2. En los que usan otro alfabeto, primero se aprende a leer.

## Archivos
- `index.html`: estructura y estilos.
- `app.js`: lógica (lecciones, test, guardado en localStorage con versión y copia `.bak`).
- `data-en.js`: curso de inglés y test de nivel.
- `data-xx.js`: un curso por idioma, con sus certificados.
- `data-words.js`, `data-script.js`: primeras palabras con imagen y alfabetos.
- `data-academy.js`: objetivos de cada clase.
- `data-topics.js`, `data-topics2.js`: clases de conversación y textos modelo, en todos los idiomas.
- `manifest.webmanifest`, `sw.js`, iconos: instalación como app y uso sin conexión.

## Añadir contenido
Cada ejercicio es un objeto; en las opciones, la **primera** es la correcta (la app las baraja). Tipos: `mc`, `gap`, `build`, `listen`, `write`, `read`, `pairs`, `lmc`, `conv`, `dict`. En idiomas con otro alfabeto, añade `tr` (cómo se lee) a las lecturas y frases, y en cada unidad A1 una lista `voc` con las palabras nuevas que salen en sus textos: `[palabra, lectura, significado]`.

## Probar en local
```
python3 -m http.server 8000
```
y abre http://localhost:8000. Para publicarla gratis como app, se puede usar GitHub Pages (en repositorios públicos o con un plan de pago) o Netlify/Vercel.

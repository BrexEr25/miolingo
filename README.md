# MioLingo

App gratuita para aprender idiomas, pensada para el móvil (PWA instalable) y orientada a los exámenes oficiales (MCER A1 → C1).

## Qué incluye
- 16 idiomas: los 10 más hablados del mundo y los 10 más hablados de la UE, sin repetir, más japonés (el español es el idioma de la interfaz).
- Inglés completo de A1 a C1 (15 unidades + prueba de nivel por cada nivel) y test de nivel adaptativo.
- Resto de idiomas: de A1 a B2 (12 unidades, prueba de nivel y examen por nivel con el formato y el aprobado del examen oficial: DELF, Goethe, CELI, CAPLE, ТРКИ, Certyfikat, UBB, Ellinomatheia, HSK, JLPT; 60 % orientativo donde no hay examen alineado con el MCER).
- Al empezar cada idioma: «¿cuánto sabes?» → prueba → te coloca en tu nivel.
- Idiomas con otro alfabeto (japonés, chino, ruso, griego, árabe, urdu, hindi y bengalí): primero unidades de alfabeto o silabario (data-script.js) con letras, sonidos y palabras para leer; después las palabras con imagen y las frases.
- Ayudas de lectura en esos idiomas: cada unidad A1 presenta antes su vocabulario nuevo (`voc`), con lectura y traducción, y lo practica; las frases y textos de A1 muestran cómo se leen (`tr`) y en A2 y en los exámenes esa ayuda está plegada tras «Ver cómo se lee». Las lecturas A1–A2 tienen además «Palabras que ya has visto».
- Inicio gradual: dos unidades de palabras sueltas con imagen, audio y explicación (data-words.js) antes de las primeras frases.
- Antes de cada examen de nivel, mini pruebas de cada destreza del examen oficial (comprensión oral, lectora y gramática/Use of English). El examen final junta todas las partes, añade preguntas extra y tiene tiempo límite.
- Ejercicios: elección, completar huecos, ordenar palabras, escuchar (voz del dispositivo), escribir, leer y unir parejas, con corrección y explicación al momento.
- Nota en cada lección con la escala del examen oficial; si suspendes, repites con ejercicios nuevos. 3 oportunidades al día por idioma y Repaso con tus fallos.
- XP, rachas, retos diarios, meta semanal y logros.
- Pestaña de certificados: qué examen oficial podrías intentar al superar cada nivel (Cambridge, IELTS, TOEFL, DELF/DALF, Goethe, CILS/CELI, CAPLE, HSK, JLPT, TORFL…). Las estimaciones son orientativas: la app no emite certificados.

## Archivos
- `index.html`: estructura y estilos.
- `app.js`: lógica (lecciones, test, guardado en localStorage con versión y copia `.bak`).
- `data-en.js`: curso de inglés y test de nivel.
- `data-world.js`: resto de idiomas y sus certificados.
- `manifest.webmanifest`, `sw.js`, iconos: instalación como app y uso sin conexión.

## Añadir contenido
Cada ejercicio es un objeto; en las opciones, la **primera** es la correcta (la app las baraja). Tipos: `mc`, `gap`, `build`, `listen`, `write`, `read`, `pairs`, `lmc`. En idiomas con otro alfabeto, añade `tr` (cómo se lee) a las lecturas y frases, y en cada unidad A1 una lista `voc` con las palabras nuevas que salen en sus textos: `[palabra, lectura, significado]`.

## Probar en local
```
python3 -m http.server 8000
```
y abre http://localhost:8000. Para publicarla gratis como app, se puede usar GitHub Pages (en repositorios públicos o con un plan de pago) o Netlify/Vercel.

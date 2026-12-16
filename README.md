# MioLingo

App gratuita para aprender idiomas, pensada para el móvil (PWA instalable) y orientada a los exámenes oficiales (MCER A1 → C1).

## Qué incluye
- 15 idiomas: los 10 más hablados del mundo y los 10 más hablados de la UE, sin repetir (el español es el idioma de la interfaz).
- Inglés completo de A1 a C1 (15 unidades + prueba de nivel por cada nivel) y test de nivel adaptativo.
- Resto de idiomas: unidad inicial A1 (se irán ampliando).
- Al empezar cada idioma: «¿cuánto sabes?» → prueba → te coloca en tu nivel.
- Ejercicios: elección, completar huecos, ordenar palabras, escuchar (voz del dispositivo), escribir, leer y unir parejas, con corrección y explicación al momento.
- Vidas, XP, rachas, retos diarios, meta semanal y logros.
- Pestaña de certificados: qué examen oficial podrías intentar al superar cada nivel (Cambridge, IELTS, TOEFL, DELF/DALF, Goethe, CILS/CELI, CAPLE, HSK, TORFL…). Las estimaciones son orientativas: la app no emite certificados.

## Archivos
- `index.html`: estructura y estilos.
- `app.js`: lógica (lecciones, test, guardado en localStorage con versión y copia `.bak`).
- `data-en.js`: curso de inglés y test de nivel.
- `data-world.js`: resto de idiomas y sus certificados.
- `manifest.webmanifest`, `sw.js`, iconos: instalación como app y uso sin conexión.

## Añadir contenido
Cada ejercicio es un objeto; en las opciones, la **primera** es la correcta (la app las baraja). Tipos: `mc`, `gap`, `build`, `listen`, `write`, `read`, `pairs`, `lmc`.

## Probar en local
```
python3 -m http.server 8000
```
y abre http://localhost:8000. Para publicarla gratis como app, se puede usar GitHub Pages (en repositorios públicos o con un plan de pago) o Netlify/Vercel.

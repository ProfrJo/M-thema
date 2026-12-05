# Validación de máthema 0.3.0

Fecha: 14 de noviembre de 2026. Esta edición corrige la presentación de respuestas y amplía guías y recursos visuales de v0.2.

## Pruebas automatizadas

| Comprobación | Resultado |
|---|---|
| Suite Node | 12 pruebas aprobadas, 0 fallidas |
| Generadores matemáticos | 51 000 ejercicios: opciones distintas, una respuesta correcta, análisis de respuestas y oráculos independientes para los casos cubiertos |
| Formato independiente de la clave | 5 100 juegos de opciones: cambiar la clave correcta no altera su presentación |
| Carga real | 0 % mientras no terminan tareas; progreso por tareas concluidas; 100 % únicamente tras ocho preparativos; fallo y reintento |
| Guías | 255 variantes conservan datos, solución y pasos del problema; incluyen idea, ejemplo y comprobación |
| Cronología Remotion | Capítulos continuos, duración por longitud del texto y correspondencia exacta de fotograma con paso |
| Interfaz completa | 18 preguntas del diagnóstico, seis de práctica, pausa, reanudación, pista persistente, respuesta abierta y aumento de dificultad |
| Tipografía de opciones en producción | 172 pantallas: las 85 habilidades en diagnóstico y práctica, más un caso de fracción con respuesta entera en ambos modos |
| Variables de estilo comparadas | Fuente, tamaño, peso, interlineado, color, fondo, borde, relleno y altura; el estilo no distingue la clave correcta |
| Pantalla estrecha | Todos los pasos de las 255 variantes a 320 px sin desbordamiento horizontal; cifras posicionales comprobadas |
| Adaptación | Recorridos de navegación a 320, 390, 768 y 1440 px |
| Persistencia | Perfiles separados, PIN, exportación, restauración confirmada, migración v0.1 y ausencia de doble registro tras recargar |
| Recursos de arranque | Recurso bloqueado mantiene la espera; recurso fallido permite reintentar; identidad visible |
| Últimos ajustes | Recorrido completo repetido con 21 variantes tras mejorar Remotion y contraste oscuro |
| Consola y conexión | Sin errores JavaScript ni solicitudes externas en el recorrido principal bajo la misma CSP del contenedor Android |

Las pruebas visuales se ejecutaron con Playwright y Chrome Headless 131. Las capturas se revisaron localmente y no se incluyen como entregables. Se inspeccionaron la bienvenida, inicio, operaciones verticales, fracciones, Remotion, respuesta fraccionaria y modo oscuro.

## Archivo Android

- Paquete: `studio.cavii.mathema`.
- Versión: `0.3.0`; versionCode: `3`.
- Android mínimo: API 26 / Android 8.0; target y compile SDK: 35.
- Compilación: Vite, Android Platform 35, herramientas Android 15 y Eclipse ECJ 3.40.0.
- DEX y recursos incluidos; firma APK v2 y v3 verificadas.
- Certificado idéntico al APK 0.2 entregado: permite actualización sobre esa edición.
- Los **17 archivos** de `dist` coinciden byte por byte con los recursos incluidos en el APK.
- Cuatro poses PNG presentes; la antigua hoja de recortes no se incluye.
- Sin permiso `INTERNET`.
- Tamaño: **4,663,013 bytes**.
- SHA-256 del APK entregado: `e5a712838310857df470d9dbf9b26232a018a02fc5d361186a750d8fddd17a2d`.

El compilador informó una advertencia de API obsoleta para `setDecorFitsSystemWindows`; no impidió compilar ni verificar la firma.

## Límites de la verificación

No se instaló este APK en un teléfono físico ni en un emulador Android durante esta edición. Por ello no se afirma haber validado en dispositivo la instalación, el comportamiento específico de WebView, la voz del sistema, la salida de audio, el teclado, el selector de archivos o el botón Atrás. La firma e identidad permiten una actualización compatible, pero la conservación real de datos al instalar requiere esa prueba de dispositivo.

Las explicaciones son una base ampliada para revisión docente; no constituyen evidencia de eficacia didáctica medida con alumnos. El diagnóstico es orientativo y el mapa de 213 puntos permanece parcialmente implementado en 85 habilidades. Las pruebas no sustituyen una auditoría matemática independiente de cada frase o una evaluación de accesibilidad completa.

Los resultados JSON y scripts reproducibles se incluyen en `qa/`. La clave de firma es de prueba, compartida con versiones anteriores; no es una clave de producción.

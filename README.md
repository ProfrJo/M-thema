# máthema 0.3.0

**CAVII Studio · Mtro. José Ortiz Calderón**  
Matemáticas para practicar a tu ritmo, con una interfaz pensada primero para teléfonos.

Esta edición corrige la presentación de respuestas de v0.2 y amplía sus explicaciones: **85 habilidades, nueve rutas y tres niveles por habilidad**. Incluye opciones múltiples, ejemplos por pasos, mascota, exploración inicial y varios perfiles locales. No cubre todavía todos los 213 puntos del temario. El mapa completo está en `docs/Mathema_Analisis_y_Temario_v0.2.md`.

## Instalar y empezar

1. Abre `Mathema-0.3.0-Android.apk` en Android 8.0 o posterior. Autoriza la instalación desde la aplicación que abre el archivo si Android lo solicita.
2. Si tienes la versión 0.1 o 0.2 entregada en este proyecto, instala encima: no la desinstales. Se conserva el identificador y la firma de prueba. Conviene exportar un respaldo antes de actualizar.
3. La primera pantalla muestra el logotipo de máthema, CAVII Studio, el autor y la mascota completa. La barra avanza al concluir ocho tareas reales: pantallas, lectura del progreso, catálogo, logotipo y cuatro imágenes. Toca **Entrar a máthema** cuando termine. No hay temporizador de espera.
4. Crea un perfil con nombre o apodo. Un PIN de cuatro números es opcional.
5. Marca temas que creas conocer y realiza la exploración inicial de 18 preguntas. Puedes elegir “No lo sé todavía” y guardar una pausa.
6. En **Explorar**, elige una habilidad y uno de sus tres niveles. **Entender la idea** comienza con significado, signos y una actividad concreta. **Ir al ejemplo del nivel** pasa al problema y su procedimiento. Ambos recorridos están en **Paso a paso** o **Ver movimiento**.
7. Practica seis ejercicios. Toca una opción y después compruébala. También puedes escribir la respuesta cuando el tema lo permita.
8. En **Mi camino**, consulta tus etapas de práctica. En **Mi espacio**, cambia apariencia, sonido y movimiento, exporta un respaldo o cambia de perfil.

No se pide correo, conexión ni suscripción. Los perfiles son de este dispositivo. El PIN no crea una cuenta en Internet y no cifra el historial o los respaldos. No hay nube ni recuperación de PIN por correo. El respaldo conserva todos los perfiles y debe guardarse de forma privada.

Desinstalar la app o borrar sus datos elimina el progreso local. Para cambiar de teléfono, exporta el JSON y restáuralo en la nueva instalación. La restauración reemplaza todos los perfiles locales después de una confirmación. Los JSON de v0.1 no se importan por el botón de restauración: el progreso existente se migra al actualizar sobre la app anterior, manteniendo intacta su clave de almacenamiento original.

## Corrección de las opciones

La causa del tamaño desigual era que la respuesta numérica podía ser un entero de JavaScript y las alternativas, objetos de fracción. Terminaban en componentes con tamaños distintos. Ahora las opciones numéricas se normalizan y usan un mismo componente según el formato del ejercicio. La fuente, peso y tamaño se calculan para el conjunto completo; nunca dependen de la clave correcta. En preguntas de fracciones, todas las opciones conservan numerador y denominador, incluso si este es 1.

El color de A, B, C y D depende únicamente de su posición. El estado seleccionado se aplica a cualquier opción que el alumno toque. La pregunta nueva reinicia la selección para no arrastrar una marca anterior.

## Qué se guarda

Se conservan hasta 20 perfiles y 20 000 intentos por perfil, junto con la práctica en curso, sus respuestas y las pistas solicitadas. Se puede cerrar, entrar al mismo perfil y continuar. Una respuesta ya enviada no se vuelve a calificar al recargar. La selección todavía no enviada o el texto que se estaba escribiendo no se conservan; el ejercicio sí.

En una sesión por tema, tres aciertos consecutivos sin ayuda aumentan la dificultad hasta el nivel 3. Los niveles también se pueden elegir manualmente. “Creo que ya lo conozco” es una declaración personal, no un resultado de evaluación. Las etapas de avance utilizan intentos de práctica, y distinguen las respuestas con opciones de las respuestas abiertas. La exploración inicial no otorga dominio.

El diagnóstico es una exploración orientativa de nueve rutas; no es una prueba oficial ni exhaustiva. El criterio de avance es una regla inicial del producto, pendiente de validación en aula. No interpreta automáticamente la causa de cada error ni implementa todavía repaso espaciado.

## Contenido y recursos visuales

- Números: conteo, cero, lectura, posiciones, descomposición, comparación, redondeo, romanos, múltiplos y divisores.
- Operaciones: suma y resta vertical, reagrupación, ceros intermedios, multiplicación y división, jerarquía y complementos.
- Fracciones y decimales: representación, equivalencias, comparación y operaciones.
- Vida diaria: precios por unidad, recetas, porcentajes, descuentos y proporción inversa con supuestos explícitos.
- Geometría y medidas: figuras, ángulos, perímetros, áreas, Pitágoras, unidades, reloj y volumen.
- Álgebra: signos, potencias, raíces exactas, igualdades, ecuaciones, sustitución, patrones y casos factorizados de producto cero.
- Datos y azar: gráficas de barras, media, mediana, moda, probabilidad, conteo y porcentajes de una encuesta.

La mascota cuenta con cuatro ilustraciones nuevas de cuerpo completo y fondo transparente: bienvenida, explicación, pensamiento y celebración. Se generaron a partir de la identidad aportada por el usuario. Cada archivo se muestra completo con `object-fit: contain`; no se recorta una hoja de poses. No son un rig ni un modelo 3D editable. Véase `docs/RECURSOS_VISUALES.md`. Las señales de respuesta y el ambiente sonoro se sintetizan localmente, sin archivos musicales externos. El ambiente es opcional y se detiene al ocultar o salir de la app.

Las 85 habilidades tienen guías ampliadas: 255 variantes en los tres niveles, entre 8 y 20 pasos y entre 221 y 601 palabras en los ejemplos fijos del catálogo. Las introducciones de una habilidad se comparten entre niveles; el procedimiento y las cantidades corresponden al nivel elegido. Sumas, restas, multiplicación y división comienzan con colecciones concretas. El resultado se comprueba y se invita a explicarlo con palabras propias.

Remotion presenta las etapas de cada ejemplo con reproducción manual, capítulos, pausa y reinicio. La duración de cada paso se ajusta a la longitud del texto. Se puede pausar o escuchar cada paso por separado. No es una colección de vídeos renderizados ni narrados. Los pasos escritos siempre están disponibles. La lectura en voz alta usa el motor de Android o el del navegador: requiere una voz en español compatible; el funcionamiento sin conexión de esa voz depende del dispositivo. La app no graba voz.

Las respuestas aceptan números, punto o coma decimal y fracciones equivalentes. En la actividad de simplificación se exige la fracción irreducible. No aceptan operaciones sin resolver ni separadores de miles. No se confunde una cadena vacía con cero. Los ejercicios son parametrizados y pueden repetirse cuando el conjunto de casos es pequeño.

## Arquitectura y requisitos

Aplicación híbrida: Activity Java con WebView y React incluido como recursos locales. No es Jetpack Compose ni una web alojada.

| Componente | Versión o decisión |
|---|---|
| React / React DOM | 19.2.0 |
| Vite | 6.4.1 |
| Remotion / Player | 4.0.534 |
| Lucide React | 1.72.0 |
| Android | minSdk 26; targetSdk 35; compileSdk 35 |
| Paquete | `studio.cavii.mathema` |
| Versión Android | versionCode 3; versionName 0.3.0 |
| Datos | `localStorage`, clave `cavii.mathema.v2`; migración desde v1 |
| PIN | PBKDF2 SHA-256 con sal; control de acceso local, no cifrado |
| Respaldos | JSON y selector de documentos Android |
| Red | Sin permiso INTERNET; recursos propios; navegación externa bloqueada |

Es recomendable mantener Android System WebView actualizado. La firma incluida es de prueba y se comparte con v0.1 y v0.2 para permitir actualizar. `preview.keystore` y sus credenciales públicas `android` no son una clave de producción o Google Play. Antes de una distribución comercial se requiere una firma de producción, revisión de licencias y requisitos vigentes de la tienda. La licencia de Remotion tiene sus propias condiciones; véase `third-party-licenses/`.

## Desarrollo y compilación

Requisitos: Node.js 20 o superior, npm, JDK 17 o superior, Android Platform 35 y Build Tools 35.0.0.

```bash
npm ci
npm test
npm run dev
```

Para generar los recursos incluidos en Android:

```bash
npm run build
```

Para compilar sin Gradle en Linux/macOS, se requieren también `zip` y `keytool`:

```bash
export MATHEMA_SDK=/ruta/al/Android/Sdk
bash scripts/build-apk.sh
```

La salida es `build/Mathema-0.3.0-preview.apk`. El APK entregado tiene los mismos bytes y un nombre más fácil de identificar. Si la carpeta de herramientas usa otro nombre, define `MATHEMA_BUILD_TOOLS` con su ruta completa. En un entorno Java sin `javac`, `MATHEMA_ECJ` puede apuntar a Eclipse ECJ 3.40.0 para compilar el código Java 8 compatible.

Para Android Studio, primero genera `dist`, abre `android` y usa AGP 8.9.1, Gradle 8.11.1 y JDK 17. No se incluye Gradle Wrapper. Esa ruta está preparada; el APK entregado se construyó con `scripts/build-apk.sh`.

Prueba de interfaz opcional, con Playwright y Chromium instalados en tu entorno:

```bash
npm run build
node qa/ui-smoke.cjs
node qa/choice-styles.cjs
```

`MATHEMA_CHROME` selecciona el ejecutable de Chromium. El script levanta y cierra su servidor local; no ejecutes otra compilación mientras sirve `dist`. `CODEX_PRIMARY_RUNTIME_NODE_MODULES` se usa solamente cuando el entorno proporciona Playwright allí. Las capturas locales son de QA, no recursos de la aplicación.

## Archivos para continuar

| Archivo | Responsabilidad |
|---|---|
| `src/catalog.js` | 85 habilidades, rutas y relación parcial con el temario |
| `src/boot.js` | Preparación real, precarga de imágenes y progreso por tarea |
| `src/choicePresentation.js` | Formato común de opciones, independiente de la respuesta correcta |
| `src/guides.js` | Significados, actividades concretas y secuencias pedagógicas |
| `src/learning.js` | Generadores, opciones, progresión y exploración inicial |
| `src/math.js` | Fracciones exactas y algoritmos paso a paso |
| `src/Visuals.jsx` | Columnas, fracciones, geometría, reloj y mascota |
| `src/LessonMotion.jsx` | Secuencia visual de pasos con Remotion |
| `src/profiles.js` | Perfiles, PIN, migración y respaldos |
| `src/sound.js` | Señales sonoras, ambiente y lectura |
| `src/App.jsx` | Pantallas y flujo de aprendizaje |
| `src/style.css` y `src/colorful.css` | Estructura, paleta ampliada y adaptación a teléfono/tablet |
| `android/app/src/main/java/studio/cavii/mathema/MainActivity.java` | Contenedor local, voz y documentos |
| `tests/learning.test.js` y `tests/presentation.test.js` | Cálculo, persistencia, opciones, carga y secuencias |
| `qa/ui-smoke.cjs` y `qa/choice-styles.cjs` | Recorridos de interfaz y regresión visual de respuestas |
| `docs/Mathema_Analisis_y_Temario_v0.2.md` | Análisis y matriz completa de 213 puntos |
| `docs/VALIDACION.md` | Evidencias y límites de las pruebas |

El proyecto conserva el compendio histórico como antecedente. No se afirma haber concluido con esta edición la revisión curricular histórica completa ni la implementación de todos sus contenidos.

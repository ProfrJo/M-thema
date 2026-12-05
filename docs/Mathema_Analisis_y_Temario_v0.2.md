# máthema · Diseño, alcance y temario de desarrollo

**CAVII Studio · Mtro. José Ortiz Calderón**  
Versión 0.2.0 · 14 de noviembre de 2026

Este documento reúne las decisiones de producto, la revisión de las referencias visuales y el mapa de los 213 puntos del temario proporcionado. Separa lo que ya funciona en la aplicación de lo que requiere desarrollo. Las edades o grados del documento original no bloquean el acceso a ninguna ruta.

## 1. Decisión: Android primero, pensado para un teléfono compartido

Sí: conviene priorizar Android en formato vertical, con funcionamiento sin conexión y sesiones cortas. Es una recomendación de producto a partir de los siguientes datos; no supone que cada niña o niño tenga un teléfono propio.

| Evidencia | Dato y población de referencia | Consecuencia para máthema |
|---|---|---|
| ENDUTIH 2025, publicada en junio de 2026 [S1] | 84.6 % de personas de 6 años y más usó celular; 38.1 % usó computadora, categoría que incluye tablet | Diseñar primero para celular; una tablet no debe ser requisito |
| ENDUTIH 2025 [S1] | 78.3 % de los hogares tenía internet | Incluir los contenidos en el instalador |
| ENDUTIH 2025 [S2] | Uso de internet: 88.9 % urbano y 75.2 % rural | Guardar cada respuesta y permitir pausas sin conexión |
| Statcounter, México, octubre de 2026 [S3–S4] | Android: 74.1 %; iOS: 25.89 % del tráfico móvil observado | Android es una primera plataforma razonable; conservar una base adaptable a otras |

Los porcentajes de INEGI describen uso y disponibilidad en poblaciones específicas, no propiedad individual de teléfonos entre estudiantes. Statcounter mide páginas vistas en su red, no un censo de dispositivos ni de personas. No se pueden multiplicar esos porcentajes para estimar cuántos alumnos usarán máthema.

La aplicación debe funcionar aunque el teléfono sea de una madre, padre o familiar; aunque haya hermanos que lo compartan; y aunque solo se pueda usar unos minutos. La edición 0.2 implementa perfiles locales, alias sin correo, pausa y recuperación de la práctica, respaldo manual y contenidos incluidos. No incorpora anuncios ni exige conexión para practicar.

La pantalla pequeña favorece una pregunta por vista, controles grandes y explicación por pasos. Los procedimientos extensos requieren desplazamiento vertical; no deben reducirse hasta volverse ilegibles. El cuaderno y los materiales concretos siguen siendo útiles: tocar una opción no permite observar todo el razonamiento escrito.

Para una distribución posterior conviene ofrecer también una versión web instalable o iOS. La base React facilita ese trabajo, pero esta entrega es un APK Android; no incluye todavía publicación en tiendas, sincronización entre dispositivos o una aplicación iOS.

## 2. Lo que se incorporó en 0.2

| Necesidad | Implementación disponible | Alcance y límite |
|---|---|---|
| Inicio reconocible | Pantalla de carga con máthema, CAVII Studio, autor y mascota | Breve y saltable; no simula descargas |
| Acceso de cada alumno | Hasta 20 perfiles en el teléfono; nombre o apodo y PIN opcional | El PIN separa perfiles; no es autenticación en línea ni cifra el historial |
| Primera evaluación | Exploración de 18 preguntas, dos por cada una de nueve rutas | Orientativa; no diagnostica por completo los 213 puntos |
| Reconocer saberes previos | Selección inicial de 14 temas y marcas en todo el catálogo | “Creo que ya lo conozco” no se cuenta como dominio demostrado |
| Mayor variedad | 85 habilidades practicables, cada una con tres niveles parametrizados | No son 213 unidades completas ni ejercicios infinitos |
| Opción múltiple | Entre dos y cuatro opciones, con posiciones aleatorias | Se eliminan opciones numéricamente equivalentes duplicadas |
| Respuesta propia | Entrada numérica en los temas compatibles | Comparaciones, nombres de figuras, reloj y otras categorías usan opciones |
| Complejidad gradual | Tres aciertos consecutivos sin ayuda suben un nivel en esa práctica | Regla inicial de producto; no una medición psicométrica validada |
| Operaciones claras | Columnas por valor posicional; suma, resta, multiplicación y división explicadas | Colores constantes y letras; el color nunca es la única pista |
| Fracciones | Numerador y denominador apilados, barra divisoria, tarjetas separadas y signos visibles | Para sumar y restar se construyen equivalencias antes de operar |
| Guía visual | Seis poses de la mascota proporcionada: bienvenida, saludo, lectura, explicación, pensamiento y celebración | Se reutiliza la hoja original mediante ventanas de visualización; no se ha creado un personaje 3D articulado |
| Movimiento | Reproductor Remotion con pasos, pausa, reinicio y capítulos en las lecciones | Secuenciación visual de los pasos; no 85 películas independientes con narración sincronizada |
| Sonidos | Señales suaves originales y ambiente sin letra, opcional | Apagados inicialmente; no se promete que la música mejore la atención de toda persona |
| Lectura en voz alta | Botones para pregunta y explicación; integración con voz de Android | Depende de las voces en español instaladas; no es una voz grabada de la mascota |
| Continuidad | Respuestas y ejercicio actual guardados; exportación y restauración JSON | Sin nube; un respaldo incluye todos los perfiles del equipo |

En el reconocimiento inicial de partes, la respuesta conserva el denominador visible en la barra: dos de cuatro partes se muestran como 2/4. En la actividad específica de simplificación, se exige la forma irreducible. En otros ejercicios numéricos se aceptan fracciones equivalentes.

Las opciones múltiples reducen el esfuerzo de escribir y permiten concentrarse en la pregunta. También permiten acertar por descarte o azar. Por ello el avance distingue respuestas con opciones, respuestas escritas y respuestas obtenidas con ayuda.

La diversidad actual proviene de cambiar números, cantidades, figuras y niveles dentro de plantillas revisadas. Algunos temas tienen pocos casos posibles y pueden repetirse; no se presenta un banco finito como “infinito”. El motor intenta evitar los ejercicios recientes de la sesión, sin prometer que nunca se repita un caso.

## 3. Una experiencia apropiada para niños

El recorrido principal es: elegir perfil, señalar saberes previos, explorar el punto de partida, escoger una ruta, observar un ejemplo, practicar seis ejercicios y revisar las explicaciones. Se puede guardar una pausa en la evaluación o la práctica. No hay cuenta regresiva, vidas que perder, clasificación pública ni penalización por equivocarse.

El diseño mantiene el azul de CAVII y añade colores por ruta, superficies claras, botones con relieve y una navegación inferior de cuatro destinos: Inicio, Explorar, Mi camino y Mi espacio. En un teléfono, la tarea ocupa una columna. La mascota acompaña el contenido sin tapar cifras ni convertir el error en una reprimenda.

Las consignas deben pedir una sola cosa y nombrar la unidad: “¿Cuánto se descuenta?” es distinto de “¿Cuánto se paga?”. Los problemas incluyen datos suficientes, supuestos cuando son necesarios y una comprobación. Los precios son cantidades didácticas en pesos, no cotizaciones reales. Los esquemas geométricos que no conservan las proporciones lo indican.

No se atribuye toda dificultad matemática a la lectura. En el contexto docente descrito, comprender instrucciones es una barrera importante; máthema la atiende con consignas breves, datos visibles, lectura opcional y pasos separados. También debe observarse si el problema está en conteo, valor posicional, hechos numéricos, significado de la operación o transferencia a otro contexto.

El modo oscuro conserva el área de trabajo matemático clara para mantener legibles los colores y signos. Hay una preferencia para reducir movimiento y la animación nunca se reproduce automáticamente. La accesibilidad para lectores de pantalla y las voces instaladas requieren pruebas adicionales en teléfonos físicos.

## 4. Convenciones matemáticas y ejemplos explícitos

### Valor posicional

| Columna | Abreviatura | Color del producto | Valor de una unidad en esa columna |
|---|---|---|---:|
| Unidades | U | Azul `#1565C0` | 1 |
| Decenas | D | Rojo `#B93448` | 10 |
| Centenas | C | Verde `#237640` | 100 |
| Unidades de millar | UM | Violeta `#7544BE` | 1 000 |
| Decenas de millar | DM | Ocre `#925D13` | 10 000 |
| Centenas de millar | CM | Azul verdoso `#267B84` | 100 000 |

Es una convención estable de máthema, no una norma oficial única para todas las escuelas de México. Los decimales añaden columnas rotuladas d y c, explicadas como décimos y centésimos; los puntos decimales quedan alineados.

### Suma: primero el acomodo, después la estrategia mental

Para **325 + 214**, las unidades 5 y 4 se colocan en la misma columna; también 2 y 1 en decenas, y 3 y 2 en centenas. Se obtiene 9 U, 3 D y 5 C: **539**. La comprobación es 539 − 214 = 325.

Para **27 + 15**, no basta decir “lleva uno”. Hay que explicar:

1. En unidades, 7 + 5 = 12 U.
2. 12 U son 1 D y 2 U. Se escribe 2 en U y se registra la nueva decena arriba de D.
3. En decenas, 2 D + 1 D + 1 D reagrupada = 4 D.
4. 4 D y 2 U forman 42. Comprobación: 42 − 15 = 27.

Después puede compararse con completar una decena: 27 + 3 + 12 = 30 + 12 = 42. Esa estrategia debe explicarse como otra descomposición de 15, no como un truco que cambia la operación.

### Resta atravesando ceros

Para **402 − 178**:

| Momento | C | D | U | Qué significa |
|---|---:|---:|---:|---|
| Inicio | 4 | 0 | 2 | 400 + 0 + 2 = 402 |
| Primer cambio | 3 | 10 | 2 | 300 + 100 + 2 = 402 |
| Segundo cambio | 3 | 9 | 12 | 300 + 90 + 12 = 402 |
| Cantidad que se resta | 1 | 7 | 8 | 178 |
| Diferencia | 2 | 2 | 4 | 224 |

Se cambia una centena por diez decenas y luego una decena por diez unidades. La cantidad inicial conserva su valor. Ahora 12 − 8 = 4; 9 − 7 = 2; 3 − 1 = 2. Se comprueba: **224 + 178 = 402**. La interfaz muestra los nuevos valores arriba y tacha las cifras que cambiaron.

### Multiplicación y división

Los productos parciales mantienen su valor posicional. En 24 × 13, el segundo producto representa **24 × 10 = 240**, no 24 sin desplazamiento. Se suman 72 y 240 para obtener 312. Cada reagrupamiento debe quedar asociado a la columna que lo recibe.

En la división se nombran dividendo, divisor, cociente y residuo. Para 35 ÷ 5: 5 cabe 7 veces; 7 × 5 = 35; 35 − 35 = 0. Para una división con sobrante, se comprueba siempre **dividendo = divisor × cociente + residuo**, con residuo menor que el divisor. La aplicación pregunta por el cociente o por el residuo de forma explícita.

### Fracciones: misma unidad, partes del mismo tamaño

Las láminas proporcionadas muestran operaciones correctas, pero sus flechas cruzadas comprimen pasos que un principiante necesita entender. Se toma su separación visual como referencia, no como sustituto de la explicación.

Para **1/2 + 1/3**, ambas fracciones se refieren a enteros del mismo tamaño. Un medio se divide en tres partes para obtener 3/6; un tercio se divide en dos para obtener 2/6. Entonces:

$$\frac{1}{2}=\frac{3}{6},\qquad \frac{1}{3}=\frac{2}{6}$$

$$\frac{3}{6}+\frac{2}{6}=\frac{5}{6}$$

Se suman cinco partes de tamaño un sexto. El denominador no se suma porque el tamaño de la parte se conserva. Las igualdades de conversión se muestran por separado, sin usar un punto de multiplicación como separador decorativo.

Multiplicar fracciones requiere explicar qué significa tomar una parte de otra parte. Dividir debe introducirse como cuántas veces cabe una cantidad en otra; el inverso multiplicativo es el procedimiento posterior. La versión actual explica el algoritmo y la comprobación, pero aún necesita más manipulativos de área y reparto para estos significados.

Las expresiones “agregar”, “quitar”, “más” o “menos” ayudan a conversar, pero no determinan por sí mismas la operación. Por ejemplo, saber que alguien tiene cinco más que otra persona puede requerir restar para averiguar la cantidad menor. La pregunta y la relación entre cantidades mandan.

## 5. Evaluación, avance y repaso

La exploración inicial presenta dos ejercicios por ruta. Si un tema se señaló como conocido y aparece en la exploración, empieza en su nivel 2; los demás empiezan en nivel 1. El orden es una selección fija de habilidades con cantidades variables, no un diagnóstico adaptativo exhaustivo. Se puede responder “No lo sé todavía”. La retroalimentación con las soluciones aparece al terminar, para no convertir preguntas posteriores en una copia del ejemplo inmediato.

La app conserva todas las respuestas enviadas hasta un máximo de 20 000 por perfil. Las etiquetas actuales son:

| Etapa | Evidencia usada |
|---|---|
| Creo que ya lo conozco | Declaración del usuario, sin puntos de dominio |
| Estoy practicando | Al menos un intento de práctica |
| Gano confianza | Cuatro aciertos sin ayuda entre los últimos ocho intentos |
| Lo resuelvo sin opciones | Cuatro respuestas abiertas correctas sin ayuda entre los últimos ocho intentos, en al menos dos sesiones |

La exploración inicial no eleva esas etiquetas. Los tres indicadores visuales son etapas, no porcentajes de cobertura. El avance actual se calcula por habilidad, no por cada subobjetivo o nivel de dificultad: es una limitación que debe resolverse antes de usarlo como informe de dominio. Dos sesiones pueden ocurrir el mismo día; esta versión no demuestra retención a largo plazo.

Tres aciertos consecutivos sin ayuda suben un nivel en la práctica de un tema. Pedir una pista o consultar la explicación se registra como apoyo; no produce una subida por aciertos autónomos. Se puede escoger un nivel manualmente y volver a una base sin que eso sea tratado como fracaso.

Para la siguiente etapa propongo un diagnóstico por prerrequisitos, pruebas de salida con respuestas abiertas, problemas de transferencia y repaso espaciado. Esas funciones deben calibrarse con estudiantes; no están implementadas como un sistema de adaptación estadística en 0.2.

## 6. Revisión del temario de 213 puntos

El documento aportado es una base de alcance muy útil, pero cada punto contiene con frecuencia varios aprendizajes. Un generador relacionado con un punto no lo cubre por completo. La app no debe reproducir las etiquetas de grado como barreras, ni presentar todo ese listado como una transcripción oficial de la SEP.

El Programa Sintético de Fase 6 consultado incluye, entre otros, ecuaciones, proporcionalidad, geometría y tratamiento de datos [S5]. La correspondencia curricular requiere revisar los contenidos y procesos de desarrollo de aprendizaje, no solo buscar nombres de temas. Esta edición no completa una auditoría exhaustiva de todos los planes de 1970 a 2026; conserva el compendio anterior como documento de trabajo.

Conviene reservar una ruta de ampliación para desarrollos avanzados como Ruffini, identidades trigonométricas, leyes de senos y cosenos o probabilidad condicional. No se afirma que todo ese detalle sea una exigencia universal de educación básica. La incorporación puede mantenerse porque máthema también atenderá a personas que quieran avanzar más.

Correcciones y condiciones que deben mantenerse al convertir el temario en lecciones:

- **Punto 80:** una fracción aparente puede representar cualquier entero cuando su numerador es múltiplo de su denominador, no solo la unidad. Por ejemplo, 6/3 = 2.
- **Punto 143:** en la regla a⁰ = 1 se exige a ≠ 0. Los exponentes negativos también requieren base no nula.
- **Puntos 190–191:** las reglas con raíces y exponentes fraccionarios necesitan indicar el dominio real y las condiciones de los índices. No aplicar leyes sin revisar esas condiciones.
- **Punto 209:** la fórmula de pendiente requiere x₂ ≠ x₁; el criterio m₁m₂ = −1 usa pendientes finitas. Las rectas verticales y horizontales se consideran aparte.
- En geometría, nombrar bases y alturas perpendiculares; en probabilidad de Laplace, justificar equiprobabilidad; en proporción inversa, especificar que la tarea y el ritmo se conservan.
- En divisiones, fracciones y ecuaciones, excluir denominadores cero; al simplificar, conservar la igualdad y las restricciones pertinentes.

## 7. Catálogo disponible y relación con el temario

La tabla siguiente inventaría las habilidades reales. “Tres niveles” significa que cambia el rango de cantidades o el tipo de caso; no implica tres grados escolares. Las plantillas se pueden ampliar sin duplicar pantallas.

| Ruta | Habilidades practicables | Número |
|---|---|---:|
| Números | Contar una colección; El cero también cuenta; Antes y después; Leer números; El valor de cada cifra; Descomponer números; Mayor, menor o igual; Redondear para estimar; Pares e impares; Números romanos; Múltiplos de un número; ¿Se puede dividir exactamente?; Primos y compuestos; Máximo común divisor; Mínimo común múltiplo | 15 |
| Operaciones | Sumar sin reagrupar; Sumar y reagrupar; Restar sin desagrupar; Restar y desagrupar; Restar cuando hay ceros; Grupos iguales; Tablas de multiplicar; Multiplicar por una cifra; Multiplicar por dos cifras; Repartir por igual; División paso a paso; ¿Qué pasa con lo que sobra?; Dividir entre dos cifras; ¿Qué operación va primero?; Completar 10, 100 y 1 000 | 15 |
| Fracciones | ¿Qué parte está coloreada?; Enteros y fracciones; Comparar fracciones; Fracciones equivalentes; Simplificar fracciones; Sumar fracciones; Restar fracciones; Multiplicar fracciones; Dividir fracciones | 9 |
| Decimales | Décimos y centésimos; Comparar decimales; De fracción a decimal; Sumar decimales; Restar decimales; Multiplicar decimales; Dividir decimales | 7 |
| Vida diaria | El precio de una unidad; Cambiar una receta; Calcular un descuento; ¿Cuánto voy a pagar?; Proporción inversa | 5 |
| Geometría | Reconocer figuras; Reconocer ángulos; Ángulos de un triángulo; El contorno: perímetro; Cubrir un rectángulo; El área de un triángulo; La vuelta a un círculo; El área de un círculo; El teorema de Pitágoras | 9 |
| Medidas | Centímetros, metros y más; Gramos y kilogramos; Mililitros y litros; ¿Cuánto tiempo pasó?; Leer las manecillas; Llenar un prisma; Cambiar unidades de área | 7 |
| Álgebra | Sumar números con signo; Multiplicar con signos; Potencias con sentido; Raíces cuadradas exactas; Los dos lados valen igual; Encontrar el valor de x; x en los dos lados; Sustituir y calcular; Descubrir un patrón; Una regla entre x e y; Dos soluciones posibles | 11 |
| Datos y azar | Leer una gráfica de barras; Encontrar el promedio; El dato que queda en medio; El dato que más se repite; ¿Qué tan probable es?; Contar combinaciones sencillas; De una encuesta a un porcentaje | 7 |

### Matriz de los 213 puntos

**Relacionado:** existe una habilidad funcional que trabaja una parte del punto. No certifica cobertura total; los títulos de la tercera columna precisan el contenido disponible. **Pendiente:** no hay un generador dedicado que pueda presentarse como desarrollo de ese punto en esta versión.

Se conservan los números y el texto aportados para poder cotejarlos. Las correcciones del apartado anterior prevalecen al escribir nuevas lecciones.

| Punto | Tema del documento aportado | Desarrollo en 0.2 |
|---:|---|---|
| 1 | Clasificación de objetos por atributos (color, forma, tamaño, grosor) y formación de colecciones. | Pendiente |
| 2 | Seriación por criterios de orden (tamaño, longitud, grosor) y patrones repetitivos simples. | Pendiente |
| 3 | Correspondencia uno a uno entre elementos de dos conjuntos y conservación de la cantidad. | Relacionado: N01 — Contar una colección |
| 4 | Conteo oral ascendente y descendente; enumeración (asignación de un número a cada objeto contado). | Relacionado: N01 — Contar una colección |
| 5 | Cardinalidad (comprensión de que el último número nombrado representa el total de la colección) y ordinalidad (1.º al 10.º). | Relacionado: N01 — Contar una colección |
| 6 | Subitización (reconocimiento visual inmediato de cantidades del 1 al 6 sin contar de uno en uno). | Pendiente |
| 7 | El número cero (0) como representación de la ausencia de cantidad y conjunto vacío. | Relacionado: N02 — El cero también cuenta |
| 8 | Lectura y escritura de números naturales del 1 al 9 con cifra y letra. | Relacionado: N04 — Leer números |
| 9 | Agrupamiento en base 10: formación de la decena como conjunto de 10 unidades. | Pendiente |
| 10 | Lectura y escritura de números del 10 al 30 con cifra y letra (regla ortográfica: escritura en una sola palabra, ej. *dieciséis, veintidós*). | Relacionado: N04 — Leer números |
| 11 | Lectura y escritura de números del 31 al 99 con cifra y letra (regla ortográfica: separación de decenas y unidades con la conjunción *"y"*, ej. *cuarenta y siete*). | Relacionado: N04 — Leer números |
| 12 | Valor posicional inicial: identificación de unidades (U) y decenas (D) en la tabla de posiciones. | Relacionado: N05 — El valor de cada cifra |
| 13 | Valor absoluto y valor relativo (posicional) de una cifra en números de dos dígitos. | Relacionado: N05 — El valor de cada cifra |
| 14 | Notación desarrollada aditiva en números de dos cifras ($47 = 40 + 7$) y por órdenes ($4\text{ D} + 7\text{ U}$). | Relacionado: N06 — Descomponer números |
| 15 | Descomposición aditiva flexible de números de hasta dos cifras ($10 = 6 + 4 = 7 + 3$; $35 = 20 + 15$). | Relacionado: O02 — Completar 10, 100 y 1 000 |
| 16 | Comparación de cantidades de dos cifras y uso de los signos mayor que ($>$), menor que ($<$) e igual a ($=$). | Relacionado: N07 — Mayor, menor o igual |
| 17 | Ubicación de números naturales en la recta numérica (intervalos de 1 en 1, de 2 en 2, de 5 en 5 y de 10 en 10). | Pendiente |
| 18 | Concepto de adición (juntar, agregar, avanzar) y sustracción (quitar, separar, retroceder, comparar diferencias). | Relacionado: B01 — Sumar sin reagrupar |
| 19 | Cálculo mental de complementos a 10 y sumas/restas de decenas exactas. | Relacionado: O02 — Completar 10, 100 y 1 000 |
| 20 | Algoritmo de la suma vertical sin transformación (sin llevar) con números de hasta dos cifras. | Relacionado: B01 — Sumar sin reagrupar |
| 21 | Algoritmo de la resta vertical sin transformación (sin desagrupar) con números de hasta dos cifras. | Relacionado: B03 — Restar sin desagrupar |
| 22 | Orientación espacial y lateralidad (izquierda, derecha, arriba, abajo, delante, detrás, dentro, fuera). | Pendiente |
| 23 | Líneas rectas, curvas, quebradas y mixtas; líneas abiertas y cerradas. | Pendiente |
| 24 | Identificación de figuras geométricas planas básicas (círculo, triángulo, cuadrado, rectángulo) por número de lados y vértices. | Relacionado: J01 — Reconocer figuras |
| 25 | Identificación de cuerpos geométricos básicos (cubo, esfera, cilindro, cono) en objetos del entorno. | Pendiente |
| 26 | Medición directa de longitud, peso y capacidad mediante unidades no convencionales (palmos, pasos, vasos, balanza de platos). | Pendiente |
| 27 | Nociones temporales y uso básico del calendario (días de la semana, meses del año) y lectura del reloj en horas exactas y medias horas. | Relacionado: K05 — Leer las manecillas |
| 28 | Registro de datos en tablas de conteo (marcas) y lectura de pictogramas simples. | Relacionado: L01 — Leer una gráfica de barras |
| 29 | Formación de la centena como agrupación de 10 decenas o 100 unidades. | Pendiente |
| 30 | Lectura y escritura de números naturales del 100 al 999 con cifra y letra (reglas ortográficas: *ciento*, *doscientos*, *trescientos*, *quinientos*, *setecientos*, *novecientos*). | Relacionado: N04 — Leer números |
| 31 | Valor posicional hasta el tercer orden: unidades (U), decenas (D) y centenas (C). | Relacionado: N05 — El valor de cada cifra |
| 32 | Notación desarrollada aditiva ($583 = 500 + 80 + 3$), por órdenes ($5\text{ C} + 8\text{ D} + 3\text{ U}$) y descomposición flexible ($583 = 400 + 180 + 3$). | Relacionado: N06 — Descomponer números |
| 33 | Antecesor, sucesor y series numéricas ascendentes y descendentes de tres cifras. | Relacionado: N03 — Antes y después |
| 34 | Números pares e impares: identificación por cifra terminal y agrupación en parejas. | Relacionado: N09 — Pares e impares |
| 35 | Algoritmo de la suma vertical con transformación (llevando de unidades a decenas y de decenas a centenas). | Relacionado: B08 — Sumar y reagrupar |
| 36 | Algoritmo de la resta vertical con transformación (desagrupando decenas en unidades y centenas en decenas). | Relacionado: B09 — Restar y desagrupar |
| 37 | Algoritmo de la resta con cero intermedio en el minuendo (ej. $403 - 158$). | Relacionado: B10 — Restar cuando hay ceros |
| 38 | Relación inversa entre adición y sustracción para comprobación de operaciones y búsqueda de términos faltantes. | Relacionado: I02 — Los dos lados valen igual |
| 39 | Introducción a la multiplicación como suma iterada de sumandos iguales y mediante arreglos rectangulares (filas por columnas). | Relacionado: C01 — Grupos iguales |
| 40 | Construcción y dominio de las tablas de multiplicar básicas (tablas del 2, 3, 4, 5 y 10). | Relacionado: C02 — Tablas de multiplicar |
| 41 | Introducción a la división como reparto equitativo y como agrupamiento (cuántas veces cabe una cantidad en otra). | Relacionado: D01 — Repartir por igual |
| 42 | Noción intuitiva de mitad, tercio y cuarto mediante doblez y partición de figuras y colecciones. | Relacionado: E01 — ¿Qué parte está coloreada? |
| 43 | Identificación y trazo de rectas paralelas, perpendiculares y oblicuas (secantes). | Pendiente |
| 44 | Clasificación de polígonos básicos por número de lados (triángulos, cuadriláteros, pentágonos, hexágonos). | Relacionado: J01 — Reconocer figuras |
| 45 | Características de cuerpos geométricos: número de caras planas o curvas, aristas y vértices. | Pendiente |
| 46 | Introducción a las unidades estándar de longitud (centímetro y metro), masa (gramo y kilogramo) y capacidad (litro). | Relacionado: K01 — Centímetros, metros y más; K02 — Gramos y kilogramos; K03 — Mililitros y litros |
| 47 | Lectura del reloj analógico y digital en horas, medias horas y cuartos de hora. | Relacionado: K05 — Leer las manecillas |
| 48 | Elaboración e interpretación de gráficas de barras sencillas con escala unitaria. | Relacionado: L01 — Leer una gráfica de barras |
| 49 | Clase de los millares: unidad de millar (UM), decena de millar (DM) y centena de millar (CM). | Relacionado: N05 — El valor de cada cifra |
| 50 | Lectura, escritura y separación en clases (unidades simples y millares) de números naturales hasta 999,999. | Relacionado: N04 — Leer números |
| 51 | Notación desarrollada aditiva ($46,209 = 40,000 + 6,000 + 200 + 9$) y notación desarrollada multiplicativa ($4 \times 10,000 + 6 \times 1,000 + 2 \times 100 + 9 \times 1$). | Relacionado: N06 — Descomponer números |
| 52 | Redondeo de números naturales a la decena, centena o millar más cercano para estimación de resultados. | Relacionado: N08 — Redondear para estimar |
| 53 | Sistema de numeración romano: símbolos fundamentales ($I, V, X, L, C, D, M$) y reglas de adición, sustracción y repetición. | Relacionado: N10 — Números romanos |
| 54 | Dominio completo de las tablas de multiplicar del 1 al 10 y propiedad conmutativa de la multiplicación. | Relacionado: C02 — Tablas de multiplicar |
| 55 | Propiedades asociativa y distributiva de la multiplicación aplicadas al cálculo mental. | Pendiente |
| 56 | Multiplicación abreviada por 10, 100 y 1,000 (desplazamiento de órdenes posicionales). | Pendiente |
| 57 | Algoritmo de la multiplicación por un factor de una cifra (sin llevar y llevando). | Relacionado: C07 — Multiplicar por una cifra |
| 58 | Algoritmo de la multiplicación por factores de dos cifras (productos parciales y alineación posicional). | Relacionado: C09 — Multiplicar por dos cifras |
| 59 | Algoritmo alternativo de multiplicación por descomposición (método de área) y multiplicación en celosía (método hindú). | Pendiente |
| 60 | Términos de la división (dividendo, divisor, cociente y residuo) y relación entre multiplicación y división. | Relacionado: D05 — División paso a paso |
| 61 | Algoritmo de la división larga con divisor de una cifra (divisiones exactas e inexactas). | Relacionado: D05 — División paso a paso; D07 — ¿Qué pasa con lo que sobra? |
| 62 | Concepto de fracción como parte de un todo continuo y de un conjunto discreto; términos (numerador y denominador). | Relacionado: E01 — ¿Qué parte está coloreada? |
| 63 | Lectura y escritura de fracciones comunes (medios, tercios, cuartos, quintos, sextos, octavos, décimos). | Relacionado: E01 — ¿Qué parte está coloreada? |
| 64 | Representación de fracciones propias en la recta numérica entre 0 y 1. | Pendiente |
| 65 | Algoritmo de suma y resta de fracciones homogéneas (con igual denominador). | Relacionado: E09 — Sumar fracciones; E10 — Restar fracciones |
| 66 | Punto, recta, semirrecta y segmento de recta. | Pendiente |
| 67 | Concepto de ángulo como abertura entre dos semirrectas; identificación de ángulos agudos, rectos y obtusos. | Relacionado: J02 — Reconocer ángulos |
| 68 | Simetría axial: identificación y trazo de ejes de simetría en figuras planas. | Pendiente |
| 69 | Múltiplos y submúltiplos básicos de longitud ($\text{mm, cm, dm, m, km}$), masa ($\text{g, kg}$) y capacidad ($\text{ml, l}$). | Relacionado: K01 — Centímetros, metros y más; K02 — Gramos y kilogramos; K03 — Mililitros y litros |
| 70 | Concepto de perímetro como suma de las longitudes de los lados de un polígono. | Relacionado: J04 — El contorno: perímetro |
| 71 | Concepto de área mediante recubrimiento de superficies con unidades cuadradas ($\text{cm}^2, \text{m}^2$). | Relacionado: J05 — Cubrir un rectángulo |
| 72 | Lectura del reloj al minuto exacto y cálculo de intervalos de tiempo transcurrido. | Relacionado: K04 — ¿Cuánto tiempo pasó?; K05 — Leer las manecillas |
| 73 | Tablas de doble entrada y gráficas de barras con escalas de 2, 5 y 10. | Relacionado: L01 — Leer una gráfica de barras |
| 74 | Clase de los millones: unidad de millón (UMi), decena de millón (DMi) y centena de millón (CMi). | Relacionado: N05 — El valor de cada cifra |
| 75 | Lectura, escritura, comparación y notación desarrollada de números naturales hasta 999,999,999. | Relacionado: N07 — Mayor, menor o igual |
| 76 | Algoritmo de la multiplicación por factores de tres cifras y con ceros intermedios en el multiplicador. | Pendiente |
| 77 | Algoritmo de la división larga con divisor de dos cifras (estimación y ajuste del cociente). | Relacionado: D09 — Dividir entre dos cifras |
| 78 | Algoritmo de comprobación de la división mediante la identidad fundamental ($D = d \cdot c + r$, con $0 \le r < d$). | Relacionado: D07 — ¿Qué pasa con lo que sobra? |
| 79 | Jerarquía elemental de operaciones con números naturales (uso de paréntesis, multiplicación/división antes que suma/resta). | Relacionado: O01 — ¿Qué operación va primero? |
| 80 | Clasificación de fracciones: propias, impropias, aparentes (iguales a la unidad) y números mixtos. | Relacionado: E03 — Enteros y fracciones |
| 81 | Algoritmo de conversión de fracción impropia a número mixto y de número mixto a fracción impropia. | Relacionado: E03 — Enteros y fracciones |
| 82 | Algoritmo de obtención de fracciones equivalentes por amplificación y por simplificación. | Relacionado: E07 — Fracciones equivalentes; E08 — Simplificar fracciones |
| 83 | Algoritmo de comparación de fracciones con distinto denominador mediante productos cruzados y denominador común. | Relacionado: E06 — Comparar fracciones |
| 84 | Algoritmo de suma y resta de fracciones con denominadores múltiplos entre sí (ej. medios y cuartos, tercios y sextos). | Relacionado: E09 — Sumar fracciones; E10 — Restar fracciones |
| 85 | Introducción a los números decimales: décimos, centésimos y milésimos a partir de fracciones decimales ($\frac{1}{10}, \frac{1}{100}, \frac{1}{1000}$). | Relacionado: F01 — Décimos y centésimos |
| 86 | Lectura, escritura, comparación en la recta numérica y notación desarrollada de números decimales hasta milésimos. | Relacionado: F01 — Décimos y centésimos; F03 — Comparar decimales |
| 87 | Algoritmo de suma y resta de números decimales (alineación vertical del punto decimal y relleno con ceros). | Relacionado: F05 — Sumar decimales; F06 — Restar decimales |
| 88 | Medición y trazo de ángulos con transportador en grados sexagesimales ($^\circ$). | Pendiente |
| 89 | Clasificación completa de ángulos por su medida: nulo ($0^\circ$), agudo ($<90^\circ$), recto ($90^\circ$), obtuso ($>90^\circ$), llano ($180^\circ$), entrante ($>180^\circ$) y perigonal ($360^\circ$). | Relacionado: J02 — Reconocer ángulos |
| 90 | Clasificación de triángulos según la longitud de sus lados (equilátero, isósceles, escaleno) y según sus ángulos (acutángulo, rectángulo, obtusángulo). | Pendiente |
| 91 | Clasificación de cuadriláteros: paralelogramos (cuadrado, rectángulo, rombo, romboide), trapecios y trapezoides. | Pendiente |
| 92 | Deducción y cálculo de perímetro y área del cuadrado ($A = l^2$) y del rectángulo ($A = b \cdot h$). | Relacionado: J04 — El contorno: perímetro; J05 — Cubrir un rectángulo |
| 93 | Desarrollos planos de cubos y prismas rectos; identificación de caras paralelas y perpendiculares. | Pendiente |
| 94 | Conversiones entre unidades del Sistema Internacional de longitud, masa y capacidad mediante multiplicación y división por potencias de 10. | Relacionado: K01 — Centímetros, metros y más; K02 — Gramos y kilogramos; K03 — Mililitros y litros |
| 95 | Moda (dato de mayor frecuencia) y lectura de gráficas de barras horizontales y verticales. | Relacionado: L04 — El dato que más se repite |
| 96 | Período de los billones en escala larga internacional: unidad, decena y centena de billón ($10^{12}$ a $10^{14}$). | Pendiente |
| 97 | Órdenes decimales hasta los millonésimos: décimos, centésimos, milésimos, diezmilésimos, cienmilésimos y millonésimos. | Pendiente |
| 98 | Notación desarrollada polinómica con potencias de 10 para números enteros y decimales. | Pendiente |
| 99 | Sistema de numeración romano avanzado (uso de la barra superior para multiplicar por 1,000) y noción de sistema binario (base 2). | Pendiente |
| 100 | Múltiplos y divisores de un número natural; propiedad de divisibilidad. | Relacionado: N11 — Múltiplos de un número |
| 101 | Criterios de divisibilidad entre 2, 3, 4, 5, 6, 9 y 10. | Relacionado: N12 — ¿Se puede dividir exactamente? |
| 102 | Números primos y números compuestos; algoritmo de la Criba de Eratóstenes. | Relacionado: N13 — Primos y compuestos |
| 103 | Algoritmo de descomposición en factores primos (árbol de factores y divisiones sucesivas). | Pendiente |
| 104 | Algoritmo del Mínimo Común Múltiplo (MCM) por descomposición simultánea en factores primos. | Relacionado: N15 — Mínimo común múltiplo |
| 105 | Algoritmo del Máximo Común Divisor (MCD) por factorización prima y reducción de fracciones a su mínima expresión. | Relacionado: N14 — Máximo común divisor; E08 — Simplificar fracciones |
| 106 | Algoritmo de suma y resta de fracciones heterogéneas (distinto denominador) mediante el MCM de los denominadores. | Relacionado: E09 — Sumar fracciones; E10 — Restar fracciones |
| 107 | Algoritmo de multiplicación de fracciones propias, impropias y números mixtos. | Relacionado: E11 — Multiplicar fracciones |
| 108 | Algoritmo de división de fracciones mediante inverso multiplicativo y productos cruzados. | Relacionado: E12 — Dividir fracciones |
| 109 | Algoritmo de multiplicación de números decimales (multiplicación como enteros y conteo de cifras decimales en los factores). | Relacionado: F07 — Multiplicar decimales |
| 110 | Algoritmo de división con números decimales: decimal entre entero, entero entre decimal y decimal entre decimal (recorrido del punto decimal). | Relacionado: F08 — Dividir decimales |
| 111 | Algoritmo de conversión de fracción común a número decimal (división) y de decimal exacto a fracción irreducible. | Relacionado: F04 — De fracción a decimal |
| 112 | Razones y proporciones: concepto de razón ($a:b$), términos de una proporción (extremos y medios) y propiedad fundamental ($ad = bc$). | Relacionado: G02 — El precio de una unidad; G05 — Cambiar una receta |
| 113 | Algoritmo de la regla de tres simple directa y cálculo de valor unitario. | Relacionado: G02 — El precio de una unidad; G05 — Cambiar una receta |
| 114 | Porcentajes: equivalencia entre porcentaje, fracción decimal y número decimal; cálculo de porcentajes básicos ($10\%, 20\%, 25\%, 50\%, 75\%$). | Relacionado: G08 — Calcular un descuento; G09 — ¿Cuánto voy a pagar? |
| 115 | Deducción y cálculo del área de triángulos ($A = \frac{b \cdot h}{2}$), romboides ($A = b \cdot h$), rombos ($A = \frac{D \cdot d}{2}$) y trapecios ($A = \frac{(B + b) \cdot h}{2}$). | Relacionado: J06 — El área de un triángulo |
| 116 | Elementos de la circunferencia y el círculo (centro, radio, diámetro, cuerda, arco, secante, tangente) y significado de $\pi$. | Relacionado: J07 — La vuelta a un círculo |
| 117 | Cálculo de la longitud de la circunferencia ($C = \pi d = 2\pi r$). | Relacionado: J07 — La vuelta a un círculo |
| 118 | Primer cuadrante del plano cartesiano: ubicación y lectura de pares ordenados $(x, y)$. | Pendiente |
| 119 | Unidades agrarias y de superficie ($\text{mm}^2, \text{cm}^2, \text{dm}^2, \text{m}^2, \text{dam}^2/\text{área}, \text{hm}^2/\text{hectárea}, \text{km}^2$); factor de conversión de 100. | Relacionado: K07 — Cambiar unidades de área |
| 120 | Media aritmética (promedio), mediana y moda de un conjunto de datos no agrupados; construcción de gráficas lineales. | Relacionado: L02 — Encontrar el promedio; L03 — El dato que queda en medio; L04 — El dato que más se repite |
| 121 | Algoritmo de Euclides (divisiones sucesivas) para el cálculo eficiente del Máximo Común Divisor (MCD). | Pendiente |
| 122 | Clasificación de expresiones decimales (exactos, periódicos puros y periódicos mixtos) y algoritmo de obtención de la fracción generatriz. | Pendiente |
| 123 | Jerarquía completa de operaciones combinadas con fracciones, decimales y signos de agrupación (paréntesis, corchetes y llaves). | Relacionado: O01 — ¿Qué operación va primero? |
| 124 | Algoritmo de la regla de tres simple inversa y diferenciación entre variación proporcional directa e inversa. | Relacionado: G10 — Proporción inversa |
| 125 | Regla de tres compuesta y reparto proporcional directo e inverso. | Pendiente |
| 126 | Cálculo general de porcentajes, IVA, descuentos sucesivos, aumentos e interés simple ($I = C \cdot r \cdot t$). | Relacionado: G08 — Calcular un descuento; G09 — ¿Cuánto voy a pagar? |
| 127 | Introducción a los números enteros con signo ($\mathbb{Z}$): contextos reales (temperatura, altitud, saldos), orden en la recta numérica completa, valor absoluto ($\vert a\vert $) y número simétrico (opuesto). | Relacionado: H01 — Sumar números con signo |
| 128 | Algoritmo de suma y resta de números enteros con signo. | Relacionado: H01 — Sumar números con signo |
| 129 | Potenciación básica: cuadrados y cubos perfectos; lectura y cálculo de potencias con base natural y exponente natural. | Relacionado: H03 — Potencias con sentido |
| 130 | Sucesiones numéricas con progresión aritmética y geométrica simple; identificación de la regla de formación. | Relacionado: I11 — Descubrir un patrón |
| 131 | Pre-álgebra: uso de literales como incógnitas en igualdades aditivas y multiplicativas simples (ej. $2x + 5 = 17$) y sustitución en fórmulas geométricas. | Relacionado: I02 — Los dos lados valen igual; I06 — Encontrar el valor de x |
| 132 | Ángulos complementarios (suman $90^\circ$), suplementarios (suman $180^\circ$), adyacentes y opuestos por el vértice. | Pendiente |
| 133 | Suma de ángulos interiores de triángulos ($180^\circ$) y cuadriláteros ($360^\circ$). | Relacionado: J03 — Ángulos de un triángulo |
| 134 | Polígonos regulares: cálculo de perímetro, apotema y área ($A = \frac{P \cdot a}{2}$). | Pendiente |
| 135 | Cálculo del área del círculo ($A = \pi r^2$) y áreas de figuras compuestas y regiones sombreadas. | Relacionado: J08 — El área de un círculo |
| 136 | Cuerpos geométricos 3D: clasificación de poliedros (prismas y pirámides) y cuerpos redondos (cilindro, cono, esfera). | Pendiente |
| 137 | Volumen de cubos ($V = l^3$) y prismas rectos ($V = A_{\text{base}} \cdot h$); relación entre volumen y capacidad ($1\text{ dm}^3 = 1\text{ litro}$, $1\text{ cm}^3 = 1\text{ ml}$). | Relacionado: K06 — Llenar un prisma |
| 138 | Transformaciones isométricas en el plano: traslación, rotación y reflexión (simetría). | Pendiente |
| 139 | Sistema sexagesimal (base 60): conversión y suma/resta de medidas de tiempo (horas, minutos, segundos) y ángulos (grados, minutos, segundos). | Relacionado: K04 — ¿Cuánto tiempo pasó? |
| 140 | Tablas de frecuencia absoluta y relativa, gráficas circulares (cálculo de ángulos sectoriales) y probabilidad teórica simple mediante la Regla de Laplace ($P(A) = \frac{\text{casos favorables}}{\text{casos posibles}}$). | Relacionado: M01 — ¿Qué tan probable es?; M03 — De una encuesta a un porcentaje |
| 141 | Conjuntos numéricos: Naturales ($\mathbb{N}$), Enteros ($\mathbb{Z}$), Racionales ($\mathbb{Q}$), Irracionales ($\mathbb{I}$) y Reales ($\mathbb{R}$); propiedad de densidad de los racionales. | Pendiente |
| 142 | Algoritmos de multiplicación y división de números con signo (leyes de los signos) aplicados a enteros, fracciones y decimales. | Relacionado: H02 — Multiplicar con signos |
| 143 | Leyes de los exponentes para exponentes enteros positivos, cero ($a^0 = 1$) y negativos ($a^{-n} = \frac{1}{a^n}$). | Relacionado: H03 — Potencias con sentido |
| 144 | Notación científica: escritura de cantidades muy grandes y muy pequeñas, y algoritmos de multiplicación y división en notación científica. | Pendiente |
| 145 | Radicación: raíz cuadrada y raíz cúbica exacta, estimación por aproximación y algoritmo tradicional manual de extracción de raíz cuadrada. | Relacionado: H04 — Raíces cuadradas exactas |
| 146 | Lenguaje algebraico: traducción entre enunciados verbales y expresiones simbólicas; concepto de variable, constante e incógnita. | Pendiente |
| 147 | Estructura de un término algebraico (signo, coeficiente, parte literal y exponentes), grado absoluto y relativo, y clasificación de expresiones (monomio, binomio, trinomio, polinomio). | Pendiente |
| 148 | Evaluación numérica de expresiones algebraicas. | Relacionado: I10 — Sustituir y calcular |
| 149 | Algoritmo de reducción de términos semejantes y eliminación de signos de agrupación anidados. | Pendiente |
| 150 | Algoritmo de suma y resta de polinomios. | Pendiente |
| 151 | Algoritmo de multiplicación de monomios y de monomio por polinomio (propiedad distributiva). | Pendiente |
| 152 | Ecuaciones de primer grado con una incógnita: propiedades de la igualdad y algoritmo de resolución para ecuaciones de las formas $x + a = b$, $ax = b$ y $ax + b = c$. | Relacionado: I06 — Encontrar el valor de x |
| 153 | Algoritmo de resolución de ecuaciones lineales con incógnita en ambos miembros ($ax + b = cx + d$) y con signos de agrupación. | Relacionado: I08 — x en los dos lados |
| 154 | Despeje de variables en fórmulas geométricas y físicas. | Pendiente |
| 155 | Sucesiones aritméticas: deducción de la regla general ($a_n = a_1 + (n-1)d$) y suma de los primeros $n$ términos. | Relacionado: I11 — Descubrir un patrón |
| 156 | Relaciones angulares entre dos rectas paralelas cortadas por una secante (ángulos correspondientes, alternos internos, alternos externos y colaterales). | Pendiente |
| 157 | Propiedades de los triángulos: desigualdad triangular y teorema del ángulo exterior. | Pendiente |
| 158 | Rectas y puntos notables del triángulo: altura/ortocentro, mediana/baricentro, mediatriz/circuncentro y bisectriz/incentro. | Pendiente |
| 159 | Criterios de congruencia de triángulos (LLL, LAL, ALA) y aplicaciones en demostraciones geométricas básicas. | Pendiente |
| 160 | Cálculo de área lateral, área total y volumen de cilindros ($V = \pi r^2 h$) y pirámides ($V = \frac{1}{3} A_{\text{base}} \cdot h$). | Pendiente |
| 161 | Plano cartesiano en los cuatro cuadrantes: localización de coordenadas positivas y negativas. | Pendiente |
| 162 | Función lineal y de proporcionalidad directa ($y = kx$ y $y = mx + b$): tabulación, pendiente ($m$), ordenada al origen ($b$) y graficación. | Relacionado: I12 — Una regla entre x e y |
| 163 | Estadística descriptiva: construcción de histogramas, polígonos de frecuencia, rango y desviación media. | Pendiente |
| 164 | Experimentos aleatorios, espacio muestral, diagramas de árbol y principio multiplicativo de conteo. | Relacionado: M02 — Contar combinaciones sencillas |
| 165 | Algoritmo de multiplicación de polinomio por polinomio. | Pendiente |
| 166 | Algoritmo de división de monomio entre monomio y de polinomio entre monomio. | Pendiente |
| 167 | Algoritmo de la división larga de polinomios y división sintética (Regla de Ruffini). | Pendiente |
| 168 | Productos notables (por inspección y representación geométrica): binomio al cuadrado $(a \pm b)^2$. | Pendiente |
| 169 | Productos notables: binomios conjugados $(a + b)(a - b)$ y binomios con término común $(x + a)(x + b)$. | Pendiente |
| 170 | Productos notables: binomio al cubo $(a \pm b)^3$ y cuadrado de un trinomio $(a + b + c)^2$. | Pendiente |
| 171 | Algoritmos de factorización: factor común monomio, factor común polinomio y factorización por agrupación de términos. | Pendiente |
| 172 | Algoritmo de factorización de diferencia de cuadrados ($a^2 - b^2$) y trinomio cuadrado perfecto ($a^2 \pm 2ab + b^2$). | Pendiente |
| 173 | Algoritmo de factorización de trinomios cuadráticos de la forma $x^2 + bx + c$ y de la forma $ax^2 + bx + c$ (método de aspa / agrupación). | Pendiente |
| 174 | Algoritmo de factorización de suma y diferencia de cubos ($a^3 \pm b^3$). | Pendiente |
| 175 | Simplificación de fracciones algebraicas racionales mediante factorización. | Pendiente |
| 176 | Algoritmo de resolución de ecuaciones lineales con coeficientes fraccionarios (eliminación de denominadores con MCM). | Pendiente |
| 177 | Inecuaciones lineales de primer grado con una incógnita: propiedades de las desigualdades, notación de intervalos y representación gráfica. | Pendiente |
| 178 | Sistemas de ecuaciones lineales $2 \times 2$: clasificación (compatible determinado, compatible indeterminado e incompatible). | Pendiente |
| 179 | Algoritmo de resolución de sistemas $2 \times 2$ por el método gráfico. | Pendiente |
| 180 | Algoritmo de resolución de sistemas $2 \times 2$ por el método de sustitución. | Pendiente |
| 181 | Algoritmo de resolución de sistemas $2 \times 2$ por el método de igualación. | Pendiente |
| 182 | Algoritmo de resolución de sistemas $2 \times 2$ por el método de reducción (suma y resta) y noción de determinantes (Regla de Cramer). | Pendiente |
| 183 | Función de proporcionalidad inversa ($y = \frac{k}{x}$): tablas, asíntotas y trazo de la hipérbola. | Pendiente |
| 184 | Polígonos convexos y cóncavos: cálculo de diagonales desde un vértice ($d = n - 3$), diagonales totales ($D = \frac{n(n-3)}{2}$), suma de ángulos interiores ($180^\circ(n-2)$) y exteriores ($360^\circ$). | Pendiente |
| 185 | Ángulos en la circunferencia: ángulo central, inscrito, semiinscrito, interior y exterior; longitud de arco y área de sector y corona circular. | Pendiente |
| 186 | Semejanza de figuras y criterios de semejanza de triángulos (AA, LAL, LLL); homotecia directa e inversa. | Pendiente |
| 187 | Teorema de Tales (segmentos proporcionales entre paralelas) y aplicaciones en división de segmentos y cálculo de alturas inaccesibles. | Pendiente |
| 188 | Volumen y área superficial de conos ($V = \frac{1}{3}\pi r^2 h$) y esferas ($V = \frac{4}{3}\pi r^3$, $A = 4\pi r^2$). | Pendiente |
| 189 | Medidas de posición (cuartiles y percentiles) y probabilidad frecuencial vs. probabilidad teórica de eventos mutuamente excluyentes e independientes. | Pendiente |
| 190 | Leyes de los radicales: simplificación, extracción e introducción de factores en un radical, suma/resta de radicales semejantes y racionalización de denominadores. | Pendiente |
| 191 | Exponentes fraccionarios ($a^{m/n} = \sqrt[n]{a^m}$) y operaciones con potencias racionales. | Pendiente |
| 192 | Sucesiones cuadráticas: obtención del término general ($a_n = An^2 + Bn + C$) mediante el método de diferencias finitas. | Pendiente |
| 193 | Ecuaciones cuadráticas ($ax^2 + bx + c = 0$): clasificación y resolución de ecuaciones incompletas puras ($ax^2 + c = 0$) y mixtas ($ax^2 + bx = 0$). | Relacionado: I13 — Dos soluciones posibles |
| 194 | Algoritmo de resolución de ecuaciones cuadráticas completas por factorización (propiedad del producto cero). | Relacionado: I13 — Dos soluciones posibles |
| 195 | Algoritmo de completación del trinomio cuadrado perfecto para resolver ecuaciones cuadráticas. | Pendiente |
| 196 | Deducción y algoritmo de aplicación de la Fórmula General ($x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$). | Pendiente |
| 197 | Análisis del discriminante ($\Delta = b^2 - 4ac$) para determinar la naturaleza y número de soluciones reales, y propiedades de las raíces (relaciones de Vieta). | Pendiente |
| 198 | Función cuadrática ($f(x) = ax^2 + bx + c$): análisis de concavidad, coordenadas del vértice, eje de simetría, intersecciones con los ejes y graficación de parábolas. | Pendiente |
| 199 | Noción de función exponencial ($f(x) = a \cdot b^x$) y modelación de crecimiento y decaimiento exponencial. | Pendiente |
| 200 | Teorema de Pitágoras ($c^2 = a^2 + b^2$): demostración geométrica, cálculo de hipotenusa y catetos, ternas pitagóricas, recíproco del teorema y aplicaciones en diagonales de sólidos 3D. | Relacionado: J09 — El teorema de Pitágoras |
| 201 | Trigonometría del triángulo rectángulo: definición de las seis razones trigonométricas ($\sin\theta, \cos\theta, \tan\theta, \cot\theta, \sec\theta, \csc\theta$). | Pendiente |
| 202 | Valores exactos de las razones trigonométricas para ángulos notables ($30^\circ, 45^\circ$ y $60^\circ$) mediante triángulos especiales. | Pendiente |
| 203 | Algoritmo de resolución de triángulos rectángulos (cálculo de lados y ángulos desconocidos) y problemas de ángulos de elevación y depresión. | Pendiente |
| 204 | Medición angular en radianes y algoritmo de conversión entre grados sexagesimales y radianes ($\pi\text{ rad} = 180^\circ$). | Pendiente |
| 205 | Círculo trigonométrico unitario, ángulos de referencia y signos de las funciones trigonométricas en los cuatro cuadrantes. | Pendiente |
| 206 | Identidades trigonométricas fundamentales (recíprocas, por cociente y pitagóricas: $\sin^2\theta + \cos^2\theta = 1$). | Pendiente |
| 207 | Resolución de triángulos oblicuángulos mediante la Ley de Senos ($\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$) y la Ley de Cosenos ($c^2 = a^2 + b^2 - 2ab\cos C$). | Pendiente |
| 208 | Geometría Analítica en el plano: fórmula de distancia entre dos puntos $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$ y coordenadas del punto medio. | Pendiente |
| 209 | Pendiente de una recta entre dos puntos ($m = \frac{y_2 - y_1}{x_2 - x_1}$), ángulo de inclinación ($m = \tan\theta$), y criterios de paralelismo ($m_1 = m_2$) y perpendicularidad ($m_1 \cdot m_2 = -1$). | Pendiente |
| 210 | Ecuaciones de la recta: forma pendiente-ordenada al origen ($y = mx + b$), forma punto-pendiente ($y - y_1 = m(x - x_1)$) y forma general ($Ax + By + C = 0$). | Pendiente |
| 211 | Combinatoria básica: factorial de un número ($n!$), principio aditivo y multiplicativo, permutaciones ($P(n,r)$) y combinaciones simples ($C(n,r)$). | Pendiente |
| 212 | Medidas de dispersión completas (varianza $\sigma^2$ y desviación estándar $\sigma$) y probabilidad condicional básica. | Pendiente |
| 213 | Introducción a la lógica formal y teoría de conjuntos: proposiciones, conectivos lógicos ($\neg, \land, \lor, \rightarrow$), operaciones con conjuntos ($\cup, \cap, -, A^c$), diagramas de Venn y estructura de demostración deductiva (hipótesis, tesis y demostración). | Pendiente |

Hay **116 puntos relacionados** con alguna práctica y **97 sin generador dedicado**. Este conteo es una relación documental, **no un porcentaje de temario concluido**. Un solo punto puede incluir varios conceptos aún pendientes, y una habilidad puede relacionarse con varios puntos.

## 8. Orden propuesto para completar el contenido

| Prioridad | Ampliación | Evidencia mínima antes de integrarla |
|---|---|---|
| 1 | Clasificación, seriación, subitización, ordinales, recta numérica y agrupaciones manipulables | Comprender cantidad y posición con dibujos y objetos, además del numeral |
| 2 | Estrategias mentales, comparación y cambio en problemas, estimación, explicación de errores | Resolver un caso nuevo y explicar por qué se eligió la operación |
| 3 | Fracciones en recta y colección, modelo de área, división como medida; decimales periódicos | Conservar el mismo entero y conectar representaciones |
| 4 | Coordenadas, simetría, transformaciones, cuerpos, áreas compuestas y conversiones completas | Distinguir longitud, área, volumen y capacidad |
| 5 | Sistemas lineales, desigualdades, polinomios, factorización y cuadráticas completas | Mantener equivalencia y verificar soluciones |
| 6 | Gráficas, incertidumbre, frecuencias y estadística con problemas de contexto | Interpretar unidades, escala, población y pregunta |
| 7 | Trigonometría, geometría analítica y temas de ampliación | Prerrequisitos visibles y alcance curricular explícito |

Cada nueva habilidad necesita: propósito, prerrequisitos, al menos una representación inicial, ejemplo desarrollado, errores frecuentes, variantes controladas, respuesta verificable, distractores plausibles, ayuda graduada y prueba en teléfono. La cantidad de ejercicios debe crecer después de asegurar que el ejemplo enseña con claridad.

## 9. Validación y prueba en aula

La revisión automática cubre 51 000 ejercicios generados, unicidad de opciones, equivalencias numéricas y oráculos aritméticos independientes para los tipos incluidos en las pruebas. También comprueba reagrupamientos, división, progresión y perfiles. Es una verificación de software, no una validación pedagógica con niños.

La revisión de interfaz recorre las 255 combinaciones de habilidad y nivel, sus pasos, las rutas principales a 320, 390, 768 y 1440 píxeles, el diagnóstico, la conservación del progreso, los perfiles con PIN, el respaldo y Remotion. El informe técnico incluido en el código registra el resultado final y sus límites.

El APK se compila y verifica por firma. Esta entrega no ha sido ejecutada en un teléfono Android físico: falta comprobar el motor de voz, selector de archivos, teclado, ciclo de vida, lectores de pantalla y rendimiento en varios equipos reales. No se afirma compatibilidad probada con todos los modelos Android.

Para una primera prueba docente conviene observar, sin presionar por velocidad: si el alumno entiende qué se pide; si distingue posiciones y signos; si puede explicar el paso; si elige una pista de forma autónoma; y si resuelve un caso parecido después sin opciones. Registrar la confusión concreta sirve más que un total de aciertos aislado. No debe usarse esta edición para asignar una calificación escolar automática.

## Fuentes consultadas

- **[S1] INEGI.** ENDUTIH 2025, comunicado del 16 de junio de 2026: [Consultar fuente](https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2026/endutih/ENDUTIH_25.pdf)
- **[S2] INEGI.** ENDUTIH 2025, presentación de resultados: [Consultar fuente](https://www.inegi.org.mx/contenidos/programas/endutih/2025/doc/presentacion_endutih2025.pdf)
- **[S3] Statcounter Global Stats.** Sistemas operativos móviles, México, octubre de 2026: [Consultar fuente](https://gs.statcounter.com/os-market-share/mobile/mexico)
- **[S4] Statcounter.** Metodología basada en páginas vistas: [Consultar fuente](https://gs.statcounter.com/faq#methodology)
- **[S5] SEP.** Programa de Estudio para la Educación Secundaria, Programa Sintético de la Fase 6, edición 2024: [Consultar fuente](https://educacionbasica.sep.gob.mx/wp-content/uploads/2024/06/Programa_Sintetico_Fase_6.pdf)
- **Materiales del proyecto:** temario progresivo de 213 puntos, compendio maestro, láminas de operaciones/fracciones y hoja de personaje proporcionados por José Ortiz Calderón. Su presencia como referencia no convierte sus asignaciones de grado en normativa oficial.

Fecha de consulta: 14 de noviembre de 2026. Las decisiones de interfaz, progresión y prioridades son propuestas de diseño de máthema, diferenciadas de los datos estadísticos citados.

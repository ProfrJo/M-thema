# máthema 0.3.0 — correcciones y nueva presentación

**CAVII Studio · Mtro. José Ortiz Calderón**  
Edición del 14 de noviembre de 2026.

## Respuestas que no dan pistas por su diseño

Se corrigió la causa del tamaño desigual: algunos valores enteros y algunas fracciones pasaban por componentes distintos. Ahora todas las opciones de un ejercicio comparten tipo de representación, fuente, tamaño y peso. El formato no consulta cuál respuesta es correcta. Las opciones fraccionarias conservan el mismo acomodo vertical, incluso cuando una equivale a un entero. Al cambiar de pregunta se borra la selección anterior.

La regla se aplica tanto a la exploración inicial como a las prácticas. Elegir una opción la resalta; comprobarla es una acción posterior.

## Más color y una mascota completa

Se ampliaron los colores de las nueve rutas, tarjetas, navegación, bienvenida y espacios de avance. Se conservaron superficies claras en los ejercicios para distinguir números, signos y valor posicional.

Se incorporaron cuatro poses nuevas del dinosaurio: **saludando, explicando, pensando y celebrando**. Tienen fondo transparente y cuerpo completo. La mascota ocupa más espacio en bienvenida, inicio, lecciones y reacciones. Ya no depende de pequeños recortes de una hoja de personaje.

## Explicaciones desde la idea hasta el procedimiento

Las **85 habilidades y sus tres niveles** tienen una secuencia ampliada. Los ejemplos fijos del catálogo incluyen entre **8 y 20 pasos**, y entre **221 y 601 palabras** por lección.

1. Entender qué significa el tema.
2. Conocer sus signos y palabras.
3. Representarlo con objetos o dibujos.
4. Resolver el problema del nivel, con sus cantidades concretas.
5. Comprobar y explicarlo con palabras propias.

La suma empieza formando un grupo de dos objetos y otro de tres. Después los reúne y cuenta cada objeto una vez para llegar a cinco. Explica «más» e «igual a», y conecta esa experiencia con las columnas de unidades, decenas y centenas. La resta, la multiplicación y la división también comienzan con actividades concretas.

**Entender la idea** abre el recorrido completo. **Ir al ejemplo del nivel** permite repasar directamente el procedimiento. Después de responder una práctica, **Aprenderlo desde el principio** abre la explicación del mismo ejercicio y permite regresar sin perder lo registrado.

Remotion mantiene capítulos, pausa y reinicio. La duración del paso depende de la longitud de su explicación. La lectura en voz alta conserva el motor disponible en Android; su voz y funcionamiento sin conexión dependen del teléfono.

## Pantalla inicial con carga real

Muestra el logotipo y nombre de máthema, **CAVII Studio**, **Mtro. José Ortiz Calderón**, la mascota y una barra de progreso.

La barra cuenta ocho preparativos que realmente concluyen: módulo de pantallas, lectura del progreso, catálogo, logotipo y cuatro imágenes. No avanza por un temporizador ni pretende medir bytes. Si falta un recurso, no declara 100 % y permite reintentar. **Entrar a máthema** se habilita al terminar; así la identidad permanece visible hasta que el usuario decide continuar.

## Actualizar

Instala `Mathema-0.3.0-Android.apk` encima de la versión anterior entregada en este proyecto. Se conserva el identificador de la aplicación, la firma de prueba y el formato de los perfiles de v0.2. Exporta un respaldo desde **Mi espacio** antes de actualizar. No desinstales si quieres conservar los datos locales.

Android mínimo: **8.0**. Se conserva el funcionamiento sin conexión, los perfiles locales y las prácticas aleatorias. Esta actualización mejora las 85 habilidades existentes; el mapa de 213 puntos continúa como plan de ampliación, no como contenido completamente implementado.

Los detalles de las pruebas y sus límites están en `docs/VALIDACION.md` dentro del código fuente. La comprobación automatizada no sustituye una revisión pedagógica con alumnos ni una prueba en un teléfono Android físico.

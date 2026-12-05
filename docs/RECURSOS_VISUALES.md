# Mascota e identidad visual — máthema 0.3

Autor del proyecto: **Mtro. José Ortiz Calderón · CAVII Studio**.

Se utilizó como referencia la hoja del dinosaurio docente proporcionada por José. Las cuatro imágenes se generaron con el generador de imágenes integrado; son ilustraciones independientes con transparencia, no recortes de esa hoja ni modelos 3D. Los PNG originales se incluyeron sin modificación de sus píxeles.

## Brief consolidado de generación

Mantener la identidad del mismo dinosaurio docente kawaii de apariencia tridimensional: cuerpo verde lima, vientre amarillo verdoso claro, crestas y cola verde oscuro, gafas redondas azules, ojos verdes grandes, mejillas rosadas y uñas crema. Expresión cercana, curiosa y amable. Conservar proporciones, rasgos y anatomía coherentes entre las poses. Un solo personaje, cuerpo completo, con manos, pies, cabeza y cola dentro del encuadre. Dejar margen alrededor, ocupar aproximadamente 82 % del lienzo. Fondo realmente transparente. No añadir rótulos, marcas de agua ni un fondo blanco. Luz suave y acabado consistente con la referencia.

| Archivo del proyecto | Indicación de la pose | Uso |
|---|---|---|
| `public/mascota/welcome.png` | Saluda con una mano; la otra abierta, gesto cálido de bienvenida. | Carga inicial, acceso, inicio e invitación a practicar |
| `public/mascota/teacher.png` | Sostiene un libro azul con un símbolo de átomo y señala con el índice para explicar. | Guía de lecciones y acompañamiento |
| `public/mascota/think.png` | Una mano cerca del mentón, la otra abierta; mirada curiosa y alentadora. | Pistas, dudas y apoyo al equivocarse |
| `public/mascota/celebrate.png` | Salto de alegría, manos abiertas y pequeñas estrellas decorativas. | Aciertos, cierre de práctica y avance |

Cada PNG mide **1254 × 1254 píxeles**, con canal alfa. En la interfaz se utiliza `object-fit: contain`, sin posiciones de recorte. Las zonas principales dan al personaje más espacio que en v0.2. No se añaden muecas de regaño cuando el alumno se equivoca.

## Color y claridad

Las nueve rutas tienen colores propios: azul, rosa, violeta, turquesa, ámbar, coral, azul grisáceo, índigo y verde. La navegación, tarjetas, acceso y recompensas incorporan superficies coloreadas. Los espacios de cálculo mantienen fondos claros y buen espacio entre signos y cifras. La respuesta correcta no recibe color o tipografía especial antes de comprobarla.

El logotipo vectorial `public/logo-mathema.svg` mantiene la marca «m» con acento y signo de suma. Las cantidades, fracciones, fichas, barras, columnas y figuras geométricas son representaciones programadas: la generación de imágenes no interviene en su exactitud matemática.

## Reproducción y accesibilidad

Las poses cambian según el contexto. Las explicaciones animadas usan Remotion y capítulos controlados por el alumno. No se descarga vídeo ni se requiere red. Las señales sonoras y el ambiente se producen localmente y se activan por elección. El texto sigue disponible cuando el movimiento o el sonido están desactivados.

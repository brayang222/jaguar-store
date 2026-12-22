# Jaguar · Brief de diseño (para Claude Design)

## Objetivo
Que la web del descuento sorpresa se sienta como la tienda: el "loquito del Jaguar" de Santa Rosa, con energía de ciudad en un pueblo. Que quien escanee el QR diga "qué chimba" y lo comparta. Hoy es correcta pero sobria (blanco y negro).

## Quién la usa
Clientes de Santa Rosa (Bolívar) desde el celular, escaneando un QR en la tienda, muchas veces con datos móviles. Poco tiempo y cero paciencia: el descuento debe verse en segundos.

## Esencia de marca (palabras del dueño)
- Colores base: **negro y gris**.
- Le encanta el **rojo vivo del letrero** de la tienda y el **naranja** del mismo letrero.
- Le gusta el **azul cielo de Adidas**.
- Quiere **animación y cosas nuevas**: nada aburrido, "que impresione", lo que en la ciudad se ve y en el pueblo no.
- El jaguar es la mascota y el nombre. Referente local: la **Serranía de San Lucas** (el cerro con la silueta tipo "teta" que identifica a Santa Rosa).

## Paleta provisional
Los valores son una propuesta; se ajustan con una foto del letrero.

| Rol | Color | Uso |
|---|---|---|
| Fondo | negro `#0A0A0A` y grises `#1C1C1C` / `#8A8A8A` | base de todo |
| Acento principal | rojo vivo `#E4202B` | botones, el % del descuento |
| Acento cálido | naranja `#FF7A1A` | resplandores, degradado con el rojo |
| Acento frío | azul cielo `#4FB3FF` | detalles, estado "vigente", contraste con el rojo |

Reglas: texto blanco sobre rojo sí; sobre naranja o azul usar texto negro (el blanco no cumple contraste). No usar los tres acentos a la vez en un mismo elemento.

## Exploración visual hecha
Canvas privado con la dirección propuesta: https://claude.ai/artifact/12kSuoNV3ymK7ZFGbU8qgr
- **Dirección**: paleta, tipografía (Anton para títulos, Inter para texto) y silueta de la serranía.
- **1 · Inicio**: ojos de jaguar que brillan, título con efecto neón y horizonte con amanecer rojo/naranja.
- **2 · Revelado** (interactivo): botón GIRAR, ruleta de marcas que frena, confeti y el % grande en rojo.
- **3 · Estados**: canje con clave del vendedor (con error), usado (sello rojo), vencido y bloqueado.
Faltan por explorar: 404 y panel admin. Todo se ajusta cuando lleguen las fotos del letrero y de la serranía. El logo real (`Logo.tsx`) reemplaza el texto "JAGUAR" al implementar.

## Pantallas a diseñar
1. **Inicio** (`/`): cédula + autorización. Debe invitar, no parecer un formulario de banco.
2. **Revelado del descuento** (`/d/[id]`): el momento estrella. Idea: una "ruleta" o tragamonedas de marcas que gira y frena en la ganadora, con el % grande, destello rojo/naranja y confeti. Solo se anima la primera vez; al volver a escanear, se ve el resultado directo.
3. **Estados**: vigente (cuenta regresiva de los 7 días), usado, vencido, bloqueado.
4. **Canje** (lo usa el vendedor): claro y a prueba de errores; confirmación visible de "canjeado".
5. **404** y pie con Instagram.
6. **Panel admin** (`/admin`): solo orden y legibilidad, con la misma paleta. Sin animaciones pesadas.

## Elementos de personalidad
- **Jaguar**: ya existe el logo en vector (`src/components/Logo.tsx`). Ideas: ojos que se encienden o siguen el dedo al cargar, rugido visual (vibración corta) al revelar el premio.
- **Silueta de la Serranía de San Lucas** como línea de horizonte en el pie o el fondo, en gris sobre negro, con un amanecer rojo/naranja detrás.
- **Letrero**: efecto de neón rojo en el título, como el letrero real.
- **Voz**: cercana y costeña-paisa de pueblo, con humor, sin pasarse. Ejemplos: "¡Te tocó!", "Esto sí está bueno". Los textos de reglas y autorización deben quedar claros y serios.

## Restricciones técnicas (no negociables)
- Next 16 + Tailwind 4 + `next-view-transitions`. Reusar lo que ya hay; evitar librerías de animación pesadas (preferir CSS y animaciones del navegador).
- Pensado para celular primero, incluyendo gama baja y datos móviles: pocas imágenes, livianas, y animaciones con `transform`/`opacity`.
- Respetar `prefers-reduced-motion`: sin animación, el resultado igual se ve completo.
- No cambiar la lógica (cédula, sorteo, canje, panel). Solo presentación.
- Contraste y tamaños legibles; botones táctiles grandes.

## Qué falta pedirle a José
- Foto del letrero rojo para sacar los colores exactos.
- Una foto o silueta de la Serranía de San Lucas como la ve él. En una búsqueda no encontré el nombre "teta de San Lucas" como lugar documentado; puede ser un nombre local y no quiero inventar la forma.
- Fotos de la tienda, de ser posibles para fondos o galería.
- Aprobación del tono de los textos.

## Entregable esperado de Claude Design
Una propuesta de las pantallas 1 a 4 (móvil) con paleta final, tipografía y la animación del revelado descrita o prototipada. Después se implementa en el código y se pasa por la ronda de ajustes con José (incluida en el acuerdo).

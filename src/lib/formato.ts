const fecha = new Intl.DateTimeFormat("es-CO", {
  timeZone: "America/Bogota",
  day: "numeric",
  month: "long",
  hour: "numeric",
  minute: "2-digit",
});

/** "28 de diciembre, 3:50 p. m." */
export const fechaLarga = (d: Date) => fecha.format(d);

/**
 * Tamaño de letra (px) para que un texto en Bungee quepa en `ancho` px.
 * Bungee es ancha: cada carácter ocupa ~0,82 em.
 */
export const tamano = (texto: string, max: number, ancho: number) =>
  Math.min(max, Math.floor(ancho / (texto.length * 0.82)));

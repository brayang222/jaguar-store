# Jaguar · Descuento sorpresa por QR

Next.js + TypeScript + Tailwind + Prisma + Postgres (Neon). Despliegue en Netlify.

## Arrancar en local
1. `npm install`
2. Copia `.env.example` como `.env.local` y llénalo.
3. `npm run db:deploy` (crea la tabla)
4. `npm run dev`

## Panel de administración (`/admin`)
Lista las cédulas registradas con su descuento y estado, con filtros (cédula, marca, estado, fechas) y el botón «Ya fue canjeada». Se entra con `ADMIN_PIN` (mínimo 12 caracteres, distinta de `STORE_PIN`); 5 intentos fallidos bloquean 15 minutos.

## Datos
- Las marcas viven en la tabla `Marca` (se cargan una sola vez en la migración); un despliegue nuevo no las pisa. Para cambiar un porcentaje, edita la tabla en Neon.
- La cédula se guarda cifrada (AES-256-GCM, `CEDULA_ENC_KEY`) más un HMAC (`CEDULA_SECRET`) para buscar. No cambies ninguna de las dos claves con registros existentes.
- Los descuentos vencidos se borran cada día; por eso el panel solo muestra lo que aún no se ha limpiado.

## Desplegar en Netlify
1. Sube el repositorio e impórtalo en Netlify.
2. Agrega en Netlify las variables de `.env.example` (DIRECT_URL no es necesaria allí; sí `CEDULA_ENC_KEY` y `ADMIN_PIN`).
3. La tabla se crea desde tu equipo con `npm run db:deploy`.
4. Verifica en Netlify que aparezca la función programada `limpiar`.
5. Con la dirección final: `npm run qr -- https://.../qr` (o descárgalo desde el panel admin)

## Antes de publicar
- [ ] Confirmar con el cliente la lista de `src/config/marcas.ts`
- [ ] Revisar el diseño con el cliente
- [ ] Texto de autorización de datos revisado por la tienda
- [ ] STORE_PIN largo (no usar 123456)
- [ ] Probar en iPhone y Android

## Límites conocidos
- El bloqueo por clave errada es por descuento (5 intentos), no global: usa una clave larga.
- No hay límite de solicitudes por dispositivo.
- El canje lo controla quien tenga la clave; si se filtra, cámbiala en Netlify.

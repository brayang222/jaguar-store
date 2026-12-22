"use server";

import { TIENDA } from "@/config/tienda";
import { db } from "@/lib/db";
import { obtenerOCrear } from "@/lib/descuentos";
import { env } from "@/lib/env";
import { fechaLarga } from "@/lib/formato";
import { iguales } from "@/lib/seguridad";

export type EstadoSolicitud = { id?: string; nuevo?: boolean; error?: string };
export type EstadoCanje = {
  error?: string;
  /** Intentos que le quedan al vendedor tras una clave equivocada. */
  quedan?: number;
  /** El descuento ya no se puede canjear (usado, vencido o bloqueado): hay que recargar. */
  cerrado?: boolean;
  /** Fecha del canje, si salió bien. */
  canjeado?: string;
};

export async function solicitar(_: EstadoSolicitud, datos: FormData): Promise<EstadoSolicitud> {
  const cedula = String(datos.get("cedula") ?? "").replace(/[.\s]/g, "");
  if (!/^\d{5,10}$/.test(cedula)) return { error: "Escribe tu número de cédula completo para seguir." };
  if (datos.get("acepto") !== "on") return { error: "Marca la autorización para poder mostrarte el descuento." };

  try {
    return await obtenerOCrear(cedula);
  } catch (e) {
    console.error(e);
    return { error: "No pudimos generar tu descuento. Intenta de nuevo." };
  }
}

export async function canjear(_: EstadoCanje, datos: FormData): Promise<EstadoCanje> {
  const id = String(datos.get("id") ?? "");
  const clave = String(datos.get("clave") ?? "");
  const claveTienda = env("STORE_PIN");
  if (claveTienda.length < 6) throw new Error("STORE_PIN debe tener mínimo 6 caracteres");
  if (!clave) return { error: "Escribe la clave de la tienda." };

  const activo = { id, canjeadoEn: null, venceEn: { gt: new Date() } };

  // El intento se cuenta ANTES de comparar, para que varios a la vez no salten el límite.
  const intento = await db().descuento.updateMany({
    where: { ...activo, intentosClave: { lt: TIENDA.maxIntentosClave } },
    data: { intentosClave: { increment: 1 } },
  });
  // Sin revalidatePath: la página es dinámica, y recargarla aquí taparía la pantalla de "Canjeado".
  // El cliente llama a router.refresh() cuando corresponde.
  if (intento.count === 0) return { cerrado: true };

  if (!iguales(clave, claveTienda)) {
    const d = await db().descuento.findUnique({ where: { id }, select: { intentosClave: true } });
    const quedan = Math.max(0, TIENDA.maxIntentosClave - (d?.intentosClave ?? TIENDA.maxIntentosClave));
    if (quedan === 0) return { cerrado: true };
    return { error: "Clave incorrecta.", quedan };
  }

  const ahora = new Date();
  const hecho = await db().descuento.updateMany({ where: activo, data: { canjeadoEn: ahora, intentosClave: 0 } });
  return hecho.count === 1 ? { canjeado: fechaLarga(ahora) } : { cerrado: true };
}

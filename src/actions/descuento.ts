"use server";

import { revalidatePath } from "next/cache";
import { TIENDA } from "@/config/tienda";
import { db } from "@/lib/db";
import { obtenerOCrear } from "@/lib/descuentos";
import { env } from "@/lib/env";
import { iguales } from "@/lib/seguridad";

export type EstadoSolicitud = { id?: string; error?: string };
export type EstadoCanje = { error?: string };

export async function solicitar(_: EstadoSolicitud, datos: FormData): Promise<EstadoSolicitud> {
  const cedula = String(datos.get("cedula") ?? "").replace(/[.\s]/g, "");
  if (!/^\d{5,10}$/.test(cedula)) return { error: "Escribe una cédula válida (solo números)." };
  if (datos.get("acepto") !== "on") return { error: "Debes autorizar el uso de tus datos." };

  try {
    return { id: await obtenerOCrear(cedula) };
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

  const activo = { id, canjeadoEn: null, venceEn: { gt: new Date() } };

  // El intento se cuenta ANTES de comparar, para que varios a la vez no salten el límite.
  const intento = await db().descuento.updateMany({
    where: { ...activo, intentosClave: { lt: TIENDA.maxIntentosClave } },
    data: { intentosClave: { increment: 1 } },
  });
  if (intento.count === 0) {
    revalidatePath(`/d/${id}`);
    return { error: "Este descuento no se puede canjear (usado, vencido o bloqueado)." };
  }

  if (!iguales(clave, claveTienda)) return { error: "Clave incorrecta." };

  await db().descuento.updateMany({
    where: activo,
    data: { canjeadoEn: new Date(), intentosClave: 0 },
  });
  revalidatePath(`/d/${id}`);
  return {};
}

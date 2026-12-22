"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { adminPin, COOKIE_ADMIN, crearSesion, esAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { iguales } from "@/lib/seguridad";

const MAX_INTENTOS = 5;
const MINUTOS_BLOQUEO = 15;

export type EstadoAdmin = { error?: string };

export async function entrar(_: EstadoAdmin, datos: FormData): Promise<EstadoAdmin> {
  const clave = String(datos.get("clave") ?? "");
  let pin: string;
  try {
    pin = adminPin();
  } catch (e) {
    // ADMIN_PIN missing, too short or equal to STORE_PIN: explain it instead of crashing the whole page.
    // The exact cause goes to the server log only.
    console.error(e);
    return { error: "El panel no está bien configurado en el servidor: revisa la clave de administrador." };
  }
  const ahora = new Date();

  await db().adminAcceso.upsert({ where: { id: 1 }, create: { id: 1 }, update: {} });

  // El intento se cuenta ANTES de comparar, y solo si no hay bloqueo vigente.
  const intento = await db().adminAcceso.updateMany({
    where: { id: 1, OR: [{ bloqueadoHasta: null }, { bloqueadoHasta: { lte: ahora } }] },
    data: { intentos: { increment: 1 }, bloqueadoHasta: null },
  });
  if (intento.count === 0) return { error: "Acceso bloqueado por varios intentos. Espera unos minutos." };

  if (!iguales(clave, pin)) {
    const fila = await db().adminAcceso.findUniqueOrThrow({ where: { id: 1 } });
    if (fila.intentos >= MAX_INTENTOS) {
      await db().adminAcceso.update({
        where: { id: 1 },
        data: { intentos: 0, bloqueadoHasta: new Date(Date.now() + MINUTOS_BLOQUEO * 60_000) },
      });
    }
    return { error: "Clave incorrecta." };
  }

  await db().adminAcceso.update({ where: { id: 1 }, data: { intentos: 0 } });
  const { valor, expira } = crearSesion();
  (await cookies()).set(COOKIE_ADMIN, valor, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    expires: expira,
  });
  revalidatePath("/admin");
  return {};
}

export async function salir(): Promise<void> {
  (await cookies()).delete({ name: COOKIE_ADMIN, path: "/admin" });
  revalidatePath("/admin");
}

/**
 * Marca un descuento como canjeado a mano. Las acciones son públicas: se valida la sesión aquí.
 * Same rule as the store's redeem flow: an expired discount can no longer be redeemed.
 */
export async function marcarCanjeado(id: string): Promise<EstadoAdmin> {
  if (!(await esAdmin())) return { error: "Sesión vencida. Entra de nuevo." };
  const ahora = new Date();
  const r = await db().descuento.updateMany({
    where: { id, canjeadoEn: null, venceEn: { gt: ahora } },
    data: { canjeadoEn: ahora, intentosClave: 0 },
  });
  revalidatePath("/admin");
  return r.count === 0 ? { error: "Ya estaba canjeado, venció o ya no existe." } : {};
}

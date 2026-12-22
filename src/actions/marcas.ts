"use server";

import { revalidatePath } from "next/cache";
import { esAdmin } from "@/lib/admin";
import { db } from "@/lib/db";

export type EstadoMarca = { error?: string; ok?: boolean };

const SESION_VENCIDA = "Sesión vencida. Entra de nuevo.";
const ULTIMA_ACTIVA = "Debe quedar al menos una marca activa: sin marcas activas los clientes no pueden recibir descuento.";

type DatosMarca = { nombre: string; porcentaje: number; condicion: string | null; activa: boolean };

function leer(datos: FormData): DatosMarca | { error: string } {
  const nombre = String(datos.get("nombre") ?? "").trim().replace(/\s+/g, " ");
  const textoPorcentaje = String(datos.get("porcentaje") ?? "").trim();
  const condicion = String(datos.get("condicion") ?? "").trim().replace(/\s+/g, " ");
  if (!nombre) return { error: "Escribe el nombre de la marca." };
  if (nombre.length > 40) return { error: "El nombre puede tener máximo 40 caracteres." };
  if (!/^\d{1,2}$/.test(textoPorcentaje) || Number(textoPorcentaje) < 1 || Number(textoPorcentaje) > 90) {
    return { error: "El porcentaje debe ser un número entero entre 1 y 90." };
  }
  if (condicion.length > 60) return { error: "La condición puede tener máximo 60 caracteres." };
  return { nombre, porcentaje: Number(textoPorcentaje), condicion: condicion || null, activa: datos.get("activa") === "on" };
}

/** Name of another brand that already uses this name, ignoring case and accents ("Velez" = "Vélez"). */
async function nombreRepetido(nombre: string, exceptoId?: string): Promise<string | undefined> {
  const clave = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  const marcas = await db().marca.findMany({ select: { id: true, nombre: true } });
  return marcas.find((m) => m.id !== exceptoId && clave(m.nombre) === clave(nombre))?.nombre;
}

const repetida = (nombre: string) => ({ error: `Ya existe la marca ${nombre}. Edítala en la lista de abajo.` });

/** True when switching off or deleting this brand would leave the store with no active brand. */
async function esUltimaActiva(id: string): Promise<boolean> {
  return (await db().marca.count({ where: { activa: true, id: { not: id } } })) === 0;
}

function refrescar() {
  revalidatePath("/admin/marcas");
  revalidatePath("/admin");
}

export async function crearMarca(_: EstadoMarca, datos: FormData): Promise<EstadoMarca> {
  if (!(await esAdmin())) return { error: SESION_VENCIDA };
  const marca = leer(datos);
  if ("error" in marca) return marca;
  const existente = await nombreRepetido(marca.nombre);
  if (existente) return repetida(existente);
  await db().marca.create({ data: marca });
  refrescar();
  return { ok: true };
}

export async function editarMarca(id: string, _: EstadoMarca, datos: FormData): Promise<EstadoMarca> {
  if (!(await esAdmin())) return { error: SESION_VENCIDA };
  const marca = leer(datos);
  if ("error" in marca) return marca;
  const actual = await db().marca.findUnique({ where: { id } });
  if (!actual) return { error: "Esta marca ya no existe." };
  const existente = await nombreRepetido(marca.nombre, id);
  if (existente) return repetida(existente);
  if (actual.activa && !marca.activa && (await esUltimaActiva(id))) return { error: ULTIMA_ACTIVA };
  await db().marca.update({ where: { id }, data: marca });
  refrescar();
  return { ok: true };
}

export async function eliminarMarca(id: string): Promise<EstadoMarca> {
  if (!(await esAdmin())) return { error: SESION_VENCIDA };
  const actual = await db().marca.findUnique({ where: { id } });
  if (!actual) return { error: "Esta marca ya no existe." };
  if (actual.activa && (await esUltimaActiva(id))) return { error: ULTIMA_ACTIVA };
  // Discounts store the brand name, not a link to this row: deleting it leaves issued discounts intact.
  await db().marca.delete({ where: { id } });
  refrescar();
  return { ok: true };
}

export async function cambiarActiva(id: string, activa: boolean): Promise<EstadoMarca> {
  if (!(await esAdmin())) return { error: SESION_VENCIDA };
  if (!activa && (await esUltimaActiva(id))) return { error: ULTIMA_ACTIVA };
  const r = await db().marca.updateMany({ where: { id }, data: { activa } });
  if (r.count === 0) return { error: "Esta marca ya no existe." };
  refrescar();
  return { ok: true };
}

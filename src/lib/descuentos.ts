import "server-only";
import { randomInt } from "node:crypto";
import { Prisma } from "@/generated/prisma/client";
import { TIENDA } from "@/config/tienda";
import { db } from "./db";
import { cifrarCedula, hashCedula } from "./seguridad";

/** Devuelve el descuento vigente de la cédula, o crea uno nuevo (`nuevo: true`). */
export async function obtenerOCrear(cedula: string): Promise<{ id: string; nuevo: boolean }> {
  const cedulaHash = hashCedula(cedula);
  const ahora = new Date();

  // Un descuento vencido se borra para que el nuevo tenga otro id (otro enlace).
  await db().descuento.deleteMany({ where: { cedulaHash, venceEn: { lte: ahora } } });

  const vigente = await db().descuento.findUnique({ where: { cedulaHash } });
  if (vigente) return { id: vigente.id, nuevo: false };

  const marcas = await db().marca.findMany({ where: { activa: true } });
  if (marcas.length === 0) throw new Error("No hay marcas activas");
  const marca = marcas[randomInt(marcas.length)];
  try {
    const nuevo = await db().descuento.create({
      data: {
        cedulaHash,
        cedulaCifrada: cifrarCedula(cedula),
        marca: marca.nombre,
        porcentaje: marca.porcentaje,
        condicion: marca.condicion,
        venceEn: new Date(ahora.getTime() + TIENDA.diasVigencia * 86_400_000),
      },
    });
    return { id: nuevo.id, nuevo: true };
  } catch (e) {
    // Dos escaneos al mismo tiempo: gana el primero.
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      return { id: (await db().descuento.findUniqueOrThrow({ where: { cedulaHash } })).id, nuevo: false };
    }
    throw e;
  }
}

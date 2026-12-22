import { connection } from "next/server";
import { notFound } from "next/navigation";
import { Bloqueado, Usado, Vencido } from "@/components/pantallas/Cerrados";
import { Revelado } from "@/components/pantallas/Revelado";
import { Vigente } from "@/components/pantallas/Vigente";
import { TIENDA } from "@/config/tienda";
import { db } from "@/lib/db";
import { fechaLarga } from "@/lib/formato";

export default async function Descuento({ params, searchParams }: PageProps<"/d/[id]">) {
  await connection(); // siempre consultar el estado actual
  const { id } = await params;
  const { nuevo } = await searchParams;
  const d = await db().descuento.findUnique({ where: { id } });
  if (!d) notFound();

  const base = { marca: d.marca, porcentaje: d.porcentaje };
  const ahora = new Date();
  if (d.canjeadoEn) return <Usado {...base} canjeado={fechaLarga(d.canjeadoEn)} />;
  if (d.venceEn <= ahora) return <Vencido {...base} vence={fechaLarga(d.venceEn)} />;
  if (d.intentosClave >= TIENDA.maxIntentosClave) return <Bloqueado {...base} />;

  const datos = { ...base, id: d.id, condicion: d.condicion, vence: fechaLarga(d.venceEn) };

  // La ruleta solo se ve la primera vez; al volver a escanear se ve el descuento directo.
  if (nuevo === "1") {
    const marcas = await db().marca.findMany({ where: { activa: true }, select: { nombre: true }, orderBy: { creadoEn: "asc" } });
    return <Revelado {...datos} marcas={marcas.map((m) => m.nombre)} />;
  }

  const pasados = Math.min(6, Math.max(0, Math.floor((ahora.getTime() - d.creadoEn.getTime()) / 86_400_000)));
  return <Vigente {...datos} venceEn={d.venceEn.toISOString()} pasados={pasados} />;
}

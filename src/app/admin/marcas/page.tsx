import { connection } from "next/server";
import { Encabezado } from "@/components/admin/Encabezado";
import { LoginAdmin } from "@/components/admin/LoginAdmin";
import { NuevaMarca } from "@/components/admin/marcas/NuevaMarca";
import { TarjetaMarca } from "@/components/admin/marcas/TarjetaMarca";
import type { MarcaAdmin } from "@/components/admin/marcas/tipos";
import { TIENDA } from "@/config/tienda";
import { esAdmin } from "@/lib/admin";
import { db } from "@/lib/db";

export default async function Marcas() {
  await connection();
  if (!(await esAdmin())) return <LoginAdmin />;

  const [catalogo, dados, canjeados] = await Promise.all([
    db().marca.findMany(),
    db().descuento.groupBy({ by: ["marca"], _count: { _all: true } }),
    db().descuento.groupBy({ by: ["marca"], where: { canjeadoEn: { not: null } }, _count: { _all: true } }),
  ]);
  const conteo = (filas: typeof dados, nombre: string) => filas.find((f) => f.marca === nombre)?._count._all ?? 0;
  const marcas: MarcaAdmin[] = catalogo
    .map((m) => ({
      id: m.id,
      nombre: m.nombre,
      porcentaje: m.porcentaje,
      condicion: m.condicion,
      activa: m.activa,
      dados: conteo(dados, m.nombre),
      canjeados: conteo(canjeados, m.nombre),
    }))
    // Active first, then alphabetical: what can come out today is what the owner checks most.
    .sort((a, b) => Number(b.activa) - Number(a.activa) || a.nombre.localeCompare(b.nombre, "es"));
  const activas = marcas.filter((m) => m.activa).length;

  return (
    <>
      <Encabezado actual="marcas" />
      <h1 className="font-display text-2xl sm:text-3xl">
        Marcas del sorteo <span className="text-[#8A8A8A]">({activas} activas)</span>
      </h1>
      <p className="mt-2 mb-6 max-w-2xl text-[#B5B5B5]">
        A cada cliente le sale una de las marcas activas al azar. Pausa una marca cuando se te acabe y actívala cuando
        llegue; los descuentos dados y canjeados cuentan los últimos {TIENDA.diasVigencia} días.
      </p>
      <NuevaMarca />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {marcas.map((m) => (
          <TarjetaMarca key={`${m.id}-${m.nombre}-${m.porcentaje}-${m.condicion}-${m.activa}`} marca={m} />
        ))}
      </div>
      {marcas.length === 0 && <p className="mt-6 text-[#8A8A8A]">Todavía no hay marcas. Agrega la primera arriba.</p>}
    </>
  );
}

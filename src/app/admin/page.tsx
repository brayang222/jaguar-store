import { connection } from "next/server";
import { Encabezado } from "@/components/admin/Encabezado";
import { Filtros } from "@/components/admin/Filtros";
import { Listado } from "@/components/admin/Listado";
import { LoginAdmin } from "@/components/admin/LoginAdmin";
import { Paginacion } from "@/components/admin/Paginacion";
import { QrTienda } from "@/components/admin/QrTienda";
import { Resumen } from "@/components/admin/Resumen";
import { esEstado, ORDEN_ESTADOS, type EstadoDescuento, type FilaAdmin } from "@/components/admin/tipos";
import { TIENDA } from "@/config/tienda";
import { Prisma } from "@/generated/prisma/client";
import { esAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { descifrarCedula, hashCedula } from "@/lib/seguridad";

const POR_PAGINA = 50;
const fecha = new Intl.DateTimeFormat("es-CO", { timeZone: "America/Bogota", dateStyle: "medium", timeStyle: "short" });

type Filtros = { q?: string; marca?: string; estado?: string; desde?: string; hasta?: string; pagina?: string };

function dia(d?: string, fin = false): Date | undefined {
  // Values like 2026-13-45 or 2026-02-30 pass the regex but are not real dates: ignore them instead of
  // failing the query or silently rolling over to another day.
  if (!d || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return undefined;
  const utc = new Date(`${d}T00:00:00Z`);
  if (Number.isNaN(utc.getTime()) || utc.toISOString().slice(0, 10) !== d) return undefined;
  return new Date(`${d}T${fin ? "23:59:59.999" : "00:00:00"}-05:00`);
}

function descifrar(valor: string): string {
  try {
    return descifrarCedula(valor);
  } catch {
    return "(no se pudo descifrar)";
  }
}

/**
 * Same rules as the store: a discount is blocked after too many wrong store keys, and only
 * an active (not redeemed, not expired) discount can be blocked.
 */
function condicionEstado(estado: EstadoDescuento, ahora: Date): Prisma.DescuentoWhereInput {
  const activo = { canjeadoEn: null, venceEn: { gt: ahora } };
  switch (estado) {
    case "vigente":
      return { ...activo, intentosClave: { lt: TIENDA.maxIntentosClave } };
    case "bloqueado":
      return { ...activo, intentosClave: { gte: TIENDA.maxIntentosClave } };
    case "canjeado":
      return { canjeadoEn: { not: null } };
    case "vencido":
      return { canjeadoEn: null, venceEn: { lte: ahora } };
  }
}

function estadoDe(d: { canjeadoEn: Date | null; venceEn: Date; intentosClave: number }, ahora: Date): EstadoDescuento {
  if (d.canjeadoEn) return "canjeado";
  if (d.venceEn <= ahora) return "vencido";
  return d.intentosClave >= TIENDA.maxIntentosClave ? "bloqueado" : "vigente";
}

export default async function Admin({ searchParams }: PageProps<"/admin">) {
  await connection();
  if (!(await esAdmin())) return <LoginAdmin />;

  const f = Object.fromEntries(
    Object.entries(await searchParams).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v]),
  ) as Filtros;
  const ahora = new Date();
  const cedula = (f.q ?? "").replace(/[.\s]/g, "");
  const estado = esEstado(f.estado) ? f.estado : undefined;

  // Every filter except the state: the summary cards count each state inside it.
  const base: Prisma.DescuentoWhereInput = {
    ...(cedula && { cedulaHash: hashCedula(cedula) }),
    ...(f.marca && { marca: f.marca }),
    ...((dia(f.desde) || dia(f.hasta, true)) && { creadoEn: { gte: dia(f.desde), lte: dia(f.hasta, true) } }),
  };
  const where: Prisma.DescuentoWhereInput = estado ? { AND: [base, condicionEstado(estado, ahora)] } : base;

  // Whole page numbers only (a hand-edited ?pagina= never breaks the query); clamped below once the total is known.
  const pedida = /^\d{1,6}$/.test(f.pagina ?? "") ? Math.max(1, Number(f.pagina)) : 1;
  const traerPagina = (p: number) =>
    db().descuento.findMany({ where, orderBy: { creadoEn: "desc" }, skip: (p - 1) * POR_PAGINA, take: POR_PAGINA });

  // One round trip of few queries: every new connection to Neon costs seconds once the pool has gone idle.
  const [resumen, catalogo, usadas, primeros] = await Promise.all([
    // Discounts are purged daily once expired, so the filtered set stays small: count states in memory,
    // with the same rule that labels each row.
    db().descuento.findMany({ where: base, select: { canjeadoEn: true, venceEn: true, intentosClave: true } }),
    db().marca.findMany({ select: { nombre: true } }),
    db().descuento.findMany({ distinct: ["marca"], select: { marca: true } }),
    traerPagina(pedida),
  ]);
  const conteos = Object.fromEntries(ORDEN_ESTADOS.map((e) => [e, 0])) as Record<EstadoDescuento, number>;
  for (const d of resumen) conteos[estadoDe(d, ahora)]++;
  const total = estado ? conteos[estado] : resumen.length;
  // Include brands that only remain on old discounts (renamed or deleted from the catalog) so they can be filtered.
  const marcas = [...new Set([...catalogo.map((m) => m.nombre), ...usadas.map((d) => d.marca)])].sort((a, b) =>
    a.localeCompare(b, "es"),
  );

  const paginas = Math.max(1, Math.ceil(total / POR_PAGINA));
  const pagina = Math.min(pedida, paginas);
  // Only a page past the end needs a second query.
  const registros = pagina === pedida ? primeros : await traerPagina(pagina);
  const filas: FilaAdmin[] = registros.map((d) => ({
    id: d.id,
    cedula: descifrar(d.cedulaCifrada),
    marca: d.marca,
    porcentaje: d.porcentaje,
    condicion: d.condicion,
    registrado: fecha.format(d.creadoEn),
    vence: fecha.format(d.venceEn),
    canjeadoEl: d.canjeadoEn && fecha.format(d.canjeadoEn),
    estado: estadoDe(d, ahora),
  }));

  const filtros = { q: f.q, marca: f.marca, estado, desde: f.desde, hasta: f.hasta };
  const url = (cambios: Partial<Filtros>) => {
    const params = Object.entries({ ...filtros, ...cambios }).filter((e): e is [string, string] => !!e[1]);
    return params.length ? `/admin?${new URLSearchParams(params)}` : "/admin";
  };
  const enlacesEstado = Object.fromEntries(
    ORDEN_ESTADOS.map((e) => [e, url({ estado: estado === e ? undefined : e })]),
  ) as Record<EstadoDescuento, string>;

  return (
    <>
      <Encabezado />
      <h1 className="mb-4 font-display text-2xl sm:text-3xl">
        Descuentos registrados <span className="text-[#8A8A8A]">({total})</span>
      </h1>
      <Resumen conteos={conteos} activo={estado} enlaces={enlacesEstado} />
      {/* Keyed by the URL filters so the search box and date chips follow any navigation (cards, back button). */}
      <Filtros key={JSON.stringify(filtros)} valores={filtros} marcas={marcas} />
      <Listado filas={filas} />
      <Paginacion
        pagina={pagina}
        paginas={paginas}
        total={total}
        desde={total === 0 ? 0 : (pagina - 1) * POR_PAGINA + 1}
        hasta={(pagina - 1) * POR_PAGINA + filas.length}
        enlace={(p) => url({ pagina: String(p) })}
      />
      <QrTienda />
    </>
  );
}

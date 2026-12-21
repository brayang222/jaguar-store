import { connection } from "next/server";
import { Link } from "next-view-transitions";
import { salir } from "@/actions/admin";
import { BotonCanje } from "@/components/admin/BotonCanje";
import { LoginAdmin } from "@/components/admin/LoginAdmin";
import { Prisma } from "@/generated/prisma/client";
import { esAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { descifrarCedula, hashCedula } from "@/lib/seguridad";

const POR_PAGINA = 50;
const fecha = new Intl.DateTimeFormat("es-CO", { timeZone: "America/Bogota", dateStyle: "medium", timeStyle: "short" });
const ESTADOS = { vigente: "Vigentes", canjeado: "Canjeados", vencido: "Vencidos sin canjear" } as const;

type Filtros = { q?: string; marca?: string; estado?: string; desde?: string; hasta?: string; pagina?: string };

const dia = (d?: string, fin = false) =>
  d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? new Date(`${d}T${fin ? "23:59:59.999" : "00:00:00"}-05:00`) : undefined;

function descifrar(valor: string): string {
  try {
    return descifrarCedula(valor);
  } catch {
    return "(no se pudo descifrar)";
  }
}

export default async function Admin({ searchParams }: PageProps<"/admin">) {
  await connection();
  if (!(await esAdmin())) return <LoginAdmin />;

  const f = Object.fromEntries(
    Object.entries(await searchParams).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v]),
  ) as Filtros;
  const ahora = new Date();
  const cedula = (f.q ?? "").replace(/[.\s]/g, "");

  const where: Prisma.DescuentoWhereInput = {
    ...(cedula && { cedulaHash: hashCedula(cedula) }),
    ...(f.marca && { marca: f.marca }),
    ...(f.estado === "canjeado" && { canjeadoEn: { not: null } }),
    ...(f.estado === "vigente" && { canjeadoEn: null, venceEn: { gt: ahora } }),
    ...(f.estado === "vencido" && { canjeadoEn: null, venceEn: { lte: ahora } }),
    ...((dia(f.desde) || dia(f.hasta, true)) && { creadoEn: { gte: dia(f.desde), lte: dia(f.hasta, true) } }),
  };
  const pagina = Math.max(1, Number(f.pagina) || 1);

  const [filas, total, marcas] = await Promise.all([
    db().descuento.findMany({ where, orderBy: { creadoEn: "desc" }, skip: (pagina - 1) * POR_PAGINA, take: POR_PAGINA }),
    db().descuento.count({ where }),
    db().marca.findMany({ orderBy: { nombre: "asc" }, select: { nombre: true } }),
  ]);
  const paginas = Math.max(1, Math.ceil(total / POR_PAGINA));
  const enlace = (p: number) => `/admin?${new URLSearchParams({ ...(Object.fromEntries(Object.entries(f).filter(([, v]) => v))), pagina: String(p) })}`;
  const campo = "rounded-lg border border-zinc-600 bg-zinc-900 px-3 py-2 text-sm text-white";

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">Descuentos registrados ({total})</h1>
        <form action={salir}><button className="text-sm text-zinc-400 underline">Salir</button></form>
      </div>

      <form className="mb-4 flex flex-wrap items-end gap-3">
        <input name="q" defaultValue={f.q} inputMode="numeric" placeholder="Cédula exacta" className={campo} />
        <select name="marca" defaultValue={f.marca ?? ""} className={campo}>
          <option value="">Todas las marcas</option>
          {marcas.map((m) => <option key={m.nombre}>{m.nombre}</option>)}
        </select>
        <select name="estado" defaultValue={f.estado ?? ""} className={campo}>
          <option value="">Todos los estados</option>
          {Object.entries(ESTADOS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <label className="text-xs text-zinc-400">Desde<input type="date" name="desde" defaultValue={f.desde} className={`${campo} ml-2`} /></label>
        <label className="text-xs text-zinc-400">Hasta<input type="date" name="hasta" defaultValue={f.hasta} className={`${campo} ml-2`} /></label>
        <button className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black">Filtrar</button>
        <Link href="/admin" className="py-2 text-sm text-zinc-400 underline">Limpiar</Link>
      </form>

      <div className="overflow-x-auto rounded-2xl bg-white text-zinc-900">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-100 text-xs uppercase text-zinc-500">
            <tr>
              {["Cédula", "Marca", "Descuento", "Registrado", "Vence", "Estado", ""].map((h) => <th key={h} className="px-3 py-2">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {filas.map((d) => {
              const canjeado = d.canjeadoEn !== null;
              const vencido = !canjeado && d.venceEn <= ahora;
              return (
                <tr key={d.id} className="border-t border-zinc-200">
                  <td className="px-3 py-2 font-mono">{descifrar(d.cedulaCifrada)}</td>
                  <td className="px-3 py-2">{d.marca}</td>
                  <td className="px-3 py-2"><strong>{d.porcentaje}%</strong>{d.condicion && <span className="block text-xs text-amber-700">{d.condicion}</span>}</td>
                  <td className="px-3 py-2">{fecha.format(d.creadoEn)}</td>
                  <td className="px-3 py-2">{fecha.format(d.venceEn)}</td>
                  <td className="px-3 py-2">
                    {canjeado ? <>Canjeado<span className="block text-xs text-zinc-500">{fecha.format(d.canjeadoEn!)}</span></> : vencido ? "Vencido" : "Vigente"}
                  </td>
                  <td className="px-3 py-2">{!canjeado && <BotonCanje id={d.id} />}</td>
                </tr>
              );
            })}
            {filas.length === 0 && <tr><td colSpan={7} className="px-3 py-8 text-center text-zinc-500">Sin resultados.</td></tr>}
          </tbody>
        </table>
      </div>

      <nav className="mt-4 flex items-center justify-center gap-4 text-sm">
        {pagina > 1 && <Link href={enlace(pagina - 1)} className="underline">← Anterior</Link>}
        <span className="text-zinc-400">Página {pagina} de {paginas}</span>
        {pagina < paginas && <Link href={enlace(pagina + 1)} className="underline">Siguiente →</Link>}
      </nav>
    </>
  );
}

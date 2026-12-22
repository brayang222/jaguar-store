import { Link } from "next-view-transitions";
import { TIENDA } from "@/config/tienda";
import { BotonCanje } from "./BotonCanje";
import { Insignia } from "./Insignia";
import type { FilaAdmin } from "./tipos";

const puedeCanjear = (f: FilaAdmin) => f.estado === "vigente" || f.estado === "bloqueado";

function Descuento({ fila }: { fila: FilaAdmin }) {
  return (
    <>
      <strong className="font-display text-xl text-[#FF4A52]">{fila.porcentaje}%</strong>
      {fila.condicion && <span className="block text-xs text-[#B5B5B5]">{fila.condicion}</span>}
    </>
  );
}

function Estado({ fila }: { fila: FilaAdmin }) {
  return (
    <>
      <Insignia estado={fila.estado} />
      {fila.canjeadoEl && <span className="mt-1 block text-xs text-[#8A8A8A]">{fila.canjeadoEl}</span>}
      {fila.estado === "bloqueado" && (
        <span className="mt-1 block text-xs text-[#8A8A8A]">{TIENDA.maxIntentosClave} claves erradas en caja</span>
      )}
    </>
  );
}

export function Listado({ filas }: { filas: FilaAdmin[] }) {
  if (filas.length === 0) {
    return (
      <div className="rounded-2xl border border-[#262626] bg-[#141414] px-4 py-12 text-center">
        <p className="font-display text-lg">Sin resultados</p>
        <p className="mt-1 text-sm text-[#8A8A8A]">Ningún descuento coincide con estos filtros.</p>
        <Link href="/admin" className="enlace mt-2 text-sm text-white">
          Ver todos
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Phones: one card per discount, so the state and the action are always visible. */}
      <ul className="flex flex-col gap-3 md:hidden">
        {filas.map((f) => (
          <li key={f.id} className="rounded-2xl border border-[#262626] bg-[#141414] p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-base tabular-nums">{f.cedula}</p>
                <p className="text-sm text-[#B5B5B5]">{f.marca}</p>
              </div>
              <div className="text-right">
                <Estado fila={f} />
              </div>
            </div>
            <div className="mt-3">
              <Descuento fila={f} />
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div>
                <dt className="text-[#8A8A8A]">Registrado</dt>
                <dd>{f.registrado}</dd>
              </div>
              <div>
                <dt className="text-[#8A8A8A]">Vence</dt>
                <dd>{f.vence}</dd>
              </div>
            </dl>
            {puedeCanjear(f) && (
              <div className="mt-3">
                <BotonCanje id={f.id} />
              </div>
            )}
          </li>
        ))}
      </ul>

      <div className="hidden overflow-hidden rounded-2xl border border-[#262626] bg-[#141414] md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#262626] text-xs uppercase tracking-wide text-[#8A8A8A]">
            <tr>
              {["Cédula", "Marca", "Descuento", "Registrado", "Vence", "Estado", ""].map((h) => (
                <th key={h} scope="col" className="px-4 py-3 font-bold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filas.map((f) => (
              <tr key={f.id} className="border-t border-[#1F1F1F] align-top hover:bg-[#1A1A1A]">
                <td className="px-4 py-3 font-mono tabular-nums">{f.cedula}</td>
                <td className="px-4 py-3">{f.marca}</td>
                <td className="px-4 py-3">
                  <Descuento fila={f} />
                </td>
                <td className="px-4 py-3 text-[#D4D4D4]">{f.registrado}</td>
                <td className="px-4 py-3 text-[#D4D4D4]">{f.vence}</td>
                <td className="px-4 py-3">
                  <Estado fila={f} />
                </td>
                <td className="px-4 py-3 text-right">{puedeCanjear(f) && <BotonCanje id={f.id} />}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

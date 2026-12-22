import { Link } from "next-view-transitions";
import { ESTADOS, ORDEN_ESTADOS, type EstadoDescuento } from "./tipos";

type Props = {
  conteos: Record<EstadoDescuento, number>;
  activo?: EstadoDescuento;
  /** Link for each card: applies that state (or removes it when it is already active). */
  enlaces: Record<EstadoDescuento, string>;
};

export function Resumen({ conteos, activo, enlaces }: Props) {
  return (
    <nav aria-label="Filtrar por estado" className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {ORDEN_ESTADOS.map((estado) => {
        const marcado = activo === estado;
        return (
          <Link
            key={estado}
            href={enlaces[estado]}
            aria-current={marcado ? "true" : undefined}
            aria-label={`${ESTADOS[estado].titulo}: ${conteos[estado]}${marcado ? " (filtro activo, toca para quitarlo)" : ""}`}
            className={`rounded-2xl border bg-[#141414] p-4 text-white no-underline transition-colors hover:border-[#4A4A4A] hover:text-white ${
              marcado ? "border-white" : "border-[#262626]"
            }`}
          >
            <span className="flex items-center gap-2 text-sm text-[#B5B5B5]">
              <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: ESTADOS[estado].acento }} />
              {ESTADOS[estado].titulo}
            </span>
            <span className="mt-1 block font-display text-3xl">{conteos[estado]}</span>
          </Link>
        );
      })}
    </nav>
  );
}

import { ESTADOS, type EstadoDescuento } from "./tipos";

export function Insignia({ estado }: { estado: EstadoDescuento }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${ESTADOS[estado].insignia}`}
    >
      {ESTADOS[estado].singular}
    </span>
  );
}

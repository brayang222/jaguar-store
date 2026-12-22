import { CONDICIONES_SUGERIDAS } from "./tipos";

type Valores = { nombre?: string; porcentaje?: number; condicion?: string | null; activa?: boolean };

const ENTRADA =
  "h-12 w-full rounded-xl border-2 border-[#333] bg-[#0A0A0A] px-3 text-base text-white focus:border-[#4FB3FF] focus:outline-none";
const ETIQUETA = "flex flex-col gap-1.5 text-xs font-bold uppercase tracking-wide text-[#8A8A8A]";

/** Shared fields of the create and edit forms. `prefijo` keeps ids unique when several forms are on the page. */
export function CamposMarca({ prefijo, valores = {} }: { prefijo: string; valores?: Valores }) {
  const lista = `${prefijo}-condiciones`;
  return (
    <div className="grid gap-3 sm:grid-cols-[2fr_1fr_3fr]">
      <label htmlFor={`${prefijo}-nombre`} className={ETIQUETA}>
        Marca
        <input
          id={`${prefijo}-nombre`}
          name="nombre"
          required
          maxLength={40}
          defaultValue={valores.nombre}
          placeholder="Ej: Nike"
          className={ENTRADA}
        />
      </label>
      <label htmlFor={`${prefijo}-porcentaje`} className={ETIQUETA}>
        Descuento %
        <input
          id={`${prefijo}-porcentaje`}
          name="porcentaje"
          type="number"
          inputMode="numeric"
          required
          min={1}
          max={90}
          step={1}
          defaultValue={valores.porcentaje}
          placeholder="10"
          className={ENTRADA}
        />
      </label>
      <label htmlFor={`${prefijo}-condicion`} className={ETIQUETA}>
        Condición (opcional)
        <input
          id={`${prefijo}-condicion`}
          name="condicion"
          maxLength={60}
          list={lista}
          defaultValue={valores.condicion ?? ""}
          placeholder="Ej: Llevando 2 prendas o más"
          className={ENTRADA}
        />
        <datalist id={lista}>
          {CONDICIONES_SUGERIDAS.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
      </label>
      <label className="flex items-center gap-2 text-sm text-[#D0D0D0] sm:col-span-3">
        <input name="activa" type="checkbox" defaultChecked={valores.activa ?? true} className="size-5 accent-[#E4202B]" />
        Activa: puede salirle a los clientes que escaneen
      </label>
    </div>
  );
}

import { Link } from "next-view-transitions";
import { ESTADOS, ORDEN_ESTADOS } from "./tipos";

type Props = {
  valores: { q?: string; marca?: string; estado?: string; desde?: string; hasta?: string };
  marcas: string[];
};

const campo =
  "h-11 w-full rounded-xl border border-[#333] bg-[#0A0A0A] px-3 text-sm text-white [color-scheme:dark] placeholder:text-[#6B6B6B] focus:border-[#4FB3FF] focus:outline-none";
const etiqueta = "text-xs font-bold uppercase tracking-wide text-[#8A8A8A]";

/** Explicit label/field pair: a select nested inside its label would add every option to the accessible name. */
function Campo({ id, texto, children }: { id: string; texto: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={etiqueta}>
        {texto}
      </label>
      {children}
    </div>
  );
}

export function Filtros({ valores, marcas }: Props) {
  return (
    // Keyed by the current values so "Limpiar" and other client navigations never keep stale field values.
    <form key={JSON.stringify(valores)} className="mb-5 rounded-2xl border border-[#262626] bg-[#141414] p-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Campo id="filtro-cedula" texto="Cédula exacta">
          <input id="filtro-cedula" name="q" defaultValue={valores.q} inputMode="numeric" placeholder="1.234.567.890" className={campo} />
        </Campo>
        <Campo id="filtro-marca" texto="Marca">
          <select id="filtro-marca" name="marca" defaultValue={valores.marca ?? ""} className={campo}>
            <option value="">Todas</option>
            {marcas.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </Campo>
        <Campo id="filtro-estado" texto="Estado">
          <select id="filtro-estado" name="estado" defaultValue={valores.estado ?? ""} className={campo}>
            <option value="">Todos</option>
            {ORDEN_ESTADOS.map((e) => (
              <option key={e} value={e}>
                {ESTADOS[e].titulo}
              </option>
            ))}
          </select>
        </Campo>
        <Campo id="filtro-desde" texto="Registrado desde">
          <input id="filtro-desde" type="date" name="desde" defaultValue={valores.desde} className={campo} />
        </Campo>
        <Campo id="filtro-hasta" texto="Registrado hasta">
          <input id="filtro-hasta" type="date" name="hasta" defaultValue={valores.hasta} className={campo} />
        </Campo>
      </div>
      <div className="mt-4 flex items-center gap-4">
        <button className="toque h-11 rounded-xl bg-[#E4202B] px-6 font-display text-base text-white">Filtrar</button>
        <Link href="/admin" className="enlace text-sm text-[#B5B5B5]">
          Limpiar
        </Link>
      </div>
    </form>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { ESTADOS, esEstado } from "./tipos";

type Valores = { q?: string; marca?: string; estado?: string; desde?: string; hasta?: string };
type Props = { valores: Valores; marcas: string[] };

const BOGOTA = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota" });
const corta = new Intl.DateTimeFormat("es-CO", { timeZone: "UTC", day: "numeric", month: "short" });

/** YYYY-MM-DD in Bogotá, `atras` days ago. */
function diaBogota(atras = 0): string {
  return BOGOTA.format(new Date(Date.now() - atras * 86_400_000));
}

const RANGOS = [
  { clave: "todo", texto: "Todo", rango: () => ({}) },
  { clave: "hoy", texto: "Hoy", rango: () => ({ desde: diaBogota(), hasta: diaBogota() }) },
  { clave: "ayer", texto: "Ayer", rango: () => ({ desde: diaBogota(1), hasta: diaBogota(1) }) },
  { clave: "semana", texto: "Últimos 7 días", rango: () => ({ desde: diaBogota(6), hasta: diaBogota() }) },
] as const;

function textoFecha(d: string): string {
  return corta.format(new Date(`${d}T00:00:00Z`));
}

const chip = (activo: boolean) =>
  `toque h-9 shrink-0 rounded-full px-4 text-sm font-bold transition-colors ${
    activo ? "bg-white text-black" : "bg-[#1C1C1C] text-[#B5B5B5] hover:text-white"
  }`;
const fechaCampo =
  "h-10 rounded-xl border border-[#333] bg-[#0A0A0A] px-3 text-sm text-white [color-scheme:dark] focus:border-[#4FB3FF] focus:outline-none";

export function Filtros({ valores, marcas }: Props) {
  const router = useRouter();
  const [cargando, iniciar] = useTransition();
  const [cedula, setCedula] = useState(valores.q ?? "");
  const rangoActivo = RANGOS.find((r) => {
    const { desde, hasta } = r.rango() as Valores;
    return (desde ?? "") === (valores.desde ?? "") && (hasta ?? "") === (valores.hasta ?? "");
  })?.clave;
  const [personalizado, setPersonalizado] = useState(!rangoActivo);

  // Any filter change goes back to page 1; the state chosen in the summary cards is kept.
  const ir = (cambios: Valores) => {
    const params = Object.entries({ ...valores, ...cambios }).filter((e): e is [string, string] => !!e[1]);
    iniciar(() => router.push(params.length ? `/admin?${new URLSearchParams(params)}` : "/admin", { scroll: false }));
  };

  type Activo = { texto: string; quitar: Valores };
  const candidatos: (Activo | false | "" | undefined)[] = [
    valores.q && { texto: `Cédula ${valores.q}`, quitar: { q: undefined } },
    valores.marca && { texto: valores.marca, quitar: { marca: undefined } },
    esEstado(valores.estado) && { texto: ESTADOS[valores.estado].titulo, quitar: { estado: undefined } },
    (valores.desde || valores.hasta) && {
      texto:
        valores.desde === valores.hasta
          ? textoFecha(valores.desde!)
          : `${valores.desde ? textoFecha(valores.desde) : "…"} – ${valores.hasta ? textoFecha(valores.hasta) : "hoy"}`,
      quitar: { desde: undefined, hasta: undefined },
    },
  ];
  const activos = candidatos.filter((a): a is Activo => !!a);

  return (
    <section aria-label="Filtros" className="mb-5 flex flex-col gap-4 rounded-2xl border border-[#262626] bg-[#141414] p-4">
      <div className="flex flex-col gap-3 md:flex-row">
        <form
          role="search"
          className="relative flex-1"
          onSubmit={(e) => {
            e.preventDefault();
            ir({ q: cedula.replace(/[.\s]/g, "") || undefined });
          }}
        >
          <label htmlFor="filtro-cedula" className="sr-only">
            Buscar por cédula
          </label>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-[#6B6B6B]">
            <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="m20 20-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            id="filtro-cedula"
            value={cedula}
            onChange={(e) => setCedula(e.target.value)}
            inputMode="numeric"
            placeholder="Cédula completa"
            className="h-12 w-full rounded-xl border border-[#333] bg-[#0A0A0A] pr-28 pl-12 text-base text-white placeholder:text-[#6B6B6B] focus:border-[#4FB3FF] focus:outline-none"
          />
          <button className="toque absolute top-1.5 right-1.5 h-9 rounded-lg bg-[#E4202B] px-4 font-display text-sm text-white">
            Buscar
          </button>
        </form>

        <div className="md:w-64">
          <label htmlFor="filtro-marca" className="sr-only">
            Marca
          </label>
          <select
            id="filtro-marca"
            value={valores.marca ?? ""}
            onChange={(e) => ir({ marca: e.target.value || undefined })}
            className="h-12 w-full rounded-xl border border-[#333] bg-[#0A0A0A] px-4 text-base text-white [color-scheme:dark] focus:border-[#4FB3FF] focus:outline-none"
          >
            <option value="">Todas las marcas</option>
            {marcas.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div role="group" aria-label="Fecha de registro" className="flex flex-wrap gap-2">
          {RANGOS.map((r) => (
            <button
              key={r.clave}
              type="button"
              aria-pressed={!personalizado && rangoActivo === r.clave}
              onClick={() => {
                setPersonalizado(false);
                ir({ desde: undefined, hasta: undefined, ...r.rango() });
              }}
              className={chip(!personalizado && rangoActivo === r.clave)}
            >
              {r.texto}
            </button>
          ))}
          <button type="button" aria-pressed={personalizado} onClick={() => setPersonalizado(true)} className={chip(personalizado)}>
            Elegir fechas
          </button>
        </div>

        {personalizado && (
          <form
            className="flex flex-wrap items-end gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              const datos = new FormData(e.currentTarget);
              ir({ desde: String(datos.get("desde") || "") || undefined, hasta: String(datos.get("hasta") || "") || undefined });
            }}
          >
            <label htmlFor="filtro-desde" className="flex flex-col gap-1 text-xs font-bold uppercase tracking-wide text-[#8A8A8A]">
              Desde
              <input id="filtro-desde" type="date" name="desde" defaultValue={valores.desde} max={diaBogota()} className={fechaCampo} />
            </label>
            <label htmlFor="filtro-hasta" className="flex flex-col gap-1 text-xs font-bold uppercase tracking-wide text-[#8A8A8A]">
              Hasta
              <input id="filtro-hasta" type="date" name="hasta" defaultValue={valores.hasta} max={diaBogota()} className={fechaCampo} />
            </label>
            <button className="toque h-10 rounded-xl bg-white px-4 text-sm font-bold text-black">Aplicar</button>
          </form>
        )}
      </div>

      {(activos.length > 0 || cargando) && (
        <div className="flex flex-wrap items-center gap-2 border-t border-[#262626] pt-3">
          {activos.map((a) => (
            <button
              key={a.texto}
              type="button"
              onClick={() => {
                if ("q" in a.quitar) setCedula("");
                if ("desde" in a.quitar) setPersonalizado(false);
                ir(a.quitar);
              }}
              aria-label={`Quitar filtro ${a.texto}`}
              className="toque flex h-8 items-center gap-2 rounded-full border border-[#3A3A3A] pr-2 pl-3 text-sm text-white hover:border-[#8A8A8A]"
            >
              {a.texto}
              <span aria-hidden="true" className="text-[#8A8A8A]">
                ✕
              </span>
            </button>
          ))}
          {activos.length > 1 && (
            <button
              type="button"
              onClick={() => {
                setCedula("");
                setPersonalizado(false);
                ir({ q: undefined, marca: undefined, estado: undefined, desde: undefined, hasta: undefined });
              }}
              className="enlace ml-1 text-sm text-[#B5B5B5]"
            >
              Quitar todos
            </button>
          )}
          {cargando && (
            <span role="status" className="ml-auto text-sm text-[#8A8A8A]">
              Buscando…
            </span>
          )}
        </div>
      )}
    </section>
  );
}

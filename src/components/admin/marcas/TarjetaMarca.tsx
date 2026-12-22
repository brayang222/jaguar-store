"use client";

import { useActionState, useState, useTransition } from "react";
import { cambiarActiva, editarMarca, eliminarMarca, type EstadoMarca } from "@/actions/marcas";
import { CamposMarca } from "./CamposMarca";
import type { MarcaAdmin } from "./tipos";

const BOTON_SECUNDARIO =
  "toque h-10 rounded-full border border-[#3A3A3A] px-4 text-sm font-bold text-white hover:bg-[#262626] disabled:opacity-50";

export function TarjetaMarca({ marca }: { marca: MarcaAdmin }) {
  const [editando, setEditando] = useState(false);
  const [error, setError] = useState<string>();
  const [pendiente, iniciar] = useTransition();
  const [estado, enviar, guardando] = useActionState<EstadoMarca, FormData>(async (previo, datos) => {
    const r = await editarMarca(marca.id, previo, datos);
    if (r.ok) setEditando(false);
    return r;
  }, {});

  const accion = (hacer: () => Promise<EstadoMarca>) => iniciar(async () => setError((await hacer()).error));

  if (editando) {
    return (
      <form action={enviar} className="rounded-2xl border-2 border-[#4FB3FF] bg-[#141414] p-5 sm:col-span-2">
        <h3 className="mb-4 font-display text-lg">Editar {marca.nombre}</h3>
        <CamposMarca prefijo={`editar-${marca.id}`} valores={marca} />
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button disabled={guardando} className="boton toque w-auto rounded-full bg-[#E4202B] px-6 py-2.5 font-display text-sm disabled:opacity-60">
            {guardando ? "Guardando…" : "Guardar cambios"}
          </button>
          <button type="button" onClick={() => setEditando(false)} className={BOTON_SECUNDARIO}>
            Cancelar
          </button>
          {estado.error && (
            <p role="alert" className="text-sm font-bold text-[#FF7A1A]">
              {estado.error}
            </p>
          )}
        </div>
        <p className="mt-3 text-xs text-[#8A8A8A]">Los cambios aplican a los próximos clientes; los descuentos que ya salieron no cambian.</p>
      </form>
    );
  }

  return (
    <article
      className={`flex flex-col gap-4 rounded-2xl border p-5 ${
        marca.activa ? "border-[#262626] bg-[#141414]" : "border-dashed border-[#333] bg-[#0F0F0F]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className={`truncate font-display text-xl ${marca.activa ? "" : "text-[#8A8A8A]"}`}>{marca.nombre}</h3>
          <p className="mt-1 text-sm text-[#B5B5B5]">{marca.condicion ?? "Sin condición"}</p>
        </div>
        <p className={`shrink-0 font-display text-4xl leading-none ${marca.activa ? "text-[#FF4A52]" : "text-[#5A5A5A]"}`}>
          {marca.porcentaje}%
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span
          className={`rounded-full px-2.5 py-1 font-bold ${marca.activa ? "bg-[#4FB3FF] text-black" : "border border-[#3A3A3A] text-[#8A8A8A]"}`}
        >
          {marca.activa ? "Activa" : "Pausada"}
        </span>
        <span className="text-[#8A8A8A]">
          {marca.dados} {marca.dados === 1 ? "descuento dado" : "descuentos dados"} · {marca.canjeados}{" "}
          {marca.canjeados === 1 ? "canjeado" : "canjeados"}
        </span>
      </div>

      <div className="mt-auto flex flex-wrap gap-2">
        <button type="button" onClick={() => setEditando(true)} disabled={pendiente} className={BOTON_SECUNDARIO}>
          Editar
        </button>
        <button
          type="button"
          disabled={pendiente}
          onClick={() => accion(() => cambiarActiva(marca.id, !marca.activa))}
          className={BOTON_SECUNDARIO}
        >
          {marca.activa ? "Pausar" : "Activar"}
        </button>
        <button
          type="button"
          disabled={pendiente}
          onClick={() => {
            if (!confirm(`¿Eliminar ${marca.nombre}? Los descuentos que ya salieron con esta marca se mantienen.`)) return;
            accion(() => eliminarMarca(marca.id));
          }}
          className="toque h-10 rounded-full px-4 text-sm font-bold text-[#FF7A1A] hover:bg-[#1F1410] disabled:opacity-50"
        >
          Eliminar
        </button>
      </div>
      {error && (
        <p role="alert" className="text-sm font-bold text-[#FF7A1A]">
          {error}
        </p>
      )}
    </article>
  );
}

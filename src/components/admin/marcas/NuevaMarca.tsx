"use client";

import { useActionState, useEffect, useRef } from "react";
import { crearMarca, type EstadoMarca } from "@/actions/marcas";
import { CamposMarca } from "./CamposMarca";

export function NuevaMarca() {
  const [estado, enviar, enviando] = useActionState<EstadoMarca, FormData>(crearMarca, {});
  const formulario = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (estado.ok) formulario.current?.reset();
  }, [estado]);

  return (
    <form ref={formulario} action={enviar} className="rounded-2xl border border-[#262626] bg-[#141414] p-5">
      <h2 className="mb-4 font-display text-xl">Agregar marca</h2>
      <CamposMarca prefijo="nueva" />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          disabled={enviando}
          className="boton toque w-auto rounded-full bg-[#E4202B] px-6 py-3 font-display text-sm disabled:opacity-60"
        >
          {enviando ? "Guardando…" : "Agregar marca"}
        </button>
        {estado.error && (
          <p role="alert" className="text-sm font-bold text-[#FF7A1A]">
            {estado.error}
          </p>
        )}
        {estado.ok && !enviando && (
          <p role="status" className="text-sm font-bold text-[#4FB3FF]">
            Marca agregada.
          </p>
        )}
      </div>
    </form>
  );
}

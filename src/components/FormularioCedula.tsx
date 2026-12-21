"use client";

import { startTransition, useActionState, useEffect } from "react";
import { useTransitionRouter } from "next-view-transitions";
import { solicitar, type EstadoSolicitud } from "@/actions/descuento";
import { TIENDA } from "@/config/tienda";

export function FormularioCedula() {
  const router = useTransitionRouter();
  const [estado, enviar, enviando] = useActionState<EstadoSolicitud, FormData>(solicitar, {});

  useEffect(() => {
    if (estado.id) router.push(`/d/${estado.id}`);
  }, [estado, router]);

  return (
    <form
      // onSubmit en vez de action: así no se borra lo escrito si hay un error.
      onSubmit={(e) => {
        e.preventDefault();
        const datos = new FormData(e.currentTarget);
        startTransition(() => enviar(datos));
      }}
      className="flex flex-col gap-4"
    >
      <label className="flex flex-col gap-1 text-left text-sm font-medium">
        Número de cédula
        <input
          name="cedula"
          inputMode="numeric"
          autoComplete="off"
          required
          maxLength={14}
          className="rounded-xl border border-zinc-300 px-4 py-3 text-lg outline-none focus:border-zinc-900"
        />
      </label>
      <label className="flex items-start gap-2 text-left text-xs text-zinc-600">
        <input type="checkbox" name="acepto" required className="mt-0.5 size-4" />
        <span>
          Autorizo a {TIENDA.nombre} a usar mi cédula para asignarme este descuento. Tu cédula se
          guarda cifrada, solo la ve la tienda para controlar el canje, y se elimina después de vencer.
        </span>
      </label>
      {estado.error && <p role="alert" className="text-sm text-red-600">{estado.error}</p>}
      <button
        disabled={enviando}
        className="rounded-xl bg-zinc-900 py-3 font-semibold text-white disabled:opacity-50"
      >
        {enviando ? "Buscando tu descuento…" : "Ver mi descuento"}
      </button>
    </form>
  );
}

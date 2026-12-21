"use client";

import { startTransition, useActionState, useState } from "react";
import { canjear, type EstadoCanje } from "@/actions/descuento";

export function Canjear({ id }: { id: string }) {
  const [abierto, setAbierto] = useState(false);
  const [estado, enviar, enviando] = useActionState<EstadoCanje, FormData>(canjear, {});

  if (!abierto) {
    return (
      <button
        onClick={() => setAbierto(true)}
        className="w-full rounded-xl bg-zinc-900 py-3 font-semibold text-white"
      >
        Canjear (solo el vendedor)
      </button>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const datos = new FormData(e.currentTarget);
        startTransition(() => enviar(datos));
      }}
      className="flex flex-col gap-3"
    >
      <input type="hidden" name="id" value={id} />
      <input
        name="clave"
        type="password"
        autoComplete="off"
        required
        autoFocus
        placeholder="Clave de la tienda"
        className="rounded-xl border border-zinc-300 px-4 py-3 text-center outline-none focus:border-zinc-900"
      />
      {estado.error && <p role="alert" className="text-sm text-red-600">{estado.error}</p>}
      <button
        disabled={enviando}
        className="rounded-xl bg-emerald-700 py-3 font-semibold text-white disabled:opacity-50"
      >
        {enviando ? "Canjeando…" : "Confirmar canje"}
      </button>
    </form>
  );
}

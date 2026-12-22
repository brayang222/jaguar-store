"use client";

import { useState, useTransition } from "react";
import { marcarCanjeado } from "@/actions/admin";

export function BotonCanje({ id }: { id: string }) {
  const [error, setError] = useState<string>();
  const [pendiente, iniciar] = useTransition();
  return (
    <>
      <button
        disabled={pendiente}
        onClick={() => {
          if (!confirm("¿Marcar este descuento como canjeado? No se puede deshacer desde aquí.")) return;
          iniciar(async () => setError((await marcarCanjeado(id)).error));
        }}
        className="toque h-9 whitespace-nowrap rounded-lg bg-white px-3 text-xs font-bold text-black hover:bg-[#E5E5E5] disabled:opacity-50"
      >
        {pendiente ? "Guardando…" : "Ya fue canjeada"}
      </button>
      {error && (
        <span role="alert" className="mt-1 block text-xs text-[#FF7A1A]">
          {error}
        </span>
      )}
    </>
  );
}

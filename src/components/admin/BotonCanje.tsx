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
        className="rounded-lg bg-emerald-700 px-3 py-1 text-xs font-semibold text-white disabled:opacity-50"
      >
        {pendiente ? "…" : "Ya fue canjeada"}
      </button>
      {error && <span role="alert" className="block text-xs text-red-600">{error}</span>}
    </>
  );
}

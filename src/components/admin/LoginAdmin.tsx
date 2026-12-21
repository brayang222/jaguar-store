"use client";

import { useActionState } from "react";
import { entrar, type EstadoAdmin } from "@/actions/admin";

export function LoginAdmin() {
  const [estado, enviar, enviando] = useActionState<EstadoAdmin, FormData>(entrar, {});
  return (
    <form action={enviar} className="mx-auto flex w-full max-w-sm flex-col gap-3 rounded-3xl bg-white p-6">
      <h1 className="text-xl font-bold">Panel de Jaguar</h1>
      <input
        name="clave"
        type="password"
        autoComplete="current-password"
        required
        autoFocus
        placeholder="Clave de administrador"
        className="rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:border-zinc-900"
      />
      {estado.error && <p role="alert" className="text-sm text-red-600">{estado.error}</p>}
      <button disabled={enviando} className="rounded-xl bg-zinc-900 py-3 font-semibold text-white disabled:opacity-50">
        {enviando ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}

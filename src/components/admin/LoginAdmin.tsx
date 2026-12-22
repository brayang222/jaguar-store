"use client";

import { useActionState } from "react";
import { entrar, type EstadoAdmin } from "@/actions/admin";
import { Isotipo } from "@/components/Logo";

export function LoginAdmin() {
  const [estado, enviar, enviando] = useActionState<EstadoAdmin, FormData>(entrar, {});
  return (
    <div className="flex min-h-[70dvh] items-center justify-center">
      <form
        action={enviar}
        className="flex w-full max-w-sm flex-col gap-4 rounded-3xl border border-[#262626] bg-[#141414] p-7"
      >
        <Isotipo className="mx-auto h-16 w-14 text-white" />
        <div className="text-center">
          <h1 className="font-display text-2xl">Panel de Jaguar</h1>
          <p className="mt-1 text-sm text-[#8A8A8A]">Solo para el dueño de la tienda.</p>
        </div>
        <label className="flex flex-col gap-1.5 text-xs font-bold uppercase tracking-wide text-[#8A8A8A]">
          Clave de administrador
          <input
            name="clave"
            type="password"
            autoComplete="current-password"
            required
            autoFocus
            aria-invalid={estado.error ? true : undefined}
            className={`h-14 rounded-xl border-2 bg-[#0A0A0A] px-4 text-base text-white focus:outline-none ${
              estado.error ? "border-[#FF7A1A]" : "border-[#333] focus:border-[#4FB3FF]"
            }`}
          />
        </label>
        {estado.error && (
          <p role="alert" className="text-sm font-bold text-[#FF7A1A]">
            {estado.error}
          </p>
        )}
        <button disabled={enviando} className="boton toque bg-[#E4202B] text-white disabled:opacity-60">
          {enviando ? "Entrando…" : "Entrar"}
        </button>
      </form>
    </div>
  );
}

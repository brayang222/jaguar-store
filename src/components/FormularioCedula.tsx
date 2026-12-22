"use client";

import { startTransition, useActionState, useEffect, useState } from "react";
import { useTransitionRouter } from "next-view-transitions";
import { solicitar, type EstadoSolicitud } from "@/actions/descuento";

const REGLAS = "Válido 7 días. Solo en la tienda de Santa Rosa. No acumulable con otras promociones.";
const conPuntos = (n: string) => n.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export function FormularioCedula() {
  const router = useTransitionRouter();
  const [estado, enviar, enviando] = useActionState<EstadoSolicitud, FormData>(solicitar, {});
  const [cedula, setCedula] = useState("");
  const [acepta, setAcepta] = useState(false);
  const [avisar, setAvisar] = useState(false);

  useEffect(() => {
    if (estado.id) router.push(`/d/${estado.id}${estado.nuevo ? "?nuevo=1" : ""}`);
  }, [estado, router]);

  const completo = cedula.length >= 5 && acepta;
  const aviso =
    estado.error && !avisar
      ? estado.error
      : !avisar || completo
        ? REGLAS
        : cedula.length < 5
          ? "Escribe tu número de cédula completo para seguir."
          : "Marca la autorización para poder mostrarte el descuento.";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!completo) return setAvisar(true);
        setAvisar(false);
        const datos = new FormData(e.currentTarget);
        startTransition(() => enviar(datos));
      }}
      className="absolute inset-x-6 top-[464px] flex flex-col gap-3.5"
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="cedula" className="text-[15px] font-bold">
          Número de cédula
        </label>
        <input
          id="cedula"
          inputMode="numeric"
          autoComplete="off"
          value={conPuntos(cedula)}
          onChange={(e) => setCedula(e.target.value.replace(/\D/g, "").slice(0, 10))}
          placeholder="1.234.567.890"
          className="h-15 w-full rounded-2xl border-0 bg-white px-[18px] text-[25px] font-bold text-[#0A0A0A] placeholder:text-[#9A9A9A]"
        />
        <input type="hidden" name="cedula" value={cedula} />
      </div>
      <label className="flex min-h-14 cursor-pointer items-start gap-3 text-sm leading-[1.35] text-[#D0D0D0]">
        <input
          type="checkbox"
          name="acepto"
          checked={acepta}
          onChange={() => setAcepta(!acepta)}
          className="m-0 size-7 flex-none accent-[#E4202B]"
        />
        <span>
          Autorizo a Jaguar a usar mi cédula para asignarme este descuento. Se guarda cifrada y se elimina
          después de vencer.
        </span>
      </label>
      <button disabled={enviando} className="boton toque bg-[#E4202B] text-white disabled:opacity-60">
        {enviando ? "Buscando…" : "Ver mi descuento"}
      </button>
      <p
        role="status"
        className="m-0 text-center text-sm leading-[1.35]"
        style={{ color: aviso === REGLAS ? "#B8B8B8" : "#FF7A1A" }}
      >
        {aviso}
      </p>
    </form>
  );
}

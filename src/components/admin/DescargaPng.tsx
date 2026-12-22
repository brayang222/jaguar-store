"use client";

import { useState } from "react";

const LADO = 2000;

/** Rasterizes the protected SVG in the browser and downloads it as a 2000 px PNG. */
export function DescargaPng({ src, nombre }: { src: string; nombre: string }) {
  const [estado, setEstado] = useState<"listo" | "generando" | "error">("listo");

  async function descargar() {
    setEstado("generando");
    try {
      const img = new Image();
      img.src = src;
      await img.decode();
      const lienzo = document.createElement("canvas");
      lienzo.width = lienzo.height = LADO;
      const ctx = lienzo.getContext("2d");
      if (!ctx) throw new Error("Sin canvas");
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, 0, 0, LADO, LADO);
      const blob = await new Promise<Blob | null>((ok) => lienzo.toBlob(ok, "image/png"));
      if (!blob) throw new Error("Sin PNG");
      const enlace = document.createElement("a");
      enlace.href = URL.createObjectURL(blob);
      enlace.download = nombre;
      enlace.click();
      setTimeout(() => URL.revokeObjectURL(enlace.href), 1000);
      setEstado("listo");
    } catch (e) {
      console.error(e);
      setEstado("error");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={descargar}
        disabled={estado === "generando"}
        className="boton toque rounded-full bg-[#E4202B] px-4 py-2 font-display text-sm disabled:opacity-60"
      >
        {estado === "generando" ? "Generando…" : "Descargar PNG"}
      </button>
      {estado === "error" && <p className="text-sm text-[#FF7A1A]">No se pudo generar el PNG. Usa el SVG.</p>}
    </>
  );
}

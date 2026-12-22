import { TIENDA } from "@/config/tienda";
import { DescargaPng } from "./DescargaPng";

const VERSIONES = [
  { logo: "rojo", titulo: "Logo rojo", nota: "Para imprimir a color" },
  { logo: "negro", titulo: "Logo negro", nota: "Sirve también en blanco y negro" },
  { logo: "", titulo: "Sin logo", nota: "El más simple" },
] as const;

export function QrTienda() {
  return (
    <section className="mt-10 rounded-2xl border border-[#262626] bg-[#141414] p-5">
      <h2 className="font-display text-xl">QR de la tienda</h2>
      <p className="mt-2 text-[#B5B5B5]">
        Todos abren <span className="font-semibold text-white">{TIENDA.urlQr.replace("https://", "")}</span>. Escoge
        uno, imprímelo y pruébalo con un par de celulares antes de pegarlo.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {VERSIONES.map(({ logo, titulo, nota }) => {
          const base = `/admin/qr${logo ? `?logo=${logo}` : ""}`;
          const unir = logo ? "&" : "?";
          return (
            <div key={titulo} className="flex flex-col items-center gap-3 rounded-xl bg-[#1C1C1C] p-4 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element -- served by our own protected route, not optimizable */}
              <img src={base} alt={`QR ${titulo.toLowerCase()} que abre ${TIENDA.urlQr}`} width={160} height={160} className="size-40 rounded-lg bg-white" />
              <div>
                <p className="font-display text-base">{titulo}</p>
                <p className="text-sm text-[#8A8A8A]">{nota}</p>
              </div>
              <div className="flex w-full flex-col gap-2">
                <DescargaPng src={base} nombre={`qr-jaguar${logo ? `-${logo}` : ""}.png`} />
                <a href={`${base}${unir}descargar`} download className="boton toque rounded-full border border-[#3A3A3A] px-4 py-2 font-display text-sm">
                  Descargar SVG
                </a>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-[#8A8A8A]">PNG para imprimir en casa; SVG si lo llevas a una imprenta.</p>
    </section>
  );
}

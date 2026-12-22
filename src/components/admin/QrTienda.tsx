import { TIENDA } from "@/config/tienda";

export function QrTienda() {
  return (
    <section className="mt-10 flex flex-col gap-5 rounded-2xl border border-[#262626] bg-[#141414] p-5 sm:flex-row sm:items-center">
      {/* eslint-disable-next-line @next/next/no-img-element -- served by our own protected route, not optimizable */}
      <img
        src="/admin/qr?formato=svg"
        alt={`Código QR que abre ${TIENDA.urlQr}`}
        width={160}
        height={160}
        className="size-40 shrink-0 self-center rounded-xl bg-white"
      />
      <div className="flex flex-col gap-3">
        <h2 className="font-display text-xl">QR de la tienda</h2>
        <p className="text-[#B5B5B5]">
          Abre <span className="font-semibold text-white">{TIENDA.urlQr.replace("https://", "")}</span>. Imprímelo y
          ponlo en la caja.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="/admin/qr?formato=png&descargar" download className="boton toque w-auto rounded-full bg-[#E4202B] px-5 py-2.5 font-display text-sm">
            Descargar PNG
          </a>
          <a href="/admin/qr?formato=svg&descargar" download className="boton toque w-auto rounded-full border border-[#3A3A3A] px-5 py-2.5 font-display text-sm">
            Descargar SVG
          </a>
        </div>
        <p className="text-sm text-[#8A8A8A]">PNG para imprimir en casa; SVG si lo llevas a una imprenta.</p>
      </div>
    </section>
  );
}
